(() => {
  'use strict';
  const catalog = document.getElementById('mindMapCatalog');
  const search = document.getElementById('mindMapSearch');
  const clear = document.getElementById('mindMapSearchClear');
  const empty = document.getElementById('mindMapEmpty');
  if (!catalog) return;
  let maps = [];
  let activeFilter = 'all';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function render() {
    const q = (search?.value || '').trim().toLocaleLowerCase('id-ID');
    const visible = maps.filter(map => (activeFilter === 'all' || map.category === activeFilter) && `${map.title} ${map.subtitle} ${map.subject} ${map.categoryLabel}`.toLocaleLowerCase('id-ID').includes(q));
    catalog.innerHTML = visible.map(map => `<a class="mm-hub-card ${esc(map.accent)}" href="${esc(map.href)}"><span class="mm-hub-card-icon">${esc(map.icon)}</span><span class="mm-hub-card-copy"><small>${esc(map.categoryLabel)} · ${esc(map.subject)}</small><strong>${esc(map.title)}</strong><span>${esc(map.subtitle)}</span><span class="mm-hub-card-meta"><em>${Number(map.branchCount)||0} cabang</em><em>${Number(map.conceptCount)||0} konsep</em></span></span><span class="mm-hub-card-arrow"><i class="fa fa-arrow-right" aria-hidden="true"></i></span></a>`).join('');
    empty.hidden = visible.length > 0;
    clear.hidden = !q;
  }
  document.querySelectorAll('[data-mm-filter]').forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.mmFilter;
    document.querySelectorAll('[data-mm-filter]').forEach(item => { const on = item === button; item.classList.toggle('active', on); item.setAttribute('aria-pressed', String(on)); });
    render();
  }));
  search?.addEventListener('input', render);
  clear?.addEventListener('click', () => { search.value = ''; render(); search.focus(); });
  fetch('../data/doki-mind-maps.json', {cache:'no-cache'}).then(response => { if (!response.ok) throw new Error('Katalog tidak dapat dimuat.'); return response.json(); }).then(data => { maps = Array.isArray(data.maps) ? data.maps.filter(map => map.status === 'ready') : []; render(); }).catch(() => { catalog.innerHTML = '<div class="mm-hub-loading">Katalog mind map belum dapat dimuat. Coba muat ulang halaman, ya.</div>'; });
})();