import type { CinemaProject, CinemaTake } from "./types.js";

export type TakeStatus = CinemaTake["status"];

const allowedTransitions: Readonly<Record<TakeStatus, readonly TakeStatus[]>> = {
  planned: ["recording"],
  recording: ["captured"],
  captured: ["approved", "rejected"],
  approved: [],
  rejected: [],
};

export interface TakeOperationResult {
  project: CinemaProject;
  error?: string;
}

/** Starts a new numbered take without changing or deleting previous takes. */
export function createRetake(
  project: CinemaProject,
  shotId: string,
  takeId: string,
  createdAt: string,
): TakeOperationResult {
  if (!project.shots.some((shot) => shot.id === shotId)) {
    return { project, error: `unknown shot: ${shotId}` };
  }
  if (!takeId.trim() || project.takes.some((take) => take.id === takeId)) {
    return { project, error: "take id must be non-empty and unique" };
  }
  const previousNumbers = project.takes
    .filter((take) => take.shotId === shotId)
    .map((take) => take.takeNumber);
  const nextNumber = previousNumbers.length ? Math.max(...previousNumbers) + 1 : 1;
  const take: CinemaTake = {
    id: takeId,
    shotId,
    takeNumber: nextNumber,
    status: "planned",
  };
  return {
    project: { ...project, takes: [...project.takes, take], updatedAt: createdAt },
  };
}

/** Enforces the linear take lifecycle; a retake is a new record, not a reset. */
export function transitionTake(
  project: CinemaProject,
  takeId: string,
  nextStatus: TakeStatus,
  timestamp: string,
  captureUri?: string,
): TakeOperationResult {
  const index = project.takes.findIndex((take) => take.id === takeId);
  if (index < 0) return { project, error: `unknown take: ${takeId}` };

  const current = project.takes[index]!;
  if (!allowedTransitions[current.status].includes(nextStatus)) {
    return {
      project,
      error: `invalid take transition: ${current.status} -> ${nextStatus}`,
    };
  }

  const updated: CinemaTake = {
    ...current,
    status: nextStatus,
    ...(nextStatus === "recording" ? { startedAt: timestamp } : {}),
    ...(nextStatus === "captured" ? { completedAt: timestamp } : {}),
    ...(captureUri !== undefined ? { captureUri } : {}),
  };
  const takes = [...project.takes];
  takes[index] = updated;
  return { project: { ...project, takes, updatedAt: timestamp } };
}
