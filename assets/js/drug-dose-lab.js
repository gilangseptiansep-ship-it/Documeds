(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const fmt = (number, decimals = 2) => Number.isFinite(number) ? new Intl.NumberFormat("id-ID", { maximumFractionDigits: decimals }).format(number) : "—";

  // Dose calculator: math only, using a dose that has already been supplied by a source/protocol.
  const doseResult = $("#doseResult");
  $("#calculateDose")?.addEventListener("click", () => {
    const weight = Number($("#doseWeight").value), rate = Number($("#doseRate").value), frequency = Number($("#doseFrequency").value || 1);
    const basis = $("#doseBasis").value, unit = $("#doseUnit").value, max = Number($("#doseMax").value), concentration = Number($("#doseConcentration").value), concentrationUnit = $("#concentrationUnit").value;
    if (!(weight > 0) || !(rate > 0) || !(frequency > 0) || !Number.isFinite(frequency)) { doseResult.textContent = "Isi berat badan, dosis sumber, dan frekuensi dengan angka yang valid."; return; }
    let perDose = basis === "per-day" ? rate * weight / frequency : rate * weight;
    let note = "";
    if (max > 0 && perDose > max) { perDose = max; note = " Batas maksimum per dosis yang dimasukkan diterapkan."; }
    const daily = perDose * frequency;
    let volumeText = "";
    if (concentration > 0) {
      let base = concentration;
      if (unit === "mcg" && concentrationUnit === "mg") base = concentration * 1000;
      if (unit === "mg" && concentrationUnit === "mcg") base = concentration / 1000;
      if (unit === "unit" && concentrationUnit !== "unit") volumeText = " Satuan konsentrasi tidak cocok dengan unit dosis.";
      else volumeText = ` Volume per dosis = ${fmt(perDose / base, 3)} mL.`;
    }
    doseResult.innerHTML = `<strong>Hasil hitung matematis:</strong><br>Dosis per kali = ${fmt(perDose, 3)} ${esc(unit)}.<br>Total per 24 jam = ${fmt(daily, 3)} ${esc(unit)}/hari.${volumeText}<br><small>${note} Cocokkan dosis maksimum, satuan, dan frekuensi dengan label/protokol yang benar.</small>`;
  });

  const girMode = $("#girMode");
  const syncGir = () => {
    if (!girMode) return;
    const fromRate = girMode.value === "from-rate";
    $("#girRateField").hidden = !fromRate;
    $("#girTargetField").hidden = fromRate;
    $("#calculateGir").textContent = fromRate ? "Hitung GIR" : "Hitung laju infus";
  };
  girMode?.addEventListener("change", syncGir);
  syncGir();
  $("#calculateGir")?.addEventListener("click", () => {
    const weight = Number($("#girWeight").value), percent = Number($("#girConcentration").value);
    if (!(weight > 0) || !(percent > 0)) { $("#girResult").textContent = "Isi berat badan dan konsentrasi dekstrosa."; return; }
    const mgPerMl = percent * 10;
    if (girMode.value === "from-rate") {
      const rate = Number($("#girRate").value);
      if (!(rate > 0)) { $("#girResult").textContent = "Masukkan laju infus yang valid."; return; }
      const gir = mgPerMl * rate / (weight * 60);
      $("#girResult").innerHTML = `<strong>GIR = ${fmt(gir, 2)} mg/kg/menit</strong><br>Glukosa masuk = ${fmt(percent * rate / 100, 2)} g/jam.<br><small>Perhitungan matematis; cocokkan target, akses, konsentrasi, dan batas cairan dengan protokol.</small>`;
    } else {
      const target = Number($("#girTarget").value);
      if (!(target > 0)) { $("#girResult").textContent = "Masukkan target GIR dari protokol."; return; }
      const rate = target * weight * 60 / mgPerMl;
      $("#girResult").innerHTML = `<strong>Laju matematis = ${fmt(rate, 2)} mL/jam</strong><br>Glukosa masuk = ${fmt(percent * rate / 100, 2)} g/jam.<br><small>Perhitungan ini tidak memilih target GIR atau cairan. Cocokkan dengan protokol dan batas cairan.</small>`;
    }
  });
  $("#calculateDex")?.addEventListener("click", () => {
    const percent = Number($("#dexPercent").value), volume = Number($("#dexVolume").value);
    if (!(percent > 0) || !(volume >= 0)) { $("#dexResult").textContent = "Masukkan konsentrasi dan volume yang valid."; return; }
    $("#dexResult").innerHTML = `<strong>${fmt(percent * volume / 100, 3)} gram glukosa</strong> dalam ${fmt(volume, 2)} mL D${percent}.<br><small>Rumus gram = (% × mL) ÷ 100.</small>`;
  });

  // System → condition → medication → curated profile.
  const catalogSearch = $("#catalogSearch");
  const systemTabs = $("#catalogSystemTabs");
  const conditionList = $("#catalogConditionList");
  const conditionCount = $("#catalogConditionCount");
  const resultCount = $("#catalogResultCount");
  const selectedCondition = $("#catalogSelectedCondition");
  const medicationList = $("#catalogMedicationList");
  const medicationProfile = $("#catalogMedicationProfile");
  let systems = [];
  let profiles = [];
  let selectedSystemId = "penyakit-dalam";
  let selectedConditionName = "";
  let selectedMedicationName = "";

  const normalize = (value) => String(value || "").toLocaleLowerCase("id-ID").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const aliases = {
    "dextrose": ["dextrose", "glucose"],
    "insulin": ["insulin"],
    "methimazole": ["methimazole", "thiamazole"],
    "propylthiouracil": ["propylthiouracil", "ptu"],
    "hydrocortisone": ["hydrocortisone"],
    "levothyroxine": ["levothyroxine", "thyroxine", "t4"],
    "fenofibrate": ["fenofibrate", "fenofibrat"],
    "statin": ["statin", "atorvastatin", "rosuvastatin", "simvastatin"],
    "pregabalin": ["pregabalin"]
  };
  function profileMatches(profile, medication) {
    const med = normalize(medication);
    const tokens = [profile.id, profile.name, profile.generic].filter(Boolean).map(normalize);
    if (tokens.some((token) => token && (token === med || token.includes(med) || med.includes(token)))) return true;
    const all = Object.entries(aliases).find(([key, values]) => values.some((item) => normalize(item) === med));
    if (all) return tokens.some((token) => token.includes(normalize(all[0])) || all[1].some((value) => token.includes(normalize(value))));
    return false;
  }
  function findProfile(medication) {
    return profiles.find((profile) => profileMatches(profile, medication)) || null;
  }
  function matchingConditions(system, query) {
    const q = normalize(query);
    return (system.conditions || []).filter((item) => !q || normalize([item.condition, ...(item.medications || [])].join(" ")).includes(q));
  }

  function renderSystemTabs() {
    if (!systemTabs) return;
    const q = catalogSearch?.value || "";
    systemTabs.innerHTML = systems.map((system) => {
      const count = matchingConditions(system, q).length;
      return `<button type="button" class="catalog-system-tab ${system.id === selectedSystemId ? "active" : ""}" data-system="${esc(system.id)}" role="tab" aria-selected="${system.id === selectedSystemId ? "true" : "false"}"><span>${esc(system.icon || "🩺")}</span><strong>${esc(system.name)}</strong><small>${count} penyakit</small></button>`;
    }).join("");
  }

  function renderConditionList() {
    const system = systems.find((item) => item.id === selectedSystemId);
    if (!system || !conditionList) return;
    const filtered = matchingConditions(system, catalogSearch?.value || "");
    conditionCount.textContent = `${filtered.length}`;
    resultCount.textContent = `${filtered.length} penyakit · ${systems.length} sistem`;
    if (!filtered.length) {
      conditionList.innerHTML = '<div class="catalog-empty-mini">Tidak ada penyakit yang cocok pada sistem ini. Coba sistem lain atau ubah pencarian.</div>';
      selectedConditionName = "";
      selectedCondition.innerHTML = '<span class="drug-eyebrow">TIDAK ADA HASIL</span><h3>Belum ditemukan</h3><p>Coba kata kunci yang lebih umum.</p>';
      medicationList.innerHTML = "";
      medicationProfile.innerHTML = '<div class="catalog-empty-state"><span>🔎</span><strong>Belum ada hasil</strong><p>Ganti kata kunci atau pilih sistem lain.</p></div>';
      return;
    }
    if (!filtered.some((item) => item.condition === selectedConditionName)) {
      const preferred = filtered.find((item) => normalize(item.condition) === "dm") || filtered[0];
      selectedConditionName = preferred.condition;
      selectedMedicationName = "";
    }
    conditionList.innerHTML = filtered.map((item) => `<button type="button" class="catalog-condition-item ${item.condition === selectedConditionName ? "active" : ""}" data-condition="${esc(item.condition)}"><span>${esc(item.condition)}</span><small>${(item.medications || []).length} obat</small></button>`).join("");
    renderSelectedCondition();
  }

  function renderSelectedCondition() {
    const system = systems.find((item) => item.id === selectedSystemId);
    const item = (system?.conditions || []).find((condition) => condition.condition === selectedConditionName);
    if (!item) return;
    selectedCondition.innerHTML = `<span class="drug-eyebrow">${esc(system.icon || "🩺")} ${esc(system.name)}</span><h3>${esc(item.condition)}</h3><p>Obat yang tercantum pada indeks untuk kondisi ini.</p>`;
    const meds = item.medications || [];
    if (!meds.length) {
      medicationList.innerHTML = '<p class="catalog-empty-mini">Belum ada nama obat pada indeks untuk kondisi ini.</p>';
      medicationProfile.innerHTML = '<div class="catalog-empty-state"><span>📚</span><strong>Belum ada profil obat</strong><p>Daftar obat untuk kondisi ini belum tersedia.</p></div>';
      return;
    }
    medicationList.innerHTML = `<div class="catalog-medication-head"><strong>Pilih obat</strong><span>${meds.length} nama</span></div><div class="catalog-medication-chips">${meds.map((med) => `<button type="button" class="catalog-medication-chip ${med === selectedMedicationName ? "active" : ""}" data-medication="${esc(med)}">${esc(med)}${findProfile(med) ? '<small>Profil tersedia</small>' : ""}</button>`).join("")}</div>`;
    if (!meds.includes(selectedMedicationName)) selectedMedicationName = "";
    if (selectedMedicationName) renderMedicationProfile(selectedMedicationName, item.condition);
    else medicationProfile.innerHTML = '<div class="catalog-empty-state"><span>💊</span><strong>Pilih nama obat</strong><p>Profil, keamanan populasi khusus, farmakokinetik, dan format resep akan muncul jika tersedia.</p></div>';
  }

  function statusCard(title, text) {
    return `<article class="drug-detail"><h4>${esc(title)}</h4><p>${esc(text || "Belum ada ringkasan khusus pada profil ini.")}</p></article>`;
  }
  function populationCard(title, data) {
    const status = typeof data === "string" ? data : data?.status;
    const note = typeof data === "object" ? data?.note : "";
    return `<article class="population-card"><h4>${esc(title)}</h4><p>${esc(status || "Belum ada informasi yang cukup pada profil ini.")}</p>${note ? `<details><summary>Catatan tambahan</summary><p>${esc(note)}</p></details>` : ""}</article>`;
  }
  function bindCatalogTerms() {
    const run = () => {
      if (!window.DocumedsInlineTerms || !medicationProfile) return;
      delete medicationProfile.dataset.inlineTermsReady;
      window.DocumedsInlineTerms.bind(medicationProfile);
    };
    const ready = window.DocumedsInlineTerms?.ready;
    if (ready && typeof ready.then === 'function') ready.then(run);
    else run();
  }
  function buildPrescriptionTemplate(profile) {
    const name = profile.generic || profile.name || "Nama generik";
    return `R/ ${name} [kekuatan] [bentuk sediaan] No. [jumlah]\nS [frekuensi] dd [dosis tiap kali pakai] [a.c. / p.c. / aturan lain]`;
  }
  function renderMedicationProfile(medication, conditionName) {
    const profile = findProfile(medication);
    if (!profile) {
      medicationProfile.innerHTML = `<article class="drug-profile-card"><div class="drug-profile-head"><div><span class="drug-eyebrow">INDEKS OBAT</span><h3>${esc(medication)}</h3><p>Tercantum pada daftar obat untuk ${esc(conditionName)}.</p></div><span class="profile-status pending">Detail belum tersedia</span></div><div class="profile-pending-message"><strong>Profil lengkap belum dikurasi.</strong><p>Nama obat ini sudah tercatat pada indeks sistem organ, tetapi dosis, efek samping, keamanan kehamilan/menyusui/anak, farmakokinetik, dan contoh resep belum tersedia sebagai profil terverifikasi. Jangan gunakan indeks nama obat sebagai instruksi terapi.</p></div><a class="profile-more-link" href="#prescription-format">Lihat pola penulisan resep ↓</a></article>`;
      bindCatalogTerms();
      return;
    }
    const sources = (profile.sources || []).filter((source) => /^https?:\/\//i.test(source.url || "")).map((source) => `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title || "Sumber rujukan")}</a>`).join("");
    const adme = profile.pharmacokinetics || {};
    const template = buildPrescriptionTemplate(profile);
    const related = (profile.topics || []).map((topic) => topic.replace(/[-_]/g, " ")).join(" · ") || conditionName;
    medicationProfile.innerHTML = `
      <article class="drug-profile-card">
        <div class="drug-profile-head"><div><span class="drug-eyebrow">PROFIL OBAT TERKURASI</span><h3>${esc(profile.name)}</h3><p>${esc(profile.generic || "")} · ${esc(profile.class || "")}</p></div><span class="profile-status ready">Profil tersedia</span></div>
        <div class="drug-profile-quick"><span>Rute: <b>${esc(profile.route || "Lihat label")}</b></span><span>Topik: <b>${esc(related)}</b></span></div>
        <div class="drug-profile-info-grid">
          ${statusCard("Indikasi", profile.indications || conditionName)}
          ${statusCard("Mekanisme kerja", profile.mechanism)}
          ${statusCard("Dosis belajar · dewasa", profile.adultDose)}
          ${statusCard("Rute pemberian", profile.route)}
          ${statusCard("Efek samping penting", profile.adverseEffects || profile.cautions)}
          ${statusCard("Kontraindikasi", profile.contra)}
          ${statusCard("Peringatan", profile.cautions)}
          ${statusCard("Monitoring", profile.monitor)}
        </div>
        <details class="drug-more-profile" open><summary>Farmakokinetik · ADME</summary><div class="drug-detail-grid adme-grid">${statusCard("Absorpsi", adme.absorption)}${statusCard("Distribusi", adme.distribution)}${statusCard("Metabolisme", adme.metabolism)}${statusCard("Ekskresi", adme.excretion)}</div></details>
        <details class="drug-more-profile"><summary>Keamanan pada populasi khusus</summary><div class="population-grid">${populationCard("🤰 Kehamilan", profile.pregnancy)}${populationCard("🤱 Menyusui", profile.lactation)}${populationCard("🧒 Anak", profile.pediatric || profile.pediatricDose)}${statusCard("Ginjal", profile.renal)}${statusCard("Hati", profile.hepatic)}</div></details>
        <details class="drug-more-profile"><summary>Contoh format penulisan resep</summary><pre class="profile-rx-template" id="profileRxTemplate">${esc(template)}</pre><button type="button" class="calc-button copy-profile-rx" data-copy-profile="profileRxTemplate">Salin format</button><p class="profile-template-note">Isi kekuatan, bentuk, jumlah, dosis, frekuensi, dan aturan pakai sesuai indikasi serta pasien. Ini pola penulisan, bukan regimen siap pakai.</p></details>
        <div class="drug-source-list">${sources || '<span class="profile-template-note">Sumber profil belum ditautkan.</span>'}</div>
      </article>`;
    bindCatalogTerms();
  }

  function renderCatalog() {
    renderSystemTabs();
    renderConditionList();
  }

  systemTabs?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-system]");
    if (!button) return;
    selectedSystemId = button.dataset.system;
    selectedConditionName = "";
    selectedMedicationName = "";
    renderCatalog();
  });
  conditionList?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-condition]");
    if (!button) return;
    selectedConditionName = button.dataset.condition;
    selectedMedicationName = "";
    renderConditionList();
  });
  medicationList?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-medication]");
    if (!button) return;
    selectedMedicationName = button.dataset.medication;
    renderSelectedCondition();
  });
  catalogSearch?.addEventListener("input", () => {
    const query = catalogSearch.value;
    const current = systems.find((system) => system.id === selectedSystemId);
    if (query && current && !matchingConditions(current, query).length) {
      const firstMatch = systems.find((system) => matchingConditions(system, query).length);
      if (firstMatch) { selectedSystemId = firstMatch.id; selectedConditionName = ""; selectedMedicationName = ""; }
    }
    renderCatalog();
  });

  document.addEventListener("click", async (event) => {
    const copyButton = event.target.closest("[data-copy-profile]");
    if (!copyButton) return;
    const target = document.getElementById(copyButton.dataset.copyProfile);
    if (!target) return;
    const text = target.textContent || "";
    try {
      await navigator.clipboard.writeText(text);
      const old = copyButton.textContent;
      copyButton.textContent = "Tersalin ✓";
      window.setTimeout(() => { copyButton.textContent = old; }, 1300);
    } catch (_) {
      copyButton.textContent = "Pilih teks lalu salin";
    }
  });

  Promise.all([
    fetch("../data/clinical-drug-index.json", { cache: "no-cache" }).then((response) => { if (!response.ok) throw new Error("Indeks obat belum tersedia."); return response.json(); }),
    fetch("../data/endocrine-drugs.json", { cache: "no-cache" }).then((response) => { if (!response.ok) throw new Error("Profil obat belum tersedia."); return response.json(); })
  ]).then(([indexData, profileData]) => {
    systems = indexData.systems || [];
    profiles = profileData.drugs || [];
    if (!systems.some((system) => system.id === selectedSystemId)) selectedSystemId = systems[0]?.id || "";
    renderCatalog();
  }).catch((error) => {
    if (resultCount) resultCount.textContent = error.message;
    if (conditionList) conditionList.innerHTML = `<div class="catalog-empty-mini">${esc(error.message)}</div>`;
  });
})();
