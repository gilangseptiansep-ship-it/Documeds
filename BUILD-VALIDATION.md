# Build Validation — DocuMeds v42

## Scope
- Removed the duplicate `INTERACTIVE CONCEPT MAPS — Mind Map si DOKI · Clinical/Preclinical` shelf from the main Library overview (`index.html`).
- Kept the dedicated **Mind Map si DOKI** navigation entry and the dedicated Mind Map catalogue/page.
- Added a compact invitation at the bottom of the learning content on Clinical material pages. Diabetes-related pages open the Diabetes Mind Map directly; thyroid pages open the Mind Map catalogue.
- Added a Preclinical invitation only in the **Materi** tab for Unit 06 — Pankreas Endokrin & Homeostasis Glukosa. It is not rendered in Quiz Arena, Recall Center, Glossary, Visual Lab, or unrelated units.
- Moved the reusable material-template invitation to the end of the learning content rather than placing it above the lesson.
- Updated the Preclinical return fallback from the glucose Mind Map to Unit 06 Materi.

## User-facing behavior
- The duplicate Mind Map card no longer appears above the Clinical Library topic browser.
- Students discover Mind Map from its own sidebar/menu section, or from a small contextual offer after reading relevant material.
- Diabetes articles link to `pages/diabetes-learning-map.html?from=clinical-material`.
- Preclinical Unit 06 links to `pages/diabetes-learning-map.html?map=glucose-homeostasis&from=preclinical-material`.
- Mind Map return fallback for `preclinical-material` returns to `materials/preclinical/endokrinologi.html?unit=u06&tab=library&layer=quick`.

## Validation results
- HTML documents parsed: 23; duplicate HTML IDs: 0.
- JavaScript files: 23 passed `node --check`.
- JSON files: 26 parsed successfully.
- CSS files: 25 parsed successfully with `tinycss2`.
- Clinical contextual Mind Map offers: 9 pages (7 diabetes-related, 2 thyroid pages).
- Preclinical contextual offer: Unit 06 only, inside the rendered Materi content.
- Duplicate Library shelf references: none in `index.html` or `assets/js/dashboard.js`.
- Dedicated Mind Map navigation: retained.
- Local HTTP smoke test: 8/8 representative page/asset routes returned HTTP 200.
- ZIP integrity: checked after packaging.

## Not changed
- No DOKI assets, user profile storage, learning progress data, question banks, recall banks, medical learning content, or drug data were changed.
- No new dependencies were added.

## Visual test note
A full visual browser screenshot test was not completed in this environment. Please verify the offer placement and responsive layout on GitHub Pages after deployment, using a hard refresh if cached assets remain.
