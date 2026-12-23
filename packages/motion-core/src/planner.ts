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
      reason: "One or more candidate assets were found; director review/ranking is still required.",
    };
  }
}
