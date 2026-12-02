# DOCUMEDS Assessment Engine — Panduan saat ini

Exam Center menggabungkan latihan preclinical dan clinical, recall cards, serta slot rencana Try Out. Bank saat ini adalah bank pilot, bukan soal resmi UKMPPD.

## Sumber data

- `data/endocrine-curriculum.json`: kurikulum Preclinical Endocrine.
- `data/endocrine-quiz.json`: 100 soal preclinical.
- `data/endocrine-recall.json`: 100 kartu recall preclinical yang digunakan halaman belajar Endokrin.
- `data/exams/clinical-*-questions.json`: 69 soal clinical Endocrine dalam sembilan berkas.
- `data/exams/recall-bank.json`: 174 kartu recall kanonis untuk Exam Center (100 preclinical + 74 clinical).
- `data/exams/ukmppd-to-series.json`: 10 slot TO, target 150 soal unik per paket.
- `data/exams/question-bank-meta.json`: metadata jumlah, sumber, dan cakupan bank.
- `data/exams/question-template.json`: format dasar penulisan soal.

Catatan: 100 ID preclinical yang ada di `endocrine-recall.json` juga muncul dalam `recall-bank.json` untuk kebutuhan Exam Center. Jangan menjumlahkannya sebagai 200 kartu unik.

## Fitur

### Quiz Arena
- Jalur Preclinical, Clinical, atau campuran sesuai bank tersedia.
- Filter unit/subbab untuk Preclinical dan topik/subtopik untuk Clinical.
- Pilih jumlah soal sesuai jumlah yang tersedia; sistem tidak boleh menggandakan item dalam satu sesi.
- Mode pembahasan langsung atau setelah ujian, navigasi nomor, tanda ragu-ragu, timer opsional, hasil, dan pembahasan distraktor.

### Ujian Blok
- Saat ini tersedia untuk Preclinical Endocrine sesuai kurikulum yang terpasang.
- Analisis skor per unit/subbab membantu menunjukkan area yang perlu diulang.

### Recall Center
- Memakai pilihan Again/Hard/Good/Easy untuk mengatur interval pengulangan sederhana.
- Filter jalur/topik serta status belajar tersedia sesuai antarmuka.
- Jadwal disimpan di `localStorage` pada browser/perangkat pengguna; belum ada sinkronisasi lintas perangkat.

### Try Out UKMPPD
- Sepuluh slot masih dikunci; 0 paket telah disetujui.
- Target desain: 150 soal unik per paket. Jangan membuka slot atau menggandakan soal hanya untuk memenuhi kuota.
- Durasi dan distribusi blueprint baru dikunci setelah kompetensi dan format resmi diverifikasi.

## Kualitas dan status

Per 3 Desember 2026: 169 soal dan 174 kartu recall tersedia. Seluruh 169 soal masih `draft-review-needed`, dan seluruh kartu harus dianggap sebagai materi latihan yang membutuhkan pemeriksaan sumber/akurasi. Belum ada review independen menyeluruh dari dosen/klinisi. Status tidak boleh diubah menjadi `approved` tanpa catatan reviewer dan tanggal yang nyata.

Nilai yang ditampilkan adalah performa pada bank latihan yang dikerjakan; bukan NBL resmi, prediksi kelulusan UKMPPD, atau bukti kesiapan klinis secara menyeluruh.

## Pengujian

Jalankan aplikasi lewat GitHub Pages atau server lokal (bukan `file://`) agar `fetch` JSON berfungsi. Ikuti `docs/ASSESSMENT-VALIDATION.md` dan `docs/QUESTION-AUTHORING-AND-REVIEW.md`.

Audit v18 menambahkan dua jalur pediatrik hipoglikemia (anak dengan diabetes vs anak tanpa diabetes) serta detail genotipe MODY/C-peptide LADA. Lihat `docs/CLINICAL-CONTENT-AUDIT-v18.md` untuk batasan populasi, dosis, dan gap yang masih terbuka.
