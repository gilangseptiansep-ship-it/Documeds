# BUILD VALIDATION — DOCUMEDS v38

## Scope
Integrated the supplied DOKI Hero Section into the active Clinical learning pages and the Preclinical Endocrine landing page. The same component pattern was placed in the future material template.

## Automated checks
- 23 HTML files parsed.
- 9 active Clinical material pages now use the DOKI Hero Section.
- 1 Preclinical Endocrine landing page now uses the DOKI Hero Section.
- 1 material template updated for future pages.
- 22 JavaScript files passed `node --check`.
- 22 CSS files present; the new `doki-hero-section.css` parsed without syntax errors.
- 26 project JSON data files remain in the project; none were edited for this change.
- No duplicate HTML IDs detected in the 23 HTML files.
- No missing relative local `src` or `href` references detected in the 23 HTML files.
- Each Clinical page retains one `data-mark-complete`, one `data-bookmark`, and one `data-progress-status` hook.
- Each active Clinical page has a contextual Mind Map link.
- Preclinical Endocrine page has a Preclinical Mind Map link.
- Material template includes `materials.js` so the completion and bookmark actions are functional when the template is populated.
- HTTP smoke checks for a Clinical page, Preclinical page, and the new stylesheet returned HTTP 200.

## Design and integration notes
- CSS is scoped under `body.doki-material-page`; no global `*`, `body`, or heading reset was copied from the user snippet.
- Existing `materials.js` handlers continue to store completion and bookmark state in the existing `documeds.v1.*` localStorage namespace.
- Existing DOKI assets are reused locally; the placeholder `path-ke-gambar-doki.png` is not used.
- Clinical/Preclinical learning content, quiz banks, drug data, recall records, and DOKI illustrations were not replaced.

## Manual verification still recommended
- Review the page at laptop, tablet, and mobile widths after deployment.
- Click “Tandai sudah dipelajari” and “Simpan materi” to confirm saved state in the target browser.
- Verify the contextual Mind Map button opens the intended map in GitHub Pages.

A full visual end-to-end screenshot run was not completed in this environment; the headless Chromium process did not complete reliably. Static and HTTP checks above are successful, but they do not substitute for visual browser review.
