# Functional and Non-Functional Requirements Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-02 |
| Version | 0.3.0 |
| Status | Proposed |
| Owner | Product and engineering |
| Approver | Project maintainer |
| Scope | Cobit platform, forge workflows and Discover |

## 1. Purpose

Define user-visible behaviour and quality constraints. Forgejo-native features are requirements for the integrated product even where their implementation belongs upstream.

## 2. Functional requirements

### 2.1 Identity and organizations

- COBIT-FR-001: Users MUST be able to register, authenticate, manage profile settings and recover access through configured identity mechanisms.
- COBIT-FR-002: Authorized users MUST be able to create organizations, manage members and assign roles.
- COBIT-FR-003: Users MUST be able to configure SSH keys and scoped access tokens.
- COBIT-FR-004: Cobit MUST expose clear account and organization boundaries.

### 2.2 Repositories and collaboration

- COBIT-FR-010: Users MUST be able to create, import, clone, browse and manage repositories.
- COBIT-FR-011: Users MUST be able to browse files, commits, branches, tags, releases and repository history.
- COBIT-FR-012: Users MUST be able to open, review, comment on and merge pull requests subject to repository policy.
- COBIT-FR-013: Users MUST be able to create and track issues, milestones and project boards.
- COBIT-FR-014: Repository visibility and access MUST follow the forge's authorization model.
- COBIT-FR-015: Repository pages MUST expose both beginner explanations and advanced Git details.

### 2.3 CI, packages and integrations

- COBIT-FR-020: Cobit MUST expose workflow status and logs from the selected CI system.
- COBIT-FR-021: Cobit MUST expose supported package and release metadata.
- COBIT-FR-022: Authorized integrations MUST be able to receive webhooks and use documented APIs.
- COBIT-FR-023: Failed integrations MUST display recoverable and understandable status.

### 2.4 Cobit Discover marketplace

- COBIT-FR-030: Visitors MUST be able to browse listings without first creating a repository.
- COBIT-FR-031: Listings MUST support categories, search, filters, collections and plain-language descriptions.
- COBIT-FR-032: Each listing MUST show publisher, source repository, licence state, applicable version/revision information, applicable platform/runtime requirements and available evidence. A field that is not meaningful for a listing category MUST be marked not applicable or omitted under that category's schema; the UI MUST NOT invent a value.
- COBIT-FR-039: Listing metadata MUST be validated against a versioned, category-aware manifest schema for publisher-submitted listings. Automatically imported, unclaimed listings MUST be identified as source-derived records and MUST NOT be represented as publisher-submitted manifests.
- COBIT-FR-033: Listing actions MUST state what will happen: view source, use a template, open a demo, connect an integration, or deploy to an approved sandbox.
- COBIT-FR-034: A user MUST be able to create a repository from an approved starter template through a guided flow.
- COBIT-FR-035: Publishers MUST be able to submit, update, suspend and withdraw listings under review policy.
- COBIT-FR-036: Cobit MUST distinguish publisher identity verification, editorial featuring, automated scan results and any independent security review.
- COBIT-FR-037: Unreviewed listings MUST NOT execute automatically on the Cobit host.
- COBIT-FR-038: Users MUST be able to report misleading, malicious or abandoned listings.

### 2.5 AI coding assistance

- COBIT-FR-040: Users MAY connect a coding agent such as OpenCode to a selected workspace.
- COBIT-FR-041: AI tools MUST use scoped workspace access and explicit action permissions.
- COBIT-FR-042: AI-generated changes MUST be reviewable as diffs before commit or pull-request creation.
- COBIT-FR-043: AI features MUST be optional and must not block core Git workflows.
- COBIT-FR-044: Model provider, data transmission and configured tool access MUST be visible to the user.

### 2.6 Communities

- COBIT-FR-050: Users MUST be able to create public, private or invite-only communities subject to platform eligibility and abuse controls.
- COBIT-FR-051: Users MUST be able to discover and join public communities without joining a repository or organization.
- COBIT-FR-052: Communities MUST support channels, scoped roles and text communication, including threaded replies, mentions and notifications.
- COBIT-FR-053: Users MUST be able to report content or community behavior, and authorized moderators MUST be able to review reports and take auditable actions.
- COBIT-FR-054: Community membership and roles MUST NOT grant repository or organization permissions.
- COBIT-FR-055: An application/project page MUST link an official community only after the association has been verified.

### 2.7 News and project updates

