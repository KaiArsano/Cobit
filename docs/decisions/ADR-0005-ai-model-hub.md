# ADR-0005: Hugging Face-backed AI Model Hub

| Field | Value |
|---|---|
| Decision ID | COBIT-ADR-0005 |
| Status | Proposed |
| Date | 2026-12-30 |
| Decision owner | Project maintainer |
| Scope | AI model discovery and user-directed downloads |

## 1. Context

Cobit Discover should include AI model discovery alongside applications, developer tools, datasets, templates and integrations. Rebuilding a model registry, object store, inference service or model execution environment would create substantial operational, security and licensing responsibilities before Cobit has an established portal.

Hugging Face Hub already provides a public model catalogue, model metadata, repository revisions and downloadable files. Cobit can provide a unified user experience while keeping the upstream provider as the source of truth.

## 2. Decision

Adopt Hugging Face Hub as the first external provider for the Cobit AI Model Hub vertical slice.

The first implementation:
- searches public model metadata through the Hub API;
- displays publisher, task, library, licence, gated status, file metadata and current immutable revision;
- lists model files at that immutable revision;
- redirects individual file downloads to the official Hub origin;
- provides a copyable local CLI snapshot command pinned to the same revision;
- highlights Safetensors and warns about common pickle-based weight formats.

The provider adapter is replaceable so additional model registries can be assessed without changing the public Cobit model-page contract.

## 3. Explicit boundaries

- Cobit does not mirror or proxy large model binaries in the first implementation.
- Cobit does not execute, deserialize, unpack, convert or run model files.
- Cobit does not provide inference or managed model hosting in this slice.
- Cobit does not collect or store Hugging Face access tokens.
- Gated models remain governed by upstream publisher access requirements.
- Missing licence metadata is disclosed as missing; public visibility is not treated as permission to reuse or redistribute a model.
- Every file listing and download is bound to an immutable revision and validated repository-relative path.

## 4. Consequences

Positive:
- Faster model discovery delivery by reusing a mature upstream catalogue.
- Large files transfer from the upstream provider rather than consuming Cobit storage and bandwidth.
- Revision pinning improves reproducibility and makes the downloaded source explicit.
- A fixed provider origin, strict path validation and no-execution policy reduce the first implementation's attack surface.

Trade-offs:
- Availability, download speed and gated-model access depend on the upstream provider and the user's network/session.
- Cobit cannot promise local disk management, resumable download controls or inference in the first slice.
- Safetensors preference and file-extension warnings are not a security certification.
- Additional providers will need their own metadata normalization and compatibility tests.

## 5. Alternatives considered

1. **Build a first-party model registry and storage service.** Rejected for the initial release because it duplicates mature infrastructure and creates model-file hosting, retention, abuse, bandwidth and licensing obligations.
2. **Show only links to Hugging Face.** Rejected because it offers too little Cobit-native discovery and model inspection.
3. **Mirror model files into Cobit's storage.** Deferred because it requires a separate storage, integrity, takedown, licence, cache-invalidation and cost design.
4. **Run inference inside Cobit.** Out of scope for the initial Model Hub; it requires a separate compute, isolation, quota and abuse-control architecture.

## 6. Acceptance and review

The implementation is accepted only after tests cover model-ID validation, immutable revision validation, path traversal rejection, fixed-origin download construction, gated/missing-licence disclosures, file-format warnings and provider failure handling. A future inference or mirroring capability requires a separate ADR and security review.

## 7. Related documents

- [AI Model Hub specification](../ai/model-hub-specification.md)
- [AI Model Hub application](../../apps/model-hub/README.md)
- [Technical specification](../software-specification/05-technical-specification.md)
- [Security and privacy](../software-specification/07-security-and-privacy-specification.md)
