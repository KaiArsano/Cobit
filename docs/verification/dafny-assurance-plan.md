# Dafny Formal Assurance Plan

| Field | Value |
|---|---|
| Document ID | COBIT-FORMAL-001 |
| Version | 0.3.0 |
| Status | Proposed |
| Owner | Formal methods and component owners |
| Scope | Selected Cobit-owned authorization, workflow, marketplace, community and News policies |

## 1. Purpose

Formalize critical Cobit-owned logic that benefits from explicit invariants and state-machine reasoning. Dafny is an assurance tool, not a replacement for Forgejo, runtime testing, security engineering or full-system verification.

## 2. Initial proof targets

### A. Access-control policy
Model principals, organizations, repositories, roles and capabilities. Prove that unauthorized principals cannot read/write a protected resource under the model's assumptions; role changes and revocation invalidate prohibited access.

### B. Marketplace publication lifecycle
Model Draft, Submitted, InReview, Published, Suspended, Rejected and Withdrawn. Prove that only an authorized publisher/reviewer can perform transitions; a withdrawn or suspended listing cannot be newly installed/deployed; publication requires all mandatory metadata checks.

### C. AI action approval
Model request, preview, approval, expiry, consumption, cancellation and denial. Prove approval binds to exact action parameters and cannot be replayed or widened.

### D. Webhook processing
Model event identity, replay, duplicate delivery and applied state. Prove idempotent processing at the abstract event-store boundary.

### E. Runner capability policy
Model job class, trust tier, worker identity, available secrets and resource scopes. Prove an untrusted job cannot receive production-secret capabilities in the abstract policy model.

### F. Community authorization and moderation
Model community ownership, scoped roles, membership, channel visibility, moderation authority and removal/revocation. Prove that community roles cannot grant repository or organization privileges, that a moderator cannot act outside the assigned community scope, and that a removed member cannot pass a subsequent authorization check under the model.

### G. News publication and feed scope
Model platform and application/project scopes, publisher authority, publication state, visibility and feed distribution. Prove that only authorized publishers can create official posts, that an unclaimed imported project cannot issue a verified-maintainer announcement, and that private project News cannot be disclosed through a platform-wide feed under the modeled access rules.

### H. Model download policy
Model a model-file request as a tuple of provider, model identifier, immutable revision, relative path and download action. For the Hugging Face Git-backed provider, require an exactly 40-character hexadecimal commit SHA; model file SHA-256 digests are separate content-integrity values and are not valid revisions. Prove that invalid identifiers, mutable branch names, malformed revision lengths and traversal paths are rejected, and that an accepted request cannot widen its provider origin or revision. The implementation must still test actual URL construction, redirects and provider responses.

## 3. Proof obligations and evidence

Each model must state stable requirement ID; state variables and transition functions; preconditions, postconditions and invariants; explicit environmental assumptions; adversarial/invalid transitions; Dafny version and verification command; and mapping to executable implementation and integration tests.

## 4. Model-to-code boundary

A Dafny proof proves the modeled property under the modeled assumptions. It does not prove Forgejo, the browser, database, network, container runtime, OpenCode, a scanner or an implementation automatically conforms. Cobit must establish a reviewed refinement/contract mapping, test the actual integration and state exactly what remains outside the proof.

## 5. Proposed repository structure

~~~text
dafny/
├── access-control/
├── marketplace/
├── community-policy/
├── news-publication/
├── agent-approval/
├── webhook-idempotency/
└── runner-policy/
~~~

## 6. CI

Pin the Dafny toolchain and run verification on every relevant change. Proof failures block acceptance of the affected policy module. Avoid unchecked assumptions and disabled verification; every assumption must be reviewed.

## 7. Acceptance

A proof is accepted only after successful verification, independent inspection of the model and assumptions, link to requirement IDs, and a documented implementation correspondence plus runtime tests. Community and News proofs must additionally be checked against the provider adapter's real role synchronization, private-feed filtering, cache behavior and notification delivery paths.

## 8. Related specifications

- [Functional requirements](../software-specification/02-functional-and-non-functional-requirements.md)
- [Security and privacy](../software-specification/07-security-and-privacy-specification.md)
- [Community platform](../community/community-platform-specification.md)
- [News and updates](../news/news-and-updates-specification.md)
- [Language and proof-tool baseline](../architecture/language-and-proof-baseline.md)
- [AI Model Hub](../ai/model-hub-specification.md)

## 9. References

- https://dafny.org/dafny/
- https://dafny.org/dafny/DafnyRef/DafnyRef

## 10. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.3.0 | 2026-12-30 | Project maintainer | Add immutable model-download policy proof target | Proposed |
| 0.2.0 | 2026-12-30 | Project maintainer | Add community authorization and News publication proof targets | Proposed |
| 0.1.0 | 2026-12-30 | Project maintainer | Initial Dafny assurance plan | Proposed |