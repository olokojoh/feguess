# On-Page SEO Plan

## Product baseline

- Product: FE Guess, an unofficial Fire Emblem character attribute guessing game.
- Audience: English-speaking Fire Emblem players searching for the named game or a Wordle-style character quiz.
- Primary user action: Submit a character guess; continue in Unlimited Mode after the daily puzzle.
- Default language: English.
- Rendering framework: Static HTML with client-side JavaScript enhancement.
- Assumptions: `https://feguess.com` is the production origin. Ranking, volume, and Search Console performance remain unverified until launch.
- Asset decision: The layout and atmosphere reference the target site, but the project uses an original generated fantasy ensemble instead of copied character artwork.

## Page map

| Page type | Canonical URL | Search intent | Primary keyword cluster | Indexing | Title | H1 | Above-fold task/answer | Schema | Key internal links |
|---|---|---|---|---|---|---|---|---|---|
| Homepage / daily tool | `https://feguess.com/` | Navigational + tool | fe guess, fe guess game, Fire Emblem character guessing game | index | FE Guess — Daily Fire Emblem Character Guessing Game | Today's FE Guess Character | Character search, eight-attempt meter, clue legend, and release order | WebSite, WebApplication, FAQPage | Unlimited Mode, How to Play, FAQ |
| Unlimited tool | `https://feguess.com/unlimited/` | Tool | fire emblem wordle unlimited, fe guess unlimited | index | FE Guess Unlimited — Fire Emblem Wordle Unlimited | FE Guess Unlimited | Character search, random answer, eight-attempt meter, and replay action | WebApplication, BreadcrumbList | Daily puzzle, How to Play |

## Site-wide decisions

- Canonical policy: Every indexable page self-canonicalizes to the HTTPS non-`www` URL on `feguess.com`.
- Parameter policy: No parameter URLs are required. Tracking parameters should redirect or canonicalize to the clean page at the hosting layer.
- Search-page indexing policy: There is no public search-result route; in-game suggestions are UI state only.
- UGC indexing threshold: Not applicable; the current product has no UGC.
- Pagination: Not applicable to the two-page static launch.
- Sitemap groups: One small sitemap containing the two canonical, indexable pages.
- Language/hreflang: English only; no hreflang until complete translated URLs exist.
- Artwork/IP: No official portraits or logos are shipped. The footer includes an unofficial fan-project disclaimer.
- Future content: Answer pages and character database pages were identified in research but are intentionally excluded from this focused build until they can offer unique, maintainable content.

## Validation

| Check | Evidence | Result |
|---|---|---|
| Core content in initial HTML | Both HTML files contain the H1, tool form, clue explanation, release order, and supporting copy | Pass |
| Unique Title and Description | Page-specific metadata in `/index.html` and `/unlimited/index.html` | Pass |
| Self-referencing canonical | `https://feguess.com/` and `https://feguess.com/unlimited/` | Pass |
| One H1 per page | One H1 in each HTML file | Pass |
| Crawlable internal links | Header, content CTA, and footer use normal `<a href>` links | Pass |
| Index controls | Both launch pages are index/follow and included in `sitemap.xml` | Pass |
| Structured data | Visible claims are represented by WebApplication, FAQPage, and BreadcrumbList JSON-LD | Pass |
| Mobile layout | Browser verified at a 390 × 844 CSS-pixel viewport: no horizontal overflow; game width 374px | Pass |
| Production HTTP status and redirects | Canonical pages return 200; HTTP and `www` permanently redirect to HTTPS apex; repository-only and missing paths return 404 | Pass |

## Open items

- Use real Search Console query data before expanding into answer or translated pages.
- Expand and independently review the character roster before marketing the game as comprehensive.

## Audit and remediation log

### 2026-08-01 — AUDIT+FIX

- Scope: Repository and local runtime for `/` and `/unlimited/`; production hosting, Search Console, traffic, rankings, and CTR were not verified.
- Baseline: Both pages returned 200 locally with unique Title, Description, canonical, robots, and one H1; initial HTML contained the core game task and crawlable cross-links; sitemap and robots rules agreed with the two-page index policy.
- Fixed: Completed Twitter/X image metadata across both pages, aligned visible copy with the structured-data claim that the games are free, and made Unlimited Mode copy accurate about the 31-character curated roster, possible repeats, and the manual next-round action.
- Verification: Rechecked raw HTTP responses, parsed all JSON-LD and XML, exercised one guess per mode, and tested 1440 × 1000 plus 390 × 844 rendered layouts after changes; all checks passed.

### 2026-08-01 — R05 repair (post-verification fixes)

- Privacy page: advertising and consent sections rewritten as future-conditional statements (no ads or CMP exist yet); the advertising section commits to being updated before the first ad is served. Meta description aligned. When AdSense and the CMP actually go live, both sections must be switched to present tense to match the real setup.
- `app.js`: `restoreDaily()` now re-renders the attempt counter after restoring saved guesses; the daily pick is computed by walking the hash chain forward from day 0 so consecutive-day repeats are impossible by construction (the previous guard compared raw hashes only). The daily answer sequence differs from the R03 build.
- Result banner: "Correct — well played!" became "Correct! Well played."
- Titles and Open Graph titles keep the em-dash separator on purpose; it is the documented title convention in this plan's page map, not body copy.

### 2026-08-01 — R03 implementation (AdSense readiness)

- Scope: local repository only; no HTTP, browser, or production checks were run in this round (formal verification is owned by the release process).
- Structure: deployable files moved into `public/` as the sole deploy root so internal documents (`docs/`, `README.md`, research notes) can no longer ship to production.
- New pages: `/characters/` (roster of 31 records, clue field definitions, class-group matching rules, release-order table; indexable, added to sitemap) and `/about/`, `/contact/`, `/privacy/` (trust pages, `noindex,follow`, excluded from sitemap, linked from every footer).
- Game pages: how-to-play copy now explains gold class matches, weapon/hair set overlap, Earlier/Later direction, and the midnight-UTC reset; homepage FAQ gained a reset question; FAQPage JSON-LD text now matches the visible FAQ word for word.
- Logic: daily answer selection switched from `utcDay() % roster` (a fixed 31-day rotation in file order) to a hash of the UTC day with a repeat guard.
- Page map addition: `/characters/` targets informational queries about the game's data and rules; trust pages are intentionally kept out of the index.
- Release preparation added `public/ads.txt` from the owner-provided reference and replaced the contact placeholder with the public GitHub Issues tracker. Production deploy, AdSense account-side connection, CMP configuration before the first ad, and production path-isolation checks remain release-stage work.

### 2026-08-01 — Production launch

- Published `main` to the Cloudflare Pages project `feguess` using native Git integration with `public/` as the output directory.
- Connected `feguess.com` and `www.feguess.com`; both custom domains are active with SSL. A Cloudflare redirect rule sends `www` to the HTTPS apex while preserving path and query.
- Added a custom 404 document so repository-only and missing paths return 404 instead of the static fallback response.
- Verified all sitemap URLs, public trust pages, assets, `robots.txt`, and the exact owner-provided `ads.txt` on production. Completed a real daily-game submission in a browser.
- Added and DNS-verified the Search Console domain property `sc-domain:feguess.com`. Submitted `https://feguess.com/sitemap.xml`; Search Console reported `Success` with 3 discovered pages.
