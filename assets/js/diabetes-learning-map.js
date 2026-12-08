(() => {
  'use strict';
  const requestedMap = new URLSearchParams(window.location.search).get('map');
  const DATA_URL = requestedMap === 'glucose-homeostasis' ? '../data/glucose-homeostasis-map.json' : '../data/diabetes-learning-map.json';
  const STORAGE = 'documeds.v1.';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const safeRead = (key, fallback) => {
    try { const value = localStorage.getItem(STORAGE + key); return value ? JSON.parse(value) : fallback; }
    catch (_) { return fallback; }
  };
  const safeWrite = (key, value) => { try { localStorage.setItem(STORAGE + key, JSON.stringify(value)); return true; } catch (_) { return false; } };
  const esc = (value = '') => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const branchColors = {mint:'#10a878',sky:'#0ea5e9',gold:'#b9820e',lavender:'#8c6dd1',coral:'#e36d69',red:'#dc4c4c',teal:'#0d9488'};
  let data = null;
  let allNodes = [];
  let activeNode = null;
  let lastFocus = null;
  let connectorFrame = 0;
  let completedQuizIds = new Set();

  const root = $('#dmMapRoot');
  const grid = $('#dmMapBranchGrid');
  const canvas = $('.dm-map-canvas');
  const connectorSvg = $('#dmMapConnectors');
  const modal = $('#dmMapQuickView');
  const backdrop = $('#dmMapModalBackdrop');
  const modalClose = $('#dmMapModalClose');
  const readFull = $('#dmMapReadFull');
  const saveReview = $('#dmMapSaveReview');
  const markLearned = $('#dmMapMarkLearned');
  const addRecall = $('#dmMapAddRecall');
  const addNote = $('#dmMapAddNote');
  const prevNodeButton = $('#dmMapPrevNode');
  const nextNodeButton = $('#dmMapNextNode');

  function progressStorageKey() { return data?.progressKey || 'diabetesMapProgress'; }
  function quizStorageKey() { return data?.quizKey || 'diabetesMapQuiz'; }
  function recallCardId(nodeId) { return data?.id === 'diabetes-mellitus' ? `dm-map-${nodeId}` : `mind-map-${data?.id || 'map'}-${nodeId}`; }
  function nodeStore() {
    const saved = safeRead(progressStorageKey(), {});
    return {
      explored: Array.isArray(saved.explored) ? saved.explored : [],
      learned: Array.isArray(saved.learned) ? saved.learned : [],
      review: Array.isArray(saved.review) ? saved.review : [],
      fullOpened: Array.isArray(saved.fullOpened) ? saved.fullOpened : []
    };
  }
  function updateProgress() {
    const state = nodeStore();
    const total = allNodes.length || 1;
    const learned = state.learned.length;
    const percent = Math.round(learned / total * 100);
    $('#dmMapProgressPercent').textContent = `${percent}%`;
    $('#dmMapProgressFill').style.width = `${percent}%`;
    $('#dmMapExplored').textContent = state.explored.length;
    $('#dmMapLearned').textContent = learned;
    $('#dmMapFullOpened').textContent = state.fullOpened.length;
    const quiz = safeRead(quizStorageKey(), null);
    $('#dmMapQuizScore').textContent = quiz ? `${quiz.score}%` : '—';
    $$('.dm-map-node').forEach(button => {
      const id = button.dataset.nodeId;
      button.classList.toggle('is-explored', state.explored.includes(id));
      button.classList.toggle('is-learned', state.learned.includes(id));
      const mark = $('.dm-map-node-mark', button);
      if (mark) mark.innerHTML = state.learned.includes(id) ? '<i class="fa fa-check" aria-hidden="true"></i>' : (state.explored.includes(id) ? '<i class="fa fa-eye" aria-hidden="true"></i>' : '<i class="fa fa-circle-o" aria-hidden="true"></i>');
    });
  }
  function recordActivityDay() {
    const days = safeRead('activityDays', []);
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    if (!days.includes(today)) { days.push(today); days.sort(); safeWrite('activityDays', days); }
  }
  function recordNode(key, id) {
    const state = nodeStore();
    if (!state[key].includes(id)) state[key].push(id);
    safeWrite(progressStorageKey(), state);
    recordActivityDay();
    updateProgress();
  }
  function toggleNode(key, id) {
    const state = nodeStore();
    const index = state[key].indexOf(id);
    if (index >= 0) state[key].splice(index, 1); else state[key].push(id);
    safeWrite(progressStorageKey(), state);
    recordActivityDay();
    updateProgress();
    return index < 0;
  }
  function branchSummary(branch) {
    return {
      id: `branch-${branch.id}`,
      isBranchSummary: true,
      title: branch.title,
      tag: `CABANG ${branch.letter} · ${branch.nodes.length} KONSEP`,
      category: branch.title,
      quick: branch.subtitle,
      why: `Cabang ini memiliki ${branch.nodes.length} konsep. Pilih satu node pada bagan untuk melihat penjelasan khusus dan membuka materi lengkap yang terkait.`,
      analogy: 'Bayangkan cabang ini sebagai satu bab besar. Node kecil di bawahnya adalah subtopik yang bisa kamu jelajahi satu per satu.',
      memory: 'Jangan buru-buru menghafal semuanya. Pilih satu konsep, pahami alasannya, lalu hubungkan dengan kasus klinis.',
      pearl: 'Setiap node diarahkan ke materi DocuMeds yang sudah tersedia. Topik yang belum punya halaman terpisah akan diarahkan ke subbab terkait paling relevan.',
      keywords: branch.nodes.map(node => node.title).slice(0, 8).join(' · '),
      fullUrl: branch.nodes[0]?.fullUrl || '../materials/clinical/diabetes-melitus-tipe-2.html'
    };
  }
  function renderMap() {
    if (!grid || !data) return;
    allNodes = data.branches.flatMap(branch => branch.nodes.map(node => ({...node, branchId: branch.id, branchTitle: branch.title, branchColor: branch.color, branchLetter: branch.letter, branchIcon: branch.icon})));
    grid.innerHTML = data.branches.map((branch, index) => `
      <article class="dm-map-branch" data-branch-id="${esc(branch.id)}" data-color="${esc(branch.color)}">
        <button type="button" class="dm-map-branch-toggle" data-branch-toggle="${esc(branch.id)}" aria-expanded="false" aria-controls="dmMapBranchContent-${esc(branch.id)}">
          <span class="dm-map-branch-letter">${esc(branch.letter)}</span>
          <span class="dm-map-branch-heading"><strong>${esc(branch.title)}</strong><small>${esc(branch.subtitle)}</small></span>
          <span class="dm-map-branch-count">${branch.nodes.length} konsep</span>
          <span class="dm-map-branch-chevron" aria-hidden="true"><i class="fa fa-chevron-down"></i></span>
        </button>
        <div class="dm-map-branch-content" id="dmMapBranchContent-${esc(branch.id)}" hidden>
          <div class="dm-map-branch-tools"><span>Pelajari konsep dalam cabang ini</span><button type="button" class="dm-map-branch-summary" data-branch-summary="${esc(branch.id)}">Ringkasan ↗</button></div>
          <div class="dm-map-node-list">${branch.nodes.map(node => `
            <button type="button" class="dm-map-node" data-node-id="${esc(node.id)}" aria-label="Pelajari ${esc(node.title)} · ${esc(branch.title)}" title="Klik untuk penjelasan DOKI">
              <span class="dm-map-node-mark"><i class="fa fa-circle-o" aria-hidden="true"></i></span>
              <span class="dm-map-node-text">${esc(node.title)}<small>${esc(node.tag || node.category || '')}</small></span>
              <i class="fa fa-angle-right node-arrow" aria-hidden="true"></i>
            </button>`).join('')}
          </div>
        </div>
      </article>`).join('');
    $('#dmMapNodeCount').textContent = `${allNodes.length} konsep interaktif`;
    updateProgress();
    requestConnectorUpdate();
  }
  function setBranchExpanded(card, expanded) {
    if (!card) return;
    const toggle = $('.dm-map-branch-toggle', card);
    const content = $('.dm-map-branch-content', card);
    if (!toggle || !content) return;
    toggle.setAttribute('aria-expanded', String(expanded));
    content.hidden = !expanded;
    card.classList.toggle('is-expanded', expanded);
    requestConnectorUpdate();
  }
  function requestConnectorUpdate() {
    if (connectorFrame) cancelAnimationFrame(connectorFrame);
    connectorFrame = requestAnimationFrame(drawConnectors);
  }
  function drawConnectors() {
    connectorFrame = 0;
    if (!canvas || !connectorSvg || !root || !grid) return;
    const canvasRect = canvas.getBoundingClientRect();
    const rootRect = root.getBoundingClientRect();
    const cards = $$('.dm-map-branch:not([hidden])', grid);
    const width = Math.max(canvas.clientWidth, 1);
    const height = Math.max(canvas.scrollHeight, 1);
    connectorSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    connectorSvg.setAttribute('width', width);
    connectorSvg.setAttribute('height', height);
    const startX = rootRect.left + rootRect.width / 2 - canvasRect.left;
    const startY = rootRect.bottom - canvasRect.top;
    connectorSvg.innerHTML = cards.map(card => {
      const rect = card.getBoundingClientRect();
      const endX = rect.left + rect.width / 2 - canvasRect.left;
      const endY = rect.top - canvasRect.top;
      const bend = Math.max(26, Math.abs(endY - startY) * .42);
      return `<path d="M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${startX.toFixed(1)} ${(startY+bend).toFixed(1)}, ${endX.toFixed(1)} ${(endY-bend).toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}"></path>`;
    }).join('');
  }
  function bindQuickViewTerms() {
    const content = modal?.querySelector('.dm-map-modal-content');
    if (!content || !window.DocumedsInlineTerms) return;
    delete content.dataset.inlineTermsReady;
    window.DocumedsInlineTerms.bind(content);
  }
  function openModal(node) {
    if (!node || !modal || !backdrop) return;
    const wasAlreadyOpen = !modal.hidden;
    activeNode = node;
    if (!wasAlreadyOpen) lastFocus = document.activeElement;
    const branch = data.branches.find(item => item.id === node.branchId);
    $('#dmMapModalTag').textContent = node.tag || node.category || 'KONSEP';
    $('#dmMapModalTitle').textContent = node.title;
    $('#dmMapModalCategory').textContent = node.category || branch?.title || 'Diabetes Mellitus';
    $('#dmMapModalIcon').textContent = node.branchIcon || branch?.icon || '🩺';
    $('#dmMapModalQuick').textContent = node.quick || 'Penjelasan singkat belum tersedia.';
    $('#dmMapModalWhy').textContent = node.why || 'Hubungkan konsep ini dengan mekanisme penyakit dan temuan klinis.';
    $('#dmMapModalAnalogy').textContent = node.analogy || 'Gunakan analogi untuk memahami konsep sebelum menghafal istilah medis.';
    $('#dmMapModalMemory').textContent = node.memory || node.doki || 'DOKI temani kamu belajar satu langkah demi satu langkah. 💚';
    $('#dmMapModalPearl').textContent = node.pearl || 'Kaitkan konsep dengan konteks klinis dan data pasien.';
    $('#dmMapModalKeywords').textContent = `Kata kunci: ${node.keywords || node.tag || ''}`;
    // The quick-view paragraphs are generated for each node. Bind the same
    // inline medical-term helper here so unfamiliar words open in-place too.
    const glossaryReady = window.DocumedsInlineTerms?.ready;
    if (glossaryReady && typeof glossaryReady.then === 'function') glossaryReady.then(bindQuickViewTerms);
    else bindQuickViewTerms();
    const dokiMood = $('#dmMapDokiMood');
    const moodByBranch = {concept:'../assets/doki/doki-happy.png',diagnosis:'../assets/doki/doki-focused.png',management:'../assets/doki/doki-focused.png',algorithm:'../assets/doki/doki-focused.png',complications:'../assets/doki/doki-support.png',hypoglycemia:'../assets/doki/doki-reminder.png','hyperglycemic-crisis':'../assets/doki/doki-support.png'};
    if (dokiMood) { dokiMood.src = moodByBranch[node.branchId] || '../assets/doki/doki-main.png'; dokiMood.alt = `DOKI menemani belajar ${node.category || 'Diabetes Mellitus'}`; }
    const art = $('#dmMapModalArt');
    if (node.image) {
      art.hidden = false;
      art.innerHTML = `<img src="${esc(node.image)}" alt="Ilustrasi pendamping ${esc(node.title)}" loading="lazy">`;
    } else {
      art.hidden = true;
      art.innerHTML = '';
    }
    readFull.href = node.fullUrl || '../materials/clinical/diabetes-melitus-tipe-2.html';
    const state = nodeStore();
    const isBranchSummary = Boolean(node.isBranchSummary);
    const inReview = state.review.includes(node.id);
    const isLearned = state.learned.includes(node.id);
    saveReview.innerHTML = inReview ? '<i class="fa fa-bookmark"></i> Tersimpan untuk diulang' : '<i class="fa fa-bookmark-o"></i> Tandai untuk diulang';
    saveReview.setAttribute('aria-pressed', String(inReview));
    saveReview.disabled = isBranchSummary;
    markLearned.disabled = isBranchSummary;
    if (addRecall) addRecall.disabled = isBranchSummary;
    if (addNote) addNote.disabled = isBranchSummary;
    markLearned.innerHTML = isLearned ? '<i class="fa fa-check"></i> Sudah dipelajari' : '<i class="fa fa-check"></i> Tandai dipelajari';
    markLearned.setAttribute('aria-pressed', String(isLearned));
    $('#dmMapModalStatus').textContent = '';
    const savedCards = safeRead('customRecallCards', []);
    const customCards = Array.isArray(savedCards) ? savedCards : [];
    const recallId = recallCardId(node.id);
    const inRecall = customCards.some(card => card.id === recallId);
    if (addRecall) { addRecall.innerHTML = inRecall ? '<i class="fa fa-check"></i> Sudah di Recall' : '<i class="fa fa-clone"></i> Tambah ke Recall'; addRecall.setAttribute('aria-pressed', String(inRecall)); }
    const index = allNodes.findIndex(item => item.id === node.id);
    if (prevNodeButton) prevNodeButton.disabled = index <= 0;
    if (nextNodeButton) nextNodeButton.disabled = index < 0 || index >= allNodes.length - 1;
    recordNode('explored', node.id);
    backdrop.hidden = false;
    modal.hidden = false;
    document.body.classList.add('dm-map-modal-open');
    modalClose.focus();
    updateConnectorActiveState(node.id);
  }
  function updateConnectorActiveState(id) {
    $$('.dm-map-node').forEach(button => button.classList.toggle('is-current', button.dataset.nodeId === id));
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    backdrop.hidden = true;
    document.body.classList.remove('dm-map-modal-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    updateConnectorActiveState('');
  }
  function moveModal(direction) {
    if (!activeNode) return;
    const index = allNodes.findIndex(node => node.id === activeNode.id);
    const next = allNodes[index + direction];
    if (next) openModal(next);
  }
  function filterMap(query) {
    const q = query.trim().toLocaleLowerCase('id-ID');
    let visible = 0;
    $$('.dm-map-branch', grid).forEach(card => {
      const buttons = $$('.dm-map-node', card);
      let branchVisible = 0;
      buttons.forEach(button => {
        const node = allNodes.find(item => item.id === button.dataset.nodeId);
        const haystack = `${node?.title || ''} ${node?.tag || ''} ${node?.quick || ''} ${node?.keywords || ''} ${node?.branchTitle || ''}`.toLocaleLowerCase('id-ID');
        const matched = !q || haystack.includes(q);
        button.hidden = !matched;
        if (matched) branchVisible++;
      });
      const branchMatch = q && card.querySelector('.dm-map-branch-heading strong').textContent.toLocaleLowerCase('id-ID').includes(q);
      if (branchMatch) { buttons.forEach(button => { button.hidden = false; }); branchVisible = buttons.length; }
      card.hidden = branchVisible === 0;
      if (q && branchVisible > 0) setBranchExpanded(card, true);
      else if (!q) buttons.forEach(button => { button.hidden = false; });
      visible += branchVisible;
    });
    $('#dmMapNoResults').hidden = visible > 0;
    $('#dmMapNodeCount').textContent = q ? `${visible} hasil ditemukan` : `${allNodes.length} konsep interaktif`;
    requestConnectorUpdate();
  }
  function renderQuiz() {
    const host = $('#dmMapQuizGrid');
    if (!host || !data) return;
    host.innerHTML = data.quiz.map((item, index) => `
      <article class="dm-map-case" data-case-id="${esc(item.id)}">
        <span class="case-index">CASE ${String(index+1).padStart(2,'0')}</span>
        <h3>${esc(item.question)}</h3>
        <div class="dm-map-case-options">${item.options.map((option, optionIndex) => `<button type="button" class="dm-map-case-option" data-case-answer="${optionIndex}">${String.fromCharCode(65+optionIndex)}. ${esc(option)}</button>`).join('')}</div>
        <div class="dm-map-case-feedback" aria-live="polite"></div>
      </article>`).join('');
  }
  function answerCase(button) {
    const card = button.closest('.dm-map-case');
    if (!card || card.dataset.answered === 'true') return;
    const question = data.quiz.find(item => item.id === card.dataset.caseId);
    const selected = Number(button.dataset.caseAnswer);
    if (!question) return;
    card.dataset.answered = 'true';
    const correct = selected === question.answer;
    const buttons = $$('.dm-map-case-option', card);
    buttons.forEach((option, index) => {
      option.disabled = true;
      if (index === question.answer) option.classList.add('correct');
      else if (index === selected) option.classList.add('wrong');
    });
    const feedback = $('.dm-map-case-feedback', card);
    feedback.textContent = `${correct ? 'Tepat! 💚' : 'Belum tepat.'} ${question.explanation}`;
    feedback.classList.add('show');
    completedQuizIds.add(question.id);
    recordActivityDay();
    const total = completedQuizIds.size;
    card.dataset.correct = String(correct);
    const quizGrid = $('#dmMapQuizGrid');
    const answeredCorrect = [...$$('.dm-map-case[data-answered="true"]', quizGrid)].filter(article => article.dataset.correct === 'true').length;
    const score = Math.round(answeredCorrect / data.quiz.length * 100);
    $('#dmMapQuizSummary').textContent = `${total}/${data.quiz.length} kasus dijawab · ${answeredCorrect} benar · skor sementara ${score}%. ${total === data.quiz.length ? 'Semua mini case selesai. Bagus!' : `Lanjutkan ${data.quiz.length-total} kasus lainnya.`}`;
    if (total === data.quiz.length) {
      safeWrite(quizStorageKey(), {score, correct: answeredCorrect, total: data.quiz.length, date: new Date().toISOString()});
      updateProgress();
    }
  }
  function wireEvents() {
    grid?.addEventListener('click', event => {
      const branchToggle = event.target.closest('[data-branch-toggle]');
      if (branchToggle) {
        const card = branchToggle.closest('.dm-map-branch');
        setBranchExpanded(card, branchToggle.getAttribute('aria-expanded') !== 'true');
        return;
      }
      const summaryButton = event.target.closest('[data-branch-summary]');
      if (summaryButton) {
        const branch = data.branches.find(item => item.id === summaryButton.dataset.branchSummary);
        if (branch) openModal(branchSummary(branch));
        return;
      }
      const nodeButton = event.target.closest('[data-node-id]');
      if (nodeButton) {
        const node = allNodes.find(item => item.id === nodeButton.dataset.nodeId);
        if (node) openModal(node);
      }
    });
    $('#dmMapSearch')?.addEventListener('input', event => {
      $('#dmMapClearSearch').hidden = !event.target.value;
      filterMap(event.target.value);
    });
    $('#dmMapClearSearch')?.addEventListener('click', () => {
      $('#dmMapSearch').value = '';
      $('#dmMapClearSearch').hidden = true;
      filterMap('');
      $('#dmMapSearch').focus();
    });
    modalClose?.addEventListener('click', closeModal);
    backdrop?.addEventListener('click', closeModal);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeModal();
      if (!modal.hidden && event.key === 'ArrowRight') moveModal(1);
      if (!modal.hidden && event.key === 'ArrowLeft') moveModal(-1);
      if (!modal.hidden && event.key === 'Tab') {
        const focusables = $$('button:not(:disabled),a[href]', modal).filter(el => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0], last = focusables[focusables.length-1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
    saveReview?.addEventListener('click', () => {
      if (!activeNode) return;
      const saved = toggleNode('review', activeNode.id);
      saveReview.innerHTML = saved ? '<i class="fa fa-bookmark"></i> Tersimpan untuk diulang' : '<i class="fa fa-bookmark-o"></i> Tandai untuk diulang';
      saveReview.setAttribute('aria-pressed', String(saved));
      $('#dmMapModalStatus').textContent = saved ? 'Konsep ini masuk ke daftar yang perlu kamu ulangi. 💚' : 'Konsep sudah dihapus dari daftar pengulangan.';
    });
    markLearned?.addEventListener('click', () => {
      if (!activeNode) return;
      const learned = toggleNode('learned', activeNode.id);
      markLearned.innerHTML = learned ? '<i class="fa fa-check"></i> Sudah dipelajari' : '<i class="fa fa-check"></i> Tandai dipelajari';
      markLearned.setAttribute('aria-pressed', String(learned));
      $('#dmMapModalStatus').textContent = learned ? 'Yeay! Konsep ini sudah tercatat sebagai materi yang kamu pelajari. 💚' : 'Tanda dipelajari sudah dibatalkan.';
    });
    addRecall?.addEventListener('click', () => {
      if (!activeNode) return;
      const savedCards = safeRead('customRecallCards', []);
      const cards = Array.isArray(savedCards) ? savedCards : [];
      const id = recallCardId(activeNode.id);
      const exists = cards.some(card => card.id === id);
      if (exists) { $('#dmMapModalStatus').textContent = 'Konsep ini sudah ada di Recall Cards. 💚'; return; }
      cards.push({id,front:`Apa inti konsep ${activeNode.title}?`,back:`${activeNode.quick || ''}\n\nClinical pearl: ${activeNode.pearl || ''}`,hint:`${activeNode.category || data?.title || 'Mind Map'} · Peta Interaktif DOKI`,track:data?.mapType || 'clinical',topic:`${data?.heroTitle || 'Mind Map si DOKI'} · Peta Interaktif`,articleUrl:activeNode.fullUrl || '../materials/clinical/diabetes-melitus-tipe-2.html'});
      if (safeWrite('customRecallCards', cards)) {
        addRecall.innerHTML = '<i class="fa fa-check"></i> Sudah di Recall';
        addRecall.setAttribute('aria-pressed','true');
        $('#dmMapModalStatus').textContent = 'Kartu konsep berhasil ditambahkan ke Recall Cards DocuMeds. 💚';
      } else $('#dmMapModalStatus').textContent = 'Browser belum mengizinkan penyimpanan. Coba periksa ruang penyimpanan.';
    });
    addNote?.addEventListener('click', () => {
      if (!activeNode) return;
      const existing = safeRead('notes', '');
      const mapTitle = data?.heroTitle || 'Mind Map si DOKI';
      const heading = `## ${activeNode.title} · ${mapTitle}`;
      if (existing.includes(heading)) { $('#dmMapModalStatus').textContent = 'Ringkasan konsep ini sudah tersimpan di My Notes. 💚'; return; }
      const block = `\n\n${heading}\n${activeNode.quick || ''}\n\nClinical pearl: ${activeNode.pearl || ''}\nKata kunci: ${activeNode.keywords || activeNode.tag || ''}`;
      const updated = `${existing}${block}`.trim();
      if (safeWrite('notes', updated)) $('#dmMapModalStatus').textContent = 'Ringkasan konsep disimpan ke My Notes. Buka menu Catatan untuk melihatnya. 💚';
      else $('#dmMapModalStatus').textContent = 'Browser belum mengizinkan penyimpanan catatan.';
    });
    prevNodeButton?.addEventListener('click', () => moveModal(-1));
    nextNodeButton?.addEventListener('click', () => moveModal(1));
    readFull?.addEventListener('click', () => {
      if (activeNode) recordNode('fullOpened', activeNode.id);
    });
    document.querySelectorAll('[data-dm-diagnosis-branch]').forEach(button => button.addEventListener('click', () => {
      document.querySelectorAll('[data-dm-diagnosis-branch]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      const result = $('#dmMapDiagnosticResult');
      if (button.dataset.dmDiagnosisBranch === 'yes') {
        result.innerHTML = '<strong>Jalur gejala klasik → glukosa plasma sewaktu</strong><p>Periksa glukosa plasma sewaktu. Nilai ≥200 mg/dL bersama gejala klasik atau krisis hiperglikemik memenuhi kriteria diagnosis diabetes. Evaluasi kegawatan dan keadaan pasien; jangan menunda penanganan krisis untuk menunggu tes lain.</p><ul><li>Gejala klasik: poliuria, polidipsia, penurunan berat badan tidak jelas.</li><li>Jika hiperglikemia tidak tegas atau hasil tidak selaras, gunakan penilaian dan pemeriksaan konfirmasi sesuai pedoman.</li></ul>';
      } else {
        result.innerHTML = '<strong>Jalur tanpa gejala klasik → pemeriksaan terstandar dan konfirmasi</strong><p>Pilih HbA1c, glukosa plasma puasa, atau TTGO 75 g sesuai konteks dan ketersediaan. Bila hasil abnormal pada pasien asimtomatik, diagnosis harus dikonfirmasi dengan dua hasil abnormal (dua tes berbeda pada saat yang sama atau tes yang sama pada waktu berbeda).</p><ul><li>HbA1c ≥6,5%.</li><li>GDP ≥126 mg/dL setelah puasa ≥8 jam.</li><li>Glukosa plasma 2 jam TTGO 75 g ≥200 mg/dL.</li></ul>';
      }
    }));
    const therapyState = {comorbidity:null,severe:null};
    function updateTherapyExplorer() {
      const result = $('#dmMapTherapyResult');
      if (therapyState.comorbidity === null || therapyState.severe === null) {
        result.innerHTML = '<strong>Pilih kedua kelompok faktor.</strong><p>Hasil jalur belajar muncul setelah faktor kardiorenal dan derajat hiperglikemia dipilih.</p>';
        return;
      }
      const parts = [];
      if (therapyState.comorbidity === 'yes') parts.push('<li><strong>Komorbid kardiorenal ada:</strong> pelajari prioritas SGLT2 inhibitor dan/atau GLP-1 receptor agonist dengan manfaat luaran yang terbukti, disesuaikan dengan ASCVD, gagal jantung, CKD, fungsi ginjal, dan kondisi pasien. Pemilihan ini tidak semata bergantung pada HbA1c atau penggunaan metformin.</li>');
      else parts.push('<li><strong>Tidak ada komorbid kardiorenal yang diketahui:</strong> pilih terapi secara individual berdasarkan HbA1c, gejala, berat badan, risiko hipoglikemia, fungsi ginjal/hati, biaya, preferensi, dan kontraindikasi. Metformin tetap pilihan penting bila sesuai, tetapi tidak wajib untuk semua orang.</li>');
      if (therapyState.severe === 'yes') parts.push('<li><strong>Hiperglikemia berat/gejala katabolik:</strong> insulin perlu dipertimbangkan untuk kontrol cepat sambil menilai penyebab, hidrasi, ketosis, dan kegawatan. Ambang dan regimen harus mengikuti evaluasi klinis serta pedoman.</li>');
      else parts.push('<li><strong>Tidak tampak hiperglikemia berat:</strong> bahas terapi non-insulin sesuai profil pasien, evaluasi respons, dan intensifikasi berkala bila target individual belum tercapai.</li>');
      result.innerHTML = `<strong>Jalur pembelajaran yang sesuai dengan pilihanmu</strong><ul>${parts.join('')}</ul><p style="margin-top:7px">Ini ringkasan prinsip ADA 2026 dan PERKENI 2024, bukan rekomendasi resep untuk pasien tertentu.</p>`;
    }
    document.querySelectorAll('[data-dm-therapy-comorbidity]').forEach(button => button.addEventListener('click', () => {
      therapyState.comorbidity = button.dataset.dmTherapyComorbidity;
      document.querySelectorAll('[data-dm-therapy-comorbidity]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      updateTherapyExplorer();
    }));
    document.querySelectorAll('[data-dm-therapy-severe]').forEach(button => button.addEventListener('click', () => {
      therapyState.severe = button.dataset.dmTherapySevere;
      document.querySelectorAll('[data-dm-therapy-severe]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      updateTherapyExplorer();
    }));
    $('#dmMapQuizGrid')?.addEventListener('click', event => {
      const button = event.target.closest('[data-case-answer]');
      if (button) answerCase(button);
    });
    window.addEventListener('resize', requestConnectorUpdate, {passive:true});
    if ('ResizeObserver' in window && canvas) new ResizeObserver(requestConnectorUpdate).observe(canvas);
    window.addEventListener('load', requestConnectorUpdate, {once:true});
  }
  function applyMapConfiguration() {
    if (!data) return;
    document.title = `${data.heroTitle || data.title} · Mind Map si DOKI | DocuMeds`;
    document.body.dataset.mapId = data.id || 'diabetes-mellitus';
    const setText = (selector, value) => { const el = $(selector); if (el && value) el.textContent = value; };
    setText('#dmMapHeroEyebrow', data.heroEyebrow);
    const heroTitle = $('#dmMapHeroTitle');
    if (heroTitle && data.heroTitle) heroTitle.innerHTML = `${esc(data.heroTitle)}<br><span>Jelajahi bersama DOKI</span>`;
    setText('#dmMapHeroDescription', data.heroDescription);
    setText('#dmMapBreadcrumbCurrent', data.breadcrumbCurrent || data.heroTitle);
    const from = new URLSearchParams(window.location.search).get('from') || 'mind-map-hub';
    const returnTargets = {
      'clinical-library': {href: '../index.html#page-library', label: '← Kembali ke Clinical Library'},
      'preclinical-library': {href: '../index.html#page-library', label: '← Kembali ke Preclinical Library'},
      'mind-map-hub': {href: 'mind-map-library.html', label: '← Kembali ke Mind Map si DOKI'},
      'clinical-material': {href: 'mind-map-library.html', label: '← Kembali ke materi sebelumnya'},
      'preclinical-material': {href: '../materials/preclinical/endokrinologi.html?unit=u06&tab=library&layer=quick', label: '← Kembali ke Materi Unit 06'}
    };
    const returnTarget = returnTargets[from] || returnTargets['mind-map-hub'];
    document.querySelectorAll('[data-mm-return]').forEach(link => {
      link.setAttribute('href', returnTarget.href);
      link.textContent = returnTarget.label;
      link.setAttribute('aria-label', returnTarget.label.replace(/^← /, ''));
    });
    setText('#dmMapRootTitle', data.rootTitle);
    setText('#dmMapRootSubtitle', data.rootSubtitle);
    setText('#dmMapToolbarTitle', data.toolbarTitle);
    setText('#dmMapToolbarDescription', data.toolbarDescription);
    const materialLink = $('#dmMapStartMaterial');
    if (materialLink) {
      const firstNode = data.branches?.[0]?.nodes?.[0];
      materialLink.href = firstNode?.fullUrl || '#interactive-map';
      materialLink.innerHTML = '<i class="fa fa-book-open"></i> Buka materi terkait';
    }
    setText('#dmMapDokiBubble', data.mapType === 'preclinical' ? 'Mulai dari mekanismenya, ya. DOKI temani dari dasar. 💚' : 'Klik satu cabang dulu, ya. Kita pahami pelan-pelan. 💚');
    setText('#dmMapProgressHeading', data.mapType === 'preclinical' ? 'Perjalanan memahami fisiologi' : 'Perjalanan belajarmu');
    const flags = data.featureFlags || {};
    const diagnostic = $('.dm-map-decision-explorers');
    const reference = $('.dm-map-reference');
    const guidelines = $('.dm-map-guidelines');
    const decisionLab = $('#dmMapDecisionLab');
    if (diagnostic) diagnostic.hidden = flags.showDiagnostic === false && flags.showTherapy === false;
    if (reference) reference.hidden = flags.showReferences === false;
    if (guidelines) guidelines.hidden = flags.showReferences === false;
    if (decisionLab) decisionLab.hidden = flags.showMiniQuiz === false;
    const moreTools = $('#dmMapMoreTools');
    if (moreTools && data.mapType === 'preclinical') {
      moreTools.querySelector('summary strong').textContent = 'Mini quiz & catatan belajar';
      moreTools.querySelector('summary small').textContent = 'Latihan singkat untuk menguatkan konsep regulasi glukosa';
    }
    if (data.mapType === 'preclinical') {
      const footer = $('.dm-map-footer-actions');
      if (footer) footer.querySelectorAll('a').forEach(a => { if (a.href.includes('diabetes-melitus-tipe-1.html') || a.href.includes('diabetes-melitus-tipe-2.html') || a.href.includes('drug-dose-lab.html')) a.hidden = true; });
    }
  }
  async function init() {
    wireEvents();
    try {
      const response = await fetch(DATA_URL, {cache:'no-cache'});
      if (!response.ok) throw new Error(`Gagal memuat peta belajar (${response.status}).`);
      data = await response.json();
      applyMapConfiguration();
      renderMap();
      renderQuiz();
      requestConnectorUpdate();
    } catch (error) {
      grid.innerHTML = `<div class="dm-map-no-results">${esc(error.message || 'Data peta belajar belum dapat dimuat.')}</div>`;
    }
  }
  init();
})();
