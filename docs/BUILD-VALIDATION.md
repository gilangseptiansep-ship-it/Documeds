# Build Validation — Documeds Cleanup

Tanggal pemeriksaan: 2 Desember 2026

## Perubahan pada pembaruan ini

- Kode dashboard dipindahkan dari skrip inline `index.html` ke `assets/js/dashboard.js`.
- Pengatur tinggi iframe Exam Center dipindahkan ke `assets/js/exam-embed-resize.js`.
- `index.html` memanggil kedua file JavaScript eksternal secara berurutan dengan `defer`.
- Rute katalog untuk DM tipe 2 diarahkan ke `materials/clinical/diabetes-melitus-tipe-2.html`.
- Halaman DM2 lama dipertahankan sebagai pengalihan ke halaman Clinical.
- README dan panduan pengembangan diperbarui.

## Pemeriksaan yang dilakukan

- Semua berkas JavaScript di `assets/js/` lolos `node --check`.
- Seluruh 10 berkas JSON dapat diparse.
- Semua referensi lokal HTML diperiksa. Satu referensi yang tidak ada berada pada gambar placeholder di `materials/_template/material-template.html` dan memang harus diganti saat template digunakan.
- File dashboard hasil ekstraksi berasal dari skrip inline yang sudah ada; perubahan logika aplikasi dibatasi pada rute DM2.
- Bank soal dan recall dihitung ulang dari berkas JSON: 100 soal preklinik Endokrin, 10 soal klinis DM2, 100 recall preklinik, dan 12 recall klinis.
- Try Out UKMPPD memiliki 10 slot rencana dengan 0 soal disetujui; paket tidak boleh dianggap siap digunakan.

## Batas pemeriksaan

Browser headless di lingkungan kerja ini memblokir akses ke alamat lokal `file://` dan `localhost`, sehingga uji klik interaktif end-to-end tidak dapat diselesaikan di sini. Karena itu, lakukan smoke test manual setelah mengunduh ZIP: jalankan melalui Live Server atau `python -m http.server 8000`, buka dashboard, Exam Center, Visual Learning, dan halaman materi.

## Checklist smoke test manual

- [ ] Dashboard tampil dan DOKI muncul.
- [ ] Menu Clinical Library dan Preclinical Library dapat dibuka.
- [ ] Topik Diabetes Melitus Tipe 2 membuka halaman Clinical yang benar.
- [ ] Alamat DM2 lama mengalihkan ke halaman Clinical.
- [ ] Exam Center dapat memuat seluruh berkas JSON.
- [ ] Satu sesi quiz dapat dimulai dan diselesaikan.
- [ ] Satu kartu recall dapat dibuka dan dinilai.
- [ ] Visual Learning dapat dibuka dan navigasi kembali berfungsi.
- [ ] Tidak ada error baru di Console browser.
