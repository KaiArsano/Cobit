# Testing and Verification Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-08 |
| Version | 0.1.0 |
| Status | Proposed |
| Owner | Quality and verification |
| Approver | Project maintainer |
| Scope | Cobit components, integrations, security, marketplace and releases |

## 1. Purpose

Define evidence needed to show that Cobit meets its requirements and integrates correctly with upstream OSS systems.

## 2. Test levels

1. Static checks, formatting, type checks and dependency/license validation.
2. Unit tests for Cobit-owned business logic.
3. Contract tests for Forgejo, marketplace manifests, AI adapters and scanner adapters.
4. Integration tests with pinned Forgejo/PostgreSQL versions.
5. End-to-end tests for registration, repo create/import, PR review, Discover listing and template creation.
6. Security tests for authorization, tenant isolation, runner containment, token revocation and prompt injection.
7. Resilience tests for dependency outage, webhook replay, database failure, job timeout and recovery.
8. Accessibility and usability reviews for beginner and advanced journeys.
9. Formal verification for selected Dafny state machines and invariants.
10. Release tests for upgrade, backup, restore, migration and rollback.

## 3. Required coverage

- COBIT-QA-001: every Must requirement MUST map to test, inspection, analysis or proof evidence.
- COBIT-QA-002: every upstream integration MUST have a compatibility contract and versioned test.
- COBIT-QA-003: permission-sensitive APIs MUST include both allow and deny tests.
- COBIT-QA-004: marketplace publication MUST include malformed, malicious and withdrawn listing cases.
- COBIT-QA-005: AI actions MUST include tests for changed arguments, expired approval, replay and unauthorized tool use.
- COBIT-QA-006: untrusted CI code MUST be tested for isolation from platform credentials and persistent state.
- COBIT-QA-007: backups MUST be restored in a test environment before release.
- COBIT-QA-008: Dafny verification MUST run with a pinned verifier and documented assumptions.

## 4. External components

Upstream Forgejo, OpenCode, scanner and database components retain their own test suites. Cobit must validate the integrated version and configuration; passing upstream tests alone does not prove Cobit's composition works.

## 5. Formal verification boundary

Dafny models can prove selected policy and state-machine properties. They do not establish that Forgejo, PostgreSQL, a container runtime, cryptographic libraries, network infrastructure or every deployed binary is correct. A model-to-implementation mapping and runtime tests remain necessary.

## 6. Release gates

A release candidate requires green mandatory CI checks, dependency and licence inventory, security scan evidence, migration and restore test, API contract tests, UX/accessibility review, known-issue review and maintainer approval. High-severity unresolved security issues block release unless a formally recorded exception and mitigation are approved.

## 7. Verification and acceptance

Publish machine-readable test reports and preserve artefact provenance. Test names must be stable before they become required branch-protection checks.

## 8. Related documents

See [Requirements](02-functional-and-non-functional-requirements.md), [Security](07-security-and-privacy-specification.md), [Dafny assurance](../verification/dafny-assurance-plan.md) and [Roadmap](../roadmap/phase-plan.md).

## 9. Open questions

- What are minimum automated coverage targets per module?
- Which browsers and assistive technologies are in the first compatibility matrix?
- Which runner and test environment can run safe, isolated integration jobs?

## 10. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial testing and verification specification | Proposed |