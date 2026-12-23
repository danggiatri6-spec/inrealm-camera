export type Vec3 = readonly [number, number, number];
export type Quat = readonly [number, number, number, number];

export interface JointRotation {
  /** Stable canonical joint name, e.g. pelvis, spine, leftUpperArm. */
  joint: string;
  rotation: Quat;
}

export interface RootTransform {
  position: Vec3;
  rotation: Quat;
}

export interface PoseFrame {
  /** Time in seconds relative to the containing segment. */
  time: number;
  root?: RootTransform;
  joints: readonly JointRotation[];
}

export interface SkeletonProfile {
  id: string;
  version: string;
  /** Canonical joint names expected by this profile. */
  joints: readonly string[];
}

export interface MotionSemantics {
  /** Normalized action family, e.g. locomotion, gesture, reaction, interaction. */
  category?: string;
  /** One or more emotional qualities, e.g. hesitant, angry, joyful. */
  emotions?: readonly string[];
  /** Normalized acting style, e.g. subtle, theatrical, naturalistic. */
  style?: string;
  /** Normalized movement direction, e.g. left, right, forward, backward, toward-target. */
  direction?: string;
  /** Coarse pose labels used for safe transition matching. */
  startPose?: string;
  endPose?: string;
  /** 0..1 normalized values. */
  intensity?: number;
  speed?: number;
  /** Named interaction/contact requirements, e.g. hand-contact, embrace. */
  contacts?: readonly string[];
  loopable?: boolean;
  interruptible?: boolean;
  /** Seconds of recommended blend-in/out. */
  blendIn?: number;
  blendOut?: number;
}

export interface MotionSegment {
  id: string;
  actorId: string;
  skeletonProfileId: string;
  duration: number;
  sampleRate: number;
  frames: readonly PoseFrame[];
  source: "library" | "ai-generated" | "live-generated";
  metadata?: {
    intent?: string;
    prompt?: string;
    provider?: string;
    modelVersion?: string;
    seed?: number;
    sourceAssetId?: string;
    tags?: readonly string[];
    semantics?: MotionSemantics;
  };
}

export interface MotionIntent {
  actorId: string;
  description: string;
  startTime?: number;
  durationHint?: number;
  emotion?: string;
  style?: string;
  category?: string;
  direction?: string;
  startPose?: string;
  endPose?: string;
  intensity?: number;
  speed?: number;
  contacts?: readonly string[];
  loopable?: boolean;
  interruptible?: boolean;
  targetPosition?: Vec3;
  targetFacing?: Quat;
  lookAt?: Vec3;
  /** Optional named joint targets; interpreted by the provider/host adapter. */
  poseTargets?: Readonly<Record<string, Quat>>;
  constraints?: readonly MotionConstraint[];
}

export type MotionConstraint =
  | { type: "root-path"; points: readonly { time: number; position: Vec3 }[] }
  | { type: "look-at"; target: Vec3 }
  | { type: "joint-rotation"; joint: string; rotation: Quat }
  | { type: "contact"; joint: string; target: Vec3; targetId?: string };

export interface MotionContext {
  actorId: string;
  skeleton: SkeletonProfile;
  /** Recent poses in chronological order, from oldest to newest. */
  recentFrames: readonly PoseFrame[];
  currentPosition?: Vec3;
  currentVelocity?: Vec3;
  sceneContext?: string;
}

export interface MotionGenerationRequest {
  requestId: string;
  intent: MotionIntent;
  context: MotionContext;
  requestedDuration: number;
  /** Minimum buffered duration desired before the segment is handed to playback. */
  minimumUsableDuration: number;
}

export interface MotionGenerationProvider {
  readonly id: string;
  generate(request: MotionGenerationRequest, signal?: AbortSignal): Promise<MotionSegment>;
}

export interface MotionAssetQuery {
  intent: string;
  actorId?: string;
  skeletonProfileId: string;
  durationRange?: readonly [number, number];
  tags?: readonly string[];
  category?: string;
  emotion?: string;
  style?: string;
  direction?: string;
  startPose?: string;
  endPose?: string;
  intensity?: number;
  speed?: number;
  contacts?: readonly string[];
  loopable?: boolean;
  interruptible?: boolean;
  /** Return at most this many highest-ranked candidates. */
  limit?: number;
}

export interface RankedMotionAsset {
  segment: MotionSegment;
  score: number;
  reasons: readonly string[];
}

export interface MotionAssetLibrary {
  search(query: MotionAssetQuery): Promise<readonly MotionSegment[]>;
  save(segment: MotionSegment): Promise<void>;
}
