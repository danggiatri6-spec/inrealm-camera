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
- Real SL rig source: the ingest package contains all 133 official Viewer bones, hierarchy, reference bind transforms (`pos`/`rot`/`pivot`/`scale`), aliases, connectivity, and base/extended support tiers, with its source commit recorded. These are reference transforms; avatar shape sliders can change the evaluated rig.
- Explicit retargeting: source BVH names must be mapped explicitly to exact SL joint names; unknown targets, duplicate destinations, and an incorrectly mapped root are rejected.
- Calibration-ready conversion: global and per-joint basis corrections can be stored in versioned retarget profiles; correction values are not assumed until verified against real provider output and an SL Avatar.

## Planning documents

- [Implementation plan](docs/IMPLEMENTATION_PLAN.md) — end-to-end workflow, architecture decisions, acceptance criteria, and implementation order.
- [Architecture](docs/ARCHITECTURE.md)
- [Screenplay-to-motion pipeline](docs/SCREENPLAY_PIPELINE.md)
- [Roadmap](docs/ROADMAP.md)

## Repository layout

- packages/motion-core: shared motion contracts, scheduler, and buffered runtime primitives.
- packages/motion-ingest: BVH parsing, quality checks, official SL skeleton hierarchy, and explicit source-to-SL retarget validation.
- packages/motion-library: review-gated in-memory motion catalog with canonical skeleton checks, provenance manifests, deterministic metadata search, and duplicate-content rejection.
- packages/cinema-studio: provider-neutral film project contracts, immutable scene/actor/camera editing operations, editor session, and take/retake lifecycle.
- apps/cinema-studio: standalone browser-based isometric stage editor for lightweight sets, object transforms, and project JSON import/export.
- packages/replicate-kimodo: isolated adapter prototype; not configured or enabled for production.
- docs/: architecture, screenplay-to-motion workflow, and implementation plan.

## Initial implementation

The current development focus is the InRealm Cinema Studio workflow: lightweight film-only sets, cast, shot blocking, cameras, takes, and repeatable capture. Film sets are intentionally not required to meet game-world completeness, collision, navigation, or reuse standards. Provider implementation remains disabled until credentials and licensing are verified, but the first provider candidate is Replicate-hosted Kimodo for motion pre-generation. Uthana 3.0 is optional and not a release requirement; Wan 2.1 belongs to a separate video post-production track. The system uses hosted APIs only; no local model/GPU deployment is assumed. A preliminary $10–20 per 45-minute episode motion-generation budget is a target for measurement, not a guaranteed quote.

## Run the browser Cinema Studio

The browser editor loads Three.js 0.180.0 and its GLTF loader/controls from jsDelivr at runtime, so an internet connection is required. From the repository root, run:

```bash
python -m http.server 4173 --directory apps/cinema-studio
```

Then open `http://localhost:4173`. The stage is now a real-time Three.js 3D viewport with orbit/pan/zoom, transform gizmos, and primitive set assets. Use **导入 GLB** to add a binary `.glb` model (up to 30 MB); `.gltf` files with external resources are not supported yet. Imported GLB bytes are embedded in the exported project JSON, so the file preserves the model without a separate asset folder, at the cost of a larger JSON file. Keep project files private if they contain licensed or confidential assets. This is a real 3D set editor foundation; Avatar rigging, camera composition output, shot timeline, and recording remain future work.

## Development

```bash
npm install
npm test
npm run typecheck
```

The first milestone deliberately does not depend on Three.js, React, Python inference packages, or any specific motion model. It can be tested independently before connecting to Imago's Avatar runtime.
