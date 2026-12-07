# DocuMeds v41 — Compact headers and current context

## Goal
Reduce oversized lesson headers across DocuMeds and make the user's current location/tab visible with a reliable back action.

## Changes
- Clinical material pages now use a compact location row: back, breadcrumb, and live tab indicator (Quick Learn / Deep Learn).
- Clinical hero cards are reduced in padding, type scale, DOKI avatar size, insight height, action controls, and map banner height.
- Preclinical Endocrine uses the same context/back pattern and a live current unit/tab indicator.
- Drug & Dose Lab, Visual Learning, and Exam Center receive compact page context rows.
- Inner module hero sections (dashboard, Mind Map library, Diabetes map, Drug Lab, Visual Learning, Exam Center) use smaller consistent spacing.
- Added a versioned stylesheet (`doki-compact-system-v41.css?v=41`) to reduce stale GitHub Pages cache risk.
- Existing learning content, localStorage keys, tabs, maps, quiz/recall logic, and DOKI asset files remain in place.

## Browser behaviour
The context label updates on Clinical Quick/Deep Learn tabs and Preclinical Materi/Quiz/Recall/Glossary/Visual tabs, including unit changes. Back controls reuse the existing `data-smart-back` navigation handler.

## Verification note
Static checks and local HTTP checks are recorded in `BUILD-VALIDATION-v41.md`. A full visual cross-browser run still requires verification after GitHub Pages deployment.
