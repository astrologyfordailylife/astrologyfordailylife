# SEO implementation plan — review before approval

**Status:** Approved by the user. Implementation is in the working tree and validated locally; it has not been deployed.
**Goal:** Improve qualified Google Search impressions, clicks, CTR, average position, and consultation enquiries. Search rankings and traffic cannot be guaranteed.

## What the Search Console export says

Source: `https___www.astrologyfordailylife.com_-Performance-on-Search-2026-12-17/`

- The export filter says **Last 28 days**, but `Chart.csv` contains daily rows only for **11–15 Dec 2026**. The chart totals are 20 clicks and 166 impressions (about 12.0% CTR). Daily average positions vary widely, so this is not yet a stable trend.
- `Countries.csv`: India has 20 clicks from 122 impressions. UK and US have 11 and 10 impressions respectively, with no clicks; these samples are too small to justify new location pages.
- `Devices.csv`: mobile has 20 clicks / 96 impressions; desktop has 0 / 69, with a much lower average position. Compare the same queries and pages by device before attributing this to UX or performance.
- `Pages.csv`: the homepage has 7 clicks / 36 impressions (position 5.25); the Germany landing page has 6 / 18 (position 23.89); the About page has 2 / 16 (position 19). The Chandigarh landing page has 0 / 32 (position 56.66).
- Several service pages have impressions but no clicks and average positions around 38–44. Those are primarily ranking/relevance opportunities, not title-only fixes.
- `Queries.csv` contains 16 visible queries and 52 impressions, but no clicks. It cannot identify the queries behind the 20 chart clicks; use a longer query/page export and account for Search Console query privacy limits.
- `Search appearance.csv` is empty. The page-row totals do not reconcile with the chart totals, so use the chart for the site-level baseline and validate filters before comparing dimension totals.
- The currently shared live GSC tab is set to **Last 24 hours**, while the CSV export says **Last 28 days**. Keep date ranges and search type consistent in future comparisons.

## Implementation completed

- Added two newly written articles, checked against existing blog topics for overlap: `vedic-astrology-family-problems-guide` (2,150 body words) and `daily-horoscope-vs-personal-kundli` (2,190 body words). The family article follows the GSC family-problem query signal; the daily-horoscope article follows the user's requested topic. The export does not establish that daily-horoscope searches are high-volume. No external plagiarism service was used, so absolute uniqueness cannot be guaranteed.
- Audited all 10 blog posts, including expanded sections: no exact duplicate paragraphs (20+ words), sentences (12+ words), or FAQ questions/answers were found. A similarity scan found no near-duplicate paragraph pairs at or above its 0.60 review threshold. Reviewed target-term frequency and context; no obvious keyword-stuffing pattern was found. Reworked the previously overlapping marriage paragraph and reduced repetitive wording in the consultation article.
- Made each article's summary visible, kept the existing article/FAQ/breadcrumb structured data, and made the blog index order non-featured articles by publication date.
- Removed the repeated, unsupported sitemap `lastModified` date. Blog publication/update dates remain in the sitemap.
- Removed `ProfessionalService`/local-business markup from area pages because the consultations are online and no local office/address was verified. The pages retain service-area and virtual-consultation markup.
- Rewrote the Chandigarh profile to remove broad unverified claims and clarify remote service, covered cities, IST scheduling, and the limits of astrology for visa/legal outcomes.
- Audited and corrected JSON-LD across the site: the homepage now emits the WebSite, Organization, Person, and WebPage entities; these were removed from the global layout to avoid repeating the same entities on every route. The About page retains its Person/ProfilePage connection.
- Removed unverified organization legal-name/address claims, filtered contact/social values before markup, and removed service Offer data that implied availability without published prices. Linked page entities with canonical IDs, scoped FAQ markup to pages where those FAQs are visible, and aligned the booking HowTo with the actual five-step form.
- Removed unsupported Speakable markup and invented article image dimensions. The blog ItemList now mirrors the featured article plus the six initially visible cards; article descriptions use the visible excerpt and any modified date is shown on the article page.
- JSON-LD output escapes HTML-sensitive characters before rendering the script tag.

## Remaining work, in order

### 1. Confirm a reliable baseline — pending a longer GSC export

- In GSC, export the last 3 months and compare with the previous 3 months; include Queries, Pages, Countries, Devices, and daily chart data.
- Confirm property, search type, date range, and export filters. Join queries to landing pages where possible.
- Separate branded from non-branded searches and identify pages with enough data to act on.

**Why first:** the current chart has only five daily rows and the query export has no clicks, so broad SEO changes would be based on weak evidence.

### 2. Verify technical/indexing health — code corrections done; GSC checks pending

- Review GSC Page indexing, sitemap status, canonical selection, crawl/indexing exclusions, manual actions, security issues, and Core Web Vitals.
- Check that the submitted sitemap contains only intended canonical, indexable URLs.
- The sitemap now omits dates for pages without a verified modification date and keeps dates for published/updated blog posts.
- The location schema now describes a service area and virtual channel rather than an unverified physical local business.

### 3. Improve the strongest page/query opportunities — partly implemented

- **Chandigarh landing page:** copy was corrected for accuracy. Further query-specific changes need the longer GSC query/page export.
- **Family, financial, and health service pages:** inspect query intent and page content, then strengthen useful specifics, evidence of the astrologer's real experience/credentials, clear service expectations, and links from relevant pages.
- **Germany landing page:** preserve what is working; check its query mix and ensure the location information is distinct and accurate before expanding it.
- **Desktop segment:** compare desktop and mobile query/page pairs, then inspect relevant Core Web Vitals and usability before changing layout or performance code.
- **Homepage and About page:** retain current visibility; improve trust/author details only where information can be verified.

### 4. Test snippets only where the data supports it — pending more impressions

- Review title and description for pages that persistently receive impressions but few clicks **while ranking competitively**.
- Services hub, booking, and contact currently have only single-digit impressions in this export; monitor rather than making a premature rewrite.
- Make changes in small groups and record the date and affected URLs so impact can be compared.

### 5. Measure qualified enquiries — pending analytics configuration review

- Repository search did not find GA4/GTM event setup. First confirm whether analytics is configured externally.
- If it is not, propose tracking successful form submissions and consultation/contact CTA clicks. Do not send sensitive birth or personal details to analytics.
- Compare clicks, impressions, CTR, average position, and qualified enquiries over consistent 28-day periods after changes.

## Local validation

- `npm run lint`, `npm run typecheck`, and `npm run build` pass after the latest schema/content edits.
- Parsed production-rendered JSON-LD from 12 representative routes (42 entities); verified homepage graph, visible list counts, FAQ/article markup, service links, booking steps, and absence of fabricated offer/address data.
- Both generated article routes and their structured data are present.
- Both new article bodies remain above the requested 2,000-word minimum; all current blog SEO descriptions are under 160 characters.
- Corpus duplication, FAQ overlap, and keyword-use checks pass as described above.
- Sitemap output contains publication dates for the new posts and no fabricated `lastModified` for the homepage or location pages.
- No production deployment or GSC re-indexing request was made.

## Explicitly not proposed

- No promise of a specific ranking, impression, or traffic increase.
- No bulk rewrite of every page, keyword stuffing, fabricated reviews/credentials, or new location pages based on one-off impressions.
- No production deployment has been made; deployment and GSC monitoring remain separate steps.

## Approval checklist

- [x] Approve the full plan.
- [ ] Approve only selected phases/pages (specify which).
- [ ] Request changes before implementation.
