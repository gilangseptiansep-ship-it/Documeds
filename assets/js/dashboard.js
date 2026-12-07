(() => {
  "use strict";
  const DOKI_ASSETS = {
    happy: "assets/doki/doki-main.png",
    calm: "assets/doki/doki-normal.png",
    focused: "assets/doki/doki-focused.png",
    reminder: "assets/doki/doki-reminder.png",
    support: "assets/doki/doki-support.png",
    celebrate: "assets/doki/doki-celebrate.png",
    sleepy: "assets/doki/doki-sleepy.png",
    clock: "assets/doki/doki-clock.png",
    book: "assets/doki/doki-book.png",
    board: "assets/doki/doki-official-mood-board.jpg"
  };
  const KEY = "documeds.v1.";
  const read = (name, fallback) => {
    try { const value = localStorage.getItem(KEY + name); return value ? JSON.parse(value) : fallback; }
    catch (error) { console.warn("Documeds storage unavailable", error); return fallback; }
  };
  const write = (name, value) => {
    try { localStorage.setItem(KEY + name, JSON.stringify(value)); }
    catch (error) { toast("Browser tidak bisa menyimpan data saat ini."); }
  };
  const today = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
  const addDays = (iso, amount) => { const [y,m,d]=iso.split("-").map(Number); const date=new Date(y,m-1,d,12); date.setDate(date.getDate()+amount); return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`; };
  const formatDate = (iso, options={weekday:"short",day:"numeric",month:"short",year:"numeric"}) => new Date(iso+"T12:00:00").toLocaleDateString("id-ID",options);
  const kindLabel = kind => ({learn:"Belajar materi",recall:"Recall materi",quiz:"Test soal",review:"Review pembahasan"}[kind]||"Belajar");
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  const catalog = {
    clinicalSystem: {
      "Kardiovaskular": ["Hipertensi","Sindrom Koroner Akut","Infark Miokard","Angina Pektoris","Gagal Jantung","Aritmia","Fibrilasi Atrium","Takikardia Supraventrikular","Bradikardia","Penyakit Katup Jantung","Demam Reumatik","Endokarditis","Miokarditis","Perikarditis","Penyakit Jantung Bawaan","Penyakit Arteri Perifer","Syok Kardiogenik"],
      "Respirasi": ["Asma Bronkial","PPOK","Pneumonia","Tuberkulosis Paru","Bronkiektasis","Efusi Pleura","Pneumotoraks","Emboli Paru","Kanker Paru","Penyakit Paru Interstisial","Gagal Napas","ARDS","Hemoptisis","Obstructive Sleep Apnea"],
      "Gastrointestinal & Hepatobilier": ["GERD","Gastritis","Ulkus Peptikum","Perdarahan Saluran Cerna Atas","Perdarahan Saluran Cerna Bawah","Diare Akut","Konstipasi","Sindrom Iritasi Usus","Penyakit Radang Usus","Apendisitis","Hepatitis","Sirosis Hepatis","Asites","Pankreatitis Akut","Kolesistitis","Kolelitiasis","Obstruksi Usus"],
      "Endokrin & Metabolik": ["Diabetes Melitus Tipe 1","Diabetes Melitus Tipe 2","Diabetes Melitus Gestasional","MODY","LADA","Diabetic Ketoacidosis","Hyperosmolar Hyperglycemic State","Hipoglikemia","Komplikasi Kronis Diabetes","Retinopati Diabetik","Nefropati Diabetik","Neuropati Diabetik","Hipertiroidisme","Hipotiroidisme","Koma Miksedema","Struma dan Nodul Tiroid","Tiroiditis","Sindrom Cushing","Penyakit Addison","Akromegali","Diabetes Insipidus","SIADH","Hiperparatiroidisme","Hipoparatiroidisme","Dislipidemia","Obesitas"],
      "Neurologi": ["Stroke Iskemik","Stroke Hemoragik","Epilepsi","Status Epileptikus","Meningitis","Ensefalitis","Nyeri Kepala dan Migrain","Vertigo","Penyakit Parkinson","Guillain-Barré Syndrome","Myasthenia Gravis","Multiple Sclerosis","Neuropati Perifer","Peningkatan Tekanan Intrakranial","Penurunan Kesadaran","Bell's Palsy"],
      "Nefrologi & Urologi": ["Acute Kidney Injury","Penyakit Ginjal Kronis","Sindrom Nefrotik","Sindrom Nefritik","Glomerulonefritis","Infeksi Saluran Kemih","Pielonefritis","Nefrolitiasis","Benign Prostatic Hyperplasia","Retensi Urin","Hematuria","Gangguan Elektrolit","Gangguan Asam Basa","Indikasi Dialisis"],
      "Hematologi & Imunologi": ["Anemia Defisiensi Besi","Anemia Megaloblastik","Anemia Hemolitik","Anemia Aplastik","Talasemia","Leukemia Akut","Leukemia Kronik","Limfoma","Multiple Myeloma","Trombositopenia","Hemofilia","Disseminated Intravascular Coagulation","Neutropenia","Reaksi Transfusi","Gangguan Imunologi Dasar"],
      "Muskuloskeletal": ["Osteoartritis","Rheumatoid Arthritis","Artritis Gout","Fraktur","Dislokasi","Sprain dan Strain","Osteomielitis","Artritis Septik","Osteoporosis","Low Back Pain","Skoliosis","Sindrom Kompartemen","Cedera Tendon","Kegawatdaruratan Muskuloskeletal"],
      "Reproduksi & Obstetri": ["Kehamilan Normal","Antenatal Care","Persalinan Normal","Partograf","Preeklampsia","Eklampsia","Perdarahan Postpartum","Plasenta Previa","Solusio Plasenta","Ketuban Pecah Dini","Persalinan Prematur","Kehamilan Ektopik","Abortus","Malpresentasi","Distosia Persalinan","Kontrasepsi","Penyakit Radang Panggul","Endometriosis","PCOS"],
      "Pediatri & Tumbuh Kembang": ["Penilaian Pertumbuhan dan Perkembangan","Imunisasi","Diare Akut Anak","Dehidrasi pada Anak","Pneumonia Anak","Bronkiolitis","Asma Anak","Kejang Demam","Ikterus Neonatorum","Sepsis Neonatorum","BBLR dan Prematuritas","Gizi Buruk","Demam pada Anak","Penyakit Jantung Bawaan Anak","Anemia pada Anak"],
      "Dermatologi": ["Akne Vulgaris","Dermatitis Atopik","Dermatitis Kontak","Psoriasis","Skabies","Dermatofitosis","Impetigo","Selulitis","Urtikaria","Herpes Zoster","Varisela","Eritema Multiforme","Stevens-Johnson Syndrome","Toxic Epidermal Necrolysis","Kusta"],
      "Mata & Penglihatan": ["Konjungtivitis","Keratitis","Katarak","Glaukoma","Kelainan Refraksi","Retinopati Diabetik","Ablasio Retina","Uveitis","Trauma Mata","Mata Merah Akut","Oklusi Vaskular Retina"],
      "THT & Pendengaran": ["Otitis Eksterna","Otitis Media Akut","Otitis Media Efusi","Gangguan Pendengaran","Rinitis Alergi","Rinosinusitis","Epistaksis","Tonsilitis","Faringitis","Laringitis","Benda Asing THT","Vertigo Perifer","Obstructive Sleep Apnea"],
      "Psikiatri & Kesehatan Jiwa": ["Depresi Mayor","Gangguan Bipolar","Skizofrenia","Gangguan Cemas Menyeluruh","Gangguan Panik","Obsessive Compulsive Disorder","Post-Traumatic Stress Disorder","Gangguan Penggunaan Zat","Delirium","Demensia","Gangguan Somatoform","Gangguan Tidur","Pemeriksaan Status Mental","Penilaian Risiko Bunuh Diri"],
      "Infeksi & Tropik": ["Demam Dengue","Demam Berdarah Dengue","Malaria","Demam Tifoid","Leptospirosis","Rabies","Chikungunya","Filariasis","Amebiasis","Askariasis","Cacing Tambang","Strongyloidiasis","HIV dan AIDS","Sepsis","Infeksi Menular Seksual"],
      "Forensik & Medikolegal": ["Visum et Repertum","Pemeriksaan Luka","Derajat Luka","Tanatologi","Identifikasi Forensik","Pemeriksaan Kekerasan Seksual","Asfiksia","Tenggelam","Keracunan","Etika dan Hukum Kedokteran"],
      "Kesehatan Masyarakat": ["Epidemiologi Dasar","Skrining dan Deteksi Dini","Sensitivitas dan Spesifisitas","Nilai Prediktif Positif dan Negatif","Surveilans Penyakit","Promosi Kesehatan","Kesehatan Ibu dan Anak","Imunisasi Masyarakat","Sanitasi dan Kesehatan Lingkungan","Kesehatan Kerja","Sistem Rujukan","Pembiayaan JKN dan BPJS","Manajemen Bencana"],
      "Anestesi & Kegawatdaruratan": ["Penilaian Pra-Anestesi","Anestesi Umum","Anestesi Regional","Manajemen Jalan Napas","Basic Life Support","Advanced Cardiovascular Life Support","Syok","Sepsis dan Syok Septik","Analgesia dan Sedasi","Perawatan Pasca-ROSC"]
    },
    clinicalDiscipline: {
      "Penyakit Dalam": ["Pendekatan Klinis Pasien dengan Demam","Pendekatan Nyeri Dada","Pendekatan Sesak Napas","Pendekatan Nyeri Abdomen","Pendekatan Edema","Pendekatan Penurunan Kesadaran","Pendekatan Anemia","Pendekatan Ikterus","Pendekatan Penurunan Berat Badan","Interpretasi Tanda Vital dan Red Flags"],

      "Bedah": ["Abses dan Fistula Perianal","Apendisitis","ATLS dan Primary Survey","Atresia Duodenum","Atresia Esofagus","Bedah Anak: Overview","Bedah Digestif: Overview","Bedah Onkologi: Overview","Bedah Plastik: Overview","Bedah Saraf: Overview","Ca Prostat","Cedera Kulit dan Tulang","Cedera Otak Diffuse","Cleft Lip and Palate","Diabetic Foot","Divertikulum Meckel","Fissura Ani dan Prolaps Rektum","GERD Bayi","Hemoroid","Hernia Inguinalis","Hernia Lain","Hernia Umbilikalis dan Granuloma","Hirschsprung","Ileus","Kolesistitis dan Kolelitiasis","Luka Bakar","Peritonitis","Trauma Abdomen","Trauma Toraks","Tumor Payudara","Ulkus Diabetikum"],
      "Dermatovenereologi": ["Akne Vulgaris","Dermatitis Atopik","Dermatitis Kontak Iritan","Dermatitis Kontak Alergi","Psoriasis","Skabies","Tinea Korporis","Tinea Kapitis","Pitiriasis Versikolor","Impetigo","Folikulitis","Selulitis","Erisipelas","Urtikaria","Angioedema","Herpes Simpleks","Herpes Zoster","Varisela","Kusta","Sifilis","Gonore","Ulkus Genital","Kondiloma Akuminata","HIV dan Manifestasi Kulit","Stevens-Johnson Syndrome dan TEN"],
      "Endokrin": ["Diabetes Melitus Tipe 1","Diabetes Melitus Tipe 2","Diabetes Melitus Gestasional","MODY","LADA","Diabetic Ketoacidosis","Hyperosmolar Hyperglycemic State","Hipoglikemia","Komplikasi Kronis Diabetes","Retinopati Diabetik","Nefropati Diabetik","Neuropati Diabetik","Diabetic Foot","Hipertiroidisme","Hipotiroidisme","Koma Miksedema","Struma dan Nodul Tiroid","Kanker Tiroid","Tiroiditis","Sindrom Cushing","Penyakit Addison","Akromegali","Defisiensi Growth Hormone","Diabetes Insipidus","SIADH","Hiperparatiroidisme","Hipoparatiroidisme","Obesitas dan Sindrom Metabolik","Dislipidemia"],
      "Forensik Medikolegal": ["Visum et Repertum","Pemeriksaan Korban Hidup","Pemeriksaan Jenazah","Tanatologi dan Perubahan Postmortem","Identifikasi Forensik","Pemeriksaan Luka dan Derajat Luka","Kekerasan dalam Rumah Tangga","Pemeriksaan Kekerasan Seksual","Asfiksia dan Gantung","Tenggelam","Keracunan dan Toksikologi","Perkiraan Waktu Kematian","Etika Profesi dan Medikolegal","Persetujuan Tindakan Medis dan Rahasia Kedokteran"],
      "Gastrointestinal": ["GERD","Gastritis","Ulkus Peptikum","Dispepsia","Perdarahan Saluran Cerna Atas","Perdarahan Saluran Cerna Bawah","Diare Akut","Diare Kronik","Konstipasi","Hematemesis dan Melena","Hepatitis Akut","Hepatitis Kronik","Sirosis Hepatis","Asites","Pankreatitis Akut","Kolesistitis","Kolelitiasis","Inflammatory Bowel Disease","Irritable Bowel Syndrome","Hemoroid","Apendisitis"],
      "Hemato-Onkologi": ["Anemia Defisiensi Besi","Anemia Megaloblastik","Anemia Hemolitik","Anemia Aplastik","Talasemia","Leukemia Limfoblastik Akut","Leukemia Mieloblastik Akut","Leukemia Mieloid Kronik","Leukemia Limfositik Kronik","Limfoma Hodgkin","Limfoma Non-Hodgkin","Multiple Myeloma","Trombositopenia","Idiopathic Thrombocytopenic Purpura","Hemofilia","Von Willebrand Disease","DIC","Neutropenia Febril","Reaksi Transfusi","Prinsip Kemoterapi"],
      "IKM-KP": ["Epidemiologi Deskriptif","Epidemiologi Analitik","Uji Diagnostik: Sensitivitas dan Spesifisitas","PPV dan NPV","Skrining Penyakit","Surveilans Epidemiologi","Promosi Kesehatan","Kesehatan Ibu dan Anak","Program Imunisasi","Kesehatan Lingkungan dan Sanitasi","Gizi Masyarakat","Kesehatan Kerja","Manajemen Puskesmas","Sistem Rujukan","JKN dan BPJS Kesehatan","Pencegahan dan Pengendalian Infeksi","Penanggulangan Bencana"],
      "Kardiovaskular": ["Hipertensi","Krisis Hipertensi","Sindrom Koroner Akut","STEMI dan NSTEMI","Angina Pektoris","Gagal Jantung Akut","Gagal Jantung Kronis","Aritmia","Fibrilasi Atrium","SVT","VT dan VF","Bradikardia","Penyakit Katup Jantung","Demam Reumatik","Endokarditis Infektif","Perikarditis","Kardiomiopati","Penyakit Jantung Bawaan","Syok Kardiogenik","Penyakit Arteri Perifer"],
      "Mata": ["Anamnesis dan Pemeriksaan Mata","Konjungtivitis","Keratitis","Ulkus Kornea","Katarak","Glaukoma","Kelainan Refraksi","Retinopati Diabetik","Ablasio Retina","Uveitis","Oklusi Vaskular Retina","Trauma Mata","Mata Merah: Red Flags","Benda Asing Mata","Visus dan Interpretasi"],
      "Muskuloskeletal": ["Fraktur Terbuka dan Tertutup","Fraktur Ekstremitas Atas","Fraktur Ekstremitas Bawah","Dislokasi Bahu","Dislokasi Panggul","Sprain dan Strain","Osteoartritis","Rheumatoid Arthritis","Artritis Gout","Artritis Septik","Osteomielitis","Osteoporosis","Low Back Pain","Skoliosis","Sindrom Kompartemen","Cedera Tendon dan Ligamen","Pemeriksaan Muskuloskeletal"],
      "Nefrologi Urologi": ["Acute Kidney Injury","Penyakit Ginjal Kronis","Sindrom Nefrotik","Sindrom Nefritik","Glomerulonefritis Akut","Infeksi Saluran Kemih","Pielonefritis","Batu Ginjal","Hidronefrosis","Benign Prostatic Hyperplasia","Kanker Prostat","Retensi Urin","Hematuria","Inkontinensia Urin","Gangguan Elektrolit","Gangguan Asam Basa","Indikasi Hemodialisis"],
      "Neurologi": ["Stroke Iskemik","Stroke Hemoragik","TIA","Epilepsi","Status Epileptikus","Kejang Pertama","Meningitis","Ensefalitis","Migrain","Tension-Type Headache","Cluster Headache","Vertigo Perifer","Vertigo Sentral","Parkinson","Guillain-Barré Syndrome","Myasthenia Gravis","Multiple Sclerosis","Neuropati Perifer","Bell's Palsy","Peningkatan TIK","Penurunan Kesadaran","Pemeriksaan Saraf Kranial"],
      "Obstetri Ginekologi": ["Antenatal Care","Kehamilan Normal","Persalinan Normal","Partograf","Induksi dan Augmentasi Persalinan","Preeklampsia","Eklampsia","Perdarahan Antepartum","Plasenta Previa","Solusio Plasenta","Perdarahan Postpartum","Ketuban Pecah Dini","Persalinan Prematur","Kehamilan Ektopik","Abortus","Malpresentasi","Distosia Bahu","Gawat Janin dan CTG","Infeksi Nifas","Kontrasepsi","Penyakit Radang Panggul","Endometriosis","PCOS","Mioma Uteri","Kanker Serviks","Kista Ovarium"],
      "Pediatri": ["Neonatologi: Pemeriksaan Bayi Baru Lahir","Ikterus Neonatorum","Sepsis Neonatorum","BBLR dan Prematuritas","Resusitasi Neonatus","Pertumbuhan dan Perkembangan","Imunisasi","Diare Akut dan Dehidrasi","Pneumonia Anak","Bronkiolitis","Asma Anak","Kejang Demam","Demam pada Anak","Gizi Buruk dan Malnutrisi","Anemia Anak","Tuberkulosis Anak","Dengue pada Anak","Penyakit Jantung Bawaan","Kelainan Kongenital","Kegawatdaruratan Pediatri"],
      "Psikiatri": ["Anamnesis Psikiatri","Pemeriksaan Status Mental","Depresi Mayor","Gangguan Bipolar","Skizofrenia","Gangguan Cemas Menyeluruh","Gangguan Panik","OCD","PTSD","Gangguan Somatoform","Delirium","Demensia","Gangguan Penggunaan Alkohol","Gangguan Penggunaan Zat","Risiko Bunuh Diri","Gangguan Tidur","Psikofarmakologi Dasar"],
      "Respirasi": ["Asma Bronkial","Eksaserbasi Asma","PPOK","Eksaserbasi PPOK","Pneumonia Komunitas","Pneumonia Nosokomial","Tuberkulosis Paru","Efusi Pleura","Pneumotoraks","Emboli Paru","Kanker Paru","Bronkiektasis","Penyakit Paru Interstisial","Gagal Napas","ARDS","Hemoptisis","Interpretasi Spirometri","Interpretasi Analisis Gas Darah"],
      "THT-KL": ["Otitis Eksterna","Otitis Media Akut","Otitis Media Kronis","Mastoiditis","Gangguan Pendengaran","Tuli Konduktif dan Sensorineural","Rinitis Alergi","Rinosinusitis Akut","Rinosinusitis Kronis","Epistaksis","Tonsilitis","Abses Peritonsil","Faringitis","Laringitis","Disfonia","Benda Asing Hidung dan Telinga","Vertigo Perifer","Obstructive Sleep Apnea","Trauma THT"],
      "Tropmed": ["Demam Dengue","Demam Berdarah Dengue","Malaria","Demam Tifoid","Leptospirosis","Chikungunya","Rabies","Filariasis","Amebiasis","Askariasis","Trikuriasis","Cacing Tambang","Strongyloidiasis","Skistosomiasis","Pedikulosis","Scabies","Infeksi Parasit pada Kehamilan","Pencegahan Penyakit Tropis"]
    },
    preclinical: {
      "Blok Dasar Kedokteran": [
        "Orientasi Ilmu Kedokteran dan Homeostasis","Terminologi Anatomi, Posisi, dan Bidang Tubuh","Biologi Sel: Membran, Organel, dan Transport","Jaringan Dasar: Epitel, Ikat, Otot, dan Saraf","Histologi Dasar dan Teknik Mikroskopi","Biokimia: Karbohidrat, Protein, Lipid, dan Asam Nukleat","Enzim, ATP, dan Bioenergetika","Genetika: DNA, RNA, dan Ekspresi Gen","Dasar Biologi Molekuler dan Cell Signaling","Fisiologi Sel dan Mekanisme Umpan Balik","Dasar Imunologi dan Respons Inflamasi","Pengantar Mikrobiologi dan Parasitologi","Pengantar Patologi Umum","Pengantar Farmakologi dan Keselamatan Obat"
      ],
      "Blok Muskuloskeletal": [
        "Anatomi Tulang dan Penanda Permukaan","Anatomi Sendi dan Ligamen","Anatomi Otot dan Kompartemen Ekstremitas","Histologi Tulang, Kartilago, dan Otot","Osteogenesis dan Remodeling Tulang","Fisiologi Kontraksi Otot Rangka","Neuromuscular Junction dan Unit Motorik","Biomekanika Gerak dan Tuas Tubuh","Fisiologi Sendi dan Propriosepsi","Penyembuhan Tulang: Tahap Biologis","Metabolisme Kalsium dan Fosfat","Korelasi Klinis: Dasar Osteoporosis dan Gangguan Mineral Tulang"
      ],
      "Blok Kardiovaskular": [
        "Anatomi Makroskopis Jantung dan Mediastinum","Anatomi Pembuluh Darah dan Sirkulasi Koroner","Histologi Miokardium dan Pembuluh Darah","Embriologi Jantung dan Pembentukan Septum","Sistem Konduksi Jantung","Potensial Aksi Sel Pacemaker dan Miokardium","Siklus Jantung dan Bunyi Jantung","Curah Jantung, Preload, Afterload, dan Kontraktilitas","Kurva Pressure-Volume Ventrikel","Hemodinamika dan Aliran Darah","Regulasi Tekanan Darah: Baroreseptor dan RAAS","Mikrosirkulasi dan Pertukaran Kapiler","Dasar Elektrofisiologi dan Gelombang EKG","Transport Oksigen dan Perfusi Jaringan","Korelasi Klinis: Mekanisme Iskemia Miokard"
      ],
      "Blok Respirasi": [
        "Anatomi Saluran Napas Atas dan Bawah","Anatomi Paru, Pleura, dan Dinding Toraks","Histologi Trakea, Bronkus, dan Alveolus","Embriologi Sistem Respirasi","Mekanika Ventilasi dan Kerja Napas","Compliance Paru dan Tegangan Permukaan","Volume dan Kapasitas Paru","Ventilasi Alveolar dan Ruang Rugi","Difusi Gas dan Membran Alveolus-Kapiler","Perfusi Paru dan Rasio Ventilasi-Perfusi","Transport Oksigen dan Karbon Dioksida","Regulasi Pernapasan oleh Pusat Respirasi","Kontrol Kimiawi Pernapasan dan Kemoreseptor","Hubungan Respirasi dengan Keseimbangan Asam-Basa","Korelasi Klinis: Dasar Hipoksemia dan Hiperkapnia"
      ],
      "Blok Gastrointestinal": [
        "Anatomi Rongga Mulut, Esofagus, dan Lambung","Anatomi Usus Halus dan Usus Besar","Anatomi Hati, Kandung Empedu, dan Pankreas","Histologi Dinding Saluran Cerna","Sistem Saraf Enterik dan Regulasi Motilitas","Fisiologi Menelan dan Peristaltik","Sekresi Saliva, Asam Lambung, dan Enzim Pencernaan","Pencernaan dan Absorpsi Karbohidrat","Pencernaan dan Absorpsi Protein","Pencernaan dan Absorpsi Lemak","Fisiologi Hati dan Metabolisme Bilirubin","Pembentukan dan Sirkulasi Empedu","Fungsi Eksokrin dan Endokrin Pankreas","Regulasi Nafsu Makan dan Rasa Kenyang","Mikrobiota Usus dan Fungsi Barrier Mukosa"
      ],
      "Blok Endokrin dan Metabolisme": [
        "1. Apa yang dimaksud komunikasi endokrin?",
        "2. Klasifikasi hormon",
        "3. Reseptor dan jalur sinyal",
        "4. Stimulus sekresi dan umpan balik",
        "5. Transport, durasi kerja, dan metabolisme hormon",
        "1. Anatomi dan hubungan vaskular",
        "2. Hormon hipofisis anterior dan posterior",
        "3. Empat sumbu hormon utama",
        "4. Pola sekresi dan konsep klinis dasar",
        "1. Anatomi dan histologi tiroid",
        "2. Sintesis hormon T3 dan T4",
        "3. Transport, konversi, dan kerja T3/T4",
        "4. Regulasi sumbu HPT",
        "1. Anatomi dan sel paratiroid",
        "2. Aksi PTH pada tulang dan ginjal",
        "3. Vitamin D dan kalsitriol",
        "4. PTH, kalsitonin, dan FGF23",
        "1. Anatomi dan histologi adrenal",
        "2. Steroidogenesis dan hormon korteks",
        "3. Sistem renin–angiotensin–aldosteron (RAAS)",
        "4. Medula adrenal dan respons stres akut",
        "1. Anatomi dan histologi pankreas",
        "2. Sekresi insulin: dari glukosa ke eksositosis",
        "3. Kerja insulin pada jaringan",
        "4. Glukagon dan keadaan puasa",
        "5. Incretin dan integrasi makan–puasa",
        "1. Sumbu hipotalamus–hipofisis–gonad",
        "2. Fisiologi testis",
        "3. Fisiologi ovarium dan siklus menstruasi",
        "4. Plasenta, kehamilan, dan laktasi",
        "1. Pineal dan ritme sirkadian",
        "2. Ginjal dan jantung sebagai organ endokrin",
        "3. Saluran cerna dan jaringan metabolik",
        "1. Asal embriologis struktur endokrin",
        "2. Integrasi hormon dalam kondisi sehari-hari",
        "3. Cara berpikir saat membaca hasil hormon",
        "4. Peta korelasi klinis"
      ],
      "Blok Ginjal dan Urogenital": [
        "Anatomi Ginjal, Ureter, Vesika, dan Uretra","Histologi Nefron dan Apparatus Juxtaglomerular","Aliran Darah Ginjal dan Autoregulasi","Filtrasi Glomerulus dan GFR","Reabsorpsi dan Sekresi Tubulus","Transport Natrium, Kalium, dan Air","Mekanisme Pemekatan dan Pengenceran Urin","Regulasi Volume Cairan Ekstraseluler","RAAS dan Regulasi Tekanan Darah","Regulasi Keseimbangan Asam-Basa","Homeostasis Natrium, Kalium, Kalsium, dan Fosfat","Fisiologi Miksi dan Refleks Berkemih","Fungsi Endokrin Ginjal: Renin, EPO, dan Vitamin D","Korelasi Klinis: Dasar Edema dan Gangguan Filtrasi"
      ],
      "Blok Hematologi dan Imunologi": [
        "Hematopoiesis dan Regulasi Sumsum Tulang","Morfologi dan Fungsi Eritrosit","Hemoglobin: Struktur, Sintesis, dan Kurva Disosiasi Oksigen","Metabolisme Besi, Folat, dan Vitamin B12","Leukosit dan Diferensiasi Sel Darah","Trombosit dan Hemostasis Primer","Kaskade Koagulasi dan Fibrinolisis","Golongan Darah ABO dan Rhesus","Imunitas Innate: Barier, Fagosit, dan Komplement","Imunitas Adaptif: Sel T dan Sel B","Presentasi Antigen dan MHC","Antibodi dan Respons Imun Humoral","Hipersensitivitas Tipe I–IV","Toleransi Imun dan Autoimunitas","Dasar Transfusi dan Reaksi Imunologis"
      ],
      "Blok Neurologi dan Indra": [
        "Organisasi Sistem Saraf Pusat dan Perifer","Anatomi Otak, Meninges, dan Ventrikel","Anatomi Medula Spinalis dan Traktus","Histologi Neuron, Glia, dan Sinaps","Potensial Aksi dan Transmisi Sinaptik","Neurotransmiter dan Reseptornya","Jalur Sensorik: Spinotalamik dan Kolumna Dorsalis","Jalur Motorik: Kortikospinal dan Ekstrapiramidal","Fungsi Ganglia Basalis dan Serebelum","Batang Otak dan Saraf Kranialis","Sistem Saraf Otonom","Cairan Serebrospinal dan Sawar Darah-Otak","Fisiologi Penglihatan dan Retina","Fisiologi Pendengaran dan Keseimbangan","Aliran Darah Otak dan Autoregulasi"
      ],
      "Blok Reproduksi dan Embriologi": [
        "Anatomi dan Histologi Sistem Reproduksi Pria","Anatomi dan Histologi Sistem Reproduksi Perempuan","Gametogenesis: Spermatogenesis dan Oogenesis","Regulasi Hormonal Siklus Menstruasi","Ovulasi, Fertilisasi, dan Implantasi","Embriologi Minggu Pertama hingga Ketiga","Gastrulasi, Neurulasi, dan Organogenesis","Perkembangan Plasenta dan Membran Janin","Sirkulasi Janin dan Perubahan Saat Lahir","Fisiologi Kehamilan dan Adaptasi Maternal","Fisiologi Persalinan dan Laktasi","Perkembangan Sistem Organ Embrio","Dasar Teratologi dan Periode Kritis Perkembangan"
      ],
      "Blok Tumbuh Kembang": [
        "Prinsip Pertumbuhan dan Perkembangan Manusia","Perkembangan Fisik dan Maturasi Organ","Perkembangan Sistem Saraf dan Kognitif","Perkembangan Motorik Kasar dan Halus","Perkembangan Bahasa dan Sosial-Emosional","Fisiologi Pertumbuhan Tulang dan Pubertas","Regulasi Hormon Pertumbuhan dan IGF-1","Kebutuhan Nutrisi pada Tiap Tahap Usia","Adaptasi Fisiologis Bayi Baru Lahir","Perkembangan Imunitas pada Anak","Dasar Penilaian Antropometri dan Kurva Pertumbuhan","Korelasi Klinis: Dasar Gangguan Pertumbuhan"
      ],
      "Blok Infeksi dan Tropis": [
        "Struktur dan Klasifikasi Bakteri","Pertumbuhan Bakteri dan Faktor Virulensi","Pewarnaan Gram dan Prinsip Identifikasi Bakteri","Struktur Virus dan Siklus Replikasi","Klasifikasi dan Struktur Jamur Medis","Protozoa: Struktur dan Siklus Hidup","Helminth: Klasifikasi dan Siklus Hidup","Vektor dan Penularan Penyakit Tropis","Interaksi Host-Pathogen","Respons Inflamasi terhadap Infeksi","Dasar Kultur dan Pemeriksaan Mikrobiologi","Prinsip Sterilisasi dan Disinfeksi","Mekanisme Kerja Dasar Antimikroba","Resistensi Antimikroba: Mekanisme Dasar","Korelasi Klinis: Demam dan Respons Fase Akut"
      ],
      "Blok Dermatologi dan Organ Indra": [
        "Anatomi dan Histologi Kulit","Epidermis, Dermis, dan Adneksa Kulit","Fungsi Barrier Kulit dan Transepidermal Water Loss","Melanosit dan Pigmentasi Kulit","Fisiologi Keringat dan Termoregulasi","Imunitas dan Inflamasi pada Kulit","Struktur dan Fungsi Rambut serta Kuku","Anatomi dan Histologi Bola Mata","Retina, Fototransduksi, dan Jalur Visual","Fisiologi Akomodasi dan Refleks Pupil","Anatomi Telinga Luar, Tengah, dan Dalam","Transduksi Suara dan Fisiologi Pendengaran","Sistem Vestibular dan Keseimbangan","Pengecapan dan Penciuman"
      ],
      "Blok Patologi dan Mekanisme Penyakit": [
        "Adaptasi Sel: Atrofi, Hipertrofi, Hiperplasia, Metaplasia","Cedera Sel Reversibel dan Irreversibel","Nekrosis dan Apoptosis","Stres Oksidatif dan Kerusakan Sel","Inflamasi Akut dan Mediator Inflamasi","Inflamasi Kronis dan Granuloma","Perbaikan Jaringan dan Penyembuhan Luka","Gangguan Hemodinamik: Edema, Hiperemia, dan Kongesti","Trombosis, Emboli, dan Infark","Gangguan Imunitas dan Hipersensitivitas","Dasar Neoplasia dan Karsinogenesis","Mutasi Genetik dan Perubahan Molekuler pada Kanker","Pengantar Patologi Anatomi dan Sitologi","Pengantar Patologi Klinik dan Interpretasi Hasil Dasar"
      ],
      "Blok Farmakologi Dasar": [
        "Prinsip Farmakokinetik: Absorpsi dan Distribusi","Metabolisme dan Eliminasi Obat","Bioavailabilitas dan First-Pass Effect","Farmakodinamik dan Hubungan Dosis-Respons","Reseptor: Agonis, Antagonis, dan Potensi","Indeks Terapeutik dan Keamanan Obat","Rute Pemberian dan Bentuk Sediaan","Variasi Respons Obat dan Farmakogenetik","Efek Samping, Adverse Drug Reaction, dan Interaksi","Prinsip Dosis pada Populasi Khusus","Dasar Farmakologi Sistem Saraf Otonom","Prinsip Antimikroba dan Resistensi","Rasionalitas Penggunaan Obat dan Medication Safety"
      ],
      "Blok Kesehatan Masyarakat dan Biostatistik": [
        "Konsep Sehat, Sakit, dan Determinan Kesehatan","Epidemiologi Deskriptif: Person, Place, Time","Insidens, Prevalens, dan Ukuran Frekuensi Penyakit","Desain Studi Observasional dan Eksperimental","Bias, Confounding, dan Validitas Studi","Dasar Biostatistik Deskriptif","Distribusi Data dan Ukuran Pemusatan","Uji Hipotesis dan Nilai p","Confidence Interval dan Makna Klinis","Sensitivitas, Spesifisitas, PPV, dan NPV","Likelihood Ratio dan Kurva ROC","Skrining dan Pencegahan Penyakit","Promosi Kesehatan dan Perilaku Kesehatan","Sistem Pelayanan Kesehatan dan Pembiayaan Kesehatan"
      ]
    }
  };
  const icons = {
    "Kardiovaskular":"❤️","Respirasi":"🫁","Gastrointestinal & Hepatobilier":"🥗","Endokrin & Metabolik":"🧪","Neurologi":"🧠","Nefrologi & Urologi":"🫘","Hematologi & Imunologi":"🩸","Muskuloskeletal":"🦴","Reproduksi & Obstetri":"🤰","Pediatri & Tumbuh Kembang":"🧸","Dermatologi":"🧴","Mata & Penglihatan":"👁️","THT & Pendengaran":"👂","Psikiatri & Kesehatan Jiwa":"🧠","Infeksi & Tropik":"🦠","Forensik & Medikolegal":"🔎","Kesehatan Masyarakat":"🏥","Anestesi & Kegawatdaruratan":"🚑",
    "Bedah":"🩺","Dermatovenereologi":"🧴","Endokrin":"🧪","Forensik Medikolegal":"🔎","Gastrointestinal":"🥗","Hemato-Onkologi":"🩸","IKM-KP":"🏥","Mata":"👁️","Nefrologi Urologi":"🫘","Obstetri Ginekologi":"🤰","Psikiatri":"🧠","THT-KL":"👂","Tropmed":"🦠","Penyakit Dalam":"🩺",
    "Blok Dasar Kedokteran":"🔬","Blok Muskuloskeletal":"🦴","Blok Kardiovaskular":"❤️","Blok Respirasi":"🫁","Blok Gastrointestinal":"🥗","Blok Endokrin & Metabolisme":"🧪","Blok Hematologi & Imunologi":"🩸","Blok Ginjal & Urogenital":"🫘","Blok Neurologi":"🧠","Blok Reproduksi & Kehamilan":"🤰","Blok Tumbuh Kembang & Pediatri":"🧸","Blok Infeksi & Tropis":"🦠","Blok Dermatologi & Indera":"🧴","Blok Kedaruratan & Trauma":"🚑","Blok Kesehatan Masyarakat":"🌍"
  };
  const slug = text => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
  const articleRoutes = {
    "hipertiroidisme": "materials/clinical/hipertiroidisme-graves.html",
    "hipotiroidisme": "materials/clinical/hipotiroidisme-koma-miksedema.html",
    "koma-miksedema": "materials/clinical/hipotiroidisme-koma-miksedema.html#deep-myxedema",
    "graves-disease-dan-thyroid-eye-disease": "materials/clinical/hipertiroidisme-graves.html",
    "diabetes-melitus-tipe-1": "materials/clinical/diabetes-melitus-tipe-1.html",
    "diabetes-melitus-tipe-2": "materials/clinical/diabetes-melitus-tipe-2.html",
    "diabetes-melitus-gestasional": "materials/clinical/diabetes-melitus-gestasional.html",
    "mody": "materials/clinical/diabetes-monogenik-mody-lada.html",
    "lada": "materials/clinical/diabetes-monogenik-mody-lada.html",
    "diabetic-ketoacidosis": "materials/clinical/kegawatdaruratan-hiperglikemik.html?topic=diabetic-ketoacidosis",
    "hyperosmolar-hyperglycemic-state": "materials/clinical/kegawatdaruratan-hiperglikemik.html?topic=hyperosmolar-hyperglycemic-state#quick-diagnosis",
    "hipoglikemia": "materials/clinical/hipoglikemia.html",
    "komplikasi-kronis-diabetes": "materials/clinical/komplikasi-kronis-diabetes.html",
    "retinopati-diabetik": "materials/clinical/komplikasi-kronis-diabetes.html#deep-retinopathy",
    "nefropati-diabetik": "materials/clinical/komplikasi-kronis-diabetes.html#deep-kidney",
    "neuropati-diabetik": "materials/clinical/komplikasi-kronis-diabetes.html#deep-neuropathy",
    "diabetic-foot": "materials/clinical/komplikasi-kronis-diabetes.html#deep-foot",
    "1-apa-yang-dimaksud-komunikasi-endokrin": "materials/preclinical/endokrinologi.html?unit=u01&topic=1-apa-yang-dimaksud-komunikasi-endokrin",
    "2-klasifikasi-hormon": "materials/preclinical/endokrinologi.html?unit=u01&topic=2-klasifikasi-hormon",
    "3-reseptor-dan-jalur-sinyal": "materials/preclinical/endokrinologi.html?unit=u01&topic=3-reseptor-dan-jalur-sinyal",
    "4-stimulus-sekresi-dan-umpan-balik": "materials/preclinical/endokrinologi.html?unit=u01&topic=4-stimulus-sekresi-dan-umpan-balik",
    "5-transport-durasi-kerja-dan-metabolisme-hormon": "materials/preclinical/endokrinologi.html?unit=u01&topic=5-transport-durasi-kerja-dan-metabolisme-hormon",
    "1-anatomi-dan-hubungan-vaskular": "materials/preclinical/endokrinologi.html?unit=u02&topic=1-anatomi-dan-hubungan-vaskular",
    "2-hormon-hipofisis-anterior-dan-posterior": "materials/preclinical/endokrinologi.html?unit=u02&topic=2-hormon-hipofisis-anterior-dan-posterior",
    "3-empat-sumbu-hormon-utama": "materials/preclinical/endokrinologi.html?unit=u02&topic=3-empat-sumbu-hormon-utama",
    "4-pola-sekresi-dan-konsep-klinis-dasar": "materials/preclinical/endokrinologi.html?unit=u02&topic=4-pola-sekresi-dan-konsep-klinis-dasar",
    "1-anatomi-dan-histologi-tiroid": "materials/preclinical/endokrinologi.html?unit=u03&topic=1-anatomi-dan-histologi-tiroid",
    "2-sintesis-hormon-t3-dan-t4": "materials/preclinical/endokrinologi.html?unit=u03&topic=2-sintesis-hormon-t3-dan-t4",
    "3-transport-konversi-dan-kerja-t3-t4": "materials/preclinical/endokrinologi.html?unit=u03&topic=3-transport-konversi-dan-kerja-t3-t4",
    "4-regulasi-sumbu-hpt": "materials/preclinical/endokrinologi.html?unit=u03&topic=4-regulasi-sumbu-hpt",
    "1-anatomi-dan-sel-paratiroid": "materials/preclinical/endokrinologi.html?unit=u04&topic=1-anatomi-dan-sel-paratiroid",
    "2-aksi-pth-pada-tulang-dan-ginjal": "materials/preclinical/endokrinologi.html?unit=u04&topic=2-aksi-pth-pada-tulang-dan-ginjal",
    "3-vitamin-d-dan-kalsitriol": "materials/preclinical/endokrinologi.html?unit=u04&topic=3-vitamin-d-dan-kalsitriol",
    "4-pth-kalsitonin-dan-fgf23": "materials/preclinical/endokrinologi.html?unit=u04&topic=4-pth-kalsitonin-dan-fgf23",
    "1-anatomi-dan-histologi-adrenal": "materials/preclinical/endokrinologi.html?unit=u05&topic=1-anatomi-dan-histologi-adrenal",
    "2-steroidogenesis-dan-hormon-korteks": "materials/preclinical/endokrinologi.html?unit=u05&topic=2-steroidogenesis-dan-hormon-korteks",
    "3-sistem-renin-angiotensin-aldosteron-raas": "materials/preclinical/endokrinologi.html?unit=u05&topic=3-sistem-renin-angiotensin-aldosteron-raas",
    "4-medula-adrenal-dan-respons-stres-akut": "materials/preclinical/endokrinologi.html?unit=u05&topic=4-medula-adrenal-dan-respons-stres-akut",
    "1-anatomi-dan-histologi-pankreas": "materials/preclinical/endokrinologi.html?unit=u06&topic=1-anatomi-dan-histologi-pankreas",
    "2-sekresi-insulin-dari-glukosa-ke-eksositosis": "materials/preclinical/endokrinologi.html?unit=u06&topic=2-sekresi-insulin-dari-glukosa-ke-eksositosis",
    "3-kerja-insulin-pada-jaringan": "materials/preclinical/endokrinologi.html?unit=u06&topic=3-kerja-insulin-pada-jaringan",
    "4-glukagon-dan-keadaan-puasa": "materials/preclinical/endokrinologi.html?unit=u06&topic=4-glukagon-dan-keadaan-puasa",
    "5-incretin-dan-integrasi-makan-puasa": "materials/preclinical/endokrinologi.html?unit=u06&topic=5-incretin-dan-integrasi-makan-puasa",
    "1-sumbu-hipotalamus-hipofisis-gonad": "materials/preclinical/endokrinologi.html?unit=u07&topic=1-sumbu-hipotalamus-hipofisis-gonad",
    "2-fisiologi-testis": "materials/preclinical/endokrinologi.html?unit=u07&topic=2-fisiologi-testis",
    "3-fisiologi-ovarium-dan-siklus-menstruasi": "materials/preclinical/endokrinologi.html?unit=u07&topic=3-fisiologi-ovarium-dan-siklus-menstruasi",
    "4-plasenta-kehamilan-dan-laktasi": "materials/preclinical/endokrinologi.html?unit=u07&topic=4-plasenta-kehamilan-dan-laktasi",
    "1-pineal-dan-ritme-sirkadian": "materials/preclinical/endokrinologi.html?unit=u08&topic=1-pineal-dan-ritme-sirkadian",
    "2-ginjal-dan-jantung-sebagai-organ-endokrin": "materials/preclinical/endokrinologi.html?unit=u08&topic=2-ginjal-dan-jantung-sebagai-organ-endokrin",
    "3-saluran-cerna-dan-jaringan-metabolik": "materials/preclinical/endokrinologi.html?unit=u08&topic=3-saluran-cerna-dan-jaringan-metabolik",
    "1-asal-embriologis-struktur-endokrin": "materials/preclinical/endokrinologi.html?unit=u09&topic=1-asal-embriologis-struktur-endokrin",
    "2-integrasi-hormon-dalam-kondisi-sehari-hari": "materials/preclinical/endokrinologi.html?unit=u09&topic=2-integrasi-hormon-dalam-kondisi-sehari-hari",
    "3-cara-berpikir-saat-membaca-hasil-hormon": "materials/preclinical/endokrinologi.html?unit=u09&topic=3-cara-berpikir-saat-membaca-hasil-hormon",
    "4-peta-korelasi-klinis": "materials/preclinical/endokrinologi.html?unit=u09&topic=4-peta-korelasi-klinis",
    "regulasi-insulin-dan-glukagon": "materials/preclinical/endokrinologi.html?unit=u06&topic=regulasi-insulin-dan-glukagon",
    "homeostasis-glukosa-dan-metabolisme-karbohidrat": "materials/preclinical/endokrinologi.html?unit=u06&topic=homeostasis-glukosa-dan-metabolisme-karbohidrat",
    "korelasi-klinis-dasar-resistensi-insulin": "materials/preclinical/endokrinologi.html?unit=u06&topic=korelasi-klinis-dasar-resistensi-insulin",
    "anatomi-dan-histologi-kelenjar-endokrin": "materials/preclinical/endokrinologi.html?unit=u01&topic=anatomi-dan-histologi-kelenjar-endokrin",
    "klasifikasi-hormon-dan-mekanisme-kerjanya": "materials/preclinical/endokrinologi.html?unit=u01&topic=klasifikasi-hormon-dan-mekanisme-kerjanya",
    "reseptor-hormon-dan-second-messenger": "materials/preclinical/endokrinologi.html?unit=u01&topic=reseptor-hormon-dan-second-messenger",
    "mekanisme-feedback-positif-dan-negatif": "materials/preclinical/endokrinologi.html?unit=u01&topic=mekanisme-feedback-positif-dan-negatif"
  };
  const allTopics = [...new Set(Object.values(catalog).flatMap(group => Object.values(group).flat()))];
  let completed = read("completed", []);
  let bookmarks = read("bookmarks", []);
  let tasks = read("tasks", []).map(task=>({...task,date:task.date||today(),kind:task.kind||"learn"}));
  let studyPlans = read("studyPlans", []);
  let events = read("events", []);
  let activityDays = read("activityDays", []);
  let lastActivity = read("lastActivity", null);
  let lastQuiz = read("lastQuiz", null);
  if (!activityDays.length && lastActivity) { activityDays=[lastActivity]; write("activityDays",activityDays); }
  write("tasks",tasks);
  let name = read("name", "Future Doctor");
  const sessionRead = (key, fallback) => { try { return sessionStorage.getItem(key) || fallback; } catch (_) { return fallback; } };
  const initialMode = sessionRead("documeds.lastLibraryMode", "clinical");
  let currentMode = initialMode === "preclinical" ? "preclinical" : "clinical";
  const initialClinicalView = sessionRead("documeds.lastClinicalView", "discipline");
  let clinicalView = initialClinicalView === "system" ? "system" : "discipline";
  let currentCategory = sessionRead("documeds.lastLibraryCategory", currentMode === "preclinical" ? Object.keys(catalog.preclinical)[0] : "Penyakit Dalam");
  let catalogSearch = sessionRead("documeds.lastLibrarySearch", "");
  function getActiveCatalogGroups(){
    if(currentMode === "preclinical") return catalog.preclinical;
    return clinicalView === "system" ? catalog.clinicalSystem : catalog.clinicalDiscipline;
  }
  let currentFlash = 0;
  let flashBack = false;

  function recordActivity() {
    const day=today();
    if (!activityDays.includes(day)) { activityDays.push(day); activityDays.sort(); write("activityDays",activityDays); }
    lastActivity=day; write("lastActivity",lastActivity);
    renderMood(); renderStats(); renderStreakPanel();
  }
  function getStreak() {
    const activeDays=new Set(activityDays);
    let cursor=activeDays.has(today())?today():addDays(today(),-1);
    let count=0;
    while(activeDays.has(cursor) && count<5000){ count++; cursor=addDays(cursor,-1); }
    return count;
  }
  function updateStreak() { recordActivity(); }
  function renderStreakPanel(){
    const count=getStreak(), activeToday=activityDays.includes(today());
    const el=document.getElementById("plannerStreak"), hint=document.getElementById("plannerStreakHint");
    if(el) el.textContent=`${count} ${count===1?"hari":"hari"}`;
    if(hint) hint.textContent=activeToday?"Kamu sudah belajar hari ini. Besok kita lanjut lagi, ya! 🔥":count?"Streak-mu masih terjaga dari kemarin. Selesaikan satu aktivitas hari ini untuk melanjutkannya.":"Mulai satu aktivitas belajar hari ini untuk menyalakan streak-mu.";
  }
  function setMood() {
    if (lastQuiz && lastQuiz.date === today() && lastQuiz.score < 60) {
      return {mood:"support", label:"MOOD SUPPORTIVE", title:"Nggak apa-apa, kita coba lagi! 💜", message:"Nilai latihan belum sesuai harapan? Yuk, lihat pembahasannya. Salah satu soal bukan ukuran kemampuanmu.", status:"💜 Aku temenin kamu belajar lagi.", image:DOKI_ASSETS.support, alt:"DOKI menyemangati setelah hasil kuis kurang memuaskan"};
    }
    if (lastActivity) {
      const diff = Math.floor((new Date(today()+"T00:00:00") - new Date(lastActivity+"T00:00:00")) / 86400000);
      if (diff >= 7) return {mood:"sleepy", label:"MOOD ISTIRAHAT", title:"Kita mulai lagi pelan-pelan, yuk! 🌙", message:"Sudah lama belum sempat belajar? Nggak apa-apa. Pilih satu hal kecil saja hari ini, atau istirahat dulu kalau memang perlu.", status:"🌙 No pressure, take your time.", image:DOKI_ASSETS.sleepy, alt:"DOKI sedang beristirahat"};
      if (diff >= 3) return {mood:"reminder", label:"MOOD REMINDER", title:"Haii, lama nggak ketemu! 🥺", message:"Yuk mulai lagi dari satu topik kecil. Nggak perlu langsung banyak, aku temenin.", status:"🌼 Pelan-pelan mulai lagi.", image:DOKI_ASSETS.reminder, alt:"DOKI mengingatkan untuk mulai belajar lagi"};
    }
    if (tasks.length > 0 && tasks.every(t=>t.done)) {
      return {mood:"happy", label:"MOOD HAPPY", title:"Targetmu selesai semua! ✨", message:"Yey! Kamu sudah menuntaskan rencana hari ini. Jangan lupa kasih waktu buat istirahat juga.", status:"✅ Semua target selesai.", image:DOKI_ASSETS.celebrate, alt:"DOKI merayakan target yang tercapai"};
    }
    if (completed.length >= 3 || tasks.filter(t=>t.done).length >= 2) {
      return {mood:"happy", label:"MOOD HAPPY", title:"Wah, kamu makin konsisten! 🎉", message:"Lihat deh, ada progress yang kamu buat. Pertahankan ritme yang nyaman buatmu, ya!", status:"🌱 Progress kamu bertumbuh.", image:DOKI_ASSETS.celebrate, alt:"DOKI merayakan progress belajar"};
    }
    if (lastActivity === today()) {
      return {mood:"focused", label:"MOOD FOKUS · LAGI BELAJAR", title:"Kita fokus bareng, yuk! 📚", message:"Satu konsep yang benar-benar dipahami lebih berarti daripada buru-buru menuntaskan banyak halaman.", status:"🧠 DOKI ikut fokus nemenin kamu.", image:DOKI_ASSETS.focused, alt:"DOKI sedang fokus belajar dengan laptop"};
    }
    return {mood:"calm", label:"MOOD CERIA · SIAP BELAJAR", title:"Haii! Aku DOKI! 💚", message:"Teman belajar kamu di Documeds. Yuk, belajar sedikit demi sedikit. Nggak harus buru-buru!", status:"🌱 Aku siap nemenin kamu.", image:DOKI_ASSETS.calm, alt:"DOKI tersenyum ceria menyambut sesi belajar"};
  }
  function renderMood() {
    const mood = setMood();
    document.body.classList.remove("mood-reminder","mood-support","mood-happy","mood-sleepy","mood-focused");
    if (mood.mood !== "calm") document.body.classList.add("mood-" + mood.mood);
    document.getElementById("dokiMoodLabel").textContent = mood.label;
    document.getElementById("dokiTitle").textContent = mood.title;
    document.getElementById("dokiMessage").textContent = mood.message;
    document.getElementById("dokiStatus").textContent = mood.status;
    const img = document.getElementById("dokiImage");
    if (img.getAttribute("src") !== mood.image) {
      img.classList.remove("mood-pop");
      img.src = mood.image; img.alt = mood.alt;
      void img.offsetWidth; img.classList.add("mood-pop");
    } else { img.alt = mood.alt; }
  }
  function renderStats() {
    const doneTasks = tasks.filter(t=>t.done).length;
    document.getElementById("statMaterials").textContent = completed.length;
    document.getElementById("statTasks").textContent = doneTasks;
    document.getElementById("statScore").textContent = lastQuiz ? lastQuiz.score + "%" : "—";
    document.getElementById("statStreak").textContent = getStreak() + " hari";
    const pct = allTopics.length ? Math.round(completed.length / allTopics.length * 100) : 0;
    document.getElementById("overallProgressText").textContent = pct + "% · " + completed.length + " dari " + allTopics.length + " topik";
    document.getElementById("overallProgressBar").style.width = pct + "%";
  }
  function renderTasks(targetId, compact=false) {
    const target = document.getElementById(targetId);
    const visibleTasks = compact ? tasks.filter(task=>(task.date||today())<=today()).slice(0,5) : [...tasks].sort((a,b)=>(a.date||today()).localeCompare(b.date||today()));
    if (!visibleTasks.length) {
      target.innerHTML = '<div class="empty compact-empty">Belum ada target untuk ditampilkan. Tambahkan satu hal kecil di planner, yuk! 🌱</div>';
    } else {
      target.innerHTML = visibleTasks.map(task => {
        const due=task.date||today();
        const dueLabel=due===today()?"Hari ini":due<today()?"Lewat target":formatDate(due,{day:"numeric",month:"short"});
        return `<label class="task ${task.done?"done":""}"><input type="checkbox" data-task="${escapeHTML(task.id)}" ${task.done?"checked":""}><span class="task-row-copy"><span class="task-text">${escapeHTML(task.text)}</span><span class="task-meta-line"><span class="task-kind ${escapeHTML(task.kind||"learn")}">${escapeHTML(kindLabel(task.kind))}</span><span class="task-due">${escapeHTML(dueLabel)}</span></span></span>${compact?"":`<button class="delete-task" type="button" data-delete="${escapeHTML(task.id)}" aria-label="Hapus target">×</button>`}</label>`;
      }).join("");
    }
    target.querySelectorAll("[data-task]").forEach(input => input.addEventListener("change", () => {
      const task = tasks.find(t=>t.id===input.dataset.task); if (!task) return;
      task.done = input.checked; write("tasks",tasks); if (input.checked) updateStreak();
      renderTasks("allTasks"); renderTasks("homeTasks",true); renderPlannerProgress(); renderStats(); renderMood(); renderStreakPanel(); renderPlans();
      toast(input.checked?"Satu langkah belajar tercatat. DOKI ikut senang! 💚":"Checklist diperbarui.");
    }));
    target.querySelectorAll("[data-delete]").forEach(button => button.addEventListener("click", () => {
      tasks = tasks.filter(t=>t.id!==button.dataset.delete); write("tasks",tasks);
      renderTasks("allTasks"); renderTasks("homeTasks",true); renderPlannerProgress(); renderStats(); renderMood(); renderPlans();
    }));
  }
  function renderPlannerProgress() {
    const todayTasks=tasks.filter(t=>(t.date||today())===today());
    const done=todayTasks.filter(t=>t.done).length, pct=todayTasks.length?Math.round(done/todayTasks.length*100):0;
    document.getElementById("plannerCount").textContent = `${done} / ${todayTasks.length}`;
    document.getElementById("plannerBar").style.width = pct + "%";
    document.getElementById("homeTaskProgress").textContent = pct + "%";
    document.getElementById("homeTaskBar").style.width = pct + "%";
  }
  function renderPlans(){
    const target=document.getElementById("studyPlansList"); if(!target) return;
    const active=studyPlans.filter(plan=>plan.endDate>=today()).sort((a,b)=>a.startDate.localeCompare(b.startDate));
    if(!active.length){target.innerHTML='<div class="empty compact-empty">Belum ada rencana periode. Buat target pertamamu di atas, yuk! 🌱</div>';return;}
    target.innerHTML=active.map(plan=>{
      const linked=tasks.filter(task=>task.planId===plan.id), done=linked.filter(task=>task.done).length, pct=linked.length?Math.round(done/linked.length*100):0;
      return `<div class="plan-item"><div class="plan-item-top"><div><div class="plan-title">${escapeHTML(plan.title)}</div><div class="plan-meta">${formatDate(plan.startDate)} – ${formatDate(plan.endDate)}</div></div><button class="delete-inline" data-delete-plan="${escapeHTML(plan.id)}" aria-label="Hapus rencana">×</button></div><div class="plan-tags">${(plan.kinds||[]).map(kind=>`<span class="mini-tag ${kind}">${escapeHTML(kindLabel(kind))}</span>`).join("")}</div><div class="progress-row"><span>${done}/${linked.length} saran selesai</span><strong>${pct}%</strong></div><div class="bar"><span style="width:${pct}%"></span></div></div>`;
    }).join("");
    target.querySelectorAll("[data-delete-plan]").forEach(button=>button.addEventListener("click",()=>{
      const id=button.dataset.deletePlan;
      studyPlans=studyPlans.filter(plan=>plan.id!==id); tasks=tasks.filter(task=>task.planId!==id);
      write("studyPlans",studyPlans);write("tasks",tasks);renderPlans();renderTasks("allTasks");renderTasks("homeTasks",true);renderPlannerProgress();renderStats();toast("Rencana dihapus.");
    }));
  }
  function renderEventList(){
    const target=document.getElementById("eventList"); if(!target) return;
    const sorted=[...events].sort((a,b)=>new Date(a.dateTime)-new Date(b.dateTime));
    if(!sorted.length){target.innerHTML='<div class="empty compact-empty">Belum ada jadwal ujian. Tambahkan tanggal pentingmu di atas. 🎓</div>';return;}
    target.innerHTML=sorted.map(event=>{
      const time=new Date(event.dateTime), past=time.getTime()<Date.now();
      return `<div class="event-item"><div class="event-item-top"><div><div class="event-title">${escapeHTML(event.title)}</div><div class="event-meta">${escapeHTML(event.type)} · ${time.toLocaleString("id-ID",{weekday:"short",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}</div></div><button class="delete-inline" data-delete-event="${escapeHTML(event.id)}" aria-label="Hapus event">×</button></div><div class="plan-tags"><span class="mini-tag ${past?"recall":""}">${past?"Sudah lewat":"Akan datang"}</span></div></div>`;
    }).join("");
    target.querySelectorAll("[data-delete-event]").forEach(button=>button.addEventListener("click",()=>{events=events.filter(event=>event.id!==button.dataset.deleteEvent);write("events",events);renderEventList();renderCountdown();toast("Event dihapus.");}));
  }
  function renderCountdown(){
    const now=new Date();
    const upcoming=events.filter(event=>new Date(event.dateTime).getTime()>=now.getTime()).sort((a,b)=>new Date(a.dateTime)-new Date(b.dateTime))[0];
    const title=document.getElementById("homeEventTitle"), meta=document.getElementById("homeEventMeta"), countdown=document.getElementById("homeCountdown");
    if(!upcoming){title.textContent="Belum ada ujian atau event terjadwal";meta.textContent="Tambahkan tanggal UKMPPD, ujian blok, stase, atau target penting lewat Study Planner.";countdown.hidden=true;return;}
    const eventDate=new Date(upcoming.dateTime);
    title.textContent=upcoming.title;
    meta.textContent=`${upcoming.type} · ${eventDate.toLocaleString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"})}`;
    countdown.hidden=false;
    const diff=Math.max(0,eventDate.getTime()-now.getTime());
    const days=Math.floor(diff/86400000), hours=Math.floor((diff%86400000)/3600000), minutes=Math.floor((diff%3600000)/60000), seconds=Math.floor((diff%60000)/1000);
    document.getElementById("countDays").textContent=String(days).padStart(2,"0");
    document.getElementById("countHours").textContent=String(hours).padStart(2,"0");
    document.getElementById("countMinutes").textContent=String(minutes).padStart(2,"0");
    document.getElementById("countSeconds").textContent=String(seconds).padStart(2,"0");
  }
  function renderClock(){
    const now=new Date();
    const clock=document.getElementById("liveClock"), date=document.getElementById("liveDate");
    if(clock) clock.textContent=now.toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",second:"2-digit"});
    if(date) date.textContent=now.toLocaleDateString("id-ID",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
  }
  function renderLibrary() {
    const groups = getActiveCatalogGroups();
    if (!groups[currentCategory]) currentCategory = Object.keys(groups)[0];
    const query = catalogSearch.trim().toLocaleLowerCase("id-ID");
    const categoryList = document.getElementById("categoryList");
    categoryList.innerHTML = Object.keys(groups).map(category => {
      const topics = groups[category];
      const done = topics.filter(topic => completed.includes(slug(topic))).length;
      return `<button class="category-btn ${category===currentCategory?"active":""}" data-category="${escapeHTML(category)}"><span class="category-name"><span>${icons[category]||"📚"}</span><span>${escapeHTML(category)}</span></span><span class="category-mini">${done}/${topics.length}</span></button>`;
    }).join("");
    categoryList.querySelectorAll("[data-category]").forEach(button => button.addEventListener("click", () => { currentCategory=button.dataset.category; catalogSearch=""; try { sessionStorage.setItem("documeds.lastLibraryCategory", currentCategory); sessionStorage.setItem("documeds.lastLibrarySearch", ""); } catch (_) {} document.getElementById("catalogSearch").value=""; renderLibrary(); }));

    const topics = groups[currentCategory];
    const filteredTopics = topics.filter(topic => topic.toLocaleLowerCase("id-ID").includes(query));
    const doneCount = topics.filter(topic => completed.includes(slug(topic))).length;
    const pct = topics.length ? Math.round(doneCount/topics.length*100) : 0;
    document.getElementById("categoryTitle").textContent = currentCategory;
    const isPreclinical = currentMode === "preclinical";
    const mindMapShelf = document.getElementById("libraryMindMapShelf");
    const mindMapCards = document.getElementById("libraryMindMapCards");
    if (mindMapShelf && mindMapCards) {
      const selectedMaps = isPreclinical ? [{title:"Mind Map Regulasi Glukosa & Insulin",desc:"Pankreas endokrin, sekresi insulin, kerja insulin, dan glukagon.",meta:"PRECLINICAL · ENDOKRIN UNIT 06",href:"pages/diabetes-learning-map.html?map=glucose-homeostasis&from=preclinical-library",icon:"🍬",count:"4 cabang · 17 konsep",tone:"sky"}] : [{title:"Mind Map DM",desc:"Konsep dasar, diagnosis, tatalaksana, obat, komplikasi, hipoglikemia, KAD, dan HHS.",meta:"CLINICAL · ENDOKRINOLOGI",href:"pages/diabetes-learning-map.html?from=clinical-library",icon:"🩺",count:"7 cabang · 65 konsep",tone:"mint"}];
      document.getElementById("libraryMindMapTitle").textContent = isPreclinical ? "Mind Map si DOKI · Preclinical" : "Mind Map si DOKI · Clinical";
      document.getElementById("libraryMindMapIntro").textContent = isPreclinical ? "Peta konsep untuk membantu memahami dasar fisiologi sebelum masuk ke penyakit." : "Peta konsep untuk menghubungkan konsep penyakit dengan diagnosis dan keputusan klinis.";
      mindMapCards.innerHTML = selectedMaps.map(map => `<a class="doki-mindmap-library-card ${map.tone}" href="${map.href}"><span class="doki-mindmap-card-icon">${map.icon}</span><span class="doki-mindmap-card-copy"><small>${map.meta}</small><strong>${map.title}</strong><span>${map.desc}</span><em>${map.count}</em></span><span class="doki-mindmap-card-arrow" aria-hidden="true"><i class="fa fa-arrow-right"></i></span></a>`).join("");
    }
    document.getElementById("catalogEyebrow").textContent = isPreclinical ? "PRECLINICAL LIBRARY · BY BLOCK" : (clinicalView === "system" ? "CLINICAL LIBRARY · ORGAN SYSTEMS" : "CLINICAL LIBRARY · CLINICAL DISCIPLINES");
    document.getElementById("categorySub").textContent = isPreclinical ? "Bangun fondasi dari anatomi, histologi, fisiologi, biokimia, hingga mekanisme penyakit. Materi dibuat bertahap dari dasar." : (clinicalView === "system" ? "Temukan penyakit dan pendekatan klinis berdasarkan sistem organ. Satu topik tetap terhubung ke artikel yang sama." : "Temukan materi klinis berdasarkan bidang praktik. Fokus pada diagnosis, penalaran klinis, tatalaksana, dan high-yield.");
    document.getElementById("libraryPageTitle").textContent = isPreclinical ? "Preclinical Library 📚" : "Clinical Library 🩺";
    document.getElementById("libraryPageIntro").textContent = isPreclinical ? "Belajar dari nol, pahami konsepnya, lalu hubungkan dengan ilmu klinis. Nggak perlu buru-buru—kita mulai dari dasar. Setiap blok punya unit dan subbab yang bisa dibuka satu per satu." : "Pahami penyakit, latih clinical reasoning, dan ingat poin penting untuk praktik serta persiapan UKMPPD.";
    document.getElementById("clinicalViewSwitch").hidden = isPreclinical;
    document.querySelectorAll("[data-clinical-view]").forEach(button=>button.classList.toggle("active",button.dataset.clinicalView===clinicalView));
    document.getElementById("libraryDisclaimer").textContent = isPreclinical ? "Ini peta belajar preklinik umum, bukan urutan kurikulum baku. Nama, urutan, dan cakupan blok dapat berbeda antaruniversitas. Materi detail akan dikembangkan bertahap; setiap blok mengutamakan ilmu dasar dan korelasi klinis, bukan tatalaksana penyakit." : "Clinical Library menggabungkan pencarian berdasarkan bidang klinis dan sistem organ. Materi yang sama menggunakan identitas topik yang sama agar progress dan bookmark tidak terduplikasi. Konten klinis akan dilengkapi referensi dan tanggal pembaruan.";
    document.getElementById("categoryCount").textContent = topics.length + " topik";
    document.getElementById("categoryDoneCount").textContent = doneCount + " sudah dipelajari";
    document.getElementById("categoryProgressText").textContent = pct + "%";
    document.getElementById("categoryProgressBar").style.width = pct + "%";
    document.getElementById("categoryTotal").textContent = Object.keys(groups).length + " bidang";
    document.getElementById("catalogHint").textContent = query ? `${filteredTopics.length} topik cocok dengan pencarianmu.` : "Pilih bidang di kiri, lalu tandai topik yang sudah kamu pelajari. ✨";

    const list = document.getElementById("topicList");
    document.getElementById("catalogEmpty").hidden = filteredTopics.length !== 0;
    list.innerHTML = filteredTopics.map(topic => {
      const id=slug(topic), done=completed.includes(id), saved=bookmarks.includes(id);
      const route=articleRoutes[id];
      const title=route?`<a class="topic-title topic-title-link" href="${route}">${escapeHTML(topic)} ↗</a>`:`<div class="topic-title">${escapeHTML(topic)}</div>`;
      const meta=done?"Keren, topik ini sudah pernah kamu pelajari.":route?"Artikel tersedia · ringkasan, diagnosis, dan clinical pearls":"Peta materi tersedia · Artikel lengkap disiapkan bertahap";
      const status=done?"✓ Sudah dipelajari":route?"Baca artikel ↗":"Materi segera disiapkan";
      return `<article class="topic"><span class="topic-icon">${icons[currentCategory]||"📖"}</span><div class="topic-main">${title}<div class="topic-meta">${meta}</div><span class="topic-status ${done?"ready":route?"ready":""}">${status}</span></div><div class="topic-actions"><button class="icon-btn ${saved?"saved":""}" data-bookmark="${id}" title="${saved?"Hapus bookmark":"Simpan bookmark"}" aria-label="Bookmark">${saved?"★":"☆"}</button><button class="icon-btn ${done?"marked":""}" data-complete="${id}" title="${done?"Batalkan tanda belajar":"Tandai sudah belajar"}" aria-label="Tandai sudah belajar">${done?"✓":"○"}</button></div></article>`;
    }).join("");
    list.querySelectorAll("[data-complete]").forEach(button => button.addEventListener("click", () => {
      const id=button.dataset.complete;
      completed = completed.includes(id) ? completed.filter(x=>x!==id) : [...completed,id];
      write("completed",completed); if (completed.includes(id)) updateStreak(); else recordActivity();
      renderLibrary(); renderStats(); renderMood();
      toast(completed.includes(id)?"Yeay! Satu progress tercatat. 💚":"Tanda belajar diperbarui.");
    }));
    list.querySelectorAll("[data-bookmark]").forEach(button => button.addEventListener("click", () => {
      const id=button.dataset.bookmark;
      bookmarks = bookmarks.includes(id)?bookmarks.filter(x=>x!==id):[...bookmarks,id];
      write("bookmarks",bookmarks); renderLibrary(); toast(bookmarks.includes(id)?"Disimpan ke bookmark ⭐":"Bookmark dihapus.");
    }));
  }
  document.getElementById("catalogSearch").value = catalogSearch;
  document.getElementById("catalogSearch").addEventListener("input", event => { catalogSearch=event.target.value; try { sessionStorage.setItem("documeds.lastLibrarySearch", catalogSearch); } catch (_) {} renderLibrary(); const input=document.getElementById("catalogSearch"); input.focus(); input.setSelectionRange(input.value.length,input.value.length); });
  function showPage(page, label) {
    document.querySelectorAll(".page").forEach(section=>section.classList.toggle("active",section.id==="page-"+page));
    // Simpan halaman SPA di hash supaya browser Back dari artikel dapat memulihkan
    // tab Library, bukan selalu kembali ke dashboard Home.
    try { history.replaceState(history.state, "", location.pathname + location.search + "#page-" + page); } catch (_) {}
    try { if (page === "library") { sessionStorage.setItem("documeds.lastLibraryMode", currentMode); sessionStorage.setItem("documeds.lastLibraryCategory", currentCategory); sessionStorage.setItem("documeds.lastLibrarySearch", catalogSearch); sessionStorage.setItem("documeds.lastClinicalView", clinicalView); } } catch (_) {}
    document.querySelectorAll(".nav-link").forEach(link=>link.classList.toggle("active",link.dataset.page===page && (!link.dataset.libraryMode || link.dataset.libraryMode===currentMode)));
    const libraryCrumb = currentMode === "preclinical" ? "Preclinical Library" : "Clinical Library";
    document.getElementById("crumbText").textContent=label||({home:"Beranda",planner:"Study Planner",library:libraryCrumb,ukmppd:"UKMPPD Prep",daily:"Daily Dose",recall:"Recall Cards",quiz:"Quiz Arena",prescription:"Simulasi Resep",mynotes:"My Notes"}[page]||"Documeds");
    document.getElementById("sidebar").classList.remove("open");
    document.body.classList.remove("dashboard-nav-open");
    document.getElementById("menuToggle")?.setAttribute("aria-expanded", "false");
    window.scrollTo({top:0,behavior:"smooth"});
  }
  document.querySelectorAll("[data-page]").forEach(button => button.addEventListener("click", () => {
    if (button.dataset.libraryMode) {
      currentMode=button.dataset.libraryMode;
      try { sessionStorage.setItem("documeds.lastLibraryMode", currentMode); } catch (_) {}
      if(currentMode === "clinical") { clinicalView="discipline"; currentCategory=Object.keys(catalog.clinicalDiscipline)[0]; }
      else { currentCategory=Object.keys(catalog.preclinical)[0]; }
      try { sessionStorage.setItem("documeds.lastLibraryCategory", currentCategory); sessionStorage.setItem("documeds.lastClinicalView", clinicalView); sessionStorage.setItem("documeds.lastLibrarySearch", ""); } catch (_) {}
      catalogSearch=""; document.getElementById("catalogSearch").value="";
      document.querySelectorAll("[data-mode]").forEach(t=>t.classList.toggle("active",t.dataset.mode===currentMode));
      document.querySelectorAll("[data-clinical-view]").forEach(t=>t.classList.toggle("active",t.dataset.clinicalView===clinicalView));
      renderLibrary();
    }
    const page=button.dataset.page; showPage(page);
  }));
  document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>showPage(button.dataset.go)));
  const dashboardSidebar = document.getElementById("sidebar");
  const dashboardMenuToggle = document.getElementById("menuToggle");
  dashboardMenuToggle.addEventListener("click",()=>{
    const isOpen = dashboardSidebar.classList.toggle("open");
    document.body.classList.toggle("dashboard-nav-open", isOpen);
    dashboardMenuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("click",event=>{
    if(window.innerWidth<=1100 && dashboardSidebar.classList.contains("open") &&
       !event.target.closest("#sidebar") && !event.target.closest("#menuToggle")){
      dashboardSidebar.classList.remove("open");
      document.body.classList.remove("dashboard-nav-open");
      dashboardMenuToggle.setAttribute("aria-expanded","false");
    }
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape" && dashboardSidebar.classList.contains("open")){
      dashboardSidebar.classList.remove("open");
      document.body.classList.remove("dashboard-nav-open");
      dashboardMenuToggle.setAttribute("aria-expanded","false");
    }
  });
  document.getElementById("nameButton").addEventListener("click",()=>{
    const next=prompt("DOKI mau manggil kamu siapa? 😊", name);
    if (next && next.trim()) { name=next.trim().slice(0,35); if (window.DocumedsProfileSync?.setName) window.DocumedsProfileSync.setName(name); else { write("name",name); document.dispatchEvent(new CustomEvent("documeds:namechange",{detail:{name}})); } document.getElementById("nameDisplay").textContent=name; const topName=document.getElementById("topProfileName"); if(topName) topName.textContent=name; window.DocumedsProfileSync?.refresh(name); toast("Sapaan kamu sudah diperbarui!"); }
  });
  document.getElementById("taskForm").addEventListener("submit",event=>{
    event.preventDefault();
    const input=document.getElementById("taskInput"), text=input.value.trim(), kind=document.getElementById("taskKind").value, date=document.getElementById("taskDate").value;
    if (!text || !date) return;
    tasks.unshift({id:"task-"+Date.now(),text,kind,date,done:false}); write("tasks",tasks); input.value="";
    renderTasks("allTasks");renderTasks("homeTasks",true);renderPlannerProgress();renderStats();renderMood();renderPlans();toast("Target baru ditambahkan. DOKI siap nemenin! 🌱");
  });
  document.querySelectorAll("[data-plan-days]").forEach(button=>button.addEventListener("click",()=>{
    const days=Number(button.dataset.planDays);if(!(days>0))return;
    const start=today();document.getElementById("planStart").value=start;document.getElementById("planEnd").value=addDays(start,days-1);
    document.querySelectorAll("[data-plan-days]").forEach(item=>item.classList.toggle("active",item===button));
    const hint=document.getElementById("planDurationHint");if(hint)hint.textContent=`Rencana singkat ${days} hari · bisa kamu ubah kapan saja.`;
  }));
  document.getElementById("studyPlanForm").addEventListener("submit",event=>{
    event.preventDefault();
    const title=document.getElementById("planTitle").value.trim(), startDate=document.getElementById("planStart").value, endDate=document.getElementById("planEnd").value;
    const kinds=[...document.querySelectorAll('input[name="planKinds"]:checked')].map(input=>input.value);
    if(!title||!startDate||!endDate){toast("Lengkapi nama target dan tanggal dulu, ya.");return;}
    if(endDate<startDate){toast("Tanggal selesai tidak boleh lebih awal dari tanggal mulai.");return;}
    if(!kinds.length){toast("Pilih minimal satu aktivitas belajar.");return;}
    const id="plan-"+Date.now(); studyPlans.unshift({id,title,startDate,endDate,kinds});
    const span=Math.max(0,Math.round((new Date(endDate+"T12:00:00")-new Date(startDate+"T12:00:00"))/86400000));
    const middle=addDays(startDate,Math.floor(span/2));
    const suggestions={
      learn:{date:startDate,text:`Mulai pelajari materi utama: ${title}`},
      recall:{date:middle,text:`Recall poin penting tanpa melihat catatan: ${title}`},
      quiz:{date:endDate,text:`Kerjakan latihan soal dan evaluasi: ${title}`}
    };
    kinds.forEach(kind=>{const suggestion=suggestions[kind];tasks.unshift({id:"task-"+Date.now()+"-"+kind,text:suggestion.text,kind,date:suggestion.date,done:false,planId:id});});
    write("studyPlans",studyPlans);write("tasks",tasks);event.target.reset();
    document.getElementById("planStart").value=today();document.getElementById("planEnd").value=addDays(today(),7);
    renderPlans();renderTasks("allTasks");renderTasks("homeTasks",true);renderPlannerProgress();renderStats();renderMood();toast("Rencana belajar dan saran DOKI berhasil dibuat! ✨");
  });
  document.getElementById("eventForm").addEventListener("submit",event=>{
    event.preventDefault();
    const title=document.getElementById("eventTitle").value.trim(), type=document.getElementById("eventType").value, dateTime=document.getElementById("eventDateTime").value;
    if(!title||!dateTime){toast("Isi nama event, tanggal, dan jamnya dulu.");return;}
    if(new Date(dateTime).getTime()<Date.now()){toast("Tanggal event sudah lewat. Pilih waktu yang akan datang, ya.");return;}
    events.push({id:"event-"+Date.now(),title,type,dateTime});write("events",events);event.target.reset();renderEventList();renderCountdown();toast("Tanggal penting tersimpan. Countdown siap! ⏳");
  });
  document.getElementById("plannerDate").textContent=new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long"});
  const doses=[
    {title:"Kenapa hipoglikemia bisa bikin keringat dingin?",text:"Saat glukosa darah turun, tubuh mengaktifkan respons simpatis dan melepaskan katekolamin. Gejala adrenergik yang dapat muncul ialah keringat dingin, tremor, palpitasi, dan rasa lapar.",tag:"Endokrinologi",why:"Gejala otonom dapat menjadi petunjuk awal hipoglikemia. Pada pasien dengan penurunan kesadaran atau gangguan menelan, jangan memberikan asupan oral.",question:"Sebutkan dua gejala adrenergik hipoglikemia."},
    {title:"Mengapa kalium serum bisa normal pada DKA?",text:"Pada DKA, cadangan kalium total tubuh biasanya berkurang akibat diuresis osmotik dan muntah. Namun, perpindahan kalium keluar sel dapat membuat kadar serum tampak normal atau tinggi.",tag:"Endokrinologi",why:"Kalium perlu diperiksa dan dipantau sebelum serta selama insulin diberikan karena insulin menggeser kalium masuk ke sel.",question:"Apakah kalium total tubuh pada DKA biasanya meningkat atau menurun?"},
    {title:"Apa petunjuk utama HHS?",text:"HHS ditandai hiperglikemia berat dan hiperosmolalitas dengan dehidrasi nyata. Ketosis dan asidosis biasanya lebih ringan dibandingkan DKA, tetapi keduanya dapat tumpang tindih.",tag:"Endokrinologi",why:"Penilaian status volume, kesadaran, osmolalitas, elektrolit, dan pencetus penting untuk menentukan tata laksana.",question:"Apa ciri metabolik yang paling menonjol pada HHS?"},
    {title:"HbA1c menggambarkan kontrol glukosa berapa lama?",text:"HbA1c mencerminkan paparan glukosa rata-rata sekitar 2–3 bulan terakhir, dengan kontribusi yang lebih besar dari beberapa minggu terakhir.",tag:"Endokrinologi",why:"HbA1c membantu menilai kontrol glikemik jangka menengah, tetapi interpretasinya dapat terganggu pada anemia, hemoglobinopati, transfusi, dan perubahan umur eritrosit.",question:"Mengapa HbA1c bisa kurang akurat pada kondisi yang mengubah umur eritrosit?"},
    {title:"Mengapa pasien Graves bisa mengalami mata menonjol?",text:"Pada orbitopati Graves, proses autoimun mengaktifkan fibroblas orbita dan meningkatkan peradangan serta penumpukan glikosaminoglikan, sehingga jaringan orbita membengkak.",tag:"Endokrinologi",why:"Keluhan mata nyeri, gangguan penglihatan warna, penurunan visus, atau diplopia berat perlu evaluasi segera.",question:"Apakah proptosis Graves hanya disebabkan oleh kadar hormon tiroid yang tinggi?"},
    {title:"Pola laboratorium hipotiroid primer",text:"Pada hipotiroidisme primer yang nyata, FT4 menurun sedangkan TSH meningkat karena hipofisis meningkatkan stimulasi ke kelenjar tiroid.",tag:"Endokrinologi",why:"Pola TSH dan FT4 membantu membedakan kelainan primer dari kelainan sentral.",question:"Bagaimana pola TSH dan FT4 pada hipotiroid primer nyata?"},
    {title:"TSH rendah tidak selalu berarti Graves",text:"TSH yang rendah dapat ditemukan pada hipertiroidisme, penggunaan hormon tiroid berlebih, kehamilan awal, atau gangguan hipofisis tertentu. FT4, T3, kondisi klinis, dan etiologi perlu dinilai.",tag:"Endokrinologi",why:"Jangan menetapkan penyebab hanya dari satu hasil TSH; interpretasikan bersama hormon tiroid dan konteks pasien.",question:"Pemeriksaan hormon apa yang perlu dilihat bersama TSH?"},
    {title:"Mengapa krisis adrenal bisa menyebabkan syok?",text:"Kekurangan kortisol mengurangi respons vaskular terhadap katekolamin. Pada insufisiensi aldosteron, kehilangan natrium dan air juga dapat memperberat hipovolemia.",tag:"Endokrinologi",why:"Pada kecurigaan krisis adrenal, terapi emergensi tidak boleh ditunda hanya untuk menunggu hasil konfirmasi.",question:"Hormon apa yang membantu mempertahankan respons vaskular terhadap katekolamin?"},
    {title:"SIADH menyebabkan hiponatremia bagaimana?",text:"ADH berlebih meningkatkan retensi air bebas. Natrium serum terdilusi, sehingga terjadi hiponatremia hipotonik dengan urin yang relatif pekat.",tag:"Ginjal & Elektrolit",why:"Nilai osmolalitas serum dan urin, natrium urin, status volume, serta penyebab lain sebelum menyimpulkan SIADH.",question:"Pada SIADH, apakah urin cenderung encer atau pekat?"},
    {title:"Diabetes insipidus berbeda dari diabetes melitus",text:"Diabetes insipidus menyebabkan poliuria dengan urin encer akibat gangguan ADH atau respons ginjal terhadap ADH. Glukosa darah bukan penyebab utama kelainan ini.",tag:"Ginjal & Elektrolit",why:"Pemeriksaan osmolalitas serum dan urin membantu membedakan gangguan pengaturan air dari diuresis osmotik.",question:"Apa karakter urin pada diabetes insipidus?"},
    {title:"Mengapa levothyroxine diminum saat perut kosong?",text:"Makanan, kalsium, zat besi, dan beberapa obat dapat mengurangi atau mengubah absorpsi levothyroxine. Pemakaian yang konsisten membantu kestabilan terapi.",tag:"Farmakologi",why:"Edukasi waktu minum dan jarak dengan suplemen sering menentukan keberhasilan terapi hipotiroidisme.",question:"Berapa jarak umum levothyroxine dengan suplemen kalsium atau zat besi?"},
    {title:"Metformin dan fungsi ginjal",text:"Metformin diekskresikan terutama melalui ginjal. Penurunan fungsi ginjal dapat meningkatkan paparan obat dan risiko asidosis laktat pada situasi tertentu.",tag:"Farmakologi",why:"eGFR perlu dinilai sebelum terapi dan dipantau berkala; kondisi akut seperti hipoksia atau dehidrasi berat juga perlu diperhatikan.",question:"Parameter fungsi ginjal apa yang digunakan untuk menilai kelayakan metformin?"},
    {title:"Mengapa insulin dapat menurunkan kalium?",text:"Insulin merangsang pompa Na⁺/K⁺-ATPase sehingga kalium berpindah dari ruang ekstrasel ke dalam sel.",tag:"Farmakologi",why:"Efek ini bermanfaat pada keadaan tertentu, tetapi dapat menyebabkan hipokalemia bila tidak dipantau.",question:"Ke arah mana insulin menggeser kalium?"},
    {title:"Wheezing sering terdengar saat ekspirasi",text:"Pada asma, bronkokonstriksi, inflamasi, dan mukus menyempitkan saluran napas. Aliran udara yang melewati jalan napas menyempit dapat menghasilkan suara mengi.",tag:"Respirasi",why:"Wheezing perlu dinilai bersama kerja napas, kemampuan bicara, saturasi, dan tanda kelelahan.",question:"Pada fase pernapasan mana wheezing asma sering terdengar?"},
    {title:"Crackles tidak sama dengan wheezing",text:"Crackles adalah bunyi tambahan seperti letupan halus yang sering berkaitan dengan pembukaan unit saluran napas kecil atau adanya cairan. Wheezing bernada musikal akibat penyempitan jalan napas.",tag:"Respirasi",why:"Karakter suara, lokasi, dan temuan klinis lain membantu mengarahkan diagnosis.",question:"Bunyi mana yang biasanya bernada musikal?"},
    {title:"Mengapa pneumonia dapat menyebabkan ronki atau crackles?",text:"Inflamasi dan eksudat di alveoli serta jalan napas kecil dapat mengubah suara yang terdengar saat auskultasi.",tag:"Respirasi",why:"Auskultasi tidak berdiri sendiri; nilai demam, batuk, frekuensi napas, saturasi, dan gambaran radiologi bila diperlukan.",question:"Temuan klinis apa yang perlu dinilai bersama crackles?"},
    {title:"Hipoksemia dan hipoksia bukan istilah yang sama",text:"Hipoksemia berarti kadar oksigen dalam darah arteri rendah, sedangkan hipoksia berarti jaringan tidak memperoleh oksigen yang cukup.",tag:"Respirasi",why:"Pasien dapat mengalami hipoksia karena gangguan perfusi atau pemakaian oksigen jaringan meski oksigenasi darah tidak selalu sangat rendah.",question:"Istilah mana yang merujuk pada oksigen jaringan yang tidak cukup?"},
    {title:"Apa itu V/Q mismatch?",text:"V/Q mismatch terjadi ketika ventilasi dan perfusi tidak seimbang pada bagian paru. Keadaan ini merupakan salah satu penyebab penting gangguan oksigenasi.",tag:"Respirasi",why:"Asma, PPOK, pneumonia, dan emboli paru dapat mengganggu hubungan ventilasi-perfusi melalui mekanisme yang berbeda.",question:"Huruf V dan Q pada V/Q masing-masing berarti apa?"},
    {title:"Nyeri dada iskemik perlu dicurigai dari pola keluhan",text:"Nyeri atau rasa tidak nyaman di dada yang dipicu aktivitas, terasa menekan, dan membaik dengan istirahat dapat mengarah pada angina. Presentasi atipikal tetap mungkin.",tag:"Kardiovaskular",why:"Pada dugaan sindrom koroner akut, lakukan penilaian cepat, EKG, dan biomarker sesuai protokol.",question:"Pemeriksaan awal yang harus segera dilakukan pada dugaan sindrom koroner akut adalah apa?"},
    {title:"Troponin menunjukkan cedera miokard",text:"Troponin jantung meningkat ketika terjadi cedera sel miokard. Kenaikan troponin tidak otomatis berarti infark tipe 1; konteks klinis dan perubahan serial penting.",tag:"Kardiovaskular",why:"Gabungkan gejala, EKG, pola naik-turun troponin, dan penyebab cedera miokard lain.",question:"Mengapa troponin tinggi belum tentu berarti infark miokard tipe 1?"},
    {title:"S3 dapat berkaitan dengan kelebihan volume",text:"Bunyi jantung ketiga terjadi pada fase pengisian cepat ventrikel. Pada orang dewasa lebih tua, S3 dapat menjadi petunjuk peningkatan volume atau disfungsi ventrikel.",tag:"Kardiovaskular",why:"Temuan auskultasi perlu dipadukan dengan gejala kongesti, JVP, edema, dan pemeriksaan penunjang.",question:"Pada fase siklus jantung kapan bunyi S3 terdengar?"},
    {title:"Edema tungkai bilateral punya banyak penyebab",text:"Edema bilateral dapat berkaitan dengan gagal jantung, penyakit ginjal, penyakit hati, insufisiensi vena, atau efek obat.",tag:"Kardiovaskular",why:"Distribusi edema, onset, JVP, sesak, albumin, fungsi ginjal, dan obat yang digunakan membantu menyusun diagnosis banding.",question:"Sebutkan dua sistem organ yang dapat menyebabkan edema bilateral."},
    {title:"Hipertensi sering tidak bergejala",text:"Tekanan darah tinggi kerap tidak menimbulkan keluhan, sehingga pengukuran dengan teknik yang benar dan pengulangan sesuai kebutuhan sangat penting.",tag:"Kardiovaskular",why:"Jangan menunggu sakit kepala atau pusing untuk melakukan skrining tekanan darah.",question:"Apakah tidak adanya gejala menyingkirkan hipertensi?"},
    {title:"Anemia dapat menyebabkan cepat lelah",text:"Penurunan hemoglobin mengurangi kapasitas darah membawa oksigen. Pasien dapat mengeluhkan lemah, cepat lelah, sesak saat aktivitas, atau berdebar.",tag:"Hematologi",why:"Keluhan perlu dikaitkan dengan nilai Hb, indeks eritrosit, retikulosit, dan penyebab yang mendasari.",question:"Komponen darah apa yang membawa sebagian besar oksigen?"},
    {title:"MCV membantu mengelompokkan anemia",text:"MCV membantu mengelompokkan anemia menjadi mikrositik, normositik, atau makrositik. Ini merupakan langkah awal, bukan diagnosis etiologi akhir.",tag:"Hematologi",why:"Setelah melihat MCV, lanjutkan sesuai konteks dengan ferritin, retikulosit, apusan darah, B12/folat, dan pemeriksaan lain.",question:"Pemeriksaan indeks eritrosit apa yang digunakan untuk menilai ukuran rata-rata eritrosit?"},
    {title:"Ferritin menggambarkan cadangan besi",text:"Ferritin rendah sangat mendukung defisiensi besi. Namun ferritin juga merupakan reaktan fase akut sehingga dapat meningkat saat inflamasi.",tag:"Hematologi",why:"Interpretasikan ferritin bersama tanda inflamasi, transferrin saturation, dan gambaran klinis.",question:"Mengapa ferritin normal atau tinggi tidak selalu menyingkirkan defisiensi besi?"},
    {title:"Hematemesis dan melena berbeda",text:"Hematemesis adalah muntah darah, sedangkan melena adalah feses hitam seperti ter akibat darah yang tercerna. Melena paling sering berkaitan dengan perdarahan saluran cerna bagian atas.",tag:"Gastrointestinal",why:"Pada perdarahan saluran cerna, nilai hemodinamik dan tanda syok lebih dahulu sebelum fokus pada etiologi.",question:"Mana yang merujuk pada feses hitam seperti ter?"},
    {title:"Nyeri epigastrium menjalar ke punggung pada pankreatitis",text:"Pankreatitis akut sering menimbulkan nyeri epigastrium yang dapat menjalar ke punggung, disertai mual dan muntah.",tag:"Gastrointestinal",why:"Diagnosis biasanya memerlukan minimal dua dari tiga kriteria: nyeri khas, enzim pankreas meningkat, atau pencitraan yang sesuai.",question:"Sebutkan dua enzim yang dapat diperiksa pada dugaan pankreatitis akut."},
    {title:"Ikterus dengan urin gelap bisa mengarah ke bilirubin terkonjugasi",text:"Bilirubin terkonjugasi larut air dan dapat keluar melalui urin. Karena itu, kolestasis atau gangguan ekskresi bilirubin dapat disertai urin berwarna gelap.",tag:"Gastrointestinal",why:"Nilai pola bilirubin, ALP, GGT, AST/ALT, warna feses, dan gejala penyerta.",question:"Jenis bilirubin apa yang dapat diekskresikan ke urin?"},
    {title:"Diare akut: nilai dehidrasi terlebih dahulu",text:"Pada diare akut, penilaian kesadaran, rasa haus, mata cekung, turgor kulit, perfusi, dan kemampuan minum membantu menentukan derajat dehidrasi.",tag:"Gastrointestinal",why:"Rehidrasi merupakan bagian penting penanganan. Tanda syok atau dehidrasi berat memerlukan tata laksana segera.",question:"Apa yang harus dinilai sebelum memilih rencana rehidrasi?"},
    {title:"Kreatinin perlu dibaca bersama konteks",text:"Kreatinin dipengaruhi massa otot, usia, diet, dan kondisi tertentu. Nilai tunggal tidak selalu menggambarkan perubahan fungsi ginjal secara lengkap.",tag:"Ginjal & Elektrolit",why:"Bandingkan dengan nilai sebelumnya, diuresis, eGFR, dan kondisi klinis pasien.",question:"Mengapa tren kreatinin lebih informatif daripada satu nilai saja?"},
    {title:"Oliguria adalah tanda yang perlu diperhatikan",text:"Penurunan produksi urin dapat menandakan hipovolemia, gangguan ginjal, obstruksi, atau kondisi sistemik berat.",tag:"Ginjal & Elektrolit",why:"Nilai input-output, perfusi, status volume, obat nefrotoksik, dan kemungkinan obstruksi.",question:"Sebutkan dua kelompok penyebab oliguria."},
    {title:"Hiperkalemia dapat mengubah EKG",text:"Hiperkalemia dapat menimbulkan gelombang T tinggi runcing, pemanjangan PR, pelebaran QRS, hingga pola sinusoidal pada keadaan berat. EKG normal tidak sepenuhnya menyingkirkan hiperkalemia.",tag:"Ginjal & Elektrolit",why:"Nilai hasil laboratorium, kemungkinan hemolisis sampel, gejala, fungsi ginjal, dan EKG secara cepat.",question:"Perubahan gelombang EKG klasik apa yang dapat ditemukan pada hiperkalemia?"},
    {title:"Dengue: fase kritis sering muncul sekitar defervescence",text:"Pada dengue, fase kritis dapat terjadi ketika demam mulai turun. Perbaikan suhu bukan selalu tanda penyakit telah selesai.",tag:"Infeksi & Tropik",why:"Pantau tanda peringatan, status hemodinamik, hematokrit, trombosit, dan kondisi klinis sesuai fase penyakit.",question:"Apakah turunnya demam selalu berarti pasien dengue sudah melewati risiko?"},
    {title:"Antibiotik tidak mengobati infeksi virus",text:"Antibiotik bekerja terhadap target bakteri, bukan virus. Pemberian tanpa indikasi dapat menimbulkan efek samping dan mendorong resistansi antimikroba.",tag:"Infeksi & Tropik",why:"Pemilihan antibiotik harus mempertimbangkan dugaan sumber infeksi, derajat keparahan, pola lokal, dan kebutuhan kultur.",question:"Mengapa antibiotik tidak diberikan rutin pada common cold?"},
    {title:"Sepsis adalah disfungsi organ akibat respons terhadap infeksi",text:"Sepsis bukan sekadar infeksi berat atau demam tinggi. Sepsis melibatkan disfungsi organ yang mengancam jiwa akibat respons tubuh yang tidak teratur terhadap infeksi.",tag:"Kegawatdaruratan",why:"Kenali perubahan kesadaran, perfusi, tekanan darah, napas, diuresis, dan tanda disfungsi organ.",question:"Apa yang membedakan sepsis dari infeksi tanpa disfungsi organ?"},
    {title:"Preeclampsia bukan hanya tekanan darah tinggi",text:"Preeklampsia adalah hipertensi yang muncul setelah 20 minggu kehamilan dengan proteinuria dan/atau tanda keterlibatan organ maternal atau uteroplasenta sesuai kriteria.",tag:"Obstetri & Ginekologi",why:"Nyeri kepala berat, gangguan penglihatan, nyeri epigastrium, sesak, dan kejang adalah tanda bahaya yang perlu respons segera.",question:"Setelah usia kehamilan berapa minggu preeklampsia umumnya muncul?"},
    {title:"Perdarahan postpartum perlu respons cepat",text:"Perdarahan postpartum dapat berkembang menjadi syok dalam waktu singkat. Penilaian penyebab dan stabilisasi perlu dilakukan secara simultan.",tag:"Obstetri & Ginekologi",why:"Ingat empat T sebagai pendekatan penyebab: Tone, Trauma, Tissue, dan Thrombin.",question:"Apa empat T penyebab perdarahan postpartum?"},
    {title:"Skabies sering menyebabkan gatal malam hari",text:"Skabies disebabkan infestasi Sarcoptes scabiei. Gatal sering lebih terasa malam hari dan dapat ditemukan pada sela jari, pergelangan, atau area khas lain.",tag:"Dermatologi",why:"Tata laksana biasanya perlu mencakup kontak erat dan lingkungan sesuai rekomendasi agar reinfestasi berkurang.",question:"Apa nama tungau penyebab skabies?"},
    {title:"SJS dan TEN termasuk reaksi mukokutan berat",text:"Stevens–Johnson syndrome dan toxic epidermal necrolysis merupakan reaksi berat dengan keterlibatan kulit dan mukosa, sering berhubungan dengan obat.",tag:"Dermatologi",why:"Curigai bila muncul ruam nyeri, lepuh, kulit terkelupas, dan erosi mukosa setelah paparan obat. Hentikan obat tersangka dan lakukan evaluasi emergensi.",question:"Sebutkan dua tanda bahaya pada dugaan SJS/TEN."},
    {title:"Vertigo perifer dapat disertai nistagmus",text:"Vertigo perifer sering berkaitan dengan gangguan vestibular. Arah, pola, pemicu, gejala neurologis penyerta, dan pemeriksaan posisi membantu membedakan penyebab.",tag:"Neurologi & THT",why:"Defisit neurologis fokal, ataksia berat, diplopia, atau sakit kepala mendadak memerlukan evaluasi kemungkinan penyebab sentral.",question:"Sebutkan satu red flag yang membuat vertigo perlu dicurigai berasal dari sistem saraf pusat."},
    {title:"FAST membantu mengenali stroke",text:"FAST mengingatkan kita pada Face drooping, Arm weakness, Speech difficulty, dan Time to call emergency services.",tag:"Neurologi",why:"Waktu onset atau last-known-well sangat penting karena memengaruhi pilihan terapi reperfusi.",question:"Apa arti huruf T pada FAST?"},
    {title:"Tanda Babinski positif pada dewasa mengarah ke lesi traktus kortikospinal",text:"Respons plantar ekstensor pada orang dewasa dapat menunjukkan gangguan jalur motorik desenden, khususnya traktus kortikospinal.",tag:"Neurologi",why:"Interpretasikan bersama tonus, refleks tendon, kekuatan, dan pola distribusi kelemahan.",question:"Respons jempol kaki seperti apa yang disebut Babinski positif?"},
    {title:"Pada meningitis, triad klasik tidak selalu lengkap",text:"Demam, nyeri kepala, dan kaku kuduk merupakan triad klasik meningitis, tetapi tidak semua pasien menunjukkan ketiganya.",tag:"Neurologi & Infeksi",why:"Jangan menyingkirkan meningitis hanya karena satu tanda klasik tidak ditemukan; nilai kesadaran, kejang, ruam, dan tanda bahaya lainnya.",question:"Sebutkan tiga komponen triad klasik meningitis."},
    {title:"GCS menilai tiga komponen respons",text:"Glasgow Coma Scale menilai eye opening, verbal response, dan motor response. Catat tiap komponen selain jumlah totalnya.",tag:"Kegawatdaruratan",why:"Komponen individual membantu memperjelas perubahan klinis dan menghindari salah tafsir bila ada faktor yang mengganggu pemeriksaan.",question:"Apa tiga komponen Glasgow Coma Scale?"},
    {title:"ST elevasi perlu dibaca bersama konteks klinis",text:"ST elevasi pada dua sadapan berdekatan dapat mengarah ke STEMI, tetapi pola EKG, gejala, waktu onset, dan kondisi yang meniru STEMI perlu dievaluasi bersama.",tag:"Kardiovaskular",why:"EKG 12 sadapan dan penilaian klinis awal membantu menentukan jalur reperfusi tanpa menunda penanganan emergensi.",question:"Mengapa EKG perlu dikaitkan dengan gejala dan waktu onset?"},
    {title:"Troponin menunjukkan cedera miokard",text:"Troponin meningkat pada cedera miokard, tetapi tidak otomatis berarti infark miokard tipe 1. Perlu perubahan serial dan bukti iskemia.",tag:"Kardiovaskular",why:"Sepsis, miokarditis, gagal ginjal, dan kondisi lain juga dapat meningkatkan troponin.",question:"Apakah troponin tinggi selalu berarti STEMI?"},
    {title:"S3 dapat berkaitan dengan overload volume",text:"Bunyi jantung ketiga pada dewasa dapat ditemukan pada peningkatan volume atau tekanan pengisian ventrikel, misalnya pada gagal jantung.",tag:"Kardiovaskular",why:"Dengarkan bersama bunyi jantung lain, tanda kongesti, tekanan vena jugularis, dan edema.",question:"Pada konteks apa bunyi S3 pada dewasa perlu dicurigai patologis?"},
    {title:"Wheezing tidak selalu berarti asma",text:"Wheezing menunjukkan penyempitan jalan napas, tetapi penyebabnya dapat berupa asma, PPOK, benda asing, edema paru, atau obstruksi fokal.",tag:"Respirasi",why:"Onset, pola bunyi, riwayat, dan respons terapi membantu menentukan penyebab.",question:"Sebutkan dua penyebab wheezing selain asma."},
    {title:"Crackles dapat mengarah ke proses alveolar atau interstisial",text:"Crackles inspirasi dapat ditemukan pada edema paru, pneumonia, fibrosis interstisial, atau kondisi lain. Temuan ini bukan diagnosis tunggal.",tag:"Respirasi",why:"Korelasikan dengan demam, sesak, saturasi, perkusi, dan radiografi toraks.",question:"Apa dua kondisi yang dapat menimbulkan crackles?"},
    {title:"CURB-65 membantu menilai derajat pneumonia",text:"CURB-65 menggunakan kebingungan, ureum, frekuensi napas, tekanan darah, dan usia ≥65 tahun untuk membantu stratifikasi risiko pneumonia komunitas.",tag:"Respirasi",why:"Skor membantu keputusan tempat perawatan, tetapi tidak menggantikan penilaian klinis dan faktor sosial.",question:"Apa arti huruf C pada CURB-65?"},
    {title:"AKI dinilai dari kreatinin dan produksi urin",text:"Acute kidney injury dapat dikenali melalui kenaikan kreatinin serum dan/atau penurunan keluaran urin sesuai kriteria waktu yang ditetapkan.",tag:"Ginjal & Elektrolit",why:"Cari penyebab prarenal, intrinsik, dan pascarenal; pantau cairan, elektrolit, serta obat nefrotoksik.",question:"Sebutkan tiga kelompok penyebab AKI."},
    {title:"Silinder eritrosit mengarah ke perdarahan glomerular",text:"RBC cast pada sedimen urin merupakan petunjuk penting proses glomerular, terutama bila disertai hematuria dan proteinuria.",tag:"Ginjal & Elektrolit",why:"Morfologi eritrosit, fungsi ginjal, tekanan darah, dan komplemen dapat membantu mempersempit diagnosis.",question:"Silinder apa yang mengarah ke glomerulonefritis?"},
    {title:"Hiperkalemia dapat mengubah EKG",text:"Perubahan EKG hiperkalemia dapat berupa gelombang T tinggi runcing, pemanjangan PR, pelebaran QRS, hingga pola sinusoidal.",tag:"Ginjal & Elektrolit",why:"Koreksi hiperkalemia berat adalah kegawatdaruratan; nilai EKG dan kadar kalium bersama kondisi klinis.",question:"Perubahan EKG awal yang sering diajarkan pada hiperkalemia adalah apa?"},
    {title:"Albumin rendah tidak selalu berarti malnutrisi",text:"Hipoalbuminemia dapat terjadi karena inflamasi, kehilangan protein ginjal/usus, gangguan sintesis hati, atau dilusi.",tag:"Penyakit Dalam",why:"Interpretasikan albumin bersama konteks inflamasi, status volume, fungsi hati, dan protein urin.",question:"Sebutkan dua penyebab hipoalbuminemia selain kurang asupan protein."},
    {title:"Melena biasanya menunjukkan perdarahan saluran cerna atas",text:"Melena adalah feses hitam seperti ter yang berasal dari darah yang mengalami pencernaan; sumber tersering berada di saluran cerna atas.",tag:"Gastrointestinal",why:"Nilai hemodinamik, tanda syok, riwayat obat, dan komorbid sebelum menentukan evaluasi lanjutan.",question:"Apa perbedaan warna khas melena dan hematokezia?"},
    {title:"Lipase lebih spesifik untuk pankreatitis akut",text:"Pankreatitis akut biasanya ditegakkan bila terdapat dua dari tiga kriteria: nyeri khas, enzim pankreas ≥3 kali batas atas normal, atau pencitraan sesuai.",tag:"Gastrointestinal",why:"Lipase umumnya lebih spesifik dibanding amilase dan dapat tetap meningkat lebih lama.",question:"Sebutkan dua dari tiga kriteria diagnosis pankreatitis akut."},
    {title:"Retikulosit membantu membaca respons sumsum tulang",text:"Retikulosit meningkat ketika sumsum tulang merespons kehilangan atau penghancuran eritrosit; respons rendah dapat mengarah pada produksi yang tidak adekuat.",tag:"Hematologi",why:"Interpretasikan hitung retikulosit terkoreksi bersama Hb, MCV, dan gambaran darah tepi.",question:"Pada anemia hemolitik, retikulosit biasanya meningkat atau menurun?"},
    {title:"MCV membagi anemia menjadi tiga pola awal",text:"MCV rendah mengarah ke mikrositik, MCV normal ke normositik, dan MCV tinggi ke makrositik. Ini adalah titik awal, bukan diagnosis akhir.",tag:"Hematologi",why:"Ferritin, retikulosit, B12/folat, fungsi ginjal, dan apusan darah membantu menentukan etiologi.",question:"Apa tiga kategori anemia berdasarkan MCV?"},
    {title:"Preeclampsia dapat terjadi tanpa proteinuria",text:"Hipertensi baru setelah 20 minggu kehamilan disertai proteinuria atau tanda disfungsi organ maternal dapat memenuhi kriteria preeklampsia.",tag:"Obstetri & Ginekologi",why:"Jangan menyingkirkan preeklampsia hanya karena protein urin negatif bila terdapat tanda disfungsi organ.",question:"Mengapa proteinuria bukan syarat mutlak preeklampsia?"},
    {title:"Atonia uteri adalah penyebab utama perdarahan postpartum",text:"Atonia uteri terjadi ketika uterus gagal berkontraksi efektif setelah persalinan sehingga pembuluh darah di tempat implantasi plasenta tidak terkompresi.",tag:"Obstetri & Ginekologi",why:"Ingat pendekatan 4T: Tone, Trauma, Tissue, dan Thrombin saat mencari penyebab perdarahan postpartum.",question:"Apa arti T pertama dalam pendekatan 4T?"},
    {title:"CTG menilai baseline, variabilitas, akselerasi, dan deselerasi",text:"Interpretasi CTG tidak cukup hanya melihat denyut jantung janin; nilai baseline, variabilitas, akselerasi, deselerasi, serta kontraksi uterus.",tag:"Obstetri & Ginekologi",why:"Gabungkan temuan CTG dengan usia gestasi, kondisi ibu, dan perjalanan persalinan.",question:"Sebutkan empat komponen utama penilaian denyut jantung janin pada CTG."},
    {title:"Skabies sering gatal lebih berat pada malam hari",text:"Skabies disebabkan Sarcoptes scabiei. Gatal malam, terowongan, dan papul pada sela jari, pergelangan, atau area khas mendukung diagnosis.",tag:"Dermatologi",why:"Tanyakan keluhan pada anggota keluarga serumah dan periksa lokasi predileksi.",question:"Apa nama tungau penyebab skabies?"},
    {title:"Lesi target adalah petunjuk eritema multiforme",text:"Eritema multiforme dapat menampilkan lesi target khas, sering pada ekstremitas. Bedakan dari SJS/TEN yang memiliki nyeri kulit dan keterlibatan mukosa lebih berat.",tag:"Dermatologi",why:"Nyeri kulit, lepuh luas, epidermal detachment, dan mukositis merupakan tanda bahaya yang perlu evaluasi segera.",question:"Apa perbedaan klinis penting antara lesi target eritema multiforme dan SJS/TEN?"}
  ];
  let currentDoseIndex=Math.floor(Date.now()/86400000)%doses.length;
  const doseIcons=["🩸","🫁","🧪","💊","🧠","🫀","🩺","🌿"];
  const doseColors=["#fff0d5","#e5f2fa","#fce9e2","#e9e4fa","#e5f5ed","#fff1e7","#eaf0fb","#f9eaf0"];
  function renderDoseList(){
    const list=document.getElementById("doseList");if(!list)return;
    const q=(document.getElementById("doseSearch")?.value||"").trim().toLocaleLowerCase("id-ID");
    const filtered=doses.map((d,i)=>({d,i})).filter(x=>!q||[x.d.title,x.d.tag,x.d.text].join(" ").toLocaleLowerCase("id-ID").includes(q));
    list.innerHTML=filtered.map(({d,i})=>`<button class="quick dose-card ${i===currentDoseIndex?"selected":""}" data-dose="${i}"><span class="quick-icon" style="background:${doseColors[i%doseColors.length]}">${doseIcons[i%doseIcons.length]}</span><span><strong>${escapeHTML(d.tag)}</strong><small>${escapeHTML(d.title)}</small></span></button>`).join("")||'<div class="empty compact-empty">Belum ada dose yang cocok dengan pencarian.</div>';
  }
  function updateDoseDisplay(){
    const dose=doses[currentDoseIndex];
    document.getElementById("dailyTitle").textContent=dose.title;document.getElementById("dailyText").textContent=dose.text;document.getElementById("dailyTag").textContent=dose.tag;
    document.getElementById("dailyPageTitle").textContent=dose.title;document.getElementById("dailyPageText").textContent=dose.text;document.getElementById("dailyPageTag").textContent=dose.tag;
    document.getElementById("dailyWhy").textContent=dose.why;document.getElementById("dailyQuestion").textContent=dose.question;
    const counter=`${currentDoseIndex+1} / ${doses.length}`;
    const homeCounter=document.getElementById("homeDoseCounter");if(homeCounter)homeCounter.textContent=counter;
    const pageCounter=document.getElementById("dailyPageCounter");if(pageCounter)pageCounter.textContent=`${counter} · ± 1 menit baca`;
    renderDoseList();
  }
  function renderDose(){updateDoseDisplay();}
  function changeDose(next){currentDoseIndex=(next+doses.length)%doses.length;updateDoseDisplay();}
  document.addEventListener("click",event=>{
    const shift=event.target.closest("[data-dose-shift]");
    if(shift){changeDose(currentDoseIndex+Number(shift.dataset.doseShift));return;}
    const random=event.target.closest("[data-dose-random]");
    if(random){let next=currentDoseIndex;while(next===currentDoseIndex&&doses.length>1)next=Math.floor(Math.random()*doses.length);changeDose(next);return;}
    const select=event.target.closest("[data-dose]");
    if(select){const idx=Number(select.dataset.dose);if(Number.isInteger(idx)&&doses[idx]){changeDose(idx);showPage("daily");}}
  });
  document.getElementById("doseSearch")?.addEventListener("input",renderDoseList);
  // Legacy inline flashcard/mini-quiz handlers removed. Recall and Quiz now run in pages/exam-center.html.
  const notes=document.getElementById("personalNotes");notes.value=read("notes","");
  document.getElementById("saveNotes").addEventListener("click",()=>{write("notes",notes.value);document.getElementById("notesStatus").textContent="Tersimpan di browser ini · "+new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"});toast("Catatanmu tersimpan. 💚");});

  document.querySelectorAll("[data-mode]").forEach(button=>button.addEventListener("click",()=>{
    currentMode=button.dataset.mode;
    try { sessionStorage.setItem("documeds.lastLibraryMode", currentMode); } catch (_) {}
    if(currentMode === "clinical") currentCategory=Object.keys(getActiveCatalogGroups())[0];
    else currentCategory=Object.keys(catalog.preclinical)[0];
    try { sessionStorage.setItem("documeds.lastLibraryCategory", currentCategory); sessionStorage.setItem("documeds.lastLibrarySearch", ""); sessionStorage.setItem("documeds.lastClinicalView", clinicalView); } catch (_) {}
    catalogSearch="";document.getElementById("catalogSearch").value="";
    document.querySelectorAll("[data-mode]").forEach(t=>t.classList.toggle("active",t===button));
    renderLibrary();
  }));
  document.querySelectorAll("[data-clinical-view]").forEach(button=>button.addEventListener("click",()=>{
    clinicalView=button.dataset.clinicalView;currentMode="clinical";currentCategory=Object.keys(getActiveCatalogGroups())[0];
    try { sessionStorage.setItem("documeds.lastLibraryMode", currentMode); sessionStorage.setItem("documeds.lastClinicalView", clinicalView); sessionStorage.setItem("documeds.lastLibraryCategory", currentCategory); sessionStorage.setItem("documeds.lastLibrarySearch", ""); } catch (_) {}
    document.querySelectorAll("[data-clinical-view]").forEach(t=>t.classList.toggle("active",t===button));
    document.querySelectorAll("[data-mode]").forEach(t=>t.classList.toggle("active",t.dataset.mode==="clinical"));
    catalogSearch="";document.getElementById("catalogSearch").value="";renderLibrary();
  }));
  document.querySelectorAll("[data-open-library]").forEach(button=>button.addEventListener("click",()=>{
    currentMode=button.dataset.openLibrary||"clinical";clinicalView="discipline";currentCategory=Object.keys(getActiveCatalogGroups())[0];
    try { sessionStorage.setItem("documeds.lastLibraryMode", currentMode); sessionStorage.setItem("documeds.lastClinicalView", clinicalView); sessionStorage.setItem("documeds.lastLibraryCategory", currentCategory); sessionStorage.setItem("documeds.lastLibrarySearch", ""); } catch (_) {}
    document.querySelectorAll("[data-mode]").forEach(t=>t.classList.toggle("active",t.dataset.mode===currentMode));
    document.querySelectorAll("[data-clinical-view]").forEach(t=>t.classList.toggle("active",t.dataset.clinicalView===clinicalView));
    catalogSearch="";document.getElementById("catalogSearch").value="";renderLibrary();showPage("library");
  }));
  document.getElementById("plannerDate").textContent=new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long"});
  document.getElementById("planStart").value=today();
  document.getElementById("planEnd").value=addDays(today(),7);
  document.getElementById("taskDate").value=today();
  document.getElementById("nameDisplay").textContent=name;
  const topName=document.getElementById("topProfileName"); if(topName) topName.textContent=name; window.DocumedsProfileSync?.refresh(name);
  document.getElementById("dokiMoodBoard").src = DOKI_ASSETS.board;
  document.querySelectorAll("[data-mode]").forEach(t=>t.classList.toggle("active",t.dataset.mode===currentMode));
  document.querySelectorAll("[data-clinical-view]").forEach(t=>t.classList.toggle("active",t.dataset.clinicalView===clinicalView));
  // Initialize independent dashboard components defensively. A failure in one optional panel
  // should not prevent the clock, DOKI, Daily Dose, and other homepage areas from rendering.
  const bootSteps = [
    ["tasks", () => { renderTasks("allTasks"); renderTasks("homeTasks", true); }],
    ["planner", () => { renderPlannerProgress(); renderPlans(); }],
    ["events", () => { renderEventList(); renderCountdown(); }],
    ["clock", renderClock],
    ["streak", renderStreakPanel],
    ["stats", renderStats],
    ["doki", renderMood],
    ["library", renderLibrary],
    ["daily-dose", renderDose]
  ];
  for (const [component, initialize] of bootSteps) {
    try { initialize(); }
    catch (error) { console.error("Documeds component failed:", component, error); }
  }
  const pageMatch = location.hash.match(/^#page-(home|planner|library|ukmppd|daily|recall|quiz|prescription|mynotes)$/);
  if (pageMatch) {
    // Tombol Kembali dari halaman materi akan membuka lagi halaman SPA asal.
    showPage(pageMatch[1]);
  }
  setInterval(() => {
    try { renderClock(); } catch (error) { console.error("Clock update failed", error); }
    try { renderCountdown(); } catch (error) { console.error("Countdown update failed", error); }
  }, 1000);
})();
