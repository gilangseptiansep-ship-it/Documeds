/* DOCUMEDS — one shared user name across dashboard and standalone learning modules. */
(() => {
  'use strict';
  const KEY = 'documeds.v1.name';
  const FALLBACK = 'Future Doctor';
  const SELECTORS = ['#topProfileName', '#refProfileName', '#nameDisplay', '[data-documeds-profile-name]'];

  function decode(raw) {
    if (!raw) return '';
    try {
      const value = JSON.parse(raw);
      if (typeof value === 'string') return value.trim();
      if (value && typeof value === 'object') {
        const candidate = value.displayName || value.name || value.fullName || value.userName;
        return typeof candidate === 'string' ? candidate.trim() : '';
      }
    } catch (_) {
      return String(raw).trim();
    }
    return '';
  }

  function getName() {
    try {
      const raw = localStorage.getItem(KEY);
      const saved = decode(raw);
      if (saved) {
        const normalized = saved.slice(0, 35);
        // Keep the dashboard's existing JSON-string storage format canonical.
        if (raw !== JSON.stringify(normalized)) localStorage.setItem(KEY, JSON.stringify(normalized));
        return normalized;
      }
      // Migrate older name-only values once, so dashboard and standalone modules
      // always read the same canonical key rather than showing different defaults.
      for (const legacyKey of ['documeds.profile.name', 'documeds.user.name', 'documeds.username', 'documeds.v1.profile']) {
        const legacy = decode(localStorage.getItem(legacyKey));
        if (legacy) {
          const normalized = legacy.slice(0, 35);
          localStorage.setItem(KEY, JSON.stringify(normalized));
          return normalized;
        }
      }
    } catch (_) {}
    return FALLBACK;
  }

  function refresh(name = getName()) {
    const safeName = (typeof name === 'string' && name.trim() ? name.trim() : getName()).slice(0, 35);
    SELECTORS.forEach(selector => {
      document.querySelectorAll(selector).forEach(node => {
        node.textContent = safeName;
        node.setAttribute('title', safeName);
      });
    });
    return safeName;
  }

  function setName(name) {
    const safeName = String(name || '').trim().slice(0, 35);
    if (!safeName) return getName();
    try { localStorage.setItem(KEY, JSON.stringify(safeName)); } catch (_) {}
    refresh(safeName);
    document.dispatchEvent(new CustomEvent('documeds:namechange', { detail: { name: safeName } }));
    return safeName;
  }

  document.addEventListener('documeds:namechange', event => refresh(event.detail?.name || getName()));
  window.addEventListener('storage', event => {
    if (event.key === KEY || event.key === null || ['documeds.profile.name', 'documeds.user.name', 'documeds.username'].includes(event.key)) refresh();
  });
  window.addEventListener('pageshow', () => refresh());
  window.addEventListener('focus', () => refresh());

  // The dashboard slots exist in the static page; standalone shell slots are
  // inserted by reference-shell.js, which explicitly calls refresh() afterward.

  window.DocumedsProfileSync = { getName, refresh, setName };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => refresh(), { once: true });
  else refresh();
})();
