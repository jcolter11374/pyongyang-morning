// The roof of Building 14, twice: the festival as the camera sees it, and the roof.
// Needs art.js, cast2.js and kite.js.

// What the player drew on the kite in act three, if this browser has it.
let KITE = ''; try { const k = localStorage.getItem('pyongyang-morning-kite') || ''; if (/^data:image\/png;base64,[\w+/=]+$/.test(k)) KITE = k; } catch (e) {}

// ---- people who arrive in act six ----
Object.assign(Who, {
  // The director: big quilted coat, beret, scarf, a megaphone that is mostly used for leaning on.
  dir: (m) => E(0, 0, 48, 8, '#0002') + R(-18, -40, 14, 38, '#3b3a44', 4) + R(4, -40, 14, 38, '#33323b', 4) + R(-23, -9, 20, 10, '#231d26', 5) + R(3, -9, 20, 10, '#231d26', 5)
    + P('M-38-132q38-14 76 0l8 100q-46 12-92 0z', '#6d5a86') + P('M8-140q18 2 30 8l8 100q-18 5-36 6z', '#5b4a72') + [-108, -84, -60].map(y => L(`M-40 ${y}q40 9 80 0`, '#574569', 2)).join('')
    + L('M-36-124q-20 28-2 50', '#6d5a86', 18) + L('M36-124q24 22 20 44', '#5b4a72', 18) + C(-36, -72, 9, '#e3b993') + C(56, -76, 9, '#e3b993')
    + G(62, -84, `<g transform="rotate(-24)">${P('M-8-7L34-20v40L-8 7z', '#f2efe8') + P('M34-20h7v40h-7z', '#d9322e') + R(-16, -5, 9, 10, '#d9322e', 2)}</g>`)
    + P('M-24-140q24 14 48 0l3 16q-27 14-54 0z', '#e0b04a') + P('M10-132l8 44 13-3-8-44z', '#c79a3a')
    + E(0, -166, 28, 28, '#e9bf9b') + P('M-29-168q-3 14 3 24l4-22zM29-168q3 14-3 24l-4-22z', '#5b4d4a') + P('M-36-180q-2-26 40-26 34 2 32 20-30-6-72 6z', '#2f3340') + C(6, -207, 4, '#2f3340') + face(-160, 28, m)
    + L('M-19-172q5-3 9 0M10-172q5-3 9 0', '#5b4d4a', 2.6) + L('M-18-150q4 3 9 2M18-150q-4 3-9 2', '#c39172', 2),
  // Props: young, tool belt, cable over one shoulder. Everything on the roof belongs on Props's list.
  prop: (m) => E(0, 0, 40, 8, '#0002') + R(-17, -44, 13, 42, '#6b6a5c', 4) + R(4, -44, 13, 42, '#5e5d50', 4) + R(-22, -9, 19, 10, '#33292a', 5) + R(3, -9, 19, 10, '#33292a', 5)
    + P('M-30-122q30-12 60 0l4 80q-34 9-68 0z', '#b0564c') + P('M6-127q14 1 24 5l4 80q-14 4-28 5z', '#994840') + R(-35, -56, 70, 11, '#5a4030', 3) + R(-28, -52, 12, 20, '#7a5a40', 2) + R(14, -52, 15, 17, '#7a5a40', 2)
    + L('M-27-114q-18 24-4 46', '#b0564c', 15) + L('M27-114q18 24 4 46', '#994840', 15) + C(-32, -64, 8, '#f0c4a4') + C(32, -64, 8, '#f0c4a4')
    + [0, 5, 10].map(d => L(`M${-26 + d}-118q50 20 ${46 - d} 66`, '#2b2a2e', 3.4)).join('')
    + E(0, -146, 26, 27, '#f1c7a6') + P('M-28-146q-2-24 4-28h48q6 6 4 28-8-10-28-10t-28 10z', '#3a2a2c') + P('M-29-160q2-24 29-24t29 24q-29-9-58 0z', '#4f7a72') + P('M-6-166q24-8 44 4-20-2-42 4z', '#3f655e') + face(-141, 26, m)
});
// Ri with nothing left to carry: no armband, no clipboard.
Who.ri0 = (m) => { const a = Who.ri(m), clip = G(-10, -90, R(-22, -20, 40, 50, '#8a5c3b', 4) + R(-18, -14, 32, 40, '#fbf6ec', 1) + L('M-12-6h20M-12 2h20M-12 10h13', '#a39a90', 2) + R(-9, -23, 14, 7, '#c9c9c9', 2)); return a.replace(clip, '').replace(R(-51, -122, 21, 15, '#d9322e', 2), ''); };
Object.assign(Bust, { dir: '-50 -216 100 100', prop: '-46 -192 92 92', ri0: Bust.ri });
const sash = P('M-22-90L18-42l9-5L-12-95z', '#d9322e') + P('M-22-90L18-42l3-2L-19-93z', '#ffd34d');

