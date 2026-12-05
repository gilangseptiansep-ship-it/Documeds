# Build Validation — DOKI Drug & Dose Lab

- Added a searchable cross-system medication index grouped by clinical condition.
- Preserved detailed endocrine drug profiles with references, contraindications, special-population notes, renal/hepatic considerations, and monitoring.
- Added dose, GIR, and dextrose calculation tools.
- Added educational prescription examples and population-specific calculation templates.
- Added contextual medication summaries to the relevant active Endocrine Clinical treatment sections.
- Added history-aware back navigation and previous/next page navigation.
- Static validation and local-link checks are recorded in `BUILD-VALIDATION-v21.md`.
- Browser/device testing and independent clinician/pharmacist review remain required before clinical use.


## v23 — Dashboard & Prescription Practice

Perubahan dan batas validasi terbaru dirangkum dalam `BUILD-VALIDATION-v23.md`. Katalog obat bertingkat mencakup indeks lintas sistem, tetapi profil farmakologi terperinci tetap terbatas pada 19 profil Endokrin yang tersedia. Simulasi resep adalah alat latihan akademik dan membutuhkan review klinis independen.


## v24 — Recipe preview and embedded scroll correction
- Preview follows the requested Clinic Pratama dr. Doki sheet layout and keeps address `Konoha Timur` fixed in the patient block.
- Doctor identity, prescription date, allergy history, medication line, signa, physician signature, and patient fields update live from the form. Case selection repopulates patient identity; case timing defaults are consistent (Metformin p.c.; Levothyroxine a.c.).
- Recall/Quiz iframe sizing now measures content container height, deduplicates height messages, and avoids scroll anchoring / automatic scroll reset in embedded mode.
- See `BUILD-VALIDATION-v24.md` for checks and environment limitations.
