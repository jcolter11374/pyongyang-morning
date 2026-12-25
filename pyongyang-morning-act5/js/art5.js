// Scenes and props for act five: the workroom in the basement, the stands in the courtyard, the camera.
const lantern = (x, y, s = 1, o = {}) => { const c = o.c || '#d9322e'; return `<g transform="translate(${x} ${y}) scale(${s})">` + (o.on ? C(0, 0, 60, '#ffd977', 'opacity=".28"') : '')
  + L('M0-44v-16', '#6d4a2e', 3) + P('M-24-32q-16 32 0 64h48q16-32 0-64z', c) + P('M4-32h20q16 32 0 64H4q10-32 0-64z', '#00000022') + L('M-12-32q-7 32 0 64M12-32q7 32 0 64M0-32v64', '#00000026', 2)
  + (o.half ? P('M-32 2h64q0 14-8 30h-48q-8-16-8-30z', '#3c6a96') : '') + R(-26, -40, 52, 9, '#e8c867', 2) + R(-26, 31, 52, 8, '#e8c867', 2) + L('M0 39v12', '#e8c867', 3) + L('M-5 51v14M0 51v18M5 51v14', o.rib || '#e8c867', 3)
  + (o.rib ? P('M0-36l-15-9v18zM0-36l15-9v18z', o.rib) + C(0, -36, 4, '#fff8') : '') + (o.star ? P('M0-14l4 10h11l-9 7 4 11-10-7-10 7 4-11-9-7h11z', '#ffe58a') : '') + (o.dot ? [-12, 0, 12].map(a => C(a, a % 24 ? 8 : -8, 5, '#ffe58a')).join('') : '')
  + (o.f ? `<g transform="scale(.34) translate(0 6)"><g class="ol">${StkArt.flame}</g>${StkArt.flame}</g>` : '') + '</g>'; };
