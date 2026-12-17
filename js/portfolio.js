/* V3.3 progressive enhancement; direct links remain usable without JavaScript. */
'use strict';
function applyPortfolioQuote(query = location.search) {
  // Only select catalog values that actually exist. No storage or data transmission.
  const form = document.querySelector('#quote-form');
  const service = new URLSearchParams(query).get('servico');
  if (form && service && [...form.elements.servico.options].some(option => option.value === service)) {
    form.elements.servico.value = service;
    form.elements.servico.dispatchEvent(new Event('change', {bubbles:true}));
    document.querySelector('#form-status').textContent = 'Serviço selecionado. Complete os dados abaixo.';
  }
}
(() => {
  const projectTools = document.querySelector('.portfolio-tools');
  if (projectTools) {
    projectTools.hidden = false;
    const cards = [...document.querySelectorAll('[data-project-division]')];
    const buttons = [...projectTools.querySelectorAll('[data-project-filter]')];
    buttons.forEach(button => button.addEventListener('click', () => {
      const filter = button.dataset.projectFilter;
      cards.forEach(card => { card.hidden = filter !== 'all' && card.dataset.projectDivision !== filter; });
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      const count = cards.filter(card => !card.hidden).length;
      projectTools.querySelector('[data-project-count]').textContent = `${count} ${count === 1 ? 'projeto' : 'projetos'}`;
    }));
  }
  applyPortfolioQuote();
  const gallery = document.querySelector('[data-gallery]');
  if (!gallery) return;
  const figures = [...gallery.querySelectorAll('figure')];
  const section = gallery.closest('section');
  const filters = section.querySelector('.case-filters');
  const status = section.querySelector('.gallery-status');
  const visible = () => figures.filter(figure => !figure.hidden).map(figure => figure.querySelector('[data-gallery-item]'));
  const updateCount = () => { const n = visible().length; status.textContent = `${n} ${n === 1 ? 'material' : 'materiais'}`; };
  if (filters) {
    filters.hidden = false;
    const buttons = [...filters.querySelectorAll('[data-gallery-filter]')];
    buttons.forEach(button => button.addEventListener('click', () => {
      const category = button.dataset.galleryFilter;
      figures.forEach(figure => { figure.hidden = category !== 'Todos' && figure.dataset.kind !== category; });
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      updateCount();
    }));
  }
  updateCount();
  const dialog = document.querySelector('.gallery-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const image = dialog.querySelector('[data-view-image]');
  const caption = dialog.querySelector('#gallery-caption');
  const original = dialog.querySelector('[data-view-original]');
  const close = dialog.querySelector('[data-view-close]');
  const prev = dialog.querySelector('[data-view-prev]');
  const next = dialog.querySelector('[data-view-next]');
  let items = [], index = 0, opener = null;
  function show() {
    const item = items[index];
    image.src = item.href;
    image.alt = item.querySelector('img').alt;
    caption.textContent = `${item.dataset.caption} · ${item.dataset.category}`;
    original.href = item.href;
    dialog.querySelector('[data-view-count]').textContent = `${index + 1} / ${items.length}`;
    prev.disabled = next.disabled = items.length < 2;
  }
  function move(delta) { if (items.length > 1) { index = (index + delta + items.length) % items.length; show(); } }
  gallery.addEventListener('click', event => {
    const link = event.target.closest('[data-gallery-item]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    items = visible(); index = items.indexOf(link); if (index < 0) return;
    event.preventDefault(); opener = link; show(); dialog.showModal(); close.focus();
  });
  prev.addEventListener('click', () => move(-1)); next.addEventListener('click', () => move(1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); }
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { opener?.focus(); opener = null; image.removeAttribute('src'); });
})();
