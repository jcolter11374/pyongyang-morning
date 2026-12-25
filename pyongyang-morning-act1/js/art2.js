// The rest of Building 14: the landing, the lobby, the People's Shop, and the neighbors who live between them.

// A standing neighbor. o: coat, shade, skin, hair, style, extra
const person = o => E(0, 0, 50, 8, '#0002') + R(-19, -36, 14, 36, o.legs || '#4d4650', 4) + R(5, -36, 14, 36, o.legs || '#4d4650', 4) + R(-24, -9, 20, 10, '#231d26', 5) + R(4, -9, 20, 10, '#231d26', 5)
  + P('M-35-138q35-14 70 0l8 108q-43 10-86 0z', o.coat) + P('M6-144q18 1 29 6l8 108q-17 4-34 5z', o.shade)
  + L('M-34-130q-20 34 4 54', o.coat, 17) + L('M34-130q20 34-4 54', o.shade, 17) + E(-27, -74, 9, 8, o.skin) + E(27, -74, 9, 8, o.skin) + (o.mid || '')
  + P('M-14-143l14 14 14-14z', '#f3ece2') + (o.back || '') + E(0, -171, 28, 28, o.skin) + (o.top || '') + face(-167, 28, o.m) + (o.front || '');
Object.assign(Who, {
  ok: m => person({ m, coat: '#c98a4b', shade: '#ae7238', skin: '#eab892', legs: '#5b4a55',
    mid: P('M-26-112q26 8 52 0l6 78q-32 8-64 0z', '#f4efe6') + L('M-26-112q26 8 52 0', '#d9cfc0', 3) + R(-14, -76, 28, 20, '#e6ddce', 3),
    back: C(0, -178, 34, '#d9635c'), top: P('M-31-172q0-32 31-32t31 32q-13-14-31-14t-31 14z', '#d9635c') + P('M-6-146l-16 16 14 2 8-14 8 14 14-2-16-16z', '#c24f49') + [[-16, -192], [4, -198], [20, -188]].map(a => C(...a, 3, '#fbe3d0')).join('') }),
  cha: m => person({ m, coat: '#5d5f86', shade: '#4b4d71', skin: '#e2b08a', legs: '#3f3d4c',
    mid: [-112, -92, -72, -52].map((y, i) => i === 1 && !S.f.cha ? L('M-3-92l6 3', '#e9e2d6', 2) : C(0, y, 4, '#e8d38c')).join(''),
    back: C(-24, -176, 10, '#e9e6e6') + C(24, -176, 10, '#e9e6e6'), top: P('M-26-184q4-16 26-16t26 16q-8-8-26-8t-26 8z', '#e2b08a'),
    front: P('M-15-156q8-6 15-1 7-5 15 1-8 6-15 2-7 4-15-2z', '#e9e6e6') + C(-11, -167, 8, 'none', 'stroke="#4b3b3f" stroke-width="2.4"') + C(11, -167, 8, 'none', 'stroke="#4b3b3f" stroke-width="2.4"') + L('M-3-167h6', '#4b3b3f', 2.4) }),
  baek: m => person({ m, coat: '#8fa86b', shade: '#789055', skin: '#f1c9a9', legs: '#6a5a68',
    mid: L('M-22-104h44M-24-84h48M-26-64h52', '#a9c085', 3, 'stroke-dasharray="4 7"'), back: C(0, -174, 33, '#4a3530') + P('M-31-172q-6 34 4 40l54 0q10-6 4-40z', '#4a3530'),
    top: P('M-29-170q2-30 29-31 27 1 29 31-10-16-24-19-14 16-34 19z', '#4a3530') })
});
Object.assign(Bust, { ok: '-50 -226 100 100', cha: '-50 -226 100 100', baek: '-50 -226 100 100' });

