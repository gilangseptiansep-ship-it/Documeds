# Documeds v17 — Build Validation

## Perubahan
- Menyeragamkan judul accordion Deep Learn pada halaman Clinical; label “Buka/Baca” yang menempel pada judul dihapus.
- Menghapus tombol buka/tutup ganda pada halaman Hipertiroidisme.
- Menambahkan kartu orientasi visual pada Deep Learn Hipertiroidisme dan Hipotiroidisme.
- Menempatkan ilustrasi dampak hipotiroidisme dan koma miksedema langsung di subbab yang sesuai.
- Mengganti tautan pencarian YouTube generik pada halaman Hipotiroidisme dengan dua video Bahasa Indonesia yang dikurasi dan memakai pemutar click-to-load.
- Menambahkan video terkurasi pada halaman Hipertiroidisme dengan pemutar click-to-load.
- Memperbaiki tautan daftar isi Quick Learn Hipotiroidisme dan tautan brand ke bagian Beranda.

## Pemeriksaan statis
- 15 halaman HTML aktif diparse; template HTML dengan placeholder aset dikecualikan.
- 20 file JSON valid.
- 45 file SVG valid sebagai XML.
- 10 file JavaScript eksternal dan seluruh blok script inline pada HTML aktif lolos `node --check`.
- Semua target tautan lokal, anchor internal, dan ID HTML pada halaman aktif diperiksa; tidak ditemukan target lokal rusak atau ID duplikat.
- Kedua halaman tiroid memiliki struktur accordion konsisten, kartu visual, dan 2 embed video dengan ID YouTube valid.

## Batasan pengujian
- Browser otomatis di lingkungan pengerjaan diblokir oleh kebijakan runtime untuk `localhost` dan `file://`; karena itu tampilan interaktif belum dapat dikonfirmasi melalui browser di sini.
- Setelah GitHub Pages selesai deploy, periksa secara manual pada desktop dan HP 390 px: judul accordion, tombol buka/tutup semua, navigasi daftar isi, gambar, dan tombol Play video.
- Pemutar YouTube hanya dimuat setelah tombol Play ditekan; pemutaran bergantung pada ketersediaan YouTube dan izin embed video.
- Screenshot ketiga yang dikirim hanya potongan footer, sehingga tidak cukup untuk menilai apakah bagian utama halaman kosong.
- Materi tetap bersifat edukasi dan memerlukan review independen klinisi sebelum dipakai sebagai protokol klinis.
