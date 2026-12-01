# DOCUMEDS Assessment Engine — Validation Report

Tanggal: 1 Desember 2026

## Pemeriksaan data
- Preclinical Endocrine quiz: 100 item.
- Clinical DM2 quiz: 10 item.
- Total bank soal pilot: 110 item.
- Preclinical recall: 100 kartu.
- Clinical DM2 recall: 12 kartu.
- Total recall: 112 kartu.
- Semua item soal memiliki tepat satu opsi benar, minimal empat opsi, rasional untuk tiap opsi, key point, dan sumber yang tercantum.
- ID recall unik.
- TO: 10 slot × target 150 soal unik; 0 paket aktif (seluruhnya terkunci). Durasi dan distribusi blueprint belum dikunci.

## Pemeriksaan teknis
- JSON: lulus parse.
- JavaScript inline (homepage dan Exam Center): lulus `node --check`.
- HTML: diperiksa dengan parser.
- Path aset lokal: diperiksa; template tidak lagi memuat path gambar placeholder yang rusak.
- Uji browser simulasi dengan data lokal: lulus untuk memuat bank; filter unit/subbab preklinik; filter subtopik klinis; memulai Quiz Arena; feedback instan; menyelesaikan ujian; analisis per topik; menampilkan 10 slot TO terkunci; filter recall klinis; membalik kartu; menyimpan penilaian recall; dan Ujian Blok per unit/subbab dengan pembahasan setelah semua soal.

## Batas validasi
- Uji browser lokal bukan pengganti uji langsung pada GitHub Pages di perangkat pengguna.
- Kunci dan rasional bank soal masih berstatus `draft-review-needed`; belum ada review independen menyeluruh oleh dosen/klinisi.
- Label `analysis` atau `application` adalah klasifikasi editorial awal, bukan bukti bahwa item sudah lolos validasi psikometrik atau HOTS.
- Nilai adalah persentase dari bank yang dikerjakan, bukan NBL resmi atau prediksi kelulusan UKMPPD.
