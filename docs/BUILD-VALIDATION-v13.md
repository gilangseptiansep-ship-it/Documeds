# Build Validation — Documeds v13

Tanggal: 3 Desember 2026

## Hasil pemeriksaan statis
- 14 file HTML berhasil diparse.
- 16 file JSON berhasil dibaca.
- 35 file SVG berhasil diparse sebagai XML.
- Seluruh 10 file JavaScript eksternal lolos `node --check`.
- 4 blok JavaScript inline yang ditemukan pada HTML lolos `node --check`.
- Seluruh tautan lokal `src`/`href` yang dapat diverifikasi tersedia; placeholder path pada template reusable dikecualikan.
- Aset JPG baru `assets/images/thyroid/normal-thyroid-servier-cropped.jpg` valid (539 × 342 px, JPEG, 15.829 byte).
- Dua referensi gambar normal tiroid pada halaman Preclinical sudah memakai aset lokal.
- `.nojekyll` tetap tersedia di root.

## Perubahan media
- Gambar tiroid normal ditempatkan hanya di Visual Lab yang bersifat opsional, bukan di alur baca utama.
- Atribusi Servier Medical Art dan tautan lisensi CC BY 4.0 disertakan; gambar dinyatakan sebagai versi crop.
- Dua gambar pengguna lainnya belum dipublikasikan karena sumber dan lisensinya belum terkonfirmasi.

## Checklist manual setelah deploy
1. Buka Preclinical Endocrinology → Visual Lab.
2. Buka accordion “Lihat galeri organ endokrin (opsional)”.
3. Pastikan gambar tiroid normal tampil di kartu Tiroid dan pembanding “Normal”.
4. Pastikan materi utama tetap menjadi fokus dan gambar hanya terlihat setelah Visual Lab dibuka.
5. Periksa halaman pada lebar ponsel 390 px dan desktop.
6. Pastikan tombol kembali, Quick Learn/Deep Learn, Quiz, Recall, dan Glossary tetap berjalan.

Catatan: pemeriksaan ini statis; belum menggantikan uji browser langsung maupun review klinis.
