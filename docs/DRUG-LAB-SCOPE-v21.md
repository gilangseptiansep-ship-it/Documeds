# DOKI Drug & Dose Lab v21

## Struktur
- Profil obat terkurasi: dosis, rute, kontraindikasi, populasi khusus, penyesuaian ginjal/hati, monitoring, dan sumber.
- Indeks obat lintas sistem: nama generik/kelas yang dikelompokkan menurut kondisi. Entri indeks tanpa detail dosis tidak boleh diperlakukan sebagai rekomendasi resep.
- Prescription Practice: contoh resep edukatif dewasa, instruksi terapi emergensi, dan template perhitungan pediatri.

## Ruang lingkup
- Katalog indeks menampilkan kelompok obat pada bidang klinis yang memiliki data obat.
- Profil dosis terperinci hanya ditampilkan untuk entri yang memiliki sumber/rujukan yang sudah dikurasi di `data/endocrine-drugs.json`.
- Nama obat dari indeks lintas sistem tidak diberi dosis otomatis. Setiap dosis baru harus diperiksa terhadap pedoman/label resmi dan kondisi populasi sebelum dipindahkan ke materi tatalaksana.

## Contoh resep
- Metformin IR 500 mg PO dua kali sehari bersama makan adalah contoh dosis awal pada label produk dewasa; cek eGFR, formulasi, toleransi dan indikasi. Sumber: DailyMed metformin tablets: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=23aa50c5-28fe-4322-b5c6-1f1c48409b16
- D10 150 mL IV selama 10–15 menit adalah contoh instruksi dewasa untuk hipoglikemia neuroglikopenik dari materi/rujukan PERKENI yang tercantum pada profil dextrose; bukan protokol pediatri.

## Keselamatan
- FDA Pregnancy Category A/B/C/D/X adalah kategori historis. Label modern menggunakan PLLR (Pregnancy, Lactation, and Females and Males of Reproductive Potential).
- Dosis anak harus membedakan mg/kg/dosis dan mg/kg/hari, mencantumkan batas maksimum, konsentrasi, dan interval.
- Kalkulator menghitung angka berdasarkan protokol yang dimasukkan pengguna; tidak memilih obat atau dosis.
