(function () {
  "use strict";
  function openTargetFromHash() {
    if (!location.hash) return;
    var id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { id = location.hash.slice(1); }
    var target = document.getElementById(id);
    if (target && target.matches("details.deep-accordion")) target.open = true;
  }
  document.addEventListener("click", function (event) {
    var action = event.target.closest("[data-deep-action]");
    if (action) {
      var panel = action.closest(".layer-panel");
      if (!panel) return;
      var shouldOpen = action.getAttribute("data-deep-action") === "open";
      panel.querySelectorAll("details.deep-accordion").forEach(function (item) { item.open = shouldOpen; });
      return;
    }
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;
    var href = link.getAttribute("href");
    if (!href || href.length < 2) return;
    var targetId;
    try { targetId = decodeURIComponent(href.slice(1)); } catch (_) { targetId = href.slice(1); }
    var target = document.getElementById(targetId);
    if (target && target.matches("details.deep-accordion")) target.open = true;
  });
  window.addEventListener("hashchange", openTargetFromHash);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", openTargetFromHash);
  else openTargetFromHash();
})();
