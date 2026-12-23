import { describe, expect, it } from "vitest";
import { assessMotionQuality } from "../packages/motion-ingest/src/quality.js";
import type { MotionSegment } from "../packages/motion-core/src/types.js";

const segment: MotionSegment = {
  id: "motion", actorId: "actor", skeletonProfileId: "sl-v1",
  duration: 1, sampleRate: 2, source: "ai-generated",
  frames: [
    { time: 0, root: { position: [0, 0, 0], rotation: [0, 0, 0, 1] }, joints: [{ joint: "spine", rotation: [0, 0, 0, 1] }] },
    { time: 1, root: { position: [0.2, 0, 0], rotation: [0, 0, 0, 1] }, joints: [{ joint: "spine", rotation: [0, 0, 0, 1] }] },
  ],
};
describe("motion quality gate", () => {
  it("accepts a temporally stable motion segment", () => {
    const report = assessMotionQuality(segment);
    expect(report.accepted).toBe(true);
    expect(report.metrics.maxRootSpeedMetersPerSecond).toBeCloseTo(0.2);
  });
  it("rejects implausible root speed and unstable joint sets", () => {
    const broken: MotionSegment = {
      ...segment,
      frames: [
        segment.frames[0]!,
        { ...segment.frames[1]!, root: { position: [50, 0, 0], rotation: [0, 0, 0, 1] }, joints: [] },
      ],
    };
    const report = assessMotionQuality(broken, { maxRootSpeedMetersPerSecond: 5 });
    expect(report.accepted).toBe(false);
    expect(report.issues.some((issue) => issue.code === "root-speed")).toBe(true);
    expect(report.issues.some((issue) => issue.code === "joint-set")).toBe(true);
  });
  it("checks loop seam when a loop tolerance is requested", () => {
    const report = assessMotionQuality(segment, { loopSeamToleranceDegrees: 5 });
    expect(report.issues.some((issue) => issue.code === "loop-seam")).toBe(false);
  });
});
