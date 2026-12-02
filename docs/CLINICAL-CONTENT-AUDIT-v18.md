# Documeds v18 — Audit Konten Klinis, Dosis, Navigasi, dan Glosarium

Tanggal audit: 3 Desember 2026  
Basis: paket kumulatif v17.  
Ruang lingkup: 9 halaman Clinical Endocrinology aktif, Preclinical Endocrinology, data Exam Center, Recall Bank, navigasi SPA, dan glosarium.

## Ringkasan

Audit menemukan kekurangan nyata pada kedalaman farmakoterapi dan penerapan lintas populasi. Contoh paling jelas adalah halaman hipoglikemia yang sebelumnya hanya menyebut “dextrose IV atau glukagon sesuai protokol” tanpa dosis, konsentrasi, laju, pemantauan, maupun pembeda dewasa-anak. Bagian tersebut kini dilengkapi dengan rujukan PERKENI dewasa dan ISPAD pediatrik. Audit juga menemukan tombol kembali memakai fallback `#page-library`, tetapi dashboard SPA sebelumnya tidak membaca hash saat dibuka kembali; pemulihan hash dan mode library kini ditambahkan.

## Perubahan v18

1. **Hipoglikemia — dosis dewasa:** PERKENI 2024 memuat D10 150 mL IV selama 10–15 menit untuk hipoglikemia berat dengan neuroglikopenia; glukosa diperiksa tiap 10–15 menit dan prosedur dapat diulang bila target belum tercapai. Setelah glukosa mencapai target tetapi pasien belum bisa makan, pedoman mencantumkan D10 100 mL/jam sampai pasien mampu makan, dengan perhatian pada gagal jantung/gangguan ginjal. Glukagon 1 mg IM menjadi alternatif bila akses IV sulit.
2. **Hipoglikemia — dosis anak/remaja dengan diabetes:** ISPAD 2022 memuat glukosa oral sekitar 0,3 g/kg pada pasien sadar dan aman menelan; severe hypoglycemia di rumah sakit: D10 2 mL/kg IV (0,2 g/kg) selama beberapa menit, dengan maksimum yang disebutkan 0,5 g/kg (5 mL/kg). Hipoglikemia berulang dapat memerlukan D10 infusion dengan GIR 2–5 mg/kg/menit. Glukagon serbuk 0,5 mg jika <25 kg dan 1 mg jika >25 kg; sediaan nasal/produk lain memiliki rentang usia/berat berbeda.
3. **Batas pediatrik:** DKA/HHS page secara eksplisit diberi catatan bahwa algoritma dosis dewasa tidak boleh diekstrapolasi ke anak; pediatri dan neonatus memerlukan protokol tersendiri.
4. **DM tipe 1 pediatrik:** tabel kisaran TDD awal berdasarkan ISPAD 2024 ditambahkan (prepubertal 0,3–0,7 U/kg/hari; pubertal 0,7–1,0 U/kg/hari; pembagian basal 30–45% dan bolus 55–70%), dengan batasan bahwa angka merupakan estimasi awal yang dititrasi oleh tim diabetes anak.
5. **DM tipe 2 dewasa:** tabel contoh dosis dewasa dan penyesuaian eGFR/metformin, sitagliptin, empagliflozin, glimepiride, semaglutide, pioglitazone ditambahkan. Pemilihan obat dijelaskan berdasarkan ASCVD, HF, CKD, berat badan, risiko hipoglikemia, fungsi ginjal, biaya, dan preferensi; metformin tidak ditulis sebagai first-line mutlak bagi setiap pasien.
6. **DM gestasional:** pendekatan terapi insulin berdasarkan pola glukosa puasa/postprandial ditambahkan. Tidak dibuat satu dosis universal karena regimen harus individual menurut berat badan, trimester, hasil SMBG/CGM, risiko hipoglikemia, dan protokol tim obstetri-diabetes.
7. **Neuropati diabetik:** contoh dosis label dewasa duloxetine dan pregabalin ditambahkan dengan catatan penyesuaian fungsi ginjal dan efek samping.
8. **Glosarium:** Kamus DOKI collapsible dan searchable dipasang pada seluruh halaman Clinical aktif. Database istilah klinis dibuat terpisah dan dapat digunakan ulang. Glosarium Preclinical yang sudah ada diperluas dengan istilah klinis tambahan; auto-link istilah yang ada di `endocrine-learning.js` tetap digunakan. Kamus ditambah istilah D10, GIR, bolus, infus kontinu, sulfonilurea, oktreotid, dan glukagon.
9. **Navigasi Kembali:** dashboard SPA kini menyimpan halaman aktif dalam hash (`#page-library`, dll.) dan memulihkan halaman serta mode, tampilan Clinical/Preclinical, kategori library, dan pencarian saat kembali dari halaman materi. Fallback tombol kembali tidak lagi otomatis menampilkan beranda.
10. **Exam Center:** tiga soal kasus hipoglikemia baru (dosis D10 dewasa dan D10 pediatrik) ditambahkan ke question bank; tiga recall cards dengan rujukan sumber ditambahkan ke recall bank. Status tetap `draft-review-needed`.

