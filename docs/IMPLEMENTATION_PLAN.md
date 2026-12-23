# InRealm Cinema — Implementation Plan

## 1. Product objective

Build an AI-directed virtual-actor performance system for cinematic previsualization and capture. The screenplay is the source of truth: the system turns dramatic intent into actor beats, finds or creates suitable motion, assembles a reviewable performance timeline, and executes that timeline without blocking the render loop.

This is a film-production tool, not a game locomotion or physically exact simulation project. Prioritize:
1. Correct action semantics and emotional intent.
2. Blocking, facing, gaze, root trajectory, contacts, and continuity.
3. Repeatable timing and deterministic re-takes.
4. Stable real-time playback and graceful degradation.
5. Visual polish that can be improved during AI video post-processing.

Post-processing can repair small visual imperfections; it is not a substitute for correct staging or action continuity.

## 2. Core design decisions

### 2.1 One motion asset system, multiple source formats

Existing BVH clips and AI-generated BVH clips are first-class motion-library assets. BVH is an ingestion/export format, not the only internal representation and not a limit on what AI may generate.

The canonical runtime representation is a time-stamped pose segment containing:
- canonical skeleton/profile identity;
- root transform and optional root trajectory;
- joint rotations (and optional joint transforms where required);
- sample rate, duration, and timing metadata;
- intent, tags, style, constraints, and provenance.

Add format adapters incrementally: BVH first, then provider-native pose sequences and other formats only when needed. Retarget imported clips to a canonical skeleton profile before they become generally reusable.

### 2.2 Plan ahead; generate missing material before shooting

For each screenplay beat:
1. Extract actor, action, intent, emotion, duration, staging, facing, gaze, contacts, and timing anchors.
2. Search the library for semantically suitable motions.
3. Score candidates for skeleton compatibility, start/end pose, trajectory, duration, style, and constraints.
4. Reuse a good candidate, adapt a near match, or enqueue a generation job.
5. Review generated variants and approve the chosen result.
6. Assemble and preload the shot timeline.

The planner must distinguish a reusable action from a transition whose correctness depends on the actor's actual live pose. Do not spend live inference on beats that can be prepared reliably in advance.

### 2.3 Live AI generates segments, never per-frame bone commands

Do not ask an LLM or remote model to decide every bone value on every rendered frame. The live provider receives a bounded context window containing recent pose history, current root state/velocity where available, target intent, constraints, skeleton profile, and a short horizon. It returns a time-stamped pose sequence.

Inference is asynchronous. The runtime samples/interpolates the returned sequence at the viewer's update rate. Only the host Avatar adapter writes to the actual skeleton.

### 2.4 Buffered hand-off and graceful fallback

Use a double-buffer / queued-segment model:
- Continue playing the active segment while the next segment is generated.
- Validate the result before enqueueing it.
- Switch at a safe segment boundary, with blending where compatible.
- Reject stale, late, malformed, wrong-actor, or wrong-skeleton results.
- If generation is late or fails, continue the active action, a safe hold, or a simple locomotion/turn fallback. Never freeze the render loop waiting for AI.

A live request has a deadline and cancellation policy. Coalesce superseded requests for the same actor so the queue does not fill with obsolete intentions.

### 2.5 Provider-neutral and host-neutral boundaries

The motion core owns canonical types, asset lookup, planning, scheduling, validation, and playback buffering.

The model service owns model loading, GPU execution, inference batching, and provider-specific preprocessing/postprocessing.

The Imago integration owns avatar-specific bone mapping, coordinate conversion, retargeting, interpolation, Three.js objects, and skeleton mutation. Keep InRealm Camera independent from Imago; integrate through a narrow AvatarDriver adapter rather than importing Imago scene internals into the core.

## 3. End-to-end workflow

### Phase A — screenplay breakdown

Input: screenplay text plus optional director notes and scene metadata.

Output: structured scenes, shots, actors, dialogue/emotion beats, and per-actor motion requirements. Each requirement should carry:
- stable scene/shot/actor/beat IDs;
- action verb and semantic description;
- emotional intent and delivery style;
- target duration and timing anchors;
- start/end pose hints;
- root path, facing, and look-at targets;
- contact/interaction constraints;
- priority and whether live state is required.

The analyzer proposes; the director can edit. Editing one beat should not invalidate unrelated prepared beats.

