import type {
  MotionContext,
  MotionGenerationProvider,
  MotionGenerationRequest,
  MotionIntent,
  MotionSegment,
} from "./types.js";
import { validateSegment } from "./validate.js";

export interface LiveSchedulerOptions {
  minimumUsableDuration?: number;
  maxPendingRequests?: number;
  requestTimeoutMs?: number;
}

export interface LiveSchedulerSnapshot {
  pending: boolean;
  queuedSegments: number;
  lastError?: string;
}

/**
 * Asynchronous live-motion coordinator.
 *
 * It never blocks rendering: callers continue sampling the active segment while
 * request() runs. A validated result is appended to a FIFO queue and can be
 * consumed at a safe segment boundary.
 */
export class LiveMotionScheduler {
  private readonly queue: MotionSegment[] = [];
  private readonly pending = new Map<string, AbortController>();
  private lastError: string | undefined;
  private sequence = 0;

  constructor(
    private readonly provider: MotionGenerationProvider,
    private readonly options: LiveSchedulerOptions = {},
  ) {}

  async request(intent: MotionIntent, context: MotionContext): Promise<MotionSegment | null> {
    const maxPending = this.options.maxPendingRequests ?? 2;
    if (this.pending.size >= maxPending) {
      this.lastError = "maximum pending motion requests reached";
      return null;
    }
    const requestId = `live-motion-${++this.sequence}`;
    const controller = new AbortController();
    this.pending.set(requestId, controller);

    const requestedDuration = Math.max(0.25, intent.durationHint ?? 1.2);
    const request: MotionGenerationRequest = {
      requestId,
      intent,
      context,
      requestedDuration,
      minimumUsableDuration: this.options.minimumUsableDuration ?? 0.35,
    };

    try {
      const timeoutMs = this.options.requestTimeoutMs ?? 15_000;
      const timeout = setTimeout(() => controller.abort("motion generation timeout"), timeoutMs);
      let segment: MotionSegment;
      try {
        segment = await this.provider.generate(request, controller.signal);
      } finally {
        clearTimeout(timeout);
      }

      const validation = validateSegment(segment, context.skeleton);
      if (!validation.valid) {
        this.lastError = validation.errors.join("; ");
        return null;
      }
      if (segment.actorId !== intent.actorId) {
        this.lastError = "generated segment actorId does not match request";
        return null;
      }
      this.queue.push(segment);
      this.lastError = undefined;
      return segment;
    } catch (error) {
      this.lastError = error instanceof Error ? error.message : String(error);
      return null;
    } finally {
      this.pending.delete(requestId);
    }
  }

  /** Consume the next ready segment at a safe playback boundary. */
  takeNext(): MotionSegment | undefined {
    return this.queue.shift();
  }

  clearQueue(): void {
    this.queue.length = 0;
  }

  cancelPending(): void {
    for (const controller of this.pending.values()) controller.abort("scheduler cancelled");
    this.pending.clear();
  }

  snapshot(): LiveSchedulerSnapshot {
    return {
      pending: this.pending.size > 0,
      queuedSegments: this.queue.length,
      ...(this.lastError ? { lastError: this.lastError } : {}),
    };
  }
}
