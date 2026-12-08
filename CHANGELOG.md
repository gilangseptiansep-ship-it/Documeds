## v46 — Koreksi arah panah diagram SVG (9 Desember 2026)
- Memperbaiki peta komplikasi kronis diabetes dengan membangun ulang konektor sebagai trunk dan cabang panah terpisah. Panah kini berakhir tepat di batas kartu Mikrovaskular/Makrovaskular dan tiap kartu organ; jalur neuropati dan PAD bertemu pada satu garis pengumpul lalu satu panah menuju risiko kaki diabetik.
- Memperbaiki pola serupa pada peta sistem endokrin, sumbu HPT, dan diagram autoimunitas DM tipe 1. Setiap konektor yang membutuhkan kepala panah sekarang merupakan path mandiri; tidak ada lagi beberapa subpath yang berbagi satu `marker-end`.
- Menambahkan nama aset berversi `*-v46.svg` dan memperbarui referensi materi agar cache browser/GitHub Pages tidak terus menampilkan diagram lama.
- Konten medis, soal, profil, progres, dan aset DOKI tidak diubah.
- Validasi: seluruh SVG diparse dan dirender; empat diagram yang diperbaiki ditinjau sebagai hasil render. JavaScript/JSON/CSS/HTML serta referensi lokal diperiksa ulang.

# Changelog

## v44 — Compact Mind Map Header & Independent Expandable Cards
- Reduced the Diabetes Mind Map header and progress area to a compact layout while retaining DOKI, breadcrumb, search, navigation, and learning progress.
- Fixed the branch-card expansion issue caused by CSS Grid `align-items: stretch`; expanded branches now grow independently without stretching closed siblings.
- Added a shared disclosure-grid isolation stylesheet to all active pages and materials.
- No clinical content, learning storage keys, question banks, or DOKI assets changed.


## v41 — Header minimalis dan indikator konteks lintas modul (8 Desember 2026)
- Memadatkan hero seluruh materi Clinical: padding, judul, subtitle, badge, panel DOKI, tombol progres, dan shortcut Mind Map dibuat lebih ringkas agar area belajar langsung terlihat.
- Menambahkan baris konteks di atas materi: tombol Kembali, breadcrumb lokasi, serta indikator tab aktif (Quick Learn/Deep Learn). Tombol Kembali memakai `data-smart-back` sehingga riwayat halaman sebelumnya tetap dipakai dengan fallback ke Library.
- Menyamakan irama header Preclinical Endokrin dengan materi Clinical; indikator konteks memperlihatkan unit dan tab aktif (Materi, Quiz Arena, Recall Center, Medical Glossary, atau Visual Lab).
- Merapikan header modul dalam aplikasi: Dashboard hero, Mind Map Library, Mind Map DM, Drug & Dose Lab, Visual Learning, dan Exam Center dipadatkan tanpa mengubah isi modul.
- Menambahkan stylesheet berversi `doki-compact-system-v41.css?v=41` untuk mengurangi risiko browser/GitHub Pages memakai CSS lama; menambahkan helper `doki-compact-context-v41.js` untuk memperbarui label tab secara langsung.
- Tidak mengubah materi, bank soal, data profil/progres, algoritma Mind Map, resep, maupun aset DOKI. Hash 42 berkas data dan aset DOKI sama dengan paket v40.
- Validasi: 23 HTML, 25 JavaScript, 24 CSS, dan 26 JSON diperiksa; tidak ada error sintaks, duplikasi ID, atau referensi lokal hilang. Seluruh 23 halaman merespons HTTP 200 pada server lokal. Screenshot otomatis tidak berhasil dibuat karena proses Chromium hang pada lingkungan build; hasil visual akhir perlu diverifikasi setelah deployment.

## v38 — DOKI Hero Section
- Integrated the supplied DOKI hero layout into active Clinical and Preclinical Endocrine material pages.
- Added scoped responsive styles to avoid conflicts with the global application layout.
- Connected completion, bookmark, and progress status controls to existing material persistence hooks.
- Added contextual Mind Map links and updated the material template for future pages.
- Validation: 23 HTML pages parsed with no duplicate IDs or missing local references; 22 JavaScript files pass syntax checks; 22 CSS files are present and the new stylesheet parses; Clinical progress/bookmark hooks and HTTP smoke checks pass.

## v37 — Popup istilah, profil bersama, dan Visual Learning (8 Desember 2026)
- Menambahkan popup istilah medis langsung di halaman melalui `assets/js/inline-term-popups.js` dan `assets/css/inline-term-popups.css`. Istilah dapat diketuk untuk membuka definisi singkat dan versi bahasa sederhana tanpa berpindah ke halaman glosarium.
- Menambahkan auto-link istilah dari kamus sesuai topik Clinical atau Preclinical; maksimal 30 istilah relevan pertama per kontainer agar penanda tetap membantu tanpa membuat halaman terlalu ramai. Elemen `data-term` yang sudah ada tetap dapat membuka popup dengan definisi kontekstual.
- Kamus Clinical diperluas dengan istilah yang relevan untuk DM gestasional dan MODY/LADA, termasuk plasenta, hPL, resistensi insulin, postpartum, hipoglikemia neonatal, monogenik, autosomal dominan, HNF1A-MODY, HNF4A-MODY, dan GCK-MODY. Glosarium Preclinical tetap digunakan sesuai unit dan diperbarui ulang setiap kali konten unit berganti.
- Menambahkan helper `assets/js/profile-sync.js` sebagai sumber tunggal nama profil pada dashboard dan 18 halaman bermenu shell. Helper membaca/menulis format kanonis `documeds.v1.name`, mendukung migrasi dari beberapa key lama, menyinkronkan perubahan antarhalaman/tab pada origin yang sama, dan tidak menulis nilai default ketika profil belum diisi.
- Menyusun ulang Visual Learning menjadi galeri visual yang lebih terarah: kartu anatomi/histologi, diagram interaktif sumbu HPT, tujuh visual Diabetes, filter kategori, pencarian, pembesaran gambar, serta tautan ke materi terkait. Daftar tautan video yang tidak relevan dihilangkan; tautan sumber/lisensi visual tetap tersedia saat diperlukan.
- Memastikan infografis DM gestasional dan MODY/LADA tetap tertanam di materi Clinical lengkap, bukan hanya di Mind Map atau Visual Learning.
- Validasi statis: 24 file JavaScript lolos `node --check`, 26 JSON valid, 21 CSS berhasil diparse, 23 HTML diperiksa tanpa ID duplikat atau rujukan lokal hilang; 18 halaman shell masing-masing memuat tepat satu helper profil dan satu popup istilah. Smoke test helper profil mengonfirmasi nama tersimpan dapat dibaca, perubahan ditulis dalam format kanonis, dan fallback tidak menimpa storage.
- Uji HTTP lokal untuk halaman serta aset utama berhasil. Uji visual dan interaksi browser menyeluruh belum diselesaikan karena Chromium pada lingkungan build tidak berjalan stabil. Sinkronisasi profil memakai `localStorage` browser pada origin yang sama; bukan sinkronisasi akun/cloud lintas perangkat.

