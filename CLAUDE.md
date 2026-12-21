# Blue Fox Games — Contexto para IA

Plataforma de jogos web single e multiplayer. **Estágio atual: protótipo** com um único jogo, o **Jogo da Memória 1x1 online** (duas pessoas em lugares diferentes, por turnos).

- **Stack**: NestJS 11 + `@nestjs/websockets` / Socket.IO 4. O próprio backend serve um cliente estático em vanilla JS (`public/`).
- **Porta**: 3001 · namespace WebSocket `/memory` · container `blue-fox-games` na `infra-net`.
- **Sem banco e sem login** no protótipo: salas em memória, jogador identificado por um UUID anônimo no `localStorage`.

## Estrutura

```
src/
├── main.ts                         # bootstrap + serve public/ como estático
├── app.module.ts
├── common/                         # rate-limiter.ts (janela deslizante, TS puro + spec) e client-ip.ts (X-Forwarded-For)
└── modules/memory/
    ├── memory-game.ts              # REGRAS em TS puro (sem Nest): embaralhar, virar, par/erro, vez, placar, revanche
    ├── memory-game.spec.ts         # testes das regras
    ├── rooms.service.ts            # salas em memória (código de 4 letras, limpeza após 30 min vazia)
    ├── memory.gateway.ts           # eventos Socket.IO ↔ MemoryGame, timer de esconder cartas
    └── memory.module.ts
public/                             # site estático servido pelo Nest (URLs limpas via `extensions: ['html']`)
├── index.html                      # /             Início (hero, destaque de jogos, recursos, resumo do sobre, CTA)
├── jogos.html + games.js           # /jogos        catálogo com filtros; **jogo novo = 1 item no array `BF_GAMES` de games.js**
├── sobre.html                      # /sobre        história, como o multiplayer funciona, ecossistema, login futuro
├── atualizacoes.html               # /atualizacoes roadmap em 3 colunas com abas (dados no array COLUMNS do próprio arquivo)
├── memoria.html + app.js + styles.css   # /memoria  o jogo (convites: /memoria?sala=CODE; /?sala= redireciona)
├── site.css                        # layout público, mesma linha da área pública do BlueFox Finance com acento roxo
└── site.js                         # injeta header/gaveta mobile/rodapé/modal de login: <div id="site-header" data-active="home|games|about|updates">
```

- **Página nova**: crie `public/<rota>.html` com `body.site`, `#site-header`, `#site-footer` e `site.js`, e adicione no array `NAV` do `site.js` se for para o menu.
- **Botão de login**: qualquer elemento com `[data-login]` abre o modal "Login em breve". O login real (Keycloak) ainda não está integrado.

## As Aventuras de Alícia (`/alicia/`)

Jogo Godot do repositório vizinho `as-aventuras-de-alicia`. Aqui ficam só as páginas, em `public/alicia/`: `index.html` (home), `jogar.html`, `baixar.html` e `detonado.html`.

- O jogo web e os downloads ficam em `public/alicia/arquivos/` (cerca de 110 MB, **fora do Git**). Gere e copie com `tools/publicar_no_site.sh` no repositório do jogo, que também atualiza o `detonado.html` (versionado; não edite à mão).
- **Na VPS** os arquivos precisam ser enviados à parte; o `docker-compose.prod.yml` monta a pasta no container:
  `rsync -av public/alicia/arquivos/ usuario@vps:~/apps/blue-fox/blue-fox-games/public/alicia/arquivos/`

## Idiomas do site (português, inglês e espanhol)

Português na raiz, inglês em `/en/` e espanhol em `/es/` (mesma convenção do Aquarismo), com slugs no idioma de cada um: `/en/games`, `/en/about`, `/en/updates`, `/en/alicia/{play,download,walkthrough}` e `/es/juegos`, `/es/acerca`, `/es/novedades`, `/es/alicia/{jugar,descargar,guia}` (a home é `/en/` e `/es/`).

- **Cada idioma é um HTML próprio** (`public/en/*.html` e `public/es/*.html` são cópias traduzidas à mão das páginas em português, com `<html lang="en">` / `"es"`). Ao mudar uma página, mude as duas. Cada página tem `<link rel="alternate" hreflang>` para as três versões (relativos: o domínio ainda não existe, então não há sitemap).
- `site.js` tem a tabela `ROUTES` (pt/en/es de cada página): ela alimenta o seletor **PT | EN | ES** do cabeçalho e da gaveta, que só aparece em páginas que existem nos dois idiomas, e os links do menu. Página traduzida nova = uma linha em `ROUTES`. A escolha vai para `localStorage` (`bf-lang`); na primeira visita a uma página em português, um navegador em inglês ou espanhol é levado à versão correspondente.
- Os textos dos jogos do catálogo ficam em `window.BF_GAMES_EN` e `window.BF_GAMES_ES` (`games.js`, por `id`); jogo novo = acrescentar o mesmo `id` lá.
- **Ainda só em português**: os próprios jogos (`/memoria`, `/beat`, `/defense`, `/pulse`, `/genius`) e o jogo web de Alícia (que sempre abre em português até o inglês dele ser liberado).
- Os detonados em inglês e espanhol são gerados no repositório do jogo (`tools/gerar_detonado.py --en|--es`, textos em `tools/detonado_en.py` e `detonado_es.py`) e copiado por `tools/publicar_no_site.sh`; `public/en/alicia/walkthrough.html` e `public/es/alicia/guia.html` são versionados (não edite à mão).

