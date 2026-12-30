# 3. System architecture and component strategy

## 3.1 Architectural intent

Cobit should begin with the smallest architecture that preserves strong security, privacy, data, and module boundaries. A modular monolith is the default proposal for the Cobit-owned control plane; components should become separate services only when isolation, scaling, deployment, or operational evidence justifies that cost.

The proposal is not a commitment to a specific framework, database, cloud, or Git forge. Those choices remain open until the evaluation criteria in this document and [10 — Open decisions](10-open-decisions.md) are reviewed.

## 3.2 System context

Cobit interacts with:

- people using a browser or supported client;
- Git clients using standard Git protocols;
- identity providers;
- Git hosting and repository storage components;
- CI runners and build environments;
- Discover publishers and external tool providers;
- optional AI model providers;
- notification, email, and observability services;
- self-hosting operators and backup systems.

External systems are not automatically trusted because they are integrated or listed in Discover. Every connection requires an explicit data-flow, permission, failure, and revocation contract.

## 3.3 Logical components

| Component | Responsibility | Required boundary |
|---|---|---|
| User experience | Repository UI, collaboration UI, onboarding, Discover | Never makes an access decision on its own |
| Identity and policy | Authentication, sessions, roles, permission evaluation | Server-side, default-deny policy enforcement |
| Repository domain | Repository metadata, visibility, ownership, settings | Authoritative repository policy |
| Git protocol adapter | Git clone/fetch/push and protocol-facing operations | Preserves Git semantics and object integrity |
| Git data plane | Git object and ref durability | Isolated from public metadata and untrusted execution |
| Collaboration domain | Issues, pull requests, reviews, checks, releases | Revision-bound policy and state transitions |
| Discover catalogue | Listings, manifests, versions, publisher records, evidence | Listing is distinct from permission grant or execution |
| Integration gateway | OAuth/OIDC grants, scopes, external APIs, webhooks | Narrow credentials, allowlists, auditable revocation |
| Automation control | Job creation, queueing, cancellation, artifacts | Does not execute untrusted code in the control plane |
| Runner plane | CI and task execution | Isolated, ephemeral where feasible, least privilege |
| AI adapter | Provider selection, context filtering, consent, response handling | Provider-neutral and opt-in |
| Audit and policy | Security events, policy history, evidence references | Tamper resistance and controlled read access |
| Notifications | Email, in-app events, delivery tracking | Content visibility checked before delivery |
| Operations | Metrics, logs, traces, backups, recovery | Secrets and private source content excluded by default |

## 3.4 Data and trust boundaries

The architecture MUST distinguish at least the following data classes:

1. **Public metadata:** data intentionally made visible to unauthenticated users.
2. **Private project data:** repository content, private issues, reviews, and internal project metadata.
3. **Identity and personal data:** account details, sessions, profile information, and user preferences.
4. **Credentials and secrets:** passwords, tokens, signing keys, provider credentials, and CI secrets.
5. **Security evidence:** audit events, policy decisions, scan reports, attestations, and provenance.
6. **Derived data:** search indexes, caches, notifications, embeddings, and analytics derived from other classes.

Derived data MUST inherit the access constraints of its source data. A private source file does not become public merely because it was indexed, cached, summarised, or included in a notification.

The following are distinct trust zones: client/browser, public API, authenticated control plane, Git service/data plane, metadata and object storage, runner plane, Discover/integration boundary, AI provider boundary, and operations plane.

## 3.5 Component interaction rules

- All state-changing operations MUST pass through an authenticated and authorised domain boundary.
- The UI MUST treat server decisions as authoritative and MUST display conflicts or policy failures.
- Git writes and ref updates MUST preserve repository consistency and report ambiguous outcomes.
- Merge operations MUST bind checks and reviews to the revisions they concern and re-evaluate policy at merge time.
- Automation requests MUST carry a bounded identity and permission context.
- Runners MUST not receive broad database or control-plane credentials.
- Discover enablement MUST be a separate explicit action from viewing a listing.
- AI context preparation MUST occur behind a user-visible consent and policy boundary.
- Audit events MUST be associated with security-relevant state transitions without placing secrets or source contents in ordinary event payloads.

## 3.6 Persistence and recovery boundaries

