// Apartment 302 drawn for the whole window, and the two tasks of the opening. This is added to the end of act one by build.mjs,
// so it can use and replace anything in that act. js/stage.js moves the camera.
const AW = 1700, inApt = () => S.scene === 'apt' && Game.lying();
Game.redraw = () => { if (S && S.scene === 'apt' && $('#scroll').firstElementChild && !$('#full').firstChild) render(1); };
// what render() asks for: the size of the drawing, Bora's place in it, and Bora
Bust.gran = '-54 -196 108 108';
const canvasOf = () => { const w = inApt(); Game.wide(w); return w ? `viewBox="0 0 ${AW} 640" data-w="${AW}"` : 'viewBox="0 0 1000 600"'; };
const boraX = () => S.bx * (inApt() ? AW / 1000 : 1), boraY = () => inApt() ? 594 : footY();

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
  s += R(-40, -40, AW + 80, 520, 'url(#wl)') + R(0, 0, AW, 400, 'url(#wp)') + R(0, 0, AW, 46, '#f3e8da') + R(0, 46, AW, 7, '#cdbcaa') + R(0, 400, AW, 76, '#e7a8a0') + [...Array(29)].map((_, i) => R(12 + i * 60, 414, 44, 48, '#f0bab2', 3)).join('') + R(0, 393, AW, 10, '#fbf1e6') + R(0, 403, AW, 3, '#c98d86')
    + R(-40, 474, AW + 80, 420, 'url(#fl)') + R(0, 466, AW, 12, '#8a5c34') + [506, 548, 600, 668, 760].map(y => L(`M0 ${y}H${AW}`, '#b07f35', 2)).join('') + [...Array(34)].map((_, i) => { const r = i % 4, y = [478, 506, 548, 600][r], h = [28, 42, 52, 68][r], x = i * 53 + r * 37; return L(`M${x} ${y}v${h}`, '#b07f35', 2); }).join('');
  s += E(770, 594, 236, 27, '#a8453f') + E(770, 594, 216, 22, '#c9605a') + E(770, 594, 176, 16, 'none', 'stroke="#f0c9a0" stroke-width="3" stroke-dasharray="14 9"');
  s += HS('door', S.day === 2 ? 'The landing' : 'Out to the landing', R(40, 206, 134, 270, '#6d452c', 5) + R(50, 216, 114, 260, '#a06c48', 3) + R(50, 216, 8, 260, '#8b5a3a') + [[64, 232, 86, 92], [64, 342, 86, 112]].map(a => R(...a, '#8e5d3c', 4) + R(a[0] + 6, a[1] + 6, a[2] - 12, a[3] - 12, '#97643f', 3)).join('') + C(152, 334, 7, '#e8c867') + C(150, 332, 2.4, '#fff6cf') + R(82, 178, 50, 24, '#fbf1e6', 4) + T(107, 197, 19, '302', '#3a2430') + P('M40 478h134l10 14H30z', '#8f7a5a'));
  s += HS('thermo', 'Thermometer', G(222, 236, `<g transform="translate(0 70)">${thermo(0, 0, S.temp)}</g>`));
  s += HS('window', 'Window', G(300, 196, `<g transform="scale(.98 .86)"><g clip-path="url(#wc)">${city(n, wet)}</g></g>`) + `<path d="M300 196h245v198H300z" fill="none" stroke="#fbf1e6" stroke-width="13"/><path d="M307 203h231v184H307z" fill="none" stroke="#d9c8b8" stroke-width="2"/>` + L('M422 196v198', '#fbf1e6', 9) + (S.temp < 12 ? P('M307 203h60q-46 8-60 46zM538 388h-58q46-8 58-44z', '#fff', 'opacity=".78"') : '')
    + P('M282 184h40q-4 96-34 206h-8z', '#f2c14e') + P('M563 184h-40q4 96 34 206h8z', '#f2c14e') + L('M294 190q0 90-10 190M308 190q-2 90-20 190M551 190q0 90 10 190M537 190q2 90 20 190', '#d9a233', 3) + R(270, 176, 305, 10, '#8a5c3b', 5) + C(270, 181, 8, '#8a5c3b') + C(575, 181, 8, '#8a5c3b') + R(284, 392, 277, 15, '#fff8ee', 3) + R(284, 405, 277, 5, '#c9a89c'));
  // the radiator, which is decorative
  s += E(424, 482, 92, 6, '#0002') + [...Array(9)].map((_, i) => R(344 + i * 18, 418, 14, 60, '#ece4da', 6) + R(353 + i * 18, 422, 4, 52, '#cfc4b8', 2)).join('') + L('M336 466h12M504 466h16v14', '#cfc4b8', 6);
  if (day) s += `<g pointer-events="none">${P('M314 200h108L769 900H419z', 'url(#sh)', 'opacity=".6"')}${[[430, 330], [470, 400], [520, 460], [400, 280], [560, 520], [480, 500]].map((a, i) => `<circle class="mote" cx="${a[0]}" cy="${a[1]}" r="2.2" fill="#fffbe6" style="animation-delay:-${i * 1.7}s"/>`).join('')}</g>`;
  s += HS('speaker', 'Loudspeaker', G(622, 262, L('M0-36V-216', '#6d6255', 3) + `<g transform="scale(1.35)" class="spk">${speaker(0, 0)}</g>`));
  s += HS('portraits', 'The portraits', frame(704, 214, 104, 134) + frame(850, 214, 104, 134) + (f.portraits ? L('M716 330l24-100M862 330l24-100', '#fff', 8, 'opacity=".45"') : R(704, 214, 104, 134, '#7c7368', 0, 'opacity=".55"') + R(850, 214, 104, 134, '#7c7368', 0, 'opacity=".55"')));
  s += HS('calendar', 'Calendar', L('M1004 214l14-12 14 12', '#8a5c3b', 3) + R(984, 212, 68, 84, '#0002', 4, 'transform="translate(4 5)"') + R(984, 212, 68, 84, '#fffaf0', 4) + R(984, 212, 68, 22, '#d9322e', 4) + T(1018, 278, 36, '일', '#d9322e'));
  // a shelf of bowls, all of them empty
  s += R(1156, 306, 190, 11, '#8a5c3b', 3) + L('M1174 317v20M1328 317v20', '#6d4a2e', 6) + [1184, 1222].map(x => P(`M${x - 17} 284h34q-2 21-12 21h-10q-10 0-12-21z`, '#f4efe6') + L(`M${x - 15} 291h30`, '#6fa3b8', 2.5)).join('') + [0, 1, 2].map(i => E(1272, 302 - i * 6, 24, 5, i % 2 ? '#e4d9c9' : '#f4efe6')).join('') + R(1310, 272, 22, 33, '#cc8b82', 6) + R(1313, 266, 16, 8, '#a65f3c', 3);
  // the cupboard, the jar and the stove
  s += E(1440, 488, 78, 8, '#0002') + R(1372, 372, 136, 114, '#7d5136', 5) + R(1364, 366, 152, 12, '#a3704a', 4) + R(1382, 386, 54, 90, '#94623f', 3) + R(1444, 386, 54, 90, '#94623f', 3) + C(1430, 432, 4, '#e8c867') + C(1450, 432, 4, '#e8c867');
  s += HS('jar', 'Barley jar', E(1440, 366, 40, 5, '#0002') + R(1406, 288, 68, 78, '#cfe0db', 12, 'opacity=".95"') + R(1413, 298, 9, 56, '#fff', 4, 'opacity=".7"') + R(1410, 274, 60, 18, '#a65f3c', 6) + R(1414, 312, 52, 32, '#fffaf0', 3) + T(1440, 335, 21, '보리', '#3a2430') + (f.cert ? '' : R(1424, 348, 32, 13, '#f3dfa6', 2)));
  s += HS('stove', 'Stove', R(1600, 60, 24, 330, '#8b817a') + R(1600, 60, 8, 330, '#a79c94') + L('M1596 210h32', '#6f6660', 5) + G(1600, 502, `<g transform="scale(1.12)">${stoveArt(0, 0).replace('#9a8f88', 'url(#st)')}</g>`) + (f.lit ? G(1600, 484, `<g class="fl">${P('M-14 0q-6-16 8-26 0 9 7 8 0-10 8-14 10 18 1 32z', '#f0862e') + P('M-5 0q0-9 6-13 7 6 5 13z', '#ffe08a')}</g>`) : '') + (f.kettle && !f.lit ? '' : kettle(1600, 380, 1.1)));
  // the lamp, for show
  s += L('M880-10V96', '#5b4a44', 3) + P('M846 118q4-26 34-26t34 26z', '#d9695f') + C(880, 121, 9, n && !d ? '#fff3c4' : '#d8d0c4') + (n && !d ? C(880, 124, 90, 'url(#cn)') : '');
  if (f.ri1 && S.day === 1 && !n) s += G(740, 560, Who.ri(1));
  // Grandma and the table
  s += E(1160, 566, 200, 16, '#0002') + HS('gran', 'Grandma Sun-hee', E(1058, 548, 96, 14, '#8c4a5c') + G(1058, 546, `<g class="gran"><g transform="scale(1.06)">${Who.gran(d)}</g></g>`)) + (S.temp < 12 && !f.end ? fog(1086, 412) : '');
  s += HS('table', 'Low table', R(1170, 534, 15, 40, '#6b3f28', 3) + R(1334, 534, 15, 40, '#6b3f28', 3) + R(1150, 518, 222, 19, '#8f5638', 7) + R(1150, 518, 222, 7, '#b0724f', 3));
  if (S.day === 1 && !f.tea) s += cup(1210, 519) + cup(1262, 519) + E(1316, 517, 24, 5, '#f4efe6') + E(1316, 515, 17, 3, '#dfd5c6');
  if (f.tea && S.day === 1) s += cup(1220, 519) + cup(1296, 519);
  if (f.poured) s += [1200, 1256, 1312].map(x => cup(x, 519, 1) + steam(x, 494, .6)).join('');
  if (f.sill) s += HS('sill', 'Kettle on the sill', kettle(364, 393, .8));
  const over = (c, o) => `<rect x="-40" y="-40" width="${AW + 80}" height="940" fill="${c}" opacity="${o}" pointer-events="none"/>`;
  if (d) s += over('#0c0a1c', .72) + G(300, 196, `<g transform="scale(.98 .86)" pointer-events="none"><g clip-path="url(#wc)" opacity=".95">${city(1, 0)}</g></g>`) + L('M422 196v198', '#5a5570', 9, 'pointer-events="none"') + (f.sill ? kettle(364, 393, .8) : '') + G(1240, 517, `<g pointer-events="none">` + C(0, -20, 250, 'url(#cn)') + R(-5, -26, 10, 26, '#efe6d6', 2) + `<g class="fl">${P('M0-46q9 12 0 20-9-8 0-20z', '#ffc85a')}</g></g>`);
  else if (n) s += over('#ffb347', .12); else if (wet) s += over(f.lit ? '#ffb347' : '#5a6d86', .14);
  if (wet && !f.lit) s += stk('sun', 486, 246, 8, .85, S.land === 'sun' ? 'land' : '');
  if (f.deg && !f.lit && !d) s += stk('deg', 224, 306, -8, .9, S.land === 'deg' ? 'land' : '');
  if (f.deg && f.lit) s += `<g transform="translate(300 540) rotate(14) scale(.7)" opacity=".9">${StkArt.deg}</g>`;
  if (f.tea && S.day === 1 && !d && !n) s += stk('steam', 1258, 470, 4, .75, S.land === 'steam' ? 'land' : '');
  return s;
};
SCENE.apt = S => inApt() ? wideApt(S) : aptScene(S);
const wideMarks = { speaker: [622, 206], door: [107, 172], portraits: [830, 196], stove: [1600, 292], jar: [1440, 262], gran: [1090, 336], window: [422, 168], sill: [364, 326] };
Object.defineProperty(MARKS, 'apt', { get: () => inApt() ? wideMarks : aptMarks });
// where Bora stops for each thing: on open floor, beside people and furniture and never on top of them
const STAND = { door: 214, thermo: 250, window: 424, sill: 364, speaker: 770, portraits: 830, calendar: 936, gran: 936, table: 936, jar: 1440, stove: 1520 };
const seat = () => inApt() ? 936 / AW * 1000 : 440;
// Walking somewhere takes as long as the way is far.
async function stroll(b, from) {
  if (!inApt()) return wait(480); const far = Math.abs(S.bx - from) * AW / 1000, ms = Math.min(1500, Math.max(120, far / .62));
  b.style.transition = `transform ${ms}ms linear`; b.classList.toggle('left', S.bx < from); if (far > 6) b.classList.add('stroll'); await wait(ms + 30); b.classList.remove('stroll', 'walk');
}
const talkBox1 = talkBox, WHERE = { gran: 1058, ri: 740, spk: 622 };
talkBox = (who, ...a) => { if (inApt()) { Game.lookAt = WHERE[who] ?? null; $('#scroll').querySelectorAll('.says').forEach(e => e.classList.remove('says')); const e = $(`#scroll ${who === 'gran' ? '.gran' : who === 'spk' ? '.spk' : '.none'}`); if (e) e.classList.add('says'); } return talkBox1(who, ...a); };

