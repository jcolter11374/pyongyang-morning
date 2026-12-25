// The third floor, drawn for the whole window, and what its neighbors would rather you didn't notice.
// [shared
const landingDoor = (x, c, c2, num, o = {}) => R(x - 12, 196, 174, 312, '#fbf1e6', 5) + R(x, 208, 150, 300, o.open ? '#33262f' : c, 2)
// shared]
  + (o.open ? R(x, 208, 150, 210, '#5b4552', 2) + R(x + 92, 246, 40, 52, '#8f7a86', 2) + P(`M${x} 208l-44 18v300l44-18z`, c2) + G(x + 80, 506, `<g transform="scale(1.12)">${o.open}</g>`)
    : R(x + 16, 224, 118, 116, c2, 4) + R(x + 16, 358, 118, 132, c2, 4) + L(`M${x + 20} 336V228h110`, '#fff', 3, 'opacity=".22"') + C(x + 134, 350, 8, '#e8c867') + C(x + 132, 348, 3, '#fff3c4')
    + R(x + 45, 256, 60, 34, '#fff8ee', 5) + T(x + 75, 281, 23, num, '#3a2430') + C(x + 75, 310, 6, '#2d2028') + C(x + 75, 310, 2.5, '#c9e4ea'))
  + E(x + 75, 522, 88, 9, o.mat || '#a8493f') + E(x + 75, 520, 70, 5, '#ffffff33');
