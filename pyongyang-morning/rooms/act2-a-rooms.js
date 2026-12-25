// Act two in rooms that fill the window. The apartment, the lobby and the courtyard are act one's (see [shared in rooms/act1-*.js),
for (const k in Kit.Who) Who[k] ||= Kit.Who[k];                                    // people from act one who are still in the photograph
// with Tuesday's changes; the avenue, the bakery and the back of the flowerbed are drawn here.
function footY() { return SCENES[S.scene].foot; }
function addRoom(name, o) {
  const v = SCENES[name], draw = v.draw, marks = Object.getOwnPropertyDescriptor(v, 'marks'); WIDE[name] = o;
  v.draw = S => wideRoom() ? o.draw(S) : draw(S); Object.defineProperty(v, 'marks', { configurable: true, get: () => wideRoom() ? o.marks : marks.get ? marks.get.call(v) : marks.value });
}
const tone = (c, o) => `<rect x="-60" y="-400" width="3000" height="1500" fill="${c}" opacity="${o}" pointer-events="none"/>`;
const man = (x, y, w, k = 1.1, m) => G(x, y, `<g transform="scale(${k})">${Who[w](m)}</g>`);
// a glass case: what the Marshal has looked at
const relic = (x, y, w, h, words) => `<g pointer-events="none">${R(x - w / 2, y - h, w, h, '#dff1f5', 3, 'opacity=".45"') + R(x - w / 2, y - h, w, h, 'none', 3, 'stroke="#dba83c" stroke-width="5"') + P(`M${x - w / 2 + 8} ${y - 8}l${w * .3} ${-h + 16}h12l${-w * .3} ${h - 16}z`, '#fff', 'opacity=".5"') + R(x - 62, y + 2, 124, 24, '#dba83c', 3) + T(x, y + 19, 14, words, '#3a2430')}</g>`;

const DAY3 = { act: 2, date: '6', week: '화', day: 1 };
addRoom('apt', { w: AW, far: FAR, marks: wideMarks, stand: STAND, who: { gran: 1460, ri: 1140, spk: 1290 }, enter: { lobby: 214 }, draw: S => {
  let s = wideApt({ ...S, ...DAY3, f: { portraits: 1, cert: 1, tea: 1, deg: 1, kettle: 1, ri1: S.f.ri1 } });
  if (!S.f.packed) s += G(980, 566, R(-34, -34, 68, 34, '#6d8f97', 5) + E(0, -34, 34, 7, '#a9c9d6')) + `<g pointer-events="none">${R(1010, 548, 78, 22, '#a2566a', 5) + R(1026, 552, 18, 14, '#e9b949') + R(1054, 552, 18, 14, '#6fb0a0')}</g>` + L('M688 300l22-14', '#c9605a', 9);
  else s += G(1664, 519, R(-30, -20, 60, 20, '#fffaf0', 3) + R(-30, -20, 60, 7, '#d8738a', 2) + T(0, -1, 11, '비누', '#d9322e'));
  return s;
} });

// ---- the lobby ----
addRoom('lobby', { w: LW, far: 1500, enter: { apt: 1480, yard: 160 }, who: { oh: 890, mrs: 985, ri: 700 }, stand: { out: 140, post: 395, photo: 665, d101: 790, oh: 790, frame: 1136, lift: 1350, up: 1500 }, marks: { out: [140, 176], d101: [925, 182], up: [1700, 300] },
  draw: S => wideLobby({ ...S, day: 1, f: {}, later: x => (S.f.oh ? HS('oh', 'Mr. and Mrs. Oh', landingDoor(850, '#e98d8b', '#ff9d8f', '101', { open: 1 }) + R(862, 220, 126, 288, '#f3dcae') + R(862, 420, 126, 88, '#c08f3f') + R(900, 250, 44, 36, '#dba83c', 2) + R(905, 255, 34, 26, '#fffbe0') + man(890, 566, 'oh', 1.12) + man(996, 572, 'mrs', 1.12)) : HS('d101', 'Say hello at 101', landingDoor(850, '#e98d8b', '#ff9d8f', '101', { mat: '#d8738a' }) + G(925, 420, R(-52, -20, 104, 40, '#fffaf0', 2, 'transform="rotate(-3)"') + T(0, 7, 20, '오 씨네', '#1f6f6b', 'transform="rotate(-3)"')))) }).replace('Fourth step damaged', 'Fourth step painted').replace('by the US imperialists', 'by his loving attention') });

