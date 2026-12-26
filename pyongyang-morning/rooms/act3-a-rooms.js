// Act three in rooms that fill the window: the schoolyard, the classroom, the embankment and the hill.
for (const k in Kit.Who) Who[k] ||= Kit.Who[k];
function addRoom(name, o) {
  const v = SC[name]; WIDE[name] = o; v.draw = S => o.draw(S); Object.defineProperty(v, 'marks', { configurable: true, get: () => o.marks });
}
const tone = (c, o) => `<rect x="-60" y="-400" width="3400" height="1500" fill="${c}" opacity="${o}" pointer-events="none"/>`;
const man = (x, y, w, k = 1.12, m) => G(x, y, `<g transform="scale(${k})">${Who[w](m)}</g>`);
const sky3 = (id, a, b, w) => greySky(id, a, b) + R(-60, -400, w + 120, 930, `url(#${id})`);
const pole3 = (x, y, h) => L(`M${x} ${y}V${y - h}`, '#6d5a48', 12) + `<g class="spk" transform="translate(${x} ${y - h + 24})">${speaker(0, 0)}</g>`;
const trio = (x, y, w, h, gap) => Leaders.ids.map((id, i) => leader(id, x + i * (w + gap), y, w, h, 1)).join('');
// the cardboard American from the games shed: a soldier drawn by somebody who has never seen one
const yank = (o = {}) => L('M0 0v-34', '#8a6a4a', 6) + P('M-25-96h50l4 66h-58z', '#8f9a6a') + P('M-25-96h50l1 14h-52z', '#7a8558') + R(-6, -80, 12, 9, '#e9b949', 2) + C(0, -116, 21, '#f3cdb0') + P('M-26-120q2-28 26-28t26 28z', '#6f7a4e') + T(0, -128, 11, 'US', '#fff') + (o.sad ? L('M-9-108q9-7 18 0', '#7d3b3b', 3) : smile(0, -116, .8)) + L('M-25-96h50l4 66h-58z', '#5a6340', 2.4) + (o.patch ? R(8, -66, 17, 17, '#d8c08a', 1, 'transform="rotate(8 16 -58)"') : '') + (o.scarf ? P('M-19-98q19 12 38 0l-3 12q-16 8-32 0z', '#d9322e') : '');

