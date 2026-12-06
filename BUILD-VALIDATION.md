# BUILD VALIDATION — DocuMeds v31

Tanggal pemeriksaan: 7 Desember 2026

## Hasil validasi statis

- 24 file JSON dapat dibaca.
- 18 berkas JavaScript eksternal lulus `node --check`.
- Script inline pada Exam Center (termasuk integrasi Recall tambahan) lulus pemeriksaan sintaks.
- Peta memiliki 7 cabang dan 65 node interaktif.
- Semua node memiliki quick explanation, alasan/mekanisme, analogi, DOKI memory tip, clinical pearl, dan tautan materi lengkap.
- Seluruh tautan file dan anchor materi lengkap pada 65 node ditemukan.
- Tidak ada ID HTML duplikat pada 11 halaman yang disentuh.
- Seluruh selector ID yang digunakan JavaScript peta ditemukan pada HTML.
- Lima infografis unggahan dan dua ilustrasi vektor internal hadir pada galeri peta.
- Sidebar, Clinical Library, tujuh halaman Clinical diabetes, dan halaman Preclinical Endokrin memiliki akses menuju peta.
- Integrasi `customRecallCards`, `documeds.v1.notes`, dan `documeds.v1.activityDays` memakai penyimpanan DocuMeds yang sudah ada.
- 12 endpoint lokal (HTML, CSS, JS, JSON, dan gambar) merespons HTTP 200 melalui server statis lokal.

## Cakupan peta

A. Konsep dasar DM; B. Diagnosis; C. Tatalaksana; D. Algoritma pengobatan; E. Komplikasi; F. Hipoglikemia; G. KAD dan HHS.

## Batas pengujian

Uji visual dan interaksi end-to-end dengan Chromium tidak dapat dijalankan karena akses browser ke file dan localhost diblokir oleh kebijakan lingkungan (`ERR_BLOCKED_BY_ADMINISTRATOR`). Karena itu, validasi visual lintas perangkat masih perlu dilakukan setelah ZIP dipasang pada GitHub Pages atau server pengguna.

Konten dan alur dosis emergensi merupakan materi edukasi, bukan order klinis. Penggunaan klinis tetap memerlukan pedoman terkini, kondisi pasien, supervisi, dan protokol fasilitas; review klinisi independen tetap disarankan.
