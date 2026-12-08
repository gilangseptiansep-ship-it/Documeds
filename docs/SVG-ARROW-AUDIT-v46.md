# SVG Arrow Audit — v46

Audit dilakukan pada semua SVG di `assets/illustrations`. Masalah utama adalah beberapa elemen `<path>` berisi lebih dari satu subpath (`M ... M ...`) tetapi hanya menerima satu `marker-end`. Browser menempatkan marker pada akhir subpath yang tidak selalu dimaksudkan sebagai setiap cabang, sehingga beberapa cabang kehilangan kepala panah atau panah tampak berada di jalur yang salah.

Perbaikan memecah konektor menjadi garis trunk tanpa marker dan cabang-cabang terpisah dengan marker/polygon panah. Khusus peta komplikasi kronis, alur neuropati dan PAD masuk ke garis pengumpul yang sama, kemudian satu panah keluar menuju kotak risiko kaki diabetik.

Diagram yang diberi nama versi baru: `chronic-diabetes-complications-v46.svg`, `endocrine-map-v46.svg`, `hpt-axis-v46.svg`, dan `type1-autoimun-insulin-v46.svg`. Semua referensi HTML/JSON terkait diperbarui.
