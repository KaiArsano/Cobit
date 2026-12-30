# Technical Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-05 |
| Version | 0.1.0 |
| Status | Proposed |
| Owner | Engineering and architecture |
| Approver | Project maintainer |
| Scope | Technology stack, OSS dependencies and implementation policy |

## 1. Purpose

Choose proven technologies by subsystem and make every dependency replaceable behind a documented boundary.

## 2. Proposed technology baseline

| Domain | Preferred initial candidate | Cobit responsibility |
|---|---|---|
| Git forge | Forgejo | Integrate and configure; avoid core rewrite |
| Cobit web portal | TypeScript, React and Next.js | Build the product experience |
| Cobit API/BFF | TypeScript in the initial modular monolith | Authenticated integration and Cobit policy |
| Primary Cobit database | PostgreSQL | Store catalogue, curation, preferences and integration metadata |
| Git storage | Forgejo-managed Git repositories | Do not duplicate Git object storage |
| CI | Forgejo Actions initially | Integrate; isolate runners and validate compatibility |
| AI coding agent | OpenCode SDK/runtime candidate | Integrate through isolated adapter |
| Alternative AI | Kilo Code | Evaluate as an optional adapter/client |
| Search | PostgreSQL full-text search initially | Replace with dedicated search only after benchmarks |
| Reverse proxy/TLS | Caddy or an equivalent maintained proxy | TLS termination and routing |
| Security scanning | Trivy, Semgrep, Syft/Grype, secret scanner and Cosign adapters | Orchestrate and display evidence |
| Formal verification | Dafny | Verify selected policies and state machines |
| Deployment | OCI containers / Compose for development and initial pilot | Reproducible deployment |

This baseline is proposed. Pin exact versions after a compatibility spike. Do not use floating latest tags in release deployments.

## 3. Languages

- TypeScript: Cobit portal, BFF, catalogue UI and integration adapters.
- Go: upstream Forgejo and selected upstream services; Cobit will not fork it merely to share a language.
- Dafny: formal models and verified contracts for selected logic.
- Shell and YAML: limited infrastructure/build configuration; not core business logic.
- Other languages are allowed only when required by an adopted upstream component and documented as a dependency, not silently introduced into Cobit's own core.

## 4. Open-source integration policy

- Prefer upstream releases over forks.
- Use documented APIs, OAuth, webhooks and plugin interfaces.
- Record component name, repository, pinned release/commit, licence, security contact, support cadence and data flows.
- Maintain a software bill of materials.
- Keep Cobit-specific patches small and submit upstream where practical.
- Evaluate licence obligations before redistributing binaries or modified source.
- Define a replacement strategy for each critical dependency.

## 5. Technical constraints

- Do not expose Forgejo administrator credentials to browsers or AI agents.
- Do not share a privileged CI runner with untrusted jobs.
- Do not assume GitHub Actions workflows are perfectly compatible with Forgejo Actions.
- Do not treat a Kilo/OpenCode permission feature as a replacement for OS-level isolation.
- Do not allow marketplace entries to execute inside the application server process.
- Keep data ownership clear: Forgejo owns forge-native data; Cobit owns Discover-specific records.

## 6. Verification and acceptance

A technology is accepted only after a runnable integration spike, licence review, security and isolation review, backup/restore test for stateful components, and documented operational owner.

## 7. Dependencies and related documents

See [OSS selection matrix](../architecture/oss-selection-matrix.md), [Deployment](09-deployment-and-operations-specification.md) and the individual AI/security specifications.

## 8. Open questions

- Final Forgejo release and database backend.
- Runner implementation and VM/container isolation.
- Search engine and object-storage choice after load testing.
- Whether a standalone Cobit mobile client is needed.

## 9. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial technical baseline | Proposed |