## v37 — Inline Term Popups, Shared Profile & Visual Learning Refresh
- Istilah medis penting dapat diketuk untuk membuka popup singkat tanpa berpindah halaman atau tab.
- Popup dipasang pada materi Clinical (termasuk DMG dan MODY/LADA) dan Preclinical Endokrin; setiap unit Preclinical mengikat ulang glosarium kontekstual.
- Nama profil disatukan melalui `documeds.v1.name` di dashboard dan modul mandiri, dengan sinkronisasi lintas halaman/tab.
- Visual Learning dirapikan: media memenuhi area kartu, margin figure bawaan direset, dan grid mengikuti jumlah konten.

## v36 — Perbaikan ruang kosong dan grid konten lintas modul (7 Desember 2026)
- Menemukan penyebab ruang kosong pada visual Preclinical: komponen media/video memakai grid dua kolom tetap meskipun hanya ada satu kartu. Grid media kini memakai `auto-fit` sehingga satu item menggunakan lebar kontainer, sementara beberapa item tetap tersusun responsif.
- Memperbaiki daftar istilah anatomi/histologi: kolom istilah dan definisi kini menggunakan lebar minimum yang aman dan beralih menjadi susunan vertikal ketika kartu terlalu sempit, sehingga teks tidak patah per karakter.
- Memperbaiki renderer media agar tidak menghasilkan kontainer grid kosong ketika suatu subbab hanya memiliki video atau hanya visual.
- Menambahkan aturan satu-kartu-satu-baris untuk grid konten umum lintas Dashboard, materi Clinical/Preclinical, Mind Map, Katalog Obat, Exam Center, dan Visual Learning.
- Memastikan Visual Learning Center memuat stylesheet komponen media yang sama dengan modul materi.
- Data materi, bank soal, profil obat, file DOKI, gambar, dan sistem progres tidak diubah.
- Validasi JavaScript, JSON, CSS, ID HTML, dan jalur aset lokal dilakukan. Render Chromium visual otomatis tidak tersedia karena proses browser hang pada lingkungan build; uji tampilan akhir tetap disarankan setelah deployment.

## v33 — Perbaikan navigasi Mind Map dan visual DM gestasional/MODY/LADA (7 Desember 2026)
- Menambahkan tombol kembali berbasis riwayat pada halaman katalog Mind Map dan halaman peta konsep; fallback selalu tersedia jika halaman dibuka langsung.
- Meneruskan asal navigasi (`clinical-library`, `preclinical-library`, `mind-map-hub`, atau `clinical-material`) agar tombol kembali mengarah ke tempat yang tepat dan mengembalikan konteks dashboard.
- Menyamakan nama item sidebar menjadi “Mind Map si DOKI”; tidak lagi menampilkan label “Peta Diabetes” untuk halaman peta yang sama. Breadcrumb disederhanakan menjadi Beranda → Mind Map si DOKI → nama peta yang sedang dibuka.
- Memperbaiki tautan Knowledge Bridge Preclinical agar membuka Mind Map Regulasi Glukosa & Insulin, bukan Mind Map DM.
- Menambahkan infografis DM Gestasional ke materi DMG, dan infografis DMG/MODY/LADA ke materi diabetes khusus; keduanya ditampilkan dalam accordion yang dapat dibuka serta tautan gambar ukuran penuh.
- Menambahkan kedua visual sebagai gambar terkait pada node DMG dan Tipe Spesifik Lain di Mind Map DM, serta ke galeri referensi peta.
- Catatan pendamping menjelaskan bahwa visual adalah ringkasan belajar; kriteria/terapi tetap mengikuti pembahasan lengkap dan konteks pedoman.

## v30 — Integrasi infografis diabetes dari pengguna (7 Desember 2026)
- Menambahkan lima infografis lokal ke lokasi materi yang relevan: regulasi glukosa normal (Preclinical Visual Lab), perbandingan normal/DM1/DM2, mekanisme DM2, DM1, dan komplikasi kronis DM.
- Infografis ditampilkan responsif, menggunakan lazy loading, teks alternatif, caption, dan tautan untuk membuka gambar ukuran penuh.
- Menambahkan catatan klinis di bawah visual untuk mencegah pembacaan simplifikasi secara literal: rentang glukosa 70–130 mg/dL, usia onset DM2, pemilihan metformin/obat kardiorenal, dan target HbA1c.
- Menjaga gambar unggahan tetap utuh; tidak melakukan edit pada infografis. Konten rinci, tatalaksana, dan sumber pada materi utama tetap menjadi rujukan penjelasan.


## v29 — Integrasi materi DM tipe 1 dari referensi tambahan
- Mengambil pendekatan penjelasan sebab-akibat gejala (poliuria, polidipsia, polifagia/penurunan BB) dan mengintegrasikannya ke Deep Learn tanpa menduplikasi materi yang sudah ada.
- Menambahkan istilah interaktif yang dapat diketuk untuk membuka penjelasan singkat, serta indikator progres membaca pada halaman materi.
- Memperjelas bahwa autoantibodi merupakan penanda autoimunitas; tidak tepat menyederhanakannya sebagai satu-satunya penyebab langsung destruksi sel beta.
- Menandai bahwa angka kerusakan 80% bukan ambang universal dan honeymoon/remisi parsial terjadi setelah diagnosis/terapi, bukan fase sebelum gejala.
- Tidak mengganti DOKI 6-Lapis, materi diagnosis, tatalaksana, dosis, clinical case, atau bank soal yang sudah ada.


## v28 — Penerapan UI referensi ke seluruh DocuMeds (7 Desember 2026)

- Mengganti struktur sidebar utama mengikuti kode referensi: logo DOCUMEDS, grup Learning Space, Perpustakaan, dan Ujian, dengan item navigasi yang terhubung ke fitur DocuMeds yang sudah ada.
- Mengubah topbar menjadi pencarian materi, tanggal lokal, notifikasi, dan profil; pencarian dapat membuka menu atau heading yang cocok.
- Menyusun ulang hero dashboard dan empat kartu statistik mengikuti struktur referensi; emote DOKI tetap menjadi ilustrasi utama dan pesan penyemangat DOKI tetap ditampilkan.
- Menata kartu, tombol, tab, input, dan section-intro secara konsisten sesuai palet emerald, sky, gold, coral, lavender serta font Plus Jakarta Sans dari referensi.
- Menambahkan shared navigation shell untuk Drug & Dose Lab/Katalog Obat, Exam Center, Visual Learning, dan seluruh halaman materi preclinical/clinical agar layout sidebar dan topbar konsisten.
- Menyembunyikan topbar internal Exam Center saat mode embed supaya tidak muncul header ganda di Recall Cards dan Quiz Arena.
- Mempertahankan bank soal, data, konten materi, fitur resep multi-obat, progres belajar, seluruh 18 aset DOKI, mood dan teks penyemangat.
- Pengujian statis JavaScript, JSON, ID HTML, serta referensi CSS/JS lokal lulus. Pengujian browser otomatis tidak dapat diselesaikan karena akses browser ke server lokal diblokir oleh lingkungan; verifikasi visual akhir tetap perlu dilakukan di browser/GitHub Pages.

