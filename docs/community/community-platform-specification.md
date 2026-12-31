# Cobit Community Platform Specification

| Field | Value |
|---|---|
| Document ID | COBIT-COMMUNITY-001 |
| Version | 0.1.0 |
| Status | Proposed |
| Owner | Product and community engineering |
| Approver | Project maintainer |
| Scope | User-created communities, channels, membership, communication and moderation |

## 1. Purpose

Cobit Communities is a first-class social and collaboration area of the platform. It provides a Discord-like community experience without making a repository, pull request or code contribution a prerequisite for participation. People may create communities around software projects, learning groups, technologies, organizations or shared interests.

A community conversation is different from a code review and different from an official project announcement. Each has its own permissions, context and retention policy.

## 2. Product concepts

| Concept | Definition |
|---|---|
| Community | A discoverable or invite-only space with an owner, members, roles and channels |
| Channel | A named communication area within a community |
| Text channel | A channel for messages, replies, links and supported attachments |
| Announcement channel | A controlled channel where authorized maintainers/moderators publish notices |
| Community role | A community-scoped set of permissions such as owner, administrator, moderator or member |
| Official project community | A community linked to an application/project and verified through a maintainer-controlled process |

Communities are not required to belong to an application. An application may link to one or more communities, and a community may support multiple applications or projects.

## 3. User journeys

### 3.1 Create a community

1. A signed-in user selects **Create community**.
2. Cobit explains public, private and invite-only visibility.
3. The creator sets the community name, description, icon, topics and initial rules.
4. The creator creates initial channels, including a welcome/information channel.
5. The creator becomes the community owner and can appoint administrators and moderators.
6. Cobit publishes a community page according to the chosen visibility and discovery settings.

### 3.2 Discover and join

A user can search or browse public communities, inspect their purpose, rules, channel list and moderation information, and then join or request access. Private communities require an invitation or an approved request. Joining a community does not grant access to its linked private repositories or organization resources.

### 3.3 Communicate

The first release supports text messages, threaded replies, mentions, reactions, links, notifications, channel descriptions and supported image/file attachments subject to safety controls. Users can leave, mute or report a community. Voice/video rooms, streaming and large-scale event broadcasting are later capabilities.

### 3.4 Connect a community to an application

An application maintainer can associate an application page with a community after proving control of the relevant application/project or completing an approved maintainer-verification process. The application page displays a **Community** section with the official link and any public support channels. A generic community link is never represented as official without verification.

### 3.5 Canonical project identity and association

Application/project pages use the canonical `ApplicationProject` identity defined in the Data and Interface specification. A community-to-project link is a separate many-to-many association: one community may support multiple projects, and one project may link to multiple communities. The association record MUST identify the community and canonical project IDs, its verification state, requesting and verifying actors, evidence reference, timestamps and any revocation details. A mutable repository name or URL MUST NOT be the association's primary key. Only a verified, non-revoked association may be labelled an **official project community**. Verification establishes the association under Cobit's process; it does not grant repository or organization permissions.

## 4. Functional requirements

- COBIT-COM-001: A user MUST be able to create a public, private or invite-only community, subject to platform eligibility and abuse controls.
- COBIT-COM-002: A community MUST have an owner and support scoped administrator, moderator and member roles.
- COBIT-COM-003: Communities MUST support multiple named channels with independent visibility and posting permissions.
- COBIT-COM-004: The MVP MUST support text messages, replies/threads, mentions, reactions and notifications.
- COBIT-COM-005: A user MUST be able to join, leave, mute, block or report where applicable.
- COBIT-COM-006: Moderators MUST be able to review reports and apply proportionate actions with an audit record.
- COBIT-COM-007: Community membership MUST NOT imply repository, organization or billing permissions.
- COBIT-COM-008: Applications MUST be able to link an official community only after a documented verification step.
- COBIT-COM-009: Cobit MUST provide a stable community URL and discoverability controls.
- COBIT-COM-010: Community integration MUST be replaceable through a provider adapter.

## 5. Role and permission model

| Role | Baseline authority |
|---|---|
| Owner | Owns community settings, appoints administrators, transfers ownership and may close the community |
| Administrator | Manages channels, membership, roles and community settings within owner-defined limits |
| Moderator | Reviews reports and moderates content/members within assigned scope |
| Member | Reads and writes in channels allowed by channel rules |
| Visitor | Sees only public community metadata and public channels |

Roles are community-scoped. Cobit platform administrators do not automatically become community moderators for ordinary conversation. Emergency platform intervention is a separate, auditable power.

## 6. OSS integration direction

