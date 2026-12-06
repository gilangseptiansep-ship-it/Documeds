# BUILD VALIDATION — DocuMeds v32

Date: 7 December 2026

## Mind Map si DOKI
- Hub page: `pages/mind-map-library.html`
- Registry: `data/doki-mind-maps.json`
- Active maps: 2
  - Clinical: Mind Map DM — 7 branches, 65 concepts.
  - Preclinical: Mind Map Regulasi Glukosa & Insulin — 4 branches, 17 concepts.
- Clinical Library shelf renders Mind Map DM only.
- Preclinical Library shelf renders Mind Map Regulasi Glukosa & Insulin only.
- Sidebar menu label: Mind Map si DOKI.
- Existing DM progress storage keys preserved.
- Preclinical map progress/quiz use unique storage keys.
- Branch cards begin collapsed; branch header opens/closes node list; node opens Quick View; search opens matching branches.
- Optional diagnostic/therapy explorers, mini cases, visual references, and guidelines are contained in a collapsible section.

## Validation results
- JavaScript syntax: PASS (`node --check` across `assets/js/*.js`).
- JSON parsing: PASS (all project JSON files parsed).
- HTML parse / duplicate IDs: PASS for `index.html`, `pages/diabetes-learning-map.html`, and `pages/mind-map-library.html`.
- Local script and stylesheet references: PASS for the same pages.
- Mind map detail URLs: PASS (node links resolve to local Clinical/Preclinical content files).
- Registry map links: PASS.
- Branch/node data counts: PASS (DM 7/65; Preclinical 4/17).

## Not completed
- Full Chromium click-through / responsive screenshot test could not be completed; headless Chromium did not return a DOM within the execution window. Confirm appearance and interactions after publishing or with a local browser.
- Content review by faculty/clinician remains recommended before using clinical pathways as reference.
