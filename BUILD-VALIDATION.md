# Build Validation

Validasi terbaru: [`docs/BUILD-VALIDATION-v13.md`](docs/BUILD-VALIDATION-v13.md).

Untuk pemeriksaan manual sebelum publikasi, ikuti `docs/ASSESSMENT-VALIDATION.md` dan smoke test pada dokumen build validation. Jalankan aplikasi melalui server lokal atau GitHub Pages, bukan `file://`.


## v12 UX additions
- Static HTML parsing and local path checks are run on the packaged files.
- Deep Learn accordion conversion retains section IDs for in-page navigation; the helper opens a target disclosure when an internal anchor is used.
- Remote image references retain source links and licensing notes; local fallback SVGs are bundled.
- Automated visual browser verification at 390 px was not available in this build environment. Perform the manual mobile checklist in `docs/MOBILE-AND-DEEP-LEARN-UX-v12.md` after GitHub Pages deployment.


## v13 — Validasi aset tiroid lokal
- Aset JPG `assets/images/thyroid/normal-thyroid-servier-cropped.jpg` dimuat dari halaman Preclinical Endocrinology Visual Lab (bukan dari alur materi utama).
- Atribusi Servier Medical Art CC BY 4.0 ditampilkan dan dicatat dalam media source ledger.
- Gambar tambahan yang asal/lisensinya belum jelas tidak dimasukkan ke publikasi.
- Uji tampilan langsung di browser/HP tetap harus dilakukan setelah GitHub Pages deploy.


## v14 content expansion
- Added Hipertiroidisme & Graves Disease article, 10 clinical questions, 10 recall cards, 4 original SVGs, source/roadmap documentation, and Clinical Library/Exam Center integration.
- See `docs/BUILD-VALIDATION-v14.md`.


## v15 update (3 December 2026)
- Hipotiroidisme & Koma Miksedema: HTML, JSON, JavaScript, dan SVG ditambahkan; detail hasil pemeriksaan disimpan di `docs/BUILD-VALIDATION-v15.md`.
- Konten baru belum melalui review klinis independen dan belum diuji browser interaktif.


Automated static validation snapshot: see `docs/BUILD-VALIDATION-v15.json`.


## v16 — Hypothyroidism visual integration

- Three new local SVG illustrations parsed successfully as XML.
- Updated hypothyroidism HTML parsed successfully.
- Local `src` and `href` targets on the updated page exist.
- Visuals are in collapsed panels to avoid interrupting the primary reading flow.
- Still required: check actual desktop/mobile rendering and accordion behavior after GitHub Pages deployment.

## v18 — audit konten dan fitur
- Pemeriksaan tambahan dilakukan pada halaman Clinical Endocrinology, JSON Exam Center, Recall Bank, navigasi SPA, dan glosarium.
- Validasi statis lengkap (HTML/JSON/JS/CSS/SVG/tautan lokal) dijalankan ulang setelah paket final dibuat.
- Pengujian browser interaktif dan review klinisi independen belum dilakukan.

- Current assessment metadata after v18 final audit: 169 questions (100 preclinical + 69 clinical) and 174 Exam Center recall cards (100 preclinical + 74 clinical); all items remain draft-review-needed.

- Audit konten v18 finalisasi: 169 soal (100 preclinical + 69 clinical) dan 174 kartu Recall Center (100 preclinical + 74 clinical); seluruh soal/kartu tetap memerlukan review akademik/klinis independen. Kamus klinis 74 istilah; kamus preclinical 188 istilah.
