# Data and Interface Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-06 |
| Version | 0.4.0 |
| Status | Proposed |
| Owner | Backend and data engineering |
| Approver | Project maintainer |
| Scope | Cobit-owned data, forge integrations, catalogue, events and APIs |

## 1. Purpose

Define data authority, shared interfaces and lifecycle rules so Cobit integrates OSS components without creating conflicting copies of forge-native state.

## 2. Data ownership

- Forgejo is authoritative for repositories, Git refs, commits, issues, pull requests and supported forge-native permissions.
- Cobit PostgreSQL is authoritative for Discover listing metadata, categories, curated collections, user onboarding state, editorial review records and Cobit preferences.
- CI provider is authoritative for workflow runs, logs and runner/job state.
- AI agent runtime owns transient session execution; Cobit stores only explicitly retained session references and user-approved metadata.
- External scanners are authoritative for their individual scan outputs; Cobit stores provenance, result summaries, timestamps and artifact references.
- The selected community/chat service is authoritative for message events, room membership state and chat history; Cobit stores stable integration references and its own user-facing community metadata.
- Cobit PostgreSQL is authoritative for platform and application News posts, publication scope, provenance, editorial state and feed subscriptions.
- Hugging Face is authoritative for model repositories, revisions, model cards, file trees and model binaries. The first Model Hub slice does not persist model files or provider credentials; upstream metadata responses use short-lived framework caching.

## 3. Core Cobit entities

| Entity | Important fields |
|---|---|
| MarketplaceListing | listing ID, type, slug, publisher ID, title, summary, source ref, version, licence, status |
| ListingRelease | listing ID, version, artifact/source digest, release time, manifest, evidence refs |
| Publisher | user/organization ID, verification state, contact and policy acceptance |
| Collection | ID, title, audience, category, item order, editorial owner |
| ReviewRecord | listing ID, reviewer, decision, rationale, timestamp |
| SecurityEvidence | subject digest, scanner, scanner version, result, generated time, expiry/freshness |
| OnboardingProgress | user ID, selected path, completed steps, timestamps |
| IntegrationConnection | provider, tenant/user, scopes, secret reference, connection state |
| AuditEvent | actor, action, subject, tenant, result, timestamp, correlation ID |
| Community | community ID, owner, slug, visibility, chat-space reference, moderation state |
| CommunityMembership | community ID, Cobit user ID, role, status, joined/revoked timestamps |
| CommunityChannel | channel ID, community ID, chat-room reference, category, visibility |
| NewsPost | post ID, scope type, scope ID, author/publisher, type, canonical URL, publication status |
| NewsSource | source ID, source type, canonical URI, publisher identity, retrieval/publication timestamps |
| NewsSubscription | user ID, scope type, scope ID, notification preferences |

## 4. Marketplace manifest

A listing must be machine-readable. The manifest schema should support:
- schema version and listing type;
- stable listing ID and publisher;
- plain-language description and supported audience;
- source repository and immutable release reference;
- licence identifier and licence file location;
- platform/runtime requirements;
- installation or usage mode;
- requested capabilities/permissions;
- artifacts and cryptographic digests;
- documentation, screenshots and release notes;
- optional SBOM, signatures and scan evidence references.

Manifests are untrusted input. Validate size, schema, URLs, identifiers and referenced artifacts before storage or display. Never trust a publisher-provided scan badge without checking its origin and subject digest.

## 5. GitHub catalogue adapter

GitHub is an external source for public discovery metadata; it is not the authority for Cobit's own users, collections, review records or publication workflow. The adapter is read-only for public repository discovery in the MVP.

The normalized listing record SHOULD retain:
- provider identifier (`github`), immutable repository ID, canonical `owner/repo`, repository URL and default branch;
- repository name, description, topics, primary language, owner login/type/avatar URL, detected licence, star count, fork count and source update timestamp;
- metadata fetch timestamp, API version, ETag/Last-Modified validators and sync status;
- selected immutable source ref (release tag and resolved commit SHA, or default-branch commit SHA);
- upstream release ID/tag/name/published time/prerelease state and release notes reference;
- release asset ID/name/content type/size/browser download URL and optional upstream digest;
- source archive URL and exact ref used to generate it.

