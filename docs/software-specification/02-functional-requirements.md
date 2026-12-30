# 2. Functional requirements

This document defines functional behaviour. Requirements are draft proposals until accepted by the maintainer. Identifiers are stable and are used by acceptance scenarios, tests, architecture decisions, and Dafny models.

## 2.1 Identity, accounts, and access

- **ID-001** The system MUST support account creation, authentication, sign-out, and account recovery through configured authentication methods.
- **ID-002** The system MUST support user, organisation, team, repository, and resource-level access policies.
- **ID-003** Every protected operation MUST be authorised by the server against the current policy state; hiding a UI control is not authorisation.
- **ID-004** Access MUST be denied by default when identity, policy, resource ownership, or permission evaluation is missing or ambiguous.
- **ID-005** Users and administrators MUST be able to revoke access tokens and connected credentials.
- **ID-006** Tokens MUST be scope-limited and MUST have documented expiry and revocation semantics.
- **ID-007** High-impact account and administrative actions SHOULD require re-authentication or a configured second factor.
- **ID-008** Users MUST be able to inspect active sessions and revoke sessions where the authentication mechanism supports it.
- **ID-009** The system MUST NOT expose credentials in browser-visible application data, URLs, ordinary logs, or error responses.

## 2.2 Repositories and Git

- **GIT-001** Users MUST be able to create and import repositories subject to account and organisation policy.
- **GIT-002** Standard Git clients MUST be able to clone, fetch, and push supported repositories using documented Git protocols.
- **GIT-003** The system MUST preserve Git object integrity and MUST report failed or incomplete writes without claiming success.
- **GIT-004** Users MUST be able to browse authorised repository files, commits, branches, tags, and releases.
- **GIT-005** Repository visibility MUST be explicit and MUST distinguish public, private, and any future restricted sharing modes.
- **GIT-006** Private repository data MUST NOT be exposed through Git endpoints, web pages, APIs, search, caches, exports, notifications, or logs to unauthorised principals.
- **GIT-007** Repository owners MUST be able to configure collaborators, teams, and repository permissions.
- **GIT-008** Destructive repository operations MUST require appropriate authorisation and clear confirmation.
- **GIT-009** Users MUST be able to export repository content in a standard Git-compatible form.
- **GIT-010** Repository deletion and retention behaviour MUST be documented, including the treatment of backups and legal or administrative holds.
- **GIT-011** The system MUST document supported Git protocol capabilities and limits; unsupported operations MUST fail explicitly rather than silently degrading.

## 2.3 Collaboration and governance

- **COL-001** Users MUST be able to create, view, assign, label, comment on, and close issues subject to repository permissions.
- **COL-002** Users MUST be able to open pull requests and inspect the proposed diff and relevant base and head revisions.
- **COL-003** Reviewers MUST be able to comment, request changes, approve, or dismiss their review, subject to policy.
- **COL-004** Repository maintainers MUST be able to define branch protection and merge policies.
- **COL-005** Branch policy MUST be enforced server-side for every supported merge path.
- **COL-006** Merge eligibility MUST be evaluated against the exact proposed head revision and the current target-branch state.
- **COL-007** Required checks MUST be associated with the commit and context for which they were produced; a stale or unrelated successful check MUST NOT satisfy a current requirement.
- **COL-008** Review approvals MUST follow the repository's configured stale-review policy when new commits or target changes occur.
- **COL-009** A merge MUST fail safely when policy changes, required evidence becomes stale, or the target branch changes during the merge decision.
- **COL-010** The system MUST provide an auditable explanation for policy-based merge rejection.
- **COL-011** Releases and tags MUST identify the repository revision they refer to.

## 2.4 Cobit Discover catalogue

- **DISC-001** Users MUST be able to browse and search Discover listings by category, use case, compatibility, licence, publisher, and other declared metadata.
- **DISC-002** Discover MUST support guided goals such as learning a language, creating a project, improving a workflow, or contributing to an existing project.
- **DISC-003** A listing MUST use a versioned, machine-readable manifest with a stable listing identifier.
- **DISC-004** A listing MUST disclose purpose, intended audience, prerequisites, listing type, publisher, source, version, compatibility, licence, maintenance signals, declared permissions, data access, and trust evidence.
- **DISC-005** A user MUST be able to inspect permissions and data access before enabling an integration.
- **DISC-006** The system MUST distinguish templates, documentation, external links, declarative integrations, hosted services, and executable extensions.
- **DISC-007** Enabling an item MUST request no more than its declared permissions and no more than the user and administrator have approved.
- **DISC-008** Users and administrators MUST be able to disable or revoke enabled integrations; removal and data-retention consequences MUST be explained.
- **DISC-009** Listing versions, source locations, publisher identity, and integrity evidence MUST be recorded.
- **DISC-010** Curated, community-submitted, and independently reviewed listings MUST be visibly distinguished.
- **DISC-011** Suspension or withdrawal MUST prevent new enablement and new invocations; already issued credentials MUST be revocable.
- **DISC-012** Discover MUST NOT treat popularity, publisher identity alone, or one automated scan as proof that a listing is safe.
- **DISC-013** Arbitrary executable extensions MUST NOT run inside the core application process.
- **DISC-014** Listings MUST have a reporting and correction path for inaccurate, vulnerable, abandoned, or malicious content.

