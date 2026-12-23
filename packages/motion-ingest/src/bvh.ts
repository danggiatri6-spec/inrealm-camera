import type { MotionSegment, Quat, SkeletonProfile, Vec3 } from "../../motion-core/src/types.js";

export interface BvhNode {
  name: string;
  offset: Vec3;
  channels: readonly string[];
  children: readonly BvhNode[];
}
export interface BvhDocument {
  root: BvhNode;
  frameCount: number;
  frameTime: number;
  /** Raw channel rows, retained so retargeting can be repeated with a new profile. */
  channelFrames: readonly (readonly number[])[];
}
export interface BvhParseOptions {
  /** Converts BVH source joint names to canonical InRealm skeleton names. */
  jointMap?: Readonly<Record<string, string>>;
  /** Converts source translation units to meters; BVH files commonly use centimeters. */
  translationScale?: number;
  /** For each target X/Y/Z component, signed 1-based source axis index. Default [1,2,3]. */
  positionAxisMap?: readonly [number, number, number];
  /** Optional source-to-target basis rotation, applied by quaternion conjugation. */
  basisRotation?: Quat;
  /** Per-source-joint basis corrections, calibrated against the target bind pose. */
  jointBasisRotations?: Readonly<Record<string, Quat>>;
  strictJointMap?: boolean;
  /** Provenance supplied by the importer; never inferred from the file extension. */
  source?: MotionSegment["source"];
  provider?: string;
  modelVersion?: string;
  intent?: string;
  tags?: readonly string[];
}
export interface BvhParseResult {
  document: BvhDocument;
  segment: MotionSegment;
  unmappedJoints: readonly string[];
}

class Cursor {
  private index = 0;
  constructor(private readonly tokens: readonly string[]) {}
  next(): string {
    const token = this.tokens[this.index++];
    if (token === undefined) throw new Error("Unexpected end of BVH file");
    return token;
  }
  peek(): string | undefined { return this.tokens[this.index]; }
  expect(expected: string): void {
    const actual = this.next();
    if (actual !== expected) throw new Error(`Expected "${expected}", received "${actual}"`);
  }
  number(label: string): number {
    const raw = this.next();
    const value = Number(raw);
    if (!Number.isFinite(value)) throw new Error(`Invalid ${label}: ${raw}`);
    return value;
  }
}

function parseNode(cursor: Cursor, isRoot: boolean): BvhNode {
  if (isRoot) cursor.expect("ROOT");
  else cursor.expect("JOINT");
  const name = cursor.next();
  cursor.expect("{");
  cursor.expect("OFFSET");
  const offset: Vec3 = [cursor.number("offset"), cursor.number("offset"), cursor.number("offset")];
  cursor.expect("CHANNELS");
  const channelCount = cursor.number("channel count");
  if (!Number.isInteger(channelCount) || channelCount < 0 || channelCount > 9) throw new Error("Invalid BVH channel count");
  const channels = Array.from({ length: channelCount }, () => cursor.next());
  const children: BvhNode[] = [];
  while (cursor.peek() === "JOINT" || cursor.peek() === "End") {
    if (cursor.peek() === "JOINT") children.push(parseNode(cursor, false));
    else {
      cursor.next(); cursor.expect("Site"); cursor.expect("{"); cursor.expect("OFFSET");
      cursor.number("end-site offset"); cursor.number("end-site offset"); cursor.number("end-site offset");
      cursor.expect("}");
    }
  }
  cursor.expect("}");
  return { name, offset, channels, children };
}

