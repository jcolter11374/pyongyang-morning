// Act three's people, stickers and places. Loads after art.js, cast2.js and shared-kite.js.
// ---- people ----
const scarf = (short) => P('M-19-95q19 12 38 0l-3 13q-16 8-32 0z', '#d9322e') + (short ? P('M-3-85l-4 13 7-3 7 4-3-15z', '#c02624') : P('M-3-85l-9 27 12-5 11 6-8-28z', '#c02624'));
const minPlain = Who.min;
let scarfCut = false; // set from the save: the end of his scarf goes into the kite
Who.min = (m) => minPlain(m) + scarf(scarfCut);

// a classmate in uniform: hair is drawn over the head
const kid = (hair, back, o = {}) => (m) => `<g transform="scale(${o.s || 1})">` + E(0, 0, 36, 7, '#0002') + R(-17, -38, 12, 36, '#4d4152', 4) + R(5, -38, 12, 36, '#4d4152', 4) + R(-20, -9, 17, 10, '#2b2230', 5) + R(3, -9, 17, 10, '#2b2230', 5)
  + (o.trousers ? P('M-26-70h52l1 38h-23l-4-9-4 9h-23z', '#3f4a5e') : P('M-27-84h54l9 54q-36 10-72 0z', '#35507e') + P('M5-84h22l9 54q-14 5-28 5z', '#2a406a'))
  + P(o.trousers ? 'M-26-92q26-14 52 0l2 38q-28 7-56 0z' : 'M-26-92q26-14 52 0l3 34q-29 7-58 0z', '#f4efe6') + L('M-25-88q-13 16-9 36', '#f4efe6', 12) + L('M25-88q13 16 9 36', '#e2dace', 12) + C(-34, -48, 6, '#f0c4a4') + C(34, -48, 6, '#f0c4a4')
  + (back || '') + scarf() + E(-26, -113, 5, 7, '#f0c4a4') + E(26, -113, 5, 7, '#f0c4a4') + E(0, -116, 26, 25, '#f5cfb1') + hair + (o.sleepy ? L('M-15-112q5 4 10 0M5-112q5 4 10 0', '#33222b', 3) + L('M-5-101h10', '#7d3b3b', 2.6) + E(-16, -103, 5.5, 3.5, '#e58f86', 'opacity=".7"') + E(16, -103, 5.5, 3.5, '#e58f86', 'opacity=".7"') : face(-112, 26, m)) + '</g>';
