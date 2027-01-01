// Vertical electron-path scene for the left column of the profile page.
// Same objects, palette and behaviour as the published hero graphic, recomposed
// down a riser: generation at the top, lighting at the bottom, earthing trunk
// on the left, and a lightning strike on the mast that runs down to the rods.
// Objects are drawn once in their own local space and then placed into the
// column layout, so they can be sized to fill the card.
const NS = 'http://www.w3.org/2000/svg';

export function mountColumn(svg) {
  const add = (n, a, p) => {
    const e = document.createElementNS(NS, n);
    for (const k in a) if (a[k] !== undefined && a[k] !== null) e.setAttribute(k, String(a[k]));
    (p || svg).appendChild(e);
    return e;
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  const FONT = 'Inter, "DejaVu Sans", Arial, sans-serif';

  svg.setAttribute('viewBox', '0 0 460 900');

  svg.innerHTML = `<defs>
    <linearGradient id="cm-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#060c18"/><stop offset="0.5" stop-color="#0a1322"/><stop offset="1" stop-color="#060a12"/>
    </linearGradient>
    <radialGradient id="cm-teal"><stop offset="0" stop-color="#35d3b7" stop-opacity="0.42"/><stop offset="1" stop-color="#35d3b7" stop-opacity="0"/></radialGradient>
    <radialGradient id="cm-warm"><stop offset="0" stop-color="#ffcf8a" stop-opacity="0.5"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>
    <radialGradient id="cm-bolt"><stop offset="0" stop-color="#cfe9ff" stop-opacity="0.85"/><stop offset="1" stop-color="#cfe9ff" stop-opacity="0"/></radialGradient>
    <linearGradient id="cm-cone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe2b6" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe2b6" stop-opacity="0.02"/>
    </linearGradient>
    <linearGradient id="cm-metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2d48"/><stop offset="1" stop-color="#0e1826"/></linearGradient>
    <filter id="cm-soft" filterUnits="userSpaceOnUse" x="-140" y="-60" width="760" height="1020">
      <feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="cm-wide" filterUnits="userSpaceOnUse" x="-140" y="-60" width="760" height="1020">
      <feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>`;

  const G = {};
  const group = (id) => (G[id] = add('g', { id: 'cm-' + id }, svg));

  // ---------- background and stars ----------
  group('bg');
  add('rect', { x: 0, y: 0, width: 460, height: 900, fill: 'url(#cm-bg)' }, G.bg);
  let seed = 17;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  group('stars');
  const stars = [];
  for (let i = 0; i < 70; i++) stars.push(add('circle', { cx: rnd() * 460, cy: 14 + rnd() * 830, r: 0.5 + rnd() * 1.1, fill: '#9fb4d8', opacity: 0.16 }, G.stars));

  // ---------- generation: gas, solar, wind ----------
  group('gen');
  const gen = add('g', {}, G.gen);
  add('rect', { x: 56, y: 366, width: 104, height: 76, rx: 2, fill: 'url(#cm-metal)', stroke: '#3f6191', 'stroke-width': 1.2 }, gen);
  add('rect', { x: 56, y: 362, width: 104, height: 6, fill: '#243857' }, gen);
  for (let i = 0; i < 3; i++) add('rect', { x: 66 + i * 32, y: 384, width: 18, height: 10, rx: 1, fill: '#1d3550', opacity: 0.85 }, gen);
  add('rect', { x: 74, y: 306, width: 11, height: 58, fill: '#182842', stroke: '#33507a', 'stroke-width': 1 }, gen);
  add('rect', { x: 96, y: 292, width: 11, height: 72, fill: '#182842', stroke: '#33507a', 'stroke-width': 1 }, gen);
  const heat1 = add('circle', { cx: 79.5, cy: 302, r: 7, fill: 'url(#cm-warm)', opacity: 0.35 }, gen);
  const heat2 = add('circle', { cx: 101.5, cy: 288, r: 8, fill: 'url(#cm-warm)', opacity: 0.4 }, gen);
  for (let i = 0; i < 3; i++) {
    const g = add('g', { transform: `translate(${176 + i * 31}, 404) rotate(-13)` }, gen);
    add('rect', { x: -1, y: -15, width: 30, height: 26, rx: 1, fill: '#1d4269', stroke: '#4a76ad', 'stroke-width': 1 }, g);
    add('line', { x1: -1, y1: -7, x2: 29, y2: -7, stroke: '#2f5f92', 'stroke-width': 0.8 }, g);
    add('line', { x1: 14, y1: -15, x2: 14, y2: 11, stroke: '#2f5f92', 'stroke-width': 0.8 }, g);
    add('line', { x1: 14, y1: 11, x2: 14, y2: 38, stroke: '#1b2740', 'stroke-width': 2 }, g);
  }
  add('path', { d: 'M296 442 L304 252 L312 252 L320 442 Z', fill: 'url(#cm-metal)', stroke: '#3f6191', 'stroke-width': 1 }, gen);
  add('rect', { x: 302, y: 242, width: 18, height: 12, rx: 3, fill: '#243857', stroke: '#3f6191', 'stroke-width': 1 }, gen);
  const rotor = add('g', { transform: 'translate(304 248)' }, gen);
  for (let i = 0; i < 3; i++) add('path', { d: 'M0 0 L3.4 -6 L1.6 -38 L-1.6 -38 L-3.4 -6 Z', fill: '#2c4265', transform: `rotate(${i * 120})` }, rotor);
  add('circle', { cx: 304, cy: 248, r: 4, fill: '#ffb64d', opacity: 0.55 }, gen);
  const solarF = add('path', { d: 'M216 389 L216 340', fill: 'none', stroke: '#ffb64d', 'stroke-width': 2.8, 'stroke-linecap': 'round', filter: 'url(#cm-soft)', opacity: 0 }, gen);
  const windF = add('path', { d: 'M318 434 L318 340 L304 340', fill: 'none', stroke: '#ffb64d', 'stroke-width': 2.8, 'stroke-linecap': 'round', filter: 'url(#cm-soft)', opacity: 0 }, gen);
  const LS = solarF.getTotalLength(), LW = windF.getTotalLength();
  const solarDot = add('circle', { r: 3.2, fill: '#dcfff8', filter: 'url(#cm-soft)', opacity: 0 }, gen);
  const windDot = add('circle', { r: 3.2, fill: '#dcfff8', filter: 'url(#cm-soft)', opacity: 0 }, gen);

  // ---------- step-up transformer ----------
  group('tx');
  const tx = add('g', {}, G.tx);
  const txGlow = add('ellipse', { cx: 400, cy: 400, rx: 78, ry: 62, fill: 'url(#cm-teal)', opacity: 0 }, tx);
  add('rect', { x: 366, y: 434, width: 12, height: 8, fill: '#1d2d48' }, tx);
  add('rect', { x: 422, y: 434, width: 12, height: 8, fill: '#1d2d48' }, tx);
  for (let i = 0; i < 6; i++) add('rect', { x: 348 + i * 4.5, y: 378, width: 2.6, height: 52, rx: 1, fill: '#22344f', stroke: '#3f6191', 'stroke-width': 0.7 }, tx);
  for (let i = 0; i < 6; i++) add('rect', { x: 440 + i * 4.5, y: 378, width: 2.6, height: 52, rx: 1, fill: '#22344f', stroke: '#3f6191', 'stroke-width': 0.7 }, tx);
  add('rect', { x: 366, y: 372, width: 68, height: 64, rx: 2, fill: 'url(#cm-metal)', stroke: '#3f6191', 'stroke-width': 1 }, tx);
  add('rect', { x: 384, y: 398, width: 32, height: 14, rx: 1, fill: '#111f31', stroke: '#33507a', 'stroke-width': 0.8 }, tx);
  add('path', { d: 'M370 348 L380 348 L382 372 L368 372 Z', fill: '#243857', stroke: '#3f6191', 'stroke-width': 1 }, tx);
  add('path', { d: 'M418 348 L428 348 L430 372 L416 372 Z', fill: '#243857', stroke: '#3f6191', 'stroke-width': 1 }, tx);
  const capA = add('rect', { x: 368, y: 344, width: 14, height: 5, rx: 1.5, fill: '#325579' }, tx);
  const capB = add('rect', { x: 416, y: 344, width: 14, height: 5, rx: 1.5, fill: '#325579' }, tx);

  // ---------- MV switchgear ----------
  group('sw');
  const sw = add('g', {}, G.sw);
  add('line', { x1: 500, y1: 346, x2: 648, y2: 346, stroke: '#33507a', 'stroke-width': 2.4 }, sw);
  add('rect', { x: 496, y: 352, width: 156, height: 80, rx: 2, fill: 'url(#cm-metal)', stroke: '#3f6191', 'stroke-width': 1.2 }, sw);
  add('rect', { x: 496, y: 430, width: 156, height: 12, fill: '#101d2f' }, sw);
  const doors = [];
  for (let i = 0; i < 3; i++) {
    const x = 502 + i * 52;
    add('rect', { x, y: 358, width: 44, height: 66, rx: 1.5, fill: '#101d2f', stroke: '#243857', 'stroke-width': 1 }, sw);
    add('rect', { x: x + 37, y: 386, width: 3, height: 11, rx: 1.5, fill: '#3f6191' }, sw);
    doors.push(x);
  }
  const flashRect = add('rect', { x: 554, y: 358, width: 44, height: 66, rx: 1.5, fill: '#ffb64d', opacity: 0 }, sw);
  add('circle', { cx: 576, cy: 386, r: 2.6, fill: '#4a6f9e' }, sw);
  add('circle', { cx: 576, cy: 414, r: 2.6, fill: '#4a6f9e' }, sw);
  add('line', { x1: 576, y1: 386, x2: 576, y2: 398, stroke: '#4a6f9e', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, sw);
  const breakerArm = add('line', { x1: 576, y1: 414, x2: 576, y2: 388, stroke: '#7c8aa5', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, sw);
  const leds = [];
  for (let i = 0; i < 6; i++) {
    const x = doors[Math.floor(i / 2)] + 9 + (i % 2) * 13;
    leds.push(add('circle', { cx: x, cy: 368, r: 2.1, fill: '#33507a' }, sw));
  }

  // ---------- local control panel and the operator ----------
  group('lcp');
  const lcp = add('g', {}, G.lcp);
  add('rect', { x: 712, y: 392, width: 48, height: 50, rx: 2, fill: 'url(#cm-metal)', stroke: '#4a76ad', 'stroke-width': 1.4 }, lcp);
  add('rect', { x: 712, y: 434, width: 48, height: 8, fill: '#101d2f' }, lcp);
  add('rect', { x: 724, y: 398, width: 30, height: 14, rx: 1, fill: '#0b1524', stroke: '#33507a', 'stroke-width': 0.9 }, lcp);
  const lcpScreen = add('rect', { x: 724, y: 398, width: 30, height: 14, rx: 1, fill: '#ffb64d', opacity: 0 }, lcp);
  const lcpLamp = add('circle', { cx: 734, cy: 428, r: 3.4, fill: '#33507a' }, lcp);
  const lcpBtn = add('circle', { cx: 717, cy: 422, r: 3.6, fill: '#4a6f9e' }, lcp);
  const pressFlash = add('circle', { cx: 717, cy: 422, r: 10, fill: 'url(#cm-teal)', opacity: 0 }, lcp);
  const person = add('g', { transform: 'translate(700 442)' }, lcp);
  add('circle', { cx: 0, cy: -31, r: 5.4, fill: '#4a76ad' }, person);
  add('path', { d: 'M-6 -25 L6 -25 L4.4 -11 L-4.4 -11 Z', fill: '#3f6191' }, person);
  add('line', { x1: -3.2, y1: -11, x2: -4.2, y2: 0, stroke: '#3f6191', 'stroke-width': 2.8 }, person);
  add('line', { x1: 3.2, y1: -11, x2: 4.2, y2: 0, stroke: '#3f6191', 'stroke-width': 2.8 }, person);
  const arm = add('line', { x1: 5, y1: -23, x2: 9, y2: -14, stroke: '#4a76ad', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, person);

  // ---------- cable tray ----------
  group('tray');
  const tray = add('g', {}, G.tray);
  add('line', { x1: 782, y1: 412, x2: 870, y2: 412, stroke: '#3f6191', 'stroke-width': 2 }, tray);
  add('line', { x1: 782, y1: 424, x2: 870, y2: 424, stroke: '#3f6191', 'stroke-width': 2 }, tray);
  for (let x = 786; x < 870; x += 12) add('line', { x1: x, y1: 412, x2: x, y2: 424, stroke: '#33507a', 'stroke-width': 1.1 }, tray);
  add('line', { x1: 796, y1: 424, x2: 796, y2: 442, stroke: '#243857', 'stroke-width': 2 }, tray);
  add('line', { x1: 856, y1: 424, x2: 856, y2: 442, stroke: '#243857', 'stroke-width': 2 }, tray);
  add('path', { d: 'M782 418 C 800 425, 820 411, 840 418 S 862 421, 870 417', fill: 'none', stroke: '#3f6191', 'stroke-width': 2.2 }, tray);

  // ---------- Ex motor and pump ----------
  group('motor');
  const motor = add('g', {}, G.motor);
  add('rect', { x: 876, y: 436, width: 86, height: 6, fill: '#1d2d48' }, motor);
  add('rect', { x: 876, y: 398, width: 44, height: 38, rx: 3, fill: 'url(#cm-metal)', stroke: '#4a76ad', 'stroke-width': 1.4 }, motor);
  for (let i = 0; i < 4; i++) add('line', { x1: 882 + i * 9, y1: 402, x2: 882 + i * 9, y2: 432, stroke: '#243857', 'stroke-width': 1.3 }, motor);
  add('rect', { x: 886, y: 390, width: 18, height: 9, rx: 1, fill: '#243857', stroke: '#3f6191', 'stroke-width': 1 }, motor);
  add('rect', { x: 900, y: 410, width: 13, height: 9, rx: 1, fill: '#0b1524', stroke: '#4a76ad', 'stroke-width': 0.9 }, motor);
  add('text', { x: 906.5, y: 417, fill: '#8fb6e0', 'font-family': FONT, 'font-size': 6.4, 'font-weight': 700, 'text-anchor': 'middle' }, motor).textContent = 'Ex';
  add('line', { x1: 920, y1: 416, x2: 928, y2: 416, stroke: '#3f6191', 'stroke-width': 4 }, motor);
  add('circle', { cx: 943, cy: 416, r: 15, fill: '#152230', stroke: '#4a76ad', 'stroke-width': 1.2 }, motor);
  add('rect', { x: 937, y: 388, width: 12, height: 14, rx: 1, fill: '#152230', stroke: '#4a76ad', 'stroke-width': 1 }, motor);
  const impeller = add('g', { transform: 'translate(943 416)' }, motor);
  for (let i = 0; i < 4; i++) add('path', { d: 'M0 0 L2 -5 L2 -11 L-2 -11 L-2 -5 Z', fill: '#2c4265', transform: `rotate(${i * 90})` }, impeller);
  const motorGlow = add('ellipse', { cx: 910, cy: 416, rx: 62, ry: 44, fill: 'url(#cm-teal)', opacity: 0 }, motor);

  // ---------- lighting tower ----------
  group('tower');
  const tower = add('g', {}, G.tower);
  const pool = add('ellipse', { cx: 1006, cy: 446, rx: 108, ry: 15, fill: 'url(#cm-warm)', opacity: 0 }, tower);
  add('path', { d: 'M1000 442 L1006 300 L1012 442 Z', fill: '#152230', stroke: '#33507a', 'stroke-width': 1 }, tower);
  add('rect', { x: 1004.5, y: 196, width: 7, height: 110, fill: '#182842', stroke: '#33507a', 'stroke-width': 1 }, tower);
  for (let y = 300; y < 440; y += 16) add('line', { x1: 1000, y1: y, x2: 1012, y2: y + 16, stroke: '#243857', 'stroke-width': 0.9 }, tower);
  add('rect', { x: 978, y: 190, width: 62, height: 6, rx: 1.5, fill: '#243857', stroke: '#3f6191', 'stroke-width': 1 }, tower);
  const coneGroup = add('g', { filter: 'url(#cm-wide)' }, tower);
  const cones = [];
  cones.push(add('path', { d: 'M980 209 L1038 209 L1078 446 L936 446 Z', fill: 'url(#cm-cone)', opacity: 0 }, coneGroup));
  const lamps = [], lampGlow = [];
  for (let i = 0; i < 4; i++) {
    const x = 981 + i * 18;
    cones.push(add('path', { d: `M${x + 1} 209 L${x + 11} 209 L${x + 30} 446 L${x - 16} 446 Z`, fill: 'url(#cm-cone)', opacity: 0 }, coneGroup));
    lampGlow.push(add('circle', { cx: x + 6, cy: 206, r: 16, fill: 'url(#cm-warm)', opacity: 0 }, tower));
    lamps.push(add('rect', { x, y: 202, width: 12, height: 7, rx: 1.5, fill: '#33507a' }, tower));
  }

  // ---------- place the objects into the column layout ----------
  // [group, measured bbox in its own space, target top-left, scale]
  const PLACE = [
    ['gen', [56, 203, 291, 239], [138, 20], 0.62],
    ['tx', [322, 338, 156, 124], [150, 200], 0.86],
    ['sw', [496, 346, 156, 96], [142, 330], 1.0],
    ['lcp', [694, 392, 66, 50], [150, 446], 1.18],
    ['tray', [782, 412, 88, 30], [138, 534], 1.5],
    ['motor', [848, 372, 124, 88], [150, 606], 1.02],
    ['tower', [898, 190, 216, 271], [170, 690], 0.55],
  ];
  for (const [id, bb, at, k] of PLACE) {
    const g = G[id];
    const old = g.getAttribute('transform');
    g.setAttribute('transform', `translate(${(at[0] - k * bb[0]).toFixed(2)} ${(at[1] - k * bb[1]).toFixed(2)}) scale(${k})` + (old ? ' ' + old : ''));
  }

  // ---------- lightning mast, drawn in column coordinates ----------
  group('mast');
  const mast = G.mast;
  add('path', { d: 'M38 214 L46 96 L54 214', fill: 'none', stroke: '#3f6191', 'stroke-width': 1.6 }, mast);
  for (let y = 110; y < 214; y += 13) {
    const w = (y - 96) * 0.068;
    add('line', { x1: 46 - w, y1: y, x2: 46 + w, y2: y + 13, stroke: '#2b4166', 'stroke-width': 0.8 }, mast);
  }
  add('line', { x1: 46, y1: 96, x2: 46, y2: 78, stroke: '#5b83b5', 'stroke-width': 1.8 }, mast);
  add('circle', { cx: 46, cy: 77, r: 2.6, fill: '#8fb6e0' }, mast);
  const mastGlow = add('circle', { cx: 46, cy: 150, r: 42, fill: 'url(#cm-bolt)', opacity: 0 }, mast);
  const BOLT_D = 'M78 10 L58 44 L68 49 L48 82 L56 86 L46 77';
  const bolt = add('path', { d: BOLT_D, fill: 'none', stroke: '#e6f4ff', 'stroke-width': 2.6, 'stroke-linejoin': 'round', filter: 'url(#cm-soft)', opacity: 0 }, mast);
  const boltWide = add('path', { d: BOLT_D, fill: 'none', stroke: '#9fd0ff', 'stroke-width': 8, 'stroke-linejoin': 'round', filter: 'url(#cm-wide)', opacity: 0 }, mast);

  // ---------- earthing trunk, bonding, rods and spreading ----------
  group('earth');
  const earth = G.earth;
  const EX = 46, EY = 806, PITX = 110, PITY = 842;
  add('line', { x1: EX, y1: 214, x2: EX, y2: EY, stroke: '#24405c', 'stroke-width': 1.8 }, earth);
  const TAPS = [[254, 150], [380, 142], [476, 150], [650, 150]];
  const drops = TAPS.map(([y, x]) => add('path', { d: `M${x} ${y} H${EX}`, fill: 'none', stroke: '#24405c', 'stroke-width': 1.2, 'stroke-dasharray': '4 5' }, earth));
  add('path', { d: `M${EX} ${EY} L${PITX} ${PITY}`, stroke: '#24405c', 'stroke-width': 2 }, earth);
  add('path', { d: `M${PITX - 26} ${PITY} H${PITX + 26}`, stroke: '#33507a', 'stroke-width': 2 }, earth);
  for (const dx of [-19, 0, 19]) {
    add('path', { d: `M${PITX + dx} ${PITY} v16`, stroke: '#33507a', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, earth);
    add('path', { d: `M${PITX + dx - 4} ${PITY + 18} l8 9`, stroke: '#2b4166', 'stroke-width': 1.6 }, earth);
  }
  const earthTrail = add('path', { d: `M${EX} 214 V${EY} L${PITX} ${PITY}`, fill: 'none', stroke: '#35d3b7', 'stroke-width': 2.4, 'stroke-linecap': 'round', filter: 'url(#cm-soft)', opacity: 0 }, earth);
  const LE = earthTrail.getTotalLength();
  earthTrail.setAttribute('stroke-dasharray', `${LE} ${LE}`);
  const earthDot = add('circle', { r: 3.6, fill: '#dcfff8', filter: 'url(#cm-soft)', opacity: 0 }, earth);
  const spread = [];
  for (let i = 0; i < 3; i++) {
    spread.push(add('ellipse', { cx: PITX, cy: PITY + 4, rx: 30 + i * 20, ry: 8 + i * 5, fill: 'none', stroke: '#35d3b7', 'stroke-width': 1.3, opacity: 0 }, earth));
  }
  const rodGlow = add('circle', { cx: PITX, cy: PITY + 4, r: 54, fill: 'url(#cm-teal)', opacity: 0 }, earth);

  // ---------- main riser ----------
  const BUS = 124;
  const BUS_D = `M138 140 H${BUS} V702 H217`;
  const BUS_TAPS = [96, 254, 380, 476, 556, 650, 700];
  group('wires');
  add('path', { d: BUS_D, fill: 'none', stroke: '#7d5720', 'stroke-width': 2.2 }, G.wires);
  BUS_TAPS.slice(1, 6).forEach((y) => {
    add('path', { d: `M${BUS} ${y} H142`, fill: 'none', stroke: '#7d5720', 'stroke-width': 2.2 }, G.wires);
    add('circle', { cx: BUS, cy: y, r: 2.4, fill: '#a97a2c' }, G.wires);
    add('path', { d: `M138 ${y - 3.4} L142.4 ${y} L138 ${y + 3.4}`, fill: 'none', stroke: '#a97a2c', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, G.wires);
  });
  group('trail');
  const trail = add('path', { d: BUS_D, fill: 'none', stroke: '#ffb64d', 'stroke-width': 2.8, 'stroke-linecap': 'round', filter: 'url(#cm-soft)', opacity: 0 }, G.trail);
  const L = trail.getTotalLength();
  trail.setAttribute('stroke-dasharray', `${L} ${L}`);
  group('dots');
  const dots = [];
  for (let i = 0; i < 5; i++) dots.push(add('circle', { r: i === 0 ? 4.4 : 2.2, fill: i === 0 ? '#fff1d6' : '#ffc879', opacity: 0, filter: i === 0 ? 'url(#cm-soft)' : null }, G.dots));
  const head = add('circle', { r: 8, fill: 'none', stroke: '#ffb64d', 'stroke-width': 1.2, opacity: 0 }, G.dots);

  // ---------- labels ----------
  group('labels');
  const LX = 336;
  const label = (y, t) => {
    const el = add('text', { x: LX, y, fill: '#8ea6c6', 'font-family': FONT, 'font-size': 12.5, 'font-weight': 500, 'letter-spacing': 0.4, 'text-anchor': 'start' }, G.labels);
    el.textContent = t;
    return el;
  };
  const tick = (y, x2) => add('path', { d: `M${LX - 10} ${y - 4} H${x2}`, stroke: '#2f4767', 'stroke-width': 1, 'stroke-dasharray': '2 4' }, G.labels);
  label(96, 'GENERATION'); tick(96, 318);
  label(254, 'TRANSFORMER'); tick(254, 284);
  label(380, 'MV SWITCHGEAR'); tick(380, 298);
  label(476, 'LOCAL PANEL'); tick(476, 228);
  label(556, 'CABLE TRAY'); tick(556, 270);
  label(650, 'Ex MOTOR'); tick(650, 276);
  label(758, 'LIGHTING TOWER'); tick(758, 289);
  const earthLabel = add('text', { x: 0, y: 0, fill: '#8ea6c6', 'font-family': FONT, 'font-size': 11.5, 'letter-spacing': 0.6, transform: 'translate(64 690) rotate(-90)' }, G.labels);
  earthLabel.textContent = 'EARTH GRID  ·  BONDING TO EVERY STRUCTURE';
  const mastLabel = add('text', { x: 0, y: 0, fill: '#8ea6c6', 'font-family': FONT, 'font-size': 11.5, 'letter-spacing': 0.6, transform: 'translate(24 26) rotate(90)' }, G.labels);
  mastLabel.textContent = 'MAST · AIR TERMINAL';
  add('path', { d: 'M36 78 H43', stroke: '#3b5679', 'stroke-width': 1, 'stroke-dasharray': '2 3' }, G.labels);

  group('flash');
  const flashAll = add('rect', { x: 0, y: 0, width: 460, height: 900, fill: '#bfe2ff', opacity: 0 }, G.flash);

  // ---------- frame ----------
  // t: scroll progress 0..1 (lighting chain). now: seconds (ambient motion).
  const T = 6.4;            // strike loop, seconds
  function renderAt(t, now) {
    const p = clamp(t, 0, 1);
    const tt = (now || 0) % T;

    rotor.setAttribute('transform', `translate(304 248) rotate(${(now || 0) * 22})`);
    stars.forEach((s, i) => s.setAttribute('opacity', 0.08 + 0.1 * (0.5 + 0.5 * Math.sin((now || 0) * 1.2 + i * 1.7))));
    heat1.setAttribute('opacity', 0.22 + 0.1 * Math.sin((now || 0) * 2.2));
    heat2.setAttribute('opacity', 0.26 + 0.12 * Math.sin((now || 0) * 2.6 + 1));

    // sources feed the bus
    const sp = clamp(p / 0.1, 0, 1);
    solarF.setAttribute('opacity', sp > 0 ? 0.95 : 0);
    windF.setAttribute('opacity', sp > 0 ? 0.95 : 0);
    const sPt = solarF.getPointAtLength(LS * sp), wPt = windF.getPointAtLength(LW * sp);
    solarDot.setAttribute('cx', sPt.x); solarDot.setAttribute('cy', sPt.y);
    windDot.setAttribute('cx', wPt.x); windDot.setAttribute('cy', wPt.y);
    const dOp = sp > 0 && sp < 0.99 ? 1 : 0;
    solarDot.setAttribute('opacity', dOp); windDot.setAttribute('opacity', dOp);

    // lightning: once the mast stage is lit, a strike every loop, surge down the trunk
    const armed = p > 0.01;
    const strike = armed && ((tt > 0.35 && tt < 0.52) || (tt > 0.66 && tt < 0.78));
    bolt.setAttribute('opacity', strike ? 1 : 0);
    boltWide.setAttribute('opacity', strike ? 0.55 : 0);
    flashAll.setAttribute('opacity', strike ? 0.08 : 0);
    mastGlow.setAttribute('opacity', armed && tt > 0.35 && tt < 1.2 ? 0.9 * (1 - (tt - 0.35) / 0.85) : 0);
    const q = armed ? clamp((tt - 0.5) / 2.2, 0, 1) : 0;
    earthTrail.setAttribute('stroke-dashoffset', `${LE * (1 - q)}`);
    earthTrail.setAttribute('opacity', q > 0 ? 0.95 : 0);
    const ePt = earthTrail.getPointAtLength(LE * q);
    earthDot.setAttribute('cx', ePt.x); earthDot.setAttribute('cy', ePt.y);
    earthDot.setAttribute('opacity', q > 0 && q < 0.99 ? 1 : 0);
    drops.forEach((d, i) => {
      const on = q * 800 > TAPS[i][0] - 200;
      d.setAttribute('stroke', on ? '#35d3b7' : '#24405c');
      d.setAttribute('opacity', on ? 0.85 : 1);
    });
    spread.forEach((el, i) => {
      const w = clamp((q - 0.82) / 0.18, 0, 1);
      el.setAttribute('opacity', w > 0 && w < 1 ? 0.85 * (1 - w) : 0);
      const k = 0.6 + 1.5 * w;
      el.setAttribute('rx', (30 + i * 20) * k);
      el.setAttribute('ry', (8 + i * 5) * k);
    });
    rodGlow.setAttribute('opacity', q > 0.8 ? 0.75 * clamp((q - 0.8) / 0.2, 0, 1) : 0);

    // main riser
    trail.setAttribute('stroke-dashoffset', `${L * (1 - p)}`);
    trail.setAttribute('opacity', p > 0 ? 0.95 : 0);
    let first = null;
    for (let i = 0; i < dots.length; i++) {
      const qq = p - i * 0.008;
      if (!(p > 0 && qq > 0.001)) { dots[i].setAttribute('opacity', 0); continue; }
      const pt = trail.getPointAtLength(L * qq);
      dots[i].setAttribute('cx', pt.x); dots[i].setAttribute('cy', pt.y);
      dots[i].setAttribute('opacity', i === 0 ? 1 : (1 - i / dots.length) * 0.7);
      if (i === 0) first = pt;
    }
    if (first) {
      head.setAttribute('cx', first.x); head.setAttribute('cy', first.y);
      head.setAttribute('r', 6 + 2.5 * (0.5 + 0.5 * Math.sin((now || 0) * 7)));
      head.setAttribute('opacity', 0.5);
    } else head.setAttribute('opacity', 0);

    const txOn = smooth((p - 0.26) / 0.06);
    txGlow.setAttribute('opacity', 0.9 * txOn);
    capA.setAttribute('fill', txOn > 0.5 ? '#ffb64d' : '#325579');
    capB.setAttribute('fill', txOn > 0.5 ? '#ffb64d' : '#325579');

    const brk = smooth((p - 0.42) / 0.03);
    breakerArm.setAttribute('transform', `rotate(${-34 * (1 - brk)} 576 414)`);
    breakerArm.setAttribute('stroke', brk > 0.6 ? '#8ff5e2' : '#7c8aa5');
    flashRect.setAttribute('opacity', 0.5 * Math.max(0, 1 - Math.abs(p - 0.44) / 0.02));
    leds.forEach((led, i) => {
      const at = 0.4 + i * 0.012;
      const on = clamp((p - at) / 0.02, 0, 1);
      led.setAttribute('fill', on > 0.4 ? '#ffb64d' : '#33507a');
      led.setAttribute('r', 2.1 + 0.7 * on);
    });

    const press = smooth((p - 0.56) / 0.02);
    arm.setAttribute('x2', 9 + 5 * press);
    arm.setAttribute('y2', -14 - 5 * press);
    pressFlash.setAttribute('opacity', 0.9 * Math.max(0, 1 - Math.abs(p - 0.57) / 0.025));
    const panelOn = smooth((p - 0.57) / 0.03);
    lcpLamp.setAttribute('fill', panelOn > 0.5 ? '#35d3b7' : '#33507a');
    lcpLamp.setAttribute('r', 2.4 + 0.9 * panelOn);
    lcpScreen.setAttribute('opacity', 0.35 * panelOn);
    lcpBtn.setAttribute('fill', press > 0.5 ? '#8ff5e2' : '#4a6f9e');

    const motorOn = smooth((p - 0.76) / 0.05);
    motorGlow.setAttribute('opacity', 0.85 * motorOn);
    impeller.setAttribute('transform', `translate(943 416) rotate(${(now || 0) * 260 * motorOn})`);

    const lightOn = smooth((p - 0.9) / 0.06);
    cones.forEach((c) => c.setAttribute('opacity', 0.9 * lightOn));
    pool.setAttribute('opacity', lightOn);
    lamps.forEach((l) => l.setAttribute('fill', lightOn > 0.5 ? '#ffe6c0' : '#33507a'));
    lampGlow.forEach((g) => g.setAttribute('opacity', 0.85 * lightOn));
  }

  return { renderAt };
}
