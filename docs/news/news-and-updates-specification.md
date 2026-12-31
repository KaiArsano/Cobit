# Cobit News and Updates Specification

| Field | Value |
|---|---|
| Document ID | COBIT-NEWS-001 |
| Version | 0.1.0 |
| Status | Proposed |
| Owner | Product and content engineering |
| Approver | Project maintainer |
| Scope | Platform-wide News, application/project News, provenance and subscriptions |

## 1. Purpose

Cobit provides one coherent News system with two primary scopes:

1. **Platform News** — updates about Cobit itself and platform-wide notices.
2. **Application News** — a dedicated News section on each application or project page, containing updates about that specific application/project.

This is one publication model with two publication scopes and a separate personalized aggregation. The publication scopes are Platform and Application/Project. The Following view is a user-specific aggregation of posts the user is authorized to see; it is not a publication scope and does not change a post's canonical scope. A post can appear in multiple views while retaining one canonical identity, author and publication history.

## 2. Distinguish News from adjacent features

| Content | Primary location | Meaning |
|---|---|---|
| Platform announcement | Platform News | Cobit service, policy, feature or operational update |
| Application announcement | Application page → News | Update from a verified application maintainer |
| Release | Application page → Releases; optionally referenced in News | A versioned software release and its artifacts |
| Release-derived update | Application page → News | A concise item pointing to a new release |
| Community conversation | Community channel | Member discussion, questions and informal updates |
| External publication | News item with source attribution | Journalism, research or an external article linked by Cobit or a publisher |

A chat message, pull request, release note or external article must not be silently transformed into an official application announcement. Each content type retains its own source and label.

## 3. Navigation and page behavior

### 3.1 Platform News

The Platform News view includes:
- latest Cobit announcements and platform operational notices;
- application/project posts whose publisher explicitly authorized Platform distribution;
- important release and security-advisory references selected for Platform distribution;
- clearly attributed external coverage or research selected by Cobit editorial staff.

Following is a separate personalized view. It aggregates authorized updates from projects the user follows, while preserving each item's original application/project scope and provenance. Following a project MUST NOT publish or promote its posts to Platform News. The interface may provide **Platform**, **Announcements**, **Following** and **Releases** views. Sorting defaults to newest first, with pinned official notices clearly marked and their publication dates preserved.

### 3.2 Application News

Every application/project page MUST contain a first-class **News** section in the page navigation. It is a filtered feed for that application/project, not merely a link to the global News page. It has a stable URL, chronological history and a follow/notification control.

The page's proposed navigation areas are **Overview**, **Releases**, **Repository**, **News**, **Community**, **Security** and **Contributors**. Individual projects may hide empty optional sections only when the omission does not make navigation inconsistent or conceal a meaningful state.

An application News page may contain maintainer announcements, release-derived updates, security advisories and attributed community highlights. It must label which of these is official and who published it.

### 3.3 Distribution across feeds

Every post has one canonical post ID and one or more explicit publication scopes. An application/project-scoped post appears in that project's News page. It appears in Platform News only when an authorized publisher explicitly selects Platform distribution or a Cobit editorial process features it. It may appear in a user's Following view when the user follows the project and is authorized to read it. Following is a query/filter over canonical posts, not a write to the post's publication scopes. A post is not duplicated just because it appears in multiple views.

## 4. Content types and provenance

Each item MUST have:
- immutable post ID and canonical URL;
- scope type (platform, application, or project), scope ID and visibility;
- content type (announcement, release update, security advisory, editorial link, or community highlight);
- author identity, publisher identity and author role at publication time;
- publication timestamp, last-edit timestamp and publication state;
- source URI and source type where it references upstream content;
- optional related repository, release, artifact digest or community reference;
- moderation/editorial status and an audit trail for significant edits or withdrawal.

Visible origin labels MUST distinguish:
- **Cobit announcement** — published by an authorized Cobit platform account;
- **Verified maintainer update** — published by an account authorized for that application/project;
- **Release update** — derived from a linked upstream release and labelled as automated/source-derived;
- **Community contribution** — submitted by a community member, not an official maintainer statement;
- **External source** — a third-party article/research item, linked to its publisher.

A verified publisher label proves control of an account or project publishing authority under Cobit's process; it does not guarantee the truth or safety of every statement.

## 5. Publishing workflow

### 5.1 Platform announcements

