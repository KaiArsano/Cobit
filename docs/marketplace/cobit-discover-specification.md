# Cobit Discover — Software Marketplace Specification

| Field | Value |
|---|---|
| Document ID | COBIT-DISCOVER-001 |
| Version | 0.4.0 |
| Status | Proposed |
| Product role | Core differentiator upon approval |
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
- AI models: model repositories, model cards, immutable revisions, model-weight files and provider-hosted downloads; the initial provider is Hugging Face.
- Workflows: reusable CI pipelines and project automation recipes.
- Learning kits: guided projects, tutorials and exercises that lead to an actual repository.

### 2.1 Category-specific metadata

The common listing fields are shared, but the following category metadata is mandatory where the category applies. The normative publisher-manifest contract is [Cobit Listing Manifest v1.0.0](schemas/cobit-listing-manifest-v1.schema.json). Automatically imported, unclaimed source listings are not publisher manifests and must be labelled separately.

| Listing type | Category-specific required metadata | Values that must not be inferred |
|---|---|---|
| Application | Delivery type (web, desktop, mobile or self-hosted) and at least one documented use/distribution route | Supported OS/architecture or installer status without publisher or reviewed evidence |
| Starter project | Immutable template source and repository-relative template path | Framework/runtime compatibility not declared by the template |
| Developer tool | At least one distribution channel or documented source-build route | Installability or platform support based only on a repository language |
| Integration | Declared capability/permission set and connection method | OAuth scopes or network access not explicitly declared |
| AI tool | Tool kind, declared capabilities and execution boundary | Trustworthiness or safety based on publisher identity alone |
| AI model | Provider, canonical model ID, immutable provider revision, task where supplied, file formats and gated-access state | Conventional application version, reuse licence or inference compatibility when upstream metadata does not establish it |
| Workflow | Workflow format, source path and requested permissions | Safe execution or runner compatibility based only on syntactic validity |
| Learning kit | Learning outcomes and prerequisites/audience | Guaranteed learning outcomes or compatibility with unspecified tools |

Fields that are inapplicable MUST be omitted or represented with an explicit `not_applicable` state where the UI needs to explain their absence. Missing upstream metadata MUST be represented as unknown/not provided, never guessed.
## 3. Main user journey

1. Visitor opens Discover.
2. Visitor chooses a goal in plain language (for example, "I want to build a website" or "I want to explore automation tools").
3. Discover shows appropriate items with skill level, expected result, requirements and clear descriptions.
4. Visitor opens a listing to inspect its publisher, source, licence, requirements, supported platforms, release and evidence. AI model listings additionally show model task, library, model revision, gating/access state, model size, file formats and upstream model-card link.
5. Visitor chooses a typed action: View source, Try demo, Use template, Install through a supported package channel, Connect integration or Deploy to an isolated environment.
6. Cobit explains the next steps and guides the user through the selected workflow.
7. After use, Cobit may offer a tutorial, documentation, issue tracker or contribution path.

## 4. Listing detail requirements

Each listing includes:
- name, category, summary and detailed description;

The common presentation model is supplemented by the category-specific contract in Section 2.1. A listing MUST NOT be forced to display application-only metadata such as installers or operating-system compatibility when those fields are meaningless for the category;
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
- clear limitations and known vulnerabilities where applicable;
- for AI models: model identifier, provider, immutable commit revision, task, supported library, file list, file sizes, available provider-supplied digests, gated-access state and format-specific loading warnings.

### 4.1 GitHub-backed automatic listings

Cobit MUST be able to create a useful Discover listing directly from a public GitHub repository without waiting for its maintainer to submit a Cobit form. A user can paste a repository URL or select a repository surfaced by Discover; Cobit resolves the public repository metadata and creates an automatically generated, unclaimed listing.

The listing MUST identify its origin prominently:
- application or project name and short description sourced from the repository metadata;
- category and language/topics derived from available repository metadata;
- GitHub star and fork counts, labelled explicitly as **GitHub stars** and **GitHub forks**, with a last-synced time; these are popularity signals, not Cobit ratings or security endorsements;
- upstream owner/organization and repository name, for example `Maintained on GitHub by @owner`;
- a direct link labelled **Open original GitHub repository**;
- source-data provenance, sync time and current release/tag/commit reference.

Cobit MUST NOT claim that the displayed repository owner personally wrote every line of code. Prefer wording such as "Upstream repository owner" or "Maintained on GitHub by"; distinguish a user account from an organization account. Automatically imported listings remain marked **Imported from GitHub — not submitted or reviewed by the upstream maintainer** until the repository owner completes a Cobit claim/verification process. Claiming a listing verifies control of the repository account only; it does not establish software safety or authorship of all contributions.

#### Icon and image selection

Use this order:
1. A project icon explicitly declared by a repository manifest or a maintainer-claimed Cobit listing.
2. A clearly identified project logo/icon in a conventional repository asset location, after type and content validation.
3. A neutral category icon when no reliable project image is available.

The GitHub account avatar MUST be shown only as the upstream owner/maintainer avatar, never silently relabelled as the application's logo. If it is used as a visual fallback, its caption must say **Repository owner avatar**. Images are untrusted remote content; sanitize or safely proxy supported formats, reject active content, and provide a neutral fallback.

