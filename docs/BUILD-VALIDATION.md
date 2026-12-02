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

---

# Build Validation — Learner-Friendly Endocrine Notes v4

Tanggal pemeriksaan: 3 Desember 2026

## Pembaruan pembelajaran
- Menambahkan DOKI Memory Lab pada empat materi Clinical Diabetes: DM tipe 2, DKA/HHS, hipoglikemia, dan komplikasi kronis.
- Menambahkan analogi sehari-hari serta mnemonic Bahasa Indonesia untuk sembilan unit Preclinical Endokrin. Mnemonic ditampilkan otomatis pada bagian Quick Learn melalui renderer `endocrine-learning.js`.
- Mengutamakan media Bahasa Indonesia yang dapat ditelusuri. Video diberi fungsi sebagai pengantar; pedoman dan bacaan resmi tetap menjadi rujukan klinis.
- Untuk komplikasi kronis, belum dipasang video Indonesia yang tidak terverifikasi; halaman menggunakan bacaan Kemenkes dan visual guide ADA.
- Menambahkan `docs/LEARNING-NOTES-STYLE-GUIDE.md` dan `docs/LEARNING-MEDIA-REFERENCES.md`.

## Pemeriksaan statis
- 13 berkas JSON berhasil diparse.
- 25 aset SVG berhasil diparse sebagai XML. Atribut boolean pada `assets/illustrations/hpt-axis.svg` diperbaiki menjadi atribut dengan nilai agar valid sebagai XML.
- 7 file JavaScript eksternal di `assets/js/` lolos `node --check`.
- HTML pada halaman Clinical yang diperbarui berhasil ditokenisasi.
- Seluruh tautan relatif dan aset pada empat halaman Clinical yang diperbarui ditemukan di folder proyek.
- Keempat halaman Clinical memiliki DOKI Memory Lab; sembilan unit preklinik memiliki `memory_title` dan `memory_hook`.
- Tautan video/rujukan Bahasa Indonesia yang ditambahkan hadir pada halaman yang sesuai.

## Batas pengujian
Browser headless di lingkungan kerja memblokir akses ke `localhost` dan `file://`, sehingga pemeriksaan visual dan klik interaktif langsung tidak dapat dilakukan dari lingkungan ini. Sebelum publikasi, lakukan smoke test di komputer developer menggunakan GitHub Pages atau VS Code Live Server.

## Checklist smoke test tambahan
- [ ] Buka Preclinical Endocrine dan pindah ke seluruh sembilan unit; pastikan mnemonic muncul di Quick Learn.
- [ ] Buka empat materi Clinical Diabetes; pastikan DOKI Memory Lab tampil dan tidak menutupi isi materi.
- [ ] Buka tautan video Indonesia dan bacaan Kemenkes; pastikan video/halaman sumber masih tersedia.
- [ ] Periksa tampilan memory cards pada layar desktop dan ponsel.
- [ ] Pastikan tautan latihan, recall, bookmark, dan progress masih berfungsi.
