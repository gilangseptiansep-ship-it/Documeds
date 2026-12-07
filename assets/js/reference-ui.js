/* Interactions for the reference-inspired DocuMeds topbar. */
(() => {
  'use strict';
  const search = document.getElementById('globalSearch');
  const results = document.getElementById('globalSearchResults');
  const noticeToggle = document.getElementById('notificationToggle');
  const noticePanel = document.getElementById('notificationPanel');
  const profileName = document.getElementById('topProfileName');

  function updateTopDate() {
    const date = document.getElementById('referenceDateDisplay');
    const clock = document.getElementById('liveClock');
    const now = new Date();
    if (date) date.textContent = now.toLocaleDateString('id-ID', {weekday:'long', day:'numeric', month:'long', year:'numeric'});
    if (clock) clock.textContent = now.toLocaleTimeString('id-ID', {hour:'2-digit', minute:'2-digit', second:'2-digit'});
  }
  updateTopDate();
  window.setInterval(updateTopDate, 1000);
  window.DocumedsProfileSync?.refresh();

  function setProfileName(name) {
    if (window.DocumedsProfileSync) window.DocumedsProfileSync.refresh(name);
    else if (profileName && name) profileName.textContent = name;
  }
  try {
    const raw = localStorage.getItem('documeds.v1.name');
    const saved = raw ? JSON.parse(raw) : null;
    if (typeof saved === 'string' && saved.trim()) setProfileName(saved.trim());
  } catch (_) {}
  document.addEventListener('documeds:namechange', event => setProfileName(event.detail && event.detail.name));
  window.addEventListener('storage', event => {
    if (event.key === 'documeds.v1.name' || event.key === null) {
      try { const raw = localStorage.getItem('documeds.v1.name'); const value = raw ? JSON.parse(raw) : null; setProfileName(typeof value === 'string' && value.trim() ? value.trim() : 'Future Doctor'); } catch (_) {}
    }
  });

  if (noticeToggle && noticePanel) {
    noticeToggle.addEventListener('click', () => {
      const open = noticePanel.hidden;
      noticePanel.hidden = !open;
      noticeToggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', event => {
      if (!event.target.closest('.reference-notification-wrap')) {
        noticePanel.hidden = true;
        noticeToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }


  function goToResult(item) {
    if (item.type === 'page') {
      const button = document.querySelector(`[data-page="${CSS.escape(item.page)}"]${item.mode ? `[data-library-mode="${CSS.escape(item.mode)}"]` : ''}`);
      if (button) button.click();
    } else if (item.type === 'heading') {
      const section = item.el.closest('.page');
      if (section && !section.classList.contains('active')) {
        const page = section.id.replace(/^page-/, '');
        const button = document.querySelector(`[data-page="${CSS.escape(page)}"]`);
        if (button) button.click();
        window.setTimeout(() => item.el.scrollIntoView({behavior:'smooth', block:'center'}), 120);
      } else item.el.scrollIntoView({behavior:'smooth', block:'center'});
    } else if (item.type === 'link') window.location.href = item.href;
    if (results) results.hidden = true;
    if (search) search.value = '';
  }

  function performSearch(query) {
    if (!results) return;
    const q = query.trim().toLocaleLowerCase('id-ID');
    results.replaceChildren();
    if (!q) { results.hidden = true; return; }
    const items = [];
    document.querySelectorAll('#sidebar [data-page]').forEach(el => {
      const label = el.textContent.replace(/\s+/g, ' ').trim();
      if (label.toLocaleLowerCase('id-ID').includes(q)) items.push({type:'page', page:el.dataset.page, mode:el.dataset.libraryMode || '', label, detail:'Menu DocuMeds'});
    });
    document.querySelectorAll('.page.active h1,.page.active h2,.page.active h3,.page.active .topic-title-link').forEach(el => {
      const label = el.textContent.replace(/[↗→]/g,'').replace(/\s+/g,' ').trim();
      if (label && label.toLocaleLowerCase('id-ID').includes(q)) items.push({type:'heading',el,label,detail:'Bagian pada halaman ini'});
    });
    const unique = [];
    const seen = new Set();
    items.forEach(item => { const key = item.type + '|' + item.label; if (!seen.has(key)) { seen.add(key); unique.push(item); } });
    unique.slice(0,10).forEach(item => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'search-result';
      const text = document.createElement('span'); text.textContent = item.label;
      const small = document.createElement('small'); small.textContent = item.detail;
      text.appendChild(small); button.appendChild(text);
      button.addEventListener('click', () => goToResult(item));
      results.appendChild(button);
    });
    if (!unique.length) { const empty=document.createElement('div'); empty.className='reference-search-empty'; empty.textContent='Belum ada menu atau judul yang cocok. Coba kata kunci lain.'; results.appendChild(empty); }
    results.hidden = false;
  }
  if (search) {
    search.addEventListener('input', () => performSearch(search.value));
    search.addEventListener('keydown', event => { if (event.key === 'Escape' && results) results.hidden = true; if (event.key === 'Enter' && results && !results.hidden) { const first=results.querySelector('button'); if(first) first.click(); } });
    document.addEventListener('click', event => { if (!event.target.closest('.reference-search-wrap') && results) results.hidden = true; });
    document.addEventListener('keydown', event => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search.focus(); } });
  }
})();
