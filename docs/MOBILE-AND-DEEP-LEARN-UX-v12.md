# Mobile & Deep Learn UX — v12

## Perbaikan mobile
- Layout grid dipaksa memiliki kolom yang dapat menyusut (`minmax(0, 1fr)`) pada layar sempit.
- Flex/grid children memiliki `min-width: 0`; gambar dibatasi lebar kontainer.
- Header materi tidak sticky pada ponsel agar tidak menghabiskan area baca.
- Daftar isi menjadi strip horizontal yang dapat digeser; tabel lebar tetap scroll di dalam `.table-wrap`, bukan melebarkan seluruh halaman.
- `overflow-x: clip` menjadi perlindungan tambahan; perbaikan utama tetap pada ukuran minimum komponen.

## DOKI Memory Lab
Ketujuh halaman Clinical Diabetes sudah memiliki bagian DOKI 6-Lapis dengan INTI, BAYANGKAN, ALUR CERITA, JANGAN KETUKER, CLUE KASUS, dan INGAT 10 DETIK. v12 memberi label dan gaya yang konsisten; tidak membuat salinan Memory Lab tambahan agar halaman tidak semakin panjang.

## Deep Learn per subbab
- Quick Learn tetap terbuka sebagai ringkasan awal.
- Subbab Deep Learn menggunakan elemen HTML `<details>` sehingga pengguna bisa membuka topik yang sedang dibutuhkan saja.
- Tombol Buka Semua/Tutup Semua tersedia.
- Klik tautan internal/daftar isi ke subbab akan membuka disclosure tujuan secara otomatis.

## Media eksternal dan fallback
- Gambar pihak ketiga tetap ditampilkan dari URL sumber pemilik; atribusi dan lisensi tidak dihapus.
- Jika host gambar tidak dapat dijangkau, `media-fallback.js` mengganti tampilan dengan ilustrasi lokal orisinal Documeds dan menampilkan keterangan fallback.
- Ini bukan rehosting gambar pihak ketiga. Untuk membuat gambar pihak ketiga tersedia offline secara penuh, file asli perlu diunduh dari sumbernya dengan kepatuhan lisensi; lingkungan build ini tidak dapat mengakses host sumber.

## Checklist uji manual setelah deployment
1. Uji halaman DM1, DM2, MODY/LADA, DMG, hipoglikemia, DKA/HHS, dan komplikasi kronis pada lebar 390 px.
2. Pastikan tidak ada scroll horizontal pada halaman; tabel boleh memiliki scroll internal.
3. Buka tab Deep Learn, expand satu subbab, lalu gunakan Buka Semua/Tutup Semua.
4. Klik item daftar isi; pastikan subbab terkait terbuka.
5. Uji dengan koneksi internet dimatikan atau blokir host gambar; fallback lokal seharusnya muncul.
6. Pastikan sumber dan lisensi asli tetap dapat dibuka.
