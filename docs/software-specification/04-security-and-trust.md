# 4. Security, privacy, and trust model

## 4.1 Security objective

Cobit must protect repository confidentiality and integrity, account and organisation boundaries, credentials, automation environments, marketplace integrations, and service availability. Security is a system property: it depends on design, implementation, configuration, operations, and response. No single scanner, antivirus product, AI model, or marketplace review can provide it alone.

## 4.2 Assets

- Git objects, source code, branches, tags, release artifacts, and repository metadata.
- Account identities, sessions, organisation membership, roles, and access policy.
- Password verifiers, access tokens, signing keys, CI secrets, and AI provider credentials.
- Pull request diffs, review comments, status checks, and merge decisions.
- Discover listings, manifests, publisher accounts, extension packages, and permission grants.
- Runner workloads, artifacts, caches, and job logs.
- Audit records, vulnerability reports, attestations, backups, and operational telemetry.
- Service availability, integrity of updates, and the ability to recover data.

## 4.3 Threat actors and failure sources

The threat model includes unauthenticated attackers, malicious account holders, compromised user accounts, malicious or compromised maintainers, malicious contributors, malicious Discover publishers, compromised dependencies, compromised AI providers, compromised runners, insiders with excessive access, and infrastructure or identity-provider compromise.

Accidental failures also matter: permission misconfiguration, stale caches, wrong webhook delivery, accidental secret logging, incomplete backups, incorrect merge checks, and failed revocation.

## 4.4 Trust zones and principal risks

| Zone or boundary | Example risk | Required design response |
|---|---|---|
| Browser to API | Forged requests, stolen session, confused-deputy action | Server-side authorisation, session protections, CSRF protections where applicable |
| Public API to private data | IDOR or missing permission check | Central policy evaluation and negative access tests |
| Git service to storage | Object/ref corruption or cross-repository access | Integrity checks, repository isolation, consistency and recovery rules |
| Pull request to CI | Malicious code attempts to access secrets or host | Isolated runners, no privileged secrets by default, bounded permissions |
| Discover publisher to user | Misleading package, supply-chain compromise | Publisher/source verification, manifest validation, integrity and version evidence |
| Extension to Cobit | Excessive scope or escape from sandbox | Out-of-process execution, scoped grants, resource and network controls |
| Cobit to AI provider | Private code or secrets disclosed unexpectedly | Consent, context filtering, provider disclosure, secret redaction |
| Operations plane | Logs, metrics, or backups expose private data | Data minimisation, access controls, encryption, retention, audit |

## 4.5 Mandatory security principles

- **Default deny:** a missing or ambiguous permission decision denies access.
- **Least privilege:** every user, token, job, service, and integration receives only the scopes it needs.
- **Server-side enforcement:** UI visibility is never a security boundary.
- **Isolation:** untrusted code does not execute in the core control plane.
- **Revocability:** credentials and integration grants have an explicit revocation path.
- **Revision binding:** checks and approvals refer to exact code revisions and relevant policy state.
- **Minimisation:** private code, secrets, prompts, and personal data are not copied into logs or external services without need and consent.
- **Auditability:** security-sensitive policy changes and actions produce attributable records.
- **Recoverability:** backup, restore, and incident procedures are documented and tested.
- **Fail closed:** unknown scopes, malformed manifests, unavailable policy decisions, and invalid trust evidence do not expand privileges.

## 4.6 Authentication and authorisation controls

The implementation design MUST use established cryptographic libraries and protocols. It MUST document password-verifier handling, session lifecycle, MFA policy, credential rotation, token scope, token expiry, revocation, and recovery.

Every resource request MUST be authorised against current policy. Permission checks must account for resource visibility, ownership, organisation/team membership, explicit grants, inherited policy, and any applicable administrative restrictions. The exact permission precedence and inheritance rules are an open decision and must be fixed before implementation.

Revocation MUST prevent subsequent authorisation decisions from accepting the revoked credential. The system must define how it handles requests already in flight at revocation time.

## 4.7 Repository and merge security

Private repository access must be tested across every access path: Git protocol, browser, API, search, autocomplete, cache, notification, export, backup restore, and administrative tooling.

Merge policy must bind approvals and required checks to the current pull request head and current target-branch context. A merge must re-evaluate policy at the point of state transition. A stale approval or a check for another revision cannot satisfy the current policy unless the repository's explicitly documented policy says otherwise.

## 4.8 Runner and automation security

Untrusted CI jobs must not receive privileged secrets or broad internal network access by default. The runner design must define isolation strength, ephemeral workspace handling, resource quotas, network egress policy, artifact handling, job cancellation, log redaction, patching, and cleanup.

A runner must not have an ambient credential that grants access to unrelated repositories or the control plane. The consequences of a runner compromise must be bounded and documented.

## 4.9 Discover and extension security

Before enablement, the user must see the publisher, source, version, declared permissions, data categories, network destinations, licence, compatibility, and available trust evidence.

A listing's identity, source, and version must be bound to the package or configuration actually enabled. The system must validate manifests and reject unknown or excessive scopes. Suspension or revocation must stop new invocations and revoke grants; cancellation of already running work must be addressed by the extension execution contract.

Trust indicators must be evidence-specific:
- **Publisher identified:** publisher control was checked using a named process.
- **Source linked:** source location and version are recorded.
- **Manifest validated:** schema and declared permission fields were checked.
- **Automated scan completed:** scanner, version, rules/configuration, date, and scope are recorded.
- **Provenance verified:** the named signature or attestation was validated for the identified artifact.
- **Human reviewed:** reviewer, review scope, and review date are recorded.

A clean scan means only that the named scanner did not report a finding under its rules and configuration. It does not prove absence of vulnerabilities or malicious behaviour.

## 4.10 AI privacy and security

AI context must be selected through an explicit policy boundary. The product must identify the destination provider and categories of information before sharing. Secrets and credential files must be excluded from context by default. Organisation policy may prohibit particular repositories, branches, data classes, or providers.

AI output is untrusted. It cannot override authorisation, bypass review, grant itself new tools, or silently perform high-impact actions. Tool calls and code changes must be visible, permission-checked, and subject to user approval.

## 4.11 Privacy and data governance

For every data class, the system design must identify purpose, collection source, data owner, authorised readers, storage location, external recipients, retention period, deletion process, backup treatment, and export behaviour.

Data minimisation applies to logs, traces, analytics, notifications, search indexes, embeddings, and support diagnostics. Private content must not be copied into telemetry merely because telemetry is convenient.

The product must document account deletion, repository deletion, organisation departure, integration revocation, and data export semantics. Legal retention requirements and jurisdictional details remain open decisions; they must not be guessed.

## 4.12 Vulnerability and incident handling

Before public beta, the project must have:
- a private vulnerability reporting route and a triage owner;
- severity classification and response targets;
- a process for security advisories and affected-version identification;
- credential and signing-key rotation procedures;
- incident containment, investigation, recovery, and user notification procedures;
- backup restoration evidence;
- an inventory of dependencies and supported versions.

Response targets and disclosure windows must be selected and published before beta; this document does not invent those values.

## 4.13 Security release gate

A release MUST NOT be described as security-ready until its declared scope has passed access-control tests, private-data exposure tests, dependency and secret scanning, runner isolation tests where runners are in scope, backup restoration, vulnerability-response exercises, and an independent review appropriate to the release risk.

Known limitations, exclusions, residual risks, and deferred controls must be published with the release. A passing automated scan is not a substitute for this gate.
