import { describe, expect, it } from "vitest";
import {
  applyEditorEdit,
  beginTransformPreview,
  canRedoEditorEdit,
  canUndoEditorEdit,
  cancelTransformPreview,
  commitTransformPreview,
  createCinemaEditorSession,
  redoEditorEdit,
  selectEditorObject,
  setEditorSnap,
  setEditorTool,
  undoEditorEdit,
  updateTransformPreview,
} from "../packages/cinema-studio/src/editorSession.js";
import type { CinemaProject, Transform3D } from "../packages/cinema-studio/src/types.js";

const project: CinemaProject = {
  id: "p", name: "Film", frameRate: 24, resolution: { width: 1920, height: 1080 },
  scenes: [{ id: "s", name: "Stage", origin: "cinema-built", assets: [{
    id: "wall", name: "Wall", kind: "backdrop",
    transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] },
    visible: true, collisionEnabled: false,
  }] }],
  cast: [], cameras: [], shots: [], takes: [], version: 1,
  createdAt: "2026-01-01T00:00:00.000Z", updatedAt: "2026-01-01T00:00:00.000Z",
};

const moved: Transform3D = { position: [2, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] };

describe("Cinema editor session", () => {
  it("tracks selection, tool and validated snap settings", () => {
    let session = createCinemaEditorSession(project);
    session = selectEditorObject(session, { kind: "asset", sceneId: "s", assetId: "wall" });
    session = setEditorTool(session, "move");
    session = setEditorSnap(session, { gridSize: 0.5, angleEnabled: false });
    expect(session.selection?.kind).toBe("asset");
    expect(session.tool).toBe("move");
    expect(session.snap).toMatchObject({ gridSize: 0.5, angleEnabled: false });
    expect(() => setEditorSnap(session, { gridSize: 0 })).toThrow("positive");
  });

  it("supports bounded undo and redo and clears redo after a new edit", () => {
    let session = createCinemaEditorSession(project, 2);
    const p2 = { ...project, name: "Film 2" };
    const p3 = { ...project, name: "Film 3" };
    session = applyEditorEdit(session, "Rename 2", () => p2);
    session = applyEditorEdit(session, "Rename 3", () => p3);
    expect(canUndoEditorEdit(session)).toBe(true);
    session = undoEditorEdit(session);
    expect(session.project.name).toBe("Film 2");
    expect(canRedoEditorEdit(session)).toBe(true);
    session = redoEditorEdit(session);
    expect(session.project.name).toBe("Film 3");
    session = undoEditorEdit(session);
    session = applyEditorEdit(session, "Branch", () => ({ ...project, name: "Branch" }));
    expect(canRedoEditorEdit(session)).toBe(false);
    expect(session.undoStack).toHaveLength(2);
  });

  it("previews a transform, commits it as one undoable edit, or cancels it", () => {
    const original = project.scenes[0]!.assets[0]!.transform;
    let session = createCinemaEditorSession(project);
    session = beginTransformPreview(session, { kind: "asset", sceneId: "s", assetId: "wall" }, original);
    session = updateTransformPreview(session, moved);
    expect(session.project.scenes[0]!.assets[0]!.transform.position).toEqual([0, 0, 0]);
    session = commitTransformPreview(session, (current, preview) => {
      const selection = preview.selection;
      if (selection.kind !== "asset") return current;
      return {
        ...current,
        scenes: current.scenes.map(scene => scene.id !== selection.sceneId ? scene : ({
          ...scene,
          assets: scene.assets.map(asset => asset.id !== selection.assetId
            ? asset : { ...asset, transform: preview.current }),
        })),
      };
    });
    expect(session.project.scenes[0]!.assets[0]!.transform.position).toEqual([2, 0, 0]);
    expect(canUndoEditorEdit(session)).toBe(true);
    session = undoEditorEdit(session);
    expect(session.project.scenes[0]!.assets[0]!.transform.position).toEqual([0, 0, 0]);

    session = beginTransformPreview(session, { kind: "asset", sceneId: "s", assetId: "wall" }, original);
    session = updateTransformPreview(session, moved);
    session = cancelTransformPreview(session);
    expect(session.preview).toBeNull();
    expect(session.project.scenes[0]!.assets[0]!.transform.position).toEqual([0, 0, 0]);
  });
});
