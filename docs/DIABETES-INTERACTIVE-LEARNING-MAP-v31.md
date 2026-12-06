# Diabetes Mellitus — Interactive Learning Map (v31)

## Tujuan

Peta belajar interaktif menjadi pintu masuk untuk menghubungkan konsep, diagnosis, tatalaksana, algoritma terapi, komplikasi, hipoglikemia, serta KAD/HHS dengan materi Clinical Library yang sudah ada. Peta tidak menggantikan halaman materi lengkap.

## Struktur

- `pages/diabetes-learning-map.html` — halaman peta dan modal penjelasan cepat.
- `data/diabetes-learning-map.json` — struktur 7 cabang, 65 node, ringkasan, kata kunci, gambar, dan target materi penuh.
- `assets/css/diabetes-learning-map.css` — gaya peta, popup, decision explorer, CTA materi, dan layout responsif.
- `assets/js/diabetes-learning-map.js` — render cabang, pencarian, modal, navigasi node, progress, penyimpanan Recall/My Notes, dan mini clinical challenge.

## Tujuh cabang

A. Konsep dasar DM — klasifikasi, DM1/DM2, GDM, MODY/LADA, 4P, C-peptide, dan catatan uji Benedict.
B. Diagnosis DM — gejala klasik, glukosa plasma sewaktu, GDP, HbA1c, TTGO, prediabetes, konfirmasi, dan batasan interpretasi.
C. Tatalaksana DM — gaya hidup, aktivitas fisik, biguanide, TZD, sulfonilurea, glinide, alpha-glucosidase inhibitor, DPP-4 inhibitor, SGLT-2 inhibitor, GLP-1 RA, dan insulin.
D. Algoritma pengobatan — algoritma PERKENI 2019 sebagai referensi historis, intensifikasi mono/dual/triple, jalur kardiorenal terkini, dan konsep insulin.
E. Komplikasi — akut, mikroangiopati, retinopati, penyakit ginjal diabetik, neuropati, makroangiopati, CAD, stroke, PAD, kaki diabetik/gangren.
F. Hipoglikemia — level, penyebab, gejala, jalur dewasa sadar/tidak sadar, aturan 15–15, glukagon, dextrose IV dewasa, dan jalur pediatrik terpisah.
G. KAD & HHS — mekanisme, kriteria, pembeda, pencetus, ABC/cairan, kalium, insulin, dekstrosa/monitoring, bikarbonat, dan resolusi.

## Navigasi dan interaksi

- Klik tiap node untuk membuka quick view: penjelasan, alasan, analogi, memory tip DOKI, keyword, dan clinical pearl.
- `Baca materi lengkap` mengarah ke artikel Clinical atau Katalog Obat yang sudah ada.
- Ada pencarian, tombol konsep sebelumnya/berikutnya, keyboard arrow navigation, Escape untuk tutup, penanda dipelajari, daftar review, dan status materi lengkap dibuka.
- Penyimpanan menggunakan prefix `documeds.v1.` yang juga digunakan oleh materi/dashboard.
- `Tambah ke Recall` menulis kartu ke `documeds.v1.customRecallCards`; Exam Center membaca kartu tersebut saat memuat Recall Center.
- `Simpan ke My Notes` menambah ringkasan ke `documeds.v1.notes`, yaitu penyimpanan catatan yang dipakai dashboard.
- Aktivitas peta memperbarui `documeds.v1.activityDays`.
- Dua decision explorer membantu memilih jalur diagnosis (gejala klasik vs tanpa gejala) dan memahami prioritas pertimbangan terapi DM2. Hasilnya adalah ringkasan edukatif, bukan instruksi terapi individual.

## Materi dan referensi visual

Materi penuh tetap berada pada halaman Clinical yang telah ada: DM1, DM2, GDM, MODY/LADA, hipoglikemia, kegawatdaruratan hiperglikemik, komplikasi kronis, dan Katalog Obat. Halaman-halaman tersebut mendapat CTA untuk kembali ke peta.

Lima infografis unggahan pengguna ditampilkan pada galeri referensi. Untuk hipoglikemia dan KAD/HHS, peta juga memakai diagram SVG lokal yang sudah tersedia pada proyek. Bagan diagnosis, farmakologi, dan algoritma terapi disusun sebagai node interaktif dari spesifikasi tertulis dan referensi pedoman; tidak diklaim sebagai gambar sumber yang tidak tersedia.

## Keselamatan medis

- Ambang diagnosis DM dan prediabetes ditulis dengan konteks ADA Standards of Care 2026. Tanpa hiperglikemia tegas, hasil abnormal harus dikonfirmasi.
- C-peptide diinterpretasikan dengan konteks glukosa saat pengambilan, terapi insulin, dan keadaan klinis; bukan tes skrining universal.
- Uji Benedict/glukosuria dipertahankan sebagai catatan historis pembelajaran, bukan tes diagnosis DM rutin.
- Algoritma PERKENI 2019 diberi label historis. Pembaruan dibedakan secara eksplisit menggunakan pedoman PERKENI DMT2 2024 dan ADA 2026.
- Obat kelas DM2 tidak dinyatakan saling dapat dipertukarkan. Pemilihan obat dipengaruhi ASCVD, gagal jantung, CKD, berat badan, risiko hipoglikemia, fungsi ginjal/hati, kontraindikasi, biaya, dan preferensi.
- Jalur hipoglikemia dewasa dan pediatrik dipisahkan. Dosis, konsentrasi, rute, dan interval harus mengikuti protokol yang sesuai pasien/fasilitas.
- KAD/HHS menggunakan konsensus dewasa 2024 untuk kriteria diagnostik dan prinsip umum. Pengelolaan kalium, insulin, cairan, bikarbonat, dan monitoring tidak diperlakukan sebagai order pasien otomatis.

## Sumber utama

1. ADA. *Standards of Care in Diabetes—2026*: Diagnosis & Classification. https://doi.org/10.2337/dc26-S002
2. ADA. *Standards of Care in Diabetes—2026*: Pharmacologic Approaches. https://doi.org/10.2337/dc26-S009
3. ADA. *Standards of Care in Diabetes—2026*: Glycemic Goals and Hypoglycemia. https://doi.org/10.2337/dc26-S006
4. PERKENI. *Pedoman Pengelolaan dan Pencegahan Diabetes Melitus Tipe 2 Dewasa di Indonesia 2024*. https://pbperkeni.or.id/wp-content/uploads/2025/08/DMT2-2024-Protected.pdf
5. Umpierrez et al. *Hyperglycemic Crises in Adults With Diabetes: A Consensus Report* (2024). https://doi.org/10.2337/dci24-0032

## QA yang masih diperlukan

Kontrol DOM, tautan lokal, target artikel, struktur JSON, dan sintaks JavaScript diverifikasi secara statis. Uji visual end-to-end desktop/mobile tetap perlu dilakukan setelah deployment pada GitHub Pages di browser pengguna. Isi klinis perlu review akademik/klinisi independen sebelum digunakan sebagai panduan pelayanan.
