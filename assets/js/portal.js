/* Recursos públicos do portal BlockCity. Sem backend, sem cadastros fictícios. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();

  const marketFilter = $('#market-filter');
  if (marketFilter) {
    const area = $('#market-result');
    const categories = {all:'todas as categorias',minerios:'minérios',madeira:'madeira',agricultura:'agricultura',outros:'outros itens'};
    marketFilter.addEventListener('change',() => {
      const label=categories[marketFilter.value] || 'esta categoria';
      const note=area.querySelector('.empty-view p');
      if (note) note.textContent = 'Nenhum anúncio real disponível em '+label+'. O catálogo do Minecraft pode ser consultado usando /loja no Survival.';
    });
  }

  const helpSearch = $('#help-search');
  if (helpSearch) {
    helpSearch.addEventListener('input',() => {
      const term = normalize(helpSearch.value);
      let visible = 0;
      document.querySelectorAll('#faq-list .faq').forEach(item => {
        item.hidden = !normalize(item.dataset.search || item.textContent).includes(term);
        if (!item.hidden) visible++;
      });
      $('#help-empty').hidden = visible > 0;
    });
  }

  const list = $('#news-list');
  if (list) {
    fetch('data/novidades.json')
      .then(response => { if (!response.ok) throw new Error('Notícias indisponíveis');return response.json(); })
      .then(items => {
        if (!Array.isArray(items)) throw new Error('Formato de notícias inválido');
        list.replaceChildren();
        if (!items.length) {
          list.innerHTML = '<div class="empty-view"><h3>Nenhuma publicação ainda.</h3><p>Novidades serão exibidas aqui quando forem publicadas pela equipe.</p></div>';
          return;
        }
        items.slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).forEach(item => {
          const article = document.createElement('article');
          article.className = 'portal-card';
          const tag = document.createElement('span');
          tag.className = 'eyebrow';
          const date = /^\d{4}-\d{2}-\d{2}$/.test(item.date || '') ? new Date(item.date+'T12:00:00').toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'}) : String(item.date||'');
          tag.textContent = String(item.tag || 'PUBLICAÇÃO') + ' / ' + date;
          const title = document.createElement('h2'); title.textContent = String(item.title || 'Sem título');
          const description = document.createElement('p'); description.textContent = String(item.description || '');
          article.append(tag,title,description);
          list.append(article);
        });
      })
      .catch(() => { list.innerHTML = '<div class="empty-view"><h3>Novidades indisponíveis.</h3><p>Não foi possível carregar as notícias. Abra o site no GitHub Pages ou em um servidor HTTP.</p></div>'; });
  }
})();
