# Build Validation — Documeds v8

Date: 3 December 2026

## Static checks
- 16 JSON files parsed successfully.
- 17 HTML files parsed successfully.
- 30 SVG files parsed as valid XML.
- JavaScript files under `assets/js/` passed `node --check`.
- All 7 active Clinical Diabetes pages load `doki-learning-notes.css` and contain the DOKI reading guide.
- All 7 Clinical pages contain exactly six DOKI learning layers.
- Preclinical Endocrinology: 9 units, 37 subchapters, and 37 plain-language DOKI takeaways.
- The general anatomy gallery is no longer shown in the main Materi tab; it appears as a collapsed, optional accordion inside Visual Lab.
- Local HTML, CSS, JavaScript, image, and data references were checked; no missing local target was found in active pages.

## Manual testing still required
- Open the website on desktop and mobile widths.
- Confirm Visual Lab accordion opens/closes and does not show in the Materi tab.
- Open all 7 Clinical pages and verify Quick Learn / Deep Learn switching, bookmarks, completion status, diagrams, and quiz links.
- Check external source images load on the target network/browser; third-party hosts may have availability or hotlink restrictions.
- Clinical content and question bank still require independent clinical review before being treated as practice guidance or official exam material.