// ---- the schoolyard ----
const SW3 = 2260;
addRoom('school', { w: SW3, far: 2140, enter: { class: 1240, bank: 200, hill: 200 },
  who: { get yun() { return 1040; }, get eunbi() { return 1430; }, get chol() { return S.f.count ? 640 : 1530; }, get hana() { return S.f.count ? 1640 : 1620; }, get min() { return S.night ? 455 : S.f.count ? 1900 : 1720; } },
  stand: { get yun() { return 1130; }, school: 1240, gate: 270, banner: 1240, speaker: 760, tally: 1790, get eunbi() { return S.f.count ? 1350 : 1340; }, get chol() { return 730; }, get hana() { return 1560; }, get min() { return S.night ? 545 : S.f.count ? 1810 : 1810; }, hill: 2080, yank: 2050, words: 980, bench: 545 },
  get marks() { return { yun: [1040, 330], school: [1240, 236], eunbi: [1430, 400], chol: [640, 400], hana: [1640, 430], min: [S.night ? 455 : 1900, S.night ? 392 : 400] }; },
  draw: S => {
    const f = S.f, ev = S.night; let s = sky3('ss', ev ? '#3a3558' : '#8fb6c6', ev ? '#b07a72' : '#efe2cf', SW3);
    s += [...Array(16)].map((_, i) => { const x = -40 + i * 150, h = 90 + i * 53 % 150; return R(x, 430 - h, 118, h + 10, ev ? '#4d4668' : ['#cbbfb6', '#bcc8c0', '#d3c6ae'][i % 3]) + [...Array(6)].map((_, k) => R(x + 16 + k % 3 * 32, 446 - h + (k / 3 | 0) * 40, 18, 22, ev ? '#3b3555' : '#a9b7ba')).join(''); }).join('');
    s += HS('hill', 'The house on the hill', hillHouse(2110, 330, 1.25, ev));
    s += R(-60, 436, SW3 + 120, 90, ev ? '#6d6476' : '#d8b7a4') + R(-60, 430, SW3 + 120, 12, ev ? '#857a86' : '#fbf1e6');
    // the school
    s += R(820, -20, 840, 536, ev ? '#9a8f7c' : '#f0dfb4') + R(820, 400, 840, 116, ev ? '#5f8078' : '#9fcabd') + P('M796-20h888l-36-46H832z', '#b0564c') + R(1660, -20, 22, 536, ev ? '#6d6458' : '#cdb98a');
    [850, 960, 1450, 1560].forEach((x, i) => [70, 256].forEach((y, j) => s += i > 1 && j ? '' : R(x, y, 84, 122, '#fbf6ea', 3) + R(x + 7, y + 7, 70, 108, ev && j ? '#ffd98a' : '#8ea6b0') + L(`M${x + 42} ${y + 7}v108M${x + 7} ${y + 60}h70`, '#fbf6ea', 5) + (ev ? '' : P(`M${x + 12} ${y + 50}l30-38h14l-44 56z`, '#fff', 'opacity=".25"'))));
    s += HS('banner', 'The words over the door', R(1070, 148, 340, 42, '#d9322e', 3) + T(1240, 179, 27, '세상에 부럼없어라', '#fff')) + HS('portraits', 'The portraits', trio(1404, 250, 66, 86, 22)) + R(1146, 196, 188, 40, '#fbf6ea', 4) + T(1240, 225, 26, '제14학교', '#d9322e');
    s += HS('school', 'Into the classroom', P('M1158 512V276q82-58 164 0v236z', '#fbf6ea') + P('M1172 512V284q68-46 136 0v228z', '#5a8f88') + L('M1240 262v250', '#40706a', 5) + C(1228, 400, 5, '#e8c867') + C(1252, 400, 5, '#e8c867')) + R(1130, 504, 220, 14, '#b9ab8c', 2);
    // the yard
    s += R(-60, 512, SW3 + 120, 800, ev ? '#77706a' : '#d6bf94') + R(-60, 508, SW3 + 120, 8, ev ? '#5f5954' : '#ad9a72') + L(`M-20 566H${SW3}M60 622H${SW3}`, '#fff', 5, `opacity="${ev ? .2 : .5}" stroke-dasharray="40 26"`);
    s += HS('gate', 'The school gate', R(60, 250, 36, 270, '#b9713e', 4) + R(300, 250, 36, 270, '#b9713e', 4) + R(44, 218, 308, 40, '#d9322e', 4) + T(198, 247, 25, '배우자!', '#fff') + L('M112 510V276M148 510V276M184 510V276M220 510V276M256 510V276M286 510V276M98 300h202M98 480h202', '#6d6a66', 6));
    s += HS('speaker', 'The loudspeaker', pole3(760, 514, 330));
    s += HS('tally', 'The volunteer board', R(1716, 430, 11, 90, '#6b4a34') + R(1858, 430, 11, 90, '#6b4a34') + R(1700, 240, 186, 196, '#6b4a34', 5) + R(1710, 250, 166, 176, '#fffaf0', 2) + T(1793, 284, 22, 'Volunteers', '#d9322e') + R(1724, 300, 138, 26, '#4fb286', 5) + T(1793, 319, 17, 'today 100%', '#fff') + T(1793, 356, 17, 'yesterday 100%', '#3a2430') + T(1793, 386, 17, 'tomorrow 100%', '#3a2430') + T(1793, 414, 13, 'please sign below', '#8c7a70'));
    s += HS('yank', 'An American', E(2010, 560, 40, 7, '#0002') + G(2010, 560, `<g transform="scale(1.24) rotate(-3)">${yank({ patch: 1 })}</g>`));
    if (!ev) {
      if (!f.lesson || f.market) s += HS('yun', 'Teacher Yun', man(1040, 562, 'yun'));
      if (!f.count) s += HS('eunbi', 'Eun-bi', man(1430, 566, 'eunbi')) + HS('chol', 'Chol', man(1530, 566, 'chol')) + HS('hana', 'Hana', man(1620, 566, 'hana')) + HS('min', 'Min-ho', man(1720, 566, 'min'));
      else s += HS('eunbi', 'Eun-bi', man(1430, 566, 'eunbi')) + HS('chol', 'Chol', E(640, 562, 60, 8, '#0002') + man(640, 562, 'chol')) + HS('hana', 'Hana', man(1640, 574, 'hana')) + HS('min', 'Min-ho', man(1900, 566, 'min'));
      s += stk('sun', 470, 256, -8, 1.15, S.land === 'sun' ? 'land' : '');
    } else {
      s += tone('#241a3c', .3) + stk('sun2', 470, 256, 8, 1.15);
      s += HS('min', 'Min-ho', R(380, 534, 220, 15, '#a07c58', 5) + R(394, 548, 13, 38, '#6b4a34') + R(572, 548, 13, 38, '#6b4a34') + man(455, 582, 'min', 1.12, 1));
    }
    return s;
  } });

