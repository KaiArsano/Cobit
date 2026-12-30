# Protecting the main branch

## Current status

The repository's ruleset listing was empty when checked on 2026-12-30. The connected GitHub integration did not have permission to read the legacy branch-protection endpoint and does not expose a ruleset-creation action. Therefore this document is a setup specification, **not evidence that main is protected**.

## Required GitHub configuration

A repository administrator should open:

**Settings → Rules → Rulesets → New ruleset → New branch ruleset**

Configure:

- Name: Protect main
- Enforcement status: Active
- Target branches: Include default branch (main)
- Restrict deletions: enabled
- Block force pushes: enabled
- Require a pull request before merging: enabled
- Required approvals: at least 1 when another eligible reviewer is available; define a maintainer-safe exception policy for a solo-maintainer repository
- Dismiss stale approvals when new commits are pushed: enabled
- Require conversation resolution: enabled
- Require status checks: enable after CI checks exist; select exact stable check names
- Require branches to be up to date before merging: enabled where the CI cost and merge workflow permit
- Do not allow bypass by default; limit any bypass role to an explicitly documented emergency process

Do not select status checks that do not yet exist. First add reliable CI workflows, then make those checks required.

## Acceptance test

After saving the ruleset, verify that:
1. A direct push to main is rejected for ordinary contributors.
2. A force push and branch deletion are rejected.
3. A pull request is required.
4. Required checks and review rules block merging when unsatisfied.
5. The configured bypass list is minimal and documented.

Record the ruleset URL, configuration, and verification evidence in the repository.