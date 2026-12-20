/* Blue Fox Games · layout público compartilhado
 * Injeta header, gaveta mobile, rodapé e modal de login em todas as páginas.
 * Uso: <div id="site-header" data-active="home|games|about|updates"></div> e <div id="site-footer"></div>.
 * Qualquer elemento com [data-login] abre o modal de login. */
(() => {
  'use strict';

  // Idioma da página (<html lang>): textos do cabeçalho e do rodapé. Idioma novo = uma entrada em TEXTS.
  const LANG = (document.documentElement.lang || 'pt').slice(0, 2).toLowerCase();
  const TEXTS = {
    pt: { home: 'Início', games: 'Jogos', alicia: 'Alícia', about: 'Sobre', updates: 'Atualizações', privacy: 'Privacidade', terms: 'Termos de Uso', rights: 'Todos os direitos reservados.', openMenu: 'Abrir menu', closeMenu: 'Fechar menu', login: 'Login', loginFull: 'Fazer Login', nav: 'Navegação principal' },
    en: { home: 'Home', games: 'Games', alicia: 'Alícia', about: 'About', updates: 'Updates', privacy: 'Privacy', terms: 'Terms of Use', rights: 'All rights reserved.', openMenu: 'Open menu', closeMenu: 'Close menu', login: 'Log in', loginFull: 'Log in', nav: 'Main navigation' },
  };
  const T = TEXTS[LANG] || TEXTS.pt;
  // Em páginas em inglês os links legais vão direto para a versão em inglês; nas demais, a página
  // /legal/privacy escolhe o idioma do navegador.
  const LEGAL_BASE = LANG === 'en' ? '/legal/en' : '/legal';

  const NAV = [
    { key: 'home', href: '/', label: T.home },
    { key: 'games', href: '/jogos', label: T.games },
    { key: 'alicia', href: '/alicia/', label: T.alicia },
    { key: 'about', href: '/sobre', label: T.about },
    { key: 'updates', href: '/atualizacoes', label: T.updates },
  ];

  const USER_ICON =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

  const brand = (small = false) => `
    <a href="/" class="sh-brand">
      <span class="sh-logo"${small ? ' style="width:40px;height:40px"' : ''}><img src="/bluefox-games-logo.png" alt="" /></span>
      <span class="sh-info">
        <span class="sh-title"${small ? ' style="font-size:1rem"' : ''}>BlueFox</span>
        <span class="sh-tag">Games</span>
      </span>
    </a>`;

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
            <button type="button" class="btn-login-header" data-login>${USER_ICON}<span>${T.login}</span></button>
            <button type="button" class="hamburger" id="drawer-open" aria-label="${T.openMenu}"><span></span><span></span><span></span></button>
          </div>
        </div>
      </header>
      <div class="drawer-backdrop" id="drawer-backdrop" hidden></div>
      <aside class="drawer" id="drawer" aria-label="Menu">
        <div class="drawer-head">
          ${brand(true)}
          <button type="button" class="drawer-close" id="drawer-close" aria-label="${T.closeMenu}">✕</button>
        </div>
        <nav class="drawer-nav">${links('drawer-link')}</nav>
        <div class="drawer-foot">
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
          <nav class="footer-links" aria-label="Rodapé">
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
        <button type="button" class="modal-close" data-close aria-label="Fechar">✕</button>
        <div class="modal-logo"><img src="/bluefox-games-logo.png" alt="" /></div>
        <h2 id="login-title">Entrar com Blue Fox ID</h2>
        <p>Em breve você poderá entrar com a mesma conta do ecossistema Blue Fox para salvar seu histórico de partidas e aparecer no ranking. Por enquanto, todos os jogos funcionam como convidado, sem cadastro.</p>
        <div class="modal-actions">
          <a href="/memoria" class="btn-primary-lg btn-block">Jogar como convidado</a>
          <button type="button" class="btn-secondary-lg btn-block btn-disabled" disabled>${USER_ICON}<span>Login em breve</span></button>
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

  const header = document.getElementById('site-header');
  const footer = document.getElementById('site-footer');
  if (header) renderHeader(header);
  if (footer) renderFooter(footer);
  setupLoginModal();
})();
