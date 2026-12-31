# Cobit Software Specification Catalogue

| Field | Value |
|---|---|
| Document family | Cobit product and technical specification |
| Document ID | COBIT-SS-000 |
| Version | 0.2.0 |
| Status | Proposed baseline |
| Owner | Project maintainer |
| Scope | Cobit platform, portal, integrations and marketplace |

## 1. Purpose and scope

This directory follows the thirteen-area Software Specification structure from the project's Spec framework. It defines the product, observable requirements, user experience, architecture, technologies, data and interfaces, security, verification, deployment, exception handling, project execution, change control and repository structure. Product-specific supporting specifications define the Community Platform, News system, Discover experience and language/proof-tool baseline.

All specifications in this baseline are proposals until reviewed and explicitly approved.

## 2. Baseline document set

| No. | Specification | Primary question |
|---:|---|---|
| 01 | [General Product](01-general-product-specification.md) | What is Cobit and who is it for? |
| 02 | [Functional and Non-Functional Requirements](02-functional-and-non-functional-requirements.md) | What must Cobit do and what quality must it meet? |
| 03 | [UI/UX and Design](03-ui-ux-and-design-specification.md) | How do beginners and experienced developers use it? |
| 04 | [Architecture and System Design](04-architecture-and-system-design-specification.md) | Which components exist and how do they interact? |
| 05 | [Technical](05-technical-specification.md) | Which OSS projects, languages and tools are selected? |
| 06 | [Data and Interface](06-data-and-interface-specification.md) | How are repositories, listings, communities, News and events represented? |
| 07 | [Security and Privacy](07-security-and-privacy-specification.md) | What security controls and privacy boundaries are mandatory? |
| 08 | [Testing and Verification](08-testing-and-verification-specification.md) | How is correctness established? |
| 09 | [Deployment and Operations](09-deployment-and-operations-specification.md) | How is Cobit built, deployed, updated and recovered? |
| 10 | [Situation and Exception Handling](10-situation-and-exception-handling-specification.md) | What happens when dependencies, jobs or integrations fail? |
| 11 | [Project Execution and Tasks](11-project-execution-and-task-specification.md) | How is work broken into reviewable phases? |
| 12 | [Decision and Change Management](12-decision-and-change-management-specification.md) | How are changes to requirements and OSS selections controlled? |
| 13 | [Software Structure](13-software-structure-specification.md) | How is the codebase organized and governed? |

## 3. Product-specific supporting specifications

- [OSS selection matrix](../architecture/oss-selection-matrix.md)
- [Cobit Discover marketplace](../marketplace/cobit-discover-specification.md)
- [Normative publisher listing manifest v1.0.0](../marketplace/schemas/cobit-listing-manifest-v1.schema.json)
- [Community platform](../community/community-platform-specification.md)
- [News and updates](../news/news-and-updates-specification.md)
- [Language and proof-tool baseline](../architecture/language-and-proof-baseline.md)
- [AI Model Hub](../ai/model-hub-specification.md)
- [AI Model Hub application](../../apps/model-hub/README.md)
- [AI Model Hub architecture decision (ADR-0005)](../decisions/ADR-0005-ai-model-hub.md)
- [AI coding-agent integration](../ai/coding-agent-integration.md)
- [Security toolchain](../security/security-tooling.md)
- [Dafny assurance plan](../verification/dafny-assurance-plan.md)
- [Development roadmap](../roadmap/phase-plan.md)
- [Official reference index](../references/official-documentation.md)

## 4. Product boundary

Cobit uses Forgejo as the proposed Git forge engine. It does not initially reimplement Git transport, repository object storage, pull-request algorithms, issue tracking, CI execution or package registry protocols. Cobit will integrate the selected OSS systems through documented APIs and events.

Cobit-owned differentiating work includes a friendly product portal and first-run onboarding; Cobit Discover; user-created communities and communication; platform and application/project News; curated starter-project journeys; integration adapters and unified activity views; AI coding-agent integration and Cobit-specific approval/context policy; and product-level UX.

## 5. Normative language and status

- MUST / MUST NOT: mandatory for an approved specification.
- SHOULD / SHOULD NOT: recommended; deviations need a recorded rationale where risk or interoperability is affected.
- MAY: optional.
- Draft: being authored.
- Proposed: ready for maintainer review.
- Approved: accepted baseline.
- Superseded: replaced by a later baseline.

## 6. Traceability

Significant requirements use stable identifiers. The intended trace is:

requirement → architecture component → interface/module → implementation → test or Dafny proof → release evidence.

A successful proof of an abstract model is not automatically proof of a deployed service. Model assumptions and implementation refinement evidence must be explicit.

## 7. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.2.0 | 2026-12-30 | Project maintainer | Add Community, News and language/proof supporting specifications | Proposed |
| 0.1.0 | 2026-12-30 | Project maintainer | Initial Cobit specification catalogue | Proposed |