const plate = (x, y, t) => R(x - 25, y - 13, 50, 24, '#fff8ee', 3) + T(x, y + 6, 17, t, '#3a2430');
const flat = (x, y, c, c2, num, o = {}) => R(x - 8, y - 8, 146, 268, '#fbf1e6', 4) + R(x, y, 130, 260, o.open ? '#3b2c33' : c, 3)
  + (o.open ? P(`M${x} ${y}l-34 14v250l34-4z`, c2) + G(x + 72, y + 252, o.open) : R(x + 14, y + 16, 102, 96, c2, 3) + R(x + 14, y + 130, 102, 112, c2, 3) + C(x + 116, y + 128, 6, '#e8c867') + C(x + 65, y + 62, 5, '#3b2c33'))
  + plate(x + 65, y - 24, num);

// the third floor
function landingScene(S) {
  const f = S.f, wet = S.day === 2;
  let s = R(0, 0, 1000, 430, wet ? '#bcc6bd' : '#cfd9bf') + R(0, 300, 1000, 130, '#7fa99a') + R(0, 294, 1000, 8, '#fbf1e6') + R(0, 424, 1000, 176, '#b9a48c') + [...Array(13)].map((_, i) => L(`M${i * 90 - 60} 600L${i * 80} 432`, '#a08b73', 2)).join('') + L('M0 500h1000', '#a08b73', 2) + R(0, 424, 1000, 8, '#8f7b64');
  s += HS('d301', 'Door 301, Mrs. Baek', flat(60, 172, '#9a5f52', '#b3776a', '301', { open: S.open === 'baek' ? Who.baek(S.day === 2) : 0 }));
  s += HS('d302', 'Door 302, home', flat(262, 172, '#7d5136', '#a06c48', '302') + G(327, 186, R(-28, 60, 56, 26, '#fbe9c8', 3) + T(0, 79, 15, 'home', '#7d5136')));
  s += HS('d303', 'Door 303, Mr. Cha', flat(464, 172, '#4d6d86', '#6385a0', '303', { open: S.open === 'cha' ? Who.cha(S.day === 2) : 0 }));
  s += HS('lspk', 'Loudspeaker', speaker(660, 90));
  s += HS('lwin', 'Landing window', R(640, 150, 96, 120, '#fbf1e6', 3) + R(648, 158, 80, 104, wet ? '#8c9ba8' : '#a9c3cf') + P('M648 226q40-26 80-14v50h-80z', '#93a596') + G(702, 214, `<g transform="scale(.42)">${R(-34, -14, 68, 34, '#f7ecdc') + P('M-40-14L0-34 40-14z', '#c9574b')}</g>`) + L('M688 158v104', '#fbf1e6', 5));
  // stairs down
  s += HS('down', 'Stairs down', R(780, 220, 220, 212, '#5e5560') + [...Array(6)].map((_, i) => R(780 + i * 34, 432 + i * 22 - 30, 230 - i * 34, 24, i % 2 ? '#8f8379' : '#a3978c')).join('') + L('M772 432V330L1000 470', '#7d5136', 9) + L('M772 330l228 140', '#a06c48', 5) + [0, 1, 2, 3].map(i => L(`M${820 + i * 50} ${360 + i * 30}v90`, '#7d5136', 5)).join('') + G(880, 262, R(-62, -20, 124, 38, '#fff8ee', 4) + T(0, 6, 18, 'to the lobby', '#3a2430')));
  if (S.day === 1) s += G(200, 470, R(-16, -30, 32, 30, '#b9713e', 4) + L('M0-30q-14-20-4-34M0-30q14-14 10-28', '#6f9a6a', 5));
  return s;
}
// the ground floor
function lobbyScene(S) {
  const f = S.f, wet = S.day === 2, cat = f.hunt === 1;
  let s = `<defs>${radGrad}</defs>` + R(0, 0, 1000, 430, wet ? '#b9b7bd' : '#dcc6b4') + R(0, 290, 1000, 140, '#a9766c') + R(0, 284, 1000, 8, '#fbf1e6') + R(0, 424, 1000, 176, '#a59a8e') + [...Array(8)].map((_, i) => L(`M${i * 160 - 120} 600L${i * 140} 432M0 ${470 + i * 44}h1000`, '#93887c', 2)).join('') + R(0, 424, 1000, 8, '#7b7066');
  s += HS('out', 'To the courtyard', R(18, 156, 132, 276, '#fbf1e6', 4) + R(28, 166, 112, 266, '#5a8f88', 3) + R(38, 180, 42, 130, wet ? '#8c9ba8' : '#bcd6da', 2) + R(88, 180, 42, 130, wet ? '#8c9ba8' : '#bcd6da', 2) + L('M84 166v266', '#40706a', 4) + T(84, 142, 17, 'courtyard', '#3a2430'));
  s += HS('post', 'Post boxes', R(178, 180, 118, 136, '#c9423d', 5) + [...Array(6)].map((_, i) => R(186 + i % 2 * 53, 212 + (i / 2 | 0) * 32, 48, 27, '#e9635c', 2) + R(194 + i % 2 * 53, 220 + (i / 2 | 0) * 32, 32, 4, '#7d1c1c', 2)).join('') + T(237, 203, 17, '우편', '#fff') + (f.back === 1 ? R(246, 270, 34, 20, '#fffaf0', 1, 'transform="rotate(-14 262 280)"') : ''));
  s += HS('photo', 'Photograph of the residents', R(168, 30, 140, 100, '#8a5a24', 4) + `<svg x="176" y="38" width="124" height="84" viewBox="0 0 480 324">${groupPhoto(wet ? { pak: 0, step: 0, num: 0, cup: 0 } : {})}</svg>` + (wet && !f.photo ? R(182, 136, 112, 24, '#fffaf0', 2) + T(238, 153, 14, 'please check', '#d9322e') : ''));
  s += HS('d101', wet ? 'Door 101' : 'Door 101, Uncle Pak', flat(352, 172, wet ? '#5fa79a' : '#75805e', wet ? '#74bcae' : '#8a956f', '101') + (wet ? G(417, 330, R(-50, -14, 100, 28, '#fffaf0', 2, 'transform="rotate(-3)"') + T(0, 5, 15, 'wet paint', '#d9322e', 'transform="rotate(-3)"')) : ''));
  // elevator
  s += HS('lift', 'Elevator', R(540, 146, 150, 286, '#6d6a78', 4) + R(554, 172, 122, 260, '#a9a6b4', 2) + L('M615 172v260', '#6d6a78', 5) + R(576, 152, 78, 16, '#2f2b3a', 3) + T(615, 165, 13, '3   ▲', '#ffb347') + C(705, 300, 9, '#ffb347'));
  if (cat) s += HS('nabi', 'Nabi the cat', G(615, 146, `<g transform="scale(.86)">${Who.nabi()}</g>`));
  // stairs up, seven steps shown
  s += HS('up', 'Stairs up', [...Array(8)].map((_, i) => R(740 + i * 34, 408 - i * 34, 270 - i * 34, 36, i % 2 ? '#8f8379' : '#a3978c') + (i === 3 && !wet ? R(740 + i * 34, 408 - i * 34, 270 - i * 34, 7, '#fffdf5') : R(740 + i * 34, 408 - i * 34, 270 - i * 34, 5, '#b9ada2')) + (i === 3 ? P(`M${740 + i * 34 + 6} ${408 - i * 34}l16 16-9 4 14 14h-22z`, '#5e5560') : '')).join('') + L('M744 330L990 84', '#7d5136', 9) + [0, 1, 2, 3].map(i => L(`M${760 + i * 62} ${316 - i * 62}v88`, '#7d5136', 5)).join(''));
  s += stk('go', 640, 118, -7, .62);
  return s;
}
// Residents of Building 14, standing where they were asked to stand. o turns things into what they have always been.
function groupPhoto(o = {}) {
  const who = (x, y, s, w) => `<g transform="translate(${x} ${y}) scale(${s})">${Who[w]()}</g>`, v = Object.assign({ pak: 1, step: 1, num: 1, cup: 1 }, o);
  return R(0, 0, 480, 324, '#cfe0dc') + R(20, 10, 440, 236, '#e7bdb2') + [...Array(10)].map((_, i) => R(40 + i % 5 * 86, 26 + (i / 5 | 0) * 66, 52, 46, '#93a9ae', 2)).join('') + R(0, 246, 480, 78, '#c3b8a6')
    + `<g data-d="num">${R(180, 2, 120, 32, '#d9322e', 3) + T(240, 25, 20, v.num ? '24 residents' : '23 residents', '#fff')}</g>`
    + `<g data-d="step">${R(8, 252, 78, 18, '#8f8379') + R(8, 252, 78, 6, v.step ? '#fffdf5' : '#a3978c')}</g>`
    + who(92, 270, .82, 'cha') + who(158, 272, .82, 'baek') + who(330, 272, .82, 'ok') + who(398, 270, .84, 'ri')
    + `<g data-d="pak">${v.pak ? who(244, 276, .92, 'pak') : G(244, 280, R(-26, -46, 52, 46, '#b9713e', 5) + L('M0-46v-44M-4-50q-26-14-30-40M4-50q26-14 30-40', '#43a35b', 6) + C(0, -98, 17, '#ff6f91') + C(-32, -88, 14, '#ff5a4f') + C(32, -88, 14, '#c86bff') + C(0, -98, 6, '#ffd34d') + C(-32, -88, 5, '#ffd34d') + C(32, -88, 5, '#ffd34d'))}</g>`
    + who(196, 312, .84, 'bora') + who(290, 312, .62, 'gran') + who(420, 312, .7, 'nabi')
    + `<g data-d="cup">${R(112, 296, 46, 7, '#8f5638', 2) + (v.cup ? [122, 148] : [135]).map(x => R(x - 6, 284, 12, 12, '#f4efe6', 2)).join('')}</g>`;
}
// the People's Shop
function shopScene(S) {
  const f = S.f, wet = S.day === 2, cat = f.hunt === 3;
  const ham = (x, y) => G(x, y, P('M-30-10q6-26 34-22 30 6 24 26-8 18-34 14-26-4-24-18z', '#e58a86') + P('M-22-10q8-14 26-12 18 4 14 16', 'none', 'stroke="#fbe3dc" stroke-width="5"') + L('M28-6l16 8', '#f4efe6', 7));
  const fruit = (x, y, c) => [0, 24, 48, 12, 36, 24].map((d, i) => C(x + d, y - 12 - [0, 0, 0, 20, 20, 40][i], 12, c)).join('');
  let s = R(0, 0, 1000, 430, wet ? '#c9c3cf' : '#f3dfc0') + [...Array(9)].map((_, i) => R(i * 118, 0, 58, 430, '#fff', 0, 'opacity=".16"')).join('') + R(0, 424, 1000, 176, '#8f9aa0') + [...Array(30)].map((_, i) => (i + (i / 10 | 0)) % 2 ? '' : R(i % 10 * 100, 432 + (i / 10 | 0) * 58, 100, 58, '#a6b0b5')).join('') + R(0, 424, 1000, 8, '#6d767b');
  s += HS('leave', 'Back to the courtyard', R(18, 156, 126, 276, '#fbf1e6', 4) + R(28, 166, 106, 266, '#b0564c', 3) + R(40, 180, 82, 140, wet ? '#8c9ba8' : '#bcd6da', 2) + T(81, 256, 22, 'OPEN', '#d9322e') + T(81, 142, 17, 'courtyard', '#3a2430'));
  s += HS('shelf', 'The abundance', R(190, 60, 420, 190, '#a9764c', 5) + R(200, 70, 400, 170, '#7a4f33', 3) + R(200, 148, 400, 9, '#a9764c') + ham(250, 128) + ham(338, 126) + fruit(400, 146, '#d9322e') + fruit(492, 146, '#f0a03c') + [0, 1, 2, 3, 4, 5].map(i => R(216 + i * 28, 184, 22, 52, ['#6fb0a0', '#e9b949', '#d9635c'][i % 3], 4) + R(219 + i * 28, 176, 16, 10, '#c9c9c9', 2)).join('') + ham(430, 222) + fruit(498, 236, '#e9b949') + G(520, 98, R(-46, -13, 92, 24, '#fffaf0', 2, 'transform="rotate(-4)"') + T(0, 5, 14, 'do not touch', '#d9322e', 'transform="rotate(-4)"')));
  s += T(400, 42, 25, '인민 상점 · Everything, always', '#b0564c');
  s += HS('list', 'List of residents', R(640, 92, 104, 138, '#fffaf0', 3) + T(692, 118, 17, 'Building 14', '#3a2430') + [0, 1, 2, 3, 4].map(i => L(`M654 ${136 + i * 13}h76`, '#b7ada0', 2)).join('') + T(692, 220, 24, wet ? '23' : '24', '#d9322e'));
  s += HS('spike', 'Coupon spike', R(766, 270, 50, 8, '#6d4a2e', 3) + L('M791 270v-52', '#8a8a8a', 4) + (f.coup && !f.sugar ? R(772, 244, 38, 16, '#ffd9cf', 1, 'transform="rotate(-6 791 252)"') : '') + R(774, 254, 34, 13, '#e8dcc4', 1, 'transform="rotate(5 791 260)"'));
  s += HS('ok', 'Comrade Ok', G(880, 432, `<g transform="scale(1.1)">${Who.ok(wet)}</g>`));
  s += R(640, 312, 360, 130, '#a06c48', 4) + R(628, 298, 372, 20, '#7d5136', 4) + [0, 1, 2].map(i => R(656 + i * 112, 332, 96, 92, '#8e5d3c', 3)).join('');
  s += HS('scale', 'The scale', G(706, 298, R(-30, -10, 60, 10, '#4b4653', 3) + L('M0-10v-56', '#6d6777', 7) + L('M-44-62h88', '#6d6777', 6) + L('M-44-62l-12 26h24zM44-62l-12 26h24z', '#8d8797', 2) + P('M-60-36h32q-4 12-16 12t-16-12zM28-36h32q-4 12-16 12t-16-12z', '#d9a21f')));
  // the queue
  if (S.day === 1 && !f.queued) {
    s += L('M250 556h330', '#fff8ee', 4, 'stroke-dasharray="14 10"');
    s += HS('q1', 'Brick', E(560, 548, 34, 7, '#0002') + R(530, 520, 60, 28, '#b5563f', 2) + L('M530 534h60M552 520v14M568 534v14', '#8f3f2c', 2));
    s += HS('q2', 'Hat', E(450, 548, 40, 8, '#0002') + P('M414 542q0-34 36-34t36 34z', '#6b5648') + R(408, 534, 84, 13, '#8a715f', 6) + P('M414 540q-14 8-10 22l16-12zM486 540q14 8 10 22l-16-12z', '#8a715f'));
    s += HS('q3', 'Basket', E(340, 548, 40, 8, '#0002') + L('M308 520q32-52 64 0', '#a87a38', 5) + P('M302 518h76l-9 30h-58z', '#c99b4e') + L('M306 528h68M309 538h62', '#a87a38', 3) + R(356, 512, 26, 15, '#fffaf0', 1) + T(369, 524, 11, '302', '#d9322e'));
  }
  if (cat) s += HS('nabi', 'Nabi the cat', G(230, 552, Who.nabi()));
  if (S.day === 1) s += stk('fresh', 300, 214, -8, .7);
  return s;
}
Object.assign(StkArt, {
  go: R(-78, -28, 156, 56, '#43a35b', 14) + T(-14, 9, 25, 'Moving!', '#fff') + smile(52, -4, .9),
  fresh: C(0, 0, 44, '#4fb286') + T(0, -8, 20, 'Fresh!', '#fff') + smile(0, 14, .9)
});

