# ADR-0004: Cobit Discover as the Primary Product Differentiator

| Field | Value |
|---|---|
| Decision ID | ADR-0004 |
| Status | Proposed |
| Date | 2026-12-30 |
| Owner | Project maintainer |

## Context

A conventional forge is primarily organized around repositories and developer workflows. A first-time user often arrives with a goal—finding an application or making something—not knowledge of Git concepts.

## Decision

Build Cobit Discover as a first-class marketplace and onboarding experience. It will catalogue applications, starter projects, developer tools, integrations, AI/MCP tools, reusable workflows and learning kits. It explains what each item does, who it is for, its source, licence, prerequisites and what happens when the user selects an action.

The initial release is a catalogue and guided template creator. Managed execution/installation is deferred until a sandbox and artifact-provenance design passes security acceptance.

For public GitHub projects, Discover will also provide automatic, read-only repository listings generated from GitHub's public API. Cobit will show the upstream owner/repository, source-derived name/description, GitHub stars and forks, detected licence, and available release metadata, with a direct link to the original repository. Where GitHub provides a release asset, the action links directly to that upstream asset. If no suitable asset exists, Cobit offers a clearly labelled source ZIP for a pinned tag/commit; it is not presented as an installer. Cobit will not mirror source repositories or release binaries in the MVP. Imported entries remain visibly attributed and unclaimed until the upstream owner verifies control.

## Consequences

Cobit has a clear product identity beyond a re-skinned forge. It also introduces publisher governance, listing moderation, licence metadata, ranking transparency and artifact trust responsibilities.

## Revisit criteria

Use usability research to verify that first-time visitors can discover an appropriate project and complete the next action without learning Git terminology first.

## References

- https://primer.style/
- https://docs.github.com/en/repositories
- https://docs.github.com/en/pull-requests