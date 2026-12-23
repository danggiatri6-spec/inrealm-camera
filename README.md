# InRealm Camera / Cinema Motion

AI-driven virtual performance and cinematic previsualization for InRealm.

The system prepares performances from a screenplay, searches reusable motion assets, generates missing performances ahead of time, and supports **live AI-generated skeletal transitions** when an exact transition is not available at runtime.

## Core principles

- Script-first planning: extract actor beats, intent, staging, timing, and shot requirements before filming.
- Hybrid motion sourcing: reusable BVH clips and AI-generated motion assets share one asset contract.
- Live transition generation: a motion provider can generate a short pose sequence from the actor's recent pose history and a target intent/constraint.
- Buffered execution: keep rendering the current motion while the next segment is generated; switch only when a valid segment is ready.
- Model independence: inference providers never own the Three.js scene or mutate an Avatar directly.
- Film-oriented quality: prioritize performance intent, staging, continuity, and repeatability; visual imperfections can be addressed in post.
- Reproducibility: record prompts, model/provider versions, seeds, constraints, and generated asset hashes.

## Planning documents

- [Implementation plan](docs/IMPLEMENTATION_PLAN.md) — end-to-end workflow, architecture decisions, milestones, acceptance criteria, and next implementation order.
- [Architecture](docs/ARCHITECTURE.md)
- [Screenplay-to-motion pipeline](docs/SCREENPLAY_PIPELINE.md)
- [Roadmap](docs/ROADMAP.md)

## Repository layout

- packages/motion-core: shared motion contracts, scheduler, and buffered runtime primitives.
- docs/: architecture, screenplay-to-motion workflow, and implementation plan.
- examples/: provider-neutral example requests and responses.

## Initial implementation

This repository starts with provider-neutral TypeScript contracts and a deterministic buffered scheduler. Model adapters (e.g. MotionBricks/ARDY or future models) are added only after validating their current code, weights, licenses, hardware requirements, and output skeleton compatibility.

## Development

\`\`\`bash
npm install
npm test
npm run typecheck
\`\`\`

The first milestone deliberately does not depend on Three.js, React, Python inference packages, or any specific motion model. It can be tested independently before connecting to Imago's Avatar runtime.
