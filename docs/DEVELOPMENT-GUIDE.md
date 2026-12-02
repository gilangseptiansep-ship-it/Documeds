# Panduan Pengembangan Documeds

Dokumen ini menjadi titik awal saat menambah fitur atau materi. Tujuannya menjaga struktur tetap mudah dipahami dan mengurangi risiko merusak fitur yang sudah berjalan.

## 1. Prinsip kerja

1. Ubah satu bagian dalam satu waktu.
2. Hindari mengganti nama folder atau berkas data tanpa memperbarui seluruh rujukannya.
3. Pertahankan tampilan dan pola komponen yang sudah ada kecuali ada alasan UX yang jelas.
4. Pisahkan konten medis dari kode aplikasi bila struktur data saat ini sudah mendukungnya.
5. Catat perubahan besar di dokumentasi terkait.
6. Periksa tampilan desktop dan layar kecil setelah perubahan.

## 2. Titik masuk aplikasi

- `index.html`: kerangka dashboard, navigasi, panel, dan iframe Exam Center.
- `assets/js/dashboard.js`: logika dashboard, katalog topik, rute artikel, planner, dan interaksi utama.
- `assets/js/home-engage.js`: lapisan tambahan untuk sapaan berdasarkan waktu, penyimpanan materi terakhir, dan efek streak. File ini tidak mengambil alih navigasi utama atau handler hamburger.
- `assets/css/dashboard-v2.css`: penyegaran visual yang hanya dipakai dashboard utama.
- `assets/js/exam-embed-resize.js`: komunikasi tinggi iframe Exam Center ke dashboard.
- `pages/exam-center.html`: antarmuka latihan soal dan recall.
- `pages/visual-learning.html`: galeri visual.

Jangan membuat salinan lain dari kode dashboard. Logika inti dan navigasi tetap berada di `assets/js/dashboard.js`; efek pendukung dashboard yang terpisah boleh diletakkan di `assets/js/home-engage.js` selama tidak mendaftarkan ulang handler yang sudah dimiliki dashboard.

## 3. Menambahkan materi

Sebelum membuat halaman baru:

1. Tentukan jalur materi: `preclinical` atau `clinical`.
2. Buat halaman dari pola yang paling sesuai di `materials/_template/` dan halaman sejenis yang sudah ada.
3. Tambahkan rute ke `articleRoutes` di `assets/js/dashboard.js` agar topik dari katalog dapat dibuka.
4. Perbarui `data/content-map.json` jika topik tersebut menjadi bagian dari peta konten yang digunakan proyek.
5. Periksa semua tautan relatif gambar, stylesheet, JavaScript, dan tautan antarhalaman.
6. Beri label status yang jujur, misalnya `pilot`, `draft`, atau `reviewed`, sesuai standar proyek.

Jangan menandai konten sebagai lengkap atau tervalidasi hanya karena halaman sudah tampil.

## 4. Menambahkan soal atau recall cards

- Ikuti struktur data yang ada di `data/endocrine-quiz.json`, `data/endocrine-recall.json`, dan template di `data/exams/`.
- Gunakan ID yang unik dan stabil.
- Pastikan kunci jawaban, alasan tiap opsi, topik, dan rujukan sesuai.
- Soal klinis harus ditinjau oleh manusia yang kompeten sebelum diberi status siap digunakan.
- Hindari menyalin soal berhak cipta dari bank soal atau lembaga bimbingan belajar. Buat soal orisinal berdasarkan capaian pembelajaran dan sumber yang sah.

## 5. Pengujian sebelum mengunggah

Minimal lakukan pemeriksaan berikut:

- Buka dashboard dan navigasikan semua menu utama.
- Buka Clinical Library dan Preclinical Library.
- Jalankan satu sesi quiz dan satu sesi recall.
- Uji halaman di layar desktop dan ponsel.
- Pastikan file JSON valid dan tidak ada rute lokal yang putus.
- Periksa console browser untuk error JavaScript.
- Jalankan pemeriksaan sintaks JavaScript dengan `node --check` untuk setiap berkas JavaScript yang diubah.

Jalankan aplikasi melalui server lokal, bukan `file://`, karena Exam Center menggunakan `fetch` untuk memuat JSON.

## 6. Penyimpanan progres

Progres dashboard dan beberapa fitur latihan disimpan di `localStorage`. Perubahan nama key atau struktur data dapat menyebabkan progres lama tidak terbaca. Jika format penyimpanan perlu diubah, buat strategi migrasi dan uji dengan data browser yang sudah tersimpan.
