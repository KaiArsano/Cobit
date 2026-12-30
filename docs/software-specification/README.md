# Cobit — Product and System Specification

**Document set:** 0.2  
**Status:** Draft; maintainer approval pending  
**Product:** Privacy-oriented, Git-compatible developer collaboration platform with Cobit Discover.

This directory is the normative product and system specification for Cobit. It describes the intended product, externally observable behaviour, constraints, security expectations, and acceptance conditions. It is not evidence that any capability has been implemented.

## Reading order

1. [Product vision and scope](01-product-vision.md)
2. [Functional requirements](02-functional-requirements.md)
3. [Architecture and component strategy](03-architecture.md)
4. [Security and trust model](04-security-and-trust.md)
5. [Dafny formalisation plan](05-formal-methods.md)
6. [Delivery roadmap and gates](06-roadmap.md)
7. [Domain model and terminology](07-domain-model.md)
8. [Quality attributes](08-quality-attributes.md)
9. [Use cases and acceptance scenarios](09-use-cases-and-acceptance.md)
10. [Open decisions and assumptions](10-open-decisions.md)

## Normative language

The terms **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT**, and **MAY** express requirement strength. A MUST requirement is mandatory for the scope in which it applies. A SHOULD requirement may be waived only when the reason and compensating measure are recorded. A MAY requirement is optional.

Requirement identifiers are stable. Do not reuse an identifier after retiring a requirement; mark it deprecated and explain the replacement.

## Specification authority

- Requirements describe observable outcomes, not a commitment to a particular framework or vendor.
- Architecture documents describe boundaries and constraints. Candidate products are not approved dependencies until an evaluation is recorded.
- Open decisions are explicit. An unresolved decision MUST NOT be converted into an undocumented implementation assumption.
- Security, privacy, accessibility, and user-control requirements apply across the product, not only to the feature that introduced them.
- A passing test, a merged document, or a Dafny proof does not by itself establish that the whole product is secure or production-ready.

## Requirement lifecycle

A requirement may be **Draft**, **Accepted**, **Deferred**, or **Retired**. Draft requirements are proposals for maintainer review. Accepted requirements become the baseline. Deferred requirements remain visible but are not part of the current delivery gate. Every accepted requirement must have a verification method in the acceptance or quality-attribute documents.

## Template alignment note

The project intends to follow the software-specification organisation in the maintainer's Spec repository. That source template could not be retrieved at the time this document set was expanded; exact template conformance is therefore **not yet verified**. The current files form a coherent modular specification, but their headings and required artefacts must be checked against the canonical template when it is accessible.

## Current baseline

No application implementation, production deployment, security certification, performance result, or completed Dafny proof is claimed by this specification. Product and architecture decisions that require maintainer approval are listed in [10 — Open decisions](10-open-decisions.md).
