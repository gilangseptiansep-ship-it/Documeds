# Build Validation — DocuMeds v36

Tanggal: 7 Desember 2026  
Basis: DocuMeds v35

## Perubahan utama

- Memperbaiki ruang kosong pada grid visual/video satu-item.
- Memperbaiki lebar daftar istilah agar definisi tidak patah per karakter.
- Mencegah renderer membuat grid kosong ketika hanya visual atau hanya video yang tersedia.
- Menambahkan shared content-fit stylesheet ke halaman aktif.
- Menyamakan pemuatan stylesheet komponen media pada Visual Learning Center.

## Pemeriksaan statis

- 23 dokumen HTML diperiksa.
- 26 file JSON berhasil diparse.
- 21 file JavaScript lolos `node --check`.
- 20 stylesheet CSS lolos parsing `tinycss2`.
- 0 halaman dengan ID HTML duplikat.
- 0 referensi aset lokal yang hilang.
- 20 halaman memuat `content-fit-v36.css`.

## Cakupan media Preclinical

- 30 visual pada peta media Endokrin.
- 10 subbab memiliki tepat satu visual; kartu sekarang mengisi lebar panel.
- 11 video pada peta media Endokrin.
- 9 subbab memiliki tepat satu video; kartu sekarang mengisi lebar panel.

## Smoke test HTTP

Server statis lokal merespons HTTP 200 untuk:

- `/`
- `/materials/preclinical/endokrinologi.html?unit=u01`
- `/assets/css/content-fit-v36.css`
- `/assets/css/media-center.css`
- `/assets/js/endocrine-learning.js`
- `/assets/js/endocrine-media-map.js`
- `/data/endocrine-curriculum.json`
- `/pages/visual-learning.html`

## Catatan pengujian visual

Uji screenshot Chromium headless dicoba tetapi browser menggantung pada proses startup/render di lingkungan build. Tidak ada screenshot otomatis yang dihasilkan; hasil visual perlu dicek langsung di Chrome setelah versi ini dipasang. Aturan CSS didukung oleh Chrome modern (`:has()` dan container queries), dengan fallback `auto-fit` dan breakpoint layar.

## Pelestarian fitur

Perubahan hanya menyentuh CSS layout, renderer visual inline, import stylesheet, serta dokumentasi. Data belajar, materi klinis, bank soal, recall, aset DOKI, dan konfigurasi obat tidak diubah.