// ---- classroom 3 ----
const CW3 = 1760;
addRoom('class', { w: CW3, far: 1560, enter: { school: 220 }, who: { get yun() { return 470; }, eunbi: 700, chol: 850, hana: 1000, min: 1150, ri: 1500 },
  stand: { yun: 560, eunbi: 700, chol: 850, hana: 1000, min: 1230, ri: 1420, window: 280, portraits: 1080, board: 780, speaker: 1240, chart: 1264, cstove: 340, curtain: 1470, cdoor: 200, words: 800 }, marks: { yun: [470, 306], min: [1150, 340] },
  draw: S => {
    const f = S.f, ev = S.night, day = f.lesson; let s = `<defs>${radGrad}</defs>` + R(-60, -400, CW3 + 120, 800, '#efdfb2') + R(-60, 372, CW3 + 120, 140, '#8fc0b2') + R(-60, 364, CW3 + 120, 10, '#fbf1e6') + R(-60, 508, CW3 + 120, 800, '#c49a5a') + [548, 604].map(y => L(`M-60 ${y}H${CW3 + 60}`, '#ae8446', 3)).join('') + [...Array(15)].map((_, i) => L(`M${i * 130} 512L${i * 150 - 140} 720`, '#ae8446', 3)).join('') + R(-60, 504, CW3 + 120, 8, '#96713a');
    s += HS('cdoor', 'The door', R(70, 210, 150, 300, '#fbf1e6', 5) + R(82, 222, 126, 288, '#5a8f88', 3) + R(98, 240, 94, 100, '#cfe1e6', 3) + C(194, 390, 6, '#e8c867'));
    s += HS('window', 'The window', R(262, 150, 190, 200, '#fbf6ea', 4) + `<svg x="274" y="162" width="166" height="176" viewBox="0 0 166 176">${R(0, 0, 166, 176, ev ? '#2c2850' : '#aac6d0') + hillHouse(70, 150, .75, ev)}</svg>` + L('M357 162v176', '#fbf6ea', 8));
    s += HS('portraits', 'The portraits', trio(978, 196, 60, 78, 18)) + HS('speaker', 'The loudspeaker', G(1264, 156, `<g class="spk" transform="scale(.9)">${speaker(0, 0)}</g>`));
    s += HS('board', 'The blackboard', R(600, 166, 346, 186, '#8a5c3b', 5) + R(612, 178, 322, 162, '#2f5a50', 2) + T(773, 216, 27, ev ? '나눔의 시간' : '우리의 영웅들', '#f4f1e4') + T(773, 248, 19, ev ? 'Sharing Circle' : 'Our heroes', '#f4f1e4') + T(773, 288, 16, ev ? 'Principle Five: obey, one at a time' : 'Present: 40 of 40. Remainder: 0', '#cfe0d2') + L('M650 318q50-12 90 0t90 0 70 0', '#cfe0d2', 2.500, 'opacity=".6"'));
    s += HS('chart', 'The effort chart', R(1216, 208, 96, 132, '#fffaf0', 3) + T(1264, 230, 16, '노력', '#d9322e') + [0, 1, 2, 3].map(i => R(1226 + i * 20, 240, 15, 86, ['#4fb286', '#f0a54a', '#5a9fd0', '#e98d8b'][i], 2)).join('') + L('M1222 327h84', '#3a2430', 3));
    // the stage at the end, where the leaders' childhoods happen
    s += HS('curtain', 'The stage', R(1330, 452, 380, 60, '#8a5c3b', 3) + R(1330, 446, 380, 12, '#a9764c', 3) + R(1340, 116, 360, 332, '#5d2430') + [...Array(12)].map((_, i) => P(`M${1340 + i * 30} 116h30v${326 + i % 2 * 6}q-15 9-30 0z`, i % 2 ? '#c9322e' : '#b32826')).join('') + R(1326, 100, 388, 26, '#dba83c', 4) + [...Array(9)].map((_, i) => P(`M${1332 + i * 42} 124h42q-21 30-42 0z`, '#d9322e')).join('') + C(1520, 98, 17, '#dba83c') + T(1520, 107, 22, '★', '#d9322e'));
    s += HS('cstove', 'The classroom stove', G(556, 508, R(-34, -92, 68, 82, '#6a605b', 8) + R(-20, -66, 40, 30, '#3b3233', 4) + E(0, -92, 34, 8, '#50474a') + L('M-30-96V-520', '#6a605b', 13) + R(-30, -12, 10, 12, '#4a4244') + R(20, -12, 10, 12, '#4a4244')) + stk('flame', 556, 458, 6, .5));
    // four desks at the back for the four who are always here
    const desk = (x, y, k = 1) => R(x - 54 * k, y - 38 * k, 108 * k, 14 * k, '#a96b48', 3) + R(x - 48 * k, y - 24 * k, 96 * k, 34 * k, '#8f5638', 2);
    [[770, 'pupil'], [920, 'pupil2'], [1070, 'pupil3']].forEach(([x, k], i) => { s += stk(k, x, 420, [-5, 4, -3][i], .95, f.seen ? '' : 'land') + desk(x, 498, .9); });
    s += HS('yun', 'Teacher Yun', man(470, 560, 'yun', 1.16, ev && f.hush));
    [['eunbi', 'Eun-bi', 700], ['chol', 'Chol', 850], ['hana', 'Hana', 1000], ['min', 'Min-ho', 1150]].forEach(([k, n, x]) => { s += HS(k, n, man(x, 584, k, k === 'hana' ? 1.2 : 1.12, ev)) + (ev ? '' : desk(x, 566)); });
    if (ev) s += HS('ri', 'Leader Ri', man(1500, 566, 'ri', 1.12, 1)) + tone('#ff9a3c', .13);
    return s;
  } });

