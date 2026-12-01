# DOCUMEDS Visual Learning v2 — Validation Report

Validation date: 1 December 2026

## Static validation
- 7 JavaScript files passed `node --check`.
- 9 JSON files parsed successfully.
- 6 main HTML pages parsed; no duplicate element IDs found on those pages.
- 9 endocrine units are represented in the curated media map.
- 21 unit/subsection placements are present.
- 8 external anatomy/histology images have `src`, `caption`, `focus`, and source metadata.
- 11 curated videos have valid 11-character YouTube IDs, a title, creator/channel, language label, and direct source link.
- Every media-map subsection index is within the number of sections in its curriculum unit.
- No empty YouTube placeholder remains in the endocrine module.

## Browser-DOM interaction test
A headless Chromium test with the local curriculum JSON mocked verified:
- Endocrine module initializes and renders curriculum content.
- Inline media cards and curated video cards render for the current unit.
- Visual Lab shows unit-specific visual index cards.
- Clicking “Lihat pada subbab” switches to the Library/Deep Learn view and targets the matching section.
- Changing the selected unit updates the visual index.
- Image cards contain captions and “Yang perlu kamu lihat” guidance.
- The module does not render a blank YouTube embed container.

## Navigation behavior
- `navigation.js` uses same-origin browser history when a user opens content from inside Documeds.
- It stores the originating URL and scroll coordinates in `sessionStorage` as a same-tab fallback.
- The Endocrine module keeps `unit`, `layer`, `tab`, and `topic` in query parameters.
- Direct-open fallback links point to the Learning Library section (`#page-library`).

## Not claimed as tested
- A live GitHub Pages deployment has not been pushed from this environment.
- External image/video availability may change or be blocked by network/provider settings.
- YouTube embedding remains subject to the uploader’s setting; age-restricted or embed-disabled videos may redirect to YouTube.
- This validation is technical, not an academic review of all medical statements. Content remains subject to educator/clinician review before being treated as definitive teaching material.
