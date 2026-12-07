/* DOCUMEDS — inline medical term explanations. No navigation away from the lesson. */
(() => {
  'use strict';
  const normalize = value => String(value || '').toLocaleLowerCase('id-ID').trim().replace(/[()]/g, '').replace(/\s+/g, ' ');
  const escapeText = value => String(value ?? '');
  const SHORT_TERMS = new Set(['hpl','tsh','ft3','ft4','gds','gdp','gck','d10']);
  const SKIP = new Set(['diabetes','glukosa','insulin','darah','hormon','pasien','tubuh','ginjal','pankreas','penyakit','obat','dosis','normal','terapi','sistem','kadar','klinis','fungsi','terjadi','bagian','proses','jaringan','kondisi','medis','sel','anak','dewasa']);
  let glossary = [];
  let dialog, lastTrigger = null;
  let resolveReady;
  const ready = new Promise(resolve => { resolveReady = resolve; });
  const byTerm = new Map();

  function ensureDialog() {
    if (dialog) return dialog;
    dialog = document.createElement('dialog');
    dialog.className = 'dm-term-dialog';
    dialog.id = 'dmInlineTermDialog';
    dialog.setAttribute('aria-labelledby', 'dmInlineTermTitle');
    dialog.innerHTML = `<div class="dm-term-dialog__inner">
      <div class="dm-term-dialog__top"><p class="dm-term-dialog__eyebrow">Kamus mini DOKI · penjelasan cepat</p><button class="dm-term-dialog__close" type="button" aria-label="Tutup penjelasan">×</button></div>
      <h2 id="dmInlineTermTitle"></h2><p class="dm-term-dialog__description"></p>
      <div class="dm-term-dialog__simple"><strong>Bahasa gampangnya</strong><span></span></div>
      <p class="dm-term-dialog__foot">Penjelasan ringkas untuk membantu memahami materi. Baca konteks dan referensi lengkap pada subbab terkait.</p>
    </div>`;
    document.body.appendChild(dialog);
    const close = dialog.querySelector('.dm-term-dialog__close');
    const closeDialog = () => {
      if (typeof dialog.close === 'function' && dialog.open) dialog.close();
      else dialog.removeAttribute('open');
    };
    close.addEventListener('click', closeDialog);
    dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(); });
    dialog.addEventListener('close', () => { if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus(); });
    return dialog;
  }

  function findEntry(term) {
    const key = normalize(term);
    if (byTerm.has(key)) return byTerm.get(key);
    const found = glossary.find(item => normalize(item.term) === key || normalize(item.term).replace(/-/g, ' ') === key.replace(/-/g, ' '));
    return found || null;
  }

  function show(entryOrTerm, explicitDefinition = '', trigger = null) {
    const entry = typeof entryOrTerm === 'object' && entryOrTerm ? entryOrTerm : findEntry(entryOrTerm);
    const term = entry?.term || String(entryOrTerm || 'Istilah medis');
    const definition = explicitDefinition || entry?.definition || 'Penjelasan singkat untuk istilah ini belum tersedia pada kamus materi ini.';
    const simple = entry?.simple || explicitDefinition || 'Perhatikan kalimat sebelum dan sesudah istilah ini untuk memahami konteksnya.';
    const modal = ensureDialog();
    modal.querySelector('#dmInlineTermTitle').textContent = term;
    modal.querySelector('.dm-term-dialog__description').textContent = definition;
    modal.querySelector('.dm-term-dialog__simple span').textContent = simple;
    lastTrigger = trigger || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', 'open');
    modal.querySelector('.dm-term-dialog__close').focus();
  }

  function isBoundary(text, index, length) {
    const before = index > 0 ? text[index - 1] : '';
    const after = text[index + length] || '';
    const word = ch => !!ch && /[\p{L}\p{N}]/u.test(ch);
    return (!word(before) && !word(after));
  }

  function linkTerms(root, source = glossary, maxTerms = 30) {
    if (!root || !source?.length || root.dataset.inlineTermsReady === '1') return;
    root.dataset.inlineTermsReady = '1';
    const explicit = new Set([...root.querySelectorAll('[data-term]')].map(el => normalize(el.dataset.term)));
    let candidates = source.filter(item => {
      const term = String(item.term || '').trim();
      const key = normalize(term);
      return (term.length >= 4 || SHORT_TERMS.has(key)) && !SKIP.has(key) && !explicit.has(key) && !/[.?!]$/.test(term);
    }).map(item => ({...item, key: normalize(item.term)})).sort((a,b) => b.term.length - a.term.length);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (!parent.closest('p,li,td,th,blockquote,.quick-item,.doki-friendly__item,.section-card,.q-stem,.random-stem,.random-recall-front,.explanation,.review-item,.recall-card,#recallCard,.drug-detail,.population-card,.vl-card-body')) return NodeFilter.FILTER_REJECT;
        if (parent.closest('button,a,script,style,textarea,select,option,summary,code,pre,figure,.term-link,.term-highlight,[contenteditable="true"],dialog')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const textNodes = []; while (walker.nextNode()) textNodes.push(walker.currentNode);
    let linkedCount = 0;
    for (const node of textNodes) {
      if (!candidates.length || linkedCount >= maxTerms || !node.isConnected) break;
      const text = node.nodeValue;
      const lower = text.toLocaleLowerCase('id-ID');
      const found = [];
      for (const candidate of candidates) {
        const termLower = candidate.term.toLocaleLowerCase('id-ID');
        let at = lower.indexOf(termLower);
        while (at !== -1 && !isBoundary(text, at, candidate.term.length)) at = lower.indexOf(termLower, at + 1);
        if (at !== -1) found.push({start:at, end:at + candidate.term.length, candidate});
      }
      if (!found.length) continue;
      // Pick earliest, longest, non-overlapping matches so several terms in one
      // paragraph can each open their own popup without nested or broken markup.
      found.sort((a,b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
      const selected = [];
      for (const match of found) {
        if (selected.length + linkedCount >= maxTerms) break;
        if (selected.some(item => match.start < item.end && match.end > item.start)) continue;
        selected.push(match);
      }
      if (!selected.length) continue;
      const fragment = document.createDocumentFragment();
      let cursor = 0;
      for (const match of selected) {
        if (match.start > cursor) fragment.append(document.createTextNode(text.slice(cursor, match.start)));
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'term-link';
        button.dataset.term = match.candidate.term;
        button.textContent = text.slice(match.start, match.end);
        button.title = `Ketuk untuk memahami ${match.candidate.term}`;
        button.setAttribute('aria-label', `Penjelasan singkat: ${match.candidate.term}`);
        fragment.append(button);
        cursor = match.end;
      }
      if (cursor < text.length) fragment.append(document.createTextNode(text.slice(cursor)));
      node.replaceWith(fragment);
      const used = new Set(selected.map(item => item.candidate.key));
      candidates = candidates.filter(item => !used.has(item.key));
      linkedCount += selected.length;
    }
  }

  function bind(root, dictionary = glossary) {
    if (!root) return;
    linkTerms(root, dictionary, 30);
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-term]');
    if (!trigger) return;
    if (trigger.tagName === 'A') return;
    event.preventDefault();
    const term = trigger.dataset.term || trigger.textContent.trim();
    show(findEntry(term) || {term}, trigger.dataset.desc || '', trigger);
  });

  async function init() {
    const isPreclinical = document.body.dataset.glossarySource === 'endocrine' || /\/materials\/preclinical\//.test(location.pathname);
    const base = /\/pages\//.test(location.pathname) ? '../' : '../../';
    const url = base + (isPreclinical ? 'data/endocrine-glossary.json' : 'data/clinical-glossary.json');
    try {
      const response = await fetch(url, {cache:'no-cache'});
      if (!response.ok) throw new Error(`Glossary ${response.status}`);
      const raw = await response.json();
      const topic = document.body.dataset.topicId || '';
      glossary = isPreclinical ? raw : raw.filter(item => !topic || (item.topics || []).includes('all') || (item.topics || []).includes(topic));
      byTerm.clear(); glossary.forEach(item => byTerm.set(normalize(item.term), item));
      const main = document.querySelector('main');
      if (main && !isPreclinical) bind(main, glossary);
      if (main && isPreclinical && !document.querySelector('#unitContent')) bind(main, glossary);
    } catch (error) {
      console.warn('Documeds inline glossary could not load:', error);
    } finally {
      resolveReady(glossary);
    }
  }
  window.DocumedsInlineTerms = {show, bind, ready, find:findEntry, setGlossary(items){glossary=Array.isArray(items)?items:[];byTerm.clear();glossary.forEach(item=>byTerm.set(normalize(item.term),item));}};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
})();