// ---- stickers the festival brought with it ----
Object.assign(StkArt, {
  cloud: P('M-70 20q-22-34 16-40 4-34 42-26 34-18 46 16 40 0 32 36-4 18-26 18h-86q-18 0-24-4z', '#ffffff') + P('M-70 20q30 8 60 4h86q-6 6-20 6h-96q-22 0-30-10z', '#cfe3f2') + smile(0, -2, 1.1),
  boy: P('M-44 86q0-46 44-46t44 46z', '#42b9f5') + E(0, 0, 44, 44, '#ffd9b8') + P('M-46-6q0-44 46-44t46 44q-14-16-24-12-10 6-22 0-16-6-22 0-12-2-24 12z', '#4a3530') + smile(0, 6, 1.4) + P('M-14 50l14 12 14-12z', '#fff'),
  star: P('M0-34l10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z', '#ffd34d') + smile(0, 0, .62),
  lamp: L('M0-62v16', '#7d3b3b', 4) + P('M-34-40h68q16 40 0 80h-68q-16-40 0-80z', '#ff7a5c') + R(-24, -48, 48, 10, '#b03a2e', 3) + R(-24, 38, 48, 10, '#b03a2e', 3) + smile(0, 0, 1.2),
  boomA: [...Array(12)].map((_, i) => `<path d="M-4-14L0-52 4-14z" fill="${i % 2 ? '#ff6f91' : '#ffd34d'}" transform="rotate(${i * 30})"/>`).join('') + C(0, 0, 18, '#ffd34d') + smile(0, -2, .6),
  boomB: [...Array(12)].map((_, i) => `<path d="M-4-14L0-52 4-14z" fill="${i % 2 ? '#42b9f5' : '#c86bff'}" transform="rotate(${i * 30})"/>`).join('') + C(0, 0, 18, '#bff0ff') + smile(0, -2, .6),
  boomC: [...Array(12)].map((_, i) => `<path d="M-4-14L0-52 4-14z" fill="${i % 2 ? '#7bd88f' : '#ff9d2e'}" transform="rotate(${i * 30})"/>`).join('') + C(0, 0, 18, '#fff3b0') + smile(0, -2, .6),
  grin: E(0, 0, 13, 9, '#ff6f91') + L('M-7-1q7 7 14 0', '#fff', 3.4)
});