Object.assign(Who, {
  // class monitor: ruler-straight fringe, two stripes on the sleeve
  eunbi: kid(P('M-31-90q-8-54 31-55 39 1 31 55l-10 1q5-20 1-33h-44q-4 13 1 33z', '#241c26') + R(28, -78, 11, 4, '#d9322e', 0, 'transform="rotate(14 33 -76)"') + R(28, -71, 11, 4, '#d9322e', 0, 'transform="rotate(14 33 -69)"'), P('M-32-116q0-32 32-32t32 32l3 27-17 2v-24h-36v24l-17-2z', '#241c26')),
  chol: kid(P('M-28-116q-2-28 28-29 30 1 28 29-6-13-28-13t-28 13z', '#4a3a34'), '', { trousers: 1, sleepy: 1 }),
  hana: kid(P('M-28-118q0-26 28-27 28 1 28 27-12-12-28-12t-28 12z', '#5a4034') + C(-22, -142, 9, '#5a4034') + C(22, -142, 9, '#5a4034') + L('M-28-137l10 0M18-137h10', '#d9322e', 3), '', { s: .84 }),
  // chalk on both sleeves, glasses mended with thread
  yun: (m) => E(0, 0, 42, 8, '#0002') + R(-14, -30, 11, 28, '#d9b79c', 4) + R(4, -30, 11, 28, '#d9b79c', 4) + R(-19, -9, 17, 10, '#3a3036', 5) + R(3, -9, 17, 10, '#3a3036', 5) + P('M-25-86h50l8 60q-33 9-66 0z', '#4c5568') + P('M4-86h21l8 60q-13 4-27 5z', '#414a5b')
    + P('M-31-136q31-13 62 0l2 56q-33 9-66 0z', '#7a8b9c') + P('M6-142q14 1 25 6l2 56q-14 4-27 5z', '#6b7b8c') + P('M-12-141l12 24 12-24z', '#fbf6ec') + L('M0-116v36', '#566473', 2.6) + L('M-30-128q-18 26-3 50', '#7a8b9c', 15) + L('M30-128q18 26 3 50', '#6b7b8c', 15) + C(-32, -76, 7, '#eec4a4') + C(32, -76, 7, '#eec4a4')
    + E(-40, -92, 5, 9, '#fff', 'opacity=".55"') + E(40, -88, 5, 8, '#fff', 'opacity=".55"') + R(30, -90, 5, 15, '#fff', 2) + C(0, -196, 13, '#6a5a5c') + E(0, -168, 30, 30, '#6a5a5c') + E(0, -162, 26, 27, '#f1c9aa') + P('M-28-166q2-24 28-25 26 1 28 25-10-15-28-15t-28 15z', '#6a5a5c')
    + face(-158, 26, m) + L('M-19-159a8.500 8.500 0 1 0 17 0 8.500 8.500 0 1 0-17 0M2-159a8.500 8.500 0 1 0 17 0 8.500 8.500 0 1 0-17 0M-2-159h4', '#4a4450', 2)
});
Object.assign(Bust, { eunbi: '-46 -160 92 92', chol: '-46 -162 92 92', hana: '-44 -142 86 86', yun: '-48 -212 96 96' });

// ---- stickers ----
const pupil = (c, h) => P('M-34 46q0-40 34-42 34 2 34 42z', '#8ecbe8') + P('M-14 8l14 12 14-12 2 10-16 10-16-10z', '#e8413c') + C(0, -18, 27, '#ffdcc0') + P('M-28-20q0-28 28-29 28 1 28 29-10-14-28-14t-28 14z', h) + smile(0, -16, 1) + C(-24, 30, 0, c);
Object.assign(StkArt, {
  pupil: pupil('', '#3a2430'), pupil2: pupil('', '#7a4a2c'), pupil3: pupil('', '#1f2a4a'),
  clean: P('M0-54l12 36 38 4-30 22 10 38-30-22-30 22 10-38-30-22 38-4z', '#ffd34d') + smile(0, 0, 1.1) + T(0, 78, 24, '깨끗!', '#1f6f6b'),
  tick: C(0, 0, 40, '#4fb286') + L('M-18 2l12 14 24-30', '#fff', 11) + smile(0, 18, .7),
  sun2: [...Array(8)].map((_, i) => `<path d="M-7-22L0-40 7-22z" fill="#ff9d2e" transform="rotate(${i * 45})"/>`).join('') + C(0, 0, 25, '#ffd34d') + smile(0, -3, .9)
});

// ---- the hill, seen from further down ----
const hillHouse = (x, y, s, night) => `<g transform="translate(${x} ${y}) scale(${s})">` + P('M-150 90q20-120 150-140 150-4 230 140v120h-380z', night ? '#2a2a48' : '#8fa292') + (night ? E(20, -50, 90, 50, '#ffd977', 'opacity=".25"') : '')
  + R(-24, -66, 88, 34, night ? '#ffe9ae' : '#f7ecdc') + P('M-32-66l52-24 52 24z', night ? '#f3c65c' : '#c9574b') + [-14, 0, 14, 28, 42, 56].map(k => R(k - 3, -60, 6, 28, night ? '#ffc83d' : '#d9c8b1')).join('') + L('M-60-20q60-20 170-6', night ? '#4b4968' : '#cfc7b6', 12) + '</g>';
