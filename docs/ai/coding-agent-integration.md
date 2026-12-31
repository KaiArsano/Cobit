# AI Coding-Agent Integration Specification

| Field | Value |
|---|---|
| Document ID | COBIT-AI-001 |
| Version | 0.1.0 |
| Status | Proposed |
| Owner | AI integration |
| Approver | Project maintainer |
| Scope | Copilot-like coding assistance, agent workspaces, tools and review |

## 1. Purpose

Offer coding assistance by integrating an open-source coding agent instead of building a model or agent runtime from scratch.

## 2. Candidate decision

OpenCode is the preferred initial integration candidate. Its open-source project advertises a desktop app, terminal UI, SDK, multiple model providers, plugins, MCP servers, custom agents and configurable permissions. Kilo Code is a secondary candidate and possible alternative client/runtime integration. The two products should not be merged into one codebase. Cobit should keep a provider-neutral adapter boundary.

## 3. Integration model

- Each task receives a workspace mapped to an authorized repository and ref.
- The agent runs in a separate isolated process or short-lived execution environment.
- The agent uses short-lived, scoped credentials, never a forge administrator token.
- Reads, edits, commands, network access and external tool use are distinct capabilities.
- Generated changes appear as a diff and are committed or submitted as a PR only after user review or an explicit configured policy.
- All external model calls disclose which provider receives prompt/context data.
- AI remains optional; normal forge workflows work without it.

## 4. Human approval

The user sees the exact action, target repository/ref, affected files, command/tool arguments, data transfer and expected consequences. Approval is bound to the exact action digest, user, workspace, target, time window and a single-use nonce. Any material argument change, target change or expiry invalidates approval. The agent cannot approve its own action.

## 5. Agent tools

Initial tools: repository search/read, diff generation, test command inside sandbox, branch creation, commit creation, PR draft creation and issue summarization. Destructive actions, permission changes, repository deletion, secret access and production deployment are excluded from the initial agent tool set.

## 6. MCP and plugin policy

MCP servers and plugins are third-party code. Each has declared tools, network access, filesystem access, publisher, version and credential requirements. The user must be able to review, enable, disable and revoke a connection. Plugins are isolated from Cobit core credentials and cannot grant themselves additional capabilities.

## 7. Memory

AI memory is opt-in and scoped by user and workspace. Retain only information needed for continuity, show memory provenance, provide inspection/export/deletion, and document retention and provider transmission. Never silently store private source contents or secrets as long-term memory.

## 8. Verification and acceptance

Test workspace boundaries, cross-tenant isolation, prompt-injection resistance, exact-action approval, expiry/replay rejection, secret redaction, MCP revocation, external-data disclosure, diff review and disable-AI fallback.

## 9. Related documents

- [Security](../software-specification/07-security-and-privacy-specification.md)
- [Data and Interface](../software-specification/06-data-and-interface-specification.md)
- [Dafny assurance](../verification/dafny-assurance-plan.md)
- [OSS selection](../architecture/oss-selection-matrix.md)

## 10. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial coding-agent integration proposal | Proposed |