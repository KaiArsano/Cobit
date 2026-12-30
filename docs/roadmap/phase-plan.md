# Cobit Development Roadmap

| Field | Value |
|---|---|
| Document ID | COBIT-PLAN-001 |
| Version | 0.1.0 |
| Status | Proposed |
| Owner | Project maintainer |
| Updated | 2026-12-30 |

## 1. Execution model

The project is specification-first and OSS-integration-first. Each phase has a distinct objective, deliverable and exit gate. Each significant phase is developed in a separate PR. A feature is not complete until the integration and acceptance evidence exists.

## 2. Phases

| Phase | Area | Deliverable | Exit gate |
|---:|---|---|---|
| 00 | Product and architecture | Approved product scope, OSS selection, trust boundaries, API map | Maintainer approval; licence/security review |
| 01 | Forge integration spike | Forgejo deployed; login, create/import repo, clone, PR and webhook tested | API compatibility report and working vertical slice |
| 02 | Cobit portal foundation | Portal shell, authentication integration, navigation, user/org context | AuthZ, usability and contract tests |
| 03 | Core collaboration UX | Repository, pull request, issue, review and release experiences | End-to-end collaboration tests |
| 04 | Cobit Discover MVP | Listing catalogue, search, categories, publisher submission and template creation | Novice usability and marketplace lifecycle tests |
| 05 | CI and artifact integration | Forgejo Actions/runner integration, status and logs | Runner isolation and workflow tests |
| 06 | Security evidence pipeline | SAST, secret/dependency scanning, SBOM and signature adapters | Evidence provenance and policy tests |
| 07 | Identity and organization administration | Roles, tokens, OAuth apps, org controls, audit | Permission and tenant-isolation tests |
| 08 | AI coding assistant | OpenCode adapter, isolated workspace, diff and PR workflow | Approval, sandbox and data-flow security tests |
| 09 | Plugin and MCP ecosystem | Integration catalogue, capability manifests and revocation | Plugin isolation and consent tests |
| 10 | Formal assurance | Dafny models for access, listing publication, approval and runner policy | Independent proof and model mapping review |
| 11 | Operations and scaling | Deployment, backup/restore, metrics, alerting and upgrades | Recovery exercise and load profile |
| 12 | Release qualification | Stable release candidate and public documentation | All Must requirements accepted |

## 3. MVP boundary

The MVP should focus on Forgejo integration; Cobit sign-in/onboarding and a clean portal shell; repository create/import and basic collaboration; Cobit Discover catalogue and starter-template creation; safe, explainable listing metadata and publisher workflow; basic CI status display; and minimum platform controls, backups and monitoring.

AI execution and managed marketplace app deployment should follow after the runner and isolation baseline is proven.

## 4. Pull-request policy

- Work on feature branches.
- Keep main protected.
- One coherent phase or technical objective per PR.
- Each PR links requirement IDs, affected specifications and test evidence.
- Do not require CI status contexts until stable workflow names exist; add them before production release.
- Do not merge a phase with unresolved mandatory security or data-integrity issues.

## 5. Risks

| ID | Risk | Mitigation |
|---|---|---|
| COBIT-RISK-001 | Forgejo integration diverges from upstream APIs | Contract tests, version pinning, thin adapter |
| COBIT-RISK-002 | GPL obligations not handled | Licence review and distribution plan |
| COBIT-RISK-003 | CI runner compromise affects platform | Ephemeral isolated runners, no production secrets |
| COBIT-RISK-004 | Marketplace executes malicious code | Untrusted-by-default; no in-process execution; sandbox later |
| COBIT-RISK-005 | AI agent escapes workspace or abuses tools | Separate worker, scoped capabilities and approval broker |
| COBIT-RISK-006 | Security badges imply a false guarantee | Evidence-specific labels and freshness |
| COBIT-RISK-007 | Too many components overwhelm early operation | Modular monolith; add services only after need |
| COBIT-RISK-008 | Dafny proofs mistaken for full platform proof | State model boundaries and refinement evidence |

## 6. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial phased roadmap | Proposed |