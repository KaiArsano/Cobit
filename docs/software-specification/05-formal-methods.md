# 5. Dafny formalisation and assurance plan

## 5.1 Purpose

Dafny is intended for selected state machines and policy invariants where a precise mathematical model can reduce ambiguity and prevent classes of security-sensitive state-transition errors.

Formal verification is not a claim that the whole Cobit platform is correct or secure. A proof establishes a property of a particular model under its assumptions. It does not automatically verify databases, networks, cryptographic libraries, third-party components, deployment settings, user interfaces, or the correspondence between model and implementation.

## 5.2 Scope and selection criteria

Prioritise rules that:
- protect private data or credentials;
- decide whether a high-impact action is allowed;
- involve revocation, time, ordering, or concurrent state changes;
- are small enough to model precisely;
- can be linked to implementation-level conformance tests.

Do not formalise a module merely to increase proof count. Each model must answer a concrete product or security requirement and have an explicit refinement boundary.

## 5.3 Shared modelling conventions

A model should define:
- a finite or abstract set of principals and resources;
- explicit states and events;
- preconditions for every state-changing operation;
- postconditions and invariants;
- the authority and policy inputs used by a decision;
- failure and denial behaviour;
- assumptions about time, concurrency, storage, and trusted components;
- a mapping from abstract state to observable implementation state.

Unless a model proves otherwise, unknown principals, unknown resources, missing policy, expired credentials, and undeclared permissions are treated as unauthorised.

## 5.4 Priority models and required properties

### M1 — Repository visibility and authorisation

**Purpose:** protect private repository content across all access paths.

Abstract inputs include principal, repository, action, visibility, ownership, membership, explicit grants, and current policy state.

Required properties:
- A private read is permitted only when the current policy authorises that principal for that repository and action.
- Public visibility does not grant write or administrative actions.
- A missing or conflicting policy input cannot produce an allow decision.
- Revoking a grant prevents subsequent decisions from using that grant.
- Permission changes are evaluated against the state that exists when the protected operation is authorised.

**Implementation relation:** API, Git, search, export, and notification paths must invoke equivalent policy semantics. Model conformance tests must include negative cases for each path.

### M2 — Protected branches and merge eligibility

**Purpose:** prevent merges based on stale or unrelated reviews and checks.

Abstract inputs include pull request identity, head revision, target revision, review states, required check results, branch policy, and current repository state.

Required properties:
- Merge eligibility requires the pull request to be open and the current policy to permit merging.
- Every required check must refer to the exact head revision and required check context.
- Required approvals must refer to the current head revision under the configured stale-review policy.
- A change in the pull request head, target branch, or applicable policy invalidates any eligibility result whose assumptions no longer hold.
- The merge transition must atomically re-evaluate the relevant state or use an equivalent compare-and-swap/merge-queue contract.
- A rejected or interrupted merge must not partially update the target reference.

**Implementation relation:** server-side merge transaction and repository ref update. Tests must attempt concurrent head, target, and policy changes between eligibility evaluation and merge.

### M3 — Token lifecycle

**Purpose:** ensure a credential cannot authorise actions after expiry, revocation, or scope removal.

Required properties:
- A token authorises an action only if it is valid at the decision time.
- A token authorises only actions within its scope and resource boundary.
- Revoked or expired tokens are denied by subsequent authorisation decisions.
- Scope reduction cannot increase authority.
- Token rotation or replacement does not silently preserve the authority of an invalidated token.

**Boundary assumption:** the model must state how time is observed and how in-flight requests behave. Immediate cancellation of work already authorised before revocation is not assumed unless separately specified.

### M4 — Discover permission grants

**Purpose:** ensure an integration receives only permissions explicitly approved and allowed by policy.

Required properties:
- Granted scopes are a subset of the listing's declared scopes.
- Granted scopes are a subset of user-approved scopes.
- Granted scopes are a subset of administrator-allowed scopes where organisation policy applies.
- An unknown scope or invalid manifest cannot result in a grant.
- A grant is bound to a listing identity and version.
- Revocation removes the grant from subsequent authorisation decisions.

### M5 — Extension lifecycle

**Purpose:** make extension suspension and revocation meaningful.

Required properties:
- Only an enabled, policy-allowed extension version may receive a new invocation.
- Suspended or revoked extensions receive no new invocation.
- A revoked extension receives no new credential.
- A version replacement cannot silently inherit broader permissions.
- The model distinguishes stopping new work from terminating already-running work; the latter requires an explicit execution contract.

### M6 — Audit sequencing

**Purpose:** ensure security-relevant abstract transitions have corresponding audit evidence.

Required properties:
- Each specified security-relevant state transition produces an attributable audit event.
- Event sequence is sufficient to reconstruct the ordering required by the model.
- An audit failure cannot silently be represented as successful durable recording.
- Audit records do not contain secret values or unnecessary private content.
- Retention and access control for audit data are explicit.

**Boundary assumption:** the model must state whether state transition and audit persistence are atomic, use a transactional outbox, or rely on another specified consistency mechanism.

## 5.5 Proof obligations

For each model, the proof package must contain:
1. Definitions of state, events, types, predicates, and helper functions.
2. Initial-state invariants.
3. Preconditions and postconditions for each transition.
4. Safety invariants preserved by every transition.
5. Explicit assumptions and excluded behaviours.
6. Negative examples or counterexample-oriented tests for invalid transitions.
7. A refinement mapping to the relevant implementation boundary.
8. Conformance tests that compare implementation behaviour with the abstract contract.
9. Reproducible toolchain and proof commands.

A theorem statement without a completed proof is not a completed result. A passing Dafny verification command must be tied to the exact source revision and toolchain used.

## 5.6 Proof-to-implementation discipline

Formalisation proceeds from the specification to an abstract model, then to proofs, then to a refinement contract, and finally to implementation conformance tests. The implementation must not be described as verified merely because a related abstract model is verified.

Any change to policy semantics, model assumptions, or implementation mapping requires review of the affected proof obligations. If a requirement changes, the specification and model must be updated before claiming that the old proof still supports the new behaviour.

## 5.7 Non-goals

- Proving all of Cobit's UI, infrastructure, database, cryptography, or external dependencies.
- Treating Dafny as a substitute for code review, penetration testing, operational controls, or integration tests.
- Claiming liveness or availability without modelling the necessary environmental assumptions.
- Claiming that a model proves absence of all attacks.

## 5.8 Acceptance gate

A formalisation target is complete only when its model is precise, all declared proof obligations are discharged, assumptions are documented, toolchain and commands are reproducible, and implementation conformance tests exist for the mapped boundary. Until then, it remains proposed or in progress.