## Páginas legais (`/legal/`)

Política de privacidade e termos de uso, em português e inglês, pensadas para a **LGPD**, o **GDPR** e as leis dos **EUA** (CCPA/CPRA e COPPA). Servem ao site e a *As Aventuras de Alícia* (o endereço para a Play Console é `/legal/pt/privacy`).

- **Fonte**: `legal/<idioma>/privacy.md`, `terms.md` e `ui.json`; `legal/idiomas.json` lista os idiomas (`"pronto": true` publica); `legal/entidade.json` tem os dados de quem responde pelo serviço; `legal/versao.json` tem versão e data.
- **Gerar**: `npm run legal:build` escreve `public/legal/` (**versionado; não edite à mão**). `npm run legal:check` confere idiomas e seções (roda no `npm test`). `npm run legal:strict` falha se `entidade.json` tiver campo pendente: **rode antes de publicar**.
- **Idiomas hoje**: pt, en e es (o espanhol foi traduzido sem revisão jurídica: peça uma antes de publicar). **Idioma novo**: copie `legal/pt` para `legal/<codigo>`, traduza, acrescente em `idiomas.json` e, para o cabeçalho e o rodapé, uma entrada em `TEXTS` no `public/site.js`.
- **Revise o texto se mudar o que os jogos coletam** (conta, ranking, analytics, fontes do Google, banco de dados). Ele descreve o estado atual: sem cookies, sem anúncios, sem banco, IP só para limite de abuso, fontes hospedadas por nós (`public/fonts`). A seção de anúncios do Google descreve o futuro: ao ligar anúncios, atualize o texto, `versao.json` e ponha um aviso de cookies (CMP) para Europa/Reino Unido.

## Protocolo (namespace `/memory`)

| Cliente → servidor | Payload | Ack |
| :--- | :--- | :--- |
| `room:create` | `{ playerId, name, pairs: 8\|12\|18 }` | `{ ok, code }` |
| `room:join` | `{ playerId, name, code }` (também serve para reconectar) | `{ ok, code }` |
| `game:flip` | `{ index }` | `{ ok }` ou `{ ok: false, error }` |
| `game:restart` | — (só com a partida terminada) | `{ ok }` |

Servidor → cliente: `game:state` `{ code, you, state }`, enviado a cada mudança e personalizado por socket (`you` = assento 0/1).

## Regras de arquitetura

1. **O servidor é a autoridade.** O cliente só manda intenções. `toPublicState()` **nunca** envia o símbolo de uma carta virada para baixo; não quebre isso, ou dá para trapacear pelo DevTools.
2. **Regras de jogo ficam em TS puro** (`memory-game.ts`), sem Nest nem Socket.IO, testáveis com Jest. Jogos novos seguem o mesmo padrão: `<jogo>-game.ts` + gateway em `modules/<jogo>/`.
3. Mensagens de erro de regra usam `GameError` e voltam no ack. Exceções inesperadas são logadas e o cliente recebe uma mensagem genérica.
4. Reconexão: o mesmo `playerId` volta ao mesmo assento. O cliente refaz o `room:join` automaticamente no evento `connect`.
5. Salas em memória ⇒ **uma instância só**. Reiniciar o container encerra as partidas. Para escalar: Redis + `@socket.io/redis-adapter`.
6. **Limites contra abuso** (env, com defaults): `MAX_ROOMS` (500 salas no total), `MAX_CONNECTIONS_PER_IP` (20 sockets), `ROOM_CREATE_LIMIT_PER_MIN` (10 salas por IP/min) e mensagens de no máximo 4 KB. Atrás do proxy use `TRUST_PROXY=true`, senão todos os jogadores aparecem com o IP do proxy e dividem o mesmo limite. Ao trocar de sala, o socket sai da anterior **e** o jogador fica offline nela, senão a sala nunca é limpa.

## Próximos passos planejados

Frontend Angular separado (portal, lobby, perfil), login opcional via Keycloak (clients `blue-fox-games-web` / `-backend`, roles `ROLE_GAMES_*`, convidado continua podendo jogar), Postgres/Prisma para histórico e ranking, e Phaser para jogos com canvas. Use a skill `bluefox-new-service`.

## Comandos

```bash
npm install
npm run start:dev        # http://localhost:3001
npm test                 # regras do jogo
npm run build && npm run start:prod

docker compose -f docker-compose.yml -f docker-compose.dev.yml --env-file .env.dev up -d --build
docker compose -f docker-compose.yml -f docker-compose.prod.yml --env-file .env.prod up -d --build
```

## Deploy automático

Fluxo: trabalhe em `develop` → PR `develop` → `main`. O workflow `.github/workflows/quality-gate.yml` roda no PR (audit, testes, build e `docker build --target runner`) e, ao fazer merge na `main`, entra via SSH na VPS e recria o container com `docker-compose.prod.yml`. Secrets do repo: `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY` e, opcionais, `VPS_PORT` e `VPS_GAMES_APP_PATH`. Na VPS o repo deve estar em `~/apps/blue-fox/blue-fox-games` com o `.env.prod` já criado. O CI usa Node 22 (igual ao Dockerfile) por causa do lockfile.

Para jogar com alguém fora da sua rede sem deploy, use um túnel temporário (ver README).