The source repository identity MUST be keyed by GitHub's immutable repository ID, not only by its mutable name or URL. A rename or owner transfer must update the canonical URL without creating a duplicate listing. Deleted, private or inaccessible repositories must be marked unavailable/stale rather than silently served from a misleading cached state.

Metadata and assets have different lifecycles. Cache public metadata with ETag/Last-Modified conditional requests and an explicit freshness timestamp. Do not poll every repository continuously. Prefer user-triggered refresh and bounded scheduled refresh for popular entries; use webhooks only where the upstream authorization and event model make them appropriate. Follow GitHub rate-limit responses and backoff instructions. Never share personal access tokens or use multiple tokens to evade limits.

Cobit MUST link directly to GitHub-provided release asset URLs and archive endpoints. The MVP MUST NOT proxy large binaries through the Cobit application, store duplicate copies of upstream release files, or alter release assets. An optional future artifact mirror requires a separate legal, licensing, integrity, storage and takedown review.

Repository descriptions, README excerpts and release notes remain attributed upstream content. Persist the source URL, retrieval time and content provenance. Do not copy GitHub user personal data into unrelated Cobit features or use it for unsolicited outreach.

## 6. Interfaces

- Forgejo: documented REST API, OAuth and supported webhooks.
- Cobit BFF: versioned JSON APIs; every route performs server-side authorization.
- Webhooks: authenticated, replay-resistant, idempotent event ingestion.
- AI Adapter: narrow session, diff and tool-control interface; no arbitrary admin endpoint.
- Scanner adapters: typed request/result contracts, versioned independently.
- Community adapter: maps Cobit users, communities, memberships and channel IDs to the selected chat service; keeps provider-native identifiers in integration records.
- News API: supports platform and application/project scopes, chronological ordering, filtering, canonical post identity, publication status and follow/subscription actions.
- AI Model Hub API: public model search, model metadata, revision-pinned file-tree listing and a validated redirect endpoint for a single upstream file. It accepts no arbitrary provider URL and no Hugging Face token in this initial slice.
- Marketplace: versioned manifest schema and publication lifecycle API.
- External integrations: OAuth scopes documented and minimized; secrets stored outside ordinary catalogue records.

## 7. Data lifecycle and privacy

Private repositories, issues, pull requests, community spaces and AI context must be access-controlled and scope-aware. Marketplace listings are public only when intentionally published. Removing a listing disables new usage links and marks prior versions as withdrawn; retention of audit and legal records follows a documented policy. Community message retention and deletion follow the selected chat service's policy and Cobit's published privacy commitments. Model binaries remain at the upstream provider and are downloaded directly by the user's browser or local Hugging Face CLI; Cobit does not store downloads, inference inputs or provider access tokens in the initial Model Hub slice. News posts preserve author, source and edit history; removal/withdrawal must not silently erase legally required audit records. Users must be able to revoke integrations and delete retained AI context according to stated policy.

## 8. Verification and acceptance

Test schema validation, authorization, tenant isolation, webhook signature verification, replay handling, duplicate event handling, stale evidence, listing withdrawal, data export and deletion.

## 9. Related documents

See [Architecture](04-architecture-and-system-design-specification.md), [Security](07-security-and-privacy-specification.md), [Cobit Discover](../marketplace/cobit-discover-specification.md), [Community Platform](../community/community-platform-specification.md), [News and Updates](../news/news-and-updates-specification.md), [AI Model Hub](../ai/model-hub-specification.md), [GitHub Catalogue Adapter](../marketplace/github-catalog-adapter.md) and [AI integration](../ai/coding-agent-integration.md).

## 10. Open questions

- Final manifest schema format and versioning policy.
- Object storage and artifact retention.
- Community message retention, export and deletion obligations across the chat-service boundary.
- Whether externally curated News items are stored as link metadata only or include short, attributed summaries.
- Data residency and backup retention options for self-hosted deployments.

## 11. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.4.0 | 2026-12-30 | Project maintainer | Add model provider ownership and download API boundaries | Proposed |
| 0.3.0 | 2026-12-30 | Project maintainer | Add community, membership, channel and News feed data contracts | Proposed |
| 0.2.0 | 2026-12-30 | Project maintainer | Add GitHub repository, release asset and source archive data contracts | Proposed |
| 0.1.0 | 2026-12-30 | Project maintainer | Initial data and interface specification | Proposed |