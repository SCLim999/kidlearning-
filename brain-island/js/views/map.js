/* The Brain Island world map: one SVG. Wide screens get the landscape layout (1180×620), phones the tall one (600×1040);
   render() is called again when the window crosses the breakpoint. Bridges join the islands in adventure order,
   locked islands are greyed with the stars they need, and the player's avatar stands on the island to visit next. */
const MAP_PORTRAIT = () => window.innerWidth < 700;
function bridgeSvg(a, b, P, open) {
  const [x1, y1] = a[P], [x2, y2] = b[P], mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + (P === 'P' ? 0 : 40);
  const d = `M${x1} ${y1 + 20} Q${mx} ${my + 30} ${x2} ${y2 + 20}`;
  return `<g class="bridge${open ? '' : ' closed'}"><path d="${d}" class="b-base"/><path d="${d}" class="b-plank"/></g>`;
}
function vMap() {
  const P = MAP_PORTRAIT() ? 'P' : 'L', W = P === 'P' ? 600 : 1180, H = P === 'P' ? 1040 : 620, nx = nextIsland();
  const waves = (P === 'P' ? [[80, 40], [520, 180], [60, 470], [540, 640], [80, 1000], [540, 990]] : [[40, 80], [1130, 330], [40, 580], [600, 310], [330, 600], [960, 60]])
    .map(([x, y], i) => `<path class="wave w${i % 3}" d="M${x - 20} ${y} q10 -8 20 0 t20 0"/>`).join('');
  const deco = P === 'P' ? `<text class="dec boat" x="520" y="560" font-size="40">⛵</text><text class="dec whale" x="60" y="400" font-size="44">🐳</text><text class="dec balloon" x="520" y="290" font-size="40">🎈</text><text class="dec" x="300" y="1020" font-size="34">🐚</text>`
    : `<text class="dec boat" x="30" y="300" font-size="44">⛵</text><text class="dec whale" x="1100" y="560" font-size="44">🐳</text><text class="dec balloon" x="500" y="110" font-size="40">🎈</text><text class="dec" x="320" y="600" font-size="34">🐚</text><text class="dec" x="700" y="600" font-size="34">🦀</text>`;
  const [hx, hy] = nx[P];
  return topBar('map') + `<main class="page map-page">
    <div class="map-head"><h1 class="page-h">🗺️ ${T('map.title')}</h1><p class="note">${T('map.hint')}</p></div>
    <div class="map-box"><svg class="worldmap ${P === 'P' ? 'tall' : 'wide'}" viewBox="0 0 ${W} ${H}" role="group" aria-label="${T('map.title')}">
      <rect width="${W}" height="${H}" rx="28" class="sea"/>
      <g class="clouds"><ellipse cx="${W * 0.18}" cy="${H * 0.08}" rx="60" ry="18"/><ellipse cx="${W * 0.82}" cy="${H * 0.05}" rx="50" ry="15"/></g>
      ${waves}
      ${BRIDGES.map(([a, b]) => bridgeSvg(islandById(a), islandById(b), P, islandOpen(islandById(b)))).join('')}
      ${deco}
      ${ISLANDS.map(is => islandSvg(is, is[P][0], is[P][1], { open: islandOpen(is), here: is === nx, trophy: islandTrophy(is), fresh: islandOpen(is) && !BI.save.seen.includes(is.id) })).join('')}
      <g class="me-pin" aria-hidden="true" transform="translate(${hx - 70},${hy - 80})"><circle r="24" fill="var(--card)" stroke="var(--brand)" stroke-width="5"/><text y="9" text-anchor="middle" font-size="26">${esc(BI.save.player.avatar)}</text>${(ACCESSORIES.find(a => a.id === BI.save.wear.hat) || {}).e ? `<text y="-14" text-anchor="middle" font-size="20">${ACCESSORIES.find(a => a.id === BI.save.wear.hat).e}</text>` : ''}<path d="M-8 22 L0 36 L8 22 Z" fill="var(--brand)"/></g>
    </svg></div>
    <div class="legend"><span>⭐ ${T('map.legendStars')}</span><span>🔒 ${T('map.legendLock')}</span><span>${esc(BI.save.player.avatar)} ${T('map.legendYou')}</span></div>
  </main>`;
}
