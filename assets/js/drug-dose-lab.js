(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const fmt = (n, d=2) => Number.isFinite(n) ? new Intl.NumberFormat("id-ID",{maximumFractionDigits:d}).format(n) : "—";

  const doseResult = $("#doseResult");
  $("#calculateDose")?.addEventListener("click", () => {
    const weight = Number($("#doseWeight").value), rate = Number($("#doseRate").value), freq = Number($("#doseFrequency").value || 1);
    const basis = $("#doseBasis").value, unit = $("#doseUnit").value, max = Number($("#doseMax").value), conc = Number($("#doseConcentration").value), concUnit = $("#concentrationUnit").value;
    if (!(weight>0) || !(rate>0) || !(freq>0) || !Number.isFinite(freq)) {doseResult.textContent="Isi berat badan, dosis dari protokol, dan frekuensi dengan angka yang valid.";return;}
    let perDose = basis === "per-day" ? rate*weight/freq : rate*weight;
    let note = "";
    if (max>0 && perDose>max) {perDose=max; note=" Batas maksimum per dosis yang kamu masukkan diterapkan.";}
    const daily = perDose*freq;
    let volText = "";
    if (conc>0) {
      let concBase = conc;
      if (unit === "mcg" && concUnit === "mg") concBase = conc*1000;
      if (unit === "mg" && concUnit === "mcg") concBase = conc/1000;
      if (unit === "unit" && concUnit !== "unit") { volText = " Satuan konsentrasi tidak cocok dengan unit dosis."; }
      else { const vol = perDose/concBase; volText = ` Volume per dosis = ${fmt(vol,3)} mL (berdasarkan konsentrasi yang kamu masukkan).`; }
    }
    doseResult.innerHTML = `<strong>Hasil hitung:</strong><br>Dosis per kali = ${fmt(perDose,3)} ${esc(unit)}.<br>Total per 24 jam = ${fmt(daily,3)} ${esc(unit)}/hari.${volText}<br><small>${note} Pastikan dosis maksimum dan frekuensi memang berasal dari sumber/protokol yang benar.</small>`;
  });

  const girMode = $("#girMode");
  const syncGir = () => {const fromRate=girMode.value==="from-rate";$("#girRateField").hidden=!fromRate;$("#girTargetField").hidden=fromRate;$("#calculateGir").textContent=fromRate?"Hitung GIR":"Hitung laju infus";};
  girMode?.addEventListener("change",syncGir); syncGir?.();
  $("#calculateGir")?.addEventListener("click", () => {
    const wt=Number($("#girWeight").value), pct=Number($("#girConcentration").value);
    if(!(wt>0) || !(pct>0)){ $("#girResult").textContent="Isi berat badan dan konsentrasi dekstrosa."; return; }
    const mgml=pct*10;
    if(girMode.value==="from-rate"){
      const rate=Number($("#girRate").value);if(!(rate>0)){ $("#girResult").textContent="Masukkan laju infus yang valid.";return;}
      const gir=(mgml*rate)/(wt*60);const gph=(pct*rate)/100;
      $("#girResult").innerHTML=`<strong>GIR = ${fmt(gir,2)} mg/kg/menit</strong><br>Glukosa masuk = ${fmt(gph,2)} g/jam.<br><small>Verifikasi konsentrasi, akses IV, kebutuhan cairan, usia, serta target protokol.</small>`;
    }else{
      const target=Number($("#girTarget").value);if(!(target>0)){ $("#girResult").textContent="Masukkan target GIR dari protokol.";return;}
      const rate=(target*wt*60)/mgml;const gph=(pct*rate)/100;
      $("#girResult").innerHTML=`<strong>Laju matematis = ${fmt(rate,2)} mL/jam</strong><br>Glukosa masuk = ${fmt(gph,2)} g/jam.<br><small>Ini perhitungan, bukan rekomendasi GIR atau cairan. Verifikasi target klinis dan batas cairan.</small>`;
    }
  });
  $("#calculateDex")?.addEventListener("click",()=>{
    const pct=Number($("#dexPercent").value),vol=Number($("#dexVolume").value);
    if(!(pct>0)||!(vol>=0)){ $("#dexResult").textContent="Masukkan konsentrasi dan volume yang valid.";return;}
    const grams=pct*vol/100;
    $("#dexResult").innerHTML=`<strong>${fmt(grams,3)} gram glukosa</strong> dalam ${fmt(vol,2)} mL D${pct}.<br><small>Contoh: D10 150 mL = 15 g; rumus gram = (% × mL) ÷ 100.</small>`;
  });

  const topic = new URLSearchParams(location.search).get("topic") || "";
  const search = $("#drugSearch"), system = $("#drugSystem"), population = $("#drugPopulation"), list = $("#drugList"), count=$("#drugCount");
  function showStatus(item){
    if(item==="pregnancy") return "Kehamilan: "+(window.__drugCurrent.pregnancy?.status||"Data belum dimasukkan.");
    if(item==="lactation") return "Menyusui: "+(window.__drugCurrent.lactation?.status||"Data belum dimasukkan.");
    return "Anak: "+(window.__drugCurrent.pediatric?.status||"Data belum dimasukkan.");
  }
  const references = (items=[]) => (items||[]).map(r=>`<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a>`).join("");
  function render(data){
    const q=(search.value||"").trim().toLocaleLowerCase("id-ID"), sys=system.value, pop=population.value;
    let filtered=data.filter(d=>{
      const hay=[d.name,d.generic,d.class,d.mechanism,d.adultDose,d.pediatricDose,d.contra].join(" ").toLocaleLowerCase("id-ID");
      const okQ=!q||hay.includes(q);const okS=sys==="all"||(d.systems||[]).includes(sys);
      const p=pop==="all"||Boolean(d[pop]&&d[pop].status);
      const okTopic=!topic||topic==="all"||(d.topics||[]).includes(topic)||((d.topics||[]).includes("all"));
      return okQ&&okS&&p&&okTopic;
    });
    count.textContent=`${filtered.length} obat/protokol ditemukan · tahap katalog Endokrinologi`;
    if(!filtered.length){list.innerHTML='<div class="drug-no-result">Obat belum ditemukan pada filter ini. Coba kata kunci lain atau ubah filter topik/populasi.</div>';return;}
    list.innerHTML=filtered.map(d=>{
      window.__drugCurrent=d;
      const badges=[];
      if(d.pregnancy?.status) badges.push(`<span class="drug-badge caution">Kehamilan: perlu telaah</span>`);
      if(d.lactation?.status) badges.push(`<span class="drug-badge">Menyusui: lihat detail</span>`);
      if(d.pediatric?.status) badges.push(`<span class="drug-badge">Pediatri: lihat detail</span>`);
      return `<article class="drug-card"><div class="drug-card-head"><div><h3 class="drug-name">${esc(d.name)}</h3><p class="drug-generic">${esc(d.generic||"")}</p><p class="drug-route">Rute: ${esc(d.route||"—")}</p></div><span class="drug-class">${esc(d.class||"")}</span></div><div class="drug-badges">${badges.join("")}</div><p class="drug-mechanism">${esc(d.mechanism||"")}</p><div class="drug-dose-block"><h4>👩‍⚕️ Dewasa — dosis belajar</h4><p>${esc(d.adultDose||"Belum dimasukkan; perlu verifikasi.")}</p></div><div class="drug-dose-block"><h4>🧒 Anak — populasi khusus</h4><p>${esc(d.pediatricDose||d.pediatric?.status||"Dosis anak belum diverifikasi.")}</p></div><div class="drug-detail-grid"><div class="drug-detail"><h4>Kontraindikasi</h4><p>${esc(d.contra||"Tidak dicantumkan; cek label resmi.")}</p></div><div class="drug-detail"><h4>Peringatan penting</h4><p>${esc(d.cautions||"Periksa label produk.")}</p></div><div class="drug-detail"><h4>Kehamilan</h4><p>${esc(d.pregnancy?.status||"Data belum dicantumkan.")} ${esc(d.pregnancy?.note||"")}</p></div><div class="drug-detail"><h4>Menyusui</h4><p>${esc(d.lactation?.status||"Data belum dicantumkan.")} ${esc(d.lactation?.note||"")}</p></div><div class="drug-detail"><h4>Ginjal</h4><p>${esc(d.renal||"Cek label/rujukan.")}</p></div><div class="drug-detail"><h4>Hati</h4><p>${esc(d.hepatic||"Cek label/rujukan.")}</p></div><div class="drug-detail drug-detail-wide"><h4>Monitoring</h4><p>${esc(d.monitor||"Sesuai indikasi dan label.")}</p></div></div><div class="drug-source-list">${references(d.sources)}</div><p class="drug-route">Asal daftar awal: ${esc(d.excelRef||"—")} · ringkasan dosis untuk belajar; periksa label/formularium yang berlaku.</p></article>`;
    }).join("");
  }
  fetch("../data/endocrine-drugs.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error("Katalog obat belum dapat dimuat.");return r.json();}).then(data=>{
    const all=data.drugs||[];render(all);search.addEventListener("input",()=>render(all));system.addEventListener("change",()=>render(all));population.addEventListener("change",()=>render(all));
    if(topic){const title=document.querySelector(".drug-hero h1"); if(title) title.textContent="💊 DOKI Drug & Dose Lab · Materi terkait";}
  }).catch(e=>{count.textContent="Katalog obat gagal dimuat";list.innerHTML=`<div class="drug-no-result">${esc(e.message)} Pastikan halaman dibuka melalui GitHub Pages.</div>`;});
})();
