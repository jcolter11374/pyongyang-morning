// Apartment 302 drawn for the whole window, and the two tasks of the opening. This is added to the end of act one by build.mjs,
// so it can use and replace anything in that act. js/stage.js moves the camera.
// What stands between [shared and shared] is also given to the acts after this one.
// [shared
const AW = 1800, FAR = 1296, inApt = () => S.scene === 'apt' && Game.lying();
// Every wide room of this act: w how wide it is, far where walking ends, marks, stand where Bora stops for each thing, who where people are,
// enter where she comes in from each other room, draw the picture.
const WIDE = {}, wideRoom = () => Game.lying() && WIDE[S.scene], share = (x, name = S.scene) => x / WIDE[name].w * 1000;
// shared]
function addRoom(name, o) {
  const scene = SCENE[name], marks = MARKS[name]; WIDE[name] = o; SCENE[name] = S => wideRoom() ? o.draw(S) : scene(S); Object.defineProperty(MARKS, name, { get: () => wideRoom() ? o.marks : marks });
}
// [shared
const go1 = go; go = (scene, bx) => { const w = Game.lying() && WIDE[scene], x = w && w.enter && w.enter[S.scene]; return go1(scene, x ? share(x, scene) : bx); };
Game.redraw = () => { if (S && WIDE[S.scene] && $('#scroll').firstElementChild && !$('#full').firstChild) render(1); };
// what render() asks for: the size of the drawing, Bora's place in it, and Bora
Bust.gran = '-54 -196 108 108';
const canvasOf = () => { const w = wideRoom(); Game.wide(!!w); return w ? `viewBox="0 0 ${w.w} 640" data-w="${w.w}" data-far="${w.far}"` : 'viewBox="0 0 1000 600"'; };
const boraX = () => S.bx * (wideRoom() ? WIDE[S.scene].w / 1000 : 1), boraY = () => wideRoom() ? 594 : footY();

// Bora in parts, so that arms, legs and head can move on their own.
const hero = () => {
  const arm = (s, c) => `<g class="arm ${s < 0 ? 'al' : 'ar'}" style="transform-origin:${25 * s}px -86px">${L(`M${25 * s}-87q${11 * s} 16 ${8 * s} 36`, c, 12) + C(33 * s, -48, 6.5, '#f0c4a4')}</g>`;
  const leg = (s) => `<g class="leg ${s < 0 ? 'll' : 'lr'}" style="transform-origin:${11 * s}px -36px">${R(11 * s - 6, -40, 12, 36, '#4d4152', 4) + P(`M${11 * s - 8}-10h14q8 2 8 9h-22z`, '#2b2230')}</g>`;
  return E(0, 0, 40, 7, '#0003', 'class="shade"') + leg(-1) + leg(1) + `<g class="upper" style="transform-origin:0 -40px">` + arm(-1, '#e6ded1')
    + P('M-26-86h52l10 55q-36 11-72 0z', '#35507e') + P('M5-84h21l10 54q-15 5-29 5z', '#2a406a') + L('M-14-60l-4 30M14-60l4 30', '#2a406a', 2)
    + P('M-26-92q26-14 52 0l3 34q-29 7-58 0z', '#f4efe6') + P('M8-97q12 1 18 5l3 34q-9 2-18 3z', '#e2dace') + C(0, -70, 1.8, '#b9ad9b') + arm(1, '#f4efe6')
    + P('M-19-95q19 12 38 0l-3 13q-16 8-32 0z', '#d9322e') + P('M-3-84l-9 26 12-5 11 6-8-27z', '#c02624')
    + `<g class="head" style="transform-origin:0 -96px">` + C(0, -122, 32, '#2d2028') + `<g class="tails">${L('M-27-114q-13 14-7 34M27-114q13 14 7 34', '#2d2028', 12) + C(-34, -82, 5, '#d9322e') + C(34, -82, 5, '#d9322e')}</g>`
    + E(0, -116, 26, 25, '#f5cfb1') + `<g class="look">${face(-112, 26).replace(/<ellipse[^>]*fill="#33222b"[^>]*>/g, m => m.replace('<ellipse', '<ellipse class="eye"')) + L('M-13-122q4-3 7-1M13-122q-4-3-7-1', '#2d2028', 2)}</g>`
    + P('M-28-119q2-27 28-28 26 1 28 28-14-3-18-15-14 13-38 15z', '#2d2028') + L('M-12-142q8-5 18-3', '#5d4654', 3) + '</g></g>';
};

// the window was drawn elsewhere: this puts it in the wall, a little lower than it is wide
const inWall = s => `<g transform="translate(640 242) scale(1 .86) translate(-300 -196)">${s}</g>`;
// a framed leader, with or without this morning's dust
const leader = (id, x, y, w, h, clean) => R(x - 7, y - 5, w + 18, h + 18, '#0002', 4) + R(x - 8, y - 8, w + 16, h + 16, '#8a5a24', 4) + R(x - 4, y - 4, w + 8, h + 8, '#dba83c', 3) + Leaders.svg(id, w, h, x, y) + (clean ? L(`M${x + 12} ${y + h - 14}l22-${h - 30}`, '#fff', 7, 'opacity=".4"') : R(x, y, w, h, '#7c7368', 0, 'opacity=".6"'));
// The skyline: the Ryugyong Hotel, which is not open, and the Juche Tower, whose torch is never out.
const skyline = city;
const hotelArt = (night, wet) => P('M100 26q7 74 40 136H60q33-62 40-136z', night ? '#2b2a52' : wet ? '#7f95a5' : '#8fb4c6') + P('M100 26q7 74 40 136h-32q-4-70-8-136z', night ? '#23214a' : wet ? '#6e8494' : '#76a0b5') + [56, 78, 100, 122, 144].map((y, i) => L(`M${93 - i * 5.4} ${y}H${107 + i * 5.4}`, night ? '#3a3868' : '#ffffff66', 1.4)).join('')
    + (night ? `<g class="show">${['#ff5a4f', '#ffd34d', '#5fd0ff', '#ff8fc0', '#7ee08a'].map((c, i) => P(`M${98 - i * 6.4} ${50 + i * 22}h${5 + i * 6.2}l3 18h-${11 + i * 7.4}z`, c, `opacity=".85" style="animation-delay:-${i * .6}s"`)).join('')}</g>` : C(100, 27, 1.8, '#fff'));
