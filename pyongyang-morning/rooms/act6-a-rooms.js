// Act six in rooms that fill the window: the roof as the camera sees it, the back of the scenery, and the roof itself.
for (const k in Kit.Who) Who[k] ||= Kit.Who[k];
Bust.un = '0 0 200 200'; NAMES.un = ['The Marshal, on the screen', '원수님, 화면 속에서'];
const bust6 = bst => (w, c) => w === 'un' ? `<svg class="${c || ''}" viewBox="0 0 200 200" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${Leaders.art('un')}</svg>` : bst(w, c);
bst = bust6(bst);
const man = (x, y, w, k = 1.12, m) => G(x, y, `<g transform="scale(${k})">${Who[w](m)}</g>`);
const riArt6 = m => riArt(S, m), FW6 = 2440, BW6 = 1500;

// The hotel: a hundred and five floors, and nobody. lit: 0 dark, 1 lit for the camera; show: what runs down its front
const hotel6 = (x, y, k, lit) => G(x, y, `<g transform="scale(${k})">` + (lit ? E(0, -60, 90, 74, '#ffd977', 'opacity=".16"') : '') + P('M0-136q7 74 40 136h-80q33-62 40-136z', lit ? '#3b356f' : '#2b2a52') + P('M0-136q7 74 40 136H8q-4-70-8-136z', lit ? '#322c60' : '#23214a')
  + (lit ? [...Array(21)].map((_, i) => { const h = 6 + i * 6, w = 38 * Math.pow(1 - h / 138, 1.25); return w < 1.5 ? '' : L(`M${-w} ${-h}H${w}`, ['#ffd34d', '#ff6f91', '#7bd0c0', '#ffb52e'][i >> 2 & 3], 2.3, 'opacity=".95"'); }).join('') + C(0, -137, 3, '#fff') + T(0, -34, 11, '일심단결', '#fff') : [20, 44, 68, 92].map(h => L(`M${-34 + h * .3} ${-h}H${34 - h * .3}`, '#3a3868', .8)).join('')) + '</g>');
const tower6 = (x, y, k) => G(x, y, `<g transform="scale(${k}) translate(-35 -124)">${towerArt(1)}</g>`);

function sky6(S, w) {
  const d = S.dark, open = d || S.f.noDrop, id = 'sk' + w;
  let s = `<defs>${glow}<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0d0e24"/><stop offset="1" stop-color="#3a3664"/></linearGradient></defs>` + R(-60, -420, w + 120, 900, `url(#${id})`);
  s += `<g ${open ? '' : 'opacity=".28"'}>${[...Array(150)].map((_, i) => C((i * 337.5) % w, -80 + (i * 61.8) % 380, i % 7 ? 1.4 : 2.4, '#fff', `opacity="${.35 + i % 5 * .13}"`)).join('')}</g>`;
  return s;
}
const moon6 = (x, y) => C(x, y, 74, '#f3efdc', 'opacity=".08"') + C(x, y, 34, '#f3efdc') + C(x - 11, y - 9, 6, '#dcd6bd') + C(x + 11, y + 10, 8, '#dcd6bd') + C(x + 12, y - 15, 4, '#dcd6bd');
const hill6 = (x, y) => P(`M${x - 260} ${y + 220}q110-190 250-200t200 60v140z`, '#1b1a35') + G(x, y, C(0, 0, 120, '#ffd977', 'opacity=".13"') + R(-46, -20, 92, 46, '#ffe9ae') + P('M-56-20L0-50 56-20z', '#f3c65c') + [-34, -12, 12, 34].map(q => R(q - 4, -14, 8, 36, '#ffc83d')).join(''));
const blocks6 = (w, y0 = 440) => [...Array(Math.ceil(w / 104))].map((_, i) => { const x = i * 104 - 14, h = 88 + (i * 53) % 92, bw = 74 + i * 31 % 24; let s = R(x, y0 - h, bw, h + 20, i % 2 ? '#1c1b34' : '#201f3b'); for (let a = 0; a < Math.floor((bw - 14) / 17); a++) for (let b = 0; b < Math.floor(h / 19); b++) s += R(x + 10 + a * 17, y0 - h + 12 + b * 19, 8, 10, '#15142a'); return s; }).join('');
const FAR6 = [[140, 372], [905, 366], [1080, 392], [1230, 380], [360, 384], [760, 398], [1700, 384], [610, 370], [1840, 398], [240, 400], [1560, 372], [470, 398]];
const floor6 = (w, c, d) => R(-60, 428, w + 120, 52, c) + R(-60, 420, w + 120, 12, '#8f8a98') + R(-60, 474, w + 120, 800, d) + R(-60, 474, w + 120, 5, '#0003') + [534, 600].map(y => L(`M-60 ${y}H${w + 60}`, '#0002', 2.4)).join('') + [...Array(Math.ceil(w / 170))].map((_, i) => L(`M${i * 170 + 30} 478l${(i * 170 + 30 - w / 2) * .14} 170`, '#0002', 2.4)).join('');
const grin6 = (x, y, k) => G(x, y - 157 * k, `<g transform="scale(${k})"><g class="ol">${StkArt.grin}</g>${StkArt.grin}</g>`);

