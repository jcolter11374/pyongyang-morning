// Act five in rooms that fill the window. The apartment and the courtyard are act one's (see [shared in rooms/act1-*.js), with this
// week's stands, camera and telephone in them. The workroom is drawn here.
for (const k in Kit.Who) Who[k] ||= Kit.Who[k];
function addRoom(name, o) { const v = SC[name]; WIDE[name] = o; v.art = S => o.draw(S); Object.defineProperty(v, 'marks', { configurable: true, get: () => o.marks }); }
const man = (x, y, w, k = 1.12, m) => G(x, y, `<g transform="scale(${k})">${Who[w](m)}</g>`);
// draws something of act one's without the parts named in skip
const without = (skip, f) => { const was = HS; HS = (id, n, s) => skip.includes(id) ? '' : was(id, n, s); try { return f(); } finally { HS = was; } };
const flameLan = (x, y, k, o = {}) => lantern(x, y, k, { f: 1, ...o });

// ---- Apartment 302 ----
addRoom('apt', { w: AW, far: FAR, who: { gran: 1460, ri: 1140, spk: 1290 }, enter: { yard: 214 }, stand: { ...STAND, umb: 300, gift: 930, kite: 860, chart: FAR, ri: 1040 }, marks: { ...wideMarks, umb: [276, 290], gift: [1010, 460], kite: [900, 440], chart: [1484, 190], ri: [1140, 290] },
  draw: S => {
    const eve = S.time === 'eve', f = S.f;
    let s = wideApt({ act: 5, day: 1, date: S.day === 7 ? '10' : '9', week: S.day === 7 ? '토' : '금', night: eve, dark: false, temp: eve ? 6 : 9, f: { portraits: 1, cert: 1, tea: 1, deg: 1, kettle: 1, ri1: S.riIn } });
    s += HS('chart', 'The chart of approved smiles', G(1484, 246, L('M0-46l-22 22M0-46l22 22', '#8a5c3b', 3) + R(-46, -26, 92, 104, '#0002', 3, 'transform="translate(4 5)"') + R(-46, -26, 92, 104, '#fffaf0', 3) + R(-46, -26, 92, 20, '#d9322e', 3) + T(0, -11, 13, '웃음표', '#fff') + [0, 1, 2, 3].map(i => G(i % 2 * 42 - 21, (i / 2 | 0) * 38 + 14, C(0, 0, 16, '#ffd34d') + `<g transform="scale(.82)">${face(-3, 17, { c: 4 + i * 2, k: 4, e: 2 })}</g>`)).join('')));
    s += HS('umb', 'Your umbrella', G(276, 484, L('M0-6V-128q0-18 14-18', '#4a3a3a', 6) + P(f.hid ? 'M-21-116h42l-13 110h-16z' : 'M-12-116h24l-8 110h-8z', '#3c4c7c') + L(f.hid ? 'M-18-70h36' : 'M-9-70h18', '#26324d', 4)));
    if (eve || S.day === 7) s += L('M600 74q340 60 680 0', '#6d4a2e', 3) + [...Array(8)].map((_, i) => { const u = (i + .5) / 8; return flameLan(600 + 680 * u, 74 + 120 * u * (1 - u) + 34, .52, { c: i % 2 ? '#d9322e' : '#e0813c' }); }).join('');
    if (f.kiteOut) s += HS('kite', 'A kite', kiteS(890, 566, .95, 76));
    if (S.day === 6 && !eve && S.step !== 'ri1') s += HS('gift', 'The gift box', giftbox(1010, 590, 1.35, f.kiteOut || f.hid));
    return s;
  } });

