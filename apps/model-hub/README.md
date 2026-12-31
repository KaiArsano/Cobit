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
- Model identifiers, file paths and full commit revisions are validated before file listing or redirect.
- Downloads redirect directly to the upstream Hub. No model binary is executed, loaded, unpacked or stored by Cobit.
- Gated models require the user's own authorization with Hugging Face. Use the official Hugging Face CLI or browser session on your own device when needed; Cobit does not request, collect or persist Hub tokens in this vertical slice.
- Missing licence information is shown as missing; public visibility is not treated as permission to reuse the model.
- Safetensors reduces pickle-deserialization risk, but is not a general safety certification. Users should still review the publisher, model card, revision and upstream security information.

## Verification

```bash
npm test
npm run typecheck
npm run build
```

The test suite exercises model-ID validation, immutable revision validation, safe repository paths, download URL construction, file-format warning classification and size formatting.

## Current limitations

- This is a standalone feature app intended to be integrated into the main Cobit portal in a later integration phase.
- No inference, model hosting, model execution, account linking, private-model access token storage, local cache management or resumable download manager is implemented.
- The browser downloads large files from Hugging Face, so the user's network connection and Hub access policy apply.