// ---- close-ups ----
const POSE = {
  rest: Who.bora,
  up: () => Who.bora().replace(/M-25-88q-13 16-9 36/, 'M-25-88q-16-34-8-70').replace(/M25-88q13 16 9 36/, 'M25-88q16-34 8-70').replace('cx="-34" cy="-48"', 'cx="-33" cy="-162"').replace('cx="34" cy="-48"', 'cx="33" cy="-162"'),
  bend: () => `<g transform="rotate(38 0 -40)">${Who.bora()}</g>`,
  march: () => Who.bora().replace(R(5, -38, 12, 36, '#4d4152', 4) + '', L('M11-36l16 6-4 22', '#4d4152', 12)).replace(R(3, -9, 17, 10, '#2b2230', 5), R(14, -16, 17, 10, '#2b2230', 5))
};
const gymView = (p, n) => `<svg viewBox="0 0 600 260" width="600">${R(0, 0, 600, 200, '#a5d3c6', 10) + R(0, 200, 600, 60, '#d6a552', 10) + [0, 1, 2, 3, 4].map(i => R(60 + i * 120, 0, 40, 200, '#fff', 0, 'opacity=".12"')).join('') + speaker(90, 62) + G(300, 236, `<g transform="scale(1.35)">${POSE[p]()}</g>`) + T(500, 110, 74, n, '#d9322e')}</svg>`;

