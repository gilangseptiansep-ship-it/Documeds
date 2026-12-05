# Build Validation — DocuMeds v24

## Perubahan yang divalidasi
- Preview resep menampilkan kop tengah atas: **Klinik Pratama dr. Doki** dan **Jl. Doku, Konoho Barat**.
- Sisi kiri atas memuat tanggal resep dan riwayat alergi; sisi kanan atas memuat nama dokter dan SIP.
- Area kanan bawah menampilkan `R/ [nama obat] [kekuatan] [bentuk] No. [jumlah]` dan baris `S [frekuensi] [dosis] [aturan pakai]`.
- Area kiri bawah memuat paraf/tanda tangan dokter. Blok pasien di kanan bawah memuat nama, nomor RM, tanggal lahir, berat badan, dan alamat tetap **Konoha Timur**.
- Pasien otomatis berubah sesuai kasus yang dipilih (contoh Levothyroxine: Ny. B, SIM-002, 15 Juni 1994, 60 kg; Metformin: Tn. A, SIM-001, 12 April 1978, 70 kg).
- Input dokter disederhanakan menjadi nama dokter, SIP, dan paraf; input ruang, unit, dan DPJP dihapus dari simulasi sesuai komposisi preview baru.
- Default aturan waktu pakai mengikuti skenario: Metformin `p.c.` dan Levothyroxine `a.c.`.
- Iframe Recall/Quiz mengirim ukuran dari tinggi konten `main.wrap`, bukan tinggi viewport dokumen. Parent hanya menerapkan perubahan tinggi yang bermakna. Perpindahan tab dalam embed tidak memicu scroll ke atas dan shell embed memakai `overflow-anchor:none`.

## Pemeriksaan teknis
- `node --check` pada `assets/js/prescription-sim.js`, `assets/js/exam-embed-resize.js`, dan skrip inline Exam Center: lulus.
- Seluruh 23 file JSON berhasil diparsing ulang.
- Seluruh ID DOM yang dipanggil oleh skrip Simulasi Resep ditemukan; tidak ada ID duplikat pada `index.html`.
- Poin rubrik format resep berjumlah tepat 85 poin; kecocokan kasus tetap 15 poin.
- Isolated Chromium test: Levothyroxine memuat `a.c.` dan data pasien Ny. B/SIM-002; Metformin memuat `p.c.` dan data pasien Tn. A/SIM-001; resep Levothyroxine yang lengkap memperoleh 100/100 terhadap kunci skenario.
- Preview resep diperiksa pada viewport desktop dan 390 px; tidak ditemukan horizontal overflow pada lembar resep.
- Harness iframe terisolasi: tinggi awal stabil, kemudian bertambah satu kali saat konten benar-benar bertambah, dan tidak terus meningkat setelahnya.

## Batas pengujian
- Browser lingkungan eksekusi menolak akses HTTP ke server lokal dengan `ERR_BLOCKED_BY_ADMINISTRATOR`, sehingga seluruh halaman utama beserta dua iframe tidak dapat diuji end-to-end dari satu sesi browser. Preview resep dan mekanisme ukuran iframe diuji terpisah menggunakan Chromium.
- Tetap lakukan pemeriksaan visual akhir melalui Live Server atau GitHub Pages setelah ZIP dipasang.