Matrix is the preferred candidate for the initial technical spike. Matrix Spaces group Rooms, and Rooms provide permissioned communication areas. This maps well to a Cobit community containing channels. The Matrix specification also defines membership, join rules, room state and federated server communication.

This is a candidate, not a final production selection. The spike must evaluate a supported homeserver and client combination, operational cost, moderation experience, accessibility, identity mapping, account lifecycle, media handling, backups, retention and federation behavior. Cobit MUST use a replaceable adapter and MUST NOT implement a new messaging protocol or fork a complete chat server as its first approach.

### 6.1 Data ownership

- Cobit owns community catalogue records, canonical slugs, community-to-application links, Cobit identity mappings, verification status, platform discovery and its own moderation/audit records.
- The selected chat service owns message events, room timelines and provider-native communication state.
- Cobit stores provider identifiers and necessary synchronization state, not a second full copy of message history.
- The chat service's administrator credentials remain server-side and are never exposed to browser code or AI agents.

### 6.2 Federation and MVP boundary

Federation MUST remain disabled or explicitly allowlisted for the first hosted pilot unless a separate reviewed decision accepts cross-server data replication, moderation responsibilities, incident response, data residency and retention consequences. Private community content must not become public through an incorrect room/space join rule.

The first release is text-first. Voice/video, live streaming, public federation and complex cross-platform bridges are explicitly out of MVP scope.

## 7. Safety, privacy and moderation

Treat messages, profile fields, links, images and files as untrusted user-generated content. Apply rate limits, spam controls, safe Markdown rendering, upload size/type restrictions, link protections, reporting, moderator queues, moderator action logs and a documented appeal/correction process.

Community owners must publish understandable rules. Cobit must provide an accessible path to report harassment, impersonation, spam, dangerous content or privacy violations. Do not disclose private membership lists or private channel activity on public application pages. Do not use private community messages to train or personalize AI agents by default.

Removal from a community MUST deny access at the Cobit authorization boundary immediately after the membership state change is committed. The proposed service target for a healthy chat provider is provider-side membership revocation within **60 seconds** of the committed removal; this is a maximum propagation target, not a best-effort average. Provider synchronization failures MUST leave the association in `revocation_pending`, deny all Cobit-mediated access, stop issuing new provider credentials/capabilities for that membership, alert operators and retry idempotently. The system MUST NOT report revocation as complete until the provider confirms it. If provider-side revocation cannot be confirmed, the community integration MUST fail closed for the affected private channel(s) and surface the unresolved state to operators. The 60-second target does not apply while the provider is unavailable; the system must expose that exception rather than claim completion. Moderator actions must be scoped and attributable; no single community moderator may change platform-wide account permissions.

## 8. Application page integration

The application/project page may show:
- verified official community name and join link;
- public support, announcements and developer channels;
- community status and last-updated metadata when reliably available;
- a clearly separated path to the full community page.

The application **News** section remains a structured project feed. A message in a chat channel does not automatically become an application News post. Maintainers may explicitly publish a news item and optionally cross-post a link into a community announcement channel.

## 9. Acceptance criteria

- A user can create a community and configure visibility, rules and initial channels.
- A user can discover and join a public community without joining a repository.
- An authorized owner can appoint a moderator with community-only permissions.
- An ordinary member cannot change owner settings or moderate outside their authority.
- Removing a member is denied at the Cobit boundary immediately and triggers provider revocation within 60 seconds while the provider is healthy.
- If provider synchronization fails, the membership remains `revocation_pending`, new access is denied and provider revocation retries are observable and auditable.
- The system does not report provider-side revocation complete until confirmed.
- A report can be submitted, reviewed and resolved with an auditable outcome.
- Private community metadata and messages are not exposed on public application pages.
- Provider outages do not grant extra permissions or corrupt membership state.
- The provider can be replaced without changing the public Cobit community API.

## 10. Related documents

- [Product specification](../software-specification/01-general-product-specification.md)
- [UI/UX specification](../software-specification/03-ui-ux-and-design-specification.md)
- [Architecture](../software-specification/04-architecture-and-system-design-specification.md)
- [Data and interfaces](../software-specification/06-data-and-interface-specification.md)
- [Security and privacy](../software-specification/07-security-and-privacy-specification.md)
- [News and updates](../news/news-and-updates-specification.md)

## 11. References

- Matrix Client-Server API — Spaces: https://spec.matrix.org/latest/client-server-api/
- Matrix community guide — Spaces and communities: https://matrix.org/docs/communities/getting-started/
- Matrix rooms and events: https://matrix.org/docs/matrix-concepts/rooms_and_events/

## 12. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial community platform specification and Matrix evaluation direction | Proposed |
