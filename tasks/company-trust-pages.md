# Blueprint sections 8.1–8.5

Source: `Clocktos_Corporate_Website_Content_and_Developer_Blueprint_2026.pdf`, pages 20–22. Original wording is stored in `src/content/company-trust.json`, with the source SHA-256 and complete section copy. Only PDF line wrapping is normalised.

- 8.1 `/company/about`: history-led hero, purpose/innovation, mission and vision, values and a coded winding-road journey. The complete original suggested timeline and confirmation caveat remain in expandable source notes.
- 8.2 `/trust/security-governance`: dark hero, anchored governance chapters and expandable source notes for unverified proof requirements.
- 8.3 `/trust/implementation-support`: six implementation stages, governance/support sections and workshop offer.
- 8.4 `/trust/customer-stories`: complete seven-part evidence template and proof data requirements. No invented stories, results or testimonials.
- 8.5 `/contact` and `/request-demo`: the exact hero and invitation, every suggested form-field category, and distinct contact/demo hero treatments. The user confirmed `erp@clocktos.com` as the inbox.

The contact flow validates required institution, name, business email and acknowledgement, then prepares an editable email draft in memory. The user must open their email app and send it. There is no backend submission, personal-data persistence, tracking, or false received state. The blueprint's thank-you copy and historical contact details are retained in clearly labelled expandable source notes, not presented as successful delivery or newly verified office details. Connecting a delivery provider is a separate integration.

Checks: `python tasks/extract-company-trust.py --check`, `npm test`, `npm run typecheck`, `npm run lint`. Run `node tasks/verify-company-trust.mjs` against a local server, optionally setting `COMPANY_TEST_ORIGIN`.

Validation on 25 November 2026: exact-source comparison, targeted lint, TypeScript, all six tests and the production build passed. All six pages passed complete-copy checks in generated HTML (`COMPANY_TEST_STATIC=1`) and via HTTP against the local production server. Desktop and mobile layouts were inspected; all six pages fit the narrowest available browser viewport (480 CSS pixels) without horizontal overflow. Browser checks confirmed required-field rejection and correct draft generation, with no email sent and no console errors. The local production preview runs at `http://127.0.0.1:3000`; it was started outside the sandbox so the desktop browser could reach it.

## Journey roadmap update

The user-provided profile journey artwork is rebuilt as an SVG road with HTML milestone cards and Heroicons, using the Clocktos palette. All nine milestone dates and display copy are editable in `src/content/journey.json`. Desktop uses the winding road; tablet/phone layouts use a chronological card list. The 2026 card adds the blueprint's connected institutional intelligence positioning: “One Institution. One Intelligent Ecosystem.” with AI-assisted dashboards, policy-ready workflows and connected campus intelligence. It is a current positioning milestone, not a claim that a particular product release or government integration launched in 2026. Historical labels are concise adaptations; exact blueprint history remains in source notes.

Browser review on the existing development server at `http://127.0.0.1:3001/company/about` confirmed nine cards, no desktop card overlap, no horizontal overflow, a one-column mobile layout, the complete 2026 wording and no console errors. The About route passed the full blueprint-copy HTTP check after the roadmap replacement.
