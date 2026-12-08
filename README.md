# DocuMeds
> Update v46: koreksi konektor panah SVG pada diagram komplikasi diabetes, peta endokrin, sumbu HPT, dan DM tipe 1. Konektor bercabang kini dibuat sebagai trunk dan cabang panah terpisah agar tiap ujung panah menempel tepat pada node tujuan.

## Pembaruan terbaru — v46 (9 Desember 2026)
Diagram komplikasi kronis diabetes dibangun ulang dengan percabangan independen dari DM → mikrovaskular/makrovaskular → organ, serta konvergensi neuropati dan PAD menuju risiko kaki diabetik. Diagram endokrin, sumbu HPT, dan DM tipe 1 juga diperiksa untuk mencegah marker panah hilang atau berakhir pada titik yang salah. File visual memakai nama berversi agar browser memuat revisi terbaru.

> Update v45: audit seluruh diagram alur dan integrasi visual langsung pada subbab terkait. Tiga diagram dengan panah/percabangan yang tidak rapi dibangun ulang; gambar pada elemen figure kini dapat diperbesar melalui lightbox, dan istilah kunci pada diagram tertentu membuka popup penjelasan DOKI.

## Pembaruan terbaru — v45 (9 Desember 2026)
Diagram komplikasi kronis diabetes, alur patofisiologi DM tipe 2, dan peta organ endokrin ditata ulang agar panah tidak bertumpuk serta label tidak keluar dari kotak. Visual DMG dan MODY/LADA kini tampil langsung pada materi lengkap (bukan tersembunyi di accordion); visual DM1-vs-DM2, alur DM2, kaki diabetik, glucometer lokal, histologi/fungsi tiroid, regulasi glukosa normal, dan contoh format resep juga ditempatkan pada subbab yang sesuai. Seluruh gambar pada elemen figure yang belum memiliki tautan/tombol sendiri kini dapat diperbesar melalui lightbox DocuMeds.

## Pembaruan terbaru — v44 (8 Desember 2026)
Header Mind Map DM dipadatkan menjadi baris konteks, judul, DOKI mini, progres ringkas, dan pencarian. Penyebab kartu cabang lain ikut melebar adalah `align-items: stretch` pada grid v43; sekarang setiap cabang memakai content-sized row dan `align-self: start`. Lapisan CSS v44 juga dipasang pada seluruh halaman aktif untuk mengisolasi kartu/grid yang berisi detail atau accordion. Tidak ada materi klinis, bank soal, progress key, profil, atau aset DOKI yang diubah.

## Pembaruan terbaru — v43 (8 Desember 2026)
Mind Map DM dirapikan dengan grid tiga kolom seimbang (cabang terakhir berada di tengah), warna identitas berbeda per cabang, root node gradient, kartu mini-case dan referensi beraksen, serta animasi hover/kemunculan yang ringan. Di seluruh halaman aktif, tabel kini memiliki header mint–sky–lavender, baris selang-seling pastel, hover state, dan kontainer yang tetap bisa digulir di layar kecil. Kartu Quick Learn, DOKI 6-Lapis, accordion, Visual Learning, Katalog Obat, Quiz, dan Recall mendapatkan aksen warna semantik agar tidak monoton. Perubahan hanya presentasional; konten medis, bank soal, penyimpanan, progres, profil, dan aset DOKI tidak diubah.

## Pembaruan terbaru — v41 (8 Desember 2026)
Header materi tidak lagi mengambil terlalu banyak tinggi layar. Baris konteks menampilkan tombol Kembali, lokasi Library/topik, serta tab yang sedang aktif. Panel DOKI dan ringkasan dipadatkan menjadi kartu kecil; shortcut Mind Map menjadi strip ringkas. Preclinical menampilkan unit dan tab aktif secara dinamis. Modul utama lain juga menggunakan ukuran hero yang lebih pendek dan seragam. Aset DOKI, bank soal, materi, data profil, dan progres tidak diubah.

> Update v40: perbaikan visual Preclinical Endokrin dengan stylesheet baru berversi untuk mencegah CSS compact header tertahan cache, hero gradient ringkas, maskot DOKI 42 px, dan layout unit/konten yang lebih rapi.

