/* Original SVG art: Ollie the owl (the Brain Island guide) and the 2.5D islands of the world map. Colours come from tokens. */
function ollie(size, mood) {
  const happy = mood !== 'think';
  return `<svg class="ollie${mood ? ' o-' + mood : ''}" width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
  <ellipse cx="60" cy="112" rx="34" ry="6" fill="#000" opacity=".12"/>
  <path d="M24 44 L30 18 L46 34 Z M96 44 L90 18 L74 34 Z" fill="#8E6CE0"/>
  <ellipse cx="60" cy="68" rx="40" ry="42" fill="#8E6CE0"/>
  <ellipse cx="60" cy="80" rx="26" ry="26" fill="#ECE4FC"/>
  <circle cx="44" cy="54" r="16" fill="#fff"/><circle cx="76" cy="54" r="16" fill="#fff"/>
  <circle cx="${happy ? 46 : 48}" cy="${happy ? 56 : 51}" r="7" fill="#26324B"/><circle cx="${happy ? 78 : 80}" cy="${happy ? 56 : 51}" r="7" fill="#26324B"/>
  <circle cx="${happy ? 48 : 50}" cy="${happy ? 53 : 48}" r="2.4" fill="#fff"/><circle cx="${happy ? 80 : 82}" cy="${happy ? 53 : 48}" r="2.4" fill="#fff"/>
  <path d="M54 66 L66 66 L60 76 Z" fill="#FFC531" stroke="#26324B" stroke-width="2" stroke-linejoin="round"/>
  <path d="M22 70 Q12 86 26 98 M98 70 Q108 86 94 98" stroke="#7656C9" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M46 108 l0 6 M52 108 l0 6 M68 108 l0 6 M74 108 l0 6" stroke="#FF9F43" stroke-width="4" stroke-linecap="round"/>
  <path d="M38 28 Q60 14 82 28 L78 34 Q60 24 42 34 Z" fill="#FFC531"/>
</svg>`;
}
/* decorations on top of an island, centred at (x,y) = the island's top middle */
function decorSvg(kind, x, y, col) {
  const D = {
    tower: () => [0, 1, 2].map(i => `<g transform="translate(${x - 34 + i * 24},${y - 22 - (i === 1 ? 22 : 0)})"><rect width="24" height="24" rx="5" fill="${['#FF9F43', '#FFC531', '#4FA3FF'][i]}" stroke="#26324B" stroke-width="2.5"/><text x="12" y="18" text-anchor="middle" font-size="16" font-weight="800" fill="#26324B" font-family="Fredoka,sans-serif">${i + 1}</text></g>`).join('')
      + `<rect x="${x - 10}" y="${y - 46}" width="24" height="24" rx="5" fill="#3DD68C" stroke="#26324B" stroke-width="2.5"/><text x="${x + 2}" y="${y - 28}" text-anchor="middle" font-size="16" font-weight="800" fill="#26324B" font-family="Fredoka,sans-serif">+</text>`,
    forest: () => [[-40, 4, 1], [0, -10, 1.25], [38, 2, 1]].map(([dx, dy, s]) => `<g transform="translate(${x + dx},${y + dy}) scale(${s})"><rect x="-4" y="-6" width="8" height="18" rx="3" fill="#93602F"/><circle cx="0" cy="-20" r="18" fill="${col}" stroke="#26324B" stroke-width="2.5"/><circle cx="-6" cy="-26" r="5" fill="#fff" opacity=".35"/></g>`).join(''),
    castle: () => `<g stroke="#26324B" stroke-width="2.5" stroke-linejoin="round"><rect x="${x - 34}" y="${y - 44}" width="68" height="44" fill="#ECE4FC"/><rect x="${x - 44}" y="${y - 62}" width="20" height="62" fill="${col}"/><rect x="${x + 24}" y="${y - 62}" width="20" height="62" fill="${col}"/>
      <path d="M${x - 10} ${y} v-18 a10 10 0 0 1 20 0 v18 Z" fill="#93602F"/><path d="M${x + 34} ${y - 62} v-18 l16 6 l-16 6" fill="#FFC531"/></g>`,
    pyramids: () => `<g stroke="#26324B" stroke-width="2.5" stroke-linejoin="round"><polygon points="${x - 50},${y} ${x - 24},${y - 46} ${x + 2},${y}" fill="#FFC531"/><polygon points="${x - 24},${y - 46} ${x + 2},${y} ${x - 8},${y}" fill="#E2A81F"/>
      <rect x="${x + 6}" y="${y - 30}" width="28" height="28" rx="4" fill="${col}"/><circle cx="${x + 46}" cy="${y - 14}" r="14" fill="#FF6B6B"/></g>`,
    lighthouse: () => `<g stroke="#26324B" stroke-width="2.5" stroke-linejoin="round"><path d="M${x - 14} ${y} L${x - 9} ${y - 62} L${x + 9} ${y - 62} L${x + 14} ${y} Z" fill="#fff"/><path d="M${x - 12} ${y - 20} L${x + 12} ${y - 20} L${x + 11} ${y - 34} L${x - 11} ${y - 34} Z M${x - 10} ${y - 46} L${x + 10} ${y - 46} L${x + 9} ${y - 58} L${x - 9} ${y - 58} Z" fill="${col}"/>
      <rect x="${x - 12}" y="${y - 76}" width="24" height="14" rx="3" fill="#FFC531"/><path d="M${x - 14} ${y - 76} L${x} ${y - 90} L${x + 14} ${y - 76} Z" fill="${col}"/></g><path class="beam" d="M${x + 12} ${y - 70} L${x + 70} ${y - 92} L${x + 70} ${y - 50} Z" fill="#FFE58A" opacity=".7"/>`,
    rainbow: () => `<g fill="none" stroke-width="8" stroke-linecap="round">${['#FF6B6B', '#FF9F43', '#FFC531', '#3DD68C', '#4FA3FF'].map((c, i) => `<path d="M${x - 50 + i * 8} ${y - 4} A${50 - i * 8} ${46 - i * 8} 0 0 1 ${x + 50 - i * 8} ${y - 4}" stroke="${c}"/>`).join('')}</g><circle cx="${x - 52}" cy="${y - 6}" r="12" fill="#fff" stroke="#26324B" stroke-width="2"/><circle cx="${x + 52}" cy="${y - 6}" r="12" fill="#fff" stroke="#26324B" stroke-width="2"/>`
  };
  return (D[kind] || D.forest)();
}
/* squeeze a sign label into maxW when it would be wider (CJK ≈ 1 em per character, Latin ≈ 0.56 em) */
function fitText(str, fs, maxW) { let w = 0; for (const ch of str) w += ch.codePointAt(0) > 0x2E80 ? 1 : 0.56; w *= fs; return w > maxW ? ` textLength="${maxW}" lengthAdjust="spacingAndGlyphs"` : ''; }
/* one island: shadow in the sea, sand side band, sand top, grass tinted with the island colour, decoration, guide, name sign */
function islandSvg(is, x, y, opts) {
  const open = opts.open, col = `var(--is-${is.id})`, st = islandStars(is), mx = islandMax(is);
  return `<g class="isl ${open ? 'open' : 'locked'}${opts.here ? ' here' : ''}" data-act="island" data-v="${is.id}" role="button" tabindex="0" aria-label="${esc(t('island.' + is.id + '.name'))}${open ? '' : '，' + esc(t('map.needStars', { n: is.unlock }))}">
    <ellipse cx="${x + 8}" cy="${y + 52}" rx="128" ry="34" class="i-shadow"/>
    <ellipse cx="${x}" cy="${y + 22}" rx="118" ry="52" class="i-side"/>
    <ellipse cx="${x}" cy="${y}" rx="118" ry="52" class="i-sand"/>
    <ellipse cx="${x}" cy="${y - 6}" rx="96" ry="40" class="i-grass-side"/>
    <ellipse cx="${x}" cy="${y - 12}" rx="96" ry="40" class="i-grass"/>
    <ellipse cx="${x}" cy="${y - 12}" rx="96" ry="40" fill="${col}" opacity=".28"/>
    <g class="i-decor">${decorSvg(is.decor, x, y - 6, col)}</g>
    <g class="i-guide"><circle cx="${x + 92}" cy="${y - 52}" r="24" fill="var(--card)" stroke="${col}" stroke-width="4"/><text x="${x + 92}" y="${y - 43}" text-anchor="middle" font-size="26">${is.guide}</text></g>
    <g class="i-sign"><rect x="${x - 92}" y="${y + 44}" width="184" height="50" rx="14" fill="var(--card)" stroke="${col}" stroke-width="4"/>
      <text x="${x}" y="${y + 68}" text-anchor="middle" class="i-name"${fitText(is.icon + ' ' + t('island.' + is.id + '.name'), 21, 168)}>${is.icon} ${esc(t('island.' + is.id + '.name'))}</text>${opts.trophy ? `<text x="${x + 100}" y="${y + 76}" font-size="26" aria-hidden="true">${TROPHY[opts.trophy].e}</text>` : ''}
      ${open ? `<text x="${x}" y="${y + 87}" text-anchor="middle" class="i-prog">⭐ ${st} / ${mx}</text>` : ''}</g>
    ${opts.fresh ? `<g class="i-new"><rect x="${x - 46}" y="${y - 118}" width="92" height="34" rx="17"/><text x="${x}" y="${y - 94}" text-anchor="middle">${esc(t('map.new'))}</text></g>` : ''}
    ${open ? '' : `<g class="i-lock"><circle cx="${x}" cy="${y - 24}" r="30" fill="var(--card)" stroke="var(--lock)" stroke-width="4"/><text x="${x}" y="${y - 14}" text-anchor="middle" font-size="28">🔒</text>
      <text x="${x}" y="${y + 86}" text-anchor="middle" class="i-need">${esc(t('map.needStars', { n: is.unlock }))}</text></g>`}
  </g>`;
}
