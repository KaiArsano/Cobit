# 10. Open decisions, assumptions, and approval record

## 10.1 Purpose

This register prevents unresolved product choices from becoming accidental implementation commitments. Each decision must be resolved, explicitly deferred, or rejected by the maintainer. A deferred decision must identify what work it blocks and the condition for revisiting it.

## 10.2 Open decisions

| ID | Decision | Options or evidence required | Impact if left open | Status |
|---|---|---|---|---|
| OD-001 | Primary product form factor and supported clients | Web-first, desktop-assisted, mobile companion, CLI/API surfaces; user journeys and accessibility impact | UX architecture and client support remain unconstrained | Open |
| OD-002 | Hosted, self-hosted, or both as initial operating model | Deployment cost, privacy expectations, operator burden, support and upgrade model | Identity, tenancy, data residency, and operations design | Open |
| OD-003 | Tenancy and isolation model | Single-tenant, multi-tenant, or hybrid; isolation and threat evidence | Data boundaries and infrastructure architecture | Open |
| OD-004 | Git hosting foundation | Evaluate Forgejo, Gitea, GitLab Community Edition, and other viable candidates at exact versions | Core repository implementation, migration, licences, API and maintenance | Open |
| OD-005 | Relationship between Cobit control plane and Git foundation | Embed/extend an existing forge, compose separate services, or maintain a stricter adapter boundary | Ownership of identity, repository metadata, UI, and upgrade path | Open |
| OD-006 | Authentication and identity provider | Built-in account model, external OIDC, or hybrid; account recovery and organisation identity needs | Session, account lifecycle, and permission design | Open |
| OD-007 | Permission inheritance and precedence | Direct grants, team and organisation grants, explicit denies, owner/admin overrides | Authorisation correctness and Dafny model semantics | Open |
| OD-008 | Data stores and consistency model | Metadata store, Git storage, object/artifact storage, queue, audit store; transaction and outbox strategy | Data integrity, durability, audit sequencing, recovery | Open |
| OD-009 | Privacy, retention, and data residency | Data inventory, retention periods, deletion semantics, backup expiry, jurisdictional obligations | Legal and technical data governance | Open |
| OD-010 | Discover publisher verification and review tiers | Identity checks, source control, package provenance, human review, appeal and suspension | Trust labels and publishing policy | Open |
| OD-011 | Discover manifest format and compatibility policy | Schema format, versioning, signatures, dependency resolution, deprecation | Listing interoperability and safe upgrade behaviour | Open |
| OD-012 | Executable extension support | Whether and when to support executable extensions; sandbox and invocation contract | Security scope and product extensibility | Open; defer for initial Discover MVP |
| OD-013 | AI assistant integration | Prototype OpenCode, Kilo Code, and provider APIs against the comparison criteria | AI feature scope, isolation, licensing, data flow, maintenance | Open |
| OD-014 | AI context and provider policy | Local versus external providers, user consent, organisation policy, retention, model training terms | Privacy, security, provider eligibility | Open |
| OD-015 | Git/API compatibility promise | Git protocol support and whether any external forge API compatibility is required | Migration, client ecosystem, support burden | Open |
| OD-016 | Performance and capacity targets | Expected users, repositories, repository sizes, concurrency, latency budgets, and load profiles | Infrastructure and beta acceptance | Open |
| OD-017 | Availability and recovery objectives | Availability target, RPO, RTO, support window, incident response and maintenance policy | Deployment and operations design | Open |
| OD-018 | Initial Dafny model order and toolchain | Confirm M1–M6 priority, supported Dafny version, proof CI and refinement owner | Formal assurance scope and reproducibility | Open |
| OD-019 | Licence and contribution policy | Dependencies, marketplace content, generated artifacts, contribution and distribution rules | Legal compatibility and governance | Open |
| OD-020 | Product economics and service limits | Hosting costs, storage/runner quotas, free/paid boundaries if any | Capacity policy and sustainability | Open |

## 10.3 Proposals that form the current draft baseline

The following are draft architectural proposals, not final maintainer decisions:

1. Keep Git interoperable and reuse a mature Git foundation rather than reimplementing Git.
2. Keep Cobit-owned policy and permission enforcement explicit, even when a third-party component provides the underlying Git service.
3. Begin with a modular control plane and split services only when evidence justifies the operational cost.
4. Make Discover an explicit catalogue and guided discovery surface; viewing a listing does not grant permissions.
5. Prioritise templates and declarative integrations in the first Discover delivery; defer arbitrary executable extensions.
6. Keep AI opt-in and provider-neutral; do not select OpenCode or Kilo Code without a documented prototype.
7. Use Dafny for selected high-assurance models and keep proofs tied to their stated assumptions and implementation mappings.
8. Treat privacy, accessibility, auditability, user control, and data portability as cross-cutting requirements.

## 10.4 Assumptions requiring confirmation

- The primary purpose is a Git-compatible collaboration platform, not merely a desktop Git client.
- Cobit Discover is a central differentiator and must serve people who are new to development, as well as experienced developers.
- The project values privacy and wants a credible self-hosting path.
- Reuse of existing open-source systems is preferred for mature, high-risk subsystems where licence and integration conditions permit.
- The project intends to use Dafny for selected formal verification work.

If any assumption is incorrect, the product vision and affected requirements must be changed before implementation planning proceeds.

## 10.5 Maintainer approval checklist

- [ ] Product statement and primary user groups approved.
- [ ] In-scope and non-goal boundaries approved.
- [ ] Functional requirements reviewed and accepted or deferred.
- [ ] Quality-attribute requirements and TBD owners assigned.
- [ ] Threat model and security principles approved.
- [ ] Architecture proposals and component evaluation criteria approved.
- [ ] Discover's initial execution boundary approved.
- [ ] AI data-sharing and assistant-selection process approved.
- [ ] Dafny model priorities and assurance claims approved.
- [ ] Open decisions have owners and target review stages.
- [ ] Exact canonical Spec template alignment completed.

## 10.6 Decision record format

When resolving a decision, add:
- decision ID and date;
- decision owner and approver;
- chosen option;
- alternatives considered;
- evidence and constraints;
- consequences and risks;
- affected requirements and documents;
- migration or revisit condition.

Do not delete a resolved decision. Mark it **Accepted**, **Rejected**, or **Deferred**, and retain the reasoning so future maintainers can understand the choice.
