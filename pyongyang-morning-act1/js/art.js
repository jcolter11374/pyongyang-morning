// The world is drawn in muted colours. Stickers are what the game would prefer you to see.
const R = (x, y, w, h, f, r = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const P = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const L = (d, s, w = 3, e = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const C = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const E = (x, y, a, b, f, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const G = (x, y, s, e = '') => `<g transform="translate(${x} ${y})" ${e}>${s}</g>`;
const T = (x, y, s, t, f, e = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-family="Jua,sans-serif" ${e}>${t}</text>`;
const HS = (id, label, s) => `<g class="hs" data-h="${id}" tabindex="0" role="button" aria-label="${label}"><title>${label}</title><g class="a">${s}</g></g>`;

const face = (y, r, mood = 0) => E(-r * .38, y, 3, 4, '#33222b') + E(r * .38, y, 3, 4, '#33222b')
  + E(-r * .6, y + r * .38, 5.5, 3.5, '#e58f86', 'opacity=".7"') + E(r * .6, y + r * .38, 5.5, 3.5, '#e58f86', 'opacity=".7"')
  + L(mood ? `M-6 ${y + r * .45}h12` : `M-7 ${y + r * .38}q7 7 14 0`, '#7d3b3b', 2.6);

const Who = {
  bora: () => E(0, 0, 38, 7, '#0002') + R(-17, -38, 12, 36, '#4d4152', 4) + R(5, -38, 12, 36, '#4d4152', 4) + R(-20, -9, 17, 10, '#2b2230', 5) + R(3, -9, 17, 10, '#2b2230', 5)
    + P('M-27-84h54l9 54q-36 10-72 0z', '#35507e') + P('M5-84h22l9 54q-14 5-28 5z', '#2a406a')
    + P('M-26-92q26-14 52 0l3 34q-29 7-58 0z', '#f4efe6') + L('M-25-88q-13 16-9 36', '#f4efe6', 12) + L('M25-88q13 16 9 36', '#e2dace', 12) + C(-34, -48, 6, '#f0c4a4') + C(34, -48, 6, '#f0c4a4')
    + P('M-19-95q19 12 38 0l-3 13q-16 8-32 0z', '#d9322e') + P('M-3-84l-9 26 12-5 11 6-8-27z', '#c02624')
    + C(0, -122, 32, '#2d2028') + L('M-27-114q-13 14-7 34M27-114q13 14 7 34', '#2d2028', 12) + C(-34, -82, 5, '#d9322e') + C(34, -82, 5, '#d9322e')
    + E(0, -116, 26, 25, '#f5cfb1') + P('M-28-119q2-27 28-28 26 1 28 28-14-3-18-15-14 13-38 15z', '#2d2028') + face(-112, 26),
  gran: (m) => E(0, 0, 84, 12, '#0002') + P('M-78-2q-8-44 40-50h76q48 6 40 50-78 12-156 0z', '#7f7488') + P('M10-52h28q48 6 40 50-30 6-66 6z', '#6d6377')
    + P('M-44-46q-6-62 44-66 50 4 44 66-44 12-88 0z', '#a2566a') + P('M12-111q38 8 32 65-16 5-32 6z', '#8c4659') + L('M-34-82h66M-39-64h76', '#c27a8a', 2, 'stroke-dasharray="5 7"')
    + L('M-40-92q-20 26 6 44M40-92q20 26-6 44', '#bb6d80', 17) + E(-29, -46, 9, 7, '#e9bd9c') + E(29, -46, 9, 7, '#e9bd9c') + P('M-14-111l14 15 14-15z', '#f3ece2')
    + C(0, -181, 14, '#cfcad0') + L('M-20-183h40', '#8b5f3d', 4) + C(0, -142, 35, '#dcd8dc') + E(0, -136, 29, 28, '#f0c9a8') + P('M-30-140q3-26 30-27 27 1 30 27-12-14-30-15-18 1-30 15z', '#dcd8dc')
    + L('M-19-127q-4 4-2 8M19-127q4 4 2 8M-15-143q5-4 9-1M15-143q-5-4-9-1', '#c39172', 2) + face(-133, 28, m),
  pak: (m) => E(0, 0, 60, 8, '#0002') + L('M-16-62h-2q-14 6-12 52M16-62h2q14 6 12 52', '#4c5158', 24) + R(-46, -12, 32, 13, '#2b2a2e', 6) + R(14, -12, 32, 13, '#2b2a2e', 6)
    + P('M-40-58q-8-68 40-74 48 6 40 74-40 10-80 0z', '#75805e') + P('M10-131q38 8 30 73-14 4-28 5z', '#626c4e') + L('M0-128v70', '#525b41', 3) + C(6, -108, 3, '#414833') + C(6, -88, 3, '#414833') + R(-32, -104, 18, 16, '#69734f', 2)
    + L('M-36-112q-18 26 8 46M36-112q18 26-8 46', '#75805e', 17) + E(-26, -64, 9, 7, '#d9a583') + E(26, -64, 9, 7, '#d9a583')
    + C(0, -160, 31, '#8d8788') + E(0, -154, 29, 29, '#e3b18d') + P('M-34-164q2-34 34-35 32 1 34 35-34-9-68 0z', '#59624a') + P('M-36-163q36-13 72 0l5 7q-41-9-82 0z', '#454d38')
    + face(-150, 28, m) + P('M-15-138q8-8 15-3 7-5 15 3-8 4-15 1-7 3-15-1z', '#8d8788'),
  ri: (m, um) => E(0, 0, 46, 8, '#0002') + R(-17, -34, 13, 34, '#5a4a52', 4) + R(4, -34, 13, 34, '#5a4a52', 4) + R(-22, -9, 19, 10, '#231d26', 5) + R(3, -9, 19, 10, '#231d26', 5)
    + P('M-34-142q34-12 68 0l9 112q-43 10-86 0z', '#2f7f7c') + P('M6-148q18 1 28 6l9 112q-18 4-34 5z', '#256866') + L('M0-140v106', '#1d5452', 3) + C(6, -116, 3.4, '#e8d38c') + C(6, -90, 3.4, '#e8d38c') + C(6, -64, 3.4, '#e8d38c')
    + L('M-33-134q-20 34 6 54', '#2f7f7c', 18) + R(-51, -122, 21, 15, '#d9322e', 2) + (um ? '' : G(-10, -90, R(-22, -20, 40, 50, '#8a5c3b', 4) + R(-18, -14, 32, 40, '#fbf6ec', 1) + L('M-12-6h20M-12 2h20M-12 10h13', '#a39a90', 2) + R(-9, -23, 14, 7, '#c9c9c9', 2)))
    + L(um ? 'M33-134q26 10 22 -26' : 'M33-134q18 36-10 54', '#256866', 17) + (um ? C(56, -164, 9, '#5b5358') : E(22, -80, 9, 8, '#5b5358') + E(-26, -78, 9, 8, '#5b5358'))
    + P('M-14-146l14 14 14-14z', '#f3ece2') + [[-26, -184, 17], [26, -184, 17], [-16, -202, 18], [16, -202, 18], [0, -208, 17], [-30, -168, 13], [30, -168, 13]].map(a => C(...a, '#3a2a2c')).join('')
    + E(0, -175, 28, 28, '#f1c7a6') + P('M-27-184q8-13 27-13t27 13q-12-7-27-7t-27 7z', '#3a2a2c') + face(-171, 28, m),
  nabi: () => E(0, 0, 38, 6, '#0002') + L('M26-12q30 0 24-32', '#e59a4b', 10, 'class="tail"') + P('M-26 0q-8-46 26-50 34 4 26 50z', '#fbf5ec') + P('M4-49q30 6 22 49H8q10-24-4-49z', '#e59a4b') + R(-16, -8, 13, 9, '#fff', 5) + R(3, -8, 13, 9, '#fff', 5)
    + P('M-26-64l-2-28 20 14zM26-64l2-28-20 14z', '#4b3b3f') + E(0, -62, 28, 23, '#fbf5ec') + P('M-28-64q2-20 22-20-2 18-22 20z', '#e59a4b') + P('M28-64q-2-20-22-20 2 18 22 20z', '#4b3b3f')
    + E(-10, -62, 3, 4.6, '#33222b') + E(10, -62, 3, 4.6, '#33222b') + P('M-3-55h6l-3 4z', '#d97b7b') + L('M-6-49q3 3 6-1 3 4 6 1', '#7d3b3b', 2)
};
const Bust = { gran: '-50 -204 100 100', pak: '-46 -206 92 92', ri: '-50 -228 100 100', nabi: '-46 -98 92 92', bora: '-46 -162 92 92' };
const bust = (w, c = '') => w === 'spk' ? `<svg class="${c}" viewBox="0 0 100 100" aria-hidden="true">${speaker(50, 50)}</svg>`
  : `<svg class="${c}" viewBox="${Bust[w]}" aria-hidden="true">${Who[w]()}</svg>`;
const speaker = (x, y) => G(x, y, R(-32, -28, 64, 56, '#7a5236', 6) + R(-26, -22, 52, 44, '#94673f', 4) + C(0, 0, 17, '#4b3324') + C(0, 0, 11, '#38261b') + L('M-13-6h26M-16 0h32M-13 6h26', '#94673f', 2) + C(20, 17, 3, '#d9322e'));

// ---- stickers ----
const smile = (x, y, s = 1) => G(x, y, `<g transform="scale(${s})">` + E(-9, 0, 3, 5, '#3a2430') + E(9, 0, 3, 5, '#3a2430') + L('M-7 8q7 8 14 0', '#3a2430', 3) + E(-17, 7, 5, 3, '#ff8a80') + E(17, 7, 5, 3, '#ff8a80') + '</g>');
const StkArt = {
  water: P('M0-46q34 40 28 60a29 29 0 0 1-56 0q-6-20 28-60z', '#42b9f5') + P('M-14 0q-6 14 4 22', 'none', 'stroke="#fff" stroke-width="5"') + smile(2, 12),
  flame: P('M0-50q8 22 24 34 16 18 4 40-10 18-28 18T-28 24q-12-22 6-42 2 12 10 14 0-26 12-46z', '#ff7a2f') + P('M0-10q18 18 14 32-6 14-14 14T-14 22q-4-14 14-32z', '#ffd34d') + smile(0, 16, .8),
  steam: P('M-40 14q-14-26 14-30 4-24 28-18 24-10 30 14 24 6 8 32-40 12-80 2z', '#ffc4dd') + smile(-2, -4),
  sun: [...Array(10)].map((_, i) => `<path d="M-9-40L0-66 9-40z" fill="#ff9d2e" transform="rotate(${i * 36})"/>`).join('') + C(0, 0, 42, '#ffd34d') + smile(0, -4, 1.5),
  deg: R(-46, -30, 92, 60, '#ff6f91', 14) + T(0, 14, 42, '22°', '#fff'),
  flower: R(-118, -6, 236, 60, '#b9713e', 8) + R(-118, 14, 236, 7, '#955628')
    + [-88, -45, 0, 45, 88].map((x, i) => L(`M${x} 0v-34`, '#43a35b', 7) + [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${-68 - i % 2 * 12}" rx="11" ry="17" fill="${['#ff6f91', '#ff5a4f', '#c86bff'][i % 3]}" transform="rotate(${a} ${x} ${-50 - i % 2 * 12})"/>`).join('') + C(x, -50 - i % 2 * 12, 13, '#ffd34d') + smile(x, -53 - i % 2 * 12, .5)).join('')
};
const stk = (id, x, y, rot = -6, sc = 1, land = '') => `<g class="stk ${land}" data-h="stk:${id}" tabindex="0" role="button" aria-label="Sticker" transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})"><g class="pl"><g class="sh" transform="translate(5 7)">${StkArt[id]}</g><g class="ol">${StkArt[id]}</g>${StkArt[id]}</g></g>`;
const mark = (x, y) => `<g transform="translate(${x} ${y})"><g class="mark">${P('M0 0l-13-20q0-14 13-14t13 14z', '#d9322e', 'stroke="#fff" stroke-width="4"')}</g></g>`;
const fog = (x, y) => G(x, y, `<g class="fog">${E(10, 0, 13, 7, '#fff', 'opacity=".8"') + E(22, -4, 10, 7, '#fff', 'opacity=".7"')}</g>`);
const rain = (w, h) => `<g class="rain">${[...Array(Math.round(w * h / 3200))].map((_, i) => { const x = (i * 97.3) % (w + 40), y = (i * 53.7) % (h + 120) - 110; return L(`M${x} ${y}l-6 30`, '#e4eef4', 2, 'opacity=".65"'); }).join('')}</g>`;
const kettle = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + L('M-26-46q26-44 52 0', '#6d4a2e', 6) + P('M30-22q22-4 28-30l10 4q-6 40-36 44z', '#d9a21f') + P('M-34-44h68q12 44-6 44h-56q-18 0-6-44z', '#eebb35') + P('M12-44h22q12 44-6 44H4q16-20 8-44z', '#d9a21f') + E(0, -44, 34, 8, '#f6cf62') + C(0, -53, 6, '#6d4a2e') + L('M-26-30q-4 12 0 20', '#fbe39a', 5) + '</g>';
const steam = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + [0, 1, 2].map(i => `<g class="steam" style="animation-delay:${i * .9}s">${L(`M${i * 14 - 14} 0q-9-12 0-22t0-22`, '#fff', 5, 'opacity=".8"')}</g>`).join('') + '</g>';
const cup = (x, y, tea) => G(x, y, P('M-15-20h30l-4 20h-22z', '#f4efe6') + P('M4-20h11l-4 20H2z', '#ddd5c8') + E(0, -20, 15, 4.5, tea ? '#a8622a' : '#e9e2d6') + (tea ? '' : E(0, -19, 11, 3, '#cfc6b8')));

function city(night, wet) {
  const sky = night ? ['#141329', '#2c2850'] : wet ? ['#8b9aa6', '#b5bdc0'] : ['#a9c3cf', '#ead7cd'];
  const win = (x, y, n, m) => [...Array(n * m)].map((_, i) => R(x + i % n * 12, y + (i / n | 0) * 15, 6, 8, night ? '#1b1a33' : '#8f9aa5')).join('');
  return `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>` + R(0, 0, 250, 230, 'url(#sk)')
    + P('M90 160q70-62 170-46v120H90z', night ? '#1f1d3a' : '#93a596')
    + G(186, 98, (night ? C(0, 0, 62, '#ffd977', 'opacity=".22"') : '') + R(-34, -14, 68, 34, night ? '#ffe9ae' : '#f7ecdc') + P('M-40-14L0-34 40-14z', night ? '#f3c65c' : '#c9574b') + [-24, -8, 8, 24].map(x => R(x - 3, -10, 6, 28, night ? '#ffc83d' : '#d9c8b1')).join('') + L('M-52 22q-2-34-12-20M-52 22q0-42 0-30M-52 22q2-34 12-20', night ? '#fff3cd' : '#fff', 3))
    + R(6, 78, 46, 150, night ? '#24223f' : '#c9a9a6') + win(12, 86, 3, 8) + R(60, 112, 52, 118, night ? '#201e39' : '#a9bcb6') + win(67, 120, 4, 6) + R(120, 146, 60, 90, night ? '#25223f' : '#c5b59f') + win(127, 154, 4, 4) + R(190, 158, 58, 80, night ? '#1e1c36' : '#b7a4b0') + win(196, 166, 4, 4)
    + (wet ? rain(250, 230) : '');
}

function thermo(x, y, t) {
  return G(x, y, R(-19, -62, 38, 124, '#f6efe3', 8, 'stroke="#8c6b50" stroke-width="3"') + R(-4, -50, 8, 70, '#d8cfc2', 4) + R(-4, 20 - t * 3, 8, t * 3 + 8, '#c8322f', 4) + C(0, 27, 9, '#c8322f') + T(0, 56, 19, t + '°', '#3a2430'));
}
const frame = (x, y, w, h) => R(x - 7, y - 5, w + 18, h + 18, '#0002', 4) + R(x - 8, y - 8, w + 16, h + 16, '#8a5a24', 4) + R(x - 4, y - 4, w + 8, h + 8, '#dba83c', 3)
  + `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 84 108">` + R(0, 0, 84, 108, 'url(#rad)') + [...Array(12)].map((_, i) => `<path d="M42 54l-8-90h16z" fill="#fff6cf" opacity=".6" transform="rotate(${i * 30} 42 54)"/>`).join('') + C(42, 54, 22, '#fffbe6') + '</svg>';
const radGrad = '<radialGradient id="rad"><stop stop-color="#fffbe0"/><stop offset=".6" stop-color="#ffe08a"/><stop offset="1" stop-color="#f2b53a"/></radialGradient>';

function stoveArt(x, y) {
  return G(x, y, E(0, 4, 74, 11, '#0002') + P('M-58-110h116l-8 112h-100z', '#9a8f88') + P('M22-110h36l-8 112H14z', '#7f756f') + E(0, -110, 58, 13, '#6a605b') + E(0, -110, 40, 8, '#2f2829') + R(-26, -42, 52, 30, '#3b3233', 5) + L('M-52-70h103', '#b7aca4', 4));
}

function aptScene(S) {
  const n = S.night, d = S.dark, f = S.f, wet = S.day === 2;
  const w1 = '#a5d3c6', w2 = '#e7a8a0';
  let s = `<defs>${radGrad}<clipPath id="wc"><rect x="150" y="96" width="250" height="230"/></clipPath><radialGradient id="cn"><stop stop-color="#ffcf7a" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient></defs>`;
  s += R(0, 0, 1000, 440, w1) + [...Array(17)].map((_, i) => R(i * 62, 0, 18, 330, '#fff', 0, 'opacity=".09"')).join('') + R(0, 330, 1000, 110, w2) + R(0, 324, 1000, 9, '#fbf1e6') + R(0, 432, 1000, 170, '#d6a552') + [...Array(9)].map((_, i) => L(`M${i * 150 - 100} 600L${i * 125} 440`, '#c08f3f', 2)).join('') + R(0, 432, 1000, 8, '#a87a38');
  if (!wet && !n) s += P('M170 600L240 440h170l70 160z', '#fff1c9', 'opacity=".28"');
  s += HS('door', 'Door to the courtyard', R(22, 150, 104, 290, '#7d5136', 4) + R(30, 158, 88, 280, '#a06c48', 3) + R(42, 172, 64, 100, '#8e5d3c', 3) + R(42, 290, 64, 120, '#8e5d3c', 3) + C(108, 300, 6, '#e8c867') + T(74, 142, 17, '302', '#3a2430'));
  s += HS('window', 'Window', `<g clip-path="url(#wc)">${G(150, 96, city(n, wet))}</g>` + `<path d="M150 96h250v230H150z" fill="none" stroke="#fbf1e6" stroke-width="13"/>` + L('M275 96v230', '#fbf1e6', 9) + R(136, 324, 278, 16, '#fff8ee', 3) + R(136, 338, 278, 5, '#c9a89c')
    + (S.temp < 9 ? P('M156 102h70q-50 10-70 60zM394 320h-80q60-12 80-66z', '#fff', 'opacity=".75"') : ''));
  s += HS('thermo', 'Thermometer', thermo(446, 262, S.temp));
  s += HS('portraits', 'The portraits', frame(508, 56, 84, 108) + frame(622, 56, 84, 108) + (f.portraits ? '' : R(508, 56, 84, 108, '#8b8378', 0, 'opacity=".38"') + R(622, 56, 84, 108, '#8b8378', 0, 'opacity=".38"')));
  s += HS('speaker', 'Loudspeaker', speaker(786, 86));
  s += HS('calendar', 'Calendar', R(752, 156, 68, 84, '#fffaf0', 3) + R(752, 156, 68, 22, '#d9322e', 3) + T(786, 218, 34, '일', '#3a2430'));
  s += R(846, 226, 140, 11, '#8a5c3b', 3) + L('M860 237v16M972 237v16', '#6d4a2e', 6) + HS('jar', 'Barley jar', R(880, 168, 46, 58, '#c7d6d2', 8, 'opacity=".9"') + R(884, 158, 38, 13, '#a65f3c', 4) + R(886, 186, 34, 24, '#fffaf0', 2) + T(903, 203, 15, '보리', '#3a2430') + (f.cert ? '' : R(892, 212, 22, 11, '#f3dfa6', 1))) + G(950, 226, R(-13, -34, 26, 34, '#cc8b82', 6) + R(-9, -40, 18, 8, '#a65f3c', 3));
  s += HS('stove', 'Stove', stoveArt(890, 470) + (f.lit ? G(890, 458, `<g class="fl">${P('M-14 0q-6-16 8-26 0 9 7 8 0-10 8-14 10 18 1 32z', '#f0862e') + P('M-5 0q0-9 6-13 7 6 5 13z', '#ffe08a')}</g>`) : '') + (f.kettle && !f.lit ? '' : kettle(890, 360)));
  if (f.ri1 && S.day === 1 && !n) s += G(250, 540, Who.ri(1));
  // table, cups and people
  s += E(600, 548, 150, 15, '#0002') + HS('gran', 'Grandma Sun-hee', G(690, 520, Who.gran(d))) + (S.temp < 12 && !f.end ? fog(716, 398) : '');
  s += HS('table', 'Low table', R(492, 512, 14, 36, '#6b3f28', 3) + R(690, 512, 14, 36, '#6b3f28', 3) + R(476, 498, 244, 17, '#8f5638', 6) + R(476, 498, 244, 6, '#a96b48', 3));
  if (f.tea && S.day === 1) s += cup(560, 499) + cup(636, 499);
  if (f.poured) s += [540, 590, 640].map(x => cup(x, 499, 1) + steam(x, 474, .6)).join('');
  if (f.sill) s += HS('sill', 'Kettle on the sill', kettle(222, 325, .8));
  if (d) s += R(0, 0, 1000, 600, '#0c0a1c', 0, 'opacity=".72" pointer-events="none"') + `<g clip-path="url(#wc)" opacity=".95">${G(150, 96, city(1, 0))}</g>` + L('M275 96v230', '#5a5570', 9, 'pointer-events="none"') + (f.sill ? kettle(222, 325, .8) : '') + G(590, 496, `<g pointer-events="none">` + C(0, -20, 190, 'url(#cn)') + R(-5, -26, 10, 26, '#efe6d6', 2) + `<g class="fl">${P('M0-46q9 12 0 20-9-8 0-20z', '#ffc85a')}</g></g>`);
  else if (n) s += R(0, 0, 1000, 600, '#ffb347', 0, 'opacity=".12" pointer-events="none"');
  else if (wet) s += R(0, 0, 1000, 600, f.lit ? '#ffb347' : '#5a6d86', 0, 'opacity=".14" pointer-events="none"');
  if (wet && !f.lit) s += stk('sun', 330, 150, 8, .85, S.land === 'sun' ? 'land' : '');
  if (f.deg && !f.lit && !d) s += stk('deg', 448, 262, -8, .85, S.land === 'deg' ? 'land' : '');
  if (f.deg && f.lit) s += `<g transform="translate(330 478) rotate(14) scale(.7)" opacity=".9">${StkArt.deg}</g>`;
  if (f.tea && S.day === 1 && !d && !n) s += stk('steam', 600, 450, 4, .7, S.land === 'steam' ? 'land' : '');
  return s;
}

function yardScene(S) {
  const f = S.f, wet = S.day === 2, n = S.night;
  let s = `<defs><linearGradient id="ys" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${wet ? '#8c9ba8' : '#9fbfd0'}"/><stop offset="1" stop-color="${wet ? '#bcc3c5' : '#f1dcce'}"/></linearGradient></defs>`;
  s += R(0, 0, 1000, 420, 'url(#ys)');
  s += G(620, 40, `<g transform="scale(1.35)">` + P('M-20 170q120-90 310-70v200H-20z', '#9db0a4') + G(140, 92, R(-34, -14, 68, 34, '#f7ecdc') + P('M-40-14L0-34 40-14z', '#c9574b') + [-24, -8, 8, 24].map(x => R(x - 3, -10, 6, 28, '#d9c8b1')).join('')) + L('M70 118q-3-46-17-28M70 118v-44M70 118q3-46 17-28', '#fff', 3.4) + '</g>');
  s = s.replace('<g transform="translate(620 40)"', '<g data-h="hill" class="hs" tabindex="0" role="button" aria-label="The house on the hill" transform="translate(620 40)"');
  // facade
  s += R(0, 0, 610, 430, wet ? '#d3a09b' : '#eab0a7') + R(610, 0, 16, 430, '#b98079') + [...Array(4)].map((_, i) => R(0, 100 + i * 100, 626, 7, '#fbf1e6', 0, 'opacity=".8"')).join('');
  for (let i = 0; i < 15; i++) { const x = 176 + i % 5 * 86, y = 14 + (i / 5 | 0) * 100; s += R(x, y, 58, 68, '#fbf1e6', 3) + R(x + 5, y + 5, 48, 58, wet ? '#6f7f8b' : '#8fa5ad') + L(`M${x + 29} ${y + 5}v58`, '#fbf1e6', 4) + (i % 4 === 1 ? P(`M${x + 5} ${y + 5}h18q-2 30-18 40z`, '#c9d9cf') : '') + (i % 5 === 3 ? R(x + 33, y + 46, 12, 17, '#b9713e', 2) + C(x + 39, y + 41, 8, '#6f9a6a') : ''); }
  s += HS('home', 'Door home', R(30, 190, 118, 240, '#fbf1e6', 4) + R(40, 200, 98, 230, '#5a8f88', 3) + L('M89 200v230', '#40706a', 4) + C(80, 320, 4, '#e8c867') + C(98, 320, 4, '#e8c867') + P('M14 190h150l-12-22H26z', '#b0564c') + T(89, 160, 22, '14', '#fff8ee'));
  s += HS('banner', 'Banner', R(404, 306, 196, 40, '#d9322e', 3) + T(502, 334, 23, '우리는 행복해요', '#fff'));
  s += P(`M0 424h1000v176H0z`, wet ? '#8f8f8f' : '#c3b8a6') + R(0, 420, 1000, 9, wet ? '#7c7a7a' : '#a3988a') + L('M0 500h1000M180 428l-60 172M480 428v172M800 428l70 172', wet ? '#7e7f82' : '#ada294', 2);
  if (wet) s += E(420, 556, 130, 13, '#aebbc4', 'opacity=".8"') + E(850, 540, 90, 10, '#aebbc4', 'opacity=".8"') + E(130, 520, 70, 8, '#aebbc4', 'opacity=".8"');
  // pump
  s += HS('pump', 'Water pump', E(330, 492, 66, 11, '#0002') + R(270, 470, 120, 20, '#8e8a86', 5) + R(315, 370, 30, 104, '#3f6d74', 5) + R(334, 370, 11, 104, '#325961') + R(306, 358, 48, 18, '#4d828a', 5) + L('M316 398q-30-2-32 26', '#3f6d74', 13) + `<g id="lever" style="transform-origin:330px 356px;transition:transform .25s">${L('M330 356q34-14 62 20', '#2f4f55', 9) + C(394, 380, 8, '#d9322e')}</g>` + C(330, 350, 9, '#4d828a'));
  // tree
  s += HS('tree', 'Persimmon tree', L('M916 480q-6-90 0-150M916 380q-36-30-46-70M916 350q30-26 40-66M914 330q-6-40 6-80', '#6f5240', 13) + L('M870 310q-22-10-30-34M956 284q18-10 22-30M920 250q-14-16-14-34', '#6f5240', 6) + [[842, 274], [978, 250], [905, 214], [884, 300], [940, 300]].map((a, i) => i > 2 ? E(a[0], a[1], 9, 5, '#b9713e') : '').join('') + (wet ? '' : L('M944 306v16', '#6f5240', 3) + C(944, 336, 15, '#f0862e') + P('M932 326q12-8 24 0-12 6-24 0z', '#5f8a56')) + R(890, 400, 88, 40, '#fff8ee', 3) + T(934, 418, 14, '특별 손님용', '#d9322e') + T(934, 434, 11.5, 'special guest', '#3a2430'));
  // bench
  if (!n) s += HS('shop', 'To the People\'s Shop', E(498, 504, 26, 6, '#0002') + R(493, 400, 11, 104, '#6b4a34', 2) + P('M434 372h108l24 22-24 22H434z', '#fff8ee', 'stroke="#b0564c" stroke-width="4"') + T(494, 390, 16, '상점', '#d9322e') + T(494, 408, 14, 'shop', '#3a2430'));
  s += E(700, 512, 140, 13, '#0002') + R(590, 452, 13, 58, '#6b4a34', 3) + R(797, 452, 13, 58, '#6b4a34', 3) + HS('bench', 'Bench', R(574, 440, 252, 15, '#94673f', 5) + R(574, 440, 252, 5, '#ae7f53', 3) + R(580, 392, 240, 13, '#94673f', 5) + R(580, 414, 240, 11, '#94673f', 5));
  if (!wet) {
    s += HS('radio', 'Radio', G(766, 440, R(-40, -56, 80, 56, '#7a4a2c', 7) + R(-34, -50, 40, 44, '#c99b62', 4) + L('M-30-40h32M-30-31h32M-30-22h32M-30-13h32', '#7a4a2c', 3) + R(11, -49, 23, 15, '#fbf1d8', 2) + C(22, -18, 9, '#3b2a22') + (f.radio ? '' : R(9, -24, 28, 9, '#fffaf0', 1, 'transform="rotate(-14 22 -18)"'))));
    s += HS('pak', 'Uncle Pak', G(664, 506, Who.pak(!f.pumped)));
    s += fog(690, 350);
  }
  if (f.hunt === 2) s += HS('nabi', 'Nabi the cat', G(912, 402, `<g transform="scale(.8)">${Who.nabi()}</g>`));
  else if (f.hunt !== 1 && f.hunt !== 3) s += HS('nabi', 'Nabi the cat', G(wet ? 534 : 846, wet ? 520 : 522, Who.nabi()));
  if (n) s += G(228, 520, Who.baek(S.dark)) + G(338, 540, Who.cha(S.dark)) + G(452, 520, Who.ri(S.dark)) + G(930, 536, Who.ok(S.dark));
  if (wet && !f.umbrella || S.riYard) s += HS('ri', 'Leader Ri', G(456, 540, L('M56-160V-262', '#4a3a3a', 5) + P('M-46-236q12-66 102-68 90 2 102 68-16-12-34 0-17-12-34 0-17-12-34 0-17-12-34 0-17-12-34 0-17-12-34 0z', '#3c4c7c') + Who.ri(1, 1)));
  if (wet) { s += `<g pointer-events="none">${rain(1000, 600)}</g>` + stk('sun', 560, 74, 8, 1, S.land === 'sun' ? 'land' : '') + stk('flower', 700, 440, -2, 1, S.land === 'flower' ? 'land' : ''); }
  if (n) s += R(0, 0, 1000, 600, S.dark ? '#0c0a1c' : '#2a2456', 0, `opacity="${S.dark ? .8 : .42}" pointer-events="none"`) + (S.dark ? '' : [0, 1, 3, 5, 6, 8, 9, 12, 14].map(i => R(181 + i % 5 * 86, 19 + (i / 5 | 0) * 100, 48, 58, '#ffd977', 0, 'opacity=".8" pointer-events="none"')).join('') + G(766, 440, C(22, -41, 34, '#ffd977', 'opacity=".35"')))
    + G(809, 164, `<g transform="scale(1.35)" pointer-events="none">${C(0, 0, 70, '#ffd977', 'opacity=".25"') + R(-34, -14, 68, 34, '#ffe9ae') + P('M-40-14L0-34 40-14z', '#f3c65c') + [-24, -8, 8, 24].map(x => R(x - 3, -10, 6, 28, '#ffc83d')).join('')}</g>`);
  if (f.pumped && !wet && !n) s += stk('water', 286, 446, -8, .8, S.land === 'water' ? 'land' : '');
  return s;
}

const brolly = () => L('M34-52V-196', '#4a3a3a', 5) + P('M-52-176q12-56 86-58 74 2 86 58-14-10-28 0-15-10-29 0-15-10-29 0-15-10-29 0-15-10-29 0-14-10-28 0z', '#3c4c7c');
const aptMarks = { speaker: [786, 46], door: [74, 118], portraits: [607, 42], stove: [890, 292], jar: [903, 150], gran: [690, 326], window: [262, 92], sill: [222, 246] };
const yardMarks = { shop: [498, 362], nabi: [912, 326], home: [89, 138], pump: [330, 336], radio: [766, 372], pak: [664, 300], ri: [486, 236] };

// close-up of the stove, used for both teas
function teaView(o) {
  return `<svg viewBox="0 0 600 340" width="600">` + R(0, 250, 600, 90, '#c08f3f', 10) + stoveArt(230, 300)
    + (o.fire ? G(230, 288, `<g class="fl">${P(`M-22 0q-6-22 10-36 2 12 9 13 2-18 14-26 0 18 11 27 10 12 0 22z`, '#f0862e', `transform="scale(${o.fire})"`) + P('M-10 0q-2-14 10-22 12 10 10 22z', '#ffe08a', `transform="scale(${o.fire})"`)}</g>`) : '')
    + kettle(230, 192, 1.35) + (o.paper ? `<g transform="translate(226 108) rotate(-16)">${R(-26, -40, 52, 48, '#fff6df', 2) + R(-21, -35, 42, 36, 'none', 1, 'stroke="#dba83c" stroke-width="3"') + T(0, -14, 13, '감사장', '#d9322e')}</g>` : '')
    + R(360, 268, 210, 14, '#8f5638', 6) + (o.cups || [430]).map(x => `<g transform="translate(${x} 268) scale(1.7)">${cup(0, 0, o.tea)}</g>` + (o.tea ? steam(x, 226, .9) : '')).join('') + (o.st ? steam(312, 126, 1.2) : '')
    + (o.sf ? stk('flame', 230, 262, -5, .9, o.land === 'flame' ? 'land' : '') : '') + (o.ss ? stk('steam', 440, 190, 5, 1.05, o.land === 'steam' ? 'land' : '') : '') + '</svg>';
}
function radioView(v, seal) {
  return `<svg viewBox="0 0 600 230" width="600">` + E(300, 220, 240, 10, '#0002') + R(70, 14, 460, 204, '#7a4a2c', 22) + R(82, 26, 436, 180, '#8f5a37', 16) + R(100, 44, 190, 144, '#c99b62', 10) + [...Array(9)].map((_, i) => L(`M112 ${58 + i * 15}h166`, '#7a4a2c', 4)).join('')
    + R(310, 48, 190, 66, '#fff3cf', 6) + [...Array(11)].map((_, i) => L(`M${322 + i * 16.6} 60v${i % 5 ? 10 : 18}`, '#7a4a2c', 2)).join('') + T(405, 103, 16, '우리 방송', '#7a4a2c') + L(`M${322 + v * 1.66} 52v58`, '#d9322e', 4)
    + `<g transform="translate(405 156) rotate(${v * 2.7 - 135})">${C(0, 0, 29, '#3b2a22') + C(0, 0, 22, '#59443a') + L('M0-8v-13', '#fff3cf', 4)}</g>` + (seal ? `<g transform="translate(455 178) rotate(-18)">${R(-34, -9, 68, 18, '#fffaf0', 1) + T(0, 5, 12, '봉인', '#d9322e')}</g>` : '') + '</svg>';
}