// the screen on the side of Building 15
const screen6 = on => R(1392, 204, 440, 222, '#17151f', 8) + R(1402, 214, 420, 202, on ? '#ffe39a' : '#2a2838', 3) + (on === 'un' ? `<svg x="1402" y="214" width="420" height="202" viewBox="-60 34 320 154" preserveAspectRatio="xMidYMid slice">${R(-60, 0, 320, 260, '#ffe39a') + Leaders.art('un')}</svg>` : on ? [...Array(14)].map((_, i) => `<path d="M1612 315l-7-104h14z" fill="#ffcf5a" transform="rotate(${i * 360 / 14} 1612 315)"/>`).join('') + C(1612, 315, 58, '#fff6cf') + T(1612, 312, 27, '일심단결', '#d9322e') + T(1612, 337, 16, 'With one heart', '#a5333a') : T(1612, 308, 26, '잠시 후', '#6f6b88') + T(1612, 338, 18, 'In a moment', '#6f6b88')) + L('M1450 426v20M1774 426v20', '#17151f', 12);

// ---- the front ----
const P6 = { chair: 350, min: 500, ri: 610, jin: 742, oh: 900, mrs: 970, gran: 1110, seat: 1220, dir: 1500, cam: 1640, gap: 2300 };
const N6 = { min: 420, jin: 690, oh: 960, mrs: 1032, gran: 1270, seat: 1410, ri: 1690, nabi: 1500 };
const STK6 = { star1: ['star', 268, 282, -8, 1], star2: ['star', 1216, 268, 9, .95], boom1: ['boomA', 610, 262, 0, .95], boom2: ['boomB', 1010, 262, 12, .95], cloud: ['cloud', 1935, 252, 2, .82], deg: ['deg', 196, 330, -7, .85], seat: ['flower', 1220, 548, -2, .74], lamp: ['boy', 500, 506, -4, 1.05], me: ['star', 1400, 552, 8, 1] };
const sticker6 = (id, S) => { const [art, x, y, r, k] = STK6[id]; return stk(id, x, y, r, k, S.land === id ? 'land' : '').replaceAll('undefined', StkArt[art]); };
function front6(S) {
  const f = S.f, d = S.dark, set = !f.noTable, p = d ? N6 : P6, told = S.form === 'told', off = id => S.ret.includes(id), bare = d || f.noDrop, lit = f.hotel && !d;
  let s = sky6(S, FW6);
  s += HS('hill', 'The house on the hill', hill6(1130, 262)) + blocks6(FW6) + HS('tower', 'The Juche Tower', tower6(560, 446, 1.76) + (d && f.loose ? G(560, 246, C(0, 0, 11, '#0d0e24', 'opacity=".55" class="mote"')) : ''));
  if (d) FAR6.slice(0, S.far || 0).forEach(([x, y]) => s += G(x, y, C(0, 0, 20, 'url(#gl)') + C(0, 0, 4, '#ffd98f')));
  s += moon6(1935, 248) + HS('hotel', 'The Ryugyong Hotel', hotel6(2110, 446, 1.72, lit));
  s += floor6(FW6, bare ? '#4c4a5c' : '#8a7f88', bare ? '#3f3d4e' : '#7a6f78');
  s += HS('stairs', 'Stairs down', R(-60, 196, 220, 290, '#827a86') + R(-66, 184, 236, 18, '#9a929d', 3) + R(38, 262, 92, 218, '#3f6d6a', 4) + R(50, 274, 68, 94, '#355c59', 3) + C(118, 380, 5, '#e8c867') + T(84, 246, 26, '옥상', '#fff8ee')) + HS('thermo', 'Thermometer', G(196, 334, `<g transform="scale(.9)">${R(-19, -62, 38, 124, '#f6efe3', 8, 'stroke="#8c6b50" stroke-width="3"') + R(-4, -50, 8, 70, '#d8cfc2', 4) + R(-4, 18, 8, 10, '#c8322f', 4) + C(0, 27, 9, '#c8322f') + T(0, 56, 21, '-4°', '#3a2430')}</g>`));
  if (!f.noDrop && !d) s += L('M262 60L214 470M1300 60l42 410', '#6b4a34', 8) + `<g transform="translate(${258 - 126 * 1.36} ${446 - 408 * 1.36}) scale(1.36)">${backdrop()}</g>` + (f.moon ? L('M420 446V262', '#8a5c3b', 7) + G(420, 262, C(0, 0, 70, '#fff3b0', 'opacity=".35"') + C(0, 0, 44, '#ffe58a') + smile(0, -2, 1.5)) : '') + [0, 1, 2, 3].map(i => cord(240 + i * 275, 92 - i % 2 * 10, 515 + i * 275, 82 + i % 2 * 10, 4, 1)).join('');
  if (!d && !f.crewGone) s += HS('screen', 'The big screen', screen6(f.screen));
  if (!d) s += HS('gap', 'Behind the scenery', P('M2246 210h260v276h-244z', '#1a1830', 'opacity=".72"') + T(2350, 262, 26, 'Staff', '#fff8ee') + P('M2322 288h34v-13l25 23-25 23v-13h-34z', '#fff8ee'));
  if (set) s += HS('chair', 'The Marshal’s chair', G(p.chair ?? 350, 566, guestChair(0, 0)));
  if (!f.guestGone && !d) s += HS('nabi', 'Nabi the cat', G(350, 502, `<g transform="scale(.95)">${Who.nabi()}</g>`));
  if (d) s += HS('nabi', 'Nabi the cat', G(N6.nabi, 592, `<g transform="scale(1.1)">${Who.nabi()}</g>`));
  s += HS('ri', S.form === 'blank' && !d ? 'A resident' : 'Leader Ri', G(p.ri, 580, `<g transform="scale(1.12)">${riArt6(d && !f.rdone ? 1 : 0)}</g>`));
  s += HS('jin', 'Comrade Jin', man(p.jin, 576, 'jin', 1.12, d && !f.jdone ? 1 : 0)) + HS('oh', 'The Oh family', man(p.oh, 574, 'oh', 1.12, d && !f.odone ? 1 : 0) + man(p.mrs, 578, 'mrs', 1.12, d && !f.odone ? 1 : 0));
  if (set) s += HS('table', 'The feast', `<g transform="translate(${742 - 444 * 1.12} ${592 - 542 * 1.12}) scale(1.12)">${table(S)}</g>`);
  if (d || f.seatOff) s += HS('seat', 'A folding stool', G(p.seat, 588, `<g transform="scale(1.15)">${stool(0, 0)}</g>`));
  if (f.pak) s += G(p.seat, 582, `<g transform="scale(1.15)">${openUmb(0, 0)}</g>`) + lan('oh', p.seat, 536, S, .85);
  s += HS('gran', 'Grandma Sun-hee', man(p.gran, 584, 'gran', 1.05, d && !f.gdone ? 1 : 0));
  if (!told && (d || S.form === 'cheerful' || f.min)) s += HS('min', 'Min-ho', G(p.min, 586, `<g transform="scale(1.12)">${Who.min(d && !f.kdone && S.form !== 'cheerful' ? 1 : 0) + (S.form === 'cheerful' && !d ? sash : '')}</g>`));
  if (!d && !f.crewGone) s += HS('dir', 'The director', man(f.screen === 'un' ? 1870 : p.dir, 584, 'dir', 1.12)) + HS('cam', 'The camera', G(f.screen === 'un' ? 1990 : p.cam, 598, `<g transform="scale(1.2)">${camera(0, 0, S.roll)}</g>`));
  const glows = [], put = (k, x, y, r) => { s += lan(k, x, y, S, 1.15); glows.push([x, y - 30, r]); };
  if (d) { if (f.gdone) put('gran', p.gran + 74, 600, 240); if (f.jdone) put('jin', p.jin + 88, 600, 250); if (f.rdone) put('ri', p.ri - 78, 600, 235); if (f.pak) glows.push([p.seat, 450, 310]); if (f.kdone) glows.push([p.min, 480, 170]); if (f.blit) glows.push([boraX() + 40, 540, 190]); }
  else { const show = { star1: 1, star2: 1, boom1: f.fire || S.strike, boom2: f.fire || S.strike, cloud: f.moon || S.strike, deg: 1, seat: 1, lamp: told, me: S.form === 'mine' }; for (const k in show) if (show[k] && !off(k)) s += sticker6(k, S); }
  if (d) {
    s += `<g pointer-events="none"><defs><radialGradient id="hole"><stop stop-color="#000"/><stop offset=".45" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><linearGradient id="dk" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#0b0a1c" stop-opacity="0"/><stop offset=".78" stop-color="#0b0a1c" stop-opacity=".58"/></linearGradient><mask id="mk"><rect x="-60" y="-420" width="${FW6 + 120}" height="1700" fill="#fff"/>${glows.map(g => C(g[0], g[1], g[2], 'url(#hole)')).join('')}</mask></defs><rect x="-60" y="-420" width="${FW6 + 120}" height="1700" fill="${f.moonlit ? 'url(#dk)' : '#0b0a1c'}" opacity="${f.moonlit ? 1 : .84}" mask="url(#mk)"/>`;
    if (f.kdone && !f.cut) s += L(`M${p.min + 34} 520Q500 330 640 150`, '#fff', 1.4, 'opacity=".5"');
    if (f.kdone) s += `<g transform="translate(${f.cut ? 830 : 640} ${f.cut ? 120 : 146}) scale(${f.cut ? .24 : .5}) rotate(12)">${C(0, 60, 120, 'url(#gl)')}${kiteArt(KITE)}${C(0, 72, 12, '#ffd98f')}</g>`;
    if (told && !f.kdone) s += '</g>' + HS('min', 'Min-ho’s kite', G(420, 520, `<g transform="rotate(-9)">${kiteArt(KITE)}</g>`)) + '<g>'; s += '</g>';
  } else if (!f.noDrop) s += R(-60, -420, FW6 + 120, 1700, '#ffb347', 0, 'opacity=".09" pointer-events="none"');
  return s;
}
const get6 = o => new Proxy(o, { get: (t, k) => { const v = t[k]; return typeof v === 'function' ? v() : v; } });
const at6 = (k, dx = 0) => () => (S.dark ? N6 : P6)[k] + dx, dn = (a, b) => () => S.dark ? b : a;
WIDE.front = { w: FW6, far: 2310, draw: front6, enter: { back: 2200 },
  who: get6({ gran: at6('gran'), jin: at6('jin'), ri: at6('ri'), min: at6('min'), oh: at6('oh'), mrs: at6('mrs'), dir: 1500, prop: 1950, un: 1612, spk: 1612, bora: () => boraX() }),
  stand: get6({ stairs: 200, thermo: 250, chair: 440, nabi: dn(440, 1580), table: 830, screen: 1420, cam: 1780, gap: 2270, hotel: 2030, hill: 1180, tower: 560, seat: dn(1300, 1410), min: at6('min', 86), ri: at6('ri', 78), jin: () => S.dark ? N6.jin - 124 : 830, oh: () => S.dark ? N6.oh - 84 : 1040, gran: () => S.dark ? N6.gran - 128 : 1190, dir: 1398,
    'stk:star1': 290, 'stk:star2': 1240, 'stk:boom1': 610, 'stk:boom2': 1010, 'stk:cloud': 1935, 'stk:deg': 214, 'stk:seat': 1300, 'stk:lamp': 580, 'stk:me': 1320 }),
  marks: get6({ gran: () => [S.dark ? N6.gran : P6.gran, 334], jin: () => [S.dark ? N6.jin : P6.jin, 306], oh: () => [S.dark ? 996 : 935, 322], ri: () => [S.dark ? N6.ri : P6.ri, 296], min: () => [S.dark ? N6.min : P6.min, 392], dir: [1500, 316], gap: [2350, 226], ...Object.fromEntries(Object.entries(STK6).map(([k, v]) => ['stk:' + k, [v[1] + 40, Math.max(258, v[2] - 40)]])) }) };