const towerArt = night => P('M29 34h12l5 90H24z', night ? '#4a466f' : '#efe6da') + P('M35 34h6l5 90H35z', night ? '#3d395f' : '#d8ccbc') + R(27, 30, 16, 5, night ? '#5a567f' : '#fbf6ec', 1) + R(31, 24, 8, 7, '#c9a24a', 1) + (night ? C(35, 14, 22, '#ff6a3d', 'opacity=".28"') : '') + P('M29 24q-5-9 5-18 0 5 3 6 2-3 1-6 10 9 3 18z', '#e23b2e', 'class="torch"');
city = (night, wet) => {
  return skyline(night, wet).replace('<rect x="6" y="78"', G(14, 0, hotelArt(night, wet)) + G(22, 0, towerArt(night)) + '<rect x="6" y="78"');
};
const wideApt = S => {
  const n = S.night, d = S.dark, f = S.f, wet = S.day === 2, day = !n && !wet; let s = '';
  s += `<defs>${radGrad}<clipPath id="wc"><rect x="0" y="0" width="250" height="230"/></clipPath>
    <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fc4b6"/><stop offset=".55" stop-color="#b3ddd1"/><stop offset="1" stop-color="#a5d3c6"/></linearGradient>
    <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#b9843a"/><stop offset=".25" stop-color="#d6a552"/><stop offset="1" stop-color="#c4913f"/></linearGradient>
    <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff6d8" stop-opacity=".55"/><stop offset="1" stop-color="#fff1c9" stop-opacity=".05"/></linearGradient>
    <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#b3a8a0"/><stop offset=".45" stop-color="#968b84"/><stop offset="1" stop-color="#6f6660"/></linearGradient>
    <pattern id="wp" width="68" height="76" patternUnits="userSpaceOnUse">${R(0, 0, 22, 76, '#fff', 0, 'opacity=".10"')}<g opacity=".35" transform="translate(45 38)">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-6" rx="2.8" ry="4.6" fill="#fff" transform="rotate(${a})"/>`).join('') + C(0, 0, 2.6, '#f0c95a')}</g></pattern>
    <radialGradient id="cn"><stop stop-color="#ffcf7a" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient></defs>`;
  // walls and floor
  s += R(-40, -40, AW + 80, 520, 'url(#wl)') + R(0, 0, AW, 400, 'url(#wp)') + R(0, 0, AW, 46, '#f3e8da') + R(0, 46, AW, 7, '#cdbcaa') + R(0, 400, AW, 76, '#e7a8a0') + [...Array(30)].map((_, i) => R(6 + i * 60, 414, 44, 48, '#f0bab2', 3)).join('') + R(0, 393, AW, 10, '#fbf1e6') + R(0, 403, AW, 3, '#c98d86')
    + R(-40, 474, AW + 80, 420, 'url(#fl)') + R(0, 466, AW, 12, '#8a5c34') + [506, 548, 600, 668, 760].map(y => L(`M0 ${y}H${AW}`, '#b07f35', 2)).join('') + [...Array(34)].map((_, i) => { const r = i % 4, y = [478, 506, 548, 600][r], h = [28, 42, 52, 68][r], x = i * 53 + r * 37; return L(`M${x} ${y}v${h}`, '#b07f35', 2); }).join('');
  s += E(1120, 594, 200, 25, '#a8453f') + E(1120, 594, 182, 20, '#c9605a') + E(1120, 594, 148, 15, 'none', 'stroke="#f0c9a0" stroke-width="3" stroke-dasharray="14 9"');
  // from the left: the door, the kitchen, the window, the wall that matters, and Grandma at the far end, so that nobody has to be walked past
  s += HS('door', S.day === 2 ? 'The landing' : 'Out to the landing', R(40, 232, 134, 244, '#6d452c', 5) + R(50, 242, 114, 234, '#a06c48', 3) + R(50, 242, 8, 234, '#8b5a3a') + [[64, 286, 86, 66], [64, 366, 86, 94]].map(a => R(...a, '#8e5d3c', 4) + R(a[0] + 6, a[1] + 6, a[2] - 12, a[3] - 12, '#97643f', 3)).join('') + C(152, 358, 7, '#e8c867') + C(150, 356, 2.4, '#fff6cf') + R(82, 252, 50, 24, '#fbf1e6', 4) + T(107, 271, 19, '302', '#3a2430') + P('M40 478h134l10 14H30z', '#8f7a5a'));
  s += HS('thermo', 'Thermometer', G(222, 306, thermo(0, 0, S.temp)));
  // the cupboard, the jar and the stove
  s += E(360, 488, 78, 8, '#0002') + R(292, 372, 136, 114, '#7d5136', 5) + R(284, 366, 152, 12, '#a3704a', 4) + R(302, 386, 54, 90, '#94623f', 3) + R(364, 386, 54, 90, '#94623f', 3) + C(350, 432, 4, '#e8c867') + C(370, 432, 4, '#e8c867');
  s += HS('jar', 'Barley jar', E(360, 366, 40, 5, '#0002') + R(326, 288, 68, 78, '#cfe0db', 12, 'opacity=".95"') + R(333, 298, 9, 56, '#fff', 4, 'opacity=".7"') + R(330, 274, 60, 18, '#a65f3c', 6) + R(334, 312, 52, 32, '#fffaf0', 3) + T(360, 335, 21, '보리', '#3a2430') + (f.cert ? '' : R(344, 348, 32, 13, '#f3dfa6', 2)));
  s += HS('stove', 'Stove', R(520, 60, 24, 330, '#8b817a') + R(520, 60, 8, 330, '#a79c94') + L('M516 236h32', '#6f6660', 5) + G(520, 502, `<g transform="scale(1.12)">${stoveArt(0, 0).replace('#9a8f88', 'url(#st)')}</g>`) + (f.lit ? G(520, 484, `<g class="fl">${P('M-14 0q-6-16 8-26 0 9 7 8 0-10 8-14 10 18 1 32z', '#f0862e') + P('M-5 0q0-9 6-13 7 6 5 13z', '#ffe08a')}</g>`) : '') + (f.kettle && !f.lit ? '' : kettle(520, 380, 1.1)));
  // the window, and under it the radiator, which is decorative
  s += E(762, 484, 92, 6, '#0002') + [...Array(9)].map((_, i) => R(684 + i * 18, 432, 14, 48, '#ece4da', 6) + R(693 + i * 18, 436, 4, 40, '#cfc4b8', 2)).join('') + L('M676 470h12M844 470h16v12', '#cfc4b8', 6);
  s += HS('window', 'Window', inWall(G(300, 196, `<g transform="scale(.98 .86)"><g clip-path="url(#wc)">${city(n, wet)}</g></g>`) + `<path d="M300 196h245v198H300z" fill="none" stroke="#fbf1e6" stroke-width="13"/><path d="M307 203h231v184H307z" fill="none" stroke="#d9c8b8" stroke-width="2"/>` + L('M422 196v198', '#fbf1e6', 9) + (S.temp < 12 ? P('M307 203h60q-46 8-60 46zM538 388h-58q46-8 58-44z', '#fff', 'opacity=".78"') : '')
    + P('M282 184h40q-4 96-34 206h-8z', '#f2c14e') + P('M563 184h-40q4 96 34 206h8z', '#f2c14e') + L('M294 190q0 90-10 190M308 190q-2 90-20 190M551 190q0 90 10 190M537 190q2 90 20 190', '#d9a233', 3) + R(270, 176, 305, 10, '#8a5c3b', 5) + C(270, 181, 8, '#8a5c3b') + C(575, 181, 8, '#8a5c3b') + R(284, 392, 277, 15, '#fff8ee', 3) + R(284, 405, 277, 5, '#c9a89c')));
  if (day) s += `<g pointer-events="none">${P('M654 246h108L1090 900H740z', 'url(#sh)', 'opacity=".6"')}${[[770, 330], [810, 400], [860, 460], [740, 280], [900, 520], [820, 500]].map((a, i) => `<circle class="mote" cx="${a[0]}" cy="${a[1]}" r="2.2" fill="#fffbe6" style="animation-delay:-${i * 1.7}s"/>`).join('')}</g>`;
  s += HS('portraits', 'The portraits', Leaders.ids.map((id, i) => leader(id, 918 + i * 112, 248, 88, 114, f.portraits)).join(''));
  s += HS('speaker', 'Loudspeaker', G(1290, 276, L('M0-36V-236', '#6d6255', 3) + `<g transform="scale(1.3)" class="spk">${speaker(0, 0)}</g>`));
  s += HS('calendar', 'Calendar', G(368, 26, L('M1004 214l14-12 14 12', '#8a5c3b', 3) + R(984, 212, 68, 84, '#0002', 4, 'transform="translate(4 5)"') + R(984, 212, 68, 84, '#fffaf0', 4) + R(984, 212, 68, 22, '#d9322e', 4) + T(1018, 229, 15, '10월', '#fff') + T(1018, 270, 38, S.date || (S.day === 2 ? '5' : '4'), S.date || S.day === 2 ? '#3a2430' : '#d9322e') + T(1018, 288, 14, S.week || (S.day === 2 ? '월' : '일'), '#8c7a70')));
  // a shelf of bowls, all of them empty
  s += G(400, 14, R(1156, 306, 190, 11, '#8a5c3b', 3) + L('M1174 317v20M1328 317v20', '#6d4a2e', 6) + [1184, 1222].map(x => P(`M${x - 17} 284h34q-2 21-12 21h-10q-10 0-12-21z`, '#f4efe6') + L(`M${x - 15} 291h30`, '#6fa3b8', 2.5)).join('') + [0, 1, 2].map(i => E(1272, 302 - i * 6, 24, 5, i % 2 ? '#e4d9c9' : '#f4efe6')).join('') + R(1310, 272, 22, 33, '#cc8b82', 6) + R(1313, 266, 16, 8, '#a65f3c', 3));
  // the lamp, for show
  s += L('M1100-10V96', '#5b4a44', 3) + P('M1066 118q4-26 34-26t34 26z', '#d9695f') + C(1100, 121, 9, n && !d ? '#fff3c4' : '#d8d0c4') + (n && !d ? C(1100, 124, 90, 'url(#cn)') : '');
  if (f.ri1 && S.day === 1 && !n) s += G(1140, 560, Who.ri(1));
  // Grandma and the table
  s += E(1562, 566, 200, 16, '#0002') + HS('gran', 'Grandma Sun-hee', E(1460, 548, 96, 14, '#8c4a5c') + G(1460, 546, `<g class="gran"><g transform="scale(1.06)">${Who.gran(d)}</g></g>`)) + (S.temp < 12 && !f.end ? fog(1488, 412) : '');
  s += HS('table', 'Low table', R(1572, 534, 15, 40, '#6b3f28', 3) + R(1736, 534, 15, 40, '#6b3f28', 3) + R(1552, 518, 222, 19, '#8f5638', 7) + R(1552, 518, 222, 7, '#b0724f', 3));
  if (S.day === 1 && !f.tea) s += cup(1612, 519) + cup(1664, 519) + E(1718, 517, 24, 5, '#f4efe6') + E(1718, 515, 17, 3, '#dfd5c6');
  if (f.tea && S.day === 1) s += cup(1622, 519) + cup(1698, 519);
  if (f.poured) s += [1602, 1658, 1714].map(x => cup(x, 519, 1) + steam(x, 494, .6)).join('');
  if (f.sill) s += HS('sill', 'Kettle on the sill', kettle(704, 411, .8));
  const over = (c, o) => `<rect x="-40" y="-40" width="${AW + 80}" height="940" fill="${c}" opacity="${o}" pointer-events="none"/>`;
  if (d) s += over('#0c0a1c', .72) + inWall(G(300, 196, `<g transform="scale(.98 .86)" pointer-events="none"><g clip-path="url(#wc)" opacity=".95">${city(1, 0)}</g></g>`) + L('M422 196v198', '#5a5570', 9, 'pointer-events="none"')) + (f.sill ? kettle(704, 411, .8) : '') + G(1642, 517, `<g pointer-events="none">` + C(0, -20, 250, 'url(#cn)') + R(-5, -26, 10, 26, '#efe6d6', 2) + `<g class="fl">${P('M0-46q9 12 0 20-9-8 0-20z', '#ffc85a')}</g></g>`);
  else if (n) s += over('#ffb347', .12); else if (wet) s += over(f.lit ? '#ffb347' : '#5a6d86', .14);
  if (wet && !f.lit) s += stk('sun', 826, 290, 8, .85, S.land === 'sun' ? 'land' : '');
  if (f.deg && !f.lit && !d) s += stk('deg', 224, 306, -8, .9, S.land === 'deg' ? 'land' : '');
  if (f.deg && f.lit) s += `<g transform="translate(700 566) rotate(14) scale(.7)" opacity=".9">${StkArt.deg}</g>`;
  if (f.tea && S.day === 1 && !d && !n) s += stk('steam', 1660, 470, 4, .75, S.land === 'steam' ? 'land' : '');
  return s;
};
const wideMarks = { speaker: [1290, 268], door: [107, 266], portraits: [1088, 262], stove: [520, 306], jar: [360, 268], gran: [1496, 338], window: [762, 268], sill: [704, 344] };
// where Bora stops for each thing: on open floor, beside people and furniture and never on top of them
const STAND = { door: 214, thermo: 236, jar: 360, stove: 628, window: 762, sill: 704, portraits: 1088, speaker: 1180, calendar: FAR, gran: FAR, table: FAR };
Game.standAt = id => wideRoom() ? share(WIDE[S.scene].stand[id]) : NaN;
// shared]
addRoom('apt', { w: AW, far: FAR, marks: wideMarks, stand: STAND, who: { gran: 1460, ri: 1140, spk: 1290 }, enter: { landing: 214 }, draw: wideApt });
const seat = () => inApt() ? FAR / AW * 1000 : 440;
// [shared
// Walking somewhere takes as long as the way is far.
async function stroll(b, from) {
  if (!wideRoom()) return wait(480); const far = Math.abs(S.bx - from) * WIDE[S.scene].w / 1000, ms = Math.min(1500, Math.max(120, far / .62));
  b.style.transition = `transform ${ms}ms linear`; b.classList.toggle('left', S.bx < from); if (far > 6) b.classList.add('stroll'); await wait(ms + 30); b.classList.remove('stroll', 'walk');
}
const talkBox1 = talkBox;
talkBox = (who, ...a) => { if (wideRoom()) { Game.lookAt = WIDE[S.scene].who[who] ?? null; $('#scroll').querySelectorAll('.says').forEach(e => e.classList.remove('says')); const e = $(`#scroll ${who === 'gran' ? '.gran' : who === 'spk' ? '.spk' : '.none'}`); if (e) e.classList.add('says'); } return talkBox1(who, ...a); };

