# 7. Domain model and terminology

## 7.1 Purpose

This document defines the product concepts and their relationships independently of a particular database or programming language. It is the shared vocabulary for product requirements, API contracts, architecture, and Dafny models.

The model is conceptual. It is not a physical database schema and does not prescribe table names, identifiers, or storage technologies.

## 7.2 Identity and organisation concepts

| Concept | Meaning | Important rule |
|---|---|---|
| Principal | An entity that may request an action, such as a user or service identity | Every protected action is attributed to a principal |
| User | A human account | Authentication identifies a user; authorisation determines what the user may do |
| Organisation | A governance and ownership boundary for related projects and members | Organisation policy may restrict individual repository permissions |
| Team | A group of principals managed within an organisation | Membership does not automatically grant every repository permission |
| Role | A named collection of permitted actions in a defined scope | Role assignment is evaluated by server policy |
| Grant | An explicit permission given to a principal for a resource and scope | Grants are revocable and must have a clear issuer and target |
| Credential | A secret or cryptographic artifact used to establish or delegate authority | Credentials are never treated as public metadata |
| Session | A period of authenticated interaction | Session revocation and expiry semantics are explicit |

A user may belong to multiple organisations. An organisation may contain teams and repositories. A repository may grant access directly to a user or through a team or organisation policy. Exact inheritance and precedence rules are an open decision recorded in [10 — Open decisions](10-open-decisions.md).

## 7.3 Repository and collaboration concepts

| Concept | Meaning | Important rule |
|---|---|---|
| Repository | A project-level Git and collaboration resource | Has an owner, visibility, policy, and lifecycle |
| Git object | An immutable content-addressed Git object | Object identity and integrity follow Git semantics |
| Ref | A mutable named pointer such as a branch or tag | Ref updates require authorised, concurrency-safe operations |
| Commit | A Git object describing a repository revision | A commit identifier is not a substitute for an authorisation decision |
| Branch policy | Rules governing changes to a protected ref | Enforced server-side on every supported update path |
| Pull request | A proposed change from a source revision to a target revision | Records exact head and base revisions |
| Review | A reviewer's response to a proposed change | Approval validity depends on the configured stale-review policy |
| Check run | A result produced for a revision and execution context | A result is useful only for the revision/context it identifies |
| Merge decision | The result of evaluating current policy and evidence | Must be revalidated when relevant state changes |
| Release | A named publication associated with a repository revision | Must identify the source revision and relevant artifacts |

A pull request is not itself a Git commit. Reviews and checks are evidence attached to specific revisions and contexts. A merge decision must not treat an old approval or successful check as proof about different content.

## 7.4 Discover concepts

| Concept | Meaning | Important rule |
|---|---|---|
| Listing | A catalogue entry describing a tool, template, workflow, resource, or integration | Discover visibility does not imply permission to execute or access data |
| Publisher | The accountable identity associated with a listing | Publisher identity and package provenance are distinct claims |
| Manifest | Machine-readable metadata describing a listing and its declared capabilities | Versioned and schema-validated |
| Listing version | An immutable or otherwise identifiable revision of a listing | Enables review, provenance, rollback, and compatibility decisions |
| Permission scope | A declared category of access requested by a listing | Unknown scopes fail closed |
| Enablement | A user-approved act that makes an item available in a workspace or account | Separate from browsing or viewing |
| Permission grant | Authority explicitly granted to an integration | Limited by declared, user-approved, and administrator-allowed scopes |
| Invocation | A request to use an enabled integration | Checked against current lifecycle and permission state |
| Trust evidence | A record of a specific verification activity | Must identify what was checked, when, and against which version |

An enabled listing is not automatically trusted for every purpose. A listing may be visible but unavailable, suspended, outdated, or ineligible for a particular repository or organisation policy.

## 7.5 Automation and AI concepts

| Concept | Meaning | Important rule |
|---|---|---|
| Automation job | A bounded request to execute a declared task | Carries limited authority and resource limits |
| Runner | An execution environment for a job | Isolated from the control plane and unrelated projects |
| Artifact | Output produced by a job | Has an owner, provenance, and retention policy |
| Secret | A value granting access or signing authority | Never exposed to untrusted jobs or ordinary logs |
| AI provider | An external or local model service | Receives only permitted and consented context |
| AI request | A request for assistance with a defined context and capability | Context and tool permissions are filtered before submission |
| AI proposal | Suggested text, code, or action | Untrusted until reviewed and explicitly accepted |
| Audit event | A record of a security- or governance-relevant transition | Identifies actor, target, action, outcome, and time without leaking secrets |

## 7.6 Core relationships

- A principal acts on a resource through a permission decision.
- An organisation may own or govern repositories, teams, and policy.
- A repository contains Git objects and refs and has collaboration resources.
- A pull request identifies a proposed head revision and target context.
- Reviews and checks refer to a specific pull request revision or execution context.
- A Discover listing has one or more versions; a version has a manifest and evidence.
- An enablement creates or references a permission grant; an invocation checks the current grant and listing lifecycle.
- An automation job is requested by a principal or event and executes under a bounded identity.
- An AI request is initiated by a user or policy-authorised workflow and uses an approved context.
- A security-sensitive state transition produces an audit event according to the audit contract.

## 7.7 Domain invariants

The following are product-level invariants and must be refined into exact predicates before implementation:

1. A private resource is readable only by a currently authorised principal.
2. A public repository does not make private organisation metadata public.
3. A ref update is authorised and preserves repository integrity.
4. A merge is allowed only when current policy and revision-bound evidence permit it.
5. A revoked credential or permission grant cannot authorise a new operation.
6. A Discover listing cannot exercise a capability that was not declared and approved.
7. A suspended or revoked extension cannot receive a new invocation.
8. An AI proposal cannot perform a high-impact action without the required user approval.
9. An audit record must not contain the credential or secret whose use it records.

## 7.8 Canonical terminology

- **Cobit Discover:** Cobit's catalogue and guided discovery experience. Do not shorten this to "the marketplace" where the distinction matters.
- **Listing:** a Discover catalogue entry; not an installed package.
- **Enablement:** user action that makes an integration available; not the same as granting every possible permission.
- **Grant:** an explicit permission boundary.
- **Invocation:** an execution or service call that uses an enabled integration.
- **Git foundation:** the selected mature Git hosting or storage component.
- **Control plane:** services responsible for identity, policy, metadata, coordination, and administration.
- **Data plane:** services that handle Git data, runner work, or other high-volume operations.
- **Proof:** a machine-checked result for a stated model and assumptions, not a broad claim that the whole product is correct.
- **Trust evidence:** scoped evidence for a particular publisher, version, artifact, scan, attestation, or review; not a general safety guarantee.
