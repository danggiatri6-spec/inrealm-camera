# Roadmap

This roadmap follows the detailed design and acceptance criteria in [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md).

## M0 — contracts and non-blocking runtime primitives
- [x] Provider-neutral skeleton and pose contracts
- [x] Segment validation
- [x] Asynchronous live generation scheduler
- [x] Playback hand-off buffer
- [x] Initial asset planning classifier
- [x] Screenplay actor-beat contract
- [x] Add package-level tests and CI

**Gate:** core remains independent of Three.js/inference frameworks; invalid segments are rejected; playback never waits for inference.

## M1 — unified motion library
- [x] Initial asset manifest, review/approve/reject/archive lifecycle, provenance, and configurable canonical skeleton profile registration
- [x] Initial BVH parser and canonical conversion boundary
- [x] Official Second Life Viewer skeleton snapshot (133 unique bones, hierarchy, reference bind transforms, aliases, connectivity, and base/extended support tiers; source commit pinned)
- [x] Explicit source-to-SL retarget profile validation (exact target names, duplicate-target rejection, and `mPelvis` root check)
- [x] Retarget profile support for global and per-joint basis corrections (calibration values intentionally unset)
- [ ] Production retarget calibration: derive bind-pose corrections, verify hierarchy-aware rotation conversion, provider-specific axis/units, and representative real BVH fixtures
- [ ] AI-generated pose/BVH ingestion into the same asset model
- [x] Deterministic metadata/tag search with weighted semantic ranking (intent, category, emotion, style, direction, start/end pose, intensity, speed, contacts, loopability, interruptibility)
- [ ] Multilingual semantic embeddings / synonym expansion and learned relevance feedback
- [ ] Pose-signature and trajectory similarity ranking (joint-angle features, root path, contact geometry)
- [ ] Transition compatibility scoring between current end-pose and candidate start-pose
- [x] Unit fixtures and lifecycle/search/deduplication tests
- [ ] Durable cloud persistence and original-source file storage

**Gate:** imported BVH and AI-generated BVH use the same canonical asset/search/playback path. Current catalog is an in-memory reference adapter. The official SL hierarchy and explicit mapping boundary now exist, but calibrated provider-to-SL retarget profiles and Imago runtime validation remain open.

## M2 — screenplay planner and pre-generation
- [ ] MotionRequirement and shot/actor timeline schemas
- [ ] Convert screenplay actor beats into motion requirements
- [ ] Reuse/adapt/generate/live-transition decisions with explanations
- [ ] Pre-generation queue, cancellation, status, variants, review
- [ ] Persist approved assets and timeline revisions

**Gate:** a sample screenplay produces an editable timeline and queues missing actions before rehearsal.

## M3 — model providers and live transitions
- [ ] Verify Replicate-hosted Kimodo stability, weights/dependency licenses, commercial-use terms, output formats, and skeleton compatibility
- [ ] Implement Kimodo as the first hosted motion pre-generation provider candidate (API credentials/config remain disabled until verified)
- [ ] Benchmark actual cost per request and per accepted motion asset; use US$10–20 per 45-minute episode only as a provisional budget target, not a guaranteed price
- [ ] Add server-side provider credential handling, usage/cost ledger, budgets, idempotency, bounded retries, and caching
- [ ] Keep Uthana 3.0 optional for quality benchmarking or exceptional actions; do not make it a release prerequisite
- [ ] Keep Wan 2.1 in a separate video-generation/post-production integration track; it generates video, not reusable skeletal animation
- [ ] Add `game_permanent` and `cinema_preview` quality profiles
- [ ] First pre-generation provider adapter
- [ ] First pose-conditioned live-transition provider adapter
- [ ] Pose-history windowing, coalescing, deadlines, stale-result rejection
- [ ] Hosted API latency/quality/cost/fallback benchmark (no local inference requirement)

**Gate:** current motion continues during inference and hands off to a valid generated transition without blocking rendering; provider costs and failures are observable and budget-controlled.

## M4 — Imago AvatarDriver integration
- [ ] Canonical-to-Imago skeleton mapping
- [ ] Coordinate/root-motion conversion tests
- [ ] Host-side sampling, interpolation, and blending
- [ ] Multi-actor synchronized playback
- [ ] Isolated Imago adapter package

**Gate:** motion-core drives an Imago avatar without importing Three.js or Imago scene internals.

## M5 — Cinema Studio foundation and director workflow
- [x] Provider-neutral film project, scene, cast, camera, shot, blocking, and take contracts
- [x] Project/shot reference validation
- [x] Scene-editing operations for adding/removing assets, transform changes, and stage bounds (UI still pending)
- [ ] Avatar picker and cast/role assignment
- [x] Camera transform, aim, lens, aperture, and shot-camera assignment operations (UI/presets still pending)
- [x] Actor blocking add/update/move/remove operations (visual editor still pending)
- [x] Editor session selection, transform tools, grid/angle snap settings, preview/commit/cancel, bounded undo/redo
- [x] Browser-based isometric stage editor: add/select/move/rotate/scale set assets, edit transforms, set stage dimensions, import/export project JSON
- [ ] Rehearsal timeline and take/retake versioning
- [ ] Capture/export manifest for downstream post-production
- [ ] Detached world-snapshot import without mutating the source world

**Gate:** a director can create a small film-only set, cast Avatar actors, block a shot, select a camera, record multiple takes, and reproduce an approved take.
