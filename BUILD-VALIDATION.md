# Build Validation — DocuMeds v30 (Diabetes Infographics)

Tanggal: 7 Desember 2026
Basis proyek: DocuMeds v29

## Perubahan
- 5 infografis yang diunggah pengguna disalin tanpa modifikasi ke `assets/images/infographics/`.
- Lokasi integrasi:
  - `materials/preclinical/endokrinologi.html` → Visual Lab → regulasi glukosa normal.
  - `materials/clinical/diabetes-melitus-tipe-1.html` → Quick Learn → infografik DM tipe 1.
  - `materials/clinical/diabetes-melitus-tipe-2.html` → Quick Learn → mekanisme DM2 dan perbandingan DM1/DM2.
  - `materials/clinical/komplikasi-kronis-diabetes.html` → Quick Learn → komplikasi mikro/makrovaskular.
- 4 halaman menggunakan stylesheet bersama `assets/css/documeds-infographics.css`.
- Semua gambar memiliki alt text, caption, lazy loading, dan link ukuran penuh.
- Catatan edukasi membatasi interpretasi angka glukosa, usia onset DM2, pilihan terapi, dan target HbA1c.

## Pemeriksaan statis
- 5/5 file WebP valid dan dapat dibaca.
- 4/4 halaman yang diubah berhasil diparse dengan HTML parser.
- Tidak ditemukan ID HTML ganda pada empat halaman yang diubah.
- Semua gambar yang ditanam memiliki alt text, figcaption, dan tautan ukuran penuh.
- Semua referensi lokal baru (gambar dan CSS) ditemukan.
- 23/23 file JSON berhasil diparse.
- Semua file JavaScript di `assets/js/` lulus `node --check`.
- Konten gambar asli tidak diedit; aset DOKI dan kode fitur lain tidak disentuh.

## Batas pengujian
- Uji visual Playwright/Chromium dicoba melalui server lokal, tetapi navigasi ditolak oleh lingkungan (`ERR_BLOCKED_BY_ADMINISTRATOR`).
- Karena itu, screenshot browser, zoom gambar, dan tampilan di GitHub Pages masih perlu diperiksa setelah deploy.
- Sumber pembuat dan lisensi distribusi gambar tidak disertakan bersama unggahan. Pastikan hak distribusi sudah dimiliki sebelum repository dipublikasikan secara terbuka.
