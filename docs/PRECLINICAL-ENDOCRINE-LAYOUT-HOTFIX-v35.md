# Build Validation — DocuMeds v35

Tanggal: 7 Desember 2026  
Basis proyek: DocuMeds v34

## Perbaikan utama

Screenshot pengguna memperlihatkan area Preclinical Endokrin mengecil, unit navigation melebar menjadi panel tengah, dan tab di kolom materi menyempit sampai teks patah. Penyebabnya adalah benturan selector:

1. `layout-audit-v34.css` menerapkan grid artikel (`1fr + 205–238px`) ke semua `.layout`; halaman Endokrin memiliki struktur berbeda (`.side + .main`).
2. `reference-ui.css` memakai selector global `.main { margin-left:256px }`, sehingga kolom materi internal ikut menerima offset sidebar aplikasi.

Perbaikan v35 menambahkan `preclinical-endocrine-layout` dan `preclinical-layout-hotfix-v35.css`, dengan grid spesifik navigator unit + kolom materi; margin generik dinetralkan hanya pada kolom internal tersebut. Pada tablet/ponsel, unit navigator berada di atas materi dan dapat digulir horizontal. Tabs tetap horizontal dan tidak mematahkan kata per huruf.

## Hasil pemeriksaan

- Halaman Preclinical Endokrin memuat stylesheet hotfix v35.
- Elemen `main` memiliki kelas `preclinical-endocrine-layout`.
- Grid desktop: `minmax(230px,280px) minmax(0,1fr)`.
- Grid tablet: satu kolom; navigator berada di atas konten.
- Kolom `.main` internal: `margin:0`, `width:100%`, `min-width:0`.
- Tab materi: row/horizontal, tidak memakai `writing-mode` vertikal.
- Seluruh HTML diperiksa untuk ID ganda dan referensi lokal.
- Seluruh JSON diparse.
- Seluruh JavaScript melewati `node --check`.
- Seluruh stylesheet CSS diperiksa dengan parser CSS.
- Smoke test HTTP dilakukan untuk halaman dan stylesheet hotfix.

## Catatan browser zoom

Pada screenshot, elemen global (sidebar, topbar, font, dan hero) tampak diskalakan sangat kecil secara seragam, setara dengan browser zoom yang jauh di bawah 100%. Setelah memperbarui aplikasi, pengguna sebaiknya mengembalikan Chrome zoom ke 100% dengan `Ctrl+0` untuk melihat ukuran normal. Hotfix ini memperbaiki benturan grid/kolom, tetapi tidak dan tidak seharusnya menimpa pengaturan zoom aksesibilitas browser.

## Batasan pengujian

Chromium headless tidak menyelesaikan render dalam lingkungan build (proses menggantung/DBus), jadi hasil screenshot otomatis desktop/tablet/mobile tidak tersedia. Karena itu tampilan visual final perlu dicek setelah deployment.
- Smoke test HTTP 200: `index.html`, halaman Preclinical Endokrin dengan query U07, stylesheet hotfix, stylesheet layout audit, `endocrine-learning.js`, dan `endocrine-curriculum.json`.
- Pada tablet, tiga panel sisi disusun menjadi grid dua kolom dengan navigator unit selebar penuh; pada ponsel panel kembali satu kolom.
