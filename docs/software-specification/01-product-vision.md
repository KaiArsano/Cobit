# 1. Product vision, purpose, and scope

## 1.1 Product statement

Cobit is intended to be a privacy-oriented, Git-compatible platform for creating, hosting, reviewing, and maintaining software projects. It combines familiar repository collaboration with **Cobit Discover**, a guided catalogue that helps people find, understand, and adopt developer tools, integrations, templates, workflows, and starter environments.

Cobit is not intended to reimplement Git. It should reuse mature components for capabilities where a proven implementation offers a safer and more maintainable foundation, while preserving a coherent Cobit user experience and clear ownership of security, privacy, and policy decisions.

## 1.2 Problem

People encounter fragmented developer workflows: repositories, issue tracking, code review, CI, security tools, learning resources, and AI assistants are often discovered and configured separately. Existing developer platforms can also be difficult for newcomers to navigate because they expose advanced concepts without enough context.

Cobit addresses this by bringing core project collaboration and guided discovery into one understandable experience, while making permissions, data flows, and trust evidence visible to the user.

## 1.3 Intended users

| User class | Primary need | Important constraints |
|---|---|---|
| New developer or learner | Find a useful starting point and understand each step | Plain language, safe defaults, reversible actions |
| Individual developer | Host and maintain projects with familiar Git workflows | Git interoperability, portability, predictable access |
| Contributor | Find work, propose changes, receive review | Clear contribution workflow and status |
| Maintainer | Control repository changes and project governance | Fine-grained policy, auditability, reliable reviews |
| Organisation administrator | Manage members, teams, projects, and integrations | Least privilege, policy visibility, export and recovery |
| Discover publisher | Publish and maintain a tool or template listing | Provenance, versioning, permission disclosure |
| Self-hosting operator | Deploy and operate a Cobit instance | Documented dependencies, backups, upgrades, and isolation |
| Security reviewer | Assess risk and evidence | Traceable controls, scoped findings, reproducible evidence |

## 1.4 Product goals

1. Provide reliable Git-compatible repository workflows without inventing a new version-control protocol.
2. Make collaboration understandable and enforceable: issues, reviews, branch policy, checks, and merge controls.
3. Make Cobit Discover useful to beginners without hiding the power or risk of the tools it lists.
4. Give users meaningful control over their code, account data, integrations, AI context, and credentials.
5. Reuse mature open-source systems where doing so reduces risk, while retaining replaceable boundaries and migration paths.
6. Establish a testable security model and formally specify selected high-assurance state transitions in Dafny.
7. Support a documented self-hosting path as a product objective; the precise deployment and tenancy model remains an open decision.

## 1.5 Product boundaries

### In scope for the product direction

- Git repository creation, import, clone, fetch, push, browsing, and repository administration.
- Accounts, organisations, teams, roles, permissions, and access tokens.
- Issues, pull requests, reviews, protected branches, checks, and releases.
- Cobit Discover catalogue, listing manifests, publisher identity, version history, permissions, installation or enablement, updates, disablement, and revocation.
- Optional AI assistance through provider-neutral integrations with explicit context disclosure and user approval.
- CI and automation integrations using isolated execution environments.
- Versioned APIs, signed webhooks, audit records, data export, deletion, and recovery.
- Beginner-oriented explanations, accessible interaction, and guided project journeys.

### Explicit non-goals for the initial product

- Reimplementing Git object storage or inventing a replacement for Git's distributed workflow.
- Training or operating a general-purpose foundation model as a prerequisite for Cobit.
- Automatically executing arbitrary community code with unrestricted access to the Cobit control plane or host.
- Treating a marketplace listing, popularity score, antivirus product, scan result, or AI assistant as a security guarantee.
- Claiming complete compatibility with another forge's APIs without an endpoint-by-endpoint compatibility contract.
- Shipping every feature of a mature forge before validating the core repository and collaboration journeys.
- Silently sending private source code, prompts, credentials, or personal data to an external provider.

## 1.6 Product principles

**Privacy is a product property.** The product must disclose what data it collects, why it is needed, where it goes, who can access it, and how long it is retained.

**User control is explicit.** Users must be able to inspect, approve, revoke, export, and remove integrations and applicable personal data through documented workflows.

**Git remains interoperable.** Users should not need a proprietary client or proprietary repository format for ordinary Git operations.

**Discovery is not execution.** Discover helps users understand and select tools. Listing or installing an item must not silently grant it access to repositories, credentials, or execution environments.

**Trust claims are scoped.** A trust indicator must say what was checked, by whom or which tool, when, and against which version and scope.

**AI remains optional.** Core repository and collaboration workflows must remain usable when AI is disabled or unavailable.

**Reversibility matters.** Destructive actions require confirmation and a recovery or export path where technically possible.

## 1.7 Desired user outcomes

- A newcomer can choose a learning or project goal, understand the prerequisites, and create a starter project without needing to understand every underlying tool first.
- A developer can use standard Git clients to work with a Cobit repository.
- A maintainer can determine why a proposed change is or is not eligible to merge.
- A user can see exactly what a Discover integration may access before enabling it.
- A user can use AI assistance without losing control over which repository context is shared or which changes are applied.
- An operator can understand the system's data stores, trust boundaries, backup requirements, and external dependencies.

## 1.8 Assumptions and constraints

- Git compatibility is a core requirement, not an optional future enhancement.
- A mature Git hosting foundation is preferred over building a new Git server from scratch.
- Open-source reuse is preferred when licence, maintenance, security, privacy, extension, and operational requirements are satisfied.
- Dafny is the intended language for selected formal models and proofs; it is not a replacement for integration testing or security engineering.
- Hosted versus self-hosted service boundaries, tenancy, supported clients, and commercial model are not yet settled. See [10 — Open decisions](10-open-decisions.md).
