#!/usr/bin/env node
/**
 * Gera as páginas legais (política de privacidade e termos de uso) a partir de legal/.
 *
 *   legal/idiomas.json            idiomas (só os com "pronto": true são publicados)
 *   legal/entidade.json           dados de quem responde pelo serviço (preencher antes de publicar)
 *   legal/versao.json             versão e data de vigência
 *   legal/<idioma>/ui.json        textos da página (títulos, rótulos)
 *   legal/<idioma>/privacy.md     os documentos, em Markdown simples; {{campo}} vem de entidade.json
 *   legal/<idioma>/terms.md
 *
 * Saída em public/legal/: <idioma>/privacy.html, <idioma>/terms.html, privacy.html e terms.html
 * (escolhem o idioma do navegador) e index.html.
 *
 *   node scripts/build-legal.mjs            gera e avisa dos campos pendentes
 *   node scripts/build-legal.mjs --check    só confere (idiomas completos e com as mesmas seções)
 *   node scripts/build-legal.mjs --strict   falha se houver campo pendente (use antes de publicar)
 *
 * Para um idioma novo: copie legal/pt para legal/<codigo>, traduza, e acrescente em idiomas.json.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const LEGAL = join(RAIZ, 'legal');
const SAIDA = join(RAIZ, 'public', 'legal');
const DOCS = ['privacy', 'terms'];
const args = new Set(process.argv.slice(2));

const json = (caminho) => JSON.parse(readFileSync(caminho, 'utf8'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const idiomas = json(join(LEGAL, 'idiomas.json')).filter((i) => i.pronto);
const entidade = json(join(LEGAL, 'entidade.json'));
const versao = json(join(LEGAL, 'versao.json'));
const referencia = idiomas[0].codigo;
const erros = [];
let pendentes = 0;

// ---------------------------------------------------------------- Markdown simples
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function inline(texto, ui) {
  let t = esc(texto);
  t = t.replace(/\{\{(\w+)\}\}/g, (_, chave) => {
    const valor = entidade[chave];
    if (valor === undefined) { erros.push(`campo desconhecido {{${chave}}}`); return `{{${chave}}}`; }
    if (valor === null || valor === '') { pendentes++; return `<mark class="lg-pendente">[${esc(ui.pendente)}: ${chave}]</mark>`; }
    return esc(String(valor));
  });
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, rotulo, url) => {
    const externo = /^https?:/.test(url);
    return `<a href="${url}"${externo ? ' target="_blank" rel="noopener noreferrer"' : ''}>${rotulo}</a>`;
  });
  return t;
}

function markdown(fonte, ui) {
  const linhas = fonte.replace(/\r/g, '').split('\n');
  const html = [];
  const titulos = [];
  let i = 0;
  while (i < linhas.length) {
    const linha = linhas[i];
    if (!linha.trim()) { i++; continue; }
    const h = /^(#{2,3})\s+(.*)$/.exec(linha);
    if (h) {
      const nivel = h[1].length;
      const texto = h[2].trim();
      const id = slug(texto.replace(/^\d+\.\s*/, ''));
      if (nivel === 2) titulos.push({ id, texto });
      html.push(`<h${nivel} id="${id}">${inline(texto, ui)}</h${nivel}>`);
      i++; continue;
    }
    if (/^>/.test(linha)) {
      const bloco = [];
      while (i < linhas.length && /^>/.test(linhas[i])) { bloco.push(linhas[i].replace(/^>\s?/, '')); i++; }
      html.push(`<aside class="lg-resumo">${markdown(bloco.join('\n'), ui).html}</aside>`);
      continue;
    }
    if (/^\|/.test(linha)) {
      const linhasTabela = [];
      while (i < linhas.length && /^\|/.test(linhas[i])) { linhasTabela.push(linhas[i]); i++; }
      const celulas = (l) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const [cab, , ...corpo] = linhasTabela;
      html.push('<div class="lg-tabela"><table><thead><tr>' + celulas(cab).map((c) => `<th>${inline(c, ui)}</th>`).join('') + '</tr></thead><tbody>'
        + corpo.map((l) => '<tr>' + celulas(l).map((c) => `<td>${inline(c, ui)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if (/^(-|\d+\.)\s+/.test(linha)) {
      const ordenada = /^\d+\./.test(linha);
      const itens = [];
      while (i < linhas.length && /^(-|\d+\.)\s+/.test(linhas[i])) {
        let item = linhas[i].replace(/^(-|\d+\.)\s+/, '');
        i++;
        while (i < linhas.length && /^\s{2,}\S/.test(linhas[i])) { item += ' ' + linhas[i].trim(); i++; }
        itens.push(`<li>${inline(item, ui)}</li>`);
      }
      html.push(`<${ordenada ? 'ol' : 'ul'}>${itens.join('')}</${ordenada ? 'ol' : 'ul'}>`);
      continue;
    }
    const paragrafo = [];
    while (i < linhas.length && linhas[i].trim() && !/^(#{2,3}\s|>|\||-\s|\d+\.\s)/.test(linhas[i])) { paragrafo.push(linhas[i].trim()); i++; }
    html.push(`<p>${inline(paragrafo.join(' '), ui)}</p>`);
  }
  return { html: html.join('\n'), titulos };
}

// ---------------------------------------------------------------- Páginas
const dataPor = (lang) => new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(versao.data + 'T00:00:00Z'));

function pagina({ lang, titulo, descricao, corpo, alternativas, canonico }) {
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(titulo)} · BlueFox Games</title>
  <meta name="description" content="${esc(descricao)}" />
  <link rel="canonical" href="${canonico}" />
${alternativas}  <link rel="icon" href="/bluefox-games-favicon.png" type="image/png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/site.css" />
  <link rel="stylesheet" href="/legal/legal.css" />
</head>
<body class="site">
  <!-- GERADO por scripts/build-legal.mjs a partir de legal/. Não edite este arquivo. -->
  <div id="site-header" data-active="none"></div>
${corpo}
  <div id="site-footer"></div>
  <script src="/site.js"></script>
</body>
</html>
`;
}

function documento(idioma, doc, ui, fonte) {
  const { html, titulos } = markdown(fonte, ui);
  const textos = ui.docs[doc];
  const outro = DOCS.find((d) => d !== doc);
  const alternativas = idiomas
    .map((i) => `  <link rel="alternate" hreflang="${i.lang}" href="/legal/${i.codigo}/${doc}" />\n`).join('');
  const seletor = idiomas.map((i) => i.codigo === idioma.codigo
    ? `<span class="lg-idioma ativo" aria-current="true">${esc(i.nome)}</span>`
    : `<a class="lg-idioma" href="/legal/${i.codigo}/${doc}" hreflang="${i.lang}" lang="${i.lang}">${esc(i.nome)}</a>`).join('');
  const corpo = `  <main>
    <section class="page-hero">
      <div class="section-badge">${esc(ui['selo_' + doc])}</div>
      <h1 class="page-title">${esc(textos.titulo)}</h1>
      <p class="page-subtitle">${esc(ui.atualizado)}: <strong>${esc(dataPor(idioma.lang))}</strong> · ${esc(ui.versao)} ${esc(versao.versao)}</p>
    </section>
    <div class="page-body lg-corpo">
      <nav class="lg-barra" aria-label="${esc(ui.idioma)}"><span>${esc(ui.idioma)}:</span> ${seletor}</nav>
      <nav class="lg-indice" aria-label="${esc(ui.indice)}">
        <strong>${esc(ui.indice)}</strong>
        <ol>${titulos.map((t) => `<li><a href="#${t.id}">${esc(t.texto.replace(/^\d+\.\s*/, ''))}</a></li>`).join('')}</ol>
      </nav>
      <article class="lg-texto">
${html}
      </article>
      <nav class="lg-outros" aria-label="${esc(ui.outros)}">
        <strong>${esc(ui.outros)}:</strong> <a href="/legal/${idioma.codigo}/${outro}">${esc(ui.docs[outro].titulo)}</a>
      </nav>
    </div>
  </main>
`;
  return pagina({ lang: idioma.lang, titulo: textos.titulo, descricao: textos.descricao, corpo, alternativas, canonico: `/legal/${idioma.codigo}/${doc}` });
}

function redirecionador(doc, titulos) {
  const codigos = idiomas.map((i) => i.codigo);
  const links = idiomas.map((i) => `<li><a href="/legal/${i.codigo}/${doc}" hreflang="${i.lang}" lang="${i.lang}">${esc(i.nome)}: ${esc(titulos[i.codigo])}</a></li>`).join('');
  return `<!doctype html>
<html lang="${idiomas[0].lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(titulos[referencia])} · BlueFox Games</title>
  <meta name="robots" content="noindex" />
  <link rel="stylesheet" href="/legal/legal.css" />
  <script>
    (function () {
      var suportados = ${JSON.stringify(codigos)};
      var preferidos = navigator.languages || [navigator.language || '${referencia}'];
      var escolhido = '${referencia}';
      for (var i = 0; i < preferidos.length; i++) {
        var base = String(preferidos[i]).toLowerCase().split('-')[0];
        if (suportados.indexOf(base) >= 0) { escolhido = base; break; }
      }
      location.replace('/legal/' + escolhido + '/${doc}');
    })();
  </script>
</head>
<body class="lg-simples"><main><ul>${links}</ul></main></body>
</html>
`;
}

function indice(uis) {
  const cartoes = idiomas.map((i) => {
    const ui = uis[i.codigo];
    return `<section class="lg-cartao" lang="${i.lang}"><h2>${esc(i.nome)}</h2><ul>${DOCS.map((d) => `<li><a href="/legal/${i.codigo}/${d}">${esc(ui.docs[d].titulo)}</a></li>`).join('')}</ul></section>`;
  }).join('');
  return `<!doctype html>
<html lang="${idiomas[0].lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Legal · BlueFox Games</title>
  <link rel="stylesheet" href="/legal/legal.css" />
</head>
<body class="lg-simples"><main><h1>BlueFox Games · Legal</h1><div class="lg-cartoes">${cartoes}</div></main></body>
</html>
`;
}

// ---------------------------------------------------------------- Execução
const uis = {};
const fontes = {};
for (const idioma of idiomas) {
  const pasta = join(LEGAL, idioma.codigo);
  if (!existsSync(join(pasta, 'ui.json'))) { erros.push(`${idioma.codigo}: falta ui.json`); continue; }
  uis[idioma.codigo] = json(join(pasta, 'ui.json'));
  for (const doc of DOCS) {
    const arquivo = join(pasta, `${doc}.md`);
    if (!existsSync(arquivo)) { erros.push(`${idioma.codigo}: falta ${doc}.md`); continue; }
    fontes[`${idioma.codigo}/${doc}`] = readFileSync(arquivo, 'utf8');
  }
}
// Todos os idiomas precisam ter as mesmas seções que o idioma de referência.
for (const doc of DOCS) {
  const ref = (fontes[`${referencia}/${doc}`] ?? '').split('\n').filter((l) => /^## /.test(l)).length;
  for (const idioma of idiomas) {
    const n = (fontes[`${idioma.codigo}/${doc}`] ?? '').split('\n').filter((l) => /^## /.test(l)).length;
    if (n !== ref) erros.push(`${idioma.codigo}/${doc}: ${n} seções, mas ${referencia} tem ${ref}`);
  }
}
if (erros.length) { console.error('Erros nos textos legais:\n- ' + erros.join('\n- ')); process.exit(1); }

if (args.has('--check')) console.log(`OK: ${idiomas.length} idiomas (${idiomas.map((i) => i.codigo).join(', ')}), ${DOCS.length} documentos cada.`);
else {
  rmSync(join(SAIDA), { recursive: true, force: true, maxRetries: 0 });
  mkdirSync(SAIDA, { recursive: true });
  // legal.css fica versionado ao lado dos HTMLs gerados.
  writeFileSync(join(SAIDA, 'legal.css'), readFileSync(join(LEGAL, 'legal.css'), 'utf8'));
  for (const idioma of idiomas) {
    mkdirSync(join(SAIDA, idioma.codigo), { recursive: true });
    for (const doc of DOCS) {
      writeFileSync(join(SAIDA, idioma.codigo, `${doc}.html`), documento(idioma, doc, uis[idioma.codigo], fontes[`${idioma.codigo}/${doc}`]));
    }
  }
  for (const doc of DOCS) {
    writeFileSync(join(SAIDA, `${doc}.html`), redirecionador(doc, Object.fromEntries(idiomas.map((i) => [i.codigo, uis[i.codigo].docs[doc].titulo]))));
  }
  writeFileSync(join(SAIDA, 'index.html'), indice(uis));
  console.log(`Gerado em public/legal/: ${idiomas.length} idiomas × ${DOCS.length} documentos.`);
}

if (pendentes) {
  const msg = `${pendentes} ocorrência(s) de campos pendentes em legal/entidade.json: ${Object.entries(entidade).filter(([, v]) => v === null || v === '').map(([k]) => k).join(', ')}`;
  if (args.has('--strict')) { console.error('ERRO (--strict): ' + msg); process.exit(1); }
  console.warn('AVISO: ' + msg + '. Preencha antes de publicar.');
}
