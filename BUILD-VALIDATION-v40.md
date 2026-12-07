# Build Validation — DocuMeds v40

## Scope
- Fix visual regression on `materials/preclinical/endokrinologi.html` where the v39 compact header was rendered as unstyled HTML and the DOKI mascot used its natural oversized image dimensions.
- Replace dependency on the previously named compact-header stylesheet with a new cache-busted stylesheet: `assets/css/preclinical-study-flow-v40.css?v=40`.
- Preserve Preclinical curriculum, user profile, progress, Quiz Arena, Recall Center, Glossary, Visual Lab, DOKI assets, and Clinical pages.

## UX changes
- Compact colorful gradient header with clear breadcrumb, DOKI Study Flow tag, readable title/subtitle, and emerald CTA.
- Small real DOKI mascot in a single encouragement strip (42×42 px, guarded in both CSS and markup).
- Matching width alignment between header and the unit/content grid.
- Refined unit navigation, colorful selected state, compact tabs, and card surfaces.
- Tablet/mobile breakpoints reorganize the unit list and tabs without changing their behavior.

## Validation results
- HTML files: 23 parsed; no duplicate IDs.
- JavaScript files: 24 passed `node --check`.
- JSON files: 26 parsed successfully.
- CSS files: 23 parsed successfully with `tinycss2` (no top-level parse errors).
- Local references on the modified Preclinical page: 0 missing.
- New stylesheet: present and linked with a versioned URL.
- HTTP smoke test: page and new stylesheet returned HTTP 200.
- Browser screenshot regression: not completed; Chromium timed out in the build environment. Verify on GitHub Pages at normal browser zoom (100%) on desktop and mobile.

## Not changed
- No medical content, drug doses, clinical recommendations, quiz/recall bank, profile storage, learning progress, DOKI art assets, or Mind Map data were changed.