## Audit per halaman (status setelah v18)

| Halaman | Area yang diperiksa | Hasil v18 / pekerjaan lanjutan |
|---|---|---|
| DM tipe 1 | Diagnosis, autoantibodi, C-peptide, basal-bolus, honeymoon, DKA warning, pediatrik | Estimasi TDD dewasa dan anak/remaja ditambahkan. Masih perlu halaman/pendalaman sick-day rules, ketone testing, carbohydrate counting, insulin pump/AID, dan DKA pediatrik. |
| DM tipe 2 | Kriteria diagnosis, pemilihan obat, intensifikasi, monitoring, komplikasi | Tabel dosis contoh dewasa dan renal adjustment ditambahkan. Perlu detail terapi lipid/HT berdasarkan risiko, frailty, dan target individual pada modul terpisah. |
| MODY/LADA | Pembeda genetik-autoimun, antibodi/C-peptide, clue keluarga | Peta GCK, HNF1A, HNF4A, HNF1B dan C-peptide LADA sudah ditambahkan. Perlu perluasan ke neonatal diabetes/varian sindromik serta review genetik spesialis. |
| DM gestasional | Diagnosis, target, dampak ibu-bayi, insulin, postpartum | Tambahan pola pemilihan basal/prandial. Dosis aktual tetap individual; butuh algoritme titrasi berbasis protokol obstetri setempat dan materi persalinan/neonatal. |
| Hipoglikemia | Klasifikasi, anamnesis, oral/IV/glukagon, dewasa-anak, pemantauan, kekambuhan | Dewasa PERKENI, anak dengan DM ISPAD, dan anak tanpa DM (contoh UCSF >1 bulan) kini dibedakan. Neonatal, insulinoma/penyakit metabolik, dan protokol lokal tetap memerlukan modul tersendiri. Oktreotid hanya untuk toksisitas sulfonilurea di bawah konsultasi toksikologi. |
| DKA/HHS | Kriteria, cairan, kalium, insulin, dextrose, monitoring, resolusi | Halaman fokus dewasa; peringatan pediatrik ditambahkan. Perlu halaman DKA pediatrik tersendiri, termasuk cerebral injury monitoring. |
| Komplikasi kronis DM | Retinopati, DKD, neuropati, kaki, makrovaskular | Dosis duloxetine/pregabalin dewasa ditambahkan. Perlu modul kaki diabetik/infeksi dan terapi PAD/ASCVD lebih rinci. |
| Hipertiroid/Graves | Penyebab, TSH/FT4/FT3/TRAb, OAT, efek samping, TED, storm, kehamilan | Halaman dewasa; perlu halaman khusus toxic nodules, thyroiditis, dan kanker tiroid agar tidak hanya berupa tabel pembeda. |
| Hipotiroid/miksedema | Primer/sentral/subklinis, levothyroxine, monitoring, myxedema coma | Dosis dewasa dan ICU sudah ada; perlu congenital hypothyroidism/pediatric thyroid disorders terpisah. |
| Preclinical Endocrine | 9 unit, 37 subbab, anatomi/histologi/fisiologi, quiz, recall | Glosarium ditambah; auto-link istilah dan tab glossary yang ada tetap digunakan. Perlu audit satu per satu isi tiap subbab sebelum ditandai final. |

