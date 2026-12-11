/* Ajustes leves de navegação e imagens reais do servidor.
   A ausência de screenshot nunca é substituída por imagem gerada. */
(() => {
  'use strict';
  const page = decodeURIComponent(location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.site-nav a').forEach(a => {
    if ((a.getAttribute('href') || '').split('#')[0] === page) {
      a.setAttribute('aria-current', 'page');
      const group = a.closest('.nav-group');
      if (group) group.dataset.currentGroup = 'true';
    }
  });
  // Loads only photos specifically placed by the server owner in assets/screenshots/.
  const allowed = new Set(['hero','comunidade','survival','lobby','creative','construcoes']);
  document.querySelectorAll('[data-photo]').forEach(slot => {
    const name = slot.dataset.photo;
    if (!allowed.has(name)) return;
    const img = new Image();
    img.alt = slot.dataset.photoAlt || 'Captura do servidor BlockCity';
    img.loading = name === 'hero' ? 'eager' : 'lazy';
    img.decoding = 'async';
    if (name === 'hero') img.fetchPriority = 'high';
    img.onload = () => {
      slot.prepend(img);
      slot.classList.add('has-photo');
    };
    img.onerror = () => { /* Falta a imagem oficial: exibe o painel de espera. */ };
    img.src = 'assets/screenshots/' + name + '.webp';
  });
})();
