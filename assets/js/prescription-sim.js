/* Documeds · DOKI Prescription Simulator
   Educational format checker. It does not prescribe or replace clinical review. */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const form = $("rxPracticeForm");
  if (!form) return;

  const scenarios = {
    "metformin-er": {
      label: "KASUS 01 · PENYAKIT DALAM",
      title: "Pasien dewasa dengan diabetes melitus tipe 2",
      text: "Tn. A, 48 tahun, didiagnosis DM tipe 2. eGFR 92 mL/menit/1,73 m², tidak sedang mengalami kondisi akut atau asidosis, dan tidak memiliki riwayat alergi obat. Pada skenario ini, dokter telah memilih metformin sediaan lepas lambat (XR) 500 mg sekali sehari bersama makan malam selama 30 hari.",
      clues: ["Obat: Metformin XR", "Kekuatan: 500 mg", "Aturan: 1 kali sehari sesudah makan malam", "Jumlah: 30 tablet"],
      expected: { drug: /metformin/i, strength: /500\s*mg/i, form: "tab", quantity: 30, dose: /(?:1\s*(?:tab|tablet)|tab\s*i|i\s*tab)/i, frequency: "1 dd", route: "PO", timing: "pc" },
      patient: { name: "Tn. A", mrn: "SIM-001", dob: "1978-04-12", weight: "70", allergy: "Tidak ada alergi obat yang diketahui" }
    },
    "levothyroxine": {
      label: "KASUS 02 · ENDOKRINOLOGI",
      title: "Pasien dewasa dengan hipotiroidisme primer",
      text: "Ny. B, 32 tahun, berat badan 60 kg, hipotiroidisme primer, tidak memiliki penyakit jantung koroner, dan tidak memiliki riwayat alergi obat. Dalam kasus latihan ini, dosis pengganti yang telah ditetapkan adalah levothyroxine 100 mcg per oral sekali sehari. Obat diminum saat perut kosong 30–60 menit sebelum sarapan. Tulis resep untuk 30 hari.",
      clues: ["Obat: Levothyroxine", "Kekuatan: 100 mcg", "Aturan: 1 kali sehari sebelum makan", "Jumlah: 30 tablet"],
      expected: { drug: /levothyroxine/i, strength: /100\s*mcg/i, form: "tab", quantity: 30, dose: /(?:1\s*(?:tab|tablet)|tab\s*i|i\s*tab)/i, frequency: "1 dd", route: "PO", timing: "ac" },
      patient: { name: "Ny. B", mrn: "SIM-002", dob: "1994-06-15", weight: "60", allergy: "Tidak ada alergi obat yang diketahui" }
    },
    "free": {
      label: "LATIHAN BEBAS",
      title: "Tulis resep dari kasus pilihanmu",
      text: "Gunakan kasus klinis yang sedang kamu pelajari. Tentukan sendiri obat, dosis, jumlah, rute, frekuensi, dan aturan pakai berdasarkan sumber yang sesuai. Pada mode ini, DOKI hanya menilai kelengkapan identitas dan format resep—bukan ketepatan pilihan obat atau dosis.",
      clues: ["Tentukan regimen berdasarkan sumber klinis", "Lengkapi identitas dokter dan pasien", "Tulis R/ dan S dengan jelas"],
      expected: null,
      patient: { name: "Pasien Latihan", mrn: "SIM-000", dob: "1995-01-01", weight: "", allergy: "Belum diketahui" }
    }
  };

  const formIds = [
    "rxDoctorName", "rxDoctorSIP", "rxDoctorSignature", "rxPatientName", "rxPatientMRN", "rxPatientDOB",
    "rxPatientWeight", "rxPatientAllergy", "rxPrescriptionDate", "rxDrugName", "rxDrugStrength",
    "rxDrugForm", "rxDrugQuantity", "rxDosePerUse", "rxFrequency", "rxRoute", "rxTiming", "rxExtraSig"
  ];
  const romanValues = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  const formLabel = (v) => ({ tab: "tab", caps: "caps", syr: "syr", sol: "sol", inj: "inj", cream: "cream", ung: "ung", drop: "gtt" }[v] || v);
  const doseRoman = (value) => {
    let number = Number(value);
    if (!Number.isInteger(number) || number < 1 || number > 3999) return String(value || "[Jumlah]");
    let result = "";
    for (const [amount, numeral] of romanValues) while (number >= amount) { result += numeral; number -= amount; }
    return result;
  };
  const todayISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const prettyDate = (value) => {
    if (!value) return "[Tanggal]";
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
  };

  function setScenario(id) {
    const item = scenarios[id] || scenarios["metformin-er"];
    $("rxScenarioSelect").value = id;
    $("rxScenarioCard").querySelector(".rx-sim-case-label").textContent = item.label;
    $("rxScenarioTitle").textContent = item.title;
    $("rxScenarioText").textContent = item.text;
    $("rxScenarioClues").innerHTML = item.clues.map((clue) => `<span>${clue}</span>`).join("");
    $("rxPatientName").value = item.patient.name;
    $("rxPatientMRN").value = item.patient.mrn;
    $("rxPatientDOB").value = item.patient.dob;
    $("rxPatientWeight").value = item.patient.weight;
    $("rxPatientAllergy").value = item.patient.allergy;
    if (id === "free") {
      $("rxDrugName").value = "";
      $("rxDrugStrength").value = "";
      $("rxDrugForm").value = "tab";
      $("rxDrugQuantity").value = "";
      $("rxDosePerUse").value = "";
      $("rxFrequency").value = "1 dd";
      $("rxRoute").value = "PO";
      $("rxTiming").value = "none";
      $("rxExtraSig").value = "";
    } else {
      $("rxDrugName").value = "";
      $("rxDrugStrength").value = "";
      $("rxDrugForm").value = "tab";
      $("rxDrugQuantity").value = "";
      $("rxDosePerUse").value = "";
      $("rxFrequency").value = "1 dd";
      $("rxRoute").value = "PO";
      $("rxTiming").value = id === "levothyroxine" ? "ac" : "pc";
      $("rxExtraSig").value = "";
    }
    $("rxFeedback").hidden = true;
    updatePreview();
  }

  function buildSig() {
    const freq = $("rxFrequency").value;
    const dose = $("rxDosePerUse").value.trim() || "[Dosis]";
    const timing = $("rxTiming").value;
    const route = $("rxRoute").value;
    const extra = $("rxExtraSig").value.trim();
    const bits = [freq === "prn" ? "p.r.n." : freq, dose];
    if (timing !== "none" && timing !== "prn") bits.push(timing === "pc" ? "p.c." : timing === "ac" ? "a.c." : "h.s.");
    if (timing === "prn" && freq !== "prn") bits.push("p.r.n.");
    if (route !== "PO") bits.push(route);
    if (extra) bits.push(`(${extra})`);
    return bits.join(" ").replace(/\s+/g, " ").trim();
  }

  function buildPrescriptionText() {
    const value = (id) => $(id).value.trim();
    const name = value("rxDrugName") || "[Nama obat generik]";
    const strength = value("rxDrugStrength") || "[Kekuatan/dosis]";
    const formText = formLabel($("rxDrugForm").value);
    const quantity = $("rxDrugQuantity").value ? doseRoman($("rxDrugQuantity").value) : "[Jumlah]";
    const dob = value("rxPatientDOB") ? prettyDate(value("rxPatientDOB")) : "[Tanggal lahir]";
    const weight = value("rxPatientWeight") ? `${value("rxPatientWeight")} kg` : "[Berat badan]";
    const allergy = value("rxPatientAllergy") || "[Riwayat alergi]";
    return [
      "Klinik Pratama dr. Doki",
      "Jl. Doku, Konoho Barat",
      "",
      `Tanggal resep: ${prettyDate(value("rxPrescriptionDate"))}`,
      `Riwayat Alergi: ${allergy}`,
      `Dokter: ${value("rxDoctorName") || "[Nama dokter]"}`,
      `SIP: ${value("rxDoctorSIP") || "[Nomor SIP]"}`,
      "",
      `R/ ${name} ${strength} ${formText} No. ${quantity}`,
      `S ${buildSig()}`,
      "",
      `Pasien: ${value("rxPatientName") || "[Nama pasien]"}`,
      `No RM: ${value("rxPatientMRN") || "[Nomor RM]"}`,
      `Tanggal lahir: ${dob}`,
      `Berat badan: ${weight}`,
      "Alamat: Konoha Timur",
      "",
      `Paraf dokter: ${value("rxDoctorSignature") || "[Paraf / tanda tangan]"}`
    ].join("\n");
  }

  function updatePreview() {
    const value = (id) => $(id).value.trim();
    const name = value("rxDrugName") || "[Nama obat generik]";
    const strength = value("rxDrugStrength") || "[Kekuatan/dosis]";
    const quantity = $("rxDrugQuantity").value ? doseRoman($("rxDrugQuantity").value) : "[Jumlah]";
    const dob = value("rxPatientDOB") ? prettyDate(value("rxPatientDOB")) : "[Tanggal lahir]";
    const weight = value("rxPatientWeight") ? `${value("rxPatientWeight")} kg` : "[Berat badan]";
    $("rxPreviewDate").textContent = prettyDate(value("rxPrescriptionDate"));
    $("rxPreviewAllergy").textContent = value("rxPatientAllergy") || "[Riwayat alergi]";
    $("rxPreviewDoctorName").textContent = value("rxDoctorName") || "[Nama dokter]";
    $("rxPreviewSIP").textContent = value("rxDoctorSIP") || "[Nomor SIP]";
    $("rxPreviewSignature").textContent = value("rxDoctorSignature") || "[Paraf / tanda tangan]";
    $("rxPreviewDrugLine").textContent = `R/ ${name} ${strength} ${formLabel($("rxDrugForm").value)} No. ${quantity}`;
    $("rxPreviewSigLine").textContent = `S ${buildSig()}`;
    $("rxPreviewPatientName").textContent = value("rxPatientName") || "[Nama pasien]";
    $("rxPreviewPatientMRN").textContent = value("rxPatientMRN") || "[Nomor RM]";
    $("rxPreviewPatientDOB").textContent = dob;
    $("rxPreviewPatientWeight").textContent = weight;
  }

  function addFeedback(list, text, good) {
    list.push({ text, good });
  }

  function gradePrescription() {
    const id = $("rxScenarioSelect").value;
    const expected = scenarios[id]?.expected || null;
    const feedback = [];
    let formatScore = 0;
    let caseScore = 0;
    const field = (el) => $(el).value.trim();
    const checkFormat = (ok, points, goodText, badText) => {
      if (ok) { formatScore += points; addFeedback(feedback, goodText, true); }
      else addFeedback(feedback, badText, false);
    };
    const checkCase = (ok, points, goodText, badText) => {
      if (ok) { caseScore += points; addFeedback(feedback, goodText, true); }
      else addFeedback(feedback, badText, false);
    };

    // Format score: 85 points. Weight is separate for clinical case matching below.
    checkFormat(!!field("rxDoctorName"), 4, "Nama dokter sudah diisi.", "Isi nama dokter pada bagian identitas dokter.");
    checkFormat(!!field("rxDoctorSIP"), 4, "Nomor SIP sudah dicantumkan.", "Nomor SIP perlu dicantumkan.");
    checkFormat(!!field("rxPrescriptionDate"), 4, "Tanggal resep sudah diisi.", "Tanggal resep belum diisi.");
    checkFormat(!!field("rxDoctorSignature"), 2, "Paraf atau tanda tangan dokter sudah dicantumkan.", "Sediakan kolom paraf atau tanda tangan dokter.");

    checkFormat(!!field("rxPatientName"), 4, "Nama pasien sudah diisi.", "Isi nama pasien.");
    checkFormat(!!field("rxPatientMRN"), 4, "Nomor rekam medis sudah dicantumkan.", "Nomor rekam medis belum diisi.");
    checkFormat(!!field("rxPatientDOB"), 3, "Tanggal lahir pasien sudah dicantumkan.", "Isi tanggal lahir pasien.");
    checkFormat(!!field("rxPatientAllergy"), 5, "Riwayat alergi sudah dicatat.", "Catat riwayat alergi obat; jangan biarkan kolom ini kosong.");
    if (field("rxPatientWeight")) addFeedback(feedback, "Berat badan pasien sudah dicantumkan.", true);

    const drugText = field("rxDrugName");
    const strengthText = field("rxDrugStrength");
    const formValue = $("rxDrugForm").value;
    const quantityValue = Number($("rxDrugQuantity").value);
    checkFormat(!!drugText, 9, "Nama obat sudah ditulis.", "Nama obat belum diisi.");
    checkFormat(!!strengthText, 9, "Kekuatan sediaan sudah ditulis.", "Cantumkan kekuatan sediaan, misalnya 500 mg atau 100 mcg.");
    checkFormat(!!formValue, 4, "Bentuk sediaan sudah dipilih.", "Pilih bentuk sediaan obat.");
    checkFormat(Number.isInteger(quantityValue) && quantityValue > 0, 7, "Jumlah sediaan sudah ditulis dengan angka yang valid.", "Jumlah sediaan belum valid. Isi jumlah, misalnya No. X.");

    const doseText = field("rxDosePerUse");
    const frequency = $("rxFrequency").value;
    const route = $("rxRoute").value;
    const timing = $("rxTiming").value;
    checkFormat(!!doseText, 9, "Dosis tiap kali pakai sudah dicantumkan.", "Tulis dosis tiap kali pakai, misalnya Tab I.");
    checkFormat(!!frequency, 9, "Frekuensi atau aturan bila perlu sudah dicantumkan.", "Tentukan frekuensi pemakaian.");
    checkFormat(!!route, 4, "Rute pemberian sudah dipilih.", "Tentukan rute pemberian obat.");
    checkFormat(timing !== "none", 4, "Aturan waktu pakai sudah dicantumkan.", "Pilih aturan pakai, misalnya a.c., p.c., h.s., atau p.r.n. bila sesuai kasus.");

    if (expected) {
      checkCase(expected.drug.test(drugText), 3, "Nama obat sesuai dengan skenario.", `Periksa kembali nama obat. Skenario meminta ${id === "metformin-er" ? "metformin XR" : "levothyroxine"}.`);
      checkCase(expected.strength.test(strengthText), 2, "Kekuatan sediaan sesuai skenario.", `Kekuatan yang diharapkan adalah ${id === "metformin-er" ? "500 mg" : "100 mcg"}.`);
      checkCase(formValue === expected.form, 1, "Bentuk sediaan sesuai skenario.", "Skenario ini menggunakan bentuk sediaan tablet.");
      checkCase(quantityValue === expected.quantity, 2, "Jumlah sediaan sesuai lama terapi pada skenario.", `Jumlah untuk skenario ini adalah No. ${doseRoman(expected.quantity)}.`);
      checkCase(expected.dose.test(doseText), 2, "Dosis tiap kali pakai sesuai skenario.", "Periksa dosis tiap kali pakai; skenario menggunakan 1 tablet.");
      checkCase(frequency === expected.frequency, 2, "Frekuensi sesuai skenario.", `Frekuensi pada skenario adalah ${expected.frequency}.`);
      checkCase(route === expected.route, 1, "Rute pemberian sesuai skenario.", "Rute pada skenario adalah per oral (PO).");
      checkCase(timing === expected.timing, 2, "Waktu penggunaan sesuai skenario.", `Aturan waktu pakai pada skenario adalah ${expected.timing === "pc" ? "p.c. (sesudah makan)" : "a.c. (sebelum makan)"}.`);
    } else {
      addFeedback(feedback, "Mode bebas: ketepatan obat dan dosis tidak dinilai otomatis. Cocokkan dengan kasus dan sumber klinis yang kamu gunakan.", true);
    }

    const score = expected ? formatScore + caseScore : Math.round((formatScore / 85) * 100);
    const scoreTitle = score >= 90 ? "Rapi sekali!" : score >= 75 ? "Sudah bagus, sedikit lagi." : score >= 55 ? "Fondasinya sudah ada." : "Yuk, lengkapi pelan-pelan.";
    const scoreCaption = expected ? `Kelengkapan format ${formatScore}/85 · Kesesuaian kasus ${caseScore}/15` : "Skor kelengkapan format · mode bebas";
    const result = $("rxFeedback");
    const items = feedback.map((item) => `<li class="${item.good ? "is-good" : "is-fix"}"><span>${item.good ? "✓" : "!"}</span>${item.text}</li>`).join("");
    result.innerHTML = `<div class="rx-feedback-head"><div><span>HASIL LATIHAN</span><h3>${scoreTitle}</h3><p>${scoreCaption}</p></div><strong class="rx-score">${score}<small>/100</small></strong></div><ul>${items}</ul><div class="rx-feedback-prescription"><strong>Resep yang kamu tulis</strong><pre>${buildPrescriptionText().replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]))}</pre></div><p class="rx-feedback-note">Skor ini adalah umpan balik latihan. Pastikan pilihan obat, dosis, jumlah, interaksi, kontraindikasi, dan keputusan terapi diverifikasi dengan sumber tepercaya serta supervisi klinis.</p>`;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  $("rxPrescriptionDate").value = todayISO();
  $("rxScenarioSelect").addEventListener("change", (event) => setScenario(event.target.value));
  $("rxRandomScenario").addEventListener("click", () => {
    const ids = ["metformin-er", "levothyroxine"];
    const current = $("rxScenarioSelect").value;
    const next = ids.filter((item) => item !== current)[Math.floor(Math.random() * ids.filter((item) => item !== current).length)] || ids[0];
    setScenario(next);
  });
  form.addEventListener("input", updatePreview);
  form.addEventListener("change", updatePreview);
  $("rxGradeButton").addEventListener("click", gradePrescription);
  $("rxCopyButton").addEventListener("click", async () => {
    const button = $("rxCopyButton");
    try {
      await navigator.clipboard.writeText(buildPrescriptionText());
      button.textContent = "Tersalin ✓";
    } catch (_) {
      button.textContent = "Salin manual dari preview";
    }
    window.setTimeout(() => { button.textContent = "Salin resep"; }, 1600);
  });
  $("rxClearButton").addEventListener("click", () => {
    const selectedScenario = $("rxScenarioSelect").value;
    window.setTimeout(() => {
      $("rxPrescriptionDate").value = todayISO();
      setScenario(selectedScenario);
      $("rxFeedback").hidden = true;
      updatePreview();
    }, 0);
  });
  setScenario("metformin-er");
  $("rxPrescriptionDate").value = todayISO();
})();