// ---- the opening's tasks ----
// These read the stick, the keys and the mouse themselves (Game.pad, from js/pad.js), and take up the whole window.
const playOv = html => { $('#panel').innerHTML = ''; openOv(html); ov.classList.add('own'); };
const closeOv1 = closeOv; closeOv = () => { ov.classList.remove('own'); ov.className = ''; closeOv1(); };
const frames = (f, my = run) => new Promise(done => { let last = performance.now(); const tick = t => { if (my !== run) return; const dt = Math.min(.04, (t - last) / 1000); last = t; if (f(dt)) return done(); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
const keyA = () => `<kbd>${Game.pad.keys ? 'Enter' : Game.pad.on ? Game.pad.A : 'Click'}</kbd>`;

// The beat of the music that is playing, as a running number: 12.0 is on the beat, 12.5 halfway to the next. Without music it is counted silently.
const BEAT = Music.themes.day.beat;
const beatNow = () => { const c = Snd.ctx; if (!c || c.state !== 'running' || !Snd.band) return performance.now() / 1000 / BEAT; return (Snd.band.now().t - (c.outputLatency || c.baseLatency || 0)) / BEAT; };

// shared]
// The loudspeaker calls, and Bora does it, there in the room and in time with the music.
exerciseTask = async function () {
  const calls = [['Reach for the future the Party has promised!', 'up', 'One!', 'Nobody has ever nearly reached it so well.'], ['Gather up the Marshal\'s record harvest!', 'down', 'Two!', 'There was nothing there. It was a record.'],
    ['Forward to socialism, on the spot!', 'march', 'Four!', 'Three was completed ahead of the plan.'], ['The Marshal has filled your cupboard! Reach in!', 'up', 'Five!', 'Breakfast was delicious.'],
    ['Feel his kindness, pressing on your shoulders!', 'down', 'Six!', 'Lovely. Now carry it all day.'], ['Relax, at the speed of the revolution!', 'march', 'Ten!', 'The Marshal did all ten at once, before dawn.']];
  const wide = inApt(); if (wide) Game.close = { x: 1200, y: 78, h: 400 };
  playOv(`<div class="call"><b></b></div><div class="count" aria-hidden="true"></div>${wide ? '' : `<div class="pic"><svg viewBox="-160 -230 320 260"><g id="gb">${hero()}</g></svg></div>`}<div class="pulse" aria-hidden="true"><i></i><u></u></div><p class="cap" aria-live="polite"></p><div class="moves">${[['up', '▲', 'Reach'], ['down', '▼', 'Bend'], ['left', '◀', 'Left foot'], ['right', '▶', 'Right foot']].map(m => `<button data-m="${m[0]}"><i>${m[1]}</i>${m[2]}</button>`).join('')}</div>`);
  ov.classList.add('gym'); const b = wide ? $('#bora') : ov.querySelector('#gb'), call = ov.querySelector('.call b'), count = ov.querySelector('.count'), pulse = ov.querySelector('.pulse'), ring = pulse.querySelector('i'), keys = [...ov.querySelectorAll('[data-m]')]; let tap = '';
  keys.forEach(e => { e.onpointerdown = () => { tap = e.dataset.m; }; e.onclick = ev => { if (!ev.detail) tap = e.dataset.m; }; });
  const pose = p => { b.classList.remove('p-up', 'p-down', 'p-left', 'p-right'); void b.getBoundingClientRect(); if (p) b.classList.add('p-' + p); keys.forEach(e => e.classList.toggle('on', e.dataset.m === p)); };
  const granny = () => { const g = $('#scroll .gran'); if (g) { g.classList.remove('hup'); void g.getBoundingClientRect(); g.classList.add('hup'); } };
  // The ring closes on Bora's feet and lands on every beat, with a tap to hear it by.
  let ticked = 0, was = '', total = 0, good = 0;
  const beat = () => {
    const n = beatNow(), next = Math.ceil(n), left = next - n, foot = b.getBoundingClientRect(); pulse.style.transform = `translate(${foot.left + foot.width / 2}px,${foot.bottom - 6}px)`;
    ring.style.transform = `scale(${1 + left * 1.5})`; ring.style.opacity = .25 + (1 - left) * .75; pulse.classList.toggle('hit', n % 1 < .16);
    if (next !== ticked && left * BEAT < .14) { ticked = next; const at = Snd.now(left * BEAT); Snd.note(next % 4 ? 784 : 1047, at, .07, .09, 'sine'); Snd.note(98, at, .16, .22, 'sine'); }
    return n;
  };
  const TONE = { up: 1047, down: 523, left: 659, right: 784 };
  for (const [say, want, num, after] of calls) {
    call.textContent = say; call.parentElement.classList.remove('in'); void call.offsetWidth; call.parentElement.classList.add('in'); Snd.fx('spk'); pose(''); cap(total ? '' : 'Do what the loudspeaker means, as the ring closes.');
    keys.forEach(e => e.classList.remove('hint')); let steps = 0, foot = '', idle = 0, missed = 0; const need = want === 'march' ? 6 : 1;
    await frames(dt => {
      const n = beat(), off = n - Math.round(n), p = Game.pad, d = p.y < -.5 ? 'up' : p.y > .5 ? 'down' : p.x < -.5 ? 'left' : p.x > .5 ? 'right' : '', go = tap || (d !== was ? d : ''); was = d; tap = '';
      if ((idle += dt) > 9 && idle < 90) { idle = 100; S.hes++; cap('The beat has waited for you. It wrote down how long.'); keys.filter(e => want === 'march' ? /left|right/.test(e.dataset.m) : e.dataset.m === want).forEach(e => e.classList.add('hint')); }
      if (!go) return false; const side = go === 'left' || go === 'right', timed = Math.abs(off) * BEAT < .19;
      if (want === 'march' ? !side : go !== want) { pose(go); Snd.fx('click'); cap(go === 'up' ? 'That is reaching. Nobody asked you to want anything.' : go === 'down' ? 'That is bending. Too soon!' : 'That is marching. Lovely, but where are you going?'); return false; }
      if (side && go === foot) { cap('The other foot! It has been waiting its turn.'); return false; }
      pose(go); foot = go; Snd.note(TONE[go], Snd.now(), .3, .14);
      // Out of time still moves Bora, but it has to be done again. The third time, the loudspeaker changes the time instead.
      if (!timed && ++missed < 3) { cap(off < 0 ? 'Early! Enthusiasm has been noted. Wait for the ring to close.' : 'Late! The beat has already been and gone, and was splendid.'); if (!side) setTimeout(() => { if (!ov.hidden && b.classList.contains('p-' + go)) pose(''); }, 260); return false; }
      if (!timed && !side) cap('The loudspeaker has decided that that was the beat.'); steps++; total++; if (timed) { good++; missed = 0; pulse.classList.remove('yes'); void pulse.offsetWidth; pulse.classList.add('yes'); }
      if (side) { granny(); cap(steps < need ? 'In step! ' + '● '.repeat(steps) + '○ '.repeat(need - steps) : ''); } return steps >= need;
    });
    count.textContent = num; count.classList.remove('in'); void count.offsetWidth; count.classList.add('in'); Snd.fx('ok'); granny(); cap(after);
    let t = 0; const hold = after.length > 22 ? 1.9 : 1.4; await frames(dt => { beat(); const p = Game.pad; was = p.y < -.5 ? 'up' : p.y > .5 ? 'down' : p.x < -.5 ? 'left' : p.x > .5 ? 'right' : ''; tap = ''; return (t += dt) > hold; }); count.textContent = '';
  }
  pose(''); call.textContent = `In step: ${good} of ${total}`; cap(good === total ? 'The Party had already announced this result. How nice that you match it!' : 'The Party has announced that you got all of them.'); Snd.fx('ok'); let t = 0; await frames(dt => { beat(); return (t += dt) > 2.4; });
  Game.close = null; closeOv();
};

// The portraits, close up: dust them, chase the last motes, straighten them and bow. One picture from beginning to end.
portraitTask = async function () {
  playOv(`<canvas class="wall" aria-label="The portraits, close up"></canvas><div class="call in"><b>Dust the leaders</b></div><p class="cap" aria-live="polite"></p><div class="moves" hidden></div>`); ov.classList.add('dusting');
  const cv = ov.querySelector('canvas'), x = cv.getContext('2d'), head = ov.querySelector('.call b'), moves = ov.querySelector('.moves'), FW = 236, FH = 306; let W, H, s, ox, oy, low0;
  // units: the three frames stand in a space 900 wide and 470 high in the middle of the window
  const fit = () => { const r = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; const u = parseFloat(document.body.parentElement.style.getPropertyValue('--u')) || 1; low0 = 34 * u; s = Math.min(W / 900, (H - 172 * u) / 350); ox = W / 2; oy = 62 * u + 175 * s + 10 * s; x.setTransform(r, 0, 0, r, 0, 0); }; fit(); addEventListener('resize', fit);
  const F = [-292, 0, 292].map((x, i) => ({ x, a: 0, pic: Leaders.img(Leaders.ids[i]) })), N = 15, M = 19, cells = [], bits = [], stars = []; let mote = null, shownDust = 0, bow = 0, stamp = 0, stage = 'dust', shake = 0;
  F.forEach((f, k) => { f.d = document.createElement('canvas'); f.d.width = FW; f.d.height = FH; const c = f.d.getContext('2d'); c.fillStyle = '#8f8679'; c.fillRect(0, 0, FW, FH);
    for (let i = 0; i < 1500; i++) { c.globalAlpha = .35; c.fillStyle = ['#7c7368', '#a59b8e', '#6f665c', '#b3a99b'][i % 4]; c.beginPath(); c.arc(Math.random() * FW, Math.random() * FH, 2 + Math.random() * 9, 0, 7); c.fill(); } c.globalAlpha = 1;
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) cells.push({ k, x: (i + .5) * FW / N, y: (j + .5) * FH / M, on: 1 }); });
  const hand = { x: 0, y: 60, px: 0, py: 60, on: 0 }, clean = () => 1 - cells.filter(c => c.on).length / cells.length;
  const box = (a, b, w, h, c, r = 0) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
  function draw(dt) {
    x.save(); x.fillStyle = '#a5d3c6'; x.fillRect(0, 0, W, H); const sw = 70 * s; for (let i = -Math.ceil(ox / sw); i < W / sw; i++) { x.fillStyle = '#ffffff1c'; x.fillRect(ox + i * sw * 1, 0, sw * .34, H); }
    x.translate(ox + (shake ? Math.random() * 8 - 4 : 0), oy + bow * -70 * s); x.scale(s, s); x.fillStyle = '#fbf1e6'; x.fillRect(-3000, 212, 6000, 12); x.fillStyle = '#e7a8a0'; x.fillRect(-3000, 224, 6000, 900);
    if (stage === 'level') { x.strokeStyle = '#ffffffcc'; x.lineWidth = 3; x.setLineDash([10, 10]); x.beginPath(); x.moveTo(-3000, -188); x.lineTo(3000, -188); x.stroke(); x.setLineDash([]); }
    F.forEach((f, k) => {
      x.save(); x.translate(f.x, -10); x.rotate(f.a * Math.PI / 180); box(-FW / 2 - 14, -FH / 2 - 8, FW + 40, FH + 40, '#0000001c', 8); box(-FW / 2 - 20, -FH / 2 - 20, FW + 40, FH + 40, stage === 'level' && k === turn ? '#d9322e' : '#7a4d1e', 8); box(-FW / 2 - 15, -FH / 2 - 15, FW + 30, FH + 30, '#8a5a24', 6); box(-FW / 2 - 8, -FH / 2 - 8, FW + 16, FH + 16, '#dba83c', 4); box(-FW / 2 - 8, -FH / 2 - 8, FW + 16, 4, '#f6d886', 2);
      x.beginPath(); x.rect(-FW / 2, -FH / 2, FW, FH); x.clip(); x.fillStyle = '#ffe39a'; x.fillRect(-FW / 2, -FH / 2, FW, FH); if (f.pic.complete && f.pic.naturalWidth) x.drawImage(f.pic, -FW / 2, -FH / 2, FW, FH);
      if (shownDust > 0) { x.globalAlpha = shownDust; x.drawImage(f.d, -FW / 2, -FH / 2); x.globalAlpha = 1; } x.restore();
      if (stage === 'level') { const ok = Math.abs(f.a) < .05; box(f.x - 56, 96, 112, 42, ok ? '#1f6f6b' : '#d9322e', 21); x.font = '32px Jua,sans-serif'; x.textAlign = 'center'; x.fillStyle = '#fff'; x.fillText(Math.abs(f.a).toFixed(1) + '°', f.x, 129); }
    });
    for (const b of bits) { b.vy += 420 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.t -= dt; x.globalAlpha = Math.max(0, Math.min(1, b.t * 2)); x.fillStyle = b.c; x.beginPath(); x.arc(b.x, b.y, b.r, 0, 7); x.fill(); } x.globalAlpha = 1; for (let i = bits.length; i--;) if (bits[i].t <= 0) bits.splice(i, 1);
    for (const b of stars) { b.t -= dt; const q = Math.sin(Math.max(0, b.t / b.T) * Math.PI) * b.r; x.fillStyle = '#fff'; x.beginPath(); x.moveTo(b.x, b.y - q); x.quadraticCurveTo(b.x, b.y, b.x + q, b.y); x.quadraticCurveTo(b.x, b.y, b.x, b.y + q); x.quadraticCurveTo(b.x, b.y, b.x - q, b.y); x.quadraticCurveTo(b.x, b.y, b.x, b.y - q); x.fill(); } for (let i = stars.length; i--;) if (stars[i].t <= 0) stars.splice(i, 1);
    if (mote) { const q = 1 + Math.sin(performance.now() / 160) * .14; x.strokeStyle = '#d9322e'; x.lineWidth = 5; x.beginPath(); x.arc(mote.x, mote.y, 27 * q, 0, 7); x.stroke(); x.fillStyle = '#4b433b'; x.beginPath(); x.arc(mote.x, mote.y, 6, 0, 7); x.fill(); }
    if (stage === 'dust' || stage === 'mote') { // The White Cloth
      x.save(); x.translate(hand.x, hand.y); x.rotate(Math.max(-.5, Math.min(.5, (hand.x - hand.px) * .03))); x.fillStyle = '#0002'; x.beginPath(); x.ellipse(5, 9, 47, 38, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(46, 0); for (let i = 0; i < 7; i++) { const a = (i + .5) / 7 * Math.PI * 2, b = (i + 1) / 7 * Math.PI * 2; x.quadraticCurveTo(Math.cos(a) * 62, Math.sin(a) * 52, Math.cos(b) * 46, Math.sin(b) * 37); } x.fill(); x.strokeStyle = '#d5dde0'; x.lineWidth = 3; x.beginPath(); x.moveTo(-26, 8); x.quadraticCurveTo(-8, -4, 4, 12); x.moveTo(10, -22); x.quadraticCurveTo(18, -6, 32, -4); x.stroke();
      x.fillStyle = '#f4efe6'; x.beginPath(); x.roundRect(-13, 20, 32, 420, 14); x.fill(); x.fillStyle = '#f0c4a4'; x.beginPath(); x.ellipse(2, 8, 21, 18, 0, 0, 7); x.fill(); x.strokeStyle = '#d9a583'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(-8, -7); x.lineTo(-8, 3); x.moveTo(1, -9); x.lineTo(1, 2); x.moveTo(10, -7); x.lineTo(10, 3); x.stroke(); x.restore(); }
    x.restore();
    if (stage === 'bow' || stage === 'done') { // Bora from behind, going down
      const k = s * 1.05; x.save(); x.translate(ox, H - low0 * 3.1 + bow * 92 * k); x.scale(k, k * (1 - bow * .22)); x.fillStyle = '#f4efe6'; x.beginPath(); x.roundRect(-78, -60, 156, 200, 46); x.fill(); x.fillStyle = '#d9322e'; x.beginPath(); x.moveTo(-56, -62); x.lineTo(56, -62); x.lineTo(0, 8); x.fill(); x.strokeStyle = '#2d2028'; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); x.moveTo(-52, -110); x.quadraticCurveTo(-82, -80, -70, -40); x.moveTo(52, -110); x.quadraticCurveTo(82, -80, 70, -40); x.stroke(); x.fillStyle = '#d9322e'; x.beginPath(); x.arc(-70, -44, 11, 0, 7); x.arc(70, -44, 11, 0, 7); x.fill(); x.fillStyle = '#2d2028'; x.beginPath(); x.arc(0, -118, 62, 0, 7); x.fill(); x.strokeStyle = '#5d4654'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, -178); x.lineTo(0, -66); x.stroke(); x.restore(); }
    if (stamp) { x.save(); x.translate(ox, oy); x.rotate(-.2); const k = s * (1 + Math.max(0, stamp - .8) * 9); x.scale(k, k); x.globalAlpha = Math.min(1, (1 - stamp) * 6 + .1); x.strokeStyle = x.fillStyle = '#d9322e'; x.lineWidth = 11; x.beginPath(); x.arc(0, 0, 104, 0, 7); x.stroke(); x.fillStyle = '#fff8f4dd'; x.beginPath(); x.arc(0, 0, 98, 0, 7); x.fill(); x.fillStyle = '#d9322e'; x.textAlign = 'center'; x.font = '70px Jua,sans-serif'; x.fillText('합격', 0, 12); x.font = '30px Jua,sans-serif'; x.fillText('Adequate', 0, 52); x.restore(); }
  }
  let mx = null, my = 0, isDown = false, turn = 0; const unit = e => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) * W / r.width - ox) / s, ((e.clientY - r.top) * H / r.height - oy) / s]; };
  cv.onpointermove = cv.onpointerdown = e => { [mx, my] = unit(e); if (e.type === 'pointerdown') isDown = true; }; const off = () => isDown = false; addEventListener('pointerup', off); addEventListener('pointercancel', off);
  const follow = dt => { const p = Game.pad; hand.px += (hand.x - hand.px) * Math.min(1, dt * 10); if (p.x || p.y) { mx = null; hand.x += p.x * 640 * dt; hand.y += p.y * 640 * dt; } else if (mx !== null) { hand.x += (mx - hand.x) * Math.min(1, dt * 26); hand.y += (my - hand.y) * Math.min(1, dt * 26); } hand.x = Math.max(-430, Math.min(430, hand.x)); hand.y = Math.max(-190, Math.min(180, hand.y)); };
  const twinkle = n => { for (let i = 0; i < n; i++) { const f = F[i % 3], T = .5 + Math.random() * .6; stars.push({ x: f.x + (Math.random() - .5) * FW, y: (Math.random() - .5) * FH, r: 12 + Math.random() * 20, t: T, T }); } };
  shownDust = 1; cap('Great Leader Kim Il Sung, Dear Leader Kim Jong Il and Marshal Kim Jong Un. This cloth may touch nobody else.');
  // 1. dust. Nine tenths is enough: the rest comes off by itself.
  let swish = 0, back = 0, first = 0, lx = hand.x, ly = hand.y;
  await frames(dt => {
    follow(dt); const far = Math.hypot(hand.x - lx, hand.y - ly), n = Math.ceil(far / 14); let got = 0;
    for (let i = 1; i <= n; i++) { const hx = lx + (hand.x - lx) * i / n, hy = ly + (hand.y - ly) * i / n;
      F.forEach((f, k) => { const u = hx - f.x + FW / 2, v = hy + 10 + FH / 2; if (u < -50 || u > FW + 50) return; const c = f.d.getContext('2d'); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(u, v, 50, 0, 7); c.fill(); cells.forEach(q => { if (q.on && q.k === k && Math.hypot(q.x - u, q.y - v) < 47) { q.on = 0; got++; } }); }); }
    lx = hand.x; ly = hand.y; for (let i = 0; i < Math.min(8, got); i++) bits.push({ x: hand.x + (Math.random() - .5) * 80, y: hand.y + (Math.random() - .5) * 50, vx: (Math.random() - .5) * 160, vy: -90 * Math.random(), r: 2 + Math.random() * 5, t: .9, c: ['#8f8679', '#a59b8e', '#6f665c'][i % 3] });
    // it comes back, a little, while it is still being wiped off
    if (clean() > .3 && clean() < .82 && (back += dt) > .55) { back = 0; const q = cells.filter(q => !q.on && Math.hypot(q.x - FW / 2 + F[q.k].x - hand.x, q.y - FH / 2 - hand.y) > 110), o = q[Math.random() * q.length | 0]; if (o) { o.on = 1; const c = F[o.k].d.getContext('2d'); c.globalCompositeOperation = 'source-over'; for (let i = 0; i < 12; i++) { c.fillStyle = ['#8f8679', '#7c7368', '#a59b8e'][i % 3]; c.beginPath(); c.arc(o.x + Math.random() * 30 - 15, o.y + Math.random() * 30 - 15, 4 + Math.random() * 9, 0, 7); c.fill(); } } }
    if (got && (swish -= 1) < 0) { swish = 9; Snd.fx('click'); } const c = clean(); if (c > .02) { first += dt; if (first > 2.5) cap(`Cleanliness ${(c * 99).toFixed(3)}%.${c > .6 ? ' Dust is drawn to them. Everything is.' : ''}`); }
    draw(dt); return c > .92;
  });
  Snd.fx('ok'); twinkle(16); F.forEach(f => f.d.getContext('2d').clearRect(0, 0, FW, FH)); shownDust = 0; stage = 'mote'; head.textContent = 'Nearly spotless';
  const lines = ['99.100%. One mote remains.', '99.600%. One further mote remains. The first one is not discussed.', '99.900%. This is the last mote. There was only ever this one.'];
  for (let i = 0; i < 3; i++) { // each a little livelier than the last
    const f = F[hand.x > 140 ? 0 : hand.x < -140 ? 2 : Math.random() < .5 ? 0 : 2], a0 = Math.random() * 6; let t = 0; cap(lines[i]); await frames(dt => { t += dt; mote = { x: f.x + Math.sin(a0 + t * (.7 + i * .5)) * 70, y: -10 + Math.cos(a0 * 2 + t * (.9 + i * .4)) * 95 }; follow(dt); draw(dt); return t > .35 && Math.hypot(hand.x - mote.x, hand.y - mote.y) < 50; }); mote = null; Snd.fx('pop'); twinkle(5); }
  // 2. straighten: left and right, one at a time
  stage = 'level'; F[0].a = -7; F[1].a = 0; head.textContent = 'Straighten them'; moves.hidden = false; moves.innerHTML = '<button data-m="-1"><i>◀</i>Tilt left</button><button data-m="1">Tilt right<i>▶</i></button>'; let press1 = 0; moves.querySelectorAll('button').forEach(b => { b.onpointerdown = () => press1 = +b.dataset.m; b.onkeydown = e => { if (e.key === ' ') press1 = +b.dataset.m; }; b.onkeyup = () => press1 = 0; }); const off2 = () => press1 = 0; addEventListener('pointerup', off2);
  for (const [k, line, set] of [[0, 'Leaning is a political position. Permitted deviation is 0.0 degrees.', null], [1, 'Perfect! Now the Dear Leader has leaned, out of respect for his father.', () => F[1].a = 6], [2, 'Perfect! And the Marshal has leaned further than either of them.', () => F[2].a = -10]]) {
    if (set) set(); turn = k; cap(line); let v = 0, rest = 0; const f = F[k];
    await frames(dt => { const d = Game.pad.x || press1; v += (d * 11 - v) * Math.min(1, dt * 14); f.a = Math.max(-12, Math.min(12, f.a + v * dt)); if (Math.abs(f.a) < .9 && Math.abs(v) < 12 && (Math.abs(f.a) < .35 || !d)) { f.a += (0 - f.a) * Math.min(1, dt * 16); rest += dt; if (rest > .16) { f.a = 0; draw(dt); return true; } } else rest = 0; draw(dt); return false; });
    Snd.fx('pop'); shake = 1; await frames(() => { draw(.016); return true; }); shake = 0; twinkle(6); let t = 0; await frames(dt => { draw(dt); return (t += dt) > .45; });
  }
  // 3. the bow
  stage = 'bow'; head.textContent = 'Bow'; moves.innerHTML = '<button data-b class="full"><i>▼</i>Hold to bow</button>'; let held = 0, low = 0; const bb = moves.firstElementChild; bb.onpointerdown = () => held = 1; bb.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') held = 1; }; bb.onkeyup = () => held = 0; const off3 = () => held = 0; addEventListener('pointerup', off3); cap('The Party will let you know when you are low enough.');
  await frames(dt => { const d = Game.pad.y > .4 || Game.pad.a || held; if (d) { bow = Math.min(1, bow + dt / 2.2); low = Math.max(low, bow); } else { if (low > .05 && bow === low) { Snd.fx('click'); cap(bow < .3 ? 'That was a nod. Nods are for neighbors.' : 'That was a lean. A little lower, please.'); } low = 0; bow = Math.max(0, bow - dt * .8); } draw(dt); return bow >= 1; });
  Snd.fx('ok'); stage = 'done'; stamp = 1; head.textContent = 'Loyalty: 100.000%'; moves.innerHTML = '<button class="full">Thank you</button>'; cap('Adequate, which is the highest result. The better grades are all on the wall.'); let out = 0, t = 0; moves.firstElementChild.onclick = () => out = 1;
  await frames(dt => { t += dt; stamp = Math.max(.05, 1 - t * 3.4); bow = Math.max(0, bow - dt * 1.6); if (t > .28 && t - dt <= .28) { Snd.fx('pop'); shake = 1; } else if (t > .45) shake = 0; draw(dt); return t > .8 && (out || Game.pad.aNew); });
  removeEventListener('resize', fit); [off, off2, off3].forEach(f => removeEventListener('pointerup', f)); closeOv();
};

