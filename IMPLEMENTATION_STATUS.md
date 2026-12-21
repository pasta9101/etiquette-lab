# Etiquettea request audit

Initial audit December 15, 2026; current continuation updated December 20, 2026. Primary site: https://etiquettea.com/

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
| Poll-focused discovery | Poll/category pages, exact-cent bill calculator, 11-item RSS | December 20 owner change removes guide discovery links; existing guide URLs remain available |
| Search discovery | Canonical .com URLs, titles/descriptions, robots, sitemap, metadata | Search Console sitemap processed successfully with 26 discovered pages; homepage URL Inspection reports Page is indexed; this does not establish indexing for all 26 URLs |
| Traffic measurement | Cloudflare Web Analytics enabled; primary host edge injection plus explicit preview-host snippet | Automated host-selection checks and post-deploy single-beacon verification; measurements begin after setup, not retroactively |
| AdSense submission | Ownership and review request completed previously | Review pending, not approval; no need to repeat the request |
| Other platform promotion | Three Pinterest Pins and two December 20 Reddit posts recorded; Threads prepared | Both Reddit public permalinks rechecked December 20 evening; current cloud sessions are signed out. No new post in this check. See PROMOTION_LEDGER.md. |
| Continuing work | Existing daily check/improvement automation retained and its handoff updated | Scheduled checks are not continuous 24/7 execution. Report actual results and concrete blockers; never imply work occurred between runs |

## Baseline interpretation

At the initial check on December 15, Cloudflare showed 2,038 successful requests and 0 errors over its displayed previous-24-hour period. These are server requests, including possible bots/repeats/tests, not unique visitors. Web Analytics had previously been off, so historical visitor counts are unknown. The newly enabled dashboard initially showed 0 measured visits and 0 page views; that does not imply the site has never had visitors.

The database check recorded one saved vote, zero public comments and zero likes. Counts are a dated observation, not a live counter. No traffic, income, advertising approval or search ranking is guaranteed.

## Current continuation (December 20, 2026)

1. Do not repeat the published Reddit walking invitation or SideProject introduction. Public permalinks are in PROMOTION_LEDGER.md. The SideProject page currently has two visible non-AutoModerator comments, including specific short-phone Submit feedback. Comments are external, unverified feedback; neither a verified visitor count nor a conversion report.
2. Threads remains unposted. Current controllable-browser Threads, Pinterest, Reddit, Cloudflare, Search Console and AdSense sessions are signed out. Existing authorization covers routine honest posting; current account identity, recent posts and rules must be checked after authentication. Restore the existing analytics/Google accounts to inspect visits/page views, search clicks, review status and income. Missing access is not zero traffic or zero revenue.
3. The mobile change responds to the actual Submit feedback: after selecting a standard answer on a narrow screen, reveal Submit only if outside the viewport, respecting reduced motion and preserving focus. A selection message explicitly requires Submit. Other stays in place for optional explanation. Auto-submission remains disabled. Additional tests cover 390 x 664 and 320 x 568 beside the existing 390 x 844 checks. Completion and live deployment evidence are recorded in PROMOTION_LEDGER.md.

December 20 evening public read: walking-side 2, left-lane 2, split-bill 1, other seven questions 0; total five saved responses. These are browser-controlled records, not verified unique people or channel attribution. No production response was added by this run. Current private analytics, native social metrics, AdSense decision and revenue remain unobserved.


December 17: Added exact receipt tax/tip entry, stale-result clearing, accessible mode selection and legible article primary links. Updated the dining guide. Current traffic, social and revenue dashboards remain unobserved because the cloud session is signed out. See PROMOTION_LEDGER.md for dated evidence.

December 18: Added a source-linked driving guide for the featured left-lane question, with state-specific scope, safe-return checklist, working jump links and question navigation. It is linked from the homepage and related poll, and included in sitemap/RSS. This does not establish indexing, ranking or traffic growth. Current social/analytics/AdSense access remains signed out.

December 19: Added practical first-step summaries and clean-link sharing to all five guides. Native share, copy, WhatsApp drafts, cancellation and manual fallback are tested. Current cloud sessions remain signed out; no external promotion or authenticated performance result was obtained.


## December 20: readable poll summaries and response snapshots

All ten dedicated /poll/ URLs now render a short editorial summary below the voting form and a collapsed, optional Current response breakdown. Counts and rounded percentages come from the same deduplicated legacy/current vote query as the voting API and are in the initial HTML. Readers and crawlers receive identical content; no vote or JavaScript is required to expand the public breakdown. The default interactive chart and discussion still unlock after a saved vote. The homepage links directly to the featured question summary. Existing guide discovery remains removed.

