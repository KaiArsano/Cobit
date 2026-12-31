# Technical Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-05 |
| Version | 0.3.0 |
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
| Bounded backend services/workers | Rust where a measured need or trust boundary justifies it | Resource-controlled workers and narrowly scoped services |
| Community chat | Matrix-compatible service candidate (technical spike required) | Integrate through a replaceable adapter; do not write a chat protocol/server from scratch |
| News/feed module | TypeScript initially; Rust only if a future measured workload warrants it | Platform and project feeds, publication workflow and subscriptions |
| Primary Cobit database | PostgreSQL | Store catalogue, curation, preferences and integration metadata |
| Git storage | Forgejo-managed Git repositories | Do not duplicate Git object storage |
| CI | Forgejo Actions initially | Integrate; isolate runners and validate compatibility |
| AI coding agent | OpenCode SDK/runtime candidate | Integrate through isolated adapter |
| AI Model Hub | TypeScript/Next.js vertical slice; Hugging Face Hub REST API as first provider | Search public metadata, inspect revision-pinned files and redirect downloads upstream; no binary proxy or inference |
| Alternative AI | Kilo Code | Evaluate as an optional adapter/client |
| Search | PostgreSQL full-text search initially | Replace with dedicated search only after benchmarks |
| Reverse proxy/TLS | Caddy or an equivalent maintained proxy | TLS termination and routing |
| Security scanning | Trivy, Semgrep, Syft/Grype, secret scanner and Cosign adapters | Orchestrate and display evidence |
| Formal verification | Dafny | Verify selected policies and state machines |
| Deployment | OCI containers / Compose for development and initial pilot | Reproducible deployment |

This baseline is proposed. Pin exact versions after a compatibility spike. Do not use floating latest tags in release deployments.

## 3. Language and proof-tool baseline

The approved proposed baseline for Cobit-owned code is **Rust + TypeScript + SQL + Dafny**. This is a deliberately small core set; it is not a requirement to rewrite adopted upstream components in these languages.

The first AI Model Hub slice uses TypeScript for its user interface and server-side provider adapter. It does not require a Rust worker or persistent SQL tables for read-only model discovery and direct upstream downloads. Add those only when managed caching, resumable transfer, artifact verification or a measured workload justifies them.

| Technology | Role in Cobit | Policy |
|---|---|---|
| Rust | Selected bounded backend services, workers and components where resource control, performance or isolation makes it worthwhile | Use stable Rust; keep service boundaries explicit; do not create microservices without a measurable reason |
| TypeScript | Web portal, browser application, BFF/API, Discover, community/news UI and ordinary integration adapters | TypeScript is the authored web language; plain JavaScript is not a separate source language except generated output or unavoidable upstream code |
| SQL (PostgreSQL dialect) | Schema, migrations, constraints, indexes, views and carefully reviewed queries | Keep schema changes versioned; enforce integrity in the database as well as in application code |
| Dafny | Formal models, contracts and machine-checked proofs for selected Cobit-owned policy/state-machine logic | Treat Dafny as a verification-aware language with an automated verifier, not as a replacement for runtime tests or a proof of the whole deployed system |

### 3.1 Languages not selected for Cobit's core

- **Python:** permitted for a clearly justified specialised integration, data/ML task or adopted upstream service, but not a required language for Cobit-owned core modules. Avoid adding a second application runtime merely because an integration happens to use Python.
- **Java:** not selected for Cobit-owned application code. It may exist inside an adopted upstream dependency only when unavoidable and isolated.
- **Plain JavaScript:** not selected as a separately authored core language. Browser and Node.js runtime output from TypeScript is expected.
- **Go:** Forgejo is an upstream Go project. Cobit integrates it as a separate service and does not adopt Go as a Cobit-owned implementation language just to match the forge.

### 3.2 Formal verification boundary

Dafny verification proves properties of the Dafny model/program under its stated assumptions. Do not claim that a Dafny proof automatically proves a separately written Rust or TypeScript implementation. Each critical policy needs a reviewed refinement/contract mapping, implementation tests and integration evidence. Dafny-generated targets are not the Rust implementation strategy; Cobit will keep Rust runtime code and Dafny assurance artifacts separate unless a future, technically validated decision changes this.

### 3.3 Dependency and exception rule

Any proposed additional language for Cobit-owned core code requires an architecture decision recording the concrete requirement, why the existing baseline is insufficient, operational cost, security/tooling impact and a maintenance owner. Languages required by adopted upstream components are documented as external runtime dependencies and do not silently expand Cobit's own source-language baseline.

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
- Keep data ownership clear: Forgejo owns forge-native data; Cobit owns Discover/news/community metadata; the chosen chat service owns chat event history.

## 6. Verification and acceptance

A technology is accepted only after a runnable integration spike, licence review, security and isolation review, backup/restore test for stateful components, and documented operational owner.

## 7. Dependencies and related documents

See [OSS selection matrix](../architecture/oss-selection-matrix.md), [Language and proof-tool baseline](../architecture/language-and-proof-baseline.md), [AI Model Hub](../ai/model-hub-specification.md), [Deployment](09-deployment-and-operations-specification.md), [Community Platform](../community/community-platform-specification.md), [News and Updates](../news/news-and-updates-specification.md) and the individual AI/security specifications.

## 8. Open questions

- Final Forgejo release and database backend.
- Runner implementation and VM/container isolation.
- Community service selection after API, moderation, data-residency and federation review.
- Rust service boundaries after profiling and operational evidence.
- Search engine and object-storage choice after load testing.
- Whether a standalone Cobit mobile client is needed.

## 9. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.3.0 | 2026-12-30 | Project maintainer | Add Hugging Face-backed AI Model Hub integration boundary | Proposed |
| 0.2.0 | 2026-12-30 | Project maintainer | Select Rust, TypeScript, SQL and Dafny core baseline | Proposed |
| 0.1.0 | 2026-12-30 | Project maintainer | Initial technical baseline | Proposed |