- COBIT-FR-060: Cobit MUST provide Platform News for Cobit announcements and application/project items explicitly authorized for Platform distribution. Following a project MUST NOT automatically add its posts to Platform News.
- COBIT-FR-061: Every application/project page MUST provide a dedicated News section with a stable project-specific URL.
- COBIT-FR-062: News items MUST distinguish Cobit announcements, verified maintainer updates, release-derived updates, community contributions and external publications.
- COBIT-FR-063: A post shown in both platform and application feeds MUST retain one canonical identity and publication history.
- COBIT-FR-064: Users MUST be able to follow applications/projects and manage News notification preferences. A separate Following view MUST aggregate authorized posts from followed projects without changing their canonical publication scope.
- COBIT-FR-065: Private project News and private community metadata/content MUST remain private across feeds, search, caches, previews and notifications.

### 2.8 AI Model Hub

- COBIT-FR-070: Users MUST be able to search and filter publicly discoverable AI models from configured upstream providers.
- COBIT-FR-071: A model page MUST display the canonical upstream publisher/model identity, model task, detected licence, gating/access state, available revision and relevant file metadata.
- COBIT-FR-072: Individual model-file download actions MUST be pinned to an immutable revision and a validated repository-relative file path.
- COBIT-FR-073: Users MUST be able to obtain a revision-pinned full-snapshot command for an enabled provider when supported.
- COBIT-FR-074: Cobit MUST distinguish Safetensors from common pickle-based weight formats and display a loading-risk warning for the latter.
- COBIT-FR-075: The first Model Hub implementation MUST NOT execute, deserialize, unpack, proxy or persist third-party model binaries, and MUST NOT collect provider access tokens.
- COBIT-FR-076: Missing model licence metadata and gated access requirements MUST be clearly disclosed.

## 3. Non-functional requirements

- COBIT-NFR-001 Availability: component failures must be isolated; repository browsing must not depend on AI availability.
- COBIT-NFR-002 Performance: user-facing routes must have measurable latency budgets established through prototype benchmarks.
- COBIT-NFR-003 Scalability: stateless portal services should scale separately from Git storage, databases and CI workers.
- COBIT-NFR-004 Accessibility: core workflows must be keyboard accessible and tested with assistive technology.
- COBIT-NFR-005 Usability: essential first-time flows must use plain language and explain irreversible actions.
- COBIT-NFR-006 Security: authentication, authorization, tenant isolation, runner isolation, audit and backup controls are mandatory.
- COBIT-NFR-007 Maintainability: prefer upstream components and documented integration adapters over long-lived forks.
- COBIT-NFR-008 Portability: initial deployment must support a documented container-based self-hosted environment.
- COBIT-NFR-009 Compatibility: standard Git clients and documented forge APIs must be supported.
- COBIT-NFR-010 Observability: platform operators must have service health, metrics, structured logs and alerting.
- COBIT-NFR-011 Privacy: user repository contents, private issues, tokens and AI context must not leak across tenants.
- COBIT-NFR-012 Recoverability: backups and restore procedures must be tested, not merely configured.
- COBIT-NFR-013 Community safety: user-generated content workflows must include rate limits, reporting, moderation and auditable scoped permissions.
- COBIT-NFR-014 Content provenance: News items must preserve canonical source, author, scope, publication time and edit/withdrawal history.
- COBIT-NFR-015 Feed confidentiality: private project News and private community metadata/content must not leak through indexing, caching, notification, preview, Following or Platform-feed paths.
- COBIT-NFR-016 Model provenance: model downloads must retain the upstream provider identity and immutable revision.
- COBIT-NFR-017 Download boundary: large model files should transfer directly from the upstream provider; Cobit must not become an untrusted model-execution environment.

## 4. Priority

Must requirements define the initial product boundary. Should requirements may be staged after an approved MVP. May requirements are optional and cannot weaken a Must requirement.

## 5. Verification and acceptance

Each requirement must map to one or more unit, integration, end-to-end, security, accessibility, performance, inspection or formal-verification artefacts. Requirements without evidence remain unaccepted.

## 6. Dependencies and related documents

See [Architecture](04-architecture-and-system-design-specification.md), [Security](07-security-and-privacy-specification.md), [Testing](08-testing-and-verification-specification.md), [Cobit Discover](../marketplace/cobit-discover-specification.md), [Community Platform](../community/community-platform-specification.md) and [News and Updates](../news/news-and-updates-specification.md), [AI Model Hub](../ai/model-hub-specification.md).

## 7. Open questions

- Final latency, throughput and storage growth budgets.
- Exact supported forge compatibility and migration scope.
- Marketplace moderation and publisher verification workflow.

## 8. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.3.0 | 2026-12-30 | Project maintainer | Add AI Model Hub and revision-pinned model download requirements | Proposed |
| 0.2.0 | 2026-12-30 | Project maintainer | Add Community and platform/application News requirements | Proposed |
| 0.1.0 | 2026-12-30 | Project maintainer | Initial requirements baseline | Proposed |