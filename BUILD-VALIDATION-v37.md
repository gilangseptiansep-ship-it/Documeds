# Build Validation — DocuMeds v37

Tanggal: 8 Desember 2026

## Hasil statis

| Pemeriksaan | Hasil |
|---|---:|
| JavaScript eksternal | 24 lolos `node --check` |
| JavaScript inline HTML | 7 lolos `node --check` |
| JSON | 26 valid |
| CSS | 21 lolos parsing |
| HTML | 23 diperiksa |
| Halaman dengan shell navigasi | 18 |
| Halaman dengan popup istilah | 18 |
| Halaman dengan profile-sync | 19 (termasuk dashboard) |
| ID HTML duplikat | 0 |
| Referensi lokal hilang | 0 |
| Entri kamus Clinical | 88 |
| Kartu Visual Learning | 9 |

## Pemeriksaan khusus

- Popup istilah memakai kamus berdasarkan topik Clinical atau Preclinical.
- Konten dinamis Quick View Mind Map, Exam Center, Recall, dan profil obat memanggil ulang binder istilah.
- DM Gestasional dan MODY/LADA tetap memiliki infografis di materi Clinical lengkap.
- Visual Learning tidak memiliki daftar tautan video/YouTube; tautan atribusi sumber gambar tetap disediakan.
- Profile sync membaca/menulis `documeds.v1.name`, memperbarui slot nama pada Dashboard dan shell, memigrasi key lama yang ditemukan, dan tidak menyimpan fallback ketika belum ada profil.

## Smoke test profil

Node VM test berhasil untuk:
1. Membaca nama yang tersimpan di `documeds.v1.name`.
2. Memperbarui slot Dashboard dan shell.
3. Menulis perubahan nama dalam format kanonis JSON string.
4. Menampilkan fallback tanpa menimpa storage kosong.
5. Memigrasi nama dari `documeds.v1.profile` lama.

## Smoke test HTTP lokal

HTTP 200 untuk halaman utama, Visual Learning, Katalog Obat, Mind Map Library, Diabetes Learning Map, Exam Center, materi DMG/MODY-LADA, Preclinical Endokrinologi, helper JavaScript, stylesheet popup, dua kamus, dan infografis DMG serta MODY/LADA.

## Batasan

Chromium tidak menyelesaikan pengujian visual end-to-end pada lingkungan build. Perlu uji browser langsung pada deployment GitHub Pages dan ukuran layar laptop/tablet/HP sebelum menyebut tampilan final tervalidasi secara visual. Sinkronisasi profil berlaku pada browser/origin yang sama, bukan lintas perangkat/cloud.
