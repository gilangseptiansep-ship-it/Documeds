# Build Validation v10

Tanggal: 3 Desember 2026

## Perubahan v10
- Menambahkan roadmap produk dan panduan developer yang disesuaikan dengan dashboard v9.
- Memperbarui laporan bank soal/recall dan dokumentasi Assessment Engine.
- Menormalkan status review 12 recall klinis lama.
- Menghapus tiga snapshot dashboard lama yang tidak dirujuk; `index.html` aktif, `.nojekyll`, seluruh materi dan fitur aktif dipertahankan.

## Pemeriksaan statis
- JSON: 16 file berhasil diparse.
- SVG: 30 ilustrasi berhasil diparse sebagai XML.
- JavaScript eksternal: 8 file lolos `node --check`.
- HTML: 14 halaman/template berhasil diparse.
- Rujukan `href`/`src` lokal di halaman aktif: tidak ditemukan target yang hilang (placeholder pada template dikecualikan).
- Soal: 143 item, seluruh ID unik, setiap soal memiliki minimal 4 opsi, tepat 1 opsi benar, penjelasan untuk setiap opsi, referensi, dan status `draft-review-needed`.
- Recall Exam Center: 148 kartu, ID unik, semua memiliki status review.
- `.nojekyll`, `index.html`, `home-engage.js`, `dashboard-v2.css`, Exam Center, dan content map tersedia.

## Batas pemeriksaan
- Pemeriksaan ini bersifat statis; bukan pengujian interaktif langsung pada GitHub Pages.
- Semua soal tetap memerlukan review independen dokter/dosen; status `draft-review-needed` tidak berubah menjadi approved.
- Lakukan smoke test sesudah deployment pada desktop dan ponsel.
