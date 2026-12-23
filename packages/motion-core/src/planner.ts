import type { MotionAssetLibrary, MotionAssetQuery, MotionIntent, MotionSegment } from "./types.js";

export type MotionPreparation = "reuse" | "adapt" | "generate" | "live-transition";

export interface MotionRequirement {
  id: string;
  intent: MotionIntent;
  skeletonProfileId: string;
  durationRange: readonly [number, number];
  requiresRuntimeState?: boolean;
  tags?: readonly string[];
}

export interface MotionPlan {
  requirementId: string;
  preparation: MotionPreparation;
  candidates: readonly MotionSegment[];
  reason: string;
}

/**
 * First-pass planner: semantic retrieval is delegated to the asset library.
 * Pose/trajectory ranking can be added by a provider-specific feature index.
 */
export class MotionAssetPlanner {
  constructor(private readonly library: MotionAssetLibrary) {}

  async plan(requirement: MotionRequirement): Promise<MotionPlan> {
    if (requirement.requiresRuntimeState) {
      return {
        requirementId: requirement.id,
        preparation: "live-transition",
        candidates: [],
        reason: "The transition depends on the actor's actual runtime pose/state.",
      };
    }

    const query: MotionAssetQuery = {
      intent: requirement.intent.description,
      actorId: requirement.intent.actorId,
      skeletonProfileId: requirement.skeletonProfileId,
      durationRange: requirement.durationRange,
      ...(requirement.tags ? { tags: requirement.tags } : {}),
      ...(requirement.intent.emotion ? { emotion: requirement.intent.emotion } : {}),
      ...(requirement.intent.style ? { style: requirement.intent.style } : {}),
      ...(requirement.intent.category ? { category: requirement.intent.category } : {}),
      ...(requirement.intent.direction ? { direction: requirement.intent.direction } : {}),
      ...(requirement.intent.startPose ? { startPose: requirement.intent.startPose } : {}),
      ...(requirement.intent.endPose ? { endPose: requirement.intent.endPose } : {}),
      ...(requirement.intent.intensity !== undefined ? { intensity: requirement.intent.intensity } : {}),
      ...(requirement.intent.speed !== undefined ? { speed: requirement.intent.speed } : {}),
      ...(requirement.intent.contacts ? { contacts: requirement.intent.contacts } : {}),
      ...(requirement.intent.loopable !== undefined ? { loopable: requirement.intent.loopable } : {}),
      ...(requirement.intent.interruptible !== undefined ? { interruptible: requirement.intent.interruptible } : {}),
    };
    const candidates = await this.library.search(query);

    if (candidates.length === 0) {
      return {
        requirementId: requirement.id,
        preparation: "generate",
        candidates,
        reason: "No matching reusable motion asset was found.",
      };
    }

    return {
      requirementId: requirement.id,
      preparation: "reuse",
      candidates,
      reason: "Approved candidates are returned in deterministic relevance order; runtime pose/contact validation and director review remain required.",
    };
  }
}
