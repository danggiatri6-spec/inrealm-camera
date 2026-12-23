import type { MotionSegment, Quat, SkeletonProfile } from "../../motion-core/src/types.js";
import { bvhToMotionSegment, type BvhDocument, type BvhParseOptions, type BvhParseResult } from "./bvh.js";
import { SL_NATIVE_SKELETON } from "./slSkeleton.js";

export interface ExplicitRetargetProfile {
  id: string;
  version: string;
  sourceSkeletonId: string;
  targetSkeletonId: string;
  /** Explicit source-joint name -> exact target-joint name. No guessed aliases. */
  jointMap: Readonly<Record<string, string>>;
  /** Optional source-to-target basis rotation; identity is used only when omitted. */
  basisRotation?: Quat;
  /** Per-source-joint basis corrections calibrated against SL bind pose. */
  jointBasisRotations?: Readonly<Record<string, Quat>>;
  /** BVH translation units to meters. Defaults to the parser's documented 0.01. */
  translationScale?: number;
  /** Signed source axis indices for target X/Y/Z. */
  positionAxisMap?: readonly [number, number, number];
}

export interface RetargetValidation {
  valid: boolean;
  errors: readonly string[];
  mappedJoints: readonly string[];
}

export function validateRetargetProfile(
  profile: ExplicitRetargetProfile,
  target: SkeletonProfile = SL_NATIVE_SKELETON,
): RetargetValidation {
  const errors: string[] = [];
  if (!profile.id.trim() || !profile.version.trim()) errors.push("Retarget profile id and version are required");
  if (!profile.sourceSkeletonId.trim()) errors.push("Source skeleton id is required");
  if (profile.targetSkeletonId !== target.id) errors.push(`Target skeleton mismatch: expected ${target.id}`);
  const targetJoints = new Set(target.joints);
  const usedTargets = new Map<string, string>();
  for (const [source, destination] of Object.entries(profile.jointMap)) {
    if (!source.trim() || !destination.trim()) {
      errors.push("Joint map names must be non-empty");
      continue;
    }
    if (!targetJoints.has(destination)) errors.push(`Unknown target joint: ${destination}`);
    const previous = usedTargets.get(destination);
    if (previous) errors.push(`Duplicate target mapping: ${previous} and ${source} -> ${destination}`);
    else usedTargets.set(destination, source);
  }
  if (!Object.keys(profile.jointMap).length) errors.push("At least one explicit joint mapping is required");
  return { valid: errors.length === 0, errors, mappedJoints: Object.values(profile.jointMap) };
}

export function retargetBvhToSl(
  document: BvhDocument,
  profile: ExplicitRetargetProfile,
  identity: { id: string; actorId: string },
  options: Pick<BvhParseOptions, "strictJointMap" | "source" | "provider" | "modelVersion" | "intent" | "tags"> = {},
): BvhParseResult {
  const validation = validateRetargetProfile(profile);
  if (!validation.valid) throw new Error(`Invalid retarget profile: ${validation.errors.join("; ")}`);
  if (!profile.jointMap[document.root.name]) {
    throw new Error(`Retarget profile does not map BVH root ${document.root.name}`);
  }
  if (profile.jointMap[document.root.name] !== "mPelvis") {
    throw new Error("BVH root must map to the official SL root joint mPelvis");
  }
  return bvhToMotionSegment(document, SL_NATIVE_SKELETON, identity, {
    jointMap: profile.jointMap,
    strictJointMap: options.strictJointMap ?? false,
    ...(options.source ? { source: options.source } : {}),
    ...(options.provider ? { provider: options.provider } : {}),
    ...(options.modelVersion ? { modelVersion: options.modelVersion } : {}),
    ...(options.intent ? { intent: options.intent } : {}),
    ...(options.tags ? { tags: options.tags } : {}),
    ...(profile.translationScale === undefined ? {} : { translationScale: profile.translationScale }),
    ...(profile.positionAxisMap === undefined ? {} : { positionAxisMap: profile.positionAxisMap }),
    ...(profile.basisRotation === undefined ? {} : { basisRotation: profile.basisRotation }),
    ...(profile.jointBasisRotations === undefined ? {} : { jointBasisRotations: profile.jointBasisRotations }),
  });
}
