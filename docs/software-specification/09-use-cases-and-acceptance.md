# 9. Use cases and acceptance scenarios

## 9.1 Purpose

This document turns the product requirements into observable user journeys and negative scenarios. These are acceptance specifications, not a claim that the flows already work.

## 9.2 Use cases

| ID | Actor | Goal | Main requirements |
|---|---|---|---|
| UC-001 | New developer | Find a goal-oriented starter project | DISC-001, DISC-002, UX-001 |
| UC-002 | Developer | Create and use a Git repository with a standard client | GIT-001 to GIT-011 |
| UC-003 | Contributor | Propose a change and receive review | COL-002, COL-003, COL-007, UX-005 |
| UC-004 | Maintainer | Enforce branch policy and merge safely | COL-004 to COL-010 |
| UC-005 | Publisher | Publish or update a Discover listing | DISC-003 to DISC-014 |
| UC-006 | User | Enable and later revoke an integration | DISC-005 to DISC-013 |
| UC-007 | Developer | Request optional AI help with selected context | AI-001 to AI-010 |
| UC-008 | Maintainer | Run CI on a proposed change | AUTO-001 to AUTO-007 |
| UC-009 | Administrator | Manage organisation and repository access | ID-002 to ID-009 |
| UC-010 | Operator | Restore service data from a backup | NFR-REL-004, NFR-OPS-004 |

## 9.3 Acceptance scenarios

### AC-001 — Private repository denial

**Given** a private repository and a principal without read permission,  
**when** the principal attempts to access it through Git, browser, API, search, notification, or export,  
**then** the system denies access without disclosing repository contents or sensitive metadata.

**Also verify:** guessed repository identifiers, cached content after revocation, direct object URLs, and error responses do not reveal private data.

### AC-002 — Public repository does not expose private organisation data

**Given** a public repository owned by an organisation with private membership and administrative metadata,  
**when** an unauthenticated visitor browses the repository,  
**then** only data designated public for that repository is disclosed.

### AC-003 — Standard Git interoperability

**Given** an authorised user and a supported Git client,  
**when** the user clones, fetches, creates a local commit, and pushes an allowed ref update,  
**then** the resulting repository state is consistent and the server reports the outcome accurately.

**Also verify:** interrupted uploads, rejected non-fast-forward updates, revoked credentials, and insufficient write permission.

### AC-004 — Pull request review is tied to the current revision

**Given** a pull request with required approvals and checks,  
**when** a new commit changes its head revision,  
**then** the system applies the configured stale-review policy and does not reuse a check result for a different revision.

### AC-005 — Merge revalidates current policy

**Given** a pull request that appears eligible to merge,  
**when** the head, target branch, approval state, required checks, or branch policy changes before the merge transition,  
**then** the system re-evaluates eligibility and rejects or queues the merge until the current requirements are satisfied.

**Also verify:** concurrent merge attempts, target advancement, check completion racing with policy changes, and storage failure during ref update.

### AC-006 — Discover listing is inspectable before enablement

**Given** a user viewing a Discover listing,  
**when** the user opens its details,  
**then** the system displays publisher, source, version, compatibility, licence, prerequisites, declared permissions, data categories, and trust evidence before enablement is offered.

### AC-007 — Unknown Discover scope fails closed

**Given** a manifest that requests an unknown or unsupported permission scope,  
**when** the manifest is validated or the item is enabled,  
**then** the system rejects the scope and does not grant authority.

### AC-008 — Revocation prevents new integration use

**Given** an enabled integration with a permission grant,  
**when** the user or administrator revokes the grant or the listing is suspended,  
**then** subsequent invocations and credential issuance are denied.

**Also verify:** cached grants, delayed queue messages, token refresh, and already-running invocation behaviour under the documented cancellation contract.

### AC-009 — AI context requires consent and policy

**Given** a user asks an AI provider to analyse private repository content,  
**when** the repository or organisation policy prohibits sharing, or the required consent has not been given,  
**then** the content is not sent to the provider and the user receives a clear explanation.

**Also verify:** secret-file exclusion, provider change, provider outage, prompt injection in repository content, and attempts by generated output to request privileged actions.

### AC-010 — AI suggestions do not bypass review

**Given** an AI assistant has proposed a code change,  
**when** the user inspects or applies the proposal,  
**then** it is presented as a reviewable change and is subject to the same authorisation, branch policy, review, and CI requirements as a human-authored change.

### AC-011 — Untrusted CI receives no privileged secret by default

**Given** a pull request from an untrusted contributor,  
**when** its CI job executes,  
**then** privileged secrets and broad internal service credentials are not made available unless a separate, explicitly reviewed policy permits the access.

### AC-012 — Webhook replay is not treated as a new trusted event

**Given** a signed webhook delivery that has already been accepted,  
**when** the same delivery is replayed,  
**then** the system recognises the duplicate and does not repeat a non-idempotent action.

### AC-013 — Revoked token is denied

**Given** a token that has been revoked,  
**when** a new request is authenticated using that token,  
**then** the request is denied and the denial does not reveal protected resource details.

### AC-014 — Account and repository export

**Given** an authorised user requests an export,  
**when** the export is generated,  
**then** it includes the documented data classes within the user's authority and excludes data the user is not entitled to receive.

### AC-015 — Backup restoration is verified

**Given** a declared backup set and the documented recovery procedure,  
**when** the operator restores it into an isolated test environment,  
**then** the system verifies repository integrity and the consistency of the metadata included in the declared recovery scope.

## 9.4 Cross-cutting edge cases

Every relevant feature review must consider:

- empty, malformed, oversized, and boundary inputs;
- duplicate requests and retries;
- concurrent updates and stale state;
- expired, revoked, or rotated credentials;
- missing policy, unavailable identity provider, and unavailable external service;
- partial storage or network failure;
- permission change during an operation;
- user deletion or organisation membership removal;
- version rollback, incompatible listing update, and compromised publisher;
- locale, time zone, keyboard-only use, zoom, and assistive technology;
- backup restoration and deletion from derived data.

Not every edge case applies to every feature. Reviewers must record which cases apply and why omitted cases are out of scope.

## 9.5 Requirements traceability

| Requirement area | Acceptance coverage |
|---|---|
| Identity and authorisation | AC-001, AC-002, AC-013 |
| Git and repository integrity | AC-001 to AC-003, AC-014, AC-015 |
| Collaboration and merge policy | AC-004, AC-005 |
| Discover | AC-006 to AC-008 |
| AI | AC-009, AC-010 |
| Automation | AC-011 |
| API and webhooks | AC-012 |
| Privacy and recovery | AC-001, AC-009, AC-014, AC-015 |
| Quality attributes | AC-001 to AC-015 plus [08 — Quality attributes](08-quality-attributes.md) |

Each accepted requirement must have a direct test or an explicit reason for using another verification method. This table is a starting map; implementation test identifiers must be linked when they exist.

## 9.6 Usability evaluation

Before beta, representative users should be asked to complete the beginner journey without coaching. Evaluation should record task completion, points of confusion, accessibility barriers, unsafe misunderstandings, and whether users understand permission and data-sharing prompts.

The evaluation must not equate task speed with comprehension. A user completing an action without understanding its consequences is not a successful outcome.
