import { describe, expect, it } from "vitest";
import { assignShotCamera, setCameraLens, setCameraTransform } from "../packages/cinema-studio/src/cameraEditor.js";
import type { CinemaCamera, CinemaShot } from "../packages/cinema-studio/src/types.js";

const camera: CinemaCamera = {
  id: "cam-1",
  name: "Master",
  transform: { position: [0, 2, 5], rotation: [0, 0, 0], lookAt: [0, 1, 0] },
  focalLengthMm: 35,
  sensorWidthMm: 36,
};

const shot: CinemaShot = {
  id: "shot-1",
  sceneId: "scene-1",
  name: "Master shot",
  order: 0,
  durationSeconds: 10,
  cameraId: "cam-1",
  actorBlocking: [],
  motionTrackIds: [],
  dialogueTrackIds: [],
};

describe("Cinema camera editor operations", () => {
  it("moves and aims a camera without mutating the original", () => {
    const result = setCameraTransform(camera, {
      position: [2, 3, 6],
      rotation: [0, 0.2, 0],
      lookAt: [0, 1, 0],
    });
    expect(result.value.transform.position).toEqual([2, 3, 6]);
    expect(camera.transform.position).toEqual([0, 2, 5]);
  });

  it("changes focal length, sensor width, and aperture", () => {
    const result = setCameraLens(camera, { focalLengthMm: 50, sensorWidthMm: 36, aperture: 2.8 });
    expect(result.value.focalLengthMm).toBe(50);
    expect(result.value.aperture).toBe(2.8);
    expect(setCameraLens(camera, { focalLengthMm: 0 }).error).toContain("positive");
  });

  it("assigns a camera to a shot", () => {
    expect(assignShotCamera(shot, "cam-close").value.cameraId).toBe("cam-close");
    expect(assignShotCamera(shot, "").error).toContain("required");
  });
});