const liftView = o => `<svg viewBox="0 0 600 300" width="600">${R(0, 0, 600, 300, '#8d8a9a', 10) + (o.open ? R(150, 40, 220, 260, '#dcc6b4') + R(150, 210, 220, 90, '#a9766c') + R(178, 110, 70, 80, '#c9423d', 4) + T(213, 156, 18, '우편', '#fff') + [0, 1, 2, 3, 4].map(i => R(290 + i * 16, 272 - i * 26, 80 - i * 16, 28, i % 2 ? '#8f8379' : '#a3978c')).join('') : R(150, 40, 220, 260, '#a9a6b4') + L('M260 40v260', '#6d6a78', 5)) + R(140, 30, 10, 270, '#6d6a78') + R(370, 30, 10, 270, '#6d6a78') + R(190, 6, 140, 24, '#2f2b3a', 4) + T(260, 25, 19, o.t || '1', '#ffb347') + R(440, 60, 90, 200, '#c9c6d2', 8) + [5, 4, 3, 2, 1].map((n, i) => C(485, 84 + i * 38, 15, o.lit === n ? '#ffd34d' : '#fff8ee', 'stroke="#6d6a78" stroke-width="3"') + T(485, 91 + i * 38, 18, n, '#3a2430')).join('')}${o.s ? stk('go', 262, 150, -5, 1.1, 'land') : ''}</svg>`;