## v23 — Dashboard, Daily Dose, Clinical Drug Library, dan Simulasi Resep (6 Desember 2026)

- Menyegarkan dashboard agar lebih hidup dan nyaman, serta menambahkan shortcut dan tab Simulasi Resep.
- Memperluas Medical Daily Dose menjadi 64 clinical pearls lintas sistem; tersedia navigasi sebelumnya/berikutnya, acak, pencarian, dan daftar topik.
- Menambahkan preset Study Planner 3, 7, 14, dan 30 hari dengan tanggal yang tetap bisa diedit.
- Merapikan Quiz Arena dengan menghapus dua catatan cakupan yang terlalu panjang dan menampilkan jumlah soal yang tersedia saja.
- Menyusun ulang Drug & Dose Lab sebagai Katalog obat: sistem organ → penyakit → obat → profil. Obat tanpa profil terkurasi ditandai jelas sebagai detail belum tersedia.
- Menambahkan ringkasan indikasi, mekanisme, dosis dewasa, rute, efek samping, kontraindikasi, ADME, keamanan kehamilan/menyusui/anak, perhatian ginjal/hati, dan format resep pada profil yang tersedia.
- Menambahkan kamus singkatan resep, menyesuaikan contoh format dengan lembar resep yang diunggah pengguna, dan menghapus tiga contoh lama yang tidak diinginkan.
- Menambahkan Simulasi Resep di dashboard dengan kasus terpandu dan mode bebas. Penilaian memisahkan kelengkapan format (85 poin) dan kecocokan resep terhadap skenario (15 poin).
- Katalog profil terperinci belum diperluas di luar 19 profil Endokrin yang sudah ada; indeks lintas sistem bukan pengganti profil dosis yang dikurasi.

## v21 — DOKI Drug & Dose Lab lintas sistem
- Menambah indeks nama obat per sistem dan diagnosis untuk 12 bidang klinis.
- Menjaga dosis terperinci hanya pada profil yang memiliki sumber terverifikasi; indeks lain tidak menampilkan angka dosis mentah.
- Menambah Prescription Lab dengan contoh format resep dewasa, instruksi D10 dewasa, dan template perhitungan pediatri.
- Memadatkan kartu profil obat; detail kontraindikasi, populasi khusus, ginjal/hati, monitoring, dan sumber dapat dibuka.
- Memindahkan ringkasan obat ke dekat bagian tatalaksana pada sembilan halaman Clinical Endokrin.
- Menambah tombol kembali berbasis riwayat dan navigasi halaman sebelumnya/berikutnya.
- Menghapus teks footer yang tidak relevan dan memperjelas status indeks.


## v20 — DOKI Drug & Dose Lab
- Added dedicated Endocrine Drug & Dose Lab with searchable drug profiles.
- Added weight-based dose, GIR, and dextrose concentration calculators; calculators compute only from user-entered prescribed/protocol doses.
- Added separate pregnancy, lactation, pediatric, renal and hepatic safety notes. Explained legacy FDA A/B/C/D/X letters and current PLLR narrative labeling.
- Embedded topic-specific medication summaries into all 9 active Clinical Endocrine pages and added Preclinical pharmacology link.
- Reviewed medication references; flagged ambiguous units and non-universal dosing instructions before publication.
- Added source audit and references in docs/DRUG-LIST-REVIEW-v20.md.

# Changelog

## v23 — Dashboard, Daily Dose, Clinical Drug Library, dan Simulasi Resep (6 Desember 2026)

- Menyegarkan dashboard agar lebih hidup dan nyaman, serta menambahkan shortcut dan tab Simulasi Resep.
- Memperluas Medical Daily Dose menjadi 64 clinical pearls lintas sistem; tersedia navigasi sebelumnya/berikutnya, acak, pencarian, dan daftar topik.
- Menambahkan preset Study Planner 3, 7, 14, dan 30 hari dengan tanggal yang tetap bisa diedit.
- Merapikan Quiz Arena dengan menghapus dua catatan cakupan yang terlalu panjang dan menampilkan jumlah soal yang tersedia saja.
- Menyusun ulang Drug & Dose Lab sebagai Katalog obat: sistem organ → penyakit → obat → profil. Obat tanpa profil terkurasi ditandai jelas sebagai detail belum tersedia.
- Menambahkan ringkasan indikasi, mekanisme, dosis dewasa, rute, efek samping, kontraindikasi, ADME, keamanan kehamilan/menyusui/anak, perhatian ginjal/hati, dan format resep pada profil yang tersedia.
- Menambahkan kamus singkatan resep, menyesuaikan contoh format dengan lembar resep yang diunggah pengguna, dan menghapus tiga contoh lama yang tidak diinginkan.
- Menambahkan Simulasi Resep di dashboard dengan kasus terpandu dan mode bebas. Penilaian memisahkan kelengkapan format (85 poin) dan kecocokan resep terhadap skenario (15 poin).
- Katalog profil terperinci belum diperluas di luar 19 profil Endokrin yang sudah ada; indeks lintas sistem bukan pengganti profil dosis yang dikurasi.

## v17 — Clinical page polish and content visibility
- Fixed Deep Learn accordion headings across Clinical pages: removed inline “Buka/Baca” labels and applied a consistent plus/minus control with accessible spacing.
- Removed duplicate open/close controls from the hyperthyroidism page.
- Added visual overview cards to hyperthyroidism and hypothyroidism Deep Learn.
- Placed hypothyroidism body-effects and myxedema-coma illustrations directly inside their relevant subtopics.
- Replaced the generic hypothyroidism YouTube search link with two curated Indonesian videos using click-to-load embeds.
- Added curated Indonesian video embeds to the hyperthyroidism page.
- Fixed Quick Learn navigation targets on the hypothyroidism page and the dashboard brand home anchor.
- Preserved the footer; the supplied third screenshot was only a footer crop and did not show a missing main content section.
- Browser automation was blocked by the execution environment; manual desktop/mobile verification is still required after deployment.

## v16 — Hypothyroidism Visual Learning

- Added three original, local SVG visuals for normal-vs-low thyroid hormone production, systemic hypothyroid effects, and myxedema coma overview.
- Placed visuals in collapsible sections so the main reading flow stays uncluttered.
- Added captions and primary-source attribution; clarified that thyroid size alone does not diagnose hypothyroidism and that myxedema-coma treatment is ICU-led.
- Did not redistribute the three supplied images verbatim because image provenance/license could not be verified; one contains a MedicalNewsToday mark. Original Documeds visuals were created instead.

