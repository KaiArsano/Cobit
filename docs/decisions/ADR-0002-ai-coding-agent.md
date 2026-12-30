# ADR-0002: OpenCode as the First Coding-Agent Integration Candidate

| Field | Value |
|---|---|
| Decision ID | ADR-0002 |
| Status | Proposed |
| Date | 2026-12-30 |
| Owner | Project maintainer |

## Context

Building a Copilot-class coding agent, model gateway and agent runtime from scratch is outside the first Cobit scope. Cobit should integrate an existing agent while retaining a provider-neutral boundary and the ability to disable AI.

## Decision

OpenCode is the first integration candidate because its project is MIT-licensed and advertises an SDK, desktop and terminal clients, model-provider choice, plugins, MCP and permission configuration. Kilo Code will be evaluated as an additional client/runtime or alternative integration. The project will not merge the two codebases or assume that hosted platform components share the same licence as open-source clients.

No AI agent is selected as a trusted authority. Cobit independently enforces repository permissions, sandbox boundaries, approval and audit.

## Consequences

Cobit can offer AI assistance earlier and focus on integration and permission UX. However, agent versions and APIs change; the adapter must isolate those changes. The agent runtime must be tested in the Cobit execution environment before deployment.

## Revisit criteria

Revisit after an integration prototype comparing API stability, workspace isolation, MCP support, permission enforcement, session persistence, licence, hosted/offline behaviour and operating cost.

## References

- https://opencode.ai/
- https://opencode.ai/docs/
- https://github.com/anomalyco/opencode
- https://kilo.ai/docs/getting-started
- https://kilo.ai/open