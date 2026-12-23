# Roadmap

This roadmap follows the detailed design and acceptance criteria in [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md).

## M0 — contracts and non-blocking runtime primitives
- [x] Provider-neutral skeleton and pose contracts
- [x] Segment validation
- [x] Asynchronous live generation scheduler
- [x] Playback hand-off buffer
- [x] Initial asset planning classifier
- [x] Screenplay actor-beat contract
- [ ] Add package-level tests and CI

**Gate:** core remains independent of Three.js/inference frameworks; invalid segments are rejected; playback never waits for inference.

## M1 — unified motion library
- [ ] Asset manifest, lifecycle, provenance, canonical skeleton profiles
- [ ] BVH import, normalization, and retargeting boundary
- [ ] AI-generated pose/BVH ingestion into the same asset model
- [ ] Deterministic metadata search and ranked matching
- [ ] Fixture assets and library tests

**Gate:** imported BVH and AI-generated BVH use the same canonical asset/search/playback path.

## M2 — screenplay planner and pre-generation
- [ ] MotionRequirement and shot/actor timeline schemas
- [ ] Convert screenplay actor beats into motion requirements
- [ ] Reuse/adapt/generate/live-transition decisions with explanations
- [ ] Pre-generation queue, cancellation, status, variants, review
- [ ] Persist approved assets and timeline revisions

**Gate:** a sample screenplay produces an editable timeline and queues missing actions before rehearsal.

## M3 — model providers and live transitions
- [ ] Verify Kimodo hosted deployment, weights/dependency licenses, commercial-use terms, output formats, and skeleton compatibility
- [ ] Implement Replicate Kimodo as the first hosted pre-generation provider adapter
- [ ] Add server-side provider credential handling, usage/cost ledger, budgets, idempotency, bounded retries, and caching
- [ ] Keep Uthana as an optional benchmark/fallback provider; do not make Uthana 3.0 a release prerequisite
- [ ] Keep Wan 2.1 in a separate video-generation/post-production integration track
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

## M5 — director and film workflow
- [ ] Shot/actor timeline editor
- [ ] Motion candidate review and variant comparison
- [ ] Blocking, gaze, emotion, and timing controls
- [ ] Retake/version management and continuity checks
- [ ] Capture markers and downstream post-production export manifest

**Gate:** directors can revise one beat, preserve unaffected work, and reproduce a retake.