## v15 — Hipotiroidisme & Koma Miksedema (3 December 2026)
- Menambahkan modul Clinical Library hipotiroidisme dewasa dan koma miksedema dengan DOKI 6-Lapis, bahasa sederhana, analogi “mode hemat energi”, mnemonic LAMBAT, pola lab, pembeda primer/sentral/subklinis, terapi levotiroksin, pemantauan, dan tanda kegawatan.
- Menambahkan tiga diagram SVG orisinal untuk perlambatan metabolisme, pola TSH/FT4, dan alur pengenalan/penanganan awal koma miksedema.
- Mengutamakan PNPK Kemenkes RI 2026 (KMK HK.01.07/MENKES/582/2026) serta konsensus bersama ETA/BTA/Society for Endocrinology 2026; menambahkan NICE NG145 dan pedoman ETA sentral sebagai sumber pendamping.
- Menjelaskan secara transparan variasi regimen levotiroksin dan glukokortikoid pada koma miksedema antara PNPK nasional dan konsensus internasional; semua regimen ditandai sebagai tata laksana HCU/ICU oleh tim spesialis.
- Menambahkan catatan bahwa Indeks Billewicz hanya untuk skrining, bukan diagnosis atau dasar tunggal terapi.
- Menambahkan 10 soal klinis dan 10 recall cards ke Exam Center; seluruh item baru berstatus `draft-review-needed`.
- Menghubungkan halaman baru ke Clinical Library, rute artikel, Exam Center, dan Recall Center; menambahkan tautan silang ke modul hipertiroidisme.
- Memperbarui metadata bank soal menjadi 163 soal dan 168 recall cards.

## v13 — Integrasi gambar tiroid lokal (3 December 2026)
- Menambahkan satu gambar anatomi tiroid normal yang diunggah pengguna ke `assets/images/thyroid/` dan menggunakannya secara lokal di galeri Visual Lab opsional.
- Mengganti dua pemanggilan gambar normal tiroid eksternal pada Preclinical Endocrinology dengan file lokal agar gambar inti tetap tampil saat jaringan ke Servier bermasalah.
- Mempertahankan atribusi Servier Medical Art CC BY 4.0 dan mencatat bahwa gambar ditampilkan dalam versi crop.
- Dua gambar pengguna lainnya belum dipasang ke website publik karena sumber/lisensinya belum terverifikasi; dicatat dalam `docs/MEDIA-SOURCES-AND-LICENSES.md` untuk tindak lanjut.
- Tidak menambahkan galeri besar ke alur materi utama; gambar tetap berada di Visual Lab yang opsional.

## v10 — Product roadmap, developer guide & repository cleanup (3 December 2026)
- Menggabungkan strategi produk dari audit tambahan: fokus pada materi yang mudah dipahami, kredibilitas sumber/review, pengalaman gratis tanpa kewajiban login, dan siklus belajar materi → quiz → recall → progres.
- Menambahkan `docs/ROADMAP-PRODUK.md` dan `docs/DEVELOPMENT-GUIDE.md` yang disesuaikan dengan struktur serta fitur Documeds v9.
- Memperbarui dokumentasi Assessment Engine dan laporan validasi agar sesuai dengan bank aktual: 143 soal, 148 recall kanonis, 10 slot TO direncanakan, dan 0 paket TO approved.
- Menormalkan status 12 kartu recall clinical DM2 lama menjadi `draft-review-needed`; tidak mengubah konten jawaban.
- Menghapus tiga snapshot HTML dashboard lama yang tidak dirujuk dari root: `index-backup-sebelum-watermark.html`, `index-dashboard-v1.html`, dan `index-lama.html` (sekitar 1,36 MiB). `index.html` aktif tetap dipertahankan. Snapshot lama tetap bisa ditelusuri dari riwayat commit Git.
- Mempertahankan fitur dashboard v9, semua halaman materi, bank soal, recall, ilustrasi, `.nojekyll`, serta penyimpanan progres.

## v9 — Dashboard Engagement & Visual Refresh (3 December 2026)
- Menggabungkan ide dashboard dari usulan AI lain: hero gradient, kartu DOKI dan statistik yang lebih hidup, hover state ringan, serta penyegaran warna yang tetap mengikuti identitas mint Documeds.
- Menambahkan sapaan dashboard berdasarkan waktu lokal (pagi/siang/sore/malam).
- Menambahkan kartu “Lanjutkan belajar terakhirmu” yang mengingat artikel Clinical/Preclinical terakhir dibuka pada browser yang sama.
- Menambahkan perayaan confetti kecil saat study streak benar-benar bertambah; otomatis dinonaktifkan bila pengguna memilih reduced motion.
- Mempertahankan handler navigasi dan hamburger sidebar yang sudah ada di `dashboard.js`; tidak menambahkan event listener duplikat.
- Menambahkan catatan teknis bahwa progres dan materi terakhir disimpan secara lokal di browser, bukan tersinkron ke akun/perangkat lain.


## v8 — Readability & Visual Placement Pass (3 December 2026)
- Memindahkan galeri anatomi umum dari tab Materi ke Visual Lab sebagai accordion opsional.
- Memastikan gambar utama tetap muncul dekat subbab yang memang membutuhkannya.
- Menyederhanakan bahasa pengantar dan DOKI 6-Lapis pada seluruh 7 halaman Clinical Diabetes.
- Menambahkan panduan membaca Deep Learn dan penjelasan istilah medis dengan bahasa yang lebih sederhana.
- Menyederhanakan Quick Learn, analogi, mnemonic, dan 37 ringkasan subbab di 9 unit Preclinical Endokrin.
- Memperbaiki pemuatan stylesheet DOKI pada 4 halaman Clinical yang sebelumnya belum memuatnya.
- Menambahkan audit keterbacaan dan penempatan visual.

# Changelog

## v23 — Dashboard, Daily Dose, Clinical Drug Library, dan Simulasi Resep (6 Desember 2026)

- Menyegarkan dashboard agar lebih hidup dan nyaman, serta menambahkan shortcut dan tab Simulasi Resep.
- Memperluas Medical Daily Dose menjadi 64 clinical pearls lintas sistem; tersedia navigasi sebelumnya/berikutnya, acak, pencarian, dan daftar topik.
- Menambahkan preset Study Planner 3, 7, 14, dan 30 hari dengan tanggal yang tetap bisa diedit.
- Merapikan Quiz Arena dengan menghapus dua catatan cakupan yang terlalu panjang dan menampilkan jumlah soal yang tersedia saja.
- Menyusun ulang Drug & Dose Lab sebagai Katalog obat: sistem organ → penyakit → obat → profil. Obat tanpa profil terkurasi ditandai jelas sebagai detail belum tersedia.
- Menambahkan ringkasan indikasi, mekanisme, dosis dewasa, rute, efek samping, kontraindikasi, ADME, keamanan kehamilan/menyusui/anak, perhatian ginjal/hati, dan format resep pada profil yang tersedia.
- Menambahkan kamus singkatan resep, menyesuaikan contoh format dengan lembar resep yang diunggah pengguna, dan menghapus tiga contoh lama yang tidak diinginkan.
- Menambahkan Simulasi Resep di dashboard dengan kasus terpandu dan mode bebas. Penilaian memisahkan kelengkapan format (85 poin) dan kecocokan resep terhadap skenario (15 poin).
- Katalog profil terperinci belum diperluas di luar 19 profil Endokrin yang sudah ada; indeks lintas sistem bukan pengganti profil dosis yang dikurasi.

## 2026-12-02 — Project cleanup

- Memindahkan JavaScript dashboard dan listener iframe dari blok inline ke `assets/js/`.
- Mengarahkan rute DM tipe 2 ke artikel Clinical utama.
- Mempertahankan URL artikel DM2 lama melalui redirect.
- Menambahkan `.gitignore`.
- Menulis ulang README menjadi panduan berbahasa Indonesia.
- Menambahkan panduan pengembangan dan dokumentasi validasi.