// ---- the opening's tasks ----
// These read the stick, the keys and the mouse themselves (Game.pad, from js/pad.js), and take up the whole window.
const playOv = html => { openOv(html); ov.classList.add('own'); };
const closeOv1 = closeOv; closeOv = () => { ov.classList.remove('own'); ov.className = ''; closeOv1(); };
const frames = (f, my = run) => new Promise(done => { let last = performance.now(); const tick = t => { if (my !== run) return; const dt = Math.min(.04, (t - last) / 1000); last = t; if (f(dt)) return done(); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
const keyA = () => `<kbd>${Game.pad.keys ? 'Enter' : Game.pad.on ? Game.pad.A : 'Click'}</kbd>`;

// The loudspeaker calls, and Bora does it, there in the room.
exerciseTask = async function () {
  const calls = [['Admire the harvest, high on its shelf!', 'up', 'One!', 'Splendid!'], ['Now gather what has fallen from it!', 'down', 'Two!', 'Nothing had fallen. Splendid!'],
    ['Onward, in place!', 'march', 'Four!', 'Three was completed ahead of schedule.'], ['Breakfast is served! Reach into the cupboard!', 'up', 'Five!', 'Breakfast was delicious.'],
    ['Gratitude has weight. Feel it on your shoulders!', 'down', 'Six!', 'Lovely. Now carry it all day.'], ['Relax completely!', 'march', 'Ten!', 'Relaxing is done at a brisk pace.']];
  const wide = inApt(); if (wide) Game.close = { x: 770, y: 78, h: 400 };
  playOv(`<div class="call"><b></b></div><div class="count" aria-hidden="true"></div>${wide ? '' : `<div class="pic"><svg viewBox="-160 -230 320 260"><g id="gb">${hero()}</g></svg></div>`}<p class="cap" aria-live="polite"></p><div class="moves">${[['up', '▲', 'Reach'], ['down', '▼', 'Bend'], ['left', '◀', 'Left foot'], ['right', '▶', 'Right foot']].map(m => `<button data-m="${m[0]}"><i>${m[1]}</i>${m[2]}</button>`).join('')}</div>`);
  ov.classList.add('gym'); const b = wide ? $('#bora') : ov.querySelector('#gb'), call = ov.querySelector('.call b'), count = ov.querySelector('.count'); let tap = '';
  ov.querySelectorAll('[data-m]').forEach(e => e.onpointerdown = () => { tap = e.dataset.m; }); ov.querySelectorAll('[data-m]').forEach(e => e.onclick = ev => { if (!ev.detail) tap = e.dataset.m; });
  const pose = p => { b.classList.remove('p-up', 'p-down', 'p-left', 'p-right'); if (p) b.classList.add('p-' + p); ov.querySelectorAll('[data-m]').forEach(e => e.classList.toggle('on', e.dataset.m === p)); };
  const granny = () => { const g = $('#scroll .gran'); if (g) { g.classList.remove('hup'); void g.getBoundingClientRect(); g.classList.add('hup'); } };
  let was = '';
  for (const [say, want, num, after] of calls) {
    call.textContent = say; call.parentElement.classList.remove('in'); void call.offsetWidth; call.parentElement.classList.add('in'); Snd.fx('spk'); pose(''); cap(say === calls[0][0] ? 'Do what the loudspeaker means.' : '');
    ov.querySelectorAll('[data-m]').forEach(e => e.classList.remove('hint')); let steps = 0, foot = '', idle = 0;
    await frames(dt => {
      const p = Game.pad, d = p.y < -.5 ? 'up' : p.y > .5 ? 'down' : p.x < -.5 ? 'left' : p.x > .5 ? 'right' : '', go = tap || (d !== was ? d : ''); was = d; tap = '';
      if ((idle += dt) > 9 && idle < 90) { idle = 100; S.hes++; cap('The beat has waited for you. It wrote down how long.'); ov.querySelectorAll(want === 'march' ? '[data-m=left],[data-m=right]' : `[data-m=${want}]`).forEach(e => e.classList.add('hint')); }
      if (!go) return false; const side = go === 'left' || go === 'right';
      if (want === 'march' && side) { if (go === foot) { cap('The other foot! It has been waiting its turn.'); return false; } foot = go; pose(go); steps++; Snd.fx('click'); count.textContent = ''; cap(steps < 6 ? 'Left, right! ' + '● '.repeat(steps) + '○ '.repeat(6 - steps) : ''); return steps >= 6; }
      pose(go); if (go === want) return true;
      Snd.fx('click'); cap(go === 'up' ? 'That is reaching. Nobody asked you to want anything.' : go === 'down' ? 'That is bending. Too soon!' : 'That is marching. Lovely, but where are you going?'); return false;
    });
    count.textContent = num; count.classList.remove('in'); void count.offsetWidth; count.classList.add('in'); Snd.fx('ok'); granny(); cap(after); await wait(after.length > 22 ? 1700 : 1200); count.textContent = '';
  }
  pose(''); Game.close = null; closeOv();
};

// The portraits, close up: dust them, chase the last motes, straighten them and bow. One picture from beginning to end.
portraitTask = async function () {
  playOv(`<canvas class="wall" aria-label="The portraits, close up"></canvas><div class="call in"><b>Dust the portraits</b></div><p class="cap" aria-live="polite"></p><div class="moves" hidden></div>`); ov.classList.add('dusting');
  const cv = ov.querySelector('canvas'), x = cv.getContext('2d'), head = ov.querySelector('.call b'), moves = ov.querySelector('.moves'), FW = 250, FH = 322; let W, H, s, ox, oy, low0;
  // units: the two frames stand in a space 720 wide and 470 high in the middle of the window
  const fit = () => { const r = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; const u = parseFloat(document.body.parentElement.style.getPropertyValue('--u')) || 1; low0 = 34 * u; s = Math.min(W / 730, (H - 172 * u) / 366); ox = W / 2; oy = 62 * u + 183 * s + 10 * s; x.setTransform(r, 0, 0, r, 0, 0); }; fit(); addEventListener('resize', fit);
  const F = [{ x: -175, a: 0 }, { x: 175, a: 0 }], N = 15, M = 19, cells = [], bits = [], stars = []; let mote = null, shownDust = 0, bow = 0, stamp = 0, stage = 'dust', shake = 0;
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
      x.beginPath(); x.rect(-FW / 2, -FH / 2, FW, FH); x.clip(); const g = x.createRadialGradient(0, 0, 10, 0, 0, 200); g.addColorStop(0, '#fffbe0'); g.addColorStop(.6, '#ffe08a'); g.addColorStop(1, '#f2b53a'); x.fillStyle = g; x.fillRect(-FW / 2, -FH / 2, FW, FH);
      x.save(); x.rotate(performance.now() / 14000 * (k ? -1 : 1)); x.fillStyle = '#fff6cfaa'; for (let i = 0; i < 12; i++) { x.rotate(Math.PI / 6); x.beginPath(); x.moveTo(0, 0); x.lineTo(-22, -260); x.lineTo(22, -260); x.fill(); } x.restore(); x.fillStyle = '#fffbe6'; x.beginPath(); x.arc(0, 0, 66, 0, 7); x.fill();
      if (shownDust > 0) { x.globalAlpha = shownDust; x.drawImage(f.d, -FW / 2, -FH / 2); x.globalAlpha = 1; } x.restore();
      if (stage === 'level') { x.font = '46px Jua,sans-serif'; x.textAlign = 'center'; x.fillStyle = Math.abs(f.a) < .05 ? '#1f6f6b' : '#d9322e'; x.fillText(Math.abs(f.a).toFixed(1) + '°', f.x, 6); }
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
  const follow = dt => { const p = Game.pad; hand.px += (hand.x - hand.px) * Math.min(1, dt * 10); if (p.x || p.y) { mx = null; hand.x += p.x * 640 * dt; hand.y += p.y * 640 * dt; } else if (mx !== null) { hand.x += (mx - hand.x) * Math.min(1, dt * 26); hand.y += (my - hand.y) * Math.min(1, dt * 26); } hand.x = Math.max(-330, Math.min(330, hand.x)); hand.y = Math.max(-190, Math.min(180, hand.y)); };
  const twinkle = n => { for (let i = 0; i < n; i++) { const f = F[i % 2], T = .5 + Math.random() * .6; stars.push({ x: f.x + (Math.random() - .5) * FW, y: (Math.random() - .5) * FH, r: 12 + Math.random() * 20, t: T, T }); } };
  shownDust = 1; cap('This is The White Cloth. Not the other one. The portraits are too radiant to draw, so please imagine them.');
  // 1. dust. Nine tenths is enough: the rest comes off by itself.
  let swish = 0, back = 0, first = 0, lx = hand.x, ly = hand.y;
  await frames(dt => {
    follow(dt); const far = Math.hypot(hand.x - lx, hand.y - ly), n = Math.ceil(far / 14); let got = 0;
    for (let i = 1; i <= n; i++) { const hx = lx + (hand.x - lx) * i / n, hy = ly + (hand.y - ly) * i / n;
      F.forEach((f, k) => { const u = hx - f.x + FW / 2, v = hy + 10 + FH / 2; if (u < -50 || u > FW + 50) return; const c = f.d.getContext('2d'); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(u, v, 50, 0, 7); c.fill(); cells.forEach(q => { if (q.on && q.k === k && Math.hypot(q.x - u, q.y - v) < 47) { q.on = 0; got++; } }); }); }
    lx = hand.x; ly = hand.y; for (let i = 0; i < Math.min(8, got); i++) bits.push({ x: hand.x + (Math.random() - .5) * 80, y: hand.y + (Math.random() - .5) * 50, vx: (Math.random() - .5) * 160, vy: -90 * Math.random(), r: 2 + Math.random() * 5, t: .9, c: ['#8f8679', '#a59b8e', '#6f665c'][i % 3] });
    // it comes back, a little, while it is still being wiped off
    if (clean() > .3 && clean() < .82 && (back += dt) > .55) { back = 0; const q = cells.filter(q => !q.on && Math.hypot(q.x - FW / 2 + F[q.k].x - hand.x, q.y - FH / 2 - hand.y) > 110), o = q[Math.random() * q.length | 0]; if (o) { o.on = 1; const c = F[o.k].d.getContext('2d'); c.globalCompositeOperation = 'source-over'; for (let i = 0; i < 12; i++) { c.fillStyle = ['#8f8679', '#7c7368', '#a59b8e'][i % 3]; c.beginPath(); c.arc(o.x + Math.random() * 30 - 15, o.y + Math.random() * 30 - 15, 4 + Math.random() * 9, 0, 7); c.fill(); } } }
    if (got && (swish -= 1) < 0) { swish = 9; Snd.fx('click'); } const c = clean(); if (c > .02) { first += dt; if (first > 2.5) cap(`Cleanliness ${(c * 99).toFixed(3)}%.${c > .6 ? ' Dust is drawn to them.' : ''}`); }
    draw(dt); return c > .92;
  });
  Snd.fx('ok'); twinkle(16); F.forEach(f => f.d.getContext('2d').clearRect(0, 0, FW, FH)); shownDust = 0; stage = 'mote'; head.textContent = 'Nearly spotless';
  const lines = ['99.100%. One mote remains.', '99.600%. One further mote remains. The first one is not discussed.', '99.900%. This is the last mote. There was only ever this one.'];
  for (let i = 0; i < 3; i++) { // each a little livelier than the last
    const f = F[(hand.x > 0 ? 0 : 1)], a0 = Math.random() * 6; let t = 0; cap(lines[i]); await frames(dt => { t += dt; mote = { x: f.x + Math.sin(a0 + t * (.7 + i * .5)) * 70, y: -10 + Math.cos(a0 * 2 + t * (.9 + i * .4)) * 95 }; follow(dt); draw(dt); return t > .35 && Math.hypot(hand.x - mote.x, hand.y - mote.y) < 50; }); mote = null; Snd.fx('pop'); twinkle(5); }
  // 2. straighten: left and right, one at a time
  stage = 'level'; F[0].a = -7; F[1].a = 0; head.textContent = 'Straighten them'; moves.hidden = false; moves.innerHTML = '<button data-m="-1"><i>◀</i>Tilt left</button><button data-m="1">Tilt right<i>▶</i></button>'; let press1 = 0; moves.querySelectorAll('button').forEach(b => { b.onpointerdown = () => press1 = +b.dataset.m; b.onkeydown = e => { if (e.key === ' ') press1 = +b.dataset.m; }; b.onkeyup = () => press1 = 0; }); const off2 = () => press1 = 0; addEventListener('pointerup', off2);
  for (const [k, line, set] of [[0, 'Permitted deviation is 0.0 degrees.', null], [1, 'Perfect! The other one has moved, out of admiration.', () => F[1].a = 6], [0, 'Perfect! And now the first one has noticed.', () => F[0].a = 4]]) {
    if (set) set(); turn = k; cap(line); let v = 0, rest = 0; const f = F[k];
    await frames(dt => { const d = Game.pad.x || press1; v += (d * 11 - v) * Math.min(1, dt * 14); f.a = Math.max(-12, Math.min(12, f.a + v * dt)); if (Math.abs(f.a) < .9 && Math.abs(v) < 12 && (Math.abs(f.a) < .35 || !d)) { f.a += (0 - f.a) * Math.min(1, dt * 16); rest += dt; if (rest > .16) { f.a = 0; draw(dt); return true; } } else rest = 0; draw(dt); return false; });
    Snd.fx('pop'); shake = 1; await frames(() => { draw(.016); return true; }); shake = 0; twinkle(6); let t = 0; await frames(dt => { draw(dt); return (t += dt) > .45; });
  }
  // 3. the bow
  stage = 'bow'; head.textContent = 'Bow'; moves.innerHTML = '<button data-b class="full"><i>▼</i>Hold to bow</button>'; let held = 0, low = 0; const bb = moves.firstElementChild; bb.onpointerdown = () => held = 1; bb.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') held = 1; }; bb.onkeyup = () => held = 0; const off3 = () => held = 0; addEventListener('pointerup', off3); cap('Keep going down. You will know when to stop, because it will stop you.');
  await frames(dt => { const d = Game.pad.y > .4 || Game.pad.a || held; if (d) { bow = Math.min(1, bow + dt / 2.2); low = Math.max(low, bow); } else { if (low > .05 && bow === low) { Snd.fx('click'); cap(bow < .3 ? 'That was a nod. Nods are for neighbors.' : 'That was a lean. A little lower, please.'); } low = 0; bow = Math.max(0, bow - dt * .8); } draw(dt); return bow >= 1; });
  Snd.fx('ok'); stage = 'done'; stamp = 1; head.textContent = 'Inspection grade: 100.000%'; moves.innerHTML = '<button class="full">Thank you</button>'; cap('Adequate, which is the highest result.'); let out = 0, t = 0; moves.firstElementChild.onclick = () => out = 1;
  await frames(dt => { t += dt; stamp = Math.max(.05, 1 - t * 3.4); bow = Math.max(0, bow - dt * 1.6); if (t > .28 && t - dt <= .28) { Snd.fx('pop'); shake = 1; } else if (t > .45) shake = 0; draw(dt); return t > .8 && (out || Game.pad.aNew); });
  removeEventListener('resize', fit); [off, off2, off3].forEach(f => removeEventListener('pointerup', f)); closeOv();
};

// What was in the jar.
async function certificate() {
  playOv(`<div class="call in"><b>You got barley!</b></div><div class="paper"><svg viewBox="0 0 420 250">${R(0, 0, 420, 250, '#fff6df', 6) + R(10, 10, 400, 230, 'none', 3, 'stroke="#dba83c" stroke-width="5"') + R(19, 19, 382, 212, 'none', 2, 'stroke="#dba83c" stroke-width="1.5"') + T(210, 66, 38, '감사장', '#d9322e') + T(210, 92, 17, 'Certificate of thanks', '#7a6d60') + T(210, 136, 23, 'With gratitude for your barley,', '#3a2430') + T(210, 164, 23, 'which was enjoyed', '#3a2430') + T(210, 192, 23, 'by a Special Guest.', '#3a2430') + C(350, 198, 25, 'none', 'stroke="#d9322e" stroke-width="4"') + C(350, 198, 17, '#d9322e')}</svg></div><p class="cap">The jar is now empty, to leave room for more.</p><div class="moves"><button class="full">How generous</button></div>`);
  ov.classList.add('cert'); Snd.fx('ok'); let out = 0, t = 0; ov.querySelector('button').onclick = () => out = 1; await frames(dt => (t += dt) > .4 && (out || Game.pad.aNew)); closeOv();
}
// Something picked up is held up for a moment, so that it can be seen.
const give1 = give, ART = { kettle: () => kettle(0, 24, .9), cert: () => `<g transform="rotate(-8)">${R(-26, -20, 52, 38, '#fff6df', 2) + R(-22, -16, 44, 30, 'none', 1, 'stroke="#dba83c" stroke-width="3"') + T(0, 4, 13, '감사장', '#d9322e')}</g>`, btn: () => C(0, 0, 20, '#d9a21f') + C(0, 0, 14, '#eebb35') + [[-5, -5], [5, -5], [-5, 5], [5, 5]].map(a => C(...a, 2.6, '#7a5a12')).join('') };
let shown = null, shownAt = 0;
give = i => { const had = has(i); give1(i); if (!had && ART[i] && S.day === 1 && !S.dark) { shown = i; shownAt = performance.now(); } };
const gotArt = () => shown && inApt() && performance.now() - shownAt < 1900 ? `<g class="got-it" style="animation-delay:-${(performance.now() - shownAt | 0)}ms">${G(0, -196, C(0, 0, 44, '#fff8f4', 'stroke="#ffd34d" stroke-width="6"') + ART[shown]())}</g>` : '';
