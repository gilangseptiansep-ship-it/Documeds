# DOCUMEDS Assessment Engine — Validation Report

Tanggal audit statis: 3 Desember 2026  
Basis: bank data kumulatif Documeds setelah audit konten klinis v18. Hitungan berikut adalah kondisi paket saat audit, bukan jumlah soal yang sudah disetujui secara akademik.

## 1. Hitungan bank saat audit

| Bank | Jumlah |
|---|---:|
| Soal Preclinical Endocrine | 100 |
| Soal Clinical Endocrine | 69 |
| **Total soal** | **169** |
| Recall Preclinical (kanonis di Exam Center) | 100 |
| Recall Clinical | 74 |
| **Total recall di Exam Center** | **174** |
| Slot TO yang direncanakan | 10 |
| Paket TO yang disetujui/aktif | 0 |

Rincian 69 soal klinis: DM2 10, DKA/HHS 10, hipoglikemia 10, komplikasi kronis 8, DM1 3, MODY/LADA 5, DM gestasional 3, hipertiroidisme 10, dan hipotiroidisme 10.

`data/exams/recall-bank.json` adalah sumber recall yang dipakai Exam Center (174 kartu: 100 preclinical + 74 clinical). `data/endocrine-recall.json` berisi 100 kartu preclinical yang juga dipakai halaman belajar Endokrin; ID-nya merupakan salinan dari 100 kartu preclinical pada recall-bank, jadi tidak dihitung dua kali dalam total produk.

## 2. Pemeriksaan data

- Semua 169 soal memiliki ID unik secara global pada bank yang dimuat.
- Semua 169 soal memiliki tepat satu opsi bertanda benar.
- Semua soal memiliki minimal empat opsi.
- Semua opsi pada setiap soal memiliki penjelasan.
- Semua soal memiliki daftar referensi.
- Seluruh 169 soal berstatus `draft-review-needed`; tidak ada klaim bahwa bank ini sudah direview independen.
- 174 kartu pada `recall-bank.json` memiliki ID unik. Seluruh kartu recall klinis dan preklinis memiliki `reviewStatus`; seluruhnya tetap `draft-review-needed` sampai ada review independen.
- Metadata `question-bank-meta.json` diperiksa agar sesuai dengan jumlah bank saat audit.

## 3. Uji teknis statis v10

Hasil pemeriksaan statis pada paket audit v18:

- JSON: seluruh berkas dapat diparse.
- JavaScript: seluruh berkas eksternal lolos `node --check`.
- SVG: seluruh ilustrasi dapat diparse sebagai XML.
- HTML: seluruh halaman aktif dapat diparse.
- Rute dan aset lokal: diperiksa; tidak ada rujukan ke tiga file snapshot dashboard yang dihapus.
- `.nojekyll` tetap tersedia pada root repository.

## 4. Batas validasi dan review

- Validasi statis bukan pengganti smoke test di browser pada GitHub Pages.
- Kunci, rasional, dosis, dan rekomendasi klinis belum melewati review independen menyeluruh oleh dokter/dosen.
- Status `draft-review-needed` harus dipertahankan sampai reviewer, tanggal, dan ruang lingkup review benar-benar tercatat.
- Label difficulty/analysis/application adalah klasifikasi editorial; bukan bukti validitas psikometrik atau bahwa soal sudah teruji sebagai HOTS.
- Hasil latihan hanya menggambarkan performa pada bank yang tersedia, bukan NBL resmi atau prediksi kelulusan UKMPPD.
- Sepuluh slot TO tetap terkunci sampai setiap paket memenuhi target 150 soal unik, seluruh rasional dan referensi lengkap, serta review akademik/klinis selesai.

## 5. Smoke test setelah deploy

1. Buka dashboard dan coba sapaan waktu serta kartu “Lanjutkan belajar”.
2. Buka satu halaman Preclinical dan satu halaman Clinical.
3. Mulai Quiz Arena dengan 5 soal preclinical dan 5 soal clinical.
4. Selesaikan satu sesi dan cek pembahasan semua opsi.
5. Buka Recall Center; coba Again/Hard/Good/Easy dan pastikan jadwal tersimpan.
6. Buka Visual Learning dan beberapa tautan sumber.
7. Uji pada desktop dan ponsel, lalu periksa Console browser.


## 6. Penambahan setelah audit konten v18

- Hipoglikemia kini memiliki jalur yang dibedakan secara eksplisit: dewasa dengan diabetes (PERKENI 2024), anak/remaja dengan diabetes (ISPAD 2022), dan anak tanpa diabetes pada hipoglikemia akut (contoh protokol UCSF, pembaruan Juni 2025). Dosis pada tiap jalur tidak boleh dipertukarkan.
- Ditambahkan konteks critical sample untuk hipoglikemia spontan yang belum jelas penyebabnya pada anak; pengambilan tidak boleh menunda koreksi pada pasien tidak stabil.
- Materi MODY diperinci menurut GCK, HNF1A, HNF4A, dan HNF1B. Materi LADA dilengkapi kerangka C-peptide panel ahli (2020), dengan catatan bahwa angka harus dibaca bersama glukosa saat sampel dan fungsi ginjal.
- Bank bertambah menjadi 169 soal (100 preclinical + 69 clinical) dan 174 kartu recall (100 preclinical + 74 clinical). Dua soal dan dua recall terbaru membahas subtipe MODY/LADA serta pemilihan dosis dextrose pada anak tanpa diabetes. Semua tetap `draft-review-needed`.
- Kamus DOKI: 74 istilah klinis dan 188 istilah pada kamus Preclinical. Topic ID klinis dinormalisasi agar istilah muncul pada halaman yang sesuai.
- Navigasi Kembali telah diperiksa pada kode: browser history dipakai bila tersedia; fallback kembali ke `index.html#page-library`, dengan mode/kategori/pencarian Library disimpan di sessionStorage. Pengujian klik manual sesudah deployment tetap wajib.
