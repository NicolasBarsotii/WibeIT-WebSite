/* V3.2 progressive enhancements; catalogue and contact remain in main.js. */
'use strict';
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const observer = !reduced.matches && 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (!isIntersecting) return;
      target.classList.add('reveal-enter');
      observer.unobserve(target);
      target.addEventListener('animationend', () => target.classList.remove('reveal-enter'), {once:true});
    });
  }, {threshold: 0.12}) : null;
  if(observer) document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));
  reduced.addEventListener('change',e=>{if(e.matches){observer?.disconnect();document.querySelectorAll('.reveal-enter').forEach(el=>el.classList.remove('reveal-enter'));}});
  document.querySelectorAll('[data-explore]').forEach(link => link.addEventListener('click', () => {
    const search = document.querySelector('#catalog-search');
    const filter = document.querySelector(`[data-filter="${link.dataset.explore}"]`);
    if (!search || !filter) return;
    search.value = '';
    filter.click(); // reuse existing catalogue logic, including its accessible result count
  }));
})();