// ---- the workroom under the courtyard ----
const SW5 = 1900;
addRoom('shop', { w: SW5, far: 1780, who: { jin: 1080, min: 1400, spk: 800 }, enter: { yard: 220 }, stand: { up: 170, hatch: 470, board: 760, spk: 800, jin: 960, min: 1520, table: 1240, shelf: 1720 }, marks: { up: [150, 130], hatch: [470, 96], jin: [1080, 214], min: [1400, 300], board: [720, 110] },
  draw: S => {
    const f = S.f, d7 = S.day === 7, n = f.counted ? 40 : f.made ? 24 : f.first ? 1 : 0;
    let s = `<defs>${radGrad}<linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d9e6e0"/><stop offset="1" stop-color="#b8cfc8"/></linearGradient></defs>` + R(-60, -400, SW5 + 120, 890, '#ab98a6') + [...Array(18 * 21)].map((_, i) => { const r = i / 21 | 0, c = i % 21; return R(c * 96 - 60 - r % 2 * 48, 430 - r * 48, 92, 44, (i * 7 + r) % 5 ? '#c2b1bd' : '#b9a7b4', 3); }).join('');
    s += R(-60, 474, SW5 + 120, 800, '#8d7a72') + R(-60, 470, SW5 + 120, 10, '#6f5e58') + [548, 606].map(y => L(`M-60 ${y}H${SW5 + 60}`, '#7f6d65', 2)).join('') + [...Array(16)].map((_, i) => L(`M${i * 160 - 200} 700L${i * 130 - 20} 482`, '#7f6d65', 2)).join('');
    s += L(`M-60 44H${SW5 + 60}M-60 72H1540q26 0 26 26v376`, '#8a7480', 17) + L(`M-60 39H${SW5 + 60}`, '#a08a96', 4) + [280, 640, 1000, 1400, 1760].map(x => R(x, 32, 16, 26, '#75616c', 2)).join('');
    s += HS('up', 'Stairs to the courtyard', R(50, 168, 200, 310, '#5c4852', 5) + [0, 1, 2, 3, 4, 5, 6].map(i => R(62 + i * 8, 434 - i * 38, 176 - i * 8, 38, i % 2 ? '#a08c7c' : '#b39e8c') + R(62 + i * 8, 434 - i * 38, 176 - i * 8, 6, '#d0bda9')).join('') + R(76, 128, 148, 32, '#fffaf0', 4) + T(150, 151, 19, 'to the yard', '#3a2430'));
    s += HS('hatch', 'The counting window', R(330, 122, 280, 150, '#fbf1e6', 5) + R(344, 136, 252, 122, 'url(#bl)') + P('M344 226h252v32H344z', '#a99f90') + G(420, 226, L('M-11 0v-60M11 0v-60', '#4d5a66', 15) + P('M-28-90h56l4 34h-64z', '#4d5a66') + R(-27, -4, 25, 11, '#2b2a2e', 3) + R(2, -4, 25, 11, '#2b2a2e', 3)) + L('M470 136v122', '#fbf1e6', 8) + R(370, 276, 200, 30, '#fffaf0', 3) + T(470, 297, 18, 'counting window', '#3a2430'));
    s += HS('board', 'The quota board', R(630, 142, 180, 160, '#6d4a2e', 5) + R(640, 152, 160, 140, '#38564e', 2) + T(720, 180, 18, 'Lanterns made', '#e9f2ec') + T(720, 236, 50, n, '#ffe58a') + T(720, 272, 19, `quota ${f.counted ? 41 : f.made ? 40 : 12}`, '#e9f2ec'));
    s += HS('spk', 'The loudspeaker', G(880, 230, `<g transform="scale(1.1)" class="spk">${speaker(0, 0)}</g>`));
    s += R(1600, 212, 260, 13, '#8a5c3b', 3) + R(1600, 352, 260, 13, '#8a5c3b', 3) + HS('shelf', 'The shelves', R(1606, 110, 248, 246, '#0001', 4) + [...Array(Math.min(12, Math.ceil(n / 2)))].map((_, i) => flameLan(1626 + i % 6 * 42, i < 6 ? 178 : 318, .62, { c: ['#d9322e', '#e0813c', '#c8484a'][i % 3] })).join('') + (n ? '' : R(1636, 256, 190, 56, '#fffaf0', 3) + T(1731, 290, 17, 'reserved for lanterns', '#6d4a2e')));
    s += E(1240, 592, 330, 16, '#0002') + HS('jin', 'Comrade Jin', man(1080, 556, 'jin', 1.12, d7 && !f.remJin ? 1 : 0)) + HS('min', 'Min-ho', man(1400, 556, 'min', 1.12, d7 ? 1 : 0));
    s += R(960, 512, 20, 74, '#5f3a26', 3) + R(1500, 512, 20, 74, '#5f3a26', 3) + HS('table', 'The work table', R(930, 494, 620, 26, '#8f5638', 7) + R(930, 494, 620, 9, '#a96b48', 4) + (d7 ? R(1190, 476, 60, 18, '#fffaf0', 2) + R(1320, 478, 56, 16, '#fffaf0', 2) + flameLan(1240, 440, .7) : G(1200, 494, R(-52, -12, 104, 12, '#d9322e', 1) + R(-46, -20, 98, 9, '#e85a50', 1) + R(-50, -27, 98, 8, '#d9322e', 1)) + G(1300, 494, R(-20, -34, 40, 34, '#e9dfd2', 5) + T(0, -11, 15, '풀', '#3a2430') + L('M12-30l22-26', '#8a5c3b', 6))));
    return s;
  } });

