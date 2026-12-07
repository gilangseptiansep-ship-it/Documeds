(() => {
  "use strict";
  const BASE = "../../";
  const STORE = "documeds.v1.";
  const todayISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  };
  const readStore = (key, fallback) => {
    try { const value = localStorage.getItem(STORE + key); return value ? JSON.parse(value) : fallback; }
    catch { return fallback; }
  };
  const writeStore = (key, value) => {
    try { localStorage.setItem(STORE + key, JSON.stringify(value)); return true; }
    catch { toast("Browser tidak dapat menyimpan data. Coba periksa pengaturan penyimpanan."); return false; }
  };
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let toastTimer;
  function toast(message){
    const el=$("#toast"); if(!el) return;
    el.textContent=message; el.classList.add("show"); clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>el.classList.remove("show"),2600);
  }
  function recordActivity(){
    const days=readStore("activityDays",[]), day=todayISO();
    if(!days.includes(day)){days.push(day);days.sort();writeStore("activityDays",days);}
  }
  function currentStreak(){
    const days=readStore("activityDays",[]).sort();
    if(!days.length) return 0;
    const set=new Set(days); let date=new Date(todayISO()+"T12:00:00");
    const yesterday=new Date(date); yesterday.setDate(yesterday.getDate()-1);
    const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    if(!set.has(iso(date)) && !set.has(iso(yesterday))) return 0;
    if(!set.has(iso(date))) date=yesterday;
    let count=0;
    while(set.has(iso(date))){count++;date.setDate(date.getDate()-1);}
    return count;
  }
  const params=new URLSearchParams(location.search);
  const requestedUnit=params.get("unit")||"u01";
  const requestedTopic=params.get("topic")||"";
  let currentTopic=requestedTopic;
  let curriculum=[], glossary=[], quizBank=[], recallBank=[];
  let currentUnit="u01", layer=(params.get("layer")||"quick"), currentMainTab=(params.get("tab")||"library"), currentQuiz=[], quizIndex=0, quizScore=0, answered=false;
  let currentRecall=[], recallIndex=0, recallRevealed=false;
  const unitById=id=>curriculum.find(u=>u.id===id);
  const titleForUnit=id=>unitById(id)?.title||id;
  const unitNav=$("#unitNav");

  async function loadData(){
    try{
      const files=["data/endocrine-curriculum.json","data/endocrine-glossary.json","data/endocrine-quiz.json","data/endocrine-recall.json"];
      const data=await Promise.all(files.map(async path=>{
        const response=await fetch(BASE+path,{cache:"no-cache"});
        if(!response.ok) throw new Error(`Gagal memuat ${path}: ${response.status}`);
        return response.json();
      }));
      curriculum=data[0].units; glossary=data[1]; quizBank=data[2]; recallBank=data[3];
      if(!unitById(requestedUnit)) currentUnit=curriculum[0].id; else currentUnit=requestedUnit;
      renderAll();
    }catch(err){
      console.error(err);
      $("#unitContent").innerHTML=`<div class="panel"><h2>Materi belum dapat dimuat 😥</h2><p>${escapeHTML(err.message)}</p><p>Kalau kamu sedang membuka file dengan klik dua kali (alamat dimulai dengan <code>file://</code>), browser dapat memblokir pembacaan data JSON. Buka halaman ini melalui website GitHub Pages atau gunakan server lokal seperti VS Code Live Server.</p><p>Pastikan folder <code>data</code>, <code>assets</code>, dan <code>materials</code> berada pada tingkat yang benar di repository.</p></div>`;
    }
  }

  function renderNav(){
    unitNav.innerHTML=curriculum.map((u,i)=>{
      const done=readStore("completed",[]).includes(`endokrin-${u.id}`);
      return `<button class="unit-btn ${u.id===currentUnit?"active":""}" data-unit="${u.id}"><span class="num">${i+1}</span><span>${escapeHTML(u.title)}</span>${done?"<span aria-label='Selesai'>✓</span>":""}</button>`;
    }).join("");
    $$("[data-unit]",unitNav).forEach(btn=>btn.addEventListener("click",()=>selectUnit(btn.dataset.unit)));
    const done=curriculum.filter(u=>readStore("completed",[]).includes(`endokrin-${u.id}`)).length;
    $("#unitProgressText").textContent=`${done}/${curriculum.length} unit`;
    $("#unitProgressBar").style.width=`${done/curriculum.length*100}%`;
  }
  function syncLearningUrl(){
    try {
      const url = new URL(location.href);
      url.searchParams.set("unit", currentUnit);
      url.searchParams.set("layer", layer);
      url.searchParams.set("tab", currentMainTab);
      if(currentTopic) url.searchParams.set("topic", currentTopic);
      else url.searchParams.delete("topic");
      history.replaceState(history.state, "", url.pathname + url.search + url.hash);
    } catch (error) {
      console.warn("Documeds: URL state tidak dapat disinkronkan", error);
    }
  }
  function selectUnit(id){
    if(!unitById(id)) return;
    if(id !== currentUnit) currentTopic = "";
    currentUnit=id; renderNav(); renderUnit();
    syncLearningUrl();
  }
  function linkGlossaryTerms(root){
    if(!root || !glossary.length) return;
    const blocked=new Set(["endokrin","fisiologi","hormon"]);
    const candidates=glossary
      .filter(g=>g.term && g.term.trim().length>=4 && !blocked.has(g.term.trim().toLocaleLowerCase("id-ID")))
      .map(g=>({term:g.term.trim(),lower:g.term.trim().toLocaleLowerCase("id-ID")}))
      .sort((a,b)=>b.term.length-a.term.length);
    const linked=new Set($$('[data-term]',root).map(b=>(b.dataset.term||"").toLocaleLowerCase("id-ID")));
    const isWord=ch=>!!ch && /[\p{L}\p{N}]/u.test(ch);
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
      acceptNode(node){
        const parent=node.parentElement;
        if(!parent || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if(parent.closest('button,a,script,style,textarea,select,option,.term-link,[contenteditable="true"]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    for(const node of nodes){
      const text=node.nodeValue, lower=text.toLocaleLowerCase("id-ID");
      let cursor=0, changed=false;
      const fragment=document.createDocumentFragment();
      while(cursor<text.length){
        let best=null;
        for(const candidate of candidates){
          if(linked.has(candidate.lower)) continue;
          let at=lower.indexOf(candidate.lower,cursor);
          while(at!==-1){
            const before=at>0?text[at-1]:"";
            const after=text[at+candidate.term.length]||"";
            if((!before || !isWord(before)) && (!after || !isWord(after))) break;
            at=lower.indexOf(candidate.lower,at+1);
          }
          if(at!==-1 && (!best || at<best.at || (at===best.at && candidate.term.length>best.candidate.term.length))) best={at,candidate};
        }
        if(!best) break;
        if(best.at>cursor) fragment.append(document.createTextNode(text.slice(cursor,best.at)));
        const button=document.createElement("button");
        button.type="button"; button.className="term-link"; button.dataset.term=best.candidate.term;
        button.textContent=text.slice(best.at,best.at+best.candidate.term.length);
        button.title=`Buka penjelasan istilah: ${best.candidate.term}`;
        button.setAttribute("aria-label",`Buka glossary: ${best.candidate.term}`);
        fragment.append(button);
        linked.add(best.candidate.lower); cursor=best.at+best.candidate.term.length; changed=true;
      }
      if(changed){ if(cursor<text.length) fragment.append(document.createTextNode(text.slice(cursor))); node.replaceWith(fragment); }
    }
  }
  function renderInlineMedia(unitId, sectionIndex){
    const item = window.DOCUMEDS_ENDOCRINE_MEDIA?.[unitId]?.[sectionIndex];
    if(!item) return "";
    const visuals = (item.visuals||[]).map(v=>{
      const label=escapeHTML(v.label||"VISUAL LEARNING"), title=escapeHTML(v.title||"Visual pendamping"), note=escapeHTML(v.note||""), focus=escapeHTML(v.focus||""), source=escapeHTML(v.source||"Sumber eksternal"), url=escapeHTML(v.url||"#");
      if(v.kind==="image"){
        const src=escapeHTML(v.src||""), alt=escapeHTML(v.alt||v.title||"Gambar pembelajaran"), caption=escapeHTML(v.caption||""), sourceUrl=escapeHTML(v.sourceUrl||"#"), licenseUrl=escapeHTML(v.licenseUrl||"#");
        const contextNote=note?`<p class="dm-image-context">${note}</p>`:"";
        const legend=Array.isArray(v.legend)&&v.legend.length?`<ul class="dm-image-legend">${v.legend.map(entry=>`<li><strong>${escapeHTML(entry.term||"")}</strong><span>${escapeHTML(entry.definition||"")}</span></li>`).join("")}</ul>`:"";
        return `<article class="dm-media-card dm-inline-media-card"><span class="dm-media-label">${label}</span><h4>${title}</h4>${contextNote}<figure class="dm-media-figure"><button class="dm-image-trigger" type="button" data-dm-image-open data-title="${title}"><img data-dm-fallback src="${src}" alt="${alt}" loading="lazy" decoding="async"><span class="dm-zoom-hint">Klik untuk perbesar ⤢</span></button><figcaption>${caption}</figcaption></figure>${legend}${focus?`<div class="dm-visual-explanation"><strong>Yang perlu kamu lihat</strong><p>${focus}</p></div>`:""}<details class="dm-source-note"><summary>Sumber, pembuat & lisensi</summary><p>${source}</p><p><a href="${sourceUrl}" target="_blank" rel="noopener noreferrer">Halaman sumber ↗</a> · <a href="${licenseUrl}" target="_blank" rel="noopener noreferrer">Baca lisensi ↗</a></p></details></article>`;
      }
      if(v.kind==="diagram"){
        const src=escapeHTML(v.src||""), alt=escapeHTML(v.alt||v.title||"Skema konsep"), caption=escapeHTML(v.caption||"");
        const contextNote=note?`<p class="dm-image-context">${note}</p>`:"";
        return `<article class="dm-media-card dm-inline-media-card"><span class="dm-media-label">${label}</span><h4>${title}</h4>${contextNote}<figure class="dm-media-figure"><button class="dm-image-trigger" type="button" data-dm-image-open data-title="${title}"><img src="${src}" alt="${alt}" loading="lazy" decoding="async"><span class="dm-zoom-hint">Klik untuk perbesar ⤢</span></button><figcaption>${caption}</figcaption></figure>${focus?`<div class="dm-visual-explanation"><strong>Fokus belajar</strong><p>${focus}</p></div>`:""}<p class="dm-source-note">${source}</p></article>`;
      }
      return `<article class="dm-media-card dm-inline-media-card"><span class="dm-media-label">${label}</span><h4>${title}</h4><p>${note}</p>${focus?`<div class="dm-visual-explanation"><strong>Yang perlu diamati</strong><p>${focus}</p></div>`:""}<a class="dm-resource-link" href="${url}" target="_blank" rel="noopener noreferrer">Buka visual / viewer asli ↗</a><p class="dm-source-note">${source}</p></article>`;
    }).join("");
    const videos = (item.videos||[]).map(v=>{
      const title=escapeHTML(v.title||"Video pembelajaran"), id=escapeHTML(v.id||""), creator=escapeHTML(v.creator||"Kanal YouTube"), language=escapeHTML(v.language||"Bahasa belum dicantumkan"), note=escapeHTML(v.note||""), source=escapeHTML(v.source||`https://www.youtube.com/watch?v=${v.id||""}`), sourceNote=escapeHTML(v.sourceNote||"");
      return `<article class="dm-curated-video"><div class="dm-curated-video-intro"><span class="dm-media-label">VIDEO PENDAMPING · ${language.toUpperCase()}</span><h4>${title}</h4><p>${note}</p><p class="dm-video-byline">Oleh: <strong>${creator}</strong></p></div><div class="dm-video-embed" data-youtube-id="${id}" data-title="${title}" data-creator="${creator}" data-source-url="${source}"></div><div class="dm-video-source-note">${sourceNote} <a href="${source}" target="_blank" rel="noopener noreferrer">Buka video di YouTube ↗</a></div></article>`;
    }).join("");
    if(!visuals.length && !videos.length) return "";
    const visualGrid = visuals.length
      ? `<div class="dm-media-grid${visuals.length===1?" is-single":""}" data-media-count="${visuals.length}">${visuals}</div>`
      : "";
    const videoGrid = videos.length
      ? `<div class="dm-curated-video-list${videos.length===1?" is-single":""}" data-video-count="${videos.length}">${videos}</div>`
      : "";
    return `<section class="dm-inline-learning-media"><div class="dm-inline-section-title"><span>VISUAL & VIDEO PENDAMPING</span><small>Disusun sesuai subbab yang sedang dipelajari</small></div>${visualGrid}${videoGrid}</section>`;
  }
  function visualKindLabel(item){
    const kinds=new Set((item.visuals||[]).map(v=>v.kind));
    const hasVideo=(item.videos||[]).length>0;
    const labels=[];
    if(kinds.has("image")) labels.push("Foto / gambar");
    if(kinds.has("diagram")) labels.push("Diagram");
    if(kinds.has("reference")) labels.push("Viewer / referensi");
    if(hasVideo) labels.push("Video");
    return labels.join(" · ") || "Visual pendamping";
  }
  function visualIndexMarkup(unit){
    const map=window.DOCUMEDS_ENDOCRINE_MEDIA?.[unit.id]||{};
    const entries=unit.sections.map((section,index)=>({section,index,item:map[String(index)]||map[index]}))
      .filter(entry=>entry.item && (((entry.item.visuals||[]).length)||((entry.item.videos||[]).length)));
    if(!entries.length) return `<div class="empty">Belum ada visual terkurasi untuk unit ini. Materi teks dan referensi utama tetap tersedia.</div>`;
    return `<div class="dm-visual-index-grid">${entries.map(({section,index,item})=>{
      const visuals=item.visuals||[], videos=item.videos||[];
      const thumb=visuals.find(v=>(v.kind==="image"||v.kind==="diagram")&&v.src);
      const thumbHtml=thumb?`<div class="dm-visual-index-thumb"><img src="${escapeHTML(thumb.src)}" alt="${escapeHTML(thumb.alt||thumb.title||section.title)}" loading="lazy" decoding="async"></div>`:`<div class="dm-visual-index-thumb dm-visual-index-placeholder"><span>${videos.length?"▶":"✦"}</span></div>`;
      const names=[...visuals.map(v=>v.title),...videos.map(v=>v.title)].slice(0,5);
      const summary=visuals.map(v=>v.focus||v.note||v.caption||"").find(Boolean)||videos[0]?.note||"Visual pendamping untuk membantu membentuk gambaran sebelum mengingat detail.";
      return `<article class="dm-visual-index-card">${thumbHtml}<div class="dm-visual-index-body"><span class="dm-media-label">${escapeHTML(visualKindLabel(item))}</span><h3>${escapeHTML(section.title)}</h3><p class="dm-visual-index-summary">${escapeHTML(summary)}</p><ul>${names.map(n=>`<li>${escapeHTML(n)}</li>`).join("")}</ul><div class="dm-visual-index-meta"><span>${visuals.length} visual</span><span>${videos.length} video</span></div><button type="button" class="btn primary" data-visual-jump data-visual-unit="${unit.id}" data-visual-section="${index}">Lihat pada subbab ↗</button></div></article>`;
    }).join("")}</div>`;
  }
  function renderVisualIndexes(unit){
    const markup=visualIndexMarkup(unit);
    ["#unitVisualIndexLayer","#unitVisualIndexMain"].forEach(selector=>{
      const target=$(selector);
      if(target) target.innerHTML=markup;
    });
    $$('[data-visual-jump]').forEach(button=>button.addEventListener('click',()=>{
      const targetUnit=button.dataset.visualUnit;
      const sectionIndex=Number(button.dataset.visualSection);
      if(!unitById(targetUnit) || !Number.isInteger(sectionIndex)) return;
      if(currentUnit!==targetUnit) selectUnit(targetUnit);
      setMainTab("library");
      setLayer("deep");
      requestAnimationFrame(()=>{
        const section=document.getElementById(`section-${targetUnit}-${sectionIndex}`);
        if(section){
          section.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
          section.setAttribute('tabindex','-1');
          section.focus({preventScroll:true});
        }
      });
    }));
  }
  function renderUnit(){
    const unit=unitById(currentUnit); if(!unit) return;
    const index=curriculum.indexOf(unit)+1;
    const completed=readStore("completed",[]);
    const unitDone=completed.includes(`endokrin-${unit.id}`);
    const topicDone=currentTopic && completed.includes(currentTopic);
    const sections=unit.sections.map((s,i)=>{
      const img=s.diagram?`<figure class="figure endocrine-schematic"><img loading="lazy" src="../../assets/illustrations/endocrine/${escapeHTML(s.diagram)}" alt="Skema konsep: ${escapeHTML(s.title)}"><figcaption>Skema konsep orisinal Documeds — bukan foto anatomi atau preparat histologi asli.</figcaption></figure>`:"";
      const inlineMedia=renderInlineMedia(unit.id,i);
      const takeaway=s.takeaway?`<div class="section-takeaway"><strong>💚 DOKI ringkas</strong><p>${escapeHTML(s.takeaway)}</p></div>`:"";
      return `<article class="section-card" id="section-${unit.id}-${i}"><h3>${escapeHTML(s.title)}</h3>${takeaway}${s.html}${img}${inlineMedia}</article>`;
    }).join("");
    const objectives=unit.objectives.map(x=>`<li>${escapeHTML(x)}</li>`).join("");
    const quick=unit.quick_points.map(x=>`<div class="quick-point"><span>✓</span><div>${escapeHTML(x)}</div></div>`).join("");
    const references=unit.references||[];
    const memoryHook=unit.memory_hook?`<div class="memory-hook"><strong>🧠 Mnemonic DOKI · ${escapeHTML(unit.memory_title||'Ingat cepat')}</strong><p>${escapeHTML(unit.memory_hook)}</p></div>`:"";
    const referenceCards=references.map(r=>`<div class="resource"><span class="resource-type">${escapeHTML(r.type||'Sumber belajar')}</span><strong>${escapeHTML(r.title)}</strong><p>${escapeHTML(r.note||'')}</p><a href="${escapeHTML(r.url)}" target="_blank" rel="noopener noreferrer">Buka referensi ↗</a></div>`).join("");
    $("#unitContent").innerHTML=`
      <section class="panel">
        <div class="unit-head"><div><div class="meta-row"><span class="pill">PRECLINICAL · UNIT ${String(index).padStart(2,"0")}</span><span class="pill lav">${escapeHTML(unit.level)}</span><span class="pill peach">Quick Learn + Deep Learn</span></div><h2>${escapeHTML(unit.title)}</h2><p>${escapeHTML(unit.subtitle)}</p></div><div class="unit-icon" aria-hidden="true">${unit.icon}</div></div>
        <div class="actions"><button class="action-btn ${unitDone?"active":""}" id="unitComplete">${unitDone?"✓ Unit selesai":"Tandai unit selesai"}</button>${currentTopic?`<button class="action-btn ${topicDone?"active":""}" id="topicComplete">${topicDone?"✓ Topik katalog dipelajari":"Tandai topik ini dipelajari"}</button>`:""}<span class="unit-complete" id="unitSaveStatus">Progress tersimpan di browser ini.</span></div>
      </section>
      <div class="tabs" role="tablist" aria-label="Lapisan pembelajaran"><button class="tab ${layer==="quick"?"active":""}" data-layer="quick" role="tab" aria-selected="${layer==="quick"}">⚡ Quick Learn</button><button class="tab ${layer==="deep"?"active":""}" data-layer="deep" role="tab" aria-selected="${layer==="deep"}">🔎 Deep Learn</button><button class="tab" data-layer="visual" role="tab" aria-selected="false">🖼️ Visual & preparat</button></div>
      <section class="layer" id="layer-quick" ${layer!=="quick"?"hidden":""}>
        <article class="panel"><h2>✨ Inti yang perlu kamu pahami</h2><div class="quick-grid"><div class="quick-intro"><p>${escapeHTML(unit.quick_intro)}</p></div><div class="quick-list">${quick}</div></div><div class="analogy"><strong>Analogi DOKI 💚</strong>${escapeHTML(unit.analogy)}</div>${memoryHook}</article>
        <article class="panel"><h2>🎯 Learning objectives</h2><p>Setelah mempelajari unit ini, kamu diharapkan mampu:</p><ol>${objectives}</ol><div class="actions"><button class="btn primary" data-jump="deep">Lanjut ke Deep Learn →</button><button class="btn" data-jump="quiz">Coba Quiz Unit Ini</button></div></article>
      </section>
      <section class="layer" id="layer-deep" ${layer!=="deep"?"hidden":""}>
        <article class="panel"><h2>📖 Deep Learn — pelajari bertahap</h2><p>Istilah medis tetap ditulis dengan benar. Buka istilah berwarna hijau untuk membaca definisi singkat, lalu gunakan analogi untuk membantu memahami mekanismenya.</p><div class="section-grid">${sections}</div></article>
        <article class="panel"><h2>📚 Referensi utama unit ini</h2><p>Rujukan untuk membaca lebih dalam. Documeds merangkum dengan bahasanya sendiri dan mengarahkanmu ke sumber aslinya.</p><div class="resource-grid">${referenceCards}</div><p class="note-small">Materi diperiksa berdasarkan sumber yang tercantum. Sumber dapat diperbarui; periksa tanggal dan edisi dokumen saat menggunakannya.</p></article>
        <article class="panel"><h2>🧠 Recall cepat unit ini</h2><p>Sudah selesai membaca? Coba panggil kembali konsep utama tanpa melihat catatan.</p><button class="btn primary" data-jump="recall" data-recall-unit="${unit.id}">Mulai Recall Unit Ini →</button></article>
      </section>
      <section class="layer" id="layer-visual" ${layer!=="visual"?"hidden":""}>
        <article class="panel"><h2>🖼️ Visual Learning untuk unit ini</h2><p>Visual utama sudah ditempatkan langsung setelah subbab yang menjelaskannya. Gunakan peta ini untuk melompat ke anatomi, histologi, diagram fisiologi, viewer preparat, atau video yang sesuai.</p><div id="unitVisualIndexLayer"></div><div class="callout info"><strong>Cara mengamati:</strong> mulai dari orientasi dan pembesaran rendah, kenali struktur besar, baru periksa detail. Baca caption dan “Yang perlu kamu lihat”. Label yang diterjemahkan ke Bahasa Indonesia adalah keterangan Documeds; label asli gambar tetap dihormati.</div></article>
      </section>`;
    renderVisualIndexes(unit);
    linkGlossaryTerms($("#unitContent"));
    if(window.DocumedsMedia) window.DocumedsMedia.init($("#unitContent"));
    $$('[data-layer]').forEach(btn=>btn.addEventListener("click",()=>setLayer(btn.dataset.layer)));
    $$('[data-jump]').forEach(btn=>btn.addEventListener("click",()=>{
      const target=btn.dataset.jump;
      if(target==="quiz") {setMainTab("quiz");document.getElementById("quizUnit").value=unit.id;refreshQuizControls();}
      else if(target==="recall") {setMainTab("recall");document.getElementById("recallUnit").value=btn.dataset.recallUnit||unit.id;refreshRecall();}
      else setLayer(target);
    }));
    $$('[data-term]').forEach(btn=>btn.addEventListener('click',()=>openGlossaryTerm(btn.dataset.term)));
    $("#unitComplete")?.addEventListener("click",()=>{
      const key=`endokrin-${unit.id}`; let done=readStore("completed",[]);
      done=done.includes(key)?done.filter(x=>x!==key):[...done,key]; writeStore("completed",done); if(done.includes(key)) recordActivity();
      renderNav(); renderUnit(); toast(done.includes(key)?"Yeay! Unit ini tercatat selesai. 💚":"Status unit diperbarui.");
    });
    $("#topicComplete")?.addEventListener("click",()=>{
      let done=readStore("completed",[]); done=done.includes(currentTopic)?done.filter(x=>x!==currentTopic):[...done,currentTopic]; writeStore("completed",done); if(done.includes(currentTopic))recordActivity();
      renderUnit(); renderNav(); toast(done.includes(currentTopic)?"Topik katalog berhasil ditandai. 💚":"Tanda topik dibatalkan.");
    });
  }
  function setLayer(name){
    layer=name;
    $$("[data-layer]").forEach(btn=>{btn.classList.toggle("active",btn.dataset.layer===name);btn.setAttribute("aria-selected",String(btn.dataset.layer===name));});
    $$(".layer").forEach(section=>section.hidden=section.id!==`layer-${name}`);
    syncLearningUrl();
  }
  function setMainTab(name){
    $$("[data-main-tab]").forEach(btn=>{btn.classList.toggle("active",btn.dataset.mainTab===name);btn.setAttribute("aria-selected",String(btn.dataset.mainTab===name));});
    $$(".main-panel").forEach(panel=>panel.hidden=panel.id!==`main-${name}`);
    syncLearningUrl();
  }
  function resourceForUnit(id){
    const commonHist="https://www.histologyguide.org/galleryview/13-endocrine-glands.html";
    const map={
      u01:[{title:"OpenStax · Overview sistem endokrin",description:"Gambaran anatomi organ endokrin dan homeostasis.",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/17-1-an-overview-of-the-endocrine-system"},{title:"OpenStax · Hormon dan mekanisme kerja",description:"Klasifikasi hormon, reseptor, dan mekanisme sinyal.",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/17-2-hormones"}],
      u02:[{title:"OpenStax · Hipotalamus dan hipofisis",description:"Ilustrasi anatomi, lobus anterior/posterior, dan hormon hipofisis.",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/17-3-the-pituitary-gland-and-hypothalamus"},{title:"Histology Guide · Preparat hipofisis asli",description:"Virtual microscopy: pilih MH 149 Pituitary atau MH 150a Pituitary.",url:commonHist}],
      u03:[{title:"OpenStax · Kelenjar tiroid",description:"Anatomi, histologi folikel, dan fungsi hormon tiroid.",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/17-4-the-thyroid-gland"},{title:"Histology Guide · Preparat tiroid asli",description:"Virtual microscopy: pilih MH 151 Thyroid.",url:commonHist},{title:"NCBI Bookshelf · Sintesis hormon tiroid",description:"Uraian rinci NIS, TPO, tiroglobulin, MIT/DIT, dan pelepasan T3/T4.",url:"https://www.ncbi.nlm.nih.gov/sites/books/NBK285550/"}],
      u04:[{title:"OpenStax · Kelenjar paratiroid",description:"PTH dan regulasi kalsium.",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/17-5-the-parathyroid-glands"},{title:"Histology Guide · Preparat paratiroid asli",description:"Virtual microscopy: pilih MH 154 Parathyroid.",url:commonHist},{title:"NCBI Bookshelf · Fisiologi PTH",description:"Efek PTH pada tulang, ginjal, fosfat, dan vitamin D.",url:"https://www.ncbi.nlm.nih.gov/sites/books/NBK499940/"}],
      u05:[{title:"OpenStax · Kelenjar adrenal",description:"Korteks, medula, zona, dan hormon adrenal.",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/17-6-the-adrenal-glands"},{title:"Histology Guide · Preparat adrenal asli",description:"Virtual microscopy: pilih MH 155a Adrenal Gland atau MHS 216.",url:commonHist},{title:"NCBI Bookshelf · Fisiologi adrenal",description:"Steroidogenesis dan regulasi zona adrenal.",url:"https://www.ncbi.nlm.nih.gov/sites/books/NBK537260/"}],
      u06:[{title:"OpenStax · Pankreas endokrin",description:"Pulau Langerhans, insulin, glukagon, dan homeostasis glukosa.",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/17-9-the-endocrine-pancreas"},{title:"Histology Guide · Preparat pulau pankreas asli",description:"Virtual microscopy: pilih MH 131 Pancreas, MHS 211, MH 133, atau UCSF 295.",url:commonHist},{title:"NCBI Bookshelf · Fisiologi pankreas",description:"Mekanisme sekresi insulin dan fungsi pulau pankreas.",url:"https://www.ncbi.nlm.nih.gov/sites/books/NBK459261/"}],
      u07:[{title:"OpenStax · Hormon gonad dan plasenta",description:"FSH, LH, estrogen, progesteron, testosteron, dan hormon plasenta.",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/17-8-gonadal-and-placental-hormones"}],
      u08:[{title:"OpenStax · Pineal dan melatonin",description:"Peran pineal dan ritme sirkadian.",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/17-7-the-pineal-gland"},{title:"OpenStax · Organ dengan fungsi endokrin sekunder",description:"Jantung, ginjal, saluran cerna, tulang, jaringan adiposa, kulit, dan timus.",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/17-10-organs-with-secondary-endocrine-functions"}],
      u09:[{title:"OpenStax · Perkembangan sistem endokrin",description:"Asal embriologis beberapa kelenjar endokrin.",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/17-11-development-and-aging-of-the-endocrine-system"},{title:"OpenStax · Review sistem endokrin",description:"Ringkasan konsep dari seluruh bab endokrin.",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/17-chapter-review"}]
    };
    return map[id]||[];
  }
  function populateSelectors(){
    const options=curriculum.map(u=>`<option value="${u.id}">${escapeHTML(u.title)}</option>`).join("");
    $("#quizUnit").innerHTML=`<option value="all">Semua unit</option>${options}`;
    $("#recallUnit").innerHTML=`<option value="all">Semua unit</option>${options}`;
    $("#quizUnit").value=currentUnit; $("#recallUnit").value=currentUnit;
    refreshQuizControls(); refreshRecall();
  }
  function refreshQuizControls(){
    const unit=$("#quizUnit").value, difficulty=$("#quizDifficulty").value;
    const sectionSelect=$("#quizSection"), previousSection=sectionSelect.value;
    const units=unit==="all"?curriculum:[unitById(unit)].filter(Boolean);
    const sectionItems=units.flatMap(u=>u.sections.map((s,i)=>({unit:u.id,index:i,label:`${u.title} · ${s.title.replace(/^\d+\.\s*/, '')}`})));
    sectionSelect.innerHTML=`<option value="all">Semua bagian</option>`+sectionItems.map(s=>`<option value="${s.unit}:${s.index}">${escapeHTML(s.label)}</option>`).join("");
    sectionSelect.value=sectionItems.some(x=>`${x.unit}:${x.index}`===previousSection)?previousSection:"all";
    const filtered=filteredQuiz();
    const countSelect=$("#quizCount"), old=countSelect.value;
    const counts=[5,10,20,50];
    countSelect.innerHTML=counts.map(n=>`<option value="${n}" ${n>filtered.length?"disabled":""}>${n} soal</option>`).join("")+`<option value="all">Semua tersedia (${filtered.length})</option>`;
    if(old==="all" || Number(old)>filtered.length || !old) countSelect.value="all"; else countSelect.value=old;
    $("#quizBankCount").textContent=`${filtered.length} soal tersedia untuk pilihan ini.`;
  }
  function filteredQuiz(){
    const unit=$("#quizUnit").value, section=$("#quizSection").value, difficulty=$("#quizDifficulty").value;
    return quizBank.filter(q=>(unit==="all"||q.unit===unit)&&(difficulty==="all"||q.difficulty===difficulty)&&(section==="all"||`${q.unit}:${q.sectionIndex}`===section));
  }
  function startQuiz(){
    const pool=filteredQuiz();
    if(!pool.length){$("#quizArea").innerHTML='<div class="empty">Belum ada soal pada filter tersebut. Pilih bagian lain, ya.</div>';return;}
    const count=$("#quizCount").value==="all"?pool.length:Number($("#quizCount").value);
    currentQuiz=shuffle(pool).slice(0,Math.min(count,pool.length));
    quizIndex=0;quizScore=0;answered=false;
    $("#quizResult").classList.remove("show");
    renderQuizQuestion();
  }
  function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function renderQuizQuestion(){
    const area=$("#quizArea");
    if(quizIndex>=currentQuiz.length){
      const percent=Math.round(quizScore/currentQuiz.length*100);
      area.innerHTML='';const result=$("#quizResult");result.classList.add("show");
      result.innerHTML=`<strong>Skor kamu: ${percent}% (${quizScore}/${currentQuiz.length})</strong><br>${percent>=80?'Mantap! Jelaskan kembali konsepnya tanpa melihat catatan. 🎉':percent>=60?'Sudah ada dasar yang bagus. Ulangi bagian yang belum yakin, ya. 💚':'Tidak apa-apa. Baca pembahasan dan coba lagi ketika siap. DOKI temani kamu. 💜'}<div class="actions"><button class="btn" id="quizRetry">Coba set soal lagi</button><button class="btn primary" id="quizWrong">Review konsep unit</button></div>`;
      const history=readStore("quizHistory",[]); history.push({date:todayISO(),unit:$("#quizUnit").value,section:$("#quizSection").value,score:percent,correct:quizScore,total:currentQuiz.length}); writeStore("quizHistory",history.slice(-100)); recordActivity();
      $("#quizRetry").addEventListener("click",startQuiz); $("#quizWrong").addEventListener("click",()=>{setUnitForReview($("#quizUnit").value);setMainTab("library");setLayer("deep");});
      $("#quizStats").textContent=`Percobaan tersimpan: ${history.length}`;
      return;
    }
    const q=currentQuiz[quizIndex];
    area.innerHTML=`<article class="quiz-card"><div class="quiz-count">SOAL ${quizIndex+1} DARI ${currentQuiz.length} · ${escapeHTML(q.difficulty.toUpperCase())} · ${escapeHTML(titleForUnit(q.unit))} · ${escapeHTML(unitById(q.unit)?.sections[q.sectionIndex]?.title||'')}</div><div class="quiz-stem">${escapeHTML(q.stem)}</div><div class="quiz-options">${q.options.map((o,i)=>`<button class="quiz-option" data-option="${i}">${String.fromCharCode(65+i)}. ${escapeHTML(o.text)}</button>`).join("")}</div><div class="quiz-feedback" id="quizFeedback" aria-live="polite"></div></article>`;
    $$("[data-option]",area).forEach(btn=>btn.addEventListener("click",()=>answerQuestion(Number(btn.dataset.option))));
  }
  function answerQuestion(selected){
    if(answered)return;answered=true;
    const q=currentQuiz[quizIndex]; const options=$$("[data-option]"); const correctIndex=q.options.findIndex(o=>o.correct); const right=selected===correctIndex;
    if(right)quizScore++;
    options.forEach((btn,i)=>{btn.disabled=true;if(q.options[i].correct)btn.classList.add("correct");else if(i===selected)btn.classList.add("wrong");});
    const feedback=$("#quizFeedback");
    feedback.classList.add("show");
    feedback.innerHTML=`<strong>${right?'Betul! 🎉':'Belum tepat—yuk lihat alasannya.'}</strong><p>${right?'Kamu memilih jawaban yang tepat.':`Jawaban yang tepat adalah <strong>${String.fromCharCode(65+correctIndex)}. ${escapeHTML(q.options[correctIndex].text)}</strong>.`}</p>${q.options.map((o,i)=>`<div class="option-rationale"><strong>${String.fromCharCode(65+i)} · ${o.correct?'Jawaban benar':'Pilihan '+(i===selected?'yang kamu pilih':'lainnya')}</strong><br>${escapeHTML(o.explanation)}</div>`).join("")}<div class="actions"><button class="btn primary" id="nextQuestion">${quizIndex===currentQuiz.length-1?'Lihat hasil':'Soal berikutnya →'}</button></div>`;
    $("#nextQuestion").addEventListener("click",()=>{quizIndex++;answered=false;renderQuizQuestion();});
  }
  function setUnitForReview(unit){if(unit!=="all"&&unitById(unit)){selectUnit(unit);}}
  function refreshRecall(){
    const unit=$("#recallUnit").value, filter=$("#recallFilter").value;
    const sectionSelect=$("#recallSection"); const prev=sectionSelect.value;
    const sectionUnits=unit==="all"?curriculum:[unitById(unit)].filter(Boolean);
    const sectionItems=sectionUnits.flatMap(u=>u.sections.map((s,i)=>({value:`${u.id}:${i}`,label:`${u.title} · ${s.title.replace(/^\d+\.\s*/,'')}`})));
    sectionSelect.innerHTML=`<option value="all">Semua bagian</option>`+sectionItems.map(x=>`<option value="${x.value}">${escapeHTML(x.label)}</option>`).join("");
    sectionSelect.value=sectionItems.some(x=>x.value===prev)?prev:"all";
    const section=sectionSelect.value;
    const due=recallBank.filter(c=>{
      if(unit!=="all"&&c.unit!==unit)return false;
      if(section!=="all"&&`${c.unit}:${c.sectionIndex}`!==section)return false;
      const state=readStore("recallReviews",{})[c.id];
      if(filter==="new"&&state)return false;
      if(filter==="due"&&state&&state.due>todayISO())return false;
      return true;
    });
    currentRecall=due;recallIndex=0;recallRevealed=false;
    $("#recallAvailable").textContent=`${due.length} kartu pada pilihan ini.`;
    renderRecallCard();
  }
  function renderRecallCard(){
    const box=$("#recallCard");
    if(!currentRecall.length){box.innerHTML='<div class="empty">Belum ada kartu yang sesuai filter. Coba pilih “Semua kartu”, ya.</div>';$("#recallControls").hidden=true;return;}
    $("#recallControls").hidden=false;
    const card=currentRecall[recallIndex%currentRecall.length];
    box.innerHTML=`<div class="recall-card"><div class="label">${recallRevealed?'JAWABAN':'COBA INGAT TANPA MELIHAT'}</div><div class="front">${escapeHTML(card.front)}</div>${recallRevealed?`<div class="back">${escapeHTML(card.back)}</div>`:'<div class="note-small">Pikirkan jawabanmu dulu, lalu buka pembahasannya.</div>'}</div>`;
    $("#recallCounter").textContent=`Kartu ${recallIndex+1} dari ${currentRecall.length} · ${titleForUnit(card.unit)}`;
    $("#revealRecall").textContent=recallRevealed?"Jawaban terlihat":"Tampilkan jawaban";
    $("#revealRecall").disabled=recallRevealed;
    $$("[data-rating]").forEach(b=>b.disabled=!recallRevealed);
  }
  function rateRecall(rating){
    if(!currentRecall.length||!recallRevealed)return;
    const card=currentRecall[recallIndex%currentRecall.length];
    const days={again:0,hard:1,good:3,easy:7}[rating];
    const due=new Date(todayISO()+"T12:00:00");due.setDate(due.getDate()+days);
    const iso=`${due.getFullYear()}-${String(due.getMonth()+1).padStart(2,"0")}-${String(due.getDate()).padStart(2,"0")}`;
    const records=readStore("recallReviews",{});records[card.id]={rating,due:iso,lastReviewed:todayISO()};writeStore("recallReviews",records);recordActivity();
    recallIndex++;recallRevealed=false;renderRecallCard();
  }
  function openGlossaryTerm(termKey){
    const aliases={"sel-target":"sel target","calcium-sensing-receptor":"CaSR","hipofisis-anterior":"adenohipofisis","hipofisis-posterior":"neurohipofisis"};
    const raw=(aliases[termKey]||termKey).toLocaleLowerCase("id-ID").trim();
    const target=raw.replace(/-/g," ");
    const found=glossary.find(g=>{
      const name=g.term.toLocaleLowerCase("id-ID").trim();
      const unwrapped=name.replace(/[()]/g,"").replace(/\s+/g," ");
      return name===raw || unwrapped===raw || name===target || unwrapped===target;
    });
    if(!found){toast('Istilah belum ada di glossary. Nanti kita tambahkan, ya.');return;}
    $("#glossarySearch").value=found.term;renderGlossary();setMainTab("glossary");$("#glossarySearch").focus();
  }
  function renderGlossary(){
    const query=$("#glossarySearch").value.trim().toLocaleLowerCase("id-ID");
    const list=glossary.filter(g=>`${g.term} ${g.definition} ${g.simple}`.toLocaleLowerCase("id-ID").includes(query));
    $("#glossaryCount").textContent=`${list.length} istilah`;
    $("#glossaryList").innerHTML=list.map(g=>`<article class="gloss-item"><strong>${escapeHTML(g.term)}</strong><p>${escapeHTML(g.definition)}</p><div class="simple"><strong>Bahasa gampangnya:</strong> ${escapeHTML(g.simple)}</div></article>`).join("")||'<div class="empty">Istilah belum ditemukan. Coba kata kunci lain.</div>';
  }
  function bindPage(){
    $$("[data-main-tab]").forEach(btn=>btn.addEventListener("click",()=>setMainTab(btn.dataset.mainTab)));
    $("#quizUnit").addEventListener("change",()=>refreshQuizControls());
    $("#quizDifficulty").addEventListener("change",()=>refreshQuizControls());
    $("#quizSection").addEventListener("change",()=>refreshQuizControls());
    $("#startQuiz").addEventListener("click",startQuiz);
    $("#recallUnit").addEventListener("change",refreshRecall);
    $("#recallSection").addEventListener("change",refreshRecall);
    $("#recallFilter").addEventListener("change",refreshRecall);
    $("#revealRecall").addEventListener("click",()=>{recallRevealed=true;renderRecallCard();});
    $$("[data-rating]").forEach(b=>b.addEventListener("click",()=>rateRecall(b.dataset.rating)));
    $("#nextRecall").addEventListener("click",()=>{recallIndex++;recallRevealed=false;renderRecallCard();});
    $("#glossarySearch").addEventListener("input",renderGlossary);
    $("#showAllGlossary").addEventListener("click",()=>{$("#glossarySearch").value="";renderGlossary();setMainTab("glossary");});
    const streak=currentStreak();$("#streakValue").textContent=`${streak} hari`;
    const now=new Date();$("#liveTime").textContent=now.toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"});$("#liveDate").textContent=now.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  }
  function renderAll(){
    renderNav();populateSelectors();renderUnit();renderGlossary();bindPage();
    setMainTab(["library","quiz","recall","glossary","visual"].includes(currentMainTab)?currentMainTab:"library");
    setLayer(["quick","deep","visual"].includes(layer)?layer:"quick");
    syncLearningUrl();
  }
  document.addEventListener("DOMContentLoaded",loadData);
})();
