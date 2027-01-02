# Payday Ready SEO pages

Static site for the Payday Ready store. The article pages keep the original article wording.

## Pages

- `/` — index
- `/debit-order-tracker/` — Debit Order Tracker article
- `/debt-snowball-vs-avalanche-spreadsheet/` — Debt Snowball vs Avalanche Spreadsheet article
- `/zero-based-budget-spreadsheet/` — Zero-Based Budget Spreadsheet article
- `/sinking-funds/` — Sinking Funds article
- `/irregular-income-budget/` — Irregular Income Budget article
- `/cancel-stop-dispute-debit-order/` — Cancel, Stop or Dispute a Debit Order article
- `/january-budget-long-pay-gap/` — January Budget article
- `/budget-spreadsheet-vs-budgeting-apps/` — Budget Spreadsheet vs Budgeting Apps article
- `/paycheck-to-paycheck-budget-template/` — Paycheck-to-Paycheck Budget Template article
- `/biweekly-paycheck-budget-spreadsheet/` — Biweekly Paycheck Budget Spreadsheet article
- `/52-week-savings-challenge-2027-printable/` — 52 Week Savings Challenge 2027 Printable article
- `/bill-and-subscription-tracker/` — Bill and Subscription Tracker article
- `/grocery-budget-meal-planner/` — Grocery Budget Meal Planner article

## Canonical base URL

The intended production host lives in one place: `canonicalBaseUrl` in `config.json`.

The current value is `https://digistore-blush.vercel.app`. Canonical URLs keep a trailing slash on article pages, matching the URL that serves those pages. If the live host changes, update `canonicalBaseUrl` and run:

```bash
node build.mjs
```

Do not buy a domain for this setup.

## Build

```bash
node build.mjs
```

The generated HTML, `sitemap.xml`, and `robots.txt` are committed so the site can be hosted as static files with no paid services.

## New Year 2027 offer

Until Sunday 3 Jan 2027 at 9:59 AM SAST, `build.mjs` shows a site-wide offer strip, homepage checkout buttons, and `/NEWYEAR20?wanted=true` on paid spreadsheet, workbook, and bundle links. To remove the campaign after it ends, set `NEW_YEAR_2027_OFFER.enabled` to `false` in `build.mjs` and run `node build.mjs`.

## Vercel

This repo is a static site. `vercel.json` sets the build command to `node build.mjs`, serves the repository root, and sets `trailingSlash` to `true` so article URLs such as `/debit-order-tracker/` are the URLs that serve the articles.

## Cloudflare Pages

This repo is a static site. `wrangler.jsonc` sets `pages_build_output_dir` to `.`.

Cloudflare Pages settings:

- Framework preset: None
- Build command: `node build.mjs`
- Build output directory: `.` or `/`
