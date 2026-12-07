# DocuMeds v37 — Inline Terms, Shared Profile, and Visual Learning

Tanggal: 8 Desember 2026

## 1. Popup istilah langsung di materi

- Menambahkan `assets/js/inline-term-popups.js` dan `assets/css/inline-term-popups.css`.
- Istilah medis yang tersedia pada kamus topik dapat diketuk untuk membuka dialog singkat berisi definisi dan penjelasan dengan bahasa sederhana.
- Popup tetap berada di halaman yang sama; pengguna tidak diarahkan ke halaman Glosarium dan tidak kehilangan posisi baca.
- Istilah otomatis ditandai pada teks materi yang relevan (maksimal 30 istilah pertama per kontainer untuk mengurangi kepadatan). Elemen `data-term` yang telah digunakan di materi tetap membuka popup dengan penjelasan kontekstual.
- Mendukung istilah Clinical sesuai `data-topic-id` dan istilah Preclinical sesuai kamus Endokrin. Kamus Preclinical diterapkan ulang setiap kali isi unit berubah.
- Mendukung konten yang muncul dinamis pada Quick View Mind Map, Exam Center, Recall, dan profil obat.
- Memperluas kamus Clinical dari 74 menjadi 88 entri, termasuk istilah DMG (plasenta, hPL, resistensi insulin, postpartum, hipoglikemia neonatal, preeklampsia, TTGO) dan MODY/LADA (monogenik, autosomal dominan, HNF1A-MODY, HNF4A-MODY, GCK-MODY, autoimunitas, sekresi insulin).

## 2. Sinkronisasi nama profil

- Menambahkan `assets/js/profile-sync.js` sebagai helper terpusat untuk nama profil.
- Dashboard dan modul mandiri membaca/menulis key kanonis `documeds.v1.name`, sesuai format penyimpanan yang telah digunakan dashboard.
- Mendukung pembacaan data string JSON, string lama, serta migrasi dari beberapa key profil lama.
- Nama yang diperbarui melalui Dashboard disebarkan ke komponen profil di halaman shell dalam tab yang sama. Perubahan dari tab lain dibaca melalui event `storage`.
- Saat belum ada nama tersimpan, helper menampilkan fallback `Future Doctor` tanpa menyimpan nilai default ke localStorage.
- Cakupan sinkronisasi: halaman dengan origin yang sama pada browser yang sama. Ini bukan sinkronisasi akun/cloud lintas perangkat.

## 3. Visual Learning

- Menyusun ulang `pages/visual-learning.html` menjadi galeri yang lebih terarah dengan hero ringkas, filter kategori, pencarian, kartu anatomi/histologi, diagram interaktif sumbu HPT, dan tujuh visual Diabetes.
- Setiap visual memiliki caption singkat dan jalur ke materi Clinical/Preclinical yang sesuai.
- Klik gambar membuka tampilan besar melalui media viewer yang sudah digunakan DocuMeds.
- Tidak menampilkan daftar video atau banyak tautan video. Tautan sumber/lisensi gambar anatomi tetap tersedia di bagian detail sumber karena diperlukan untuk atribusi.
- Mempertahankan infografis DM Gestasional dan MODY/LADA di halaman materi Clinical lengkap, selain kemunculannya pada Visual Learning.

## 4. Berkas baru/utama

- `assets/js/inline-term-popups.js`
- `assets/css/inline-term-popups.css`
- `assets/js/profile-sync.js`
- `docs/PROFILE-TERMS-VISUAL-REVISION-v37.md`

## 5. Validasi

- 24 file JavaScript eksternal: lolos `node --check`.
- 7 blok JavaScript inline HTML: lolos `node --check`.
- 26 file JSON: valid.
- 21 stylesheet CSS: lolos parsing.
- 23 halaman HTML: tidak ditemukan ID duplikat atau referensi lokal yang hilang.
- 18 halaman `reference-shell`: masing-masing memuat tepat satu `profile-sync.js`, satu `inline-term-popups.js`, dan stylesheet popup.
- 19 halaman memuat helper profile sync (termasuk Dashboard).
- 9 kartu visual pada Visual Learning; tidak ada tautan YouTube/YouTube short-link dalam halaman.
- Infografis DMG dan MODY/LADA diperiksa berada langsung di materi Clinical lengkap dan halaman terkait memuat popup istilah.
- Smoke test helper profil: pembacaan nilai kanonis, pembaruan nama pada slot Dashboard/shell, fallback non-destruktif, dan migrasi key lama berhasil.
- Smoke test HTTP lokal untuk halaman, helper, stylesheet, kamus, dan dua aset DMG/MODY/LADA mengembalikan HTTP 200.

## 6. Batas pengujian

Chromium pada lingkungan build tidak berjalan stabil, sehingga pengujian visual dan interaksi end-to-end lintas browser belum dapat diselesaikan. Perlu uji langsung setelah proyek dipasang di GitHub Pages pada ukuran laptop, tablet, dan HP. Sinkronisasi profil memakai penyimpanan browser same-origin; tidak menyediakan login atau cloud sync.
