/* BlockCity: animações discretas, no computador e no celular.
   Conteúdo permanece visível sem JavaScript ou com movimento reduzido. */
(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches || !('IntersectionObserver' in window)) return;

  const selectors = [
    '.front-connect', '.front-section-label', '.front-mode',
    '.front-scenes-heading', '.front-scene', '.front-last',
    '.page-shell > section', '.page-shell > article',
    '.real-shot', '.mode-real-row', '.portal-card'
  ];
  const elements = [...new Set(selectors.flatMap(s => [...document.querySelectorAll(s)]))]
    .filter(el => !el.closest('[hidden]'));
  if (!elements.length) return;
  // Primeiro elemento visível no carregamento entra imediatamente.
  for (const el of elements) {
    el.setAttribute('data-bc-reveal', '');
    const siblings = el.parentElement ? [...el.parentElement.children] : [];
    const index = siblings.indexOf(el);
    el.style.setProperty('--bc-delay', `${Math.min(index % 3, 2) * 65}ms`);
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('bc-in-view');
        observer.unobserve(entry.target);
      }
    }
  }, {threshold: .04, rootMargin: '0px 0px 30px 0px'});
  // Observar antes de ativar a classe evita elementos que nunca aparecem.
  elements.forEach(el => observer.observe(el));
  document.documentElement.classList.add('bc-motion');
  reduce.addEventListener('change', () => {
    if (!reduce.matches) return;
    observer.disconnect();
    document.documentElement.classList.remove('bc-motion');
    elements.forEach(el => el.classList.add('bc-in-view'));
  });
})();
