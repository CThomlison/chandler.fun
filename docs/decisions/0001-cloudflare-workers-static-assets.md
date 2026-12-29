# 0001: Host on Cloudflare Workers static assets

Date: 2026-12-29
Status: Accepted

## Context

The site is static HTML, images and video. The chandler.fun DNS zone is already on Cloudflare.

## Decision

Serve `public/` with Workers static assets (no Worker script) and attach chandler.fun and www.chandler.fun as custom domains in `wrangler.jsonc`. The resume is hosted as a PDF in `public/assets` rather than linked to Google Drive, so viewers get a stable file with no Drive UI or account prompts.

## Consequences

- Deploys are one command (`wrangler deploy`) with DNS and certificates handled by Cloudflare.
- Wrangler must be logged into the account that owns the zone; that is a different account from Live Opti's, so switching logins is needed between the two projects.
- Unknown paths return 404 (`not_found_handling: 404-page`).
