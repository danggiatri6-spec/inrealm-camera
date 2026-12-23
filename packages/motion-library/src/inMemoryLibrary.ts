import type { MotionAssetLibrary, MotionAssetQuery, MotionSegment, SkeletonProfile } from "../../motion-core/src/types.js";
import { validateSegment } from "../../motion-core/src/validate.js";
import { assessMotionQuality, type MotionQualityOptions, type MotionQualityReport } from "../../motion-ingest/src/quality.js";

export type MotionAssetLifecycle = "review" | "approved" | "rejected" | "archived";

export interface MotionAssetManifest {
  id: string;
  fingerprint: string;
  lifecycle: MotionAssetLifecycle;
  source: MotionSegment["source"];
  skeletonProfileId: string;
  skeletonProfileVersion: string;
  duration: number;
  sampleRate: number;
  frameCount: number;
  tags: readonly string[];
  semantics?: MotionSegment["metadata"] extends infer M ? M extends { semantics?: infer S } ? S : never : never;
  intent?: string;
  provider?: string;
  modelVersion?: string;
  quality: MotionQualityReport;
  rejectionReason?: string;
}

/**
 * Deterministic in-memory reference catalog.
 * Production persistence should implement MotionAssetLibrary with the same
 * approval/search semantics and store original source files separately.
 */
export class InMemoryMotionAssetLibrary implements MotionAssetLibrary {
  private readonly profiles = new Map<string, SkeletonProfile>();
  private readonly segments = new Map<string, MotionSegment>();
  private readonly manifests = new Map<string, MotionAssetManifest>();
  private readonly fingerprints = new Map<string, string>();

  constructor(private readonly qualityOptions: MotionQualityOptions = {}) {}

  registerSkeletonProfile(profile: SkeletonProfile): void {
    if (!profile.id.trim() || !profile.version.trim() || profile.joints.length === 0) {
      throw new Error("Skeleton profile requires an id, version, and at least one joint");
    }
    if (new Set(profile.joints).size !== profile.joints.length) {
      throw new Error("Skeleton profile joint names must be unique");
    }
    this.profiles.set(profile.id, { ...profile, joints: [...profile.joints] });
  }

  async save(segment: MotionSegment): Promise<void> {
    if (this.manifests.has(segment.id)) throw new Error(`Motion asset already exists: ${segment.id}`);
    const profile = this.profiles.get(segment.skeletonProfileId);
    if (!profile) throw new Error(`Unknown skeleton profile: ${segment.skeletonProfileId}`);
    const validation = validateSegment(segment, profile);
    if (!validation.valid) throw new Error(`Invalid motion segment: ${validation.errors.join("; ")}`);
    const quality = assessMotionQuality(segment, this.qualityOptions);
    if (!quality.accepted) {
      throw new Error(`Motion quality gate failed: ${quality.issues.map((issue) => issue.code).join(", ")}`);
    }

    const fingerprint = fingerprintSegment(segment);
    const duplicateId = this.fingerprints.get(fingerprint);
    if (duplicateId) throw new Error(`Duplicate motion content already stored as: ${duplicateId}`);

    const tags = [...new Set(segment.metadata?.tags ?? [])].sort();
    const manifest: MotionAssetManifest = {
      id: segment.id,
      fingerprint,
      lifecycle: "review",
      source: segment.source,
      skeletonProfileId: profile.id,
      skeletonProfileVersion: profile.version,
      duration: segment.duration,
      sampleRate: segment.sampleRate,
      frameCount: segment.frames.length,
      tags,
      ...(segment.metadata?.semantics ? { semantics: { ...segment.metadata.semantics } } : {}),
      ...(segment.metadata?.intent ? { intent: segment.metadata.intent } : {}),
      ...(segment.metadata?.provider ? { provider: segment.metadata.provider } : {}),
      ...(segment.metadata?.modelVersion ? { modelVersion: segment.metadata.modelVersion } : {}),
      quality,
    };
    this.segments.set(segment.id, cloneSegment(segment));
    this.manifests.set(segment.id, manifest);
    this.fingerprints.set(fingerprint, segment.id);
  }

