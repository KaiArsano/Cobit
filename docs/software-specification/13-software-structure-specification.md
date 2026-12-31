# Software Structure Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-13 |
| Version | 0.3.0 |
| Status | Proposed |
| Owner | Architecture and engineering |
| Approver | Project maintainer |
| Scope | Cobit repositories, modules, packages and infrastructure |

## 1. Purpose

Define physical source layout and boundaries so the project stays understandable as the number of subsystems and integrated OSS projects grows.

## 2. Repository strategy

Start with a Cobit-owned monorepo for portal, BFF, catalogue, adapters, verification models, tests and deployment configuration. Forgejo remains a separately versioned upstream dependency, not vendored or forked into the Cobit monorepo. Split a Cobit module into a separate repository only when independent release cadence, access control or deployment ownership justifies it.

## 3. Proposed layout

~~~text
Cobit/
├── apps/
│   ├── portal/
│   └── model-hub/
├── modules/
│   ├── forge-adapter/
│   ├── discover-catalogue/
│   ├── community-adapter/
│   ├── news-feed/
│   ├── ai-adapter/
│   ├── model-hub-provider/
│   ├── security-evidence/
│   ├── identity-policy/
│   └── integrations/
├── packages/
│   ├── api-contracts/
│   ├── ui/
│   └── shared/
├── dafny/
│   ├── access-control/
│   ├── marketplace/
│   ├── community-policy/
│   ├── news-publication/
│   └── agent-approval/
├── tests/
│   ├── contract/
│   ├── integration/
│   ├── e2e/
│   └── security/
├── deploy/
├── docs/
├── templates/
└── tools/
~~~

This structure is a proposal; module boundaries must follow accepted architecture contracts rather than the names alone.

## 4. Dependency rules

- UI may depend on public API contracts but not directly on database internals.
- BFF may depend on adapters, policy and contracts.
- Forge adapter is the only Cobit module that owns direct Forgejo integration logic.
- Discover catalogue owns listing-specific data, not repository objects.
- Community adapter owns chat-provider integration, identity mapping and provider-specific API calls; it does not own Cobit's news publication workflow.
- News-feed module owns platform/application post metadata and subscription logic; it does not become a second store for full chat histories.
- Rust services are isolated under a clearly named workspace/module boundary and are introduced only with an approved need; TypeScript remains the portal/BFF language.
- AI adapter cannot call privileged platform operations without policy approval.
- Model Hub provider accepts only validated model IDs and immutable revisions; the download route constructs a fixed provider URL and never proxies or executes binary files.
- Scanner adapters return evidence; they do not decide user authorization.
- Dafny models do not import runtime application code; traceability is explicit.
- Circular module dependencies are prohibited unless an ADR justifies an exception.

## 5. Code quality and ownership

Use stable module APIs, typed schemas, test fixtures, documented configuration and explicit owners. Keep generated files separate. Do not commit vendored upstream source without an ADR, licence record and update procedure.

## 6. Verification and acceptance

CI checks formatting, types, linting, dependency direction, secret leakage, licence inventory and contract tests. Directory structure changes must update this specification and affected CODEOWNERS/review rules.

## 7. Related documents

- [Architecture](04-architecture-and-system-design-specification.md)
- [Technical](05-technical-specification.md)
- [Data and Interface](06-data-and-interface-specification.md)
- [AI Model Hub](../ai/model-hub-specification.md)
- [QA](08-testing-and-verification-specification.md)

## 8. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.3.0 | 2026-12-30 | Project maintainer | Add AI Model Hub app and provider adapter boundaries | Proposed |
| 0.2.0 | 2026-12-30 | Project maintainer | Add community/news modules and language ownership boundaries | Proposed |
| 0.1.0 | 2026-12-30 | Project maintainer | Initial software structure | Proposed |