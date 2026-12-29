# chandler.fun

Personal portfolio for Chandler Thomlison, live at https://chandler.fun.

A single scroll-driven page: a man and his dog walk past six stops (About, Data & AI, Live Opti, Sparkball, Consulting, Contact). Scenes are inline SVG; the text layer is HTML over them.

## Structure

```
public/
  index.html                       page, styles and scripts in one file
  assets/                          images, videos, client logos, resume PDF
wrangler.jsonc                     Cloudflare Workers static-assets config
docs/decisions/                    architecture decision records
```

No build step and no runtime dependencies.

## Run locally

```
npx wrangler dev
```

Or serve `public/` with any static server, e.g. `python -m http.server -d public 8080`.

## Deploy

```
npx wrangler login     # account that owns the chandler.fun zone
npx wrangler deploy
```

Deploys the Worker `chandler-fun` and attaches the custom domains `chandler.fun` and `www.chandler.fun`. The account ID is pinned in `wrangler.jsonc`.

## History

Commits before 2026-12-29 were rebuilt from saved design builds: one commit per milestone, dated when that build was made. Copy that was later removed from the site was cleaned out of those snapshots. From 2026-12-29 on, changes go through pull requests.

## Decisions

- [0001: Host on Cloudflare Workers static assets](docs/decisions/0001-cloudflare-workers-static-assets.md)
- [0002: Draw the timeline nav over the hidden original trail](docs/decisions/0002-timeline-nav-over-hidden-trail.md)
