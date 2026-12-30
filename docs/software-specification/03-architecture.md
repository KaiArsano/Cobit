# 3. Architecture and OSS integration strategy

## Architecture
Begin with a modular monolith unless measured scale or isolation needs justify service extraction. Define modules for identity/authorisation, Git/repositories, collaboration, Discover, integration gateway, automation/runners, notifications, API/webhooks, audit, and policy.

Keep Git data, metadata database, object storage, queues, and runner infrastructure behind explicit durability, access, and recovery boundaries.

## Reuse before rebuild
Evaluate mature projects using licence compatibility, maintenance, security history, extension points, privacy, self-hosting, operational cost, and exit/migration options.

| Capability | Candidates to evaluate | Boundary |
|---|---|---|
| Git hosting | Forgejo, Gitea, GitLab CE | Git protocol, metadata, auth, hooks |
| CI/runners | Woodpecker CI, Forgejo Actions runners | Job API, isolated execution |
| SAST | Semgrep; CodeQL where licensing permits | Findings/check integration |
| Secret scanning | Gitleaks | CI and repository checks |
| Dependency/container scanning | osv-scanner, Trivy | SBOM and vulnerability findings |
| Provenance/signing | Sigstore/cosign, SLSA practices | Attestations and release trust |
| Identity | OIDC provider; Keycloak candidate | OIDC/OAuth boundary |
| Observability | OpenTelemetry, Prometheus, Grafana | Metrics, traces, logs |
| AI coding | OpenCode, Kilo Code, provider APIs | Pluggable assistant adapter |

These are evaluation candidates, not approved dependencies or security guarantees. Pin versions, review licences, monitor advisories, and define an exit plan.

## AI assistant decision
Do not hardwire Cobit to one coding assistant. Build a provider-neutral adapter with capability negotiation, policy enforcement, consent, telemetry minimisation, and auditability.

Compare OpenCode and Kilo Code in a proof of concept for licence, provider/local-model support, permissions, approvals, isolation, secret handling, extensibility, headless interfaces, telemetry, maintenance, and embedding constraints. Do not assume a desktop/CLI app can safely become a multi-tenant server component. Select only after a documented prototype; until then both remain candidates.

## Security architecture
An antivirus product such as Avast is an endpoint product, not a complete security architecture for source hosting. Use layered controls: secure development, SAST, secret/dependency/container scanning, signing/provenance, least privilege, MFA, short-lived credentials, TLS, encryption/key management, network segmentation, isolated runners, monitoring, backups, patching, and incident response.

No scanner replaces secure design, access control, code review, or operations.

## Discover extension model
Start with declarative integrations and externally hosted services. A versioned manifest declares listing ID, publisher, source, version, compatibility, permission scopes, network destinations, data categories, dependencies, licence, integrity digest, and optional signed provenance.

Executable extensions MUST run out of process in a sandbox with explicit resource limits, network policy, filesystem boundaries, and revocable credentials.

## Privacy
Maintain a data inventory recording purpose, owner, location, retention, deletion, backup behaviour, encryption, and third-party disclosure. Private code MUST NOT be sent to external AI/providers without explicit consent and policy. Self-hosted deployments SHOULD be able to disable external calls.
