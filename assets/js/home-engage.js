/* Documeds Home Engagement v2
   - Sambutan sesuai waktu lokal
   - Simpan dan tampilkan materi terakhir yang dibuka
   - Perayaan kecil saat study streak benar-benar bertambah
   Catatan: handler hamburger dan navigasi utama sudah dimiliki dashboard.js.
*/
(function () {
  "use strict";

  var STORAGE_KEY = "documeds.v1.lastMaterial";
  var CARD_ID = "dmContinue";
  var reducedMotion = false;
  try {
    reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (_) {}

  function readLastMaterial() {
    try {
      var value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!value || typeof value.url !== "string" || typeof value.title !== "string") return null;
      var parsed = new URL(value.url, window.location.href);
      if (parsed.origin !== window.location.origin || !/\/materials\//.test(parsed.pathname)) return null;
      return { url: value.url, title: value.title.slice(0, 100) };
    } catch (_) {
      return null;
    }
  }

  function rememberMaterial(anchor) {
    if (!anchor || !anchor.getAttribute) return;
    var href = anchor.getAttribute("href");
    if (!href) return;
    try {
      var parsed = new URL(href, window.location.href);
      if (parsed.origin !== window.location.origin || !/\/materials\//.test(parsed.pathname)) return;
      var title = (anchor.textContent || "Materi terakhir").replace(/[↗→]+/g, "").replace(/\s+/g, " ").trim();
      if (!title) title = "Materi terakhir";
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ url: href, title: title.slice(0, 100), savedAt: Date.now() }));
    } catch (_) {
      // localStorage bisa tidak tersedia; navigasi materi tetap berjalan seperti biasa.
    }
  }

  function renderContinue() {
    var home = document.getElementById("page-home");
    var oldCard = document.getElementById(CARD_ID);
    if (!home || !home.classList.contains("active")) {
      if (oldCard) oldCard.remove();
      return;
    }
    if (oldCard) oldCard.remove();

    var item = readLastMaterial();
    var hero = home.querySelector(".home-feature-grid");
    if (!item || !hero || !hero.parentNode) return;

    var card = document.createElement("section");
    card.id = CARD_ID;
    card.className = "dm-continue card";
    card.setAttribute("aria-label", "Lanjutkan belajar terakhir");

    var icon = document.createElement("span");
    icon.className = "dm-continue-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "▶";

    var copy = document.createElement("div");
    copy.className = "dm-continue-copy";
    var label = document.createElement("small");
    label.textContent = "Lanjutkan belajar terakhirmu";
    var title = document.createElement("strong");
    title.textContent = item.title;
    copy.append(label, title);

    var link = document.createElement("a");
    link.className = "dm-continue-link";
    link.href = item.url;
    link.textContent = "Lanjutkan belajar →";
    link.setAttribute("aria-label", "Lanjutkan materi " + item.title);

    card.append(icon, copy, link);
    hero.insertBefore(card, hero.firstChild);
  }

  function updateGreeting() {
    var line = document.querySelector("#page-home .welcome p");
    if (!line) return;
    var hour = new Date().getHours();
    var message;
    if (hour < 11) message = "Selamat pagi! Yuk mulai dari satu konsep yang paling ingin kamu pahami. ☀️";
    else if (hour < 15) message = "Selamat siang! Sempatkan satu sesi belajar kecil—sedikit tapi rutin. 🌤️";
    else if (hour < 19) message = "Selamat sore! Waktunya mengulang satu materi yang tadi kamu pelajari. 🌇";
    else message = "Selamat malam! Belajar santai saja, satu konsep yang paham sudah berarti. 🌙";
    line.textContent = message;
  }

  function celebrateStreak() {
    if (reducedMotion || !document.body) return;
    var colors = ["#328f83", "#e98979", "#e9bd57", "#b9a7e8", "#9bd9bd"];
    var count = 26;
    for (var i = 0; i < count; i += 1) {
      var piece = document.createElement("span");
      piece.className = "dm-confetti";
      piece.setAttribute("aria-hidden", "true");
      piece.style.left = (Math.random() * 100).toFixed(2) + "vw";
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * .3).toFixed(2) + "s";
      piece.style.animationDuration = (2.1 + Math.random() * .8).toFixed(2) + "s";
      document.body.appendChild(piece);
      window.setTimeout((function (node) {
        return function () { if (node && node.parentNode) node.parentNode.removeChild(node); };
      })(piece), 3400);
    }
  }

  function watchStreak() {
    var streak = document.getElementById("statStreak");
    if (!streak || typeof MutationObserver === "undefined") return;
    var lastValue = parseInt(streak.textContent, 10) || 0;
    var observer = new MutationObserver(function () {
      var nextValue = parseInt(streak.textContent, 10) || 0;
      if (nextValue > lastValue) celebrateStreak();
      lastValue = nextValue;
    });
    observer.observe(streak, { childList: true, characterData: true, subtree: true });
  }

  function onDocumentClick(event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var materialLink = target.closest("a.topic-title-link[href]");
    if (materialLink) rememberMaterial(materialLink);

    // dashboard.js mengubah kelas .active secara sinkron; render setelah handler utamanya selesai.
    if (target.closest('[data-go], [data-page]')) {
      window.setTimeout(renderContinue, 80);
    }
  }

  function boot() {
    updateGreeting();
    renderContinue();
    watchStreak();
    document.addEventListener("click", onDocumentClick, true);
    window.addEventListener("pageshow", renderContinue);
    window.addEventListener("hashchange", renderContinue);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) updateGreeting();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();
