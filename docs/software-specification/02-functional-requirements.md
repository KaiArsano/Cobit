# 2. Functional requirements

Requirement IDs are stable references for implementation, tests, and Dafny models.

## Identity and access
- **ID-001** Users MUST register, authenticate, and recover accounts through configured methods.
- **ID-002** Scoped access tokens MUST be revocable.
- **ID-003** Administrators MUST define organisation, team, repository, and resource permissions.
- **ID-004** High-impact actions SHOULD support MFA and re-authentication.
- **ID-005** Credentials MUST use established cryptographic libraries and protected storage.

## Git and repositories
- **GIT-001** Users MUST create, import, clone, fetch, and push Git repositories.
- **GIT-002** Private data MUST NOT be exposed by public browsing, APIs, search, caches, logs, or exports.
- **GIT-003** Users MUST browse files, commits, branches, tags, and releases.
- **GIT-004** Destructive operations MUST require authorisation and clear confirmation.
- **GIT-005** Git object integrity MUST be preserved and failures reported without silent data loss.

## Collaboration
- **COL-001** Users MUST create, assign, label, comment on, and close issues.
- **COL-002** Users MUST open pull requests, review diffs, comment, request changes, approve, and merge subject to policy.
- **COL-003** Branch policies MUST be enforced server-side.
- **COL-004** Merge eligibility MUST bind checks and approvals to the exact proposed head and current target head.
- **COL-005** Security-relevant changes MUST produce auditable events.

## Cobit Discover
- **DISC-001** Users MUST search and browse by category, use case, platform, licence, and compatibility.
- **DISC-002** Listings MUST use a versioned machine-readable manifest.
- **DISC-003** Permissions, data handling, publisher, source, licence, and trust evidence MUST be visible before enablement.
- **DISC-004** Installation MUST request only declared permissions and support revocation/uninstallation.
- **DISC-005** Review MUST combine automated checks with human escalation for high-risk capabilities.
- **DISC-006** Curated, community-submitted, and independently audited listings MUST be distinguished.
- **DISC-007** Suspensions and withdrawals MUST be auditable and prevent new invocations.
- **DISC-008** Untrusted extension code MUST NOT execute inside the core application process.

## AI
- **AI-001** AI assistance MUST be optional and provider-pluggable.
- **AI-002** Users MUST be told what context is sent to each provider.
- **AI-003** Users/admins MUST be able to disable AI and configure eligible providers.
- **AI-004** Generated changes MUST be reviewable diffs and MUST NOT be silently committed or merged.
- **AI-005** Provider credentials MUST NOT be exposed to browser clients.
- **AI-006** AI output MUST be treated as untrusted and pass ordinary review and CI.

## Automation, APIs, and UX
- **AUTO-001** CI jobs MUST run in isolated environments with bounded permissions.
- **AUTO-002** Secrets MUST be withheld from untrusted contributions unless an explicit reviewed policy permits access.
- **API-001** Versioned APIs MUST document auth, rate limits, errors, and deprecation.
- **API-002** Webhooks MUST support signature verification, retries, and replay protection.
- **UX-001** Beginner workflows MUST explain unfamiliar concepts and provide safe exit/undo paths.
- **UX-002** Core workflows MUST be keyboard accessible and responsive.