const wideLanding = S => {
  const f = S.f, wet = S.day === 2, wall = wet ? '#b4beb6' : '#cfdcbf', W = 1700; let s = `<defs>${radGrad}<clipPath id="lw"><rect width="250" height="230"/></clipPath><linearGradient id="lf" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a48d74"/><stop offset=".3" stop-color="#c2ab90"/><stop offset="1" stop-color="#ae977d"/></linearGradient></defs>`;
  s += R(-60, -300, W + 120, 820, wall) + [...Array(27)].map((_, i) => R(i * 68 - 40, -300, 20, 650, '#fff', 0, 'opacity=".10"')).join('') + R(-60, 372, W + 120, 136, wet ? '#6f9689' : '#7db3a2') + R(-60, 364, W + 120, 9, '#fbf1e6') + R(-60, 500, W + 120, 10, '#8a745d') + R(-60, 508, 1560, 500, 'url(#lf)')
    + [540, 584, 640].map(y => L(`M-60 ${y}H1480`, '#96806733', 3)).join('') + [...Array(12)].map((_, i) => L(`M${i * 128 + 20} 510L${i * 150 - 110} 680`, '#96806744', 2)).join('');
  s += HS('d301', 'Mrs. Baek, 301', landingDoor(120, '#9a5f52', '#b3776a', '301', { open: S.open === 'baek' ? Who.baek(wet) : 0, mat: '#6f8f86' }) + (S.open === 'baek' ? '' : G(312, 520, E(0, 0, 38, 7, '#0002') + P('M-32-4q-10-40 10-62h44q20 22 10 62z', '#7a4636') + P('M-24-60q24-14 48 0l4 8h-56z', '#94594a') + L('M-20-40q-6 16-2 30', '#a86c5b', 5))));
  s += HS('slog', 'The slogan', R(346, 222, 126, 92, '#0002', 4, 'transform="translate(4 5)"') + R(346, 222, 126, 92, '#d9322e', 4) + R(352, 228, 114, 80, 'none', 2, 'stroke="#ffd34d" stroke-width="2.5"') + T(409, 258, 19, '세상에', '#ffe08a') + T(409, 280, 19, '부럼 없어라', '#ffe08a') + T(409, 300, 12, 'nothing to envy', '#fff'));
  s += HS('d302', 'Home, 302', landingDoor(530, '#7d5136', '#a06c48', '302', { mat: '#d9322e' }) + G(605, 398, R(-34, 0, 68, 30, '#fbe9c8', 4) + T(0, 21, 18, 'home', '#7d5136')) + L('M722 508l-14-150', '#c99b4e', 6) + P('M704 508h40l-10-46h-20z', '#e0b562') + L('M712 506l4-38M724 506v-38M735 506l-4-38', '#b98a3c', 2));
  s += HS('bulb', 'The light', L('M822-300V214', '#5b4a44', 3) + R(812, 206, 20, 22, '#4b4653', 4) + E(822, 229, 9, 3, '#231d26') + G(822, 288, R(-54, -34, 108, 66, '#fffaf0', 3, 'transform="rotate(-2)"') + `<g transform="rotate(-2)">${T(0, -13, 14, 'This bulb was taken', '#3a2430') + T(0, 5, 14, 'by US imperialists.', '#3a2430') + T(0, 23, 14, 'Please hate the dark.', '#d9322e')}</g>` + C(0, -30, 4, '#d9322e')));
  s += HS('d303', 'Mr. Cha, 303', landingDoor(930, '#4d6d86', '#6385a0', '303', { open: S.open === 'cha' ? Who.cha(wet) : 0, mat: '#8d7f9c' }) + (S.open === 'cha' ? '' : `<g class="notes" fill="#3a2430">${wet ? '' : [0, 1].map(i => `<text x="${1064 + i * 26}" y="${236 - i * 22}" font-size="26" style="animation-delay:-${i * .9}s">♪</text>`).join('')}</g>`));
  s += HS('lspk', 'The landing\'s loudspeaker', G(1160, 262, L('M0-36V-560', '#6d6255', 3) + `<g transform="scale(1.1)" class="spk">${speaker(0, 0)}</g>`));
  s += HS('lwin', 'The window', G(1240, 196, R(-12, -12, 214, 190, '#fbf1e6', 4) + `<g transform="scale(.76 .722)"><g clip-path="url(#lw)">${city(0, wet)}</g></g>` + L('M95 0v166M0 80h190', '#fbf1e6', 8) + R(-20, 172, 230, 14, '#fff8ee', 3)) + (S.day === 1 ? G(1296, 370, R(-18, -28, 36, 30, '#c0714a', 4) + R(-21, -32, 42, 9, '#d3845b', 3) + L('M0-32q-16-20-6-40M0-32q18-14 12-34M0-32v-30', '#5f9a5f', 6) + C(0, -66, 9, '#d6568f') + C(-8, -74, 6, '#e77fae') + C(8, -72, 6, '#c23f79')) : G(1296, 370, R(-18, -28, 36, 30, '#c0714a', 4) + R(-21, -32, 42, 9, '#d3845b', 3))));
  if (!wet) s += P('M1240 366h190L1290 640H1010z', '#fff6d8', 'opacity=".22" pointer-events="none"');
  // the stairs go down at the end
  s += HS('down', 'Down to the lobby', P('M1490 508H1760V1000H1490z', '#574b52') + [...Array(8)].map((_, i) => R(1490 + i * 36, 508 + i * 26, 300, 400, i % 2 ? '#8f8379' : '#a3978c') + R(1490 + i * 36, 508 + i * 26, 300, 6, '#c2b5a6')).join('') + L('M1484 520V398L1760 600', '#7d5136', 12) + L('M1484 398l276 202', '#a06c48', 5) + [0, 1, 2, 3].map(i => L(`M${1530 + i * 52} ${434 + i * 38}v106`, '#7d5136', 6)).join('') + C(1484, 392, 13, '#a06c48') + G(1590, 300, R(-66, -26, 132, 50, '#fff8ee', 5) + T(0, -3, 18, 'the lobby', '#3a2430') + T(0, 16, 16, '아래로 ▼', '#d9322e')));
  if (wet) s += R(-60, -300, W + 120, 1400, '#5a6d86', 0, 'opacity=".13" pointer-events="none"');
  return s;
};
addRoom('landing', { w: 1700, far: 1440, draw: wideLanding, enter: { apt: 605, lobby: 1430 }, who: { baek: 200, cha: 1010, spk: 1160 },
  marks: { d301: [195, 196], d302: [605, 196], d303: [1005, 196], down: [1590, 262] }, stand: { d301: 305, slog: 409, d302: 605, bulb: 822, d303: 905, lspk: 1160, lwin: 1335, down: 1430 } });
