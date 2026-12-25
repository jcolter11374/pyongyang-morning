// Act two: on-the-spot guidance. Respected Comrade Kim Jong Un looks at a scale, an oven and a bucket for ninety seconds, and Bora
// holds one of the notebooks. Everything he says has to be caught on the page, coughs included. What the neighbors say must not be.
//
// Returns { word: 'round' | 'quiet' | 'patient', caught, missed, page: [...] }. word is what bread must be from now on: he coughed,
// and Bora had to say what she had heard. page holds the true things she caught by accident, if she kept the page.
SetPieces.guidance = async kit => {
  if (!Kit.world) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'setpieces/act2/world.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
  const { R, P, L, C, E, G, T, person, face, Who } = Kit, w = Kit.world(kit), { clamp, mix, ease } = w; w.box.classList.add('guidance'); kit.ov.classList.add('g'); w.room = 96;
  // Comrade Jin and Min-ho, as drawn in act two's cast2.js. The act's own drawings are used if they are there.
  const cast = {
    min: (m) => E(0, 0, 36, 7, '#0002') + R(-16, -40, 12, 36, '#6b6258', 4) + R(4, -40, 12, 36, '#5d554c', 4) + R(-13, -14, 7, 7, '#f0c4a4') + R(7, -14, 7, 7, '#f0c4a4') + R(-20, -9, 17, 10, '#4a3a2e', 5) + R(3, -9, 17, 10, '#4a3a2e', 5)
      + P('M-25-90q25-14 50 0l3 52q-28 8-56 0z', '#4a7fb0') + P('M6-96q12 2 19 6l3 52q-9 3-18 4z', '#3c6a96') + L('M0-94v54', '#2f5679', 2.5) + R(-20, -62, 14, 13, '#e0b04a', 2) + L('M-20-62l14 13', '#a87a2a', 1.6, 'stroke-dasharray="2 3"')
      + L('M-24-86q-13 14-8 28', '#4a7fb0', 12) + L('M24-86q13 14 8 28', '#3c6a96', 12) + L('M-32-57v8M32-57v8', '#f0c4a4', 9) + C(-32, -46, 6, '#f0c4a4') + C(32, -46, 6, '#f0c4a4') + L('M26-54h12M26-51h12', '#fbf6ec', 2) + L('M37-50q8 10 2 22', '#fbf6ec', 1.8)
      + P('M-13-97l13 11 13-11z', '#f3ece2') + C(-27, -114, 6, '#f0c9a8') + C(27, -114, 6, '#f0c9a8') + E(0, -116, 27, 26, '#f5cfb1') + P('M-29-118q-2-28 29-29 31 1 29 29l-7-9-8 5-8-7-9 7-8-6-9 6z', '#33262a') + L('M-6-146q-2-9 6-12M4-146q4-6 10-5', '#33262a', 4)
      + face(-111, 26, m) + (m ? '' : R(1.5, -101, 4, 4, '#7d3b3b', 1)),
    jin: (m) => E(0, 0, 58, 9, '#0002') + R(-26, -36, 20, 34, '#5b5560', 5) + R(6, -36, 20, 34, '#4e4853', 5) + R(-31, -10, 26, 11, '#2b2a2e', 5) + R(5, -10, 26, 11, '#2b2a2e', 5)
      + P('M-44-46q-8-80 44-86 52 6 44 86-44 12-88 0z', '#c98a52') + P('M12-131q36 8 32 85-14 4-28 6z', '#b37743') + P('M-29-112h58l7 82q-36 10-72 0z', '#fdf8ee') + L('M-29-112l-6-14M29-112l6-14', '#fdf8ee', 6) + R(-15, -72, 30, 20, '#eee5d5', 3)
      + L('M-40-114q-20 18-13 40', '#c98a52', 21) + L('M40-114q20 18 13 40', '#b37743', 21) + L('M-52-72q4 14 18 16M52-72q-4 14-18 16', '#e5b48f', 14) + C(-31, -56, 9, '#e5b48f') + C(31, -56, 9, '#e5b48f') + C(-45, -66, 4, '#fff', 'opacity=".8"') + C(47, -64, 3, '#fff', 'opacity=".8"')
      + E(0, -154, 33, 30, '#eabb96') + P('M-34-160q-3 14 2 22l5-20zM34-160q3 14-2 22l-5-20z', '#6b5a56') + P('M-32-170q-18-34 8-40 8-16 24-10 18-8 26 10 24 8 6 40z', '#fffdf7') + P('M8-219q14 0 18 9 24 8 6 40H18q8-24-10-49z', '#ece4d6') + R(-34, -178, 68, 15, '#f7f0e2', 4)
      + L('M-19-162q6-5 11-2M19-162q-6-5-11-2', '#6b5a56', 3) + face(-150, 31, m) + C(-21, -133, 3.4, '#fff', 'opacity=".9"') + C(17, -164, 2.6, '#fff')
  };
  Object.assign(kit.people, { jin: { name: ['Comrade Jin', '진 동무'], bust: `<svg viewBox="-52 -222 104 104">${(Who.jin || cast.jin)()}</svg>` }, min: { name: ['Min-ho', '민호'], bust: `<svg viewBox="-46 -160 92 92">${(Who.min || cast.min)()}</svg>` } });

  // ======== the three rooms, side by side: shop, bakery, yard ========
  const K = [640, 1760, 2900], END = 3560, FL = 470, pat = (id, c, d) => `<pattern id="${id}" width="68" height="76" patternUnits="userSpaceOnUse">${R(0, 0, 22, 76, '#fff', 0, 'opacity=".12"')}${C(45, 38, 4, c, `opacity="${d}"`)}</pattern>`;
  const threeAt = x => ['sung', 'il', 'un'].map((id, i) => R(x + i * 92 - 5, 196, 80, 102, '#0002', 3) + R(x + i * 92 - 7, 192, 80, 102, '#8a5a24', 4) + R(x + i * 92 - 3, 196, 72, 94, '#dba83c', 2) + Leaders.svg(id, 64, 86, x + i * 92 + 1, 200)).join('');
  const goods = (x, y, n, f) => [...Array(n)].map((_, i) => f(x + i * 40, y)).join(''), tin = (x, y) => R(x - 13, y - 34, 26, 34, '#d9695f', 3) + R(x - 13, y - 24, 26, 13, '#fff8ee') + C(x, y - 17.5, 4, '#d9322e'), jarA = (x, y) => R(x - 12, y - 32, 24, 32, '#bcd6c8', 6) + R(x - 10, y - 38, 20, 8, '#a65f3c', 2);
  let bg = `<defs>${pat('gp1', '#f0c95a', .5) + pat('gp2', '#fff8ee', .6)}<linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#93bdd2"/><stop offset="1" stop-color="#f6e2d3"/></linearGradient></defs>`;
  // the shop
  bg += R(-500, -400, 1660, 870, '#a5d3c6') + R(-500, -400, 1660, 800, 'url(#gp1)') + R(-500, 392, 1660, 78, '#e7a8a0') + R(-500, 386, 1660, 9, '#fbf1e6') + R(-500, FL, 1660, 400, '#d6a552') + [...Array(30)].map((_, i) => L(`M${-500 + i * 56} ${FL}l${(i - 15) * 9} 230`, '#b98838', 2)).join('') + '<g class=\"three\">' + threeAt(290) + '</g>'
    + [250, 330].map((y, j) => R(812, y, 310, 9, '#8a5c3b', 2) + goods(836, y, 8, (x, y) => j ? jarA(x, y) : tin(x, y))).join('');
  // the bakery
  bg += R(1160, -400, 1120, 870, '#f3d3a4') + R(1160, -400, 1120, 800, 'url(#gp2)') + R(1160, 392, 1120, 78, '#c98a52') + R(1160, 386, 1120, 9, '#fff3dc') + R(1160, FL, 1120, 400, '#c9b9a4') + [...Array(21)].map((_, i) => L(`M${1160 + i * 56} ${FL}l${(i - 10) * 9} 230`, '#ab9a84', 2)).join('') + L(`M1160 530H2280`, '#ab9a84', 2) + '<g class=\"three\">' + threeAt(1410) + '</g>'
    + P('M2080 470V300q0-70 80-70t80 70v170z', '#b4654a') + P('M2110 470V330q0-46 50-46t50 46v140z', '#8c4a36') + R(2124, 350, 72, 58, '#33262a', 8) + R(2140, 70, 40, 170, '#a3563e') + [...Array(12)].map((_, i) => R(2088 + i % 4 * 38, 246 + (i / 4 | 0) * 16, 32, 11, '#c77a5e', 2)).join('') + G(2030, 474, P('M-32 0q-8-44 4-62h50q14 20 6 62z', '#efe4cf') + L('M-24-62q22 10 42 0', '#c9b48f', 4) + T(-1, -24, 19, '밀가루', '#a87a42')) + G(1622, 474, P('M-30 0q-6-14 2-20h54q10 6 4 20z', '#efe4cf') + L('M-24-18h46', '#c9b48f', 3));
  // the yard
  bg += R(2280, -400, 1800, 870, 'url(#gs)') + G(3220, 320, P('M-44 0L-3-190h6L44 0z', '#8fb0c0') + P('M0-194L3-190 44 0H16z', '#7799ab')) + G(3400, 320, P('M-10 0L-7-150H7L10 0z', '#d8d0c4') + P('M-9-150q-7-16 4-26 0 9 6 7-1-10 6-17 1 12 6 16 6 10-2 20z', '#d9322e')) + P('M2280 330Q2700 240 3100 300T4080 270V470H2280z', '#a9bfae')
    + R(2280, -400, 330, 870, '#eab0a7') + R(2610, -400, 16, 870, '#cf948c') + [...Array(24)].map((_, i) => { const x = 2306 + i % 4 * 76, y = -330 + (i / 4 | 0) * 112; return R(x, y, 50, 66, '#fbf1e6', 3) + R(x + 5, y + 5, 40, 56, '#8fa5ad'); }).join('') + R(2280, FL, 1800, 400, '#c3b8a6') + R(2280, FL - 6, 1800, 9, '#a3988a') + [...Array(20)].map((_, i) => L(`M${2300 + i * 90} ${FL}l${(i - 7) * 14} 230`, '#ada294', 2)).join('') + L('M2280 540H4080', '#ada294', 2)
    + L('M3560 480q-6-90 0-170M3560 360q-36-30-46-70M3560 330q30-26 40-66', '#6f5240', 14) + [[3500, 280], [3606, 250], [3560, 226]].map(a => C(a[0], a[1], 40, '#8fa86b')).join('');
  // the walls between them
  bg += [[1160, '#fbf1e6'], [2280, '#fbf1e6']].map(a => R(a[0] - 16, -400, 32, 880, a[1]) + R(a[0] - 16, -400, 8, 880, '#dccbb8')).join('');
  w.layer(bg, { x: -500, y: -400, w: 4580, h: 1300, z: 0 });

  // ---- what he comes to look at ----
  const scaleArt = E(0, 0, 90, 8, '#0002') + R(-84, -92, 168, 92, '#94673f', 5) + R(-92, -100, 184, 13, '#b8834f', 4) + G(0, -100, R(-9, -8, 18, 8, '#c9a13a') + R(-3, -62, 6, 56, '#dba83c') + `<g transform="rotate(-7 0 -58)">${L('M-46-58H46', '#dba83c', 6) + L('M-46-58l-15 30h30zM46-58l-15 30h30z', '#c9a13a', 1.6) + P('M-64-28h36q-4 13-18 13t-18-13zM28-28h36q-4 13-18 13t-18-13z', '#e8c867') + R(-55, -42, 18, 14, '#6f6660', 2) + R(38, -38, 14, 10, '#6f6660', 2)}</g>`);
  const loaf = n => P('M-34 0q-8-36 34-38 42 2 34 38z', n ? '#d9984e' : '#d9984e') + P('M8-37q30 6 26 37H14q10-20-6-37z', '#bf7f3c') + L('M-16-30l8 14M0-33l8 14', '#f3c98a', 4) + (n ? C(-30, -30, 12, '#f3d3a4') + C(-20, -39, 10, '#f3d3a4') : '');
  const tableArt = E(0, 0, 96, 8, '#0002') + R(-80, -84, 13, 84, '#8a5c3b') + R(67, -84, 13, 84, '#8a5c3b') + R(-96, -96, 192, 15, '#b8834f', 4) + E(0, -97, 46, 7, '#fffdf7') + `<g class="loaf" transform="translate(0 -98)">${loaf()}</g>`;
  const bucketArt = E(0, 0, 46, 7, '#0002') + L('M-34-52q34-44 68 0', '#77858b', 4) + P('M-36-54h72l-10 54h-52z', '#8fa9b5') + P('M10-54h26l-10 54H8z', '#77919e') + E(0, -54, 36, 9, '#5f7783') + L('M-33-38h66', '#6d8692', 3);
  const pumpArt = E(0, 0, 60, 8, '#0002') + R(-54, -18, 108, 18, '#8e8a86', 5) + R(-14, -120, 28, 104, '#3f6d74', 5) + R(4, -120, 10, 104, '#325961') + R(-22, -132, 44, 16, '#4d828a', 5) + L('M-12-92q-34-2-36 24', '#3f6d74', 13) + L('M0-134q36-14 60 22', '#2f4f55', 8) + C(62, -110, 7, '#d9322e');
  const thing = [w.add(scaleArt, { x: K[0] + 118, y: 504, z: 210 }), w.add(tableArt, { x: K[1] + 118, y: 504, z: 210 }), w.add(bucketArt, { x: K[2] + 116, y: 512, z: 210 })]; w.add(pumpArt, { x: K[2] + 166, y: 492, z: 200 });

  // ---- the people ----
  const ok = w.add(Who.ok(), { x: K[0] + 250, y: 500, z: 205, k: .98 }), jin = w.add((Who.jin || cast.jin)(), { x: K[1] + 262, y: 500, z: 205, k: 1.02 }), min = w.add((Who.min || cast.min)(), { x: K[2] + 285, y: 520, z: 206, k: 1.05 }), gran = w.add(Who.baek(), { x: K[2] + 372, y: 502, z: 204, k: .96 });
  const un = w.add(Leaders.stand('un'), { x: K[0] - 700, y: 512, k: 1.04, z: 260, cls: 'un' });
  const book = (x, y, s = 1) => G(x, y, `<g transform="scale(${s})">` + P('M-26-6q13-8 26 0 13-8 26 0v30q-13-8-26 0-13-8-26 0z', '#fffdf7', 'stroke="#c9bfb1" stroke-width="2"') + L('M0-6v30M-20 2h13M-20 9h13M7 2h13M7 9h13', '#a39a90', 1.8) + '</g>');
  const official = o => E(0, 0, 50, 8, '#0002') + R(-19, -38, 15, 36, o.legs, 4) + R(4, -38, 15, 36, o.legs, 4) + R(-24, -9, 20, 10, '#17151c', 5) + R(4, -9, 20, 10, '#17151c', 5) + P('M-36-138q36-14 72 0l7 100q-43 10-86 0z', o.coat) + P('M6-144q19 1 30 6l7 100q-17 4-33 5z', o.shade)
    + (o.medals ? [0, 1, 2, 3].map(r => [0, 1, 2].map(i => R(-31 + i * 10, -126 + r * 14, 8, 5, ['#d9322e', '#3f6fae', '#43a35b'][(i + r) % 3]) + C(-27 + i * 10, -117 + r * 14, 3.6, '#ffd34d')).join('')).join('') + R(-41, -141, 18, 7, '#dba83c', 2) + R(23, -141, 18, 7, '#dba83c', 2) : R(-26, -118, 6, 6, '#d9322e', 1)) + P('M-13-143l13 15 13-15z', '#f3ece2') + (o.medals ? '' : P('M-4-134h8l3 24-7 8-7-8z', o.tie))
    + L('M-35-130q-18 34 12 48', o.coat, 16) + book(0, -84, 1) + `<g class="pen">${L('M35-130q18 32-14 44', o.shade, 16) + C(18, -84, 8, o.skin) + L('M15-86L8-72', '#d9322e', 3.4)}</g>` + C(-23, -79, 8, o.skin) + `<g class="hd">` + (o.back || '') + E(0, -170, 28, 28, o.skin) + `<g class="fc">${face(-164, 28, 1)}${o.specs ? C(-11, -164, 8.5, 'none', 'stroke="#3b3032" stroke-width="2.4"') + C(11, -164, 8.5, 'none', 'stroke="#3b3032" stroke-width="2.4"') + L('M-3-164h6', '#3b3032', 2.4) : ''}</g>` + o.top + '</g>';
  const hat = (c, d, s) => `<g transform="translate(0 -186) scale(${s})">` + E(0, -16, 46, 17, c) + P('M-31-8q31-12 62 0l1 12q-32-11-64 0z', '#c02624') + P('M-32 3q32-11 64 0l1 5q-33 10-66 0z', '#17151c') + C(0, -10, 6.5, '#ffd34d') + '</g>';
  const LOOK = [{ coat: '#7d8a5c', shade: '#68754a', legs: '#5a6642', skin: '#e2b08a', medals: 1, back: C(0, -172, 29, '#8d8788'), top: hat('#7d8a5c', '', 1.12) }, { coat: '#4b4d5e', shade: '#3b3d4c', legs: '#33343f', skin: '#eab892', tie: '#a5333a', specs: 1, back: C(0, -174, 30, '#3a2d30'), top: P('M-29-172q0-28 29-28t29 28q-8-14-29-14t-29 14z', '#3a2d30') }, { coat: '#6d7a50', shade: '#586440', legs: '#4d5838', skin: '#d9a583', medals: 1, back: C(0, -172, 29, '#5b4a46'), top: hat('#6d7a50', '', 1.28) }, { coat: '#5d6076', shade: '#4a4d61', legs: '#3f4152', skin: '#f1c7a6', tie: '#2f7f7c', back: C(0, -173, 30, '#8d8788'), top: P('M-28-174q4-22 28-23t28 23q-20-10-56 0z', '#8d8788') }];
  const men = LOOK.map((o, i) => { const a = w.add(official(o), { x: un.x - 165 - i * 92, y: 502 - i % 2 * 9, k: .98, z: 250 - i, cls: 'off' }); a.gap = 165 + i * 92; a.fc = a.q('.fc'); a.pen = a.q('.pen'); a.look = 1; a.hop = 0; return a; });
  kit.people.gen = { name: ['The General', '장령'], bust: `<svg viewBox="-54 -226 108 108">${official(LOOK[0])}</svg>` };
  const ri = w.add(Who.ri(), { x: K[0] + 60, y: 512, z: 262 });

  // Bora in front, with the notebook over her head
  const boraArt = E(0, 0, 40, 7, '#0003') + `<g class="ll">${R(-17, -40, 12, 36, '#4d4152', 4) + P('M-19-10h14q8 2 8 9h-22z', '#2b2230')}</g><g class="lr">${R(5, -40, 12, 36, '#4d4152', 4) + P('M3-10h14q8 2 8 9H3z', '#2b2230')}</g><g class="up">` + P('M-26-86h52l10 55q-36 11-72 0z', '#35507e') + P('M5-84h21l10 54q-15 5-29 5z', '#2a406a') + P('M-26-92q26-14 52 0l3 34q-29 7-58 0z', '#f4efe6') + P('M8-97q12 1 18 5l3 34q-9 2-18 3z', '#e2dace') + P('M-19-95q19 12 38 0l-3 13q-16 8-32 0z', '#d9322e') + P('M-3-84l-9 26 12-5 11 6-8-27z', '#c02624')
    + C(0, -122, 32, '#2d2028') + L('M-27-114q-13 14-7 34M27-114q13 14 7 34', '#2d2028', 12) + C(-34, -82, 5, '#d9322e') + C(34, -82, 5, '#d9322e') + `<g class="high">${L('M-25-88Q-56-104-46-146', '#f4efe6', 12) + L('M25-88Q56-104 46-146', '#e2dace', 12)}</g>` + E(0, -116, 26, 25, '#f5cfb1') + `<g class="fc">${face(-114, 26)}</g>` + P('M-28-119q2-27 28-28 26 1 28 28-14-3-18-15-14 13-38 15z', '#2d2028')
    + `<g class="open">${P('M-64-160q32-16 64 0 32-16 64 0l5 13q-35-15-69 1-34-16-69-1z', '#c02624') + P('M-62-164q31-16 62 0 31-16 62 0l3 11q-33-14-65 1-32-15-65-1z', '#fffdf7') + L('M0-164v13M-48-162q18-6 38 0M10-162q18-6 38 0M-50-157q20-6 40 0M10-157q20-6 40 0', '#b9ad9b', 1.8)}</g><g class="shut" display="none">${R(-34, -172, 68, 17, '#c02624', 3) + R(-32, -168, 64, 9, '#fffdf7')}</g>` + `<g class="hands">${C(-46, -148, 7.5, '#f0c4a4') + C(46, -148, 7.5, '#f0c4a4')}</g><g class="low" display="none">${L('M-25-87q-16 18-3 30M25-87q16 18 3 30', '#ece5d8', 12) + R(-23, -78, 46, 34, '#c02624', 3) + R(-17, -72, 34, 9, '#fff8ee', 2) + C(-25, -56, 6.5, '#f0c4a4') + C(25, -56, 6.5, '#f0c4a4')}</g></g>`;
  const bora = w.add(boraArt, { x: K[0] - 120, y: 634, k: 1, z: 700 }), B = Object.fromEntries(['ll', 'lr', 'up', 'fc', 'open', 'shut', 'high', 'hands', 'low'].map(q => [q, bora.q('.' + q)])); let shut = false, step = 0, vx = 0, playing = false, mouse = null, mdown = false, dip = 0;
  const TOP = 634 - 164, hold = up => { for (const q of ['open', 'high', 'hands', 'low']) B[q].setAttribute('display', (q === 'low') !== up ? '' : 'none'); B.shut.setAttribute('display', 'none'); shut = false; };
  kit.box.onpointermove = kit.box.onpointerdown = e => { mouse = e.clientX; if (e.type === 'pointerdown' && e.pointerType === 'mouse') mdown = true; }; const letGo = () => mdown = false; addEventListener('pointerup', letGo); addEventListener('pointercancel', letGo);

  // the camera keeps him in the middle of things
  const cam = { x: K[0] - 60 }; let lowWas = null;  // in a low, wide window the portraits hang lower and further left, clear of the line at the top
  w.view = dt => { const a = innerWidth / innerHeight, h = a > 2 ? 432 : clamp(900 / a, 440, 620); w.cam.h = h; w.cam.y = 646; const low = a > 2; if (low !== lowWas) { lowWas = low; w.box.querySelectorAll('.three').forEach(g => g.setAttribute('transform', low ? 'translate(-165 24)' : '')); } w.cam.x = w.time ? mix(w.cam.x, cam.x, ease(dt, 2.6)) : cam.x; }; w.view(1);

  w.job(dt => {
    const p = kit.pad; let want = 0; if (p.x) { mouse = null; want = p.x * 470; } else if (mouse !== null) { const d = w.wx(mouse) - bora.x; want = Math.abs(d) < 5 ? 0 : clamp(d * 9, -620, 620); }
    if (!playing) want = 0; vx += (want - vx) * ease(dt, 14); bora.x = clamp(bora.x + vx * dt, w.cam.x - w.half + 62, w.cam.x + w.half - 62); const go = Math.abs(vx) > 30; step += dt * Math.abs(vx) / 26; const sw = go ? Math.sin(step) * 20 : 0; B.ll.setAttribute('transform', `rotate(${sw.toFixed(1)} -11 -38)`); B.lr.setAttribute('transform', `rotate(${(-sw).toFixed(1)} 11 -38)`);
    dip = Math.max(0, dip - dt * 5); B.up.setAttribute('transform', `translate(0 ${(dip * 9 + (go ? Math.abs(Math.sin(step)) * -3 : 0)).toFixed(1)}) rotate(${clamp(vx / 90, -5, 5).toFixed(1)})`); B.fc.setAttribute('transform', `translate(${clamp(vx / 60, -7, 7).toFixed(1)} 0)`); const s = playing && (w.a || mdown); if (s !== shut) { shut = s; B.open.setAttribute('display', s ? 'none' : ''); B.shut.setAttribute('display', s ? '' : 'none'); w.fx('click'); w.lit(s ? 'a' : ''); }
    men.forEach((m, i) => { const t = un.x - m.gap; const d = t - m.x; const mv = clamp(d * 3.2, -300, 300); m.x += mv * dt; m.r = Math.abs(mv) > 20 ? Math.sin(w.time * 13 + i) * 2.4 : 0; m.hop = Math.max(0, m.hop - dt); m.fc.setAttribute('transform', `translate(${(m.stare > 0 ? clamp((bora.x - m.x) / 30, -9, 9) : 7).toFixed(1)} ${m.stare > 0 ? 6 : 0})`); m.stare = Math.max(0, (m.stare || 0) - dt); m.pen.setAttribute('transform', m.hop > 0 ? `translate(${(Math.sin(w.time * 46 + i) * 4).toFixed(1)} ${(Math.cos(w.time * 38 + i) * 2).toFixed(1)})` : ''); });
  });
  const write = s => men.forEach((m, i) => m.hop = s + i * .05), stare = s => men.forEach(m => m.stare = s);
  const mouth = (a, on) => a.e.classList.toggle('talk', on), point = deg => { un.q('.ar').style.transform = deg ? `rotate(${deg}deg)` : ''; };
  async function walkTo(x, speed = 190) { let ph = 0; await w.until(dt => { const d = x - un.x; un.x += clamp(d, -speed * dt, speed * dt); ph += dt * 9; un.r = Math.sin(ph) * 2.6; un.y = 512 - Math.abs(Math.sin(ph)) * 4; cam.x = un.x + 40; return Math.abs(x - un.x) < 2; }); un.r = 0; un.y = 512; }

  // ======== words in the air ========
  const line = document.createElement('div'); line.className = 'g-line'; line.innerHTML = '<b aria-live="off"></b>'; kit.box.append(line); const lineB = line.firstChild;
  const show = ws => { lineB.innerHTML = ws.map(t => `<i>${t}</i>`).join(' '); return [...lineB.children]; };
  let caught = 0, missed = 0; const page = [], air = new Set(); let WIND = 0;
  function toss(text, from, tx, o = {}) {
    const a = w.words(text, { x: from[0], y: from[1], z: 640, k: .3, cls: 'g-word ' + (o.cls || '') }), v = o.v || 108; let t = 0, st = 0, lie = 0; air.add(a); const x0 = a.x, y0 = a.y, up = Math.max(y0 - 34, w.top + (lineB.offsetHeight + 34 * kit.u()) / w.s); const half = () => a.e.offsetWidth / 2 / w.s; a.tx = tx;
    const end = r => { air.delete(a); if (o.on) o.on(r); };
    return w.job(dt => {
      t += dt; a.k = Math.min(1, .3 + t * 3);
      if (st === 0) { const q = clamp(t / .8, 0, 1), e = 1 - (1 - q) * (1 - q); a.x = mix(x0, tx, e) + Math.sin(t * 2.4 + tx) * (o.sway ?? 9) * q + (WIND ? Math.sin(t * 1.7) * WIND * q : 0); a.y = t < .5 ? mix(y0, up, Math.sin(t / .5 * Math.PI / 2)) : up + (t - .5) * v; a.r = Math.sin(t * 2.4 + tx) * 4;
        if (a.y >= TOP - 6 && a.y < TOP + 34 && !shut && Math.abs(a.x - bora.x) < 60 + Math.min(half(), 90) * (o.true ? .22 : .5)) { st = 1; t = 0; dip = 1; end(1); }
        else if (a.y > 622) { st = 2; t = 0; a.r = 0; if (o.true) { end(0); st = 3; } else { a.e.classList.add('floor'); w.fx('drop'); if (o.fell) o.fell(); } } }
      else if (st === 1) { a.x = mix(a.x, bora.x, ease(dt, 20)); a.y = mix(a.y, TOP, ease(dt, 20)); a.k = Math.max(.05, 1 - t * 5); if (t > .19) { a.remove(); return true; } }
      else if (st === 2) { a.y = 618; if (Math.abs(a.x - bora.x) < 46 + half() * .4 && !shut && (lie += dt) > .12) { st = 1; t = 0; dip = 1; end(2); } else if (t > (o.lie || 2)) { st = 3; t = 0; end(0); } }
      if (st === 3) { a.e.style.opacity = clamp(1 - t * 3, 0, 1); if (t > .4) { a.remove(); return true; } }
    });
  }
  // One remark. Each word lands within reach of the one before. aside: what a neighbor says in the middle of it.
  // said beside Bora, over the empty floor, on the side with more room
  // and not on top of a word that is falling there
  const aloud = (t, c) => { const btn = kit.ov.querySelector('.moves button'), edge = btn && btn.offsetWidth ? w.wx(btn.getBoundingClientRect().left) - 100 : 1e9, ok = d => bora.x + d < edge && Math.abs(bora.x + d - w.cam.x) < w.half - 130 && ![...air].some(a => a.y > 330 && Math.abs(a.x - bora.x - d) < 190), d = [-175, 175].sort((a, b) => Math.abs(bora.x + a - w.cam.x) - Math.abs(bora.x + b - w.cam.x)).find(ok); if (d) w.pop(t, bora.x + d, 596, c); };
  let lane = 0; const MISS = ['They all heard that!', 'The others have it!', 'It was noticed!']; let mi = 0;
  async function remark(ws, { gap = .92, odd, aside, who, v, point: pt } = {}) {
    const slots = show(ws); let left = ws.length; const k0 = un.x; if (pt) point(-88);
    const lim = Math.min(250, w.half * .62), reachable = 330 * gap, b = kit.ov.querySelector('.moves'), right = Math.max(110, Math.min(lim, w.half - b.offsetWidth / w.s - 30));  // nothing lands behind the button
    for (let i = 0; i < ws.length; i++) {
      let nx; for (let n = 0; n < 12; n++) { nx = (Math.random() * 2 - 1) * lim - 30; if (nx < right && Math.abs(nx - lane) < reachable && Math.abs(nx - lane) > 50 && Math.abs(nx + 6) > 88) break; nx = lane > 0 ? 100 : -112; } lane = nx;
      mouth(un, true); w.fx('un'); const el = slots[i]; toss(ws[i], [un.x + 6, un.y - 172], k0 + nx, { v, cls: odd ? 'odd' : '', on: r => { left--; if (r) { caught++; el.classList.add('in'); w.fx('pen'); if (r === 2) aloud('Picked up!', 'good'); } else { missed++; el.classList.add('out'); } write(.5); }, fell: () => { stare(1.6); w.fx('turn'); if (mi < 3) aloud(MISS[mi++]); } });
      if (aside && i === (aside.at ?? 0)) { await w.wait(gap * .75); mouth(un, false); mouthy(who, true); const s = aside.say; const tx = k0 + clamp(lane + (lane > 0 ? -90 : 90), -lim, lim); toss(s, [who.x - 20, who.y - 160], tx, { true: 1, cls: 'true', v: 88, sway: 5, on: r => { if (r) { page.push(s.replace('<br>', ' ')); stare(2); w.fx('turn'); aloud('Nobody said that!'); } } }); await w.wait(gap + .55); mouthy(who, false); }
      else await w.wait(gap);
    }
    mouth(un, false); if (pt) point(0); await w.until(() => left <= 0);
  }
  const mouthy = (a, on) => { a.r = 0; if (on) { let t = 0; a.saying = 1; w.job(dt => { t += dt; a.r = Math.sin(t * 18) * 1.6; if (!a.saying) { a.r = 0; return true; } }); } else a.saying = 0; };

  let label = null; const shutButton = () => { label = ''; }; w.job(() => { if (label === null) return; const t = kit.pad.on ? kit.pad.keys ? 'Enter' : kit.pad.A : ' '; if (t !== label) { label = t; w.moves([['a', t.trim(), 'Shut the notebook']]); } });

  // ======== the scene ========
  un.x = K[0] - 900; men.forEach(m => m.x = un.x - m.gap); bora.x = K[0] - 90; bora.y = 560; ri.x = K[0] + 50; ri.y = 545; bora.z = 300; hold(false);
  await w.wait(.4); await kit.say('ri', 'He is on the avenue! Every official has brought a notebook. Building 14 is one notebook short. Take this.');
  const q0 = await kit.ask('ri', 'When he speaks, write it down. All of it.', ['With both hands!', 'What if it isn’t important?']);
  await kit.say('ri', q0 ? 'Then write it larger.' : 'If he coughs, that goes in too.', 'And only him, Bora. The others will be talking. Shut the notebook when they do.');
  let q = 0; await w.until(dt => { q = Math.min(1, q + dt / .7); bora.y = mix(560, 634, q); ri.x = mix(K[0] + 50, K[0] + 400, q); ri.y = mix(545, 498, q); return q >= 1; }); ri.z = 203; bora.z = 700; hold(true);
  playing = true; shutButton(); const t0 = w.time;
  lineB.innerHTML = '<u>He is here!</u>Catch his words in the notebook'; w.fx('clap'); await walkTo(K[0], 330); await w.wait(1.1);
  // the shop
  await remark(['This', 'is', 'a', 'scale.'], { gap: 1.25, v: 92, point: 1 }); await w.wait(.3);
  await remark(['It', 'should', 'weigh', 'things.'], { gap: 1.1, v: 98 }); await w.wait(.2);
  mouthy(ok, true); lineB.innerHTML = '<u>Comrade Ok is talking!</u>Move away, or shut the notebook'; await new Promise(r => toss('there is nothing<br>to weigh', [ok.x - 20, ok.y - 160], un.x + clamp(lane, -120, 120), { true: 1, cls: 'true', v: 74, sway: 5, on: got => { mouthy(ok, false); if (got) { page.push('there is nothing to weigh'); stare(2); w.fx('turn'); aloud('Nobody said that!'); } r(); } }));
  await remark(['Heavier', 'things.'], { gap: 1 }); un.r = -4; w.fx('puff'); await w.wait(.2); un.r = 0; await remark(['(cough)'], { gap: .7, odd: 1 });
  // along to the bakery. He remarks on what he passes.
  lineB.innerHTML = ''; let said = 0; const passing = [['Good.', 260], ['Wall.', 560], ['Warm.', 830]], onWay = w.job(() => { const n = passing[said]; if (n && un.x > K[0] + n[1]) { said++; const [el] = show([n[0]]); w.fx('un'); toss(n[0], [un.x + 6, un.y - 172], un.x + 190, { v: 104, on: r => { if (r) { caught++; el.classList.add('in'); w.fx('pen'); } else { missed++; el.classList.add('out'); } write(.4); }, fell: () => stare(1.2) }); } return said === 3; });
  await walkTo(K[1], 215); await w.until(() => !air.size); await w.wait(.2); lane = 0;
  await remark(['You', 'have', 'an', 'oven.'], { gap: .92, point: 1, aside: { at: 3, say: 'it has had no coal<br>since Sunday' }, who: jin });
  // the bite
  jin.x -= 6; const l = thing[1].q('.loaf'); point(-70); await w.wait(.5); l.innerHTML = loaf(1); w.fx('click'); point(-150); let chew = 0; await w.until(dt => { chew += dt; un.y = 512 + Math.abs(Math.sin(chew * 12)) * 2; return chew > .5; }); point(0); un.y = 512; await remark(['Mm.', '(He', 'chewed.)'], { gap: .8, odd: 1 });
  await remark(['Bread', 'should', 'be', 'more', '(cough)'], { gap: .82, aside: { at: 1, say: 'that was<br>the only loaf' }, who: jin });
  await remark(['Ha.', 'Ha.', 'Ha.'], { gap: .62, odd: 1, v: 120 }); await remark(['Make', 'it', 'good.'], { gap: .8, v: 118 });
  // out into the yard, where there is wind
  lineB.innerHTML = ''; await walkTo(K[2], 250); await w.wait(.3); lane = 0; WIND = 26;
  const leaves = [0, 1, 2, 3, 4].map(i => { const a = w.add(P('M-11 0q11-13 22 0-11 13-22 0z', ['#d98a3a', '#b9713e'][i % 2]), { x: K[2] + 600, y: 300 + i * 50, z: 630 }); let t = i * .9; w.job(dt => { t += dt; a.x = K[2] + 640 - (t * 230) % 1300; a.y = 300 + i * 46 + Math.sin(t * 2 + i) * 30; a.r = t * 160; }); return a; });
  point(-60); lineB.innerHTML = ''; await w.wait(.9);
  await remark(['(silence)'], { gap: 1, odd: 1, v: 52 }); await remark(['What', 'is', 'this?'], { gap: .85, aside: { at: 2, say: 'a bucket<br>with a hole in it' }, who: min });
  stare(0); lineB.innerHTML = '<u>…</u>'; await w.wait(1.3); point(-88); await remark(['This', 'is', 'a', 'bucket.'], { gap: .95, v: 112 }); point(0);
  WIND = 0; w.fx('clap'); kit.Snd.fx('ok'); w.pop('A bucket!', K[2] + 116, 400, 'good'); const conf = [...Array(26)].map((_, i) => w.add(R(-4, -7, 8, 13, ['#d9322e', '#ffd34d', '#2f7f7c', '#ff9d8f'][i % 4], 1), { x: w.cam.x + (Math.random() * 2 - 1) * w.half, y: 180 - Math.random() * 160, z: 650 })); conf.forEach((a, i) => { let t = 0; w.job(dt => { t += dt; a.y += (120 + i % 5 * 22) * dt; a.x += Math.sin(t * 3 + i) * 30 * dt; a.r += (i % 2 ? 200 : -160) * dt; if (a.y > 660) { a.remove(); return true; } }); }); [ok, jin].forEach(() => 0); w.fx('clap');
  lineB.innerHTML = 'The guidance is complete'; label = null; w.moves([]); let jump = 0; await w.until(dt => { jump += dt; [min, gran].forEach((a, i) => { a.y = [520, 502][i] - Math.abs(Math.sin(jump * 9 + i)) * 12; }); return jump > 1.6; }); min.y = 520; gran.y = 502;
  const secs = Math.round(w.time - t0); playing = false; cam.x = K[2] + 20; const stand = cam.x; men.forEach(m => m.stay = m.x); w.fx('car'); let gone = 0; const back = un.x; await w.until(dt => { gone += dt; un.x += 300 * dt; men.forEach(m => { m.gap += 300 * dt; }); un.r = Math.sin(gone * 10) * 2.6; cam.x = stand; return un.x > stand + w.half + 90; }); un.on = false; leaves.forEach(a => a.remove()); lineB.innerHTML = ''; w.fx('engine'); await w.wait(.6);

  // ======== comparing the notebooks ========
  men[0].gap -= 100; men[1].gap -= 130; bora.z = 300; let r0 = 0, lowered = 0; const bx = bora.x, target = K[2] + 60; await w.until(dt => { r0 = Math.min(1, r0 + dt / .8); bora.x = mix(bx, target, r0); bora.y = mix(634, 566, r0); if (r0 > .5 && !lowered) { lowered = 1; hold(false); } return r0 >= 1; });
  await kit.say('gen', 'We will now compare. “This is a scale.” Correct. “It should weigh things.” Correct. “Ha. Ha. Ha.” Correct.');
  if (missed) await kit.say('gen', missed > 6 ? 'Comrade Bora, there are ' + missed + ' holes in your Marshal. Copy them from mine.' : 'You are missing ' + (missed === 1 ? 'a word' : missed + ' words') + '. Copy from mine. It is the same notebook.');
  await kit.say('gen', '“Bread should be more…”'); stare(9); w.fx('turn'); await w.wait(1.3);
  const pick = await kit.ask('gen', 'He coughed. You were nearest. Bread should be more what?', ['Round.', 'Quiet.', 'Patient.']), word = ['round', 'quiet', 'patient'][pick]; stare(0); write(1.6); w.fx('pen'); await w.wait(.5); w.fx('pen'); await w.wait(.8);
  await kit.say('gen', `“More ${word}.” Of course. We all heard it.`);
  if (page.length) { const s = page[page.length - 1]; stare(9); const got = await kit.ask('gen', `And what is this, further down? “${s[0].toUpperCase() + s.slice(1)}.” Who said that?`, ['Nobody. (Hand over the page)', 'Nobody. (Keep the page)']); stare(0); if (!got) { page.length = 0; await kit.say('gen', 'Then nobody will miss it.'); } else await kit.say('gen', 'Good. Nobody is always saying things like that.'); }

  // ======== and everything he looked at ========
  men.forEach(m => { m.gap += 900; }); const plaque = d => R(-52, 8 + d, 104, 30, '#d9322e', 3) + R(-48, 12 + d, 96, 22, 'none', 2, 'stroke="#ffd34d" stroke-width="1.6"'), rope = L('M-104 6q26 20 52 0M52 6q26 20 52 0', '#c02624', 6) + [-104, -52, 52, 104].map(x => L(`M${x} 14V-40`, '#dba83c', 5) + C(x, -43, 6, '#f6d886') + E(x, 15, 11, 3.5, '#c9a13a')).join('');
  const glass = (x, y, wd, h) => w.add(`<g class="case">${R(-wd / 2, -h, wd, h, '#dff1f5', 5, 'opacity=".45"') + R(-wd / 2, -h, wd, h, 'none', 5, 'stroke="#fff" stroke-width="4"') + L(`M${-wd / 2 + 14} ${-h + 18}V-22`, '#fff', 6, 'opacity=".8"')}</g>`, { x, y, z: 215 }), sign = (x, y, t) => { w.add(plaque(0), { x, y, z: 216 }); return w.add(T(0, 28, 15, t, '#fff8ee'), { x, y, z: 217 }); };
  const holy = (i, wd, h, y) => { glass(thing[i].x, y, wd, h); w.add(rope, { x: thing[i].x, y: y + 24, z: 218 }); sign(thing[i].x, y + 6, '10월 6일'); w.fx('knock'); };
  men.forEach(m => m.on = false); bora.x = K[2] - 130; bora.y = 560; ri.on = true; ri.x = K[2] - 20; ri.y = 520; ri.z = 206; cam.x = K[2] + 90; await w.wait(.8); holy(2, 110, 122, 516); lineB.innerHTML = 'The bucket he identified'; await w.wait(1.4);
  await kit.say('ri', 'It is a historic bucket now. Nobody is to carry water in it.'); await kit.say('min', 'It couldn’t anyway.');
  // back through the bakery
  lineB.innerHTML = ''; bora.on = false; cam.x = K[1] + 60; jin.x = K[1] + 262; l.innerHTML = loaf(1); const KO = { round: '더 둥근 빵을!', quiet: '더 조용한 빵을!', patient: '더 참을성 있는 빵을!' }[word]; w.add(R(-100, -76, 200, 44, '#d9322e', 4) + R(-95, -71, 190, 34, 'none', 3, 'stroke="#ffd34d" stroke-width="2"') + T(0, -47, 20, KO, '#fff8ee'), { x: K[1] + 118, y: 504, z: 220 });
  if (word === 'quiet') jin.draw((Who.jin || cast.jin)() + L('M-30-138q30 16 60 0', '#fffdf7', 16)); await w.until(() => Math.abs(w.cam.x - cam.x) < 60); glass(thing[1].x, 410, 112, 70); w.fx('knock'); bora.x = K[1] - 60; bora.y = 540; bora.on = true; await w.wait(.8);
  await kit.say('jin', ...{ round: ['More round.', 'It has been round for twenty-two years. From today it is round on instruction.'], quiet: ['More quiet.', 'It is the quietest it has ever been. There isn’t any.'], patient: ['More patient.', 'Then nobody can ask for it before tomorrow. Or before Friday.', 'You heard that very clearly, Bora.'] }[word]);
  lineB.innerHTML = ''; kit.head('The visit lasted ninety seconds'); kit.Snd.fx('ok'); await kit.button('Close the notebook');
  removeEventListener('pointerup', letGo); removeEventListener('pointercancel', letGo); w.close(); return { word, caught, missed, page, secs };
};
