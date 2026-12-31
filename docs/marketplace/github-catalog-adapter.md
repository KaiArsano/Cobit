# GitHub Catalogue Adapter — Technical Design

| Field | Value |
|---|---|
| Document ID | COBIT-MKT-GITHUB-001 |
| Version | 0.1.0 |
| Status | Proposed |
| Owner | Marketplace and integration engineering |
| Scope | Automatic public GitHub repository discovery and upstream download links |

## 1. Purpose

Make useful software discoverable in Cobit without requiring every upstream maintainer to create a Cobit listing. Cobit reads public repository metadata through GitHub's supported API and renders an independent, attributed catalogue interface. GitHub remains the source of truth for the repository, its releases and its downloadable assets.

## 2. Import flow

1. A user pastes a public GitHub repository URL or selects a result from Discover.
2. Cobit validates and canonicalizes the repository URL, then resolves the repository using GitHub's public repository API.
3. Cobit normalizes the response into a listing keyed by the immutable repository ID.
4. Cobit retrieves published release metadata and asset information where available.
5. Cobit looks for a declared project icon; otherwise it uses a neutral category icon. The owner's avatar is shown only in the owner/maintainer area.
6. The page displays source-derived metadata, attribution, licence status, GitHub popularity counts, release information and the available actions.
7. Selecting a download opens the upstream GitHub asset/archive URL. Cobit does not copy the binary into its own storage.

This is an on-demand or bounded-refresh catalogue, not an unrestricted crawler of all GitHub repositories.

## 3. Metadata mapping

| Cobit field | GitHub source | Display rule |
|---|---|---|
| Project name | Repository `name` | Preserve upstream name; allow a display-name override only after a verified owner claim |
| Short description | Repository `description` | Show as upstream description |
| Source | Repository `html_url` and `full_name` | Always provide the canonical repository link |
| Upstream owner | `owner.login`, `owner.type` | Say "Upstream repository owner" or "Maintained on GitHub by" |
| Owner image | `owner.avatar_url` | Show as owner avatar, never as the project logo |
| Project topics/language | `topics`, `language` | Use as discovery filters; do not infer unsupported compatibility |
| Popularity | `stargazers_count`, `forks_count` | Label as GitHub stars/forks; never convert into Cobit ratings |
| Licence | `license.spdx_id` / licence metadata | Link to licence file; distinguish missing from unknown |
| Version/release | Published Release `tag_name`, `name`, `published_at`, `prerelease` | Mark prereleases clearly; keep version and source ref visible |
| Release notes | Release `body` / HTML URL | Label as upstream release notes |
| Downloads | Release `assets[].browser_download_url` | Use the URL supplied by GitHub; display filename and size |
| Integrity | Release asset `digest`, when present | Show only the exact reported digest; do not imply signature verification |

A release's uploader is not automatically the application's author. The repository owner may be an organization. The page must not state that a specific user authored the entire project unless the upstream project itself makes that claim and Cobit clearly attributes it.

## 4. Icon and image resolution

Use this order:
1. An icon path explicitly declared by a Cobit-compatible repository manifest or by a verified listing owner.
2. A project-logo asset in a conventional repository location, only after content-type, size and active-content checks.
3. A neutral icon based on the listing category.

The GitHub owner's avatar may be displayed alongside the upstream owner name. It may be used as a temporary visual fallback only when clearly captioned **Repository owner avatar**. Never silently use it as the software icon. Remote SVG/HTML and README-embedded active content must not be inserted directly into the Cobit page.

## 5. Download decision table

| Upstream state | Cobit action | Required explanation |
|---|---|---|
| Release has an asset whose package type/platform is declared | **Install** or **Download for [platform]** | Show release version, target platform, filename, size and available integrity information |
| Release has assets but no reliable install/platform declaration | **Download release asset** | Do not guess its compatibility; let the user choose an asset |
| No suitable release asset exists, but repository source is public | **Download source (.zip)** | This is a source snapshot at a pinned tag/commit, not an installer; it may need to be built and does not include Git history |
| No published release exists | **Download source (.zip)** from a pinned default-branch commit | Clearly show the commit SHA/date and the fact that no release asset was found |
| Repository is unavailable or source access is restricted | **Open source page** or show unavailable state | Do not use stale cached download links as if they were current |

