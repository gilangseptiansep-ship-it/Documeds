# Build Validation — Documeds v23

## Perubahan yang divalidasi
- Dashboard memiliki navigasi Simulasi Resep dan shortcut dari halaman Beranda.
- Medical Daily Dose memuat 64 topik; navigasi sebelumnya/berikutnya, acak, pencarian, dan daftar topik dihubungkan ke satu indeks.
- Study Planner memiliki preset 3/7/14/30 hari yang mengisi rentang tanggal dan tetap mengizinkan edit manual.
- Quiz Arena tidak lagi menampilkan dua catatan cakupan klinis panjang yang diminta dihapus; ringkasan filter dibuat singkat.
- Drug & Dose Lab menampilkan katalog bertingkat sistem organ → penyakit → obat; profil terkurasi menampilkan informasi farmakologi, ADME, populasi khusus, rute, serta template resep.
- Form resep mengikuti lembar contoh yang diberikan: identitas dokter/fasilitas, DPJP opsional, data pasien, alergi, tanggal, berat badan bila relevan, item R/, signa S, dan paraf.
- Simulasi resep menilai kelengkapan format secara terpisah dari kecocokan terhadap skenario; mode bebas tidak mengklaim menilai ketepatan klinis otomatis.

## Batas konten
- Indeks lintas sistem berisi nama obat yang dikelompokkan per penyakit; detail farmakologi terkurasi masih tersedia untuk 19 profil Endokrin.
- Dua skenario terpandu yang disertakan merupakan kasus latihan dewasa; kasus lain dapat dilatih melalui mode bebas, tetapi evaluasi ketepatan klinis otomatis belum tersedia untuk mode tersebut.
- Profil obat dan contoh regimen tetap memerlukan review dokter/farmasis independen sebelum dijadikan bahan ajar final atau dipakai dalam praktik.

## Pemeriksaan teknis
- JavaScript: `node --check` untuk seluruh file JS.
- JSON: seluruh file JSON diparsing ulang.
- HTML: tautan/aset lokal, ID duplikat, dan struktur dokumen diperiksa.
- Browser: uji halaman dashboard, perpindahan tab, Daily Dose, preset Planner, Simulasi Resep, dan katalog obat pada Chromium desktop serta viewport mobile.
