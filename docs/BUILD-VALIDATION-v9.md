# Build Validation — Documeds v9

Tanggal: 3 Desember 2026

## Perubahan yang diperiksa
- `index.html` memuat `assets/css/dashboard-v2.css` setelah style inline.
- `index.html` memuat `assets/js/home-engage.js` setelah `assets/js/dashboard.js` dan sebelum `assets/js/exam-embed-resize.js`.
- Handler hamburger/sidebar tetap hanya dimiliki `dashboard.js`; tidak ada handler toggle kedua di `home-engage.js`.
- Kartu “Lanjutkan belajar terakhirmu” hanya menyimpan tautan same-origin di dalam folder `materials/`.
- Sapaan berdasarkan waktu menggunakan jam lokal perangkat.
- Confetti streak hanya aktif saat angka streak bertambah dan menghormati `prefers-reduced-motion`.

## Pemeriksaan statis
- 16 file JSON berhasil diparse.
- 17 file HTML berhasil diparse.
- 30 file SVG berhasil diparse sebagai XML.
- 5 file CSS berhasil diparse.
- 8 file JavaScript di `assets/js/` lolos `node --check`.
- Target tautan lokal pada halaman aktif ditemukan; satu path placeholder di template (`[NAMA-FILE].webp`) sengaja tidak dihitung sebagai aset aktif.
- Aset CSS/JS dashboard baru terdaftar tepat satu kali dan urutan pemuatan skrip benar.

## Pengujian manual yang masih diperlukan
1. Buka Beranda di desktop dan ponsel.
2. Buka salah satu artikel melalui Clinical/Preclinical Library, lalu kembali ke Beranda. Kartu “Lanjutkan belajar terakhirmu” harus muncul dan membuka artikel yang sama.
3. Pastikan tombol hamburger tetap membuka dan menutup sidebar satu kali.
4. Tandai satu topik selesai dan pastikan streak serta perayaan kecil berjalan tanpa mengganggu halaman.
5. Uji dengan pengaturan reduced motion aktif.
6. Periksa Console browser untuk error, lalu pastikan GitHub Pages berhasil deploy.

## Batas pemeriksaan
Pemeriksaan browser interaktif belum diselesaikan di lingkungan pembuatan paket. Validasi di atas bersifat statis; tampilan dan interaksi harus dikonfirmasi setelah ZIP dipasang dan dipublikasikan ke GitHub Pages.