Prefer the latest published stable release for the default view. If only prereleases exist, label them as prerelease and require a clear choice before download. A platform-specific installer button is allowed only when metadata explicitly supports the platform and package type. Always provide the upstream release page when available.

GitHub's generated ZIP is an archive of a selected source ref, not a binary installer and not a complete clone with commit history. The user action must be named **Download source (.zip)**, never **Install**.

## 6. Licence, provenance and attribution

Every listing must show:
- **Source repository:** owner/repository, linked to GitHub;
- **Upstream maintainer:** account/organization link, without implying sole authorship;
- **Listing origin:** "Automatically imported from a public GitHub repository";
- **Review state:** "Not submitted or reviewed by the upstream maintainer" until claimed;
- **Licence:** detected identifier and licence file, or "No licence detected";
- **Data provenance:** GitHub API and repository file references, plus last-synced timestamp.

Do not infer an open-source licence because a repository is public. If no licence is detected, state that permission to reuse and redistribute is not established by a repository licence. Cobit may still link users to the public repository and its GitHub-generated source archive, but must not imply that the download grants reuse rights.

Cobit must be presented as an independent interface, not as an official GitHub product or endorsed publisher. GitHub trademarks and logos are not Cobit's brand assets.

## 7. API, cache and operational policy

- Use the GitHub REST API for public repository, release and release-asset metadata.
- Request only fields and endpoints necessary for the listing.
- Cache responses and use ETag/Last-Modified conditional requests.
- Refresh on demand and on a bounded schedule; do not poll every repository continuously.
- Respect primary and secondary rate limits, `Retry-After`, reset headers and exponential backoff. Stop retrying when instructed by the API.
- Use a GitHub App or a user-authorized integration only for features that need authentication. Keep tokens server-side, scope permissions narrowly and never share tokens to evade rate limits.
- Link to `browser_download_url` and GitHub's archive endpoint. Do not proxy large binaries through Cobit's application in the MVP.
- If a source repo is renamed, transferred, deleted, made private or unavailable, update the listing state and canonical URL using the immutable repository ID.
- Keep upstream metadata separate from Cobit editorial notes, publisher claims, ratings and independent security findings.

## 8. Security boundaries

Repository descriptions, topics, README content, release notes, manifest files, images and release assets are untrusted input. Render textual data as sanitized Markdown/text. Do not execute content or follow arbitrary links embedded in repository files. Download links must originate from the GitHub API response or GitHub's documented archive endpoint.

A source scan applies only to its identified commit; a binary scan applies only to its exact asset digest. Cobit must not display a general "safe" verdict based solely on GitHub popularity, an available release, a declared licence or an automated scan.

## 9. MVP acceptance criteria

- A user can paste a public GitHub repository URL and receive a generated Discover listing without a manual publisher submission.
- The listing shows the upstream project name/description, owner, canonical repo link, GitHub stars/forks, licence status and sync time.
- The page never confuses owner avatar with project icon.
- If a compatible release asset exists, the page links to that GitHub-hosted asset and displays its version and file metadata.
- If no suitable asset exists, the page offers a correctly labelled source ZIP for a pinned ref and explains that it is not an installer.
- Unlicensed, stale, renamed, unavailable and prerelease states are clearly communicated.
- Cobit does not host duplicate upstream release binaries or represent itself as the publisher.
- API caching, conditional requests and rate-limit backoff are tested.

## 10. References

- GitHub REST API — repositories: https://docs.github.com/en/rest/repos/repos
- GitHub REST API — releases: https://docs.github.com/en/rest/releases/releases
- GitHub REST API — release assets: https://docs.github.com/en/rest/releases/assets
- GitHub REST API — repository archives: https://docs.github.com/en/rest/repos/contents
- GitHub REST API rate limits: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
- GitHub REST API best practices: https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api
- GitHub Terms of Service: https://docs.github.com/en/site-policy/github-terms/github-terms-of-service
