# Cobit Development Roadmap

| Field | Value |
|---|---|
| Document ID | COBIT-PLAN-001 |
| Version | 0.3.0 |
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
| 04A | AI Model Hub | Public model discovery, upstream model metadata, immutable-revision file listing and direct downloads | Model ID/path/revision tests; licence/gating disclosure; no binary execution or proxying |
| 05 | Community integration | Community creation/discovery, membership, channels, roles, moderation and chat adapter pilot | Identity, membership-revocation, moderation and provider-isolation tests |
| 06 | News and project feeds | Platform News, application/project News tabs, provenance, subscriptions and notifications | Scope, attribution, publication and feed-filtering tests |
| 07 | CI and artifact integration | Forgejo Actions/runner integration, status and logs | Runner isolation and workflow tests |
| 08 | Security evidence pipeline | SAST, secret/dependency scanning, SBOM and signature adapters | Evidence provenance and policy tests |
| 09 | Identity and organization administration | Roles, tokens, OAuth apps, org controls, audit | Permission and tenant-isolation tests |
| 10 | AI coding assistant | OpenCode adapter, isolated workspace, diff and PR workflow | Approval, sandbox and data-flow security tests |
| 11 | Plugin and MCP ecosystem | Integration catalogue, capability manifests and revocation | Plugin isolation and consent tests |
| 12 | Formal assurance | Dafny models for access, listing publication, community moderation, news publication, approval and runner policy | Independent proof and model mapping review |
| 13 | Operations and release qualification | Deployment, backup/restore, metrics, alerting, upgrades and release qualification | Recovery exercise, load profile and all Must requirements accepted |

## 3. MVP boundary

The MVP should focus on Forgejo integration; Cobit sign-in/onboarding and a clean portal shell; repository create/import and basic collaboration; Cobit Discover catalogue and starter-template creation; safe, explainable listing metadata and publisher workflow; AI model search and revision-pinned upstream downloads; a first-class Community text-chat experience through a selected OSS adapter; platform News and application/project News pages; basic CI status display; and minimum platform controls, backups and monitoring.

AI execution and managed marketplace app deployment should follow after the runner and isolation baseline is proven. Voice/video community features remain later scope until the text-chat service, moderation and privacy model are reliable.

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
| 0.3.0 | 2026-12-30 | Project maintainer | Add AI Model Hub delivery milestone | Proposed |
| 0.2.0 | 2026-12-30 | Project maintainer | Insert Community and News phases and revise execution sequence | Proposed |
| 0.1.0 | 2026-12-30 | Project maintainer | Initial phased roadmap | Proposed |