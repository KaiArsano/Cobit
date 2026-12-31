# ADR-0001: Use Forgejo as the Preferred Initial Forge Engine

| Field | Value |
|---|---|
| Decision ID | ADR-0001 |
| Status | Proposed |
| Date | 2026-12-30 |
| Owner | Project maintainer |

## Context

Implementing Git hosting, repository browsing, pull requests, issues, permissions, package registries and CI integration from scratch would significantly increase development and security risk. Cobit needs to deliver its differentiated user experience rather than duplicate an established forge.

## Decision

Use Forgejo as the preferred initial forge candidate, deployed as a separate upstream service and integrated through documented APIs, authentication and webhooks. Avoid a long-lived Cobit fork unless an essential requirement cannot be met through configuration or supported extension points.

Gitea remains a credible alternative. The integration spike must compare actual feature/API coverage, maintenance, deployment, migration and licence obligations before the decision becomes Approved.

## Consequences

Positive: reuse established Git/forge functionality; reduce custom implementation surface; focus development on Discover and onboarding.

Negative: dependency on upstream release cadence and API compatibility; GPL-3.0-or-later obligations for current Forgejo versions; upstream changes may constrain product customizations.

## Revisit criteria

Revisit if a required API is missing, the upstream governance or maintenance changes materially, the licence obligations conflict with the distribution model, or a compatible alternative provides a better fit.

## References

- https://forgejo.org/
- https://forgejo.org/faq/
- https://forgejo.org/docs/latest/
- https://docs.gitea.com/next/