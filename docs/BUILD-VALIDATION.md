# Build Validation — Documeds Clinical Expansion v2

Tanggal pemeriksaan: 2 Desember 2026

## Pembaruan Clinical Endokrinologi

- Menambahkan materi dewasa DKA & HHS dengan Quick Learn, Deep Learn, kriteria diagnosis, klasifikasi derajat DKA, tatalaksana, monitoring, kriteria resolusi, mnemonic, video pelengkap, dan lima soal in-page.
- Menambahkan 10 soal klinis DKA/HHS dan 11 kartu recall klinis.
- Menghubungkan rute DKA/HHS pada Clinical Library dan tautan pembahasan dari Exam Center.
- Total bank saat ini: 120 soal (100 preklinik Endokrin, 10 klinis DM2, 10 klinis DKA/HHS) dan 123 kartu recall (100 preklinik, 23 klinis).
- Semua soal dan kartu baru tetap `draft-review-needed`; materi klinis berstatus `pilot` dan memerlukan review klinis independen.

## Perubahan pada pembaruan ini

- Kode dashboard dipindahkan dari skrip inline `index.html` ke `assets/js/dashboard.js`.
- Pengatur tinggi iframe Exam Center dipindahkan ke `assets/js/exam-embed-resize.js`.
- `index.html` memanggil kedua file JavaScript eksternal secara berurutan dengan `defer`.
- Rute katalog untuk DM tipe 2 diarahkan ke `materials/clinical/diabetes-melitus-tipe-2.html`.
- Halaman DM2 lama dipertahankan sebagai pengalihan ke halaman Clinical.
- README dan panduan pengembangan diperbarui.

## Pemeriksaan yang dilakukan

- Semua berkas JavaScript di `assets/js/` serta skrip inline Exam Center lolos pemeriksaan sintaks `node --check`.
- Seluruh 11 berkas JSON dapat diparse.
- Semua referensi lokal HTML diperiksa. Satu referensi yang tidak ada berada pada gambar placeholder di `materials/_template/material-template.html` dan memang harus diganti saat template digunakan.
- File dashboard hasil ekstraksi berasal dari skrip inline yang sudah ada; pembaruan rute katalog mencakup DM2, DKA, dan HHS.
- Bank soal dan recall dihitung ulang dari berkas JSON: 100 soal preklinik Endokrin, 10 soal klinis DM2, 10 soal klinis DKA/HHS, 100 recall preklinik, dan 23 recall klinis.
- Try Out UKMPPD memiliki 10 slot rencana dengan 0 soal disetujui; paket tidak boleh dianggap siap digunakan.

## Batas pemeriksaan

Browser headless di lingkungan kerja ini memblokir akses ke alamat lokal `file://` dan `localhost`, sehingga uji klik interaktif end-to-end tidak dapat diselesaikan di sini. Karena itu, lakukan smoke test manual setelah mengunduh ZIP: jalankan melalui Live Server atau `python -m http.server 8000`, buka dashboard, Exam Center, Visual Learning, dan halaman materi.

## Checklist smoke test manual

- [ ] Dashboard tampil dan DOKI muncul.
- [ ] Menu Clinical Library dan Preclinical Library dapat dibuka.
- [ ] Topik Diabetes Melitus Tipe 2 membuka halaman Clinical yang benar.
- [ ] DKA dan HHS membuka artikel kegawatdaruratan hiperglikemik dengan progress topic terpisah.
- [ ] Alamat DM2 lama mengalihkan ke halaman Clinical.
- [ ] Exam Center dapat memuat seluruh berkas JSON.
- [ ] Satu sesi quiz dapat dimulai dan diselesaikan.
- [ ] Satu kartu recall dapat dibuka dan dinilai.
- [ ] Filter Clinical recall menampilkan DM2 serta DKA/HHS.
- [ ] Visual Learning dapat dibuka dan navigasi kembali berfungsi.
- [ ] Tidak ada error baru di Console browser.
