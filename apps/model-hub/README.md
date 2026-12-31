# Cobit AI Model Hub

A TypeScript/Next.js feature module that discovers public models through the Hugging Face Hub API, displays model metadata and repository files, and redirects file downloads to the upstream Hub at an immutable commit revision.

## Requirements

- Node.js 22.6 or newer
- npm

## Run locally

```bash
cd apps/model-hub
npm install
npm run dev
```

Open http://localhost:3000.

## Available behaviour

- Search public Hub models by text and task.
- Sort by downloads, likes or most recently updated.
- Inspect model publisher, task, library, licence, gating status, download counts, storage size and immutable revision.
- Browse the repository file tree at that revision, with pagination where the Hub provides a continuation cursor.
- Download individual files directly from huggingface.co; Cobit does not proxy or store large binaries.
- Copy a revision-pinned hf download command for a complete local snapshot.
- Highlight Safetensors files and warn about common pickle-based model-weight extensions.

## Security boundaries

- Public metadata is fetched server-side from the fixed https://huggingface.co origin. No arbitrary upstream URL is accepted from the browser.
- Model identifiers and file paths are validated before file listing or redirect. Hugging Face Git commit revisions must be exactly 40 hexadecimal characters; a 64-character SHA-256 file digest is not a valid repository revision.
- Downloads redirect directly to the upstream Hub. No model binary is executed, loaded, unpacked or stored by Cobit.
- Gated models require the user's own authorization with Hugging Face. Use the official Hugging Face CLI or browser session on your own device when needed; Cobit does not request, collect or persist Hub tokens in this vertical slice.
- Missing licence information is shown as missing; public visibility is not treated as permission to reuse the model.
- Safetensors reduces pickle-deserialization risk, but is not a general safety certification. Users should still review the publisher, model card, revision and upstream security information.

## Verification

```bash
npm run ci
```

The `ci` script runs type checking, unit tests and the production build.

The test suite exercises model-ID validation, 40-character immutable commit revision validation, rejection of 64-character content digests as revisions, safe repository paths, fixed-origin download URL construction, gated-access and missing-licence disclosures, provider outage/rate-limit handling, file-format warning classification and size formatting.

## Dependency reproducibility

Direct dependencies in `package.json` are exact version pins and the package manager is declared as npm 10.9.2. A `package-lock.json` is not yet committed, so the complete transitive dependency graph is not locked. This application MUST NOT be treated as a reproducible production build until a lockfile is generated with npm 10.9.2, committed, and verified using `npm ci`. The remaining lockfile step is an explicit release blocker, not an implied success.

## Current limitations

- This is a standalone feature app intended to be integrated into the main Cobit portal in a later integration phase.
- No inference, model hosting, model execution, account linking, private-model access token storage, local cache management or resumable download manager is implemented.
- The browser downloads large files from Hugging Face, so the user's network connection and Hub access policy apply.