// ---- the embankment ----
const BW3 = 2560;
addRoom('bank', { w: BW3, far: 2420, enter: { school: 200 }, who: { chol: 330, min: 900, hana: 1560, eunbi: 1960 }, get marks() { return { stones: [470, 380], broom: [1190, 340], scales: [1760, 330], min: [900, 380], path: [2330, 290], sun: [820, 176] }; },
  stand: { stones: 600, broom: 1110, scales: 1660, min: 1036, path: 2330, hill: 2360, speaker: 1400, sun: 820, river: 1250, tower3: 1250, eunbi: 1824, chol: 466, hana: 1424 },
  draw: S => {
    const f = S.f; let s = sky3('bs', '#8fb0c0', '#f1dcc6', BW3);
    // the city over the river
    s += [...Array(24)].map((_, i) => { const x = -50 + i * 96, h = 60 + i * 47 % 80; return R(x, 372 - h, 80, h + 20, ['#c9b3aa', '#b4c3ba', '#d2c1a6'][i % 3]) + [...Array(6)].map((_, k) => R(x + 13 + k % 3 * 21, 386 - h + (k / 3 | 0) * 30, 12, 16, '#9aa8ae')).join(''); }).join('');
    s += HS('tower3', 'The Juche Tower', G(1180, 134, `<g transform="scale(1.95)">${towerArt(0)}</g>`)) + G(1560, 162, `<g transform="scale(1.3)">${hotelArt(0, 0)}</g>`);
    s += HS('river', 'The river', R(-60, 366, BW3 + 120, 90, '#7fa6b4') + [...Array(26)].map((_, i) => L(`M${i * 104 - 20} ${386 + i % 3 * 20}h${40 + i % 4 * 12}`, '#ffffff66', 4)).join('') + E(1248, 400, 11, 24, '#e8d8c055') + E(1248, 430, 9, 6, '#ff8a5e88'));
    // the road up to the house
    s += P(`M1940 470Q2120 230 2420 212L${BW3 + 60} 204V470z`, '#8fa07f') + HS('hill', 'The house on the hill', G(2430, 224, `<g transform="scale(1.35)">${R(-50, -40, 110, 44, '#f7ecdc') + P('M-60-40l65-28 65 28z', '#c9574b') + [-40, -22, -4, 14, 32, 48].map(k => R(k - 3, -32, 7, 36, '#d9c8b1')).join('')}</g>`) + P('M2250 296q130-60 370-56v36q-220 2-370 60z', '#d8cdb8') + L('M2250 296q130-60 370-56', '#b0564c', 8));
    s += HS('path', 'The path up the hill', P('M2270 520q-60-70 0-120 60-40 34-86l22-6q36 50-14 96-54 50 40 116z', '#dcc89c'));
    // the road along the bank, then the bank
    s += R(-60, 444, BW3 + 120, 72, '#7f7d7c') + L(`M-60 480H${BW3 + 60}`, '#d8d3c4', 5, 'stroke-dasharray="44 34"') + R(-60, 436, BW3 + 120, 10, '#c9c2b2');
    s += R(-60, 512, BW3 + 120, 800, '#b9ab7c') + R(-60, 508, BW3 + 120, 9, '#9b8f66') + [...Array(20)].map((_, i) => tuft(60 + i * 131, 560 + i % 3 * 34)).join('');
    s += HS('speaker', 'The loudspeaker', pole3(1400, 514, 330));
    s += HS('stones', 'The stones', E(470, 568, 130, 14, '#0002') + G(470, 562, `<g transform="scale(1.1)">${[[-70, -4, 1], [-20, -2, 2], [32, -4, 3], [76, -2, 5], [-44, -34, 6], [6, -36, 7], [50, -34, 8], [-14, -68, 9], [26, -66, 10]].map(([x, y, n]) => G(x, y, stoneArt(n, 1.1))).join('')}</g>`)) + man(330, 566, 'chol') + (f.stones ? '' : G(570, 568, P('M-30 0q-8-44 4-58h52q12 14 4 58-30 8-60 0z', '#d9c9a4') + P('M-22-58q-8-12 4-16h36q12 4 4 16z', '#c4b084') + L('M-24-62h48', '#8a5a24', 4)));
    s += HS('broom', 'A broom', G(1190, 566, `<g transform="rotate(10) scale(1.25)">${L('M0-126V0', '#c2a05a', 7) + L('M0-90l0 1M0-55l0 1M0-22l0 1', '#94753a', 9) + P('M-8-4h16l18 42h-52z', '#cfae62') + L('M-14 34l8-32M0 36V2M14 34L6 2', '#a5853f', 2.5) + R(-10, -8, 20, 8, '#d9322e', 2)}</g>`));
    s += HS('scales', 'The iron scales', G(1760, 566, `<g transform="scale(1.2)">${E(0, 6, 120, 12, '#0002') + R(-90, -44, 180, 10, '#94673f', 3) + R(-78, -34, 9, 36, '#6b4a34') + R(70, -34, 9, 36, '#6b4a34') + R(-5, -120, 10, 78, '#4b5358', 2) + L(f.iron ? 'M-62-112L62-112' : 'M-62-126L62-100', '#4b5358', 6) + (f.iron ? L('M-62-112v40M62-112v40', '#4b5358', 2) + P('M-84-72h44q-4 14-22 14t-22-14zM40-72h44q-4 14-22 14t-22-14z', '#c9a24a') : L('M-62-126v40M62-100v40', '#4b5358', 2) + P('M-84-86h44q-4 14-22 14t-22-14zM40-60h44q-4 14-22 14t-22-14z', '#c9a24a') + R(52, -80, 20, 20, '#3b4043', 3))}</g>`)) + HS('eunbi', 'Eun-bi', man(1960, 566, 'eunbi'));
    s += HS('hana', 'Hana', man(1560, 572, 'hana', 1.16) + (f.iron ? '' : G(1560, 572, potArt(0, -42, .76)))) + HS('min', 'Min-ho', man(900, 566, 'min'));
    if (f.sunoff) s += S.spare ? stk('sun2', 820, 262, 8, 1.15, 'land') : ''; else s += stk('sun', 820, 262, f.parts ? 14 : -8, 1.15, '');
    return s;
  } });