const pole = (x, y, h, wire) => L(`M${x} ${y}v-${h}`, '#6d5a48', 10) + `<g transform="translate(${x} ${y - h + 18}) scale(.72)">` + speaker(0, 0) + '</g>' + (wire || '');
const tuft = (x, y, c = '#7d9468') => L(`M${x} ${y}q-3-14-10-20M${x} ${y}q0-16 2-26M${x} ${y}q4-12 12-18`, c, 3);
const greySky = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;

function schoolScene(S) {
  const f = S.f, ev = S.night, recess = f.lesson && !f.market;
  let s = greySky('ss', ev ? '#3a3558' : '#98a9b4', ev ? '#b07a72' : '#d6d4cd') + R(0, 0, 1000, 430, 'url(#ss)');
  s += HS('hill', 'The house on the hill', hillHouse(860, 250, 1, ev));
  // the school
  s += R(170, 70, 560, 360, ev ? '#9a8f7c' : '#ecdcb4') + R(170, 70, 560, 22, '#b0564c') + P('M150 72h600l-26-30H176z', '#b0564c') + R(730, 70, 16, 360, ev ? '#6d6458' : '#c9b688') + R(170, 336, 560, 94, ev ? '#5f8078' : '#9fcabd');
  [210, 300, 560, 650].forEach((x, i) => [116, 232].forEach((y, j) => s += R(x, y, 64, 78, '#fbf6ea', 3) + R(x + 6, y + 6, 52, 66, ev && j ? '#ffd98a' : '#8296a0') + L(`M${x + 32} ${y + 6}v66M${x + 6} ${y + 38}h52`, '#fbf6ea', 4)));
  s += R(392, 104, 142, 46, '#fbf6ea', 4) + T(463, 136, 25, '제14학교', '#d9322e');
  s += HS('banner', 'Banner', R(388, 176, 150, 40, '#d9322e', 3) + T(463, 203, 20, '자원은 즐거워요', '#fff'));
  s += HS('school', 'Door to the classroom', P('M410 430V284q53-46 106 0v146z', '#fbf6ea') + P('M420 430V290q43-36 86 0v140z', '#5a8f88') + L('M463 272v158', '#40706a', 4) + C(454, 356, 4, '#e8c867') + C(472, 356, 4, '#e8c867'));
  // yard
  s += R(0, 428, 1000, 172, ev ? '#77706a' : '#c9b894') + R(0, 424, 1000, 8, ev ? '#5f5954' : '#a89a78') + L('M120 520h760M170 560h660', '#fff', 4, 'opacity=".45" stroke-dasharray="26 18"');
  s += HS('gate', 'School gate', R(18, 300, 26, 150, '#b9713e', 3) + R(120, 300, 26, 150, '#b9713e', 3) + R(10, 284, 144, 22, '#d9322e', 3) + T(82, 301, 15, '배우자!', '#fff') + L('M56 440V320M74 440V320M92 440V320M110 440V320M46 340h72M46 420h72', '#6d6a66', 5));
  s += HS('speaker', 'Loudspeaker', pole(778, 452, 210));
  s += HS('tally', 'Volunteer board', R(852, 470, 8, 60, '#6b4a34') + R(948, 470, 8, 60, '#6b4a34') + R(830, 366, 148, 112, '#6b4a34', 4) + R(838, 374, 132, 96, '#fffaf0', 2) + T(904, 396, 16, '자원 volunteers', '#d9322e') + R(852, 406, 104, 18, '#f3d9d2', 4) + R(852, 406, f.form ? 104 : 104, 18, '#4fb286', 4) + T(904, 420, 13, '100%', '#fff') + T(904, 446, 13, 'yesterday 100%', '#3a2430') + T(904, 462, 13, 'tomorrow 100%', '#3a2430'));
  if (!ev) {
    if (!f.lesson || f.market) s += HS('yun', 'Teacher Yun', G(330, 506, Who.yun()));
    if (!f.count) s += [560, 618, 676].map((x, i) => G(x, 498, `<g transform="scale(.94)">${[Who.eunbi, Who.chol, Who.hana][i]()}</g>`)).join('') + HS('min', 'Min-ho', G(748, 520, Who.min()));
    else s += HS('eunbi', 'Eun-bi', G(560, 516, Who.eunbi())) + HS('chol', 'Chol', G(250, 496, Who.chol())) + HS('hana', 'Hana', G(664, 552, Who.hana())) + HS('min', 'Min-ho', G(770, 548, Who.min()));
    if (!recess) s += '';
    s += stk('sun', 90, 110, -8, 1.05, S.land === 'sun' ? 'land' : '');
  } else {
    s += R(0, 0, 1000, 600, '#241a3c', 0, 'opacity=".34" pointer-events="none"') + stk('sun2', 90, 110, 8, 1);
    s += R(150, 508, 130, 12, '#8a6a4a', 4) + R(160, 518, 10, 26, '#6b4a34') + R(262, 518, 10, 26, '#6b4a34') + HS('min', 'Min-ho', G(214, 548, Who.min(1)));
  }
  return s;
}

