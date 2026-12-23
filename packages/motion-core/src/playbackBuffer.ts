import type { MotionSegment } from "./types.js";

export interface PlaybackBufferSnapshot {
  activeSegmentId?: string;
  queuedSegmentIds: readonly string[];
  isGenerating: boolean;
}

/**
 * Small hand-off buffer between asynchronous generation and the render loop.
 * The host samples active segments; it must not await model inference.
 */
export class MotionPlaybackBuffer {
  private active: MotionSegment | undefined;
  private readonly queued: MotionSegment[] = [];
  private generating = false;

  setGenerating(value: boolean): void {
    this.generating = value;
  }

  enqueue(segment: MotionSegment): void {
    this.queued.push(segment);
  }

  /** Called by the host at a segment boundary, never from the render loop's await path. */
  advanceAtBoundary(): MotionSegment | undefined {
    const next = this.queued.shift();
    if (next) this.active = next;
    return this.active;
  }

  getActive(): MotionSegment | undefined {
    return this.active;
  }

  snapshot(): PlaybackBufferSnapshot {
    return {
      ...(this.active ? { activeSegmentId: this.active.id } : {}),
      queuedSegmentIds: this.queued.map((segment) => segment.id),
      isGenerating: this.generating,
    };
  }

  clear(): void {
    this.active = undefined;
    this.queued.length = 0;
    this.generating = false;
  }
}
