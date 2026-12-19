# Payday Ready SEO pages

Static site for the Payday Ready store. The two article pages keep the original article wording.

## Pages

- `/` — index
- `/debit-order-tracker/` — Debit Order Tracker article
- `/debt-snowball-vs-avalanche-spreadsheet/` — Debt Snowball vs Avalanche Spreadsheet article

## Canonical base URL

The intended production host lives in one place: `canonicalBaseUrl` in `config.json`.

The current default is `https://digistore.vercel.app`. That value is a placeholder because deployment has not happened yet. After deploy, set `canonicalBaseUrl` to the real Vercel production URL (or the live Cloudflare Pages URL if that is the host), then run:

```bash
node build.mjs
```

Do not buy a domain for this setup.

## Build

```bash
node build.mjs
```

The generated HTML, `sitemap.xml`, and `robots.txt` are committed so the site can be hosted as static files with no paid services.

## Vercel

This repo is a static site. `vercel.json` sets the build command to `node build.mjs` and serves the repository root.

## Cloudflare Pages

This repo is a static site. `wrangler.jsonc` sets `pages_build_output_dir` to `.`.

Cloudflare Pages settings:

- Framework preset: None
- Build command: `node build.mjs`
- Build output directory: `.` or `/`