The logical design includes repository data, application metadata, object/artifact storage, queue or event state, audit records, and backup copies. The selected technologies and consistency strategy are open decisions.

For each persistent data class, the implementation design MUST define:
- authoritative source of truth;
- durability and consistency expectations;
- access and encryption boundary;
- backup frequency and retention;
- recovery procedure and verification;
- deletion and backup-expiry behaviour;
- migration and export format.

A backup is not considered valid recovery evidence until restoration has been tested.

## 3.7 Open-source reuse strategy

Cobit should reuse mature projects when they meet product requirements and can be integrated without surrendering necessary control over permissions, privacy, data portability, or user experience.

| Capability | Candidates for evaluation | Evaluation focus |
|---|---|---|
| Git forge foundation | Forgejo, Gitea, GitLab Community Edition | Git compatibility, licence, APIs, auth model, extensibility, migration |
| CI and runners | Woodpecker CI, Forgejo Actions-compatible runners, other maintained runner projects | Isolation, permission model, logs, artifacts, operations |
| Code analysis | Semgrep and other maintained SAST tools; CodeQL subject to applicable licence and usage terms | Language coverage, false positives, execution model, licence |
| Secret scanning | Gitleaks and alternatives | Coverage, custom rules, safe reporting |
| Dependency/container scanning | osv-scanner, Trivy, and alternatives | Advisory freshness, SBOM support, scope, provenance |
| Signing/provenance | Sigstore/cosign and SLSA-aligned practices | Key model, verification, ecosystem support |
| Identity | Standards-based OIDC provider; Keycloak is a candidate | OIDC/OAuth support, lifecycle, self-hosting |
| Observability | OpenTelemetry, Prometheus, Grafana | Instrumentation, retention, sensitive-data filtering |
| AI coding assistance | OpenCode, Kilo Code, and direct provider APIs | Provider neutrality, local models, permission model, embedding, data flow |

These are candidates, not approved dependencies. A component review MUST record the exact version tested, licence and usage conditions, maintenance activity, known vulnerabilities, data flows, integration surface, operational burden, failure modes, replacement strategy, and test evidence. No candidate is selected solely by popularity or feature count.

## 3.8 AI integration architecture

AI assistance MUST be behind a Cobit-owned adapter boundary. The adapter should expose capabilities rather than vendor-specific assumptions, including context eligibility, proposed edits, tool-call permissions, approval requirements, and usage/error metadata.

OpenCode and Kilo Code remain candidates for a controlled prototype. The comparison MUST assess:
- licence and redistribution/embedding conditions;
- providers and local-model support;
- headless/server interfaces and stability;
- permission and tool-call controls;
- workspace and process isolation;
- credential and secret handling;
- context filtering and user consent;
- telemetry and data retention;
- maintainability, extension points, and exit strategy.

A desktop or CLI assistant MUST NOT be assumed safe as a multi-user server component. The prototype must test the actual intended deployment boundary. A provider may be selected only after the findings and trade-offs are recorded.

## 3.9 Discover integration architecture

Discover listings should initially distinguish passive content, templates, declarative configuration, external hosted services, and executable extensions. The initial product proposal is to prioritise templates and declarative integrations; arbitrary executable extensions are deferred until their threat model and sandbox contract are accepted.

A manifest should contain a stable identifier, publisher identity, version, source, integrity information, compatibility, licence, dependencies, requested permission scopes, data categories, network destinations, lifecycle hooks, and trust evidence. Optional fields must be versioned and validated. Unknown permission scopes MUST fail closed.

Executable extensions, if later supported, MUST execute outside the core process with explicit resource limits, filesystem and network policy, scoped credentials, and a revocation mechanism.

## 3.10 Failure and degradation behaviour

- An unavailable external provider MUST NOT make ordinary Git operations unavailable unless the provider is the selected Git data foundation itself.
- AI unavailability MUST disable or degrade AI features only.
- Discover catalogue unavailability MUST NOT grant or broaden existing permissions.
- A runner failure MUST report the job as failed, cancelled, or indeterminate; it MUST NOT fabricate success.
- Partial Git or metadata failures MUST be visible and recoverable according to the selected consistency model.
- Notification delivery failure MUST NOT change the underlying permission, review, or merge state.