Object.assign(D, {
  slog() { note(S.day === 2 ? 'We have nothing to envy in the world. It was here yesterday, too.' : 'We have nothing to envy in the world! It is a song, and a policy.'); },
  bulb() { S.bulb = (S.bulb || 0) + 1; note(S.day === 2 ? 'The US imperialists still have the bulb. They must be able to see everything by now.' : ['A light bulb, stolen by the US imperialists. They came nine thousand kilometers for it.', 'They took this one because it was the best one.', 'Before the US imperialists took it, it also did not work. They had planned ahead.'][(S.bulb - 1) % 3]); }
});

// ---- nothing to envy ----
// Bora looks round a neighbor's doorway, and the neighbor gets in the way. o: head, back (the room), front(state) (who or what gets in
// the way), look [[x, y, reach, what is said]], block(gaze, dt, found) moves it and says whether the view is covered.
// [shared
const EYES = `<g class="eyes"><circle class="ring" r="27" fill="none" stroke="#fff8f4" stroke-width="6" opacity=".6"/><circle class="arc" r="27" fill="none" stroke="#ffd34d" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90)"/><g class="open">${E(-10, 0, 9.5, 12.5, '#fff', 'stroke="#3a2430" stroke-width="3"') + E(10, 0, 9.5, 12.5, '#fff', 'stroke="#3a2430" stroke-width="3"') + C(-9, 1, 5, '#3a2430') + C(9, 1, 5, '#3a2430')}</g><g class="shut">${L('M-18 0q8 7 16 0M2 0q8 7 16 0', '#3a2430', 4.5)}</g></g>`;
// shared]
// the frame around both doorways: the door, open, on the left, and the landing on the right
const doorway = (who) => { const b = who === 'baek', c = b ? ['#9a5f52', '#b3776a', '301'] : ['#4d6d86', '#6385a0', '303']; return P('M84-900V1200L-150 1200V-900z', c[0]) + R(-120, -300, 170, 420, c[1], 6) + R(-120, 150, 170, 400, c[1], 6) + R(-85, 34, 100, 50, '#fff8ee', 6) + T(-35, 70, 32, c[2], '#3a2430') + C(56, 176, 12, '#e8c867') + [...Array(24)].map((_, i) => R(700 + i * 68, -900, 20, 1142, '#fff', 0, 'opacity=".12"')).join('') + R(760, 40, 168, 122, '#0002', 4) + R(756, 34, 168, 122, '#d9322e', 4) + R(764, 42, 152, 106, 'none', 2, 'stroke="#ffd34d" stroke-width="3"') + T(840, 82, 25, '세상에', '#ffe08a') + T(840, 111, 25, '부럼 없어라', '#ffe08a') + T(840, 137, 16, 'nothing to envy', '#fff'); };
async function peek(o) {
  playOv(`<div class="call in"><b>${o.head}</b></div><div class="scene"><svg viewBox="0 0 760 360">${R(-1800, -900, 4400, 2400, o.wall) + R(-1800, 250, 4400, 1200, o.wains) + R(-1800, 242, 4400, 9, '#fbf1e6') + R(84, -900, 592, 2400, '#fbf1e6') + R(106, -900, 548, 2400, o.room) + R(106, 292, 548, 1200, o.floor) + R(106, 286, 548, 8, '#0002') + o.back + doorway(o.who) + '<g id="pw"></g>' + `<g id="pe">${EYES}</g>`}</svg></div><p class="cap" aria-live="polite"></p><div class="moves" hidden></div>`);
  ov.classList.add('tea', 'peek'); const svg = ov.querySelector('.scene svg'), who = ov.querySelector('#pw'), eyes = ov.querySelector('.eyes'), arc = ov.querySelector('.arc'), g = { x: 380, y: 150 }, seen = new Set(); let to = null, hold = 0, on = -1, quiet = 0, since = 0;
  const at = e => { const m = svg.getScreenCTM(); to = [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d]; }; ov.onpointermove = ov.onpointerdown = at; cap(o.first);
  await frames(dt => {
    const p = Game.pad, sp = 430; since += dt; quiet -= dt;
    if (p.x || p.y) { to = null; g.x += p.x * sp * dt; g.y += p.y * sp * dt; } else if (to) { const dx = to[0] - g.x, dy = to[1] - g.y, d = Math.hypot(dx, dy), k = Math.min(1, sp * 1.15 * dt / (d || 1)); g.x += dx * k; g.y += dy * k; }
    g.x = Math.max(120, Math.min(640, g.x)); g.y = Math.max(20, Math.min(340, g.y));
    const hid = o.block(g, dt, seen.size, since, who); let n = -1; if (!hid) o.look.forEach((l, i) => { if (!seen.has(i) && Math.hypot(g.x - l[0], (g.y - l[1]) * (l[4] || 1)) < l[2]) n = i; });
    if (n !== on) { on = n; hold = 0; } if (n >= 0) hold += dt; if (hid && quiet < 0 && o.look.some(l => Math.hypot(g.x - l[0], g.y - l[1]) < l[2])) { quiet = 4.5; cap(o.hush[(o.said = (o.said || 0) + 1) % o.hush.length]); Snd.fx(o.who); }
    eyes.setAttribute('transform', `translate(${g.x} ${g.y})`); eyes.classList.toggle('no', !!hid); arc.setAttribute('stroke-dasharray', `${Math.min(100, hold / o.need * 100)} 100`);
    if (n >= 0 && hold >= o.need) { seen.add(n); hold = 0; on = -1; since = 0; quiet = 3.2; Snd.fx('pop'); cap(o.look[n][3]); ov.querySelector('.call b').textContent = o.tally(seen.size); if (o.got) o.got(n); }
    return seen.size === o.look.length;
  });
  ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok'); eyes.remove();
  let t = 0; await frames(dt => { o.block({ x: 380, y: 180 }, dt, 9, 0, who); return (t += dt) > 1.6; }); return who;
}
// Then something is held out. Resolves to the item they take, or nothing.
async function holdOut(who, o) {
  const can = [...S.inv.filter(i => ['kettle', 'cert', 'btn', 'candle'].includes(i)), '']; let i = Math.max(0, can.indexOf(o.wants)), was = 1, tap = '', out, y = 0; if (o.first !== undefined && !can.includes(o.wants)) i = 0;
  const moves = ov.querySelector('.moves'), hand = ov.querySelector('#ph'); moves.hidden = false; moves.innerHTML = '<button data-m="l"><i>◀</i>Another</button><button data-m="a"></button><button data-m="r">Another<i>▶</i></button>'; const mid = moves.children[1];
  moves.querySelectorAll('button').forEach(b => { b.onclick = () => tap = b.dataset.m; }); ov.querySelector('.call b').textContent = o.head; cap(o.say);
  const show = () => { const k = can[i]; hand.innerHTML = `<g class="hand">${k ? L('M-6 34q-10 70-40 190', '#f4efe6', 40) + C(-2, 34, 25, '#f0c4a4') + `<g transform="scale(1.7)">${ART[k]()}</g>` + E(16, 38, 17, 9, '#f0c4a4', 'transform="rotate(-12)"') : G(0, 30, C(0, 0, 25, '#f0c4a4') + [-22, -8, 7, 21].map((x, j) => L(`M${x * .6}-8L${x} ${-42 + Math.abs(j - 1.5) * 5}`, '#f0c4a4', 12)).join('') + L('M-6 14q-10 70-40 190', '#f4efe6', 40))}</g>`; mid.innerHTML = k ? `Offer the ${{ kettle: 'kettle', cert: 'certificate', btn: 'button', candle: 'candle end' }[k]}` : 'Say goodbye'; mid.classList.add('on'); }; show();
  await frames(dt => {
    const p = Game.pad, d = p.x < -.5 ? 'l' : p.x > .5 ? 'r' : '', go = tap || (d && !was ? d : p.aNew ? 'a' : ''); was = d; tap = ''; o.move(dt, who); y += dt; hand.setAttribute('transform', `translate(500 ${268 + Math.sin(y * 2.4) * 5})`);
    if (go === 'l' || go === 'r') { i = (i + (go === 'l' ? -1 : 1) + can.length) % can.length; Snd.fx('click'); show(); }
    if (go === 'a') { const k = can[i]; if (!k || k === o.wants) { out = k; return true; } Snd.fx(o.who); cap(o.no[k]); hand.firstChild.classList.add('nope'); setTimeout(() => hand.firstChild && hand.firstChild.classList.remove('nope'), 400); }
    return false;
  });
  if (out) { Snd.fx('ok'); let t = 0; await frames(dt => { t += dt; hand.setAttribute('transform', `translate(${500 - 120 * Math.min(1, t * 3)} ${268 - 40 * Math.min(1, t * 3)}) scale(${1 - .45 * Math.min(1, t * 3)})`); return t > .5; }); } closeOv(); return out;
}

