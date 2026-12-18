/* =========================================================
   ART — illustrations vectorielles générées (portraits, décors, plans, bureau)
   ========================================================= */
const ART = (() => {
  let uid = 0;
  const R = (x, y, w, h, f, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;
  const C = (x, y, r, f, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra}/>`;
  const E = (x, y, rx, ry, f, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
  const P = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
  const L = (x1, y1, x2, y2, s, w = 1, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" ${extra}/>`;
  const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  /* ---------- PORTRAITS ---------- */
  function portrait(look = {}, mood = 'calm') {
    const k = Object.assign({ skin: '#d9b08c', hair: '#3a2a1c', style: 'short', beard: 'none', glasses: false,
      clothes: '#33302c', collar: 'suit', hat: null, extra: null, bg: '#6b5a44' }, look);
    const id = 'pg' + (++uid);
    const dark = '#1b130d';
    let s = `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg" role="img">
      <defs><radialGradient id="${id}" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="${k.bg}"/><stop offset="1" stop-color="#1c1610"/></radialGradient></defs>
      <rect width="100" height="120" fill="url(#${id})"/>`;
    // épaules
    s += P('M4 120 Q6 88 36 82 L64 82 Q94 88 96 120Z', k.clothes);
    // cou
    s += R(42, 68, 16, 18, k.skin) + P('M42 80 Q50 88 58 80 L58 86 L42 86Z', 'rgba(0,0,0,.18)');
    // col
    if (k.collar === 'suit') s += P('M38 82 L50 104 L62 82 L56 80 L50 90 L44 80Z', '#ece4d2') + P('M38 82 L50 108 L44 112 L30 90Z', 'rgba(0,0,0,.25)') + P('M62 82 L50 108 L56 112 L70 90Z', 'rgba(0,0,0,.25)');
    if (k.collar === 'dress') s += P('M36 84 Q50 100 64 84 L60 82 Q50 94 40 82Z', k.skin);
    if (k.collar === 'apron') s += P('M30 120 L34 96 L66 96 L70 120Z', '#ece4d2') + P('M38 84 L50 96 L62 84', 'none', `stroke="#ece4d2" stroke-width="2"`);
    if (k.collar === 'uniform') s += P('M38 82 L50 96 L62 82 L58 80 L50 88 L42 80Z', '#d8d0bc') + C(50, 104, 1.4, '#c9a24a') + C(50, 112, 1.4, '#c9a24a');
    if (k.collar === 'knit') s += P('M38 82 Q50 92 62 82 L62 88 Q50 98 38 88Z', 'rgba(255,255,255,.18)');
    if (k.extra === 'tie') s += P('M48 92 L52 92 L54 112 L50 116 L46 112Z', '#7a1e24');
    if (k.extra === 'bowtie') s += P('M44 85 L50 88 L56 85 L56 91 L50 88 L44 91Z', '#7a1e24');
    if (k.extra === 'pearls') for (let i = 0; i < 7; i++) s += C(38 + i * 4, 90 + Math.sin(i / 6 * Math.PI) * 6, 1.6, '#f1ece0');
    if (k.extra === 'scarf') s += P('M36 82 Q50 96 64 82 L66 90 Q50 104 34 90Z', '#8a2e2e');
    // cheveux arrière
    if (k.style === 'long') s += P('M28 52 Q26 90 34 98 L66 98 Q74 90 72 52Z', k.hair);
    // tête
    s += E(31, 52, 3.2, 5, k.skin) + E(69, 52, 3.2, 5, k.skin);
    s += E(50, 50, 19, 23, k.skin);
    s += P('M31 54 Q34 70 50 74 Q66 70 69 54 Q66 66 50 68 Q34 66 31 54Z', 'rgba(0,0,0,.08)');
    // cheveux
    const H = k.hair;
    if (k.style === 'short') s += P('M30 46 Q30 24 50 24 Q70 24 70 46 Q66 34 50 33 Q34 34 30 46Z', H);
    if (k.style === 'slick') s += P('M30 48 Q28 22 50 23 Q72 22 70 48 Q66 32 50 31 Q34 32 30 48Z', H) + P('M36 30 Q50 26 64 30', 'none', `stroke="rgba(255,255,255,.18)" stroke-width="1.5"`);
    if (k.style === 'long') s += P('M29 52 Q26 22 50 22 Q74 22 71 52 Q68 34 50 33 Q32 34 29 52Z', H);
    if (k.style === 'bun') s += P('M30 46 Q30 24 50 24 Q70 24 70 46 Q66 34 50 33 Q34 34 30 46Z', H) + C(50, 20, 8, H);
    if (k.style === 'curly') for (let i = 0; i < 9; i++) s += C(31 + i * 4.8, 31 - Math.abs(i - 4) * 1.2, 6, H);
    if (k.style === 'bald') s += P('M30 48 Q31 40 34 38 L34 46Z', H) + P('M70 48 Q69 40 66 38 L66 46Z', H);
    if (k.style === 'bob') s += P('M28 58 Q24 22 50 22 Q76 22 72 58 L66 58 Q68 34 50 32 Q32 34 34 58Z', H);
    if (k.style === 'gray') s += P('M30 46 Q30 26 50 26 Q70 26 70 46 Q66 36 50 35 Q34 36 30 46Z', '#bdb6a8');
    // yeux / sourcils
    const brow = mood === 'nerveux' ? ['M38 41 L46 43', 'M62 41 L54 43'] : mood === 'craque' ? ['M38 43 L46 41', 'M62 43 L54 41'] : ['M38 42 L46 41', 'M62 42 L54 41'];
    s += P(brow[0], 'none', `stroke="${H}" stroke-width="1.8" stroke-linecap="round"`) + P(brow[1], 'none', `stroke="${H}" stroke-width="1.8" stroke-linecap="round"`);
    const ey = mood === 'craque' ? 1.6 : 2.2;
    s += E(42, 48, 2.6, ey, '#f4efe4') + E(58, 48, 2.6, ey, '#f4efe4') + C(42, 48, 1.3, dark) + C(58, 48, 1.3, dark);
    if (mood === 'craque') s += P('M40 52 Q42 58 41 60', 'none', 'stroke="#9fc8e8" stroke-width="1.2" opacity=".8"');
    // nez / bouche
    s += P('M50 50 L48 59 Q50 61 52 59', 'none', 'stroke="rgba(0,0,0,.3)" stroke-width="1.2" stroke-linecap="round"');
    const mouth = mood === 'nerveux' ? 'M43 66 Q50 64 57 66' : mood === 'craque' ? 'M43 68 Q50 63 57 68' : mood === 'detendu' ? 'M43 65 Q50 70 57 65' : 'M44 66 Q50 68 56 66';
    s += P(mouth, 'none', 'stroke="#6a2c25" stroke-width="1.6" stroke-linecap="round"');
    if (mood === 'nerveux') s += P('M72 36 Q74 40 72 42 Q70 40 72 36Z', '#a9d3ee', 'opacity=".85"');
    // barbe
    if (k.beard === 'stache') s += P('M42 62 Q50 58 58 62 Q50 64 42 62Z', H);
    if (k.beard === 'full') s += P('M31 56 Q34 76 50 78 Q66 76 69 56 Q66 68 50 68 Q34 68 31 56Z', H) + P('M42 62 Q50 58 58 62 Q50 64 42 62Z', H);
    if (k.beard === 'goatee') s += P('M44 68 Q50 76 56 68 Q50 70 44 68Z', H) + P('M43 62 Q50 59 57 62 Q50 64 43 62Z', H);
    // lunettes
    if (k.glasses) s += `<g fill="none" stroke="#1b130d" stroke-width="1.3">${C(42, 48, 6, 'rgba(180,210,230,.15)')}${C(58, 48, 6, 'rgba(180,210,230,.15)')}${L(48, 48, 52, 48, '#1b130d', 1.2)}</g>`;
    // chapeau
    if (k.hat) s += P('M24 34 Q50 28 76 34 L72 38 Q50 34 28 38Z', k.hat) + P('M32 36 Q34 14 50 14 Q66 14 68 36Z', k.hat) + P('M32 32 Q50 28 68 32 L68 35 Q50 31 32 35Z', 'rgba(0,0,0,.35)');
    s += '</svg>';
    return s;
  }

  /* ---------- DÉCORS ---------- */
  const books = (x, y, w, h, seed, pal) => {
    const r = rnd(seed); let o = '', cx = x;
    while (cx < x + w - 3) { const bw = 1.6 + r() * 2.2, bh = h * (0.65 + r() * 0.35); o += R(cx, y + h - bh, bw, bh, pal[Math.floor(r() * pal.length)]); cx += bw + 0.3; }
    return o;
  };
  const rain = (x, y, w, h, n = 14) => { const r = rnd(7); let o = ''; for (let i = 0; i < n; i++) { const rx = x + r() * w; o += `<line class="rainline" style="animation-delay:${(r() * 1.4).toFixed(2)}s" x1="${rx.toFixed(1)}" y1="${y}" x2="${(rx - 1.5).toFixed(1)}" y2="${y + 5}" stroke="#7da0bd" stroke-width=".5" opacity=".55"/>`; } return o; };
  const win = (x, y, w, h, night = '#0e1720') => R(x, y, w, h, night) + rain(x, y, w, h) + R(x, y, w, h, 'none', 'stroke="#5a4328" stroke-width="2"') + L(x + w / 2, y, x + w / 2, y + h, '#5a4328', 1.4) + L(x, y + h / 2, x + w, y + h / 2, '#5a4328', 1.4);
  const lampGlow = (x, y, r = 40) => `<radialGradient id="lg${x}${y}"><stop offset="0" stop-color="#ffcf80" stop-opacity=".35"/><stop offset="1" stop-color="#ffcf80" stop-opacity="0"/></radialGradient>${C(x, y, r, `url(#lg${x}${y})`)}`;
  const floor = (y, c1, c2) => R(0, y, 160, 90 - y, c1) + L(0, y, 160, y, c2, .8);
  const checker = (y) => { let o = ''; for (let i = 0; i < 16; i++) for (let j = 0; j < 3; j++) o += R(i * 10, y + j * 10, 10, 10, (i + j) % 2 ? '#1d1914' : '#2c261d'); return o; };

  const DECO = {
    bibliotheque: () => R(0, 0, 160, 90, '#2a2017') + floor(60, '#1a130d', '#3b2c1b') +
      R(4, 6, 48, 54, '#3a2a1a') + [14, 27, 40, 52].map((y, i) => R(6, y, 44, 1.6, '#55402a') + books(7, y - 10, 42, 10, 11 + i, ['#7a2e2e', '#2f4a6a', '#6a5a2c', '#3c5a3e', '#58402a', '#8a6a3c'])).join('') +
      win(112, 8, 38, 38) + R(105, 6, 8, 44, '#4a1e22') + R(149, 6, 8, 44, '#4a1e22') +
      E(80, 74, 42, 9, '#2c1b16') + E(80, 74, 36, 6, '#3a2420') +
      R(58, 46, 58, 6, '#4f3a24') + R(61, 52, 4, 11, '#3a2a1a') + R(109, 52, 4, 11, '#3a2a1a') +
      R(64, 14, 22, 20, '#3a2a1a') + R(66, 16, 18, 16, '#6a5030') + lampGlow(95, 44, 36) + C(95, 42, 2, '#ffdc90'),
    hall: () => R(0, 0, 160, 90, '#2b2118') + checker(60) +
      R(0, 0, 160, 8, '#3a2c1d') + R(10, 12, 3, 48, '#4a3926') + R(147, 12, 3, 48, '#4a3926') +
      R(62, 12, 36, 48, '#201710') + R(64, 14, 15, 46, '#3b2a1c') + R(81, 14, 15, 46, '#3b2a1c') + C(78, 38, 1.2, '#c9a24a') + C(82, 38, 1.2, '#c9a24a') +
      P('M110 60 L110 50 L124 50 L124 42 L138 42 L138 34 L152 34 L152 60Z', '#3d2d1d') + L(110, 50, 152, 28, '#6a4a2a', 1.5) +
      R(20, 22, 12, 38, '#4a3320') + R(22, 24, 8, 12, '#d9cdb0') + C(26, 30, 3.2, '#e8e0d0') + L(26, 30, 26, 27, '#211c15', .6) +
      L(80, 0, 80, 8, '#7a5a2c', .8) + C(80, 10, 2.5, '#c9a24a') + lampGlow(80, 12, 34),
    cuisine: () => { let t = ''; for (let i = 0; i < 20; i++) for (let j = 0; j < 7; j++) t += R(i * 8, j * 8, 7.6, 7.6, (i + j) % 2 ? '#d6cbb4' : '#cdc1a8', 'opacity=".16"'); return R(0, 0, 160, 90, '#2a251d') + t + floor(62, '#1c1712', '#3a3328') +
      R(12, 28, 36, 34, '#2a2a2c') + R(16, 33, 12, 12, '#16161a') + R(32, 33, 12, 12, '#16161a') + R(10, 14, 40, 10, '#3a3a3c') +
      [60, 76, 92, 108].map((x, i) => L(x, 8, x, 16, '#6a5a3a', .6) + E(x, 22, 4 - i % 2, 3, '#8a6a3a')).join('') +
      R(82, 50, 64, 5, '#5a4128') + R(86, 55, 4, 10, '#3a2a1a') + R(138, 55, 4, 10, '#3a2a1a') + E(104, 47, 6, 3, '#b8b0a0') + E(126, 48, 5, 2.4, '#7a2e2e') + win(112, 14, 28, 22) + lampGlow(60, 30, 40); },
    salon: () => { let s = ''; for (let i = 0; i < 32; i++) s += R(i * 5, 0, 2.4, 60, '#6a3a3a', 'opacity=".22"'); return R(0, 0, 160, 90, '#3a2424') + s + floor(60, '#1e1612', '#4a3226') +
      R(14, 40, 58, 20, '#6a2e34') + R(10, 34, 66, 10, '#7a3a40') + R(10, 38, 8, 22, '#5a2428') + R(70, 38, 8, 22, '#5a2428') +
      R(100, 40, 36, 4, '#6a4a30') + R(103, 44, 3, 16, '#4a3220') + R(130, 44, 3, 16, '#4a3220') + R(106, 18, 24, 22, '#201510') + E(118, 29, 8, 10, '#8a8a96', 'opacity=".5"') +
      R(88, 6, 6, 40, '#4a1e22') + R(148, 6, 6, 40, '#4a1e22') + lampGlow(142, 38, 28) + R(140, 38, 4, 3, '#ffdc90'); },
    jardin: () => R(0, 0, 160, 90, '#0b121a') + `<radialGradient id="mn"><stop offset="0" stop-color="#e9eefc" stop-opacity=".9"/><stop offset="1" stop-color="#e9eefc" stop-opacity="0"/></radialGradient>` + C(130, 16, 18, 'url(#mn)') + C(130, 16, 5, '#f4f1e2') +
      R(0, 58, 160, 32, '#101a12') + P('M0 58 Q20 44 40 58Z', '#0c150e') + P('M120 58 Q140 40 160 58Z', '#0c150e') +
      R(0, 18, 38, 42, '#2a2017') + R(8, 24, 18, 16, '#2f3b4a') + R(8, 24, 18, 16, 'none', 'stroke="#5a4328" stroke-width="1.5"') + L(17, 24, 17, 40, '#5a4328', 1) +
      R(66, 38, 3, 22, '#1d1d20') + R(94, 38, 3, 22, '#1d1d20') + L(69, 42, 94, 42, '#1d1d20', 1.4) + L(69, 50, 94, 50, '#1d1d20', 1.4) + L(69, 56, 94, 56, '#1d1d20', 1.4) +
      E(30, 70, 6, 2.4, '#2a2118') + E(40, 76, 6, 2.4, '#2a2118') + `<rect class="fog" x="0" y="50" width="160" height="20" fill="#9ab" opacity=".07"/>`,
    scene: () => R(0, 0, 160, 90, '#160f0f') + R(0, 62, 160, 28, '#3a2616') + [...Array(10)].map((_, i) => L(0, 62 + i * 3, 160, 62 + i * 3, '#2a1a0e', .5)).join('') +
      P('M0 0 L30 0 Q22 40 8 70 L0 70Z', '#7a1620') + P('M160 0 L130 0 Q138 40 152 70 L160 70Z', '#7a1620') + R(0, 0, 160, 8, '#5a1018') +
      R(40, 8, 80, 54, '#1c2433') + `<path d="M40 62 L60 20 L80 62Z M70 62 L96 24 L120 62Z" fill="#273248"/>` +
      P('M50 0 L30 62 L58 62Z', '#ffe9b0', 'opacity=".07"') + P('M110 0 L102 62 L132 62Z', '#ffe9b0', 'opacity=".07"') + R(56, 56, 16, 6, '#4a3020'),
    loge: () => R(0, 0, 160, 90, '#2e2030') + floor(62, '#1c1418', '#443048') +
      R(50, 12, 54, 38, '#b9c4d0', 'opacity=".16"') + R(50, 12, 54, 38, 'none', 'stroke="#6a5030" stroke-width="2"') + [...Array(8)].map((_, i) => C(54 + i * 6.8, 9, 2, '#ffe2a0') + C(54 + i * 6.8, 9, 4.5, '#ffe2a0', 'opacity=".25"')).join('') +
      R(46, 50, 62, 6, '#5a4430') + R(50, 56, 4, 8, '#3a2a1a') + R(100, 56, 4, 8, '#3a2a1a') + R(6, 14, 28, 48, '#3a2a3e') + R(8, 16, 12, 44, '#4a3650') + R(21, 16, 12, 44, '#4a3650') +
      R(116, 40, 40, 22, '#6a2a3a') + R(112, 34, 8, 28, '#7a3446') + P('M126 30 L134 18 L146 30Z', '#e8d8c0', 'opacity=".5"'),
    coulisses: () => R(0, 0, 160, 90, '#14110f') + floor(64, '#201810', '#3a2c1c') +
      R(12, 8, 30, 56, '#3a4a5a') + R(14, 10, 26, 52, '#4a5e72') + R(54, 14, 38, 50, '#5a3a3a') + R(56, 16, 34, 46, '#6e4848') + R(104, 6, 30, 58, '#3a5a46') + R(106, 8, 26, 54, '#4a7058') +
      [...Array(5)].map((_, i) => L(8 + i * 34, 0, 20 + i * 30, 50, '#9a8a6a', .6)).join('') + R(142, 10, 4, 54, '#6a5030') + [...Array(8)].map((_, i) => L(142, 14 + i * 6, 146, 14 + i * 6, '#3a2a1a', 1)).join('') +
      P('M60 0 L36 60 L84 60Z', '#ffe9b0', 'opacity=".05"'),
    foyer: () => R(0, 0, 160, 90, '#2a1d1a') + floor(62, '#1b1210', '#4a2a2a') + R(40, 62, 80, 28, '#6a1822', 'opacity=".8"') +
      [14, 54, 94, 134].map(x => R(x, 6, 12, 56, '#52403a') + R(x - 2, 6, 16, 4, '#6a5448') + R(x - 2, 58, 16, 4, '#6a5448')).join('') +
      R(34, 14, 28, 36, '#201510') + R(36, 16, 24, 32, '#c9a24a', 'opacity=".2"') + C(48, 28, 6, '#e8d8c0', 'opacity=".5"') + R(98, 14, 28, 36, '#201510') + R(100, 16, 24, 32, '#8a2e2e', 'opacity=".3"') +
      lampGlow(80, 8, 46) + L(80, 0, 80, 8, '#7a5a2c', .8) + C(80, 10, 3, '#c9a24a') + R(76, 54, 8, 8, '#4a3020'),
    regie: () => R(0, 0, 160, 90, '#10151a') + floor(66, '#0c1014', '#27323c') + R(10, 8, 140, 34, '#0a1218') + R(10, 8, 140, 34, 'none', 'stroke="#3a4856" stroke-width="2"') +
      E(80, 30, 40, 8, '#1a2a38') + P('M20 42 L30 20 L50 20 L56 42Z M100 42 L108 20 L128 20 L136 42Z', '#16222c') +
      R(20, 52, 120, 12, '#2a2f36') + [...Array(24)].map((_, i) => R(24 + i * 4.8, 54, 2, 8, i % 5 === 0 ? '#c9a24a' : '#8a929c') + C(25 + i * 4.8, 55.5 + (i * 7 % 5), 1, i % 3 ? '#4be06a' : '#e04b4b')).join('') + R(120, 44, 14, 8, '#222') + C(30, 46, 4, '#161a1e', 'stroke="#555" stroke-width="1"'),
    compartiment: () => R(0, 0, 160, 90, '#2a1d17') + R(0, 0, 160, 64, '#3a2a1e') +
      R(52, 10, 56, 34, '#0b1420') + `<g class="scroll">${[...Array(7)].map((_, i) => P(`M${44 + i * 22} 44 L${52 + i * 22} 30 L${58 + i * 22} 44Z`, '#101c2a')).join('')}${[...Array(10)].map((_, i) => C(46 + i * 14, 18 + (i * 5 % 14), .6, '#ffe9b0')).join('')}</g>` + R(52, 10, 56, 34, 'none', 'stroke="#6a4a2a" stroke-width="2.5"') +
      floor(64, '#1c1210', '#4a2a22') + R(0, 42, 40, 22, '#6e2a32') + R(0, 36, 44, 10, '#80353d') + R(120, 42, 40, 22, '#6e2a32') + R(116, 36, 44, 10, '#80353d') + R(8, 6, 40, 4, '#7a6040') + R(116, 6, 40, 4, '#7a6040') +
      R(60, 52, 40, 6, '#5a4430') + lampGlow(80, 8, 40) + R(76, 4, 8, 4, '#ffdc90'),
    couloir: () => R(0, 0, 160, 90, '#241912') + R(0, 0, 160, 8, '#3a2a1c') + floor(64, '#2a1214', '#4a2024') +
      [...Array(5)].map((_, i) => R(8 + i * 32, 14, 24, 40, '#0b1420') + R(8 + i * 32, 14, 24, 40, 'none', 'stroke="#6a4a2a" stroke-width="2"')).join('') + R(0, 54, 160, 10, '#3a281a') +
      `<g class="scroll">${[...Array(8)].map((_, i) => C(10 + i * 20, 22 + (i * 7 % 24), .7, '#ffe9b0')).join('')}</g>` + lampGlow(80, 6, 44),
    restaurant: () => R(0, 0, 160, 90, '#2a1d1c') + floor(64, '#1c1210', '#5a3a2a') +
      [...Array(3)].map((_, i) => R(10 + i * 48, 10, 38, 24, '#0b1420') + R(10 + i * 48, 10, 38, 24, 'none', 'stroke="#7a5a30" stroke-width="2"')).join('') +
      [18, 70, 112].map(x => R(x, 46, 34, 4, '#e8e0d0') + R(x + 15, 50, 4, 14, '#4a3a2a') + R(x + 4, 42, 3, 4, '#c9a24a') + R(x + 24, 42, 3, 4, '#c9a24a') + C(x + 16, 40, 2.4, '#ffdc90') + lampGlow(x + 16, 40, 14)).join(''),
    fourgon: () => R(0, 0, 160, 90, '#1d1914') + floor(62, '#15110d', '#3a3024') + R(6, 22, 36, 40, '#4a3a24') + R(8, 24, 32, 36, '#5a4630') + L(8, 42, 40, 42, '#3a2a18', 1) + R(50, 38, 30, 24, '#3a4a3a') + R(86, 30, 36, 32, '#4a3a34') + R(130, 40, 24, 22, '#5a4630') + R(60, 4, 8, 3, '#ffdc90') + lampGlow(64, 6, 36) + R(140, 8, 14, 24, '#0b1420', 'opacity=".9"'),
    phare_lampe: () => R(0, 0, 160, 90, '#10161c') + `<radialGradient id="ln"><stop offset="0" stop-color="#fff3c0"/><stop offset="1" stop-color="#e0a23a" stop-opacity=".1"/></radialGradient>` +
      R(0, 0, 160, 90, '#0a1018') + [...Array(16)].map((_, i) => L(80, 36, 80 + Math.cos(i / 16 * Math.PI * 2) * 90, 36 + Math.sin(i / 16 * Math.PI * 2) * 90, '#ffd98a', .6, 'opacity=".25"')).join('') +
      E(80, 36, 20, 26, 'url(#ln)') + [...Array(5)].map((_, i) => E(80, 36, 20 - i * 4, 26 - i * 5, 'none', 'stroke="#fff3c0" stroke-width=".6" opacity=".7"')).join('') + C(80, 36, 4, '#fff9e0') +
      floor(66, '#14181e', '#2a3440') + R(4, 8, 4, 58, '#2a3440') + R(152, 8, 4, 58, '#2a3440') + R(0, 62, 160, 4, '#3a4452') + R(100, 52, 40, 10, '#3a2a1c') + R(104, 48, 12, 4, '#7a5a30'),
    logis: () => R(0, 0, 160, 90, '#2b2218') + floor(62, '#1c140e', '#3b2c1b') + R(10, 24, 30, 38, '#3a2a1a') + R(12, 26, 26, 14, '#5a4330') + R(12, 44, 26, 14, '#5a4330') +
      R(70, 44, 44, 4, '#5a4128') + R(74, 48, 4, 14, '#3a2a1a') + R(106, 48, 4, 14, '#3a2a1a') + R(124, 30, 26, 32, '#26262a') + R(128, 36, 18, 10, '#16161a') + L(137, 18, 137, 30, '#26262a', 4) +
      win(60, 10, 26, 20) + C(90, 40, 3, '#ffdc90') + lampGlow(90, 38, 30) + R(118, 40, 6, 3, '#7a6a50'),
    citerne: () => R(0, 0, 160, 90, '#13161a') + [...Array(8)].map((_, i) => R(i * 20, 0, 19, 20, '#252a30', 'opacity=".6"') + R(i * 20 + 10, 20, 19, 20, '#252a30', 'opacity=".6"')).join('') +
      P('M20 62 L20 30 Q50 6 80 30 L80 62Z', '#0b0d10') + P('M100 62 L100 34 Q125 14 150 34 L150 62Z', '#0b0d10') + floor(62, '#12151a', '#2a3038') +
      E(30, 74, 12, 3, '#1c3a4a', 'opacity=".7"') + R(104, 44, 22, 18, '#4a3a24') + L(104, 50, 126, 50, '#2a1c0e', 1) + L(104, 56, 126, 56, '#2a1c0e', 1) + lampGlow(60, 10, 30),
    falaise: () => R(0, 0, 160, 90, '#0e1824') + C(24, 16, 5, '#eef0e0') + C(24, 16, 12, '#eef0e0', 'opacity=".12"') +
      R(0, 54, 160, 36, '#102a3c') + [...Array(6)].map((_, i) => P(`M${i * 30 - 6} 60 Q${i * 30 + 9} 54 ${i * 30 + 24} 60`, 'none', 'stroke="#2d5a78" stroke-width=".8" class="wave"')).join('') +
      P('M100 90 L108 40 L124 34 L160 42 L160 90Z', '#1a1a1c') + R(128, 12, 10, 26, '#d8d0bc') + P('M126 12 L133 4 L140 12Z', '#8a2e2e') + R(130, 8, 6, 4, '#ffd98a') + P('M133 8 L-20 0 L-20 30Z', '#ffe9a0', 'opacity=".07"') +
      P('M30 60 L40 50 L54 56 L62 62 L40 66Z', '#16161a') + E(46, 62, 8, 2, '#9ab', 'opacity=".25"'),
    bureau: () => R(0, 0, 160, 90, '#222a26') + floor(62, '#18120d', '#3a2c1c') +
      R(6, 10, 30, 52, '#3b3f3c') + [0, 1, 2, 3].map(i => R(8, 13 + i * 12.5, 26, 10, '#4a4f4a') + R(18, 17 + i * 12.5, 6, 2, '#c9a24a')).join('') +
      R(48, 12, 44, 30, '#cbbf9e', 'opacity=".85"') + [...Array(6)].map((_, i) => L(52 + i * 7, 16, 52 + i * 7, 38, '#8a7a56', .4)).join('') + C(66, 26, 2, '#b3262b') + C(80, 30, 2, '#b3262b') + L(66, 26, 80, 30, '#b3262b', .5) +
      R(54, 50, 70, 7, '#4f3a24') + R(58, 57, 5, 10, '#3a2a1a') + R(116, 57, 5, 10, '#3a2a1a') + R(100, 40, 22, 10, '#6a4a2a') + lampGlow(110, 40, 34) + R(106, 36, 6, 4, '#ffdc90') +
      win(120, 8, 32, 30) + E(80, 76, 38, 7, '#2a1c14'),
    generic: () => R(0, 0, 160, 90, '#241b14') + floor(60, '#18110c', '#3b2c1b') + lampGlow(80, 20, 50)
  };

  const scene = deco => `<svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${(DECO[deco] || DECO.generic)()}</svg>`;

  /* ---------- PLAN ---------- */
  function plan(lieux, cur, isOpen) {
    let s = `<svg viewBox="0 0 100 58" xmlns="http://www.w3.org/2000/svg">${R(0, 0, 100, 58, '#1c2530')}`;
    for (let i = 0; i < 10; i++) s += L(i * 10, 0, i * 10, 58, '#2a3948', .3) + L(0, i * 6, 100, i * 6, '#2a3948', .3);
    lieux.forEach(l => {
      if (!l.map) return;
      const [x, y, w, h] = l.map; const open = isOpen(l);
      const here = l.id === cur;
      s += `<g class="room ${open ? 'open' : 'closed'} ${here ? 'here' : ''}" data-act="goLieu" data-id="${l.id}">` +
        R(x, y, w, h, open ? (here ? '#c9a24a' : '#e8dfc8') : '#3a4552', `fill-opacity="${open ? (here ? .32 : .12) : .3}" stroke="${open ? (here ? '#e9c766' : '#b9ad90') : '#566271'}" stroke-width=".7" ${open ? '' : 'stroke-dasharray="1.5 1"'}`) +
        `<text x="${x + w / 2}" y="${y + h / 2 + 1}" text-anchor="middle" font-size="2.6" fill="${open ? '#f0e6cc' : '#7c8794'}" font-family="Special Elite,monospace">${open ? l.nom : '🔒 ???'}</text></g>`;
    });
    return s + '</svg>';
  }

  /* ---------- BUREAU DU DÉTECTIVE (menu) ---------- */
  function office() {
    let s = `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="of-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16110d"/><stop offset="1" stop-color="#241a12"/></linearGradient>
      <radialGradient id="of-lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffcf80" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf80" stop-opacity="0"/></radialGradient>
      <linearGradient id="of-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1220"/><stop offset="1" stop-color="#1c2a3c"/></linearGradient>
      <linearGradient id="of-blind" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffcf80" stop-opacity=".18"/><stop offset="1" stop-color="#ffcf80" stop-opacity="0"/></linearGradient>
    </defs>
    ${R(0, 0, 320, 180, 'url(#of-wall)')}`;
    // fenêtre + ville
    s += R(28, 14, 120, 88, 'url(#of-sky)');
    const r = rnd(5);
    for (let i = 0; i < 14; i++) { const bx = 30 + i * 8.4, bh = 20 + r() * 44; s += R(bx, 102 - bh, 7, bh, '#0a0f18'); for (let k = 0; k < 6; k++) if (r() > 0.55) s += R(bx + 1.2 + (k % 2) * 3, 102 - bh + 4 + Math.floor(k / 2) * 8, 1.6, 2.4, '#ffd98a', 'opacity=".75"'); }
    s += rain(28, 14, 120, 60, 40).replace(/y2="(\d+)"/g, (m, a) => `y2="${+a + 3}"`);
    for (let i = 0; i < 9; i++) s += R(28, 18 + i * 10, 120, 4.5, '#0b0907', 'opacity=".55"');
    s += R(28, 14, 120, 88, 'none', 'stroke="#4a3822" stroke-width="3"') + L(88, 14, 88, 102, '#4a3822', 2.4) + R(24, 102, 128, 5, '#3a2c1b') + P('M28 14 L148 14 L148 102 L28 102Z', 'url(#of-blind)');
    // tableau d'indices mural
    s += R(178, 22, 112, 76, '#5b4128') + R(182, 26, 104, 68, '#8c6a43') + R(182, 26, 104, 68, 'none', 'stroke="rgba(0,0,0,.25)" stroke-width="1"');
    const photos = [[192, 34, -6], [222, 32, 4], [252, 38, -3], [196, 62, 5], [232, 64, -5], [262, 64, 3]];
    photos.forEach(([x, y, a], i) => { s += `<g transform="rotate(${a} ${x + 10} ${y + 10})">${R(x, y, 20, 24, '#efe8d6')}${R(x + 2, y + 2, 16, 15, i % 2 ? '#3a342c' : '#4a4034')}${C(x + 10, y + 8, 3.2, '#8a7a64')}${P(`M${x + 4} ${y + 17} Q${x + 10} ${y + 9} ${x + 16} ${y + 17}Z`, '#8a7a64')}${C(x + 10, y - 0.5, 1.6, '#b3262b')}</g>`; });
    s += `<path d="M202 34 L232 32 L262 38 M232 32 L206 62 L242 64 L272 64 M262 38 L272 64" stroke="#b3262b" stroke-width=".9" fill="none" opacity=".9"/>`;
    // bureau
    s += R(0, 132, 320, 48, '#241811') + R(0, 128, 320, 8, '#3a2a1b') + R(0, 136, 320, 44, '#2c1e14');
    for (let i = 0; i < 12; i++) s += L(0, 142 + i * 3.4, 320, 142 + i * 3.4, '#1c120b', .6);
    // lampe
    s += C(214, 118, 90, 'url(#of-lamp)') + P('M200 134 L228 134 L224 128 L204 128Z', '#1f2a20') + L(214, 128, 206, 100, '#2a2a2a', 2) + L(206, 100, 226, 84, '#2a2a2a', 2) + P('M218 78 L246 92 L236 100 L212 86Z', '#1f3a2c') + P('M222 94 L244 108 L252 124 L216 112Z', '#ffcf80', 'opacity=".28"');
    // dossiers
    s += R(60, 118, 70, 12, '#c9b48a') + R(64, 112, 66, 8, '#b59f74') + R(58, 108, 68, 6, '#d6c49a') + R(70, 109, 26, 2, '#8a2e2e') + `<rect x="270" y="120" width="40" height="10" fill="#a98f5e"/><rect x="272" y="114" width="40" height="8" fill="#bda472"/>`;
    // machine à écrire / tasse
    s += R(120, 120, 34, 10, '#1a1a1c') + R(124, 112, 26, 8, '#2a2a2e') + R(128, 106, 18, 8, '#e8e0d0') + R(150, 118, 14, 12, '#d9cfb8') + `<path class="steam" d="M155 116 Q152 110 156 106 Q159 102 155 98" stroke="#d8d0c0" stroke-width="1" fill="none" opacity=".4"/>`;
    // loupe
    s += `<circle cx="96" cy="140" r="9" fill="rgba(180,210,230,.15)" stroke="#c9a24a" stroke-width="2"/><line x1="102" y1="147" x2="114" y2="160" stroke="#6a4a2a" stroke-width="3"/>`;
    // silhouette fedora
    s += P('M276 128 Q276 96 292 96 Q308 96 308 128Z', '#0a0806', 'opacity=".9"') + P('M268 98 Q292 90 316 98 L312 102 Q292 98 272 102Z', '#0a0806');
    return s + '</svg>';
  }

  return { portrait, scene, plan, office, DECO };
})();
