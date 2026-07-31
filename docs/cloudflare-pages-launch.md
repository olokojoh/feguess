# Cloudflare Pages Launch

- Repository: https://github.com/olokojoh/feguess
- Production branch: `main`
- Pages project: `feguess`
- Deployment mode: Native Git integration
- Package manager: None; static HTML, CSS, and JavaScript
- Install command: None
- Build command: None
- Root directory: Repository root
- Output directory: `public`
- Runtime version: None required
- Canonical domain: https://feguess.com
- Alternate-domain redirect: `www.feguess.com` permanently redirects to the apex while preserving path and query
- DNS zone owner/provider: Cloudflare, in the same account as the Pages project
- Functions routes: None
- Bindings: None
- ads.txt source and URL: `public/ads.txt`, https://feguess.com/ads.txt
- robots and sitemap URLs: https://feguess.com/robots.txt and https://feguess.com/sitemap.xml
- Search Console property: Domain property `sc-domain:feguess.com`
- Ownership verification: Google Search Console DNS record retained in the Cloudflare zone
- Sitemap submission: https://feguess.com/sitemap.xml; Search Console status `Success`, 3 discovered pages on 2026-08-01
- Last verified product commit: `d437b658e5e60c76320b180c1e52078ec8559374`
- Last verified date: 2026-08-01
- Rollback: Revert the release commit on `main`; the Git integration will create a production deployment from the reverted source. A prior successful deployment can also be selected in Pages while investigating.
- Remaining manual actions: Configure AdSense and a consent-management platform before serving ads; these account-side actions are outside the static-site launch

Only `public/` is deployed. Repository documentation remains outside the Pages output directory. Local research and outreach Markdown files are intentionally excluded from product commits.

Production verification covers the canonical and alternate domains, HTTPS redirects, TLS, all sitemap URLs, `robots.txt`, `ads.txt`, public assets, a real game submission, and 404 isolation for repository-only paths. The Cloudflare redirect rule is named `Redirect www to apex` and preserves paths and query strings.
