# DocuMeds v36 — Audit ruang kosong dan grid konten

Tanggal: 7 Desember 2026  
Basis proyek: DocuMeds v35

## Gejala yang terlihat pada screenshot

1. Bagian **Visual & Video Pendamping** menampilkan satu kartu pada setengah lebar panel, sedangkan setengah lainnya kosong.
2. Kartu **Video Pendamping** juga hanya menempati kolom kiri meskipun tidak ada kartu kedua.
3. Daftar istilah anatomi (misalnya `Hypothalamus`) menampilkan kolom definisi yang terlalu sempit sehingga kalimat patah hampir per kata.

## Akar masalah

- `.dm-media-grid` dan `.dm-curated-video-list` menggunakan `grid-template-columns: repeat(2, minmax(0, 1fr))`. Ketika satu subbab hanya memiliki satu visual atau satu video, kolom kedua tetap dibuat dan tidak terpakai.
- `.dm-video-demo` juga memakai rasio kolom tetap `1.15fr .85fr`, sehingga layout serupa dapat muncul pada galeri yang hanya memiliki satu panel.
- `.dm-image-legend li` memaksakan dua kolom pada setiap lebar kartu. Di dalam kartu yang menyempit akibat grid induk, lebar deskripsi turun terlalu kecil.
- Renderer `renderInlineMedia()` memakai pemeriksaan truthy terhadap array (`visuals?`/`videos?`). Array kosong tetap truthy di JavaScript, sehingga markup dapat menghasilkan grid kosong ketika hanya satu jenis media yang tersedia.
- CSS visual yang sama digunakan pada halaman Preclinical dan beberapa halaman Clinical; bug yang satu ini dapat terulang di banyak unit.

## Perbaikan v36

- Menambahkan `assets/css/content-fit-v36.css` setelah stylesheet audit responsif pada halaman aktif.
- Mengubah grid media/video menjadi `auto-fit` dengan batas lebar kartu minimum yang aman. Satu kartu mengisi lebar panel; beberapa kartu tetap tersusun berdampingan ketika tersedia ruang.
- Menambahkan kelas `is-single` dan jumlah item pada markup hasil render untuk memaksa satu kartu mengisi satu baris.
- Renderer sekarang hanya menghasilkan pembungkus grid jika array visual/video memang berisi item.
- Daftar istilah memakai dua kolom hanya ketika kontainer cukup lebar. Dengan container query, label dan definisi beralih menjadi susunan vertikal saat kartu sempit.
- Menambahkan pengaman `:has(> :only-child)` pada beberapa grid kartu lintas modul, supaya satu item yang tersisa tidak dibiarkan menempati sebagian baris.
- Memastikan halaman Visual Learning memuat stylesheet komponen media yang sama dengan halaman materi.

## Bagian yang mendapat aturan content-fit

- Materi Preclinical Endokrin dan materi Clinical yang memakai visual pendamping.
- Visual Learning Center.
- Galeri organ, perbandingan tiroid, indeks visual, dan daftar video.
- Grid kartu generik yang digunakan pada Dashboard, Clinical/Preclinical, Mind Map, Katalog Obat, dan Exam Center.
- Daftar istilah/legend dan glossary.

## Yang tidak diubah

- Data kurikulum, bank soal, recall, profil obat, dan peta Mind Map.
- File emote, ekspresi, animasi, atau pesan penyemangat DOKI.
- Isi klinis atau dosis obat.
- Struktur navigasi dan progres belajar.

## Batas pengujian

Chromium headless di lingkungan build menggantung pada startup/render dan tidak menghasilkan screenshot. Karena itu, validasi visual akhir tetap perlu dilakukan melalui browser pengguna setelah deployment. Pemeriksaan statis, parser CSS/HTML, referensi lokal, JavaScript, JSON, serta smoke test HTTP berhasil.