// ---- behind it ----
function back6(S) {
  const f = S.f; let s = sky6(S, BW6) + HS('hill', 'The house on the hill', hill6(1330, 290)) + blocks6(BW6) + floor6(BW6, '#6d6875', '#57525f');
  s += HS('tank', 'Water tank', E(180, 566, 130, 14, '#0003') + R(80, 470, 16, 96, '#4d4a57') + R(262, 470, 16, 96, '#4d4a57') + R(60, 250, 238, 236, '#5d8a90', 18) + R(200, 250, 98, 236, '#4f787e', 18) + [300, 362, 424].map(y => L(`M62 ${y}h234`, '#446a70', 4)).join('') + E(179, 252, 119, 18, '#6f9ea4') + T(160, 410, 34, '물', '#d6e7e8'));
  s += L('M360 214Q500 250 650 210', '#b9b2bd', 3) + L('M360 206v290M650 204v292', '#5a4a40', 9) + HS('coats', 'Washing', G(-20, -50, `<g transform="scale(1.32) translate(20 0)">${P('M280 218h44l10 66-10 4-6-20v54h-32v-54l-6 20-10-4z', '#a2566a') + P('M350 222h44l10 70-10 4-6-20v60h-32v-60l-6 20-10-4z', '#75805e') + P('M414 216h26l8 40-8 3-4-12v34h-18v-34l-4 12-8-3z', '#4a7fb0')}</g>`));
  s += [700, 890].map(x => R(x, 96, 180, 460, '#a98a62', 2) + R(x, 96, 180, 14, '#7a5a3b') + R(x, 542, 180, 14, '#7a5a3b') + R(x, 96, 14, 460, '#7a5a3b') + R(x + 166, 96, 14, 460, '#7a5a3b') + L(`M${x + 12} 536L${x + 168} 118`, '#7a5a3b', 11)).join('') + HS('flat', 'Back of the scenery', [9, 11, 12, 13, 14].map((n, i) => T(748 + i % 2 * 84, 262 + (i / 2 | 0) * 46, 30, n + '동', '#4a3324') + (n < 14 ? L(`M${716 + i % 2 * 84} ${252 + (i / 2 | 0) * 46}h64`, '#b03a2e', 4) : '')).join('') + T(980, 262, 20, 'This side: city', '#4a3324'));
  s += HS('gen', 'Generator', E(720, 588, 100, 12, '#0003') + R(630, 498, 172, 84, '#c98a2e', 8) + R(630, 498, 172, 18, '#a87022', 8) + [0, 1, 2, 3, 4].map(i => L(`M${652 + i * 12} 530v34`, '#7a5118', 5)).join('') + C(762, 548, 18, '#3b3a44') + L('M762 548l9-10', '#ff3b30', 4) + L('M800 570q90 30 180 6t240 14', '#2b2a2e', 7));
  s += HS('card', 'Cardboard neighbors', [0, 1, 2, 3].map(i => G(1080 + i * 32, 572 - i % 2 * 8, P('M-26 0v-74q-9-32 26-36 35 4 26 36V0z', ['#e9c9b2', '#d9b8c4', '#c5d3c0', '#c9c3dd'][i]) + C(0, -78, 19, '#f3dcc4') + smile(0, -80, .78))).join(''));
  s += HS('board', 'The fuse board', L('M392 560V420M508 560V420', '#5a4a40', 9) + R(376, 372, 148, 112, '#59565f', 8) + [0, 1, 2, 3, 4, 5].map(i => R(394 + i % 3 * 42, 388 + (i / 3 | 0) * 46, 28, 36, f.hotel ? '#77716e' : '#ffd34d', 4)).join(''));
  s += HS('prop', 'Props', man(1000, 588, 'prop', 1.12));
  if (!is('told', 'cheerful') && !f.min) s += HS('min', 'Min-ho', man(1250, 588, 'min', 1.12, 1));
  s += HS('front', 'Back to the festival', P('M1400 210h160v276h-150z', '#ffb691', 'opacity=".95"') + T(1452, 262, 24, 'Front', '#7d2a2a') + P('M1470 288h-34v-13l-25 23 25 23v-13h34z', '#7d2a2a'));
  return s;
}
WIDE.back = { w: BW6, far: 1420, draw: back6, enter: { front: 1370 }, who: { prop: 1000, min: 1250, bora: 1000 }, stand: { tank: 330, coats: 560, gen: 850, flat: 790, card: 1160, prop: 900, min: 1165, front: 1400, hill: 1330, board: 560 }, marks: { prop: [1000, 336], min: [1250, 392], front: [1452, 226], board: [450, 356] } };

