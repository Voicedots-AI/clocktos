# Clocktos homepage direction

Status: implementation in progress. The initial reference plan below is historical; current decisions and remaining work take priority.

## Enquiry delivery update — 30 November 2026

Contact and Book a Demo now submit directly through Web3Forms using the user-provided public key. Expected receiving inbox: mohasina@voicedots.io. Existing direct-email and WhatsApp links are preserved. Both labelled local tests received provider acceptance; inbox receipt is unconfirmed. See `tasks/web3forms-enquiries.md`. This supersedes the older form-delivery deferral below. No deployment is authorised in this task.

## Current decisions and remaining work — 26 November 2026

- [ ] **Real product imagery — waiting for the user.** The user will provide verified, masked current-product images later. Once supplied, review for personal data, confirm screen context and replace the relevant conceptual/profile imagery. Do not generate substitute product screenshots or present illustrative UI as actual software.
- **Dashboards are excluded by the founder.** Receiving product images does not authorise adding a dashboard section.
- [x] **Remove internal instructions from public pages.** Remove blueprint source-note panels, case-study templates, proof-collection instructions, editorial labels, empty review records and developer guidance from the rendered website. Keep original source content in repository JSON and task documentation for reference. Keep customer-facing availability and governance qualifications.
- [ ] **Final publishing review.** After the remaining content and real imagery arrive, recheck all customer-facing pages for internal notes, unsupported claims, image masking and layout quality.
- **Deferred:** form submission/link routing, CMS and policy review records will be addressed later. No implementation of these is included in the current cleanup.
- [x] **Institutions Overview:** a responsive directory introduces the four existing institution-specific pages with concise summaries and direct links.
- [x] **Our Journey:** desktop/mobile navigation opens the existing About timeline directly. The old `/company/our-journey` URL redirects there and is excluded from the sitemap.

## Reference mapping

- Serosoft (https://serosoft.com/): full-width educational background video behind Clocktos headline and demo CTA. Use a blue overlay, readable HTML text, muted playback, pause control, poster fallback, reduced-motion handling and no autoplay download on constrained/mobile connections by default. Target an edited 10–15 second loop, around 3–5 MB, subject to measured quality.
- Ellucian (https://www.ellucian.com/): original reference for product presentation. Dashboard implementation is now excluded by the founder; verified product imagery is pending user delivery.
- Digii (https://digiicampus.com/): reproduce the supplied slim announcement-banner treatment using Clocktos blue/cyan and its own announcement. Working assumption: “copy as it is” refers to layout and interaction, not the competitor's event announcement. Proposed text: “Explore self-driven campus operations with Clocktos” / “Book a live demo →”. Confirm exact design expectations when implementing.
- Superset (https://joinsuperset.com/university): customer proof section with slow, opposing vertical logo columns, edge fades, pause control and static mobile/reduced-motion layout. Use actual approved Clocktos customer assets. Keep names legible; decorative duplicate logos hidden from assistive technology.

Current homepage flow: announcement/navigation → video hero → proof ribbon → institutional transformation → Why Clocktos → combined pillars/campus map → Black Box workflow → policy diagram → integrations → implementation → history/customer proof → FAQ → demo CTA → footer. No dashboard section.

## Video shortlist

These are candidates based on source descriptions and metadata, not a completed playback/crop review. All are under the Pexels licence, not public domain. The licence allows free commercial use and modification without required attribution, but prohibits implied endorsement; recognisable people, brands and properties may require additional permissions. Keep creator, source URL, download date and licence evidence with final assets.

1. Hero candidate: Students Using Laptops, Mikhail Nilov; 1920×1080, 17 seconds. https://www.pexels.com/video/students-using-laptops-7777997/
2. Alternative campus-life hero: College Students Studying Together, Yan Krukau; 1920×1080, 18 seconds. https://www.pexels.com/video/college-students-studying-together-8198508/
3. Secondary learning visual: overhead students using a laptop/books, Monstera Production; 4096×2160, 28 seconds. https://www.pexels.com/video/two-persons-studying-together-on-the-floor-6270578/

Licence: https://www.pexels.com/license/
Third-party rights: https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project

Prefer rights-cleared footage of real Indian customer campuses if supplied. Stock footage must not be described as Clocktos customers. Use one hero video initially; banners, customer logos and product demonstrations have their own appropriate motion, rather than adding stock video behind every section.

## Cookies and privacy

A cookie banner is not universally required simply because the site uses Next.js. Audit actual cookies, storage, analytics, pixels, chat and embedded players, and determine applicable markets before deciding. UK guidance has consent rules and exemptions; do not assume every analytics setup is exempt or every technology always requires consent. India's DPDP Rules have phased commencement, so check applicable provisions at launch. A cookie banner does not replace a privacy notice or demo-form data disclosures.

Recommended baseline: self-host footage, avoid optional trackers initially. If consent-requiring technologies are selected, block them before opt-in and provide Accept optional / Reject optional / Preferences plus a way to change the choice. Do not add a decorative banner that fails to control scripts.

Sources checked 22 November 2026:
- https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/
- https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf

## Inputs and implementation order

Receive and inventory WordPress media export, original logo, customer logos, real ERP screenshots, mobile views, testimonials, videos and confirmed announcement/contact details. Asset export does not automatically transfer tracking scripts or prove permission to reuse third-party media.

Ordered tasks and checks are in todo.md. Likely changes: src/app/page.tsx, src/app/globals.css, src/components/site-header.tsx, new focused homepage components and public media. Preserve current route structure and prelaunch noindex until launch work is explicitly requested.
