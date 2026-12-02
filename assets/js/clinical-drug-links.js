(() => {
  "use strict";
  const blocks = [...document.querySelectorAll("[data-drug-topic]")];
  if (!blocks.length) return;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const base = "../../";
  fetch(base+"data/endocrine-drugs.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error("Katalog obat belum tersedia.");return r.json();}).then(data=>{
    for(const block of blocks){
      const topic=block.dataset.drugTopic;
      const matched=(data.drugs||[]).filter(d=>(d.topics||[]).includes(topic)||(d.topics||[]).includes("all"));
      const shown=matched.slice(0,5);
      block.innerHTML=`<div class="related-drug-head"><div><span class="related-drug-kicker">DOKI PHARMACOLOGY</span><h2>💊 Obat & dosis terkait topik ini</h2><p>Ringkasan untuk belajar. Buka Drug & Dose Lab untuk kontraindikasi, keamanan kehamilan/menyusui, penyesuaian ginjal-hati, dan sumber resmi.</p></div><a class="related-drug-open" href="${base}pages/drug-dose-lab.html?topic=${encodeURIComponent(topic)}">Buka Drug Lab ↗</a></div>`+
      (shown.length?`<div class="related-drug-grid">${shown.map(d=>`<article class="related-drug-card"><strong>${esc(d.name)}</strong><span>${esc(d.class||"")} · ${esc(d.route||"")}</span><p>${esc(d.adultDose||"Dosis perlu dicek pada label.")}</p></article>`).join("")}</div>`:`<p class="related-drug-empty">Obat spesifik topik ini sedang disusun dan diverifikasi.</p>`);
    }
  }).catch(()=>blocks.forEach(b=>b.innerHTML='<p class="related-drug-empty">Katalog obat belum dapat dimuat. Buka DOKI Drug & Dose Lab untuk referensi farmakologi.</p>'));
})();
