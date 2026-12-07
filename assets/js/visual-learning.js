(() => {
  'use strict';
  const cards = [...document.querySelectorAll('[data-vl-card]')];
  const filters = [...document.querySelectorAll('[data-vl-filter]')];
  const search = document.getElementById('visualSearch');
  const empty = document.getElementById('visualEmpty');
  let category = 'all';
  function render() {
    const query = (search?.value || '').trim().toLocaleLowerCase('id-ID');
    let shown = 0;
    cards.forEach(card => {
      const categoryMatch = category === 'all' || card.dataset.vlCard === category;
      const searchMatch = !query || `${card.dataset.search || ''} ${card.textContent || ''}`.toLocaleLowerCase('id-ID').includes(query);
      card.hidden = !(categoryMatch && searchMatch);
      if (!card.hidden) shown += 1;
    });
    if (empty) empty.classList.toggle('show', shown === 0);
    document.querySelectorAll('[data-vl-section]').forEach(section => {
      const sectionCards = [...section.querySelectorAll('[data-vl-card]')];
      if (sectionCards.length) section.hidden = sectionCards.every(card => card.hidden);
      else section.hidden = category !== 'all' && section.dataset.vlSection !== category;
    });
  }
  filters.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.vlFilter || 'all';
    filters.forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
    render();
  }));
  search?.addEventListener('input', render);
  render();
})();
