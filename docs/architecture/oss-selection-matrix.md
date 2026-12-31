# Open-Source Component Selection and Integration Matrix

| Field | Value |
|---|---|
| Document ID | COBIT-ARCH-OSS-001 |
| Version | 0.2.0 |
| Status | Proposed |
| Owner | Architecture authority |
| Updated | 2026-12-30 |

## 1. Selection principle

Cobit should integrate mature OSS projects for costly, specialized subsystems. The project still owns its product-level security, configuration, upgrade process, data flows, availability and user experience. OSS reuse is not a transfer of operational accountability.

Selection is based on capabilities, active maintenance, licence, APIs, deployment complexity, security posture, scalability, migration cost and replaceability. Do not select software on popularity alone.

## 2. Candidate matrix

| Domain | Preferred candidate | Alternative / fallback | Cobit-owned work |
|---|---|---|---|
| Git forge | Forgejo | Gitea; evaluate GitLab CE only if requirements justify it | Portal, guided UX, marketplace and integration policy |
| Community/chat | Matrix protocol with a Synapse/Element-compatible pilot candidate | Evaluate Zulip or another actively maintained self-hosted option if Matrix operational fit is poor | Cobit identity mapping, community discovery, permissions, moderation UX and integration adapter |
| Coding agent | OpenCode SDK/runtime | Kilo Code client/runtime integration | Workspace policy, adapter, review UX and session permission boundary |
| CI | Forgejo Actions first | Woodpecker CI or another external CI after evaluation | Safe runner provisioning, logs/status integration and policy |
| Database | PostgreSQL | Compatible relational database only after tests | Cobit-owned catalogue schema and migrations |
| Reverse proxy/TLS | Caddy | Nginx or Traefik | Deployment configuration and trusted proxy policy |
| Search | PostgreSQL FTS initially | Meilisearch/OpenSearch after benchmarks | Search UX and indexing rules |
| Static analysis | Semgrep Community Edition (CE) for an OSS baseline | Other maintained SAST tools; evaluate paid Semgrep Code separately if needed | Policy mapping, rules and findings display |
| Vulnerability scanning | Trivy and/or Grype | Other scanners with comparable coverage | Scan orchestration and evidence freshness |
| SBOM | Syft | Another SPDX/CycloneDX generator | Store SBOM by immutable artifact digest |
| Signing | Cosign/Sigstore | Organization-managed signing | Verify signatures and show provenance |
| Secret scanning | Select after maintenance evaluation | Trivy secret scanner, Gitleaks / alternatives | Run in CI and manage findings |
| Formal verification | Dafny | None for selected proof obligations without ADR | Models, proof obligations and traceability |

## 3. Forgejo versus Gitea

Forgejo is the preferred initial candidate because it provides a self-hosted Git forge architecture with a distinct community project. Its current versions are GPL-3.0-or-later. Gitea is a credible alternative and its documentation describes repository hosting, pull requests, Actions-compatible workflows, project boards and a broad package registry; it is MIT-licensed.

The decision is not that one is universally better. Cobit should choose based on API coverage, maintenance and governance, deployment compatibility, migration needs and licence implications. Forgejo must pass the initial integration spike before the baseline is frozen.

## 4. OpenCode versus Kilo Code

OpenCode is the preferred first integration candidate for a Cobit-owned AI adapter because its public project is MIT-licensed and it exposes desktop, terminal, SDK, plugin, MCP, agent and permission capabilities. Kilo Code is also a serious candidate: its current clients are MIT-licensed, and its platform offers IDE, desktop, CLI and cloud-agent experiences. Some hosted Gateway and cloud backend components are described as source-available rather than open source, so they must be assessed separately.

Cobit should not hard-code either agent into its core API. The integration contract must allow a second provider/agent adapter and allow AI features to be disabled entirely.

## 5. CI runner selection

Forgejo Actions is the first candidate for workflow execution. Its security documentation warns about arbitrary workflow execution and the need to understand runner registration and isolation. Cobit must use restricted, preferably ephemeral job environments for untrusted code. A long-lived shared runner with access to production data or secrets is prohibited.

## 6. Security scanner selection

Use multiple tools for distinct classes of evidence:
- Semgrep Community Edition (CE): an open-source static-analysis baseline with configurable rules. Its scope and language support must be tested against Cobit's needs.
- Trivy: vulnerability, configuration, secret and image/filesystem scanning where supported.
- Grype: vulnerability analysis of image/filesystem packages and SBOMs.
- Syft: SBOM generation.
- Cosign: artifact signing and verification.
- A maintained secret scanner chosen after an explicit maintenance review.

Do not equate Semgrep CE with every capability advertised for the commercial Semgrep Code product. Some advanced cross-file and data-flow analysis is product-specific; verify licence and feature availability before making it a release gate. Gitleaks is still useful as a candidate, but its current project notice says it is feature-complete and will receive security fixes rather than new features. Therefore it must not be the only long-term secret-scanning dependency without a maintenance-risk review.

## 7. Licence policy

Maintain a dependency inventory with SPDX identifiers, pinned versions, direct/transitive status, modifications, distribution mode, notices and obligations. Forgejo GPL-3.0-or-later obligations must be reviewed before Cobit distributes a modified Forgejo build. MIT and Apache-2.0 components still require licence notices and other applicable conditions. Semgrep CE and any commercial Semgrep components must be evaluated separately. A legal review is required before commercial distribution or hosted-service terms are finalized.

## 8. Community/chat integration candidate

Matrix is the preferred candidate for the first community integration spike, not yet a frozen production dependency. Its model provides Spaces that group Rooms, public/private join rules and room-level permissions, which map naturally to Cobit communities and channels. The project must validate the selected homeserver and client combination, moderation tooling, account/identity mapping, retention, operational load and user experience before adoption. Matrix federation creates additional data-sharing and moderation responsibilities; keep it disabled or allowlisted for the initial hosted pilot unless a reviewed decision explicitly enables it.

Cobit must integrate through a replaceable adapter and must not fork or reimplement the Matrix protocol. The chat service remains authoritative for message history; Cobit remains authoritative for its platform community catalogue and its own membership/product policy. Voice/video is not an MVP dependency.

## 9. Acceptance gates for every OSS component

1. Feature fit and documented API check.
2. Maintenance and security response check.
3. Licence and redistribution check.
4. Data-flow and permissions review.
5. Sandbox/isolation review where executable workloads exist.
6. Upgrade and backup/restore test.
7. Replacement and migration plan.
8. Maintainer approval recorded in an ADR.

## 10. Related documents

- [Architecture specification](../software-specification/04-architecture-and-system-design-specification.md)
- [Technical specification](../software-specification/05-technical-specification.md)
- [Community platform specification](../community/community-platform-specification.md)
- [Security tooling](../security/security-tooling.md)
- [AI coding-agent integration](../ai/coding-agent-integration.md)

## 11. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.2.0 | 2026-12-30 | Project maintainer | Add Matrix community integration candidate and evaluation gate | Proposed |
| 0.1.1 | 2026-12-30 | Project maintainer | Distinguish Semgrep CE from commercial Semgrep Code capabilities | Proposed |
| 0.1.0 | 2026-12-30 | Project maintainer | Initial OSS selection matrix | Proposed |