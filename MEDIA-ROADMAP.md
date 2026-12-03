# Documeds Media Roadmap — dari "teks doang" jadi "kebayang"

## Kenapa ini prioritas #1 sekarang
Data audit v4: dari 12 halaman materi, 2 halaman NOL gambar (keduanya justru
halaman PREKLINIK = audience yang paling butuh bayangan). Video/motion: 0.
Mahasiswa preklinik belum pernah lihat glukosa "masuk sel" — mereka hafal kalimatnya.

## Aturan produksi visual Documeds (biar konsisten & gratis)
1. **Satu topik = 1 hero schematic + 1 diagram tiap sub-konsep penting.**
2. Format utama: **SVG animasi** (seperti demo-animasi-insulin-reseptor.html).
   Ringan (KB-an, bukan MB-an), jalan di kuota pas-pasan, tanpa langganan.
   YouTube hanya pelengkap, bukan tulang punggung.
3. Gaya visual: palet Documeds (mint #2b8a7d, koral #e97a68, kuning #e9bd57,
   lavender #b9a7e8), font sistem, label Bahasa Indonesia, dan selalu ada
   blok "Bayangin gini" yang gambarnya MEMANG menggambarkan analoginya.
4. Setiap visual wajib punya caption kecil + sumber konsep di footer.

## Prioritas eksekusi (urutan kerja)
### Sprint 1 — tutup lubang terbesar dulu
| Halaman | Status sekarang | Visual yang dibuat |
|---|---|---|
| preclinical/endokrin-homeostasis.html | 0 gambar | animasi "termostat tubuh" (umpan balik negatif) + peta kelenjar |
| preclinical/endokrinologi.html | 7 gambar (ok, tinggal rapihin) | — konsistenkan gaya saja |
| endokrin/diabetes-melitus.html | 0 gambar | redirect/check: kalau halaman lama, gabungkan ke klinis & arahkan |

### Sprint 2 — klinis inti (sudah ada gambar, tambah motion)
| Halaman | Visual tambahan |
|---|---|
| DM tipe 2 | animasi kunci–pintu (SUDAH ADA: demo-animasi-insulin-reseptor.html) + flow diagnosis interaktif |
| DM tipe 1 | animasi "serangan autoimun ke sel beta" |
| DKA vs HHS | animasi perbandingan (keasaman vs osmolalitas) — sudah ada SVG statis, dianimasikan |
| Hipoglikemia | animasi "otak kehabisan bensin" |

### Sprint 3 — pelengkap
GDM (plasenta vs insulin), MODY-LADA (peta usia-onset), komplikasi kronis
(peta "orgam serangan": mata–ginjal–saraf–jantung), Graves (mata & tiroid),
koma miksedema (red flags flow).

## Perkiraan biaya & alat
- Alat: Inkscape/Figma (gratis) + teks editor. Export SVG, animasi pakai SMIL/CSS.
- Estimasi: 1 visual = 1–2 jam kerja setelah template jadi. Sprint 1 bisa selesai dalam 1 hari kerja.
- Target: setiap halaman materi punya >= 3 visual (1 animasi) dalam 2 minggu.
