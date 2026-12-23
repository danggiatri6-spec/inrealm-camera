import type { MotionConstraint, Vec3, Quat } from "../../motion-core/src/types.js";

export interface ScreenplayActorBeat {
  id: string;
  sceneId: string;
  shotIds: readonly string[];
  actorId: string;
  dialogue?: string;
  action: string;
  intention?: string;
  emotion?: string;
  style?: string;
  durationSeconds?: number;
  startAfterBeatId?: string;
  targetPosition?: Vec3;
  targetFacing?: Quat;
  lookAt?: Vec3;
  constraints?: readonly MotionConstraint[];
  /** True when the transition must be generated from the actual live pose. */
  runtimeDependent?: boolean;
}

export interface ScreenplayMotionPlan {
  screenplayId: string;
  version: number;
  beats: readonly ScreenplayActorBeat[];
  generatedAt: string;
}
