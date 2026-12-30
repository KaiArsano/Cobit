# 6. Delivery roadmap and acceptance gates

## 6.1 Roadmap policy

The roadmap expresses product dependencies and acceptance gates, not a promise of dates. A stage is complete only when its requirements, test evidence, operational documentation, limitations, and review records are available. Work may be reprioritised, but a later stage must not silently bypass a security or data-integrity dependency.

## Stage 0 — Specification baseline

**Scope**
- Review and approve product boundaries, user classes, functional requirements, quality attributes, threat model, and open decisions.
- Reconcile the document set against the maintainer's canonical Spec template.
- Decide the initial deployment and tenancy model sufficiently to constrain the foundation evaluation.
- Define the requirements-to-acceptance traceability process.

**Exit criteria**
- Maintainer accepts the scope and requirement baseline.
- Open decisions are either resolved or explicitly deferred with an owner and consequence.
- Requirements have verification methods.
- No implementation is treated as approved merely because it appears in the roadmap.

## Stage 1 — Git foundation

**Scope**
- Evaluate and select a mature Git hosting foundation.
- Establish account and repository access semantics, Git protocol interoperability, repository visibility, and data durability.
- Define export, backup, restore, and migration boundaries.

**Exit criteria**
- Standard Git clone/fetch/push interoperability is demonstrated for the supported scope.
- Private repository access tests pass on every exposed path.
- Repository integrity and backup restoration are demonstrated.
- Licence, operational burden, API limits, security posture, and exit strategy are recorded.

## Stage 2 — Collaboration and governance

**Scope**
- Issues, pull requests, reviews, protected branches, required checks, merge eligibility, notifications, APIs, and webhooks.

**Exit criteria**
- Permission tests pass for users, teams, and organisations.
- Merge decisions bind to exact revisions and current policy.
- Concurrent head/target/policy changes fail safely.
- Webhook signature, retry, and replay behaviour is tested.
- Critical operations are auditable.

## Stage 3 — Cobit Discover MVP

**Scope**
- Catalogue search and categories.
- Versioned listing manifest and publisher identity.
- Transparent permission, data, licence, compatibility, and trust disclosures.
- Beginner-oriented goal paths, templates, and declarative integrations.
- Enable, update, disable, revoke, and remove lifecycle.

**Initial boundary**
- Prefer templates and declarative or externally hosted integrations.
- Defer arbitrary executable extensions until sandboxing, permissions, update integrity, and revocation are accepted.

**Exit criteria**
- Users can inspect the full listing and its permissions before enablement.
- Unknown scopes and invalid manifests fail closed.
- Revocation prevents new invocations and credentials.
- Listing version and provenance evidence are traceable.
- Beginner usability is evaluated with representative tasks.

## Stage 4 — Automation and security integrations

**Scope**
- Isolated runners, CI status, bounded credentials, artifact handling, SAST, secret/dependency/container scanning, signing, and provenance.

**Exit criteria**
- Untrusted jobs cannot access privileged secrets by default.
- Runner isolation, network policy, quotas, cancellation, and cleanup are tested.
- Scanner scope, version, configuration, and limitations are visible.
- Artifact provenance is verifiable for the supported release path.
- Backup restoration and incident-response procedures are rehearsed.

## Stage 5 — AI assistance

**Scope**
- Prototype candidate coding assistants and provider APIs against the adapter requirements.
- Select an approach only after recording evidence and trade-offs.
- Add opt-in context selection, provider disclosure, permission checks, reviewable diffs, and user approval.

**Exit criteria**
- Data-flow and privacy review is complete.
- Private source and secrets are not sent without the required consent and policy approval.
- Provider credentials remain outside browser clients.
- AI can be disabled without breaking core workflows.
- Suggested changes are reviewable and cannot silently commit or merge.

## Stage 6 — Dafny assurance

**Scope**
- Formalise priority models in the order justified by risk and implementation readiness.
- Prove declared invariants and safety properties.
- Define implementation refinement mappings and conformance tests.

**Exit criteria**
- Each target has a reproducible proof package and documented assumptions.
- Proofs are tied to exact source revisions and toolchain versions.
- Conformance tests exercise implementation boundaries.
- No claim exceeds the proved model and its assumptions.

## Stage 7 — Beta and release hardening

**Scope**
- End-to-end reliability, accessibility, performance, security, recovery, privacy, support, and migration review.
- Finalise support policy, vulnerability response, retention rules, and service objectives.
- Publish compatibility and known-limitations documentation.

**Exit criteria**
- The release scope satisfies accepted functional and quality requirements.
- No unresolved critical security or data-integrity issue is accepted without explicit risk ownership.
- Recovery, upgrade, migration, and rollback have been tested.
- Known limitations and data-handling behaviour are public.
- Independent review appropriate to the release risk has been completed.

## 6.2 Cross-stage rules

- Privacy, authorisation, and audit requirements apply from the first stage that stores user or repository data.
- Security-sensitive state transitions must be tested before exposing the corresponding feature.
- Discover listing or installation must not grant undeclared authority.
- AI must remain optional.
- Deferred features must remain visibly deferred; their absence must not be disguised as partial support.
- A formal model must not be claimed as an implementation proof without conformance evidence.

## 6.3 Release decision record

Every release decision must identify the included requirement set, test and review evidence, open limitations, known vulnerabilities, data-retention behaviour, recovery evidence, and the person or role accepting residual risk.