function multiply(a: Quat, b: Quat): Quat {
  const [ax, ay, az, aw] = a; const [bx, by, bz, bw] = b;
  return [
    aw * bx + ax * bw + ay * bz - az * by,
    aw * by - ax * bz + ay * bw + az * bx,
    aw * bz + ax * by - ay * bx + az * bw,
    aw * bw - ax * bx - ay * by - az * bz,
  ];
}
function axisQuaternion(axis: string, degrees: number): Quat {
  const half = degrees * Math.PI / 360;
  const s = Math.sin(half); const c = Math.cos(half);
  if (axis === "Xrotation") return [s, 0, 0, c];
  if (axis === "Yrotation") return [0, s, 0, c];
  if (axis === "Zrotation") return [0, 0, s, c];
  throw new Error(`Unsupported BVH rotation channel: ${axis}`);
}
function rotationFromChannels(node: BvhNode, values: readonly number[]): Quat {
  let result: Quat = [0, 0, 0, 1];
  for (let i = 0; i < node.channels.length; i++) {
    const channel = node.channels[i]!;
    if (channel.endsWith("rotation")) result = multiply(result, axisQuaternion(channel, values[i]!));
  }
  const length = Math.hypot(...result);
  return length > 0 ? [result[0] / length, result[1] / length, result[2] / length, result[3] / length] : [0, 0, 0, 1];
}
function rootPosition(node: BvhNode, values: readonly number[], scale: number, axisMap: readonly [number, number, number]): Vec3 {
  const source: [number, number, number] = [0, 0, 0];
  for (let i = 0; i < node.channels.length; i++) {
    const channel = node.channels[i]!;
    if (channel === "Xposition") source[0] = values[i]!;
    if (channel === "Yposition") source[1] = values[i]!;
    if (channel === "Zposition") source[2] = values[i]!;
  }
  return axisMap.map((axis) => {
    if (!Number.isInteger(axis) || axis === 0 || Math.abs(axis) > 3) throw new Error("positionAxisMap entries must be signed axis indices ±1, ±2, or ±3");
    return source[Math.abs(axis) - 1]! * Math.sign(axis) * scale;
  }) as unknown as Vec3;
}
function visit(node: BvhNode, values: readonly number[], offset: number, out: Map<string, Quat>): number {
  const local = values.slice(offset, offset + node.channels.length);
  out.set(node.name, rotationFromChannels(node, local));
  let next = offset + node.channels.length;
  for (const child of node.children) next = visit(child, values, next, out);
  return next;
}
function channelCount(node: BvhNode): number {
  return node.channels.length + node.children.reduce((sum, child) => sum + channelCount(child), 0);
}

/** Parse standard BVH hierarchy and motion sections. */
export function parseBvh(source: string): BvhDocument {
  const tokens = source.match(/[{}]|[^\s{}]+/g) ?? [];
  const cursor = new Cursor(tokens);
  cursor.expect("HIERARCHY");
  const root = parseNode(cursor, true);
  cursor.expect("MOTION");
  cursor.expect("Frames:");
  const frameCount = cursor.number("frame count");
  cursor.expect("Frame");
  cursor.expect("Time:");
  const frameTime = cursor.number("frame time");
  if (!Number.isInteger(frameCount) || frameCount < 1) throw new Error("BVH must contain at least one frame");
  if (frameTime <= 0) throw new Error("BVH frame time must be positive");
  const channelsPerFrame = channelCount(root);
  const channelFrames: number[][] = [];
  for (let frame = 0; frame < frameCount; frame++) {
    channelFrames.push(Array.from({ length: channelsPerFrame }, () => cursor.number("motion channel")));
  }
  if (cursor.peek() !== undefined) throw new Error("Unexpected trailing tokens after BVH motion data");
  return { root, frameCount, frameTime, channelFrames };
}