// 301. Mrs. Baek stands wherever Bora is looking.
const room301 = () => R(140, 64, 122, 9, '#a9764c', 2) + [168, 202, 236].map(x => P(`M${x - 15} 42h30q-2 21-11 21h-8q-9 0-11-21z`, '#f4efe6') + L(`M${x - 13} 49h26`, '#6fa3b8', 2.5)).join('')
  + Leaders.ids.map((id, i) => R(303 + i * 53, 24, 48, 62, '#8a5a24', 2) + R(306 + i * 53, 27, 42, 56, '#dba83c', 1) + Leaders.svg(id, 38, 52, 308 + i * 53, 29)).join('') + R(518, 30, 104, 66, '#dba83c', 2) + R(523, 35, 94, 56, '#fff6df') + T(570, 60, 18, '모범 가정', '#d9322e') + T(570, 80, 13, 'Model household', '#3a2430')
  + R(142, 262, 118, 70, '#8a5c3b', 4) + R(150, 270, 48, 54, '#a06c48', 3) + R(204, 270, 48, 54, '#a06c48', 3) + R(152, 176, 98, 86, '#4b4653', 8) + R(161, 185, 66, 62, '#77858c', 8) + L('M170 196l18-6', '#fff', 4, 'opacity=".5"') + C(239, 198, 5, '#c9c9c9') + C(239, 214, 5, '#c9c9c9') + P('M146 176q55-16 110 0l-14 18-14-14-14 14-13-14-14 14-14-14-13 14z', '#fff8ee')
  // the boy, his book and the lamp
  + R(506, 306, 134, 12, '#8f5638', 4) + R(516, 318, 10, 30, '#6b3f28') + R(622, 318, 10, 30, '#6b3f28') + L('M612 306v-54q0-18-22-20', '#6d6777', 5) + P('M566 226l30 0 8 20h-44z', '#d9695f') + R(576, 246, 12, 8, '#4b4653', 2) + G(544, 306, P('M-30 0q2-44 30-44t30 44z', '#6385a0') + C(0, -58, 23, '#2d2028') + E(0, -53, 19, 18, '#f1c9a9') + L('M-9-53q4 4 7 0M3-53q4 4 7 0', '#33222b', 3) + P('M-19-62q18-16 38 0-6-18-19-18t-19 18z', '#2d2028') + P('M-24-10l24 6 24-6v-18l-24 6-24-6z', '#fff8ee', 'stroke="#c9b8a4" stroke-width="2"') + L('M0-4v-18', '#c9b8a4', 2));