## 2.5 AI assistance

- **AI-001** AI features MUST be optional and MUST NOT be required for core Git or collaboration workflows.
- **AI-002** The system MUST disclose the provider, the categories of context sent, and the applicable retention or training terms known to Cobit before a user enables a provider.
- **AI-003** Users and administrators MUST be able to disable AI capabilities and restrict which repositories or data classes may be shared.
- **AI-004** Private repository context MUST NOT be sent to an external provider without explicit user consent and any required organisation approval.
- **AI-005** Provider credentials MUST remain server-side or in an approved local credential boundary and MUST NOT be exposed to browser clients.
- **AI-006** AI-proposed code changes MUST be reviewable as a diff before application.
- **AI-007** AI MUST NOT silently commit, push, approve, merge, publish, or change access policy.
- **AI-008** AI output MUST be treated as untrusted input and remain subject to normal permissions, policy, review, and CI.
- **AI-009** The integration boundary MUST permit provider replacement without changing the core repository domain model.
- **AI-010** The product MUST record user-visible AI actions and material data-sharing choices without logging private prompts or source content unnecessarily.

## 2.6 Automation and CI

- **AUTO-001** Automation jobs MUST execute in isolated environments with bounded CPU, memory, time, filesystem, and network permissions.
- **AUTO-002** Untrusted contributions MUST NOT receive privileged secrets by default.
- **AUTO-003** Job permissions MUST be limited to the repository, event, and task that require them.
- **AUTO-004** Users MUST be able to inspect job status, logs, declared permissions, and produced artifacts subject to access policy.
- **AUTO-005** Job cancellation and timeout MUST be supported.
- **AUTO-006** Artifact provenance and retention rules MUST be documented.
- **AUTO-007** Runner compromise MUST NOT automatically grant unrestricted access to the control plane or unrelated repositories.

## 2.7 API, webhooks, and integration boundary

- **API-001** Public APIs MUST be versioned and document authentication, authorisation, rate limits, errors, pagination, and deprecation.
- **API-002** API authorisation MUST enforce the same resource policy as the web and Git interfaces.
- **API-003** Webhooks MUST support signature verification, bounded retries, delivery identifiers, and replay protection.
- **API-004** Integrations MUST use scoped credentials and explicitly declared capabilities.
- **API-005** API and webhook errors MUST avoid disclosing private repository data or secrets.
- **API-006** The system MUST provide a documented export path for user and repository data, subject to security and legal constraints.

## 2.8 Privacy, accessibility, and user control

- **UX-001** Beginner-facing workflows MUST explain unfamiliar terms at the point where the user needs them.
- **UX-002** Destructive or permission-expanding actions MUST explain their effect before confirmation.
- **UX-003** Core workflows MUST be keyboard operable and compatible with assistive technologies.
- **UX-004** Users MUST be able to review and manage connected integrations and their granted scopes.
- **UX-005** The system MUST provide clear empty, loading, success, partial-failure, and error states for core operations.
- **PRIV-001** Each category of personal or repository data collected MUST have a documented purpose, access boundary, retention rule, and deletion behaviour.
- **PRIV-002** The system MUST minimise collection and sharing of data not needed for the requested feature.
- **PRIV-003** Self-hosted deployments, if supported, MUST document which functions require external network services and how to disable them where feasible.

## 2.9 Requirement verification

Every accepted requirement MUST map to at least one acceptance scenario or quality-attribute verification method. Security-sensitive requirements MUST additionally map to a threat, a control, and a negative test. Formalisable requirements MUST reference the corresponding model in [05 — Dafny formalisation](05-formal-methods.md). The current mapping and edge cases are in [09 — Use cases and acceptance](09-use-cases-and-acceptance.md).
