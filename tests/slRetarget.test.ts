import { describe, expect, it } from "vitest";
import { parseBvh } from "../packages/motion-ingest/src/bvh.js";
import { retargetBvhToSl, validateRetargetProfile, type ExplicitRetargetProfile } from "../packages/motion-ingest/src/retarget.js";
import { SL_BASE_JOINTS, SL_BIND_POSE_BY_JOINT, SL_EXTENDED_JOINTS, SL_NATIVE_SKELETON, SL_SKELETON_JOINTS, SL_SKELETON_PARENT_BY_JOINT, SL_SKELETON_SOURCE_COMMIT } from "../packages/motion-ingest/src/slSkeleton.js";

const bvh = `HIERARCHY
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

const profile: ExplicitRetargetProfile = {
 id: "test-mixamo-to-sl",
 version: "1",
 sourceSkeletonId: "mixamo-test",
 targetSkeletonId: SL_NATIVE_SKELETON.id,
 jointMap: { Hips: "mPelvis", Spine: "mTorso", Head: "mHead" },
 translationScale: 0.01,
 positionAxisMap: [1, 3, -2],
};

describe("official SL skeleton retarget boundary", () => {
 it("tracks all 133 unique bones and their parent hierarchy from the viewer source", () => {
  expect(SL_SKELETON_JOINTS).toHaveLength(133);
  expect(new Set(SL_NATIVE_SKELETON.joints).size).toBe(133);
  expect(SL_SKELETON_JOINTS[0]).toMatchObject({ name: "mPelvis", parent: null, support: "base" });
  expect(SL_SKELETON_PARENT_BY_JOINT.mTorso).toBe("mSpine2");
  expect(SL_SKELETON_SOURCE_COMMIT).toMatch(/^[a-f0-9]{40}$/);
 });
 it("retains official bind transforms and distinguishes base from extended joints", () => {
  expect(SL_BIND_POSE_BY_JOINT.mPelvis?.position).toEqual([0, 0, 1.067]);
  expect(SL_BIND_POSE_BY_JOINT.mPelvis?.pivot).toEqual([0, 0, 1.067015]);
  expect(SL_BIND_POSE_BY_JOINT.mHead?.parent).toBe("mNeck");
  expect(SL_BASE_JOINTS).toContain("mPelvis");
  expect(SL_BASE_JOINTS).toContain("mHead");
  expect(SL_EXTENDED_JOINTS).toContain("mFaceJaw");
  expect(SL_EXTENDED_JOINTS).toContain("mHandIndex1Left");
  expect(SL_BASE_JOINTS.length + SL_EXTENDED_JOINTS.length).toBe(133);
 });
 it("validates exact target names and rejects duplicate target mappings", () => {
  expect(validateRetargetProfile(profile).valid).toBe(true);
  const invalid = { ...profile, jointMap: { Hips: "mPelvis", Pelvis: "mPelvis", Spine: "not-a-bone" } };
  const result = validateRetargetProfile(invalid);
  expect(result.valid).toBe(false);
  expect(result.errors.join(" ")).toContain("Duplicate target mapping");
  expect(result.errors.join(" ")).toContain("Unknown target joint");
 });
 it("retargets only through an explicit source-to-SL map and preserves the SL profile identity", () => {
  const result = retargetBvhToSl(parseBvh(bvh), profile, { id: "motion-sl", actorId: "actor-1" });
  expect(result.segment.skeletonProfileId).toBe(SL_NATIVE_SKELETON.id);
  const rootPosition = result.segment.frames[1]?.root?.position;
  expect(rootPosition?.[0]).toBeCloseTo(0.01, 8);
  expect(rootPosition?.[1]).toBeCloseTo(0, 8);
  expect(rootPosition?.[2]).toBeCloseTo(0, 8);
  expect(result.segment.frames[0]?.joints.map((joint) => joint.joint)).toEqual(["mTorso", "mHead"]);
  expect(result.unmappedJoints).toEqual([]);
 });
 it("requires the BVH root to map to the actual SL root", () => {
  expect(() => retargetBvhToSl(parseBvh(bvh), {
   ...profile, jointMap: { Hips: "mTorso", Spine: "mSpine2", Head: "mHead" },
  }, { id: "bad", actorId: "actor-1" })).toThrow("mPelvis");
 });
 it("can reject unmapped source joints when strict mode is requested", () => {
  const withExtra = bvh.replace("JOINT Spine", "JOINT UnmappedSpine");
  expect(() => retargetBvhToSl(parseBvh(withExtra), profile, { id: "strict", actorId: "actor-1" }, { strictJointMap: true }))
   .toThrow("Unmapped BVH joints");
 });
});