## Sumber medis utama yang ditelusuri langsung

- PB PERKENI. Pedoman Pengelolaan dan Pencegahan Diabetes Melitus Tipe 2 Dewasa di Indonesia 2024, bagian pengobatan hipoglikemia, hlm. cetak 92–93. https://pbperkeni.or.id/wp-content/uploads/2025/09/Pedoman-DMT2_Pengajuan-ISBN.pdf
- American Diabetes Association Professional Practice Committee. 6. Glycemic Goals, Hypoglycemia, and Hyperglycemic Crises: Standards of Care in Diabetes—2026. https://doi.org/10.2337/dc26-S006
- Abraham MB, et al. ISPAD Clinical Practice Consensus Guidelines 2022: Assessment and management of hypoglycemia in children and adolescents with diabetes. https://doi.org/10.1111/pedi.13443
- Cengiz E, et al. ISPAD Clinical Practice Consensus Guidelines 2024: Insulin and Adjunctive Treatments in Children and Adolescents with Diabetes. https://doi.org/10.1159/000543169
- UCSF Northern California Pediatric Hospital Medicine Consortium. Consensus Clinical Practice Guidelines for Acute New-Onset Hypoglycemia in Children (updated June 2025). https://medconnection.ucsfbenioffchildrens.org/hypoglycemia-in-children
- Buzzetti R, et al. Management of Latent Autoimmune Diabetes in Adults: An International Expert Panel Consensus Statement. Diabetes. 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7809717/
- Gandolfi A, Philipson LH, Naylor RN. Diagnosis and Clinical Management of Monogenic Diabetes. Endotext. Updated 12 August 2026. https://www.ncbi.nlm.nih.gov/books/NBK563964/
- ADA/EASD Consensus Report 2026: The Management of Type 1 Diabetes in Adults. https://doi.org/10.1007/s00125-026-06833-z
- American Diabetes Association Professional Practice Committee. 9. Pharmacologic Approaches to Glycemic Treatment: Standards of Care in Diabetes—2026. https://doi.org/10.2337/dc26-S009
- American Diabetes Association Professional Practice Committee. 15. Management of Diabetes in Pregnancy: Standards of Care in Diabetes—2026. https://doi.org/10.2337/dc26-S015
- DailyMed labels for sitagliptin, empagliflozin, semaglutide, duloxetine, pregabalin, metformin, glimepiride, and pioglitazone (links included in the relevant pages).

## Status dan batas audit

- Pemeriksaan ini merupakan audit konten edukasi dan kode statis, bukan validasi klinis independen.
- Angka dosis adalah contoh regimen dari pedoman/label yang disebutkan dan harus dibaca bersama indikasi, populasi, fungsi ginjal/hati, akses, dan protokol rumah sakit.
- Soal dan recall baru tetap `draft-review-needed` sampai ditinjau klinisi.
- Halaman dengan label “dewasa” tidak boleh digunakan untuk menentukan dosis anak. Materi neonatus dan penyakit endokrin pediatrik perlu modul khusus.
- Pengujian browser interaktif, perangkat mobile fisik, dan review dokter spesialis belum dilakukan.

## Tambahan audit akhir v18 — sulfonilurea, hitung dosis, konteks kembali, dan glossary

