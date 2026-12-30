# Cobit Security Toolchain and Policy Integration

| Field | Value |
|---|---|
| Document ID | COBIT-SEC-TOOLS-001 |
| Version | 0.1.0 |
| Status | Proposed |
| Owner | Security authority |
| Scope | Source scanning, dependencies, secrets, images, SBOM, signatures and CI policy |

## 1. Principle

Reuse established security tools instead of building all scanners ourselves. Cobit still owns the security policy, safe configuration, isolation, identity, access control, update process, incident response and correct presentation of evidence.

## 2. Candidate tool roles

| Tool | Proposed role | Important limitation |
|---|---|---|
| Semgrep | Static code analysis | Results depend on language/rule coverage and configuration |
| Trivy | Vulnerability, configuration and other supported scans | A scan is not a proof of absence of vulnerabilities |
| Syft | Generate SBOMs for source/filesystems/images | Inventory quality depends on inputs and ecosystems |
| Grype | Vulnerability analysis using image/filesystem packages and SBOMs | Findings depend on database freshness and match quality |
| Cosign/Sigstore | Sign and verify artifacts | Signature validity does not establish source correctness |
| Secret scanner | Detect likely credentials in source and history | False negatives and false positives are expected |
| Renovate | Dependency update automation | PRs still require tests and review |

## 3. Pipeline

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

## 4. Runner isolation requirements

Do not run untrusted pull-request workflows on a long-lived shared host with production secrets. Use short-lived workers, restricted network access, unprivileged execution, resource limits, workspace cleanup and separate trust tiers for public and trusted repositories. Protect runner registration and prevent arbitrary workflow definitions from reaching privileged runners.

## 5. Findings policy

A finding includes scanner/version, ruleset or database version, commit/artifact digest, severity, file/package, evidence and time. "No findings" means only that the selected tool and rules did not detect a known issue in the scanned inputs at that time. It never means "secure" or "virus-free".

## 6. External antivirus

Endpoint antivirus such as Avast may be installed by a user on their own device. It cannot secure Cobit's server-side auth, database, Git storage, CI runner, marketplace deployment or secrets. It is an optional endpoint layer, not Cobit's platform security strategy.

## 7. Maintenance and licence reviews

Before adoption, record each tool's licence, release cadence, security policy, supported ecosystems, database update model and false-positive workflow. Reassess tools periodically. Gitleaks' project notice currently says it is feature-complete and will receive security fixes rather than new features; keep the secret-scanner interface replaceable and review alternatives rather than making it a permanent single point of dependence.

## 8. Acceptance

- scanners run on pinned revisions and produce traceable output;
- tool failure is reported as unknown/unavailable, not pass;
- runner isolation tests prevent access to production secrets and other tenants;
- SBOMs and signatures are associated with immutable artifact digests;
- findings can be triaged and rescanned;
- the release policy is documented and independently reviewed.

## 9. References

- https://semgrep.dev/docs/
- https://trivy.dev/latest/
- https://oss.anchore.com/docs/
- https://github.com/gitleaks/gitleaks
- https://docs.sigstore.dev/cosign/

## 10. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial OSS security toolchain | Proposed |