## 2026-12-02 — Clinical Endocrine content expansion

- Added a combined adult learning article for diabetic ketoacidosis (DKA) and hyperosmolar hyperglycemic state (HHS).
- Added separate Clinical Library routes so DKA and HHS keep independent completion/bookmark identifiers while sharing one article.
- Added an original DKA-vs-HHS comparison illustration, a five-question in-page quiz, clinical pearls, monitoring and transition notes, curated supplementary video links, and source references.
- Updated `data/content-map.json` and `docs/CONTENT-QA.md`.
- Content status remains `pilot` pending independent clinical review.

- Added 10 pilot clinical DKA/HHS questions and 11 recall cards to Exam Center.
- Connected clinical question and recall items to the DKA/HHS learning page.
- Updated question-bank metadata and review documentation; all new items remain `draft-review-needed`.


## 2026-12-03 — Clinical Endocrinology Expansion
- Added the adult hypoglycemia learning module (ADA 2026 classification, safe initial response by consciousness/swallowing status, prevention, and clinical challenge).
- Added the chronic diabetes complications module (retinopathy, diabetic kidney disease, neuropathy, foot risk assessment, and macrovascular disease).
- Added 14 clinical draft questions and 16 clinical recall cards; all remain marked for independent clinical review.
- Connected new topics to Clinical Library, Exam Center, recall article links, and recommendation links.
- Updated question-bank metadata and content map.


## 3 December 2026 — Learning Notes Upgrade
- Added DOKI Memory Lab sections to DM2, DKA/HHS, hypoglycemia, and chronic diabetes complications.
- Added Indonesian analogies and mnemonics to all nine preclinical Endocrine units, displayed in Quick Learn.
- Prioritized verified Bahasa Indonesia videos and Indonesian Ministry of Health reading resources where suitable.
- Added `docs/LEARNING-NOTES-STYLE-GUIDE.md` to standardize plain-language explanations, analogies, mnemonic quality, media curation, and copyright-safe adaptation.
- Clinical content and newly curated educational mnemonics remain subject to independent clinical review before being treated as practice guidance.

## 2026-12-03 — Endocrine reference map & DOKI 6-Lapis
- Menganalisis dua PDF referensi Endokrin yang diberikan pengguna untuk memperluas peta cakupan topik, termasuk DM1/MODY/LADA/DM gestasional, hipoglikemia, DKA/HHS, dislipidemia, sindrom metabolik, gangguan tiroid/paratiroid/adrenal, DI/SIADH/CSWS, gangguan pubertas, prolaktinoma, porfiria, dan CAH.
- Menambahkan `docs/ENDOCRINE-REFERENCE-MAP.md` dengan peta topik dan batas penggunaan sumber.
- Menetapkan sistem catatan orisinal Documeds: DOKI 6-Lapis (INTI, BAYANGKAN, ALUR CERITA, JANGAN KETUKER, CLUE KASUS, INGAT 10 DETIK).
- Menambahkan stylesheet reusable `assets/css/doki-learning-notes.css` dan contoh komponen 6-Lapis pada `materials/_template/material-template.html`.
- Memperbarui roadmap, style guide, template unit, README, dan checklist editorial/clinical QA.
- PDF sumber tidak dimasukkan ke repository/ZIP. Narasi, diagram, mnemonic, dan soal Documeds harus ditulis/dirancang secara mandiri; data dosis dan rekomendasi perlu verifikasi guideline terbaru.


## 2026-12-03 — Clinical Diabetes Learning Upgrade v6
- Applied the DOKI 6-Lapis plain-language learning format directly to the existing DM2, DKA/HHS, hypoglycemia, and chronic-complication learning pages.
- Added three new Clinical Library articles: Type 1 diabetes, monogenic diabetes (MODY & LADA), and gestational diabetes.
- Added original Documeds SVG diagrams for type 1 autoimmunity, diabetes classification, MODY/LADA comparison, gestational diabetes physiology, and basal-bolus insulin concepts. Each diagram includes a caption and source-of-concept note.
- Rewrote quick explanations in simpler Indonesian, added analogy limits, diagnostic traps, memory lines, and case clues.
- Added 9 draft clinical MCQs and 9 draft recall cards, connected them to Exam Center, dashboard routes, and content map.
- Updated sources using ADA Standards of Care 2026, the ADA/EASD 2026 Type 1 Diabetes Consensus Report (published December 2026), and Kemenkes RI's 20 November 2026 GDM explainer.
- All new clinical questions and content remain draft pending independent clinician review.


## v7 — sourced visuals and simpler Indonesian explanations
- Added licensed Servier Medical Art illustrations with individual CC BY 4.0 attribution below each image.
- Added pancreas/islet and glucose meter visuals to relevant clinical pages; added diabetic-foot visual to chronic complications.
- Added a sourced endocrine anatomy gallery (pancreas, thyroid, adrenal) and thyroid normal/hyper/hypo comparison to Preclinical Endocrinology.
- Rewrote DOKI 6-Lapis cards in more conversational Indonesian while retaining the formal medical terms.
- Added a “Kamus DOKI” to clinical diabetes pages to translate key medical terms into everyday language.
- Added a media source ledger and copyright notes.

## v11 — 2026-12-03 — Perbaikan tampilan ponsel
- Memperbaiki halaman yang melebar ke kanan di layar ponsel (teks kartu terpotong) pada 7 halaman Clinical dan modul Preclinical Endokrin.
- Header tidak lagi menempel di ponsel supaya area baca lebih luas.
- Catatan pembersihan: lima salinan lama tersebut sudah tidak ada pada paket dasar v10; v11 tidak menghapus file tambahan dibanding v10.
- Diuji pada lebar 390 px: 11 halaman utama tidak lagi memiliki scroll horizontal.

## v12 — 2026-12-03 — Mobile UX, subbab lipat, dan fallback visual
- Mempertahankan perbaikan responsif v11 dan memperjelas aturan lebar minimum untuk grid, kartu, gambar, tombol, dan tabel pada layar kecil.
- Header materi menjadi non-sticky di ponsel; tabel tetap bisa digeser secara horizontal di dalam wadahnya.
- Menyeragamkan bagian DOKI 6-Lapis sebagai Memory Lab pada seluruh tujuh halaman Clinical Diabetes tanpa menambah pengulangan isi.
- Mengubah kartu subbab Deep Learn menjadi disclosure/accordion yang dapat dibuka satu per satu, dengan tombol Buka Semua/Tutup Semua dan dukungan tautan daftar isi. Quick Learn tetap terbuka.
- Menambahkan lima ilustrasi pengganti lokal orisinal untuk gambar eksternal yang gagal dimuat; kredit dan tautan sumber/licence pihak ketiga tetap dipertahankan. Gambar sumber aslinya masih di-embed dari situs pemilik dan memerlukan internet.
- Menambahkan panduan QA UX dan fallback media.


