(function () {
  "use strict";
  document.querySelectorAll("img[data-local-fallback]").forEach(function (img) {
    img.addEventListener("error", function onRemoteImageError() {
      if (img.dataset.fallbackUsed === "1") return;
      img.dataset.fallbackUsed = "1";
      img.removeEventListener("error", onRemoteImageError);
      var fallback = img.getAttribute("data-local-fallback");
      if (!fallback) return;
      img.src = fallback;
      var container = img.closest("figure, article, .dm-media-figure") || img.parentElement;
      if (container && !container.querySelector(".local-fallback-note")) {
        var note = document.createElement("small");
        note.className = "local-fallback-note";
        note.textContent = "Gambar dari sumber luar tidak termuat. Ditampilkan ilustrasi pengganti lokal orisinal Documeds; tautan sumber dan lisensi asli tetap tersedia.";
        var caption = container.querySelector("figcaption, .doki-source, .endocrine-source-caption");
        (caption || container).appendChild(note);
      }
    });
  });
})();
