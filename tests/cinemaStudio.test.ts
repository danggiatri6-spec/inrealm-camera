import { describe, expect, it } from "vitest";
import { validateCinemaProject, validateShot } from "../packages/cinema-studio/src/index.js";
import type { CinemaProject } from "../packages/cinema-studio/src/types.js";

const project: CinemaProject = {
  id: "film-1",
  name: "Pilot",
  frameRate: 24,
  resolution: { width: 1920, height: 1080 },
  version: 1,
  createdAt: "2026-12-23T00:00:00.000Z",
  updatedAt: "2026-12-23T00:00:00.000Z",
  scenes: [{
    id: "scene-1",
    name: "Small living room set",
    origin: "cinema-built",
    stageBounds: { width: 8, depth: 6, height: 3 },
    assets: [{
      id: "sofa",
      name: "Sofa",
      kind: "furniture",
      transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] },
      visible: true,
      collisionEnabled: false,
    }],
  }],
  cast: [{ id: "actor-1", displayName: "Alex", avatarAssetId: "avatar-a", skeletonProfileId: "sl-humanoid-v1" }],
  cameras: [{
    id: "camera-1",
    name: "Master",
    transform: { position: [0, 2, 5], rotation: [0, 0, 0], lookAt: [0, 1, 0] },
    focalLengthMm: 35,
    sensorWidthMm: 36,
  }],
  shots: [{
    id: "shot-1",
    sceneId: "scene-1",
    name: "Two-shot",
    order: 0,
    durationSeconds: 12,
    cameraId: "camera-1",
    actorBlocking: [{
      actorId: "actor-1",
      transform: { position: [1, 0, 0], rotation: [0, 1.57, 0], scale: [1, 1, 1] },
    }],
    motionTrackIds: [],
    dialogueTrackIds: [],
  }],
  takes: [{ id: "take-1", shotId: "shot-1", takeNumber: 1, status: "planned" }],
};

describe("Cinema Studio contracts", () => {
  it("accepts a minimal film-only project with a lightweight set", () => {
    expect(validateCinemaProject(project)).toEqual({ valid: true, errors: [] });
  });

  it("allows a detached snapshot of a game world as a cinema set", () => {
    const snapshot = {
      ...project,
      scenes: [{ ...project.scenes[0]!, origin: "world-snapshot" as const, sourceWorldId: "world-7" }],
    };
    expect(validateCinemaProject(snapshot).valid).toBe(true);
  });

  it("rejects a shot that references missing scene, camera, or actor", () => {
    const shot = {
      ...project.shots[0]!,
      sceneId: "missing-scene",
      cameraId: "missing-camera",
      actorBlocking: [{ ...project.shots[0]!.actorBlocking[0]!, actorId: "missing-actor" }],
    };
    expect(validateShot(shot, project).errors).toEqual([
      "unknown scene: missing-scene",
      "unknown camera: missing-camera",
      "unknown actor in blocking: missing-actor",
    ]);
  });

  it("keeps world snapshots independent and prevents a live-link marker on cinema-built sets", () => {
    const invalid = {
      ...project,
      scenes: [{ ...project.scenes[0]!, sourceWorldId: "world-7" }],
    };
    expect(validateCinemaProject(invalid).errors).toContain(
      "scene scene-1: sourceWorldId is only valid for a world snapshot",
    );
  });
});
