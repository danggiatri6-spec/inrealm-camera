# Roadmap

## M0 — contracts and non-blocking runtime primitives
- [x] Provider-neutral skeleton and pose contracts
- [x] Segment validation
- [x] Asynchronous live generation scheduler
- [x] Playback hand-off buffer
- [x] Initial asset planning classifier
- [x] Screenplay actor-beat contract
- [ ] Add package-level tests and CI

## M1 — asset library and screenplay planning
- [ ] BVH importer as one asset ingestion adapter
- [ ] AI-generated motion ingestion adapter
- [ ] Semantic + duration + skeleton search
- [ ] Script analyzer output mapped to actor beats
- [ ] Pre-generation job queue and review status

## M2 — live generation
- [ ] Provider adapter interface tests with real model outputs
- [ ] Pose-history windowing and request coalescing
- [ ] Deadline-aware buffering and stale-result rejection
- [ ] Live transition generation benchmark on target GPU
- [ ] Motion segment persistence and provenance

## M3 — Imago integration
- [ ] Map canonical skeleton profiles to Imago AvatarDriver
- [ ] Coordinate-system and root-motion conversion tests
- [ ] Host-side interpolation/sampling
- [ ] Multi-actor synchronized timeline
- [ ] Camera and capture timeline integration

## M4 — film workflow
- [ ] Director review UI for motion variants
- [ ] Retake/variant management
- [ ] Continuity checks across shots
- [ ] RGB, depth, actor-ID, trajectory, and manifest export
