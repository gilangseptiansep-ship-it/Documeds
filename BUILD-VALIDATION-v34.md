# Build Validation — DocuMeds v34

Tanggal: 7 Desember 2026  
Basis proyek: DocuMeds v33

## Hasil pemeriksaan statis

- 23 file HTML ditemukan; 20 halaman aktif/template/demo diperiksa.
- 0 halaman dengan ID HTML duplikat.
- 0 referensi lokal CSS/JS/gambar/iframe yang hilang pada halaman aktif/template/demo.
- Seluruh halaman aktif/template/demo memuat `layout-audit-v34.css`.
- 26 file JSON valid.
- 21 file JavaScript lolos `node --check`.
- 18 stylesheet CSS dan seluruh blok `<style>` inline lolos parsing `tinycss2`.
- 0 referensi `url()` lokal CSS yang hilang.
- Infografis DM Gestasional tetap tertanam di `materials/clinical/diabetes-melitus-gestasional.html`.
- Infografis MODY/LADA tetap tertanam di `materials/clinical/diabetes-monogenik-mody-lada.html`.

## Smoke test HTTP lokal

Semua respons berikut mengembalikan HTTP 200:

- `/index.html`
- `/assets/css/layout-audit-v34.css`
- `/assets/js/reference-shell.js`
- `/assets/js/dashboard.js`
- `/pages/mind-map-library.html`
- `/pages/diabetes-learning-map.html`
- `/pages/exam-center.html`
- `/pages/drug-dose-lab.html`
- `/materials/clinical/diabetes-melitus-gestasional.html`
- `/materials/clinical/diabetes-monogenik-mody-lada.html`

## Perubahan utama

- Breakpoint sidebar diselaraskan ke 1100 px untuk dashboard dan modul standalone.
- Menu mobile/tablet dapat ditutup dengan klik di luar atau Escape.
- Mind Map Library menggunakan shell navigasi yang sama.
- Offset ganda progress bar materi dihapus.
- Daftar isi materi/navigasi unit menjadi strip horizontal saat lebar menyempit.
- Tinggi awal dan batas minimum iframe Recall/Quiz diturunkan agar ruang kosong berkurang.
- Min-height detail panel Katalog Obat dikurangi.
- Template dan demo visual turut memuat stylesheet layout audit.

## Batasan

Uji visual browser end-to-end belum dapat diverifikasi karena Chromium pada lingkungan build diblokir (`ERR_BLOCKED_BY_ADMINISTRATOR`). Karena itu, hasil akhir di browser pengguna masih perlu diperiksa setelah deployment. Perubahan layout tidak dimaksudkan mengubah konten klinis, bank soal, progress, penyimpanan, maupun aset DOKI.
