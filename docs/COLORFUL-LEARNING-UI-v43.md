# DocuMeds v43 — Colorful Learning UI

## Tujuan
Membuat konten DocuMeds lebih menarik dibaca tanpa mengubah identitas DOKI, informasi medis, atau fungsionalitas. Visual memakai pastel yang terarah, bukan warna acak pada setiap elemen.

## Mind Map si DOKI
- Grid utama tiga kolom pada desktop.
- Cabang ke-7 ditempatkan di tengah pada baris terakhir; pada tablet mengambil lebar terbatas di tengah, pada ponsel kembali menjadi satu kolom.
- Tujuh cabang memakai warna identitas: mint, sky, gold, lavender, coral, red, dan teal.
- Root node, progress, mini-case, referensi, dan galeri visual mendapatkan aksen warna pendamping.
- Hover/focus, pembukaan cabang, dan kemunculan elemen diberi animasi pendek; `prefers-reduced-motion` dihormati.

## Tabel dan kartu lintas halaman
- Tabel: header gradient mint–sky–lavender, baris bergantian pastel, hover state, dan overflow horizontal yang tetap berada di dalam `.table-wrap`.
- Quick Learn: quick-item memakai aksen mint/sky/gold bergantian.
- DOKI 6-Lapis: kartu memakai aksen warna halus per kelompok.
- Accordion: summary mendapat gradient ringan dan state terbuka lebih mudah dikenali.
- Callout: info (sky), warning (amber), success (mint), pearl (amber), alert (coral).
- Visual Learning, katalog obat, kuis, recall, dan simulasi resep memakai warna aksen per kelompok kartu.

## Batasan keamanan dan kompatibilitas
Lapisan baru hanya CSS, dimuat terakhir dengan query `?v=43` untuk menghindari cache stylesheet lama. Tidak ada selector reset global, dependency baru, JavaScript baru, perubahan isi klinis, atau perubahan penyimpanan.

## Validasi
Pemeriksaan sintaks JS, parsing CSS, JSON, ID HTML, path lokal, serta HTTP lokal selesai. Browser Chromium dalam lingkungan build menolak navigasi lokal dengan `ERR_BLOCKED_BY_ADMINISTRATOR`; screenshot hasil render belum dapat diverifikasi otomatis dan perlu dicek setelah deployment.
