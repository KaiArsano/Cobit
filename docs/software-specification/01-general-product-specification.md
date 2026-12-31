# General Product Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-01 |
| Version | 0.3.0 |
| Status | Proposed |
| Owner | Product authority / project maintainer |
| Approver | Project maintainer |
| Scope | Cobit product and initial release |

## 1. Purpose

Cobit is a unified software ecosystem platform. It combines Git-based collaboration, software discovery, application/project pages, user-created communities, platform and project news, and integrated AI-assisted development. It should serve experienced developers without making first-time users learn the full vocabulary of Git before they can benefit from the platform.

## 2. Scope

Cobit combines a proven open-source forge engine with a Cobit-owned portal and software marketplace.

In scope:
- public and private repositories, Git clone/push, branches, commits, tags and releases;
- pull requests, code review, issue tracking, milestones and project boards through the selected forge;
- CI workflows, build artifacts, packages and webhooks through supported integrations;
- user accounts, organizations, permissions, SSH keys, tokens and authentication integrations;
- search and discovery of repositories, applications, starter projects, tools and integrations;
- Cobit Discover with beginner guides, curated collections and clear next steps;
- user-created communities with channels, membership, roles and moderation;
- a platform-wide News feed and an application/project-specific News section on each project page;
- AI model discovery, metadata inspection and user-directed model downloads through external model hubs, beginning with Hugging Face;
- AI coding assistance using an integrated open-source agent;
- security scanning and supply-chain metadata using established tools;
- API, OAuth application, plugin and MCP integration points.

Out of scope for the initial release:
- writing a new Git protocol implementation or Git object database;
- building a new general-purpose CI runner from scratch;
- training or hosting a proprietary foundation model;
- executing or providing inference for downloaded third-party model weights in the initial Model Hub slice;
- claiming that an external antivirus product can secure the hosted forge;
- automatically running every submitted marketplace project;
- guaranteeing compatibility with every GitHub-specific feature or Actions workflow.

## 3. Definitions

| Term | Definition |
|---|---|
| Forge | A hosted service for Git repositories and software collaboration |
| Listing | A catalog entry in Cobit Discover |
| Starter kit | A template or guided project intended to help someone begin |
| Publisher | An account or organization responsible for a listing |
| Verified publisher | A publisher whose identity or organization ownership has been checked under a documented process |
| Featured | A Cobit editorial or community selection, not a security certification |
| Sandbox | An isolated environment used to inspect or try software without giving it unrestricted host access |
| Community | A user- or organization-created space in Cobit with members, roles and channels |
| Channel | A named communication area within a community; text channels are the first-release baseline |
| Platform News | News and announcements whose scope is Cobit as a whole |
| Application News | News entries associated with one application or project and shown on its page |

## 4. Product goals

COBIT-PROD-001: A developer must be able to create or import a repository and use standard Git workflows.

COBIT-PROD-002: A first-time visitor must be able to find an appropriate starter project without understanding Git internals.

COBIT-PROD-003: A user must be able to inspect a marketplace listing's purpose, publisher, source, licence, requirements and next action before using it.

COBIT-PROD-004: Experienced developers must retain access to normal Git workflows and advanced settings; novice-friendly guidance must not remove developer control.

COBIT-PROD-005: Operators must be able to deploy and maintain Cobit using documented, replaceable OSS dependencies.

COBIT-PROD-006: Security findings and provenance evidence must be visible with their scope and freshness; no scan badge may imply absolute safety.

COBIT-PROD-007: Selected access-control, approval and publication policies must have machine-checked Dafny models.

COBIT-PROD-008: A user must be able to create, discover, join and moderate communities independently of contributing code to a repository.

COBIT-PROD-009: Cobit must provide both a platform-wide News feed and a dedicated News section on each application/project page. News scope, author identity and source provenance must be visible.

COBIT-PROD-010: A user must be able to discover public AI models, inspect their upstream metadata and download selected files at an immutable revision without Cobit executing or hosting the model files.

## 5. Success measures

Initial targets are proposed for later validation: a first-time user can complete a guided starter-project flow without external assistance; a listing page explains what the item does and what happens after each primary action; a repository can be created, cloned, changed and reviewed end-to-end; marketplace publication and removal are auditable; no untrusted workflow executes on a persistent shared runner; core journeys remain usable when optional AI or search services are unavailable.

## 6. Users and personas

- First-time explorer: wants to find useful software or try a project, not learn Git first.
- Student or learner: needs a guided path, starter code and understandable explanations.
- Individual developer: needs repositories, reviews, issues, releases and CI.
- Maintainer: manages contributors, project health, releases and security findings.
- Organization administrator: manages members, access, policies and audit history.
- Marketplace publisher: publishes an application, tool, template or integration with clear metadata.
- Cobit operator: deploys, monitors, updates and recovers the platform.

## 7. Verification and acceptance

Product acceptance requires the thirteen specification areas to be reviewed, the MVP boundary approved, the Discover listing model reviewed with novice users, and all product goals mapped to implementation and test evidence.

## 8. Dependencies and related documents

See [Architecture](04-architecture-and-system-design-specification.md), [Requirements](02-functional-and-non-functional-requirements.md), [Cobit Discover](../marketplace/cobit-discover-specification.md), [Community Platform](../community/community-platform-specification.md), [News and Updates](../news/news-and-updates-specification.md) and [Roadmap](../roadmap/phase-plan.md).

## 9. Open questions

- Public hosted service, self-hosted distribution, or both at launch?
- Which marketplace listing types are in the first MVP?
- What is the first target deployment scale and operating budget?
- What is the final Cobit brand and design system?

## 10. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.3.0 | 2026-12-30 | Project maintainer | Add AI Model Hub discovery and revision-pinned downloads | Proposed |
| 0.2.0 | 2026-12-30 | Project maintainer | Expand product scope to communities and platform/application news | Proposed |
| 0.1.0 | 2026-12-30 | Project maintainer | Initial product specification | Proposed |