## Pembaruan terbaru — v40 (8 Desember 2026)
Tampilan DOKI Study Flow pada Preclinical Endokrin diperbaiki setelah deployment menampilkan markup tanpa styling. Header kini memakai gradient mint–sky–lavender, breadcrumb dan tag ringkas, tombol emerald, serta strip pesan DOKI dengan maskot kecil. Stylesheet menggunakan nama file baru `preclinical-study-flow-v40.css?v=40` untuk menghindari cache lama. Navigasi unit, tab, dan konten disusun ulang secara responsif tanpa mengubah data maupun fungsi belajar.

## Pembaruan terbaru — v38 (8 Desember 2026)
Hero materi kini menggunakan komponen DOKI yang seragam: breadcrumb, badge kategori, judul dan ringkasan, DOKI Says, Gampangnya Dulu, tombol tandai selesai/simpan materi yang terhubung ke penyimpanan lokal DocuMeds, status progres, serta pintasan Mind Map yang sesuai. CSS dibatasi pada halaman materi untuk menghindari konflik layout dengan dashboard, katalog, dan modul lain. Template materi juga diperbarui agar halaman baru mengikuti pola yang sama.

> Update v37: popup istilah inline, sinkronisasi profil terpusat, dan perapian Visual Learning.

## Pembaruan terbaru — v37 (8 Desember 2026)
Popup istilah medis kini dapat dibuka langsung dari teks tanpa meninggalkan materi; profil dashboard dan modul mandiri memakai satu sumber nama pengguna pada browser/origin yang sama; Visual Learning dirapikan menjadi galeri anatomi, histologi, diagram interaktif, dan infografis yang terfilter serta terhubung ke materi terkait. DMG dan MODY/LADA tetap terpasang di materi Clinical lengkap.

## Pembaruan sebelumnya — v36 (7 Desember 2026)
Memperbaiki pola grid yang menyebabkan kartu visual/video hanya memakai setengah lebar ketika hanya ada satu item, serta daftar istilah yang menyempit sampai teks patah per karakter. Aturan content-fit diterapkan lintas halaman aktif; data dan fitur belajar tidak diubah.


> Pembaruan sebelumnya: **v35** — Hotfix layout Preclinical Endokrin: memperbaiki benturan selector `.layout` dan `.main` yang membuat panel materi menyempit/berpindah; unit navigator kembali di kolom kiri dan materi memakai seluruh ruang di kanan. Pada tablet/ponsel, navigator berubah menjadi strip horizontal di atas materi.

> Pembaruan sebelumnya: **v34** — Audit responsif lintas halaman: breakpoint sidebar diseragamkan, dashboard tablet tidak lagi terjepit sidebar, daftar isi materi berubah menjadi strip horizontal pada layar sempit, progress bar materi tidak bergeser dua kali, tinggi iframe Quiz/Recall mengikuti konten, panel Katalog Obat tidak memaksakan ruang kosong, serta Mind Map Library memakai shell navigasi yang sama. Konten klinis, data belajar, visual DMG/MODY-LADA, dan aset DOKI dipertahankan.

> Pembaruan sebelumnya: **v33** — Membuat segmen Mind Map si DOKI dengan katalog pusat, peta Clinical DM, dan peta Preclinical Regulasi Glukosa & Insulin. Cabang mind map dibuka satu per satu agar visual tetap rapi dan interaksi menjadi fokus. UI referensi dari v28 tetap digunakan; emote DOKI dan pesan penyemangat dipertahankan. Dasar UI sebelumnya: sidebar tetap di kiri dengan grup Learning Space/Perpustakaan/Ujian, topbar berisi pencarian/tanggal/notifikasi/profil, serta dashboard hero dan kartu statistik seperti referensi. Layout yang sama diterapkan pada halaman katalog obat, Exam Center, Visual Learning, dan seluruh materi. Emote DOKI dan pesan penyemangatnya dipertahankan; fitur belajar serta data DocuMeds tetap digunakan.

**Documeds** adalah platform belajar kedokteran berbasis web untuk membantu mahasiswa mempelajari materi preklinik dan klinik, mengulang materi dengan recall cards, berlatih soal, serta memantau kegiatan belajar.

