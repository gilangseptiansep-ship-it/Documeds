# Build Validation

Catatan validasi terbaru ada di [`docs/BUILD-VALIDATION.md`](docs/BUILD-VALIDATION.md).

Untuk menjalankan pemeriksaan manual sebelum publikasi, ikuti checklist smoke test pada dokumen tersebut. Aplikasi harus dijalankan melalui server lokal atau GitHub Pages, bukan langsung melalui `file://`.


## Clinical Endocrinology Expansion (2026-12-03)
- JSON question banks: `clinical-hypoglycemia-questions.json` (6 items) and `clinical-diabetes-complications-questions.json` (8 items).
- Recall bank: 16 new clinical cards.
- New article routes: `hipoglikemia.html` and `komplikasi-kronis-diabetes.html`.
- Exam Center must load four clinical question-bank JSON files (DM2, DKA/HHS, hypoglycemia, chronic complications).
- All newly authored items remain `draft-review-needed`; independent clinical review is still required.
