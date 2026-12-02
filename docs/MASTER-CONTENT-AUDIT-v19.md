# Documeds v19 — Audit Mutu Menyeluruh Preclinical, Clinical, dan Identitas

Tanggal audit: 3 Desember 2026
Basis: paket v18; perubahan v19 mencakup konsistensi identitas, pendalaman 37 subbab Preclinical, dan koreksi metadata bank latihan.

## Ringkasan yang terverifikasi

- Halaman Clinical aktif: **9**.
- Preclinical Endocrine: **9 unit / {sum(x[2] for x in preclinical)} subbab**.
- Bank Preclinical saat ini: **{len(quiz)} soal dan {len(recall)} kartu recall**.
- Glosarium: **{len(pgl)} istilah Preclinical** dan **{len(cgl)} istilah Clinical**.
- Semua halaman aktif menggunakan identitas pengembang di footer; alias lama juga memiliki fallback dengan identitas.
- Angka 82 pada lencana Preclinical yang tidak sesuai dengan isi bank 100/100 telah diperbaiki.

## Audit Clinical — cakupan dan gap yang masih terbuka

| Materi | Yang sudah tercakup | Gap yang masih perlu dibuat/didalami |
|---|---|---|
| **DM tipe 1** (`materials/clinical/diabetes-melitus-tipe-1.html`) | Cakupan dewasa dan anak dasar, klasifikasi autoimun, antibodi, C-peptide, regimen insulin awal, edukasi dan tanda DKA. | Perlu modul sick-day rules, ketone testing, carbohydrate counting, insulin pump/AID, olahraga, sekolah/transisi, DKA pediatrik, serta monitoring CGM dan target individual. |
| **DM tipe 2** (`materials/clinical/diabetes-melitus-tipe-2.html`) | Kriteria diagnosis, prediabetes, patofisiologi multi-organ, lifestyle, pemilihan obat menurut komorbid, contoh dosis dewasa, dan intensifikasi. | Perlu algoritme lengkap titrasi basal/prandial, frailty/lansia, CKD/HF/ASCVD per tahap, MASLD, perioperatif, dan target individual yang merujuk PNPK lokal. |
| **MODY/LADA** (`materials/clinical/diabetes-monogenik-mody-lada.html`) | Pola keluarga, antibodi, C-peptide, subtipe GCK/HNF1A/HNF4A/HNF1B dan konsep pemilihan terapi. | Perlu neonatal diabetes, monogenic diabetes syndromic, indikasi genetic testing dan interpretasi varian, counseling keluarga, serta algoritme kapan rujuk genetika. |
| **DM gestasional** (`materials/clinical/diabetes-melitus-gestasional.html`) | Definisi, TTGO 75 g, target, intervensi nutrisi/aktivitas, pemilihan insulin berdasarkan pola glukosa, postpartum follow-up. | Perlu algoritme titrasi insulin lengkap berbasis protokol obstetri, pemantauan janin, timing/route persalinan, neonatal hypoglycemia, dan penilaian ulang postpartum. |
| **Hipoglikemia** (`materials/clinical/hipoglikemia.html`) | Klasifikasi ADA, gejala, pertolongan sesuai kesadaran, dewasa, anak dengan DM, anak tanpa DM >1 bulan, D10 calculations, sulfonilurea toxicity. | Perlu modul neonatal terpisah, insulinoma dan non-diabetic hypoglycemia, ketentuan critical sample yang lebih rinci, gangguan metabolik/hipokortisol, observasi rawat, serta variasi protokol rumah sakit. |
| **DKA/HHS** (`materials/clinical/kegawatdaruratan-hiperglikemik.html`) | Kriteria dewasa, cairan, kalium sebelum insulin, insulin IV, dextrose, bikarbonat/fosfat, monitoring dan resolusi. | Halaman ini khusus dewasa. Perlu modul DKA/HHS pediatrik tersendiri, cerebral injury, transisi IV ke SC, mixed DKA-HHS, euglycemic DKA, SGLT2i dan pemicu. |
| **Komplikasi kronis DM** (`materials/clinical/komplikasi-kronis-diabetes.html`) | Retinopati, diabetic kidney disease, neuropati, pemeriksaan kaki, obat nyeri neuropatik, makrovaskular. | Perlu diabetic foot infection/osteomyelitis, klasifikasi keparahan infeksi, kultur-antibiotik sesuai antibiogram, PAD/revaskularisasi, lipid/antiplatelet dan risk management lebih rinci. |
| **Hipertiroidisme/Graves** (`materials/clinical/hipertiroidisme-graves.html`) | Tirotoksikosis vs hipertiroidisme, lab, TRAb, Graves, terapi antitiroid, pemantauan, TED, thyroid storm dan kehamilan. | Perlu modul mandiri toxic adenoma/multinodular goiter, thyroiditis, amiodarone-induced thyrotoxicosis, radioiodine pregnancy precautions, dan pediatri. |
| **Hipotiroidisme/miksedema** (`materials/clinical/hipotiroidisme-koma-miksedema.html`) | Primer/sentral/subklinis, TSH/FT4, levotiroksin, pemantauan, koma miksedema dewasa. | Perlu congenital hypothyroidism, hipotiroid pediatrik, kehamilan, interaksi obat/absorpsi, central hypothyroidism monitoring tanpa mengandalkan TSH saja, dan follow-up jangka panjang. |

