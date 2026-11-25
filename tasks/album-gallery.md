# Clocktos album

The published WordPress Gallery page, post 10035 (`/gallery/`), references nine originals. All nine are included, in the original order, in `src/content/album.json` and `public/gallery/`. Extraction is limited to those references; no unrelated uploads or private backup records are exposed.

The About page includes the complete album after the company journey, before its closing call to action. The album is absent from the home page. `/gallery` provides a dedicated collection page, preserving the legacy Gallery URL. Both support category filters, click-to-enlarge viewing, previous/next controls, arrow keys and Escape. Native modal dialog behaviour supplies focus containment and return to the opening photo.

Original photos are re-encoded as WebP without changing dimensions or upscaling (total: 214,980 bytes). Six original photos are only 200×200; no high-resolution content is fabricated. Full-photo viewing uses contain sizing. Captions describe visible scenes without inferring names, dates, endorsements or award titles. Each entry records original upload path and SHA-256.

Recreate the assets with `python tasks/extract-album.py` using the existing ignored WordPress inventory/content and the user-provided backup. `npm test` checks completeness, provenance, local asset signatures and the gallery size budget.

Placement update on 25 November 2026: removed the entire album section from the homepage and placed it on About after the journey. Browser checks confirmed zero homepage album sections, all nine About photographs loaded, and no horizontal overflow at 1280px desktop or 480px mobile widths. Lint, TypeScript and all 11 tests passed.

Validation on 25 November 2026: TypeScript, targeted lint, production build and all 10 tests passed. Browser checks confirmed all nine homepage photos load, filters return 3 recognition / 4 institutional / 2 event photos, previous/next navigation wraps, arrow keys work, Escape closes the native dialog and focus returns to its opening photograph. Desktop and 480 CSS-pixel mobile layouts were reviewed, with no horizontal overflow or browser console errors. The mobile dialog fits within the available viewport and its image loads. Some screenshot captures include blank space outside the browser surface; measured document widths and the rendered gallery itself fit correctly.
