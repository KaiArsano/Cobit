# Deployment and Operations Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-09 |
| Version | 0.1.0 |
| Status | Proposed |
| Owner | Platform operations |
| Approver | Project maintainer |
| Scope | Build, deploy, update, monitor, backup and recovery |

## 1. Purpose

Define a repeatable operational model for Cobit and its OSS dependencies.

## 2. Environments

- Local development: Compose-based services with non-production data and secrets.
- CI: short-lived runners and isolated service fixtures.
- Staging: production-like configuration, synthetic/test data, release candidate deployment.
- Production/self-hosted: pinned images, externalized secrets, encrypted backups, monitoring and documented upgrade procedure.

## 3. Deployment requirements

- COBIT-OPS-001: every deployable component MUST have a pinned image or version and source provenance.
- COBIT-OPS-002: configuration MUST be externalized and validated at startup.
- COBIT-OPS-003: secrets MUST be supplied through a secret manager or protected runtime mechanism, not committed in config files.
- COBIT-OPS-004: stateful data MUST have a documented backup and restore procedure.
- COBIT-OPS-005: database and Forgejo migrations MUST be staged and tested before production rollout.
- COBIT-OPS-006: deployments MUST expose health checks and structured logs.
- COBIT-OPS-007: operators MUST be able to disable a failing optional integration without taking down repository hosting.
- COBIT-OPS-008: updates MUST be pinned, reviewed and reversible where technically possible.

## 4. Initial deployment shape

A single-node pilot may use containers for Cobit Portal/BFF, Forgejo, PostgreSQL, reverse proxy and isolated workers. Do not colocate untrusted runners with the database or expose them to production credentials. Scale-out and Kubernetes are deferred until performance or availability requirements justify them.

## 5. Monitoring and operations

Monitor request latency and errors, Git service health, database capacity, object/artifact storage, job queue depth, runner health, webhook failures, AI provider errors, scan freshness and backup success. Alert on restore-test failure, repeated auth failure, unexpected privileged operation and expired signing/credential material.

## 6. Backup and recovery

Backups must include Cobit-owned database state, Forgejo database and Git repositories, artifact/object data, critical configuration and signing metadata. Secrets and private keys require a separately controlled recovery plan. Restore must preserve referential consistency between Forgejo IDs and Cobit catalogue metadata.

## 7. Upgrade policy

Pin the deployed Forgejo release and supported dependencies. Review upstream release notes and migration guidance before upgrading. Take verified backups, test the upgrade in staging and define rollback boundaries. Do not skip required intermediate Forgejo upgrade steps.

## 8. Verification and acceptance

A deployment is accepted only after clean environment startup, health checks, login, repository create/clone, Discover listing read, CI job run, backup and restore demonstration, and monitoring alert exercise.

## 9. Related documents

See [Architecture](04-architecture-and-system-design-specification.md), [Technical](05-technical-specification.md), [Security](07-security-and-privacy-specification.md) and [Situation handling](10-situation-and-exception-handling-specification.md).

## 10. Open questions

- Initial hosting provider and location.
- Object store choice and data retention.
- Availability and recovery objectives.
- Supported self-hosted upgrade policy.

## 11. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial deployment specification | Proposed |