# Visual Diagram & Material Integration Audit — v45

## Tujuan
Merapikan diagram alur yang memiliki ujung panah bertumpuk, garis yang berakhir di ruang kosong, atau teks yang melampaui node; sekaligus memastikan ilustrasi tampil langsung pada subbab yang membahasnya.

## Diagram yang dibangun ulang
- `assets/illustrations/chronic-diabetes-complications.svg`: jalur mikro/makrovaskular memiliki ujung panah terpisah; input neuropati dan PAD bertemu tanpa kepala panah ganda; hanya satu panah masuk ke kartu kaki diabetik; judul kaki diabetik dipecah menjadi beberapa baris agar muat.
- `assets/illustrations/diabetes-type2-flow.svg`: dua penyebab bergabung tanpa marker yang bertumpuk; satu panah keluar dari titik gabung menuju konsep kerja insulin yang tidak mencukupi.
- `assets/illustrations/endocrine/endocrine-map.svg`: lima kelompok organ memiliki lima panah mandiri dari batang pusat.

## Visual yang ditanamkan langsung ke materi
- DM1: infografis edukasi DM1 dan perbandingan DM1/DM2.
- DM2: infografis patofisiologi dan diagram alur DM2.
- DMG: infografis DMG ditampilkan langsung, tidak lagi tersembunyi di `<details>`.
- MODY/LADA: infografis diabetes khusus ditampilkan langsung, tidak lagi tersembunyi di `<details>`.
- Komplikasi kronis: peta komplikasi dan diagram kaki diabetik lokal.
- Hipoglikemia: glucometer lokal ditampilkan langsung tanpa ketergantungan pada gambar eksternal.
- Preclinical u03: histologi folikel tiroid dan efek hormon tiroid tampil di subbab yang relevan.
- Preclinical u06: infografis regulasi glukosa normal tampil pada subbab kerja insulin di jaringan.
- DOKI Drug & Dose Lab: contoh visual format resep Metformin ditambahkan ke bagian format resep.

## Interaktivitas
Gambar diagram dalam elemen figure secara otomatis dapat diperbesar melalui lightbox (kecuali gambar yang memang sudah mempunyai tautan/tombol sendiri). Konsep penting di bawah diagram berupa chip yang membuka popup istilah DOKI di halaman yang sama.

## Prinsip visual
Diagram SVG tetap bersifat edukatif dan bukan citra klinis. Caption menjelaskan konteks serta batas ilustrasi. Gambar pengguna tetap utuh; catatan konteks ditambahkan pada visual yang memuat angka/terapi ringkas.

## Validasi visual
- 46 SVG berhasil diparse sebagai XML dan dirender menjadi PNG untuk pemeriksaan.
- 19 referensi diagram Preclinical pada kurikulum diperiksa terhadap aset file.
- 20 halaman HTML diperiksa untuk ID, referensi lokal, dan stylesheet v45.
- Fitur lightbox dipasang otomatis untuk gambar dalam figure yang belum memiliki tautan/tombol sendiri.

## Lokasi visual yang diperbarui
| Materi | Visual yang sekarang dapat ditemukan langsung di subbab |
|---|---|
| DM tipe 1 | Ilustrasi autoimun sel beta, infografis DM1, serta perbandingan DM1/DM2 |
| DM tipe 2 | Skema patofisiologi, infografis DM2, perbandingan DM1/DM2, dan flowchart DM2 |
| DM gestasional | Skema plasenta dan infografis DMG yang tampil langsung |
| MODY/LADA | Skema perbandingan dan infografis jenis diabetes khusus yang tampil langsung |
| Komplikasi kronis DM | Flowchart komplikasi, infografis komplikasi, dan skema kaki diabetik |
| Hipoglikemia | Flowchart pertolongan awal serta ilustrasi glucometer lokal |
| Preclinical tiroid | Diagram folikel, histologi lokal, sintesis T3/T4, efek hormon, dan sumbu HPT |
| Preclinical pankreas/glukosa | Pulau Langerhans, sekresi insulin, infografis regulasi glukosa normal, dan homeostasis puasa |
| DOKI Drug & Dose Lab | Acuan kelengkapan resep serta contoh format resep Metformin |

## Hasil HTTP dan perlindungan data
- 35 halaman/aset diuji melalui server HTTP lokal: seluruhnya mengembalikan status 200.
- 18 file emote/aset DOKI, 13 file bank soal/ujian, dan 7 infografis yang diunggah pengguna identik dengan v44.
- Tidak ada data soal, kunci jawaban, profil, maupun localStorage yang diubah oleh revisi visual ini.
