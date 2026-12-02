(() => {
  "use strict";
  const root = document.querySelector("[data-clinical-glossary]");
  if (!root) return;
  const topic = document.body.dataset.topicId || "";
  const input = root.querySelector(".clinical-glossary-search");
  const list = root.querySelector("[data-clinical-glossary-list]");
  const count = root.querySelector("[data-clinical-glossary-count]");
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const norm = value => String(value || "").toLocaleLowerCase("id-ID").normalize("NFKC");
  async function init(){
    try {
      const response = await fetch("../../data/clinical-glossary.json", {cache:"no-cache"});
      if (!response.ok) throw new Error("Kamus klinis belum dapat dimuat.");
      const glossary = await response.json();
      const relevant = glossary.filter(item => (item.topics || []).includes("all") || (item.topics || []).includes(topic));
      function render(){
        const q = norm(input.value.trim());
        const matches = relevant.filter(item => !q || norm(`${item.term} ${item.definition} ${item.simple}`).includes(q));
        const shown = q ? matches.slice(0,40) : matches.slice(0,8);
        count.textContent = q ? `${matches.length} istilah ditemukan` : `${relevant.length} istilah tersedia · menampilkan 8 istilah awal`;
        list.innerHTML = shown.map(item => `<article class="clinical-glossary-item"><div class="clinical-glossary-term">${esc(item.term)}</div><p>${esc(item.definition)}</p><div class="clinical-glossary-simple"><strong>Bahasa gampangnya:</strong> ${esc(item.simple)}</div></article>`).join("") || `<p class="clinical-glossary-empty">Istilah belum ditemukan. Coba kata kunci lain.</p>`;
      }
      input.addEventListener("input", render);
      render();
    } catch (error) {
      list.innerHTML = `<p class="clinical-glossary-empty">${esc(error.message)} Pastikan website dibuka melalui GitHub Pages, bukan file lokal.</p>`;
    }
  }
  init();
  root.addEventListener("toggle", () => {
    const action = root.querySelector(".glossary-summary-action");
    if (action) action.textContent = root.open ? "Tutup kamus −" : "Buka kamus ＋";
  });
})();