#### Release and source-download action rules

Cobit reads published GitHub Releases and their uploaded assets. When a published release contains downloadable assets, the listing shows the upstream release version, release date, asset filename, platform/architecture when explicitly declared, file size and digest/signature information when available. Each asset action links directly to the GitHub-provided `browser_download_url`; Cobit does not silently mirror or re-host the binary.

The primary action is selected honestly:
- **Install** or **Download for [platform]** only when a release asset is identified as an installable package for that platform.
- **Download release asset** when an asset exists but its install semantics/platform are unknown.
- If there is no suitable release asset, show **Download source (.zip)** using GitHub's archive for a pinned release tag or commit. Explain that this is a source snapshot, not an installer, may require building, and does not include the Git history.
- Always retain **View releases** and **Open original repository** links where available.

A source archive is not an installable binary and must never be labelled simply "Install". A release asset must not be described as an installer unless the publisher's release metadata or a reviewed Cobit manifest declares its package type and supported platform. If GitHub has no published release, use a pinned default-branch commit for the source archive and visibly label it as source code.

#### Licence and trust presentation

Display the repository's detected licence and link to its licence file. If no licence is detected, show **No licence detected — reuse and redistribution permissions are not established by a licence in this repository**. A download link is not a grant of copyright permission. Cobit MUST NOT infer an open-source licence from public visibility.

The listing is a discovery wrapper around an upstream project. It MUST show the canonical owner/repository link immediately below the description or download controls and include a clear note: **Software is provided by its upstream maintainers; Cobit is an independent discovery interface and is not the publisher.** GitHub stars, release assets, metadata and Cobit's own reviews/evidence must remain separate data fields and visual signals.

## 4.2 Application/project page experience

A Discover listing represents a software project or application, and its detail view is the canonical application/project page. The page MUST provide a dedicated **News** section for updates about that specific application/project. The proposed primary areas are Overview, Releases, Repository, News, Community, Security and Contributors.

The News section MUST show project-scoped updates and distinguish verified maintainer announcements, source-derived release updates, security advisories, community contributions and attributed external items. It must have a stable project-specific URL and a follow/notification control. It is not merely a link to platform News. Platform News may feature a project post only when its distribution scope explicitly permits it; both views refer to the same canonical post.

When configured, the page may also display a **Community** section linking to a verified official project community. A community message is not automatically a News post, and a community link is not official until verified under the community specification.

## 4.3 AI Model Hub listing and download

AI model listings are a distinct Discover category, not ordinary application installers. The first provider integration is Hugging Face Hub. Model listings MUST show the upstream publisher and canonical model page, task/library metadata, licence when detected, gated-access state, repository revision and file formats. Missing licence information remains explicitly missing.

Users may download individual files from an immutable revision or copy a local Hugging Face CLI command pinned to that same revision for a complete model snapshot. Individual file downloads MUST redirect to the upstream provider; Cobit does not proxy or re-host large model weights in the first implementation. Download actions must identify the expected file size and available integrity metadata.

Safetensors files are highlighted, and common pickle-based weight formats receive a clear deserialization-risk warning. This is an explanatory signal, not a safety certification. Cobit never executes, deserializes or performs inference with downloaded model files in the first implementation. Gated models remain governed by upstream access requirements; Cobit does not collect users' provider tokens.

See [AI Model Hub specification](../ai/model-hub-specification.md) for the API, security, acceptance and implementation boundaries.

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

MVP: catalogue browsing, goal-based categories, on-demand automatic import of public GitHub repositories, source attribution, GitHub release/source download links, AI model search and metadata, revision-pinned Hugging Face file downloads, listing details, curated collections, optional publisher claims, manifest validation and repository-template creation.

Later: disposable previews, signed artifact distribution, integrations marketplace, app deployment, advanced trust scoring and community ratings. These depend on runner isolation, moderation staffing and artifact verification.

## 11. Verification and acceptance

Test novice discovery, listing schema attacks, publisher ownership, licence display, stale/withdrawn releases, digest mismatch, unsafe URL handling, sandbox containment, ranking transparency and successful template creation.

## 12. Related documents

- [Product](../software-specification/01-general-product-specification.md)
- [Requirements](../software-specification/02-functional-and-non-functional-requirements.md)
- [Data and Interface](../software-specification/06-data-and-interface-specification.md)
- [GitHub Catalogue Adapter](github-catalog-adapter.md)
- [Security](../software-specification/07-security-and-privacy-specification.md)
- [Community platform](../community/community-platform-specification.md)
- [News and updates](../news/news-and-updates-specification.md)
- [AI Model Hub](../ai/model-hub-specification.md)
- [Dafny assurance](../verification/dafny-assurance-plan.md)

## 13. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.4.0 | 2026-12-30 | Project maintainer | Add AI model listings and revision-pinned Hub downloads | Proposed |
| 0.3.0 | 2026-12-30 | Project maintainer | Specify application page News and verified community integration | Proposed |
| 0.2.0 | 2026-12-30 | Project maintainer | Add automatic GitHub-backed listings and upstream download attribution | Proposed |
| 0.1.0 | 2026-12-30 | Project maintainer | Initial Cobit Discover specification | Proposed |