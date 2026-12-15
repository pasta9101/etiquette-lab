# Etiquettea request audit

Checked December 15, 2026. Primary site: https://etiquettea.com/

| Request | Implemented behavior | Verification or remaining dependency |
| --- | --- | --- |
| English, US audience; dark theme; uppercase E; social etiquette descriptor | English pages, black/mint design, E logo, Social etiquette for modern life | Public homepage inspected |
| One main question, smaller popular items, categories at bottom | Driving question directly on the homepage; at most two other popular questions; bottom category links | Public page shows one other question with an actual response |
| Realistic photograph and less visual clutter | Licensed real highway photograph with responsive sizes and credit; compact mobile layout | Public photo and desktop/mobile layout checked |
| Multiple choice and Other free answer | A/B/C/D single selection, explicit Submit; optional private explanation for Other | Automated validation and UI checks |
| Optional country and US state | Collapsed optional, self-reported country/region fields | Validation tests; no GPS/IP inference |
| Vote first, context and discussion afterward | Saved vote unlocks results, collapsed explanation and public discussion | UI and isolated database tests |
| Repeat-vote prevention | Required browser identifier cookie and database uniqueness; saved choice cannot be replaced | Cookie-blocked and concurrent duplicate tests pass; cookie deletion, another browser or device can still bypass this browser-level protection |
| Forum and likes | Optional public nickname/comment, one comment per question/browser; idempotent likes and unlike | Isolated UI/SQL tests; production has no synthetic comments or likes |
| Sharing and onward discovery | Native share, copy, WhatsApp composer and next question | Shared content excludes private Other/location data |
| Useful search content | Original guides, category pages, exact-cent bill calculator, RSS | Calculator rounding tests, live routes, RSS XML checks |
| Search discovery | Canonical .com URLs, titles/descriptions, robots, sitemap, metadata | Search Console sitemap processed successfully with 26 discovered pages; homepage URL Inspection reports Page is indexed; this does not establish indexing for all 26 URLs |
| Traffic measurement | Cloudflare Web Analytics enabled; primary host edge injection plus explicit preview-host snippet | Automated host-selection checks and post-deploy single-beacon verification; measurements begin after setup, not retroactively |
| AdSense submission | Ownership and review request completed previously | Review pending, not approval; no need to repeat the request |
| Other platform promotion | Prioritized Threads, Pinterest, r/SampleSize and Product Hunt; tailored transparent drafts and a seven-day checklist | See OUTREACH_PLAN.md. Posting requires the owner to identify the account and authorize the destination. No posts have been sent |
| Continuing work | Existing daily check/improvement automation retained and its handoff updated | Scheduled checks are not continuous 24/7 execution. Report actual results and concrete blockers; never imply work occurred between runs |

## Baseline interpretation

At the initial check on December 15, Cloudflare showed 2,038 successful requests and 0 errors over its displayed previous-24-hour period. These are server requests, including possible bots/repeats/tests, not unique visitors. Web Analytics had previously been off, so historical visitor counts are unknown. The newly enabled dashboard initially showed 0 measured visits and 0 page views; that does not imply the site has never had visitors.

The database check recorded one saved vote, zero public comments and zero likes. Counts are a dated observation, not a live counter. No traffic, income, advertising approval or search ranking is guaranteed.

## Operator actions

1. Identify the social account to use for the first Threads post or Pinterest Pin. The prepared draft and matching destination are in OUTREACH_PLAN.md.
2. Review the AdSense dashboard when Google sends an update. Act on an actual requested fix; do not repeatedly resubmit a pending review.
3. After measurement accumulates, compare genuine readers and participation by topic. Improve useful content based on observed questions rather than publishing duplicate filler.
