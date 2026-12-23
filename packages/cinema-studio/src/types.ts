export type Vec3 = readonly [number, number, number];
export type Euler3 = readonly [number, number, number];

export interface Transform3D {
  position: Vec3;
  rotation: Euler3;
  scale: Vec3;
}

export type SceneOrigin = "cinema-built" | "glb-import" | "world-snapshot";

export interface CinemaSetAsset {
  id: string;
  name: string;
  kind: "backdrop" | "environment" | "prop" | "furniture" | "light" | "other";
  transform: Transform3D;
  assetUri?: string;
  visible: boolean;
  /** Film sets may deliberately omit collision and off-camera geometry. */
  collisionEnabled: boolean;
}

export interface CinemaScene {
  id: string;
  name: string;
  origin: SceneOrigin;
  /** A cinema scene is independent; world snapshots are copied, never live-linked. */
  sourceWorldId?: string;
  assets: readonly CinemaSetAsset[];
  /** Optional dimensions of the usable shooting area in metres. */
  stageBounds?: { width: number; depth: number; height?: number };
  notes?: string;
}

export interface CinemaActor {
  id: string;
  displayName: string;
  avatarAssetId: string;
  roleName?: string;
  skeletonProfileId: string;
  genderPresentation?: "masculine" | "feminine" | "neutral" | "unspecified";
}

export interface CameraTransform {
  position: Vec3;
  rotation: Euler3;
  lookAt?: Vec3;
}

export interface CinemaCamera {
  id: string;
  name: string;
  transform: CameraTransform;
  focalLengthMm: number;
  sensorWidthMm: number;
  aperture?: number;
  /** Optional camera motion track reference, not a renderer-specific object. */
  motionTrackId?: string;
}

export interface ShotActorBlocking {
  actorId: string;
  transform: Transform3D;
  /** Optional target actor/prop for gaze and interaction staging. */
  lookAtTargetId?: string;
  notes?: string;
}

export interface CinemaShot {
  id: string;
  sceneId: string;
  name: string;
  order: number;
  durationSeconds: number;
  cameraId: string;
  actorBlocking: readonly ShotActorBlocking[];
  /** Timeline references only; motion assets are managed by motion-core. */
  motionTrackIds: readonly string[];
  dialogueTrackIds: readonly string[];
  notes?: string;
}

export interface CinemaTake {
  id: string;
  shotId: string;
  takeNumber: number;
  status: "planned" | "recording" | "captured" | "approved" | "rejected";
  startedAt?: string;
  completedAt?: string;
  captureUri?: string;
  notes?: string;
}

export interface CinemaProject {
  id: string;
  name: string;
  frameRate: 24 | 25 | 30 | 48 | 50 | 60;
  resolution: { width: number; height: number };
  scenes: readonly CinemaScene[];
  cast: readonly CinemaActor[];
  cameras: readonly CinemaCamera[];
  shots: readonly CinemaShot[];
  takes: readonly CinemaTake[];
  version: number;
  createdAt: string;
  updatedAt: string;
}

/** AI is intentionally provider-neutral and may remain unconfigured until credentials are supplied. */
export interface DeferredAiCapability {
  capability: "screenplay-analysis" | "motion-generation" | "dialogue" | "video-post";
  status: "not-configured" | "configured" | "disabled";
  providerId?: string;
  modelId?: string;
}

export interface CinemaStudioConfig {
  aiCapabilities: readonly DeferredAiCapability[];
}
