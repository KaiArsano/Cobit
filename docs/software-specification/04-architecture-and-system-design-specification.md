# Architecture and System Design Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-04 |
| Version | 0.1.0 |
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
6. AI Adapter: starts and controls OpenCode sessions or an approved alternative in an isolated workspace.
7. Integration Gateway: OAuth apps, webhooks, MCP adapters and external integrations.
8. CI/Runner Plane: Forgejo Actions or another selected CI engine using isolated, short-lived workers.
9. Security Evidence Plane: adapters for source, dependency, secret, container and SBOM scanners.
10. Persistence: PostgreSQL for Cobit-owned state; forge data remains in Forgejo's supported database and Git storage.
11. Observability: central metrics, logs, traces and audit records.

## 4. Trust boundaries

- Browser to Cobit Portal: authenticated HTTPS; CSRF and session controls.
- Cobit services to Forgejo: service credentials with narrow scopes.
- Tenant to tenant: organization and repository access checked at every API boundary.
- CI runner to forge: short-lived registration/token; runner receives only required repository/job context.
- Marketplace listing to execution environment: untrusted by default; preview and test only in isolated environments.
- AI agent to workspace: narrowly scoped filesystem and tool capability.
- AI agent to privileged Cobit operations: mediated by a separate policy adapter; model output is never authorization.
- Plugins/MCP servers: treated as third-party processes with declared access and revocable credentials.

## 5. Component interaction

A user request is authenticated by Cobit. Cobit resolves the user's membership and requested resource, enforces platform-level policy, and then calls Forgejo or the corresponding service. Forgejo remains the authoritative source for Git-native objects. Cobit's catalogue stores only marketplace-specific metadata and a reference to its source project or artifact. Webhooks update search/index metadata idempotently.

No UI component may bypass backend authorization by calling Forgejo with an unrestricted shared administrator token.

## 6. Deployment shape

Initial development and single-node pilot use a modular monolith for Cobit Portal/BFF plus separate Forgejo, PostgreSQL and runner services. Add separate catalogue workers, search and integration processes only when there is a measurable operational need. CI runners and untrusted preview environments are isolated from the web application and persistent databases.

## 7. Verification and acceptance

Architecture review must include component, data-flow and trust-boundary diagrams; service credential inventory; tenant isolation tests; failure isolation; OSS licensing review; and evidence that Forgejo remains the Git data authority.

## 8. Dependencies and related documents

See [Technical](05-technical-specification.md), [Data and Interface](06-data-and-interface-specification.md), [Security](07-security-and-privacy-specification.md), [OSS selection matrix](../architecture/oss-selection-matrix.md), [AI integration](../ai/coding-agent-integration.md) and [Marketplace](../marketplace/cobit-discover-specification.md).

## 9. Open questions

- Which exact Forgejo release is pinned for the first integration spike?
- Which Forgejo APIs cover all MVP workflows?
- Which object-store implementation is selected for artifacts and large uploads?
- Which deployment topology is needed for the first public pilot?

## 10. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial architecture proposal | Proposed |