/** Convert a parsed BVH into the project's canonical pose-frame contract. */
export function bvhToMotionSegment(
  document: BvhDocument,
  skeleton: SkeletonProfile,
  identity: { id: string; actorId: string },
  options: BvhParseOptions = {},
): BvhParseResult {
  const scale = options.translationScale ?? 0.01;
  const axisMap: readonly [number, number, number] = options.positionAxisMap ?? [1, 2, 3];
  const rawBasis: Quat = options.basisRotation ?? [0, 0, 0, 1];
  if (!rawBasis.every(Number.isFinite)) throw new Error("basisRotation must contain finite values");
  const basisLength = Math.hypot(...rawBasis);
  if (basisLength < 1e-8) throw new Error("basisRotation must be a non-zero quaternion");
  const basis: Quat = rawBasis.map((value) => value / basisLength) as unknown as Quat;
  const basisInverse: Quat = [-basis[0], -basis[1], -basis[2], basis[3]];
  const jointCorrections = new Map<string, { basis: Quat; inverse: Quat }>();
  for (const [joint, rawCorrection] of Object.entries(options.jointBasisRotations ?? {})) {
    if (!rawCorrection.every(Number.isFinite)) throw new Error(`Invalid joint basis correction for ${joint}`);
    const length = Math.hypot(...rawCorrection);
    if (length < 1e-8) throw new Error(`Joint basis correction for ${joint} must be non-zero`);
    const correction = rawCorrection.map((value) => value / length) as unknown as Quat;
    jointCorrections.set(joint, { basis: correction, inverse: [-correction[0], -correction[1], -correction[2], correction[3]] });
  }
  if (!Number.isFinite(scale) || scale <= 0) throw new Error("translationScale must be positive and finite");
  const mappedAxes = axisMap.map(Math.abs);
  if (mappedAxes.some((axis) => !Number.isInteger(axis) || axis < 1 || axis > 3) ||
      new Set(mappedAxes).size !== 3) {
    throw new Error("positionAxisMap must be a signed permutation of axes ±1, ±2, and ±3");
  }
  const canonical = new Set(skeleton.joints);
  const sourceNames: string[] = [];
  const collect = (node: BvhNode): void => { sourceNames.push(node.name); node.children.forEach(collect); };
  collect(document.root);
  if (new Set(sourceNames).size !== sourceNames.length) {
    throw new Error("BVH joint names must be unique for explicit retargeting");
  }
  const mapName = (name: string): string | undefined => options.jointMap?.[name] ?? (canonical.has(name) ? name : undefined);
  const unmappedJoints = sourceNames.filter((name) => !mapName(name));
  if (options.strictJointMap && unmappedJoints.length) {
    throw new Error(`Unmapped BVH joints: ${unmappedJoints.join(", ")}`);
  }
  const rootCanonical = mapName(document.root.name);
  if (!rootCanonical) throw new Error(`BVH root joint "${document.root.name}" has no canonical mapping`);
  const frames = document.channelFrames.map((values, index) => {
    const rotations = new Map<string, Quat>();
    visit(document.root, values, 0, rotations);
    for (const [name, rotation] of rotations) {
      const converted = options.basisRotation ? multiply(multiply(basis, rotation), basisInverse) : rotation;
      const correction = jointCorrections.get(name);
      if (correction) rotations.set(name, multiply(multiply(correction.basis, converted), correction.inverse));
      else if (options.basisRotation) rotations.set(name, converted);
    }
    const joints = sourceNames.slice(1).flatMap((sourceName) => {
      const joint = mapName(sourceName);
      const rotation = rotations.get(sourceName);
      return joint && rotation ? [{ joint, rotation }] : [];
    });
    return {
      time: index * document.frameTime,
      root: {
        position: rootPosition(document.root, values.slice(0, document.root.channels.length), scale, axisMap),
        rotation: rotations.get(document.root.name)!,
      },
      joints,
    };
  });
  const duration = Math.max(document.frameTime, (document.frameCount - 1) * document.frameTime);
  const segment: MotionSegment = {
    id: identity.id,
    actorId: identity.actorId,
    skeletonProfileId: skeleton.id,
    duration,
    sampleRate: 1 / document.frameTime,
    frames,
    source: options.source ?? "ai-generated",
    ...(options.intent || options.provider || options.modelVersion || options.tags ? {
      metadata: {
        ...(options.intent ? { intent: options.intent } : {}),
        ...(options.provider ? { provider: options.provider } : {}),
        ...(options.modelVersion ? { modelVersion: options.modelVersion } : {}),
        ...(options.tags ? { tags: [...options.tags] } : {}),
      },
    } : {}),
  };
  return { document, segment, unmappedJoints };
}
