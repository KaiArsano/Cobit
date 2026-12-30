# Data and Interface Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-06 |
| Version | 0.1.0 |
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

## 5. Interfaces

- Forgejo: documented REST API, OAuth and supported webhooks.
- Cobit BFF: versioned JSON APIs; every route performs server-side authorization.
- Webhooks: authenticated, replay-resistant, idempotent event ingestion.
- AI Adapter: narrow session, diff and tool-control interface; no arbitrary admin endpoint.
- Scanner adapters: typed request/result contracts, versioned independently.
- Marketplace: versioned manifest schema and publication lifecycle API.
- External integrations: OAuth scopes documented and minimized; secrets stored outside ordinary catalogue records.

## 6. Data lifecycle and privacy

Private repositories, issues, pull requests and AI context must be tenant-scoped. Marketplace listings are public only when intentionally published. Removing a listing disables new usage links and marks prior versions as withdrawn; retention of audit and legal records follows a documented policy. Users must be able to revoke integrations and delete retained AI context according to stated policy.

## 7. Verification and acceptance

Test schema validation, authorization, tenant isolation, webhook signature verification, replay handling, duplicate event handling, stale evidence, listing withdrawal, data export and deletion.

## 8. Related documents

See [Architecture](04-architecture-and-system-design-specification.md), [Security](07-security-and-privacy-specification.md), [Cobit Discover](../marketplace/cobit-discover-specification.md) and [AI integration](../ai/coding-agent-integration.md).

## 9. Open questions

- Final manifest schema format and versioning policy.
- Object storage and artifact retention.
- Data residency and backup retention options for self-hosted deployments.

## 10. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial data and interface specification | Proposed |