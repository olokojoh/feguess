# FE Guess

Static, browser-only recreation of the FE Guess character puzzle for `https://feguess.com`.
It includes a hash-scheduled daily puzzle and an unlimited random mode. Core page content,
metadata, canonical URLs, JSON-LD, navigation, FAQs, and the trust pages are present in the
initial HTML.

## Repository layout

Everything that ships to production lives in `public/`. Everything outside `public/` is
internal and must never be deployed.

- `public/` — the deploy root; upload only this directory to the static host
  - `index.html`: daily game and homepage SEO content
  - `unlimited/index.html`: unlimited game landing page
  - `characters/index.html`: full roster, clue field definitions, and matching rules
  - `about/index.html`, `contact/index.html`, `privacy/index.html`: trust pages
  - `app.js`: roster data, clue comparison, daily persistence, unlimited rounds
  - `styles.css`: shared responsive design
  - `assets/fe-guess-heroes.webp`: original generated background art
  - `ads.txt`: authorized AdSense seller record
  - `robots.txt` and `sitemap.xml`: crawler discovery
- `docs/`: internal plans and campaign records (not deployed)
- `README.md`, research notes: internal (not deployed)

## Run locally

From the repository root:

```bash
python3 -m http.server 4173 --directory public
```

Open:

- `http://localhost:4173/`
- `http://localhost:4173/unlimited/`
- `http://localhost:4173/characters/`

No install or build step is required.

## Deployment notes

Point the static host (Cloudflare Pages, Vercel, Netlify, or equivalent) at `public/` as the
output directory. Deploying the repository root would publish internal documents; do not do it.
After connecting the domain:

1. Redirect HTTP and `www` to `https://feguess.com`.
2. Confirm `/docs/`, `/README.md`, and other internal paths return 404 in production.
3. Keep the public GitHub Issues tracker enabled as the contact and correction channel.
4. Submit `/sitemap.xml` in Search Console.

## Product decisions

- The website is positioned as an unofficial fan-made puzzle.
- The local roster contains 31 representative characters; fields and matching rules are
  documented on `/characters/`.
- The daily answer comes from a hash of the UTC day (with a guard against repeating
  yesterday's character), not from a fixed rotation.
- No official portraits, logos, or source code from `fe-guess.com` are included.
- Daily state is stored in the browser under a UTC-day key; Unlimited Mode stores nothing.
- The canonical host is always `https://feguess.com`.
- Trust pages (`/about/`, `/contact/`, `/privacy/`) are `noindex,follow` and excluded from the
  sitemap; `/characters/` is indexable and included.

## Background asset

`assets/fe-guess-heroes.webp` was created with the built-in image generator and then
compressed locally to WebP. Final prompt:

> Create an original ensemble illustration of 12–16 fantasy tactical heroes arranged as
> a dramatic, hand-painted, anime-inspired strategy-RPG collage. Use original knights,
> mages, archers, riders, and tacticians; place characters around the left and right thirds
> with quieter dark space in the center for the interface. Use midnight navy, burgundy,
> muted gold, dusty blue, and restrained crimson. No text, logo, watermark, copyrighted
> characters, recognizable franchise symbols, costumes, or UI.