  approve(assetId: string): MotionAssetManifest {
    const manifest = this.requireManifest(assetId);
    if (manifest.lifecycle !== "review") throw new Error("Only review-state assets can be approved");
    const updated = { ...manifest, lifecycle: "approved" as const };
    this.manifests.set(assetId, updated);
    return updated;
  }

  reject(assetId: string, reason: string): MotionAssetManifest {
    if (!reason.trim()) throw new Error("A rejection reason is required");
    const manifest = this.requireManifest(assetId);
    if (manifest.lifecycle !== "review") throw new Error("Only review-state assets can be rejected");
    const updated = { ...manifest, lifecycle: "rejected" as const, rejectionReason: reason.trim() };
    this.manifests.set(assetId, updated);
    return updated;
  }

  archive(assetId: string): MotionAssetManifest {
    const manifest = this.requireManifest(assetId);
    if (manifest.lifecycle !== "approved") throw new Error("Only approved assets can be archived");
    const updated = { ...manifest, lifecycle: "archived" as const };
    this.manifests.set(assetId, updated);
    return updated;
  }

  getManifest(assetId: string): MotionAssetManifest | undefined {
    const manifest = this.manifests.get(assetId);
    return manifest ? { ...manifest, tags: [...manifest.tags], quality: { ...manifest.quality, issues: [...manifest.quality.issues], metrics: { ...manifest.quality.metrics } } } : undefined;
  }

  async search(query: MotionAssetQuery): Promise<readonly MotionSegment[]> {
    return (await this.searchRanked(query)).map((result) => result.segment);
  }

  async searchRanked(query: MotionAssetQuery): Promise<readonly import("../../motion-core/src/types.js").RankedMotionAsset[]> {
    const tokens = [...tokenize(query.intent)];
    const requestedTags = new Set((query.tags ?? []).map(normalize));
    const candidates = [...this.manifests.values()]
      .filter((manifest) => manifest.lifecycle === "approved")
      .filter((manifest) => manifest.skeletonProfileId === query.skeletonProfileId)
      .filter((manifest) => query.actorId === undefined || this.segments.get(manifest.id)?.actorId === query.actorId)
      .filter((manifest) => query.durationRange === undefined ||
        (manifest.duration >= query.durationRange[0] && manifest.duration <= query.durationRange[1]))
      .filter((manifest) => [...requestedTags].every((tag) => manifest.tags.some((candidate) => normalize(candidate) === tag)))
      .map((manifest) => {
        const segment = this.segments.get(manifest.id)!;
        const searchable = tokenize([manifest.intent ?? "", ...manifest.tags].join(" "));
        const semantic = manifest.semantics ?? {};
        const reasons: string[] = [];
        let score = 0;
        const intentScore = tokens.length === 0 ? 0 : tokens.filter((token) => searchable.has(token)).length / tokens.length;
        if (intentScore > 0) { score += intentScore * 0.35; reasons.push(`intent ${Math.round(intentScore * 100)}%`); }
        score += categoricalMatch(query.category, semantic.category, 0.16, reasons, "category");
        score += overlapMatch(query.emotion, semantic.emotions, 0.12, reasons, "emotion");
        score += categoricalMatch(query.style, semantic.style, 0.08, reasons, "style");
        score += categoricalMatch(query.direction, semantic.direction, 0.07, reasons, "direction");
        score += categoricalMatch(query.startPose, semantic.startPose, 0.06, reasons, "start pose");
        score += categoricalMatch(query.endPose, semantic.endPose, 0.06, reasons, "end pose");
        score += numericMatch(query.intensity, semantic.intensity, 0.04, reasons, "intensity");
        score += numericMatch(query.speed, semantic.speed, 0.04, reasons, "speed");
        score += overlapMatchMany(query.contacts, semantic.contacts, 0.02, reasons, "contact");
        if (query.loopable !== undefined && semantic.loopable === query.loopable) { score += 0.02; reasons.push("loopability"); }
        if (query.interruptible !== undefined && semantic.interruptible === query.interruptible) { score += 0.02; reasons.push("interruptibility"); }
        return { segment, score, reasons, intentScore };
      })
      .filter((result) => tokens.length === 0 || result.intentScore > 0 || result.score > 0)
      .sort((a, b) => b.score - a.score || a.segment.id.localeCompare(b.segment.id))
      .slice(0, query.limit ?? 50)
      .map(({ segment, score, reasons }) => ({ segment: cloneSegment(segment), score: Math.round(score * 1000) / 1000, reasons }));
  }

