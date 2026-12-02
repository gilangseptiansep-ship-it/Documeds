# Build Validation — v15

Tanggal: 3 Desember 2026

- Halaman baru: `materials/clinical/hipotiroidisme-koma-miksedema.html`.
- Diagram SVG orisinal: metabolisme melambat, pola laboratorium TSH/FT4, dan alur koma miksedema.
- 10 soal klinis baru dan 10 kartu recall baru; seluruh item berstatus `draft-review-needed`.
- Terintegrasi dengan Content Map, Clinical Library, Exam Center, Recall Center, dan tautan silang ke hipertiroidisme.
- Sumber: PNPK Kemenkes RI 2026, konsensus gabungan 2026, NICE NG145, ETA central hypothyroidism, dan ATA thyroid hormone replacement guideline.
- Validasi statis: semua JSON dapat diparse, SVG valid, JavaScript eksternal dan inline lolos `node --check`, tidak ada ID HTML duplikat, serta tidak ada tautan lokal rusak pada halaman aktif. Satu placeholder `[NAMA-FILE]` pada template umum memang disengaja.
- Belum dilakukan uji browser interaktif atau review klinis independen.

Rincian mesin: `BUILD-VALIDATION-v15.json`.
