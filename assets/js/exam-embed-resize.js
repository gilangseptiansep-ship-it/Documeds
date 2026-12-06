// Resize embedded Recall / Quiz panels to their real content height.
// The child page reports main.wrap height (not viewport/document height), so
// resizing the iframe cannot feed back into its own measured height.
window.addEventListener('message', function (event) {
  if (event.origin !== window.location.origin) return;
  const data = event.data || {};
  if (data.type !== 'documeds-exam-embed-height') return;
  if (!['quiz', 'recall'].includes(data.view) || !Number.isFinite(data.height)) return;
  const frame = document.querySelector(`iframe[data-exam-embed="${data.view}"]`);
  if (!frame) return;
  const nextHeight = Math.max(360, Math.min(Math.ceil(data.height), 12000));
  const previousHeight = Number(frame.dataset.appliedHeight || 0);
  if (Math.abs(nextHeight - previousHeight) < 2) return;
  frame.dataset.appliedHeight = String(nextHeight);
  frame.style.height = `${nextHeight}px`;
});
