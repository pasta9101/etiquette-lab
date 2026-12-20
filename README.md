# Etiquettea

Social etiquette for modern life. A short question first; real response counts, optional context, and public discussion after voting.

**Visit:** https://etiquettea.com/

- [Dinner bill splitter](https://etiquettea.com/tools/split-bill): divide shared food, drinks, tax, and tip while keeping the total exact to the cent.
- [RSS feed](https://etiquettea.com/feed.xml): questions and useful tools.

## Participation

Polls use A/B/C/D single-choice answers. Other can include a private explanation. Country and U.S. state are optional. Public comments are a separate, explicitly public form that appears after voting. Comments and likes are browser-limited, not verified identities or representative survey findings.

## Build and verify

Use Node.js 22.13 or later:

```sh
node scripts/build.mjs
node scripts/test.mjs
node pages/build.mjs
```

Edit `worker/index.js`, `content-en.mjs`, `guides.mjs`, and files under `public/`. Generated `dist/` files are not the source of truth. The calculator is a standalone module at `public/js/bill-splitter.js`.

For a local preview after building, run `node scripts/preview.mjs` and open `http://localhost:4173`. It initializes all migrations only in a fresh in-memory SQLite database and serves images and browser modules from `public/`. Restarting clears local votes, comments, and likes; it never connects to production D1. The Secure voting cookie is preserved; use a browser that supports Secure cookies on localhost.

## Deployment

Cloudflare Pages project `etiquettea` builds the `main` branch with root directory `pages`, build command `node build.mjs`, and output directory `dist`. The advanced-mode Worker serves the shared application; static images and scripts are copied from `public/` and fetched through `ASSETS`.

The `DB` binding uses D1. Migrations `0000` through `0003` have already been applied to production. Do not run them again blindly or seed production with test votes, comments, or likes. Local tests use an isolated in-memory SQLite database.

See [COMMUNITY_OPERATIONS.md](COMMUNITY_OPERATIONS.md), [IMAGE_CREDITS.md](IMAGE_CREDITS.md), and [GROWTH_PLAN.md](GROWTH_PLAN.md) for moderation, photography, and audience development notes. [OUTREACH_PLAN.md](OUTREACH_PLAN.md) contains platform research and ready post drafts; [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) records the request audit and remaining account dependencies.

## Calculator promotion assets

The calculator, its dining guide, and its poll now use an original 1200 x 630 dinner-calculator social preview instead of a missing or unrelated preview. A separate 1000 x 1500 worked-example card is ready for Pinterest. Both PNGs live in public/images; rebuild them on Windows with scripts/build-share-images.ps1. The exact amounts match the calculator's documented four-person example. These are AI-assisted original typographic diagrams, with no third-party photograph or invented response counts.

campaigns/pinterest-dinner-calculator.json contains the first Pin title, description, destination, image, accessibility text and disclosure. It is a posting brief, not evidence that a Pin has been published. Record the actual published URL separately after verifying it.

The calculator's Share calculator action shares a public tool link without input values. Save on Pinterest opens a user-reviewed composer with the correct card and destination; no Pinterest SDK is embedded. Existing users can share before voting.

## Receipt totals and optional mobile checks

The bill splitter supports percentages or exact tax/tip dollar amounts. Exact amounts preserve the entered totals and allocate them proportionally to assigned shared food/drinks; this is not an itemized reconstruction of which orders were taxed. Shared food is still equal across diners. General sharing excludes inputs; Copy breakdown intentionally includes the requested calculation.

Run the main checks with `node scripts/build.mjs`, `node scripts/test.mjs`, and `node pages/build.mjs`. An optional real-browser regression test is available as `node scripts/test-mobile.mjs` after installing Playwright and its Chromium browser in your test environment. It starts and stops a disposable local preview, blocks external requests, checks nine routes at 390 × 844, verifies the homepage Submit fits the first viewport, and exercises fee modes and exact totals. It never submits a poll. For a serverless test installation, ETIQUETTEA_CHROMIUM_MODULE can point to a locally installed compatible Chromium module. Browser test dependencies are not required by the production build.

## Reader guide sharing

All five guides include a short practical first step, native Share guide, Copy guide link and a WhatsApp draft link. Sharing uses only each guide’s public title/canonical .com URL, never incoming query strings, fragments, cookies, votes, location, Other explanations or comments. Native cancellation is silent; every copy attempt exposes a read-only manual-copy field, including when the clipboard API resolves. These controls do not post automatically or establish any traffic/conversion result.

## Poll-first navigation

Guide links are removed from the main navigation, footer, homepage and post-vote poll context. The RSS feed lists the ten questions and bill splitter. Existing guide URLs and sitemap entries stay available for existing links. New outreach focuses on the polls and homepage.
