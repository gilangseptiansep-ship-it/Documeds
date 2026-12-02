# Build Validation — v19

Tanggal: 3 Desember 2026

## Inventaris
- 16 file HTML (termasuk template dan alias/redirect).
- 9 halaman Clinical Endocrinology aktif.
- Preclinical Endocrine: 9 unit, 37 subbab; seluruh 37 subbab memiliki panel pendalaman DOKI opsional.
- Preclinical assessment: 100 soal dan 100 recall cards.
- Clinical glossary: 74 istilah; Preclinical glossary: 188 istilah.
- Watermark/footer identitas pengembang dipasang/seragam pada seluruh HTML.

## Pemeriksaan statis
- HTML parsing: 16/16 berhasil.
- JSON parsing: seluruh file valid.
- SVG XML parsing: seluruh ilustrasi valid.
- JavaScript syntax: seluruh berkas `assets/js/*.js` lulus `node --check`.
- Relative local links/assets: tidak ada yang rusak pada 16 HTML; template menggunakan ilustrasi lokal yang valid.
- Duplicate HTML IDs: tidak ditemukan.
- Watermark identity: 16/16 HTML memuat meta author dan identitas footer.
- ZIP integrity: akan diuji setelah pengemasan akhir.

## Batasan
- Ini audit konten dan kode secara statis, bukan pengesahan klinis.
- Browser interaction, visual regression di perangkat fisik, dan review dokter/dosen belum dilakukan.
- Sembilan halaman Clinical masih pilot. Lihat `docs/MASTER-CONTENT-AUDIT-v19.md` untuk gap per halaman.