// ---- the courtyard, with the stands in it ----
const SX = 710, SK = 1.12, SY = 562, sx = x => SX + (x - 272) * SK, sy = y => SY - (568 - y) * SK, onStands = s => `<g transform="translate(${SX - 272 * SK} ${SY - 568 * SK}) scale(${SK})">${s}</g>`;
const sat = () => S.scene === 'yard' && S.seated && !S.dark, col5 = i => sx(COL[i]);
const camArt = on => S.day === 7 ? realcam(0, 0, 1.12, on) : boxcam(0, 0, 1.12);
const wideYard5 = S => {
  const f = S.f, t = S.time, dark = S.dark, night = t === 'eve' || t === 'late', skip = ['banner', 'gate', 'pump', ...(dark ? ['tree', 'poster'] : [])], d6 = S.step;
  const people = () => {
    let q = HS('pump', 'The water pump', pumpArt()) + HS('banner', 'The banner', R(388, 196, 300, 62, '#0002', 4, 'transform="translate(4 5)"') + R(388, 196, 300, 62, '#d9322e', 4) + T(538, 227, 25, '자연스럽게 웃자', '#fff') + T(538, 247, 15, 'Let’s smile naturally', '#ffe08a'));
    q += HS('cellar', 'Steps down to the workroom', R(318, 520, 132, 58, '#4b3c46', 5) + [0, 1, 2, 3].map(i => R(328 + i * 8, 526 + i * 12, 112 - i * 16, 10, '#8f7f77')).join('') + L('M318 520v-50h132v50', '#40706a', 6) + R(338, 420, 92, 30, '#fffaf0', 3) + T(384, 441, 17, 'workroom', '#3a2430'));
    q += HS('tel', 'The telephone', G(340, 352, `<g transform="scale(1.35)">${phone(0, 0, S.ring)}</g>`));
    if (S.day === 7 || f.seated) q += L('M330 60Q900 190 1500 60', '#6d4a2e', 3) + L('M1500 60V560', '#6f5240', 10) + [...Array(11)].map((_, i) => { const u = (i + .5) / 11; return lantern(330 + 1170 * u, 60 + 260 * u * (1 - u) + 36, .62, { f: !dark, on: night && !dark, c: i % 2 ? '#d9322e' : '#e0813c' }); }).join('');
    // the stands, and whoever has been put in them
    if (dark) q += onStands(stands({ hs: 1, mood: 1, skip: ['ri', 'jin', 'min', 'bora'] }).replace(/<g[^>]*data-h="seat_[^>]*>/g, '<g>')) + man(1370, 584, 'jin', 1.12, 1) + man(560, 590, 'ri', 1.12, 1) + man(2010, 586, 'min', 1.12, 1);
    else if (S.seated) q += onStands(stands({ hs: 1, lan: S.day === 7, mood: 0, moods: { ri: 1, min: f.chosen ? { c: 9, k: 8, e: 1 } : 1 }, skip: S.skip || (S.sitting ? [] : ['bora']) }));
    else {
      q += onStands(stands({ skip: ['oh', 'mrs', 'ri', 'jin', 'gran', 'flowers', 'min', 'bora'] }));
      if (d6 === 'smiles') q += HS('gran', 'Grandma Sun-hee', man(840, 584, 'gran', 1, f.smGran ? { c: 7, k: 6, e: 2 } : 1)) + HS('jin', 'Comrade Jin', man(1010, 584, 'jin', 1.08, f.smJin ? { c: 9, k: 4, e: 1 } : 1)) + HS('min', 'Min-ho', man(1180, 586, 'min', 1.12, f.smMin ? { c: 5.5, k: 5, e: 2 } : 1));
      else q += HS('nabi', 'Nabi the cat', G(880, 578, `<g transform="scale(1.15)">${Who.nabi()}</g>`));
      q += HS('ohs', 'The Oh family', man(1700, 582, 'oh', 1.1) + man(1800, 586, 'mrs', 1.1)) + HS('ri', 'Leader Ri', man(1340, 584, 'ri', 1.12, 1));
      if (f.grin) q += G(1340, 584 - 159 * 1.12, `<g transform="scale(.62)">${StkArt.grin}</g>`);
    }
    if (S.armband) q += R(620, 552, 34, 18, '#d9322e', 3);
    return q + HS('cam', S.day === 7 ? 'The camera' : 'The rehearsal camera', G(1470, 592, camArt(!dark)));
  };
  let s = without(skip, () => wideYard({ ...S, day: 1, night, dark, date: 0, f: {}, later: people }));
  if (dark) s = s.replace(`opacity="0.8" pointer-events`, `opacity=".62" pointer-events`).replace(`opacity=".8" pointer-events`, `opacity=".62" pointer-events`) + `<g pointer-events="none">${[...Array(Math.min(70, (S.stars || 0) * 12))].map((_, i) => C(1345 + (i * 183.7) % 880, -20 + (i * 47.3) % 330, i % 5 ? 1.7 : 2.8, '#fff', `opacity="${.5 + i % 3 * .2}"`)).join('')}${P('M2090 250L700 700h1500l40-440z', '#ffd977', 'opacity=".06"')}</g>`
    + HS('jin', 'Comrade Jin', R(1310, 380, 120, 210, '#fff0')) + HS('ri', 'Leader Ri', R(500, 370, 120, 224, '#fff0')) + HS('min', 'Min-ho', R(1955, 400, 110, 190, '#fff0')) + HS('page', 'The form, on your seat', G(col5(3), sy(388), `<g transform="rotate(-6)">${R(-30, -40, 60, 46, '#0000') + R(-24, -30, 48, 34, '#e9e4d8', 2) + L('M-16-20h32M-16-12h32M-16-4h20', '#8b86a0', 3)}</g>`));
  if (S.seated && !dark && S.day === 7 && !f.noRi) s += stk('grin', col5(2), sy(556 - 159 * .86), -4, .56, S.land === 'grin' ? 'land' : '');
  if (f.chosen && S.seated) s += G(col5(2), sy(424), `<g pointer-events="none" transform="scale(.96)">${L('M-22-88L20-40', '#ffd34d', 12) + T(-1, -58, 11, '★', '#d9322e')}</g>`);
  if (f.minGone && S.seated) s += stk('boy', col5(2), sy(300), -4, .9, S.land === 'boy' ? 'land' : '');
  if (f.boraGone && S.seated) s += stk('girl', col5(3), sy(300), 5, .9, S.land === 'girl' ? 'land' : '');
  return s;
};
addRoom('yard', { w: YW, far: 2100, draw: S => wideYard5(S), enter: { apt: 203, shop: 480 },
  who: { get gran() { return S.dark || S.seated ? col5(0) : 840; }, get jin() { return S.dark ? 1370 : S.seated ? col5(3) : 1010; }, get min() { return S.dark ? 2010 : S.seated ? col5(2) : 1180; }, get ri() { return S.dark ? 560 : S.seated ? col5(2) : 1340; }, get oh() { return S.seated ? col5(0) : 1700; }, get mrs() { return S.seated ? col5(1) : 1800; }, tel: 340, cam: 1470 },
  stand: { home: 203, cellar: 500, tel: 420, banner: 600, pump: 676, sights: 1660, hill: 2060, tree: 1660, poster: 1880, ohs: 1610, nabi: 960, flowers: 670, seat_bora: 1360, bora: 1360, seat_min: 1360, page: 1200, get cam() { return S.day === 7 ? 1370 : 1370; },
    get gran() { return S.dark || S.seated ? 670 : 760; }, get jin() { return S.dark ? 1280 : S.seated ? 1360 : 1095; }, get min() { return S.dark ? 1920 : S.seated ? 1360 : 1262; }, get ri() { return S.dark ? 660 : S.seated ? 1360 : 1420; }, get oh() { return S.seated ? 670 : 1610; }, get mrs() { return S.seated ? 670 : 1610; } },
  marks: { home: [203, 172], cellar: [384, 392], page: [col5(3), 270], cam: [1470, 340], get ri() { return S.seated ? [col5(2), 240] : [1340, 292]; }, gran: [840, 340], jin: [1010, 268], min: [1180, 360], tel: [340, 280] } });
