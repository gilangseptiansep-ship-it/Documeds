/* Shared navigation shell for standalone DocuMeds modules and learning articles. */
(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  if (params.get('embed') === '1' || document.body.dataset.referenceShell === 'off') {
    document.body.classList.add('reference-embed');
    return;
  }

  const path = location.pathname.replace(/\\/g, '/');
  const isPageModule = /\/pages\//.test(path);
  const base = isPageModule ? '../' : '../../';
  const indexUrl = base + 'index.html';
  const currentFile = path.split('/').pop() || '';
  const active = currentFile === 'drug-dose-lab.html' ? 'drug' :
    (currentFile === 'diabetes-learning-map.html' || currentFile === 'mind-map-library.html') ? 'mindmap' :
    currentFile === 'visual-learning.html' ? 'visual' :
    currentFile === 'exam-center.html' ? 'exam' :
    path.includes('/materials/preclinical/') ? 'preclinical' :
    path.includes('/materials/') ? 'clinical' : '';

  const navLink = (href, icon, label, state='', activeWhen='') =>
    `<a class="ref-nav-link ${activeWhen === active ? 'active' : ''}" href="${href}" ${state}>${icon}<span>${label}</span></a>`;
  const sidebar = document.createElement('aside');
  sidebar.className = 'ref-app-sidebar';
  sidebar.id = 'referenceSidebar';
  sidebar.setAttribute('aria-label', 'Navigasi DocuMeds');
  sidebar.innerHTML = `
    <div class="ref-brand-wrap"><a class="ref-brand" href="${indexUrl}#page-home">
      <span class="ref-brand-mark"><i class="fa fa-stethoscope" aria-hidden="true"></i></span>
      <span><span class="ref-brand-name">DOCUMEDS</span><span class="ref-brand-sub">Belajar Medis Lebih Mudah</span></span>
    </a></div>
    <nav class="ref-nav" aria-label="Navigasi utama">
      <section class="ref-nav-group"><p class="ref-nav-label">Learning Space</p><div class="ref-nav-list">
        ${navLink(indexUrl+'#page-home','<i class="fa fa-home"></i>','Beranda')}
        ${navLink(indexUrl+'#page-planner','<i class="fa fa-calendar"></i>','Rencana')}
        ${navLink(indexUrl+'#page-daily','<i class="fa fa-lightbulb-o"></i>','Harian')}
        ${navLink(indexUrl+'#page-recall','<i class="fa fa-clone"></i>','Hafalan')}
        ${navLink(indexUrl+'#page-quiz','<i class="fa fa-trophy"></i>','Latihan')}
        ${navLink(indexUrl+'#page-prescription','<i class="fa fa-pencil-square-o"></i>','Resep')}
        ${navLink(indexUrl+'#page-mynotes','<i class="fa fa-sticky-note-o"></i>','Catatan')}
      </div></section>
      <section class="ref-nav-group"><p class="ref-nav-label">Perpustakaan</p><div class="ref-nav-list">
        ${navLink(indexUrl+'#page-library','<i class="fa fa-book"></i>','Preclinical Library','data-library-mode="preclinical"', 'preclinical')}
        ${navLink(indexUrl+'#page-library','<i class="fa fa-heartbeat"></i>','Clinical Library','data-library-mode="clinical"', 'clinical')}
        ${navLink(base+'pages/drug-dose-lab.html','<i class="fa fa-medkit"></i>','Katalog Obat','', 'drug')}
        ${navLink(base+'pages/mind-map-library.html','<i class="fa fa-sitemap"></i>','Mind Map si DOKI','', 'mindmap')}
        ${navLink(base+'pages/visual-learning.html','<i class="fa fa-picture-o"></i>','Visual Learning','', 'visual')}
      </div></section>
      <section class="ref-nav-group"><p class="ref-nav-label">Ujian</p><div class="ref-nav-list">
        ${navLink(indexUrl+'#page-ukmppd','<i class="fa fa-graduation-cap"></i>','UKMPPD')}
        ${navLink(base+'pages/exam-center.html','<i class="fa fa-list-alt"></i>','Exam Center','', 'exam')}
      </div></section>
    </nav>
    <div class="ref-doki-note"><p>✨ “Semangat, kamu sudah hebat!”</p><small>— DOKI</small></div>`;

  const topbar = document.createElement('header');
  topbar.className = 'ref-app-topbar';
  topbar.innerHTML = `
    <div style="position:relative;display:flex;align-items:center;gap:12px;min-width:0;flex:1">
      <button class="ref-menu-toggle" id="referenceMenuToggle" type="button" aria-label="Buka menu"><i class="fa fa-bars"></i></button>
      <label class="ref-search" for="referenceGlobalSearch" style="position:relative;max-width:360px;flex:1">
        <i class="fa fa-search" aria-hidden="true"></i>
        <input id="referenceGlobalSearch" type="search" placeholder="Cari materi medis..." autocomplete="off">
      </label>
      <div class="ref-search-results" id="referenceSearchResults" hidden></div>
    </div>
    <span class="ref-date" id="referenceDate"></span>
    <div class="ref-notification-wrap"><button class="ref-notification-button" id="refNotificationToggle" type="button" aria-label="Notifikasi" aria-expanded="false"><i class="fa fa-bell-o"></i></button><div class="ref-notification-panel" id="refNotificationPanel" hidden><strong>Notifikasi</strong><p>Belum ada notifikasi baru. Tetap semangat belajar! 🌱</p></div></div>
    <div class="ref-profile"><span class="ref-avatar"><i class="fa fa-user-md"></i></span><span class="ref-profile-name" id="refProfileName" data-documeds-profile-name>Future Doctor</span></div>`;

  document.body.classList.add('reference-shell-enabled');
  document.body.insertBefore(topbar, document.body.firstChild);
  document.body.insertBefore(sidebar, topbar);
  window.DocumedsProfileSync?.refresh();
  const legacyHeader = document.querySelector('body > header:not(.ref-app-topbar)');
  if (legacyHeader) legacyHeader.classList.add('ref-legacy-header');

  const date = document.getElementById('referenceDate');
  const updateDate = () => { if (date) date.textContent = new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}); };
  updateDate();

  // All standalone modules read the same profile value as the dashboard.
  // dashboard.js stores JSON.stringify(name) at documeds.v1.name.
  const profileName = document.getElementById('refProfileName');
  const profileStorageKey = 'documeds.v1.name';
  function readSharedProfileName() {
    if (window.DocumedsProfileSync?.getName) return window.DocumedsProfileSync.getName();
    try {
      const raw = localStorage.getItem(profileStorageKey);
      if (!raw) return 'Future Doctor';
      const parsed = JSON.parse(raw);
      if (typeof parsed === 'string' && parsed.trim()) return parsed.trim();
      if (parsed && typeof parsed === 'object') return String(parsed.displayName || parsed.name || 'Future Doctor').trim();
      return 'Future Doctor';
    } catch (_) { return 'Future Doctor'; }
  }
  function syncProfileName(value) {
    const name = typeof value === 'string' && value.trim() ? value.trim().slice(0, 35) : readSharedProfileName();
    if (profileName) {
      profileName.textContent = name;
      profileName.title = name;
    }
  }
  syncProfileName(readSharedProfileName());
  document.addEventListener('documeds:namechange', event => syncProfileName(event.detail && event.detail.name));
  window.addEventListener('storage', event => {
    if (event.key === profileStorageKey || event.key === null) syncProfileName(readSharedProfileName());
  });
  const notificationToggle = document.getElementById('refNotificationToggle');
  const notificationPanel = document.getElementById('refNotificationPanel');
  notificationToggle?.addEventListener('click', () => {
    const open = notificationPanel.hidden;
    notificationPanel.hidden = !open;
    notificationToggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.ref-notification-wrap') && notificationPanel) {
      notificationPanel.hidden = true;
      notificationToggle?.setAttribute('aria-expanded','false');
    }
  });

  const toggle = document.getElementById('referenceMenuToggle');
  toggle?.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('open');
    document.body.classList.toggle('reference-nav-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  document.addEventListener('click', event => {
    if (window.innerWidth <= 1100 && sidebar.classList.contains('open') && !event.target.closest('#referenceSidebar') && !event.target.closest('#referenceMenuToggle')) {
      sidebar.classList.remove('open');
      document.body.classList.remove('reference-nav-open');
      toggle?.setAttribute('aria-expanded','false');
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sidebar.classList.contains('open')) {
      sidebar.classList.remove('open');
      document.body.classList.remove('reference-nav-open');
      toggle?.setAttribute('aria-expanded','false');
    }
  });

  sidebar.querySelectorAll('[data-library-mode]').forEach(link => link.addEventListener('click', () => {
    try { sessionStorage.setItem('documeds.lastLibraryMode', link.dataset.libraryMode); } catch (_) {}
  }));

  const search = document.getElementById('referenceGlobalSearch');
  const results = document.getElementById('referenceSearchResults');
  function showResults(query) {
    if (!results) return;
    results.replaceChildren();
    const q = query.trim().toLocaleLowerCase('id-ID');
    if (!q) { results.hidden = true; return; }
    const headings = [...document.querySelectorAll('main h1,main h2,main h3,main h4,main .topic-title-link')];
    const matches = headings.filter(h => (h.textContent || '').toLocaleLowerCase('id-ID').includes(q)).slice(0,8);
    matches.forEach(heading => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'ref-search-result';
      button.textContent = (heading.textContent || '').replace(/[↗→]/g,'').trim();
      button.addEventListener('click', () => { heading.scrollIntoView({behavior:'smooth',block:'center'}); results.hidden = true; search.value = ''; });
      results.appendChild(button);
    });
    if (!matches.length) { const empty = document.createElement('div'); empty.className='ref-search-result'; empty.textContent='Belum ada judul yang cocok pada halaman ini.'; results.appendChild(empty); }
    results.hidden = false;
  }
  search?.addEventListener('input', () => showResults(search.value));
  search?.addEventListener('keydown', event => { if (event.key === 'Escape') results.hidden = true; if (event.key === 'Enter' && !results.hidden) results.querySelector('button')?.click(); });
  document.addEventListener('click', event => { if (!event.target.closest('.ref-app-topbar')) results.hidden = true; });
})();
