# Academic policy and regulatory readiness

Implemented blueprint section 7 from `Clocktos_Corporate_Website_Content_and_Developer_Blueprint_2026.pdf`, pages 16–19.

- `/solutions/higher-education-policy-readiness`: full 7.1 copy, including 7.1.1–7.1.9.
- Nine linked detail pages reproduce the corresponding subsection text, with three editorial layout variations.
- `/solutions/higher-education-policy-readiness/policy-product-mapping`: section 7.2, all 11 rows and four columns. The first row spans PDF pages 18–19 and is rejoined.
- `/solutions/higher-education-policy-readiness/policy-updates`: section 7.3, all four exact featured updates, selectable with previous/next and direct controls.
- `/insights/policy`: policy hub linking the same content.

Content is editable in `src/content/policy.json`. Source hash and pages are recorded there. PDF line breaks are normalised; two missing en-dash glyphs in the table are restored. No policy dates, claims or caveats have been rewritten. Developer guidance and publish-safe wording remain labelled as in the source. Metadata fields in 7.1.9 are shown as unrecorded until evidence is entered; the source-copy date is not presented as an official-policy review or product verification.

Verify the JSON against the original PDF with `python tasks/extract-policy.py --check`. Run `npm test` for content coverage and route checks. The source PDF is user-supplied and is not committed. This task does not claim to revalidate legal accuracy as of today. Existing prelaunch noindex is retained.

Validation on 24 November 2026: source comparison, TypeScript and all four tests passed. Read-only checks against the existing server at `http://127.0.0.1:3020` returned HTTP 200 for all 13 routes and found every expected paragraph, mapping cell and featured update in the rendered HTML (script payloads excluded). Rerun with `POLICY_TEST_ORIGIN` set to the local server origin and `node tasks/verify-policy.mjs`. Visual desktop/mobile and carousel interaction review remain unverified because the browser service failed to connect. Production build attempts were blocked by another build process; that process was left untouched.
