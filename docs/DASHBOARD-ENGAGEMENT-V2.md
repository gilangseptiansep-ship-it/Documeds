# Dashboard Engagement v2

Tanggal: 3 Desember 2026

## Tujuan

Menggabungkan usulan penyegaran dashboard dengan struktur Documeds yang sudah berjalan tanpa mengganti logika inti. Pembaruan ini menambah rasa hangat dan membantu pengguna melanjutkan sesi belajar, tetapi tidak mengubah katalog, planner, quiz, recall, penyimpanan progres utama, atau sistem navigasi yang sudah ada.

## Yang berubah

- `assets/css/dashboard-v2.css`: lapisan visual untuk hero, kartu DOKI, statistik, tombol, kartu, progress, dan kartu lanjutan. CSS ini dimuat hanya oleh `index.html`; halaman materi tidak ikut berubah.
- `assets/js/home-engage.js`: sapaan pagi/siang/sore/malam berdasarkan jam lokal perangkat; menyimpan artikel terakhir yang dibuka; menampilkan kartu “Lanjutkan belajar terakhirmu” saat kembali ke Beranda; serta confetti kecil ketika angka streak naik.
- `index.html`: memuat kedua aset tambahan di atas.

## Integrasi yang sengaja tidak diduplikasi

- Handler hamburger/sidebar sudah terdaftar di `assets/js/dashboard.js`, jadi `home-engage.js` tidak mendaftarkan handler kedua. Ini menghindari tombol yang membuka lalu langsung menutup sidebar.
- Navigasi `data-page` dan `data-go` tetap diurus `dashboard.js`. `home-engage.js` hanya memperbarui kartu Lanjutkan setelah perubahan halaman selesai.
- Streak tetap dihitung dan disimpan oleh dashboard yang sudah ada. `home-engage.js` hanya mengamati perubahan tampilan angka streak.

## Privasi dan batas fitur

- Data materi terakhir disimpan di `localStorage` browser dengan key `documeds.v1.lastMaterial`; tidak dikirim ke server.
- Informasi ini hanya tersedia di browser/perangkat yang sama. Menghapus data situs/browser dapat menghapusnya.
- Tautan yang disimpan harus berasal dari situs yang sama dan berada di bawah folder `materials/`.
- Confetti tidak ditampilkan jika perangkat menggunakan `prefers-reduced-motion: reduce`.
- Tidak ada library eksternal, akun baru, API, atau biaya hosting tambahan untuk fitur ini.

## Pemeriksaan

- Periksa `index.html` memuat CSS setelah style inline dan JS setelah `dashboard.js`.
- Jalankan `node --check assets/js/home-engage.js` dan `node --check assets/js/dashboard.js`.
- Uji klik topik dari Clinical/Preclinical Library, kembali ke Beranda, lalu pastikan kartu Lanjutkan muncul dan tautannya benar.
- Tandai satu topik sebagai selesai dan pastikan sidebar/hamburger tetap berfungsi satu kali, bukan toggle ganda.
- Uji di desktop dan ponsel. Uji dengan reduced motion aktif untuk memastikan confetti dimatikan.
