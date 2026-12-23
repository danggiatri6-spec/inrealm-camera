import type { SkeletonProfile } from "../../motion-core/src/types.js";

/**
 * Generated from the official Second Life Viewer avatar_skeleton.xml.
 * Source: https://github.com/secondlife/viewer/blob/20c063d9f94775d9f01e268f9a18e6ebfd356ce3/indra/newview/character/avatar_skeleton.xml
 * This records the viewer's 133-bone hierarchy; it does not imply every
 * extended/face bone is supported by every avatar mesh or animation provider.
 */
export interface SlSkeletonJoint {
  name: string;
  parent: string | null;
  support: "base" | "extended" | null;
  group: string | null;
}

export const SL_SKELETON_SOURCE_COMMIT = "20c063d9f94775d9f01e268f9a18e6ebfd356ce3";
export const SL_SKELETON_JOINTS: readonly SlSkeletonJoint[] = [
  {
    "name": "mPelvis",
    "parent": null,
    "support": "base",
    "group": "Torso"
  },
  {
    "name": "mSpine1",
    "parent": "mPelvis",
    "support": "extended",
    "group": "Spine"
  },
  {
    "name": "mSpine2",
    "parent": "mSpine1",
    "support": "extended",
    "group": "Spine"
  },
  {
    "name": "mTorso",
    "parent": "mSpine2",
    "support": "base",
    "group": "Torso"
  },
  {
    "name": "mSpine3",
    "parent": "mTorso",
    "support": "extended",
    "group": "Spine"
  },
  {
    "name": "mSpine4",
    "parent": "mSpine3",
    "support": "extended",
    "group": "Spine"
  },
  {
    "name": "mChest",
    "parent": "mSpine4",
    "support": "base",
    "group": "Torso"
  },
  {
    "name": "mNeck",
    "parent": "mChest",
    "support": "base",
    "group": "Torso"
  },
  {
    "name": "mHead",
    "parent": "mNeck",
    "support": "base",
    "group": "Torso"
  },
  {
    "name": "mSkull",
    "parent": "mHead",
    "support": "base",
    "group": "Extra"
  },
  {
    "name": "mEyeRight",
    "parent": "mHead",
    "support": "base",
    "group": "Extra"
  },
  {
    "name": "mEyeLeft",
    "parent": "mHead",
    "support": "base",
    "group": "Extra"
  },
  {
    "name": "mFaceRoot",
    "parent": "mHead",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceEyeAltRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceEyeAltLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceForeheadLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceForeheadRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceEyebrowOuterLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes"
  },
  {
    "name": "mFaceEyebrowCenterLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes"
  },
  {
    "name": "mFaceEyebrowInnerLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes"
  },
  {
    "name": "mFaceEyebrowOuterRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes"
  },
  {
    "name": "mFaceEyebrowCenterRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes"
  },
  {
    "name": "mFaceEyebrowInnerRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes"
  },
  {
    "name": "mFaceEyeLidUpperLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes"
  },
  {
    "name": "mFaceEyeLidLowerLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes"
  },
  {
    "name": "mFaceEyeLidUpperRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes"
  },
  {
    "name": "mFaceEyeLidLowerRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes"
  },
  {
    "name": "mFaceEar1Left",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Ears"
  },
  {
    "name": "mFaceEar2Left",
    "parent": "mFaceEar1Left",
    "support": "extended",
    "group": "Ears"
  },
  {
    "name": "mFaceEar1Right",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Ears"
  },
  {
    "name": "mFaceEar2Right",
    "parent": "mFaceEar1Right",
    "support": "extended",
    "group": "Ears"
  },
  {
    "name": "mFaceNoseLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceNoseCenter",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceNoseRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceCheekLowerLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceCheekUpperLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceCheekLowerRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceCheekUpperRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceJaw",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Mouth"
  },
  {
    "name": "mFaceChin",
    "parent": "mFaceJaw",
    "support": "extended",
    "group": "Mouth"
  },
  {
    "name": "mFaceTeethLower",
    "parent": "mFaceJaw",
    "support": "extended",
    "group": "Mouth"
  },
  {
    "name": "mFaceLipLowerLeft",
    "parent": "mFaceTeethLower",
    "support": "extended",
    "group": "Lips"
  },
  {
    "name": "mFaceLipLowerRight",
    "parent": "mFaceTeethLower",
    "support": "extended",
    "group": "Lips"
  },
  {
    "name": "mFaceLipLowerCenter",
    "parent": "mFaceTeethLower",
    "support": "extended",
    "group": "Lips"
  },
  {
    "name": "mFaceTongueBase",
    "parent": "mFaceTeethLower",
    "support": "extended",
    "group": "Mouth"
  },
  {
    "name": "mFaceTongueTip",
    "parent": "mFaceTongueBase",
    "support": "extended",
    "group": "Mouth"
  },
  {
    "name": "mFaceJawShaper",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceForeheadCenter",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceNoseBase",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Nose"
  },
  {
    "name": "mFaceTeethUpper",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Mouth"
  },
  {
    "name": "mFaceLipUpperLeft",
    "parent": "mFaceTeethUpper",
    "support": "extended",
    "group": "Lips"
  },
  {
    "name": "mFaceLipUpperRight",
    "parent": "mFaceTeethUpper",
    "support": "extended",
    "group": "Lips"
  },
  {
    "name": "mFaceLipCornerLeft",
    "parent": "mFaceTeethUpper",
    "support": "extended",
    "group": "Lips"
  },
  {
    "name": "mFaceLipCornerRight",
    "parent": "mFaceTeethUpper",
    "support": "extended",
    "group": "Lips"
  },
  {
    "name": "mFaceLipUpperCenter",
    "parent": "mFaceTeethUpper",
    "support": "extended",
    "group": "Lips"
  },
  {
    "name": "mFaceEyecornerInnerLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceEyecornerInnerRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face"
  },
  {
    "name": "mFaceNoseBridge",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Nose"
  },
  {
    "name": "mCollarLeft",
    "parent": "mChest",
    "support": "base",
    "group": "Arms"
  },
  {
    "name": "mShoulderLeft",
    "parent": "mCollarLeft",
    "support": "base",
    "group": "Arms"
  },
  {
    "name": "mElbowLeft",
    "parent": "mShoulderLeft",
    "support": "base",
    "group": "Arms"
  },
  {
    "name": "mWristLeft",
    "parent": "mElbowLeft",
    "support": "base",
    "group": "Arms"
  },
  {
    "name": "mHandMiddle1Left",
    "parent": "mWristLeft",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandMiddle2Left",
    "parent": "mHandMiddle1Left",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandMiddle3Left",
    "parent": "mHandMiddle2Left",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandIndex1Left",
    "parent": "mWristLeft",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandIndex2Left",
    "parent": "mHandIndex1Left",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandIndex3Left",
    "parent": "mHandIndex2Left",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandRing1Left",
    "parent": "mWristLeft",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandRing2Left",
    "parent": "mHandRing1Left",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandRing3Left",
    "parent": "mHandRing2Left",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandPinky1Left",
    "parent": "mWristLeft",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandPinky2Left",
    "parent": "mHandPinky1Left",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandPinky3Left",
    "parent": "mHandPinky2Left",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandThumb1Left",
    "parent": "mWristLeft",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandThumb2Left",
    "parent": "mHandThumb1Left",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandThumb3Left",
    "parent": "mHandThumb2Left",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mCollarRight",
    "parent": "mChest",
    "support": "base",
    "group": "Arms"
  },
  {
    "name": "mShoulderRight",
    "parent": "mCollarRight",
    "support": "base",
    "group": "Arms"
  },
  {
    "name": "mElbowRight",
    "parent": "mShoulderRight",
    "support": "base",
    "group": "Arms"
  },
  {
    "name": "mWristRight",
    "parent": "mElbowRight",
    "support": "base",
    "group": "Arms"
  },
  {
    "name": "mHandMiddle1Right",
    "parent": "mWristRight",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandMiddle2Right",
    "parent": "mHandMiddle1Right",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandMiddle3Right",
    "parent": "mHandMiddle2Right",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandIndex1Right",
    "parent": "mWristRight",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandIndex2Right",
    "parent": "mHandIndex1Right",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandIndex3Right",
    "parent": "mHandIndex2Right",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandRing1Right",
    "parent": "mWristRight",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandRing2Right",
    "parent": "mHandRing1Right",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandRing3Right",
    "parent": "mHandRing2Right",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandPinky1Right",
    "parent": "mWristRight",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandPinky2Right",
    "parent": "mHandPinky1Right",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandPinky3Right",
    "parent": "mHandPinky2Right",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandThumb1Right",
    "parent": "mWristRight",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandThumb2Right",
    "parent": "mHandThumb1Right",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mHandThumb3Right",
    "parent": "mHandThumb2Right",
    "support": "extended",
    "group": "Hand"
  },
  {
    "name": "mWingsRoot",
    "parent": "mChest",
    "support": "extended",
    "group": "Wing"
  },
  {
    "name": "mWing1Left",
    "parent": "mWingsRoot",
    "support": "extended",
    "group": "Wing"
  },
  {
    "name": "mWing2Left",
    "parent": "mWing1Left",
    "support": "extended",
    "group": "Wing"
  },
  {
    "name": "mWing3Left",
    "parent": "mWing2Left",
    "support": "extended",
    "group": "Wing"
  },
  {
    "name": "mWing4Left",
    "parent": "mWing3Left",
    "support": "extended",
    "group": "Wing"
  },
  {
    "name": "mWing4FanLeft",
    "parent": "mWing3Left",
    "support": "extended",
    "group": "Wing"
  },
  {
    "name": "mWing1Right",
    "parent": "mWingsRoot",
    "support": "extended",
    "group": "Wing"
  },
  {
    "name": "mWing2Right",
    "parent": "mWing1Right",
    "support": "extended",
    "group": "Wing"
  },
  {
    "name": "mWing3Right",
    "parent": "mWing2Right",
    "support": "extended",
    "group": "Wing"
  },
  {
    "name": "mWing4Right",
    "parent": "mWing3Right",
    "support": "extended",
    "group": "Wing"
  },
  {
    "name": "mWing4FanRight",
    "parent": "mWing3Right",
    "support": "extended",
    "group": "Wing"
  },
  {
    "name": "mHipRight",
    "parent": "mPelvis",
    "support": "base",
    "group": "Legs"
  },
  {
    "name": "mKneeRight",
    "parent": "mHipRight",
    "support": "base",
    "group": "Legs"
  },
  {
    "name": "mAnkleRight",
    "parent": "mKneeRight",
    "support": "base",
    "group": "Legs"
  },
  {
    "name": "mFootRight",
    "parent": "mAnkleRight",
    "support": "base",
    "group": "Extra"
  },
  {
    "name": "mToeRight",
    "parent": "mFootRight",
    "support": "base",
    "group": "Extra"
  },
  {
    "name": "mHipLeft",
    "parent": "mPelvis",
    "support": "base",
    "group": "Legs"
  },
  {
    "name": "mKneeLeft",
    "parent": "mHipLeft",
    "support": "base",
    "group": "Legs"
  },
  {
    "name": "mAnkleLeft",
    "parent": "mKneeLeft",
    "support": "base",
    "group": "Legs"
  },
  {
    "name": "mFootLeft",
    "parent": "mAnkleLeft",
    "support": "base",
    "group": "Extra"
  },
  {
    "name": "mToeLeft",
    "parent": "mFootLeft",
    "support": "base",
    "group": "Extra"
  },
  {
    "name": "mTail1",
    "parent": "mPelvis",
    "support": "extended",
    "group": "Tail"
  },
  {
    "name": "mTail2",
    "parent": "mTail1",
    "support": "extended",
    "group": "Tail"
  },
  {
    "name": "mTail3",
    "parent": "mTail2",
    "support": "extended",
    "group": "Tail"
  },
  {
    "name": "mTail4",
    "parent": "mTail3",
    "support": "extended",
    "group": "Tail"
  },
  {
    "name": "mTail5",
    "parent": "mTail4",
    "support": "extended",
    "group": "Tail"
  },
  {
    "name": "mTail6",
    "parent": "mTail5",
    "support": "extended",
    "group": "Tail"
  },
  {
    "name": "mGroin",
    "parent": "mPelvis",
    "support": "extended",
    "group": "Groin"
  },
  {
    "name": "mHindLimbsRoot",
    "parent": "mPelvis",
    "support": "extended",
    "group": "Limb"
  },
  {
    "name": "mHindLimb1Left",
    "parent": "mHindLimbsRoot",
    "support": "extended",
    "group": "Limb"
  },
  {
    "name": "mHindLimb2Left",
    "parent": "mHindLimb1Left",
    "support": "extended",
    "group": "Limb"
  },
  {
    "name": "mHindLimb3Left",
    "parent": "mHindLimb2Left",
    "support": "extended",
    "group": "Limb"
  },
  {
    "name": "mHindLimb4Left",
    "parent": "mHindLimb3Left",
    "support": "extended",
    "group": "Limb"
  },
  {
    "name": "mHindLimb1Right",
    "parent": "mHindLimbsRoot",
    "support": "extended",
    "group": "Limb"
  },
  {
    "name": "mHindLimb2Right",
    "parent": "mHindLimb1Right",
    "support": "extended",
    "group": "Limb"
  },
  {
    "name": "mHindLimb3Right",
    "parent": "mHindLimb2Right",
    "support": "extended",
    "group": "Limb"
  },
  {
    "name": "mHindLimb4Right",
    "parent": "mHindLimb3Right",
    "support": "extended",
    "group": "Limb"
  }
];

export const SL_NATIVE_SKELETON: SkeletonProfile = {
  id: "secondlife-avatar-skeleton",
  version: "viewer-20c063d9f94775d9f01e268f9a18e6ebfd356ce3",
  joints: SL_SKELETON_JOINTS.map((joint) => joint.name),
};

export const SL_SKELETON_PARENT_BY_JOINT: Readonly<Record<string, string | null>> =
  Object.fromEntries(SL_SKELETON_JOINTS.map((joint) => [joint.name, joint.parent]));