Only designated Cobit platform publishers may publish official platform announcements. High-impact notices (security, account, privacy or service availability) require an explicit publisher role and an audit record. Pinning, editing and withdrawal are controlled actions.

### 5.2 Application/project updates

A maintainer may publish an application News item only after the project association and maintainer authority have been verified. Imported GitHub repositories remain unclaimed until a verified owner/maintainer claim is completed. Imported release metadata can still create a clearly marked **Release update** without pretending it is a human maintainer announcement.

### 5.3 External items

External items link to their original source and show the source publisher and publication date. Cobit may add a concise original summary with attribution, but must not reproduce full external articles or present an external publisher's reporting as Cobit's own announcement.

### 5.4 Edit and withdrawal

Edits preserve an audit trail for author, editor, timestamp and reason where material. Withdrawn items show an appropriate unavailable/withdrawn state when a historical reference remains useful. Deleted or private upstream sources must not be represented as currently available.

## 6. Following and notifications

Users may follow an application/project or subscribe to platform announcement categories. Notification preferences support in-product notifications and, where configured, email/digest delivery. Users can pause or unsubscribe without losing access to public News pages.

Notifications must be deduplicated by canonical post ID, scope and delivery channel. A post shown in both Platform News and Application News should not generate duplicate alerts unless the user explicitly subscribes to distinct alert classes.

## 7. Search and ranking

The MVP defaults to chronological order. Pinned notices are visually distinct and must show their original publication date. Search and filtering may use title, summary, application, publisher, type and publication date.

Paid placement, sponsored content or promotional ranking is not part of the initial News MVP. If later introduced, it must be labelled clearly and must not be blended with official security notices or ordinary chronological results.

## 8. Data ownership and interfaces

Cobit PostgreSQL is authoritative for Cobit News posts, scopes, publisher links, publication state, source provenance, subscriptions and delivery status. Forgejo/GitHub remains authoritative for upstream releases and repositories. The community chat provider remains authoritative for chat messages.

The News API must support:
- list by Platform or canonical application/project publication scope;
- retrieve a personalized Following aggregation by authenticated user and followed-project set, with authorization rechecked for every post;
- list by content type and publication state;
- retrieve a post by canonical ID;
- publish, edit, pin, withdraw and moderate under role checks;
- follow/unfollow a scope and update notification preferences;
- idempotent ingestion of release-derived events;
- filtering and pagination using stable ordering.

External source material and repository release notes are untrusted input. Store a canonical source link and concise attributed summary rather than copying an entire page. Preserve retrieval timestamps and source provenance.

## 9. Security, privacy and moderation

All publication, editing, pinning and withdrawal operations require server-side authorization. Imported metadata, external links, community submissions and release notes are untrusted. Render sanitized content, validate URLs, rate-limit submissions and provide report/correction workflows.

Private project announcements must inherit the visibility of their project and must not leak through the platform-wide feed, search, notifications or cached previews. Notifications must not contain private titles or content for users who lack access. Audit events must record privileged changes without logging secrets or unnecessary private content.

## 10. MVP acceptance criteria

- The Platform News landing page contains only platform-scoped or explicitly featured items.
- The Following view aggregates followed-project items without changing their publication scope.
- Following a project does not itself cause its items to appear in Platform News.
- Every application/project page has a dedicated News section with a stable URL.
- A project-scoped post appears in that project's News feed.
- A post appears in the global feed only when its scope or editorial status authorizes it.
- A canonical post displayed in multiple feeds does not become duplicate records or duplicate notifications.
- Official Cobit, verified maintainer, release-derived, community and external items have distinct labels.
- GitHub-imported, unclaimed projects cannot publish verified maintainer updates.
- External articles are linked and attributed, not copied in full.
- Private News remains private across search, feeds, caches and notifications.
- Every privileged publication and moderation change is auditable.

## 11. Related documents

- [General product specification](../software-specification/01-general-product-specification.md)
- [UI/UX specification](../software-specification/03-ui-ux-and-design-specification.md)
- [Architecture](../software-specification/04-architecture-and-system-design-specification.md)
- [Data and interfaces](../software-specification/06-data-and-interface-specification.md)
- [Security and privacy](../software-specification/07-security-and-privacy-specification.md)
- [Community platform](../community/community-platform-specification.md)
- [GitHub catalogue adapter](../marketplace/github-catalog-adapter.md)

## 12. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial platform and application News specification | Proposed |
