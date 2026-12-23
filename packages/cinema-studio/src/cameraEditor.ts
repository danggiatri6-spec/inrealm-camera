import type { CameraTransform, CinemaCamera, CinemaShot, Vec3 } from "./types.js";

export interface CameraEditResult<T> {
  value: T;
  error?: string;
}

function finiteVec3(value: Vec3): boolean {
  return value.every(Number.isFinite);
}

export function setCameraTransform(
  camera: CinemaCamera,
  transform: CameraTransform,
): CameraEditResult<CinemaCamera> {
  if (!finiteVec3(transform.position) || !finiteVec3(transform.rotation) ||
      (transform.lookAt && !finiteVec3(transform.lookAt))) {
    return { value: camera, error: "camera transform must contain finite 3D vectors" };
  }
  return { value: { ...camera, transform: { ...transform } } };
}

export function setCameraLens(
  camera: CinemaCamera,
  lens: { focalLengthMm: number; sensorWidthMm?: number; aperture?: number },
): CameraEditResult<CinemaCamera> {
  if (!Number.isFinite(lens.focalLengthMm) || lens.focalLengthMm <= 0) {
    return { value: camera, error: "focal length must be positive" };
  }
  if (lens.sensorWidthMm !== undefined &&
      (!Number.isFinite(lens.sensorWidthMm) || lens.sensorWidthMm <= 0)) {
    return { value: camera, error: "sensor width must be positive" };
  }
  if (lens.aperture !== undefined &&
      (!Number.isFinite(lens.aperture) || lens.aperture <= 0)) {
    return { value: camera, error: "aperture must be positive" };
  }
  return {
    value: {
      ...camera,
      focalLengthMm: lens.focalLengthMm,
      ...(lens.sensorWidthMm !== undefined ? { sensorWidthMm: lens.sensorWidthMm } : {}),
      ...(lens.aperture !== undefined ? { aperture: lens.aperture } : {}),
    },
  };
}

export function assignShotCamera(
  shot: CinemaShot,
  cameraId: string,
): CameraEditResult<CinemaShot> {
  if (!cameraId.trim()) return { value: shot, error: "camera id is required" };
  return { value: { ...shot, cameraId } };
}