  listManifests(): readonly MotionAssetManifest[] {
    return [...this.manifests.values()].map((manifest) => ({ ...manifest, tags: [...manifest.tags] }));
  }

  private requireManifest(assetId: string): MotionAssetManifest {
    const manifest = this.manifests.get(assetId);
    if (!manifest) throw new Error(`Unknown motion asset: ${assetId}`);
    return manifest;
  }
}

function normalize(value: string): string {
  return value.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
function tokenize(value: string): Set<string> {
  return new Set(normalize(value).split(/\s+/).filter((token) => token.length > 1));
}
function cloneSegment(segment: MotionSegment): MotionSegment {
  return {
    ...segment,
    frames: segment.frames.map((frame) => ({
      ...frame,
      ...(frame.root ? { root: { position: [...frame.root.position] as [number, number, number], rotation: [...frame.root.rotation] as [number, number, number, number] } } : {}),
      joints: frame.joints.map((joint) => ({ joint: joint.joint, rotation: [...joint.rotation] as [number, number, number, number] })),
    })),
    ...(segment.metadata ? { metadata: { ...segment.metadata, ...(segment.metadata.tags ? { tags: [...segment.metadata.tags] } : {}), ...(segment.metadata.semantics ? { semantics: { ...segment.metadata.semantics, ...(segment.metadata.semantics.emotions ? { emotions: [...segment.metadata.semantics.emotions] } : {}), ...(segment.metadata.semantics.contacts ? { contacts: [...segment.metadata.semantics.contacts] } : {}) } } : {}) } } : {}),
  };
}
function fingerprintSegment(segment: MotionSegment): string {
  const canonical = JSON.stringify({
    skeletonProfileId: segment.skeletonProfileId,
    duration: segment.duration,
    sampleRate: segment.sampleRate,
    frames: segment.frames.map((frame) => ({
      time: frame.time,
      root: frame.root ?? null,
      joints: [...frame.joints].sort((a, b) => a.joint.localeCompare(b.joint)),
    })),
  });
  let hash = 2166136261;
  for (let i = 0; i < canonical.length; i++) {
    hash ^= canonical.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `fnv1a32-${(hash >>> 0).toString(16).padStart(8, "0")}`;
}

function categoricalMatch(requested: string | undefined, actual: string | undefined, weight: number, reasons: string[], label: string): number {
  if (!requested || !actual) return 0;
  if (normalize(requested) !== normalize(actual)) return 0;
  reasons.push(label);
  return weight;
}
function overlapMatch(requested: string | undefined, actual: readonly string[] | undefined, weight: number, reasons: string[], label: string): number {
  return requested ? overlapMatchMany([requested], actual, weight, reasons, label) : 0;
}
function overlapMatchMany(requested: readonly string[] | undefined, actual: readonly string[] | undefined, weight: number, reasons: string[], label: string): number {
  if (!requested?.length || !actual?.length) return 0;
  const available = new Set(actual.map(normalize));
  const matches = requested.filter((value) => available.has(normalize(value))).length;
  if (matches) reasons.push(label);
  return weight * matches / requested.length;
}
function numericMatch(requested: number | undefined, actual: number | undefined, weight: number, reasons: string[], label: string): number {
  if (requested === undefined || actual === undefined || !Number.isFinite(requested) || !Number.isFinite(actual)) return 0;
  const closeness = Math.max(0, 1 - Math.abs(requested - actual));
  if (closeness > 0) reasons.push(label);
  return weight * closeness;
}
