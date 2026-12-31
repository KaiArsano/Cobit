# Cobit AI Model Hub Specification

| Field | Value |
|---|---|
| Document ID | COBIT-AI-MODEL-HUB-001 |
| Version | 0.1.0 |
| Status | Proposed |
| Delivery classification | Standalone implementation slice; portal integration pending |
| Owner | AI integration and Discover engineering |
| Scope | Public model discovery, inspection and user-directed downloading |

## 1. Purpose

Cobit AI Model Hub is a model-discovery area within Cobit Discover. The first provider is the Hugging Face Hub. Cobit provides a consistent discovery and inspection experience while model metadata, access policy and files remain authoritative at the upstream provider.

The first implementation is a standalone Next.js vertical slice under apps/model-hub. It is designed to be integrated into the main Cobit portal after the portal shell and navigation are established.

## 2. MVP capabilities

- Search public models by name, publisher or text query.
- Filter by a bounded set of common model tasks and sort by downloads, likes or last update.
- Display publisher, task, library, model size, 30-day downloads, likes, licence, gating state and last update where upstream metadata provides them.
- Display the upstream model identifier and link to its canonical Hugging Face page.
- Resolve the model's current immutable **40-character hexadecimal Git commit SHA** and list repository files at that revision. A 64-character SHA-256 digest describes file content and MUST NOT be accepted as a repository commit revision.
- Download an individual file by redirecting the browser to the upstream resolve/revision/path URL.
- Generate a Hugging Face CLI command pinned to the resolved commit SHA for users who need a complete repository snapshot.
- Prefer and visually identify Safetensors files; warn about common pickle-based weight extensions.

## 3. Explicit non-goals

The MVP does not host model binaries, proxy large downloads, execute or load models, provide inference, run model code, install packages, mirror gated files, collect Hugging Face access tokens, manage a local model cache, or claim to certify model safety. Download destination and network cost remain under the user's control.

## 4. Provider adapter and data flow

The server-side provider adapter calls the public Hugging Face Hub API over HTTPS. The provider origin is fixed to https://huggingface.co; browser-supplied URLs are never fetched by the server. Public model metadata is cached for short bounded intervals. File listings are resolved against a provider commit identifier rather than an unpinned branch. For the Hugging Face Git-backed provider, the commit identifier MUST be exactly 40 hexadecimal characters. A 64-character SHA-256 digest is content-integrity metadata, not a repository revision.

Individual-file downloads use an application route that validates the model identifier, full commit revision and repository-relative path, then returns a temporary redirect to a URL constructed on the official Hub origin. Large bytes do not pass through Cobit's application server. A complete snapshot is made available as a copyable hf download command with --revision pinned to the same immutable SHA.

## 5. API surface

| Endpoint | Purpose |
|---|---|
| GET /api/models?search=&task=&sort=&limit= | Search public models through the provider adapter |
| GET /api/models/{owner}/{repo} | Retrieve public model metadata |
| GET /api/models/{owner}/{repo}/files?revision={sha}&cursor= | List files at an immutable revision |
| GET /api/models/{owner}/{repo}/download?revision={sha}&path= | Validate request and redirect directly to the upstream file |

Search limit, task and sort values are bounded. Model IDs, file paths, cursors and Hugging Face 40-hex commit revisions are validated. File-content SHA-256 digests are represented separately and are never accepted in the revision parameter. The download redirect can target only the fixed Hugging Face origin.

## 6. Metadata and licence semantics

Provider metadata is displayed as upstream-supplied information, not a Cobit endorsement. A missing licence is displayed as No licence detected; public visibility is not treated as permission to reuse, modify or redistribute weights. Gated models remain subject to the publisher's access conditions on Hugging Face. Cobit does not collect or persist provider credentials in this slice.

If a file's upstream metadata includes a SHA-256 digest, Cobit displays the digest prefix and identifies it as upstream-provided. No statement is made that Cobit has independently downloaded and verified the bytes.

## 7. Model-file safety

Safetensors files are highlighted as a preferred data-only tensor format, but this is not a general safety certification. Files with common pickle-based extensions such as .bin, .pt, .pth, .pkl, .pickle and .ckpt receive a warning that deserialization in some ML tooling may execute code. Cobit does not deserialize, import, execute, unpack or scan model files in the MVP.

Users are directed to inspect the publisher, model card, revision, file format, licence and upstream security information before loading a model. Upstream scan metadata is not transformed into a blanket Cobit safety badge.

## 8. Failure handling

- A missing or inaccessible model returns a clear not-found/access message.
- Hub rate limits are surfaced with upstream retry-after guidance where available.
- Provider outages show a retryable error and do not produce fabricated metadata.
- If the Hub does not supply a full immutable SHA, individual and complete-snapshot download actions are disabled.
- If the file tree is unavailable for a gated model, model metadata and the upstream page link remain visible.

## 9. Acceptance criteria

- A user can search and filter publicly discoverable models.
- A model page displays upstream provenance and licence status without presenting metadata as independently verified.
- Files are listed for the resolved immutable revision.
- A file download request rejects path traversal, invalid model IDs, mutable refs and every revision that is not exactly a 40-character hexadecimal Git commit SHA.
- The generated download redirect always targets huggingface.co and is pinned to the resolved revision.
- The complete-snapshot command includes that revision hash.
- Safetensors and common pickle-based formats receive distinct UI treatment.
- The application server never proxies or executes model files.
- Gated models retain upstream access controls and Cobit never stores user Hub tokens.
- Unit tests cover ID/path/revision validation, download URL construction and file-format classification.

## 10. References

- Hugging Face Hub model search: https://huggingface.co/docs/huggingface_hub/guides/search
- Hugging Face model API fields: https://huggingface.co/docs/huggingface_hub/package_reference/hf_api
- Hugging Face file download and revision pinning: https://huggingface.co/docs/huggingface_hub/package_reference/file_download
- Hugging Face CLI downloads: https://huggingface.co/docs/huggingface_hub/main/guides/cli
- Hugging Face pickle scanning guidance: https://huggingface.co/docs/hub/security-pickle
- Safetensors security policy: https://github.com/safetensors/safetensors/blob/main/SECURITY.md

## 11. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial AI Model Hub vertical-slice specification | Proposed |
