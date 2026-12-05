/* Documeds · DOKI Prescription Simulator
   Educational format checker with support for multiple medicines per prescription. */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const form = $("rxPracticeForm");
  const medicationList = $("rxMedicationList");
  if (!form || !medicationList) return;

  const scenarios = {
    "metformin-er": {
      label: "KASUS 01 · PENYAKIT DALAM",
      title: "Pasien dewasa dengan diabetes melitus tipe 2",
      text: "Tn. A, 48 tahun, didiagnosis DM tipe 2. eGFR 92 mL/menit/1,73 m², tidak sedang mengalami kondisi akut atau asidosis, dan tidak memiliki riwayat alergi obat. Pada skenario ini, dokter telah memilih metformin sediaan lepas lambat (XR) 500 mg sekali sehari bersama makan malam selama 30 hari.",
      clues: ["Obat: Metformin XR", "Kekuatan: 500 mg", "Aturan: 1 kali sehari sesudah makan malam", "Jumlah: 30 tablet"],
      expected: { medications: [{ drug: /metformin/i, strength: /500\s*mg/i, form: "tab", quantity: 30, dose: /(?:1\s*(?:tab|tablet)|tab\s*i|i\s*tab)/i, frequency: "1 dd", route: "PO", timing: "pc" }] },
      patient: { name: "Tn. A", mrn: "SIM-001", dob: "1978-04-12", weight: "70", allergy: "Tidak ada alergi obat yang diketahui" }
    },
    "levothyroxine": {
      label: "KASUS 02 · ENDOKRINOLOGI",
      title: "Pasien dewasa dengan hipotiroidisme primer",
      text: "Ny. B, 32 tahun, berat badan 60 kg, hipotiroidisme primer, tidak memiliki penyakit jantung koroner, dan tidak memiliki riwayat alergi obat. Dalam kasus latihan ini, dosis pengganti yang telah ditetapkan adalah levothyroxine 100 mcg per oral sekali sehari. Obat diminum saat perut kosong 30–60 menit sebelum sarapan. Tulis resep untuk 30 hari.",
      clues: ["Obat: Levothyroxine", "Kekuatan: 100 mcg", "Aturan: 1 kali sehari sebelum makan", "Jumlah: 30 tablet"],
      expected: { medications: [{ drug: /levothyroxine/i, strength: /100\s*mcg/i, form: "tab", quantity: 30, dose: /(?:1\s*(?:tab|tablet)|tab\s*i|i\s*tab)/i, frequency: "1 dd", route: "PO", timing: "ac" }] },
      patient: { name: "Ny. B", mrn: "SIM-002", dob: "1994-06-15", weight: "60", allergy: "Tidak ada alergi obat yang diketahui" }
    },
    "free": {
      label: "LATIHAN BEBAS",
      title: "Tulis resep dari kasus pilihanmu",
      text: "Gunakan kasus klinis yang sedang kamu pelajari. Tentukan sendiri obat, dosis, jumlah, rute, frekuensi, dan aturan pakai berdasarkan sumber yang sesuai. Pada mode ini, DOKI hanya menilai kelengkapan identitas dan format resep—bukan ketepatan pilihan obat atau dosis.",
      clues: ["Tentukan regimen berdasarkan sumber klinis", "Lengkapi identitas dokter dan pasien", "Tulis setiap obat pada baris R/ dan S tersendiri"],
      expected: null,
      patient: { name: "Pasien Latihan", mrn: "SIM-000", dob: "1995-01-01", weight: "", allergy: "Belum diketahui" }
    }
  };

  const romanValues = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  const fieldSpecs = [
    { key: "name", label: "Nama obat generik", type: "text", placeholder: "Contoh: Metformin HCl" },
    { key: "strength", label: "Kekuatan dosis", type: "text", placeholder: "Contoh: 500 mg" },
    { key: "form", label: "Bentuk sediaan", type: "select", options: [["tab", "Tablet (tab)"], ["caps", "Kapsul (caps)"], ["syr", "Sirup (syr)"], ["sol", "Larutan (sol)"], ["inj", "Injeksi (inj)"], ["cream", "Krim (cream)"], ["ung", "Salep (ung)"], ["drop", "Tetes (gtt)"]] },
    { key: "quantity", label: "Jumlah sediaan", type: "number", placeholder: "Contoh: 30" },
    { key: "dose", label: "Dosis tiap kali pakai", type: "text", placeholder: "Contoh: Tab I" },
    { key: "frequency", label: "Frekuensi", type: "select", options: [["1 dd", "1 dd · 1 kali sehari"], ["2 dd", "2 dd · 2 kali sehari"], ["3 dd", "3 dd · 3 kali sehari"], ["4 dd", "4 dd · 4 kali sehari"], ["prn", "p.r.n. · bila perlu"], ["stat", "stat · segera satu kali"]] },
    { key: "route", label: "Rute pemberian", type: "select", options: [["PO", "PO · oral"], ["IV", "IV · intravena"], ["IM", "IM · intramuskular"], ["SC", "SC · subkutan"], ["topikal", "Topikal"], ["inhalasi", "Inhalasi"], ["rektal", "Rektal"]] },
    { key: "timing", label: "Waktu / aturan pakai", type: "select", options: [["pc", "p.c. · sesudah makan"], ["ac", "a.c. · sebelum makan"], ["prn", "p.r.n. · bila perlu"], ["hs", "h.s. · sebelum tidur"], ["none", "Tidak khusus"]] },
    { key: "extra", label: "Catatan signa", type: "text", placeholder: "Contoh: bersama makan malam" }
  ];
  const formPoints = { name: 9, strength: 9, form: 4, quantity: 7, dose: 9, frequency: 9, route: 4, timing: 4 };
  const casePoints = { drug: 3, strength: 2, form: 1, quantity: 2, dose: 2, frequency: 2, route: 1, timing: 2 };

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
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function medicationRowTemplate(index, defaults = {}) {
    const controls = fieldSpecs.map((spec) => {
      let control;
      if (spec.type === "select") {
        control = `<select class="field field-select" data-rx-field="${spec.key}">${spec.options.map(([value, label]) => `<option value="${value}"${(defaults[spec.key] || spec.options[0][0]) === value ? " selected" : ""}>${label}</option>`).join("")}</select>`;
      } else {
        const type = spec.type === "number" ? `type="number" min="1" step="1"` : `type="text"`;
        control = `<input class="field" ${type} data-rx-field="${spec.key}" placeholder="${spec.placeholder}" autocomplete="off">`;
      }
      return `<label>${spec.label}${control}</label>`;
    }).join("");
    return `<section class="rx-medication-entry" data-medication-index="${index}"><div class="rx-medication-entry-head"><strong>Obat ${index + 1}</strong><button type="button" class="rx-remove-medication" data-remove-medication aria-label="Hapus obat ${index + 1}" ${index === 0 ? "disabled" : ""}>Hapus</button></div><div class="rx-form-grid three rx-medication-grid">${controls}</div></section>`;
  }

  function renderMedicationRows(rows) {
    const safeRows = rows.length ? rows : [{}];
    medicationList.innerHTML = safeRows.map((row, index) => medicationRowTemplate(index, row)).join("");
    safeRows.forEach((row, index) => {
      const el = medicationList.querySelectorAll(".rx-medication-entry")[index];
      Object.entries(row).forEach(([key, value]) => {
        const input = el.querySelector(`[data-rx-field="${key}"]`);
        if (input && input.tagName === "INPUT") input.value = value ?? "";
      });
    });
    medicationList.querySelectorAll("[data-remove-medication]").forEach((button, index, buttons) => {
      button.disabled = buttons.length === 1;
    });
  }

  function readMedications() {
    return [...medicationList.querySelectorAll(".rx-medication-entry")].map((row) => {
      const get = (key) => row.querySelector(`[data-rx-field="${key}"]`)?.value.trim() || "";
      return {
        name: get("name"), strength: get("strength"), form: get("form"), quantity: get("quantity"),
        dose: get("dose"), frequency: get("frequency"), route: get("route"), timing: get("timing"), extra: get("extra")
      };
    });
  }

  function setScenario(id) {
    const item = scenarios[id] || scenarios["metformin-er"];
    $("rxScenarioSelect").value = id;
    $("rxScenarioCard").querySelector(".rx-sim-case-label").textContent = item.label;
    $("rxScenarioTitle").textContent = item.title;
    $("rxScenarioText").textContent = item.text;
    $("rxScenarioClues").innerHTML = item.clues.map((clue) => `<span>${escapeHtml(clue)}</span>`).join("");
    $("rxPatientName").value = item.patient.name;
    $("rxPatientMRN").value = item.patient.mrn;
    $("rxPatientDOB").value = item.patient.dob;
    $("rxPatientWeight").value = item.patient.weight;
    $("rxPatientAllergy").value = item.patient.allergy;
    const timing = id === "levothyroxine" ? "ac" : id === "free" ? "none" : "pc";
    renderMedicationRows([{ frequency: "1 dd", route: "PO", timing }]);
    $("rxFeedback").hidden = true;
    updatePreview();
  }

  function buildSig(med) {
    const freq = med.frequency;
    const dose = med.dose || "[Dosis]";
    const timing = med.timing;
    const route = med.route;
    const extra = med.extra;
    const bits = [freq === "prn" ? "p.r.n." : (freq || "[Frekuensi]"), dose];
    if (timing !== "none" && timing !== "prn") bits.push(timing === "pc" ? "p.c." : timing === "ac" ? "a.c." : timing === "hs" ? "h.s." : timing);
    if (timing === "prn" && freq !== "prn") bits.push("p.r.n.");
    if (route && route !== "PO") bits.push(route);
    if (extra) bits.push(`(${extra})`);
    return bits.join(" ").replace(/\s+/g, " ").trim();
  }

  function medicationPrescriptionLines(med, index) {
    const name = med.name || "[Nama obat generik]";
    const strength = med.strength || "[Kekuatan/dosis]";
    const formText = formLabel(med.form || "tab");
    const quantity = med.quantity ? doseRoman(med.quantity) : "[Jumlah]";
    return [`R/ ${name} ${strength} ${formText} No. ${quantity}`, `S ${buildSig(med)}`];
  }

  function buildPrescriptionText() {
    const value = (id) => $(id).value.trim();
    const dob = value("rxPatientDOB") ? prettyDate(value("rxPatientDOB")) : "[Tanggal lahir]";
    const weight = value("rxPatientWeight") ? `${value("rxPatientWeight")} kg` : "[Berat badan]";
    const allergy = value("rxPatientAllergy") || "[Riwayat alergi]";
    const doctor = value("rxDoctorName") || "[Nama dokter]";
    const sip = value("rxDoctorSIP") || "[Nomor SIP]";
    const medicineBlock = readMedications().flatMap((med, index) => {
      const lines = medicationPrescriptionLines(med, index);
      return index ? ["", ...lines] : lines;
    });
    return [
      "                 Klinik Pratama dr. Doki",
      "                    Jl. Doku, Konoho Barat",
      "",
      `Dokter: ${doctor}`,
      `SIP: ${sip}`,
      `                                                   Tanggal resep: ${prettyDate(value("rxPrescriptionDate"))}`,
      `                                                   Riwayat Alergi: ${allergy}`,
      "",
      ...medicineBlock.map((line) => `                         ${line}`),
      "",
      `Pasien: ${value("rxPatientName") || "[Nama pasien]"}`,
      `No RM: ${value("rxPatientMRN") || "[Nomor RM]"}`,
      `Tanggal lahir: ${dob}`,
      `Berat badan: ${weight}`,
      "Alamat: Konoha Timur",
      "",
      "Paraf dokter: [Tanda tangan ilustratif]",
      `Cap: KLINIK dr. DOKI · ${doctor} · SIP: ${sip}`,
      "SIMULASI AKADEMIK"
    ].join("\n");
  }

  function updatePreview() {
    const value = (id) => $(id).value.trim();
    const dob = value("rxPatientDOB") ? prettyDate(value("rxPatientDOB")) : "[Tanggal lahir]";
    const weight = value("rxPatientWeight") ? `${value("rxPatientWeight")} kg` : "[Berat badan]";
    const doctorName = value("rxDoctorName") || "[Nama dokter]";
    const doctorSIP = value("rxDoctorSIP") || "[Nomor SIP]";
    $("rxPreviewDate").textContent = prettyDate(value("rxPrescriptionDate"));
    $("rxPreviewAllergy").textContent = value("rxPatientAllergy") || "[Riwayat alergi]";
    $("rxPreviewDoctorName").textContent = doctorName;
    $("rxPreviewSIP").textContent = doctorSIP;
    $("rxPreviewStampDoctor").textContent = doctorName;
    $("rxPreviewStampSIP").textContent = `SIP: ${doctorSIP}`;
    $("rxPreviewPatientName").textContent = value("rxPatientName") || "[Nama pasien]";
    $("rxPreviewPatientMRN").textContent = value("rxPatientMRN") || "[Nomor RM]";
    $("rxPreviewPatientDOB").textContent = dob;
    $("rxPreviewPatientWeight").textContent = weight;

    const preview = $("rxPreviewMedications");
    preview.replaceChildren();
    readMedications().forEach((med) => {
      const item = document.createElement("div");
      item.className = "rx-paper-medication-item";
      const [drugLine, sigLine] = medicationPrescriptionLines(med);
      const drug = document.createElement("p");
      drug.textContent = drugLine;
      const sig = document.createElement("p");
      sig.textContent = sigLine;
      item.append(drug, sig);
      preview.append(item);
    });
  }

  function addFeedback(list, text, good) { list.push({ text, good }); }

  function gradePrescription() {
    const id = $("rxScenarioSelect").value;
    const expectedMeds = scenarios[id]?.expected?.medications || null;
    const meds = readMedications();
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

    // Identity keeps its original 30 format points. The remaining 55 points are
    // distributed across all medicine rows so every prescribed item is checked.
    checkFormat(!!field("rxDoctorName"), 5, "Nama dokter sudah diisi dan akan tampil pada cap.", "Isi nama dokter pada bagian identitas dokter.");
    checkFormat(!!field("rxDoctorSIP"), 5, "Nomor SIP sudah dicantumkan pada identitas dan cap.", "Nomor SIP perlu dicantumkan.");
    checkFormat(!!field("rxPrescriptionDate"), 4, "Tanggal resep sudah diisi.", "Tanggal resep belum diisi.");
    checkFormat(!!field("rxPatientName"), 4, "Nama pasien sudah diisi.", "Isi nama pasien.");
    checkFormat(!!field("rxPatientMRN"), 4, "Nomor rekam medis sudah dicantumkan.", "Nomor rekam medis belum diisi.");
    checkFormat(!!field("rxPatientDOB"), 3, "Tanggal lahir pasien sudah dicantumkan.", "Isi tanggal lahir pasien.");
    checkFormat(!!field("rxPatientAllergy"), 5, "Riwayat alergi sudah dicatat.", "Catat riwayat alergi obat; jangan biarkan kolom ini kosong.");
    if (field("rxPatientWeight")) addFeedback(feedback, "Berat badan pasien sudah dicantumkan.", true);

    const perMedicinePoints = Object.fromEntries(Object.entries(formPoints).map(([key, points]) => [key, points / meds.length]));
    meds.forEach((med, index) => {
      const label = `Obat ${index + 1}: `;
      const quantityValue = Number(med.quantity);
      checkFormat(!!med.name, perMedicinePoints.name, `${label}nama obat sudah ditulis.`, `${label}nama obat belum diisi.`);
      checkFormat(!!med.strength, perMedicinePoints.strength, `${label}kekuatan sediaan sudah ditulis.`, `${label}cantumkan kekuatan sediaan.`);
      checkFormat(!!med.form, perMedicinePoints.form, `${label}bentuk sediaan sudah dipilih.`, `${label}pilih bentuk sediaan obat.`);
      checkFormat(Number.isInteger(quantityValue) && quantityValue > 0, perMedicinePoints.quantity, `${label}jumlah sediaan valid.`, `${label}jumlah sediaan belum valid.`);
      checkFormat(!!med.dose, perMedicinePoints.dose, `${label}dosis tiap kali pakai sudah dicantumkan.`, `${label}tulis dosis tiap kali pakai, misalnya Tab I.`);
      checkFormat(!!med.frequency, perMedicinePoints.frequency, `${label}frekuensi sudah dicantumkan.`, `${label}tentukan frekuensi pemakaian.`);
      checkFormat(!!med.route, perMedicinePoints.route, `${label}rute pemberian sudah dipilih.`, `${label}tentukan rute pemberian.`);
      checkFormat(med.timing !== "none", perMedicinePoints.timing, `${label}waktu pakai sudah dicantumkan.`, `${label}pilih aturan pakai yang sesuai kasus.`);
    });

    if (expectedMeds) {
      expectedMeds.forEach((expected, index) => {
        const med = meds[index] || {};
        const pointsPerExpectedMedicine = 1 / expectedMeds.length;
        const prefix = `Kesesuaian obat ${index + 1}: `;
        const tests = [
          ["drug", expected.drug.test(med.name || ""), "nama obat sesuai skenario.", "periksa kembali nama obat sesuai skenario."],
          ["strength", expected.strength.test(med.strength || ""), "kekuatan sediaan sesuai skenario.", "kekuatan sediaan belum sesuai skenario."],
          ["form", med.form === expected.form, "bentuk sediaan sesuai skenario.", "bentuk sediaan belum sesuai skenario."],
          ["quantity", Number(med.quantity) === expected.quantity, "jumlah sediaan sesuai skenario.", `jumlah yang diharapkan No. ${doseRoman(expected.quantity)}.`],
          ["dose", expected.dose.test(med.dose || ""), "dosis tiap kali pakai sesuai skenario.", "periksa dosis tiap kali pakai."],
          ["frequency", med.frequency === expected.frequency, "frekuensi sesuai skenario.", `frekuensi yang diharapkan ${expected.frequency}.`],
          ["route", med.route === expected.route, "rute pemberian sesuai skenario.", `rute yang diharapkan ${expected.route}.`],
          ["timing", med.timing === expected.timing, "waktu penggunaan sesuai skenario.", `aturan waktu pakai yang diharapkan ${expected.timing === "pc" ? "p.c. (sesudah makan)" : "a.c. (sebelum makan)"}.`]
        ];
        tests.forEach(([key, ok, good, bad]) => checkCase(ok, casePoints[key] * pointsPerExpectedMedicine, `${prefix}${good}`, `${prefix}${bad}`));
      });
      if (meds.length > expectedMeds.length) {
        const extraCount = meds.length - expectedMeds.length;
        const penalty = Math.min(5, extraCount * 2);
        caseScore = Math.max(0, caseScore - penalty);
        addFeedback(feedback, `${extraCount} obat tambahan tidak tercantum dalam kunci skenario. Pastikan setiap obat memang memiliki indikasi dan sesuai instruksi kasus.`, false);
      } else if (meds.length < expectedMeds.length) {
        addFeedback(feedback, `Resep masih kurang ${expectedMeds.length - meds.length} obat yang diminta dalam kunci skenario.`, false);
      }
    } else {
      addFeedback(feedback, "Mode bebas: kelengkapan semua obat dinilai, tetapi ketepatan pilihan obat dan dosis tidak dinilai otomatis. Cocokkan dengan kasus dan sumber klinis yang kamu gunakan.", true);
    }

    const roundedFormat = Math.round(formatScore * 10) / 10;
    const roundedCase = Math.round(caseScore * 10) / 10;
    const score = expectedMeds ? Math.max(0, Math.min(100, Math.round(roundedFormat + roundedCase))) : Math.round((formatScore / 85) * 100);
    const scoreTitle = score >= 90 ? "Rapi sekali!" : score >= 75 ? "Sudah bagus, sedikit lagi." : score >= 55 ? "Fondasinya sudah ada." : "Yuk, lengkapi pelan-pelan.";
    const scoreCaption = expectedMeds ? `Kelengkapan format ${roundedFormat}/85 · Kesesuaian kasus ${roundedCase}/15` : "Skor kelengkapan format semua obat · mode bebas";
    const result = $("rxFeedback");
    const items = feedback.map((item) => `<li class="${item.good ? "is-good" : "is-fix"}"><span>${item.good ? "✓" : "!"}</span>${escapeHtml(item.text)}</li>`).join("");
    result.innerHTML = `<div class="rx-feedback-head"><div><span>HASIL LATIHAN</span><h3>${scoreTitle}</h3><p>${scoreCaption}</p></div><strong class="rx-score">${score}<small>/100</small></strong></div><ul>${items}</ul><div class="rx-feedback-prescription"><strong>Resep yang kamu tulis</strong><pre>${escapeHtml(buildPrescriptionText())}</pre></div><p class="rx-feedback-note">Skor ini adalah umpan balik latihan. Pastikan pilihan obat, dosis, jumlah, interaksi, kontraindikasi, dan keputusan terapi diverifikasi dengan sumber tepercaya serta supervisi klinis.</p>`;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  $("rxPrescriptionDate").value = todayISO();
  $("rxScenarioSelect").addEventListener("change", (event) => setScenario(event.target.value));
  $("rxRandomScenario").addEventListener("click", () => {
    const ids = ["metformin-er", "levothyroxine"];
    const current = $("rxScenarioSelect").value;
    const available = ids.filter((item) => item !== current);
    setScenario(available[Math.floor(Math.random() * available.length)] || ids[0]);
  });
  $("rxAddMedication").addEventListener("click", () => {
    const current = readMedications();
    current.push({ frequency: "1 dd", route: "PO", timing: "none" });
    renderMedicationRows(current);
    updatePreview();
    $("rxFeedback").hidden = true;
    const lastInput = medicationList.querySelector(".rx-medication-entry:last-child [data-rx-field='name']");
    lastInput?.focus();
  });
  medicationList.addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove-medication]");
    if (!removeButton || removeButton.disabled) return;
    const rows = readMedications();
    const row = removeButton.closest(".rx-medication-entry");
    const index = Number(row?.dataset.medicationIndex);
    if (Number.isInteger(index)) rows.splice(index, 1);
    renderMedicationRows(rows);
    updatePreview();
    $("rxFeedback").hidden = true;
  });
  form.addEventListener("input", () => { updatePreview(); $("rxFeedback").hidden = true; });
  form.addEventListener("change", () => { updatePreview(); $("rxFeedback").hidden = true; });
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