## v14 — Hipertiroidisme & Graves Disease (3 Desember 2026)
- Tambah halaman Clinical Library untuk hipertiroidisme, Graves, diagnosis banding, obat, thyroid eye disease, dan thyroid storm.
- Tambah 3 diagram SVG orisinal: MESIN tubuh, jalur Graves, pola uptake, dan alur thyroid storm (4 diagram).
- Tambah 2 video Bahasa Indonesia dari Endokrin Metabolik Indonesia.
- Tambah 10 soal klinis dan 10 recall cards; seluruh item tetap draft-review-needed.
- Integrasi rute ke Clinical Library, Exam Center, dan Recall Center.



## v18 — Clinical content and safety audit (3 Dec 2026)
- Detailed adult and pediatric hypoglycemia treatment doses, routes, infusion rates, monitoring, and cautions added with PERKENI 2024 and ISPAD 2022 references.
- Added pediatric T1D initial insulin dose context, adult T2D medication dose examples/renal adjustments, GDM pattern-based insulin discussion, and adult neuropathic pain medication dose examples.
- Added pediatric-vs-adult scope warning to adult DKA/HHS module.
- Added searchable Kamus DOKI to all active Clinical pages and expanded Preclinical Endocrine glossary.
- Fixed SPA hash restoration so Smart Back returns to the previous Library page/mode instead of always showing Home.
- Added two draft clinical questions and two recall cards for hypoglycemia dosing. See `docs/CLINICAL-CONTENT-AUDIT-v18.md`.

- Audit follow-up: added D10 calculation examples, sulfonylurea poisoning/octreotide specialist note, updated clinical/preclinical glossary, exact Library state restoration, and assessment metadata counts.

## v18 — Clinical Content Audit & Dose Detail
- Hipoglikemia diperluas untuk dewasa, anak/remaja dengan diabetes, dan anak tanpa diabetes (jalur protokol pediatri terpisah); ditambah perhitungan D10, GIR, critical sample, dan toksisitas sulfonilurea/oktreotid.
- MODY diperinci menurut GCK, HNF1A, HNF4A, HNF1B; LADA dilengkapi kerangka C-peptide konsensus ahli.
- DM1 dewasa mendapat kisaran estimasi TDD dari ADA 2026; dosis tetap individual.
- Glosarium Clinical 74 istilah dan Preclinical 188 istilah; topic IDs diperbaiki agar istilah muncul di halaman yang tepat.
- Exam Center menjadi 169 soal dan 174 recall; semua item tetap draft-review-needed.
- Audit report ditambahkan dengan daftar gap prioritas yang belum menjadi modul penuh.

## v19 — Comprehensive content audit, Preclinical deepening, and creator watermark (2026-12-03)

- Added a focused medical-student-level deepening panel to all 37 Preclinical Endocrine subsections (mechanism, must-know points, and knowledge check).
- Standardized creator identity footer and author metadata across all active HTML pages, redirect aliases, and the material template.
- Corrected Preclinical quiz/recall badges from 82 to the verified 100 questions and 100 cards.
- Added `docs/MASTER-CONTENT-AUDIT-v19.md` with page-by-page Clinical coverage, 9-unit/37-subsection Preclinical inventory, and transparent remaining gaps.
- Existing content, quiz banks, illustrations, and navigation were retained.
- No module is marked clinically final; independent faculty/clinician review and browser QA remain required.

## v22 — 2026-12-03 — Pilot gaya anak muda: DM tipe 2
- Quick Learn DM2 ditulis ulang: dari 7 blok yang saling mengulang menjadi 6 kartu (Intinya, Hafalan 10 detik, Diagnosis, DM1 vs DM2, Red flag, Sering keluar di soal), sekitar 390 kata.
- Memory Lab dan DOKI 6-Lapis yang saling tumpang tindih di halaman ini digabung menjadi satu kotak hafalan.
- Dihapus: learning objectives, panduan "cara belajar", kotak "Gampangnya dulu" ganda, disclaimer analogi yang berulang, emoji berlebihan di judul.
- Deep Learn (mekanisme, tatalaksana, dosis, latihan) tidak diubah isinya.


## v24 — Prescription sheet layout & iframe scroll fix (6 Desember 2026)
- Mengubah preview Simulasi Resep menjadi lembar resep Klinik Pratama dr. Doki dengan alamat tetap, tanggal resep dan riwayat alergi di kiri atas, identitas dokter/SIP di kanan atas, R/ dan signa di area kanan bawah, paraf di kiri bawah, serta identitas pasien di bawah resep.
- Menyederhanakan input identitas dokter menjadi nama dokter, SIP, dan paraf/tanda tangan; menghapus kolom ruang, unit, dan DPJP dari form serta rubrik penilaian karena tidak ditampilkan pada preview yang diminta.
- Data pasien (nama, nomor RM, tanggal lahir, berat badan, dan alergi) otomatis mengikuti skenario terpilih; alamat ditetapkan sebagai Konoha Timur.
- Memastikan aturan waktu pakai mengikuti kasus: Metformin memakai p.c. dan Levothyroxine memakai a.c.
- Memperbaiki kalkulasi tinggi iframe Recall/Quiz: tinggi kini diukur dari kontainer konten `main.wrap`, bukan `documentElement.scrollHeight` yang dapat mengikuti tinggi viewport iframe dan memicu loop pertumbuhan. Menambahkan deduplikasi pesan tinggi, menghapus transisi tinggi, dan menonaktifkan scroll anchoring pada shell embed.
- Pada mode embed, perpindahan tab tidak lagi memaksa scroll iframe ke atas.
- Pemeriksaan: JavaScript lulus `node --check`; seluruh 23 JSON valid; preview resep diuji terpisah pada Chromium desktop dan mobile; perubahan tinggi konten iframe diuji pada harness terisolasi dan stabil setelah satu kali penyesuaian. Pengujian end-to-end halaman utama melalui server lokal terhambat `ERR_BLOCKED_BY_ADMINISTRATOR` pada browser lingkungan ini.


## v25 — Revisi tata letak lembar resep (6 Desember 2026)
- Mengubah posisi identitas dokter dan SIP ke kiri atas; tanggal resep serta riwayat alergi berada di kanan atas.
- Memusatkan baris R/ dan signa di area tengah lembar resep, dengan ruang kosong di sisi kiri dan kanan.
- Memindahkan data pasien ke kiri bawah, tetap mengikuti skenario yang dipilih dan mempertahankan alamat Konoha Timur.
- Memindahkan blok paraf ke kanan bawah sejajar dengan identitas pasien. Paraf dibuat sebagai ilustrasi coretan biru; cap kotak biru otomatis menampilkan Klinik dr. Doki, nama dokter, dan SIP dari input.
- Menghapus input paraf manual karena tanda tangan preview kini dibuat otomatis; rubrik tetap bernilai maksimum 85 poin untuk kelengkapan format dan 15 poin untuk kecocokan kasus.
- Menambahkan penanda kecil SIMULASI AKADEMIK pada cap/lembar untuk membedakan preview latihan dari resep resmi.
- Preview diuji melalui Chromium dengan komponen HTML, CSS, dan JavaScript aktual pada desktop serta lebar mobile 390 px; cap dinamis, data pasien, signa, dan penilaian skenario berhasil diuji.


