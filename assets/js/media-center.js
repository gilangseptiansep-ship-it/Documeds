/* DOCUMEDS Visual Learning components v1. No framework required. */
(() => {
  "use strict";
  const YT_ID = /^[A-Za-z0-9_-]{11}$/;
  function getYouTubeId(raw) {
    if (!raw) return null;
    const value = raw.trim();
    if (YT_ID.test(value)) return value;
    try {
      const url = new URL(value);
      const host = url.hostname.toLowerCase().replace(/^www\./, "");
      let id = null;
      if (host === "youtu.be") id = url.pathname.split("/").filter(Boolean)[0] || null;
      else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
        id = url.searchParams.get("v");
        if (!id) {
          const parts = url.pathname.split("/").filter(Boolean);
          if (["embed", "shorts", "live"].includes(parts[0])) id = parts[1] || null;
        }
      }
      return id && YT_ID.test(id) ? id : null;
    } catch (_) { return null; }
  }
  function ensureLightbox() {
    let dialog = document.getElementById("dmImageLightbox");
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.className = "dm-lightbox";
    dialog.id = "dmImageLightbox";
    dialog.innerHTML = `<div class="dm-lightbox-bar"><strong id="dmLightboxTitle">Visual Learning</strong><button type="button" class="dm-lightbox-close" id="dmLightboxClose">Tutup ✕</button></div><img id="dmLightboxImage" alt=""><p class="dm-lightbox-caption" id="dmLightboxCaption"></p>`;
    document.body.appendChild(dialog);
    dialog.querySelector("#dmLightboxClose").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
    return dialog;
  }
  function openImage(button) {
    const figure = button.closest("figure");
    const image = button.querySelector("img") || (figure && figure.querySelector("img"));
    if (!image || !image.currentSrc && !image.src) return;
    const dialog = ensureLightbox();
    const large = button.dataset.full || image.dataset.full || image.currentSrc || image.src;
    const title = button.dataset.title || image.alt || "Gambar pembelajaran";
    const caption = figure?.querySelector("figcaption")?.textContent?.trim() || title;
    dialog.querySelector("#dmLightboxImage").src = large;
    dialog.querySelector("#dmLightboxImage").alt = image.alt || title;
    dialog.querySelector("#dmLightboxTitle").textContent = title;
    dialog.querySelector("#dmLightboxCaption").textContent = caption;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "open");
  }
  function createVideoEmbed(container, id) {
    const title = container.dataset.title || "Video pembelajaran Documeds";
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`;
    iframe.title = title;
    iframe.loading = "lazy";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    const stage = container.querySelector(".dm-video-stage") || container;
    stage.replaceChildren(iframe);
    const credit = container.querySelector(".dm-video-credit");
    if (credit) credit.hidden = false;
  }
  function initVideoContainers(root=document) {
    const selector = ".dm-video-embed[data-youtube-url], .dm-video-embed[data-youtube-id]";
    const containers = [...(root.matches && root.matches(selector) ? [root] : []), ...root.querySelectorAll(selector)];
    containers.forEach(container => {
      if (container.dataset.dmReady === "1") return;
      container.dataset.dmReady = "1";
      const id = getYouTubeId(container.dataset.youtubeId || container.dataset.youtubeUrl || "");
      const title = container.dataset.title || "Video pembelajaran";
      const sourceLabel = container.dataset.creator || "Kanal YouTube";
      const sourceUrl = container.dataset.sourceUrl || container.dataset.youtubeUrl || (id ? `https://www.youtube.com/watch?v=${id}` : "");
      const stage = document.createElement("div"); stage.className = "dm-video-stage";
      const credit = document.createElement("div"); credit.className = "dm-video-credit";
      credit.innerHTML = `<span>Video oleh: <strong>${escapeText(sourceLabel)}</strong></span>${sourceUrl ? `<a href="${safeHref(sourceUrl)}" target="_blank" rel="noopener noreferrer">Buka sumber ↗</a>` : "<span>Sumber belum ditambahkan</span>"}`;
      if (!id) {
        stage.innerHTML = `<div class="dm-video-placeholder"><div style="font-size:2rem">▶️</div><strong>Video belum tersedia</strong><span>Tambahkan tautan YouTube yang mengizinkan embed.</span></div>`;
      } else {
        const placeholder = document.createElement("div"); placeholder.className = "dm-video-placeholder";
        placeholder.innerHTML = `<button class="dm-video-play" type="button" aria-label="Putar ${escapeText(title)}">▶</button><strong>${escapeText(title)}</strong><span>Tekan play untuk memuat video YouTube.</span>`;
        placeholder.querySelector("button").addEventListener("click", () => createVideoEmbed(container, id), {once:true});
        stage.appendChild(placeholder);
      }
      container.replaceChildren();
      const head = document.createElement("div"); head.className = "dm-video-head";
      head.innerHTML = `<div><h3>${escapeText(title)}</h3><p>Video eksternal · diputar langsung di halaman Documeds</p></div><span class="dm-source-chip">YouTube Embed</span>`;
      container.append(head, stage, credit);
    });
  }
  function escapeText(value) { return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c])); }
  function safeHref(value) {
    try { const u=new URL(value, location.href); if (u.protocol === "https:" || u.protocol === "http:") return u.href; } catch (_) {}
    return "#";
  }
  function initHotspots(root=document) {
    root.querySelectorAll("[data-dm-hotspot-group]").forEach(group => {
      if (group.dataset.dmReady === "1") return; group.dataset.dmReady="1";
      const detail = root.querySelector(group.dataset.dmDetail || "#dmHotspotDetail");
      const nodes = [...group.querySelectorAll("[data-dm-hotspot]")];
      const activate = node => {
        nodes.forEach(n => { n.setAttribute("aria-pressed", String(n===node)); });
        if (detail) {
          const title=detail.querySelector("strong"), text=detail.querySelector("p");
          if(title) title.textContent=node.dataset.title || "Detail konsep";
          if(text) text.textContent=node.dataset.description || "Penjelasan belum ditambahkan.";
        }
      };
      nodes.forEach(node => {
        node.addEventListener("click",()=>activate(node));
        node.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();activate(node);}});
      });
      if(nodes[0]) activate(nodes[0]);
    });
  }
  function autoWrapFigureImages(root=document) {
    const figures = root.querySelectorAll ? root.querySelectorAll("figure") : [];
    figures.forEach(figure => {
      figure.querySelectorAll("img:not([data-no-zoom])").forEach(img => {
        if (img.closest("a,button,[data-no-zoom]")) return;
        if (img.dataset.dmZoomWrapped === "1") return;
        const source = img.getAttribute("src") || img.currentSrc || "";
        if (!source) return;
        const stage = document.createElement("div");
        stage.className = "doki-diagram-stage";
        const button = document.createElement("button");
        button.type = "button";
        button.className = "doki-diagram-zoom";
        button.dataset.dmImageOpen = "";
        button.dataset.full = source;
        button.dataset.title = img.alt || "Visual pembelajaran DocuMeds";
        button.setAttribute("aria-label", `Perbesar ${img.alt || "visual pembelajaran"}`);
        const hint = document.createElement("span");
        hint.className = "doki-diagram-zoom__hint";
        hint.textContent = "Perbesar ↗";
        const parent = img.parentElement;
        parent.insertBefore(stage, img);
        stage.appendChild(button);
        button.append(img, hint);
        img.dataset.dmZoomWrapped = "1";
      });
    });
  }
  function initImageButtons(root=document) {
    root.querySelectorAll("[data-dm-image-open]").forEach(button=>{
      if(button.dataset.dmReady==="1") return; button.dataset.dmReady="1";
      button.addEventListener("click",()=>openImage(button));
    });
    root.querySelectorAll("img[data-dm-fallback]").forEach(img=>{
      img.addEventListener("error",()=>{
        const wrap=img.closest("figure") || img.parentElement;
        if(wrap && !wrap.querySelector(".dm-unavailable")){
          const box=document.createElement("div");box.className="dm-unavailable";box.textContent="Gambar eksternal sedang tidak dapat dimuat. Gunakan tautan sumber untuk membuka gambar aslinya.";wrap.appendChild(box);
        }
        img.hidden=true;
      },{once:true});
    });
  }
  function initYoutubeDemo() {
    const input=document.getElementById("dmYoutubeDemoUrl"), button=document.getElementById("dmYoutubeDemoLoad"), mount=document.getElementById("dmYoutubeDemoMount"), note=document.getElementById("dmYoutubeDemoNote");
    if(!input||!button||!mount||button.dataset.dmReady==="1") return;
    button.dataset.dmReady="1";
    button.addEventListener("click",()=>{
      const id=getYouTubeId(input.value);
      if(!id){note.textContent="Tautan belum dikenali. Gunakan URL YouTube (youtu.be atau youtube.com/watch?v=...).";note.className="dm-form-note dm-form-error";return;}
      mount.className="dm-video-embed";mount.dataset.youtubeId=id;mount.dataset.title="Video preview Documeds";mount.dataset.creator="Sumber video yang kamu pilih";mount.dataset.sourceUrl=`https://www.youtube.com/watch?v=${id}`;
      initVideoContainers(mount);note.textContent="Video siap dimuat. Tekan tombol play pada player.";note.className="dm-form-note";
    });
  }
  function initDocumedsMedia(root=document) {
    autoWrapFigureImages(root);
    initImageButtons(root); initVideoContainers(root); initHotspots(root); initYoutubeDemo();
  }
  window.DocumedsMedia = { init:initDocumedsMedia, getYouTubeId };
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded",()=>initDocumedsMedia());
  else initDocumedsMedia();
})();
