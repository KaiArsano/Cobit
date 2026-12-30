# Cobit

**Cobit is an open-source developer platform that makes building, sharing and using software accessible to everyone.**

Cobit combines the collaborative capabilities of a modern Git forge with an approachable software-discovery experience. Experienced developers get repositories, Git workflows, code review, issues, CI and integrations. First-time users get a guided starting point and **Cobit Discover**, a Play Store-style catalogue for finding useful software, starter projects, developer tools and integrations.

## Product idea

- A Git collaboration platform built on mature open-source forge infrastructure.
- Repositories, branches, commits, pull requests, reviews, issues, releases, packages and project tracking.
- **Cobit Discover:** discover software and starter kits using plain-language descriptions, categories, screenshots, beginner guides and clear actions.
- AI-assisted coding through an adapter to an open-source agent such as OpenCode, with Kilo Code evaluated as an additional integration.
- Extensible integrations through documented APIs, webhooks, OAuth and MCP.
- Security scanning and software-supply-chain evidence integrated from established tools.
- Selected state machines and policy contracts formalized in Dafny.

## Foundational architecture decision

Cobit will not write its own Git implementation, forge engine, CI engine, coding-agent model, vulnerability scanner or package registry as its first approach. The proposed platform core is **Forgejo**, integrated through its documented interfaces. Cobit-owned engineering focuses on the product portal, onboarding, Discover marketplace, integration adapters, policy orchestration and differentiated workflows.

This is a specification-first project. A proposed integration is not considered implemented, secure or production-ready until compatibility, licensing, configuration, isolation and acceptance evidence have been reviewed.

## Start here

- [Software specification catalogue](docs/software-specification/README.md)
- [Architecture and OSS selection](docs/architecture/oss-selection-matrix.md)
- [Cobit Discover specification](docs/marketplace/cobit-discover-specification.md)
- [AI coding-agent integration](docs/ai/coding-agent-integration.md)
- [Security toolchain](docs/security/security-tooling.md)
- [Dafny assurance plan](docs/verification/dafny-assurance-plan.md)
- [Development roadmap](docs/roadmap/phase-plan.md)
- [Official references](docs/references/official-documentation.md)

## Status

**Specification baseline: Proposed. Implementation: not started.**

The specifications describe intended behaviour, recommended OSS dependencies and verification gates. They do not claim that Cobit currently operates as a Git hosting service or marketplace.

## Development policy

- Develop on feature branches and merge through pull requests.
- Keep the main branch protected.
- Link implementation changes to stable requirement IDs.
- Preserve upstream copyright, notices and licences.
- Pin dependency versions and record their provenance.
- Isolate CI jobs and untrusted code.
- Never describe a scanner result as proof that software is safe.
- Do not run unreviewed marketplace code on the host.
- Record major product and technology decisions as ADRs.

## Licence

The repository currently contains an Apache-2.0 licence. It applies to Cobit-authored material where legally applicable. Integrated upstream projects retain their respective licences, notices and distribution obligations.