// ---- the courtyard ----
const waits = () => S.p === 9;
const crowdAt = { gran: 480, oh: 640, mrs: 742, seat: 1010, ri: 1180, jin: 1300, min: 1420 };
const chairArt = (x, y, k) => seat2(x, y, k);
function seat2(x, y, k = 1) { return `<g transform="translate(${x} ${y}) scale(${k})">` + E(0, 0, 48, 8, '#0002') + L('M-32-58L-38 0M32-58L38 0M-26-60v52M26-60v52', '#8a5a24', 7) + R(-40, -72, 80, 16, '#c02624', 7) + R(-38, -150, 76, 74, '#dba83c', 12) + R(-29, -141, 58, 58, '#c02624', 8) + P('M0-112l-26-14v28zM0-112l26-14v28z', '#ffd34d') + C(0, -112, 7, '#f2b53a') + '</g>'; }
addRoom('yard', { w: YW, far: 2010, enter: { lobby: 203, ave: 1960 }, who: { gran: 420, oh: 560, mrs: 664, jin: 1530, min: 1650, get ri() { return S.p === 8 ? 1800 : 1400; } }, stand: { home: 203, pump: 676, banner: 860, tree: 1500, poster: 1790, sights: 1660, hill: 1940, gate: 1960, nabi: 1310, get ri() { return S.p < 4 ? 1310 : S.p === 8 ? 1890 : 1320; }, get min() { return S.p >= 12 ? 760 : 1730; }, gran: 500, oh: 500, mrs: 742, seat: 890, jin: 1465, relics: 420, case1: 700 },
  marks: { home: [203, 172], gate: [2010, 312], get ri() { return [S.p < 4 ? 1400 : S.p === 8 ? 1800 : 1180, 290]; }, get min() { return S.p >= 12 ? [900, 330] : [1420, 330]; }, gran: [480, 340], oh: [640, 320], mrs: [742, 320], jin: [1300, 250], seat: [1010, 380], relics: [560, 300] },
  draw: S => {
    const p = S.p, f = S.f, n = S.night; let s = wideYard({ ...S, day: 1, f: { pumped: 1 }, later: () => {
      let q = f.leaves ? [[430, 604, 20], [838, 604, -30], [1246, 604, 60], [1654, 604, 10]].map(a => `<g transform="translate(${a[0]} ${a[1]}) rotate(${a[2]}) scale(1.4)">${P('M-13 0q13-14 26 0-13 14-26 0z', '#d98a3a') + L('M-13 0h26', '#a5602a', 1.5)}</g>`).join('') : '';
      if (p >= 9 && p < 12) q += P('M380 566h1360l70 34H310z', '#c02624') + P('M390 571h1340l12 6H378z', '#dba83c');
      q += n ? '' : HS('nabi', 'Nabi the cat', G(p === 9 ? 860 : 1310, p === 9 ? 590 : 574, `<g transform="scale(1.1)">${Who.nabi()}</g>`));
      if (p < 4 && p >= 2 || p === 8) q += HS('ri', 'Leader Ri', man(p === 8 ? 1800 : 1400, 582, 'ri', 1.12, 1));
      if (p >= 9 && p < 12) q += HS('gran', 'Grandma Sun-hee', man(420, 582, 'gran', 1)) + HS('oh', 'Mr. Oh', man(560, 576, 'oh', 1.1)) + HS('mrs', 'Mrs. Oh', man(664, 580, 'mrs', 1.1)) + HS('seat', 'The chair', seat2(812, 586, 1.05)) + HS('ri', 'Leader Ri', man(1400, 578, 'ri', 1.12, 1)) + HS('jin', 'Comrade Jin', man(1530, 580, 'jin', 1.08)) + HS('min', 'Min-ho', man(1650, 586, 'min', 1.1));
      if (p === 13 && n) q += HS('min', 'Min-ho, beside the flowerbed', man(900, 584, 'min', 1.12));
      return q;
    } });
    s += n ? `<g opacity=".75">${stk('flower', 1050, 512, -2, 1.5)}</g>` : stk('flower', 1050, 512, -2, 1.5, S.land === 'flower' ? 'land' : '');
    if (p >= 11) s += relic(560, 588, 110, 104, 'historic bucket').replace('<g ', '<g ') + (n ? tone('#2a2456', .12) : '');
    return s;
  } });

