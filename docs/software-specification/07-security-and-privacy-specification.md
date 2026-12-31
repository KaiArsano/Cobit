# Security and Privacy Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-07 |
| Version | 0.4.0 |
| Status | Proposed |
| Normative force | Mandatory upon approval |
| Owner | Security authority / project maintainer |
| Approver | Project maintainer |
| Scope | Cobit services, forge, marketplace, CI, integrations, AI and data |

## 1. Purpose

Define baseline security and privacy responsibilities for a hosted source-code platform. Security products may be integrated, but no third-party endpoint antivirus can replace controls in the Cobit server and deployment.

## 2. Scope and non-goals

Cobit will reuse mature security tools for scanning, signing and evidence generation. Cobit must still implement and operate authentication, authorization, tenant isolation, secure configuration, patching, rate limiting, backup, recovery, audit and safe execution boundaries.

Avast or another desktop antivirus may protect an endpoint device. It does not secure Cobit's Git server, database, CI runners, marketplace publication, secrets, API authorization or hosted application supply chain. It is not a substitute for platform security.

## 3. Mandatory requirements

- COBIT-SEC-001: All network traffic carrying credentials or private data MUST use TLS.
- COBIT-SEC-002: Authentication MUST support secure credential handling and MFA options through the chosen identity/forge ecosystem.
- COBIT-SEC-003: Every object access MUST enforce user, organization, repository and tenant permissions server-side.
- COBIT-SEC-004: Service credentials MUST be scoped, stored outside source control and rotated/revoked.
- COBIT-SEC-005: CI runners MUST isolate untrusted jobs from persistent services, secrets and other tenants.
- COBIT-SEC-006: Marketplace code MUST be treated as untrusted; no listing may execute inside Cobit's web/API process.
- COBIT-SEC-007: AI agents MUST not receive forge administrator credentials or unrestricted host access.
- COBIT-SEC-008: Privileged or externally visible agent actions MUST require user approval bound to the exact action and target.
- COBIT-SEC-009: Security findings MUST include scanner identity/version, subject digest, timestamp and result scope.
- COBIT-SEC-010: Cobit MUST publish a vulnerability reporting and response process.
- COBIT-SEC-011: Backups MUST be encrypted, access-controlled and restore-tested.
- COBIT-SEC-012: Audit records MUST be tamper-evident to the extent practical and must not log secrets or private source contents unnecessarily.
- COBIT-SEC-013: Untrusted webhooks and uploaded manifests MUST be validated, size-limited and replay-resistant.
- COBIT-SEC-014: Community creation, membership changes, channel access and moderation actions MUST be authorization-checked server-side and recorded in an auditable form.
- COBIT-SEC-015: Community content MUST support reporting, moderation, blocking or equivalent protective controls, rate limits and abuse handling; moderator powers MUST be scoped to the relevant community.
- COBIT-SEC-016: Platform News and Application News MUST preserve source, author, scope and publication provenance. Imported or community-authored content MUST NOT be represented as an official maintainer announcement without verification.
- COBIT-SEC-017: Chat-provider credentials and administrative APIs MUST remain server-side; user-facing clients receive only the minimum capabilities required for their session.
- COBIT-SEC-018: Model downloads MUST be pinned to an immutable revision and a validated repository-relative path; provider destinations MUST be constructed from an approved fixed origin.
- COBIT-SEC-019: Cobit MUST NOT execute, deserialize, unpack or run downloaded model files in its portal/API process. Pickle-based formats MUST carry a clear loading-risk warning.
- COBIT-SEC-020: The Model Hub MUST disclose upstream licence and gated-access status; it MUST NOT treat public visibility as reuse permission or collect provider access tokens in the initial implementation.

## 4. Security tool integration

The project may integrate:
- Trivy for vulnerability, configuration and other supported scans;
- Semgrep for static analysis;
- Syft for software bill of materials generation;
- Grype for vulnerability analysis of SBOMs/images;
- Cosign/Sigstore for artifact signature and verification workflows;
- a maintained secret scanner selected after a maintenance and false-positive evaluation;
- Renovate or an equivalent dependency update service.

These tools provide evidence for specific classes of problems. A clean scan does not prove software is safe, and scanners do not replace isolation or access control. Tool selection, licences, versions, false-positive handling and maintenance health must be rechecked before production adoption.

## 5. Marketplace trust semantics

Cobit MUST distinguish:
- publisher identity verified;
- source repository linked;
- licence declared and checked;
- artifact digest captured;
- signature verified;
- automated scans completed;
- independently reviewed;
- featured by Cobit editorial curation.

None of these labels means "guaranteed safe". A publisher's own claims must not be presented as an independent Cobit verification.

## 6. GitHub-originated listing and download safety