### Phase B — library retrieval and matching

Index assets by semantic tags/embeddings and structured metadata. Retrieval is multi-stage:
1. Filter by skeleton compatibility and required capabilities.
2. Retrieve semantic candidates.
3. Rank by intent, pose compatibility, trajectory, duration, style, and constraints.
4. Return a ranked shortlist with match explanations and known limitations.

Start with deterministic metadata/tag scoring and a replaceable semantic-search interface. Add vector search only after the asset schema and evaluation set are stable.

### Phase C — adapt or pre-generate

Classify each requirement:
- **reuse** — a suitable approved asset exists;
- **adapt** — an existing asset can satisfy it through retiming, mirroring, amplitude/direction adjustment, root-path adjustment, or retargeting;
- **generate** — no suitable reusable asset exists; generate variants before shooting;
- **live-transition** — the transition depends on the actor's actual pose/state at execution time.

Pre-generation jobs need queue state, progress, cancellation, error reporting, generated variants, review/approval, and provenance. Approved results return to the same library as imported BVH assets.

### Phase D — performance timeline and rehearsal

Build a shot-level timeline containing actor tracks, motion segments, dialogue/emotion cues, root paths, gaze targets, and synchronization markers. Provide a rehearsal/preview mode to inspect timing and blocking before capture.

The timeline is editable and versioned. A retake should support replacing one beat or one actor track without rebuilding the entire scene.

### Phase E — live execution

At runtime:
1. The director/system issues a high-level intent change.
2. The scheduler snapshots recent actor pose history and context.
3. The provider generates a short continuation or transition asynchronously.
4. The validator checks schema, actor/skeleton identity, timestamps, finite values, duration, and constraints.
5. The buffer queues the segment.
6. Playback blends/hands off at a safe point.
7. The result and decision are logged; approved useful segments can be promoted into the library.

## 4. Motion asset lifecycle and metadata

Every asset, whether imported or generated, should share one lifecycle:

**draft/imported → processing → review → approved → archived**

Rejected assets retain a rejection reason for audit but are not returned as normal reusable candidates.

Minimum metadata:
- asset ID, name, description, tags, action/intent labels;
- source format and source type (library, AI-generated, or live-generated);
- source file/hash and normalized pose data reference;
- skeleton profile, bone-map/retarget version;
- duration, sample rate, frame count;
- start/end pose summaries and root trajectory summary;
- style, energy, emotional tone, constraints/capabilities;
- provider/model/version, prompt, seed, generation parameters when applicable;
- creator, timestamps, review state, and revision lineage.

Preserve original source files. Normalization and retargeting create derived versions rather than destructively overwriting source assets.

## 5. AI model/provider strategy

### 5.1 Deployment constraint

All AI inference must use hosted APIs/cloud inference services. Do not require the user to install model weights, run a local inference server, or own/manage a local GPU. The InRealm Camera backend is the secure gateway: provider API keys are stored as server-side secrets and never exposed to browser code or Avatar clients. Jobs are asynchronous and return normalized assets/status to the application.

### 5.2 Initial provider selection

**Kimodo on Replicate is the first-choice default for skeletal motion pre-generation.** The `sprited/kimodo` Replicate deployment is community-hosted rather than an NVIDIA-operated endpoint. Its model page has shown a low per-run estimate (approximately **US$0.012/run** in the observed pricing snapshot), but this is not a contractual flat rate. Actual charges may vary with runtime, selected options, output count, and provider pricing changes. The implementation must capture actual usage/cost from prediction metadata or billing records and must not hard-code the estimate as a guaranteed unit price.

Uthana remains an optional quality benchmark or exceptional-action fallback. Given the higher per-second cost of Uthana 3.0, it is not required for the first release and should only be invoked when an explicit quality policy or director approval justifies the cost. Wan 2.1 I2V is a separate video-generation/post-production capability; its 480p/720p resolution is not a skeletal animation specification and its output must not be treated as a reusable BVH/GLB animation asset.

### 5.3 Cost model and episode budget

Use a provisional planning allowance of **US$10–20 per 45-minute episode** for Kimodo action generation only. This is a planning target, not a promise or measured bill. It assumes asset reuse, generation only for missing actions, and limited candidate variants. Validate it with an initial measured batch (at least 50–100 representative requests), recording the actual average cost, latency, failure rate, and approved-asset rate before treating it as a production forecast.