// ---- Abundance Avenue ----
const VW = 2560;
const aveFar = () => S.p < 4 ? 900 : S.p === 4 ? 1010 : 2440;
const stripes = (x, y, w, h, n, c) => [...Array(n)].map((_, i) => R(x + i * w / n, y, w / n * .55, h, c)).join('');
const block = (x, y, w, h, c, k = 0) => R(x, y, w, h, c) + [...Array(Math.floor(w / 44) * Math.floor(h / 58))].map((_, i) => { const n = Math.floor(w / 44), a = x + 14 + i % n * 44, b = y + 16 + (i / n | 0) * 58; return R(a, b, 26, 34, (i * 7 + k) % 5 ? '#fff8ee' : '#bcd6da', 2, 'opacity=".85"'); }).join('') + R(x, y, w, 9, '#fff', 0, 'opacity=".5"');
const wideAve = S => {
  const p = S.p; let s = `<defs>${radGrad}<linearGradient id="as" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#9fc4d6"/><stop offset="1" stop-color="#fbe3cf"/></linearGradient></defs>` + R(-60, -400, VW + 120, 930, 'url(#as)');
  s += HS('sights', 'The Juche Tower and the Ryugyong Hotel', G(1290, 60, `<g transform="scale(2.7)">${hotelArt(0, 0)}</g>`) + G(1180, 70, `<g transform="scale(3)">${towerArt(0)}</g>`));
  s += HS('hill', 'The house on the hill', P('M880 440Q1040 170 1250 440z', '#9db0a4') + G(1050, 268, `<g transform="scale(1.2)">${R(-34, -14, 68, 34, '#f7ecdc') + P('M-40-14L0-34 40-14z', '#c9574b') + [-24, -8, 8, 24].map(x => R(x - 3, -10, 6, 28, '#d9c8b1')).join('')}</g>`));
  s += [[300, -190, 190, 620, '#a9c2bb'], [500, -60, 170, 500, '#eeb4aa'], [1530, -120, 160, 560, '#a8c8d2'], [2420, -160, 200, 600, '#cdbca4']].map((a, i) => block(...a, i)).join('');
  // the unfinished block, seen when its sticker is off
  s += HS('block', 'New homes', R(690, 96, 200, 350, '#a39c94') + [0, 1, 2, 3].map(j => [0, 1, 2].map(i => R(704 + i * 62, 112 + j * 82, 48, 62, '#5a5a66') + L(`M${708 + i * 62} ${174 + j * 82}l18-58`, '#7a7a84', 2)).join('')).join('') + L('M710 96V52M760 96V64M820 96V44M870 96V66', '#8a5a44', 5)) + stk('shop', 790, 280, -2, 1.12);
  s += HS('home', 'Back to Building 14', R(-60, -400, 310, 912, '#eeb4aa') + [-250, -100, 50].map(y => R(120, y, 80, 100, '#8fabb5') + R(20, y, 80, 100, '#8fabb5')).join('') + P('M70 512V300q56-60 112 0v212z', '#a9c3cf') + P('M70 512v-70h112v70z', '#c3b8a6') + R(84, 224, 86, 44, '#fff8ee', 4) + T(127, 257, 30, '14', '#d9322e'));
  // the road goes straight at you, all six lanes of it, and it is empty because it has been cleared
  s += R(-60, 440, VW + 120, 90, '#dccdb8') + R(-60, 436, VW + 120, 10, '#fff8ee') + R(-60, 508, VW + 120, 800, '#cfc0aa') + R(-60, 502, VW + 120, 9, '#a3988a') + [...Array(22)].map((_, i) => L(`M${i * 130} 512L${i * 150 - 200} 720`, '#0000000d', 3)).join('');
  s += HS('lane', 'The avenue', P('M1190 440h170L1720 1200H830z', '#8b8a90') + P('M1255 440h40l110 760h-260z', '#e8b83c') + L('M1255 440L1145 1200M1295 440L1405 1200', '#fff3cd', 5)) + [560, 596, 636].map((y, i) => stripes(1130 - i * 28, y, 310 + i * 56, 15, 9, '#f4efe6')).join('');
  // Lieutenant Kang's place
  if (p <= 4) s += HS('kang', 'Lieutenant Kang', E(1270, 592, 92, 14, '#0003') + R(1186, 560, 168, 30, '#fff8ee', 6) + stripes(1190, 566, 160, 18, 8, '#d9322e') + G(1270, 562, `<g transform="scale(1.12)">${E(0, 0, 30, 6, '#0002') + R(-14, -44, 11, 40, '#e9c9a8', 4) + R(3, -44, 11, 40, '#e0bd9a', 4) + R(-18, -9, 16, 9, '#2b2a2e', 4) + R(2, -9, 16, 9, '#2b2a2e', 4) + P('M-24-74h48l6 34q-30 9-60 0z', '#2f4b7a') + P('M-26-126q26-12 52 0l3 56q-29 9-58 0z', '#fffdf6') + L('M0-126v52', '#d8d0c0', 2) + L('M-28-88q28 8 56 0', '#8a5a24', 6) + L('M-26-118L-56-140-60-172', '#fffdf6', 12) + C(-60, -178, 8, '#fff') + L('M26-118q18 20 8 44', '#efe9dc', 12) + C(33, -70, 8, '#fff') + E(0, -146, 25, 26, '#2d2028') + E(0, -144, 22, 23, '#f5cfb1') + face(-140, 22) + P('M-28-156q28-16 56 0v-9q2-24-28-24t-28 24z', '#fffdf6') + R(-28, -162, 56, 9, '#2f4b7a', 2) + P('M-24-153h48q-4 8-24 8t-24-8z', '#23262e') + C(0, -171, 5, '#d9322e')}</g>`));
  else s += R(1200, 566, 140, 24, '#fff8ee', 6) + stripes(1204, 571, 132, 13, 8, '#d9322e');
  s += L('M1062 530V330M1478 530V330', '#4c4c54', 9) + [1062, 1478].map(x => R(x - 22, 258, 44, 82, '#3a3a40', 8) + C(x, 280, 14, p > 4 ? '#5a2a2a' : '#ff5a4f') + C(x, 316, 14, p > 4 ? '#5fd08a' : '#234a35')).join('');
  // the bakery
  s += R(1740, 20, 660, 490, '#eeb4aa') + R(1740, 20, 660, 14, '#fbf1e6') + R(1740, 452, 660, 58, '#c58f86') + HS('sign', 'The Happiness Bakery', R(1790, 214, 420, 62, '#fff8ee', 6) + T(2000, 256, 38, '행복 빵집', '#d9322e'));
  s += HS('display', 'Buns in the window', R(1790, 306, 380, 150, '#fbf1e6', 4) + R(1800, 316, 360, 132, '#5f7a80', 2) + R(1800, 416, 360, 32, '#94673f') + [0, 1, 2, 3, 4, 5].map(i => bunArt(1838 + i * 57, 418, .82)).join('') + [0, 1, 2, 3, 4].map(i => bunArt(1866 + i * 57, 384, .82)).join('') + P('M1816 316h60l-70 90z', '#fff', 'opacity=".2"')) + P('M1780 278h400v30q-20 18-40 0-20 18-40 0-20 18-40 0-20 18-40 0-20 18-40 0-20 18-40 0-20 18-40 0-20 18-40 0-20 18-40 0-20 18-40 0z', '#d9322e');
  s += HS('shopdoor', 'The bakery door', R(2214, 236, 150, 274, '#fbf1e6', 5) + R(2226, 248, 126, 262, '#1f6f6b', 3) + R(2242, 266, 94, 120, '#cfe1e6', 3) + C(2338, 400, 6, '#e8c867') + `<g transform="rotate(-4 2289 326)">${R(2244, 306, 90, 40, '#fffaf0', 3) + T(2289, 333, 22, p >= 6 ? 'OPEN' : 'soon', p >= 6 ? '#1f6f6b' : '#d9322e')}</g>`);
  if (p < 6) s += HS('queue', 'The queue', [0, 1, 2, 3, 4, 5].map(i => G(1700 + i * 84, 580 + i % 2 * 8, `<g transform="scale(1.14)">${folk(...FOLK[i])}</g>`)).join(''));
  const mx = p <= 3 ? 700 : p === 4 ? 850 : p === 5 ? 1560 : 2080; s += HS('min', 'Min-ho', man(mx, 586, 'min', 1.12, p === 6 ? 1 : 0));
  if (p >= 7) s += tone('#ffb27a', .1);
  return s;
};
addRoom('ave', { w: VW, get far() { return aveFar(); }, draw: wideAve, enter: { yard: 330, bake: 2230 }, who: { get min() { return S.p <= 3 ? 700 : S.p === 4 ? 850 : S.p === 5 ? 1560 : 2080; }, jin: 2290 },
  stand: { get min() { return S.p <= 3 ? 600 : S.p === 4 ? 940 : S.p === 5 ? 1650 : 2170; }, home: 270, block: 790, lane: 1000, hill: 1005, sights: 1010, kang: 1005, queue: 1650, shopdoor: 2289, display: 1980, sign: 1900 },
  marks: { get min() { return [S.p <= 3 ? 700 : 2080, 350]; }, kang: [1270, 290], queue: [1950, 330], shopdoor: [2289, 186], home: [127, 190] } });

