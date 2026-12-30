# 5. Dafny formalisation plan

Dafny is intended for small, high-assurance state machines and policy invariants. Formalisation requires an explicit abstract model, assumptions, proof obligations, and refinement/conformance tests. Verifying one module does not prove the entire platform secure.

## Priority candidates
1. Repository visibility and authorisation: private reads require sufficient current permission.
2. Branch protection and merge eligibility: merge only if the reviewed head, current target head, required checks, approvals, and policy all match.
3. Token lifecycle: revoked, expired, or out-of-scope credentials cannot authorise operations.
4. Marketplace permissions: granted scopes are a subset of user-approved and policy-allowed scopes.
5. Extension lifecycle: suspended/revoked extensions receive no new invocations or credentials.
6. Audit sequencing: security-relevant transitions correspond to audit events in the abstract model.

## Abstract invariant sketches
- PrivateRead(principal, repository) implies Authorised(principal, repository, Read, state).
- MergeAllowed(pullRequest, state) implies ReviewedHead(pullRequest) equals CurrentHead(pullRequest).
- MergeAllowed(pullRequest, state) implies RequiredChecksPassed(pullRequest).
- GrantedScopes(extension) is a subset of ApprovedScopes(extension).
- Revoked(token) implies every operation using token is denied.
- Suspended(extension) implies no new invocation is accepted.

These are sketches, not Dafny code or completed proofs. Define exact predicates, states, and transitions before implementation.

## Verification workflow
1. Define state, events, preconditions, postconditions, and invariants.
2. State trust assumptions and excluded behaviours.
3. Prove safety properties and feasible liveness properties.
4. Add negative tests for invalid transitions.
5. Define a refinement mapping to implementation.
6. Add conformance tests against the abstract model.
7. Record Dafny version, dependencies, commands, and reproducible CI evidence.

Proofs cover only the model and assumptions; they do not automatically verify databases, networks, cryptographic implementations, third-party components, deployment configuration, or side-channel absence.
