# DOCUMEDS Endocrine Pilot v2 — Build Validation

Tanggal pemeriksaan: 1 Desember 2026.

## Pemeriksaan statis yang lulus
- 9 unit kurikulum dan 37 subbab terbaca dari JSON.
- 117 entri glossary; istilah tidak memiliki duplikasi persis.
- 82 soal kuis; setiap soal memiliki tepat satu jawaban benar dan setiap opsi memiliki rasional.
- 82 kartu recall.
- Seluruh 37 subbab memiliki minimal satu soal kuis dan satu kartu recall.
- 18 file SVG lolos parsing XML.
- Referensi aset lokal pada halaman HTML yang dipaketkan berhasil di-resolve; placeholder pada template sengaja dikecualikan.
- JavaScript eksternal dan inline lolos pemeriksaan sintaks Node.js.
- Kredit developer dan tautan Instagram/TikTok hadir pada homepage serta halaman materi contoh.

## Batas pemeriksaan
- Pemeriksaan di atas adalah pemeriksaan statis pada file. Ini bukan pengganti uji tampilan langsung di Chrome/Firefox, uji responsif pada perangkat nyata, maupun review akademik/klinis oleh dosen atau klinisi independen.
- Sebelum publikasi, buka halaman modul melalui GitHub Pages (bukan `file://`) untuk memastikan `fetch()` dapat membaca JSON, tombol kuis/recall bekerja, gambar terlihat, dan navigasi tidak 404.
- Materi adalah pilot edukasi. Jangan gunakan sebagai satu-satunya dasar keputusan klinis. Untuk tindakan klinis, periksa pedoman terbaru dan supervisi profesional.
