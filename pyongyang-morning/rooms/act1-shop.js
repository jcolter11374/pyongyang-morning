// The People's Shop, drawn for the whole window: the queue, the scale and Nabi's papers.
const SW = 2000;
const wideShop = S => {
  const f = S.f, wet = S.day === 2; let s = R(-60, -400, SW + 120, 920, wet ? '#cbc5d1' : '#f5e2c3') + [...Array(31)].map((_, i) => R(i * 68 - 40, -400, 24, 780, '#fff', 0, 'opacity=".22"')).join('') + R(-60, 380, SW + 120, 130, wet ? '#8d86a0' : '#d98f7c') + R(-60, 372, SW + 120, 9, '#fbf1e6');
  s += R(-60, 506, SW + 120, 700, '#a9b4b8') + [...Array(108)].map((_, i) => (i + (i / 27 | 0)) % 2 ? '' : R(i % 27 * 78 - 40, 510 + (i / 27 | 0) * 46, 78, 46, '#95a1a7')).join('') + R(-60, 502, SW + 120, 9, '#6d767b');
  s += HS('leave', 'Back to the courtyard', R(60, 200, 180, 308, '#fbf1e6', 5) + R(73, 214, 154, 294, '#b0564c', 3) + R(90, 232, 120, 160, wet ? '#8c9ba8' : '#bcd6da', 3) + `<g transform="rotate(-4 150 300)">${R(104, 276, 92, 42, '#fff8ee', 4) + T(150, 304, 23, 'OPEN', '#d9322e')}</g>` + C(212, 416, 7, '#e8c867'));
  const ham = (x, y) => G(x, y, `<g transform="scale(1.5)">` + P('M-30-10q6-26 34-22 30 6 24 26-8 18-34 14-26-4-24-18z', '#e58a86') + P('M-22-10q8-14 26-12 18 4 14 16', 'none', 'stroke="#fbe3dc" stroke-width="5"') + L('M28-6l16 8', '#f4efe6', 7) + '</g>'), fruit = (x, y, c) => [0, 36, 72, 18, 54, 36].map((d, i) => C(x + d, y - 18 - [0, 0, 0, 30, 30, 60][i], 18, c) + C(x + d - 5, y - 24 - [0, 0, 0, 30, 30, 60][i], 4, '#fff', 'opacity=".5"')).join('');
  s += HS('shelf', 'The abundance', R(330, 150, 640, 310, '#0002', 6, 'transform="translate(5 7)"') + R(330, 150, 640, 310, '#a9764c', 6) + R(344, 164, 612, 282, '#7a4f33', 3) + R(344, 296, 612, 13, '#a9764c') + ham(420, 278) + ham(560, 276) + fruit(660, 296, '#d9322e') + fruit(812, 296, '#f0a03c') + [...Array(8)].map((_, i) => R(364 + i * 40, 366, 32, 80, ['#6fb0a0', '#e9b949', '#d9635c'][i % 3], 5) + R(368 + i * 40, 356, 24, 13, '#c9c9c9', 2) + C(380 + i * 40, 404, 9, '#fff8ee')).join('') + ham(752, 430) + fruit(840, 446, '#e9b949') + G(650, 470, `<g transform="rotate(-2)">${R(-74, -20, 148, 38, '#fffaf0', 3) + T(0, 7, 22, 'do not touch', '#d9322e')}</g>`));
  s += HS('prices', 'The prices', R(1010, 224, 170, 128, '#2f4a45', 5, 'stroke="#8a5c3b" stroke-width="8"') + ['Everything: free', 'Today: later', 'Later: today'].map((t, i) => T(1095, 260 + i * 32, 18, t, '#e8f0e4')).join(''));
  s += HS('list', 'List of residents', `<g transform="translate(0 22)">` + R(1230, 196, 124, 166, '#0002', 3, 'transform="translate(4 5)"') + R(1230, 196, 124, 166, '#fffaf0', 3) + T(1292, 226, 20, 'Building 14', '#3a2430') + [0, 1, 2, 3, 4].map(i => L(`M1248 ${246 + i * 16}h88`, '#b7ada0', 3)).join('') + T(1292, 348, 30, wet ? '23' : '24', '#d9322e') + '</g>');
  s += Leaders.ids.map((id, i) => R(1686 + i * 84, 218, 74, 94, '#8a5a24', 3) + R(1690 + i * 84, 222, 66, 86, '#dba83c', 2) + Leaders.svg(id, 58, 78, 1694 + i * 84, 226)).join('') + R(1680, 324, 256, 32, '#d9322e', 3) + T(1808, 346, 18, 'Thank them for the corn', '#fff');
  s += HS('ok', 'Comrade Ok', G(1600, 590, `<g transform="scale(1.24)" class="gran ok">${Who.ok(wet)}</g>`));
  s += R(1380, 486, 700, 130, '#a06c48', 5) + R(1364, 468, 720, 24, '#7d5136', 6) + R(1364, 468, 720, 7, '#9a6a48', 4) + [0, 1, 2, 3].map(i => R(1402 + i * 156, 506, 136, 96, '#8e5d3c', 4)).join('');
  s += HS('spike', 'Coupon spike', `<g transform="translate(-312 0)">` + R(1754, 456, 66, 12, '#6d4a2e', 3) + L('M1787 456v-76', '#8a8a8a', 5) + (f.coup && !f.sugar ? R(1760, 420, 54, 22, '#ffd9cf', 1, 'transform="rotate(-6 1787 430)"') : '') + R(1764, 434, 48, 18, '#e8dcc4', 1, 'transform="rotate(5 1787 443)"') + '</g>');
  s += HS('scale', 'The scale', G(1810, 468, `<g transform="scale(1.2)">` + R(-30, -10, 60, 10, '#4b4653', 3) + L('M0-10v-56', '#6d6777', 7) + L('M-44-62h88', '#6d6777', 6) + L('M-44-62l-12 26h24zM44-62l-12 26h24z', '#8d8797', 2) + P('M-60-36h32q-4 12-16 12t-16-12zM28-36h32q-4 12-16 12t-16-12z', '#d9a21f') + '</g>'));
  if (S.day === 1 && !f.queued) {
    s += L('M700 606H1330', '#fff8ee', 6, 'stroke-dasharray="20 14"');
    s += HS('q1', 'A brick, first in the queue', E(1262, 588, 48, 9, '#0002') + R(1218, 548, 88, 40, '#b5563f', 3) + L('M1218 568h88M1250 548v20M1274 568v20', '#8f3f2c', 3) + R(1244, 538, 40, 16, '#fffaf0', 1) + T(1264, 550, 11, 'Mr. Cha', '#3a2430'));
    s += HS('q2', 'A hat, second', E(1070, 588, 56, 10, '#0002') + P('M1020 578q0-48 50-48t50 48z', '#6b5648') + R(1011, 566, 118, 18, '#8a715f', 8) + P('M1020 576q-20 10-14 30l22-16zM1120 576q20 10 14 30l-22-16z', '#8a715f'));
    s += HS('q3', 'A basket, third', E(880, 588, 56, 10, '#0002') + L('M836 548q44-72 88 0', '#a87a38', 7) + P('M826 545h108l-13 42h-82z', '#c99b4e') + L('M832 560h96M838 574h86', '#a87a38', 4) + R(902, 536, 40, 24, '#fffaf0', 1) + T(922, 554, 16, '302', '#d9322e'));
  }
  if (f.hunt === 3) s += HS('nabi', 'Nabi, waiting her turn', G(1090, 584, `<g transform="scale(1.25)">${Who.nabi()}</g>`));
  if (S.day === 1) s += stk('fresh', 470, 196, -8, 1);
  if (wet) s += R(-60, -400, SW + 120, 1500, '#5a6d86', 0, 'opacity=".12" pointer-events="none"');
  return s;
};
addRoom('shop', { w: SW, far: 1420, draw: wideShop, enter: { yard: 200, mansu: 200 }, who: { ok: 1600 }, marks: { leave: [150, 184], ok: [1600, 340], q3: [880, 490], nabi: [1090, 500] }, stand: { leave: 150, shelf: 650, prices: 1095, list: 1292, spike: 1400, ok: 1420, scale: 1420, q1: 1180, q2: 990, q3: 800, nabi: 1010 } });
Object.assign(D, {
  prices() { note('Everything is free, under socialism. Some of it is also here.'); },
  list() { note(S.day === 2 ? 'Twenty-three residents. The line where the other name was is very clean.' : S.f.hunt === 4 ? 'Twenty-four residents, all signed. Nabi has approved it.' : 'Twenty-four residents, twenty-three signatures. Somebody is eating without a class background.'); }
});

