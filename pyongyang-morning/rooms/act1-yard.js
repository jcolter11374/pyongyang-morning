// The courtyard, drawn for the whole window: the pump, Uncle Pak's letter and radio, and the evening broadcast.
// [shared
const YW = 2240, yardAt = x => Game.lying() ? x / YW * 1000 : null;
const POT = { x: 560, y: 566 };
const pumpArt = on => E(POT.x, 572, 92, 13, '#0002') + G(POT.x, 566, `<g transform="scale(1.45)">` + R(-46, -14, 92, 16, '#8e8a86', 5) + R(-46, -14, 92, 5, '#a5a19c', 3) + R(-15, -122, 30, 110, '#3f6d74', 5) + R(4, -122, 11, 110, '#325961') + R(-24, -134, 48, 18, '#4d828a', 5) + L('M-14-94q-32-2-34 26', '#3f6d74', 13) + R(-58, -72, 20, 7, '#325961', 3) + `<g id="lever" style="transform-origin:0 -138px">${L('M0-138q34-14 64 20', '#2f4f55', 9) + C(66, -114, 9, '#d9322e')}</g>` + C(0, -142, 10, '#4d828a') + '</g>');
const wideYard = S => {
  const f = S.f, wet = S.day === 2, n = S.night, d = S.dark; let s = `<defs>${radGrad}<linearGradient id="ys" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${n ? '#2b2b5e' : wet ? '#8c9ba8' : '#9fc4d6'}"/><stop offset="1" stop-color="${n ? '#7d5f8c' : wet ? '#c3c9ca' : '#fbe3cf'}"/></linearGradient><linearGradient id="yf" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${wet ? '#85868a' : '#a99c8c'}"/><stop offset=".25" stop-color="${wet ? '#96979a' : '#c9bda9'}"/><stop offset="1" stop-color="${wet ? '#88898d' : '#b8ab97'}"/></linearGradient></defs>`;
  s += R(-60, -400, YW + 120, 920, 'url(#ys)');
  // the city behind the wall
  s += HS('hill', 'The house on the hill', G(2010, 196, P('M-330 330Q-120 60 60 40 260 60 460 330z', n ? '#3a3a5e' : '#9db0a4') + `<g transform="translate(60 40) scale(1.3)">${R(-34, -14, 68, 34, n ? '#ffe9ae' : '#f7ecdc') + P('M-40-14L0-34 40-14z', n ? '#f3c65c' : '#c9574b') + [-24, -8, 8, 24].map(x => R(x - 3, -10, 6, 28, n ? '#ffc83d' : '#d9c8b1')).join('')}</g>`));
  s += HS('sights', 'The Juche Tower and the Ryugyong Hotel', G(1420, 118, `<g transform="scale(2.5)">${hotelArt(n, wet)}</g>`) + G(1330, 92, `<g transform="scale(2.9)">${towerArt(n)}</g>`));
  s += [[1330, 372, 92], [1410, 330, 70], [1580, 384, 110], [1700, 342, 84], [1770, 392, 120], [2120, 400, 150]].map(([x, y, w], i) => R(x, y, w, 140, n ? ['#2a2849', '#252343'][i % 2] : wet ? ['#a49fa8', '#939aa2'][i % 2] : ['#dba8a0', '#a9c2bb', '#cdbca4'][i % 3]) + [...Array(Math.floor(w / 24) * 3)].map((_, k) => R(x + 9 + k % Math.floor(w / 24) * 24, y + 12 + (k / Math.floor(w / 24) | 0) * 26, 11, 14, n ? '#1b1a33' : '#fff8ee', 1, 'opacity=".7"')).join('')).join('');
  s += R(1320, 448, YW - 1240, 64, n ? '#4a4460' : '#e0d2bf') + R(1320, 440, YW - 1240, 12, n ? '#5b5474' : '#f3e7d6', 3) + [...Array(12)].map((_, i) => R(1344 + i * 80, 462, 56, 36, '#0000000d', 2)).join('');
  // Building 14
  s += R(-60, -400, 1390, 912, wet ? '#d3a09b' : '#eeb4aa') + R(1310, -400, 24, 912, wet ? '#a77771' : '#c98d84') + [...Array(5)].map((_, i) => R(-60, -262 + i * 150, 1390, 9, '#fbf1e6', 0, 'opacity=".75"')).join('') + R(-60, 452, 1390, 60, wet ? '#a8827c' : '#c58f86');
  for (let i = 0; i < 28; i++) { const x = 368 + i % 7 * 134, y = -386 + (i / 7 | 0) * 150; if (y > 180 && x > 680 && x < 1100) continue; const lit = n && !d && i % 3 !== 1; s += R(x - 6, y - 6, 92, 112, '#fbf1e6', 4) + R(x, y, 80, 100, lit ? '#ffd977' : n ? '#3a3658' : wet ? '#6f7f8b' : '#8fabb5') + L(`M${x + 40} ${y}v100M${x} ${y + 34}h80`, '#fbf1e6', 5) + (i % 4 === 1 ? P(`M${x + 2} ${y + 2}h26q-3 44-26 58z`, '#e8dcc4') : '') + (i % 5 === 3 ? R(x + 48, y + 80, 18, 20, '#b9713e', 2) + C(x + 57, y + 70, 12, '#6f9a6a') : '') + R(x - 10, y + 104, 100, 8, '#fff8ee', 2); }
  s += HS('home', 'Home, Building 14', R(108, 214, 190, 298, '#fbf1e6', 5) + R(122, 230, 162, 282, '#5a8f88', 3) + R(134, 246, 60, 130, wet ? '#8c9ba8' : n ? '#ffd977' : '#bcd6da', 3) + R(212, 246, 60, 130, wet ? '#8c9ba8' : n ? '#ffd977' : '#bcd6da', 3) + L('M203 230v282', '#40706a', 6) + C(190, 400, 6, '#e8c867') + C(216, 400, 6, '#e8c867') + P('M84 216h238l-22-36H106z', '#b0564c') + T(203, 206, 30, '14', '#fff8ee') + R(96, 508, 214, 12, '#a39889', 3));
  s += HS('banner', 'The banner', R(734, 214, 330, 66, '#0002', 4, 'transform="translate(4 5)"') + R(734, 214, 330, 66, '#d9322e', 4) + T(899, 250, 31, '우리는 행복해요', '#fff') + T(899, 271, 15, 'We are happy', '#ffe08a'));
  s += R(-60, 508, YW + 120, 700, 'url(#yf)') + R(-60, 508, YW + 120, 8, '#0002') + [548, 604].map(y => L(`M-60 ${y}H${YW + 60}`, '#0000000f', 3)).join('') + [...Array(19)].map((_, i) => L(`M${i * 130} 516L${i * 150 - 180} 690`, '#0000000d', 3)).join('');
  if (wet) s += [[430, 612, 150], [1260, 606, 120], [1720, 616, 170]].map(a => E(a[0], a[1], a[2], 13, '#b9c6ce', 'opacity=".75"') + E(a[0] - 20, a[1] - 3, a[2] * .5, 4, '#fff', 'opacity=".4"')).join('');
  // the pump
  s += HS('pump', 'The water pump', pumpArt() + (n ? '' : G(426, 396, R(-78, -40, 156, 66, '#fff8ee', 4, 'stroke="#d9322e" stroke-width="4"') + T(0, -12, 21, 'Self-reliance', '#d9322e') + T(0, 11, 14, 'the water is up to you', '#3a2430'))));
  // the bench, or where it was
  if (!wet && !S.later) {
    s += E(1010, 574, 190, 14, '#0002') + HS('bench', 'The bench', R(856, 512, 17, 62, '#6b4a34', 3) + R(1146, 512, 17, 62, '#6b4a34', 3) + R(836, 436, 350, 17, '#94673f', 6) + R(836, 466, 350, 14, '#94673f', 6) + R(828, 500, 366, 20, '#94673f', 7) + R(828, 500, 366, 7, '#b98a5e', 4));
    s += HS('radio', 'The radio', G(1116, 502, `<g transform="scale(1.3)">` + R(-40, -56, 80, 56, '#7a4a2c', 7) + R(-34, -50, 40, 44, '#c99b62', 4) + L('M-30-40h32M-30-31h32M-30-22h32M-30-13h32', '#7a4a2c', 3) + R(11, -49, 23, 15, n && !d ? '#ffd977' : '#fbf1d8', 2) + C(22, -18, 9, '#3b2a22') + (f.radio ? '' : R(9, -24, 28, 9, '#fffaf0', 1, 'transform="rotate(-14 22 -18)"')) + '</g>'));
    s += HS('pak', 'Uncle Pak', G(960, 584, `<g transform="scale(1.24)" class="gran pk">${Who.pak(!f.pumped && !n)}</g>`)) + (n ? '' : fog(1000, 400));
  }
  if (f.hunt === 2) s += HS('nabi', 'Nabi the cat', G(1494, 330, `<g transform="scale(1)">${Who.nabi()}</g>`));
  s += HS('tree', 'The persimmon tree', E(1560, 566, 74, 10, '#0002') + G(0, 0, `<g transform="translate(300 -20) scale(1.38 1.22)">${L('M916 480q-6-90 0-150M916 380q-36-30-46-70M916 350q30-26 40-66M914 330q-6-40 6-80', '#6f5240', 13) + L('M870 310q-22-10-30-34M956 284q18-10 22-30M920 250q-14-16-14-34', '#6f5240', 6) + [[842, 274], [978, 250], [905, 214], [884, 300]].map(a => E(a[0], a[1], 9, 5, '#b9713e')).join('') + (wet ? '' : L('M944 306v16', '#6f5240', 3) + C(944, 338, 17, '#f0862e') + C(939, 332, 5, '#ffb469') + P('M932 326q12-8 24 0-12 6-24 0z', '#5f8a56'))}</g>`) + R(1602, 500, 9, 62, '#6b4a34', 2) + R(1546, 448, 122, 60, '#fff8ee', 4) + T(1607, 472, 17, '원수님 것', '#d9322e') + T(1607, 494, 13.5, 'the Marshal’s', '#3a2430'));
  s += HS('poster', 'A poster', L('M1732 512V330M1868 512V330', '#6b4a34', 9) + `<g transform="translate(0 -62)">` + R(1716, 298, 168, 178, '#0002', 3, 'transform="translate(4 5)"') + R(1716, 298, 168, 178, '#d9322e', 3) + R(1722, 304, 156, 166, 'none', 2, 'stroke="#fff8ee" stroke-width="3"') + P('M1800 316l64-6v50l-40 24h-34l-18-18z', '#2b4a86') + P('M1766 360q-6-22 14-28l40-6q18 4 12 20l-10 26-34 14q-20-6-22-26z', '#f0c4a4') + L('M1778 346l30-6M1776 360l30-4M1782 374l24-4', '#c98f6d', 4) + G(1762, 428, `<g transform="rotate(-14)">${R(-26, -26, 52, 26, '#3d5a9a', 3) + R(-26, -14, 52, 8, '#fff') + C(-10, -10, 0, '#fff') + E(0, 0, 40, 7, '#2f4576')}</g>`) + L('M1738 396l-10-10M1790 402l12-8M1762 388v-12', '#ffd34d', 5) + T(1800, 461, 17, 'Crush imperialism!', '#ffe08a') + '</g>');
  if (S.later) s += S.later(); else if (f.hunt !== 1 && f.hunt !== 2 && f.hunt !== 3) s += HS('nabi', 'Nabi the cat', G(wet ? 1310 : 1400, 574, `<g transform="scale(1.2)">${Who.nabi()}</g>`));
  s += S.later ? HS('gate', 'To the avenue', E(2010, 570, 36, 8, '#0002') + R(2003, 330, 15, 240, '#6b4a34', 3) + P('M1930 358h150l36 34-36 34h-150z', '#fff8ee', 'stroke="#b0564c" stroke-width="5"') + T(2004, 389, 24, '거리', '#d9322e') + T(2004, 412, 17, 'the avenue', '#3a2430')) : HS('shop', 'Mansu Hill and the shop', E(2010, 570, 36, 8, '#0002') + R(2003, 330, 15, 240, '#6b4a34', 3) + P('M1930 338h150l32 28-32 28h-150z', '#fff8ee', 'stroke="#b0564c" stroke-width="5"') + T(2004, 362, 20, '만수대', '#d9322e') + T(2004, 383, 17, 'Mansu Hill', '#3a2430') + P('M1930 404h150l32 28-32 28h-150z', '#fff8ee', 'stroke="#b0564c" stroke-width="5"') + T(2004, 428, 20, '상점', '#d9322e') + T(2004, 449, 17, 'the shop', '#3a2430'));
  if (n && !S.later) s += [[520, 572, 'baek', 1.08], [668, 586, 'cha', 1.1], [1290, 580, 'ri', 1.1], [1430, 590, 'ok', 1.08]].map(a => `<g class="crowd">${G(a[0], a[1], `<g transform="scale(${a[3]})">${Who[a[2]](d)}</g>`)}</g>`).join('');
  if (wet && !f.umbrella || S.riYard) s += HS('ri', 'Leader Ri', G(700, 584, `<g transform="scale(1.1)">` + L('M56-160V-262', '#4a3a3a', 5) + P('M-46-236q12-66 102-68 90 2 102 68-16-12-34 0-17-12-34 0-17-12-34 0-17-12-34 0-17-12-34 0-17-12-34 0z', '#3c4c7c') + Who.ri(1, 1) + '</g>'));
  if (wet) s += stk('flower', 1050, 512, -2, 1.5, S.land === 'flower' ? 'land' : '') + stk('sun', 1390, 196, 8, 1.1, S.land === 'sun' ? 'land' : '') + `<g pointer-events="none" transform="scale(2.24 1.1)">${rain(1000, 600)}</g>`;
  if (n) s += R(-60, -400, YW + 120, 1500, d ? '#0c0a1c' : '#2a2456', 0, `opacity="${d ? .8 : .3}" pointer-events="none"`) + (d ? '' : S.later ? '' : G(1116, 440, `<g pointer-events="none">${C(28, 0, 60, '#ffd977', 'opacity=".3"')}</g>`)) + G(2070, 236, `<g transform="scale(1.3)" pointer-events="none">${C(0, 0, 70, '#ffd977', 'opacity=".25"') + R(-34, -14, 68, 34, '#ffe9ae') + P('M-40-14L0-34 40-14z', '#f3c65c') + [-24, -8, 8, 24].map(x => R(x - 3, -10, 6, 28, '#ffc83d')).join('')}</g>`) + (d ? `<g pointer-events="none">${G(1420, 118, `<g transform="scale(2.5)">${hotelArt(1, 0)}</g>`)}</g>` : '');
  if (f.pumped && !wet && !n) s += stk('water', 486, 552, -8, 1.1, S.land === 'water' ? 'land' : '');
  return s;
};
// shared]
const yardStand = { home: 203, pump: 676, banner: 760, bench: 1230, pak: 830, radio: 1230, tree: 1500, poster: 1800, shop: 2010, sights: 1660, hill: 2060, ri: 850, get nabi() { return S.f.hunt === 2 ? 1540 : 1310; } };
addRoom('yard', { w: YW, far: 2100, draw: wideYard, stand: yardStand, enter: { lobby: 203, shop: 1990, mansu: 1990 }, who: { get pak() { return 960; }, get ri() { return S.night ? 1290 : 700; }, ok: 1430, spk: 1116, baek: 520, cha: 668 },
  marks: { home: [203, 172], pump: [560, 352], pak: [960, 340], radio: [1116, 410], shop: [2010, 312], nabi: [1494, 240], ri: [700, 250] } });