// ---- lanterns ----
const cord = (x1, y1, x2, y2, n, on) => { let s = L(`M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 46} ${x2} ${y2}`, '#3a2e3e', 2.4); for (let i = 1; i <= n; i++) { const t = i / (n + 1), u = 1 - t, x = u * u * x1 + 2 * u * t * (x1 + x2) / 2 + t * t * x2, y = u * u * y1 + 2 * u * t * (Math.max(y1, y2) + 46) + t * t * y2; s += stageLamp(x, y, ['#ff7a5c', '#ffb52e', '#ff6f91', '#7bd0c0'][i % 4], .62, on); } return s; };
const stageLamp = (x, y, c, s = 1, on = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + (on ? C(0, 26, 46, c, 'opacity=".22"') : '') + P('M-18 6h36q12 20 0 40h-36q-12-20 0-40z', c) + R(-13, 0, 26, 7, '#7d3b3b', 2) + R(-13, 45, 26, 7, '#7d3b3b', 2) + L('M0 0v-8', '#7d3b3b', 2.4) + (on ? E(0, 26, 11, 14, '#fff3cf', 'opacity=".75"') : '') + smile(0, 24, .5) + '</g>';
const flick = (x, y, s = 1) => G(x, y, `<g class="fl">${P('M0-20q8 11 0 20-8-8 0-20z', '#ffc85a', `transform="scale(${s})"`)}</g>`);
// The real ones. Each is made of something somebody kept.
const Lan = {
  bora: () => C(0, -26, 60, 'url(#gl)') + P('M-19-52l19 6 19-6v46l-19 6-19-6z', '#ffe9b8') + P('M0-46l19-6v46L0 0z', '#f6d488') + R(-13, -40, 9, 5, '#d9322e', 1, 'opacity=".5"') + L('M-15-28l12 4M-15-20l12 4', '#c9913f', 1.6, 'opacity=".7"') + flick(0, -14, .8) + L('M-19-52q19-24 38 0', '#6d4a2e', 2),
  gran: () => C(0, -26, 60, 'url(#gl)') + P('M-22-50h44l5 48h-54z', '#ffefc9') + [-40, -31, -22, -13].map((y, i) => L(`M-14 ${y}h${[26, 20, 28, 16][i]}`, '#a8703a', 1.7, 'opacity=".75"')).join('') + flick(0, -3, .7),
  jin: (S) => C(0, -26, 74, 'url(#gl)') + R(-24, -50, 48, 48, '#8c9296', 4) + R(4, -50, 20, 48, '#747a7f', 4) + E(0, -50, 24, 6, '#5b6064') + (S.holes || []).map(h => C(-24 + h[0] * 48, -48 + h[1] * 44, 1.9, '#ffe08a')).join(''),
  ri: () => C(0, -26, 60, 'url(#gl)') + [0, 1, 2, 3, 4, 5].map(i => R(-23 + i * 8, -50 + i % 2 * 2, 7.2, 48, i % 2 ? '#ffe7b0' : '#fff0cb', 1) + L(`M${-19.500 + i * 8}-44v${24 + i * 3}`, '#8b7a69', 1.2)).join('') + L('M-24-50h48M-24-3h48', '#8a5c3b', 3) + flick(0, -4, .6),
  oh: () => C(0, -20, 54, 'url(#gl)') + R(-16, -38, 32, 36, '#cfe3dc', 7, 'opacity=".7"') + R(-13, -44, 26, 8, '#b9a27a', 2) + flick(0, -8, 1)
};
const lan = (k, x, y, S, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" pointer-events="none">${Lan[k](S)}</g>`;
const glow = '<radialGradient id="gl"><stop stop-color="#ffcf7a" stop-opacity=".6"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>';

// ---- what is really there ----
const FAR = [[64, 300], [210, 322], [402, 290], [566, 334], [142, 352], [480, 356], [640, 300], [300, 338], [690, 352], [34, 344], [530, 296], [250, 300]];
function realSky(S, id = 'rs') {
  const st = [...Array(80)].map((_, i) => C((i * 137.5) % 1000, (i * 61.8) % 235, i % 7 ? 1.1 : 1.9, '#fff', `opacity="${.35 + i % 5 * .12}"`)).join('');
  let s = `<defs>${glow}<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#11122a"/><stop offset="1" stop-color="#37345e"/></linearGradient></defs>` + R(0, 0, 1000, 440, `url(#${id})`) + (S.dark || S.f.noDrop ? st : `<g opacity=".25">${st}</g>`);
  s += C(720, 62, 60, '#f3efdc', 'opacity=".08"') + C(720, 62, 27, '#f3efdc') + C(711, 55, 5, '#dcd6bd') + C(729, 70, 7, '#dcd6bd') + C(730, 50, 3, '#dcd6bd');
  s += P('M700 400q90-150 200-160t140 60v140H700z', '#1b1a35');
  s += G(880, 236, C(0, 0, 90, '#ffd977', 'opacity=".13"') + R(-36, -16, 72, 36, '#ffe9ae') + P('M-43-16L0-38 43-16z', '#f3c65c') + [-26, -9, 9, 26].map(x => R(x - 3, -11, 6, 28, '#ffc83d')).join(''));
  [[0, 280, 90], [98, 306, 80], [186, 284, 74], [268, 316, 96], [372, 270, 74], [454, 312, 86], [548, 286, 70], [626, 320, 100], [734, 346, 90], [832, 360, 120], [958, 340, 60]].forEach(([x, y, w], i) => { s += R(x, y, w, 440 - y, i % 2 ? '#1c1b34' : '#201f3b'); for (let a = 0; a < Math.floor((w - 12) / 16); a++) for (let b = 0; b < 6; b++) s += R(x + 9 + a * 16, y + 12 + b * 17, 7, 9, '#15142a'); });
  FAR.slice(0, S.far || 0).forEach(([x, y]) => s += G(x, y, C(0, 0, 13, 'url(#gl)') + C(0, 0, 2.6, '#ffd98f')));
  return s;
}
const wall = (c = '#6d6875', d = '#57525f') => R(0, 398, 1000, 40, c) + R(0, 392, 1000, 10, '#7f7a87') + R(0, 436, 1000, 170, d) + L('M0 508h1000M160 438l-60 162M420 438l-10 162M680 438l30 162M900 438l70 162', '#4b4753', 2);
const hut = (S) => HS('stairs', 'Stairs down', R(0, 206, 108, 236, '#827a86') + R(-6, 196, 122, 14, '#9a929d', 3) + R(22, 268, 62, 172, '#3f6d6a', 3) + R(30, 276, 46, 70, '#355c59', 2) + C(74, 356, 4, '#e8c867') + T(53, 256, 20, '옥상', '#fff8ee')) + thermoSmall(96, 330, S);
const thermoSmall = (x, y, S) => HS('thermo', 'Thermometer', G(x, y, `<g transform="scale(.62)">${R(-19, -62, 38, 124, '#f6efe3', 8, 'stroke="#8c6b50" stroke-width="3"') + R(-4, -50, 8, 70, '#d8cfc2', 4) + R(-4, 18, 8, 10, '#c8322f', 4) + C(0, 27, 9, '#c8322f') + T(0, 56, 21, '-4°', '#3a2430')}</g>`));

// ---- what the camera sees ----
function backdrop() {
  let s = R(126, 74, 760, 334, '#8a5c3b', 3) + `<svg x="132" y="80" width="748" height="322" viewBox="0 0 748 322">` + R(0, 0, 748, 322, '#ff9d7e') + [...Array(20)].map((_, i) => `<path d="M374 330L344-400h60z" fill="#ffb691" transform="rotate(${i * 18} 374 330)"/>`).join('');
  const cs = ['#ffd34d', '#ff6f91', '#7bd0c0', '#ffb52e', '#c86bff'];
  for (let i = 0; i < 11; i++) { const x = i * 70 - 12, h = 120 + (i * 53) % 90; s += R(x, 322 - h, 62, h, cs[i % 5]); for (let a = 0; a < 3; a++) for (let b = 0; b < Math.floor(h / 26); b++) s += R(x + 9 + a * 16, 322 - h + 12 + b * 24, 11, 14, '#fff8d8', 2); s += smile(x + 31, 322 - h - 12 + 34, .1); }
  return s + T(374, 66, 40, '등불의 밤', '#fff8ee') + T(374, 96, 21, 'Every window is lit', '#7d2a2a') + '</svg>' + [250, 506, 760].map(x => L(`M${x} 80v322`, '#0001', 2)).join('');
}
const guestChair = (x, y) => G(x, y, E(0, 6, 76, 10, '#0003') + R(-66, -12, 132, 16, '#b03a2e', 3) + P('M-40-168q40-34 80 0v104h-80z', '#d9a21f') + P('M-31-160q31-24 62 0v92h-62z', '#b92e3a') + P('M-46-66h92v22h-92z', '#d23c48') + R(-46, -46, 10, 36, '#d9a21f', 2) + R(36, -46, 10, 36, '#d9a21f', 2) + R(-56, -98, 14, 40, '#d9a21f', 5) + R(42, -98, 14, 40, '#d9a21f', 5) + P('M-36-66q30-14 74-2v32q-40 8-66-2z', '#fff3e0', 'opacity=".9"') + C(0, -186, 9, '#ffd34d'));
const food = {
  buns: (x, y) => G(x, y, E(0, -2, 38, 6, '#e9dfcf') + [[-20, -14], [0, -14], [20, -14], [-10, -30], [10, -30], [0, -44]].map(a => C(...a, 12, '#fff6e6') + C(a[0], a[1] - 9, 2, '#e8c9a8')).join('') + G(22, -40, `<g transform="rotate(20)">${R(-9, -6, 18, 12, '#fffaf0', 1) + T(0, 4, 9, 'WAX', '#8b7a69')}</g>`)),
  pears: (x, y) => G(x, y, R(-28, -46, 56, 46, '#c9b28a', 2) + [[-14, -14], [10, -13], [-3, -30]].map(a => E(...a, 12, 14, '#e5c04a')).join('') + L('M-28-46h56v46h-56z', '#8a6b43', 3) + L('M0 0l12 12', '#8a6b43', 3)),
  fish: (x, y) => G(x, y, E(0, -2, 50, 6, '#e9dfcf') + P('M-44-20q40-34 74 0l18-14v28l-18-14q-34 34-74 0z', '#a9bcc6') + L('M-12-30q8 10 0 20M4-31q8 11 0 22M20-28q6 8 0 16', '#7d95a1', 2.4) + C(-30, -22, 3, '#33222b') + L('M-44-2h92', '#b9a27a', 2, 'stroke-dasharray="4 5"')),
  bowls: (x, y) => G(x, y, [0, 1, 2, 3].map(i => P(`M-26 ${-i * 13}q4-18 26-18t26 18z`, i % 2 ? '#f4efe6' : '#e2dace') + L(`M-20 ${-i * 13 - 5}h40`, '#4a7fb0', 2)).join('')),
  persimmon: (x, y) => G(x, y, R(-20, -52, 40, 50, '#fffaf0', 2, 'stroke="#d8cdb6" stroke-width="2"') + C(0, -30, 13, '#f0862e') + P('M-10-39q10-7 20 0-10 5-20 0z', '#5f8a56') + T(0, -7, 8, '감', '#3a2430') + L('M-4-2l-8 2M4-2l8 2', '#8a6b43', 3))
};
const table = (S) => R(346, 502, 12, 40, '#6b3f28', 3) + R(530, 502, 12, 40, '#6b3f28', 3) + P('M330 482h228v16l-8 20-14-12-14 12-16-12-16 12-16-12-16 12-16-12-16 12-16-12-16 12-16-12-14 12-10-20z', '#fff1e0') + R(330, 478, 228, 9, '#ffe2c4', 3) + (S.f.feast ? food.bowls(362, 480) + food.buns(412, 480) + food.persimmon(456, 481) + food.pears(494, 480) + food.fish(536, 480).replace('translate(536 480)', 'translate(534 480) scale(.7)') : food.buns(380, 480) + food.persimmon(500, 481));
const camera = (x, y, on) => G(x, y, L('M0-110L-34 0M0-110L30 0M0-110v106', '#2b2a2e', 7) + R(-42, -164, 80, 54, '#3b3a44', 6) + C(-14, -176, 20, '#2b2a2e') + C(20, -174, 17, '#2b2a2e') + C(-14, -176, 7, '#59565f') + C(20, -174, 6, '#59565f') + P('M-42-150l-26-10v36l26-10z', '#59565f') + C(28, -152, 5, on ? '#ff3b30' : '#6b2b2b') + (on ? C(28, -152, 12, '#ff3b30', 'opacity=".3"') : ''));
const stool = (x, y) => G(x, y, L('M-22-40L18 0M22-40L-18 0', '#6b4a34', 6) + R(-28, -46, 56, 9, '#5f7a5a', 3) + L('M-20-42h38', '#4b6347', 2, 'stroke-dasharray="4 5"'));
const openUmb = (x, y) => G(x, y, C(0, -96, 150, 'url(#gl)') + L('M0-40V-172', '#4a3a3a', 5) + P('M-86-132q12-56 86-58 74 2 86 58-14-10-28 0-15-10-29 0-15-10-29 0-15-10-29 0-15-10-29 0-14-10-28 0z', '#6d7fc0') + P('M-29-132q2-44 29-58 27 14 29 58-15-10-29 0-15-10-29 0z', '#93a4dd') + L('M0-60v-1', '#4a3a3a', 5));

const HOME = { ri: 285, jin: 420, oh: 494, mrs: 540, gran: 645, seat: 772, dir: 868, min: 330 };
const DARKAT = { min: 200, jin: 335, oh: 455, mrs: 512, gran: 640, seat: 765, ri: 880 };
const riArt = (S, m) => (S.form === 'blank' ? Who.ri0(m) : Who.ri(m)) + (S.f.mouth ? '' : G(0, -157, `<g class="ol">${StkArt.grin}</g>` + StkArt.grin));

function frontScene(S, me) {
  const f = S.f, d = S.dark, set = !f.noTable, p = d ? DARKAT : HOME, told = S.form === 'told', off = id => S.ret.includes(id);
  let s = realSky(S) + wall(d || f.noDrop ? '#4c4a5c' : '#8a7f88', d || f.noDrop ? '#3f3d4e' : '#7a6f78') + hut(S);
  if (!f.noDrop) s += L('M118 90L70 430M892 90l40 340', '#6b4a34', 6) + backdrop() + [0, 1, 2].map(i => cord(110 + i * 262, 60 - i % 2 * 8, 372 + i * 262, 52 + i % 2 * 8, 4, 1)).join('') + (f.moon ? L('M250 408V150', '#8a5c3b', 5) + G(250, 146, C(0, 0, 60, '#fff3b0', 'opacity=".35"') + C(0, 0, 38, '#ffe58a') + smile(0, -2, 1.3)) : '');
  if (!d) s += HS('gap', 'Behind the scenery', P('M900 130h100v300h-92z', '#1a1830', 'opacity=".55"') + T(952, 168, 16, 'Staff', '#fff8ee') + P('M940 184h20v-8l16 14-16 14v-8h-20z', '#fff8ee'));
  if (set) s += HS('chair', 'A chair', guestChair(188, 512));
  if (!f.guestGone && !d) s += HS('nabi', 'Nabi the cat', G(188, 452, `<g transform="scale(.86)">${Who.nabi()}</g>`));
  if (d) s += HS('nabi', 'Nabi the cat', G(822, 566, Who.nabi()));
  s += HS('ri', S.form === 'blank' ? 'A resident' : 'Leader Ri', G(p.ri, d ? 520 : 510, riArt(S, d && !f.rdone ? 1 : 0)));
  s += HS('jin', 'Comrade Jin', G(p.jin, d ? 520 : 498, Who.jin(d && !f.jdone ? 1 : 0)));
  s += HS('oh', 'The Oh family', G(p.mrs, d ? 516 : 494, Who.mrs(d && !f.odone ? 1 : 0)) + G(p.oh, d ? 520 : 498, Who.oh(d && !f.odone ? 1 : 0)));
  if (set) s += HS('table', 'The feast', table(S));
  if (d || f.seatOff) s += HS('seat', 'A folding stool', stool(p.seat, 528)); 
  if (f.pak) s += openUmb(p.seat, 520) + lan('oh', p.seat, 484, S, .7);
  s += HS('gran', 'Grandma Sun-hee', G(p.gran, 540, Who.gran(d && !f.gdone ? 1 : 0)));
  if (!told && (d || S.form === 'cheerful' || f.min)) s += HS('min', 'Min-ho', G(p.min, d ? 534 : 560, Who.min(d && !f.kdone && S.form !== 'cheerful' ? 1 : 0) + (S.form === 'cheerful' ? sash : '')));
  if (!d && !f.crewGone) s += HS('dir', 'The director', G(p.dir, 540, Who.dir())) + HS('cam', 'The camera', camera(950, 590, S.roll));
  // lanterns that have been lit
  const glows = [];
  const put = (k, x, y, r, sc) => { s += lan(k, x, y, S, sc); glows.push([x, y - 26, r]); };
  if (d) { if (f.gdone) put('gran', p.gran + 74, 566, 190); if (f.jdone) put('jin', p.jin - 40, 562, 200); if (f.rdone) put('ri', p.ri + 24, 566, 185); if (f.pak) glows.push([p.seat, 430, 250]); if (f.kdone) glows.push([p.min, 470, 120]); }
  if (!d) {
    [['star1', 'star', 176, 34, -8, .8], ['star2', 'star', 604, 32, 9, .75], ['boom1', 'boomA', 330, 42, 0, .8], ['boom2', 'boomB', 470, 40, 12, .8]].forEach(a => { if (a[0][0] === 's' || f.fire) s += off(a[0]) ? '' : stk6(a, S); });
    if (f.moon && !off('cloud')) s += stk6(['cloud', 'cloud', 720, 62, 2, .8], S);
    if (!off('deg')) s += stk6(['deg', 'deg', 92, 330, -7, .62], S);
    if (!off('seat')) s += stk6(['seat', 'flower', p.seat, 500, -2, .56], S);
    if (told && !off('lamp')) s += stk6(['lamp', 'boy', p.min, 494, -4, .82], S);
    if (S.form === 'mine' && !off('me')) s += stk6(['me', 'star', 592, 566, 8, .9], S);
  }
  if (me) s += me;
  if (d) {
    s += `<defs><radialGradient id="hole"><stop stop-color="#000"/><stop offset=".45" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><mask id="mk"><rect width="1000" height="600" fill="#fff"/>${glows.map(g => C(g[0], g[1], g[2], 'url(#hole)')).join('')}</mask></defs>` + `<linearGradient id="dk" x1="0" y1="0" x2="0" y2="1"><stop offset=".36" stop-color="#0b0a1c" stop-opacity="0"/><stop offset=".72" stop-color="#0b0a1c" stop-opacity=".56"/></linearGradient><rect width="1000" height="600" fill="${f.moonlit ? 'url(#dk)' : '#0b0a1c'}" opacity="${f.moonlit ? 1 : .82}" mask="url(#mk)" pointer-events="none"/>`;
    if (f.kdone && !f.cut) s += L(`M${p.min + 32} 486Q330 300 430 96`, '#fff', 1.1, 'opacity=".5" pointer-events="none"');
    if (f.kdone) s += `<g transform="translate(${f.cut ? 560 : 430} ${f.cut ? 52 : 92}) scale(${f.cut ? .16 : .34}) rotate(12)" pointer-events="none">${C(0, 60, 120, 'url(#gl)')}${kiteArt(KITE)}${C(0, 72, 12, '#ffd98f')}</g>`;
  } else if (!f.noDrop) s += `<path d="M0 0h1000v600H0z" fill="#ffb347" opacity=".1" pointer-events="none"/>`;
  return s;
}
const stk6 = ([id, art, x, y, rot, sc], S) => stk(id, x, y, rot, sc, S.land === id ? 'land' : '').replaceAll('undefined', StkArt[art]);

function backScene(S, me) {
  const f = S.f; let s = realSky(S, 'rb') + wall('#6d6875', '#57525f');
  s += HS('hill', 'The house on the hill', R(790, 180, 180, 110, '#fff', 0, 'opacity="0"'));
  // laundry
  s += L('M250 210Q360 236 470 206', '#b9b2bd', 2.4) + L('M250 204v210M470 200v214', '#5a4a40', 7) + HS('coats', 'Washing', P('M280 218h44l10 66-10 4-6-20v54h-32v-54l-6 20-10-4z', '#a2566a') + P('M350 222h44l10 70-10 4-6-20v60h-32v-60l-6 20-10-4z', '#75805e') + P('M414 216h26l8 40-8 3-4-12v34h-18v-34l-4 12-8-3z', '#4a7fb0'));
  // water tank
  s += HS('tank', 'Water tank', E(116, 446, 92, 12, '#0003') + R(50, 380, 12, 60, '#4d4a57') + R(170, 380, 12, 60, '#4d4a57') + R(34, 226, 164, 164, '#5d8a90', 14) + R(130, 226, 68, 164, '#4f787e', 14) + [262, 306, 350].map(y => L(`M36 ${y}h160`, '#446a70', 3)).join('') + E(116, 228, 82, 14, '#6f9ea4') + T(108, 334, 22, '물', '#d6e7e8'));
  // backs of the flats
  s += [560, 690].map((x, i) => R(x, 110, 126, 326, '#a98a62', 2) + R(x, 110, 126, 10, '#7a5a3b') + R(x, 426, 126, 10, '#7a5a3b') + R(x, 110, 10, 326, '#7a5a3b') + R(x + 116, 110, 10, 326, '#7a5a3b') + L(`M${x + 8} 420L${x + 118} 126`, '#7a5a3b', 8)).join('') + HS('flat', 'Back of the scenery', R(690, 170, 126, 120, '#fff', 0, 'opacity="0"') + [9, 11, 12, 13, 14].map((n, i) => T(722 + i % 2 * 62, 196 + (i / 2 | 0) * 34, 22, n + '동', '#4a3324') + (n < 14 ? L(`M${700 + i % 2 * 62} ${189 + (i / 2 | 0) * 34}h46`, '#b03a2e', 3) : '')).join('') + T(624, 196, 14, 'This side: city', '#4a3324'));
  s += HS('gen', 'Generator', E(478, 516, 74, 10, '#0003') + R(414, 446, 128, 62, '#c98a2e', 6) + R(414, 446, 128, 14, '#a87022', 6) + [0, 1, 2, 3, 4].map(i => L(`M${430 + i * 9} 470v26`, '#7a5118', 4)).join('') + C(510, 484, 14, '#3b3a44') + L('M510 484l7-8', '#ff3b30', 3) + L('M540 498q40 20 90-8t120 10', '#2b2a2e', 5) + R(424, 436, 10, 14, '#3b3a44'));
  s += HS('prop', 'Props', G(640, 520, Who.prop()) + G(708, 524, R(-42, -48, 84, 50, '#9a7448', 3) + L('M-42-24h84', '#7a5a3b', 3) + stageLamp(-20, -92, '#ff7a5c', .8, 0) + stageLamp(18, -90, '#ffb52e', .8, 0) + R(-42, -48, 84, 26, '#a98050', 3)));
  s += HS('card', 'More neighbors', [0, 1, 2].map(i => G(830 + i * 14, 512 - i * 6, `<g transform="rotate(${4 + i * 3}) scale(.92)">` + P('M-34 0v-92q-12-40 34-44 46 4 34 44V0z', ['#e9c9b2', '#d9b8c4', '#c5d3c0'][i]) + C(0, -100, 26, '#f3dcc4') + smile(0, -102, 1) + L('M-34 0h68', '#8a6b43', 4) + '</g>')).join(''));
  s += HS('front', 'Back to the festival', P('M930 120h70v310h-76z', '#ffb691', 'opacity=".9"') + R(922, 116, 10, 320, '#7a5a3b') + T(966, 160, 16, 'Festival', '#7d2a2a') + P('M950 178h18v-8l16 14-16 14v-8h-18z', '#7d2a2a'));
  if (S.form !== 'told' && !(f.min || S.form === 'cheerful')) s += HS('min', 'Min-ho', G(206, 506, Who.min(1)));
  if (me) s += me;
  return s + R(0, 0, 1000, 600, '#1a1840', 0, 'opacity=".22" pointer-events="none"');
}
const frontMarks = { ri: [285, 280], jin: [420, 256], oh: [520, 292], gran: [645, 330], dir: [868, 318], gap: [952, 122], table: [444, 408], min: [330, 398], chair: [188, 306] };
const darkMarks = { min: [200, 372], jin: [335, 282], oh: [484, 306], gran: [640, 330], ri: [880, 296], seat: [765, 462], stairs: [53, 188] };
const backMarks = { prop: [640, 320], min: [206, 344], front: [966, 112], gen: [478, 424] };
