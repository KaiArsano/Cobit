# Cobit Security Toolchain and Policy Integration

| Field | Value |
|---|---|
| Document ID | COBIT-SEC-TOOLS-001 |
| Version | 0.1.1 |
| Status | Proposed |
| Owner | Security authority |
| Scope | Source scanning, dependencies, secrets, images, SBOM, signatures and CI policy |

## 1. Principle

Reuse established security tools instead of building all scanners ourselves. Cobit still owns the security policy, safe configuration, isolation, identity, access control, update process, incident response and correct presentation of evidence.

## 2. Candidate tool roles

| Tool | Proposed role | Important limitation |
|---|---|---|
| Semgrep Community Edition (CE) | Open-source static-analysis baseline | Scope and language/rule coverage must be validated; some advanced cross-file analysis is proprietary |
| Trivy | Vulnerability, configuration, secret and image/filesystem scans | A scan is not a proof of absence of vulnerabilities |
| Syft | Generate SBOMs for source/filesystems/images | Inventory quality depends on inputs and ecosystems |
| Grype | Vulnerability analysis using image/filesystem packages and SBOMs | Findings depend on database freshness and match quality |
| Cosign/Sigstore | Sign and verify artifacts | Signature validity does not establish source correctness |
| Secret scanner | Detect likely credentials in source and history | False negatives and false positives are expected |
| Renovate | Dependency update automation | PRs still require tests and review |

## 3. Scanner interpretation

Semgrep CE is an open-source static-analysis engine with community-supported language/rule coverage. Do not assume that Semgrep CE provides every capability shown for commercial Semgrep Code. Current Semgrep documentation distinguishes CE from paid/product-specific cross-file and data-flow analysis. Evaluate the exact edition and licence before making a feature a Cobit release gate.

Trivy documents scanning for vulnerabilities, misconfigurations and secrets in supported targets such as container images, filesystems and repositories. Some scan classes are enabled or configured differently by target; Cobit must pin the scanner version and explicit flags rather than assume defaults are identical for every command.

Syft generates SBOMs and Grype can evaluate packages for known vulnerabilities. Cosign can sign and verify artifacts. Each tool has a narrower evidence scope than a platform-wide security certification.

## 4. Pipeline

For a pull request or release:
1. fetch an immutable source revision;
2. validate build and workflow definitions;
3. run static analysis and secret detection;
4. resolve and inventory dependencies;
5. build in a disposable, least-privilege environment;
6. scan produced images/artifacts;
7. generate SBOM and provenance;
8. verify required signatures where configured;
9. attach evidence to the revision/artifact digest;
10. apply Cobit release policy and display results with scope and freshness.

## 5. Runner isolation requirements

Do not run untrusted pull-request workflows on a long-lived shared host with production secrets. Use short-lived workers, restricted network access, unprivileged execution, resource limits, workspace cleanup and separate trust tiers for public and trusted repositories. Protect runner registration and prevent arbitrary workflow definitions from reaching privileged runners.

## 6. Findings policy

A finding includes scanner/version, ruleset or database version, commit/artifact digest, severity, file/package, evidence and time. "No findings" means only that the selected tool and rules did not detect a known issue in the scanned inputs at that time. It never means "secure" or "virus-free".

## 7. External antivirus

Endpoint antivirus such as Avast may be installed by a user on their own device. It cannot secure Cobit's server-side auth, database, Git storage, CI runner, marketplace deployment or secrets. It is an optional endpoint layer, not Cobit's platform security strategy.

## 8. Maintenance and licence reviews

Before adoption, record each tool's licence, release cadence, security policy, supported ecosystems, database update model and false-positive workflow. Reassess tools periodically. Gitleaks' project notice currently says it is feature-complete and will receive security fixes rather than new features; keep the secret-scanner interface replaceable and review alternatives rather than making it a permanent single point of dependence.

## 9. Acceptance

- scanners run on pinned revisions and produce traceable output;
- tool failure is reported as unknown/unavailable, not pass;
- runner isolation tests prevent access to production secrets and other tenants;
- SBOMs and signatures are associated with immutable artifact digests;
- findings can be triaged and rescanned;
- the release policy is documented and independently reviewed.

## 10. References

- Semgrep CE language and capability notes: https://docs.semgrep.dev/semgrep-ce-languages
- Semgrep Code overview: https://docs.semgrep.dev/semgrep-code/overview
- Trivy container scanning: https://trivy.dev/docs/latest/guide/target/container_image/
- Trivy secret scanning: https://trivy.dev/docs/dev/docs/scanner/secret/
- Syft and Grype: https://oss.anchore.com/docs/
- Gitleaks: https://github.com/gitleaks/gitleaks
- Cosign: https://docs.sigstore.dev/cosign/

## 11. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial OSS security toolchain | Proposed |
| 0.1.1 | 2026-12-30 | Project maintainer | Clarify scanner editions and evidence limits | Proposed |