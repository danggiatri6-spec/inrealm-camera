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

## Hosted provider and cost-control boundary

All model inference is performed through hosted APIs/cloud inference services. Provider credentials remain server-side; the browser and Avatar runtime never receive provider secrets. Provider adapters expose asynchronous jobs and normalized results, not vendor-specific scene mutations.

Initial provider policy:
- **Kimodo on Replicate** is the default candidate for text/action-conditioned skeletal motion pre-generation because its displayed per-run estimate has been substantially lower than Uthana 3.0. The deployment is community-hosted (`sprited/kimodo`), not an NVIDIA-operated hosted endpoint. Treat the displayed estimate (previously observed around **US$0.012 per run**) as provisional, not a guaranteed fixed price; measure actual billed cost by request and parameters.
- **Uthana** is optional for quality benchmarking or exceptional actions that fail Kimodo review. Uthana 3.0 is not a default dependency because of its higher per-second pricing.
- **Wan 2.1 I2V** belongs to the cinematic video/post-production path. Its 480p/720p output resolution is unrelated to skeletal animation quality and it does not replace BVH/GLB motion assets.

Every generation job must record provider, model/version, request parameters, duration/units, run ID, status, actual billed cost when available, retry count, and output hashes. The ingestion boundary is explicit: download provider outputs, parse BVH/GLB, validate source hierarchy/channels, map source joints to a versioned canonical skeleton, normalize units/axes/time, then run quality checks before an asset can enter the approved library. Raw provider files must remain immutable and available for reprocessing. Add per-project/per-episode budgets, configurable warning and hard limits, idempotency keys, request deduplication, and caching. A failed/retried request may still incur provider charges, so retries must be bounded and visible.

## Game and cinema production profiles

- `game_permanent`: prioritize reusable, stable skeletal assets; validate skeleton mapping, root motion, foot sliding, loop seams, joint continuity, sample timing, and repeatable reload. Preserve original provider output, normalized/retargeted derivatives, model provenance, and review history. A 720p video preview may be generated separately, but it is not an animation-quality setting.
- `cinema_preview`: prioritize action semantics, blocking, emotional beat, timing, and continuity. Use inexpensive previews and allow minor visual imperfections that can be repaired during AI video post. The underlying motion remains a skeletal asset; video resolution (e.g. 480p preview or higher-quality final video) is an independent setting.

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