## Audit Preclinical — 9 unit dan 37 subbab

| Unit | Jumlah subbab | Cakupan yang sudah ada | Status |
|---|---:|---|---|
| **Fondasi Sistem Endokrin** (`u01`) | 5 | Komunikasi endokrin/parakrin/autokrin, kelas hormon, reseptor, second messenger, feedback, transport. | Ditambah panel pendalaman; tetap perlu review dosen/fakultas. |
| **Hipotalamus & Hipofisis** (`u02`) | 4 | Anatomi dan sistem porta, hormon anterior/posterior, sumbu HPT/HPA/HPG/GH, pola pulsatif dan sirkadian. | Ditambah panel pendalaman; tetap perlu review dosen/fakultas. |
| **Kelenjar Tiroid** (`u03`) | 4 | Anatomi dan folikel, NIS/TPO/tiroglobulin, coupling MIT-DIT, transport/deiodinase, feedback HPT. | Ditambah panel pendalaman; tetap perlu review dosen/fakultas. |
| **Paratiroid & Homeostasis Kalsium** (`u04`) | 4 | CaSR, PTH, tulang-ginjal-usus, vitamin D, kalsitonin, FGF23, hubungan fosfat. | Ditambah panel pendalaman; tetap perlu review dosen/fakultas. |
| **Kelenjar Adrenal** (`u05`) | 4 | Zona G-F-R, steroidogenesis, regulasi aldosteron/kortisol/androgen, RAAS, medula/katekolamin. | Ditambah panel pendalaman; tetap perlu review dosen/fakultas. |
| **Pankreas Endokrin & Homeostasis Glukosa** (`u06`) | 5 | Pulau Langerhans, sekresi insulin, reseptor dan GLUT4, glukagon, incretin, integrasi makan-puasa. | Ditambah panel pendalaman; tetap perlu review dosen/fakultas. |
| **Endokrinologi Reproduksi** (`u07`) | 4 | GnRH pulsatif, LH/FSH, Leydig/Sertoli, siklus ovarium, plasenta, laktasi. | Ditambah panel pendalaman; tetap perlu review dosen/fakultas. |
| **Pineal & Organ Endokrin Lain** (`u08`) | 3 | SCN-melatonin, ginjal/jantung/hati/tulang sebagai organ endokrin, hormon gastrointestinal dan adipokin. | Ditambah panel pendalaman; tetap perlu review dosen/fakultas. |
| **Embriologi & Integrasi Endokrin** (`u09`) | 4 | Asal embrio organ, integrasi makan-puasa-stres, interpretasi hasil hormon, penalaran pola klinis. | Ditambah panel pendalaman; tetap perlu review dosen/fakultas. |

### Standar pendalaman v19 pada seluruh subbab

Setiap subbab kini memiliki panel opsional **“Pendalaman untuk mahasiswa kedokteran”** yang menambahkan detail mekanisme, hal wajib dikuasai, serta cek pemahaman. Panel dibuat tertutup secara default agar pembaca pemula tidak kewalahan, tetapi mahasiswa yang membutuhkan detail dapat membukanya.

## Identitas dan watermark

Identitas footer yang digunakan konsisten di setiap halaman HTML publik:

