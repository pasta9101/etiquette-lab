# Etiquette Lab deployment

## Current state

English site with a black theme, eight polls, contextual commentary, privacy, terms, methodology, and contact pages. No ads, analytics, or fabricated responses are installed. AdSense has not been submitted or approved.

## Required database setup before launch

The Worker expects a Cloudflare D1 binding named `DB`. This configuration deliberately does not include a fake database ID. Before deploying for public use:

1. Create a D1 database named `etiquette-lab-votes` in the same Cloudflare account as the Worker.
2. Add its actual database ID and name to `wrangler.jsonc`:

```json
"d1_databases": [{
  "binding": "DB",
  "database_name": "etiquette-lab-votes",
  "database_id": "ACTUAL_ID_FROM_CLOUDFLARE",
  "migrations_dir": "drizzle"
}]
```

3. Apply `drizzle/0000_votes.sql` using D1 Console, or run `npx wrangler d1 migrations apply DB --remote` with an appropriately authorized Cloudflare session.
4. Connect `pasta9101/etiquette-lab` in Cloudflare Workers & Pages. Worker name: `etiquette-lab`, branch: `main`, root: repository root, no build command needed, deploy command: `npx wrangler deploy`.
5. Check homepage, contact pages, poll totals, a real vote, duplicate prevention, and mobile layout on the actual deployed HTTPS URL. Test responses should be tracked and removed before collecting public responses.

Without `DB` the poll API deliberately returns 503 and an honest message; it never pretends to save responses. Do not submit the site to AdSense while this setup remains incomplete.

## Local verification

Node 22.13+ is required for the SQLite-based tests. Run `npm test` (no Wrangler installation needed for these tests). The local preview uses an in-memory test database and loses responses when stopped. Production must use D1.

## Privacy and publication checks

The policy must describe actual hosting and retention practices before public launch. Cloudflare will host the direct deployment. No ChatGPT sign-in should be required for visitors. Operator email is pasta9101@yahoo.com. Review editorial drafts before publishing; no expert endorsement is claimed. Duplicate protection is browser-cookie based, not one-person-one-vote authentication. Automated retention and content updates are not implemented.

Never commit credentials, API tokens, browser logs, real response exports, or local archives.