The left-lane summary cites Georgia DDS and explicitly distinguishes state-specific lane rules, safe speed and safe lane changes. A missing database displays unavailable; an empty poll displays no responses. Neither state fabricates percentages. The snapshot is labeled as of page load and instructs readers to reload for fresh totals. Private explanations, location selections and voter identifiers are excluded.

Validation: shared Worker build, all isolated SQL/client/calculator tests, new real-aggregate/legacy-deduplication/zero/outage/privacy/crawler-parity checks, syntax checks and Cloudflare Pages build passed on Node 24. Browser module dependencies for the optional local Chromium test are unavailable in this Windows workspace, so that suite was not rerun; the already-published mobile answerChanged behavior is unchanged.

Live read before this publication: left-lane counts [2,0,0,0], total 2. Both saved responses chose Move right when it is safe; It depends had 0. These are browser-controlled voluntary responses, not a representative sample. No production vote, comment, like or external reply was submitted. Deployment outcome is verified separately after the source commit.


## December 20: continue the voting journey

Fixed the Next question route so it traverses all ten questions before repeating; the prior same-category fallback could trap readers between two questions. After a saved vote, a clear card shows the next question's category and actual title, separate from sharing actions. On narrow screens a successful explicit save reveals the results heading; errors do not trigger a result jump.

Other now reveals its optional private explanation on a narrow screen, states that the field may be blank, and offers a native Continue to Submit vote link. Selection and scrolling never save a vote. Reduced-motion preferences and keyboard focus are preserved. SQL, voting cookies, private data handling, the search-readable aggregate breakdown and poll-focused navigation remain unchanged.

Validation: shared build, isolated SQL/client/calculator/SEO tests, full-catalog link-cycle regression, Other navigation and success-only mobile result-scroll tests, and Pages build passed. The optional automated Chromium dependency is unavailable. A native Chrome attempt to reach the loopback preview timed out, so no claim is made that a local mobile browser run completed. No production test vote, comment, like or social post was added. Source deployment and a read-only live selection check follow the feature commit.


Live verification of fe78ef2b8c64b1ef9d407b87dbae552c043838b7: Cloudflare Pages and Workers Builds both succeeded. In native Chrome responsive mode at 390 x 664, selecting Other revealed the optional private field and Continue to Submit vote link. That link brought the enabled Submit vote button and explicit save instruction into view; results remained locked. Submit was not clicked in production. Device emulation and DevTools were restored and the temporary test tab was closed. The result-scroll and complete-catalog card behavior passed the isolated emitted-client and route tests; no full saved-vote browser test is claimed. The local preview process was stopped.


## December 20: search baseline and a complete question directory

Read the real Search Console property in the local signed-in Chrome session. The Web (text) Performance report, selected 3-month range with available chart dates December 14-18, 2026, showed 0 total clicks, 22 total impressions, CTR 0%, and average position 10.8; the UI said updated 9.5 hours ago. These are Google Search metrics, not site visits or revenue. The query table exposed four rows with one impression each. The page table's top row was the walking guide; page-level counts are not summed into the property-level impression total. The aggregate Page indexing report was stale (last update December 13), so its Indexed 0 is not a current site-wide conclusion. URL Inspection for https://etiquettea.com/poll/left-lane explicitly reported URL is on Google, Page is indexed, HTTPS served, and one valid Breadcrumb item. No repeat indexing request was made.

Added /polls: every current question has a normal, descriptive HTML link, a short scenario and topic. Explore polls in the main navigation and All polls in the footer now open this directory; the homepage also has a concise Browse all questions link. Kept the one featured question, at-most-two popular items, bottom categories and removal of guide discovery. The directory has its own title, description, canonical, breadcrumb and sitemap entry.

Optional text search and topic selection filter the existing cards in the browser only, including combined filters, empty-state guidance, a visible match count, and a Clear filters action that restores every card. Search terms are not added to URLs, storage, analytics events or outgoing requests. Without JavaScript every question remains listed, and nonfunctional filter controls remain hidden. No result counts or respondent claims were invented.

Validation: shared Worker build, isolated SQL/client/calculator/SEO/navigation regressions, new no-JS directory/ten-link/combined-filter/reset/empty/local-only-search checks, module syntax and Pages build passed. Production selection and responsive directory checks follow deployment; no production test vote, comment, like or social post was submitted.




