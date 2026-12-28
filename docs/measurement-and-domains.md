# Measurement and domains

Status as of 2026-12-28: boringtoolbox.com is registered at Porkbun
(expires 2027-12-26). All six subdomains (ip, sleep, words, calc,
phone, dragonborn) are added to their Vercel projects, Porkbun CNAMEs are
created, and `PUBLIC_SITE_URL` is set per project to its
`https://<sub>.boringtoolbox.com` value. This commit updates each site's
robots.txt sitemap line to its boringtoolbox.com host and triggers the
redeploys that apply the env vars. Still pending: enabling Web Analytics
per project and Search Console domain verification with sitemap submission.

## Current default URLs (baked into astro.config as fallbacks)

| Site | Default URL |
|---|---|
| whatismyip | https://boring-sites-whatismyip.vercel.app |
| sleep-calculator | https://boring-sites-sleep-calculator.vercel.app |
| wordunscrambler | https://boring-sites-wordunscrambler.vercel.app |
| calculator-collection | https://boring-sites-calculator-collection.vercel.app |
| phone-number-generator | https://boring-sites-phone-number-generator.vercel.app |
| dragonborn-name-generator | https://boring-sites-dragonborn.vercel.app |

Canonicals, og:url, sitemaps and robots.txt all derive from these defaults,
so search engines finally see self-consistent URLs.

## Env vars per Vercel project

Set in Vercel: Project > Settings > Environment Variables (Production).

- `PUBLIC_SITE_URL` — only when a custom domain lands, e.g.
  `https://sleep.example-domain.com`. Overrides the default above for
  canonicals, og:url and the sitemap. Also update that site's
  `public/robots.txt` sitemap line to match.
- `PUBLIC_PLAUSIBLE_DOMAIN` — only if Plausible is adopted, set to the exact
  serving host. The Plausible script renders only when this is set; unset
  means no Plausible script at all.
- `PUBLIC_PLAUSIBLE_SRC` — optional, for self-hosted Plausible.

## Turn measurement on (dashboard, per project, needs approval)

1. Vercel dashboard > each project > Analytics > Enable Web Analytics.
   The `/_vercel/insights/script.js` tag is already in the shared layout
   (and the wordunscrambler layout); it is inert until enabled per project.
2. Redeploy after merging this branch so the fixed canonicals ship.
3. Wait 24-48 hours, then check Analytics per project for first visits.

Note for whatismyip: its privacy copy now says aggregate analytics may count
visits when enabled and does not give us visitor IPs. Enabling Web Analytics
there is consistent with that wording; do not enable anything that logs IPs
without revising the no-logs claim first.

## Search Console (after redeploy)

1. Google Search Console > Add property > URL prefix, one per site URL above
   (or one domain property later, once a custom domain exists).
2. Verify via the HTML tag or DNS method offered.
3. Submit `sitemap-index.xml` for each site.
4. Check Coverage after a week; expect slow indexing on vercel.app
   subdomains, which is the main reason a custom domain matters.

## Custom domain decision (pending, purchase needs approval with quote)

Two shapes, decide before buying anything:

- One umbrella domain with subdomains (cheapest, one renewal, portfolio
  cross-links stay inside one property, weaker per-tool exact-match names).
- Six exact-match domains (best per-tool branding and resale separability,
  six renewals, six Search Console properties).

When a domain lands for a site: add it in Vercel Project > Settings >
Domains, set `PUBLIC_SITE_URL`, update robots.txt, redeploy, then add the
new property in Search Console and keep the vercel.app URL redirecting.

## Ads

No ad code is present and copy no longer claims otherwise. AdSense only
after a custom domain is live, Search Console shows real indexed traffic,
and the privacy pages are updated to disclose ad cookies before the code
ships.