## v26 — Simulasi resep multi-obat (6 Desember 2026)
- Mengganti satu form obat dengan daftar dinamis yang mendukung tambah/hapus baris obat dalam satu lembar resep.
- Setiap obat memiliki nama generik, kekuatan, bentuk sediaan, jumlah, dosis tiap kali pakai, frekuensi, rute, waktu/aturan pakai, dan catatan signa tersendiri.
- Preview lembar resep menampilkan semua entri `R/` dan `S` secara berurutan di area tengah; setiap obat dipisahkan dengan jarak dan garis tipis agar mudah dibaca.
- Fitur salin resep menyertakan seluruh obat, masing-masing dengan jumlah dan signa sendiri.
- Penilaian format memeriksa kelengkapan setiap obat dan membagi bobot bagian obat ke semua entri; pemeriksaan kecocokan kasus memakai struktur `expected.medications[]` agar dapat mendukung skenario berkunci multi-obat di masa mendatang.
- Skenario terpandu yang tersedia tetap memakai satu obat karena itulah regimen yang dijelaskan di masing-masing kasus. Mode bebas mendukung beberapa obat, tetapi tidak mengklaim menilai ketepatan kombinasi atau dosis klinis secara otomatis.
- Menambahkan petunjuk singkat pada form bahwa setiap obat memiliki baris R/ dan signa masing-masing.


## v27 — Penyegaran UI menyeluruh (7 Desember 2026)
- Mengadaptasi visual referensi pengguna menjadi sistem desain bersama: Plus Jakarta Sans, palet emerald/sky/gold/coral/lavender, kartu membulat, shadow lembut, tombol dan field yang seragam, navigasi aktif yang lebih jelas, serta header transparan/sticky.
- Menerapkan `assets/css/documeds-ui-refresh.css` ke dashboard, seluruh halaman standalone, materi Clinical dan Preclinical, template materi, serta demo animasi.
- Mempertahankan struktur, konten, logika, dan alur yang sudah ada. Tidak menyalin data dummy dashboard referensi ke aplikasi.
- Mempertahankan karakter DOKI dan semua mood/ekspresi, gambar resmi, animasi, sapaan, Memory Lab, DOKI 6-Lapis, Kamus DOKI, serta DOKI Random Challenge. Tidak ada aset DOKI, JavaScript aplikasi, atau data konten yang diganti.
- Menambahkan validasi UI global, stylesheet lokal bersama, dan dokumentasi v27.


## v31 — Diabetes Mellitus Interactive Learning Map (7 Desember 2026)
- Menambahkan `pages/diabetes-learning-map.html` sebagai peta belajar besar Diabetes Mellitus dengan tujuh cabang dan 65 node yang bisa diklik.
- Node membuka quick view dengan penjelasan sederhana, mekanisme, analogi, DOKI Memory Tip, Clinical Pearl, dan tautan ke materi lengkap yang sudah tersedia.
- Menambahkan pencarian konsep, node sebelumnya/berikutnya, navigasi keyboard, modal aksesibel, progress eksplorasi, penanda learned/review, mini clinical challenge, serta dua decision explorer untuk diagnosis dan pertimbangan terapi DM2.
- Menggunakan penyimpanan `documeds.v1.*` yang telah digunakan aplikasi; konsep dapat ditambahkan ke Recall Center dan My Notes tanpa membuat database baru. Exam Center membaca kartu Recall tambahan dari peta.
- Menambahkan tautan dari sidebar, Clinical Library, materi Clinical Diabetes, dan halaman Preclinical Endokrin.
- Menyertakan lima infografis diabetes dari unggahan pengguna serta dua ilustrasi vektor internal untuk hipoglikemia dan KAD/HHS; sumber lain dibuat sebagai flow-node interaktif, bukan gambar sumber yang tidak tersedia.
- Diagnosis dan prediabetes diselaraskan dengan ADA 2026; PERKENI 2019 diberi label historis dan dipisahkan dari PERKENI 2024/ADA 2026; DKA/HHS mengacu pada konsensus 2024.
- Dosis emergensi tidak diperlakukan sebagai order otomatis. Jalur dewasa dan pediatrik dipisahkan serta diberi batas edukasi dan protokol.


## v32 — Mind Map si DOKI (7 Desember 2026)
- Membuat segmen pusat **Mind Map si DOKI** melalui `pages/mind-map-library.html`, dapat dibuka dari sidebar dan menampilkan katalog berdasarkan kategori Preclinical/Clinical.
- Menambahkan **Mind Map DM** pada Clinical Library dan **Mind Map Regulasi Glukosa & Insulin** pada Preclinical Library, sehingga peta relevan dapat ditemukan dari dalam bagian materi masing-masing.
- Memindahkan katalog ke registry `data/doki-mind-maps.json` agar peta baru dapat ditambahkan tanpa membangun ulang sistem katalog.
- Menggunakan viewer bersama `pages/diabetes-learning-map.html` dengan pemilihan dataset melalui query parameter. Data Preclinical Unit 06 tersedia dalam `data/glucose-homeostasis-map.json` (4 cabang, 17 konsep) dan mengarah ke topik pembelajaran yang sudah ada.
- Merapikan peta DM: cabang ditampilkan sebagai kartu ringkas yang tertutup pada awalnya; klik cabang untuk membuka node, klik node untuk Quick View. Pencarian otomatis membuka cabang yang cocok. Garis konektor tetap menghubungkan pusat peta dengan cabang.
- Menyederhanakan visual: mengurangi legenda padat, mengecilkan hero, mempertahankan satu emote DOKI utama, dan memindahkan decision explorer, mini challenge, galeri visual, serta referensi ke panel opsional yang dapat dibuka.
- Mempertahankan progres Mind Map DM pada key sebelumnya (`diabetesMapProgress`/`diabetesMapQuiz`) dan memisahkan progres Preclinical (`mindMapProgress-glucose-homeostasis`). ID Recall untuk peta baru diberi namespace terpisah.
- Mempertahankan modal Quick View, akses keyboard, pencarian, mini quiz, penandaan learned/review, dan integrasi Recall Cards/My Notes.
- Uji statis: semua JavaScript lolos `node --check`, seluruh JSON valid, halaman HTML tidak memiliki ID duplikat, dan rujukan CSS/JS serta tautan halaman lokal yang diperiksa tersedia. Uji Chromium interaktif tidak berhasil diselesaikan dalam lingkungan ini; perlu uji visual setelah dipasang di GitHub Pages.


