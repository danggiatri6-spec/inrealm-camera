import type { MotionSegment, Quat } from "../../motion-core/src/types.js";

export interface MotionQualityOptions {
  maxAngularVelocityDegreesPerSecond?: number;
  maxRootSpeedMetersPerSecond?: number;
  loopSeamToleranceDegrees?: number;
  requireStableJointSet?: boolean;
}
export interface MotionQualityIssue {
  code: "empty" | "time-step" | "joint-set" | "non-unit-quaternion" | "angular-spike" | "root-speed" | "loop-seam";
  message: string;
  frameIndex?: number;
  joint?: string;
}
export interface MotionQualityReport {
  accepted: boolean;
  issues: readonly MotionQualityIssue[];
  metrics: {
    frameCount: number;
    sampleRate: number;
    maxAngularVelocityDegreesPerSecond: number;
    maxRootSpeedMetersPerSecond: number;
    loopSeamDegrees?: number;
  };
}
function dot(a: Quat, b: Quat): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
}
function angularDistanceDegrees(a: Quat, b: Quat): number {
  const na = Math.hypot(...a); const nb = Math.hypot(...b);
  if (na === 0 || nb === 0) return 180;
  const cosine = Math.min(1, Math.max(-1, Math.abs(dot(a, b) / (na * nb))));
  return 2 * Math.acos(cosine) * 180 / Math.PI;
}

/** Structural/temporal gate before generated motion can be approved for reuse. */
export function assessMotionQuality(
  segment: MotionSegment,
  options: MotionQualityOptions = {},
): MotionQualityReport {
  const issues: MotionQualityIssue[] = [];
  const maxAngular = options.maxAngularVelocityDegreesPerSecond ?? 720;
  const maxRootSpeed = options.maxRootSpeedMetersPerSecond ?? 12;
  const loopTolerance = options.loopSeamToleranceDegrees;
  const frames = segment.frames;
  if (frames.length === 0) issues.push({ code: "empty", message: "Motion has no pose frames." });
  const baseline = new Set(frames[0]?.joints.map((joint) => joint.joint) ?? []);
  let maxAngularVelocity = 0;
  let maxRootSpeedObserved = 0;
  for (let i = 0; i < frames.length; i++) {
    const frame = frames[i]!;
    const current = new Set(frame.joints.map((joint) => joint.joint));
    if (options.requireStableJointSet !== false && (current.size !== baseline.size || [...baseline].some((joint) => !current.has(joint)))) {
      issues.push({ code: "joint-set", frameIndex: i, message: "Joint set differs from the first frame." });
    }
    for (const joint of frame.joints) {
      const norm = Math.hypot(...joint.rotation);
      if (!Number.isFinite(norm) || Math.abs(norm - 1) > 0.02) {
        issues.push({ code: "non-unit-quaternion", frameIndex: i, joint: joint.joint, message: "Joint quaternion is not normalized." });
      }
    }
    if (i === 0) continue;
    const previous = frames[i - 1]!;
    const dt = frame.time - previous.time;
    if (!Number.isFinite(dt) || dt <= 0) {
      issues.push({ code: "time-step", frameIndex: i, message: "Frame timestamps must increase." });
      continue;
    }
    const previousJoints = new Map(previous.joints.map((joint) => [joint.joint, joint.rotation]));
    for (const joint of frame.joints) {
      const before = previousJoints.get(joint.joint);
      if (!before) continue;
      const velocity = angularDistanceDegrees(before, joint.rotation) / dt;
      maxAngularVelocity = Math.max(maxAngularVelocity, velocity);
      if (velocity > maxAngular) issues.push({
        code: "angular-spike", frameIndex: i, joint: joint.joint,
        message: `Angular velocity ${velocity.toFixed(1)} deg/s exceeds ${maxAngular}.`,
      });
    }
    if (frame.root && previous.root) {
      const dx = frame.root.position[0] - previous.root.position[0];
      const dy = frame.root.position[1] - previous.root.position[1];
      const dz = frame.root.position[2] - previous.root.position[2];
      const speed = Math.hypot(dx, dy, dz) / dt;
      maxRootSpeedObserved = Math.max(maxRootSpeedObserved, speed);
      if (speed > maxRootSpeed) issues.push({
        code: "root-speed", frameIndex: i,
        message: `Root speed ${speed.toFixed(2)} m/s exceeds ${maxRootSpeed}.`,
      });
    }
  }
  let loopSeam: number | undefined;
  if (loopTolerance !== undefined && frames.length > 1) {
    const first = new Map(frames[0]!.joints.map((joint) => [joint.joint, joint.rotation]));
    const last = new Map(frames[frames.length - 1]!.joints.map((joint) => [joint.joint, joint.rotation]));
    const common = [...first.keys()].filter((joint) => last.has(joint));
    loopSeam = common.length
      ? Math.max(...common.map((joint) => angularDistanceDegrees(first.get(joint)!, last.get(joint)!)))
      : 180;
    if (loopSeam > loopTolerance) issues.push({
      code: "loop-seam",
      message: `Loop seam ${loopSeam.toFixed(1)} degrees exceeds ${loopTolerance}.`,
    });
  }
  return {
    accepted: issues.length === 0,
    issues,
    metrics: {
      frameCount: frames.length,
      sampleRate: segment.sampleRate,
      maxAngularVelocityDegreesPerSecond: maxAngularVelocity,
      maxRootSpeedMetersPerSecond: maxRootSpeedObserved,
      ...(loopSeam !== undefined ? { loopSeamDegrees: loopSeam } : {}),
    },
  };
}