// a two-pan balance. d: tilt in degrees, positive means the weight side is down
function scaleView(o) {
  const a = Math.max(-13, Math.min(13, o.d)), r = a * Math.PI / 180, lx = 300 - 150 * Math.cos(r), ly = 90 - 150 * Math.sin(r), rx = 300 + 150 * Math.cos(r), ry = 90 + 150 * Math.sin(r);
  const pan = (x, y, s) => G(x, y, L('M0 0l-52 92M0 0l52 92', '#8d8797', 2.5) + s + P('M-62 92h124q-14 28-62 28t-62-28z', '#d9a21f'));
  const heap = Math.min(1, Math.sqrt(o.g / 760));
  const w = o.big ? R(-40, 24, 80, 68, '#5b5564', 8) + R(-18, 8, 36, 18, '#5b5564', 6) + T(0, 66, 21, '500 g', '#fff') : R(-15, 64, 30, 28, '#5b5564', 4) + R(-7, 56, 14, 10, '#5b5564', 3) + T(0, 83, 10, '500 g', '#fff');
  const left = 100 - Math.round(o.used / 10.1);
  return `<svg viewBox="0 0 600 300" width="600">${R(0, 268, 600, 32, '#7d5136', 6) + P('M250 268h100l-26-20h-48z', '#4b4653') + R(294, 84, 12, 170, '#6d6777') + L(`M${lx} ${ly}L${rx} ${ry}`, '#6d6777', 9) + C(300, 90, 11, '#d9322e')
    + pan(lx, ly, o.g ? P(`M${-54 * heap - 4} 92q${54 * heap + 4} ${-150 * heap} ${108 * heap + 8} 0z`, '#f0c95a') : '') + pan(rx, ry, o.w ? w : '') + (o.thumb ? G(lx - 58, ly + 92, E(0, -2, 26, 12, '#eab892') + E(18, -3, 9, 6, '#f6d7bd') + R(-60, -13, 44, 22, '#c98a4b', 8)) : '')
    + R(500, 130, 84, 138, '#e6d6b8', 8) + R(506, 262 - left * 1.2, 72, left * 1.2, '#f0c95a', 4) + T(542, 122, 15, 'corn', '#3a2430') + (o.to ? R(16, 20, 176, 38, '#fffaf0', 4) + T(104, 45, 19, o.to, '#3a2430') : '')}</svg>`;
}
const handsView = (k, n) => `<svg viewBox="0 0 600 250" width="600">${R(0, 0, 600, 250, '#2c2850', 10) + G(470, 70, C(0, 0, 60, '#ffd977', 'opacity=".22"') + R(-34, -14, 68, 34, '#ffe9ae') + P('M-40-14L0-34 40-14z', '#f3c65c')) + P('M330 130q130-60 270-30v150H330z', '#1f1d3a')
  + [['cha', 90, .8], ['baek', 190, .8], ['pak', 300, .9], ['ri', 415, .82], ['ok', 515, .8]].map(([w, x, s], i) => G(x, 262 + (i % 2) * 4, `<g transform="scale(${s})">${Who[w](n > i ? 1 : 0)}${G(0, w === 'pak' ? -84 : -96, `<g transform="translate(${(k + i) % 2 ? -5 : 0} 0)">${E(-7, 0, 9, 14, '#eab892', 'transform="rotate(14)"')}</g>` + E(8, 0, 9, 14, '#f3cba9', 'transform="rotate(-14)"'))}</g>`)).join('')}</svg>`;