const kiteS = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path fill-rule="evenodd" d="M-45-58h90v116h-90zM0-17a17 17 0 1 0 .01 0z" fill="#f9f4e6" stroke="#d8cdb6" stroke-width="2"/>${[-46, -36, 26, 36, 46].map(v => L(`M-44 ${v}h88`, '#9dbbd6', 1.2)).join('')}${P('M20-59h26v24l-25-2z', '#d9322e')}${L('M-43-56L-12-16M12 16L43 56M43-56L12-16M-12 16L-43 56', '#b08a4a', 3) + L('M-45-57h90', '#b08a4a', 4)}</g>`;

const boxcam = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + E(0, 0, 52, 8, '#0002') + L('M0-92L-40-2M0-92L40-2M0-92V-4', '#8a6a48', 7) + R(-42, -154, 84, 62, '#c99b62', 3) + L('M-42-134h84M0-154v20', '#a87a45', 2) + C(-6, -112, 17, '#3a2a24') + C(-6, -112, 10, '#5a463c') + L('M-14-120l5 5', '#fff', 3) + C(29, -145, 5, '#d9322e') + T(25, -100, 10, '렌즈', '#6b4a2c') + '</g>';
const realcam = (x, y, s = 1, on = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + E(0, 0, 58, 8, '#0003') + L('M0-96L-44-2M0-96L44-2M0-96V-4', '#22242a', 7) + R(-16, -106, 32, 14, '#34373f', 3) + R(-50, -172, 92, 66, '#2a2d34', 7) + R(-50, -172, 92, 16, '#3b3f48', 7) + R(-76, -156, 30, 34, '#1b1d22', 4) + C(-76, -139, 19, '#111318') + C(-76, -139, 13, '#28405a') + C(-81, -144, 4, '#9cc3e0') + R(40, -160, 22, 20, '#1b1d22', 4) + C(-18, -190, 20, '#34373f') + C(22, -190, 20, '#34373f') + C(-18, -190, 6, '#17191d') + C(22, -190, 6, '#17191d') + C(30, -163, 6, on ? '#ff3b30' : '#4a2522') + (on ? C(30, -163, 15, '#ff3b30', 'opacity=".3" class="tally"') : '') + '</g>';
const phone = (x, y, ring) => G(x, y, R(-20, -30, 40, 60, '#4b3a34', 5) + R(-15, -8, 30, 32, '#6a544b', 3) + C(0, 8, 11, '#e9dfd2') + C(0, 8, 4, '#4b3a34') + `<g ${ring ? 'class="ring"' : ''}>${L('M-16-20h32', '#1f1a1a', 9) + R(-24, -24, 12, 15, '#1f1a1a', 4) + R(12, -24, 12, 15, '#1f1a1a', 4)}</g>`);
const giftbox = (x, y, s = 1, open) => `<g transform="translate(${x} ${y}) scale(${s})">` + E(0, 2, 48, 8, '#0002') + R(-40, -44, 80, 44, '#c8484a', 4) + R(-7, -44, 14, 44, '#e8c867') + (open ? `<g transform="rotate(-24 -40 -44)">${R(-44, -58, 88, 14, '#d9595a', 3)}</g>` : R(-44, -56, 88, 15, '#d9595a', 3) + R(-7, -56, 14, 15, '#f0d67e') + P('M0-56q-24-22-26-4 2 8 26 4 24 4 26-4-2-18-26 4z', '#f0d67e')) + '</g>';

Object.assign(StkArt, {
  grin: E(0, 0, 40, 24, '#ffd0b5') + P('M-30-10q30 8 60 0-4 28-30 28T-30-10z', '#c8322f') + P('M-26-8q26 7 52 0l-3 9q-23 6-46 0z', '#fff') + E(-34, -8, 6, 4, '#ff8a80') + E(34, -8, 6, 4, '#ff8a80'),
  boy: P('M-44 86q0-46 44-46t44 46z', '#42b9f5') + E(0, 0, 44, 44, '#ffd9b8') + P('M-46-6q0-44 46-44t46 44q-14-16-24-12-10 6-22 0-16-6-22 0-12-2-24 12z', '#4a3530') + smile(0, 6, 1.4) + P('M-14 50l14 12 14-12z', '#fff'),
  girl: P('M-44 86q0-46 44-46t44 46z', '#ff6f91') + C(-44, 22, 14, '#4a3530') + C(44, 22, 14, '#4a3530') + E(0, 0, 44, 44, '#ffd9b8') + P('M-46-4q0-46 46-46t46 46q-16-4-24-20-22 20-68 20z', '#4a3530') + smile(0, 6, 1.4) + P('M-14 50l14 12 14-12z', '#ffd34d'),
  star: P('M0-56l15 36 39 3-30 25 10 38L0 25l-34 21 10-38-30-25 39-3z', '#ffd34d') + smile(0, -4, 1)
});

// ---- apartment, from act one, with this week's additions ----
function apt5(S) {
  const eve = S.time === 'eve';
  let s = aptScene({ night: eve, dark: false, day: 1, temp: eve ? 6 : 9, f: { portraits: 1, cert: 1 } });
  s += HS('chart', 'Chart of approved smiles', G(446, 372, R(-22, -28, 44, 48, '#fffaf0', 2, 'stroke="#c9a89c" stroke-width="2"') + [0, 1, 2, 3].map(i => G(i % 2 * 18 - 9, (i / 2 | 0) * 20 - 14, `<g transform="scale(.4)">${C(0, 0, 18, '#ffd34d') + face(-3, 17, { c: 4 + i * 2, k: 4, e: 2 })}</g>`)).join('')));
  if (eve || S.day === 7) s += [0, 1, 2, 3, 4].map(i => lantern(172 + i * 50, 122 + (i % 2) * 8, .36, { f: 1 })).join('') + L('M154 100q120 14 244 0', '#6d4a2e', 2);
  s += HS('umb', 'Your umbrella', G(152, 430, L('M0-6V-96q0-14 10-14', '#4a3a3a', 5) + P(S.f.hid ? 'M-15-88h30l-10 84h-10z' : 'M-9-88h18l-7 84h-4z', '#3c4c7c')));
  if (S.f.kiteOut) s += HS('kite', 'Kite', kiteS(330, 500, .8, 16));
  if (S.day === 6 && !eve) s += HS('gift', 'Gift box', giftbox(330, 556, 1, S.f.kiteOut || S.f.hid));
  if (S.riIn) s += HS('ri', 'Leader Ri', G(230, 540, Who.ri(1)));
  return s;
}

// ---- the workroom ----
function shop5(S) {
  const f = S.f, d7 = S.day === 7, n = f.counted ? 40 : f.made ? 24 : 0;
  let s = `<defs><linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d9e6e0"/><stop offset="1" stop-color="#b8cfc8"/></linearGradient></defs>`;
  s += R(0, 0, 1000, 430, '#b9a7b4') + [...Array(9)].map((_, i) => [...Array(12)].map((_, j) => R(j * 88 - (i % 2) * 44, i * 48, 84, 44, i % 3 ? '#c2b1bd' : '#bdabb8', 3)).join('')).join('') + R(0, 426, 1000, 174, '#8d7a72') + R(0, 426, 1000, 9, '#6f5e58') + [...Array(7)].map((_, i) => L(`M${i * 180 - 60} 600L${i * 160 + 10} 436`, '#7f6d65', 2)).join('');
  s += L('M0 40h1000M0 62h640q20 0 20 20v346', '#8a7480', 13) + L('M0 36h1000', '#a08a96', 3) + [180, 420, 830].map(x => R(x, 30, 12, 20, '#75616c', 2)).join('');
  // stairs and the high window onto the yard
  s += HS('up', 'Stairs to the courtyard', R(20, 150, 126, 280, '#6b5560', 4) + [0, 1, 2, 3, 4, 5].map(i => R(30 + i * 6, 390 - i * 38, 110 - i * 6, 38, i % 2 ? '#a08c7c' : '#b39e8c')).join('') + T(84, 142, 17, 'to the yard', '#3a2430'));
  s += HS('hatch', 'The counting window', R(196, 96, 214, 116, '#fbf1e6', 4) + R(206, 106, 194, 96, 'url(#bl)') + (n < 40 && f.made ? '' : '') + P('M206 176h194v26H206z', '#a99f90') + L('M303 106v96', '#fbf1e6', 6) + G(250, 176, L('M-8 0v-34M8 0v-34', '#4d5a66', 10) + R(-18, -4, 18, 8, '#2b2a2e', 3) + R(2, -4, 18, 8, '#2b2a2e', 3)) + T(303, 90, 15, '셈 창문 · counting window', '#3a2430'));
  // shelves of finished lanterns
  s += R(700, 172, 280, 10, '#8a5c3b', 3) + R(700, 292, 280, 10, '#8a5c3b', 3) + HS('shelf', 'Shelf', R(706, 96, 268, 196, '#0001', 4) + [...Array(Math.min(12, n / 2))].map((_, i) => lantern(728 + i % 6 * 45, (i < 6 ? 146 : 266), .5, { f: 1, c: ['#d9322e', '#e0813c', '#c8484a'][i % 3] })).join('') + (n ? '' : T(840, 245, 17, 'reserved for lanterns', '#6d4a2e')));
  s += HS('board', 'Quota board', R(470, 88, 176, 116, '#6d4a2e', 4) + R(478, 96, 160, 100, '#38564e', 2) + T(558, 122, 17, 'Lanterns made', '#e9f2ec') + T(558, 162, 38, n || 0, '#ffe58a') + T(558, 186, 15, `quota ${f.counted ? 41 : f.made ? 40 : 12}`, '#e9f2ec'));
  s += HS('spk', 'Loudspeaker', speaker(300, 268));
  // people behind the table
  if (!f.minGone) s += HS('min', 'Min-ho', G(790, 508, Who.min(d7 ? 1 : 0)));
  s += HS('jin', 'Comrade Jin', G(560, 506, Who.jin(d7 && !f.remJin ? 1 : 0)));
  s += E(620, 556, 330, 16, '#0002') + R(360, 470, 16, 84, '#5f3a26', 3) + R(868, 470, 16, 84, '#5f3a26', 3) + HS('table', 'Work table', R(336, 452, 570, 24, '#8f5638', 6) + R(336, 452, 570, 8, '#a96b48', 4) + G(420, 452, R(-44, -10, 88, 10, '#d9322e', 1) + R(-40, -16, 82, 7, '#e85a50', 1)) + G(696, 452, R(-26, -26, 30, 26, '#e9dfd2', 4) + T(-11, -8, 11, '풀', '#3a2430') + L('M10-2l24-10', '#8a5c3b', 5)));
  if (d7) s += lantern(850, 412, .62, { c: '#d9322e' });
  return s;
}

