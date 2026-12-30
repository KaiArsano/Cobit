# Decision and Change Management Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-12 |
| Version | 0.1.0 |
| Status | Proposed |
| Owner | Architecture authority |
| Approver | Project maintainer |
| Scope | Product requirements, architecture and dependency decisions |

## 1. Purpose

Control changes to product scope, system architecture, selected OSS components, interfaces and acceptance policies.

## 2. Decision records

Material decisions require an ADR containing context and problem; requirements affected; options considered; selected approach and rationale; licence/security/operational implications; consequences and reversibility; and review date or revisit criteria.

## 3. Change requirements

COBIT-DEC-001: A material requirement change MUST identify affected specifications and tests.

COBIT-DEC-002: Replacing Forgejo, OpenCode, a scanner or another critical OSS component MUST include a migration and data-compatibility assessment.

COBIT-DEC-003: A security exception MUST be time-limited, scoped, approved and paired with a mitigation.

COBIT-DEC-004: Marketplace policy changes MUST consider existing publishers and users, and preserve an audit record.

COBIT-DEC-005: A Dafny model change MUST update its requirement mapping and documented assumptions.

## 4. Review and approval

The project maintainer approves product scope, architectural baselines and high-risk exceptions. Component reviewers may approve implementation within an accepted architecture. No tool may automatically approve its own change.

## 5. Emergency changes

Emergency changes may use an expedited PR path, but must still have an audit trail, rollback plan, post-change review and documentation update. Emergency handling does not mean disabling all authorization controls.

## 6. Verification and acceptance

All approved decisions must be linked from the specification catalogue. A periodic dependency review checks maintenance status, licence, compatibility, security advisories and replacement cost.

## 7. Related documents

- [Architecture](04-architecture-and-system-design-specification.md)
- [Technical](05-technical-specification.md)
- [Roadmap](../roadmap/phase-plan.md)
- [ADR directory](../decisions/)

## 8. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial change-management rules | Proposed |