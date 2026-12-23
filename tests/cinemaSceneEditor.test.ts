import { describe, expect, it } from "vitest";
import {
  addSetAsset,
  moveActorBlocking,
  removeActorBlocking,
  removeSetAsset,
  replaceProjectScene,
  setActorBlocking,
  setSceneStageBounds,
  updateSetAssetTransform,
} from "../packages/cinema-studio/src/sceneEditor.js";
import type { CinemaProject } from "../packages/cinema-studio/src/types.js";

const fixture: CinemaProject = {
  id: "film-editor-test",
  name: "Editor test",
  frameRate: 24,
  resolution: { width: 1920, height: 1080 },
  scenes: [{
    id: "scene-a",
    name: "Small stage",
    origin: "cinema-built",
    assets: [{
      id: "wall",
      name: "Backdrop",
      kind: "backdrop",
      transform: { position: [0, 0, -3], rotation: [0, 0, 0], scale: [1, 1, 1] },
      visible: true,
      collisionEnabled: false,
    }],
  }],
  cast: [{ id: "actor-a", displayName: "Actor A", avatarAssetId: "avatar-a", skeletonProfileId: "sl-v1" }],
  cameras: [],
  shots: [{
    id: "shot-a",
    sceneId: "scene-a",
    name: "Wide",
    order: 0,
    durationSeconds: 8,
    cameraId: "camera-a",
    actorBlocking: [{
      actorId: "actor-a",
      transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] },
    }],
    motionTrackIds: [],
    dialogueTrackIds: [],
  }],
  takes: [],
  version: 1,
  createdAt: "2026-12-23T00:00:00.000Z",
  updatedAt: "2026-12-23T00:00:00.000Z",
};

describe("Cinema scene editor operations", () => {
  it("adds, transforms, and removes set assets immutably", () => {
    const scene = fixture.scenes[0]!;
    const added = addSetAsset(scene, {
      id: "sofa",
      name: "Sofa",
      kind: "furniture",
      transform: { position: [1, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] },
      visible: true,
      collisionEnabled: false,
    });
    expect(added.error).toBeUndefined();
    expect(scene.assets).toHaveLength(1);
    expect(added.value.assets).toHaveLength(2);

    const moved = updateSetAssetTransform(added.value, "sofa", {
      position: [2, 0, 1],
      rotation: [0, 1.2, 0],
      scale: [1.5, 1, 1],
    });
    expect(moved.value.assets[1]?.transform.position).toEqual([2, 0, 1]);

    const removed = removeSetAsset(moved.value, "sofa");
    expect(removed.value.assets.map((asset) => asset.id)).toEqual(["wall"]);
  });

  it("rejects duplicate ids and invalid transforms", () => {
    const scene = fixture.scenes[0]!;
    const duplicate = addSetAsset(scene, scene.assets[0]!);
    expect(duplicate.error).toContain("unique");
    const invalid = updateSetAssetTransform(scene, "wall", {
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 0, 1],
    });
    expect(invalid.error).toContain("invalid");
  });

  it("sets positive stage dimensions", () => {
    const scene = fixture.scenes[0]!;
    const result = setSceneStageBounds(scene, { width: 10, depth: 8, height: 4 });
    expect(result.value.stageBounds).toEqual({ width: 10, depth: 8, height: 4 });
    expect(setSceneStageBounds(scene, { width: 0, depth: 8 }).error).toContain("positive");
  });

  it("adds or updates actor blocking and supports moving/removing an actor", () => {
    const shot = fixture.shots[0]!;
    const added = setActorBlocking(shot, {
      actorId: "actor-b",
      transform: { position: [2, 0, 0], rotation: [0, 3.14, 0], scale: [1, 1, 1] },
    });
    expect(added.value.actorBlocking).toHaveLength(2);

    const moved = moveActorBlocking(added.value, "actor-b", [3, 0, 1], [0, 1.57, 0]);
    expect(moved.value.actorBlocking[1]?.transform.position).toEqual([3, 0, 1]);
    expect(shot.actorBlocking).toHaveLength(1);

    const removed = removeActorBlocking(moved.value, "actor-b");
    expect(removed.value.actorBlocking.map((item) => item.actorId)).toEqual(["actor-a"]);
  });

  it("replaces an edited scene in a project without changing the original", () => {
    const scene = fixture.scenes[0]!;
    const edit = setSceneStageBounds(scene, { width: 12, depth: 9 });
    const result = replaceProjectScene(fixture, edit.value);
    expect(result.value.scenes[0]?.stageBounds).toEqual({ width: 12, depth: 9 });
    expect(fixture.scenes[0]?.stageBounds).toBeUndefined();
  });
});
