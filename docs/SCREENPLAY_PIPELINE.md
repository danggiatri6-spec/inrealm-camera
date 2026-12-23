# Screenplay-to-Motion Pipeline

1. Parse screenplay into scenes, shots, actors, dialogue beats, emotional beats, and staging.
2. Convert each actor beat into a motion requirement:
   - semantic action and intent
   - duration range and timing anchors
   - start/end pose hints
   - root path / facing target
   - look-at target and optional contact constraints
   - style, energy, and emotional delivery
3. Search motion assets using semantics first, then pose/trajectory compatibility.
4. Classify each requirement:
   - reuse: suitable asset exists
   - adapt: asset exists but needs timing, direction, amplitude, or style adaptation
   - generate: no suitable asset; create a new motion asset
   - live-transition: transition depends on the actual pose/state at runtime
5. Pre-generate and review reusable performances.
6. Build the performance timeline and preload assets before shooting.
7. During shooting, resolve only genuinely dynamic transitions through the live motion provider.
8. Persist approved generated segments back into the library with provenance metadata.

A screenplay plan is a proposal, not an immutable animation. Directors can edit timing, blocking, emotional intensity, and action variants without regenerating unaffected beats.