**Developed by dr. Gilang Septian, MMRS**  
Instagram: [@angah_gilang](https://www.instagram.com/angah_gilang/) · TikTok: [@gilang__septian](https://www.tiktok.com/@gilang__septian)  
© 2026 DOCUMEDS

Identitas ini menggunakan nama/gelar dan tautan yang sudah ada pada project v18. Jika pemilik project ingin mengubah ejaan nama, gelar, atau akun sosial, konfirmasi sebelum publikasi berikutnya.

### Halaman yang diberi/ditata ulang watermark

- `index.html` (footer dashboard yang sudah ada, ditambah copyright dan author metadata).
- 9 halaman `materials/clinical/*.html` (footer pengembang diseragamkan).
- `materials/preclinical/endokrinologi.html` (footer diseragamkan).
- `pages/exam-center.html` dan `pages/visual-learning.html` (footer diseragamkan).
- `materials/preclinical/endokrin-homeostasis.html` dan `materials/endokrin/diabetes-melitus.html` (alias/redirect diberi fallback footer).
- `materials/_template/material-template.html` (template halaman berikutnya).

## Prinsip mutu konten yang wajib dipenuhi

Setiap topik Clinical perlu mencakup bila relevan:

1. Definisi dan klasifikasi; populasi dewasa/pediatri/kehamilan harus dipisah.
2. Etiologi, faktor risiko, dan patofisiologi dengan mekanisme.
3. Anamnesis, pemeriksaan fisik, red flags, dan diagnosis banding.
4. Kriteria diagnosis, interpretasi laboratorium, dan pemeriksaan pencitraan.
5. Tatalaksana stabilisasi/ABCDE bila gawat, terapi definitif, dosis, rute, interval, titrasi, monitoring, kontraindikasi/peringatan, serta eskalasi.
6. Penyesuaian khusus: usia, berat badan, eGFR/fungsi hati, kehamilan, komorbid, dan protokol fasilitas.
7. Komplikasi, prognosis, edukasi, follow-up, dan pencegahan.
8. DOKI 6-Lapis, analogi, mnemonic, tabel pembeda, diagram relevan, video terkurasi.
9. Soal kasus orisinal, pembahasan alasan pilihan, recall, dan daftar pustaka yang dapat ditelusuri.

Setiap topik Preclinical perlu mencakup:

1. Learning objectives dan istilah kunci.
2. Anatomi/histologi bila relevan.
3. Fisiologi dan mekanisme molekuler/seluler.
4. Regulasi, feedback, dan faktor yang memengaruhi.
5. Hubungan antarorgan dan integrasi sistem.
6. Korelasi klinis untuk menjembatani preclinical ke clinical.
7. Diagram, analogi, cek pemahaman, soal, dan recall.

## Batasan audit dan status

- Pemeriksaan ini adalah audit konten terstruktur dan kode statis; bukan validasi klinis independen oleh dokter spesialis/dosen.
- Penambahan pendalaman Preclinical menambah penjelasan konsep, bukan klaim bahwa seluruh kurikulum Endokrin telah lengkap untuk semua fakultas.
- Sembilan halaman Clinical masih bersifat modul pilot; gap khusus pada tabel di atas harus ditutup dengan modul tersendiri.
- Dosis harus selalu dibaca bersama populasi, indikasi, sediaan, fungsi ginjal/hati, akses, monitoring, serta protokol lokal.
- Semua soal/recall yang belum dinilai klinisi/dosen tetap berstatus draft-review-needed.
- Uji browser desktop/ponsel setelah deployment tetap wajib; pemeriksaan statis tidak dapat membuktikan semua interaksi berjalan.

## Referensi kerangka audit

- ADA Standards of Care in Diabetes—2026 (sections on diagnosis, hypoglycemia, pharmacotherapy, cardiovascular/kidney/retinopathy/neuropathy/foot care, older adults, children, pregnancy, and hospital care): https://professional.diabetes.org/standards-of-care
- Endocrine Society/ESE Guideline on Glucocorticoid-Induced Adrenal Insufficiency (2024): https://www.endocrine.org/clinical-practice-guidelines/glucocorticoid-induced-adrenal-insufficiency
- Endocrine Society Clinical Practice Guideline on Central Precocious Puberty (2026): https://www.endocrine.org/clinical-practice-guidelines/central-precocious-puberty
- 2025 American Thyroid Association differentiated thyroid cancer guideline: https://pubmed.ncbi.nlm.nih.gov/40844370/
- OpenStax Anatomy & Physiology 2e, Chapter 17, and NCBI Bookshelf references cited at each Preclinical unit.
