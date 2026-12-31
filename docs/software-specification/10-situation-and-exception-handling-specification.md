# Situation and Exception Handling Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-10 |
| Version | 0.1.0 |
| Status | Proposed |
| Owner | Engineering and operations |
| Approver | Project maintainer |
| Scope | Service failures, integration errors and unsafe states |

## 1. Purpose

Specify how Cobit behaves when core dependencies or user workflows fail. Failure must be visible, contained and recoverable.

## 2. Required behaviour

- COBIT-EX-001 Forgejo unavailable: show repository functions as temporarily unavailable; preserve local portal and Discover browsing where possible; do not invent repository state.
- COBIT-EX-002 Database unavailable: stop writes safely, return a recoverable error and avoid partial catalogue publication.
- COBIT-EX-003 CI runner timeout: mark the job as timed out/unknown accurately; revoke ephemeral credentials and clean up the workspace.
- COBIT-EX-004 Scanner unavailable: show evidence as unavailable or stale; do not convert absence of a result into a pass.
- COBIT-EX-005 AI provider unavailable: preserve the user's code and session metadata; disable AI actions gracefully.
- COBIT-EX-006 Marketplace listing withdrawn: disable new installation/deployment actions and clearly explain the withdrawal.
- COBIT-EX-007 Webhook duplicated or delayed: process idempotently and reconcile with authoritative upstream state.
- COBIT-EX-008 Authorization uncertain: deny the action and request re-authentication or administrative review.
- COBIT-EX-009 Approval expired or arguments changed: reject the privileged action and require a new preview and approval.
- COBIT-EX-010 Backup or restore failure: alert the operator and prevent a release that depends on unverified recovery.

## 3. Error model

Errors must have stable machine-readable codes, human-readable descriptions, a correlation ID and a safe next step. Never include secrets, access tokens, private repository content or raw agent context in user-visible error messages.

## 4. Degraded modes

The platform should preserve core source browsing and repository operations when optional Discover search or AI is unavailable. Marketplace browsing may fall back to database-backed basic search if the search index is unavailable. External AI providers and scanners are optional integrations and must not be required for login or ordinary Git usage.

## 5. Incident handling

Security incidents, service outages and data-integrity issues require an incident record, severity, affected components, timeline, mitigation, recovery and post-incident review. Suspected credential exposure requires immediate revocation and rotation.

## 6. Verification and acceptance

Use fault injection and integration tests to simulate each failure above. Confirm that retries are bounded, duplicate work is prevented, access is not expanded during a degraded mode and recovery does not silently discard or fabricate user data.

## 7. Related documents

See [Security](07-security-and-privacy-specification.md), [Deployment](09-deployment-and-operations-specification.md), [Data/Interface](06-data-and-interface-specification.md) and [QA](08-testing-and-verification-specification.md).

## 8. Open questions

- Which service-level objectives and error budgets apply?
- What data can be reconciled automatically after upstream outages?
- Which incidents require user notification and security disclosure?

## 9. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial exception specification | Proposed |