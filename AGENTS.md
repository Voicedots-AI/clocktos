<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Clocktos icon rulebook

- Use **Heroicons only** for interface icons throughout this website: https://github.com/tailwindlabs/heroicons.
- Import named React components from `@heroicons/react/24/outline` by default. Use `20/solid` or `16/solid` for deliberately compact controls, and `24/solid` only when a filled state is needed.
- Do not install or import Lucide, Font Awesome, Material Icons, other icon libraries, emoji icons, or Unicode characters used as UI icons. Convert icons in supplied components to Heroicons before integrating them.
- Do not draw replacement UI icons with custom SVG paths, CSS pseudo-elements, or icon fonts. Custom SVG is allowed for actual charts, connection diagrams, and illustrations, not interface glyphs.
- Preserve official Clocktos and customer logos as original image assets; logos are not interface icons.
- Size icons explicitly: 16px for inline arrows/chevrons, 20px for controls, 24px for larger feature icons. Use the `.ui-icon` class for inline icons and `currentColor` for colour inheritance. Never pass Lucide's `size` prop to Heroicons; use `width`/`height` or CSS.
- Decorative icons must have `aria-hidden="true"`. Icon-only buttons need an accessible name on the button. Keep visible labels for important actions, keyboard focus, and usable touch targets.
- Reuse existing brand colours. Do not introduce a new colour or stroke system for each section.
- Before finishing, check for alternative icon-library imports and improvised glyphs; run lint, type checking, and relevant tests, and inspect changed UI at desktop and mobile widths.
