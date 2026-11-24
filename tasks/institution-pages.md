# Institution landing pages

Scope: blueprint sections 6.1–6.4, at the four existing `/institutions/` routes. Main headlines, introductory paragraphs, priority-list items and conversion copy come from the supplied blueprint without rewriting; PDF layout whitespace is normalised. Source filename and SHA-256 are recorded in `src/content/institutions.json`. Re-extract and verify with `python tasks/extract-institutions.py`.

The last sentence of section 6.4 is editorial guidance about positioning schools as a secondary pathway. It is retained as `editorialGuidance` in source data, and is intentionally not rendered as marketing copy.

Shared design: Institutions eyebrow, audience name, exact blueprint H1, demo CTA, brand colours, accessible headings, and links to the other institution types. All interface icons use Heroicons. Page illustrations are original diagrams, not product screenshots or customer evidence.

Distinct patterns:

- Universities: pale campus-network cover and a bordered governance-priority grid.
- Colleges: dark editorial cover, academic-ledger illustration and open numbered priority rows.
- Professional institutions: a programme matrix, technical rows and a side-by-side section heading.
- Schools: a welcoming school illustration, community directory and inset conversion panel.

Global navigation, homepage, solution-page work and shared footer changes are outside this institution-page release.
