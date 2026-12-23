# Replicate Kimodo adapter

Server-side adapter for the hosted `sprited/kimodo` Replicate deployment.

## Configuration

Provide these values through the backend secret manager/environment:

- `REPLICATE_API_TOKEN` — Replicate API token; never expose it to browser code.
- `REPLICATE_KIMODO_VERSION` — pinned Kimodo version hash reviewed by the project.

Do not commit real tokens. Pinning the version makes generated assets reproducible and prevents an upstream model update from silently changing output behavior.

## Usage

```ts
import { ReplicateKimodoClient } from "./src/index.js";

const client = new ReplicateKimodoClient({
  apiToken: process.env.REPLICATE_API_TOKEN!,
  version: process.env.REPLICATE_KIMODO_VERSION!,
});

const job = await client.create({
  prompt: "A person walks forward, stops, and turns left.",
  duration: 3.5,
  model: "Kimodo-SOMA-RP-v1.1",
  output_format: "bvh",
  preview: false,
  num_samples: 1,
  postprocess: true,
});

const latest = await client.get(job.id);
```

The adapter intentionally exposes prediction jobs and source output URLs. It does **not** claim that a provider file is already a canonical `MotionSegment`. A subsequent ingestion stage must download the selected BVH/GLB, parse it, validate its hierarchy, retarget it to the configured canonical skeleton, and persist original plus normalized derivatives.

Kimodo BVH export is available for SOMA models. Do not assume the generated SOMA hierarchy matches the SL/Imago avatar skeleton without an explicit retargeting and in-viewer validation pass.

## Current scope

- Create and poll asynchronous predictions.
- Validate basic request limits.
- Normalize output URLs from the prediction response.
- Preserve prediction ID, status, timestamps, and metrics for a future cost/provenance ledger.

Not yet implemented: webhook receiver, retry/idempotency store, billing reconciliation, output download/storage, BVH parser, retargeter, and `MotionAssetLibrary` persistence.