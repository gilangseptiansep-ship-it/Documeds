# DOCUMEDS Visual Learning — Author Guide

## Komponen yang tersedia
- `.dm-media-figure` + `[data-dm-image-open]`: gambar tampil langsung dan bisa diperbesar.
- `.dm-video-embed[data-youtube-url]`: YouTube privacy-enhanced embed; player dimuat setelah tombol Play.
- `[data-dm-hotspot-group]` + `[data-dm-hotspot]`: SVG dengan titik interaktif yang mengisi panel detail.
- `.dm-source-note`: panel atribusi, tautan sumber, dan lisensi.

## Menambahkan gambar
1. Simpan gambar yang hak penggunaannya sudah diperiksa di `assets/images/[kategori]/`.
2. Gunakan format WebP/JPEG/PNG sesuai kebutuhan; kompres tanpa menghilangkan detail diagnostik.
3. Isi `alt` dengan deskripsi akurat, bukan kata kunci.
4. Tambahkan caption, pembuat, sumber, lisensi, dan apakah gambar diubah.
5. Untuk foto histologi/radiologi, jangan membuat label struktur yang belum diverifikasi.

Contoh:
```html
<figure class="dm-media-figure">
  <button class="dm-image-trigger" type="button" data-dm-image-open data-title="Judul gambar">
    <img src="../../assets/images/anatomy/thyroid.webp" alt="Kelenjar tiroid tampak anterior" loading="lazy" decoding="async">
    <span class="dm-zoom-hint">Klik untuk perbesar ⤢</span>
  </button>
  <figcaption>Keterangan gambar.</figcaption>
  <details class="dm-source-note"><summary>Sumber & lisensi</summary>
    <p>Pembuat · tautan sumber · lisensi · perubahan.</p>
  </details>
</figure>
```

## Menambahkan video
```html
<div class="dm-video-embed"
     data-youtube-url="https://www.youtube.com/watch?v=VIDEO_ID"
     data-title="Judul video"
     data-creator="Nama kanal"
     data-source-url="https://www.youtube.com/watch?v=VIDEO_ID"></div>
```
Komponen hanya menerima URL YouTube/youtu.be yang valid. Ia tidak membuat autoplay dan tidak memuat iframe sampai pengguna menekan Play. Pastikan video dapat di-embed dan relevan.

## Interactive diagram
Gunakan SVG inline (bukan `<img src="...svg">`) agar node dapat difokuskan dan diklik. Lihat `pages/visual-learning.html` untuk contoh `data-dm-hotspot`, `data-title`, `data-description`, dan panel `data-dm-detail`.

## Menyertakan komponen di halaman materi
Tambahkan di `<head>`:
```html
<link rel="stylesheet" href="../../assets/css/media-center.css">
```
Tambahkan sebelum `</body>`:
```html
<script src="../../assets/js/media-center.js" defer></script>
```
Pastikan path relatif sesuai kedalaman folder halaman.

## Catatan
Media Center v1 menyediakan komponen tampilan. Belum ada admin upload/CMS; penambahan media dilakukan melalui file repository. Media eksternal bergantung pada ketersediaan host sumber.
