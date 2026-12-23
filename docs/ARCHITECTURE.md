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
Analyze the screenplay into actor beats. Search the motion library using weighted metadata relevance: action intent, category, emotion, style, direction, start/end pose labels, intensity, speed, contacts, loopability, interruptibility, actor context, skeleton profile, and duration. Reuse the highest-ranked suitable assets; generate missing or variant performances; review and cache the result. The current deterministic ranker is a transparent baseline, not a semantic embedding model or a guarantee of physical transition compatibility. Next stages add multilingual embeddings/synonyms, pose-signature distance, trajectory/contact similarity, and transition scoring from the actual current pose.

### During performance
A live instruction may require a transition that was not known during planning. The scheduler snapshots recent poses and motion context, requests a short continuation/transition from a provider, validates the response, and queues it in a playback buffer. The currently playing motion continues until the queued segment is ready.

## Hosted provider and cost-control boundary

All model inference is performed through hosted APIs/cloud inference services. Provider credentials remain server-side; the browser and Avatar runtime never receive provider secrets. Provider adapters expose asynchronous jobs and normalized results, not vendor-specific scene mutations.

Provider interfaces remain vendor-neutral, while the initial provider decision is: Replicate-hosted Kimodo is the default candidate for motion pre-generation and motion-library expansion; Uthana 3.0 is optional for later quality comparison or exceptional actions, not a first-release dependency; Wan 2.1 is a separate video generation/post-production capability and must not be treated as a skeletal-animation generator. This is a product direction, not an enabled integration: no endpoint, model ID, API token, or paid request is configured yet. Verify Kimodo hosting stability, model/weight/dependency licenses, commercial terms, output formats, and source-to-target skeleton compatibility before production use. Configure all API access server-side only.

Every generation job must record provider, model/version, request parameters, duration/units, run ID, status, actual billed cost when available, retry count, and output hashes. The ingestion boundary is explicit: download provider outputs, parse BVH/GLB, validate source hierarchy/channels, map source joints to a versioned canonical skeleton, normalize units/axes/time, then run quality checks before an asset can enter the approved library. The current SL target profile is generated from the official Viewer `avatar_skeleton.xml` (133 unique bones, source commit pinned in `packages/motion-ingest/src/slSkeleton.ts`), including each bone's reference `pos`, `rot`, `pivot`, `scale`, `end`, aliases, connectivity, and base/extended support tier. These are viewer reference bind transforms; shape sliders (including the male/female skeleton parameter) can alter avatar joint transforms, so final retargeting must use the actual target avatar's evaluated skeleton when available. Source-to-SL mappings are explicit and validated; no Mixamo/Kimodo alias table is assumed. The ingest layer now supports a global source-to-target basis rotation plus per-source-joint basis corrections, so bind-pose calibration can be represented explicitly without guessing offsets. These correction slots are infrastructure only: no Kimodo-to-SL correction values are considered calibrated until verified against real provider BVH output and an SL Avatar preview. Provider-specific rotation/axis validation remains incomplete. Raw provider files must remain immutable and available for reprocessing. Add per-project/per-episode budgets, configurable warning and hard limits, idempotency keys, request deduplication, and caching. A failed/retried request may still incur provider charges, so retries must be bounded and visible.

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

## Cinema Studio boundary

Cinema Studio is a lightweight film-production workspace, not a second game-world editor. It owns film projects, cinema-only sets, cast/Avatar references, cameras, shot blocking, dialogue/motion track references, takes, and retake history. A film set may consist only of a backdrop, a few props, furniture, and a small usable stage area; collision and navigation are optional.

Scene origins are explicit: `cinema-built` for a purpose-built minimal set, `glb-import` for imported film assets, and `world-snapshot` for a detached copy of an existing world. A world snapshot is copied into the film project and must not remain live-linked to, or mutate, the source game world. Cinema scenes are not automatically promoted to game worlds. The editor workflow is: project → scene/set → cast → camera → shot/blocking → rehearsal → take → review/retake → capture export. Camera and scene contracts are renderer-neutral; the UI/runtime adapter can later bind them to the InRealm viewer.

## Editor interaction state and history

The renderer-neutral Cinema Editor session owns selection, active gizmo tool (`select`, `move`, `rotate`, `scale`), grid/angle snapping settings, and an optional transform preview. Pointer movement updates only the preview; commit applies one immutable project edit and creates one history entry, while cancel discards the preview. Undo/redo use bounded project snapshots, and any new edit clears the redo branch. This keeps drag interaction independent of the eventual rendering/UI framework and prevents partial gizmo movement from polluting the project or history.