const Dbanner = D.banner;
Object.assign(D, {
  sights() { S.sight = (S.sight || 0) + 1; note(S.dark ? 'The hotel is lit. Nobody is staying in it.' : ['The Juche Tower: man is the master of everything and decides everything. Man has been told what he has decided.', 'The Ryugyong Hotel! It has been nearly finished since before you were born.'][(S.sight - 1) % 2]); },
  poster() { S.post1 = (S.post1 || 0) + 1; note(['The US imperialists are being crushed by a fist. They have been crushed every year since 1953, and still have not learned.', 'The hat is American. You can tell by how badly it is doing.'][(S.post1 - 1) % 2]); },
  tree() { note(S.day === 2 ? 'The persimmon has been collected! The Marshal sends a certificate.' : 'This year’s persimmon. It is reserved for the Marshal, who has been told about it, and is thrilled for us.'); }
});

// ---- the pump ----
// Down and up, down and up. The lever follows the stick.
async function pumpTask() {
  Game.close = { x: 620, y: 66, h: 420 };
  playOv(`<div class="call in"><b>Pump!</b></div><p class="cap">The Marshal teaches that the water is up to you. Down, and up, and down.</p><div class="moves"><button data-m="down"><i>▼</i>Down</button><button data-m="up"><i>▲</i>Up</button></div>`); ov.classList.add('gym');
  const b = $('#bora'), lever = $('#lever'), head = ov.querySelector('.call b'), keys = [...ov.querySelectorAll('[data-m]')], fx = $('#scroll').firstElementChild; fx.insertAdjacentHTML('beforeend', '<g id="drip" pointer-events="none"></g>'); const drip = $('#drip'); let tap = '';
  keys.forEach(e => { e.onpointerdown = () => tap = e.dataset.m; e.onclick = ev => { if (!ev.detail) tap = e.dataset.m; }; }); b.classList.add('pumping'); lever.style.transition = 'transform .14s';
  const bits = [[() => E(0, 0, 13, 7, '#c98a3b', 'transform="rotate(30)"') + L('M-9-5l18 10', '#8f5a22', 2), 'A leaf! Water often travels with a leaf. The water is probably behind it.'],
    [() => P('M-9-6l9-5 9 5v11l-9 5-9-5z', '#8d8797') + C(0, 0, 5, '#4b4653'), 'A bolt! That was part of the pump. The pump is giving everything it has.'],
    [() => E(0, 0, 13, 9, '#4d6b3c') + C(12, 0, 6, '#2d3a26') + L('M-6 8l-3 6M2 9v6M8 7l4 6', '#2d3a26', 2), 'A beetle! It has been living in there undisturbed. It asks who sent you.'],
    [() => R(-16, -10, 32, 21, '#fffaf0', 1) + T(0, 5, 10, 'later', '#d9322e'), 'A note! It says “later”. Somebody at the waterworks is thinking of you.'], null];
  let p = 0, floor = 0, stage = 0, was = '', last = 'up', n = 0, idle = 0, tried = 0; const fall = [];
  await frames(dt => {
    const q = Game.pad, d = q.y > .5 ? 'down' : q.y < -.5 ? 'up' : '', go = tap || (d !== was ? d : ''); was = d; tap = ''; idle += dt; p = Math.max(floor, p - dt * .035);
    for (const f of fall) { f.v += 900 * dt; f.y += f.v * dt; if (f.y > 562 && !f.b) { f.b = 1; f.v = -170; f.y = 562; Snd.fx('pop'); } f.t += dt; } drip.innerHTML = fall.filter(f => f.t < 1.6).map(f => G(f.x + (f.b ? (f.t - .4) * -26 : 0), Math.min(566, f.y), `<g transform="scale(1.5) rotate(${f.t * 200})">${f.art}</g>`)).join('');
    if (go && go !== last) { last = go; idle = 0; n++; lever.style.transform = go === 'down' ? 'rotate(30deg)' : 'rotate(-14deg)'; b.classList.remove('p-up', 'p-down'); b.classList.add(go === 'down' ? 'p-down' : 'p-reach'); if (go !== 'down') b.classList.remove('p-down'); else b.classList.remove('p-reach'); keys.forEach(e => e.classList.toggle('on', e.dataset.m === go)); Snd.note(go === 'down' ? 150 : 210, Snd.now(), .12, .12, 'sawtooth'); p += .034; if (n % 2 === 0) head.textContent = `Water produced: ${n / 2 * 20} liters`; }
    else if (go) { if (tried++ < 2) cap(go === 'down' ? 'It is already down. Now up!' : 'It is already up. Now down!'); }
    if (idle > 7) { idle = 0; cap('Man is the master of everything, including the lever. Down, then up!'); }
    if (p >= (stage + 1) * .2 - .001) { floor = (stage + 1) * .2; const b1 = bits[stage++]; if (!b1) return true; Snd.fx('creak'); fall.push({ x: 484, y: 470, v: 0, t: 0, art: b1[0]() }); cap(b1[1]); }
    return false;
  });
  b.classList.remove('p-up', 'p-down', 'p-reach', 'pumping'); lever.style.transform = ''; drip.remove(); Game.close = null; closeOv(); return n / 2 * 20;
}
const pump1 = D.pump;
D.pump = async function () {
  if (!wideRoom() || S.day === 2 || S.f.pumped) return pump1();
  const l = await pumpTask(); S.f.pumped = 1; S.land = 'water'; warm(30); S.temp = 8; Snd.fx('ok'); render(1); note(`Splash! ${l} liters, reported. The kettle is full!`); await wait(2300);
  const b = $('#bora'), from = S.bx; S.bx = yardAt(830); b.classList.add('walk'); b.style.transform = `translate(${boraX()}px,${boraY()}px)`; await stroll(b, from); render(1);
  await say('pak', 'It hasn’t run since they put in the f', '…Since the Marshal gave us so much water that we stopped needing it.', 'Come over here a minute, Bora. You’ve got good spelling.');
};

