import type { CinemaProject, Transform3D } from "./types.js";

export type CinemaEditorTool = "select" | "move" | "rotate" | "scale";
export type CinemaEditorSelection =
  | { kind: "asset"; sceneId: string; assetId: string }
  | { kind: "actor"; shotId: string; actorId: string }
  | { kind: "camera"; cameraId: string }
  | { kind: "shot"; shotId: string };

export interface CinemaEditorSnap {
  gridEnabled: boolean;
  gridSize: number;
  angleEnabled: boolean;
  angleStepRadians: number;
}

export interface TransformPreview {
  selection: Extract<CinemaEditorSelection, { kind: "asset" | "actor" }>;
  original: Transform3D;
  current: Transform3D;
}

export interface CinemaEditorSession {
  project: CinemaProject;
  selection: CinemaEditorSelection | null;
  tool: CinemaEditorTool;
  snap: CinemaEditorSnap;
  preview: TransformPreview | null;
  undoStack: readonly { label: string; project: CinemaProject }[];
  redoStack: readonly { label: string; project: CinemaProject }[];
  historyLimit: number;
}

export type ProjectEdit = (project: CinemaProject) => CinemaProject;

export function createCinemaEditorSession(
  project: CinemaProject,
  historyLimit = 100,
): CinemaEditorSession {
  if (!Number.isInteger(historyLimit) || historyLimit < 1) {
    throw new Error("history limit must be a positive integer");
  }
  return {
    project,
    selection: null,
    tool: "select",
    snap: { gridEnabled: true, gridSize: 0.25, angleEnabled: true, angleStepRadians: Math.PI / 12 },
    preview: null,
    undoStack: [],
    redoStack: [],
    historyLimit,
  };
}

export function selectEditorObject(
  session: CinemaEditorSession,
  selection: CinemaEditorSelection | null,
): CinemaEditorSession {
  return { ...session, selection, preview: null };
}

export function setEditorTool(
  session: CinemaEditorSession,
  tool: CinemaEditorTool,
): CinemaEditorSession {
  return { ...session, tool, preview: null };
}

export function setEditorSnap(
  session: CinemaEditorSession,
  snap: Partial<CinemaEditorSnap>,
): CinemaEditorSession {
  const next = { ...session.snap, ...snap };
  if (!Number.isFinite(next.gridSize) || next.gridSize <= 0 ||
      !Number.isFinite(next.angleStepRadians) || next.angleStepRadians <= 0) {
    throw new Error("snap increments must be positive finite numbers");
  }
  return { ...session, snap: next };
}

/** Records a committed immutable project edit and clears the redo branch. */
export function applyEditorEdit(
  session: CinemaEditorSession,
  label: string,
  edit: ProjectEdit,
): CinemaEditorSession {
  const nextProject = edit(session.project);
  if (nextProject === session.project) return session;
  const undoStack = [...session.undoStack, { label, project: session.project }];
  return {
    ...session,
    project: nextProject,
    preview: null,
    undoStack: undoStack.slice(-session.historyLimit),
    redoStack: [],
  };
}

export function undoEditorEdit(session: CinemaEditorSession): CinemaEditorSession {
  const previous = session.undoStack.at(-1);
  if (!previous) return session;
  return {
    ...session,
    project: previous.project,
    preview: null,
    undoStack: session.undoStack.slice(0, -1),
    redoStack: [...session.redoStack, { label: previous.label, project: session.project }],
  };
}

export function redoEditorEdit(session: CinemaEditorSession): CinemaEditorSession {
  const next = session.redoStack.at(-1);
  if (!next) return session;
  return {
    ...session,
    project: next.project,
    preview: null,
    undoStack: [...session.undoStack, { label: next.label, project: session.project }].slice(-session.historyLimit),
    redoStack: session.redoStack.slice(0, -1),
  };
}

export function canUndoEditorEdit(session: CinemaEditorSession): boolean {
  return session.undoStack.length > 0;
}

export function canRedoEditorEdit(session: CinemaEditorSession): boolean {
  return session.redoStack.length > 0;
}

export function beginTransformPreview(
  session: CinemaEditorSession,
  selection: TransformPreview["selection"],
  transform: Transform3D,
): CinemaEditorSession {
  return {
    ...session,
    selection,
    preview: { selection, original: transform, current: transform },
  };
}

export function updateTransformPreview(
  session: CinemaEditorSession,
  transform: Transform3D,
): CinemaEditorSession {
  if (!session.preview) return session;
  return { ...session, preview: { ...session.preview, current: transform } };
}

export function cancelTransformPreview(session: CinemaEditorSession): CinemaEditorSession {
  return session.preview ? { ...session, preview: null } : session;
}

/** Commit a gizmo drag as one undoable operation, not one history item per pointer move. */
export function commitTransformPreview(
  session: CinemaEditorSession,
  apply: (project: CinemaProject, preview: TransformPreview) => CinemaProject,
  label = "Transform object",
): CinemaEditorSession {
  if (!session.preview) return session;
  const preview = session.preview;
  if (preview.current === preview.original) return { ...session, preview: null };
  return applyEditorEdit(
    session,
    label,
    (project) => apply(project, preview),
  );
}
