// Só baixa o jogo (~40 MB) quando a pessoa pede.
(() => {
  'use strict';
  const EN = document.documentElement.lang === 'en';
  const JOGO = '/alicia/arquivos/jogo/index.html';
  const quadro = document.getElementById('quadro');
  const comecar = document.getElementById('comecar');
  const telaCheia = document.getElementById('telacheia');

  comecar.addEventListener('click', async () => {
    const resposta = await fetch(JOGO, { method: 'HEAD' }).catch(() => null);
    if (!resposta || !resposta.ok) {
      quadro.querySelector('.al-carregando').textContent = EN ? 'The game has not been uploaded to this server yet. Please try again later.' : 'O jogo ainda não foi enviado para este servidor. Tente mais tarde.';
      return;
    }
    const jogo = document.createElement('iframe');
    jogo.src = JOGO;
    jogo.title = EN ? "Alícia's Adventures" : 'As Aventuras de Alícia';
    jogo.allow = 'fullscreen; autoplay';
    quadro.replaceChildren(jogo);
    jogo.addEventListener('load', () => jogo.focus());
    telaCheia.hidden = !quadro.requestFullscreen;
  });

  telaCheia.addEventListener('click', () => quadro.requestFullscreen());
})();
