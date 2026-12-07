# Preclinical Endocrine Study Flow — v40

## Tujuan
Memulihkan dan menyempurnakan tampilan compact header Preclinical Endokrin yang pada deployment pengguna muncul tanpa styling: judul dan tautan tampil seperti HTML default, gambar DOKI membesar ke ukuran aslinya, dan konten unit terlihat terdorong jauh ke bawah.

## Akar masalah yang ditangani
- Header v39 bergantung pada `doki-hero-section.css` yang nama filenya sudah digunakan versi sebelumnya. Jika browser/CDN masih menyajikan versi lama, markup `preclinical-compact-*` tidak mendapat aturan CSS baru.
- Ukuran gambar DOKI sebelumnya hanya dijaga oleh stylesheet. Jika stylesheet lama/tidak termuat, browser menampilkan ukuran natural aset maskot.
- Layout halaman Preclinical harus tetap menggunakan pola khusus: navigator unit + area pembelajaran, bukan pola artikel dengan TOC.

## Implementasi
- Menambahkan stylesheet baru dengan nama unik `assets/css/preclinical-study-flow-v40.css?v=40` untuk memaksa cache miss pada GitHub Pages/browser.
- Selector dikunci pada `body.doki-material-page` dan kelas khusus Preclinical; tidak ada reset global, perubahan `body`, atau heading generik.
- Hero memakai gradient mint–sky–lavender, breadcrumb dan badge ringkas, judul lebih padat, tombol emerald, serta strip DOKI putih transparan dengan avatar 42 px.
- Ukuran avatar juga diberi inline guard pada markup (42×42 px) sehingga tidak meledak bila browser sempat memakai stylesheet lama.
- Grid navigator + konten dibuat memenuhi ruang yang tersedia; panel, tombol unit, tab, dan progress diberi warna aksen lembut.
- Pada tablet, daftar unit menjadi rail horizontal di atas konten; pada ponsel, komponen bertumpuk tanpa overflow horizontal.
- Konten, data unit, quiz, recall, glossary, Visual Lab, profil, dan penyimpanan progres tidak diubah.

## Pemeriksaan
- CSS baru berhasil diparse dengan `tinycss2`.
- JavaScript seluruh proyek lolos `node --check`.
- Seluruh JSON berhasil diparse.
- HTML diperiksa untuk ID duplikat.
- Referensi lokal pada halaman Preclinical diperiksa.
- HTTP smoke test untuk halaman dan stylesheet baru dijalankan.
- Screenshot browser end-to-end belum dapat dijalankan secara andal pada lingkungan build; verifikasi akhir tetap dilakukan di GitHub Pages.
