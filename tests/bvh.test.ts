import { describe, expect, it } from "vitest";
import { bvhToMotionSegment, parseBvh } from "../packages/motion-ingest/src/bvh.js";

const sample = `HIERARCHY
ROOT Hips
{
  OFFSET 0 0 0
  CHANNELS 6 Xposition Yposition Zposition Zrotation Xrotation Yrotation
  JOINT Spine
  {
    OFFSET 0 10 0
    CHANNELS 3 Zrotation Xrotation Yrotation
    JOINT Head
    {
      OFFSET 0 10 0
      CHANNELS 3 Zrotation Xrotation Yrotation
      End Site { OFFSET 0 5 0 }
    }
  }
}
MOTION
Frames: 2
Frame Time: 0.0333333
0 0 0 0 0 0 0 0 0 0 0 0
1 0 0 10 0 0 0 0 0 0 0 0
`;

describe("BVH ingestion", () => {
  it("parses hierarchy, channels, end sites and frame rows", () => {
    const document = parseBvh(sample);
    expect(document.frameCount).toBe(2);
    expect(document.root.name).toBe("Hips");
    expect(document.root.children[0]?.name).toBe("Spine");
    expect(document.channelFrames[1]).toHaveLength(12);
  });
  it("converts BVH into canonical motion frames with configurable name mapping", () => {
    const document = parseBvh(sample);
    const result = bvhToMotionSegment(document, {
      id: "sl-avatar-v1", version: "1", joints: ["pelvis", "spine", "head"],
    }, { id: "motion-1", actorId: "actor-1" }, {
      jointMap: { Hips: "pelvis", Spine: "spine", Head: "head" },
      translationScale: 0.01,
      strictJointMap: true,
    });
    expect(result.unmappedJoints).toEqual([]);
    expect(result.segment.frames).toHaveLength(2);
    expect(result.segment.frames[1]?.root?.position[0]).toBeCloseTo(0.01);
    expect(result.segment.frames[1]?.joints.map((joint) => joint.joint)).toEqual(["spine", "head"]);
    expect(result.segment.sampleRate).toBeCloseTo(30, 1);
  });
  it("rejects malformed or incomplete BVH input", () => {
    expect(() => parseBvh("HIERARCHY ROOT")).toThrow();
    expect(() => parseBvh(sample.replace("Frames: 2", "Frames: 3"))).toThrow();
  });
  it("rejects an unmapped root when converting", () => {
    const document = parseBvh(sample);
    expect(() => bvhToMotionSegment(document, { id: "sl", version: "1", joints: ["pelvis"] }, {
      id: "motion", actorId: "actor",
    })).toThrow("root joint");
  });
  it("supports signed axis remapping for source-to-target up-axis conversion", () => {
    const shifted = sample.replace("1 0 0 10 0 0", "1 2 3 10 0 0");
    const document = parseBvh(shifted);
    const result = bvhToMotionSegment(document, {
      id: "sl-avatar-v1", version: "1", joints: ["pelvis", "spine", "head"],
    }, { id: "motion-axis", actorId: "actor-1" }, {
      jointMap: { Hips: "pelvis", Spine: "spine", Head: "head" },
      translationScale: 1,
      positionAxisMap: [1, 3, -2],
    });
    expect(result.segment.frames[1]?.root?.position).toEqual([1, 3, -2]);
  });
});
