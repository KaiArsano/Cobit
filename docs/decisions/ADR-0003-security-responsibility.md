# ADR-0003: Retain Platform Security Responsibility While Reusing OSS Security Tools

| Field | Value |
|---|---|
| Decision ID | ADR-0003 |
| Status | Proposed |
| Date | 2026-12-30 |
| Owner | Project maintainer |

## Context

Cobit should not build a proprietary SAST, vulnerability scanner, SBOM generator or signing system when mature OSS tools exist. However, relying on a third-party desktop antivirus product does not secure the server, CI, marketplace or application supply chain.

## Decision

Integrate established tools such as Semgrep, Trivy, Syft, Grype and Cosign for selected scanning and evidence-generation tasks. Keep Cobit's platform responsibilities for authentication, authorization, tenant isolation, secrets, TLS, runner isolation, patching, backup, recovery, audit and incident response.

Every scan result is scoped evidence, not an absolute safety guarantee. Tool adapters remain replaceable.

## Consequences

Cobit avoids duplicating scanner technology while retaining accountability for correct operation and policy. Multiple tools require orchestration, version management, false-positive handling and licence review.

## Revisit criteria

Review component maintenance, security advisories, API support, false-positive rates and licence changes at least for each major production release.

## References

- https://trivy.dev/latest/
- https://semgrep.dev/docs/
- https://oss.anchore.com/docs/
- https://docs.sigstore.dev/cosign/