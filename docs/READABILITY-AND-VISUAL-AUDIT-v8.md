# Documeds — Readability & Visual Placement Audit v8

Updated: 3 December 2026

## Tujuan perubahan
Membuat alur belajar lebih nyaman: gambar muncul saat membantu konsep, sedangkan materi utama tetap menjadi fokus. Istilah medis tetap dipakai agar mahasiswa terbiasa, tetapi arti sederhananya diberikan saat pertama kali muncul atau melalui Kamus DOKI.

## Perubahan visual
- Galeri anatomi dasar pada modul Preclinical Endokrin dipindahkan dari tab Materi ke tab Visual Lab.
- Galeri kini berupa accordion tertutup secara default dan bersifat opsional.
- Visual yang benar-benar dibutuhkan untuk memahami subbab tetap ditempatkan dekat penjelasan terkait.
- Tidak ada kewajiban menampilkan gambar pada setiap topik; media dipilih berdasarkan manfaat belajar.

## Perubahan bahasa
- Seluruh 7 halaman Clinical Diabetes diperiksa ulang pada judul, pengantar, ringkasan “Gampangnya dulu”, dan kartu DOKI 6-Lapis.
- Kalimat panjang diubah menjadi langkah/daftar pendek bila lebih mudah dibaca.
- Analogi dibuat konsisten dalam satu topik dan diberi batas agar tidak dianggap sebagai mekanisme biologis literal.
- Istilah formal seperti autoimunitas, resistensi insulin, hiperglikemia, asidosis, UACR, dan eGFR tetap dipertahankan, tetapi diterjemahkan ke bahasa sederhana.
- Setiap halaman Clinical mendapat panduan singkat untuk membaca bagian Deep Learn.
- Preclinical: quick intro, analogi, quick points, mnemonic, dan satu kalimat “DOKI ringkas” untuk seluruh 37 subbab dari 9 unit diperbarui/ditambahkan.

## Perbaikan konsistensi teknis
- `doki-learning-notes.css` sebelumnya belum dimuat pada halaman DM tipe 2, hipoglikemia, DKA/HHS, dan komplikasi kronis. Stylesheet kini dimuat pada seluruh 7 halaman Clinical agar komponen DOKI tampil konsisten.

## Kebijakan penggunaan gambar
- Galeri anatomi dasar adalah tempat pengulangan, bukan banner yang harus dibaca sebelum setiap materi.
- Gambar luar hanya dipakai jika sumber dan lisensinya jelas. Atribusi dan tautan lisensi ditampilkan di bawah gambar.
- Ilustrasi orisinal Documeds diberi label sebagai ilustrasi skematik/orisinal dan menyebutkan sumber dasar konsep.
- Gambar dari materi bimbel yang melarang reproduksi tidak disalin atau diunggah ulang.

## Ruang lingkup audit
Diperiksa: 7 halaman Clinical Diabetes yang tersedia, modul Preclinical Endocrinology (9 unit/37 subbab), komponen galeri Visual Lab, dan konsistensi stylesheet. Audit ini berfokus pada keterbacaan dan penempatan visual; bukan pengganti peer review klinis independen untuk semua dosis, algoritme, atau pertanyaan ujian.

## Pemeriksaan setelah perubahan
- Validasi JSON kurikulum.
- Pemeriksaan sintaks JavaScript.
- Parse seluruh halaman HTML.
- Periksa keberadaan tautan relatif ke CSS, JS, diagram, dan file data.
- Uji interaktif di browser tetap perlu dilakukan sebelum rilis.