// ---- the letter ----
// Slips of paper are pasted over his words, until it is a letter nobody could object to.
const letter1 = letterTask;
letterTask = async function () {
  if (!Game.lying()) return letter1();
  const parts = ['My dear ', 0, ',<br>It is ', 1, ' here and I ', 2, ' you. The pump has been ', 3, ' since spring. I ', 4, ' half of the bench for you. Do you have ', 5, ' where you are? Somebody told me a joke. I ', 6, '.<br>Your ', 7];
  const W = [[['Eun-ji', 'daughter', 'Comrade'], 'Everybody is a Comrade. It saves remembering names.'], [['so cold', 'chilly', 'sunny, thanks to the Marshal,'], 'The cold belongs to the US imperialists now. They sent it.'], [['miss', 'think of', 'congratulate'], 'Nobody is missed. Everybody is congratulated.'], [['dry', 'quiet', 'admired'], 'The pump has been admired since spring! That is even true.'],
    [['am keeping', 'dust', 'am proud of'], 'Pride takes up no room at all.'], [['enough to eat', 'a warm coat', 'a loudspeaker'], 'Much better. That is a question she can answer.'], [['laughed until I cried', 'laughed, a little', 'reported him'], 'The joke is being looked after now, and so is he.'], [['father', 'old man', 'fellow resident'], 'It could be from anybody. It is ready.']];
  const no = ['That still means something. Try another slip.', 'Somebody could tell who wrote that.', 'He would say that. That is the trouble with it.', 'That could be understood. Try another.'];
  playOv(`<div class="call in"><b>Improve the letter</b></div><div class="sheet"><div class="ink"></div></div><p class="cap">Paste something cheerful over what he wrote.</p><div class="moves"><button data-m="l"><i>◀</i>Another slip</button><button data-m="a" class="on">Paste it</button><button data-m="r">Another slip<i>▶</i></button></div>`); ov.classList.add('desk');
  const ink = ov.querySelector('.ink'), head = ov.querySelector('.call b'); let tap = '', was = 1, bad = 0; ov.querySelectorAll('.moves button').forEach(b => b.onclick = () => tap = b.dataset.m);
  const done = []; let at = 0, k = 0, order = [];
  const next = () => { order = [0, ...(at % 2 ? [2, 1] : [1, 2])]; k = 0; }; next();
  const paint = () => { ink.innerHTML = parts.map(p => typeof p === 'string' ? p : p < at ? `<b class="slip">${W[p][0][2]}</b>` : p === at ? `<b class="slip now ${k ? '' : 'raw'}">${W[p][0][order[k]]}</b>` : W[p][0][0]).join(''); }; paint();
  await frames(() => {
    const p = Game.pad, d = p.x < -.5 ? 'l' : p.x > .5 ? 'r' : '', go = tap || (d && !was ? d : p.aNew ? 'a' : ''); was = d; tap = '';
    if (go === 'l' || go === 'r') { k = (k + (go === 'l' ? 2 : 1)) % 3; Snd.fx('peel'); paint(); }
    if (go === 'a') { if (order[k] !== 2) { Snd.fx('click'); cap(k ? no[bad++ % 4] : 'That is what he wrote. Nobody can send that.'); return false; } Snd.fx('pop'); cap(W[at][1]); at++; head.textContent = `Cheerful: ${Math.round(at * 12.5)}%`; if (at < W.length) next(); paint(); }
    return at === W.length;
  });
  Snd.fx('ok'); head.textContent = 'Cheerful: 100%'; ov.querySelector('.moves').innerHTML = '<button class="full">Seal it</button>'; let out = 0, t = 0; ov.querySelector('.moves button').onclick = () => out = 1; await frames(dt => (t += dt) > .8 && (out || Game.pad.aNew)); closeOv();
};

