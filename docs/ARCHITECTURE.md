# Architecture

## Runtime topology

```text
Screenplay
  -> Script Analyzer
  -> Motion Requirements / Actor Beats
  -> Asset Search + Pre-generation
  -> Approved Performance Timeline
  -> Runtime Motion Scheduler
       |-- reusable motion asset (including BVH-backed assets)
       |-- live motion generation provider
       |-- procedural constraints / retargeting adapter
  -> Buffered Motion Playback
  -> Host Avatar Skeleton Adapter (Imago / Three.js)
  -> Camera + Capture Timeline
```

## Two generation times

### Pre-production
Analyze the screenplay into actor beats. Search the motion library using semantic intent, actor context, start/end pose, trajectory, contacts, duration, and style. Reuse suitable assets; generate missing or variant performances; review and cache the result.

### During performance
A live instruction may require a transition that was not known during planning. The scheduler snapshots recent poses and motion context, requests a short continuation/transition from a provider, validates the response, and queues it in a playback buffer. The currently playing motion continues until the queued segment is ready.

## Hard real-time boundary

The AI model is not called once per rendered frame. Model inference runs asynchronously and returns a time-stamped pose segment. The host runtime samples that segment at the render/update rate. The Avatar adapter is the only layer allowed to write to the host skeleton.

## Continuity and fallback

- Never stall the render loop while waiting for inference.
- Reject malformed, wrong-skeleton, non-finite, or out-of-order segments.
- Keep the current segment playing while generation is pending.
- If generation misses its deadline, continue a safe hold/locomotion segment or request a simpler transition.
- Log every generation request and decision for deterministic re-takes.

## Integration boundary

This package owns neutral data and scheduling. Imago owns avatar-specific skeleton mapping, coordinate conventions, Three.js objects, and rendering. The inference service owns model loading and GPU execution. No model provider may import or mutate Imago scene objects.
