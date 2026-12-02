# DOCUMEDS — Panduan Penulisan dan Review Soal

## Tujuan
Membangun bank soal latihan yang menguji pemahaman dan penalaran klinis, bukan mengandalkan hafalan kata kunci semata.

## Format item
Gunakan `data/exams/question-template.json`. Setiap butir wajib memiliki:
- ID unik dan metadata track/disiplin/topik/subtopik.
- Stem yang cukup untuk menjawab tanpa menebak asumsi yang tidak ditulis.
- Satu jawaban terbaik (single best answer).
- Opsi homogen dan masuk akal.
- Penjelasan mengapa opsi benar tepat.
- Penjelasan mengapa setiap distraktor kurang tepat.
- Key point untuk recall.
- Sumber yang benar-benar mendukung kunci/rasional.
- Status review, reviewer, dan tanggal review.

## Prinsip soal aplikasi/HOTS
1. Buat skenario relevan dengan kompetensi yang dituju.
2. Berikan data klinis/lab hanya bila diperlukan; jangan menambahkan detail yang tidak memengaruhi keputusan.
3. Tanyakan satu keputusan utama: diagnosis paling mungkin, pemeriksaan berikut, interpretasi, atau tatalaksana awal.
4. Hindari clue verbal yang membocorkan jawaban.
5. Distraktor harus setara kategori dan merepresentasikan miskonsepsi yang lazim, bukan jawaban lucu/tidak masuk akal.
6. Tidak menggunakan “semua benar” atau “semua salah” kecuali alasan pedagogis kuat.
7. Hindari ambiguitas dosis, rute, waktu, usia, kehamilan, fungsi ginjal, atau setting layanan.
8. Jika pedoman berbeda, nyatakan konteks dan tahun pedoman di materi serta rasional.

## Review minimum sebelum status Approved
- Review akurasi konsep oleh pengajar/ahli bidang.
- Review kesesuaian kompetensi dan tingkat kesulitan.
- Review kunci dan semua distraktor.
- Review referensi (versi, tahun, halaman/section).
- Review bahasa dan kejelasan skenario.
- Review bias, keselamatan, dan konteks lokal Indonesia.
- Uji item pada kelompok kecil jika memungkinkan; evaluasi tingkat kesukaran dan daya beda.

## Skor dan analitik
- Laporkan jumlah benar/salah/kosong dan persentase.
- Pecah analisis berdasarkan topik/kompetensi.
- Berikan rekomendasi materi untuk topik yang akurasinya rendah.
- Jangan mengekstrapolasi skor bank kecil/topik terbatas menjadi prediksi lulus ujian nasional.

## Status
`draft-review-needed` = belum boleh dianggap tervalidasi. `approved` hanya setelah review akademik/klinis tercatat.


## Bank klinis DKA & HHS (pilot)

- File: `data/exams/clinical-dka-hhs-questions.json`.
- Sepuluh soal orisinal berbasis ADA Standards of Care 2026 Section 16 dan konsensus internasional 2024; bank recall DKA/HHS memiliki 11 kartu.
- Semua item tetap berstatus `draft-review-needed` dan harus menjalani review independen sebelum dianggap siap untuk ujian formal.
