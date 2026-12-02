# Changelog

## 2026-12-02 — Project cleanup

- Memindahkan JavaScript dashboard dan listener iframe dari blok inline ke `assets/js/`.
- Mengarahkan rute DM tipe 2 ke artikel Clinical utama.
- Mempertahankan URL artikel DM2 lama melalui redirect.
- Menambahkan `.gitignore`.
- Menulis ulang README menjadi panduan berbahasa Indonesia.
- Menambahkan panduan pengembangan dan dokumentasi validasi.

## 2026-12-02 — Clinical Endocrine content expansion

- Added a combined adult learning article for diabetic ketoacidosis (DKA) and hyperosmolar hyperglycemic state (HHS).
- Added separate Clinical Library routes so DKA and HHS keep independent completion/bookmark identifiers while sharing one article.
- Added an original DKA-vs-HHS comparison illustration, a five-question in-page quiz, clinical pearls, monitoring and transition notes, curated supplementary video links, and source references.
- Updated `data/content-map.json` and `docs/CONTENT-QA.md`.
- Content status remains `pilot` pending independent clinical review.

- Added 10 pilot clinical DKA/HHS questions and 11 recall cards to Exam Center.
- Connected clinical question and recall items to the DKA/HHS learning page.
- Updated question-bank metadata and review documentation; all new items remain `draft-review-needed`.


## 2026-12-03 — Clinical Endocrinology Expansion
- Added the adult hypoglycemia learning module (ADA 2026 classification, safe initial response by consciousness/swallowing status, prevention, and clinical challenge).
- Added the chronic diabetes complications module (retinopathy, diabetic kidney disease, neuropathy, foot risk assessment, and macrovascular disease).
- Added 14 clinical draft questions and 16 clinical recall cards; all remain marked for independent clinical review.
- Connected new topics to Clinical Library, Exam Center, recall article links, and recommendation links.
- Updated question-bank metadata and content map.


## 3 December 2026 — Learning Notes Upgrade
- Added DOKI Memory Lab sections to DM2, DKA/HHS, hypoglycemia, and chronic diabetes complications.
- Added Indonesian analogies and mnemonics to all nine preclinical Endocrine units, displayed in Quick Learn.
- Prioritized verified Bahasa Indonesia videos and Indonesian Ministry of Health reading resources where suitable.
- Added `docs/LEARNING-NOTES-STYLE-GUIDE.md` to standardize plain-language explanations, analogies, mnemonic quality, media curation, and copyright-safe adaptation.
- Clinical content and newly curated educational mnemonics remain subject to independent clinical review before being treated as practice guidance.

## 2026-12-03 — Endocrine reference map & DOKI 6-Lapis
- Menganalisis dua PDF referensi Endokrin yang diberikan pengguna untuk memperluas peta cakupan topik, termasuk DM1/MODY/LADA/DM gestasional, hipoglikemia, DKA/HHS, dislipidemia, sindrom metabolik, gangguan tiroid/paratiroid/adrenal, DI/SIADH/CSWS, gangguan pubertas, prolaktinoma, porfiria, dan CAH.
- Menambahkan `docs/ENDOCRINE-REFERENCE-MAP.md` dengan peta topik dan batas penggunaan sumber.
- Menetapkan sistem catatan orisinal Documeds: DOKI 6-Lapis (INTI, BAYANGKAN, ALUR CERITA, JANGAN KETUKER, CLUE KASUS, INGAT 10 DETIK).
- Menambahkan stylesheet reusable `assets/css/doki-learning-notes.css` dan contoh komponen 6-Lapis pada `materials/_template/material-template.html`.
- Memperbarui roadmap, style guide, template unit, README, dan checklist editorial/clinical QA.
- PDF sumber tidak dimasukkan ke repository/ZIP. Narasi, diagram, mnemonic, dan soal Documeds harus ditulis/dirancang secara mandiri; data dosis dan rekomendasi perlu verifikasi guideline terbaru.