- D10 calculation aid ditambahkan: konversi gram per 100 mL, contoh D10 150 mL dewasa, D10 2 mL/kg anak (contoh 10–50 kg), dan laju D10 100 mL/jam. Catatan menegaskan jangan meracik dekstrosa konsentrat secara improvisasi.
- Kotak khusus toksisitas sulfonilurea ditambahkan. Octreotide diberi dosis contoh menurut protokol RCH untuk dewasa dan anak; diberi label jelas bahwa ini protokol keracunan, perlu konsultasi toksikologi, bukan terapi rutin hipoglikemia biasa.
- Satu soal dan satu recall tambahan tentang hipoglikemia berulang akibat sulfonilurea ditambahkan; status tetap draft-review-needed.
- Smart Back diperluas untuk menyimpan mode, clinical view, kategori, dan pencarian Library. Pengujian manual tetap diperlukan pada browser setelah deployment.
- Total bank setelah penambahan audit akhir: 169 soal (100 preclinical + 69 clinical) dan 174 recall cards pada Exam Center (100 preclinical + 74 clinical). Soal dan recall masih memerlukan review independen.


## 7. Audit lanjutan: cakupan pediatri, MODY/LADA, dan kamus

### Hipoglikemia — pemisahan protokol yang wajib dipertahankan

Materi kini membedakan tiga populasi, karena dosis tidak boleh disamaratakan:

1. **Dewasa dengan diabetes:** PERKENI 2024 mencantumkan glukosa cepat 15–20 g per oral bila sadar dan aman menelan; bila neuroglikopenia, D10 150 mL IV selama 10–15 menit; periksa glukosa tiap 10–15 menit, ulangi sesuai protokol bila target belum tercapai; setelah target tercapai tetapi belum bisa makan, D10 100 mL/jam sampai mampu makan. Glukagon 1 mg IM dapat dipertimbangkan bila akses IV sulit.
2. **Anak/remaja dengan diabetes:** ISPAD 2022 mencantumkan karbohidrat cepat sekitar 0,3 g/kg per oral bila sadar; untuk hipoglikemia berat di rumah sakit, D10 2 mL/kg IV (0,2 g/kg) selama beberapa menit oleh tenaga terlatih. Infus lanjutan dapat dititrasi terhadap GIR 2–5 mg/kg/menit bila hipoglikemia berulang. Regimen glukagon mengikuti sediaan dan berat/usia serta label produk.
3. **Anak tanpa diabetes dengan hipoglikemia akut:** contoh jalur UCSF (pembaruan Juni 2025; pasien >1 bulan) menggunakan D10 5 mL/kg IV, maksimum 250 mL, dengan pemeriksaan ulang 15 menit. Jalur ini mengecualikan bayi baru lahir di nursery/ICN dan anak dengan beberapa penyakit/metabolik yang telah diketahui; jangan menerapkannya pada neonatus atau anak dengan diabetes yang memakai insulin.

Pada anak dengan hipoglikemia spontan yang belum jelas penyebabnya, critical sample (mis. glukosa konfirmasi, insulin, C-peptide, beta-hydroxybutyrate, free fatty acids, kortisol, GH, laktat/amonia sesuai dugaan) dapat membantu etiologi saat glukosa sangat rendah. Pengambilan hanya dilakukan bila tidak menunda koreksi pada pasien tidak stabil.

**Keracunan sulfonilurea:** oktreotid ditampilkan hanya sebagai terapi khusus untuk hipoglikemia berulang akibat toksisitas sulfonilurea, bukan terapi rutin. Contoh regimen RCH dewasa dan anak disertai catatan perlu konsultasi toksikologi dan observasi rumah sakit. RCH menyebut dewasa/remaja 50 mcg IV bolus lalu 25 mcg/jam infus (atau 50 mcg SC tiap 8 jam); anak 1 mcg/kg IV bolus (maks 50 mcg) lalu 1 mcg/kg/jam (maks 25 mcg/jam), atau 1–2 mcg/kg SC tiap 8 jam (maks 50 mcg/dosis). Ini protokol toksikologi setempat, bukan standar universal.

### MODY dan LADA — pembeda lebih rinci

