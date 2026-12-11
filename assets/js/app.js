const config = window.BLOCK_CITY || {};
const byId = (id) => document.getElementById(id);
const setText = (id, value) => {
  const element = byId(id);
  if (element) element.textContent = value;
};
const address = String(config.address || '').trim();
const version = String(config.version || '1.21.5');
const bedrockPort = String(config.bedrockPort || '19132');
document.querySelectorAll('[data-bedrock-port]').forEach((element) => {
  element.textContent = bedrockPort;
});
// Os links HTML continuam funcionando sem JavaScript; a configuração prevalece quando válida.
try {
  const discord = new URL(config.discordUrl);
  if (
    discord.protocol === 'https:' &&
    ['discord.gg', 'discord.com', 'www.discord.com'].includes(discord.hostname)
  ) {
    document.querySelectorAll('[data-discord-link]').forEach((link) => {
      link.href = discord.href;
    });
  }
} catch {
  /* Preserva os endereços fornecidos no HTML. */
}
function selectForManualCopy(element) {
  if (!element) return;
  const range = document.createRange();
  range.selectNodeContents(element);
  const selection = window.getSelection();
  if (selection) {
    selection.removeAllRanges();
    selection.addRange(range);
  }
}
const copyButton = byId('copy-ip');
if (address) {
  setText('server-address', address);
  if (copyButton) {
    copyButton.disabled = false;
    copyButton.textContent = 'Copiar IP';
  }
  setText(
    'faq-ip',
    'O endereço é ' + address + '. Use o botão Copiar IP para adicionar no Minecraft.',
  );
}
if (config.edition) setText('server-edition', config.edition);
if (config.version) setText('server-version', config.version);
if (config.bedrockPort && byId('port-row')) {
  byId('port-row').hidden = false;
  setText('server-port', config.bedrockPort);
}
if (copyButton)
  copyButton.addEventListener('click', async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setText('copy-feedback', 'IP copiado. Cole no endereço do servidor no Minecraft.');
      copyButton.textContent = 'IP copiado!';
      copyButton.classList.add('copy-success');
      animateElement(
        copyButton,
        [{ transform: 'scale(1)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }],
        { duration: 240 },
      );
      clearTimeout(copyButton.resetTimer);
      copyButton.resetTimer = setTimeout(() => {
        copyButton.textContent = 'Copiar IP';
        copyButton.classList.remove('copy-success');
      }, 2400);
    } catch {
      setText('copy-feedback', 'Copie manualmente o endereço selecionado acima.');
      selectForManualCopy(byId('server-address'));
    }
  });