## Pembaruan sebelumnya — v35
Hotfix terarah pada halaman `materials/preclinical/endokrinologi.html`. Kelas layout khusus `preclinical-endocrine-layout` memisahkan pola halaman Preclinical (navigator unit + materi) dari pola artikel Clinical (kolom baca + daftar isi). Margin kiri generik `.main` dinetralkan hanya di dalam layout Preclinical ini. Tab Materi/Quiz/Recall/Glossary/Visual dipaksa tetap horizontal; pada tablet, navigasi unit menjadi strip horizontal di atas konten.

## Pembaruan sebelumnya — v34
Audit layout responsif lintas halaman dilakukan pada Dashboard, Clinical/Preclinical, Mind Map, Katalog Obat, Exam Center, Visual Learning, dan template materi. Ditambahkan `assets/css/layout-audit-v34.css` sebagai lapisan perbaikan bersama, tanpa mengganti struktur aplikasi atau data pembelajaran. Menu samping pada tablet/ponsel kini memakai overlay, klik luar, dan tombol Escape; tinggi embed Recall/Quiz dikurangi agar tidak menyisakan ruang kosong besar.

## Pembaruan sebelumnya — v33
Memperbaiki navigasi masuk/keluar Mind Map si DOKI dengan tombol kembali yang mengikuti halaman asal, breadcrumb yang konsisten, dan label sidebar yang seragam. Menambahkan infografis DM gestasional serta DMG/MODY/LADA ke materi Clinical terkait dan popup node Mind Map.

## Pembaruan sebelumnya — v32
Mind Map si DOKI menjadi segmen tersendiri yang dapat diakses dari sidebar dan Clinical/Preclinical Library. Saat ini tersedia Mind Map DM (7 cabang, 65 konsep) dan Mind Map Regulasi Glukosa & Insulin (4 cabang, 17 konsep). Peta menggunakan cabang yang dapat dibuka satu per satu, node interaktif dengan Quick View DOKI, pencarian, penanda dipelajari/diulang, penyimpanan Recall dan My Notes, serta progres terpisah untuk setiap peta. Struktur katalog menggunakan registry `data/doki-mind-maps.json` agar peta berikutnya dapat ditambahkan bertahap.

## Pembaruan sebelumnya — v30
Lima infografis diabetes yang diunggah pengguna telah ditambahkan ke materi terkait: regulasi glukosa pada Preclinical Visual Lab; perbandingan DM1/DM2, infografis DM1, DM2, dan komplikasi kronis pada halaman Clinical masing-masing. Gambar disimpan lokal, responsif, lazy-loaded, dan dapat dibuka ukuran penuh. Catatan klinis di bawah gambar menjelaskan penyederhanaan angka/terapi agar tidak dibaca sebagai aturan universal.

## Pembaruan sebelumnya — v29
Materi DM tipe 1 mendapat penjelasan mekanisme gejala yang lebih mudah dipahami, istilah interaktif (tap-to-explain), dan progres membaca. Konten inti DOKI/diagnosis/tatalaksana yang ada dipertahankan.

> Proyek ini masih dikembangkan bertahap. Konten yang tersedia belum mewakili seluruh materi kedokteran atau seluruh cakupan UKMPPD.

## Mulai menggunakan Documeds

Documeds merupakan aplikasi web statis. Tidak ada proses instalasi dependency untuk menjalankan versi saat ini.

### Menjalankan di komputer

1. Unduh atau clone repository ini.
2. Buka folder `Documeds` menggunakan Visual Studio Code.
3. Jalankan folder dengan ekstensi **Live Server**, atau buka terminal di folder proyek lalu jalankan:

   ```bash
   python -m http.server 8000
   ```

4. Buka `http://localhost:8000` di browser.

**Penting:** jangan membuka `index.html` langsung dengan alamat `file://`. Exam Center membaca berkas JSON menggunakan `fetch`, sehingga aplikasi perlu dijalankan melalui server lokal atau GitHub Pages.

## Fitur yang tersedia

