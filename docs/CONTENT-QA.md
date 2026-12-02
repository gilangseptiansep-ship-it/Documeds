# Documeds Endocrine Content QA

Gunakan checklist ini sebelum artikel dipublikasikan atau diperbarui.

## Akurasi akademik
- [ ] Learning objectives sesuai dengan isi unit.
- [ ] Definisi, terminologi, anatomi, fisiologi, dan mekanisme sesuai sumber rujukan.
- [ ] Tidak mencampur mekanisme yang mirip tetapi berbeda (misalnya efek PTH pada osteoblas/osteosit vs osteoklas; GLUT4 otot/lemak vs transporter glukosa hepatosit).
- [ ] Istilah dan singkatan dijelaskan saat pertama kali muncul atau tersedia di Medical Glossary.
- [ ] Analogi diberi label sebagai analogi, tidak menggantikan terminologi ilmiah.
- [ ] Setiap tabel dan diagram memiliki judul, label, dan penjelasan yang cukup.

## Quiz dan Recall
- [ ] Tiap soal memiliki satu jawaban terbaik.
- [ ] Semua pilihan jawaban memiliki rasional yang akurat.
- [ ] Soal ditandai dengan unit dan indeks bagian yang sesuai.
- [ ] Tingkat kesulitan sesuai: basic, understanding, atau application.
- [ ] Kartu recall memiliki jawaban singkat yang tidak ambigu.
- [ ] Filter unit/bagian/kesulitan/jumlah soal telah diuji.
- [ ] Penjadwalan recall dan penyimpanan respons berjalan pada browser.

## Visual dan hak cipta
- [ ] Setiap SVG Documeds diberi label “skema konsep orisinal”, bukan foto nyata.
- [ ] Foto histologi/anatomi asli ditautkan ke sumber pemilik jika lisensi tidak mengizinkan rehosting.
- [ ] Lisensi, pembuat, URL, dan tanggal akses dicatat untuk semua aset eksternal yang digunakan.
- [ ] Alt text menggambarkan isi gambar secara informatif.

## Kualitas teknis
- [ ] Semua URL internal bekerja pada GitHub Pages project path `/Documeds/`.
- [ ] Semua JSON valid dan seluruh diagram yang dirujuk tersedia.
- [ ] Tidak ada error JavaScript di browser console.
- [ ] Tampilan responsif di laptop dan ponsel.
- [ ] Progress, bookmark, quiz history, dan recall review tidak menghapus data lama.

## Review dan status publikasi
- [ ] Tanggal pembaruan dan versi sumber dicantumkan.
- [ ] Reviewer akademik/klinis dicatat bila sudah dilakukan.
- [ ] Materi klinis telah dibandingkan dengan PNPK/guideline yang berlaku.
- [ ] Jika belum ada review ahli independen, status harus ditulis jelas sebagai “draft edukasi — perlu review”.


## Clinical pilot: DKA & HHS

- Article: `materials/clinical/kegawatdaruratan-hiperglikemik.html`
- Dashboard routes: `Diabetic Ketoacidosis` and `Hyperosmolar Hyperglycemic State`
- Core sources: ADA Standards of Care 2026, Section 16; Umpierrez et al. 2024 consensus report; Cleveland Clinic Journal of Medicine 2025 review. HHS correction-rate safety limits are included in monitoring notes.
- Scope: adult educational overview. Pediatric, pregnancy, heart failure, and advanced kidney disease pathways are not covered as treatment protocols.
- Status: `pilot` — content is source-linked and code-checked, but it has not yet received independent clinical review.
- Video links are supplementary; learners must use the 2026 standard and local protocols for current thresholds and treatment decisions.


## Clinical Endocrinology Expansion (2026-12-03)
- New clinical pages: `materials/clinical/hipoglikemia.html` and `materials/clinical/komplikasi-kronis-diabetes.html`.
- Main sources: ADA Standards of Care in Diabetes—2026 Sections 6, 11, and 12; CDC hypoglycemia patient education; IWGDF diabetic foot guidelines.
- New questions and recall remain `draft-review-needed`; they are not official UKMPPD items and need independent clinician review before approval.
- Check both new article routes from Clinical Library and verify Exam Center loads all JSON banks successfully.


## Quality check for learner-friendly notes
- [ ] Konsep dijelaskan dengan kalimat sederhana tanpa menghilangkan istilah medis yang tepat.
- [ ] Analogi sehari-hari membantu pemahaman dan mencantumkan batas analogi bila dapat disalahartikan.
- [ ] Mnemonic Bahasa Indonesia akurat, mudah diucapkan, dan tidak memaksa singkatan yang menyesatkan.
- [ ] Angka, red flags, dan langkah klinis tetap sesuai sumber pedoman yang dirujuk.
- [ ] Video diberi label bahasa, pembuat, tahun/usia sumber, dan keterbatasan sebagai materi pendamping.
- [ ] Jika video lokal yang sesuai belum ditemukan, gunakan bacaan/visual resmi yang tervalidasi daripada membuat tautan yang tidak pasti.


## Clinical diabetes v6
- DM tipe 1: gunakan ADA/EASD Consensus 2026 untuk klasifikasi dewasa, autoantibodi, C-peptide, insulin replacement; gunakan panduan pediatrik khusus untuk dosis/anak.
- MODY: tes genetik diperlukan untuk konfirmasi; GCK, HNF1A, dan HNF4A tidak boleh disederhanakan menjadi satu terapi.
- LADA: istilah klinis tanpa kriteria universal; rujukan ADA/EASD 2026 memandangnya sebagai spektrum DM tipe 1.
- DM gestasional: jelaskan strategi satu tahap 75 g dan jangan mencampur ambang strategi dua tahap; cantumkan protokol lokal.
- Semua SVG baru merupakan ilustrasi orisinal dan menyertakan alt text serta sumber dasar konsep pada caption.
- 9 soal baru dan 9 recall baru tetap draft-review-needed.
