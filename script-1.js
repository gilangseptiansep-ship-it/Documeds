
// Resize the embedded Exam Center to its content height; same-origin messages only.
window.addEventListener('message', function (event) {
  if (event.origin !== window.location.origin) return;
  const data = event.data || {};
  if (data.type !== 'documeds-exam-embed-height') return;
  const frame = document.querySelector(`iframe[data-exam-embed="${data.view}"]`);
  if (!frame || !Number.isFinite(data.height)) return;
  frame.style.height = Math.max(850, Math.min(data.height + 18, 12000)) + 'px';
});
