// Act four in rooms that fill the window: the foot of the hill, the gate, and the inside of a house that is always about to be lived in.
// The furniture was drawn for smaller rooms (../pyongyang-morning-act4/js/house.js). piece() lifts one thing out of there and stands it somewhere else.
for (const k in Kit.Who) Who[k] ||= Kit.Who[k];
const OLD4 = Object.fromEntries(Object.keys(Rooms).map(k => [k, Rooms[k].svg]));
const picture4 = (name, S) => { const bag = {}, was = HS; HS = (id, n, s) => { bag[id] = [n, s]; return ''; }; try { bag.rest = OLD4[name].call(Rooms[name], S); } finally { HS = was; } return bag; };
// cx, cy: the foot of the thing in the old drawing. x, y: where that foot goes now. k: how much larger.
const piece = (bag, id, cx, x, k = 1.12, cy = 430, y = 474) => HS(id, bag[id][0], `<g transform="translate(${x - k * cx} ${y - k * cy}) scale(${k})">${bag[id][1]}</g>`);
function addRoom(name, o) { const v = Rooms[name]; WIDE[name] = o; v.svg = S => o.draw(S, picture4(name, S)); Object.defineProperty(v, 'm', { configurable: true, get: () => o.marks }); }
const man = (x, y, w, k = 1.12, m) => G(x, y, `<g transform="scale(${k})">${Who[w](m)}</g>`);
const sky4 = (id, a, b, w) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>` + R(-60, -400, w + 120, 930, `url(#${id})`);
const trio4 = (x, y, w, h, gap) => Leaders.ids.map((id, i) => leader(id, x + i * (w + gap), y, w, h, 1)).join('');
// a rich wall, a gold rail and a polished floor
const hall4 = (w, a, b, fl, f2) => R(-60, -400, w + 120, 880, a) + [...Array(Math.ceil(w / 74) + 2)].map((_, i) => R(-50 + i * 74, -400, 32, 760, '#fff', 0, 'opacity=".08"')).join('') + R(-60, 366, w + 120, 110, b) + [...Array(Math.ceil(w / 130) + 1)].map((_, i) => R(-40 + i * 130, 384, 108, 74, 'none', 4, 'stroke="#fff" stroke-opacity=".16" stroke-width="4"')).join('') + R(-60, 358, w + 120, 10, '#e6bd62') + R(-60, 474, w + 120, 800, fl) + [...Array(Math.ceil(w / 150) + 6)].map((_, i) => L(`M${i * 210 - 700} 1000L${i * 150 - 200} 482`, f2, 2)).join('') + R(-60, 470, w + 120, 11, '#e6bd62');
const lamp4 = (x, y, k = 1.2) => chand(x, y, k);
const carpet4 = (x, w, c = '#9e2f35') => E(x, 598, w, 26, c) + E(x, 598, w - 18, 20, 'none', 'stroke="#e6bd62" stroke-width="4"');

// ---- the foot of the hill ----
const FW4 = 1800;
addRoom('foot', { w: FW4, far: 1500, who: { ri: 820 }, marks: {}, stand: {}, enter: {},
  draw: (S, b) => sky4('f4', '#93a4b2', '#e4d8cf', FW4) + P('M560 500Q820 110 1900 40v470H560z', '#7f9484') + P('M720 500Q1000 230 1900 170v340H720z', '#8fa392')
    + G(1330, 176, `<g transform="scale(.62)">${R(-190, -110, 380, 150, '#f7ecdc') + P('M-222-108L0-206 222-108z', '#b0453c') + [...Array(8)].map((_, i) => R(-164 + i * 44, -78, 20, 70, '#8fa5ad', 10)).join('')}</g>`)
    + [...Array(18)].map((_, i) => { const t = i / 17, w = 240 - t * 190, x = 1120 + t * 220 - Math.sin(t * 3.1) * 60, y = 512 - t * 330; return P(`M${x - w / 2} ${y}h${w}l5 ${19 - t * 9}h-${w + 10}z`, i % 2 ? '#cfc4b8' : '#b9ad9f'); }).reverse().join('')
    + R(-60, -40, 520, 530, '#eab0a7') + R(460, -40, 18, 530, '#b98079') + [...Array(12)].map((_, i) => R(20 + i % 4 * 108, 96 + (i / 4 | 0) * 122, 68, 86, '#fbf1e6', 3) + R(27 + i % 4 * 108, 103 + (i / 4 | 0) * 122, 54, 72, '#8fa5ad')).join('') + R(360, 40, 66, 40, '#fffaf0', 4) + T(393, 69, 28, '14', '#d9322e')
    + R(-60, 486, FW4 + 120, 800, '#c3b8a6') + L(`M-60 486h${FW4 + 120}M-60 610h${FW4 + 120}`, '#a3988a', 3)
    + G(1060, 540, R(-90, -120, 180, 66, '#fffaf0', 5, 'stroke="#d9322e" stroke-width="5"') + R(-6, -54, 12, 56, '#6b4a34') + T(0, -90, 23, '올라가세요', '#d9322e') + T(0, -67, 16, 'upwards, happily', '#3a2430'))
    + man(820, 578, 'ri') + stk('sun', 640, 250, 8, 1.15) });

// ---- the gate ----
const GW4 = 2300;
addRoom('gate', { w: GW4, get far() { return S.f.gatein || S.night ? 1560 : 1230; }, who: { yun: 1040 }, enter: { hall: 1420, foot: 330 },
  stand: { yun: 950, view: 330, house: 1380, fountain: 1380, wall: 1250, entry: 1440, box: 820, scales: 1160, sign: 600 }, marks: { yun: [1040, 310], entry: [1440, 250], scales: [1210, 360] },
  draw: (S, b) => {
    const n = S.night; let s = sky4('g4', n ? '#141329' : '#93a4b2', n ? '#38315a' : '#e2d8cf', GW4) + (n ? [...Array(60)].map((_, i) => C(i * 137.5 % GW4, i * 71 % 330 - 20, 1.2 + i % 3 * .5, '#fff', 'opacity=".7"')).join('') : '');
    s += piece(b, 'view', 165, 330, 2.05, 430, 520) + piece(b, 'house', 790, 1770, 1.2, 440, 480);
    s += R(-60, 478, GW4 + 120, 800, n ? '#3f3a55' : '#b8b0a8') + L(`M-60 566h${GW4 + 120}M500 482l-120 260M1000 482v260M1500 482l110 260M2000 482l160 260`, n ? '#332f48' : '#a39a92', 2.5);
    s += piece(b, 'fountain', 520, 1440, 1.2, 424, 494);
    const w = n ? '#5b5470' : '#cfc4b8', bit = (x, l) => R(x, 344, l, 138, w) + R(x - 8, 334, l + 16, 16, '#e6bd62', 2) + [...Array(l / 50 | 0)].map((_, i) => P(`M${x + 14 + i * 50} 334l7-28 7 28z`, '#c79a3b')).join('');
    s += HS('wall', 'The wall', bit(520, 740) + bit(1620, 760)) + piece(b, 'entry', 620, 1440, 1.22, 434, 494);
    s += piece(b, 'sign', 201, 600, 1.2, 516, 560) + piece(b, 'box', 854, 820, 1.2, 530, 562) + piece(b, 'scales', 636, 1210, 1.15, 526, 566) + HS('yun', 'Corporal Han', man(1040, 578, 'yun', 1.12, n));
    return s + (n ? '' : stk('sun', 560, 236, 8, 1.1));
  } });

// ---- the front hall ----
const HW4 = 2560;
addRoom('hall', { w: HW4, far: 2380, who: { jang: 880 }, enter: { gate: 200, pantry: 330, bath: 1370, room: 640, dining: 1080, quiet: 2160 },
  stand: { front: 130, pantry: 330, up: 640, dining: 1080, bathd: 1370, wing: 1680, board: 1990, quietd: 2260, speaker: 1230, ports: 860, thermo: 1850, chand: 1230, jang: 790 },
  marks: { front: [130, 160], pantry: [330, 170], up: [640, 70], dining: [1080, 120], bathd: [1370, 176], wing: [1680, 140], board: [1990, 180], quietd: [2260, 180], jang: [880, 296] },
  draw: (S, b) => {
    const f = S.f; let s = hall4(HW4, '#b9524c', '#8e3438', '#ead9c0', '#d8c2a2');
    s += piece(b, 'front', 72, 130, 1.2) + piece(b, 'pantry', 188, 330, 1.2) + piece(b, 'up', 336, 640, 1.22);
    s += HS('ports', 'The portraits', trio4(738, 176, 62, 80, 22)) + piece(b, 'dining', 508, 1080, 1.15) + G(1230, 220, `<g class="spk">${speaker(0, 0)}</g>`).replace('<g ', '<g data-h="speaker" tabindex="0" role="button" aria-label="Loudspeaker" class="hs" ') + piece(b, 'bathd', 644, 1370, 1.2);
    s += HS('wing', 'The gift wing', R(1572, 190, 216, 290, '#d9b463', 4) + [0, 1].map(i => R(1582 + i * 100, 200, 96, 274, '#6f7a80', 3) + R(1590 + i * 100, 210, 80, 118, '#828d93', 3) + R(1590 + i * 100, 338, 80, 126, '#828d93', 3)).join('') + C(1670, 336, 7, '#f1d27a') + C(1690, 336, 7, '#f1d27a') + R(1630, 146, 100, 32, '#f1d27a', 5) + T(1680, 169, 19, '선물관', '#5a2f28'));
    s += piece(b, 'thermo', 886, 1850, 1.1, 124, 250) + piece(b, 'board', 847, 1990, 1.4, 350, 400) + piece(b, 'quietd', 943, 2260, 1.22);
    s += HS('chand', 'Chandelier', lamp4(1230, 60, .95) + lamp4(1920, 60, .95)) + carpet4(1080, 330) + (f.hushed || !f.served ? HS('jang', 'Housekeeper Jang', man(880, 578, 'jang', 1.12, S.night)) : HS('jang', 'Housekeeper Jang', man(2100, 578, 'jang', 1.12, 0)));
    return s + stk('bulb', 1230, 176, 6, .8);
  } });
Object.defineProperty(WIDE.hall.who, 'jang', { get: () => S.f.served && !S.f.hushed ? 2100 : 880 }); Object.defineProperty(WIDE.hall.stand, 'jang', { get: () => S.f.served && !S.f.hushed ? 2010 : 790 }); Object.defineProperty(WIDE.hall.marks, 'jang', { get: () => [S.f.served && !S.f.hushed ? 2100 : 880, 296] });

// ---- the pantry ----
const PW4 = 2060;
addRoom('pantry', { w: PW4, far: 1930, who: { cook: 1120 }, enter: { hall: 200 }, stand: { backhall: 120, barley: 520, cat: 560, deliv: 840, cook: 1030, rice: 1360, fruits: 1180, buns: 1700, oven: 1760 }, marks: { backhall: [120, 170], cook: [1120, 300], rice: [1360, 400], deliv: [860, 430] },
  draw: (S, b) => {
    const f = S.f; let s = hall4(PW4, '#e8cf9b', '#c79a5e', '#b9826b', '#a06e58');
    s += piece(b, 'barley', 285, 480, 1.3, 432, 520) + piece(b, 'cat', 300, 560, 1.25, 78, 100) + piece(b, 'backhall', 58, 120, 1.2);
    s += piece(b, 'fruits', 573, 1080, 1.05, 280, 350) + piece(b, 'buns', 825, 1720, 1.15, 280, 330) + piece(b, 'oven', 865, 1720, 1.25, 432, 512);
    s += HS('cook', 'Cook Ok-ja', man(1120, 578, 'cook'));
    s += HS('rice', 'The rice table', E(1360, 582, 150, 12, '#0002') + R(1236, 500, 14, 82, '#7b3b2a') + R(1470, 500, 14, 82, '#7b3b2a') + R(1222, 488, 276, 18, '#9c5238', 5) + E(1300, 484, 54, 13, '#fffaf0', 'stroke="#d8c8a8" stroke-width="3"') + P('M1256 482q44-50 88 0z', '#fffef8') + (f.rice ? E(1430, 482, 40, 10, '#e6bd62') + P('M1410 480q20-22 40 0z', '#fffef8') : R(1396, 470, 70, 14, '#e6bd62', 5)) + L('M1430 470v-46', '#77828e', 5) + C(1430, 404, 26, '#cfe3e2', 'stroke="#77828e" stroke-width="7" fill-opacity=".7"'));
    s += piece(b, 'deliv', 500, 840, 1.15, 560, 584);
    return s + stk('enough', 480, 300, -5, 1.2) + stk('onebun', 1720, 240, 5, 1);
  } });

// ---- the bath ----
const BW4 = 1960;
addRoom('bath', { w: BW4, far: 1840, who: { shin: 860 }, enter: { hall: 200 }, stand: { backhall: 120, pond: 520, shin: 770, taps: 1200, tub: 1240, towels: 1700 }, marks: { backhall: [120, 170], shin: [860, 330], taps: [1230, 130], pond: [520, 90] },
  draw: (S, b) => {
    let s = R(-60, -400, BW4 + 120, 880, '#cfe3e2') + [...Array(Math.ceil(BW4 / 76) * 7)].map((_, i) => { const n = Math.ceil(BW4 / 76); return R(i % n * 76, 474 - ((i / n | 0) + 1) * 92, 72, 88, '#e4f1ef', 3); }).join('') + R(-60, 474, BW4 + 120, 800, '#a9c6c6') + [...Array(22)].map((_, i) => L(`M${i * 190 - 600} 1000L${i * 130 - 200} 482`, '#8fb0b1', 2)).join('') + R(-60, 470, BW4 + 120, 10, '#e6bd62');
    s += piece(b, 'backhall', 58, 120, 1.2) + piece(b, 'pond', 295, 520, 1.16, 426, 510) + piece(b, 'towels', 901, 1720, 1.3, 330, 430) + piece(b, 'taps', 650, 1230, 1.25, 186, 300) + piece(b, 'tub', 660, 1240, 1.15, 512, 572) + HS('shin', 'Groundsman Shin', man(860, 578, 'shin'));
    return s + (S.f.bath ? stk('puddle', 1240, 440, -3, 1.05) : '');
  } });

// ---- the best room ----
const RW4 = 2160;
addRoom('room', { w: RW4, far: 2040, who: { get doo() { return S.f.doo ? 830 : 1010; } }, enter: { hall: 200, toys: 1960 }, stand: { down: 120, bed: 430, rwin: 780, doo: 740, chair: 920, slips: 1200, desk: 1380, fruit: 1530, ward: 1780, toyd: 1980 },
  marks: { down: [120, 170], bed: [440, 130], doo: [830, 280], chair: [1010, 210], slips: [1200, 520], desk: [1400, 390], fruit: [1514, 390], toyd: [1980, 210] },
  draw: (S, b) => {
    const f = S.f; let s = hall4(RW4, '#7f9fb5', '#5c7a92', '#c08f5a', '#a87843') + carpet4(1100, 330);
    s += piece(b, 'down', 53, 120, 1.2) + piece(b, 'rwin', 403, 780, 1.25, 260, 330) + piece(b, 'bed', 204, 440, 1.3, 472, 536) + piece(b, 'ward', 785, 1720, 1.35, 342, 474) + piece(b, 'toyd', 945, 1980, 1.2);
    s += piece(b, 'chair', 560, 1010, 1.12, 520, 562) + piece(b, 'desk', 760, 1410, 1.25, 485, 560) + piece(b, 'fruit', 760, 1410, 1.25, 485, 560) + piece(b, 'slips', 450, 1200, 1.1, 540, 588);
    if (f.doo) s += HS('doo', 'Mr. Do', man(830, 578, 'doo')) + stk('stool', 1010, 330, -5, 1.05);
    return s;
  } });

// ---- the dining room ----
const DW4 = 1960;
addRoom('dining', { w: DW4, far: 1820, who: { jang: 520, cook: 1440 }, enter: { hall: 200 }, stand: { backhall: 120, jang: 430, cook: 1540, places: 980, head: 980, dports: 980, speaker: 300, hatch: 1720 }, marks: { backhall: [120, 170], jang: [520, 296], cook: [1440, 330], places: [980, 420] },
  draw: (S, b) => {
    let s = hall4(DW4, '#6f9a86', '#4f7866', '#c79a5e', '#ad8149') + piece(b, 'backhall', 53, 120, 1.2) + piece(b, 'hatch', 922, 1720, 1.3, 310, 400) + G(300, 230, `<g class="spk">${speaker(0, 0)}</g>`) + HS('dports', 'The portraits', trio4(620, 180, 62, 80, 22) + '') + lamp4(500, 70, .95) + lamp4(1340, 70, .95);
    s += piece(b, 'head', 503, 980, 1.2, 402, 440) + HS('jang', 'Housekeeper Jang', man(520, 520, 'jang', 1.08)) + HS('cook', 'Cook Ok-ja', man(1440, 520, 'cook', 1.08)) + piece(b, 'places', 503, 980, 1.18, 556, 578);
    return s + (S.f.served ? '' : stk('onebun', 1240, 448, 6, .8));
  } });

// ---- the gift room ----
const TW4 = 1700;
addRoom('toys', { w: TW4, far: 1580, who: {}, enter: { room: 200 }, stand: { out: 120, kites: 560, kite: 1070, horse: 380, train: 780, balls: 1240, dolls: 1450 }, marks: { kite: [1070, 130], out: [120, 170] },
  draw: (S, b) => {
    let s = hall4(TW4, '#f0c1b0', '#d98f82', '#cda06b', '#b48752') + R(220, 158, 960, 13, '#8a5c3b', 4);
    s += piece(b, 'out', 53, 120, 1.2) + piece(b, 'kites', 398, 590, 1.3, 98, 164) + piece(b, 'kite', 758, 1070, 1.3, 98, 164) + piece(b, 'dolls', 915, 1450, 1.35, 310, 420);
    s += piece(b, 'balls', 725, 1240, 1.15, 530, 566) + piece(b, 'horse', 250, 400, 1.15, 545, 588) + piece(b, 'train', 470, 790, 1.1, 552, 584);
    return s + (S.f.kite ? stk('kite', 1070, 268, 3, 1.2, S.land === 'kite' ? 'land' : '') : '');
  } });

// ---- the quiet room: everyone under one quilt, and no way to press anything ----
const QW4 = 2000, QO = 465;
addRoom('quiet', { w: QW4, far: 1200, who: { yun: QO + 150, shin: QO + 268, cook: QO + 402, jang: QO + 638, doo: QO + 766 }, marks: {}, stand: {}, enter: {},
  draw: (S, b) => R(-60, -400, QW4 + 120, 870, '#4b4456') + [...Array(26 * 10)].map((_, i) => R(i % 26 * 94 - 200, 460 - ((i / 26 | 0) + 1) * 94, 88, 88, '#554d61', 16)).join('') + R(-60, 460, QW4 + 120, 800, '#3b3342') + G(QO, 0, `<g transform="scale(1.07)">${b.rest}</g>`) });

// ---- looking back ----
const LW4 = 2000;
addRoom('back', { w: LW4, far: 1640, who: {}, enter: {}, stand: { b_lamps: 1500, b_kites: 1610, b_chair: 1390, b_quilts: 1280, b_smoke: 1170, b_fount: 1040, b_home: 560 },
  marks: { b_lamps: [1320, 290], b_kites: [1652, 314], b_chair: [1464, 314], b_quilts: [1592, 400], b_smoke: [1690, 210], b_fount: [1180, 400], b_home: [330, 420] },
  draw: (S, b) => {
    const at = 560, k = 1.3, put = id => HS(id, b[id][0], `<g transform="translate(${at} 92) scale(${k})">${b[id][1]}</g>`); let s = sky4('b4', '#0f0e22', '#2c2850', LW4) + [...Array(90)].map((_, i) => C(Math.abs(Math.sin(i * 12.9) * 43758) % LW4, Math.abs(Math.sin(i * 78.2) * 9631) % 440 - 60, 1.2 + i % 3 * .6, '#fff', 'opacity=".7"')).join('');
    s += P(`M760 620q300-320 1300-350v900H700z`, '#1b1932') + `<defs>${glow('bkg4')}</defs>` + C(1500, 350, 480, 'url(#bkg4)', 'opacity=".55"');
    s += ['b_lamps', 'b_quilts', 'b_chair', 'b_smoke', 'b_kites', 'b_fount'].map(put).join('');
    s += P('M-60 540q400-60 900 20 700 60 1300-20v760H-60z', '#4a4560') + [...Array(16)].map((_, i) => L(`M${520 + i * 78} ${572 + i % 3 * 24}h${60 + i % 4 * 14}`, '#5f5878', 4)).join('');
    s += [...Array(14)].map((_, i) => { const h = 90 + i * 61 % 104; return R(-40 + i * 50, 552 - h, 42, h + 10, i === 7 ? '#25213f' : '#1a1833'); }).join('') + HS('b_home', 'One window', R(306, 432, 48, 70, '#0000') + C(331, 466, 36, '#ffc85a', 'opacity=".22"') + C(331, 466, 5, '#ffd98a'));
    return s;
  } });
