# Build Validation — DocuMeds v33

Tanggal pemeriksaan: 7 Desember 2026

## Ringkasan perubahan

- Memperbaiki alur kembali dari halaman Mind Map si DOKI dan halaman Mind Map DM.
- Menyamakan label navigasi aktif menjadi **Mind Map si DOKI** dan judul peta menjadi **Mind Map DM** / nama peta Preclinical yang sesuai.
- Breadcrumb pada halaman peta menggunakan urutan **Beranda → Mind Map si DOKI → nama peta**.
- Tautan yang masuk dari Clinical Library, Preclinical Library, katalog Mind Map, serta materi Clinical/Preclinical membawa penanda asal navigasi.
- Tombol kembali mengutamakan riwayat browser pada tab yang sama agar pengguna kembali ke halaman asal dan posisi scroll sebelumnya. Tautan fallback disediakan untuk kasus halaman dibuka langsung atau riwayat tidak tersedia.
- Menambahkan infografis DM Gestasional ke materi DMG dan Mind Map DM.
- Menambahkan infografis DM Gestasional/MODY/LADA ke materi MODY/LADA dan Mind Map DM.
- Kedua gambar disimpan sebagai aset lokal, menggunakan lazy loading, teks alternatif, caption, dan tautan untuk membuka ukuran penuh.
- Mind Map Preclinical Regulasi Glukosa & Insulin tetap dibuka melalui parameter peta yang benar.

## Pemeriksaan statis

| Pemeriksaan | Hasil |
|---|---:|
| Dokumen HTML | 23 diperiksa |
| Berkas JavaScript | 21 lolos `node --check` |
| Berkas JSON | 26 valid |
| ID HTML ganda | Tidak ditemukan pada dokumen yang diperiksa |
| Referensi lokal CSS/JS/gambar/tautan | Tidak ditemukan yang hilang |
| Label aktif lama `Peta Diabetes` | Tidak ditemukan pada navigasi aktif |
| Breadcrumb Mind Map | Konsisten |
| Penggunaan tombol kembali pintar | Tersedia di katalog dan halaman peta |
| Aset DOKI dibandingkan dengan v32 | Identik |
| Infografis DMG baru | Tersedia dan dirujuk dari materi serta peta |
| Infografis DMG/MODY/LADA baru | Tersedia dan dirujuk dari materi serta peta |

## Smoke test HTTP lokal

Server lokal sementara mengembalikan HTTP 200 untuk:

- `/index.html`
- `/pages/mind-map-library.html`
- `/pages/diabetes-learning-map.html`
- `/materials/clinical/diabetes-melitus-gestasional.html`
- `/materials/clinical/diabetes-monogenik-mody-lada.html`
- Kedua aset infografis baru.

## Catatan pengujian

Pengujian statis dan smoke test HTTP berhasil. Pengujian visual lintas perangkat dan simulasi browser end-to-end belum dapat diselesaikan pada lingkungan ini. Perilaku tombol kembali perlu dikonfirmasi langsung di browser setelah dipasang pada GitHub Pages, khususnya saat berpindah dari dashboard, Clinical Library, Preclinical Library, dan materi penyakit.

## Catatan medis dan penggunaan visual

Infografis dipertahankan sebagai visual edukasi yang diunggah pengguna. Caption/note pada materi menjelaskan bahwa angka TTGO 75 g dan target glukosa perlu dibaca sesuai strategi/pedoman fasilitas dan konteks klinis; gambar bukan algoritma diagnosis atau perintah terapi tunggal. MODY memerlukan konteks keluarga dan konfirmasi genetik bila sesuai; LADA memerlukan interpretasi autoantibodi dan C-peptide bersama gambaran klinis.
