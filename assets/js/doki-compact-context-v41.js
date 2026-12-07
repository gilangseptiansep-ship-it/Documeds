/* DOCUMEDS v41 — live current-tab and location label for compact material headers. */
(() => {
  'use strict';
  const clean = (s) => (s || '').replace(/\s+/g, ' ').replace(/[📚🧠🔁📖🖼️⚡🔎✨]/g, '').trim();
  const current = document.getElementById('dokiCurrentView');
  if (!current) return;

  function update() {
    const preclinical = document.querySelector('.preclinical-endocrine-layout');
    if (preclinical) {
      const activeTab = document.querySelector('[data-main-tab].active') || document.querySelector('[data-main-tab][aria-selected="true"]');
      const activeUnit = document.querySelector('#unitNav .unit-btn.active, #unitNav [aria-current="true"], #unitNav [aria-current="page"]');
      const tabLabel = clean(activeTab?.textContent) || 'Materi';
      const unitLabel = clean(activeUnit?.textContent);
      current.textContent = unitLabel ? `${tabLabel} · ${unitLabel}` : `Preclinical · ${tabLabel}`;
      current.title = current.textContent;
      return;
    }

    const examTab = document.querySelector('nav.tabs [data-tab].active, nav.tabs [data-tab][aria-selected="true"]');
    if (examTab) {
      current.textContent = clean(examTab.textContent);
      current.title = current.textContent;
      return;
    }
    const visualFilter = document.querySelector('[data-vl-filter][aria-pressed="true"]');
    if (visualFilter) {
      const label = clean(visualFilter.textContent);
      current.textContent = label && label.toLowerCase() !== 'semua' ? `Visual · ${label}` : 'Semua visual';
      current.title = current.textContent;
      return;
    }
    const layerTab = document.querySelector('[data-layer-tab][aria-selected="true"]') || document.querySelector('[data-layer-tab].active');
    if (layerTab) {
      current.textContent = clean(layerTab.textContent) || 'Quick Learn';
      current.title = current.textContent;
    }
  }
  update();
  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-layer-tab], [data-main-tab], [data-tab], [data-vl-filter], #unitNav')) {
      window.setTimeout(update, 40);
      window.setTimeout(update, 180);
    }
  });
  const watch = document.querySelector('.layer-switch, .preclinical-endocrine-layout, nav.tabs, .vl-toolbar');
  if (watch && 'MutationObserver' in window) {
    const observer = new MutationObserver(() => update());
    observer.observe(watch, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:['class','aria-selected','aria-current']});
  }
})();