const formView = p => `<svg viewBox="0 0 600 280" width="600">${R(60, 6, 480, 268, '#fffaf0', 6, 'stroke="#d9c8b1" stroke-width="3"') + T(300, 36, 23, 'Registration of a resident', '#d9322e')
  + ['Name: Nabi', p.a || 'Class background:', p.b || 'Occupation:', p.c || 'Attitude to the harvest:'].map((t, i) => `<text x="84" y="${66 + i * 27}" font-size="18" fill="#3a2430" font-family="Jua,sans-serif">${t}</text>`).join('')
  + [['Resident signs here', 84, 164], ['Office use only', 304, 164], ['Approved by', 304, 220], ['Reason for refusal', 84, 220]].map(([t, x, y]) => R(x, y, 210, 48, '#f6ecdc', 3, 'stroke="#b7ada0" stroke-width="2"') + `<text x="${x + 8}" y="${y + 17}" font-size="13" fill="#7a6d60" font-family="Jua,sans-serif">${t}</text>`).join('')
  + (p.prints || []).map(([x, y]) => G(x, y, E(0, 5, 11, 9, '#3b3049') + [-12, -4, 4, 12].map((q, i) => C(q, i % 3 ? -9 : -4, 4, '#3b3049')).join(''))).join('')}</svg>`;
// the lobby stairs with the lights out
const darkStairs = n => `<svg viewBox="0 0 600 300" width="600">${R(0, 0, 600, 300, '#17131f', 10) + [...Array(9)].map((_, i) => R(60 + i * 56, 262 - i * 27, 540 - i * 56, 40, i % 2 ? '#262031' : '#2d263a') + (i === 3 ? R(60 + i * 56, 262 - i * 27, 56, 5, '#cfc8dc', 0, `opacity="${n === 2 || n === 3 ? .9 : .45}"`) : '')).join('') + G(n ? 32 + n * 56 : 26, n ? 262 - (n - 1) * 27 : 296, `<g transform="scale(.72)" opacity=".55">${Who.bora()}</g>`)}</svg>`;
