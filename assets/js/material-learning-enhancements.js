(() => {
  'use strict';
  const main = document.querySelector('body[data-topic-id] > main');
  if (!main) return;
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
    window.addEventListener('scroll', updateProgress, {passive:true});
    window.addEventListener('resize', updateProgress);
    window.addEventListener('load', updateProgress, {once:true});
    updateProgress();
  }
})();
