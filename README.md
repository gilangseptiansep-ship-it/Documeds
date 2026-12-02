# Documeds

**Documeds** adalah platform belajar kedokteran berbasis web untuk membantu mahasiswa mempelajari materi preklinik dan klinik, mengulang materi dengan recall cards, berlatih soal, serta memantau kegiatan belajar.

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

- Dashboard dan pendamping belajar DOKI.
- Study Planner, Daily Dose, dan My Notes.
- Preclinical Library dengan materi Endokrin.
- Clinical Library dengan materi pilot Diabetes Melitus Tipe 2.
- Exam Center: Quiz Arena, Recall Center, latihan blok, dan kerangka Try Out.
- Visual Learning Center untuk gambar, diagram, dan video tersemat.

Kelengkapan materi dan bank soal berbeda untuk setiap topik. Status pilot atau pengembangan harus diperhatikan sebelum fitur digunakan sebagai sumber belajar utama.

## Peta folder

```text
Documeds/
├── index.html                 # Halaman utama / dashboard
├── assets/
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
| Mengatur tinggi Exam Center yang tertanam di dashboard | `assets/js/exam-embed-resize.js` |
| Mengatur navigasi halaman materi | `assets/js/navigation.js` |
| Data kurikulum Endokrin | `data/endocrine-curriculum.json` |
| Bank soal preklinik | `data/endocrine-quiz.json` |
| Recall preklinik | `data/endocrine-recall.json` |
| Bank soal klinis DM2 | `data/exams/clinical-dm2-questions.json` |
| Peta halaman materi | `data/content-map.json` dan rute di `assets/js/dashboard.js` |
| Materi klinis DM2 | `materials/clinical/diabetes-melitus-tipe-2.html` |

## Catatan teknis

- Dashboard menyimpan sebagian progres belajar di `localStorage` browser dengan prefix `documeds.v1.`. Data tersebut tersimpan di browser/perangkat yang digunakan, bukan tersinkron otomatis ke akun atau perangkat lain.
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
