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
  it("keeps BVH provenance caller-supplied instead of assuming every file came from Kimodo", () => {
    const result = bvhToMotionSegment(parseBvh(sample), {
      id: "sl-avatar-v1", version: "1", joints: ["pelvis", "spine", "head"],
    }, { id: "motion-imported", actorId: "actor-1" }, {
      jointMap: { Hips: "pelvis", Spine: "spine", Head: "head" },
      source: "library",
      tags: ["walk", "imported"],
    });
    expect(result.segment.source).toBe("library");
    expect(result.segment.metadata).toEqual({ tags: ["walk", "imported"] });
  });
  it("rejects invalid basis quaternions, axis maps and ambiguous duplicate source names", () => {
    const document = parseBvh(sample);
    const skeleton = { id: "sl", version: "1", joints: ["pelvis", "spine", "head"] };
    const identity = { id: "motion-invalid", actorId: "actor-1" };
    const jointMap = { Hips: "pelvis", Spine: "spine", Head: "head" };
    expect(() => bvhToMotionSegment(document, skeleton, identity, {
      jointMap, basisRotation: [0, 0, 0, 0],
    })).toThrow("non-zero quaternion");
    expect(() => bvhToMotionSegment(document, skeleton, identity, {
      jointMap, positionAxisMap: [1, 1, 3],
    })).toThrow("signed permutation");
    expect(() => bvhToMotionSegment(document, skeleton, identity, {
      jointMap, positionAxisMap: [1, 4, 3],
    })).toThrow("positionAxisMap");
    const duplicateNames = parseBvh(sample.replace("JOINT Head", "JOINT Spine"));
    expect(() => bvhToMotionSegment(duplicateNames, skeleton, identity, {
      jointMap,
    })).toThrow("must be unique");
  });
  it("applies per-joint bind-pose basis correction without changing other joints", () => {
    const document = parseBvh(sample.replace("1 0 0 10 0 0", "1 0 0 0 0 0"));
    const correction: [number, number, number, number] = [0, 0, Math.SQRT1_2, Math.SQRT1_2];
    const result = bvhToMotionSegment(document, {
      id: "sl-avatar-v1", version: "1", joints: ["pelvis", "spine", "head"],
    }, { id: "motion-bind", actorId: "actor-1" }, {
      jointMap: { Hips: "pelvis", Spine: "spine", Head: "head" },
      jointBasisRotations: { Spine: correction },
    });
    const spine = result.segment.frames[0]?.joints.find((joint) => joint.joint === "spine");
    const head = result.segment.frames[0]?.joints.find((joint) => joint.joint === "head");
    expect(spine?.rotation[2]).toBeCloseTo(0);
    expect(head?.rotation).toEqual([0, 0, 0, 1]);
  });
  it("rejects zero per-joint bind-pose correction", () => {
    expect(() => bvhToMotionSegment(parseBvh(sample), {
      id: "sl-avatar-v1", version: "1", joints: ["pelvis", "spine", "head"],
    }, { id: "motion-invalid-bind", actorId: "actor-1" }, {
      jointMap: { Hips: "pelvis", Spine: "spine", Head: "head" },
      jointBasisRotations: { Spine: [0, 0, 0, 0] },
    })).toThrow("must be non-zero");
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
