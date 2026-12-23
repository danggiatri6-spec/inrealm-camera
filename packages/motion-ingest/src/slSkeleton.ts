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
  aliases: string;
  connected: boolean;
  position: readonly [number, number, number];
  rotationEuler: readonly [number, number, number];
  pivot: readonly [number, number, number];
  scale: readonly [number, number, number];
  end: readonly [number, number, number];
}

export const SL_SKELETON_SOURCE_COMMIT = "20c063d9f94775d9f01e268f9a18e6ebfd356ce3";
export const SL_SKELETON_JOINTS: readonly SlSkeletonJoint[] = [
  {
    "name": "mPelvis",
    "parent": null,
    "support": "base",
    "group": "Torso",
    "aliases": "hip avatar_mPelvis",
    "connected": false,
    "position": [
      0,
      0,
      1.067
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      0,
      1.067015
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      0,
      0.084
    ]
  },
  {
    "name": "mSpine1",
    "parent": "mPelvis",
    "support": "extended",
    "group": "Spine",
    "aliases": "avatar_mSpine1",
    "connected": true,
    "position": [
      0,
      0,
      0.084
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      0,
      0.084073
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      0,
      -0.084
    ]
  },
  {
    "name": "mSpine2",
    "parent": "mSpine1",
    "support": "extended",
    "group": "Spine",
    "aliases": "avatar_mSpine2",
    "connected": true,
    "position": [
      0,
      0,
      -0.084
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      0,
      -0.084073
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      0,
      0.084
    ]
  },
  {
    "name": "mTorso",
    "parent": "mSpine2",
    "support": "base",
    "group": "Torso",
    "aliases": "abdomen avatar_mTorso",
    "connected": true,
    "position": [
      0,
      0,
      0.084
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      0,
      0.084073
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.015,
      0,
      0.205
    ]
  },
  {
    "name": "mSpine3",
    "parent": "mTorso",
    "support": "extended",
    "group": "Spine",
    "aliases": "avatar_mSpine3",
    "connected": true,
    "position": [
      -0.015,
      0,
      0.205
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.015368,
      0,
      0.204877
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.015,
      0,
      -0.205
    ]
  },
  {
    "name": "mSpine4",
    "parent": "mSpine3",
    "support": "extended",
    "group": "Spine",
    "aliases": "avatar_mSpine4",
    "connected": true,
    "position": [
      0.015,
      0,
      -0.205
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.015368,
      0,
      -0.204877
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.015,
      0,
      0.205
    ]
  },
  {
    "name": "mChest",
    "parent": "mSpine4",
    "support": "base",
    "group": "Torso",
    "aliases": "chest avatar_mChest",
    "connected": true,
    "position": [
      -0.015,
      0,
      0.205
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.015368,
      0,
      0.204877
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.01,
      0,
      0.25
    ]
  },
  {
    "name": "mNeck",
    "parent": "mChest",
    "support": "base",
    "group": "Torso",
    "aliases": "neck avatar_mNeck",
    "connected": true,
    "position": [
      -0.01,
      0,
      0.251
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.009507,
      0,
      0.251108
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      0,
      0.077
    ]
  },
  {
    "name": "mHead",
    "parent": "mNeck",
    "support": "base",
    "group": "Torso",
    "aliases": "head avatar_mHead",
    "connected": true,
    "position": [
      0,
      0,
      0.076
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      0,
      0.07563
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      0,
      0.079
    ]
  },
  {
    "name": "mSkull",
    "parent": "mHead",
    "support": "base",
    "group": "Extra",
    "aliases": "figureHair avatar_mSkull",
    "connected": false,
    "position": [
      0,
      0,
      0.079
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      0,
      0.079
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      0,
      0.033
    ]
  },
  {
    "name": "mEyeRight",
    "parent": "mHead",
    "support": "base",
    "group": "Extra",
    "aliases": "avatar_mEyeRight",
    "connected": false,
    "position": [
      0.098,
      -0.036,
      0.079
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.098466,
      -0.036,
      0.079
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.025,
      0,
      0
    ]
  },
  {
    "name": "mEyeLeft",
    "parent": "mHead",
    "support": "base",
    "group": "Extra",
    "aliases": "avatar_mEyeLeft",
    "connected": false,
    "position": [
      0.098,
      0.036,
      0.079
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.098461,
      0.036,
      0.079
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.025,
      0,
      0
    ]
  },
  {
    "name": "mFaceRoot",
    "parent": "mHead",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceRoot",
    "connected": false,
    "position": [
      0.025,
      0,
      0.045
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.025,
      0,
      0.045
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.02,
      0,
      0
    ]
  },
  {
    "name": "mFaceEyeAltRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceEyeAltRight",
    "connected": false,
    "position": [
      0.073,
      -0.036,
      0.034
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.073466,
      -0.036,
      0.03393
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.025,
      0,
      0
    ]
  },
  {
    "name": "mFaceEyeAltLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceEyeAltLeft",
    "connected": false,
    "position": [
      0.073,
      0.036,
      0.034
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.073461,
      0.036,
      0.03393
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.025,
      0,
      0
    ]
  },
  {
    "name": "mFaceForeheadLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceForeheadLeft",
    "connected": false,
    "position": [
      0.061,
      0.035,
      0.083
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.061,
      0.035,
      0.083
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.024,
      0.004,
      0.018
    ]
  },
  {
    "name": "mFaceForeheadRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceForeheadRight",
    "connected": false,
    "position": [
      0.061,
      -0.035,
      0.083
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.061,
      -0.035,
      0.083
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.024,
      -0.004,
      0.018
    ]
  },
  {
    "name": "mFaceEyebrowOuterLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes",
    "aliases": "avatar_mFaceEyebrowOuterLeft",
    "connected": false,
    "position": [
      0.064,
      0.051,
      0.048
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.064,
      0.051,
      0.048
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.023,
      0.013,
      0
    ]
  },
  {
    "name": "mFaceEyebrowCenterLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes",
    "aliases": "avatar_mFaceEyebrowCenterLeft",
    "connected": false,
    "position": [
      0.07,
      0.043,
      0.056
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.07,
      0.043,
      0.056
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.027,
      0,
      0
    ]
  },
  {
    "name": "mFaceEyebrowInnerLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes",
    "aliases": "avatar_mFaceEyebrowInnerLeft",
    "connected": false,
    "position": [
      0.075,
      0.022,
      0.051
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.075,
      0.022,
      0.051
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.026,
      0,
      0
    ]
  },
  {
    "name": "mFaceEyebrowOuterRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes",
    "aliases": "avatar_mFaceEyebrowOuterRight",
    "connected": false,
    "position": [
      0.064,
      -0.051,
      0.048
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.064,
      -0.051,
      0.048
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.023,
      -0.013,
      0
    ]
  },
  {
    "name": "mFaceEyebrowCenterRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes",
    "aliases": "avatar_mFaceEyebrowCenterRight",
    "connected": false,
    "position": [
      0.07,
      -0.043,
      0.056
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.07,
      -0.043,
      0.056
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.027,
      0,
      0
    ]
  },
  {
    "name": "mFaceEyebrowInnerRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes",
    "aliases": "avatar_mFaceEyebrowInnerRight",
    "connected": false,
    "position": [
      0.075,
      -0.022,
      0.051
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.075,
      -0.022,
      0.051
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.026,
      0,
      0
    ]
  },
  {
    "name": "mFaceEyeLidUpperLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes",
    "aliases": "avatar_mFaceEyeLidUpperLeft",
    "connected": false,
    "position": [
      0.073,
      0.036,
      0.034
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.073,
      0.036,
      0.034
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.027,
      0,
      0.005
    ]
  },
  {
    "name": "mFaceEyeLidLowerLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes",
    "aliases": "avatar_mFaceEyeLidLowerLeft",
    "connected": false,
    "position": [
      0.073,
      0.036,
      0.034
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.073,
      0.036,
      0.034
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.024,
      0,
      -0.007
    ]
  },
  {
    "name": "mFaceEyeLidUpperRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes",
    "aliases": "avatar_mFaceEyeLidUpperRight",
    "connected": false,
    "position": [
      0.073,
      -0.036,
      0.034
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.073,
      -0.036,
      0.034
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.027,
      0,
      0.005
    ]
  },
  {
    "name": "mFaceEyeLidLowerRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Eyes",
    "aliases": "avatar_mFaceEyeLidLowerRight",
    "connected": false,
    "position": [
      0.073,
      -0.036,
      0.034
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.073,
      -0.036,
      0.034
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.024,
      0,
      -0.007
    ]
  },
  {
    "name": "mFaceEar1Left",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Ears",
    "aliases": "avatar_mFaceEar1Left",
    "connected": false,
    "position": [
      0,
      0.08,
      0.002
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      0.08,
      0.002
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.019,
      0.018,
      0.025
    ]
  },
  {
    "name": "mFaceEar2Left",
    "parent": "mFaceEar1Left",
    "support": "extended",
    "group": "Ears",
    "aliases": "avatar_mFaceEar2Left",
    "connected": true,
    "position": [
      -0.019,
      0.018,
      0.025
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.019,
      0.018,
      0.025
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      0,
      0.033
    ]
  },
  {
    "name": "mFaceEar1Right",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Ears",
    "aliases": "avatar_mFaceEar1Right",
    "connected": false,
    "position": [
      0,
      -0.08,
      0.002
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      -0.08,
      0.002
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.019,
      -0.018,
      0.025
    ]
  },
  {
    "name": "mFaceEar2Right",
    "parent": "mFaceEar1Right",
    "support": "extended",
    "group": "Ears",
    "aliases": "avatar_mFaceEar2Right",
    "connected": true,
    "position": [
      -0.019,
      -0.018,
      0.025
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.019,
      -0.018,
      0.025
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      0,
      0.033
    ]
  },
  {
    "name": "mFaceNoseLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceNoseLeft",
    "connected": false,
    "position": [
      0.086,
      0.015,
      -0.004
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.086,
      0.015,
      -0.004
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.015,
      0.004,
      0
    ]
  },
  {
    "name": "mFaceNoseCenter",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceNoseCenter",
    "connected": false,
    "position": [
      0.102,
      0,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.102,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.025,
      0,
      0
    ]
  },
  {
    "name": "mFaceNoseRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceNoseRight",
    "connected": false,
    "position": [
      0.086,
      -0.015,
      -0.004
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.086,
      -0.015,
      -0.004
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.015,
      -0.004,
      0
    ]
  },
  {
    "name": "mFaceCheekLowerLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceCheekLowerLeft",
    "connected": false,
    "position": [
      0.05,
      0.034,
      -0.031
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.05,
      0.034,
      -0.031
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.013,
      0.03,
      0
    ]
  },
  {
    "name": "mFaceCheekUpperLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceCheekUpperLeft",
    "connected": false,
    "position": [
      0.07,
      0.034,
      -0.005
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.07,
      0.034,
      -0.005
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.022,
      0.015,
      0
    ]
  },
  {
    "name": "mFaceCheekLowerRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceCheekLowerRight",
    "connected": false,
    "position": [
      0.05,
      -0.034,
      -0.031
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.05,
      -0.034,
      -0.031
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.013,
      -0.03,
      0
    ]
  },
  {
    "name": "mFaceCheekUpperRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceCheekUpperRight",
    "connected": false,
    "position": [
      0.07,
      -0.034,
      -0.005
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.07,
      -0.034,
      -0.005
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.022,
      -0.015,
      0
    ]
  },
  {
    "name": "mFaceJaw",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Mouth",
    "aliases": "avatar_mFaceJaw",
    "connected": false,
    "position": [
      -0.001,
      0,
      -0.015
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.001,
      0,
      -0.015
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.059,
      0,
      -0.039
    ]
  },
  {
    "name": "mFaceChin",
    "parent": "mFaceJaw",
    "support": "extended",
    "group": "Mouth",
    "aliases": "avatar_mFaceChin",
    "connected": false,
    "position": [
      0.074,
      0,
      -0.054
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.074,
      0,
      -0.054
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.021,
      0,
      -0.018
    ]
  },
  {
    "name": "mFaceTeethLower",
    "parent": "mFaceJaw",
    "support": "extended",
    "group": "Mouth",
    "aliases": "avatar_mFaceTeethLower",
    "connected": false,
    "position": [
      0.021,
      0,
      -0.039
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.021,
      0,
      -0.039
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.035,
      0,
      0
    ]
  },
  {
    "name": "mFaceLipLowerLeft",
    "parent": "mFaceTeethLower",
    "support": "extended",
    "group": "Lips",
    "aliases": "avatar_mFaceLipLowerLeft",
    "connected": false,
    "position": [
      0.045,
      0,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.045,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.034,
      0.017,
      0.005
    ]
  },
  {
    "name": "mFaceLipLowerRight",
    "parent": "mFaceTeethLower",
    "support": "extended",
    "group": "Lips",
    "aliases": "avatar_mFaceLipLowerRight",
    "connected": false,
    "position": [
      0.045,
      0,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.045,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.034,
      -0.017,
      0.005
    ]
  },
  {
    "name": "mFaceLipLowerCenter",
    "parent": "mFaceTeethLower",
    "support": "extended",
    "group": "Lips",
    "aliases": "avatar_mFaceLipLowerCenter",
    "connected": false,
    "position": [
      0.045,
      0,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.045,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.04,
      0,
      0.002
    ]
  },
  {
    "name": "mFaceTongueBase",
    "parent": "mFaceTeethLower",
    "support": "extended",
    "group": "Mouth",
    "aliases": "avatar_mFaceTongueBase",
    "connected": false,
    "position": [
      0.039,
      0,
      0.005
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.039,
      0,
      0.005
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.022,
      0,
      0.007
    ]
  },
  {
    "name": "mFaceTongueTip",
    "parent": "mFaceTongueBase",
    "support": "extended",
    "group": "Mouth",
    "aliases": "avatar_mFaceTongueTip",
    "connected": true,
    "position": [
      0.022,
      0,
      0.007
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.022,
      0,
      0.007
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.01,
      0,
      0
    ]
  },
  {
    "name": "mFaceJawShaper",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceJawShaper",
    "connected": false,
    "position": [
      0,
      0,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.017,
      0,
      0
    ]
  },
  {
    "name": "mFaceForeheadCenter",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceForeheadCenter",
    "connected": false,
    "position": [
      0.069,
      0,
      0.065
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.069,
      0,
      0.065
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.036,
      0,
      0
    ]
  },
  {
    "name": "mFaceNoseBase",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Nose",
    "aliases": "avatar_mFaceNoseBase",
    "connected": false,
    "position": [
      0.094,
      0,
      -0.016
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.094,
      0,
      -0.016
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.014,
      0,
      0
    ]
  },
  {
    "name": "mFaceTeethUpper",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Mouth",
    "aliases": "avatar_mFaceTeethUpper",
    "connected": false,
    "position": [
      0.02,
      0,
      -0.03
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.02,
      0,
      -0.03
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.035,
      0,
      0
    ]
  },
  {
    "name": "mFaceLipUpperLeft",
    "parent": "mFaceTeethUpper",
    "support": "extended",
    "group": "Lips",
    "aliases": "avatar_mFaceLipUpperLeft",
    "connected": false,
    "position": [
      0.045,
      0,
      -0.003
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.045,
      0,
      -0.003
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.041,
      0.015,
      0
    ]
  },
  {
    "name": "mFaceLipUpperRight",
    "parent": "mFaceTeethUpper",
    "support": "extended",
    "group": "Lips",
    "aliases": "avatar_mFaceLipUpperRight",
    "connected": false,
    "position": [
      0.045,
      0,
      -0.003
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.045,
      0,
      -0.003
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.041,
      -0.015,
      0
    ]
  },
  {
    "name": "mFaceLipCornerLeft",
    "parent": "mFaceTeethUpper",
    "support": "extended",
    "group": "Lips",
    "aliases": "avatar_mFaceLipCornerLeft",
    "connected": false,
    "position": [
      0.028,
      -0.019,
      -0.01
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.028,
      -0.019,
      -0.01
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.045,
      0.051,
      0
    ]
  },
  {
    "name": "mFaceLipCornerRight",
    "parent": "mFaceTeethUpper",
    "support": "extended",
    "group": "Lips",
    "aliases": "avatar_mFaceLipCornerRight",
    "connected": false,
    "position": [
      0.028,
      0.019,
      -0.01
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.028,
      0.019,
      -0.01
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.045,
      -0.051,
      0
    ]
  },
  {
    "name": "mFaceLipUpperCenter",
    "parent": "mFaceTeethUpper",
    "support": "extended",
    "group": "Lips",
    "aliases": "avatar_mFaceLipUpperCenter",
    "connected": false,
    "position": [
      0.045,
      0,
      -0.003
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.045,
      0,
      -0.003
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.043,
      0,
      0.002
    ]
  },
  {
    "name": "mFaceEyecornerInnerLeft",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceEyecornerInnerLeft",
    "connected": false,
    "position": [
      0.075,
      0.017,
      0.032
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.075,
      0.017,
      0.032
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.016,
      0,
      0
    ]
  },
  {
    "name": "mFaceEyecornerInnerRight",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Face",
    "aliases": "avatar_mFaceEyecornerInnerRight",
    "connected": false,
    "position": [
      0.075,
      -0.017,
      0.032
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.075,
      -0.017,
      0.032
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.016,
      0,
      0
    ]
  },
  {
    "name": "mFaceNoseBridge",
    "parent": "mFaceRoot",
    "support": "extended",
    "group": "Nose",
    "aliases": "avatar_mFaceNoseBridge",
    "connected": false,
    "position": [
      0.091,
      0,
      0.02
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.091,
      0,
      0.02
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.015,
      0,
      0.008
    ]
  },
  {
    "name": "mCollarLeft",
    "parent": "mChest",
    "support": "base",
    "group": "Arms",
    "aliases": "lCollar avatar_mCollarLeft",
    "connected": false,
    "position": [
      -0.021,
      0.085,
      0.165
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.020927,
      0.084665,
      0.165396
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      0.079,
      0
    ]
  },
  {
    "name": "mShoulderLeft",
    "parent": "mCollarLeft",
    "support": "base",
    "group": "Arms",
    "aliases": "lShldr avatar_mShoulderLeft",
    "connected": true,
    "position": [
      0,
      0.079,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      0.079,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      0.247,
      0
    ]
  },
  {
    "name": "mElbowLeft",
    "parent": "mShoulderLeft",
    "support": "base",
    "group": "Arms",
    "aliases": "lForeArm avatar_mElbowLeft",
    "connected": true,
    "position": [
      0,
      0.248,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      0.248,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      0.205,
      0
    ]
  },
  {
    "name": "mWristLeft",
    "parent": "mElbowLeft",
    "support": "base",
    "group": "Arms",
    "aliases": "lHand avatar_mWristLeft",
    "connected": true,
    "position": [
      0,
      0.205,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      0.204846,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      0.06,
      0
    ]
  },
  {
    "name": "mHandMiddle1Left",
    "parent": "mWristLeft",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandMiddle1Left",
    "connected": false,
    "position": [
      0.013,
      0.101,
      0.015
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.013,
      0.101,
      0.015
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.001,
      0.04,
      -0.006
    ]
  },
  {
    "name": "mHandMiddle2Left",
    "parent": "mHandMiddle1Left",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandMiddle2Left",
    "connected": true,
    "position": [
      -0.001,
      0.04,
      -0.006
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.001,
      0.04,
      -0.006
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.001,
      0.049,
      -0.008
    ]
  },
  {
    "name": "mHandMiddle3Left",
    "parent": "mHandMiddle2Left",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandMiddle3Left",
    "connected": true,
    "position": [
      -0.001,
      0.049,
      -0.008
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.001,
      0.049,
      -0.008
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.002,
      0.033,
      -0.006
    ]
  },
  {
    "name": "mHandIndex1Left",
    "parent": "mWristLeft",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandIndex1Left",
    "connected": false,
    "position": [
      0.038,
      0.097,
      0.015
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.038,
      0.097,
      0.015
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.017,
      0.036,
      -0.006
    ]
  },
  {
    "name": "mHandIndex2Left",
    "parent": "mHandIndex1Left",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandIndex2Left",
    "connected": true,
    "position": [
      0.017,
      0.036,
      -0.006
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.017,
      0.036,
      -0.006
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.014,
      0.032,
      -0.006
    ]
  },
  {
    "name": "mHandIndex3Left",
    "parent": "mHandIndex2Left",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandIndex3Left",
    "connected": true,
    "position": [
      0.014,
      0.032,
      -0.006
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.014,
      0.032,
      -0.006
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.011,
      0.025,
      -0.004
    ]
  },
  {
    "name": "mHandRing1Left",
    "parent": "mWristLeft",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandRing1Left",
    "connected": false,
    "position": [
      -0.01,
      0.099,
      0.009
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.01,
      0.099,
      0.009
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.013,
      0.038,
      -0.008
    ]
  },
  {
    "name": "mHandRing2Left",
    "parent": "mHandRing1Left",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandRing2Left",
    "connected": true,
    "position": [
      -0.013,
      0.038,
      -0.008
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.013,
      0.038,
      -0.008
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.013,
      0.04,
      -0.009
    ]
  },
  {
    "name": "mHandRing3Left",
    "parent": "mHandRing2Left",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandRing3Left",
    "connected": true,
    "position": [
      -0.013,
      0.04,
      -0.009
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.013,
      0.04,
      -0.009
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.01,
      0.028,
      -0.006
    ]
  },
  {
    "name": "mHandPinky1Left",
    "parent": "mWristLeft",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandPinky1Left",
    "connected": false,
    "position": [
      -0.031,
      0.095,
      0.003
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.031,
      0.095,
      0.003
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.024,
      0.025,
      -0.006
    ]
  },
  {
    "name": "mHandPinky2Left",
    "parent": "mHandPinky1Left",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandPinky2Left",
    "connected": true,
    "position": [
      -0.024,
      0.025,
      -0.006
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.024,
      0.025,
      -0.006
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.015,
      0.018,
      -0.004
    ]
  },
  {
    "name": "mHandPinky3Left",
    "parent": "mHandPinky2Left",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandPinky3Left",
    "connected": true,
    "position": [
      -0.015,
      0.018,
      -0.004
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.015,
      0.018,
      -0.004
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.013,
      0.016,
      -0.004
    ]
  },
  {
    "name": "mHandThumb1Left",
    "parent": "mWristLeft",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandThumb1Left",
    "connected": false,
    "position": [
      0.031,
      0.026,
      0.004
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.031,
      0.026,
      0.004
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.028,
      0.032,
      0
    ]
  },
  {
    "name": "mHandThumb2Left",
    "parent": "mHandThumb1Left",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandThumb2Left",
    "connected": true,
    "position": [
      0.028,
      0.032,
      -0.001
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.028,
      0.032,
      -0.001
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.023,
      0.031,
      0
    ]
  },
  {
    "name": "mHandThumb3Left",
    "parent": "mHandThumb2Left",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandThumb3Left",
    "connected": true,
    "position": [
      0.023,
      0.031,
      -0.001
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.023,
      0.031,
      -0.001
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.015,
      0.025,
      0
    ]
  },
  {
    "name": "mCollarRight",
    "parent": "mChest",
    "support": "base",
    "group": "Arms",
    "aliases": "rCollar avatar_mCollarRight",
    "connected": false,
    "position": [
      -0.021,
      -0.085,
      0.165
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.020927,
      -0.085,
      0.165396
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      -0.079,
      0
    ]
  },
  {
    "name": "mShoulderRight",
    "parent": "mCollarRight",
    "support": "base",
    "group": "Arms",
    "aliases": "rShldr avatar_mShoulderRight",
    "connected": true,
    "position": [
      0,
      -0.079,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      -0.079418,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      -0.247,
      0
    ]
  },
  {
    "name": "mElbowRight",
    "parent": "mShoulderRight",
    "support": "base",
    "group": "Arms",
    "aliases": "rForeArm avatar_mElbowRight",
    "connected": true,
    "position": [
      0,
      -0.248,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      -0.248,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      -0.205,
      0
    ]
  },
  {
    "name": "mWristRight",
    "parent": "mElbowRight",
    "support": "base",
    "group": "Arms",
    "aliases": "rHand avatar_mWristRight",
    "connected": true,
    "position": [
      0,
      -0.205,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0,
      -0.205,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0,
      -0.06,
      0
    ]
  },
  {
    "name": "mHandMiddle1Right",
    "parent": "mWristRight",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandMiddle1Right",
    "connected": false,
    "position": [
      0.013,
      -0.101,
      0.015
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.013,
      -0.101,
      0.015
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.001,
      -0.04,
      -0.006
    ]
  },
  {
    "name": "mHandMiddle2Right",
    "parent": "mHandMiddle1Right",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandMiddle2Right",
    "connected": true,
    "position": [
      -0.001,
      -0.04,
      -0.006
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.001,
      -0.04,
      -0.006
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.001,
      -0.049,
      -0.008
    ]
  },
  {
    "name": "mHandMiddle3Right",
    "parent": "mHandMiddle2Right",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandMiddle3Right",
    "connected": true,
    "position": [
      -0.001,
      -0.049,
      -0.008
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.001,
      -0.049,
      -0.008
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.002,
      -0.033,
      -0.006
    ]
  },
  {
    "name": "mHandIndex1Right",
    "parent": "mWristRight",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandIndex1Right",
    "connected": false,
    "position": [
      0.038,
      -0.097,
      0.015
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.038,
      -0.097,
      0.015
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.017,
      -0.036,
      -0.006
    ]
  },
  {
    "name": "mHandIndex2Right",
    "parent": "mHandIndex1Right",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandIndex2Right",
    "connected": true,
    "position": [
      0.017,
      -0.036,
      -0.006
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.017,
      -0.036,
      -0.006
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.014,
      -0.032,
      -0.006
    ]
  },
  {
    "name": "mHandIndex3Right",
    "parent": "mHandIndex2Right",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandIndex3Right",
    "connected": true,
    "position": [
      0.014,
      -0.032,
      -0.006
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.014,
      -0.032,
      -0.006
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.011,
      -0.025,
      -0.004
    ]
  },
  {
    "name": "mHandRing1Right",
    "parent": "mWristRight",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandRing1Right",
    "connected": false,
    "position": [
      -0.01,
      -0.099,
      0.009
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.01,
      -0.099,
      0.009
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.013,
      -0.038,
      -0.008
    ]
  },
  {
    "name": "mHandRing2Right",
    "parent": "mHandRing1Right",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandRing2Right",
    "connected": true,
    "position": [
      -0.013,
      -0.038,
      -0.008
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.013,
      -0.038,
      -0.008
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.013,
      -0.04,
      -0.009
    ]
  },
  {
    "name": "mHandRing3Right",
    "parent": "mHandRing2Right",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandRing3Right",
    "connected": true,
    "position": [
      -0.013,
      -0.04,
      -0.009
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.013,
      -0.04,
      -0.009
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.01,
      -0.028,
      -0.006
    ]
  },
  {
    "name": "mHandPinky1Right",
    "parent": "mWristRight",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandPinky1Right",
    "connected": false,
    "position": [
      -0.031,
      -0.095,
      0.003
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.031,
      -0.095,
      0.003
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.024,
      -0.025,
      -0.006
    ]
  },
  {
    "name": "mHandPinky2Right",
    "parent": "mHandPinky1Right",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandPinky2Right",
    "connected": true,
    "position": [
      -0.024,
      -0.025,
      -0.006
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.024,
      -0.025,
      -0.006
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.015,
      -0.018,
      -0.004
    ]
  },
  {
    "name": "mHandPinky3Right",
    "parent": "mHandPinky2Right",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandPinky3Right",
    "connected": true,
    "position": [
      -0.015,
      -0.018,
      -0.004
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.015,
      -0.018,
      -0.004
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.013,
      -0.016,
      -0.004
    ]
  },
  {
    "name": "mHandThumb1Right",
    "parent": "mWristRight",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandThumb1Right",
    "connected": false,
    "position": [
      0.031,
      -0.026,
      0.004
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.031,
      -0.026,
      0.004
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.028,
      -0.032,
      0
    ]
  },
  {
    "name": "mHandThumb2Right",
    "parent": "mHandThumb1Right",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandThumb2Right",
    "connected": true,
    "position": [
      0.028,
      -0.032,
      -0.001
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.028,
      -0.032,
      -0.001
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.023,
      -0.031,
      0
    ]
  },
  {
    "name": "mHandThumb3Right",
    "parent": "mHandThumb2Right",
    "support": "extended",
    "group": "Hand",
    "aliases": "avatar_mHandThumb3Right",
    "connected": true,
    "position": [
      0.023,
      -0.031,
      -0.001
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.023,
      -0.031,
      -0.001
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.015,
      -0.025,
      0
    ]
  },
  {
    "name": "mWingsRoot",
    "parent": "mChest",
    "support": "extended",
    "group": "Wing",
    "aliases": "avatar_mWingsRoot",
    "connected": false,
    "position": [
      -0.014,
      0,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.014,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.061,
      0,
      0
    ]
  },
  {
    "name": "mWing1Left",
    "parent": "mWingsRoot",
    "support": "extended",
    "group": "Wing",
    "aliases": "avatar_mWing1Left",
    "connected": false,
    "position": [
      -0.099,
      0.105,
      0.181
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.099,
      0.105,
      0.181
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.168,
      0.169,
      0.067
    ]
  },
  {
    "name": "mWing2Left",
    "parent": "mWing1Left",
    "support": "extended",
    "group": "Wing",
    "aliases": "avatar_mWing2Left",
    "connected": true,
    "position": [
      -0.168,
      0.169,
      0.067
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.168,
      0.169,
      0.067
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.181,
      0.183,
      0
    ]
  },
  {
    "name": "mWing3Left",
    "parent": "mWing2Left",
    "support": "extended",
    "group": "Wing",
    "aliases": "avatar_mWing3Left",
    "connected": true,
    "position": [
      -0.181,
      0.183,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.181,
      0.183,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.171,
      0.173,
      0
    ]
  },
  {
    "name": "mWing4Left",
    "parent": "mWing3Left",
    "support": "extended",
    "group": "Wing",
    "aliases": "avatar_mWing4Left",
    "connected": true,
    "position": [
      -0.171,
      0.173,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.171,
      0.173,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.146,
      0.132,
      0
    ]
  },
  {
    "name": "mWing4FanLeft",
    "parent": "mWing3Left",
    "support": "extended",
    "group": "Wing",
    "aliases": "avatar_mWing4FanLeft",
    "connected": true,
    "position": [
      -0.171,
      0.173,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.171,
      0.173,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.068,
      0.062,
      -0.159
    ]
  },
  {
    "name": "mWing1Right",
    "parent": "mWingsRoot",
    "support": "extended",
    "group": "Wing",
    "aliases": "avatar_mWing1Right",
    "connected": false,
    "position": [
      -0.099,
      -0.105,
      0.181
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.099,
      -0.105,
      0.181
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.168,
      -0.169,
      0.067
    ]
  },
  {
    "name": "mWing2Right",
    "parent": "mWing1Right",
    "support": "extended",
    "group": "Wing",
    "aliases": "avatar_mWing2Right",
    "connected": true,
    "position": [
      -0.168,
      -0.169,
      0.067
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.168,
      -0.169,
      0.067
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.181,
      -0.183,
      0
    ]
  },
  {
    "name": "mWing3Right",
    "parent": "mWing2Right",
    "support": "extended",
    "group": "Wing",
    "aliases": "avatar_mWing3Right",
    "connected": true,
    "position": [
      -0.181,
      -0.183,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.181,
      -0.183,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.171,
      -0.173,
      0
    ]
  },
  {
    "name": "mWing4Right",
    "parent": "mWing3Right",
    "support": "extended",
    "group": "Wing",
    "aliases": "avatar_mWing4Right",
    "connected": true,
    "position": [
      -0.171,
      -0.173,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.171,
      -0.173,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.146,
      -0.132,
      0
    ]
  },
  {
    "name": "mWing4FanRight",
    "parent": "mWing3Right",
    "support": "extended",
    "group": "Wing",
    "aliases": "avatar_mWing4FanRight",
    "connected": true,
    "position": [
      -0.171,
      -0.173,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.171,
      -0.173,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.068,
      -0.062,
      -0.159
    ]
  },
  {
    "name": "mHipRight",
    "parent": "mPelvis",
    "support": "base",
    "group": "Legs",
    "aliases": "rThigh avatar_mHipRight",
    "connected": false,
    "position": [
      0.034,
      -0.129,
      -0.041
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.03362,
      -0.128806,
      -0.041086
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.001,
      0.049,
      -0.491
    ]
  },
  {
    "name": "mKneeRight",
    "parent": "mHipRight",
    "support": "base",
    "group": "Legs",
    "aliases": "rShin avatar_mKneeRight",
    "connected": true,
    "position": [
      -0.001,
      0.049,
      -0.491
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.00078,
      0.048635,
      -0.490922
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.029,
      0,
      -0.469
    ]
  },
  {
    "name": "mAnkleRight",
    "parent": "mKneeRight",
    "support": "base",
    "group": "Legs",
    "aliases": "rFoot avatar_mAnkleRight",
    "connected": true,
    "position": [
      -0.029,
      0,
      -0.468
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.028869,
      0,
      -0.468494
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.112,
      0,
      -0.061
    ]
  },
  {
    "name": "mFootRight",
    "parent": "mAnkleRight",
    "support": "base",
    "group": "Extra",
    "aliases": "avatar_mFootRight",
    "connected": true,
    "position": [
      0.112,
      0,
      -0.061
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.111956,
      0,
      -0.060637
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.105,
      -0.01,
      0
    ]
  },
  {
    "name": "mToeRight",
    "parent": "mFootRight",
    "support": "base",
    "group": "Extra",
    "aliases": "avatar_mToeRight",
    "connected": false,
    "position": [
      0.109,
      0,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.105399,
      -0.010408,
      -0.000104
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.02,
      0,
      0
    ]
  },
  {
    "name": "mHipLeft",
    "parent": "mPelvis",
    "support": "base",
    "group": "Legs",
    "aliases": "lThigh avatar_mHipLeft",
    "connected": false,
    "position": [
      0.034,
      0.127,
      -0.041
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.033757,
      0.126765,
      -0.040998
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.001,
      -0.046,
      -0.491
    ]
  },
  {
    "name": "mKneeLeft",
    "parent": "mHipLeft",
    "support": "base",
    "group": "Legs",
    "aliases": "lShin avatar_mKneeLeft",
    "connected": true,
    "position": [
      -0.001,
      -0.046,
      -0.491
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.000887,
      -0.045568,
      -0.491053
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.029,
      0.001,
      -0.469
    ]
  },
  {
    "name": "mAnkleLeft",
    "parent": "mKneeLeft",
    "support": "base",
    "group": "Legs",
    "aliases": "lFoot avatar_mAnkleLeft",
    "connected": true,
    "position": [
      -0.029,
      0.001,
      -0.468
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.028887,
      0.001378,
      -0.468449
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.112,
      0,
      -0.061
    ]
  },
  {
    "name": "mFootLeft",
    "parent": "mAnkleLeft",
    "support": "base",
    "group": "Extra",
    "aliases": "avatar_mFootLeft",
    "connected": true,
    "position": [
      0.112,
      0,
      -0.061
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.111956,
      0,
      -0.06062
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.105,
      0.008,
      0.001
    ]
  },
  {
    "name": "mToeLeft",
    "parent": "mFootLeft",
    "support": "base",
    "group": "Extra",
    "aliases": "avatar_mToeLeft",
    "connected": false,
    "position": [
      0.109,
      0,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.105387,
      0.00827,
      0.000871
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.02,
      0,
      0
    ]
  },
  {
    "name": "mTail1",
    "parent": "mPelvis",
    "support": "extended",
    "group": "Tail",
    "aliases": "avatar_mTail1",
    "connected": false,
    "position": [
      -0.116,
      0,
      0.047
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.116,
      0,
      0.047
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.197,
      0,
      0
    ]
  },
  {
    "name": "mTail2",
    "parent": "mTail1",
    "support": "extended",
    "group": "Tail",
    "aliases": "avatar_mTail2",
    "connected": true,
    "position": [
      -0.197,
      0,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.197,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.168,
      0,
      0
    ]
  },
  {
    "name": "mTail3",
    "parent": "mTail2",
    "support": "extended",
    "group": "Tail",
    "aliases": "avatar_mTail3",
    "connected": true,
    "position": [
      -0.168,
      0,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.168,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.142,
      0,
      0
    ]
  },
  {
    "name": "mTail4",
    "parent": "mTail3",
    "support": "extended",
    "group": "Tail",
    "aliases": "avatar_mTail4",
    "connected": true,
    "position": [
      -0.142,
      0,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.142,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.112,
      0,
      0
    ]
  },
  {
    "name": "mTail5",
    "parent": "mTail4",
    "support": "extended",
    "group": "Tail",
    "aliases": "avatar_mTail5",
    "connected": true,
    "position": [
      -0.112,
      0,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.112,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.094,
      0,
      0
    ]
  },
  {
    "name": "mTail6",
    "parent": "mTail5",
    "support": "extended",
    "group": "Tail",
    "aliases": "avatar_mTail6",
    "connected": true,
    "position": [
      -0.094,
      0,
      0
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.094,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.089,
      0,
      0
    ]
  },
  {
    "name": "mGroin",
    "parent": "mPelvis",
    "support": "extended",
    "group": "Groin",
    "aliases": "avatar_mGroin",
    "connected": false,
    "position": [
      0.064,
      0,
      -0.097
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.064,
      0,
      -0.097
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.004,
      0,
      -0.066
    ]
  },
  {
    "name": "mHindLimbsRoot",
    "parent": "mPelvis",
    "support": "extended",
    "group": "Limb",
    "aliases": "avatar_mHindLimbsRoot",
    "connected": false,
    "position": [
      -0.2,
      0,
      0.084
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.2,
      0,
      0.084
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.204,
      0,
      0
    ]
  },
  {
    "name": "mHindLimb1Left",
    "parent": "mHindLimbsRoot",
    "support": "extended",
    "group": "Limb",
    "aliases": "avatar_mHindLimb1Left",
    "connected": false,
    "position": [
      -0.204,
      0.129,
      -0.125
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.204,
      0.129,
      -0.125
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.002,
      -0.046,
      -0.491
    ]
  },
  {
    "name": "mHindLimb2Left",
    "parent": "mHindLimb1Left",
    "support": "extended",
    "group": "Limb",
    "aliases": "avatar_mHindLimb2Left",
    "connected": true,
    "position": [
      0.002,
      -0.046,
      -0.491
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.002,
      -0.046,
      -0.491
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.03,
      -0.003,
      -0.468
    ]
  },
  {
    "name": "mHindLimb3Left",
    "parent": "mHindLimb2Left",
    "support": "extended",
    "group": "Limb",
    "aliases": "avatar_mHindLimb3Left",
    "connected": true,
    "position": [
      -0.03,
      -0.003,
      -0.468
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.03,
      -0.003,
      -0.468
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.112,
      0,
      -0.061
    ]
  },
  {
    "name": "mHindLimb4Left",
    "parent": "mHindLimb3Left",
    "support": "extended",
    "group": "Limb",
    "aliases": "avatar_mHindLimb4Left",
    "connected": true,
    "position": [
      0.112,
      0,
      -0.061
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.112,
      0,
      -0.061
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.105,
      0.008,
      0
    ]
  },
  {
    "name": "mHindLimb1Right",
    "parent": "mHindLimbsRoot",
    "support": "extended",
    "group": "Limb",
    "aliases": "avatar_mHindLimb1Right",
    "connected": false,
    "position": [
      -0.204,
      -0.129,
      -0.125
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.204,
      -0.129,
      -0.125
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.002,
      0.046,
      -0.491
    ]
  },
  {
    "name": "mHindLimb2Right",
    "parent": "mHindLimb1Right",
    "support": "extended",
    "group": "Limb",
    "aliases": "avatar_mHindLimb2Right",
    "connected": true,
    "position": [
      0.002,
      0.046,
      -0.491
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.002,
      0.046,
      -0.491
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      -0.03,
      0.003,
      -0.468
    ]
  },
  {
    "name": "mHindLimb3Right",
    "parent": "mHindLimb2Right",
    "support": "extended",
    "group": "Limb",
    "aliases": "avatar_mHindLimb3Right",
    "connected": true,
    "position": [
      -0.03,
      0.003,
      -0.468
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      -0.03,
      0.003,
      -0.468
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.112,
      0,
      -0.061
    ]
  },
  {
    "name": "mHindLimb4Right",
    "parent": "mHindLimb3Right",
    "support": "extended",
    "group": "Limb",
    "aliases": "avatar_mHindLimb4Right",
    "connected": true,
    "position": [
      0.112,
      0,
      -0.061
    ],
    "rotationEuler": [
      0,
      0,
      0
    ],
    "pivot": [
      0.112,
      0,
      -0.061
    ],
    "scale": [
      1,
      1,
      1
    ],
    "end": [
      0.105,
      -0.008,
      0
    ]
  }
];

export const SL_NATIVE_SKELETON: SkeletonProfile = {
  id: "secondlife-avatar-skeleton",
  version: "viewer-20c063d9f94775d9f01e268f9a18e6ebfd356ce3",
  joints: SL_SKELETON_JOINTS.map((joint) => joint.name),
};

export const SL_SKELETON_PARENT_BY_JOINT: Readonly<Record<string, string | null>> =
  Object.fromEntries(SL_SKELETON_JOINTS.map((joint) => [joint.name, joint.parent]));
/** Reference bind transforms from the pinned viewer XML, in viewer-local meters/Euler degrees. */
export const SL_BIND_POSE_BY_JOINT: Readonly<Record<string, SlSkeletonJoint>> =
  Object.fromEntries(SL_SKELETON_JOINTS.map((joint) => [joint.name, joint]));

export const SL_BASE_JOINTS: readonly string[] =
  SL_SKELETON_JOINTS.filter((joint) => joint.support === "base").map((joint) => joint.name);

export const SL_EXTENDED_JOINTS: readonly string[] =
  SL_SKELETON_JOINTS.filter((joint) => joint.support === "extended").map((joint) => joint.name);
