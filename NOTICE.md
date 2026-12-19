# NOTICE

**C-LAB Geo Desk** is a modified version of **World Monitor**.

| | |
|---|---|
| Upstream project | World Monitor — https://github.com/koala73/worldmonitor |
| Upstream copyright | Copyright (C) Elie Habib and World Monitor contributors |
| Upstream licence | GNU Affero General Public License v3.0 only (AGPL-3.0-only), see `LICENSE` |
| Forked from | upstream `main` at commit `97cdd61` |
| Fork started | 2026-12-05 |
| Modified by | CLABDESK.COM (C-LAB), 2026-12-05 onwards |
| This version's source | https://github.com/Carbela1/clab-geo-desk |
| Live service | https://geo.clabdesk.com |

This modified version is distributed under the same licence, AGPL-3.0-only.
The `LICENSE` file and every upstream copyright and attribution notice are
kept unchanged. "World Monitor" is the upstream project's name and is used
here only to credit it; it is not the name of this product.

## Section 13 (network use)

Every page of the live service links to the complete corresponding source
code of the running version (footer: "Source code").

## Summary of modifications (AGPL §5(a))

Dated 2026-12-05. The full record is the git history of this repository
(`git log upstream/main..`).

1. **Branding.** Product name, short name, URLs and user agent come from one
   file, `brand.config.json`. Colours, fonts, radii and logo paths come from one
   file, `src/theme/theme.json` (neutral placeholders). Titles, meta and Open
   Graph tags, the web manifest, favicons, PWA icons and the desktop app name
   were replaced. Upstream logos, OG images and app names are not used.
2. **Single variant.** Only the `full` dashboard is shipped. The variant
   switcher, desktop download, MCP grant and desktop sign-in pages are off or
   removed.
3. **No calls to World Monitor's hosted services.** References to
   `*.worldmonitor.app` (API, checkout, Pro paywall, auth relay) were removed or
   pointed at the local install. A server-side guard
   (`scripts/clab/source-guard.mjs`) and a browser-side guard
   (`src/bootstrap/clab-egress-guard.ts`) refuse any remaining request to those
   hosts.
4. **No analytics or telemetry.** Umami, Vercel Analytics and Sentry are
   compiled out; tracking IDs were removed.
5. **Pro and upsells removed.** Pro banners, paywalled panels and the
   desktop-key relay are off (`feature-flags.json`).
6. **AI provider.** Analyst and briefs use any OpenAI-compatible endpoint via
   `AI_BASE_URL` / `AI_API_KEY` / `AI_MODEL`, with Ollama as fallback.
7. **Data-source policy.** One flag file, `feature-flags.json`, switches off
   major commercial publishers and personal/non-commercial API tiers. See
   `DATA_SOURCES_COMPLIANCE.md`.
8. **Legal footer and disclaimer** on every page: AGPL attribution with source
   link, and a Hebrew + English "information only, not investment advice"
   notice.
9. **Hebrew** is the default language, with right-to-left layout; English is
   second. Untranslated strings fall back to English (`TODO_TRANSLATIONS.md`).
10. **Deployment** docs for a single VPS with Docker and Caddy (`DEPLOY.md`).
