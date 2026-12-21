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

/* Textos em inglês de cada jogo (a página /en/games usa estes campos no lugar dos de cima).
 * Jogo novo: acrescente aqui o mesmo `id`. `href` só muda quando a página do jogo tem versão em inglês. */
window.BF_GAMES_EN = {
  alicia: {
    title: "Alícia's Adventures",
    href: '/en/alicia/',
    tags: ['Solo', '2D adventure', 'Pixel art', 'Test version'],
    players: '1 player',
    duration: '40–60 min',
    description:
      'The flood stranded your family. Climb the Chapada, learn to shrink and face the first dungeon inside an ancient tree.',
    rules: [
      'Explore the village, the trail and the woods, and talk to the animals.',
      'Shrink in the stone circles to find secrets.',
      'Solve puzzles and beat the boss of the first dungeon.',
      'Play in your browser or download it for Windows and Linux; there is a full walkthrough.',
    ],
  },
  memoria: {
    title: 'Memory Match',
    tags: ['1v1 online', 'Solo Campaign', 'vs Fox (Bot)'],
    players: '1 or 2 players',
    duration: '2–8 min',
    description:
      'Find the pairs on the 17-stage Journey, face the Fox Bot in tactical duels, or create a room and challenge someone online.',
    rules: [
      'Campaign mode: 4 Worlds and 17 Stages (with a Bonus Boss) and a 3-star rating (★★★).',
      'Free mode: choose from 4 levels against the clock or in a Duel against the Fox.',
      '1v1 Online: create a room, share the link and play with someone in real time.',
      'On your turn, flip two cards. A match scores a point and you play again.',
    ],
  },
  beat: {
    tags: ['Solo', 'Reflex & Sound', 'Keyboard or Mouse'],
    players: '1 player',
    duration: '1–5 min',
    description:
      "Follow the rhythm of lights and sounds on the Fox's deck. Memorize the growing sequence of beats and repeat it on time without a mistake!",
    rules: [
      'Watch and listen to the sonic sequence played by the Fox Beat console.',
      'Repeat it in the same order by tapping the lit pads or the keys.',
      'After each successful round, a new beat is added and the pace speeds up.',
      'Reach 12 or more beats to join the Fox Beat Masters leaderboard!',
    ],
  },
  defense: {
    tags: ['Solo', '11-Stage Campaign', 'Space & Upgrades', '3D Flight'],
    players: '1 player',
    duration: '5–15 min',
    description:
      'Defend the Solar System and the Milky Way aboard the Blue Fox Starfighter. Face the bio-alien armada across 11 cosmic stages from Earth to the Kuiper Belt!',
    rules: [
      'Solar System solo campaign: 11 story stages, from Earth to the Kuiper Belt.',
      'Defend the planets, take on the solar forge at the Sun and cross the 2 asteroid belts.',
      'Unlock vital upgrades: Double Laser, Triple Laser, Plasma Shield, Rapid Cannons and Antimatter Bombs.',
      'Forward-flight effect with a 3D starfield and planets approaching on the horizon.',
    ],
  },
};

/* Textos em espanhol de cada jogo (a página /es/juegos usa estes campos). Mesmo formato do BF_GAMES_EN. */
window.BF_GAMES_ES = {
  alicia: {
    title: 'Las Aventuras de Alícia',
    href: '/es/alicia/',
    tags: ['Solo', 'Aventura 2D', 'Pixel art', 'Versión de prueba'],
    players: '1 jugador',
    duration: '40–60 min',
    description:
      'La inundación dejó aislada a tu familia. Sube la Chapada, aprende a encoger y enfrenta la primera mazmorra dentro de un árbol antiguo.',
    rules: [
      'Explora la villa, el sendero y el bosque, y conversa con los animales.',
      'Encoge en los círculos de piedra para encontrar secretos.',
      'Resuelve acertijos y vence al jefe de la primera mazmorra.',
      'Juega en el navegador o descarga para Windows y Linux; hay una guía paso a paso completa.',
    ],
  },
  memoria: {
    title: 'Juego de Memoria',
    tags: ['1x1 en línea', 'Campaña Solo', 'vs Zorro (Bot)'],
    players: '1 o 2 jugadores',
    duration: '2–8 min',
    description:
      'Encuentra los pares en la Jornada de 17 fases, enfrenta al Bot del Zorro en duelos tácticos o crea una sala para desafiar a alguien en línea.',
    rules: [
      'Modo Campaña: 4 Mundos y 17 Fases (con Jefe Bonus) y calificación de 3 estrellas (★★★).',
      'Modo Libre: elige entre 4 niveles contra el reloj o en Duelo contra el Zorro.',
      '1x1 en línea: crea una sala, comparte el enlace y juega con alguien en tiempo real.',
      'En tu turno, voltea dos cartas. Si aciertas, ganas el punto y juegas de nuevo.',
    ],
  },
  beat: {
    tags: ['Solo', 'Reflejos y Sonido', 'Teclado o Mouse'],
    players: '1 jugador',
    duration: '1–5 min',
    description:
      'Sigue el ritmo de luces y sonidos de la consola del Zorro. Memoriza la secuencia creciente de golpes y repítela a tiempo sin equivocarte.',
    rules: [
      'Observa y escucha la secuencia sonora que toca la consola Fox Beat.',
      'Repítela en el mismo orden tocando los pads iluminados o las teclas.',
      'En cada ronda superada se suma un nuevo golpe y el ritmo se acelera.',
      '¡Llega a 12 o más golpes para entrar al ranking de Maestros de Fox Beat!',
    ],
  },
  defense: {
    tags: ['Solo', 'Campaña de 11 Fases', 'Espacio y Mejoras', 'Vuelo 3D'],
    players: '1 jugador',
    duration: '5–15 min',
    description:
      'Defiende el Sistema Solar y la Vía Láctea a bordo de la Blue Fox Starfighter. ¡Enfrenta a la armada bioalienígena en 11 fases cósmicas desde la Tierra hasta el Cinturón de Kuiper!',
    rules: [
      'Campaña Solo del Sistema Solar: 11 fases narrativas, de la Tierra al Cinturón de Kuiper.',
      'Defiende los planetas, enfrenta la forja solar en el Sol y cruza los 2 cinturones de asteroides.',
      'Desbloquea mejoras vitales: Láser Doble, Láser Triple, Escudo de Plasma, Cañones Rápidos y Bombas de Antimateria.',
      'Efecto de vuelo hacia adelante con estrellas 3D y planetas que se acercan en el horizonte.',
    ],
  },
};
