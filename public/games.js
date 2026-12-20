/* Blue Fox Games · catálogo de jogos (fonte única)
 * Para adicionar um jogo, inclua um objeto neste array; a página /jogos se monta sozinha.
 *
 * status:  'available' (jogável) | 'soon' (em breve, sem link)
 * modes:   'multiplayer' e/ou 'single' (usado nos filtros)
 */
window.BF_GAMES = [
  {
    id: 'alicia',
    title: 'As Aventuras de Alícia',
    emoji: '🗡️',
    cover: ['🌊', '👧', '🐦', '🦊', '🌳', '💧'],
    href: '/alicia/',
    status: 'available',
    modes: ['single'],
    tags: ['Solo', 'Aventura 2D', 'Pixel art', 'Versão de teste'],
    players: '1 jogador',
    duration: '40–60 min',
    description:
      'A enchente ilhou a sua família. Suba a Chapada, aprenda a encolher e encare a primeira dungeon dentro de uma árvore antiga.',
    rules: [
      'Explore a vila, a trilha e o bosque, e converse com os bichos.',
      'Encolha nos círculos de pedra para achar os segredos.',
      'Resolva quebra-cabeças e vença o chefe da primeira dungeon.',
      'Jogue no navegador ou baixe para Windows e Linux; há um detonado completo.',
    ],
  },
  {
    id: 'memoria',
    title: 'Jogo da Memória',
    emoji: '🧠',
    cover: ['🦊', '🐙', '🐢', '🦉', '🐬', '🦊'],
    href: '/memoria',
    status: 'available',
    modes: ['multiplayer', 'single'],
    tags: ['1x1 online', 'Campanha Solo', 'vs Raposa (Bot)'],
    players: '1 ou 2 jogadores',
    duration: '2–8 min',
    description:
      'Encontre os pares na Jornada de 17 fases, enfrente o Bot da Raposa em duelos táticos ou crie uma sala para desafiar alguém online.',
    rules: [
      'Modo Campanha: 4 Mundos e 17 Fases (com Chefão Bônus) e avaliação em 3 estrelas (★★★).',
      'Modo Livre: Escolha entre 4 níveis contra o relógio ou em Duelo contra a Raposa.',
      '1x1 Online: Crie uma sala, compartilhe o link e jogue com alguém em tempo real.',
      'Na sua vez, vire duas cartas. Acertou: ganha o ponto e joga de novo.',
    ],
  },
  {
    id: 'beat',
    title: 'Fox Beat',
    emoji: '⚡',
    cover: ['⚡', '🟢', '🔴', '🟡', '🔵', '🦊'],
    href: '/beat',
    status: 'available',
    modes: ['single'],
    tags: ['Solo', 'Reflexo & Sons', 'Teclado ou Mouse'],
    players: '1 jogador',
    duration: '1–5 min',
    description:
      'Siga o ritmo de luzes e sons do deck da Raposa. Memorize a sequência crescente das batidas e repita no tempo certo sem errar!',
    rules: [
      'Observe e ouça a sequência sônica tocada pelo console Fox Beat.',
      'Repita na mesma ordem tocando nos pads iluminados ou nas teclas.',
      'A cada rodada bem-sucedida, uma nova batida é somada e o ritmo acelera.',
      'Atinja 12 ou mais batidas para entrar no ranking de Mestres do Fox Beat!',
    ],
  },
  {
    id: 'defense',
    title: 'Milky Way Defense',
    emoji: '🌌',
    cover: ['🚀', '🌍', '☀️', '🪐', '☄️', '👾'],
    href: '/defense',
    status: 'available',
    modes: ['single'],
    tags: ['Solo', 'Campanha 11 Fases', 'Espaço & Upgrades', 'Voo 3D'],
    players: '1 jogador',
    duration: '5–15 min',
    description:
      'Defenda o Sistema Solar e a Via Láctea a bordo da Blue Fox Starfighter. Enfrente a armada bio-alienígena em 11 fases cósmicas que partem da Terra até o Cinturão de Kuiper!',
    rules: [
      'Campanha Solo do Sistema Solar: 11 fases narrativas com história estelar da Terra ao Cinturão de Kuiper.',
      'Defenda os planetas, enfrente a forja solar no Sol e atravesse os 2 cinturões de asteroides.',
      'Desbloqueie upgrades vitais: Laser Duplo, Laser Triplo, Escudo de Plasma, Canhões Rápidos e Bombas de Antimatéria.',
      'Efeito de voo para frente com estrelas 3D e aproximação planetária no horizonte.',
    ],
  },
];