function classScene(S) {
  const f = S.f, ev = S.night; let s = `<defs>${radGrad}<clipPath id="cw"><rect x="40" y="110" width="150" height="180"/></clipPath></defs>`;
  s += R(0, 0, 1000, 420, '#e9d9ae') + R(0, 300, 1000, 120, '#8fc0b2') + R(0, 294, 1000, 8, '#fbf1e6') + R(0, 414, 1000, 186, '#c49a5a') + [...Array(8)].map((_, i) => L(`M${i * 170 - 120} 600L${i * 143} 420`, '#ae8446', 2)).join('') + R(0, 414, 1000, 7, '#96713a');
  s += HS('window', 'Window', `<g clip-path="url(#cw)">` + R(40, 110, 150, 180, ev ? '#2c2850' : '#aebbc2') + hillHouse(110, 250, .62, ev) + '</g>' + `<path d="M40 110h150v180H40z" fill="none" stroke="#fbf6ea" stroke-width="12"/>` + L('M115 110v180', '#fbf6ea', 8));
  s += HS('portraits', 'The portraits', frame(420, 14, 60, 76) + frame(520, 14, 60, 76));
  s += HS('board', 'Blackboard', R(262, 106, 476, 190, '#8a5c3b', 5) + R(274, 118, 452, 166, '#2f5a50', 2) + T(500, 156, 24, ev ? '나눔의 시간' : '자원 봉사의 날', '#f4f1e4') + T(500, 184, 17, ev ? 'Sharing Circle' : 'Volunteer Day', '#f4f1e4') + T(500, 226, 16, ev ? 'Everyone will be spontaneous in turn' : 'Present: 40 of 40', '#cfe0d2') + L('M320 256q40-10 80 0t80 0 80 0 100 0', '#cfe0d2', 2, 'opacity=".5"') + R(274, 288, 452, 7, '#a77a4e'));
  s += HS('speaker', 'Loudspeaker', speaker(236, 60).replace('translate(236 60)', 'translate(236 60) scale(.8)'));
  s += HS('chart', 'Effort chart', R(772, 118, 120, 150, '#fffaf0', 3) + T(832, 142, 16, '노력 effort', '#d9322e') + [0, 1, 2, 3].map(i => R(788 + i * 24, 242 - 84, 16, 84, ['#4fb286', '#f0a54a', '#5a9fd0', '#e98d8b'][i], 2)).join('') + L('M782 243h102', '#3a2430', 3));
  s += HS('cstove', 'Classroom stove', G(930, 470, R(-34, -92, 68, 82, '#6a605b', 8) + R(-20, -66, 40, 30, '#3b3233', 4) + E(0, -92, 34, 8, '#50474a') + L('M0-96V-330', '#6a605b', 14) + R(-30, -12, 10, 12, '#4a4244') + R(20, -12, 10, 12, '#4a4244')) + stkFlame(930, 420, ev));
  // back row: nine empty desks, happily filled
  const desk = (x, y) => R(x - 44, y - 30, 88, 12, '#a96b48', 3) + R(x - 40, y - 18, 80, 26, '#8f5638', 2);
  [[300, 'pupil'], [410, 'pupil2'], [640, 'pupil3']].forEach(([x, k], i) => { s += stk(k, x, 366, [-5, 4, -3][i], .8, f.seen ? '' : 'land') + desk(x, 432); });
  const row = [['eunbi', 'Eun-bi', 250], ['chol', 'Chol', 400], ['hana', 'Hana', 550], ['min', 'Min-ho', 700]];
  row.forEach(([k, n, x]) => { s += HS(k, n, G(x, 548, `<g transform="scale(${k === 'hana' ? 1.06 : 1})">${Who[k](ev)}</g>`)) + desk(x, 520); });
  if (ev) s += HS('ri', 'Leader Ri', G(860, 540, Who.ri(1)));
  s += HS('yun', 'Teacher Yun', G(136, 520, Who.yun(ev && S.f.hush)));
  if (ev) s += R(0, 0, 1000, 600, '#ff9a3c', 0, 'opacity=".13" pointer-events="none"');
  return s;
}
const stkFlame = (x, y) => stk('flame', x, y, 6, .55);