// ---- the scale ----
// Corn is poured from the scoop until it balances. The weights are the same half kilo. They are not the same size.
const weigh1 = weighTask;
weighTask = async function () {
  if (!Game.lying()) return weigh1();
  playOv(`<div class="call in"><b></b></div><div class="scene"><svg viewBox="0 0 760 330">${R(-1800, -900, 4400, 2400, '#f5e2c3') + [...Array(64)].map((_, i) => R(-1780 + i * 68, -900, 24, 1160, '#fff', 0, 'opacity=".3"')).join('') + R(-1800, 252, 4400, 1200, '#7d5136') + R(-1800, 252, 4400, 9, '#9a6a48') + R(-1800, 300, 4400, 1200, '#8e5d3c') + E(380, 258, 96, 9, '#0003') + R(320, 238, 120, 20, '#4b4653', 5) + R(372, 70, 16, 172, '#6d6777', 4)}<g id="bn"></g><g id="wl"></g><g id="wr"></g><g id="wb"></g>${C(380, 72, 13, '#d9322e')}<g id="sc"></g></svg></div><p class="cap"></p><div class="moves"><button data-m="1"><i>▼</i>Hold to pour</button><button data-m="-1"><i>▲</i>Take some back</button></div>`);
  ov.classList.add('tea', 'weigh'); const q = s => ov.querySelector(s), svg = (i, s) => q(i).innerHTML = s, moves = q('.moves'); let held = 0, bin = 1010, ang = 0; const bind = () => moves.querySelectorAll('button').forEach(b => { b.onpointerdown = () => held = +b.dataset.m; b.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') held = +b.dataset.m; }; b.onkeyup = () => held = 0; }); bind(); const off = () => held = 0; addEventListener('pointerup', off);
  const pan = P('M-62 0h124q-10 30-44 30h-36q-34 0-44-30z', '#d9a21f') + P('M-62 0h124l-3 8h-118z', '#eebb35'), rope = L('M0-92L-54 0M0-92L54 0', '#8d8797', 3);
  const weight = (big, x) => x === 2 ? '' : (big ? R(-40, -76, 80, 76, '#4b4653', 9) + R(-15, -92, 30, 20, '#4b4653', 5) + R(-40, -76, 80, 10, '#6d6777', 6) + T(0, -28, 24, '500 g', '#fff') : R(-19, -31, 38, 31, '#a5a0b0', 6) + R(-8, -40, 16, 11, '#a5a0b0', 3) + T(0, -10, 12, '500 g', '#3a2430'));
  const heap = g => g > 4 ? P(`M${-20 - Math.min(38, g * .06)} 2Q0 ${-8 - g * .12} ${20 + Math.min(38, g * .06)} 2z`, '#f2c14e') + [...Array(Math.min(14, g / 40 | 0))].map((_, i) => C(-26 + i * 4.1, -2 - (i % 4) * Math.min(12, g * .02), 2.6, '#ffe08a')).join('') : '';
  const draw = (o, pour, t) => {
    const a = ang * Math.PI / 180, lx = 380 - 150 * Math.cos(a), ly = 72 - 150 * Math.sin(a), rx = 380 + 150 * Math.cos(a), ry = 72 + 150 * Math.sin(a);
    svg('#wb', L(`M${lx} ${ly}L${rx} ${ry}`, '#6d6777', 11)); svg('#wl', G(lx, ly + 92, rope + weight(o.big) + pan)); svg('#wr', G(rx, ry + 92, rope + heap(o.g) + pan + (o.thumb ? L('M40-4q40-30 160-60', '#c98a4b', 34) + E(28, -2, 24, 12, '#eab892', 'transform="rotate(16 28 -2)"') : '')));
    svg('#bn', R(640, 130, 110, 122, '#a87a38', 5) + R(650, 140, 90, 112, '#6b4a34', 3) + R(650, 140 + 112 * (1 - bin / 1010), 90, 112 * bin / 1010, '#f2c14e') + R(664, 172, 62, 28, '#fff8ee', 2) + T(695, 192, 16, 'corn', '#d9322e'));
    svg('#sc', o.thumb ? '' : pour > 0 && bin > 0 ? G(rx + 8, 12, `<g transform="rotate(-38)">${P('M-10-20h62q12 20 0 40h-62q-16-20 0-40z', '#c9c9d1') + R(50, -6, 60, 12, '#8a5c3b', 5)}</g>`) + [...Array(12)].map((_, i) => C(rx + (i % 3 - 1) * 5, 26 + ((t * 300 + i * 17) % Math.max(20, ry + 60)), 4, i % 2 ? '#f2c14e' : '#ffe08a')).join('') : G(560, 20, P('M-10-20h62q12 20 0 40h-62q-16-20 0-40z', '#c9c9d1') + E(18, -14, 28, 9, bin > 0 ? '#f2c14e' : '#c9c9d1') + R(50, -6, 60, 12, '#8a5c3b', 5)));
  };
  const round = async (to, big, target, first, intro, thumb) => {
    const o = { g: 0, big, thumb: 0 }, near = Math.max(8, target * .045); q('.call b').textContent = to; cap(first); let t = 0, level = 0, said = 0, dry = 0, tick = 0; moves.hidden = false;
    await frames(dt => {
      t += dt; const m = Game.pad.y > .4 || Game.pad.a ? 1 : Game.pad.y < -.4 ? -1 : held, was = o.g; if (m > 0) { const w = Math.min(bin, dt * (big ? 230 : 95)); o.g += w; bin -= w; } else if (m < 0) { const w = Math.min(o.g, dt * 60); o.g -= w; bin += w; }
      if (o.g !== was && (tick += dt) > .09) { tick = 0; Snd.clap(.05); } const d = (o.g - target) / target, to = Math.max(-13, Math.min(13, d * 24)); ang += (to - ang) * Math.min(1, dt * 5); draw(o, m, t);
      if (thumb) { if (bin <= 0) { if (!dry++) cap('That was the last of the bin, and the scale still says no.'); dry += dt; return dry > 3; } if (!said && o.g > 60) { said = 1; cap('Comrade Pak’s portion. Pour slowly, so that there is more of it.'); } return false; }
      if (!said && o.g > (big ? 380 : 50)) { said = 1; cap(intro); } if (o.g > target + near) cap(big ? 'A little over. Take some back, before he hears about it.' : 'Too much! Imagine if somebody had eaten it.');
      if (Math.abs(o.g - target) < near && !m) level += dt; else level = 0; return level > .55;
    });
    if (thumb) { o.thumb = 1; Snd.fx('pop'); cap('Comrade Ok rests her thumb on the pan. Everybody looks at the leaders.'); let z = 0; await frames(dt => { ang += (0 - ang) * Math.min(1, dt * 5); draw(o, 0, z); return (z += dt) > 2.6; }); }
    Snd.fx('ok'); q('.call b').textContent = 'It balances!'; if (!thumb) cap(big ? 'Exactly half a kilo. His half.' : 'Exactly half a kilo! You could close your hand around it.'); let z = 0; await frames(dt => (z += dt) > 1.9);
  };
  await round('For the Marshal: 500 g', 1, 700, 'He is always served first, wherever he may be. Use his weight.', 'Keep pouring. It is the same half kilo as everybody’s, only more of it.');
  await round('Apartment 302: 500 g', 0, 130, 'Next, a household of two. Use the people’s weight.', 'Slowly now. The people’s weight has been polished a great deal, over the years.');
  await round('Apartment 101: 500 g', 0, 230, 'Comrade Pak. The last portion in the bin.', '', 1);
  removeEventListener('pointerup', off); closeOv();
};

// ---- Nabi's papers ----
const paw1 = pawTask;
pawTask = async function () {
  if (!Game.lying()) return paw1();
  const p = { a: '', b: '', c: '', prints: [] }, boxes = [['Resident signs here', 190, 172], ['Office use only', 190, 252], ['Reason for refusal', 500, 172], ['Approved by', 500, 252]];
  const print = (x, y, k = 1) => G(x, y, `<g transform="scale(${k})" fill="#3a2430">${E(0, 6, 13, 10, '#3a2430') + C(-14, -6, 5.5, '#3a2430') + C(-5, -13, 5.5, '#3a2430') + C(6, -13, 5.5, '#3a2430') + C(15, -6, 5.5, '#3a2430')}</g>`);
  playOv(`<div class="call in"><b>Nabi’s papers</b></div><div class="scene"><svg viewBox="0 0 760 330">${R(-1800, -900, 4400, 2400, '#95a1a7') + [...Array(420)].map((_, i) => (i + (i / 42 | 0)) % 2 ? '' : R(-1500 + i % 42 * 90, -300 + (i / 42 | 0) * 90, 90, 90, '#a9b4b8')).join('') + R(38, 8, 690, 320, '#0002', 3) + R(32, 0, 690, 320, '#fffaf0', 3) + T(377, 40, 26, 'Application to be a resident', '#d9322e') + L('M56 56H700', '#d9322e', 3)}<g id="fm"></g>${boxes.map(b => R(b[1] - 130, b[2] - 30, 270, 70, '#f4ecdc', 3, 'stroke="#b7a68c" stroke-width="2"') + `<text x="${b[1] - 120}" y="${b[2] - 10}" font-size="16" fill="#8c7a70">${b[0]}</text>`).join('')}<g id="pp"></g><g id="cat"></g></svg></div><p class="cap"></p><div class="moves"></div>`);
  ov.classList.add('tea', 'paw'); const q = s => ov.querySelector(s), moves = q('.moves'); const fill = () => { q('#fm').innerHTML = [p.a, p.b, p.c].map((t, i) => t ? `<text x="70" y="${84 + i * 23}" font-size="18" fill="#3a3f6b">${t}</text>` : '').join(''); q('#pp').innerHTML = p.prints.map(a => print(...a, 1.15)).join(''); };
  const askit = async (text, opts) => { cap(text); moves.innerHTML = opts.map((t, i) => `<button data-i="${i}">${t}</button>`).join(''); let at = 1, was = 1, out = -1, t = 0; const b = [...moves.children]; b.forEach((e, i) => e.onclick = () => out = i); await frames(dt => { t += dt; const x = Game.pad.x > .5 ? 1 : Game.pad.x < -.5 ? -1 : 0; if (x && !was) { at = (at + x + 3) % 3; Snd.fx('click'); } was = x; b.forEach((e, i) => e.classList.toggle('on', i === at)); if (t > .3 && Game.pad.aNew) out = at; return out >= 0; }); Snd.fx('pop'); return out; };
  let i = await askit('Class background?', ['Mouser', 'Independent', 'Orange']); p.a = 'Class background: ' + ['mouser, third generation', 'under review', 'orange, mostly'][i]; fill();
  i = await askit(['A working family. Good. Occupation?', '“Independent” has been changed to “under review”. Occupation?', 'That is not a class, but the box is full now. Occupation?'][i], ['Sleeping', 'Being elsewhere', 'Looking at things']); p.b = 'Occupation: ' + ['night watch', 'travel, authorized', 'inspector'][i]; fill();
  i = await askit('And her attitude to the Marshal’s harvest?', ['Never complains', 'Has sat on it', 'Hasn’t seen it']); p.c = 'Attitude to the harvest: ' + ['grateful', 'supportive', 'patient'][i]; fill();
  // the paw goes where the stick goes, and Nabi goes where Nabi goes
  moves.innerHTML = '<button class="full">Press the paw</button>'; let tap = 0; moves.firstElementChild.onclick = e => { e.stopPropagation(); tap = 1; }; q('.call b').textContent = 'Now the paw'; const svg = q('.scene svg'), c = { x: 400, y: 120 }; let to = null, t = 0, down = 0, n = 0, pull = [0, 0]; ov.onpointermove = ov.onpointerdown = e => { if (e.target.closest('.moves')) return; const m = svg.getScreenCTM(); to = [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d]; };
  const aim = [['Aim for “Resident signs here”.', 1, 'That was “Office use only”. She does seem to be using it. Again!'], ['Aim for “Resident signs here”. Hold on to her.', 2, 'That was “Reason for refusal”. It is a good reason. Once more, firmly!'], ['“Resident signs here”. The first box. Firmly.', 3, '']]; cap(aim[0][0]);
  await frames(dt => {
    const g = Game.pad; t += dt; if (g.x || g.y) { to = null; c.x += g.x * 260 * dt; c.y += g.y * 260 * dt; } else if (to) { c.x += (to[0] - c.x) * Math.min(1, dt * 7); c.y += (to[1] - c.y) * Math.min(1, dt * 7); }
    const w = boxes[aim[n][1]], near = Math.hypot(c.x - 190, (c.y - 180) * 1.6) < 150; if (!down && near) { c.x += (w[1] - c.x) * dt * .5; } c.x = Math.max(70, Math.min(690, c.x)); c.y = Math.max(70, Math.min(290, c.y));
    if (down) { down += dt; const k = Math.min(1, down / .28); c.x = pull[0] + (w[1] + 40 - pull[0]) * k; c.y = pull[1] + (w[2] + 12 - pull[1]) * k; if (k >= 1 && down > .34) { p.prints.push([c.x, c.y]); fill(); Snd.fx('nabi'); down = 0; if (aim[n][2]) cap(aim[n][2]); if (++n === 3) return true; } }
    else if ((tap || g.aNew) && t > .4) { if (near || t > 25) { down = .001; pull = [c.x, c.y]; Snd.fx('pop'); } else { Snd.fx('click'); cap('That is only paper. The first box, on the left!'); } } tap = 0;
    q('#cat').innerHTML = `<g transform="translate(${c.x} ${c.y - (down ? 0 : 14 + Math.sin(t * 3) * 4)})">${L('M0-4C10-90 60-140 170-330', '#fbf5ec', 46) + L('M70-150C90-200 130-260 170-330', '#e59a4b', 46) + E(0, 0, 30, 24, '#fbf5ec') + E(0, 6, 11, 8, '#f0a5a0') + [-15, -5, 5, 15].map((x, i) => C(x, i % 3 ? -9 : -4, 4.4, '#f0a5a0')).join('')}</g>`; return false;
  });
  ov.onpointermove = ov.onpointerdown = null; q('#cat').innerHTML = ''; Snd.fx('ok'); q('.call b').textContent = 'Nabi has approved it'; cap('That was “Approved by”. Nobody in this building can overrule that.'); moves.innerHTML = '<button class="full">Oh dear</button>'; let o = 0, z = 0; moves.firstElementChild.onclick = () => o = 1; await frames(dt => (z += dt) > .7 && (o || Game.pad.aNew)); closeOv();
};
