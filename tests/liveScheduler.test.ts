import { describe, expect, it } from "vitest";
import { LiveMotionScheduler } from "../packages/motion-core/src/liveScheduler.js";
import type {
  MotionContext,
  MotionGenerationProvider,
  MotionGenerationRequest,
  MotionSegment,
} from "../packages/motion-core/src/types.js";

const skeleton = { id: "humanoid-v1", version: "1", joints: ["pelvis", "spine", "head"] };

const context: MotionContext = {
  actorId: "actor-1",
  skeleton,
  recentFrames: [{ time: 0, joints: [{ joint: "pelvis", rotation: [0, 0, 0, 1] }] }],
};

const validSegment: MotionSegment = {
  id: "generated-1",
  actorId: "actor-1",
  skeletonProfileId: "humanoid-v1",
  duration: 0.8,
  sampleRate: 30,
  source: "live-generated",
  frames: [
    { time: 0, joints: [{ joint: "pelvis", rotation: [0, 0, 0, 1] }] },
    { time: 0.4, joints: [{ joint: "pelvis", rotation: [0, 0.1, 0, 0.995] }] },
    { time: 0.8, joints: [{ joint: "pelvis", rotation: [0, 0, 0, 1] }] },
  ],
};

function providerReturning(segment: MotionSegment): MotionGenerationProvider {
  return {
    id: "test-provider",
    async generate(_request: MotionGenerationRequest, _signal?: AbortSignal) {
      return segment;
    },
  };
}

describe("LiveMotionScheduler", () => {
  it("queues a valid generated transition", async () => {
    const scheduler = new LiveMotionScheduler(providerReturning(validSegment));
    const result = await scheduler.request(
      { actorId: "actor-1", description: "stop and turn", durationHint: 0.8 },
      context,
    );
    expect(result?.id).toBe("generated-1");
    expect(scheduler.takeNext()?.id).toBe("generated-1");
    expect(scheduler.snapshot().queuedSegments).toBe(0);
  });

  it("rejects a segment with a mismatched skeleton", async () => {
    const bad = { ...validSegment, skeletonProfileId: "other-rig" };
    const scheduler = new LiveMotionScheduler(providerReturning(bad));
    const result = await scheduler.request(
      { actorId: "actor-1", description: "turn around" },
      context,
    );
    expect(result).toBeNull();
    expect(scheduler.snapshot().lastError).toContain("skeleton profile mismatch");
  });

  it("rejects a segment for a different actor", async () => {
    const bad = { ...validSegment, actorId: "actor-2" };
    const scheduler = new LiveMotionScheduler(providerReturning(bad));
    const result = await scheduler.request(
      { actorId: "actor-1", description: "sit down" },
      context,
    );
    expect(result).toBeNull();
    expect(scheduler.snapshot().lastError).toContain("actorId");
  });
});
