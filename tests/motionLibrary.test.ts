import { describe, expect, it } from "vitest";
import { InMemoryMotionAssetLibrary } from "../packages/motion-library/src/index.js";
import type { MotionSegment, SkeletonProfile } from "../packages/motion-core/src/types.js";

const skeleton: SkeletonProfile = { id: "sl-canonical-v1", version: "1", joints: ["pelvis", "spine"] };
const motion = (id: string, intent: string, tags: string[] = []): MotionSegment => ({
  id, actorId: "actor-a", skeletonProfileId: skeleton.id, duration: 1, sampleRate: 2,
  source: "ai-generated", metadata: { intent, provider: "replicate", modelVersion: "kimodo-pinned", tags },
  frames: [
    { time: 0, root: { position: [0, 0, 0], rotation: [0, 0, 0, 1] }, joints: [{ joint: "spine", rotation: [0, 0, 0, 1] }] },
    { time: 1, root: { position: [0.2, 0, 0], rotation: [0, 0, 0, 1] }, joints: [{ joint: "spine", rotation: [0, 0, 0, 1] }] },
  ],
});

describe("unified motion asset library", () => {
  it("keeps imported/generated assets in review until explicitly approved", async () => {
    const library = new InMemoryMotionAssetLibrary();
    library.registerSkeletonProfile(skeleton);
    await library.save(motion("walk-1", "walk forward", ["locomotion"]));
    expect((await library.search({ intent: "walk", skeletonProfileId: skeleton.id })).length).toBe(0);
    expect(library.getManifest("walk-1")?.lifecycle).toBe("review");
    library.approve("walk-1");
    expect((await library.search({ intent: "walk", skeletonProfileId: skeleton.id })).map((item) => item.id)).toEqual(["walk-1"]);
  });

  it("filters by canonical skeleton, actor, duration, and required tags", async () => {
    const library = new InMemoryMotionAssetLibrary();
    library.registerSkeletonProfile(skeleton);
    await library.save(motion("walk-1", "walk forward", ["locomotion", "loopable"]));
    library.approve("walk-1");
    expect(await library.search({
      intent: "walk", actorId: "actor-b", skeletonProfileId: skeleton.id,
    })).toHaveLength(0);
    expect(await library.search({
      intent: "walk", skeletonProfileId: skeleton.id, durationRange: [2, 4],
    })).toHaveLength(0);
    expect(await library.search({
      intent: "walk", skeletonProfileId: skeleton.id, tags: ["locomotion", "loopable"],
    })).toHaveLength(1);
  });

  it("ranks by semantic intent, emotion, pose, direction, and intensity", async () => {
    const library = new InMemoryMotionAssetLibrary();
    library.registerSkeletonProfile(skeleton);
    const hesitant = motion("turn-hesitant", "turn away slowly", ["reaction"]);
    const angry = motion("turn-angry", "turn away quickly", ["reaction"]);
    const unrelated = motion("wave", "wave hand", ["gesture"]);
    await library.save({ ...hesitant, metadata: { ...hesitant.metadata, semantics: {
      category: "turn", emotions: ["hesitant", "sad"], direction: "left",
      startPose: "standing", endPose: "back-to-target", intensity: 0.25, speed: 0.2,
    } } });
    await library.save({ ...angry, frames: [angry.frames[0]!, { ...angry.frames[1]!, root: { position: [0.4, 0, 0], rotation: [0, 0, 0, 1] } }], metadata: { ...angry.metadata, semantics: {
      category: "turn", emotions: ["angry"], direction: "right",
      startPose: "standing", endPose: "back-to-target", intensity: 0.9, speed: 0.9,
    } } });
    await library.save(unrelated);
    library.approve("turn-hesitant"); library.approve("turn-angry"); library.approve("wave");
    const ranked = await library.searchRanked({
      intent: "turn away", skeletonProfileId: skeleton.id,
      category: "turn", emotion: "hesitant", direction: "left",
      startPose: "standing", endPose: "back-to-target", intensity: 0.3, speed: 0.2,
    });
    expect(ranked.map((item) => item.segment.id)).toEqual(["turn-hesitant", "turn-angry"]);
    expect(ranked[0]?.score).toBeGreaterThan(ranked[1]?.score ?? 0);
    expect(ranked[0]?.reasons).toContain("emotion");
  });

  it("rejects invalid skeleton data and duplicate motion content", async () => {
    const library = new InMemoryMotionAssetLibrary();
    library.registerSkeletonProfile(skeleton);
    await expect(library.save({ ...motion("bad", "walk"), skeletonProfileId: "other" })).rejects.toThrow("Unknown skeleton profile");
    await library.save(motion("walk-1", "walk"));
    await expect(library.save(motion("walk-2", "different label"))).rejects.toThrow("Duplicate motion content");
  });

  it("does not return rejected or archived assets", async () => {
    const library = new InMemoryMotionAssetLibrary();
    library.registerSkeletonProfile(skeleton);
    await library.save(motion("reject-me", "wave"));
    library.reject("reject-me", "bad hand pose");
    const archiveMotion = motion("archive-me", "sit");
    await library.save({ ...archiveMotion, frames: [archiveMotion.frames[0]!, { ...archiveMotion.frames[1]!, root: { position: [0.3, 0, 0], rotation: [0, 0, 0, 1] } }] });
    library.approve("archive-me");
    library.archive("archive-me");
    expect(await library.search({ intent: "", skeletonProfileId: skeleton.id })).toHaveLength(0);
    expect(library.getManifest("reject-me")?.rejectionReason).toBe("bad hand pose");
  });
});
