# 8. Quality attributes and system-wide constraints

## 8.1 Status and measurement policy

The values in this document are draft requirements. Where a numeric service objective depends on workload, infrastructure, tenancy, or operating model, the target is explicitly marked **TBD** rather than invented. Stage 0 must assign an owner and decision date to each TBD that blocks architecture or beta acceptance.

Every quality claim must identify its measurement scope, workload, environment, method, and evidence. Results from a local development machine must not be represented as production service objectives.

## 8.2 Security

- **NFR-SEC-001** Protected resources MUST use server-side, default-deny authorisation.
  - Verification: negative tests for unauthenticated, unauthorised, expired, revoked, and out-of-scope principals on every supported access path.
- **NFR-SEC-002** Untrusted automation and executable extensions MUST be isolated from the core control plane.
  - Verification: threat-model review and isolation tests for filesystem, process, network, credential, and resource boundaries.
- **NFR-SEC-003** Credentials and secrets MUST be protected in transit, at rest, and in logs according to their risk.
  - Verification: configuration review, secret-scanning tests, access audit, and log-redaction tests.
- **NFR-SEC-004** Dependencies and release artifacts MUST have an inventory and a documented vulnerability-response process.
  - Verification: generated dependency inventory, scanning evidence, and response exercise.
- **NFR-SEC-005** Security-sensitive state transitions MUST be auditable.
  - Verification: transition-to-audit conformance tests and access-control review.

## 8.3 Privacy and data governance

- **NFR-PRIV-001** Each personal or project data category MUST have a purpose, access rule, retention rule, and deletion behaviour.
  - Verification: reviewed data inventory and data-flow map.
- **NFR-PRIV-002** Private content MUST NOT enter third-party AI or analytics services without explicit consent and applicable policy approval.
  - Verification: network/data-flow tests using synthetic private data and denied-consent scenarios.
- **NFR-PRIV-003** Logs, traces, search indexes, notifications, caches, and derived data MUST inherit applicable source-data restrictions.
  - Verification: tests for leakage through each derived-data path.
- **NFR-PRIV-004** Users MUST have documented export and deletion workflows for data that Cobit controls, subject to stated legal and technical exceptions.
  - Verification: end-to-end export and deletion tests, including documented backup expiry behaviour.

## 8.4 Reliability and integrity

- **NFR-REL-001** A successful Git write MUST correspond to a durable and integrity-preserving repository state under the selected storage contract.
  - Verification: fault-injection tests around interrupted writes and ref updates.
- **NFR-REL-002** Failed or indeterminate operations MUST NOT be displayed as successful.
  - Verification: induced network, storage, queue, and provider failures.
- **NFR-REL-003** The system MUST define retry, idempotency, and duplicate-delivery behaviour for externally retried actions.
  - Verification: repeat requests and webhook delivery tests.
- **NFR-REL-004** Backups MUST be restored in a test environment before they are accepted as recovery evidence.
  - Verification: recorded restoration exercise and integrity check.
- **NFR-REL-005** External provider failure SHOULD degrade only the dependent capability, not unrelated Git operations.
  - Verification: provider outage simulation.

Availability target: **TBD** after the deployment and tenancy model and expected usage profile are approved.

## 8.5 Performance and capacity

- **NFR-PERF-001** The product MUST define latency objectives for authentication, repository browsing, Git operations, pull request operations, search, and Discover before beta.
- **NFR-PERF-002** Performance reports MUST state workload shape, repository size, concurrency, cache state, infrastructure, percentile, and test duration.
- **NFR-PERF-003** Long-running operations MUST expose progress or a clear pending state and a documented timeout/cancellation outcome.
- **NFR-CAP-001** The system MUST define supported limits for repository size, file size, API request rate, runner resources, artifact size, and Discover listing payloads.
- **NFR-CAP-002** Quotas MUST be enforced at the server boundary and must not rely only on client-side limits.

Latency budgets, throughput, concurrency, and capacity limits: **TBD** during Stage 0/1 benchmarking. The values must be derived from expected workloads and available operating resources.

## 8.6 Accessibility and usability

- **NFR-UX-001** Core workflows SHOULD target WCAG 2.2 Level AA, with a documented assessment of applicable criteria and exceptions.
- **NFR-UX-002** Core workflows MUST be operable without a pointer device.
- **NFR-UX-003** Validation errors MUST identify the affected input and explain how to correct it.
- **NFR-UX-004** Destructive, permission-expanding, and externally sharing actions MUST explain their consequences before confirmation.
- **NFR-UX-005** Beginner journeys MUST explain technical concepts without removing access to advanced controls.
- **NFR-UX-006** Core user journeys MUST be tested with keyboard-only operation, assistive technology, zoom, and narrow viewports.

Verification: accessibility review, automated checks as supporting evidence, and manual task-based testing. Automated accessibility scores alone are insufficient.

## 8.7 Compatibility and portability

- **NFR-COMP-001** Supported Git clients MUST interoperate through documented Git protocols.
- **NFR-COMP-002** Cobit MUST document supported browser and client versions before beta.
- **NFR-COMP-003** Data export MUST use documented formats and must not require a proprietary client for ordinary Git repository data.
- **NFR-COMP-004** Integrations MUST have versioned contracts and documented compatibility behaviour.
- **NFR-COMP-005** A selected external component MUST have an exit or migration strategy.

Exact client support and API compatibility commitments remain open decisions.

## 8.8 Operability and observability

- **NFR-OPS-001** Operators MUST be able to determine service health and diagnose failures without routine access to private source contents or secrets.
- **NFR-OPS-002** Metrics, logs, and traces MUST be access controlled, minimised, and subject to retention rules.
- **NFR-OPS-003** Every critical dependency MUST have a documented health, timeout, retry, and failure policy.
- **NFR-OPS-004** Upgrade, backup, restore, rollback, and migration procedures MUST be documented and tested before production use.
- **NFR-OPS-005** The operator MUST be able to identify deployed component versions and relevant configuration.

Recovery point objective (RPO), recovery time objective (RTO), availability target, support window, and incident response targets: **TBD** before beta.

## 8.9 Maintainability and testability

- **NFR-MAINT-001** Each major component MUST have a defined owner, interface, data responsibility, and failure boundary.
- **NFR-MAINT-002** External dependencies MUST be versioned and reviewed for licence, maintenance, security, and replacement options.
- **NFR-MAINT-003** Requirement changes MUST update affected tests, architecture decisions, and formal models.
- **NFR-MAINT-004** Security-critical policy decisions MUST have deterministic tests and documented edge cases.
- **NFR-MAINT-005** Formal verification evidence MUST identify the exact model, toolchain, source revision, assumptions, and implementation mapping.

## 8.10 Quality acceptance

A quality attribute is accepted only when:
1. the requirement has a measurable verification method;
2. the test scope and environment are recorded;
3. failures and known limitations are visible;
4. the evidence is tied to the tested revision;
5. an authorised reviewer accepts any documented exception.

No TBD performance, availability, or recovery objective may be treated as satisfied merely because no failure has yet been observed.
