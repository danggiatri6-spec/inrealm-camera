import type {
  CinemaProject,
  CinemaScene,
  CinemaSetAsset,
  CinemaShot,
  ShotActorBlocking,
  Transform3D,
  Vec3,
  Euler3,
} from "./types.js";

export interface EditResult<T> {
  value: T;
  error?: string;
}

function finiteVector(value: readonly number[]): boolean {
  return value.length === 3 && value.every(Number.isFinite);
}

function validTransform(transform: Transform3D): boolean {
  return finiteVector(transform.position) &&
    finiteVector(transform.rotation) &&
    finiteVector(transform.scale) &&
    transform.scale.every((component) => component > 0);
}

export function addSetAsset(
  scene: CinemaScene,
  asset: CinemaSetAsset,
): EditResult<CinemaScene> {
  if (!asset.id.trim() || scene.assets.some((item) => item.id === asset.id)) {
    return { value: scene, error: "asset id must be non-empty and unique within the scene" };
  }
  if (!asset.name.trim()) return { value: scene, error: "asset name is required" };
  if (!validTransform(asset.transform)) return { value: scene, error: "asset transform is invalid" };
  return { value: { ...scene, assets: [...scene.assets, asset] } };
}

export function updateSetAssetTransform(
  scene: CinemaScene,
  assetId: string,
  transform: Transform3D,
): EditResult<CinemaScene> {
  if (!validTransform(transform)) return { value: scene, error: "asset transform is invalid" };
  const index = scene.assets.findIndex((asset) => asset.id === assetId);
  if (index < 0) return { value: scene, error: `unknown scene asset: ${assetId}` };
  const assets = [...scene.assets];
  assets[index] = { ...assets[index]!, transform };
  return { value: { ...scene, assets } };
}

export function removeSetAsset(scene: CinemaScene, assetId: string): EditResult<CinemaScene> {
  if (!scene.assets.some((asset) => asset.id === assetId)) {
    return { value: scene, error: `unknown scene asset: ${assetId}` };
  }
  return { value: { ...scene, assets: scene.assets.filter((asset) => asset.id !== assetId) } };
}

export function setSceneStageBounds(
  scene: CinemaScene,
  bounds: { width: number; depth: number; height?: number },
): EditResult<CinemaScene> {
  if (Object.values(bounds).some((value) => !Number.isFinite(value) || value <= 0)) {
    return { value: scene, error: "stage bounds must contain positive finite dimensions" };
  }
  return { value: { ...scene, stageBounds: { ...bounds } } };
}

export function setActorBlocking(
  shot: CinemaShot,
  blocking: ShotActorBlocking,
): EditResult<CinemaShot> {
  if (!blocking.actorId.trim()) return { value: shot, error: "actor id is required" };
  if (!validTransform(blocking.transform)) return { value: shot, error: "actor transform is invalid" };
  const index = shot.actorBlocking.findIndex((item) => item.actorId === blocking.actorId);
  const actorBlocking = [...shot.actorBlocking];
  if (index < 0) actorBlocking.push(blocking);
  else actorBlocking[index] = blocking;
  return { value: { ...shot, actorBlocking } };
}

export function moveActorBlocking(
  shot: CinemaShot,
  actorId: string,
  position: Vec3,
  rotation?: Euler3,
): EditResult<CinemaShot> {
  if (!finiteVector(position) || (rotation && !finiteVector(rotation))) {
    return { value: shot, error: "actor position and rotation must be finite 3D vectors" };
  }
  const index = shot.actorBlocking.findIndex((item) => item.actorId === actorId);
  if (index < 0) return { value: shot, error: `actor is not blocked in shot: ${actorId}` };
  const actorBlocking = [...shot.actorBlocking];
  const current = actorBlocking[index]!;
  actorBlocking[index] = {
    ...current,
    transform: {
      ...current.transform,
      position,
      ...(rotation ? { rotation } : {}),
    },
  };
  return { value: { ...shot, actorBlocking } };
}

export function removeActorBlocking(shot: CinemaShot, actorId: string): EditResult<CinemaShot> {
  if (!shot.actorBlocking.some((item) => item.actorId === actorId)) {
    return { value: shot, error: `actor is not blocked in shot: ${actorId}` };
  }
  return {
    value: { ...shot, actorBlocking: shot.actorBlocking.filter((item) => item.actorId !== actorId) },
  };
}

/** Applies a scene edit to the project without mutating the source project or scene. */
export function replaceProjectScene(
  project: CinemaProject,
  scene: CinemaScene,
): EditResult<CinemaProject> {
  const index = project.scenes.findIndex((item) => item.id === scene.id);
  if (index < 0) return { value: project, error: `unknown project scene: ${scene.id}` };
  const scenes = [...project.scenes];
  scenes[index] = scene;
  return { value: { ...project, scenes }, };
}