const guides = {
  java: {
    title: 'Como adicionar no Java',
    steps: [
      'Abra o Minecraft Java ' + version + '.',
      'Entre em Multijogador e clique em Adicionar servidor.',
      'Use o nome BlockCity e o endereço ' + address + '.',
      'Salve, selecione BlockCity e clique em Entrar no servidor.',
    ],
  },
  bedrock: {
    title: 'Como adicionar no Bedrock',
    steps: [
      'Confira a versão Bedrock compatível no Discord. Sua plataforma precisa permitir servidores externos.',
      'Abra Jogar, depois Servidores e Adicionar servidor.',
      'Use o nome BlockCity, o endereço ' + address + ' e a porta ' + bedrockPort + '.',
      'Salve e selecione o servidor para conectar.',
    ],
  },
};
const tabs = [...document.querySelectorAll('[data-edition]')];
function selectEdition(tab) {
  const guide = guides[tab.dataset.edition];
  tabs.forEach((item) => {
    item.setAttribute('aria-selected', String(item === tab));
    item.tabIndex = item === tab ? 0 : -1;
  });
  byId('guide-panel').setAttribute('aria-labelledby', tab.id);
  setText('guide-title', guide.title);
  byId('guide-steps').replaceChildren(
    ...guide.steps.map((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }),
  );
  animateElement(
    byId('guide-panel'),
    [
      { opacity: 0.3, transform: 'translateY(5px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
    { duration: 200 },
  );
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectEdition(tab));
  tab.addEventListener('keydown', (event) => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      selectEdition(tabs[next]);
      tabs[next].focus();
    }
  });
});
const menu = document.querySelector('.menu-button');
const navigation = byId('navigation');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Abrir menu');
  navigation.classList.remove('open');
}
if (menu && navigation) {
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
    menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });
  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.documentElement.classList.add('menu-ready');
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target) && !navigation.contains(event.target)) closeMenu();
  });
  const mobileMenu = window.matchMedia('(max-width: 960px)');
  mobileMenu.addEventListener('change', () => {
    if (mobileMenu.matches && navigation.contains(document.activeElement)) menu.focus();
    closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
}
setText('year', new Date().getFullYear());

// Movimento progressivo: o conteúdo continua visível sem JavaScript.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const runningAnimations = new Set();
function animateElement(element, frames, options = {}) {
  if (!element || motionPreference.matches || typeof element.animate !== 'function') return;
  const animation = element.animate(frames, {
    duration: 380,
    easing: 'cubic-bezier(.2,.7,.2,1)',
    ...options,
  });
  runningAnimations.add(animation);
  const release = () => runningAnimations.delete(animation);
  animation.addEventListener('finish', release, { once: true });
  animation.addEventListener('cancel', release, { once: true });
}
function reveal(element, delay = 0) {
  animateElement(
    element,
    [
      { opacity: 0, transform: 'translateY(16px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
    { duration: 480, delay },
  );
}
let revealObserver;
if ('IntersectionObserver' in window && !motionPreference.matches) {
  revealObserver = new IntersectionObserver(
    (entries) => {
      let sequence = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target, Math.min(sequence++ * 55, 165));
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.08 },
  );
  document
    .querySelectorAll(
      '.server-bar, .home-columns > section, .community-board, .mode-card, .balance-art, .economy-features article, .vip-card, .connection-card, .mission-grid article, .command-panel',
    )
    .forEach((element) => revealObserver.observe(element));
}
// Mudança de preferência é respeitada sem recarregar a página.
motionPreference.addEventListener('change', () => {
  if (motionPreference.matches) {
    if (revealObserver) revealObserver.disconnect();
    runningAnimations.forEach((animation) => animation.cancel());
    runningAnimations.clear();
  }
});
document.querySelectorAll('.questions details').forEach((details) => {
  details.addEventListener('toggle', () => {
    if (details.open)
      animateElement(
        details.querySelector('p'),
        [
          { opacity: 0, transform: 'translateY(-5px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 220 },
      );
  });
});

// Répertoire de comandos: busca local, sem rede e sem retirar o foco do campo.
const commandSearch = byId('command-search');
const commandRows = [...document.querySelectorAll('.command-row')];
const categoryButtons = [...document.querySelectorAll('[data-command-filter]')];
const normalizeSearch = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .trim();
let selectedCategory = 'all';
function filterCommands() {
  const terms = normalizeSearch(commandSearch.value).split(/\s+/).filter(Boolean);
  let visibleCount = 0;
  commandRows.forEach((row) => {
    const text = normalizeSearch(row.textContent);
    const matches =
      (selectedCategory === 'all' || row.dataset.category === selectedCategory) &&
      terms.every((term) => text.includes(term));
    row.hidden = !matches;
    if (matches) visibleCount++;
  });
  setText(
    'command-count',
    visibleCount + (visibleCount === 1 ? ' comando encontrado' : ' comandos encontrados'),
  );
  byId('command-empty').hidden = visibleCount !== 0;
  setText('command-feedback', '');
}
if (commandSearch) {
  byId('command-tools').hidden = false;
  commandSearch.addEventListener('input', filterCommands);
  categoryButtons.forEach((button) =>
    button.addEventListener('click', () => {
      selectedCategory = button.dataset.commandFilter;
      categoryButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      filterCommands();
    }),
  );
  byId('reset-command-search').addEventListener('click', () => {
    commandSearch.value = '';
    selectedCategory = 'all';
    categoryButtons.forEach((item) =>
      item.setAttribute('aria-pressed', String(item.dataset.commandFilter === 'all')),
    );
    filterCommands();
    commandSearch.focus();
  });
  document.querySelectorAll('[data-copy-command]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const command = button.dataset.copyCommand;
      try {
        await navigator.clipboard.writeText(command);
        setText('command-feedback', command + ' copiado. Cole no chat do Minecraft.');
        button.textContent = 'Copiado!';
        button.classList.add('copy-success');
        clearTimeout(button.resetTimer);
        button.resetTimer = setTimeout(() => {
          button.textContent = 'Copiar';
          button.classList.remove('copy-success');
        }, 2200);
      } catch {
        selectForManualCopy(byId(button.dataset.copyTarget));
        setText('command-feedback', 'Selecione e copie manualmente: ' + command);
      }
    });
  });
  filterCommands();
}

// Lista de entrada: somente preferências locais, sem cadastro ou envio de dados.
const onboardingBoxes = [...document.querySelectorAll('[data-onboarding]')];
const onboardingKey = 'blockcity.onboarding.v1';
if (onboardingBoxes.length) {
  let canSave = true;
  try {
    const saved = JSON.parse(localStorage.getItem(onboardingKey) || '{}');
    onboardingBoxes.forEach((box) => {
      box.checked = saved?.[box.dataset.onboarding] === true;
    });
  } catch {
    canSave = false;
  }
  function showChecklistProgress() {
    const done = onboardingBoxes.filter((box) => box.checked).length;
    setText(
      'checklist-progress',
      done +
        ' de ' +
        onboardingBoxes.length +
        ' passos concluídos' +
        (done === onboardingBoxes.length ? '. Tudo pronto!' : ''),
    );
    byId('reset-checklist').disabled = done === 0;
    if (!canSave)
      document.querySelector('.local-note').textContent =
        'As marcações ficam disponíveis nesta página; o armazenamento local está indisponível.';
  }
  onboardingBoxes.forEach((box) =>
    box.addEventListener('change', () => {
      try {
        localStorage.setItem(
          onboardingKey,
          JSON.stringify(
            Object.fromEntries(
              onboardingBoxes.map((item) => [item.dataset.onboarding, item.checked]),
            ),
          ),
        );
      } catch {
        canSave = false;
      }
      showChecklistProgress();
    }),
  );
  byId('reset-checklist').hidden = false;
  byId('reset-checklist').addEventListener('click', () => {
    onboardingBoxes.forEach((box) => {
      box.checked = false;
    });
    try {
      localStorage.removeItem(onboardingKey);
    } catch {
      canSave = false;
    }
    showChecklistProgress();
  });
  showChecklistProgress();
}
