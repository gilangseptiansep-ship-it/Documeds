# Build Validation — DocuMeds v26

## Ringkasan perubahan
- Form obat tunggal diubah menjadi daftar dinamis yang dapat menambahkan dan menghapus baris obat.
- Setiap obat mempunyai isian mandiri: nama generik, kekuatan, bentuk sediaan, jumlah, dosis per penggunaan, frekuensi, rute, waktu/aturan pakai, dan catatan signa.
- Preview memuat semua obat di bagian tengah lembar resep. Setiap obat dicetak sebagai `R/ ... No. ...` dan `S ...` secara terpisah.
- Teks yang disalin memuat seluruh daftar obat, bukan hanya entri pertama.
- Penilaian kelengkapan memeriksa tiap obat dan mendistribusikan bobot 55 poin bagian obat di antara semua entri, sehingga menambah baris tidak membuat nilai format melebihi 85.
- Skema kecocokan kasus diubah menjadi `expected.medications[]`, sehingga skenario multi-obat dapat ditambahkan kemudian tanpa mengubah mesin penilaian.
- Mode bebas menerima beberapa obat; pilihan obat, interaksi, kombinasi, dan dosis klinis tetap perlu diverifikasi oleh pengguna dari sumber klinis.

## Pemeriksaan teknis
- JavaScript `prescription-sim.js`: `node --check` lulus.
- Pemeriksaan struktur HTML dan ID duplikat: dilakukan pada `index.html`.
- Validasi JSON: dilakukan pada seluruh berkas JSON proyek.
- Pemeriksaan statis seluruh JavaScript: `node --check` lulus.
- Pemeriksaan seluruh HTML: tidak ditemukan ID DOM ganda atau tautan/aset lokal relatif yang hilang.
- Seluruh 23 berkas JSON berhasil diparse.
- Uji Chromium headless untuk interaksi dinamis dicoba, tetapi proses browser tidak berhasil berjalan di lingkungan eksekusi ini. Karena itu, interaksi tambah/hapus, hasil penilaian multi-obat, dan tampilan desktop/mobile belum dinyatakan lulus browser QA.

## Batas pemeriksaan
- Kasus terpandu yang saat ini tersedia (Metformin XR dan Levothyroxine) tetap berkunci satu obat karena deskripsi kasusnya memang menyebut satu obat. Tidak ditambahkan contoh kombinasi obat baru tanpa skenario klinis dan sumber yang memadai.
- Mode bebas menilai kelengkapan format untuk semua baris obat, bukan kesesuaian klinis kombinasi/dosis.
- Pengujian pada GitHub Pages tetap perlu dilakukan setelah paket dipublikasikan.
