# DocuMeds — Responsive Layout Audit v34

Tanggal: 7 Desember 2026  
Basis: DocuMeds v33  
Cakupan: Dashboard, Clinical Library, Preclinical Library, materi klinis, materi preklinis, Mind Map si DOKI, Katalog Obat, Exam Center, Visual Learning, dan template materi.

## Temuan dan perbaikan

1. **Breakpoint sidebar tidak seragam.** Dashboard dan halaman modul sebelumnya baru menyembunyikan sidebar pada lebar yang lebih kecil, sehingga area baca tablet masih terjepit. v34 menyamakan breakpoint navigasi menjadi 1100 px, menambahkan overlay, dan mendukung penutupan dengan klik di luar atau tombol Escape.
2. **Mind Map Library tidak memakai shell navigasi bersama.** Halaman katalog Mind Map sebelumnya tidak memuat `reference-shell.js`; sekarang sidebar dan topbar konsisten dengan modul lain.
3. **Progress bar materi bergeser.** Elemen progress membaca menambahkan offset sidebar meskipun shell sudah menggeser area konten. Offset ganda dihapus dan lebarnya mengikuti area konten.
4. **Layout materi terlalu sempit pada tablet.** Grid konten dan daftar isi dua kolom ditumpuk sebelum ruang baca terlalu kecil. Daftar isi/navigasi unit menjadi strip horizontal yang dapat digulir.
5. **Iframe Recall/Quiz menyisakan ruang kosong.** Tinggi minimum iframe dan batas resize dibuat lebih rendah sehingga kontainer dapat mengecil mengikuti tinggi konten yang dilaporkan halaman anak.
6. **Panel Katalog Obat terlalu tinggi.** `min-height` detail panel dikurangi dan sticky panel diberi jarak dari topbar.
7. **Grid, gambar, tabel, dan form di layar kecil.** Ditambahkan `min-width:0`, pembatas lebar media, pembungkus tabel horizontal, grid adaptif, dan gutter responsif.
8. **Template materi belum mewarisi audit bersama.** Template dan demo visual juga memuat stylesheet layout audit agar halaman berikutnya tidak mengulang masalah yang sama.

## Batasan pengujian

Perubahan ini adalah lapisan tata letak/responsif. Isi klinis, data belajar, bank soal, Mind Map si DOKI, aset DOKI, dan visual DMG serta MODY/LADA tidak dihapus atau diganti.

Browser Chromium pada lingkungan build mengembalikan `ERR_BLOCKED_BY_ADMINISTRATOR`, sehingga uji visual end-to-end pada viewport desktop/tablet/ponsel tidak dapat diselesaikan di lingkungan ini. Verifikasi yang bisa dijalankan: parsing HTML/ID, referensi lokal, CSS, JavaScript, JSON, pemuatan halaman melalui HTTP lokal, serta pemeriksaan keberadaan visual DMG dan MODY/LADA di materi Clinical lengkap.