- MODY kini membedakan GCK (hiperglikemia ringan stabil, umumnya tidak memerlukan obat di luar kehamilan), HNF1A/HNF4A (sering sensitif terhadap sulfonilurea, titrasi hati-hati), dan HNF1B (sering disertai kelainan ginjal/genital/pankreas dan dapat membutuhkan insulin). Tidak semua MODY diperlakukan sama.
- LADA kini memiliki kerangka C-peptide konsensus panel ahli: <0,3 nmol/L, 0,3–0,7 nmol/L (gray area), dan >0,7 nmol/L. Angka bukan cut-off universal; interpretasi bersama glukosa saat pengambilan, fungsi ginjal, autoantibodi, dan gambaran klinis.

### Status glosarium dan navigasi

- `clinical-glossary.json`: 74 istilah. Topic ID dinormalisasi dengan slug pada halaman aktif: `hypoglycemia`, `diabetic-ketoacidosis`, dan `chronic-diabetes-complications`.
- `endocrine-glossary.json`: 188 istilah. Ditambah istilah critical sample, GIR, glucose gel, C-peptide acak, GCK, HNF1B-MODY, ketoasidosis euglikemik, dan istilah emergensi.
- Tombol kembali di halaman materi menggunakan `history.back()` untuk kunjungan same-origin; bila riwayat tidak tersedia, fallback menuju `index.html#page-library`. Dashboard menyimpan mode Clinical/Preclinical, kategori, pencarian, dan view Library. Ini lolos pemeriksaan kode; perlu diuji dengan klik nyata setelah deployment.

## 8. Gap yang masih terbuka — jangan klaim materi sudah “100% lengkap”

Audit ini memperbaiki kekurangan besar yang ditemukan, tetapi tidak mungkin menjamin tidak ada informasi yang terlewat tanpa review klinis independen dan pemeriksaan satu-per-satu terhadap seluruh subbab. Gap prioritas yang masih perlu dibuat sebagai modul tersendiri:

| Area | Gap berikutnya |
|---|---|
| DM tipe 1 | Sick-day rules, ketone testing, carbohydrate counting yang lebih rinci, insulin pump/AID troubleshooting, edukasi transisi dewasa-anak. |
| DM tipe 2 | Individualisasi terapi kardiorenal dan algoritme titrasi obat/insulin menurut pedoman lokal; frailty dan lansia. |
| Hipoglikemia | Modul khusus neonatal, hipoglikemia non-diabetes/insulinoma, critical sample pediatri lebih rinci, serta protokol lokal tiap fasilitas. |
| DKA/HHS | Modul DKA/HHS pediatrik terpisah (dengan cerebral injury monitoring); halaman saat ini hanya dewasa. |
| DM gestasional | Titrasi insulin per pola glukosa dan protokol obstetri, timing persalinan, pemantauan neonatus, serta follow-up pascapersalinan yang lebih detail. |
| Komplikasi DM | Ulkus kaki terinfeksi/osteomielitis, klasifikasi infeksi, antibiotik berdasarkan kultur/antibiogram, PAD dan revaskularisasi sebagai modul tersendiri. |
| Tiroid | Nodul, skoring USG, Bethesda, kanker tiroid, dan thyroiditis sebagai modul mandiri. |
| Tiroid pediatrik | Congenital hypothyroidism, hipertiroid neonatal, dan kelainan tiroid anak. |
| Adrenal/paratiroid/hipofisis | Cushing, Addison, krisis adrenal, hiperaldosteronisme, CAH, hiper/hipoparatiroid, prolaktinoma, akromegali, DI/SIADH/CSWS masih perlu dibuat sebagai modul Clinical penuh. |
| Preclinical | Glosarium sudah bertambah, tetapi setiap 9 unit/37 subbab masih perlu audit konten mendalam dan review silang dengan textbook/guideline. |

Status seluruh bank soal tetap `draft-review-needed`. Review klinisi/dosen, uji browser desktop/mobile, dan uji navigasi real setelah deployment masih merupakan syarat sebelum materi diberi label siap-final.