async function peekBaek() {
  let x = 380, way = 0; const put = (w, dt) => { if (!w.firstChild) w.innerHTML = `<g>${G(0, 0, `<g transform="scale(1.78)">${Who.baek()}</g>`)}</g>`; w.firstChild.setAttribute('transform', `translate(${x} ${384 + Math.abs(Math.sin(way / 22)) * -5}) rotate(${Math.sin(way / 22) * 2})`); };
  const step = (to, dt, sp) => { const d = Math.max(-sp * dt, Math.min(sp * dt, to - x)); x += d; way += Math.abs(d); };
  const w = await peek({ who: 'baek', head: 'Look past Mrs. Baek', wall: '#cfdcbf', wains: '#7db3a2', room: '#e5cfae', floor: '#b98d5f', back: room301(), need: .55, first: 'She is standing where you are looking. Look somewhere else, quickly!', tally: n => `Things to envy: 0 of ${n}`,
    hush: ['“That? That’s only me. Look at me!”', '“There’s nothing there, dear. We’re very proud of it.”', '“I was just about to stand here anyway.”', '“You don’t want to look at that. It’s perfect.”'],
    look: [[201, 48, 48, 'Three bowls! They are kept empty, so that they are ready.'], [380, 55, 62, 'The leaders. Straight, dusted, and pleased with the bowls.', 1.3], [570, 62, 52, 'A model household! It was the model for this one.'], [201, 220, 58, 'A television! It will be wonderful when the electricity comes to visit.'], [570, 262, 62, 'Her boy is reading by a lamp. There is no bulb in the lamp.']],
    block: (g, dt, n, since, w) => { step(Math.max(215, Math.min(545, g.x)), dt, (n > 5 ? 200 : 120 + n * 22) * Math.max(.45, 1 - Math.max(0, since - 9) * .06)); put(w, dt); return Math.abs(g.x - x) < 62 && g.y > 24; } });
  return { w, move: dt => { step(330, dt, 200); put(w, dt); } };
}
// 303. Mr. Cha has a newspaper. The Marshal is on the front of it, so it may not be folded, and it may not be put down.
const NEWS = [['Marshal looks', 'at a bucket'], ['US imperialists', 'jealous of bucket'], ['Harvest is now', 'larger than field'], ['Everybody agrees', 'with everybody'], ['Sun rises', 'on schedule'], ['Yesterday', 'a great success']];
const room303 = () => R(150, 214, 96, 14, '#8f5638', 4) + L('M160 228v104M236 228v104', '#6b3f28', 8) + G(198, 214, R(-46, -74, 34, 74, '#d9322e', 5) + R(12, -74, 34, 74, '#d9322e', 5) + [...Array(6)].map((_, i) => R(-12 + i * 4, -70, 4, 66, i % 2 ? '#fff8ee' : '#3a2430')).join('') + [...Array(5)].map((_, i) => R(30, -66 + i * 13, 14, 9, '#fff8ee', 1)).join('')) + Leaders.ids.map((id, i) => R(136 + i * 47, 24, 42, 54, '#8a5a24', 2) + Leaders.svg(id, 34, 46, 140 + i * 47, 28)).join('') + C(575, 70, 32, '#8a5c3b') + C(575, 70, 25, '#fffaf0') + L('M575 70V52M575 70l12 6', '#3a2430', 4) + R(540, 180, 90, 150, '#7a5668', 4) + R(548, 190, 34, 130, '#94697d', 3) + R(588, 190, 34, 130, '#94697d', 3);
async function peekCha() {
  const foot = 436, k = 2.15, by = i => foot + [-112, -92, -72, -52][i] * k, pp = { x: 380, y: 240, up: 0, t: 0, n: 0, r: 0 }; let made = 0;
  const page = () => { const [a, b] = NEWS[pp.n % NEWS.length]; return R(-128, -82, 256, 164, '#0002', 2, 'transform="translate(4 6)"') + R(-128, -82, 256, 164, '#f7f1e3', 2) + L('M0-82V82', '#d8cdb8', 3) + T(-64, -58, 19, '로동신문', '#d9322e') + L('M-118-50H118', '#3a2430', 2) + T(-64, -28, 15, a, '#3a2430') + T(-64, -10, 15, b, '#3a2430') + [4, 14, 24, 34, 44, 54, 64].map(y => L(`M-116 ${y}h104`, '#b7ab98', 3)).join('') + Leaders.svg('un', 92, 116, 18, -42) + R(18, -42, 92, 116, 'none', 0, 'stroke="#d9322e" stroke-width="3"') + C(-128, 10, 15, '#e2b08a') + C(128, 10, 15, '#e2b08a'); };
  const put = w => { if (!made) { made = 1; w.innerHTML = `<g id="cm">${G(380, foot, `<g transform="scale(${k})">${Who.cha()}</g>`)}</g><g id="np">${page()}</g>`; } w.lastChild.setAttribute('transform', `translate(${pp.x} ${pp.y - pp.up * 176}) rotate(${pp.r + pp.up * -5})`); };
  const act = (g, dt, busy, w) => { pp.t += dt; const every = 2.5, over = 1.55, q = pp.t % (every + over); if (busy) { const u = q > every ? Math.sin(Math.min(1, (q - every) / over) * Math.PI) : 0, was = pp.up; pp.up = Math.min(1, u * 1.7); if (!was && pp.up) { Snd.fx('peel'); } if (was && !pp.up) { pp.n++; if (w.lastChild) w.lastChild.innerHTML = page(); } } else pp.up = Math.max(0, pp.up - dt * 3);
    const s = 150 * dt; pp.x += Math.max(-s, Math.min(s, Math.max(330, Math.min(430, g.x)) - pp.x)); pp.y += Math.max(-s, Math.min(s, Math.max(205, Math.min(300, g.y)) - pp.y)); pp.r = Math.sin(pp.t * 1.7) * 1.4; put(w); return Math.abs(g.x - pp.x) < 128 && Math.abs(g.y - (pp.y - pp.up * 176)) < 82; };
  let w; w = await peek({ who: 'cha', head: 'Count Mr. Cha\'s buttons', wall: '#cfdcbf', wains: '#7db3a2', room: '#c9c3d6', floor: '#a58a72', back: room303(), need: .4, first: 'He is only reading. Wait until he turns the page, and look at his coat.', tally: n => `Buttons admired: ${n} of 4`,
    hush: ['“I’m reading. It’s very interesting. It’s about a bucket.”', '“I can’t put it down. His picture is on it. You can’t put it down, or fold it.”', '“I’d show you my coat, but I’d have to stop reading about the Marshal.”', '“Every button is present. You have my word, and here is a newspaper.”'],
    look: [0, 1, 2, 3].map(i => [380, by(i), 58, ['The first button. Splendid!', 'The second button is a thread.', 'The third button. It looks tired.', 'The fourth button, which he has moved up in rank.'][i], 2.6]),
    block: (g, dt, n, since, w) => act(g, dt, n < 9, w) });
  return { w, move: dt => { act({ x: 330, y: 290 }, dt, 0, w); } };
}
const BAEK_NO = { kettle: '“It’s a lovely kettle. He’s tried reading by ours.”', cert: '“A certificate! We have that one. It does burn, but it doesn’t last.”', btn: '“That’s a good button. We’re all buttoned here. It’s Mr. Cha who comes undone.”' };
const d301a = D.d301, d303a = D.d303;
D.d301 = async function () {
  const f = S.f; if (!wideRoom() || S.day === 2 || f.match) return d301a();
  Snd.fx('knock'); await wait(600); S.open = 'baek'; render(1); let v;
  if (!f.baek1) { await say('baek', 'Good morning, Bora! We have nothing to envy in the world. Thank you for not asking.', 'Matches? Oh, we’ve got plenty. We’ve got two.'); v = await peekBaek(); f.baek1 = 1; closeOv();
    await say('baek', 'The lamp is so bright that he can’t read by it. It’s the Party’s light, you see. It’s the very best kind.', 'We don’t need a candle. If there were a candle, we wouldn’t need that either.'); }
  else await say('baek', has('candle') ? 'Back again? We still have everything.' : 'We still don’t need a candle, dear. He’s only on page four.');
  const i = await offerAt('baek', { head: 'Offer her something she doesn’t need', say: 'What have you got in your bag?', wants: 'candle', no: BAEK_NO });
  if (i) { lose('candle'); f.match = 1; warm(20); await say('baek', 'Oh. Oh, that’s half a candle.', 'Take both matches. One to light it, and one for when that doesn’t.'); S.open = ''; give('match'); note('Two matches! From each according to his ability, to each according to who knocks.'); }
  else if (!has('candle')) note('She doesn’t need a candle. Perhaps Mr. Cha at 303 has one he doesn’t need.'); S.open = '';
};
D.d303 = async function () {
  const f = S.f; if (!wideRoom() || S.day === 2 || f.cha || !f.baek1) return d303a();
  Snd.fx('knock'); await wait(600); S.open = 'cha'; render(1);
  if (!f.cha1) { await say('cha', 'Is it inspection already? No? Good. I’m completely ready. There’s nothing wrong with my coat.'); await peekCha(); f.cha1 = 1; closeOv();
    await say('cha', 'It fell off during the applause for the Marshal, last month. I couldn’t very well stop to look for it.', 'A man with a missing button has given something away. That’s how they’ll put it.'); }
  const i = await offerAt('cha', { head: 'Offer him something for the gap', say: 'What have you got in your bag?', wants: 'btn', no: { kettle: '“I could hold it in front. No. They’d ask why I was holding a kettle.”', cert: '“Congratulations. I don’t think I can sew it on.”', candle: '“You keep that.”' } });
  if (i) { lose('btn'); f.cha = 1; warm(20); render(1); await say('cha', 'Brass! That’s better than the ones that match.', 'Have this candle end. I play in the dark anyway. It’s the same three chords, they’re always where I left them.'); S.open = ''; give('candle'); note('Half a candle! Mrs. Baek at 301 doesn’t need one. Hurry!'); }
  S.open = '';
};
// the same doorway, with the neighbor standing still and an arm held out
async function offerAt(who, o) {
  playOv(`<div class="call in"><b></b></div><div class="scene"><svg viewBox="0 0 760 360">${R(-1800, -900, 4400, 2400, '#cfdcbf') + R(-1800, 250, 4400, 1200, '#7db3a2') + R(-1800, 242, 4400, 9, '#fbf1e6') + R(84, -900, 592, 2400, '#fbf1e6') + R(106, -900, 548, 2400, who === 'baek' ? '#e5cfae' : '#c9c3d6') + R(106, 292, 548, 1200, who === 'baek' ? '#b98d5f' : '#a58a72') + (who === 'baek' ? room301() : room303()) + doorway(who) + `<g id="pw" class="gran">${G(330, 400, `<g transform="scale(1.85)">${Who[who]()}</g>`)}</g><g id="ph"></g>`}</svg></div><p class="cap" aria-live="polite"></p><div class="moves" hidden></div>`);
  ov.classList.add('tea', 'peek'); return holdOut(ov.querySelector('#pw'), { ...o, who, move: () => 0 });
}
