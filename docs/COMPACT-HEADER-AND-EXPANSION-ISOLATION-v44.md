# DocuMeds v44 — Compact Mind Map Header & Independent Expandable Cards

## User-facing changes

- The Diabetes Mind Map hero is now a compact context header rather than a large banner.
- The DOKI mascot is retained as a small companion icon; the large speech bubble and oversized title treatment are removed.
- The learning-progress card is reduced to a compact progress strip with the same underlying progress values and storage keys.
- Breadcrumb/back navigation, search, node data, progress tracking, and all existing actions remain in place.

## Root cause of the sibling expansion bug

The v43 color layer declared `.dm-map-branch-grid { align-items: stretch; }`. When one branch was expanded, CSS Grid sized the row to the expanded branch and stretched the closed sibling cards to the same row height. This looked as if all branch tabs expanded, although the JavaScript only toggled the selected branch's `hidden` state.

## Fix

- The Mind Map branch grid now uses `align-items: start` and `grid-auto-rows: min-content`.
- Each `.dm-map-branch` explicitly uses `align-self: start`, `height: fit-content`, and zero minimum height.
- Hidden branch content stays `display: none`.
- The same disclosure-grid isolation rule is loaded by every active DocuMeds HTML page. Grid containers that contain native `<details>`/accordion content use content-sized rows and top-aligned items, so opening one accordion does not stretch unrelated sibling cards.
- No global reset, route, progress key, clinical content, question bank, or DOKI assets were changed.

## Responsive behavior

- Desktop: three branch columns; the seventh branch remains visually centered.
- Tablet: two columns.
- Mobile: one column, compact progress stats, no horizontal overflow intended.
- Reduced-motion settings are respected.

## Files changed

- `assets/css/doki-compact-interaction-v44.css` (new shared stylesheet)
- `pages/diabetes-learning-map.html` (shortened Mind Map heading and linked v44 stylesheet)
- All active HTML entry points link the shared v44 stylesheet so the accordion/grid isolation rule is available throughout DocuMeds.

## Validation scope

Static HTML/CSS/JS/JSON checks and local HTTP checks are recorded in `BUILD-VALIDATION-v44.md`. Visual browser verification remains dependent on testing the published site because Chromium rendering is restricted in the build environment.