The planner must search the shared motion library before generation. Group compatible consecutive beats into sequential generation requests when the provider supports them, rather than needlessly creating one request per beat. Generate variants only for high-priority or uncertain actions. Approved assets are shared across episodes and productions; cache by normalized request fingerprint, model/version, skeleton profile, and generation parameters to avoid duplicate charges.

Track costs by provider, project, episode, scene, actor, and motion requirement. Support configurable warning thresholds and hard budget limits. Record prediction/job ID, provider/model version, request fingerprint, requested output count, runtime or billing units, actual billed cost when available, retries, status, and output hashes. Use idempotency and bounded retry policies; do not assume a failed or timed-out provider request is free.

### 5.4 Production profiles

- **`game_permanent`**: intended for durable, reusable game Animation assets. Prioritize skeletal correctness, canonical skeleton compatibility, root trajectory, contact/foot-slide behavior, temporal continuity, loop seams, retargeting quality, and reliable reload. Preserve raw source output, normalized derivatives, model provenance, and review/approval history. A 720p rendered preview is optional and independent of skeletal data quality.
- **`cinema_preview`**: intended for screenplay performance and film blocking. Prioritize action meaning, emotion, staging, timing, and continuity. Use lower-cost preview settings; small visual defects may be repaired in downstream AI video repainting, but incorrect action semantics or blocking must be fixed in motion before capture. Video preview/final resolution is configured separately (480p may suffice for drafts; final resolution is a post-production choice).

Do not hard-wire the product to a named model beyond the initial adapter. Implement capability-based provider interfaces so providers can be replaced without changing planning, scheduling, asset storage, or Avatar playback.

Evaluate at least these capability classes:
- text/action-conditioned motion generation for pre-production;
- pose-conditioned continuation and in-betweening for live transitions;
- motion editing/retargeting or style adaptation where useful.

MotionBricks and ARDY remain research candidates, not required first-release dependencies. Kimodo is the selected first hosted provider candidate, but is not considered production-approved until the checks below pass. Before adopting any candidate, verify:
- current source repository and maintenance status;
- model weights availability and license for intended commercial use;
- inference framework, GPU memory, latency, throughput, and deployment footprint;
- input/output skeleton conventions and supported conditioning;
- temporal consistency, foot sliding, root motion, contact handling, and controllability;
- reproducibility and whether results can be serialized into the canonical asset format.

Run a benchmark on representative screenplay beats and live transitions. Keep a simple provider fallback when a model is too slow or unavailable. Use hosted provider APIs with server-side secrets; do not require local GPU inference or browser-side model execution.

## 6. Runtime and quality requirements

### Runtime invariants
- Rendering never waits on model inference or network calls.
- No provider directly mutates an Avatar or Three.js object.
- Every request has actor identity, skeleton profile, deadline, and cancellation semantics.
- Every returned segment is validated before playback.
- Stale responses cannot overwrite a newer intent.
- Missing inference degrades to a safe deterministic fallback.

### Quality checks
- Skeleton/profile compatibility and complete required joints.
- Finite, normalized rotations and monotonic timestamps.
- Root trajectory and facing continuity.
- Start/end pose discontinuity and blend feasibility.
- Duration and timing-anchor tolerance.
- Foot/contact plausibility where the shot requires it.
- Actor-to-actor synchronization for shared actions.
- Repeatability metadata for re-takes.

Quality thresholds should be configurable by production profile. A cinematic close-up may prioritize face/upper-body performance; a wide shot may prioritize root path and full-body silhouette.

## 7. Implementation milestones and acceptance criteria

### M0 — foundations (current baseline)
- [x] Provider-neutral pose/skeleton and generation contracts.
- [x] Segment validation.
- [x] Asynchronous live generation scheduler.
- [x] Buffered playback hand-off.
- [x] Initial asset-planning classifier.
- [x] Screenplay actor-beat contract.

Acceptance: core contracts remain independent of Three.js and inference frameworks; invalid or mismatched segments are rejected; playback can continue while generation is pending.

### M1 — unified motion library
- [ ] Define asset manifest, lifecycle, provenance, and canonical skeleton profiles.
- [ ] Implement BVH import, parsing, normalization, and retargeting boundary.
- [ ] Ingest AI-generated pose/BVH output into the same asset model.
- [ ] Implement deterministic metadata search and ranked matching.
- [ ] Add fixture assets and library tests.

