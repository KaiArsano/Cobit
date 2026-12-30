# 6. Delivery roadmap and acceptance

## Stage 0 — Specification and decisions
Review this specification against the requested Spec template; approve scope, deployment model, threat model, licence policy, and architecture decisions. Build a component evaluation matrix with tested versions and evidence.
**Exit:** maintainer-approved requirements and tracked unresolved questions.

## Stage 1 — Minimal Git platform
Select and deploy a proven Git hosting foundation; establish authentication, private/public repositories, Git operations, browsing, audit foundations, CI, and default-branch protection.
**Exit:** private-access tests pass, Git interoperability verified, backup/restore demonstrated.

## Stage 2 — Collaboration
Implement issues, pull requests, reviews, branch policies, notifications, and APIs/webhooks.
**Exit:** permissions and merge-policy tests pass; checks bind to exact commit SHAs.

## Stage 3 — Cobit Discover MVP
Build catalogue, listing schema, search/categories, publisher identity, permission disclosure, and install/disable flow. Begin with templates and declarative integrations; defer arbitrary executable extensions.
**Exit:** beginner usability, consent, uninstall, revocation, and provenance tests pass.

## Stage 4 — Automation and security integrations
Add isolated runners, CI status, SAST, secret/dependency/container scanning, signed artifacts, and security reporting.
**Exit:** runner isolation and secret-exposure tests pass; scanner scope/limits documented.

## Stage 5 — AI assistant
Prototype OpenCode and Kilo Code against adapter requirements; integrate selected approach behind opt-in policy and provider disclosure.
**Exit:** data-flow review, permission controls, secret isolation, consent, and reviewable diffs.

## Stage 6 — Dafny assurance
Formalise and verify priority state machines and connect proof obligations to conformance tests.
**Exit:** reproducible proofs, documented assumptions, and requirement-linked tests.

## Release gate
A stage is complete only when requirements, tests, operational documentation, known limitations, and review evidence are recorded. A merged document or passing build alone does not establish product readiness.
