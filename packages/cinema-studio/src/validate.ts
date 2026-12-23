import type { CinemaProject, CinemaShot } from "./types.js";

export interface CinemaValidation {
  valid: boolean;
  errors: string[];
}

function uniqueIds(values: readonly { id: string }[], label: string, errors: string[]): void {
  const seen = new Set<string>();
  for (const value of values) {
    if (!value.id.trim()) errors.push(`${label} contains an empty id`);
    if (seen.has(value.id)) errors.push(`${label} contains duplicate id: ${value.id}`);
    seen.add(value.id);
  }
}

export function validateShot(shot: CinemaShot, project: CinemaProject): CinemaValidation {
  const errors: string[] = [];
  if (!shot.id.trim()) errors.push("shot id is required");
  if (!shot.name.trim()) errors.push("shot name is required");
  if (!Number.isFinite(shot.order) || shot.order < 0) errors.push("shot order must be non-negative");
  if (!Number.isFinite(shot.durationSeconds) || shot.durationSeconds <= 0) {
    errors.push("shot duration must be a positive finite number");
  }
  if (!project.scenes.some((scene) => scene.id === shot.sceneId)) {
    errors.push(`unknown scene: ${shot.sceneId}`);
  }
  if (!project.cameras.some((camera) => camera.id === shot.cameraId)) {
    errors.push(`unknown camera: ${shot.cameraId}`);
  }
  const actorIds = new Set(project.cast.map((actor) => actor.id));
  for (const blocking of shot.actorBlocking) {
    if (!actorIds.has(blocking.actorId)) errors.push(`unknown actor in blocking: ${blocking.actorId}`);
    if (blocking.transform.position.some((n) => !Number.isFinite(n))) {
      errors.push(`actor ${blocking.actorId} has a non-finite position`);
    }
  }
  return { valid: errors.length === 0, errors };
}

export function validateCinemaProject(project: CinemaProject): CinemaValidation {
  const errors: string[] = [];
  if (!project.id.trim()) errors.push("project id is required");
  if (!project.name.trim()) errors.push("project name is required");
  if (!Number.isInteger(project.version) || project.version < 1) errors.push("version must be a positive integer");
  if (!Number.isInteger(project.frameRate) || project.frameRate <= 0) errors.push("frame rate must be positive");
  if (!Number.isInteger(project.resolution.width) || project.resolution.width <= 0 ||
      !Number.isInteger(project.resolution.height) || project.resolution.height <= 0) {
    errors.push("resolution dimensions must be positive integers");
  }

  uniqueIds(project.scenes, "scenes", errors);
  uniqueIds(project.cast, "cast", errors);
  uniqueIds(project.cameras, "cameras", errors);
  uniqueIds(project.shots, "shots", errors);
  uniqueIds(project.takes, "takes", errors);

  for (const scene of project.scenes) {
    if (!scene.name.trim()) errors.push(`scene ${scene.id} requires a name`);
    if (scene.origin === "world-snapshot" && !scene.sourceWorldId) {
      errors.push(`scene ${scene.id}: world snapshot requires sourceWorldId`);
    }
    if (scene.origin !== "world-snapshot" && scene.sourceWorldId) {
      errors.push(`scene ${scene.id}: sourceWorldId is only valid for a world snapshot`);
    }
    if (scene.stageBounds && Object.values(scene.stageBounds).some((n) => !Number.isFinite(n) || n <= 0)) {
      errors.push(`scene ${scene.id} has invalid stage bounds`);
    }
    uniqueIds(scene.assets, `scene ${scene.id} assets`, errors);
  }

  for (const camera of project.cameras) {
    if (!Number.isFinite(camera.focalLengthMm) || camera.focalLengthMm <= 0) {
      errors.push(`camera ${camera.id} focal length must be positive`);
    }
    if (!Number.isFinite(camera.sensorWidthMm) || camera.sensorWidthMm <= 0) {
      errors.push(`camera ${camera.id} sensor width must be positive`);
    }
  }

  for (const shot of project.shots) errors.push(...validateShot(shot, project).errors);
  for (const take of project.takes) {
    if (!project.shots.some((shot) => shot.id === take.shotId)) errors.push(`take ${take.id} references unknown shot`);
    if (!Number.isInteger(take.takeNumber) || take.takeNumber < 1) errors.push(`take ${take.id} number must be positive`);
  }
  return { valid: errors.length === 0, errors };
}