Acceptance: imported BVH and generated BVH can be searched, selected, validated, and played through the same canonical interface.

### M2 — screenplay planner and pre-generation
- [ ] Define complete MotionRequirement and shot/actor timeline schemas.
- [ ] Map screenplay actor beats to requirements.
- [ ] Implement reuse/adapt/generate/live-transition decisions with explanations.
- [ ] Implement pre-generation job queue, cancellation, status, variants, and review.
- [ ] Persist approved assets and timeline revisions.

Acceptance: a sample screenplay can be converted into an editable timeline; missing actions are queued before rehearsal; approved output becomes searchable library content.

### M3 — Kimodo provider and live transitions
- [ ] Verify Kimodo deployment provenance, model/weight/dependency licenses, commercial-use rights, output formats, and skeleton compatibility.
- [ ] Implement Replicate Kimodo hosted pre-generation adapter.
- [ ] Add cost ledger, per-episode budget controls, idempotency, caching, and bounded retries.
- [ ] Benchmark 50–100 representative requests and calibrate the provisional US$10–20 per 45-minute episode planning target.
- [ ] Keep Uthana optional for quality comparison/fallback; do not require Uthana 3.0 for first release.
- [ ] Keep Wan 2.1 I2V in a separate video post-production integration.
- [ ] Implement `game_permanent` and `cinema_preview` quality profiles.
- [ ] Implement one pre-generation provider adapter.
- [ ] Implement one pose-conditioned live transition provider adapter.
- [ ] Add pose-history windowing, request coalescing, deadlines, and stale-result rejection.
- [ ] Benchmark hosted API latency, quality, actual cost, failure rate, and fallback behavior (no local inference deployment).

Acceptance: an actor can continue the current motion while a live transition is generated, then hand off without blocking the render loop; failures use a safe fallback.

### M4 — Imago AvatarDriver integration
- [ ] Specify canonical-to-Imago skeleton mapping.
- [ ] Implement coordinate/root-motion conversion and retarget tests.
- [ ] Implement host-side sampling/interpolation and safe blending.
- [ ] Add multi-actor synchronized playback.
- [ ] Keep all Imago-specific code in an adapter/integration package.

Acceptance: a prepared timeline drives an Imago avatar without leaking Three.js or Imago types into motion-core.

### M5 — director and film workflow
- [ ] Screenplay/shot/actor timeline editor.
- [ ] Motion candidate review and variant comparison.
- [ ] Blocking, gaze, emotion, and timing controls.
- [ ] Retake/version management and continuity checks.
- [ ] Capture markers and export manifest for downstream AI video post-production.

Acceptance: a director can revise and re-take a selected beat, preserve unaffected work, and export a reproducible capture package.

## 8. Testing and delivery gates

Each milestone adds unit tests and fixtures before moving to the next:
- contract validation and malformed provider responses;
- BVH parsing, hierarchy mapping, coordinate conversion, and retargeting;
- deterministic search ranking and planner decisions;
- queue cancellation, retries, deadlines, and idempotency;
- playback continuity, blending, stale-result rejection, and fallback;
- multi-actor timing and timeline revision behavior;
- provider benchmarks on documented hardware.

CI should run formatting/linting once configured, TypeScript typecheck, and unit tests on every pull request. Do not mark a milestone complete based only on documentation or mock provider output.

## 9. Explicit non-goals for the first release

- Game-grade physics or perfect physical simulation.
- An LLM issuing per-bone commands every frame.
- Requiring every screenplay action to have a pre-existing BVH.
- Requiring all motion generation to happen in the browser.
- Tight coupling of the motion core to Imago or Three.js.
- Treating AI video post-processing as a replacement for screenplay blocking and continuity.

## 10. Immediate next implementation order

1. Finalize the canonical skeleton profile and asset manifest/lifecycle.
2. Build BVH ingestion and normalization as the first asset adapter.
3. Add AI-generated motion ingestion using the same asset contract.
4. Build deterministic library search and screenplay requirement matching.
5. Add the pre-generation queue and review/approval flow.
6. Evaluate model candidates and implement one provider at a time.
7. Add pose-conditioned live transition generation with buffered playback.
8. Integrate through the Imago AvatarDriver adapter only after the core passes tests.
