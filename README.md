# Etiquettea

Everyday etiquette. Different perspectives.

English social-etiquette polls and original editorial discussion with a black theme. Built for Cloudflare Workers with D1 response storage.

Contact: pasta9101@yahoo.com

## Current state

- The site is live at https://etiquette-lab.pasta9101.workers.dev .
- D1 response storage is configured. One genuine user response was saved and remained after a refresh; repeat-response controls are active in the same browser.
- The chosen custom domain is `etiquettea.com`. Registration and connection are pending; no ownership is claimed yet.
- AdSense signup rejects the current workers.dev URL. Configure and verify the owned custom domain before adding the site.
- AdSense has not been submitted or approved. No ads or third-party analytics scripts are installed.

The repository and Cloudflare Worker retain their original technical name, `etiquette-lab`; the public brand is Etiquettea.

## Development

Requires Node.js 22.13 or later. Run `npm test` for page and SQL-backed voting checks. `node scripts/preview.mjs` serves a temporary in-memory local preview; production uses D1.

See [Cloudflare setup](CLOUDFLARE_SETUP.md) for configuration details. Polls are voluntary and nonrepresentative, not population estimates or etiquette rules. Initial editorial content uses AI assistance and requires operator review.
