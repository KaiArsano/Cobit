# Architecture and System Design Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-04 |
| Version | 0.3.0 |
| Status | Proposed |
| Owner | Architecture authority |
| Approver | Project maintainer |
| Scope | Whole Cobit platform |

## 1. Purpose

Define subsystem boundaries and the integration model. Cobit should reuse a stable forge engine and focus original development on user experience, discovery, policy and orchestration.

## 2. Architectural decision

**Forgejo is the preferred initial Git forge candidate.** Cobit will run it as a distinct upstream service and integrate through documented REST/API, authentication, webhooks and supported extension points. Avoid a hard fork unless an essential requirement cannot be met through supported configuration or APIs.

## 3. Logical components

1. Cobit Portal: responsive web interface, navigation, onboarding and unified product experience.
2. Cobit BFF/API: authenticated adapter that applies Cobit-level policy and coordinates the UI with upstream services.
3. Forge Service: Forgejo, authoritative for Git repositories and supported forge-native collaboration data.
4. Discover Catalogue: Cobit-owned listing metadata, categories, curation, publisher submissions and novice guides.
5. Search Adapter: starts with PostgreSQL search; may add a dedicated search engine after measured need.
6. AI Coding Adapter: starts and controls OpenCode sessions or an approved alternative in an isolated workspace.
7. AI Model Hub Adapter: reads public model metadata and revision-specific file trees from approved providers; individual file downloads redirect to the provider without proxying or executing model files.
8. Integration Gateway: OAuth apps, webhooks, MCP adapters and external integrations.
9. CI/Runner Plane: Forgejo Actions or another selected CI engine using isolated, short-lived workers.
10. Security Evidence Plane: adapters for source, dependency, secret, container and SBOM scanners.
11. Community Adapter: integrates a mature open chat protocol/service, with Matrix Spaces/Rooms as the preferred candidate for a technical spike; Cobit owns the unified community UX, identity mapping and product integration.
12. News Service: owns platform-wide and application/project-specific news records, feed filtering, subscriptions and provenance.
13. Persistence: PostgreSQL for Cobit-owned state; forge data remains in Forgejo's supported database and Git storage; chat message history remains in the selected chat service.
14. Observability: central metrics, logs, traces and audit records.

## 4. Trust boundaries

- Browser to Cobit Portal: authenticated HTTPS; CSRF and session controls.
- Cobit services to Forgejo: service credentials with narrow scopes.
- Tenant to tenant: organization and repository access checked at every API boundary.
- CI runner to forge: short-lived registration/token; runner receives only required repository/job context.
- Marketplace listing to execution environment: untrusted by default; preview and test only in isolated environments.
- AI agent to workspace: narrowly scoped filesystem and tool capability.
- AI agent to privileged Cobit operations: mediated by a separate policy adapter; model output is never authorization.
- Plugins/MCP servers: treated as third-party processes with declared access and revocable credentials.
- Community chat: separate trust and data boundary; Cobit maps platform identities and community roles to the chat service but does not expose service administrator credentials to clients.
- News ingestion: repository/release metadata and external references are untrusted; source, author, scope and retrieval time remain explicit.
- Model provider: model metadata, model cards, file names and digests are untrusted upstream data. The server fetches only from a fixed provider origin, pins file trees and downloads to immutable revisions, and never executes model artifacts.

## 5. Component interaction

A user request is authenticated by Cobit. Cobit resolves the user's membership and requested resource, enforces platform-level policy, and then calls Forgejo or the corresponding service. Forgejo remains the authoritative source for Git-native objects. Cobit's catalogue stores only marketplace-specific metadata and a reference to its source project or artifact. Webhooks update search/index metadata idempotently. Community operations pass through a Cobit adapter that checks membership and role policy before invoking the chat service. Chat messages are rendered through the community integration and are not copied wholesale into the news database. The News Service stores canonical post metadata and associates each post with a platform, application/project or community scope. A project-scoped post appears in that project's News section; platform distribution is a separate explicit scope decision.

The AI Model Hub server adapter calls the Hugging Face Hub API from a fixed origin. It resolves the model's current commit SHA before listing files; file requests validate the model identifier, SHA and repository-relative path, then redirect the browser directly to the upstream file URL. Cobit does not proxy large model binaries, store provider access tokens or run downloaded models.

No UI component may bypass backend authorization by calling Forgejo with an unrestricted shared administrator token.

## 6. Deployment shape

Initial development and single-node pilot use a modular monolith for the Cobit Portal/BFF, catalogue and News Service, plus separate Forgejo, PostgreSQL and runner services. The community/chat system is a separate upstream service behind an adapter. Rust services/workers are introduced only for bounded components where performance, memory/resource control or a clear isolation boundary justifies the extra deployment unit. Add separate catalogue workers, search and integration processes only when there is a measurable operational need. CI runners and untrusted preview environments are isolated from the web application and persistent databases.

## 7. Verification and acceptance

Architecture review must include component, data-flow and trust-boundary diagrams; service credential inventory; tenant isolation tests; failure isolation; OSS licensing review; and evidence that Forgejo remains the Git data authority.

## 8. Dependencies and related documents

See [Technical](05-technical-specification.md), [Data and Interface](06-data-and-interface-specification.md), [Security](07-security-and-privacy-specification.md), [OSS selection matrix](../architecture/oss-selection-matrix.md), [Language and proof-tool baseline](../architecture/language-and-proof-baseline.md), [AI Model Hub](../ai/model-hub-specification.md), [Community Platform](../community/community-platform-specification.md), [News and Updates](../news/news-and-updates-specification.md), [AI integration](../ai/coding-agent-integration.md) and [Marketplace](../marketplace/cobit-discover-specification.md).

## 9. Open questions

- Which exact Forgejo release is pinned for the first integration spike?
- Which Forgejo APIs cover all MVP workflows?
- Which object-store implementation is selected for artifacts and large uploads?
- Which deployment topology is needed for the first public pilot?
- Which Matrix deployment/client combination satisfies community moderation, identity mapping, data residency and operational requirements?
- Should chat federation remain disabled for the first hosted pilot?

## 10. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.3.0 | 2026-12-30 | Project maintainer | Add AI Model Hub provider and immutable-download boundary | Proposed |
| 0.2.0 | 2026-12-30 | Project maintainer | Add community integration and dual-scope News service architecture | Proposed |
| 0.1.0 | 2026-12-30 | Project maintainer | Initial architecture proposal | Proposed |