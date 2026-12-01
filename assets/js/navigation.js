/* DOCUMEDS Smart Back v2
   - Uses browser history for same-origin navigation (preserves the previous page and scroll).
   - Saves a lightweight same-tab fallback in case referrer/history restoration is unavailable.
   - Does not track users externally; this uses sessionStorage only.
*/
(() => {
  "use strict";
  const NAV_KEY = "documeds.nav.lastInternal";
  const RESTORE_KEY = "documeds.nav.restoreScroll";
  const MAX_AGE = 60 * 60 * 1000;
  try { if ("scrollRestoration" in history) history.scrollRestoration = "auto"; } catch (_) {}

  function read(key) {
    try { return JSON.parse(sessionStorage.getItem(key) || "null"); } catch (_) { return null; }
  }
  function saveInternalDestination(anchor) {
    try {
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const target = new URL(anchor.href, location.href);
      if (target.origin !== location.origin) return;
      if (target.pathname === location.pathname && target.search === location.search && target.hash === location.hash) return;
      sessionStorage.setItem(NAV_KEY, JSON.stringify({
        from: location.href,
        fromPath: location.pathname,
        targetPath: target.pathname,
        targetHref: target.href,
        scrollX: window.scrollX,
        scrollY: window.scrollY,
        savedAt: Date.now()
      }));
    } catch (_) {}
  }
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link || link.hasAttribute("data-smart-back")) return;
    saveInternalDestination(link);
  }, true);

  document.addEventListener("click", event => {
    const link = event.target.closest("[data-smart-back]");
    if (!link) return;
    const fallback = link.getAttribute("href") || "../index.html";
    let sameOriginReferrer = false;
    try {
      if (document.referrer && history.length > 1) {
        sameOriginReferrer = new URL(document.referrer).origin === location.origin;
      }
    } catch (_) {}
    if (sameOriginReferrer) {
      event.preventDefault();
      history.back();
      return;
    }

    const saved = read(NAV_KEY);
    const matchesTarget = saved && saved.targetPath === location.pathname && (Date.now() - saved.savedAt) < MAX_AGE;
    if (matchesTarget && saved.from) {
      event.preventDefault();
      try {
        sessionStorage.setItem(RESTORE_KEY, JSON.stringify({url: saved.from, x: saved.scrollX || 0, y: saved.scrollY || 0, savedAt: Date.now()}));
        location.assign(saved.from);
      } catch (_) { location.assign(fallback); }
    }
    // If no trustworthy same-tab return target exists, allow the anchor's sensible fallback.
  });

  window.addEventListener("pageshow", () => {
    // Exact same-tab fallback: if a browser restored/reloaded the source page,
    // re-apply the saved scroll position once. Browser history still handles
    // the URL/hash and page state (including the library section).
    const restore = read(RESTORE_KEY);
    if (restore && (Date.now() - restore.savedAt) <= MAX_AGE) {
      try { sessionStorage.removeItem(RESTORE_KEY); } catch (_) {}
      if (location.href === restore.url) {
        requestAnimationFrame(() => window.scrollTo(restore.x || 0, restore.y || 0));
        return;
      }
    }

    // When history.back() is used, recover the exact source-page scroll even
    // on browsers that do not fully preserve scroll restoration from BFCache.
    const last = read(NAV_KEY);
    if (last && last.from === location.href && (Date.now() - last.savedAt) <= MAX_AGE) {
      try { sessionStorage.removeItem(NAV_KEY); } catch (_) {}
      requestAnimationFrame(() => window.scrollTo(last.scrollX || 0, last.scrollY || 0));
    }
  });
})();
