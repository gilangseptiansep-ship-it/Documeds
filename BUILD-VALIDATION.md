# Build Validation

Catatan validasi terbaru ada di [`docs/BUILD-VALIDATION.md`](docs/BUILD-VALIDATION.md).

Untuk menjalankan pemeriksaan manual sebelum publikasi, ikuti checklist smoke test pada dokumen tersebut. Aplikasi harus dijalankan melalui server lokal atau GitHub Pages, bukan langsung melalui `file://`.


## Clinical Endocrinology Expansion (2026-12-03)
- JSON question banks: `clinical-hypoglycemia-questions.json` (6 items) and `clinical-diabetes-complications-questions.json` (8 items).
- Recall bank: 16 new clinical cards.
- New article routes: `hipoglikemia.html` and `komplikasi-kronis-diabetes.html`.
- Exam Center must load four clinical question-bank JSON files (DM2, DKA/HHS, hypoglycemia, chronic complications).
- All newly authored items remain `draft-review-needed`; independent clinical review is still required.


# Build Validation — Clinical Diabetes Learning v6

Tanggal pemeriksaan: 3 Desember 2026

## Pembaruan konten dan visual
- Menerapkan DOKI 6-Lapis dengan bahasa yang lebih sehari-hari pada halaman DM tipe 2, DKA/HHS, hipoglikemia, dan komplikasi kronis diabetes.
- Menambahkan halaman DM tipe 1, MODY/LADA, dan DM gestasional.
- Menanamkan diagram SVG orisinal langsung di halaman materi; caption setiap gambar menyebutkan bahwa ilustrasi dibuat Documeds serta memberikan tautan rujukan konsep ilmiah.
- Menambahkan peta tipe diabetes, diagram autoimunitas DM1, perbandingan MODY/LADA, diagram plasenta pada DM gestasional, dan skema konsep insulin basal-bolus.
- Menambah 9 soal klinis draft dan 9 kartu recall draft serta menghubungkannya ke Exam Center.
- Memperbarui pemetaan dashboard dan content map; mempertahankan `.nojekyll` untuk GitHub Pages.

## Pemeriksaan statis
- 16 file JSON berhasil diparse.
- 30 aset SVG berhasil diparse sebagai XML.
- 7 file JavaScript eksternal dan skrip inline Exam Center lolos `node --check`.
- 43 soal klinis memiliki tepat satu opsi benar; ID soal tidak duplikat.
- 148 kartu recall memiliki ID unik. Metadata jumlah soal/recall sesuai dengan berkas JSON.
- Semua TOC pada halaman baru menuju anchor yang tersedia.
- Seluruh gambar pada tujuh halaman Clinical Diabetes memiliki caption dan rujukan konsep di bawah gambar.
- Satu referensi lokal yang tidak ditemukan berada pada placeholder gambar di `materials/_template/material-template.html`; ganti saat template digunakan.

## Batas pemeriksaan
Browser interaktif tidak dijalankan pada lingkungan ini. Lakukan smoke test setelah Push ke GitHub Pages: buka tiga halaman baru, klik gambar/tautan, jalankan satu set quiz klinis, cek kartu recall, dan periksa Console browser. Seluruh soal klinis baru tetap `draft-review-needed`; materi perlu review independen dokter/pendidik klinis sebelum dianggap siap untuk praktik atau ujian resmi.


## v8 Readability and Visual Placement
See `docs/BUILD-VALIDATION-v8.md` for the latest static validation results, including the Visual Lab gallery relocation and DOKI plain-language takeaways.


## v9 Dashboard Engagement
See `docs/BUILD-VALIDATION-v9.md` for static validation of the dashboard visual refresh, last-material card, time-based greeting, and streak animation. Manual browser testing is still required.
