import type { MotionSegment, SkeletonProfile } from "./types.js";

export interface SegmentValidation {
  valid: boolean;
  errors: string[];
}

export function validateSegment(
  segment: MotionSegment,
  skeleton: SkeletonProfile,
): SegmentValidation {
  const errors: string[] = [];
  if (!segment.id) errors.push("segment id is required");
  if (!segment.actorId) errors.push("actorId is required");
  if (segment.skeletonProfileId !== skeleton.id) {
    errors.push(`skeleton profile mismatch: expected ${skeleton.id}, received ${segment.skeletonProfileId}`);
  }
  if (!Number.isFinite(segment.duration) || segment.duration <= 0) {
    errors.push("duration must be a positive finite number");
  }
  if (!Number.isFinite(segment.sampleRate) || segment.sampleRate <= 0) {
    errors.push("sampleRate must be a positive finite number");
  }
  if (segment.frames.length === 0) errors.push("at least one pose frame is required");

  let previousTime = -Infinity;
  const knownJoints = new Set(skeleton.joints);
  for (const [index, frame] of segment.frames.entries()) {
    if (!Number.isFinite(frame.time) || frame.time < 0 || frame.time > segment.duration) {
      errors.push(`frame ${index} has an invalid timestamp`);
    }
    if (frame.time <= previousTime) errors.push(`frame ${index} timestamps must be strictly increasing`);
    previousTime = frame.time;

    for (const joint of frame.joints) {
      if (!knownJoints.has(joint.joint)) errors.push(`frame ${index} contains unknown joint: ${joint.joint}`);
      if (joint.rotation.length !== 4 || joint.rotation.some((n) => !Number.isFinite(n))) {
        errors.push(`frame ${index} has an invalid quaternion for ${joint.joint}`);
      }
    }
    if (frame.root) {
      if (frame.root.position.some((n) => !Number.isFinite(n)) ||
          frame.root.rotation.some((n) => !Number.isFinite(n))) {
        errors.push(`frame ${index} has a non-finite root transform`);
      }
    }
  }
  return { valid: errors.length === 0, errors };
}
