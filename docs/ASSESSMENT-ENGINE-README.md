# DOCUMEDS Assessment Engine v1 — Overlay Package

Paket ini menambahkan Exam Center ke repository Documeds yang sudah memiliki Endocrine Curriculum v2. Paket dibuat sebagai **overlay**: tidak perlu mengganti seluruh repository.

## Apa yang ditambahkan
- `pages/exam-center.html`: Quiz Arena dengan ujian bebas, Ujian Blok preklinik, 10 slot TO UKMPPD, Recall Center dengan jadwal pengulangan sederhana, hasil dan analisis topik.
- `data/endocrine-quiz.json`: bank preklinik Endokrin diperluas menjadi 100 soal (82 lama + 18 tambahan).
- `data/endocrine-recall.json`: kartu preklinik Endokrin diperluas menjadi 100 kartu (82 lama + 18 tambahan).
- `data/exams/clinical-dm2-questions.json`: 10 soal klinis DM2 (5 dari artikel yang sudah ada + 5 tambahan).
- `data/exams/recall-bank.json`: 100 kartu recall preklinik + 12 kartu recall klinis DM2.
- `data/exams/ukmppd-to-series.json`: 10 slot TO, target 150 soal unik per paket.
- `data/exams/question-template.json`: format standar untuk penulis soal.
- `data/exams/question-bank-meta.json`: ringkasan sumber dan jumlah bank pilot.
- `docs/QUESTION-AUTHORING-AND-REVIEW.md`: pedoman penulisan dan review soal.

## Cara memasang (GitHub Desktop)
1. Buat backup `index.html` di luar folder repository.
2. Ekstrak ZIP ke folder sementara.
3. Salin `index.html` baru ke root repository dan replace versi lama.
4. Gabungkan folder `pages/` dan `data/` dari paket ini ke root repository. Pilih merge folder, jangan menghapus folder atau aset yang sudah ada.
5. Buka GitHub Desktop → Changes, periksa daftar file, lalu commit dan push.
6. Setelah Pages selesai deploy, buka `https://USERNAME.github.io/Documeds/pages/exam-center.html` atau klik menu Exam Center di sidebar.

## Fitur yang tersedia
### Quiz Arena / ujian bebas
- Filter jalur Preclinical, Clinical, atau campuran.
- Filter unit dan subbab untuk bank Preclinical Endokrin, atau subtopik klinis (Diagnosis, Tatalaksana, Monitoring, dan lainnya) untuk bank DM2.
- Filter kesulitan: dasar, pemahaman, penerapan, analisis.
- Pilihan jumlah soal 5, 10, 20, 50, atau semua tersedia. Sistem membatasi jumlah ke bank yang benar-benar tersedia dan tidak mengulang soal dalam satu sesi.
- Mode pembahasan langsung per soal atau setelah seluruh ujian.
- Navigasi nomor soal, tanda ragu-ragu, timer opsional, hasil dan review semua opsi.

### Ujian Blok
- Mode khusus Preclinical Endokrin yang tersedia saat ini.
- Analisis performa per unit/subbab dan rekomendasi tautan materi.
- Blok lain akan ditambahkan setelah kurikulum dan bank soalnya tersedia.

### 10 TO UKMPPD
- Sepuluh slot ditampilkan, masing-masing target 150 soal unik (1.500 soal total). Durasi dan distribusi blueprint belum dikunci sampai format resmi terbaru diverifikasi.
- Semua slot masih berstatus dalam penyusunan dan tidak dapat dimulai. Ini disengaja: bank klinis saat ini hanya berisi 10 soal DM2, belum cukup untuk 150 soal campuran lintas disiplin.
- TO hanya boleh diaktifkan setelah 150 soal unik per paket selesai disusun, kunci dan rasional tiap opsi tersedia, sumber ditautkan, serta review akademik/klinis dilakukan. Jangan menduplikasi soal untuk memenuhi kuota. NBL resmi tidak di-hardcode; Documeds hanya menampilkan persentase latihan.

### Recall Center
- Filter jalur, unit/topik, subbab, dan status jatuh tempo/belum pernah diulas.
- Pilihan Again/Hard/Good/Easy menyusun interval pengulangan sederhana.
- Jadwal disimpan di localStorage pada browser/perangkat tersebut. Belum ada sinkronisasi lintas perangkat.

## Catatan penting tentang kualitas
- Bank pilot saat ini: 100 soal preklinik Endokrin + 10 soal klinis DM2; 100 kartu recall preklinik + 12 kartu recall klinis DM2.
- Bank ini belum mewakili seluruh materi kedokteran atau kisi-kisi resmi UKMPPD. Bukan soal resmi, bocoran, atau prediksi kelulusan.
- Label `analysis` berarti soal membutuhkan interpretasi/penalaran; itu tidak otomatis berarti seluruh soal telah lolos validasi HOTS independen.
- Semua butir tetap membutuhkan review dosen/klinisi sebelum diberi status approved/published.
- Analisis hasil hanya menggambarkan topik yang diujikan. Skor dari bank DM2 tidak boleh ditafsirkan sebagai prediksi kelulusan UKMPPD.

## Sumber utama
- Kementerian Kesehatan RI. KMK HK.01.07/MENKES/302/2026, PNPK Tatalaksana DM Tipe 2 Dewasa: https://jdih.kemkes.go.id/documents/keputusan-menteri-kesehatan-nomor-hk0107menkes3022026
- American Diabetes Association. Standards of Care in Diabetes—2026: https://professional.diabetes.org/standards-of-care
- OpenStax Anatomy & Physiology 2e, Chapter 17: https://openstax.org/books/anatomy-and-physiology-2e/pages/17-introduction

## Penyimpanan data
Hasil ujian dan jadwal recall memakai localStorage. Data tidak tersinkron antar-browser/perangkat dan akan hilang bila data situs dibersihkan. Sistem akun/database belum termasuk paket ini.

## Credit
Developed by **dr. Gilang Septian, MMRS**.
Instagram: https://www.instagram.com/angah_gilang/
TikTok: https://www.tiktok.com/@gilang__septian/
