(() => {
  'use strict';
  const main = document.querySelector('body[data-topic-id] > main');
  if (!main) return;

  // Reading progress sits below the shared sticky topbar.
  const progress = document.getElementById('materialReadingProgress');
  const fill = document.getElementById('materialReadingProgressFill');
  const updateProgress = () => {
    if (!progress || !fill) return;
    const root = document.documentElement;
    const max = Math.max(1, root.scrollHeight - window.innerHeight);
    const value = Math.max(0, Math.min(100, (window.scrollY / max) * 100));
    fill.style.width = `${value}%`;
    progress.setAttribute('aria-valuenow', String(Math.round(value)));
  };
  if (progress && fill) {
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    window.addEventListener('load', updateProgress, { once: true });
    updateProgress();
  }

  // Tap-to-explain glossary for important inline medical terms.
  const dialog = document.createElement('dialog');
  dialog.className = 'dm-term-dialog';
  dialog.setAttribute('aria-labelledby', 'dmTermDialogTitle');
  dialog.innerHTML = `
    <div class="dm-term-dialog__inner">
      <div class="dm-term-dialog__top">
        <p class="dm-term-dialog__eyebrow">Kamus mini DOKI</p>
        <button class="dm-term-dialog__close" type="button" aria-label="Tutup penjelasan">×</button>
      </div>
      <h2 id="dmTermDialogTitle"></h2>
      <p class="dm-term-dialog__description"></p>
      <p class="dm-term-dialog__hint">✨ Baca juga Kamus DOKI di bagian bawah materi untuk istilah lainnya.</p>
    </div>`;
  document.body.appendChild(dialog);
  const title = dialog.querySelector('#dmTermDialogTitle');
  const description = dialog.querySelector('.dm-term-dialog__description');
  const closeButton = dialog.querySelector('.dm-term-dialog__close');
  let lastTrigger = null;

  const closeDialog = () => {
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
  };
  closeButton.addEventListener('click', closeDialog);
  dialog.addEventListener('click', event => {
    if (event.target === dialog) closeDialog();
  });
  main.addEventListener('click', event => {
    const trigger = event.target.closest('[data-term][data-desc]');
    if (!trigger || !main.contains(trigger)) return;
    lastTrigger = trigger;
    title.textContent = trigger.dataset.term || 'Istilah medis';
    description.textContent = trigger.dataset.desc || 'Belum ada penjelasan untuk istilah ini.';
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    closeButton.focus();
  });
  dialog.addEventListener('close', () => {
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
  });
})();