// ---- the hill, where the wire stops ----
const HW3 = 1720;
addRoom('hill', { w: HW3, get far() { return S.f.flown ? 1320 : 900; }, enter: { bank: 420 }, who: { get min() { return S.f.flown ? 1240 : 760; } }, stand: { get min() { return S.f.flown ? 1104 : 624; }, get minw() { return 1104; }, wall: 1320, pole: 260 }, get marks() { return { min: [760, 390], wall: [1420, 210], minw: [1240, 380] }; },
  draw: S => {
    const f = S.f; let s = sky3('hs', f.flown ? '#8e93a6' : '#a5b1ba', f.flown ? '#d9b8a4' : '#dcdcd6', HW3);
    s += [[260, -40, 220], [760, 40, 280], [1240, -10, 230]].map(([x, y, w]) => E(x, y, w, 34, '#fff', 'opacity=".3"') + E(x + 70, y + 24, w * .7, 26, '#fff', 'opacity=".25"')).join('');
    s += [...Array(28)].map((_, i) => { const x = i * 46 - 40, h = 34 + i * 29 % 56; return R(x, 420 - h, 36, h + 90, ['#aa9d9f', '#9ba6a4', '#ada293'][i % 3]) + [0, 1, 2, 3].map(k => R(x + 7 + k % 2 * 14, 428 - h + (k / 2 | 0) * 15, 7, 9, '#8a919a')).join(''); }).join('') + G(520, 290, `<g transform="scale(1.3)" opacity=".8">${towerArt(0)}</g>`) + P('M-60 420q340 20 700-6 160-10 340 30v100H-60z', '#a4ad8c', 'opacity=".85"');
    s += P(`M-60 500q520-80 1100-56 300 0 ${HW3 - 980}-30V1300H-60z`, '#a9b27d') + P(`M-60 560q700-60 ${HW3 + 120}-30V1300H-60z`, '#98a46c');
    const top = x => 196 - (x - 1300) * .14; let wall = P(`M1300 556V${top(1300)}L${HW3 + 60} ${top(HW3 + 60)}V560z`, '#d8cdb8') + P(`M1286 ${top(1286)}L${HW3 + 60} ${top(HW3 + 60)}v32L1286 ${top(1286) + 32}z`, '#b0564c');
    for (let i = 0; i < 7; i++) wall += L(`M1300 ${256 + i * 44}L${HW3 + 60} ${206 + i * 51}`, '#c4b79e', 3) + L(`M${1350 + i % 2 * 50} ${252 + i * 45}v42M${1480 + i % 2 * 50} ${234 + i * 48}v44M${1610 + i % 2 * 50} ${220 + i * 50}v46`, '#c4b79e', 3);
    s += HS('wall', 'The wall', wall);
    s += HS('pole', 'The last loudspeaker', pole3(180, 540, 330) + L('M190 256q90 30 108 110 8 50-4 96', '#4b4346', 4));
    s += [...Array(17)].map((_, i) => `<g class="sway" style="animation-delay:-${i * .4}s">${tuft(40 + i * 101, 566 + i * 31 % 60, i % 2 ? '#7f8d55' : '#8a9a5c')}</g>`).join('');
    if (f.made && !f.flown) s += G(850, 530, `<g transform="rotate(-10) scale(.95)">${kiteArt(S.art)}</g>`);
    s += HS('min', 'Min-ho', man(f.flown ? 1240 : 760, 578, 'min', 1.12, f.flown && !f.talked));
    return s;
  } });