- Dashboard dengan layout referensi terbaru, sidebar berkelompok, topbar pencarian/tanggal/notifikasi/profil, sapaan, emote DOKI, statistik belajar, shortcut, dan Medical Daily Dose yang dapat dijelajahi.
- Study Planner dengan durasi cepat 3/7/14/30 hari, checklist harian, dan countdown event.
- Medical Daily Dose berisi 64 clinical pearls yang dapat dicari, dipilih, dan diacak; serta My Notes.
- Preclinical Library dengan materi Endokrin.
- Clinical Library dengan modul pilot diabetes dan tiroid: DM tipe 1/2, DM gestasional, MODY/LADA, hipoglikemia, DKA/HHS, komplikasi kronis diabetes, hipertiroidisme/Graves, serta hipotiroidisme/koma miksedema.
- Exam Center: Quiz Arena, Recall Center, latihan blok, dan kerangka Try Out.
- Simulasi Resep: latihan menulis resep dari kasus terpandu atau mode bebas, mendukung satu atau beberapa obat dalam satu lembar; setiap obat memiliki signa sendiri dan seluruh obat masuk ke preview, salin resep, serta penilaian format. Kasus terpandu yang tersedia saat ini tetap memiliki satu obat berkunci; mode bebas dapat dipakai untuk berlatih menulis beberapa obat tanpa penilaian otomatis terhadap ketepatan klinis.
- DOKI Drug & Dose Lab: katalog sistem organ → penyakit → obat, 19 profil obat Endokrin terkurasi, kamus singkatan resep, dan kalkulator dosis/GIR/dekstrosa.
- Visual Learning Center berisi galeri anatomi/histologi, diagram interaktif, infografis, pencarian, filter, dan tautan ke materi lengkap terkait; tidak memakai daftar tautan video yang tidak relevan.
- Popup istilah medis: ketuk istilah yang ditandai untuk melihat penjelasan singkat tanpa meninggalkan materi; istilah menyesuaikan topik Clinical atau unit Preclinical.
- Sinkronisasi nama profil dashboard dan modul mandiri menggunakan `documeds.v1.name` pada `localStorage` origin yang sama (bukan akun cloud lintas perangkat).

Kelengkapan materi dan bank soal berbeda untuk setiap topik. Status pilot atau pengembangan harus diperhatikan sebelum fitur digunakan sebagai sumber belajar utama.

### Modul Clinical Endocrinology yang tersedia

- Diabetes: tipe 1, tipe 2, gestasional, MODY/LADA, hipoglikemia, DKA/HHS, komplikasi kronis.
- Tiroid: hipertiroidisme/Graves dan hipotiroidisme/koma miksedema.
- Setiap materi berstatus pilot sampai melalui review klinis independen.

## Peta folder

```text
Documeds/
├── index.html                 # Halaman utama / dashboard
├── assets/
│   ├── images/                # Aset foto/ilustrasi berlisensi yang di-host lokal
│   ├── css/                   # Stylesheet
│   ├── doki/                  # Ilustrasi karakter DOKI
│   ├── illustrations/         # Diagram pembelajaran
│   └── js/                    # JavaScript aplikasi dan komponen
├── data/
│   ├── exams/                 # Bank soal, recall, dan metadata ujian
│   └── *.json                 # Kurikulum, glossary, quiz, recall, navigasi
├── materials/
│   ├── clinical/              # Materi klinis
│   ├── preclinical/           # Materi preklinik
│   ├── endokrin/              # Rute materi lama yang dipertahankan untuk redirect
│   └── _template/             # Template halaman materi
├── pages/
│   ├── exam-center.html       # Quiz, recall, dan try out
│   └── visual-learning.html   # Galeri media pembelajaran
└── docs/                      # Dokumentasi pengembangan dan validasi
```

## File penting untuk pengembangan

| Kebutuhan | Lokasi |
|---|---|
| Mengubah dashboard dan navigasi utama | `index.html` dan `assets/js/dashboard.js` |
| Menambah micro-interaction dashboard (sapaan, lanjutkan belajar, streak) | `assets/js/home-engage.js` |
| Mengatur tampilan dashboard sesuai kode referensi pengguna | `assets/css/reference-ui.css` dan `assets/js/reference-ui.js` |
| Mengatur sidebar dan topbar pada halaman materi/modul terpisah | `assets/js/reference-shell.js` dan `assets/css/reference-ui.css` |
| Mengatur penyegaran visual dashboard lama | `assets/css/dashboard-v2.css` |
| Mengatur sistem desain visual seluruh aplikasi | `assets/css/documeds-ui-refresh.css` |
| Mengatur tinggi Exam Center yang tertanam di dashboard | `assets/js/exam-embed-resize.js` |
| Mengatur navigasi halaman materi | `assets/js/navigation.js` |
| Data kurikulum Endokrin | `data/endocrine-curriculum.json` |
| Bank soal preklinik | `data/endocrine-quiz.json` |
| Recall preklinik | `data/endocrine-recall.json` |
| Bank soal klinis DM2 | `data/exams/clinical-dm2-questions.json` |
| Peta halaman materi | `data/content-map.json` dan rute di `assets/js/dashboard.js` |
| Materi klinis DM2 | `materials/clinical/diabetes-melitus-tipe-2.html` |