// ---- the bakery ----
const BW2 = 1700;
addRoom('bake', { w: BW2, far: 1390, enter: { ave: 230 }, who: { jin: 1120 }, stand: { leave: 180, bwin: 420, clock: 600, spk: 740, gchair: 520, sack: 760, counter: 900, jin: 900, shelf: 1130, gbox: 900, steamer: 1390 }, marks: { jin: [1120, 170], leave: [170, 190] },
  draw: S => {
    const f = S.f, p = S.p; let s = R(-60, -400, BW2 + 120, 920, '#f2dfc4') + [...Array(27)].map((_, i) => R(i * 68 - 40, -400, 22, 800, '#fff', 0, 'opacity=".25"')).join('') + R(-60, 384, BW2 + 120, 128, '#8fc0b3') + [...Array(35)].map((_, i) => L(`M${i * 52 - 40} 390v118`, '#7bab9e', 2)).join('') + R(-60, 376, BW2 + 120, 10, '#fff8ee') + R(-60, 508, BW2 + 120, 700, '#b98a5c') + R(-60, 504, BW2 + 120, 8, '#7d5533') + [548, 604].map(y => L(`M-60 ${y}H${BW2 + 60}`, '#a27547', 3)).join('') + [...Array(14)].map((_, i) => L(`M${i * 130} 512L${i * 150 - 140} 720`, '#a27547', 3)).join('');
    s += HS('leave', 'Back to the avenue', R(88, 206, 164, 304, '#fbf1e6', 5) + R(100, 218, 140, 292, '#1f6f6b', 3) + R(116, 236, 108, 140, '#cfe1e6', 3) + C(226, 400, 6, '#e8c867'));
    s += HS('bwin', 'The window', R(320, 200, 240, 170, '#fff8ee', 4) + R(332, 212, 216, 146, '#b9d3dc') + P('M332 316q90-54 216-20v62H332z', '#9db0a4') + G(476, 286, R(-22, -9, 44, 22, '#f7ecdc') + P('M-26-9L0-22 26-9z', '#c9574b')) + L('M440 212v146', '#fff8ee', 7));
    s += HS('clock', 'The clock', C(630, 260, 44, '#8a5a24') + C(630, 260, 36, '#fffaf0') + L('M630 260v-25M630 260l12 16', '#3a2430', 5));
    s += HS('spk', 'The loudspeaker', G(740, 240, `<g transform="scale(1.1)" class="spk">${speaker(0, 0)}</g>`)) + HS('gchair', 'A reserved chair', seat2(440, 566, 1.05) + G(440, 500, R(-40, -14, 80, 28, '#fffaf0', 2) + T(0, 6, 15, 'reserved', '#d9322e')));
    s += HS('shelf', 'The shelves', R(960, 214, 340, 12, '#8a5c3b', 3) + R(960, 300, 340, 12, '#8a5c3b', 3) + (f.stuck ? '' : [0, 1, 2].map(i => R(1000 + i * 100, 202, 60, 12, '#c99b62', 3) + R(1000 + i * 100, 288, 60, 12, '#c99b62', 3)).join(''))) + (f.stuck ? [0, 1, 2, 3, 4, 5].map(i => stk('bun', 1020 + i % 3 * 108, 272 - (i / 3 | 0) * 86, i % 2 ? 5 : -5, .58)).join('') : '');
    s += HS('jin', 'Comrade Jin', G(1120, 588, `<g transform="scale(1.24)" class="gran">${Who.jin()}</g>`));
    s += HS('sack', 'A flour sack', G(690, 578, `<g transform="scale(1.2)">` + E(0, 0, 46, 8, '#0002') + P('M-40 0q-10-60 4-78h72q14 18 4 78-40 10-80 0z', '#e9ddc6') + P('M-30-78q-10-16 4-20h52q14 4 4 20z', '#d9c9ab') + T(0, -36, 18, '밀가루', '#a2566a') + '</g>'));
    s += HS('counter', 'The counter', R(970, 486, 420, 130, '#94673f', 6) + R(956, 472, 448, 22, '#c99b62', 6) + L('M1075 494v118M1180 494v118M1285 494v118', '#7d5533', 4)) + (f.box ? HS('gbox', 'The box for the Marshal', G(1010, 473, R(-46, -34, 92, 34, '#c02624', 4) + R(-50, -42, 100, 12, '#dba83c', 3) + P('M0-42l-18-12v14zM0-42l18-12v14z', '#ffd34d'))) : '');
    s += HS('steamer', 'The steamer', G(1500, 590, `<g transform="scale(1.3)">${stoveArt(0, 0)}</g>`) + R(1438, 380, 126, 34, '#c99b62', 6) + R(1438, 346, 126, 34, '#d9b27c', 6) + E(1501, 346, 63, 12, '#a87a42') + (p === 6 && f.shaped ? steam(1500, 326, 1.4) : ''));
    return s;
  } });

// ---- behind the flowerbed ----
addRoom('under', { w: 1500, far: 1400, stand: {}, who: { min: 850, bora: 650 }, marks: { min: [842, 316] }, draw: S => R(-60, -600, 1620, 1100, '#25233f') + [...Array(90)].map((_, i) => C((i * 137) % 1500, (i * 59) % 330 - 160, i % 3 ? 1.4 : 2.2, '#fff', `opacity="${.4 + i % 4 * .15}"`)).join('') + R(-60, 500, 1620, 700, '#4d4a58') + G(250, 40, underScene(S).replace(/<rect x="0" y="0" width="1000"[^>]*>/g, '').replace('<rect x="0" y="500" width="1000" height="100" fill="#4d4a58"/>', '').replace(/<circle [^>]*r="(1\.4|2\.2)"[^>]*>/g, '')) + `<rect x="-60" y="-600" width="1620" height="1900" fill="#1a1838" opacity=".2" pointer-events="none"/>` });
