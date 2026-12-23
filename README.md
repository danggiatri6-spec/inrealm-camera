# InRealm Camera / Cinema Motion

AI-driven virtual performance and cinematic previsualization for InRealm.

The system prepares performances from a screenplay, searches reusable motion assets, generates missing performances ahead of time, and supports **live AI-generated skeletal transitions** when an exact transition is not available at runtime.

## Core principles

- Script-first planning: extract actor beats, intent, staging, timing, and shot requirements before filming.
- Hybrid motion sourcing: reusable BVH clips and AI-generated motion assets share one asset contract.
- Live transition generation: a motion provider can generate a short pose sequence from the actor's recent pose history and a target intent/constraint.
- Buffered execution: keep rendering the current motion while the next segment is generated; switch only when a valid segment is ready.
- Model independence: inference providers never own the Three.js scene or mutate an Avatar directly.
- Hosted inference only: AI models run through hosted APIs/cloud inference; local model execution or a user-managed local GPU is not required.
- Cost-aware generation: search and reuse approved motion assets before generating; record provider usage and actual costs.
- Film-oriented quality: prioritize performance intent, staging, continuity, and repeatability; visual imperfections can be addressed in post.
- Reproducibility: record prompts, model/provider versions, seeds, constraints, and generated asset hashes.

## Planning documents

- [Implementation plan](docs/IMPLEMENTATION_PLAN.md) — end-to-end workflow, architecture decisions, milestones, acceptance criteria, and next implementation order.
- [Architecture](docs/ARCHITECTURE.md)
- [Screenplay-to-motion pipeline](docs/SCREENPLAY_PIPELINE.md)
- [Roadmap](docs/ROADMAP.md)

## Repository layout

- packages/motion-core: shared motion contracts, scheduler, and buffered runtime primitives.
- packages/motion-ingest: BVH parsing and initial motion-quality checks.
- packages/cinema-studio: provider-neutral film project contracts, immutable scene/actor/camera editing operations, editor session, and take/retake lifecycle.
- apps/cinema-studio: standalone browser-based isometric stage editor for lightweight sets, object transforms, and project JSON import/export.
- packages/replicate-kimodo: isolated adapter prototype; not configured or enabled for production.
- docs/: architecture, screenplay-to-motion workflow, and implementation plan.

## Initial implementation

The current development focus is the InRealm Cinema Studio workflow: lightweight film-only sets, cast, shot blocking, cameras, takes, and repeatable capture. Film sets are intentionally not required to meet game-world completeness, collision, navigation, or reuse standards. AI provider selection and API credentials are deliberately left blank for now; the application will use provider-neutral capability interfaces and no live model endpoint is enabled. When selected later, inference will run through hosted APIs only; no local model/GPU deployment is assumed.

## Run the browser Cinema Studio

The lightweight stage editor has no build step or external runtime dependency. From the repository root, run:

```bash
python -m http.server 4173 --directory apps/cinema-studio
```

Then open `http://localhost:4173`. Add backdrops, environment pieces, furniture, props, and lights; select and move/rotate/scale them on the stage or edit exact transforms in the inspector. Export the project JSON to preserve or transfer the set. This first browser editor is an isometric 2.5D stage editor, not yet the final real-time 3D Avatar/camera viewport.

## Development

\`\`\`bash
npm install
npm test
npm run typecheck
\`\`\`

The first milestone deliberately does not depend on Three.js, React, Python inference packages, or any specific motion model. It can be tested independently before connecting to Imago's Avatar runtime.
