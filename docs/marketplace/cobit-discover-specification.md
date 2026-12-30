# Cobit Discover — Software Marketplace Specification

| Field | Value |
|---|---|
| Document ID | COBIT-DISCOVER-001 |
| Version | 0.1.0 |
| Status | Proposed; core differentiator |
| Owner | Product and marketplace |
| Approver | Project maintainer |
| Scope | Discovery, publishing and guided use of applications and developer resources |

## 1. Purpose

Cobit Discover is the distinctive product feature: a Play Store-style catalogue that helps people discover and use software without first understanding repositories, branches, build systems or package registries.

A repository is a source-code container. A marketplace listing is a human-readable product experience. Cobit Discover connects the two without confusing them.

## 2. Listing types

- Applications: desktop, web or self-hostable software with a documented installation path.
- Starter projects: templates for websites, tools, APIs, bots, libraries and learning exercises.
- Developer tools: CLIs, editors, extensions, build tools and utilities.
- Integrations: OAuth apps, webhooks, plugins and service connectors.
- AI tools: coding agents, agent skills and MCP server integrations.
- Workflows: reusable CI pipelines and project automation recipes.
- Learning kits: guided projects, tutorials and exercises that lead to an actual repository.

## 3. Main user journey

1. Visitor opens Discover.
2. Visitor chooses a goal in plain language (for example, "I want to build a website" or "I want to explore automation tools").
3. Discover shows appropriate items with skill level, expected result, requirements and clear descriptions.
4. Visitor opens a listing to inspect its publisher, source, licence, requirements, supported platforms, release and evidence.
5. Visitor chooses a typed action: View source, Try demo, Use template, Install through a supported package channel, Connect integration or Deploy to an isolated environment.
6. Cobit explains the next steps and guides the user through the selected workflow.
7. After use, Cobit may offer a tutorial, documentation, issue tracker or contribution path.

## 4. Listing detail requirements

Each listing includes:
- name, category, summary and detailed description;
- intended user and skill level;
- images/screenshots, demo link or preview where available;
- publisher and ownership information;
- source repository and immutable release/tag/commit reference;
- licence and attribution;
- version, last release date and maintenance status;
- supported operating systems, architectures, runtimes and dependencies;
- install/try/use instructions and estimated prerequisites;
- requested permissions and external services;
- issues/support contact and release notes;
- SBOM, artifact digest, signature status and scan evidence when provided or generated;
- clear limitations and known vulnerabilities where applicable.

## 5. Listing actions

Actions depend on listing type:
- Starter project: create a new Cobit repository from a reviewed template.
- Application: open demo, view source or use a documented package/deployment route.
- Integration: start OAuth consent or show configuration steps.
- AI/MCP tool: review the publisher and capabilities, then enable through isolated integration controls.
- Learning kit: open a guided step-by-step workspace.
- Workflow: inspect YAML and permissions before adding to a repository.

A generic "Install" button must not imply arbitrary code can safely execute in Cobit's server. In the MVP, listings may be discoverable before managed execution exists.

## 6. Publisher workflow

Publishers create a listing from a repository and supply a manifest. Cobit validates schema, ownership, links, licence field, release reference and artefact digest. The listing enters Draft → Submitted → Review → Published, or Rejected/Needs Changes. Published entries may be Updated, Suspended or Withdrawn. All transitions are auditable.

Verified publisher status requires a documented ownership check. It does not certify that the software is safe. Cobit editorial featuring is separate from publisher verification and security evidence.

## 7. Unique beginner-oriented features

### Goal-based discovery
Ask what the person wants to accomplish, not what programming language they already know. A user can start with "make my first website" rather than needing to search by framework.

### Try-before-use
Where a safe preview exists, launch it in a disposable sandbox with no default access to user files, production secrets or the Cobit control plane.

### Guided project creation
A starter listing explains each step, creates the repository, opens the README and provides a next-step checklist. A user can switch to the raw Git view at any time.

### Collections and learning paths
Curated collections group useful software by task, skill level and workflow. Editorial curation must be distinguishable from popularity and sponsorship.

### Clear trust information
Show publisher, source, licence, provenance and scan evidence separately. Never use a single "safe" badge.

## 8. Ranking and monetization rules

Default ranking should prioritize relevance, maintenance, completeness, compatibility and user intent. No hidden pay-to-rank. If sponsored placements are ever added, label them prominently and keep them out of trust or security indicators.

Ratings and reviews require spam controls and moderation. Ranking must not punish a small new open-source project solely for having few downloads.

## 9. Security and privacy

- Listings and manifests are untrusted input.
- URLs and artifacts are checked for unsafe schemes, invalid redirects, oversized files and digest mismatch.
- Preview jobs are isolated and time-limited.
- Publisher-submitted scan results are displayed as publisher claims unless independently reproduced.
- Install/deploy actions show external permissions and data transfer.
- Withdrawal and compromised-publisher handling can disable new use and mark affected releases.
- User activity is not exposed to publishers beyond documented analytics and consent.

## 10. MVP versus later versions

MVP: catalogue browsing, goal-based categories, listing details, curated collections, publisher submissions, manifest validation and repository-template creation.

Later: disposable previews, signed artifact distribution, integrations marketplace, app deployment, advanced trust scoring and community ratings. These depend on runner isolation, moderation staffing and artifact verification.

## 11. Verification and acceptance

Test novice discovery, listing schema attacks, publisher ownership, licence display, stale/withdrawn releases, digest mismatch, unsafe URL handling, sandbox containment, ranking transparency and successful template creation.

## 12. Related documents

- [Product](../software-specification/01-general-product-specification.md)
- [Requirements](../software-specification/02-functional-and-non-functional-requirements.md)
- [Data and Interface](../software-specification/06-data-and-interface-specification.md)
- [Security](../software-specification/07-security-and-privacy-specification.md)
- [Dafny assurance](../verification/dafny-assurance-plan.md)

## 13. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial Cobit Discover specification | Proposed |