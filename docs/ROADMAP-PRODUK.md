# Roadmap Produk Documeds

**Arah produk:** platform belajar kedokteran yang mudah dipahami, dapat dipercaya, ringan dibuka di ponsel, dan dapat diakses tanpa kewajiban berlangganan.

Documeds saat ini dibangun sebagai website statis di GitHub Pages. Fitur belajar inti tidak memerlukan akun, server aplikasi, atau API AI berbayar. Progres tertentu disimpan di browser pengguna. Karena menggunakan layanan hosting pihak ketiga, kita tidak menjanjikan bahwa layanan akan gratis selamanya; prinsip produk saat ini adalah menjaga pengalaman inti tetap dapat diakses tanpa biaya berlangganan.

## 1. Pilar pembeda

1. **Materi mudah dipahami, tetap benar secara medis.** Bahasa sehari-hari membantu menjelaskan; istilah dan istilah klinis yang tepat tetap diajarkan.
2. **DOKI 6-Lapis.** INTI → BAYANGKAN → ALUR CERITA → JANGAN KETUKER → CLUE KASUS → INGAT 10 DETIK. Gunakan lapisan yang relevan; jangan memaksakan semua komponen bila tidak membantu.
3. **Dua jalur belajar.**
   - **Preklinik:** anatomi, fisiologi, biokimia, mekanisme, dan integrasi dasar.
   - **Clinical/Koas/UKMPPD:** anamnesis dan pemeriksaan yang relevan, diagnosis, pemeriksaan penunjang, tata laksana, obat, red flags, dan penalaran kasus.
4. **Dapat dipercaya.** Materi mencantumkan sumber, versi/tahun pedoman, tanggal pembaruan, dan status review yang jujur.
5. **Belajar berulang.** Alur yang diharapkan: pelajari materi → kerjakan quiz → ulangi recall cards → lihat progres/topik yang perlu diperkuat.
6. **Akses ringan dan tanpa kewajiban login.** Fitur inti tetap statis selama memungkinkan; progres lokal tidak disamakan dengan sinkronisasi akun.

## 2. Status proyek sekarang

| Area | Kondisi | Catatan |
|---|---|---|
| Fondasi website | Berjalan | GitHub Pages, `.nojekyll`, halaman statis |
| Dashboard | Pilot aktif | Sapaan sesuai waktu, kartu lanjutkan belajar, streak, planner; data lokal di browser |
| Preclinical Endocrine | Materi dan latihan tersedia | 9 unit, ringkasan DOKI, quiz dan recall; perlu review konten berkelanjutan |
| Clinical Endocrine | Ekspansi berjalan | 7 halaman Clinical Diabetes; status konten `pilot` |
| Exam Center | Pilot aktif | 143 soal dan 148 recall cards; semua soal masih draft-review-needed |
| Try Out UKMPPD | Belum aktif | 10 slot rencana; 0 paket disetujui/siap |
| DOKI AI | Ditunda | Bukan prioritas sebelum fondasi konten matang |

## 3. Fase pengembangan

| Fase | Fokus | Hasil yang dituju | Status |
|---|---|---|---|
| 1 | Fondasi dan kebersihan proyek | Struktur mudah dipahami, template reusable, dokumentasi, GitHub Pages | Berjalan |
| 2 | Pengalaman belajar | Dashboard, navigasi, pencarian, tampilan mobile, quiz, recall berulang, progres lokal | Berjalan |
| 3 | Ketuntasan Endokrin | Lengkapi diabetes/metabolik, tiroid, paratiroid, adrenal, hipofisis, ADH, dan topik tambahan | Prioritas utama |
| 4 | Perluasan sistem organ | Kardiovaskular, respirasi, renal, neuro, obgyn, pediatri, bedah, dan lainnya mengikuti blueprint kompetensi | Berikutnya |
| 5 | Kepercayaan dan komunitas | Review dokter/dosen, formulir koreksi, transparansi revisi, pertimbangan sinkronisasi akun gratis | Nanti |

## 4. Standar satu topik dinyatakan siap

Target minimum untuk satu topik Clinical:

- Tujuan belajar dan ringkasan inti dengan bahasa yang mudah.
- DOKI 6-Lapis pada konsep yang memang membutuhkan analogi/pembeda.
- Penjelasan klinis yang akurat: diagnosis, pemeriksaan, diagnosis banding, tata laksana, obat, kontraindikasi/efek samping/monitoring sesuai konteks.
- Diagram atau gambar **bila membantu pemahaman**; tidak perlu galeri gambar di setiap halaman.
- Video hanya jika tautan, pembuat, bahasa, relevansi, dan keterbatasannya sudah diperiksa.
- Sekitar 8–10 soal orisinal dengan satu jawaban terbaik dan pembahasan seluruh opsi sebagai target awal, plus recall cards yang menutup poin penting.
- Referensi yang mendukung klaim, angka, dosis, dan ilustrasi; tanggal pembaruan.
- Pemeriksaan teknis dan review independen sebelum status `reviewed`.

Untuk unit Preclinical, fokusnya pada konsep, mekanisme, diagram yang relevan, quiz subbab, recall, serta sumber fisiologi/anatomi yang sesuai. Jangan memaksakan tata laksana klinis ke materi dasar.

## 5. Status konten dan soal

Gunakan status berikut secara konsisten:

- `draft`: sedang ditulis atau belum melewati pemeriksaan internal.
- `pilot`: sudah terpasang dan diperiksa secara editorial/teknis, tetapi belum mendapat review independen yang disyaratkan.
- `reviewed`: hanya setelah review akademik/klinis benar-benar dilakukan dan reviewer serta tanggalnya tercatat.
- `draft-review-needed` untuk butir soal/recall yang belum disetujui; jangan tampilkan sebagai soal resmi atau tervalidasi.

Jangan mengarang nama reviewer, tanggal review, persetujuan, atau status. Skor dari bank latihan terbatas bukan prediksi kelulusan UKMPPD.

## 6. Prinsip sumber, orisinalitas, dan hak cipta

- Gunakan guideline resmi, buku teks, artikel ilmiah, dan sumber institusi sebagai dasar konsep.
- Catatan pengguna/bimbel dapat membantu memetakan topik dan miskonsepsi, tetapi narasi, urutan penyajian, tabel, mnemonic, ilustrasi, serta soal Documeds harus dibuat mandiri.
- Gambar eksternal hanya di-embed atau diunduh bila lisensi/izin mengizinkan; cantumkan pembuat, tautan, lisensi, dan perubahan.
- Jika hak penggunaan gambar tidak jelas, buat diagram orisinal atau tautkan ke sumber, jangan rehost.
- Video adalah pendamping, bukan pengganti pedoman klinis.

## 7. Prinsip biaya dan privasi

- Saat ini Documeds tidak memakai backend AI/API berbayar untuk fitur belajar inti.
- Progress, materi terakhir, dan sebagian histori tersimpan di `localStorage`; data tidak otomatis tersinkron antarperangkat.
- Jangan menambahkan layanan berbayar, login wajib, analytics invasif, atau pengumpulan data sensitif tanpa alasan produk, transparansi, dan persetujuan pengguna.
