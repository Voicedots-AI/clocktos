# Technical SEO and legacy content

## Scope and deferred work

Dashboards are excluded by the founder. CMS and policy review records remain deferred by the user. Contact and Demo delivery was subsequently implemented through Web3Forms on 30 November 2026; see `tasks/web3forms-enquiries.md`. Institutions Overview is now a complete directory for the four institution types. Our Journey navigation opens the About timeline directly, and its old URL redirects there. Redirect-only routes are excluded from the launch sitemap.

## WordPress findings

The supplied `.wpress` export contains 70 published article records. Inspection of the published page, post and reusable component content found no named customer testimonial or attributable case study. Logo assets and gallery photographs are not testimonials. Private enquiry records were not imported.

The old public FAQ page (WordPress ID 10294) contains 86 expandable feature/implementation entries. These are not customer testimonials; the current 14 blueprint FAQs remain intact. The legacy entries can be reviewed separately without replacing approved answers.

43 public Clocktos articles are restored as React-escaped text blocks. The additional 16 retain their source structure, with editorial changes to qualify feature, support, regulatory and outcome claims. Their original IDs, slugs and source hashes remain traceable. Original public slugs, WordPress IDs and content hashes are recorded in `src/content/articles.json`. Builder shortcodes, executable HTML, embeds, tracking, links and private metadata are not copied. C1 punctuation is normalised. Original publication dates and authors were not captured by the existing extraction, so none are fabricated. Each article is labelled as legacy material, not a current release announcement.

27 articles remain in `tasks/legacy-article-review.json`: 26 contain Palgeo material and one duplicates another post. No rejected post body is shipped to the website. These old URLs are deliberately not redirected to an unrelated article. Their replacements should be decided during content review. Re-running `python tasks/import-legacy-articles.py` requires the ignored local WordPress inspection data.

## Implemented

- One metadata registry covers 45 static routes; canonical paths, descriptions, Open Graph and Twitter previews use the configured canonical origin. Titles supplied by existing page content are retained.
- Static article generation, actual 404s for unknown article slugs, BlogPosting data without invented dates/authors, breadcrumb data, Organization/WebSite data and factual SoftwareApplication data. No review/rating markup or unverified offers.
- Sitemap includes completed canonical pages and imported articles only when indexing is enabled. It does not invent last-modified dates. Robots directives and page metadata use the same launch gate.
- 106 explicit legacy URL mappings use permanent 301 responses, including article URLs and relevant capability anchors. Legacy legal pages, unrelated posts and unreviewed articles require separate decisions; there is no blanket redirect to Home.
- Branded 1200×630 social preview, existing image dimensions/lazy loading preserved, no new client library or external font requests. Basic response headers and removal of X-Powered-By.

## Launch configuration

Set `SITE_URL=https://www.clocktos.com` (or the approved canonical origin). Set `SEO_INDEXABLE=true` only on the approved production build and rebuild. Development and Vercel preview builds remain noindex even if the flag is true. Default is false; the gated development sitemap is empty. Changing deployment environment variables without rebuilding is insufficient for statically generated metadata/routes.

After deployment, verify the real origin, TLS and www/non-www host redirect; crawl the production sitemap; submit it in Search Console and inspect representative URLs. Do not treat localhost validation as evidence of indexing or live Core Web Vitals. The previous host/domain incident has not been re-audited here.

Google guidance used for relevant URL mappings and consistent canonical signals:
- https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls

Next.js APIs were checked against the installed package's metadata, robots, sitemap, JSON-LD and redirects documentation.

## Validation

Publishing cleanup (26 November): internal source panels, case-study templates and policy review placeholders are no longer rendered. The developer guidance URL temporarily redirects to the policy overview and is excluded from the sitemap. Current product images remain pending user delivery; dashboards remain excluded. Original source JSON is retained for reference.

All 17 tests and lint passed. The production build passed, as did standalone TypeScript checking. HTTP verification covered all 72 pages for unique H1, canonical URL, metadata, JSON-LD and valid internal page targets; all 90 redirects returned their expected 301 destinations. Launch sitemap, robots, missing-article 404 and PNG social output passed. Desktop journal and 480px article/list layouts were inspected, including navigation back to the article index. Live-domain indexing, Search Console and field Core Web Vitals are deployment-stage checks and have not been claimed as complete.

## Additional archive and mobile update (28 November 2026)

Added the remaining 16 Clocktos archive posts and their permanent legacy redirects. No Palgeo posts, duplicate bodies, private enquiries, invented publication dates or invented authors are imported. Archive disclosures remain visible.

Below 1024px, the homepage video receives no source and displays the existing campus poster. Desktop playback is stopped and its source removed when resizing below that breakpoint. Reduced motion and data-saving preferences also retain the poster. A regression test covers the mobile and resize behaviour.

Validation: lint, standalone TypeScript and all 19 tests passed. Browser checks covered the homepage, nested mobile navigation, article index and a restored article at 480px/768px, plus desktop playback at 1280px and resize back to mobile. No page-width overflow or captured console errors occurred in these representative checks. Physical-device and full-site mobile testing remain separate.
