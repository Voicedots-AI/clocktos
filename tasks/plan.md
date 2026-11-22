# Clocktos homepage direction

Status: planning only. Implementation waits for the user's WordPress assets and next instructions. No website source changes are part of this step.

## Reference mapping

- Serosoft (https://serosoft.com/): full-width educational background video behind Clocktos headline and demo CTA. Use a blue overlay, readable HTML text, muted playback, pause control, poster fallback, reduced-motion handling and no autoplay download on constrained/mobile connections by default. Target an edited 10–15 second loop, around 3–5 MB, subject to measured quality.
- Ellucian (https://www.ellucian.com/): large product showcase with desktop dashboard and mobile panels; use real masked Clocktos screenshots, feature labels and keyboard-accessible previous/next controls. This is an interactive product component, not stock dashboard footage.
- Digii (https://digiicampus.com/): reproduce the supplied slim announcement-banner treatment using Clocktos blue/cyan and its own announcement. Working assumption: “copy as it is” refers to layout and interaction, not the competitor's event announcement. Proposed text: “Explore self-driven campus operations with Clocktos” / “Book a live demo →”. Confirm exact design expectations when implementing.
- Superset (https://joinsuperset.com/university): customer proof section with slow, opposing vertical logo columns, edge fades, pause control and static mobile/reduced-motion layout. Use actual approved Clocktos customer assets. Keep names legible; decorative duplicate logos hidden from assistive technology.

Proposed flow: announcement → navigation → video hero → customer proof → platform outcomes → product/dashboard showcase → Black Box workflow → solutions → customer story → demo CTA → footer.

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
