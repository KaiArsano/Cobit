# UI/UX and Design Specification

| Field | Value |
|---|---|
| Document ID | COBIT-SS-03 |
| Version | 0.2.0 |
| Status | Proposed |
| Owner | Product design |
| Approver | Project maintainer |
| Scope | Cobit web portal and responsive experiences |

## 1. Purpose

Define an approachable interface for first-time users without hiding the depth expected by experienced developers.

## 2. Design principles

1. Explain the outcome before exposing technical vocabulary.
2. Give every primary action a clear description and predictable result.
3. Never hide important security, privacy or permission implications.
4. Keep advanced features discoverable rather than deleting them from novice mode.
5. Use consistent navigation, typography, colour, focus indicators and interaction states.
6. Design original Cobit branding; do not copy GitHub logos, icons, proprietary artwork or exact branded page designs.

## 3. Main navigation

Proposed top-level areas:
- Home: recent activity, onboarding, assigned work and shortcuts.
- Discover: applications, templates, integrations, developer tools and learning collections.
- Repositories: personal and organization projects.
- Work: issues, pull requests, reviews and project boards.
- Build: workflows, packages and releases.
- AI Workspace: connected coding-agent sessions and reviewable changes.
- Organizations: members, permissions and administration.
- Communities: user-created spaces, channel navigation, membership and moderation.
- News: platform-wide announcements and explicitly featured project updates, with a separate personalized Following view for projects the user follows.

## 4. First-time experience

COBIT-UX-001: A first-time user MUST see a guided start page with options such as discover software, start from a template, import an existing project or create an empty repository.

COBIT-UX-002: A starter-project journey MUST explain the project purpose, skill level, tools needed, expected result and next steps.

COBIT-UX-003: Git vocabulary MUST be explained contextually. For example, a pull request may be introduced as a proposed change for review.

COBIT-UX-004: The user MUST see a preview of what a button will do before a destructive or externally visible action.

## 5. Cobit Discover experience

A listing card should communicate: name, category, short purpose, skill level, publisher, compatibility, evidence summary and one clear next action. Listing details include screenshots, guide, source, licence, versions, requirements, permissions, release notes and security evidence.

The catalogue should have accessible filters for intended use, experience level, language/platform, package type, maintenance status and licence. Ranking must not be secretly determined by paid placement. Sponsored or promoted listings, if ever supported, must be clearly disclosed.

A GitHub-imported card MUST display the upstream repository owner, a clear **Open original repository** link, GitHub star/fork counts with labels, the detected licence and the metadata sync time. Show an app icon only when the source image is identified as a project icon; otherwise show a neutral category icon and place the GitHub account avatar beside the maintainer attribution. The primary button MUST describe the actual action: **Install**, **Download release**, or **Download source (.zip)**. Never call a source-code archive an installer.

## 5.1 Application and project page

Every application/project page MUST expose a stable **News** section in its primary navigation. The proposed page areas are:
- **Overview** — purpose, screenshots, publisher, status and key actions.
- **Releases** — version history, release notes and linked artifacts.
- **Repository** — source, branches and contribution entry points where available.
- **News** — announcements and updates specifically associated with this application/project.
- **Community** — official community links and relevant community spaces, when configured.
- **Security** — licence, provenance, signatures and scan evidence.
- **Contributors** — maintainer and contributor attribution supported by source data.

The application News section is not merely a link to the global News page. It is a project-filtered feed with its own URL and subscription control. A project announcement may also appear in the platform-wide feed when its publisher explicitly gives it platform-wide distribution or Cobit editorially features it. Both appearances retain the same canonical post identity.

## 5.2 Community experience

A community is independent of a repository and may be created around a topic, learning group, organization or application. Community pages provide an overview, member list, roles and channel list. The first release prioritizes text channels, threaded replies, mentions, notifications, membership controls and moderator tools. Voice/video rooms are later scope and must not delay reliable text communication.

The interface must distinguish a community conversation from an official project announcement, release note or security advisory. Community posts are not automatically official application news.

## 6. Advanced developer experience

Repository pages must provide direct access to source browsing, branches, commits, pull requests, issue tracking, workflows and settings. Advanced actions should remain available through keyboard navigation and direct links.

## 7. Accessibility and responsiveness

Target WCAG 2.2 AA as the proposed accessibility baseline. Test keyboard-only navigation, screen-reader semantics, focus management, contrast, zoom, reduced motion, error messages and responsive layouts.

## 8. Verification and acceptance

Use moderated usability sessions with both first-time users and developers. A novice must successfully find a suitable starter project and explain what the selected action will do. All critical workflows must pass accessibility tests.

## 9. Dependencies and related documents

Primer is a design reference for component patterns and accessible interface principles, not a mandate to copy GitHub branding. See [References](../references/official-documentation.md), [Product](01-general-product-specification.md), [Cobit Discover](../marketplace/cobit-discover-specification.md), [Community Platform](../community/community-platform-specification.md) and [News and Updates](../news/news-and-updates-specification.md).

## 10. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.2.0 | 2026-12-30 | Project maintainer | Specify application News tabs and community navigation | Proposed |
| 0.1.0 | 2026-12-30 | Project maintainer | Initial UX specification | Proposed |