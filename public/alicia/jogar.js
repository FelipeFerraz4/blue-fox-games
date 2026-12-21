// Só baixa o jogo (~40 MB) quando a pessoa pede.
(() => {
  'use strict';
  const LANG = document.documentElement.lang.slice(0, 2);
  const JOGO = '/alicia/arquivos/jogo/index.html';
  const quadro = document.getElementById('quadro');
  const comecar = document.getElementById('comecar');
  const telaCheia = document.getElementById('telacheia');

  comecar.addEventListener('click', async () => {
    const resposta = await fetch(JOGO, { method: 'HEAD' }).catch(() => null);
    if (!resposta || !resposta.ok) {
      quadro.querySelector('.al-carregando').textContent = { en: 'The game has not been uploaded to this server yet. Please try again later.', es: 'El juego aún no se ha subido a este servidor. Inténtalo más tarde.' }[LANG] || 'O jogo ainda não foi enviado para este servidor. Tente mais tarde.';
      return;
    }
    const jogo = document.createElement('iframe');
    jogo.src = JOGO;
    jogo.title = { en: "Alícia's Adventures", es: 'Las Aventuras de Alícia' }[LANG] || 'As Aventuras de Alícia';
    jogo.allow = 'fullscreen; autoplay';
    quadro.replaceChildren(jogo);
    jogo.addEventListener('load', () => jogo.focus());
    telaCheia.hidden = !quadro.requestFullscreen;
  });

  telaCheia.addEventListener('click', () => quadro.requestFullscreen());
})();
