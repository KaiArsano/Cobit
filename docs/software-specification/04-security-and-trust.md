# 4. Security and trust model

## Assets
Git objects and source code; private metadata; credentials and signing keys; identities; organisation policies; CI secrets; build artifacts; marketplace packages; audit records; and service availability.

## Threats and trust zones
Consider malicious users, compromised maintainers, malicious pull requests, compromised dependencies, malicious publishers, compromised AI providers, runner escape, insider misuse, and infrastructure compromise.

Separate browser/client, API, control plane, Git/object storage, database, runners, marketplace integrations, and external providers into explicit trust zones.

## Required controls
- Server-side authorisation for every protected operation.
- Default-deny private repository access, tested across API, Git, search, cache, logs, and exports.
- Scoped/revocable secrets and log redaction.
- Isolation of untrusted CI code; no privileged secrets in untrusted PR jobs by default.
- Least-privilege, revocable marketplace permissions.
- Auditable critical administrative actions.
- Encrypted, access-controlled, restoration-tested backups.
- Owned patching and vulnerability response processes.
- Private vulnerability disclosure route.

## Evidence-specific trust labels
- **Publisher identified:** publisher control checked.
- **Source linked:** source repository and version recorded.
- **Manifest validated:** schema and permissions checked.
- **Automated scan completed:** scanner/version/date/scope recorded.
- **Provenance verified:** named signature or attestation validated.
- **Human reviewed:** reviewer, scope, and date recorded.

A clean scan means only that the named scanner reported no finding under its current rules and configuration. It is not proof of no vulnerabilities.

## Release security gate
Do not claim security readiness until threat modelling, access-control tests, dependency/secret scanning, runner isolation tests, backup restoration, incident procedures, and independent review are complete for the release scope.