## v34 — Responsive layout audit and spacing corrections (7 Desember 2026)
- Menambahkan `assets/css/layout-audit-v34.css` ke halaman aktif, template materi, dan demo visual untuk mengunci overflow horizontal, memperbaiki lebar konten, membatasi kartu/gambar, dan mengadaptasi grid terhadap lebar layar.
- Menyamakan breakpoint navigasi tablet di 1100 px. Dashboard dan halaman standalone kini menutup sidebar dengan overlay; menu dapat ditutup dengan klik di luar atau tombol Escape.
- Memperbaiki progress bar materi yang sebelumnya menghitung lebar sidebar dua kali sehingga bergeser pada halaman bershell.
- Mind Map Library kini menggunakan `reference-shell.js`, sehingga sidebar dan topbar konsisten dengan halaman modul lain.
- Daftar isi materi dan navigasi unit berubah menjadi strip horizontal saat layout dua kolom mulai terlalu sempit; tabel tetap dapat digulir di kontainernya sendiri.
- Mengurangi tinggi awal iframe Quiz/Recall dan menurunkan batas minimum resize agar tidak menyisakan ruang kosong setelah tinggi konten dilaporkan.
- Mengurangi `min-height` detail panel Katalog Obat dan mengatur ulang sticky panel agar tidak tertutup topbar.
- Mempertahankan semua data, bank soal, Mind Map si DOKI, dan infografis DMG serta MODY/LADA di materi Clinical lengkap.
- Validasi sintaks JavaScript, parsing CSS, JSON, ID HTML, dan referensi lokal wajib dijalankan sebelum rilis. Pengujian browser visual masih memerlukan verifikasi manual karena lingkungan pengembangan memblokir Chromium.


## v35 — Preclinical Endocrine layout hotfix (7 Desember 2026)
- Menelusuri screenshot pengguna pada `materials/preclinical/endokrinologi.html` dan menemukan benturan aturan: `.layout` generik dari `layout-audit-v34.css` memakai grid artikel (baca + TOC), sedangkan halaman Endokrin memakai grid unit navigator + materi.
- Menambahkan kelas eksplisit `preclinical-endocrine-layout` agar halaman Endokrin memiliki kolom unit navigator 230–280 px dan area materi fleksibel (`minmax(0,1fr)`).
- Menetralkan `margin-left:256px` yang diwarisi dari selector `.main` shell hanya pada kolom materi Preclinical, sehingga tab dan konten tidak terdesak keluar.
- Mengunci tab Materi/Quiz/Recall/Glossary/Visual tetap horizontal, termasuk pada layar sempit; navigasi unit berpindah ke strip horizontal di tablet/ponsel.
- Perubahan dibatasi ke halaman Preclinical Endokrin; pola artikel Clinical (konten + daftar isi) tetap menggunakan layout yang sesuai. Tidak ada materi, bank soal, aset DOKI, data, atau progress yang diubah.
- Validasi: HTML/ID, JSON, JavaScript, CSS, referensi lokal, dan smoke test HTTP dijalankan. Uji visual Chromium masih tidak dapat diselesaikan pada lingkungan build.

## v39 — Compact Preclinical Endocrine Header
- Replaced the tall two-card Preclinical hero with the supplied compact study-flow layout.
- Kept the actual DOKI mascot asset in a single horizontal encouragement strip.
- Added the functional “Mulai Belajar” anchor to the live unit list and relabeled the unit selector as “Daftar Materi / Unit”.
- Removed the additional concept banner from the landing area to keep the first-screen view compact; Mind Map navigation remains available in the application.
- All styles are scoped to the Preclinical Endocrine page and do not reset global typography or modify Clinical hero styles.


## v40 — Preclinical Endocrine visual polish and cache-safe CSS (8 Desember 2026)
- Memperbaiki regresi visual compact header Preclinical Endokrin yang tampil seperti HTML tanpa styling pada deployment.
- Memindahkan gaya khusus halaman ke stylesheet bernama unik `preclinical-study-flow-v40.css?v=40` agar browser/CDN tidak memakai stylesheet lama dari cache.
- Membuat hero lebih menarik namun ringkas dengan gradient mint–sky–lavender, tombol emerald, dan strip DOKI dengan avatar kecil 42 px.
- Memberi inline guard ukuran maskot sehingga gambar DOKI tidak membesar ke ukuran natural apabila CSS lama sempat digunakan.
- Merapikan alignment hero dan area pembelajaran, daftar unit, tab, state aktif, kartu, serta breakpoint tablet/ponsel.
- Seluruh fungsi unit, Quiz Arena, Recall Center, Glossary, Visual Lab, profil dan progress dipertahankan.


## v42 — Mind Map contextual offer
- Removed the duplicate Interactive Concept Maps shelf from the main Clinical/Preclinical Library overview; the dedicated Mind Map si DOKI navigation remains available.
- Added a compact Mind Map invitation at the bottom of the relevant Clinical diabetes learning content.
- Added a Preclinical Mind Map invitation only at the bottom of the Materi tab for Unit 06 (Pankreas Endokrin & Homeostasis Glukosa). Other tabs and unrelated units remain free of the offer.
- Updated the reusable material template so future pages place the offer after learning content, not above it.


## v43 — Colorful Learning UI & Mind Map polish (8 Desember 2026)
- Menambahkan `assets/css/doki-colorful-learning-v43.css` sebagai lapisan presentasional bersama pada 19 halaman aktif (dashboard, halaman mandiri, Clinical, Preclinical, dan template materi).
- Memperkuat identitas cabang Mind Map dengan tujuh warna pastel-saturated yang konsisten, border-top berwarna, icon/letter badge kontras, expanded state yang jelas, dan feedback hover/focus.
- Menata grid Mind Map menjadi tiga kolom pada desktop; cabang ke-7 diposisikan di tengah agar baris terakhir tidak tampak menempel di kiri. Pada tablet cabang terakhir mengambil baris tengah yang lebih sempit, sedangkan mobile kembali satu kolom.
- Menambahkan animasi ringan untuk kemunculan cabang, pembukaan node, connector flow, dan hover kartu; seluruh gerakan non-esensial dimatikan untuk `prefers-reduced-motion`.
- Memperbarui tabel seluruh aplikasi dengan header gradient mint–sky–lavender, baris pastel bergantian, hover state, tipografi lebih jelas, dan kontainer horizontal-scroll yang tetap aman di layar kecil.
- Memberi aksen warna terkontrol pada Quick Learn, DOKI 6-Lapis, accordion, callout, visual cards, Katalog Obat, Quiz, Recall, dan kartu simulasi resep.
- Tidak mengubah isi medis, dosis, sumber, struktur data, bank soal, profil, progress, localStorage, handler, maupun file aset DOKI.
- Validasi statis: 23 HTML, 26 JSON, 25 JavaScript, 27 CSS; pemeriksaan ID, referensi lokal, dan smoke test HTTP dijalankan. Uji visual browser otomatis masih terhalang kebijakan lingkungan (`ERR_BLOCKED_BY_ADMINISTRATOR`).

## v45 — Visual diagram & material integration
- Merapikan tiga SVG dengan alur panah bertumpuk/ujung cabang yang kurang jelas.
- Menyediakan kartu diagram responsif, lightbox, dan chip konsep yang membuka penjelasan DOKI.
- Menampilkan infografis DMG serta MODY/LADA langsung di materi lengkap.
- Menempatkan visual DM1-vs-DM2, alur DM2, kaki diabetik, glucometer, histologi/fungsi tiroid, regulasi glukosa normal, dan contoh resep pada subbab relevan.
- Mempertahankan bank soal/ujian (13 file), 18 aset DOKI, serta 7 infografis pengguna tanpa perubahan; hanya kurikulum Preclinical yang ditambah metadata visual/istilah untuk penempatan diagram.
