# DocuMeds v28 — Build Validation

Tanggal: 7 Desember 2026

## Cakupan perubahan
- Struktur dashboard diselaraskan dengan kode UI referensi pengguna (sidebar fixed 256 px, grup navigasi, topbar pencarian/tanggal/notifikasi/profil, hero dan kartu statistik).
- Shared UI shell dipasang pada halaman Drug & Dose Lab, Exam Center, Visual Learning, serta 13 halaman materi/template.
- Mode embed Exam Center tidak menambahkan sidebar kedua dan menyembunyikan header internal saat ditampilkan di Recall Cards/Quiz Arena.
- Emote/mood DOKI dan teks motivasi dipertahankan.

## Pemeriksaan otomatis
- 17 dokumen HTML aktif diperiksa: tidak ditemukan ID duplikat atau referensi lokal CSS/JS yang hilang.
- 21 file JSON berhasil diparse.
- Seluruh JavaScript di `assets/js/` dan file script root lulus `node --check`.
- Seluruh referensi `getElementById()` pada script utama ditemukan di DOM `index.html`.
- 16 halaman eksternal menggunakan stylesheet dan script shared shell; halaman Exam Center mendeteksi `?embed=1` dan tidak membuat shell ganda.
- 18 aset pada `assets/doki/` tidak diubah; seluruh folder data dan bank soal tetap dipertahankan.

## Batasan verifikasi
Browser headless tidak dapat mengakses server lokal pada lingkungan eksekusi (akses localhost/file diblokir oleh kebijakan lingkungan). Karena itu screenshot dan uji visual real-browser tidak diklaim lulus. Setelah ZIP diunggah ke GitHub Pages, periksa sidebar desktop, hamburger mobile, pencarian, navigasi ke halaman materi, serta tampilan embed Quiz/Recall.