// ---- the engine, for rooms that are wide ----
render = function (keep) {
  document.body.classList.toggle('dark', S.dark); const w = WIDE[S.scene], sc = $('#scroll'), f = S.f, lampOn = S.dark && f.blit;
  const me = `<g id="bora" style="transform:translate(${boraX()}px,594px)" pointer-events="none">${gotArt()}${lampOn ? C(42, -40, 130, 'url(#gl)') : ''}<g class="bob">${hero()}${f.lamp && !S.dark && !S.strike ? G(44, -56, stageLamp(0, 0, '#ff7a5c', .7)) : ''}${lampOn ? G(44, -14, `<g transform="scale(.85)">${Lan.bora()}</g>`) : ''}</g></g>`;
  sc.innerHTML = `<svg ${canvasOf()} role="group" aria-label="${S.scene === 'front' ? 'The roof of Building 14' : 'Behind the scenery'}">${w.draw(S)}${me}${busy ? '' : goal().filter(k => w.marks[k]).map(k => mark(...w.marks[k])).join('')}</svg>`;
  S.land = ''; hud(); if (!keep) idle();
};
follow = () => {};
hit = async function (id, el) {
  if (id.startsWith('stk:')) return S.next === 'morning' ? 0 : peel(el);
  if (busy || !D[id] || S.next === 'morning') return; busy = true; const my = run; Snd.init();
  const b = $('#bora'), from = S.bx, to = Game.standAt(id); if (to) S.bx = to; b.style.transform = `translate(${boraX()}px,594px)`; b.classList.add('walk'); await stroll(b, from); if (my !== run) return; render(1); $('#panel').innerHTML = '';
  await D[id](); if (my !== run || S.next === 'end') return; busy = false; render(); save();
};