// ---- the radio ----
// Past seventy there is another station. Leader Ri goes by, and by then it had better be Our Station.
const radio1 = radioTask;
radioTask = async function () {
  if (!Game.lying()) return radio1();
  playOv(`<div class="call in"><b>Turn the dial, slowly</b></div><div class="scene"><svg viewBox="0 0 760 330">${R(-1800, -900, 4400, 2400, '#eeb4aa') + [...Array(9)].map((_, i) => R(-880 + i * 300, -190, 150, 250, '#fbf1e6', 5) + R(-870 + i * 300, -180, 130, 230, '#8fabb5') + L(`M${-805 + i * 300}-180V50`, '#fbf1e6', 8)).join('') + R(-1800, 120, 4400, 1200, '#c9bda9') + R(-1800, 114, 4400, 9, '#0002')}<g id="rr"></g>${R(-1800, 262, 4400, 24, '#94673f') + R(-1800, 262, 4400, 8, '#b98a5e') + R(-1800, 286, 4400, 700, '#6b4a34')}<g transform="translate(380 264)">${E(0, 0, 190, 12, '#0003') + R(-170, -176, 340, 176, '#7a4a2c', 18) + R(-170, -176, 340, 12, '#94603c', 9) + R(-150, -148, 120, 122, '#c99b62', 8) + [...Array(8)].map((_, i) => L(`M-140 ${-136 + i * 14}h100`, '#7a4a2c', 5)).join('') + R(-12, -148, 166, 54, '#fbf1d8', 5) + [...Array(11)].map((_, i) => L(`M${i * 14 + 1}-116v${i % 5 ? 8 : 15}`, '#7a5a3c', 2.5)).join('') + T(8, -124, 13, '50', '#7a5a3c') + T(71, -124, 13, '75', '#7a5a3c') + T(138, -124, 13, '100', '#7a5a3c')}<g id="nd">${L('M0-144v44', '#d9322e', 4)}</g><g id="kn">${C(0, 0, 32, '#3b2a22') + C(0, 0, 25, '#55402f') + L('M0-10v-14', '#e8c867', 6)}</g><g id="wv"></g></g></svg></div><p class="cap">He says up past seventy. If Leader Ri comes by, it had better be Our Station.</p><div class="moves"><button data-m="-1"><i>◀</i>Down</button><button data-m="1">Up<i>▶</i></button></div>`);
  ov.classList.add('tea', 'radio'); const q = s => ov.querySelector(s), capE = q('.cap'); let v = 12, press = 0, heard = 0, k = 0, t = 0, ri = 1.3, near = 0, caught = 0, msg = '', hush = 0, foot = 0;
  ov.querySelectorAll('.moves button').forEach(b => { b.onpointerdown = () => press = +b.dataset.m; b.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') press = +b.dataset.m; }; b.onkeyup = () => press = 0; }); const off = () => press = 0; addEventListener('pointerup', off);
  const air = ['…across the whole peninsula, cloud thickening through the evening…', '…rain moving in from the west overnight, and heavy by morning…', '…so wherever you’re listening tomorrow, do take an umb—'], ours = ['Our Station: “…and the Marshal’s harvest was larger than the field…”', 'Our Station: “…the US imperialists woke up jealous again today…”', 'Our Station: “…a song about the Marshal, followed by the same song…”'];
  const show = (s, a) => { if (msg !== s) { msg = s; capE.textContent = s; capE.classList.toggle('air', !!a); } };
  q('#rr').innerHTML = `<g transform="scale(1.02)">${Who.ri(1)}</g>`;
  const edge = q('.scene svg').getScreenCTM(), out = Math.max(700, 380 + innerWidth / 2 / edge.a + 70);
  await frames(dt => {
    t += dt; hush -= dt; const d = Game.pad.x || press; v = Math.max(0, Math.min(100, v + d * 34 * dt)); const gap = Math.abs(v - 62), on = gap < 4.5;
    // she comes by every nine seconds or so, and stands there for a moment
    const c = t % 10; ri = c < 5 ? 1 : c < 6.3 ? 1 - (c - 5) / 1.3 : c < 8.4 ? 0 : (c - 8.4) / 1.6; near = c > 5.7 && c < 8.8; if (c > 4.4 && c < 9.4 && (foot += dt) > .33) { foot = 0; Snd.note(105, Snd.now(), .07, near ? .4 : .2, 'sine'); }
    q('#rr').setAttribute('transform', `translate(${606 + ri * (out - 606)} ${262 + (c < 6.3 || c > 8.4 ? Math.abs(Math.sin(t * 9)) * -4 : 0)})`); q('#nd').setAttribute('transform', `translate(${v * 1.4 + 1} 0)`); q('#kn').setAttribute('transform', `translate(71 -52) rotate(${v * 2.7 - 135})`);
    Snd.lev('statG', on ? .012 : gap < 14 ? .06 : .012, .1); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(gap < 14 ? .06 : .5, Snd.ctx.currentTime, .06);
    q('#wv').innerHTML = on ? [0, 1, 2].map(i => `<circle cx="-90" cy="-87" r="${72 + (t * 60 + i * 26) % 78}" fill="none" stroke="#fff8f4" stroke-width="4" opacity="${.8 - (t * 60 + i * 26) % 78 / 100}"/>`).join('') : '';
    if (near && gap < 14 && c > 6.1) { caught++; S.hes++; v = 12; press = 0; Snd.fx('click'); Snd.fx('ri'); hush = 3; show(['Pak coughs, and turns it for you. Ri: “It’s coughing.” Pak: “No, that’s me.”', 'Pak: “She was looking for the song.” Ri: “It is always the song.”', 'Leader Ri looks at the dial for a long time, and then at the sky.'][Math.min(2, caught - 1)]); return false; }
    if (on) { if (!k) Snd.fx('ballad'); k += dt / 2.6; const words = air[heard].split(' '); hush = 0; show(words.slice(0, Math.ceil(words.length * Math.min(1, k * 1.15))).join(' '), 1); if (k >= 1.25) { k = 0; heard++; } }
    else if (hush <= 0) { show(near ? 'Leader Ri is listening. ' + ours[heard % 3] : c > 4.4 && c < 6 ? 'Footsteps. Turn it down!' : gap < 14 ? (heard ? 'Nearly there again. It is still talking.' : 'Our Station, with somebody else behind it.') : heard || t > 14 ? ours[(t / 10 | 0) % 3] + ' Try past seventy.' : 'Our Station. Up a bit.'); }
    return heard >= 3;
  });
  removeEventListener('pointerup', off); Snd.fx('click'); Snd.lev('statG', 0, .05); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, .05); q('#wv').innerHTML = ''; q('#nd').setAttribute('transform', 'translate(18 0)'); capE.classList.remove('air'); q('.moves').innerHTML = '<button class="full">Turn it back</button>'; capE.textContent = 'That was static. Static has no opinions about tomorrow.'; let o = 0, z = 0; q('.moves button').onclick = () => o = 1; await frames(dt => (z += dt) > .7 && (o || Game.pad.aNew)); closeOv();
};

// ---- the broadcast ----
// Everybody claps together, a little faster each time round. Nobody wants to be the first to stop.
const applause1 = applauseTask;
applauseTask = async function () {
  if (!wideRoom()) return applause1();
  Game.close = { x: 900, y: 70, h: 470 };
  playOv(`<div class="call in"><b>Spontaneous applause</b></div><div class="pulse" aria-hidden="true"><i></i><u></u></div><p class="cap">Clap with everybody, as the ring closes.</p><div class="lvl"><i></i></div><div class="moves"><button data-m="a" class="on">Clap</button><button data-m="s"><i>▼</i>Stop clapping</button></div>`); ov.classList.add('gym', 'clapping');
  const b = $('#bora'), pulse = ov.querySelector('.pulse'), ring = pulse.querySelector('i'), bar = ov.querySelector('.lvl i'), crowd = [...$('#scroll').querySelectorAll('.crowd,.pk')]; let tap = '', ph = 0, t = 0, lv = .6, stop = 0, stops = 0, quiet = 0, last = -1, n = 0, was = 0, off = 0, low = 0;
  ov.querySelectorAll('.moves button').forEach(e => { e.onpointerdown = () => tap = e.dataset.m; e.onclick = ev => { if (!ev.detail) tap = e.dataset.m; }; });
  const caps = [[6, 'The word was “Good”. It deserves this.'], [11, 'Everyone is clapping because everyone is clapping.'], [17, 'Leader Ri is watching Mr. Cha’s hands. Mr. Cha is watching Leader Ri’s.'], [23, 'It would be natural to stop about now. Nobody has.'], [29, 'Mrs. Baek is clapping with her eyes closed.'], [35, 'Somebody has to be last, and nobody may be first.'], [41, 'What was the word?']]; let ci = 0;
  await frames(dt => {
    const beat = Math.max(.46, .82 - t * .009); ph += dt / beat; t += dt; quiet -= dt; const nb = Math.floor(ph), fr = ph - nb, foot = b.getBoundingClientRect(); lv = Math.max(0, lv - dt * .13);
    pulse.style.transform = `translate(${foot.left + foot.width / 2}px,${foot.bottom - 6}px)`; ring.style.transform = `scale(${1 + (1 - fr) * 1.4})`; ring.style.opacity = .3 + fr * .7;
    if (nb !== n) { n = nb; crowd.forEach(e => { e.classList.remove('cl'); void e.getBoundingClientRect(); e.classList.add('cl'); }); for (let i = 0; i < 5; i++) setTimeout(() => Snd.clap(.1 + Math.random() * .08), Math.random() * 50); }
    const p = Game.pad, dn = p.y > .5, go = tap || (p.aNew ? 'a' : dn && !was ? 's' : ''); was = dn; tap = '';
    if (go === 'a') { const e = Math.min(fr, 1 - fr) * beat; b.classList.add('p-clap'); clearTimeout(off); off = setTimeout(() => b.classList.remove('p-clap'), 130); Snd.clap(.4); lv = Math.min(1, lv + (e < .17 ? .17 : .06)); if (e < .17) { pulse.classList.remove('yes'); void pulse.offsetWidth; pulse.classList.add('yes'); } }
    if (go === 's') { S.hes++; lv = .3; quiet = 3; Snd.fx('click'); cap(['Five heads turn. You were only changing hands.', 'After you. No, after you.', 'Leader Ri claps a little louder, to cover the hole you made.'][Math.min(2, stops++)]); }
    if (lv < .16) { if (quiet < 0) { quiet = 3; cap('People can hear you not clapping.'); if (!low++) S.hes++; } t -= dt * .8; }
    bar.style.width = lv * 100 + '%'; bar.className = lv > .16 ? '' : 'low'; if (ci < caps.length && t > caps[ci][0] && quiet <= 0) cap(caps[ci++][1]); return t > 46;
  });
  ov.querySelector('.call b').textContent = '“Thank you. And tonight there is plenty of electr'; cap(''); Snd.fx('spk'); let z = 0, y = 0; await frames(dt => { z += dt; if ((y += dt) > .11) { y = 0; Snd.clap(.15); } return z > 2.2; }); crowd.forEach(e => e.classList.remove('cl')); b.classList.remove('p-clap'); Game.close = null; closeOv();
};
// ---- the stairs, in the dark ----
const climb1 = darkClimb;
darkClimb = async function () {
  if (!Game.lying()) return climb1();
  const X = i => 90 + i * 64, Y = i => 292 - i * 24;
  playOv(`<div class="scene"><svg viewBox="0 0 760 330">${R(-1800, -900, 4400, 2400, '#17131f') + R(-1800, 292, 1890, 900, '#201b2a') + [...Array(24)].map((_, i) => R(X(i), Y(i + 1), 2600, 900, i % 2 ? '#262031' : '#2d263a') + (i === 3 ? R(X(i), Y(i + 1), 64, 6, '#cfc8dc', 0, 'id="white" opacity=".35"') : '')).join('') + L(`M-1800 196H60L1700 ${196 - 1640 * 24 / 64}`, '#3a3148', 8)}<g id="cb"><g transform="scale(.95)" opacity=".75">${hero()}</g></g></svg></div><p class="cap"></p><div class="moves"><button data-m="1"><i>▲</i>Step</button><button data-m="2"><i>▲</i>Hold: long step</button></div>`); ov.classList.add('tea', 'still', 'dark'); $('.wide')?.classList; cap('It’s darker than the yard. You’ll have to count.');
  const cb = ov.querySelector('#cb'), white = ov.querySelector('#white'); let n = 0, x = 40, y = 292, tap = 0, was = 0, down = 0; ov.querySelectorAll('.moves button').forEach(b => b.onclick = () => tap = +b.dataset.m);
  const put = () => cb.setAttribute('transform', `translate(${x} ${y})`), at = i => i ? [X(i - 1) + 32, Y(i)] : [40, 292]; put();
  const move = async (i, bad) => { const [tx, ty] = at(i), x0 = x, y0 = y; let t = 0; cb.firstChild.firstChild; await frames(dt => { t = Math.min(1, t + dt / (bad ? .5 : .3)); x = x0 + (tx - x0) * t; y = y0 + (ty - y0) * t - Math.sin(t * Math.PI) * (bad ? 0 : 20); put(); return t >= 1; }); };
  const say1 = ['', 'One.', 'Two.', 'Three.', '', 'Five.', 'Six.', 'Seven.', 'Eight.', 'Nine.'];
  while (n < 9) {
    white.setAttribute('opacity', n === 2 || n === 3 ? .95 : .35); let go = 0; await frames(dt => { const h = Game.pad.y < -.5 || Game.pad.a; if (h) { down += dt; if (down > .42 && was) { go = 2; } } else if (was && down > 0 && down <= .42) go = 1; if (!h) down = 0; was = h; go = tap || go; tap = 0; return go; }); was = 0; down = -9;
    if (n === 3 && go === 1) { await move(4); Snd.fx('knock'); await move(0, 1); n = 0; cap('Your foot goes through where a step should be. You sit down hard, and start again from the bottom.'); await wait(500); continue; }
    if (go === 2 && n !== 3) { Snd.fx('click'); cap(n === 2 ? 'You stop yourself. That would land you on the fourth.' : 'Too far. Your hand finds the rail, and you step back.'); await wait(500); continue; }
    n += go; await move(n); Snd.fx('click'); cap(say1[Math.min(9, n)]);
  }
  await wait(900); closeOv();
};
