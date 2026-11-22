# Clocktos website foundation

Next.js App Router, TypeScript, Tailwind CSS and ESLint. Run `npm install`, then `npm run dev`.

## Structure

- `src/app/`: home and explicit placeholder routes from the website blueprint. Edit each `page.tsx` to add the supplied components.
- `src/components/`: shared header, footer and temporary page placeholder. Add library UI components here when selected.
- `src/content/routes.json`: route directory used by the foundation homepage.
- `src/app/globals.css`: PDF-derived blue, cyan and indigo tokens, also exposed as Tailwind colours (`primary`, `accent`, `secondary`).
- `public/brand/clocktos-logo.png`: original transparent 706 × 287 Clocktos logo from the WordPress export. `src/app/favicon.ico`, `icon.png` and `apple-icon.png` use this same full logo, proportionally fitted onto square white canvases. Next.js automatically adds their metadata on every page.

## Verification

`npm test`, `npm run typecheck`, `npm run lint`, `npm run build`.

## Current scope

The homepage includes a full-width campus video hero and animated customer showcase. Hero footage is self-hosted (13.4 seconds, approximately 1.8 MB), muted and pausable, with a WebP poster fallback. Autoplay is skipped for reduced-motion and supported data-saver preferences. Footage provenance and licence links are in `public/media/CREDITS.md`.

This is a local foundation with a designed homepage hero/customer section, minimal navigation and placeholder detail pages. No component library, CMS, backend, tracking or demo form is installed. System fonts avoid introducing a font decision before design.

All pages currently use `noindex, nofollow`. Before launch, replace placeholder copy, enable indexing, confirm the production origin, add canonical URLs and a sitemap, verify legacy redirects and wire up real lead handling. Customer assets and product claims must reflect approved material. No publishing has been performed.

Build and development use Next.js’s supported Webpack mode because Turbopack’s CSS worker exited during local verification on this Windows environment.