// ---- the stands ----
const COL = [350, 470, 590, 710], PLAN = { F: ['oh', 'mrs', 'ri', 'jin'], B: ['gran', 'flowers', 'min', 'bora'] };
const flowers = (nabi) => R(-40, -54, 80, 46, '#b9713e', 5) + [-26, 0, 26].map((x, i) => L(`M${x}-52v-16`, '#43a35b', 5) + [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${-88}" rx="7" ry="11" fill="${['#ff6f91', '#ff5a4f', '#c86bff'][i]}" transform="rotate(${a} ${x} -76)"/>`).join('') + C(x, -76, 7, '#ffd34d')).join('') + (nabi ? G(0, -62, `<g transform="scale(.8)">${Who.nabi()}</g>`) : '');
const LAB = { gran: 'Grandma Sun-hee', jin: 'Comrade Jin', ri: 'Leader Ri', min: 'Min-ho', oh: 'Mr. Oh', mrs: 'Mrs. Oh', flowers: 'The reserved seat', bora: 'Your seat' };
// o: { mood, up (lanterns raised), hs (clickable), skip: [], swap: {} }
function stands(o = {}) {
  const m = o.mood ?? 0, one = (w, x, y, i) => {
    if ((o.skip || []).includes(w)) return R(x - 26, y - 70, 52, 66, '#a5432f', 5) + R(x - 26, y - 70, 52, 12, '#c25a43', 5) + (o.hs ? HS('seat_' + w, LAB[w], R(x - 34, y - 130, 68, 126, '#fff0', 4)) : '');
    const art = w === 'flowers' ? flowers(1) : Who[w](o.moods && w in o.moods ? o.moods[w] : m), lan = o.lan && w !== 'flowers' ? lantern(w === 'jin' ? 54 : 44, o.up ? -190 : -46, .5, { f: !o.dark, c: o.dark ? '#a5432f' : '#d9322e' }) : '';
    const g = G(x, y, `<g ${o.bob ? `class="hop" style="animation-delay:${i * .07}s"` : ''} transform="scale(.86)">${art + lan}</g>`); return o.hs ? HS(w, LAB[w], g) : g; };
  return R(286, 300, 490, 110, '#8f2a27', 6) + PLAN.B.map((w, i) => one(w, COL[i], 424, i)).join('')
    + R(280, 402, 502, 60, '#d9322e', 4) + [...Array(12)].map((_, i) => P(`M${284 + i * 41.5} 402h41l-20 20z`, '#ffe58a')).join('')
    + PLAN.F.map((w, i) => one(w, COL[i], 556, i + 4)).join('') + R(272, 534, 518, 34, '#c8322f', 4) + [...Array(12)].map((_, i) => P(`M${276 + i * 43} 534h42l-21 18z`, '#ffe58a')).join('');
}

function yard5(S) {
  const f = S.f, t = S.time, dark = S.dark, night = t === 'eve' || t === 'late', seated = S.seated;
  const sky = dark ? ['#0b0c1e', '#191a33'] : night ? ['#1d1c3c', '#4a3560'] : ['#9fbfd0', '#f1dcce'];
  let s = `<defs><linearGradient id="ys" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><radialGradient id="hg"><stop stop-color="#ffd977" stop-opacity=".75"/><stop offset="1" stop-color="#ffd977" stop-opacity="0"/></radialGradient></defs>` + R(0, 0, 1000, 430, 'url(#ys)');
  const hill = only => HS('hill', 'The house on the hill', G(694, 34, '<g transform="scale(1.3)">' + (night ? C(140, 88, dark ? 120 : 62, 'url(#hg)') : '') + (only ? '' : P('M-20 190q120-110 310-86v220H-20z', dark ? '#101127' : night ? '#2a2748' : '#9db0a4')) + G(140, 92, R(-34, -14, 68, 34, night ? '#ffe9ae' : '#f7ecdc') + P('M-40-14L0-34 40-14z', night ? '#f3c65c' : '#c9574b') + [-24, -8, 8, 24].map(x => R(x - 3, -10, 6, 28, night ? '#ffc83d' : '#d9c8b1')).join('')) + '</g>'));
  s += hill();
  const wall = night ? '#7a5468' : '#eab0a7';
  s += R(0, 0, 600, 430, wall) + R(600, 0, 14, 430, night ? '#5c3f52' : '#b98079') + [...Array(4)].map((_, i) => R(0, 96 + i * 100, 614, 7, '#fbf1e6', 0, `opacity="${night ? .3 : .8}"`)).join('');
  for (let i = 0; i < 15; i++) { const x = 176 + i % 5 * 84, y = 12 + (i / 5 | 0) * 98; s += R(x, y, 56, 66, night ? '#a98a96' : '#fbf1e6', 3) + R(x + 5, y + 5, 46, 56, night ? (dark ? '#14142a' : '#ffd98a') : '#8fa5ad') + L(`M${x + 28} ${y + 5}v56`, night ? '#a98a96' : '#fbf1e6', 4); }
  s += HS('home', 'Door home', R(30, 190, 118, 240, night ? '#a98a96' : '#fbf1e6', 4) + R(40, 200, 98, 230, night ? '#33575a' : '#5a8f88', 3) + L('M89 200v230', '#2f504c', 4) + C(80, 320, 4, '#e8c867') + C(98, 320, 4, '#e8c867') + P('M14 190h150l-12-22H26z', '#b0564c') + T(89, 160, 22, '14', '#fff8ee'));
  s += P('M0 424h1000v176H0z', night ? '#5d5262' : '#c3b8a6') + R(0, 420, 1000, 9, night ? '#4c4252' : '#a3988a') + L('M0 500h1000M180 428l-60 172M480 428v172M800 428l70 172', night ? '#51475a' : '#ada294', 2);
  s += HS('cellar', 'Steps down to the workroom', R(166, 442, 92, 44, '#5a4a52', 4) + [0, 1, 2].map(i => R(174 + i * 8, 448 + i * 11, 76 - i * 16, 9, '#8f7f77')).join('') + L('M166 442v-34h92v34', '#40706a', 5));
  s += HS('tel', 'Telephone', phone(218, 352, S.ring));
  // strings of lanterns
  if (S.day === 7 || f.seated) s += L('M150 120Q420 250 800 132', '#6d4a2e', 3) + [...Array(8)].map((_, i) => { const u = (i + .7) / 8.4, x = 150 * (1 - u) ** 2 + 840 * u * (1 - u) + 800 * u * u, y = 120 * (1 - u) ** 2 + 500 * u * (1 - u) + 132 * u * u; return lantern(x, y + 30, .5, { f: !dark, on: night && !dark, c: i % 2 ? '#d9322e' : '#e0813c' }); }).join('') + L('M800 120v320', '#6f5240', 9);
  s += HS('banner', 'Banner', R(300, 258, 0, 0, '#fff0') + R(306, 268, 0, 0, '#fff0') + G(446, 285, R(-126, -22, 252, 40, '#d9322e', 3) + T(0, 6, 22, '자연스럽게 웃자', '#fff')));
  if (seated) s += stands({ hs: 1, lan: S.day === 7, dark, mood: dark ? 1 : 0, moods: { ri: 1, min: S.f.chosen ? { c: 9, k: 8, e: 1 } : 1 }, skip: S.skip || (S.sitting ? [] : ['bora']) });
  else {
    s += stands({ skip: ['oh', 'mrs', 'ri', 'jin', 'gran', 'flowers', 'min', 'bora'] });
    s += HS('ohs', 'The Oh family', G(850, 500, `<g transform="scale(.8)">${G(-40, 0, Who.oh()) + G(40, 6, Who.mrs())}</g>`));
    if (S.step === 'smiles') s += HS('gran', 'Grandma Sun-hee', G(340, 566, `<g transform="scale(.9)">${Who.gran(f.smGran ? { c: 7, k: 6, e: 2 } : 1)}</g>`)) + HS('jin', 'Comrade Jin', G(506, 566, `<g transform="scale(.9)">${Who.jin(f.smJin ? { c: 9, k: 4, e: 1 } : 1)}</g>`)) + HS('min', 'Min-ho', G(642, 568, Who.min(f.smMin ? { c: 5.5, k: 5, e: 2 } : 1)));
    else s += HS('nabi', 'Nabi the cat', G(420, 566, Who.nabi()));
    s += HS('ri', 'Leader Ri', G(752, 572, `<g transform="scale(.95)">${Who.ri(1)}</g>`));
  }
  s += S.day === 7 ? HS('cam', 'The camera', realcam(920, 584, .95, !dark)) : HS('cam', 'The rehearsal camera', boxcam(920, 584, .95));
  if (S.armband) s += HS('armband', 'An armband on the chair', G(226, 520, R(-14, -8, 28, 16, '#d9322e', 3)));
  if (dark) s += R(0, 0, 1000, 600, '#080818', 0, 'opacity=".5" pointer-events="none"') + `<g>${hill(1)}</g><g pointer-events="none">${[...Array(Math.min(46, (S.stars || 0) * 8))].map((_, i) => C(620 + (i * 83.7) % 372, 8 + (i * 37.3) % (i % 3 ? 70 : 104), i % 5 ? 1.5 : 2.6, '#fff', `opacity="${.5 + i % 3 * .2}"`)).join('')}${P('M836 172L250 600h640l-20-428z', '#ffd977', 'opacity=".07"')}</g>`;
  if (seated && !dark && S.day === 7 && !S.f.noRi) s += stk('grin', COL[2], 556 - 159 * .86, -4, .5, S.land === 'grin' ? 'land' : '');
  if (!seated && f.grin) s += stk('grin', 752, 421, -4, .55);
  if (S.f.chosen && seated) s += G(COL[2], 424, `<g pointer-events="none" transform="scale(.86)">${L('M-22-88L20-40', '#ffd34d', 12) + T(-1, -58, 11, '★', '#d9322e')}</g>`);
  if (S.f.minGone && seated) s += stk('boy', COL[2], 296, -4, .82, S.land === 'boy' ? 'land' : '');
  if (S.f.boraGone && seated) s += stk('girl', COL[3], 296, 5, .82, S.land === 'girl' ? 'land' : '');
  return s;
}
const SC = {
  apt: { name: ['Apartment 302', '302호'], art: apt5, y: 578, marks: { umb: [152, 306], door: [74, 118], gran: [690, 326], gift: [330, 486], kite: [330, 430], ri: [230, 290], chart: [446, 334], jar: [903, 150], portraits: [607, 42], window: [262, 92] }, spot: { umb: 200, door: 120, window: 250, thermo: 420, portraits: 440, speaker: 790, calendar: 800, jar: 830, stove: 800, gran: 440, table: 430, gift: 400, kite: 400, chart: 430, ri: 330 } },
  shop: { name: ['The workroom', '작업실'], art: shop5, y: 582, marks: { up: [84, 116], jin: [560, 274], min: [790, 338], hatch: [303, 68], board: [558, 82] }, spot: { up: 110, hatch: 300, shelf: 900, board: 470, spk: 300, min: 920, jin: 460, table: 420 } },
  yard: { name: ['The courtyard', '마당'], art: yard5, y: 592, marks: { home: [89, 138], cellar: [212, 404], cam: [920, 412], ri: [752, 340], gran: [340, 376], jin: [506, 356], min: [642, 410], tel: [218, 312], seat_bora: [710, 300], stairs: [89, 138] }, spot: { home: 120, cellar: 230, tel: 230, banner: 440, cam: 830, ri: 680, hill: 880, ohs: 790, gran: 420, jin: 440, min: 700, oh: 340, mrs: 470, flowers: 470, nabi: 480, seat_bora: 760, seat_min: 600, bora: 760, armband: 240 } }
};
