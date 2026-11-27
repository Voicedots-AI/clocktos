# Homepage implementation tasks

Current priorities and deferrals are recorded in `tasks/plan.md`. The WordPress assets have been delivered and most initial implementation is complete. The initial checklist below is historical, not a current status report.

- [ ] Receive verified, masked current-product images from the user and integrate them into relevant existing product pages; dashboards remain excluded.
- [x] Remove internal blueprint/developer instructions and case-study templates from customer-facing rendering.
- [ ] Repeat the publishing review after remaining content/assets are supplied.

## Historical initial checklist

- [ ] 1. Inventory assets and verify reuse rights. Record usable customer logos, masked screenshots, footage licences and missing inputs. Verify no personal student data is exposed. Dependency: asset delivery. Scope: asset inventory and selected public media.
- [ ] 2. Build announcement banner and video hero. Verify Clocktos palette, readable copy, CTA, muted playback, pause, poster, keyboard access and reduced-motion/static mobile behaviour. Dependency: 1. Scope: header, hero component, homepage and styles.
- [ ] 3. Build customer logo animation. Verify approved logos/names, pause, seamless movement, static fallback and accessible duplicate handling. Dependency: 1–2. Scope: customer section, homepage and styles.
- [ ] Checkpoint: inspect hero/customer section at 320, 768 and 1440 pixels; check load cost, contrast and keyboard navigation.
- [ ] 4. Build dashboard showcase with real Clocktos UI. Verify desktop/mobile compositions, navigation controls, labels and masking. Dependency: 1–3. Scope: product showcase, homepage, styles and screenshot assets.
- [ ] 5. Complete remaining homepage content using supplied components and existing blueprint. Verify links, truthful claims and consistent visual language. Dependency: 2–4. Split into individual sections when needed.
- [ ] 6. Audit browser storage and selected integrations; implement consent controls only as required for actual services and applicable rules. Verify optional scripts stay blocked before consent and after rejection/withdrawal. Dependency: integration choices. Scope: consent component, layout and privacy content as applicable.
- [ ] Final checkpoint: npm test, npm run lint, npm run typecheck, npm run build; browser review of responsive layout, keyboard operation, motion controls, media fallbacks and demo journey. Keep placeholders out of indexing; no publication in this planning task.