const stoneArt = (n, s = 1) => { const c = ['#8d8a88', '#a09a92', '#7f8488', '#97908a'][n % 4]; return `<g transform="scale(${s})">` + P(['M-26 12q-6-24 14-32 26-6 36 12 6 18-6 24-26 6-44-4z', 'M-24 14q-8-22 10-30 20-10 34 6 12 20-2 28-24 4-42-4z', 'M-28 10q0-26 20-28 30-2 34 16 2 16-10 20-28 4-44-8z'][n % 3], c) + P('M6-20q18 2 20 14 2 14-8 20-14 0-20-1 14-14 8-33z', '#0002') + (n === 4 ? L('M-14-12l8 9-3 8 9 9', '#4b4644', 3) : '') + '</g>'; };

function bankScene(S) {
  const f = S.f;
  let s = greySky('bs', '#93a5b1', '#d3d2cb') + R(0, 0, 1000, 340, 'url(#bs)');
  s += [...Array(9)].map((_, i) => { const x = i * 58 - 10, h = 60 + i * 37 % 70; return R(x, 262 - h, 46, h + 60, ['#b9a6a4', '#a5b2ab', '#bcae9c'][i % 3]) + [...Array(6)].map((_, k) => R(x + 9 + k % 2 * 18, 272 - h + (k / 2 | 0) * 18, 9, 10, '#8b969f')).join(''); }).join('');
  s += P('M0 300q260-40 470-20 180 10 240-90 90-120 290-150V420H0z', '#8fa07f') + P('M0 330q300-40 560-20 200 0 440-60v170H0z', '#9dac86');
  s += HS('hill', 'The house on the hill', `<g transform="translate(850 70)">` + R(-50, -40, 110, 44, '#f7ecdc') + P('M-60-40l65-28 65 28z', '#c9574b') + [-40, -22, -4, 14, 32, 48].map(k => R(k - 3, -32, 7, 36, '#d9c8b1')).join('') + '</g>' + P('M740 118q110-46 260-52v34q-150 4-260 46z', '#d8cdb8') + L('M740 118q110-46 260-52', '#b9a98c', 6));
  s += HS('path', 'Path up the hill', P('M890 420q-60-60-20-110 40-50-10-130-6-30 20-60l14 2q-20 30-10 56 50 86 14 136-30 46 60 106z', '#d9c69a'));
  s += HS('speaker', 'Loudspeaker', pole(700, 352, 190));
  // road
  s += P('M0 372q500-30 1000-4v64q-500-26-1000 6z', '#7f7d7c') + L('M0 404q500-28 1000-2', '#d8d3c4', 4, 'stroke-dasharray="34 26"');
  if (!f.road) s += [[380, 396], [420, 412], [470, 388], [520, 408], [560, 392], [450, 402]].map(([x, y], i) => E(x, y, 9, 4.500, ['#c97b35', '#b35c2c', '#d9a441'][i % 3], `transform="rotate(${i * 37} ${x} ${y})"`)).join('');
  s += R(0, 430, 1000, 170, '#b3a67c') + P('M0 436q500-26 1000-4v14q-500-22-1000 6z', '#9b8f66') + [40, 340, 610, 930].map((x, i) => tuft(x, 470 + i % 2 * 90)).join('');
  // stones
  s += HS('stones', 'Stones', G(150, 520, E(0, 6, 116, 14, '#0002') + [[-70, -4, 1], [-20, -2, 2], [32, -4, 3], [76, -2, 5], [-44, -34, 6], [6, -36, 7], [50, -34, 8], [-14, -68, 9], [26, -66, 10]].map(([x, y, n]) => G(x, y, stoneArt(n, 1.05))).join('')) + G(58, 566, Who.chol()));
  // road broom
  s += HS('broom', 'Broom', G(470, 500, `<g transform="rotate(12)">` + L('M0-120V0', '#c2a05a', 7) + L('M0-90l0 1M0-55l0 1M0-22l0 1', '#94753a', 9) + P('M-8-4h16l18 42h-52z', '#cfae62') + L('M-14 34l8-32M0 36V2M14 34L6 2', '#a5853f', 2.5) + R(-10, -8, 20, 8, '#d9322e', 2) + '</g>'));
  // scales
  s += HS('scales', 'Iron scales', G(790, 540, E(0, 6, 120, 12, '#0002') + R(-90, -44, 180, 10, '#94673f', 3) + R(-78, -34, 9, 36, '#6b4a34') + R(70, -34, 9, 36, '#6b4a34') + R(-5, -120, 10, 78, '#4b5358', 2) + L(f.iron ? 'M-62-112L62-112' : 'M-62-126L62-100', '#4b5358', 6) + (f.iron ? L('M-62-112v40M62-112v40', '#4b5358', 2) + P('M-84-72h44q-4 14-22 14t-22-14zM40-72h44q-4 14-22 14t-22-14z', '#c9a24a') : L('M-62-126v36M62-100v40', '#4b5358', 2) + P('M-84-90h44q-4 14-22 14t-22-14zM40-60h44q-4 14-22 14t-22-14z', '#c9a24a')) + G(62, f.iron ? -72 : -60, R(-13, -22, 26, 22, '#3b4043', 3) + R(-5, -28, 10, 7, '#3b4043', 2))) + G(908, 548, Who.eunbi()));
  if (!f.iron) s += G(688, 566, Who.hana() + potArt(0, -36, .62));
  s += HS('min', 'Min-ho', G(330, 566, Who.min()));
  if (f.sunoff) s += (S.spare ? stk('sun2', 150, 90, 8, 1, 'land') : ''); else s += stk('sun', 150, 96, f.parts ? 14 : -8, 1, '');
  if (f.road) s += stk('clean', 560, 378, -4, .62, S.land === 'clean' ? 'land' : '');
  return s;
}
const potArt = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + P('M-40-34h80q4 40-20 44h-40q-24-4-20-44z', '#4d4a4e') + P('M14-34h26q4 40-20 44H2q18-14 12-44z', '#3b383d') + E(0, -34, 41, 8, '#66626a') + R(-8, -48, 16, 8, '#8a5c3b', 3) + L('M-42-24h-9M42-24h9', '#4d4a4e', 7) + '</g>';

