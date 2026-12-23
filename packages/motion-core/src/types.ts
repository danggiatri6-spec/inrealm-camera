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
  };
}

export interface MotionIntent {
  actorId: string;
  description: string;
  startTime?: number;
  durationHint?: number;
  emotion?: string;
  style?: string;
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
}

export interface MotionAssetLibrary {
  search(query: MotionAssetQuery): Promise<readonly MotionSegment[]>;
  save(segment: MotionSegment): Promise<void>;
}
