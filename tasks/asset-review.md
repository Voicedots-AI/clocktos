# Existing Clocktos WordPress export review

Source: `C:/Users/yashm/Downloads/www-clocktos-com-20261122-135628-y9wgb4m6h377.wpress`. Reviewed 22 November 2026. Reference material only; no executable backup content was run and no Next.js application files were changed.

## Coverage

Indexed all 14,136 archive entries through the terminal EOF header, checked sizes against archive bounds, and inspected database content structurally without restoring WordPress. Archive size 1,033,781,220 bytes; database entry 164,544,131 bytes, 35 tables. Read published page/article records, attachment records and selected metadata; visually reviewed contact sheets of 173 relevant media originals. This is not a runtime restore, security audit, exhaustive plugin-code review, checksum verification or permission clearance.

The source contains 67 published page records (including a test slug), 70 published articles, 333 media attachment records and 3,371 upload files. Counts differ because upload files include generated sizes, caches and auxiliary files. The archive includes account and other private operational records; these were not printed or imported. Inspection derivatives stay under ignored `.local-assets/`.

## Existing implementation

Export metadata identifies WordPress 6.1.17, Avada and Avada Child Theme. Pages use Fusion Builder shortcodes, reusable Fusion elements, layout sections and forms. Installed plugin folders include All in One SEO, Contact Form 7, CookieYes/cookie-law-info, Chaty, Tawk.to, WhatsApp tools and logo sliders. Presence in the archive does not prove current activation or functioning consent. Backup option values for template/stylesheet are blank despite root metadata identifying the theme; do not infer live state from those values.

Home is page ID 33. URLs use `/%postname%/`. Major existing paths include /about/, /product/, /technology/, /contact-us/, /our-milestones/, /blogs/, /gallery/, /faqs/, /privacy-policy/ and /terms-of-service/, plus module and technology pages. Preserve legitimate indexed URLs with explicit redirect mapping when switching to the blueprint structure. Database SEO records are present but not yet mapped into new metadata.

## Brand assets

Original logo assets:
- uploads/2024/08/Clocktos-logo.png — 706 × 287, RGBA.
- uploads/2024/08/Clocktos-logo-1.png — 687 × 267, RGBA.
- uploads/2024/08/Logo_Colored_resized.png — 187 × 80, RGBA.

Use the original transparent logos at implementation time instead of the PDF crop; no replacement performed in this review. Blue/cyan/indigo branding is consistent with the profile. Legacy page content frequently uses blue #1a30a7. Source also includes journey artwork in 2x/3x/4x sizes, technology diagrams, blue/cyan module icons, mobile/app badges, old gallery and award images.

## Customer proof

Homepage includes around twenty named customer cards. Source images include Sona, Jamal Mohamed, AMC, Valluvar, Paavai, NPR, MIET, Tagore, Dharan, Muthayammal, St Peter's and others. Many are named `Untitled-design-N.png`; the homepage markup and visual inspection provide context. Separate logo-showcase records include duplicates, test entries and non-customer feature slides, so its 21 records are not a customer count.

Some image/name pairings appear inconsistent: the homepage pairs a Sudharsanam image with St Martin's text, and a St Martin's image with National Engineering College text. Verify every mapping instead of trusting its position. Presence in the backup does not establish current customer status or permission to publish.

## Product and footage assets

There are product composites, an admissions UI composite (uploads/2024/08/Frame-1171277948.png, 744 × 362), mobile imagery, feature icons and branded product backgrounds. Numerous laptop/dashboard pictures are stock or conceptual imagery. They cannot be presented as genuine Clocktos UI without validation. An Ellucian-style real product showcase still needs suitable authentic screens.

No promotional/campus video files were found among archive entries, and no YouTube/Vimeo/video_mp4 references were detected in published page content. The only conventional video file found is a cookie-plugin tutorial WebM. This does not rule out a dynamically generated or externally configured video elsewhere.

## Editorial findings

- Home claims 450 institutions while Product claims 600+; reconcile before reuse.
- Existing 21-module / 900-report messaging coexists with later 38-capability content.
- Old support, retention, satisfaction and implementation promises need current substantiation.
- About includes “Comprehensive Business Coaching”; home includes “Your Content Goes Here”; Blogs includes “Latest Articles About Design”.
- Admissions page heading says AI Based Dashboard; Voice heading says Admission.
- Fees Collection Management has empty page content; published Test record uses __trashed slug.
- Extra Curricular text names another vendor (Classter); articles include Palgeo material and duplicate titles.
- Legacy policy text includes generic advertising wording, and terms refer to Netherlands law and a terms generator. Review rather than copy as current policy.
- Broad compliance and security claims are source assertions, not independently verified facts.
- Recent uploads include unrelated/potentially private images and a scanned document. Do not copy the upload directory wholesale into public/.

## Next implementation step

Curate exact originals for logo, verified customer identities, product visuals and company story. Keep the agreed inspiration plan and new blueprint as the structure. Rebuild components in Next.js rather than importing PHP, shortcodes, tracking scripts or private database records. No implementation, deployment or production changes were performed.