function hillScene(S) {
  const f = S.f;
  let s = greySky('hs', S.f.flown ? '#8e93a6' : '#a5b1ba', S.f.flown ? '#d9b8a4' : '#dcdcd6') + R(0, 0, 1000, 420, 'url(#hs)');
  s += [[120, 80, 130], [420, 50, 170], [760, 90, 140]].map(([x, y, w]) => E(x, y, w, 24, '#fff', 'opacity=".3"') + E(x + 50, y + 16, w * .7, 18, '#fff', 'opacity=".25"')).join('');
  s += [...Array(16)].map((_, i) => { const x = i * 40 - 10, h = 26 + i * 29 % 44; return R(x, 336 - h, 31, h + 70, ['#aa9d9f', '#9ba6a4', '#ada293'][i % 3]) + [0, 1, 2, 3].map(k => R(x + 6 + k % 2 * 12, 343 - h + (k / 2 | 0) * 13, 6, 7, '#8a919a')).join(''); }).join('') + P('M0 330q200 20 420-6 90-10 200 20v80H0z', '#a4ad8c', 'opacity=".85"');
  s += P('M0 420q300-66 620-50 200 0 380-30v260H0z', '#a9b27d') + P('M0 480q400-60 1000-30v150H0z', '#98a46c');
  // the wall
  const wall = P('M620 450V214l380-70v330z', '#d8cdb8') + P('M610 216l390-74v22l-390 74z', '#b0564c') + [0, 1, 2, 3, 4].map(i => L(`M620 ${270 + i * 40}L1000 ${214 + i * 54}`, '#c4b79e', 2)).join('') + [660, 720, 790, 870, 950].map((x, i) => L(`M${x} ${250 - i * 10}v34M${x + 26} ${290 - i * 6}v38M${x - 8} ${340 - i * 2}v44`, '#c4b79e', 2)).join('');
  s += HS('wall', 'The wall', wall + P('M780 462V300l64-10v176z', '#8f8468') + P('M788 460V308l48-8v164z', '#6f6650'));
  s += HS('pole', 'The last loudspeaker', pole(90, 470, 220, L('M96 268q60 20 74 70 6 30-2 60', '#4b4346', 3)));
  s += [[40, 540], [210, 500], [300, 570], [560, 500], [700, 560], [900, 540], [480, 580], [180, 585], [620, 590]].map(([x, y], i) => `<g class="sway" style="animation-delay:-${i * .4}s">${tuft(x, y, i % 2 ? '#7f8d55' : '#8a9a5c')}</g>`).join('');
  if (f.made && !f.flown) s += G(400, 508, `<g transform="rotate(-10) scale(.72)">${kiteArt(S.art)}</g>`);
  s += HS('min', 'Min-ho', G(f.flown ? 700 : 480, f.flown ? 520 : 540, Who.min(f.flown && !f.talked)));
  return s;
}
const kiteDraw = () => { try { return localStorage.getItem('pyongyang-morning-kite') || ''; } catch (e) { return ''; } };

