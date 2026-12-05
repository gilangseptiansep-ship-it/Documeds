# Build Validation — DocuMeds v25

## Ringkasan perubahan
- Kop tengah: **Klinik Pratama dr. Doki** dan **Jl. Doku, Konoho Barat**.
- Kiri atas: nama dokter dan SIP.
- Kanan atas: tanggal resep dan riwayat alergi.
- Tengah lembar: hanya rincian obat `R/ ...` dan signa `S ...`, terpusat secara horizontal.
- Kiri bawah: nama pasien, nomor RM, tanggal lahir, berat badan, dan alamat tetap **Konoha Timur**.
- Kanan bawah: paraf ilustratif biru dan cap kotak biru berisi **KLINIK dr. DOKI**, nama dokter dinamis, serta SIP dinamis.
- Penanda kecil **SIMULASI AKADEMIK** tetap terlihat pada cap dan tepi bawah preview.
- Input paraf manual dihapus; paraf ilustratif tidak lagi membutuhkan isian pengguna.
- Pemilihan skenario tetap mengisi data pasien terkait. Metformin memakai `p.c.` dan Levothyroxine memakai `a.c.`.

## Pemeriksaan teknis
- `node --check` pada seluruh JavaScript lokal: lulus.
- Seluruh berkas JSON: berhasil diparse.
- ID DOM pada `index.html`: tidak ada duplikat.
- Referensi aset dan tautan lokal: diperiksa; tidak ada referensi lokal yang hilang dari halaman aktif.
- Rubrik format resep: maksimum 85 poin; kesesuaian kasus maksimum 15 poin.
- Uji Chromium terisolasi memakai HTML komponen aktual, stylesheet `prescription-sim.css`, dan `prescription-sim.js`: berhasil.
- Uji kasus Levothyroxine: dokter dan SIP otomatis tampil di identitas kiri atas dan cap kanan bawah; data pasien Ny. B / SIM-002; aturan pakai `S 1 dd Tab I a.c.`; skor 100/100 dengan seluruh isian benar.
- Uji mobile lebar 390 px: tidak ada overflow horizontal pada lembar resep (scrollWidth sama dengan clientWidth).
- Cap biru menyesuaikan nama dokter dan nomor SIP yang dimasukkan; paraf ilustratif tampil tanpa input tanda tangan manual.

## Batas pemeriksaan
- Pengujian dilakukan pada komponen Simulasi Resep dalam harness Chromium terisolasi. Seluruh halaman aplikasi dan integrasi GitHub Pages tetap perlu diperiksa setelah paket dipasang pada server lokal atau GitHub Pages.
- Konten resep merupakan simulasi akademik dengan identitas fiktif, bukan dokumen untuk pelayanan atau penebusan obat.