## Catatan teknis

- Dashboard menyimpan sebagian progres belajar di `localStorage` browser dengan prefix `documeds.v1.`. Data tersebut tersimpan di browser/perangkat yang digunakan, bukan tersinkron otomatis ke akun atau perangkat lain. Data bisa hilang jika penyimpanan situs dihapus atau browser di-reset.
- Fitur “Lanjutkan belajar” menyimpan tautan dan judul artikel terakhir yang dibuka di browser yang sama. Fitur ini tidak mengirim data ke server.
- Sapaan berdasarkan waktu memakai jam lokal perangkat. Perayaan streak hanya efek visual kecil dan menghormati pengaturan `prefers-reduced-motion`.
- Exam Center memuat data JSON dari folder `data/`. Pertahankan struktur folder dan nama berkas ketika mengunggah ke GitHub Pages.
- JavaScript dashboard sekarang disimpan sebagai file eksternal di `assets/js/`, bukan disalin di dalam `index.html`. Edit file sumber tersebut agar tidak terjadi perbedaan antar-salinan.
- Alamat materi DM2 lama `materials/endokrin/diabetes-melitus.html` tetap dipertahankan sebagai pengalihan ke halaman Clinical yang menjadi rujukan utama.
- Konten medis perlu ditinjau terhadap pedoman resmi dan sumber primer sebelum dipakai sebagai materi klinis. Jangan menganggap materi atau soal yang belum ditinjau sebagai rekomendasi tata laksana pasien.

## Publikasi melalui GitHub Pages

