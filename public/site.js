/* Blue Fox Games · layout público compartilhado
 * Injeta header, gaveta mobile, rodapé e modal de login em todas as páginas.
 * Uso: <div id="site-header" data-active="home|games|about|updates"></div> e <div id="site-footer"></div>.
 * Qualquer elemento com [data-login] abre o modal de login. */
(() => {
  'use strict';

  // Idioma da página (<html lang>): textos do cabeçalho e do rodapé. Idioma novo = uma entrada em TEXTS.
  const LANG = (document.documentElement.lang || 'pt').slice(0, 2).toLowerCase();
  const TEXTS = {
    pt: { home: 'Início', games: 'Jogos', alicia: 'Alícia', about: 'Sobre', updates: 'Atualizações', privacy: 'Privacidade', terms: 'Termos de Uso', rights: 'Todos os direitos reservados.', openMenu: 'Abrir menu', closeMenu: 'Fechar menu', login: 'Login', loginFull: 'Fazer Login', nav: 'Navegação principal', language: 'Idioma', footerNav: 'Rodapé', menu: 'Menu', modalTitle: 'Entrar com Blue Fox ID', modalText: 'Em breve você poderá entrar com a mesma conta do ecossistema Blue Fox para salvar seu histórico de partidas e aparecer no ranking. Por enquanto, todos os jogos funcionam como convidado, sem cadastro.', guest: 'Jogar como convidado', soon: 'Login em breve', close: 'Fechar' },
    en: { home: 'Home', games: 'Games', alicia: 'Alícia', about: 'About', updates: 'Updates', privacy: 'Privacy', terms: 'Terms of Use', rights: 'All rights reserved.', openMenu: 'Open menu', closeMenu: 'Close menu', login: 'Log in', loginFull: 'Log in', nav: 'Main navigation', language: 'Language', footerNav: 'Footer', menu: 'Menu', modalTitle: 'Sign in with Blue Fox ID', modalText: 'Soon you will be able to sign in with the same account used across the Blue Fox ecosystem to save your match history and appear on the leaderboard. For now, every game works as a guest, with no sign-up.', guest: 'Play as a guest', soon: 'Login coming soon', close: 'Close' },
    es: { home: 'Inicio', games: 'Juegos', alicia: 'Alícia', about: 'Acerca de', updates: 'Novedades', privacy: 'Privacidad', terms: 'Términos de Uso', rights: 'Todos los derechos reservados.', openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', login: 'Iniciar sesión', loginFull: 'Iniciar sesión', nav: 'Navegación principal', language: 'Idioma', footerNav: 'Pie de página', menu: 'Menú', modalTitle: 'Entra con Blue Fox ID', modalText: 'Pronto podrás entrar con la misma cuenta del ecosistema Blue Fox para guardar tu historial de partidas y aparecer en el ranking. Por ahora, todos los juegos funcionan como invitado, sin registro.', guest: 'Jugar como invitado', soon: 'Inicio de sesión pronto', close: 'Cerrar' },
  };
  const T = TEXTS[LANG] || TEXTS.pt;

  // Páginas com versão nos dois idiomas (português na raiz, inglês em /en/). O seletor de idioma e os
  // links do menu usam esta tabela. Página nova traduzida = uma linha aqui.
  const ROUTES = [
    { pt: '/', en: '/en/', es: '/es/' },
    { pt: '/jogos', en: '/en/games', es: '/es/juegos' },
    { pt: '/sobre', en: '/en/about', es: '/es/acerca' },
    { pt: '/atualizacoes', en: '/en/updates', es: '/es/novedades' },
    { pt: '/alicia/', en: '/en/alicia/', es: '/es/alicia/' },
    { pt: '/alicia/jogar', en: '/en/alicia/play', es: '/es/alicia/jugar' },
    { pt: '/alicia/baixar', en: '/en/alicia/download', es: '/es/alicia/descargar' },
    { pt: '/alicia/detonado', en: '/en/alicia/walkthrough', es: '/es/alicia/guia' },
  ];
  const LANGS = [
    { code: 'pt', label: 'PT', name: 'Português', lang: 'pt-BR' },
    { code: 'en', label: 'EN', name: 'English', lang: 'en' },
    { code: 'es', label: 'ES', name: 'Español', lang: 'es' },
  ];
  const KEY_LANG = 'bf-lang'; // mesma chave do Blue Fox Aquarismo
  const norm = (p) => (p.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1') || '/');
  const here = ROUTES.find((r) => norm(r[LANG]) === norm(location.pathname));
  // Link de uma página do site no idioma atual (as sem tradução, como os jogos, ficam como estão).
  const to = (ptPath) => {
    const r = ROUTES.find((x) => x.pt === ptPath);
    return r && r[LANG] ? r[LANG] : ptPath;
  };
  const store = (code) => { try { localStorage.setItem(KEY_LANG, code); } catch { /* sem armazenamento */ } };
  const stored = () => { try { return localStorage.getItem(KEY_LANG); } catch { return null; } };
  // Primeira visita a uma página em português com o navegador em inglês: leva para a versão em inglês.
  const wanted = (navigator.language || '').slice(0, 2).toLowerCase();
  if (here && LANG === 'pt' && !stored() && (wanted === 'en' || wanted === 'es')) {
    store(wanted);
    location.replace(here[wanted] + location.search + location.hash);
  }
  // Em páginas em inglês os links legais vão direto para a versão em inglês; nas demais, a página
  // /legal/privacy escolhe o idioma do navegador.
  const LEGAL_BASE = LANG === 'pt' ? '/legal' : `/legal/${LANG}`;

  const NAV = [
    { key: 'home', href: to('/'), label: T.home },
    { key: 'games', href: to('/jogos'), label: T.games },
    { key: 'alicia', href: to('/alicia/'), label: T.alicia },
    { key: 'about', href: to('/sobre'), label: T.about },
    { key: 'updates', href: to('/atualizacoes'), label: T.updates },
  ];

  const USER_ICON =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

  const brand = (small = false) => `
    <a href="${to('/')}" class="sh-brand">
      <span class="sh-logo"${small ? ' style="width:40px;height:40px"' : ''}><img src="/bluefox-games-logo.png" alt="" /></span>
      <span class="sh-info">
        <span class="sh-title"${small ? ' style="font-size:1rem"' : ''}>BlueFox</span>
        <span class="sh-tag">Games</span>
      </span>
    </a>`;

  // Seletor de idioma: só aparece nas páginas que existem nos dois idiomas.
  function langSwitch(cls) {
    if (!here) return '';
    return `<div class="${cls}" role="group" aria-label="${T.language}">${LANGS.map((l) => {
      const href = here[l.code];
      return l.code === LANG
        ? `<span class="sh-lang-item current" aria-current="true" lang="${l.lang}" title="${l.name}">${l.label}</span>`
        : `<a class="sh-lang-item" href="${href}" data-lang="${l.code}" hreflang="${l.lang}" lang="${l.lang}" title="${l.name}">${l.label}</a>`;
    }).join('')}</div>`;
  }

  function renderHeader(mount) {
    const active = mount.dataset.active;
    const links = (cls) =>
      NAV.map((n) => `<a href="${n.href}" class="${cls}${n.key === active ? ' active' : ''}">${n.label}</a>`).join('');

    mount.outerHTML = `
      <header class="site-header">
        <div class="site-header-inner">
          ${brand()}
          <nav class="sh-nav" aria-label="${T.nav}">${links('sh-link')}</nav>
          <div class="sh-actions">
            ${langSwitch('sh-lang')}
            <button type="button" class="btn-login-header" data-login>${USER_ICON}<span>${T.login}</span></button>
            <button type="button" class="hamburger" id="drawer-open" aria-label="${T.openMenu}"><span></span><span></span><span></span></button>
          </div>
        </div>
      </header>
      <div class="drawer-backdrop" id="drawer-backdrop" hidden></div>
      <aside class="drawer" id="drawer" aria-label="${T.menu}">
        <div class="drawer-head">
          ${brand(true)}
          <button type="button" class="drawer-close" id="drawer-close" aria-label="${T.closeMenu}">✕</button>
        </div>
        <nav class="drawer-nav">${links('drawer-link')}</nav>
        <div class="drawer-foot">
          ${langSwitch('sh-lang drawer-lang')}
          <button type="button" class="btn-primary-lg btn-block" data-login>${USER_ICON}<span>${T.loginFull}</span></button>
        </div>
      </aside>`;

    const drawer = document.getElementById('drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const toggle = (open) => {
      drawer.classList.toggle('open', open);
      backdrop.hidden = !open;
      document.body.classList.toggle('no-scroll', open);
    };
    document.getElementById('drawer-open').addEventListener('click', () => toggle(true));
    document.getElementById('drawer-close').addEventListener('click', () => toggle(false));
    backdrop.addEventListener('click', () => toggle(false));
    drawer.addEventListener('click', (e) => e.target.closest('a, [data-login]') && toggle(false));
  }

  function renderFooter(mount) {
    mount.outerHTML = `
      <footer class="site-footer">
        <div class="site-footer-inner">
          <div class="footer-brand"><img src="/bluefox-games-logo.png" alt="" /><span>BlueFox Games</span></div>
          <nav class="footer-links" aria-label="${T.footerNav}">
            ${NAV.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}
            <a href="${LEGAL_BASE}/privacy">${T.privacy}</a>
            <a href="${LEGAL_BASE}/terms">${T.terms}</a>
            <button type="button" data-login>${T.login}</button>
          </nav>
          <div class="footer-copy">&copy; ${new Date().getFullYear()} Blue Fox Global Group &bull; ${T.rights}</div>
        </div>
      </footer>`;
  }

  // Login unificado (Keycloak / Blue Fox IAM) ainda não está ligado nos jogos:
  // o modal explica e oferece jogar como convidado.
  function setupLoginModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.hidden = true;
    modal.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="login-title">
        <button type="button" class="modal-close" data-close aria-label="${T.close}">✕</button>
        <div class="modal-logo"><img src="/bluefox-games-logo.png" alt="" /></div>
        <h2 id="login-title">${T.modalTitle}</h2>
        <p>${T.modalText}</p>
        <div class="modal-actions">
          <a href="/memoria" class="btn-primary-lg btn-block">${T.guest}</a>
          <button type="button" class="btn-secondary-lg btn-block btn-disabled" disabled>${USER_ICON}<span>${T.soon}</span></button>
        </div>
      </div>`;
    document.body.appendChild(modal);

    const close = () => {
      modal.hidden = true;
      document.body.classList.remove('no-scroll');
    };
    modal.addEventListener('click', (e) => (e.target === modal || e.target.closest('[data-close]')) && close());
    document.addEventListener('keydown', (e) => e.key === 'Escape' && !modal.hidden && close());
    document.addEventListener('click', (e) => {
      if (!e.target.closest('[data-login]')) return;
      e.preventDefault();
      modal.hidden = false;
      document.body.classList.add('no-scroll');
      modal.querySelector('.btn-primary-lg').focus();
    });
  }

  // Quem escolhe o idioma no seletor tem a escolha lembrada (e vale mais que o idioma do navegador).
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-lang]');
    if (a) store(a.dataset.lang);
  });

  const header = document.getElementById('site-header');
  const footer = document.getElementById('site-footer');
  if (header) renderHeader(header);
  if (footer) renderFooter(footer);
  setupLoginModal();
})();