const SC = {
  school: { t: 'The schoolyard', ko: '학교 마당', y: 574, draw: schoolScene, marks: { yun: [330, 282], school: [463, 246], eunbi: [560, 350], chol: [250, 330], hana: [664, 420], min: [770, 384] }, spot: { yun: 420, school: 463, gate: 110, banner: 463, speaker: 740, tally: 840, eunbi: 480, chol: 330, hana: 590, min: 690, hill: 880 } },
  class: { t: 'Classroom 3', ko: '3반 교실', y: 590, draw: classScene, marks: { yun: [136, 300], min: [700, 390], board: [500, 98] }, spot: { yun: 210, min: 780, eunbi: 325, chol: 475, hana: 625, window: 115, board: 325, portraits: 475, speaker: 325, chart: 800, cstove: 820, ri: 780 } },
  bank: { t: 'The embankment', ko: '강둑', y: 584, draw: bankScene, marks: { stones: [150, 416], broom: [492, 366], scales: [790, 400], min: [330, 404], path: [882, 176], sun: [150, 20] }, spot: { stones: 262, broom: 540, scales: 640, min: 400, path: 850, hill: 850, speaker: 640, sun: 230 } },
  hill: { t: '', ko: '', y: 578, draw: hillScene, marks: { min: [480, 376], wall: [812, 280], minw: [700, 356] }, spot: { min: 400, wall: 620, pole: 170 } }
};