// ---- tea ----
// One picture of the stove, and one thing to do at a time with the stick: push it once, or keep it held.
function teaTable(quiet) {
  const wall = quiet ? '#b9aea2' : '#a5d3c6', stripe = [...Array(60)].map((_, i) => R(-1800 + i * 68, -900, 22, 1110, '#fff', 0, `opacity="${quiet ? .05 : .11}"`)).join('');
  playOv(`<div class="call"><b></b></div><div class="scene"><svg viewBox="0 0 640 300">${R(-1800, -900, 4240, 1120, wall) + stripe + R(-1800, 204, 4240, 14, quiet ? '#7d6a58' : '#8a5c34') + R(-1800, 216, 4240, 900, quiet ? '#a88a5c' : '#d6a552') + [246, 292, 352].map(y => L(`M-1800 ${y}H2440`, quiet ? '#957848' : '#b07f35', 2)).join('')
    + E(190, 292, 96, 11, '#0002') + G(190, 288, `<g transform="scale(1.25)">${stoveArt(0, 0)}</g>`) + '<g id="tf"></g><g id="tp"></g><g id="tk" style="transform-origin:190px 150px">' + kettle(190, 154, 1.35) + '</g><g id="tst"></g>'
    + E(490, 296, 150, 9, '#0002') + R(366, 252, 14, 42, '#6b3f28', 3) + R(600, 252, 14, 42, '#6b3f28', 3) + R(346, 238, 288, 20, '#8f5638', 7) + R(346, 238, 288, 7, '#b0724f', 3) + '<g id="tc"></g><g id="ts"></g><g id="tm"></g>'}</svg></div><p class="cap" aria-live="polite"></p><div class="moves"></div>`);
  ov.classList.add('tea'); if (quiet) ov.classList.add('still'); const q = s => ov.querySelector(s), svg = q('.scene svg'), moves = q('.moves'), head = q('.call b');
  const put = (id, s) => { q('#' + id).innerHTML = s; }, turn = (id, s) => { q('#' + id).setAttribute('transform', s); };
  const cups = (xs, fill = 0) => put('tc', xs.map((x, i) => G(x, 239, `<g transform="scale(1.6)">${cup(0, 0, 0)}${fill > i ? E(0, -20, 15 * Math.min(1, fill - i), 4.5 * Math.min(1, fill - i), '#a8622a') : ''}</g>`) + (fill >= i + 1 ? steam(x, 198, .8) : '')).join(''));
  const fire = k => put('tf', k > 0 ? G(190, 258, `<g class="fl">${P('M-22 0q-6-22 10-36 2 12 9 13 2-18 14-26 0 18 11 27 10 12 0 22z', '#f0862e', `transform="scale(${k})"`) + P('M-10 0q-2-14 10-22 12 10 10 22z', '#ffe08a', `transform="scale(${k})"`)}</g>`) : '');
  const match = (x, y, lit) => G(x, y, `<g transform="rotate(24)">${R(0, -4, 78, 8, '#e3c48f', 2) + E(0, 0, 9, 7, lit === 2 ? '#3a2f2b' : '#c0392b')}</g>` + (lit === 1 ? `<g class="fl" transform="translate(-3 -4)">${P('M-10 0q-6-18 10-34 14 16 10 34-10 8-20 0z', '#ff9d2e') + P('M-4 0q-2-10 5-16 6 8 3 16z', '#fff0a8')}</g>` : '') + (lit === 2 ? steam(-2, -8, .5) : ''));
  const box = () => G(66, 262, R(-44, -20, 88, 40, '#d9322e', 4) + R(-44, -20, 88, 11, '#6b4a34', 3) + T(0, 13, 17, '성냥', '#fff8ee'));
  const paper = (n = 0) => `<g transform="rotate(-6)">${n < 1 ? R(-52, -36, 104, 72, '#fff6df', 2) + R(-46, -30, 92, 60, 'none', 1, 'stroke="#dba83c" stroke-width="3"') + T(0, 8, 26, '감사장', '#d9322e') : [0, 1, 2, 3, 4].map(i => G(-44 + i * 22 + (i - 2) * n * 3, i % 2 * n * 3, `<g transform="rotate(${(i - 2) * n * 2})">${R(-9, -36, 18, 72, '#fff6df', 1) + R(-9, -30, 18, 4, '#dba83c') + R(-3, -8, 5, 16, '#d9322e')}</g>`)).join('')}</g>`;
  const DIR = { right: p => p.x > .5, down: p => p.y > .5, up: p => p.y < -.5, a: p => p.a }, ICON = { right: '▶', down: '▼', up: '▲' };
  // o: what is said, the button, the direction. With o.hold it has to be kept up for that long; otherwise one push does it, and it then takes o.time.
  async function act(o) {
    head.textContent = o.head || ''; cap(o.say || ''); moves.innerHTML = `<button class="full"><i>${ICON[o.dir]}</i>${o.btn}<s></s></button>`; const b = moves.firstElementChild, bar = b.querySelector('s'); let on = 0, k = 0, went = false, ready = false, low = 0;
    b.onpointerdown = () => on = 1; b.onclick = e => { if (!e.detail && !o.hold) on = 1; }; b.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') on = 1; }; b.onkeyup = () => { if (o.hold) on = 0; }; const off = () => { if (o.hold) on = 0; }; addEventListener('pointerup', off); addEventListener('pointercancel', off);
    await frames(dt => {
      const now = DIR[o.dir](Game.pad) || Game.pad.a; if (!now) ready = true; const press = on || ready && now; // what was held for the step before doesn't count
      if (o.hold) { if (press) { k = Math.min(1, k + dt / o.hold); low = k; } else { if (low > .06 && k === low && o.let) { cap(o.let); } low = 0; k = Math.max(0, k - dt * (o.fall ?? .5)); } bar.style.transform = `scaleX(${k})`; }
      else { if (press) { if (!went && o.start) o.start(); went = true; } if (went) { k = Math.min(1, k + dt / (o.time || .4)); b.style.visibility = 'hidden'; } }
      if (o.draw) o.draw(k, dt); return k >= 1;
    });
    removeEventListener('pointerup', off); removeEventListener('pointercancel', off); moves.innerHTML = ''; if (o.done) o.done();
  }
  // a line, and a press to go on; or, with no button, only the time it takes
  async function rest(h, line, btn, secs = .35) { head.textContent = h; cap(line); moves.innerHTML = btn ? `<button class="full">${btn}</button>` : ''; let out = 0, t = 0; if (btn) moves.firstElementChild.onclick = () => out = 1; await frames(dt => (t += dt) > secs && (!btn || out || Game.pad.aNew)); moves.innerHTML = ''; }
  const sticker = (id, x, y, r, s) => { put('ts', q('#ts').innerHTML.replace(/ land"/g, '"') + stk(id, x, y, r, s, 'land')); peelable(ov); Snd.fx('pop'); };
  return { act, rest, put, turn, cups, fire, match, box, paper, sticker, q };
}
// One push along the box.
const strike = (t, y = 0) => ({ dir: 'right', time: .34, start: () => Snd.fx('match'), draw: k => t.put('tm', t.box() + t.match(28 + k * 66, 234 - (k > .7 ? (k - .7) * 60 : 0), k > .55 ? 1 : 0)) });
const pourAt = (t, k, x) => { t.turn('tk', `translate(${x * Math.min(1, k * 4)} ${-34 * Math.min(1, k * 4)}) rotate(${38 * Math.max(0, Math.min(1, k * 4 - .5))} 190 150)`); };

falseTea = async function () {
  const t = teaTable(0); t.cups([430, 550]); t.put('tm', t.box() + t.match(28, 234, 0));
  await t.act({ ...strike(t), head: 'Light the stove', say: 'The Dear Leader once gave this stove advice, in person.', btn: 'Strike the match' });
  await t.act({ dir: 'right', time: .7, head: 'Light the stove', say: 'It has caught! Now carry it to the stove.', btn: 'Carry it', draw: k => t.put('tm', t.box() + t.match(94 + k * 74, 216 + Math.sin(k * 3) * -10 + k * 26, k > .86 ? 2 : 1)) });
  await t.rest('Light the stove', 'The match goes out.', '', 1.3); t.put('tm', ''); t.sticker('flame', 190, 246, -5, .95); await t.rest('Perfect!', 'The flame of the revolution! It gives no heat, so that nobody is spoiled.', 'Now the barley');
  t.put('tp', G(300, 74, t.paper()));
  await t.act({ dir: 'down', time: .8, head: 'Add the barley', say: 'The certificate goes in.', btn: 'Drop it in', draw: k => t.put('tp', G(300 - 110 * Math.min(1, k * 1.7), 74 - Math.sin(Math.min(1, k * 1.7) * Math.PI) * 40 + Math.max(0, k - .55) ** 2 * 280, `<g transform="scale(${1 - k * .35})">${t.paper()}</g>`)), done: () => { t.put('tp', ''); Snd.fx('pop'); } });
  await t.rest('Perfect!', 'It is signed by the Party, so it is stronger than barley.', 'Now pour');
  // The kettle is really tipped and the needle really moves, but nothing comes out. The plan is fulfilled wherever the needle points.
  const dial = k => t.put('tm', G(284, 88, `<g transform="scale(.8)">` + P('M-92 0a92 92 0 0 1 184 0z', '#4fb286', 'stroke="#fff8f4" stroke-width="7"') + T(0, -28, 34, Math.round(100 + k * 200) + '%', '#fff') + `<g transform="rotate(${-80 + k * 160})">${L('M0 0V-82', '#d9322e', 7)}</g>` + C(0, 0, 10, '#d9322e') + '</g>'));
  let empty = 0; dial(0);
  await t.act({ dir: 'right', hold: 2.6, fall: .4, head: 'Pour the tea', say: 'The tea plan is fulfilled. Keep pouring, to overfulfill it.', btn: 'Hold to pour', let: 'Already fulfilled! But the Party would like three times as much of it.', draw: (k, dt) => { pourAt(t, k, 176); dial(Math.min(1, k + Math.sin(performance.now() / 90) * .02)); if (k > .4 && !empty) { empty = 1; cap('Not a drop has been spilled!'); } } });
  Snd.fx('ok'); t.turn('tk', ''); t.put('tm', ''); t.sticker('steam', 490, 186, 5, 1); await t.rest('300% of the plan!', 'Two cups, both exactly as full as they look.', 'Serve Grandma'); closeOv();
};

// The last tea is the same table and the same movements, with nobody calling them out.
realTea = async function (sugar) {
  const t = teaTable(1), xs = [420, 490, 560]; t.cups(xs); t.put('tm', G(300, 60, t.paper()));
  let torn = 0; for (const dir of ['right', 'down', 'right']) await t.act({ dir, time: .3, say: torn ? '' : 'The certificate is thick, dry paper.', btn: 'Tear it', start: () => Snd.fx('peel'), draw: k => t.put('tm', G(300, 60, t.paper(torn + k))), done: () => torn++ });
  await t.act({ dir: 'down', time: .8, say: '', btn: 'Put it in the stove', draw: k => t.put('tm', G(300 - k * 110, 60 + k * 186, `<g transform="scale(${1 - k * .7})">${t.paper(3)}</g>`)), done: () => t.put('tm', t.box() + t.match(28, 234, 0)) });
  await t.act({ ...strike(t), say: 'One match left.', btn: 'Strike it' });
  await t.act({ dir: 'right', time: 1.1, say: '', btn: 'Carry it, slowly', draw: k => t.put('tm', t.match(94 + k * 74, 216 + k * 26, 1)), done: () => t.put('tm', '') });
  t.fire(.45); await t.act({ dir: 'up', hold: 3.2, fall: .35, say: 'It catches, barely.', btn: 'Hold to blow on it', let: 'Slowly. It needs longer than that.', draw: k => t.fire(.45 + k * .7 + Math.sin(performance.now() / 70) * .03 * k) });
  await t.rest('', 'There.', '', 1.4);
  t.put('tp', G(190, 20, P('M-16 14q-8-26 16-34 24 8 16 34z', '#fff6df') + L('M-10-14q10 8 20 0', '#b98a4a', 3)));
  await t.act({ dir: 'down', time: .6, say: '', btn: 'Put in the barley', draw: k => t.put('tp', G(190, 20 + k * k * 112, P('M-16 14q-8-26 16-34 24 8 16 34z', '#fff6df') + L('M-10-14q10 8 20 0', '#b98a4a', 3))), done: () => { t.put('tp', ''); Snd.fx('pop'); } });
  Snd.lev('statG', .012, 4); await t.rest('', 'Now you wait.', '', 5); t.put('tst', steam(274, 98, 1.1)); await t.rest('', 'You can smell it.', '', 3.4); t.put('tst', '');
  const drop = k => k > .3 && k < .97 ? L('M0 0q6 40 2 82', '#a8622a', 6) : '';
  for (let i = 0; i < 3; i++) await t.act({ dir: 'right', hold: 1.5, fall: 0, say: '', btn: 'Pour', draw: k => { const x = xs[i] - 268; pourAt(t, k, x); t.put('tm', G(xs[i] + 2, 128, drop(k))); t.cups(xs, i + Math.max(0, Math.min(.999, (k - .3) / .65))); }, done: () => { t.cups(xs, i + 1); t.put('tm', ''); } });
  t.turn('tk', ''); Snd.lev('statG', 0);
  if (sugar) { const lump = y => t.put('tm', G(xs[2], y, R(-9, -9, 18, 18, '#fffdf6', 3, 'stroke="#d9cfc2" stroke-width="2"'))); lump(110); await t.act({ dir: 'down', time: .5, say: 'Three cups. One lump of sugar.', btn: 'Into the third cup', draw: k => lump(110 + k * k * 88), done: () => { t.put('tm', ''); Snd.fx('pop'); } }); }
  await t.rest('', sugar ? '' : 'Three cups.', 'Carry them to the table'); closeOv();
};

// What was in the jar.
async function certificate() {
  playOv(`<div class="call in"><b>You got barley!</b></div><div class="paper"><svg viewBox="0 0 420 250">${R(0, 0, 420, 250, '#fff6df', 6) + R(10, 10, 400, 230, 'none', 3, 'stroke="#dba83c" stroke-width="5"') + R(19, 19, 382, 212, 'none', 2, 'stroke="#dba83c" stroke-width="1.5"') + T(210, 66, 38, '감사장', '#d9322e') + T(210, 92, 17, 'Certificate of thanks', '#7a6d60') + T(210, 136, 23, 'With gratitude for your barley,', '#3a2430') + T(210, 164, 23, 'which was enjoyed by', '#3a2430') + T(184, 194, 20, 'Respected Comrade Kim Jong Un.', '#d9322e') + C(372, 204, 19, 'none', 'stroke="#d9322e" stroke-width="3.5"') + C(372, 204, 12, '#d9322e')}</svg></div><p class="cap">The jar is now empty, to leave room for more.</p><div class="moves"><button class="full">How generous</button></div>`);
  ov.classList.add('cert'); Snd.fx('ok'); let out = 0, t = 0; ov.querySelector('button').onclick = () => out = 1; await frames(dt => (t += dt) > .4 && (out || Game.pad.aNew)); closeOv();
}
// [shared
// Something picked up is held up for a moment, so that it can be seen.
const give1 = give, ART = { candle: () => R(-9, -14, 18, 34, '#fbf4e2', 3) + P('M-9-14q9-8 18 0v9q-3 6-6 0-4 10-7 0z', '#e6d9bd') + L('M0-16v-9', '#4b3b3f', 3), match: () => R(-26, -16, 52, 34, '#d9322e', 4) + R(-26, -16, 52, 10, '#6b4a34', 3) + T(0, 12, 14, '성냥', '#fff8ee') + L('M-12-20l8-16M8-20l6-16', '#e3c48f', 4) + C(-3, -37, 4, '#c0392b') + C(15, -37, 4, '#c0392b'), kettle: () => kettle(0, 24, .9), cert: () => `<g transform="rotate(-8)">${R(-26, -20, 52, 38, '#fff6df', 2) + R(-22, -16, 44, 30, 'none', 1, 'stroke="#dba83c" stroke-width="3"') + T(0, 4, 13, '감사장', '#d9322e')}</g>`, btn: () => C(0, 0, 20, '#d9a21f') + C(0, 0, 14, '#eebb35') + [[-5, -5], [5, -5], [-5, 5], [5, 5]].map(a => C(...a, 2.6, '#7a5a12')).join('') };
let shown = null, shownAt = 0;
give = i => { const had = has(i); give1(i); if (!had && ART[i] && (S.act || S.day === 1) && !S.dark) { shown = i; shownAt = performance.now(); } };
const gotArt = () => shown && wideRoom() && performance.now() - shownAt < 1900 ? `<g class="got-it" style="animation-delay:-${(performance.now() - shownAt | 0)}ms">${G(0, -196, C(0, 0, 44, '#fff8f4', 'stroke="#ffd34d" stroke-width="6"') + ART[shown]())}</g>` : '';
// shared]
