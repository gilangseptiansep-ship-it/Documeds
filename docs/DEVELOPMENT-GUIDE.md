# Panduan Pengembangan Documeds

Dokumen ini adalah titik awal sebelum mengubah kode atau menambah materi. Tujuannya mempercepat pengembangan tanpa merusak fitur yang sudah berjalan.

## 1. Alur kerja aman dengan GitHub Desktop

1. Buka repository `Documeds`.
2. Klik **Fetch origin**, lalu **Pull origin** sebelum mengganti atau menambah file.
3. Simpan backup ZIP lokal sebelum pembaruan besar.
4. Edit pada salinan repository lokal, bukan langsung pada folder ZIP.
5. Jalankan pemeriksaan pada bagian 6.
6. Isi Commit Summary yang menjelaskan perubahan; Description boleh merangkum detail.
7. Commit, Push origin, lalu periksa GitHub Actions dan GitHub Pages.
8. Setelah deploy, buka website dan uji fitur yang berubah.

**Jangan pernah menghapus folder `.git` atau file `.nojekyll`.** Jangan menimpa perubahan remote yang belum di-Pull. Jika GitHub Desktop memberi pesan `Newer commits on remote`, pilih Fetch, kemudian Pull dan selesaikan konflik sebelum Push.

## 2. Titik masuk aplikasi

| Kebutuhan | File utama |
|---|---|
| Struktur dashboard, navigasi dan panel | `index.html` |
| Logika dashboard, katalog, Study Planner, streak, progres | `assets/js/dashboard.js` |
| Sapaan waktu, kartu lanjutkan belajar, efek streak | `assets/js/home-engage.js` |
| Lapisan visual dashboard | `assets/css/dashboard-v2.css` |
| Navigasi halaman materi | `assets/js/navigation.js` |
| Logika komponen materi | `assets/js/materials.js` |
| Tinggi iframe Exam Center | `assets/js/exam-embed-resize.js` |
| Quiz, recall, dan TO | `pages/exam-center.html` |
| Galeri visual | `pages/visual-learning.html` |
| Peta rute artikel | `data/content-map.json` dan `articleRoutes` di `assets/js/dashboard.js` |
| Template halaman materi | `materials/_template/material-template.html` |

Jangan menambahkan salinan dashboard baru di root. `index.html` adalah halaman utama aktif. Snapshot dashboard lama yang tidak dirujuk tidak diperlukan di root; riwayat commit Git tetap menyimpan versi sebelumnya.

## 3. Menambah atau mengubah materi

Sebelum membuat halaman baru:

1. Tentukan jalur `preclinical` atau `clinical`.
2. Baca `docs/DOKI-6-LAPIS-NOTE-SYSTEM.md`, `docs/LEARNING-NOTES-STYLE-GUIDE.md`, dan `docs/ENDOKRIN-EDITORIAL-QA.md`.
3. Gunakan `materials/_template/material-template.html` sebagai titik awal, lalu sesuaikan—jangan biarkan placeholder gambar/teks tertinggal.
4. Tulis dengan bahasa yang mudah dipahami; jelaskan istilah medis saat pertama muncul.
5. Pakai analogi hanya bila membantu dan sebutkan batas analogi.
6. Letakkan gambar dekat bagian yang dijelaskan; galeri anatomi umum tetap opsional di Visual Lab.
7. Tambahkan rute ke `articleRoutes` dan `data/content-map.json` bila topik perlu muncul di katalog.
8. Catat status `draft`, `pilot`, atau `reviewed` secara jujur serta sumber/tanggalnya.

Tidak semua topik memerlukan semua enam lapis, diagram, atau video. Jangan mengisi bagian hanya demi memenuhi template.

## 4. Menambah soal dan recall

- Ikuti format `data/exams/question-template.json` dan struktur yang digunakan `pages/exam-center.html`.
- ID harus unik dan stabil.
- Setiap soal harus memiliki satu jawaban terbaik, minimal empat opsi yang homogen, rasional untuk jawaban benar dan setiap distraktor, key point, topik, tingkat kesulitan, serta sumber yang benar-benar mendukung.
- Tambahkan butir ke file bank yang sesuai dan perbarui `data/exams/question-bank-meta.json`.
- Semua soal/recall baru tetap `draft-review-needed` sampai review independen dilakukan dan tercatat.
- Jangan menyalin atau merekonstruksi soal bimbel, tryout berbayar, atau soal berhak cipta.

## 5. Penyimpanan progres dan privasi

- Beberapa fitur menggunakan `localStorage` dengan prefix `documeds.v1.`.
- Data tersimpan di browser/perangkat yang digunakan; tidak otomatis tersinkron ke akun/perangkat lain.
- Mengubah nama key atau bentuk data dapat membuat progres lama tidak terbaca. Jika struktur berubah, buat migrasi dan uji dengan data yang sudah tersimpan.
- `home-engage.js` menyimpan artikel terakhir di `documeds.v1.lastMaterial`.
- Jangan pernah menaruh API key, token, password, atau rahasia di file JavaScript/HTML publik.

## 6. Pengujian minimal sebelum commit

- Parse seluruh JSON.
- Periksa ID soal dan recall unik.
- Periksa setiap soal memiliki tepat satu jawaban benar dan rasional untuk semua opsi.
- Jalankan `node --check` pada JavaScript yang diubah.
- Parse SVG dan pastikan path yang dirujuk tersedia.
- Jalankan website melalui server lokal, bukan `file://`, karena Exam Center memakai `fetch` untuk membaca JSON.
- Buka dashboard, Clinical Library, Preclinical Library, Quiz Arena, Recall Center, dan Visual Learning.
- Uji desktop dan ponsel; cek console browser.
- Pastikan progress lama tidak hilang.

Lihat `docs/BUILD-VALIDATION.md`, `docs/ASSESSMENT-VALIDATION.md`, dan `docs/ENDOKRIN-EDITORIAL-QA.md` untuk checklist lebih rinci.

## 7. Aturan pemeliharaan repository

- Pertahankan `.nojekyll` di root untuk GitHub Pages.
- Jangan mengganti `index.html` dengan backup lama.
- Hapus file hanya setelah memeriksa tidak ada rujukan aktif; snapshot lama sebaiknya tetap bisa dipulihkan dari Git history.
- Update `README.md`, `CHANGELOG.md`, dan dokumen validasi bila perubahan memengaruhi pengguna atau alur pengembangan.
- Hindari dependency/library baru bila fitur dapat dibuat dengan HTML/CSS/JS yang sudah digunakan.


## 8. Identitas dan watermark pengembang

- Setiap halaman HTML publik wajib mempertahankan footer identitas Documeds: **Developed by dr. Gilang Septian, MMRS**, tautan Instagram `@angah_gilang`, TikTok `@gilang__septian`, dan copyright `© 2026 DOCUMEDS`.
- Gunakan stylesheet bersama `assets/css/documeds-signature.css` dan markup footer pada `materials/_template/material-template.html`.
- Jangan menambah watermark besar yang menutupi materi; identitas ditampilkan rapi di bagian bawah halaman.
- Jika nama, gelar, atau akun sosial pengembang berubah, ubah di seluruh halaman dan template dalam satu commit, lalu jalankan pemeriksaan footer.
