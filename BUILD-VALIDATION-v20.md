# Build Validation v20 — DOKI Drug & Dose Lab

- Added `pages/drug-dose-lab.html`.
- Added `data/endocrine-drugs.json` (curated endocrine catalogue).
- Added `assets/css/drug-dose-lab.css`, `assets/js/drug-dose-lab.js`, and `assets/js/clinical-drug-links.js`.
- Linked Drug Lab from dashboard sidebar, all 9 active Clinical Endocrine pages, and the Preclinical Endocrine page.
- Added formula checks: weight-based mg/kg dose, concentration-to-volume, GIR, and dextrose grams.
- Added current PLLR explanation; historic FDA A/B/C/D/X are not assigned as current safety grades and are not used for lactation/pediatric status.
- Added source workbook review: `docs/DRUG-LIST-REVIEW-v20.md`.
- Clinical drug data includes adult examples, pediatric limitations or dose pathways where verified, contraindications, key cautions, renal/hepatic notes, pregnancy, lactation, monitoring and reference links.
- Drug catalogue is stage 1 Endocrinology; other workbook sheets remain backlog until their organ-system modules are clinically audited.
- Static validation and local URL checks are run by the build script after creation.
- Manual browser and independent clinician/pharmacist review remain required before clinical use.