1. Buka repository di GitHub.
2. Masuk ke **Settings → Pages**.
3. Pada bagian build/deployment, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/ (root)`, lalu simpan.
5. Tunggu sampai GitHub menampilkan alamat situs Pages.

Setelah perubahan dikirim ke branch `main`, GitHub Pages akan memperbarui situs sesuai konfigurasi repository.

## Dokumentasi lanjutan

Lihat folder [`docs/`](docs/) untuk panduan komponen media, standar penulisan materi dan soal, sumber/lisensi, serta validasi konten dan aplikasi.


## Clinical Endocrinology (pilot)
Materi klinis Endokrin yang saat ini tersedia:
- `materials/clinical/diabetes-melitus-tipe-1.html` — Diabetes Melitus Tipe 1.
- `materials/clinical/diabetes-melitus-tipe-2.html` — Diabetes Melitus Tipe 2.
- `materials/clinical/diabetes-monogenik-mody-lada.html` — MODY & LADA.
- `materials/clinical/diabetes-melitus-gestasional.html` — Diabetes Melitus Gestasional.
- `materials/clinical/kegawatdaruratan-hiperglikemik.html` — DKA & HHS.
- `materials/clinical/hipoglikemia.html` — Hipoglikemia.
- `materials/clinical/komplikasi-kronis-diabetes.html` — Retinopati, penyakit ginjal diabetik, neuropati, perawatan kaki, dan komplikasi makrovaskular.

Bank klinis dan recall terhubung melalui `pages/exam-center.html`. Soal/kartu baru berstatus `draft-review-needed` dan perlu review klinis independen sebelum disetujui.


## Gaya catatan belajar
Documeds menggunakan standar **DOKI 6-Lapis** untuk membantu mahasiswa memahami lalu mengingat materi:
1. INTI — konsep satu kalimat.
2. BAYANGKAN — analogi sehari-hari beserta batasnya.
3. ALUR CERITA — mekanisme sebab-akibat.
4. JANGAN KETUKER — tabel pembeda.
5. CLUE KASUS — clue, hipotesis, konfirmasi, langkah berikut.
6. INGAT 10 DETIK — mnemonic orisinal dan retrieval practice.

Lihat `docs/DOKI-6-LAPIS-NOTE-SYSTEM.md`, `docs/LEARNING-NOTES-STYLE-GUIDE.md`, `docs/ENDOCRINE-REFERENCE-MAP.md`, dan `docs/ENDOKRIN-EDITORIAL-QA.md` untuk penerapan dan quality assurance.


## Pembaruan pembelajaran Endokrin v6

- Halaman Clinical kini memakai penjelasan yang lebih percakapan, analogi sehari-hari, alur sebab-akibat, tabel pembeda, clue kasus, dan mnemonic Bahasa Indonesia.
- Materi tambahan: DM tipe 1, MODY/LADA, dan DM gestasional.
- Diagram SVG baru adalah ilustrasi orisinal Documeds; setiap gambar memiliki caption dan rujukan konsep.
- Soal baru pada Exam Center masih berstatus draft dan perlu review klinis independen.


### Endocrine Learning v7
This iteration prioritizes easier Indonesian explanations and source-credited medical visuals. Sourced Servier Medical Art images are embedded from the publisher's site under CC BY 4.0, with attribution on each figure. See `docs/MEDIA-SOURCES-AND-LICENSES.md` for the complete image ledger.


## Readability & visual placement (v8)
Lihat `docs/READABILITY-AND-VISUAL-AUDIT-v8.md` untuk catatan penyederhanaan bahasa, penempatan galeri Visual Lab, serta pemeriksaan konsistensi gaya DOKI.


## Dashboard Engagement (v9)
Dashboard kini memiliki sapaan berdasarkan waktu lokal, kartu “Lanjutkan belajar terakhirmu”, penyegaran visual, dan perayaan streak ringan. Fitur materi terakhir disimpan lokal di browser yang sama. Lihat `docs/DASHBOARD-ENGAGEMENT-V2.md` dan `docs/BUILD-VALIDATION-v9.md` untuk rincian serta checklist uji.


## Arah produk dan panduan developer

- `docs/ROADMAP-PRODUK.md`: prinsip produk, fase pengembangan, standar satu topik, status review, dan arah menjaga akses inti tanpa kewajiban login/berlangganan.
- `docs/DEVELOPMENT-GUIDE.md`: alur aman GitHub Desktop, file sumber utama, cara menambah materi/soal, dan pengujian sebelum commit.
- `docs/ASSESSMENT-VALIDATION.md`: hitungan bank dan batas validasi terbaru.

Documeds saat ini adalah website statis. Fitur inti tidak memakai API AI berbayar atau server aplikasi. Progres belajar tertentu disimpan di browser pengguna dan belum tersinkron lintas perangkat.


## v12 — pengalaman belajar di ponsel
Deep Learn sekarang dapat dibuka per subbab, sementara Quick Learn tetap menjadi ringkasan yang langsung terlihat. Bagian DOKI 6-Lapis distandardisasi sebagai Memory Lab. Gambar eksternal memiliki fallback ilustrasi lokal jika host sumber tidak tersedia; atribusi dan tautan lisensi sumber tetap dipertahankan. Lihat `docs/MOBILE-AND-DEEP-LEARN-UX-v12.md`.


### Materi klinis Endokrin terbaru
- Hipertiroidisme & Graves Disease: `materials/clinical/hipertiroidisme-graves.html` (pilot, perlu review klinis independen).


## Hypothyroidism Visual Integration v16

The hypothyroidism page now includes three optional, locally hosted Documeds SVG visuals: normal vs low thyroid hormone production, systemic effects, and myxedema coma overview. See `docs/HYPOTHYROIDISM-VISUAL-INTEGRATION-v16.md` for placement and source notes.

## Audit kualitas klinis v18
Lihat `docs/CLINICAL-CONTENT-AUDIT-v18.md` untuk ringkasan pemeriksaan sembilan halaman Clinical Endocrinology, pembaruan dosis dewasa/pediatrik, glosarium, navigasi kembali, dan pekerjaan lanjutan yang masih terbuka. Dosis di materi adalah contoh berbasis sumber yang dicantumkan dan memerlukan review klinisi independen sebelum digunakan sebagai acuan pelayanan.


## Quality status — v19

- Preclinical Endocrine: 9 units, 37 subsections, each with an additional medical-student deepening panel.
- Current sample banks: 100 Preclinical questions, 100 Preclinical recall cards, 69 Clinical questions, and 74 Clinical recall cards (review status remains documented in the data).
- All public HTML pages carry the developer identity footer.
- See `docs/MASTER-CONTENT-AUDIT-v19.md` for content coverage and remaining gaps.


## DOKI Drug & Dose Lab (v20)

Katalog farmakologi Endokrin tahap pertama, tautan obat pada halaman Clinical/Preclinical, kalkulator dosis berbasis berat badan, kalkulator GIR, dan konversi dekstrosa. Katalog tidak memberikan rekomendasi dosis otomatis. Kategori kehamilan FDA A/B/C/D/X dijelaskan sebagai sistem historis; penilaian kehamilan, laktasi, pediatri, ginjal dan hati dipisahkan. Lihat `docs/DRUG-LIST-REVIEW-v20.md`.


## DOKI Drug & Dose Lab v21
Katalog obat lintas sistem, profil dosis terkurasi, contoh penulisan resep edukatif, kalkulator, serta navigasi kembali dan lanjut. Detail dosis hanya dipublikasikan pada profil dengan rujukan yang telah dikurasi.


## Perubahan UX dan Prescription Lab v23

Dashboard memiliki shortcut Simulasi Resep, Daily Dose yang bisa dijelajahi, dan preset Study Planner. Simulasi resep memeriksa kelengkapan identitas, bentuk resep, signa, dan kecocokan dengan skenario latihan. Mode kasus terpandu saat ini mencakup dua skenario dewasa; mode bebas dapat dipakai untuk latihan kasus lain.

Drug Lab disusun sebagai katalog sistem organ → penyakit → obat. Indeks nama obat mencakup berbagai bidang, sedangkan profil farmakologi terperinci yang tersedia pada versi ini masih 19 profil Endokrin. Entri indeks tanpa profil terkurasi tidak menampilkan dosis atau detail klinis yang belum ditinjau.


## v27 — Penyegaran UI menyeluruh

- Mengadaptasi referensi UI terbaru ke dalam sistem desain bersama: font Plus Jakarta Sans, palet emerald/sky/gold/coral/lavender, latar netral, kartu membulat, bayangan lembut, tombol dan form konsisten, serta elemen navigasi yang lebih jelas.
- Menerapkan stylesheet bersama ke dashboard dan seluruh halaman aktif: Study Planner, Daily Dose, Recall Cards, Quiz Arena, Simulasi Resep, Preclinical/Clinical Library, DOKI Drug & Dose Lab, Exam Center, Visual Learning, dan template materi.
- Tampilan halaman materi dibuat konsisten tanpa mengubah susunan atau isi klinis, sumber, ilustrasi, diagram, bank soal, atau mekanisme pembelajaran.
- **DOKI dipertahankan sepenuhnya:** karakter dan mood board, animasi, sapaan, kartu DOKI, DOKI 6-Lapis, Memory Lab, Kamus DOKI, serta DOKI Random Challenge tidak diganti atau dihapus. Aset pada `assets/doki/`, kode JavaScript, dan data aplikasi dipertahankan.
- Referensi UI yang ditempel hanya berupa potongan dashboard; angka statistik dummy, nama profil contoh, dan konten mockup tidak disalin ke aplikasi. Struktur fungsional DocuMeds tetap menjadi sumber utama.


## v31 — Diabetes Mellitus Interactive Learning Map

Buka **Peta Diabetes** dari sidebar / Clinical Library untuk menjelajahi tujuh cabang belajar (konsep dasar, diagnosis, tatalaksana, algoritma pengobatan, komplikasi, hipoglikemia, dan KAD/HHS) dengan 65 node interaktif. Setiap node menyediakan quick view dan tautan ke materi lengkap yang sudah ada. Progress disimpan dalam `documeds.v1.*`; konsep dapat ditambahkan ke Recall Cards dan My Notes. Lihat `docs/DIABETES-INTERACTIVE-LEARNING-MAP-v31.md` untuk struktur, sumber, dan batas penggunaan medis.


### v42 — Mind Map placement
Mind Map si DOKI remains accessible from its own navigation item. The duplicate shelf has been removed from the Library overview. Relevant learning pages now show a small contextual invitation at the bottom of their Materi content.
