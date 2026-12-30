# 1. Product vision and scope

## Vision
Cobit is a privacy-oriented, Git-compatible software collaboration platform. It aims to provide repository hosting and collaboration workflows developers expect while lowering the learning barrier for people new to development.

Cobit has two experiences:
1. **Developer workspace:** repositories, source browsing, Git operations, issues, pull requests, reviews, CI/CD integrations, releases, packages, documentation, identity, and APIs.
2. **Cobit Discover:** an app-store-style catalogue that helps users discover, understand, enable, and manage developer tools, integrations, templates, workflows, and beginner-friendly project experiences.

## Target audiences
First-time learners; individual developers and maintainers; teams; administrators; and integration publishers.

## Goals
- Git-compatible repository hosting and collaboration.
- Guided onboarding from an idea to a first project and contribution.
- A catalogue of tools and integrations with transparent permissions.
- Privacy-preserving defaults and transparent data handling.
- Optional AI assistance without training a proprietary model.
- Auditable security controls and a self-hostable path.

## Non-goals for the initial release
- Reimplementing Git.
- Training a foundation model.
- Claiming scanners guarantee security.
- Running arbitrary marketplace code with unrestricted host access.
- Implementing every GitHub feature before validating core journeys.
- Claiming full GitHub API compatibility without an endpoint-level contract.

## Distinctive feature: Cobit Discover
A new user can choose a goal such as “make a website,” “learn Python,” or “contribute to an open-source project.” Cobit Discover then offers a guided path with templates, starter repositories, development environments, explanations, and tools.

Each listing MUST disclose its purpose, audience, prerequisites, type, permissions, data access, publisher, source, version, compatibility, licence, maintenance signals, trust evidence, installation, update, disable, and removal instructions.

Trust labels MUST identify the exact checks performed, date, and scope. Popularity or one automated scan MUST NOT be presented as proof that software is safe.

## Core journeys
- **Beginner:** Discover → choose a goal → understand concepts → create from a reviewed template → make a change → open a pull request.
- **Developer:** create/import repository → clone/push → branch → commit → pull request → checks → review → merge → release.
- **Publisher:** register → submit manifest/source → policy checks → publish version → receive reports → update/deprecate.
- **Administrator:** deploy → configure identity/storage/runners → set policies → approve integrations → inspect audit events → restore backups.
