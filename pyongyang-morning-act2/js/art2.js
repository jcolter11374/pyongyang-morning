// Act two's places and props. Needs art.js and cast2.js.
Object.assign(StkArt, {
  bun: P('M-44 18q-6-52 44-54 50 2 44 54-44 14-88 0z', '#fff3df') + L('M0-34q-10 10-4 18M0-34q10 8 6 18', '#e6c9a0', 4) + smile(0, -2),
  shop: R(-105, -120, 210, 240, '#ffb7a8', 8) + P('M-118-114L0-168 118-114z', '#ff6f91') + [0, 1, 2, 3, 4, 5].map(i => R(-86 + i % 3 * 64, -92 + (i / 3 | 0) * 74, 44, 50, '#9be0ff', 5) + R(-86 + i % 3 * 64, -52 + (i / 3 | 0) * 74, 44, 10, '#43a35b', 3)).join('') + R(-24, 62, 48, 58, '#ff7a2f', 6) + smile(0, 84, .8),
  crane: C(0, 0, 36, '#ffd34d') + smile(0, -2, 1.2),
  ray: [...Array(12)].map((_, i) => `<path d="M-10-50L0-92 10-50z" fill="#ffb52e" transform="rotate(${i * 30})"/>`).join('') + C(0, 0, 54, '#ffe58a') + C(0, 0, 40, '#fffbe6'),
  balloon: L('M0 36q-8 20 2 44', '#7d3b3b', 3) + E(0, 0, 32, 38, '#c86bff') + P('M-6 38h12l-6-8z', '#c86bff') + smile(0, 0),
  plant: P('M-26 12h52l-7 40h-38z', '#ff7a2f') + E(-16, -8, 13, 26, '#43a35b', 'transform="rotate(-28 -16 -8)"') + E(16, -8, 13, 26, '#43a35b', 'transform="rotate(28 16 -8)"') + E(0, -18, 13, 30, '#5fc277') + smile(0, 30, .8)
});
Object.assign(PEEL, {
  bun: 'There is a bun under the bun. It is shy.', shop: 'That is the front of the building. The rest of it is also the front.', flower: 'There is nothing under the flowerbed, and more of it than yesterday.',
  crane: 'That is the light. It is green in spirit.', plant: 'It is a plant. It has always been a plant.', balloon: 'It is only a balloon.'
});
const seat = (x, y, s = 1, bow = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + E(0, 0, 48, 8, '#0002') + L('M-32-58L-38 0M32-58L38 0M-26-60v52M26-60v52', '#8a5a24', 7) + R(-40, -72, 80, 16, '#c02624', 7) + R(-38, -150, 76, 74, '#dba83c', 12) + R(-29, -141, 58, 58, '#c02624', 8) + (bow ? P('M0-112l-26-14v28zM0-112l26-14v28z', '#ffd34d') + C(0, -112, 7, '#f2b53a') : '') + '</g>';
const bunArt = (x, y, s = 1, burnt) => `<g transform="translate(${x} ${y}) scale(${s})">` + E(0, 2, 34, 6, '#0002') + P('M-32 0q-6-40 32-42 38 2 32 42-32 8-64 0z', '#f6ead3') + P('M10-41q28 6 22 41-10 3-20 4 12-22-2-45z', '#e6d5b6') + L('M0-41q-8 8-3 14M0-41q8 6 5 14', '#cdb68e', 2.5) + (burnt ? P('M-32 0q-5-30 14-38 0 20-2 42-8-1-12-4z', '#8a5a3a', 'opacity=".75"') : '') + '</g>';
const basket = (x, y, w = 150) => G(x, y, R(-w / 2, -34, w, 34, '#c99b62', 8) + L(`M${-w / 2 + 6}-22h${w - 12}M${-w / 2 + 6}-11h${w - 12}`, '#a87a42', 3) + E(0, -34, w / 2, 9, '#8a6236'));
const folk = (c, h = 1, hat) => `<g transform="scale(${h})">` + E(0, 0, 36, 7, '#0002') + R(-16, -44, 13, 42, '#4c4853', 4) + R(4, -44, 13, 42, '#433f4a', 4) + P('M-30-124q30-14 60 0l6 88q-36 9-72 0z', c) + P('M8-131q14 2 22 7l6 88q-14 4-26 5z', '#0002') + L('M-29-116q-14 28-5 50M29-116q14 28 5 50', c, 14) + E(0, -152, 26, 27, '#3a2d30') + (hat ? P('M-29-154q2-30 29-31 27 1 29 31-29 8-58 0z', hat) : '') + '</g>';
const FOLK = [['#7a8a99', .98, '#59624a'], ['#a2566a', .9, ''], ['#6f7f5e', 1.04, ''], ['#8c7a62', .95, '#7d3b3b'], ['#5d7f8f', 1, ''], ['#9a6d86', .88, '#d8d2c6'], ['#75805e', 1.02, '#454d38']];

const NIGHTS = ['#ffffff', '#fff1c9', '#ffdf9a', '#ffc27a', '#ef9a72', '#a56f8a', '#3b3560'];
const dusk = h => h ? R(0, 0, 1000, 600, NIGHTS[Math.min(6, h)], 0, `opacity="${[0, .12, .18, .26, .34, .42, .62][Math.min(6, h)]}" pointer-events="none" style="mix-blend-mode:multiply"`) : '';

function lobbyScene(S) {
  const f = S.f; let s = `<defs>${radGrad}</defs>`;
  s += R(0, 0, 1000, 440, '#b9d8cf') + R(0, 300, 1000, 140, '#7fb0a5') + R(0, 294, 1000, 8, '#fbf1e6') + R(0, 432, 1000, 170, '#c9b9a4') + [...Array(12)].map((_, i) => L(`M${i * 110 - 130} 600L${i * 92} 440`, '#b3a28c', 2)).join('') + L('M0 500h1000', '#b3a28c', 2);
  s += HS('up', 'Stairs up to 302', [0, 1, 2, 3, 4, 5, 6].map(i => R(20, 400 - i * 34, 210 - i * 24, 40, i % 2 ? '#cfc2b0' : '#ddd1c0', 2)).join('') + P('M118 298l34-2 4 10-20 6-14-4z', '#8f8272') + L('M236 420L70 170', '#7d5136', 9) + L('M236 420v-62M190 350v-62M144 282v-62M98 214v-62', '#7d5136', 5));
  s += HS('lift', 'Elevator', R(278, 150, 140, 290, '#8d9aa0', 4) + R(290, 164, 116, 276, '#a9b6bb', 2) + L('M348 164v276', '#77858b', 4) + R(316, 116, 64, 26, '#3a2430', 5) + T(348, 135, 17, '1', '#ffd34d') + G(348, 280, R(-48, -22, 96, 44, '#fffaf0', 4, 'transform="rotate(-4)"') + T(0, 6, 16, '쉬는 중', '#d9322e', 'transform="rotate(-4)"')));
  s += HS('mail', 'Letterboxes', R(452, 190, 130, 118, '#6d8f97', 5) + [...Array(12)].map((_, i) => R(460 + i % 4 * 30, 198 + (i / 4 | 0) * 36, 25, 30, i === 0 ? '#fff8ee' : '#89abb2', 2) + R(465 + i % 4 * 30, 204 + (i / 4 | 0) * 36, 15, 4, '#46626a', 1)).join(''));
  s += HS('notice', 'Notice board', R(456, 60, 122, 96, '#94673f', 4) + R(463, 67, 108, 82, '#d9b27c', 2) + R(474, 76, 44, 56, '#fffaf0', 1, 'transform="rotate(-3 496 104)"') + R(526, 78, 38, 40, '#ffd34d', 1, 'transform="rotate(4 545 98)"') + T(496, 106, 14, '환영', '#d9322e'));
  s += HS('d101', 'Apartment 101', R(630, 140, 150, 300, '#e98d8b', 4) + R(640, 150, 130, 290, f.oh ? '#4b3b44' : '#ff9d8f', 3) + (f.oh ? R(652, 190, 106, 250, '#f3dcae') + R(652, 380, 106, 60, '#c08f3f') + R(690, 210, 40, 34, '#dba83c', 2) + R(694, 214, 32, 26, '#fffbe0') : R(656, 168, 98, 110, '#ffb1a5', 3) + R(656, 298, 98, 118, '#ffb1a5', 3) + C(756, 312, 6, '#ffd34d')) + T(705, 130, 18, '101', '#3a2430') + (f.oh ? '' : R(676, 316, 58, 26, '#fffaf0', 2, 'transform="rotate(-3 705 329)"') + T(705, 334, 13, '오 씨네', '#1f6f6b')));
  if (f.oh) s += HS('oh', 'Mr. and Mrs. Oh', G(672, 470, Who.oh()) + G(772, 476, Who.mrs()));
  s += HS('out', 'Way out to the courtyard', R(856, 150, 130, 290, '#fbf1e6', 4) + R(866, 160, 110, 280, '#a9c3cf', 2) + P('M866 360h110v80H866z', '#c3b8a6') + L('M921 160v280', '#fbf1e6', 6) + T(921, 142, 16, '마당', '#1f6f6b'));
  return s;
}

function yard2(S, cat) {
  const f = S.f, p = S.p; let s = '';
  s += HS('gate', 'To the avenue', R(944, 474, 9, 104, '#7d5136', 3) + P('M898 482h84l14 18-14 18h-84z', '#fff8ee') + T(940, 506, 19, '거리', '#d9322e'));
  if (p >= 13 && p < 16) s += P('M255 566h560l60 30H215z', '#c02624') + P('M265 570h540l8 5H258z', '#dba83c');
  if (f.leaves) s += [[216, 548, 20], [470, 470, -30], [560, 578, 60], [838, 578, 10], [120, 480, -50]].map(a => `<g transform="translate(${a[0]} ${a[1]}) rotate(${a[2]})">${P('M-13 0q13-14 26 0-13 14-26 0z', '#d98a3a') + L('M-13 0h26', '#a5602a', 1.5)}</g>`).join('');
  if (p >= 4 && p < 6 || p === 12) s += HS('ri', 'Leader Ri', G(230, 545, Who.ri(1)) + (p < 5 ? G(306, 560, P('M-24-34h48l-6 34h-36z', '#6d8f97') + E(0, -34, 24, 6, f.scrub ? '#89735a' : '#a9c9d6')) : ''));
  s += stk('flower', 700, 430, -2, 1.42, S.land === 'flower' ? 'land' : '');
  if (p >= 13 && p < 16) {
    const t = f.talk || {};
    s += HS('ri', 'Leader Ri', G(172, 520, Who.ri(1))) + HS('jin', 'Comrade Jin', G(268, 522, Who.jin(t.jin))) + (f.bg ? '' : basket(268, 540, 110)) + HS('seat', 'The chair', seat(392, 574, .82)) + HS('gran', 'Grandma Sun-hee', G(505, 545, `<g transform="scale(.8)">${Who.gran()}</g>`)) + HS('min', 'Min-ho', G(856, 566, Who.min()));
  }
  if (p >= 13 && p < 16) s += HS('oh', 'Mr. Oh', G(652, 548, Who.oh((f.talk || {}).oh))) + HS('mrs', 'Mrs. Oh', G(742, 552, Who.mrs((f.talk || {}).mrs)));
  s += cat + dusk(S.hr);
  if (S.hr >= 5) s += `<g transform="translate(809 164) scale(1.35)" pointer-events="none">` + C(0, 0, 80, '#ffd977', 'opacity=".28"') + R(-34, -14, 68, 34, '#ffe9ae') + P('M-40-14L0-34 40-14z', '#f3c65c') + [-24, -8, 8, 24].map(x => R(x - 3, -10, 6, 28, '#ffc83d')).join('') + '</g>';
  if (S.p === 16) s += [...Array(26)].map((_, i) => C(630 + (i * 71) % 360, 12 + (i * 47) % 130, 1.6, '#fff', 'pointer-events="none"')).join('') + HS('min', 'Min-ho, peeking out from behind the flowerbed', G(560, 545, Who.min()));
  return s;
}

function aveScene(S) {
  const p = S.p, late = S.p >= 11; let s = `<defs><linearGradient id="as" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#9fbfd0"/><stop offset="1" stop-color="#f1dcce"/></linearGradient></defs>`;
  s += R(0, 0, 1000, 420, 'url(#as)');
  s += HS('hill', 'The house on the hill', P('M330 340q120-150 330-60v140H330z', '#9db0a4') + G(494, 236, R(-44, -18, 88, 44, '#f7ecdc') + P('M-52-18L0-44 52-18z', '#c9574b') + [-31, -10, 10, 31].map(x => R(x - 4, -13, 8, 36, '#d9c8b1')).join('')) + L('M424 274q-3-46-17-28M424 274v-44M424 274q3-46 17-28', '#fff', 3.4));
  // the unfinished block, seen when its sticker is off
  s += HS('block', 'Apartment block', R(118, 110, 214, 316, '#a39c94') + [0, 1, 2, 3].map(j => [0, 1, 2].map(i => R(130 + i * 68, 126 + j * 76, 54, 58, '#5a5a66') + L(`M${134 + i * 68} ${184 + j * 76}l20-54`, '#7a7a84', 2)).join('')).join('') + L('M140 110V70M190 110V80M260 110V62M310 110V84', '#8a5a44', 4)) + stk('shop', 225, 292, -2, 1.06);
  s += HS('home', 'Back to Building 14', R(6, 200, 98, 230, '#eab0a7') + P('M22 430V270q33-44 66 0v160z', '#a9c3cf') + P('M22 430v-60h66v60z', '#c3b8a6') + R(26, 214, 58, 28, '#fff8ee', 3) + T(55, 234, 18, '14', '#d9322e'));
  s += HS('tram', 'Tram', R(352, 310, 200, 100, '#d9322e', 14) + R(352, 356, 200, 16, '#fff3df') + [0, 1, 2, 3].map(i => R(364 + i * 46, 322, 36, 32, '#cfe1e6', 4) + (i % 3 ? E(382 + i * 46, 346, 10, 11, '#3a2d30') : '')).join('') + C(392, 412, 13, '#3a3a40') + C(512, 412, 13, '#3a3a40') + L('M450 310l-14-34h34', '#4c4c54', 4) + P('M386 400q-10-22 4-28M520 402q14-12 6-28', 'none', 'stroke="#5f8a56" stroke-width="4"'));
  // bakery
  s += R(620, 96, 380, 336, '#eab0a7') + R(620, 96, 380, 12, '#fbf1e6') + HS('sign', 'Bakery sign', R(650, 124, 320, 56, '#fff8ee', 6) + T(810, 163, 34, '행복 빵집', '#d9322e'));
  s += P('M640 196h230v26q-14 14-28 0-15 14-29 0-14 14-29 0-14 14-28 0-15 14-29 0-14 14-29 0-15 14-29 0-14 14-29 0z', '#d9322e') + HS('display', 'Buns in the window', R(646, 226, 216, 130, '#fbf1e6', 3) + R(654, 234, 200, 114, '#5f7a80', 2) + R(654, 318, 200, 30, '#94673f') + [0, 1, 2, 3, 4].map(i => bunArt(682 + i * 36, 320, .5)).join('') + [0, 1, 2, 3].map(i => bunArt(700 + i * 36, 299, .5)).join('') + [0, 1, 2].map(i => bunArt(718 + i * 36, 278, .5)).join('') + P('M664 234l40 0-46 60z', '#fff', 'opacity=".2"'));
  s += HS('shopdoor', 'Bakery door', R(884, 216, 100, 216, '#fbf1e6', 4) + R(892, 224, 84, 208, '#1f6f6b', 3) + R(902, 236, 64, 86, '#cfe1e6', 3) + C(966, 334, 5, '#e8c867') + (p >= 8 ? R(908, 262, 52, 24, '#fffaf0', 2) + T(934, 279, 13, '열림', '#1f6f6b') : R(908, 262, 52, 24, '#fffaf0', 2) + T(934, 279, 13, '곧', '#d9322e')));
  s += P('M0 424h1000v176H0z', '#c3b8a6') + R(0, 420, 1000, 9, '#a3988a') + P('M396 424h150l120 176H330z', '#8b8a90') + P('M452 424h38l26 176h-80z', '#e8b83c') + L('M452 424l-16 176M490 424l26 176', '#fff3cd', 4);
  s += HS('lane', 'The middle lane', P('M452 424h38l26 176h-80z', '#0000'));
  s += HS('light', 'Crossing light', R(346, 330, 9, 190, '#4c4c54', 3) + R(330, 270, 41, 78, '#3a3a40', 8) + C(350, 291, 13, p >= 7 ? '#5a2a2a' : '#ff5a4f') + C(350, 325, 13, p >= 7 ? '#5fd08a' : '#234a35'));
  if (p < 8 && p >= 6 || p < 6) s += HS('queue', 'The queue', [0, 1, 2, 3].map(i => G(660 + i * 58, 496 + i % 2 * 5, folk(...FOLK[i]))).join(''));
  if (p < 7) s += HS('min', 'Min-ho', G(268, 540, Who.min()));
  if (p === 7) s += HS('min', 'Min-ho', G(604, 540, Who.min()));
  if (p >= 8) s += HS('min', 'Min-ho', G(724, 520, Who.min(p >= 11 ? 0 : 1)));
  return s + (late ? dusk(1) : '');
}

function bakeScene(S) {
  const f = S.f, p = S.p; let s = '';
  s += R(0, 0, 1000, 440, '#f2dfc4') + R(0, 300, 1000, 140, '#8fc0b3') + [...Array(20)].map((_, i) => L(`M${i * 52} 302v130`, '#7bab9e', 2)).join('') + R(0, 296, 1000, 8, '#fff8ee') + R(0, 432, 1000, 170, '#b98a5c') + [...Array(9)].map((_, i) => L(`M${i * 150 - 100} 600L${i * 125} 440`, '#a27547', 2)).join('');
  s += HS('leave', 'Door to the avenue', R(20, 150, 108, 290, '#1f6f6b', 4) + R(32, 166, 84, 120, '#cfe1e6', 3) + C(112, 310, 6, '#e8c867'));
  s += HS('bwin', 'Window onto the avenue', R(158, 110, 190, 160, '#fff8ee', 3) + R(168, 120, 170, 140, '#b9d3dc') + P('M168 214q80-50 170-20v66H168z', '#9db0a4') + G(276, 186, R(-22, -9, 44, 22, '#f7ecdc') + P('M-26-9L0-22 26-9z', '#c9574b')) + L('M253 120v140', '#fff8ee', 6));
  s += HS('clock', 'Clock', C(420, 130, 36, '#8a5a24') + C(420, 130, 29, '#fffaf0') + L('M420 130v-20M420 130l10 13', '#3a2430', 4));
  s += HS('spk', 'Loudspeaker', speaker(510, 80));
  s += HS('gchair', 'Reserved chair', seat(236, 520, .9) + G(236, 470, R(-30, -12, 60, 22, '#fffaf0', 2) + T(0, 4, 12, '예약석', '#d9322e')));
  s += R(600, 196, 270, 10, '#8a5c3b', 3) + R(600, 126, 270, 10, '#8a5c3b', 3) + HS('shelf', 'Shelves', R(600, 60, 270, 136, '#0000') + (f.stuck ? '' : [0, 1, 2].map(i => R(628 + i * 78, 184, 50, 12, '#c99b62', 3) + R(628 + i * 78, 114, 50, 12, '#c99b62', 3)).join('')));
  if (f.stuck) s += [0, 1, 2, 3, 4, 5].map(i => stk('bun', 640 + i % 3 * 88, 176 - (i / 3 | 0) * 70, i % 2 ? 5 : -5, .55)).join('');
  s += HS('jin', 'Comrade Jin', G(720, 500, Who.jin()));
  s += HS('sack', 'Flour sack', G(480, 520, E(0, 0, 46, 8, '#0002') + P('M-40 0q-10-60 4-78h72q14 18 4 78-40 10-80 0z', '#e9ddc6') + P('M-30-78q-10-16 4-20h52q14 4 4 20z', '#d9c9ab') + T(0, -36, 18, '밀가루', '#a2566a')));
  s += HS('counter', 'Counter', R(570, 440, 310, 90, '#94673f', 6) + R(560, 430, 330, 18, '#c99b62', 6) + L('M640 452v74M720 452v74M800 452v74', '#7d5533', 3)) + (f.box ? HS('gbox', 'The box for the hill', G(620, 432, R(-46, -34, 92, 34, '#c02624', 4) + R(-50, -42, 100, 12, '#dba83c', 3) + P('M0-42l-18-12v14zM0-42l18-12v14z', '#ffd34d'))) : '');
  s += HS('steamer', 'Steamer', stoveArt(944, 530) + R(896, 372, 96, 26, '#c99b62', 5) + R(896, 346, 96, 26, '#d9b27c', 5) + E(944, 346, 48, 10, '#a87a42') + (p === 9 && f.shaped ? steam(944, 330) : ''));
  return s;
}

function underScene(S) {
  const f = S.f; let s = R(0, 0, 1000, 600, '#25233f') + [...Array(40)].map((_, i) => C((i * 137) % 1000, (i * 59) % 150, i % 3 ? 1.4 : 2.2, '#fff', `opacity="${.4 + i % 4 * .15}"`)).join('');
  // the back of the sticker
  s += P('M60 600V250q-6-90 70-110 60-80 150-30 70-70 160-14 80-60 150 0 90-54 150 26 90-20 130 60 60 20 60 100v318z', '#d9d2c8') + P('M84 600V256q0-74 62-92 56-70 140-24 70-62 154-8 76-52 144 6 82-44 140 30 84-14 116 54 50 20 50 92v286z', '#eee8de');
  s += L('M150 250q120-40 260 0M560 210q120-20 240 30M180 400q60-20 120 0M700 380q70-20 130 6', '#dcd4c7', 14) + `<g transform="translate(500 210) scale(-1 1)" opacity=".3">${T(0, 0, 40, '꽃밭', '#7a6f63')}</g>`;
  s += R(0, 500, 1000, 100, '#4d4a58');
  s += HS('carve', 'Letter scratched in the bench', E(500, 520, 250, 16, '#0003') + R(286, 440, 16, 78, '#5a4030', 3) + R(698, 440, 16, 78, '#5a4030', 3) + R(270, 356, 460, 18, '#7d5a3a', 5) + R(270, 384, 460, 14, '#7d5a3a', 5) + R(262, 426, 476, 20, '#8f6844', 5) + L('M664 361v9M673 361v9M664 365h9M664 370h9', '#4b3324', 2));
  s += G(396, 508, `<g class="sit" transform="translate(0 -26)">${Who.bora()}</g>`) + HS('min', 'Min-ho', G(590, 508, `<g class="sit" transform="translate(0 -26)">${Who.min(1)}</g>`));
  if (f.cupOut) s += cup(662, 429, 0) + (f.third ? bunArt(700, 430, .34) : '');
  if (f.torn) s += bunArt(462, 432, f.share === 1 ? .62 : .46) + bunArt(524, 432, f.share === 0 ? .62 : .46);
  s += R(0, 0, 1000, 600, '#1a1838', 0, 'opacity=".2" pointer-events="none"');
  return s;
}
