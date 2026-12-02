# DOCUMEDS Assessment Engine — Validation Report

Tanggal audit statis: 3 Desember 2026  
Basis: berkas pada paket Documeds Dashboard Engagement v9 sebelum penambahan dokumentasi v10.

## 1. Hitungan bank saat audit

| Bank | Jumlah |
|---|---:|
| Soal Preclinical Endocrine | 100 |
| Soal Clinical Endocrine | 43 |
| **Total soal** | **143** |
| Recall Preclinical (kanonis di Exam Center) | 100 |
| Recall Clinical | 48 |
| **Total recall di Exam Center** | **148** |
| Slot TO yang direncanakan | 10 |
| Paket TO yang disetujui/aktif | 0 |

Rincian 43 soal klinis: DM2 10, DKA/HHS 10, hipoglikemia 6, komplikasi kronis 8, DM1 3, MODY/LADA 3, dan DM gestasional 3.

`data/exams/recall-bank.json` adalah sumber recall yang dipakai Exam Center (148 kartu: 100 preclinical + 48 clinical). `data/endocrine-recall.json` berisi 100 kartu preclinical yang juga dipakai halaman belajar Endokrin; ID-nya merupakan salinan dari 100 kartu preclinical pada recall-bank, jadi tidak dihitung dua kali dalam total produk.

## 2. Pemeriksaan data

- Semua 143 soal memiliki ID unik secara global pada bank yang dimuat.
- Semua 143 soal memiliki tepat satu opsi bertanda benar.
- Semua soal memiliki minimal empat opsi.
- Semua opsi pada setiap soal memiliki penjelasan.
- Semua soal memiliki daftar referensi.
- Seluruh 143 soal berstatus `draft-review-needed`; tidak ada klaim bahwa bank ini sudah direview independen.
- 148 kartu pada `recall-bank.json` memiliki ID unik. Dua belas kartu recall klinis DM2 yang lebih lama sebelumnya belum memiliki `reviewStatus`; pada paket v10 statusnya dinormalisasi menjadi `draft-review-needed`.
- Metadata `question-bank-meta.json` diperiksa agar sesuai dengan jumlah bank saat audit.

## 3. Uji teknis statis v10

Hasil pemeriksaan setelah perubahan dokumentasi dan pembersihan snapshot lama:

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