- Public repository metadata is untrusted external input. Render descriptions, README excerpts and release notes as sanitized text/Markdown; do not execute embedded HTML, scripts or remote code.
- Only accept canonical GitHub repository URLs for automatic import. Normalize URLs and bind a listing to the immutable upstream repository ID.
- Use GitHub API responses as the source of metadata and download targets. Do not follow arbitrary URLs found in README files or manifests from the Cobit server.
- Release assets remain upstream downloads. Validate the link destination and redirect behavior, display filename/size/type and available digest/signature status, and never execute a downloaded file in the Cobit web/API process.
- A GitHub release or archive download is not a security certification. Scan evidence must identify the exact source commit or artifact digest and must not be generalized to other versions.
- No detected licence MUST be shown as an explicit warning; public visibility is not equivalent to permission to reuse or redistribute.
- Respect GitHub API rate limits, conditional requests, cache validators and retry/backoff headers. Do not distribute or share API tokens to bypass limits.
- Provide report/correction and upstream-owner claim paths for automatically generated listings; record takedown/withdrawal decisions and invalidate stale metadata.

## 7. AI Model Hub security

Model names, model cards, tags, revisions, file paths, metadata, digests and file-tree results are untrusted provider data. Fetch provider metadata only from an approved fixed HTTPS origin. Never use a browser-supplied arbitrary URL as a server-side fetch target.

File listing and download requests MUST use an immutable commit revision and validate the model identifier and every repository-relative path segment. Reject absolute paths, traversal segments, backslashes, control characters and malformed revisions. Construct download destinations only on the approved provider origin. Large model binaries should be downloaded directly by the user's browser or local official CLI; Cobit must not proxy or re-host them in the MVP.

Prefer Safetensors where available, but do not present file format as a blanket safety certification. Common pickle-based model formats must be visibly identified because deserialization in some ML tooling can execute code. Cobit does not import, deserialize, execute, unpack, convert or run model files in the first slice.

Missing licence metadata must be shown as missing, not interpreted as open source. Gated models remain subject to upstream publisher access requirements. Do not collect or store Hugging Face access tokens; users authenticate to the provider on their own device when required. Upstream digest fields must be labelled as provider-supplied unless Cobit independently downloads and verifies the corresponding bytes.

## 8. Community and News security

Community messages, uploaded media, links, previews and user profiles are untrusted content. Apply content-type and size limits, safe Markdown/HTML rendering, malware scanning where uploads are supported, anti-spam/rate controls, user reporting, moderator action logs and an appeal/correction process. Do not expose private community membership or message metadata to public application pages.

Cobit must enforce authorization at its own API boundary even when the chat provider also has room-level permissions. A removed member's access must be revoked promptly across the Cobit-to-chat mapping. Do not assume a provider-side role change automatically updates Cobit's organization or application permissions.

Matrix federation, if selected, introduces cross-server data replication and moderation dependencies. Federation must remain disabled or explicitly allowlisted for the first hosted pilot unless data residency, moderation responsibilities, abuse response, retention, identity and support implications have been reviewed and approved. Federation is not a substitute for Cobit's own community governance.

News items must be labelled by type and origin: Cobit announcement, verified application-maintainer announcement, release-derived update, community contribution or external publication. External articles should be linked and summarized with attribution rather than copied in full. A project's News feed must not imply that every linked item is endorsed by the maintainer.

## 9. AI trust boundary

Model output, prompts, repository files, issue text, PR comments, MCP results and external web pages are untrusted data. The model cannot grant itself permissions or mark a command approved. The execution broker independently checks the user, workspace, action, exact arguments, approval expiry and policy.

## 10. Verification and acceptance

Security acceptance requires threat modeling, dependency inventory, secret handling review, tenant-isolation tests, runner escape tests, permission-denial tests, marketplace abuse tests, AI approval bypass tests, vulnerability response process, backup restore evidence and log-redaction checks.

## 11. Related documents

See [Architecture](04-architecture-and-system-design-specification.md), [Security tooling](../security/security-tooling.md), [AI integration](../ai/coding-agent-integration.md), [AI Model Hub](../ai/model-hub-specification.md), [Community Platform](../community/community-platform-specification.md), [News and Updates](../news/news-and-updates-specification.md), [Deployment](09-deployment-and-operations-specification.md) and [Dafny assurance](../verification/dafny-assurance-plan.md).

## 12. Open questions

- Which identity/MFA baseline is required for the first hosted pilot?
- What runner isolation is achievable within initial hosting budgets?
- Which security scanner versions and policies become release gates?
- What audit retention and deletion policy applies to hosted and self-hosted instances?

## 13. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.4.0 | 2026-12-30 | Project maintainer | Add AI Model Hub model-download and file-handling safety requirements | Proposed |
| 0.3.0 | 2026-12-30 | Project maintainer | Add community moderation and News provenance requirements | Proposed |
| 0.2.0 | 2026-12-30 | Project maintainer | Add GitHub import, upstream download and API safety controls | Proposed |
| 0.1.0 | 2026-12-30 | Project maintainer | Initial mandatory security baseline | Proposed |