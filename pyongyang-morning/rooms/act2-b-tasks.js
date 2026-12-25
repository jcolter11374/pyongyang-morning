// Act two's tasks, played with the stick, the keys or the mouse, over the whole window.
const wall2 = (a, b, y = 252) => R(-1800, -900, 4400, 2400, a) + R(-1800, y, 4400, 1400, b) + R(-1800, y, 4400, 8, '#0002');
// ---- put away everything you use ----
const PACK = [
  ['The bucket', 2, 2, 'The bucket under the leak. There is no leak. There is a bucket.', () => P('M8 18h72l-9 62H17z', '#6d8f97') + E(44, 18, 36, 8, '#a9c9d6') + L('M10 18q34-30 68 0', '#46626a', 4)],
  ['The quilt', 3, 1, 'The quilt with the patches. A patch suggests that there was once a hole.', () => R(4, 6, 124, 34, '#a2566a', 8) + ['#e9b949', '#6fb0a0', '#c98a52', '#6b8cc0'].map((c, i) => R(12 + i * 29, 11, 22, 24, c, 2)).join('')],
  ['The chair', 1, 3, 'What is left of the chair. The rest of it was a warm evening.', () => R(8, 6, 8, 120, '#8a5a24', 2) + R(28, 60, 8, 66, '#8a5a24', 2) + R(8, 54, 30, 10, '#a9764c', 2) + R(8, 14, 26, 9, '#a9764c', 2)],
  ['The basin', 3, 1, 'The basin of water, for when there isn’t any.', () => P('M8 12h116l-14 28H22z', '#c9705f') + E(66, 13, 58, 6, '#a9c9d6')],
  ['The jar', 1, 2, 'The jar of peelings. It is soup, but it has not been told.', () => R(6, 18, 32, 64, '#cfe0db', 7) + R(8, 46, 28, 34, '#b99a5a', 5) + R(5, 8, 34, 13, '#a65f3c', 4)],
  ['The coat', 2, 2, 'Grandma’s indoor coat. It is not cold indoors, so nobody has one.', () => P('M22 10h44l16 26-14 10v34H20V46L6 36z', '#5b5564') + L('M44 12v66', '#3d3846', 3) + C(50, 34, 3, '#e8c867') + C(50, 50, 3, '#e8c867')],
  ['The rag', 2, 1, 'The rag from the gap in the window. The gap can stay, if it stands behind the curtain.', () => P('M6 26q12-20 30-10t28-4 20 14-18 12-28 2-24 2z', '#d8cfc0') + L('M22 22l8 8M46 18l8 10', '#b7ada0', 2)],
  ['The candle', 1, 1, 'The candle. The electricity might be hurt by it.', () => R(15, 12, 14, 26, '#fbf4e2', 3) + L('M22 12V5', '#4b3b3f', 3)],
  ['The stove', 2, 2, 'The little stove from under the big stove. The big stove is for showing.', () => R(10, 22, 68, 52, '#5b5b66', 6) + R(20, 34, 48, 22, '#2d2a33', 4) + R(26, 40, 36, 10, '#f0913e', 4) + E(44, 20, 30, 7, '#7d7d8a') + R(14, 74, 8, 10, '#3a3a44') + R(66, 74, 8, 10, '#3a3a44')],
  ['The washing', 4, 1, 'The washing line, and the sock. The other sock is with a cousin.', () => L('M6 14q82 14 164 0', '#8a7a68', 3) + R(34, 14, 24, 24, '#d8738a', 3) + P('M96 18h14v12l12 6v6H96z', '#6b8cc0') + R(132, 16, 26, 20, '#fffaf0', 3)],
  ['The pot', 2, 1, 'The other pot, for when the first pot is empty and you would like a change.', () => R(12, 12, 64, 28, '#7a7584', 7) + R(6, 16, 76, 7, '#9a94a4', 3)],
  ['The stone', 1, 1, 'The warm stone. It is the heating.', () => E(22, 28, 18, 13, '#8f8a84') + E(17, 23, 7, 4, '#b5afa8')],
  ['The bundle', 3, 1, 'Grandfather’s letters. She used to read them. Now she keeps them flat.', () => R(8, 12, 116, 26, '#f3e6cd', 2) + R(8, 20, 116, 3, '#d8c9a8') + R(8, 28, 116, 3, '#d8c9a8') + L('M66 12v26', '#d9322e', 4)]
];
async function packTask() {
  const W = 8, H = 5, U = 44, X0 = 204, Y0 = 34, HANG = Y0 - 34, grid = [...Array(H)].map(() => Array(W).fill(0)), placed = []; let i = 0, x = 3, drop = -1, over = 0;
  // the room itself: what is left to put away lies on the left, Grandma sits on the right and watches her things go
  const room = wall2('#a5d3c6', '#c4913f', 262) + [...Array(60)].map((_, k) => T(-800 + (k % 30) * 66, 20 + (k / 30 | 0) * 74 + k % 2 * 30, 15, '☆', '#c9e8df')).join('') + R(-1800, 168, 4400, 94, '#f3b6b1') + [...Array(80)].map((_, k) => R(-1400 + k * 46, 180, 30, 74, '#f8cbc4', 2)).join('') + R(-1800, 162, 4400, 8, '#fff1ea') + R(-1800, 254, 4400, 10, '#b9695f') + E(650, 304, 96, 13, '#0002')
    + G(650, 302, `<g transform="scale(.92)">${Who.gran()}</g>`) + G(806, 306, R(-58, -34, 116, 9, '#8f5638', 4) + R(-48, -26, 8, 30, '#6f4028') + R(40, -26, 8, 30, '#6f4028') + R(-24, -54, 48, 20, '#fffaf0', 3) + R(-24, -54, 48, 7, '#d8738a', 2) + T(0, -37, 11, '비누', '#d9322e'));
  const heap = () => PACK.slice(i + 1).map((p, k) => G(98 - (k % 3) * 56 + (k % 2) * 8, 268 - (k / 3 | 0) * 34 - p[2] * 14, `<g transform="scale(.8) rotate(${(k * 37) % 13 - 6})">${p[4]()}</g>`)).reverse().join('');
  page2('Put away what you use', room + '<g id="hp"></g>' + R(X0 - 16, Y0 - 14, W * U + 32, H * U + 32, '#7d5136', 6) + R(X0, Y0, W * U, H * U, '#3f2a22') + R(X0 - 22, Y0 - 22, W * U + 44, 12, '#a3704a', 4) + R(X0 - 10, Y0 + H * U + 18, 24, 12, '#6b442c') + R(X0 + W * U - 14, Y0 + H * U + 18, 24, 12, '#6b442c') + '<g id="pk"></g><g id="nx"></g><g id="dr"></g>', 'He must see a home where nobody has ever needed anything. Drop it all in the cupboard.', BTN('left', '◀', 'Left') + BTN('down', '▼', 'Drop') + BTN('right', '▶', 'Right'), '0 -10 760 300');
  ov.classList.add('pack'); const h = hands();
  const low = (w, hh, c) => { let y = -9; for (let r = -hh; r <= H - hh; r++) { let ok = 1; for (let a = 0; a < hh; a++) for (let b = 0; b < w; b++) if (r + a >= 0 && grid[r + a][c + b]) ok = 0; if (!ok) break; y = r; } return y; };
  const draw = (sy) => { put2('#pk', placed.map(p => G(X0 + p[1] * U, Y0 + p[2] * U, p[0][4]())).join('')); if (i >= PACK.length) return put2('#nx', ''); const p = PACK[i], y = low(p[1], p[2], x), gy = Y0 + y * U; put2('#nx', (y > -9 ? R(X0 + x * U + 2, gy + 2, p[1] * U - 4, p[2] * U - 4, '#fff6cf', 5, 'opacity=".28"') : '') + G(X0 + x * U, sy ?? HANG, p[4]())); };
  head2(PACK[0][0]); draw(); put2('#hp', heap()); let t = 0;
  await frames(dt => {
    h.read(); t += dt; const p = PACK[i];
    if (drop < 0) { if (h.dir === 'left') { x = Math.max(0, x - 1); Snd.fx('click'); } if (h.dir === 'right') { x = Math.min(W - p[1], x + 1); Snd.fx('click'); } if ((h.dir === 'down' || h.a) && t > .25) { drop = 0; Snd.fx('pop'); cap(p[3]); } draw(); return false; }
    const y = low(p[1], p[2], x), to = Y0 + y * U; drop = Math.min(1, drop + dt * 4.2); draw(HANG + (to - HANG) * drop * drop); if (drop < 1) return false;
    if (y < 0) over++; for (let a = 0; a < p[2]; a++) for (let b = 0; b < p[1]; b++) if (y + a >= 0) grid[y + a][x + b] = 1; placed.push([p, x, y]); Snd.fx('creak'); drop = -1; t = 0; if (++i >= PACK.length) return true; x = Math.min(x, W - PACK[i][1]); head2(`Next: ${PACK[i][0].toLowerCase()}`); draw(); put2('#hp', heap()); return false;
  });
  draw(); put2('#hp', ''); await pause2(2.2); const need = 1 + over * .9; let k = 0, slam = 0; head2('Now the door'); cap(over ? 'It doesn’t quite shut. Lean on it, with gratitude.' : 'Everything you own, in one cupboard. Push it shut.'); q2('.moves').innerHTML = `<button class="full" data-m="a"><i>▶</i>Lean on the door</button>`; h.on();
  await frames(dt => { h.read(); const on = h.hold || h.x > .4; if (on) { k = Math.min(1, k + dt / need / 1.3); if ((slam += dt) > .35) { slam = 0; Snd.fx('creak'); } } else k = Math.max(0, k - dt * .35); const w = (W * U + 8) * k; put2('#dr', R(X0 - 6, Y0 - 6, w, H * U + 12, '#94623f', 3) + (w > 40 ? R(X0 + 6, Y0 + 8, w - 26, H * U - 16, '#a3704a', 3) + C(X0 + w - 22, Y0 + 110, 6, '#e8c867') : '') + G(X0 + w - 40, Y0 + H * U + 30, `<g transform="scale(1.25) rotate(${on ? 8 : 0})">${hero()}</g>`)); return k >= 1; });
  h.off(); Snd.fx('ok'); head2('Nothing is needed here'); cap('Only the good soap is left out, in its paper. Everybody owns a soap they don’t use.'); await done2('It looks so comfortable'); closeOv();
}

// ---- the album ----
async function albumTask() {
  const own = playOv, NAMES3 = { oh: 'Mr. Oh', mrs: 'Mrs. Oh, and the baby', plant: 'a plant', balloon: 'a balloon' };
  for (const ph of PHOTOS) {
    own(`<div class="call in"><b>${ph.h}</b></div><div class="scene"><svg viewBox="0 -22 600 372">${R(-1800, -900, 4200, 2400, '#8f5638') + [...Array(20)].map((_, i) => L(`M-1800 ${-640 + i * 84}H2400`, '#7d4a30', 3)).join('') + R(-24, -16, 648, 336, '#4b3b44', 6) + R(-14, -8, 628, 320, '#fffaf0', 3)}<svg x="0" y="4" width="600" height="300" viewBox="0 0 600 300"><g id="ph"></g></svg><g id="st"></g></svg></div><p class="cap">${ph.say}</p><div class="moves"><button class="full" data-m="a">Stick it down</button></div>`);
    ov.classList.add('tea', 'album'); let left = ph.tray.slice(), placed = [], c = { x: 420, y: 80 }, to = null, tapped = 0, t = 0; const h = hands(); mouse2((x, y, dn) => { to = [x, y]; if (dn) tapped = 1; });
    const bare = () => ph.need.filter(n => !placed.some(s => Math.hypot(s.x - n[0], s.y - n[1]) < 54)), st = (s, i, sc = 1) => `<g transform="translate(${s.x} ${s.y + 4}) rotate(${i % 2 ? 6 : -5}) scale(${sc})">${face2(s.k)}</g>`;
    const pic = () => put2('#ph', ph.art()); pic(); let paint = '';
    await frames(dt => {
      h.read(); t += dt; if (Game.pad.x || Game.pad.y) { to = null; c.x += Game.pad.x * 330 * dt; c.y += Game.pad.y * 330 * dt; } else if (to) { c.x += (to[0] - c.x) * Math.min(1, dt * 18); c.y += (to[1] - c.y) * Math.min(1, dt * 18); } c.x = Math.max(20, Math.min(580, c.x)); c.y = Math.max(20, Math.min(290, c.y));
      if ((h.a || tapped) && t > .3 && left.length) { placed.push({ k: left.shift(), x: c.x, y: c.y }); Snd.fx('pop'); t = 0; const n = bare().length; if (!n) { tapped = 0; put2('#st', placed.map(st).join('')); return true; }
        if (left.length) cap(['A lovely likeness! There is still a little of nobody showing.', 'Closer! You can hardly see who isn’t there.', 'Nearly a family.'][Math.min(2, placed.length - 1)] + ` Next: ${NAMES3[left[0]]}.`); else { cap('Somebody is still showing. Nobody is still showing. Peel them off, and cover him.'); Snd.fx('peel'); left = ph.tray.slice(); placed = []; } }
      tapped = 0; put2('#st', placed.map(st).join('') + (left.length ? st({ k: left[0], x: c.x, y: c.y - 6 }, 1, 1.06) : '')); return false;
    });
    if (ph.hand) {
      const s = placed.reduce((a, b) => Math.hypot(a.x - 296, a.y - 214) < Math.hypot(b.x - 296, b.y - 214) ? a : b), ox = s.x, oy = s.y; let k = 0, on = 0, slips = 0; await pause2(.5); Snd.fx('peel'); cap('That one won’t stay on the hand. Hold it down.'); q2('.moves').innerHTML = '<button class="full" data-m="a">Hold it down<s></s></button>'; h.on(); const bar = q2('.moves s'); bar.style.transformOrigin = '0 0';
      await frames(dt => { h.read(); if (h.hold) { on = 1; k += dt / 4.2; s.x = ox; s.y = oy; } else { if (on) { on = 0; Snd.fx('peel'); cap(['It came off again. Longer.', 'Longer than that. You held on for years.', 'It only needs you to let go last.'][slips++ % 3]); k = slips > 2 ? k * .7 : 0; } s.x += (452 - s.x) * Math.min(1, dt * 8); s.y += (262 - s.y) * Math.min(1, dt * 8); } bar.style.transform = `scaleX(${k})`; put2('#st', placed.map(st).join('')); return k >= 1; });
    }
    h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok'); cap(ph.done); await done2('How we laughed');
  }
  closeOv();
}

// ---- the leaves fall naturally ----
async function scrubTask() {
  const marks = [150, 500, 610, 300, 420, 240], done = [], lines = ['A natural leaf! It landed exactly where Leader Ri had drawn it.', 'Natural. Leaves fall 1.4 meters apart, out of respect.', 'Natural! And not too proud.', 'Natural. You would never know there was a list.', 'Natural. The others are looking up to it.', 'Nature is complete. It is being guarded until three.'];
  const leaf = (x, y, r, k = 1.35) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${P('M-26 0q26-28 52 0-26 28-52 0z', '#d98a3a') + L('M-26 0h52', '#a5602a', 3)}</g>`, cross = (x, on) => `<g opacity="${on ? 1 : .35}">${E(x, 292, 40, 10, 'none', `stroke="${on ? '#d9322e' : '#fff'}" stroke-width="4" stroke-dasharray="9 6"`)}</g>`;
  page2('Make it look natural', R(-1800, -900, 4400, 2400, '#eeb4aa') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => R(-300 + i * 160, 40, 80, 100, '#8fabb5', 0, 'stroke="#fbf1e6" stroke-width="8"')).join('') + R(-1800, 206, 4400, 54, '#c58f86') + R(-1800, 256, 4400, 1200, '#c9bda9') + R(-1800, 256, 4400, 8, '#0002') + G(700, 296, `<g transform="scale(1.05)">${Who.ri(1)}</g>`) + '<g id="lf"></g>', 'Leader Ri has decided where the leaves will fall. Blow on each one, left or right, until it lands on its mark.', BTN('left', '◀', 'Blow left') + BTN('right', '▶', 'Blow right'));
  ov.classList.add('leaves'); const h = hands(); let i = 0, x = 380, y = -30, vx = 0, t = 0, misses = 0, tgt = marks[0], bx = 380, rest = 1.6;
  await frames(dt => {
    h.read(); t += dt; const b = h.x > .3 ? 1 : h.x < -.3 ? -1 : 0; bx += ((x - b * 78) - bx) * Math.min(1, dt * 6); if (rest > 0) rest -= dt;
    else { const wind = Math.sin(t * 1.7 + i) * (40 + i * 16); vx += (b * 330 + wind - vx * 1.5) * dt; x = Math.max(60, Math.min(660, x + vx * dt)); y += (46 + i * 5 + Math.abs(Math.sin(t * 2.4)) * 46) * dt; }
    const air = i < 6; put2('#lf', marks.slice(0, Math.min(6, i + 1)).map((m, k) => k < i ? leaf(done[k], 292, k * 47, 1.1) : '').join('') + G(Math.max(40, Math.min(640, bx)), 306, `<g class="${bx > x ? 'left' : ''}"><g transform="scale(${bx > x ? -1 : 1} 1)">${hero()}</g></g>`) + (b && rest <= 0 ? L(`M${bx + b * 34} ${184}q${b * 24}-14 ${b * 40}-34M${bx + b * 40} ${196}q${b * 30}-8 ${b * 48}-26`, '#fff', 4, 'opacity=".8"') : '') + (air ? cross(tgt, 1) + leaf(x, y, Math.sin(t * 2.4) * 34 + vx * .1) : ''));
    if (y < 286) return false;
    if (Math.abs(x - tgt) < 46 || misses > 1) { const moved = Math.abs(x - tgt) >= 46; done.push(moved ? x : tgt); if (moved) { cap('Leader Ri has moved the mark. It had fallen in the wrong place.'); } else cap(lines[i]); Snd.fx('ok'); i++; misses = 0; head2(i < 6 ? `Natural leaves: ${i} of 6` : 'It looks as if nothing happened'); if (i === 6) return true; tgt = marks[i]; }
    else { misses++; Snd.fx('ri'); cap(['That is where a leaf would fall if nobody cared. Again, please.', 'Too free. Leader Ri has picked it up. Once more.'][misses - 1]); }
    x = [380, 200, 300, 520, 180, 560][i]; y = -30; vx = 0; rest = 1; return false;
  });
  h.off(); put2('#lf', done.map((m, k) => leaf(m, 292, k * 47, 1.1)).join('') + G(380, 306, hero())); await done2('Nobody has ever been here'); closeOv();
}

// ---- the queue ----
// Keep close to the heels in front without touching them. Leave a gap, and somebody has always been standing in it.
async function queueTask() {
  const people = [...Array(6)].map((_, i) => ({ x: 330 + i * 104, f: FOLK[i % 7], k: i })); let me = 210, no = 23, t = 0, go = 0, rest = 1.4, v = 0, bump = 0, gap = 0, turned = 0, dist = 0, step = 0, said = '';
  page2('Number 23 in the queue', R(-1800, -900, 4400, 2400, '#eeb4aa') + '<g id="bg"></g>' + R(-1800, 226, 4400, 30, '#c58f86') + R(-1800, 252, 4400, 1200, '#c9bda9') + R(-1800, 252, 4400, 8, '#0002') + '<g id="qq"></g>', 'Shuffle when they shuffle. Keep close, but don’t tread on a heel. People have waited years for that heel.', '<button class="full" data-m="right"><i>▶</i>Shuffle</button>');
  ov.classList.add('queue'); const h = hands(); const words = { 20: 'Min-ho: “The lady at the front has been here since the last visit.”', 15: 'Min-ho: “She wasn’t in it when it started. Her mother was.”', 11: 'The man in front says he isn’t hungry. He came for the queue.', 7: 'Min-ho: “What are they queuing for?” Nobody turns round. “For buns,” somebody says, after a while.', 4: 'You can smell the bakery! It smells of door.' };
  await frames(dt => {
    h.read(); t += dt; const on = h.x > .3 || h.hold; if (rest > 0) { rest -= dt; if (rest <= 0) go = .5 + Math.random() * 1.1; } else if (go > 0) { go -= dt; if (go <= 0) rest = .45 + Math.random() * 1.3; } bump = Math.max(0, bump - dt);
    const fv = go > 0 ? 96 : 0; for (const p of people) p.x += fv * dt; v += ((on && !bump ? 128 : 0) - v) * Math.min(1, dt * 9); me += v * dt; const front = people.reduce((a, b) => a.x < b.x ? a : b), d = front.x - me; dist += v * dt;
    if (d < 74) { me = front.x - 92; v = 0; bump = .8; Snd.fx('click'); cap(['That was somebody’s heel. It has forgiven you.', 'Heels are state property. A little less eager.', 'Again! She has turned round, to forgive you in person.'][step++ % 3]); }
    if (d > 190) { gap += dt; if (gap > .35) { gap = 0; people.push({ x: me + 96, f: FOLK[(no * 3) % 7], k: no }); no++; Snd.fx('pop'); cap('There was a gap, so somebody has always been standing in it.'); head2(`Number ${no} in the queue`); } } else gap = 0;
    if (dist > 62) { dist = 0; no--; head2(`Number ${no} in the queue`); if (words[no] && said !== words[no]) cap(said = words[no]); if (no === 12 && !turned) { turned = 1; Snd.fx('spk'); no = 14; head2('An announcement!'); cap('“In the interest of fairness, the front of the queue is now at the back.” Everybody is delighted. You are number 14.'); rest = 3; go = 0; } }
    const cam = me - 210; put2('#bg', [...Array(11)].map((_, i) => { const k = Math.floor(cam / 200) + i - 3, x = k * 200 - cam; return R(x, 30, 96, 110, '#8fabb5', 0, 'stroke="#fbf1e6" stroke-width="8"') + R(x - 10, 142, 116, 9, '#fff8ee'); }).join('') + (no < 7 ? R(560 + no * 62 - 62 - 0 * cam, 40, 130, 214, '#1f6f6b', 4, 'stroke="#fbf1e6" stroke-width="10"') + T(625 + no * 62 - 62, 96, 24, '빵집', '#fff8ee') : ''));
    for (const p of people) if (p.x - cam > 1100) { p.x -= people.length * 104; if (p.x < me + 90) p.x = Math.max(...people.map(a => a.x)) + 104; }
    put2('#qq', people.filter(p => p.x - cam < (no < 7 ? 600 + no * 62 - 62 : 1200)).map(p => G(p.x - cam, 306 + (go > 0 ? -Math.abs(Math.sin(t * 9 + p.k)) * 4 : 0), `<g transform="scale(1.06)">${folk(...p.f)}</g>`)).join('') + G(118, 308, `<g transform="scale(1.02)">${Who.min(1)}</g>`) + G(210, 308 - Math.abs(Math.sin(t * 9)) * (v > 20 ? 4 : 0), hero())); return no <= 1;
  });
  h.off(); Snd.fx('spk'); head2('The queue is complete!'); cap('“Thank you for queuing. There is no more queue today. Tomorrow’s will be longer.” Everybody goes home, with their bags folded.'); await done2('It was a wonderful queue'); closeOv();
}

// ---- a hundred buns ----
// the wall of the bakery, with Jin in front of it and his oven alight
const bakeWall = y => wall2('#f2dfc4', '#b98a5c', y) + [...Array(26)].map((_, i) => R(-900 + i * 100, -300, 4, 300 + y, '#e6cfae')).join('') + [0, 1].map(i => R(-900, y - 96 + i * 48, 2600, 4, '#e6cfae')).join('')
  + G(690, y, R(-90, -150, 180, 156, '#a5563c', 14) + R(-70, -128, 140, 34, '#7f3f2c', 6) + P('M-50 6v-44q50-44 100 0V6z', '#2d2020') + `<g>${P('M-26 4q-6-30 14-44 2 16 12 18 2-14 10-20 18 22 12 46z', '#f0913e')}${P('M-10 4q-2-18 10-26 12 12 8 26z', '#ffd34d')}</g>`)
  + G(100, y - 70, R(-100, 0, 200, 9, '#8a5c3b', 3) + [0, 1, 2].map(i => R(-88 + i * 62, -42, 46, 42, '#fffaf0', 8) + R(-88 + i * 62, -30, 46, 10, '#d9322e')).join('')) + (y > 100 ? G(380, y + 74, `<g transform="scale(.95)">${Who.jin()}</g>`) : '');
async function bunTask() {
  const table = bakeWall(60) + R(-1800, 60, 4400, 1200, '#b98a5c') + R(40, 84, 680, 226, '#d9b27c', 12);
  page2('Knead the dough', table + '<g id="dg"></g><g id="hd"></g>', 'Jin: “The order is for a hundred. The flour is for six. Round and round. Lean on it.”', BTN('left', '◀', '') + BTN('up', '▲', '') + BTN('down', '▼', '') + BTN('right', '▶', '')); ov.classList.add('knead'); let turn = 0, last = null, to = null, bob = 0, lazy = 0, stage = 0; const h = hands(), says = ['Jin: “That’s a pat. It isn’t a dog. All the way round.”', 'Jin: “Better. My boy used to do it like that.”', 'Jin: “Six. It’s going to be six. Say a hundred, if anybody asks.”']; mouse2((x, y) => to = [x - 380, y - 200]); const ORDER = ['right', 'down', 'left', 'up']; let ang = 0;
  await frames(dt => {
    h.read(); let a = null; if (Math.hypot(Game.pad.x, Game.pad.y) > .5) a = Math.atan2(Game.pad.y, Game.pad.x); else if (to && Math.hypot(...to) > 24) a = Math.atan2(to[1], to[0]); else if (h.dir) a = ORDER.indexOf(h.dir) * Math.PI / 2; to = null;
    if (a !== null) { if (last !== null) { let d = a - last; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) < 2.6) { turn += Math.abs(d); bob += Math.abs(d); if (bob > 1.6) { bob = 0; Snd.note(120 + Math.random() * 30, Snd.now(), .12, .16, 'sine'); } } } last = a; ang = a; lazy = 0; } else if ((lazy += dt) > 5) { lazy = -3; cap('Jin: “Round. With the stick, or with your hand. The dough doesn’t mind which.”'); }
    const k = Math.min(1, turn / 62), n = Math.floor(k * 3); if (n > stage && n < 3) cap(says[stage = n]); const w = 118 + Math.cos(ang) * 14, hh = 62 + Math.sin(ang * 2) * 9; put2('#dg', E(384, 214, w + 6, hh + 6, '#0002') + E(380, 200, w, hh, '#f3e6cd') + E(380 - Math.cos(ang) * 34, 188 - Math.sin(ang) * 16, 54, 22, '#fff8ea') + L(`M${330 + Math.cos(ang) * 12} 210q40 ${18 + k * 14} 96-4`, '#d9c6a0', 5));
    const x = 380 + Math.cos(ang) * 62, y = 194 + Math.sin(ang) * 30; put2('#hd', L(`M${x - 26} ${y + 4}Q${x - 90} 320 ${x - 120} 470`, '#f4efe6', 34) + L(`M${x + 26} ${y + 4}Q${x + 90} 320 ${x + 120} 470`, '#f4efe6', 34) + E(x - 24, y, 22, 17, '#f0c4a4') + E(x + 24, y, 22, 17, '#f0c4a4')); q2('.call b').textContent = `Kneaded: ${Math.round(k * 100)}%`; return k >= 1;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok');
  // six real ones, and the rest
  const real = [...Array(6)].map((_, i) => [120 + i * 104, 164]), st = [], line = ['7 of 100. See how even it is!', '8 of 100. No steaming needed!', '10 of 100. Jin looks at the wall.', '14 of 100. That one brought friends.', '23 of 100. They are helping!', '39 of 100. Production is rising by itself!', '60 of 100. Norms are being exceeded in rooms you aren’t in!', '88 of 100!', '112 of 100! The plan has been overfulfilled by 12 percent, and six.'], add = [1, 1, 2, 4, 9, 16, 21, 28, 24];
  page2('6 of 100', table + real.map(b => bunArt(b[0], b[1], 1.25)).join('') + '<g id="sb"></g><g id="cu"></g>', 'Six buns, and that is the flour. Here is a sheet of the other ninety-four. Bake one, wherever you like!', '<button class="full" data-m="a">Bake a bun</button>'); ov.classList.add('stamp'); const h3 = hands(), c = { x: 380, y: 250 }; let n = 0, tot = 6, t2 = null, tapped = 0, t = 0; mouse2((x, y, dn) => { t2 = [x, y]; if (dn) tapped = 1; });
  const sb = (b, s = .62) => `<g transform="translate(${b[0]} ${b[1]}) rotate(${b[2]}) scale(${s})"><g class="ol">${StkArt.bun}</g>${StkArt.bun}</g>`;
  await frames(dt => { h3.read(); t += dt; if (Game.pad.x || Game.pad.y) { t2 = null; c.x += Game.pad.x * 420 * dt; c.y += Game.pad.y * 420 * dt; } else if (t2) { c.x = t2[0]; c.y = t2[1]; } c.x = Math.max(60, Math.min(700, c.x)); c.y = Math.max(110, Math.min(296, c.y));
    if ((h3.a || tapped) && t > .3) { t = 0; if (st.some(b => b[3] && Math.hypot(b[0] - c.x, b[1] - c.y) < 34)) cap('There is a bun there already. Spread the abundance!'); else { st.push([c.x, c.y, Math.random() * 30 - 15, 1]); for (let j = 1; j < add[n]; j++) st.push([60 + Math.random() * 640, 110 + Math.random() * 186, Math.random() * 50 - 25]); tot += add[n]; head2(`${tot} of 100`); cap(line[n]); n++; Snd.fx(n > 6 ? 'ok' : 'pop'); put2('#sb', st.map(b => sb(b)).join('')); } } tapped = 0; put2('#cu', n < 9 ? sb([c.x, c.y - 8, 4], .7) : ''); return n >= 9; });
  h3.off(); ov.onpointermove = ov.onpointerdown = null; await pause2(1); await done2('What a harvest'); closeOv();
}

// ---- lift the lid at twenty ----
async function steamTask() {
  const shout = { 9: ['Steel is up nine hundred percent!', 'spk'], 11: ['Eighteen! Eighteen new songs about the harvest!', 'spk'], 13: ['Jin’s lips are moving.', ''], 15: ['Four! Four seasons, all of them spring, thanks to the Marshal!', 'spk'], 17: ['Somebody outside is applauding a wall.', 'clap'] };
  for (let tries = 0; ; tries++) {
    page2('Lift the lid at twenty', wall2('#f2dfc4', '#b98a5c', 250) + R(214, 170, 332, 90, '#c99b62', 12) + L('M222 198h316M222 230h316', '#a87a42', 5) + '<g id="bs"></g><g id="ld"></g>', 'Jin: “The clock stopped the year before last, so we count. I’ll start. You finish it, in your head.”', '<button class="full" data-m="a">Lift the lid</button>'); ov.classList.add('steam'); const h = hands(), lid = (y, r = 0) => put2('#ld', `<g transform="translate(380 ${y}) rotate(${r})">${E(0, 0, 176, 26, '#d9b27c') + E(0, -4, 160, 20, '#e6c594') + R(-18, -36, 36, 18, '#8a6236', 7)}</g>` + [270, 380, 490].map((x, i) => steam(x, 120 - Math.random() * 3, 1.5)).join('')); lid(168); let t = -3.2, n = 0;
    await frames(dt => { h.read(); t += dt * 1.02; const k = Math.floor(t); if (k > n) { n = k; head2(n <= 7 ? ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'][n - 1] + '.' : '…'); if (n <= 7) Snd.fx('jin'); else Snd.note(150, Snd.now(), .06, .16, 'sine'); if (n === 8) cap('Jin has stopped counting out loud. Keep going.'); if (shout[n]) { cap((shout[n][1] === 'spk' ? 'The loudspeaker: “' : '') + shout[n][0] + (shout[n][1] === 'spk' ? '”' : '')); if (shout[n][1] === 'spk') Snd.fx('spk'); else if (shout[n][1]) for (let i = 0; i < 6; i++) setTimeout(() => Snd.clap(.12), i * 110); } } lid(168 + Math.sin(t * 9) * (n > 12 ? 2.4 : 1)); return n >= 26 || (h.a && t > 1); });
    h.off(); if (n < 18 && tries < 2) { Snd.fx('click'); head2(`That was ${n}`); cap(`Jin: “${n}. Raw buns are for people with doctors. Lid on. Again.”`); await done2('Again'); continue; }
    put2('#bs', [0, 1, 2, 3, 4, 5].map(i => bunArt(246 + i * 54, 174, .82, i === 4)).join('')); lid(60, -8); Snd.fx('ok'); head2(n === 20 ? 'Twenty!' : `That was ${n}`); cap(n > 21 ? 'Jin: “Late. That one’s caught on the side. It’s all right. It’s still a bun.”' : n < 18 ? 'Jin: “Early, but they’re used to that. One’s caught on the side.”' : 'Jin: “You kept hold of it. Most people let go at eighteen. One’s caught on the side. That’s how you know they’re real.”'); await done2('They smell wonderful'); break;
  }
  closeOv();
}

// ---- who gets which bun ----
async function sortTask() {
  const Q = ['bun', 'stk', 'bun', 'burnt', 'stk', 'bun', 'stk', 'bun', 'bun'], him = [], us = [], mv = ['That bun has volunteered to change boxes.', 'So has that one. They are very keen.', 'The people thank the bun for the thought.', 'It got there before you let go of it.'], sb = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="ol">${StkArt.bun}</g>${StkArt.bun}</g>`;
  page2('A fair share', bakeWall(150) + R(-1800, 150, 4400, 1200, '#b98a5c') + R(-1800, 150, 4400, 8, '#a37748') + R(40, 196, 300, 112, '#c02624', 8) + R(32, 186, 316, 18, '#dba83c', 5) + T(190, 292, 20, 'For the Marshal', '#fff3cd') + R(420, 196, 300, 112, '#c99b62', 8) + T(570, 292, 20, 'For the people', '#3a2430') + '<g id="bx"></g><g id="fl"></g>', 'Six real ones, and a hundred and six of the other kind. Share them out fairly.', BTN('left', '◀', 'The Marshal') + BTN('right', '▶', 'The people')); ov.classList.add('sort'); const h = hands(); let i = 0, moved = 0, x = 380, y = 70, vx = 0, vy = 0, state = 0, side = 0, tm = 0; const art = (k, x, y, s) => k === 'stk' ? sb(x, y - 26 * s, s * .8) : bunArt(x, y, s, k === 'burnt'); const boxes = () => put2('#bx', him.map((k, a) => art(k, 74 + a * 46, 244, .66)).join('') + us.map((k, a) => art(k, 464 + a * 62, 246, .62)).join('')); let fin = 0;
  await frames(dt => {
    h.read(); tm += dt; const k = Q[i], home = k === 'stk' ? 1 : -1, sx = a => a < 0 ? 74 + him.length * 46 : 464 + us.length * 62; if (fin) return (fin += dt) > 1.6;
    if (state === 0) { x = 380; y = 96 + Math.sin(tm * 3) * 4; if (h.dir === 'left' || h.dir === 'right') { side = h.dir === 'left' ? -1 : 1; state = 1; tm = 0; Snd.fx('pop'); } }
    if (state === 1) { const u = Math.min(1, tm / .45); x = 380 + (sx(side) - 380) * u; y = 96 + 150 * u - Math.sin(u * Math.PI) * 60; if (u >= 1) { if (side === home) { state = 3; cap(k === 'stk' ? 'One sticker for the people! It will never go stale.' : k === 'burnt' ? 'Even the burnt one! The Marshal has the common touch.' : 'He will be so pleased!'); } else { state = 2; tm = 0; Snd.fx('peel'); cap(k === 'stk' ? 'A sticker? For him? He might be able to tell. The people will be too polite.' : mv[moved++ % 4]); } } }
    if (state === 2 && tm > .7) { const u = Math.min(1, (tm - .7) / .6); x = sx(-home) + (sx(home) - sx(-home)) * u; y = 246 - Math.sin(u * Math.PI) * 90; if (u >= 1) state = 3; }
    if (state === 3) { (home < 0 ? him : us).push(k); boxes(); Snd.fx('click'); i++; state = 0; tm = 0; if (i >= Q.length) { put2('#fl', ''); head2('Fair'); cap('Six for one, and one hundred and six for everybody.'); fin = .01; Snd.fx('ok'); return false; } head2(`A fair share: ${i} of ${Q.length}`); }
    put2('#fl', art(Q[i], x, y, state ? .8 : 1.35)); return false;
  });
  h.off(); await done2('Nobody could complain'); closeOv();
}

// ---- welcome practice ----
async function greetTask() {
  const who = [['gran', 120, .82], ['oh', 250, .98], ['bora', 380, 1.08], ['mrs', 510, .98], ['min', 640, 1.08]], M = { up: ['Wave', 'wave'], down: ['Bow', 'bow'], left: ['Flowers', 'flower'], right: ['Gasp', 'gasp'] };
  const rounds = [[['down', 'up', 'left'], 'First, he arrives. Watch me, then do it.', 'The chair didn’t react. That’s a very good sign.'], [['right', 'down', 'left', 'up'], 'Now he arrives and we’re surprised. We’ve been surprised since six this morning.', 'Better. Mr. Oh, your surprise started early.'], [['down', 'down', 'left', 'right', 'up'], 'And he leaves. We’re grateful, but not relieved. The gasp must not sound relieved.', 'That was… thank you. Everybody breathe in again.']];
  page2('Welcome practice', R(-1800, -900, 4400, 2400, '#eeb4aa') + R(-1800, 236, 4400, 1200, '#c9bda9') + R(-1800, 262, 4400, 58, '#c02624') + R(-1800, 268, 4400, 5, '#dba83c') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => R(-300 + i * 160, 0, 80, 90, '#8fabb5', 0, 'stroke="#fbf1e6" stroke-width="8"')).join('') + who.map(([w, x, s]) => `<g transform="translate(${x} 300) scale(${s})"><g class="mv">${Who[w]()}<g class="fw" opacity="0">${L('M40-70v-26', '#43a35b', 5)}${[0, 72, 144, 216, 288].map(a => `<ellipse cx="40" cy="-114" rx="6" ry="10" fill="#ff6f91" transform="rotate(${a} 40 -102)"/>`).join('')}${C(40, -102, 7, '#ffd34d')}</g></g></g>`).join(''), '', BTN('left', '◀', 'Flowers') + BTN('up', '▲', 'Wave') + BTN('down', '▼', 'Bow') + BTN('right', '▶', 'Gasp')); ov.classList.add('greet'); const h = hands(), keys = d => q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.m === d));
  const pose = async d => { const m = M[d][1]; keys(d); ov.querySelectorAll('.mv').forEach((g, i) => { g.style.transitionDelay = i * 25 + 'ms'; g.classList.add(m); }); Snd.fx({ bow: 'click', wave: 'pop', flower: 'peel', gasp: 'gasp' }[m]); await pause2(.46); ov.querySelectorAll('.mv').forEach(g => g.classList.remove(m)); keys(''); await pause2(.2); }; let miss = 0;
  for (const [seq, intro, praise] of rounds) {
    head2('Watch Leader Ri'); cap(`Ri: “${intro}”`); await pause2(2.6);
    for (let bad = 0; ;) {
      for (const d of seq) { head2(M[d][0]); await pose(d); } head2('Now all together'); cap(bad > 1 ? `Ri whispers: “${seq.map(d => M[d][0].toLowerCase()).join(', ')}.”` : 'The same again, for the chair.'); let ok = 1;
      for (let i = 0; i < seq.length; i++) { let d = ''; await frames(() => { h.read(); d = h.dir; return !!d; }); await pose(d); if (d !== seq[i]) { ok = 0; break; } head2(`${i + 1} of ${seq.length}`); } if (ok) break; bad++; Snd.fx('ri'); head2('From the beginning'); cap(['Ri: “Somebody did that from the heart. From the list, please.”', 'Ri: “The chair noticed. Once more.”', 'Ri: “Nearly. Nearly is what we say about the chair.”'][miss++ % 3]); await pause2(2);
    }
    Snd.fx('ok'); head2('Very natural'); cap(`Ri: “${praise}”`); await pause2(2.4);
  }
  h.off(); await done2('And breathe out'); closeOv();
}

// ---- five meters of carpet ----
async function carpetTask() {
  const N = 16, U = 96; let tiles = [0, 1, 2, 3, 4], bx = 60, oh = 1.2, has = 0, t = 0, stop = 0, face1 = 1, slips = 0, said = 0; const lines = { 4: 'Mr. Oh, carrying the chair: “Is it… is it always this heavy?”', 7: 'Ri: “Faster. He isn’t used to waiting. We are.”', 10: 'Min-ho: “It’s the same bit. I drew a dot on it.”', 13: 'Ri: “Nobody drew a dot on it.”' };
  page2('The carpet never ends', R(-1800, -900, 4400, 2400, '#eeb4aa') + R(-1800, 240, 4400, 1200, '#c9bda9') + '<g id="cw"></g>', 'Five meters of carpet, sixteen of courtyard, and he must not touch the courtyard. Run the last piece to the front!', BTN('left', '◀', 'Back') + BTN('right', '▶', 'Front')); ov.classList.add('carpet'); const h = hands(); const piece = (x, y, dot) => R(x + 2, y, U - 4, 46, '#c02624', 4) + R(x + 9, y + 6, U - 18, 34, 'none', 3, 'stroke="#dba83c" stroke-width="4"') + (dot ? C(x + 48, y + 23, 5, '#fff') : '');
  await frames(dt => {
    h.read(); t += dt; const x = h.x > .3 ? 1 : h.x < -.3 ? -1 : 0; if (x) face1 = x; bx = Math.max(20, Math.min(N * U + 40, bx + x * 430 * dt)); const back = Math.min(...tiles), front = Math.max(...tiles), at = Math.floor(oh);
    if (!has && front < N - 1 && back < at && Math.abs(bx - (back + .5) * U) < 46) { tiles = tiles.filter(a => a !== back); has = 1; Snd.fx('peel'); }
    if (has && bx > (front + 1) * U) { tiles.push(front + 1); has = 0; Snd.fx('pop'); if (front + 1 === N - 1) cap('It reaches the door! Hold still and look rich.'); }
    if (stop > 0) { stop -= dt; } else if (t > 1.8) { const nx = oh + dt * (.62 + Math.min(.3, oh * .02)); if (tiles.includes(Math.floor(nx)) || nx >= N) oh = nx; else { stop = 1.3; slips++; Snd.fx('click'); cap(['The chair’s foot is over the courtyard! Hold it there, Mr. Oh. Hurry!', 'The chair has nearly touched the ground we live on. Carpet, please!', 'Ri has closed Ri’s eyes. Carpet!'][slips % 3]); } }
    const k = Math.floor(oh); if (lines[k] && said !== k) { said = k; cap(lines[k]); } const cam = Math.max(-40, Math.min(N * U - 660, (bx + oh * U) / 2 - 380));
    put2('#cw', G(-cam, 0, [...Array(14)].map((_, i) => R(i * 160 - 300, 20, 80, 90, '#8fabb5', 0, 'stroke="#fbf1e6" stroke-width="8"')).join('') + [...Array(N + 1)].map((_, i) => L(`M${i * U} 250v56`, '#ada294', 3)).join('') + R(N * U, 60, 130, 190, '#5a8f88', 4, 'stroke="#fbf1e6" stroke-width="10"') + T(N * U + 65, 50, 28, '14', '#d9322e') + tiles.map(i => piece(i * U, 256, i % 5 === 2)).join('') + G(oh * U, 288 + (stop > 0 ? Math.sin(t * 40) * 1.5 : 0), `<g transform="translate(-16 -6)">${Who.oh()}</g><g transform="translate(20 -44) scale(.72)">${seat2(0, 0)}</g>`) + G(bx, 316, `<g class="${x ? 'stroll' : ''}" transform="scale(${face1} 1)">${hero()}</g>`) + (has ? G(bx - 44, 122, `<g transform="scale(.92)">${piece(0, 0)}</g>`) : ''))); return oh >= N - .4;
  });
  h.off(); Snd.fx('ok'); head2('The chair has arrived'); cap(slips ? 'It waited very graciously on the way. It never once touched the ground we live on.' : 'It never once touched the ground we live on.'); await done2('Welcome, chair'); closeOv();
}

// ---- where he looked ----
// Every stone he looked at is a historic stone. Watch where he looked, then cross the yard on the others.
async function relicTask() {
  const boards = [{ w: 7, h: 4, path: [[1, 1], [2, 1], [2, 2], [4, 0], [4, 1], [5, 3], [4, 3], [1, 3]], to: 'To the pump, for water, in a kettle. The bucket is history.' }, { w: 7, h: 4, path: [[5, 0], [5, 1], [4, 1], [3, 3], [2, 3], [2, 1], [1, 1], [3, 0], [0, 3], [5, 3]], to: 'And home again, with the kettle. On the way back he looked round.' }];
  for (const [bi, b] of boards.entries()) {
    const U = 88, H1 = 56, X0 = 72, Y0 = 60, k = (x, y) => b.path.some(p => p[0] === x && p[1] === y), found = new Set(); let x = bi ? b.w : -1, y = 1, falls = 0; const goal = bi ? -1 : b.w;
    page2(bi ? 'Home, with the kettle' : 'He looked here', R(-1800, -900, 4400, 2400, '#b8ab97') + R(X0 - 8, Y0 - 8, b.w * U + 16, b.h * H1 + 16, '#8f8474', 8) + '<g id="gr"></g>' + (bi ? '' : '') + G(740, 120, `<g transform="scale(.8)">${pumpArt().replace(/translate\(560 566\)/, 'translate(0 60)').replace(/<ellipse[^>]*cx="560"[^>]*>/, '')}</g>`) + G(14, 70, R(-46, -20, 92, 150, '#5a8f88', 4, 'stroke="#fbf1e6" stroke-width="9"') + T(0, 24, 30, '14', '#fff8ee')) + '<g id="me"></g>', b.to, BTN('left', '◀', '') + BTN('up', '▲', '') + BTN('down', '▼', '') + BTN('right', '▶', '')); ov.classList.add('relics'); const h = hands();
    const grid = (lit = -1) => put2('#gr', [...Array(b.w * b.h)].map((_, i) => { const a = i % b.w, c = i / b.w | 0, on = b.path.findIndex(p => p[0] === a && p[1] === c), show = on >= 0 && (on === lit || found.has(a + ',' + c)); return R(X0 + a * U + 3, Y0 + c * H1 + 3, U - 6, H1 - 6, show ? '#ffd34d' : (a + c) % 2 ? '#d8ccb8' : '#cfc2ac', 6) + (found.has(a + ',' + c) ? R(X0 + a * U + 14, Y0 + c * H1 + 16, U - 28, 24, '#dba83c', 3) + T(X0 + a * U + U / 2, Y0 + c * H1 + 33, 13, 'historic', '#3a2430') : ''); }).join(''));
    const me = (dx = 0) => put2('#me', G(X0 + x * U + U / 2 + dx, Y0 + y * H1 + H1 - 10, `<g transform="scale(.62)">${hero() + (bi ? G(44, -30, `<g transform="scale(.7)">${kettle(0, 0)}</g>`) : '')}</g>`));
    const show = async () => { q2('.moves').style.visibility = 'hidden'; head2('He looked here'); for (let i = 0; i < b.path.length; i++) { grid(i); Snd.note(520 + i * 40, Snd.now(), .2, .12, 'sine'); await pause2(.52); } grid(); q2('.moves').style.visibility = ''; head2(bi ? 'Now home, on the other stones' : 'Now cross, on the other stones'); };
    grid(); me(); await pause2(1.6); await show();
    for (;;) {
      let d = ''; await frames(() => { h.read(); d = h.dir; return !!d; }); const [dx, dy] = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[d], nx = x + dx, ny = y + dy; if (nx === goal) { x = nx; me(bi ? 6 : -6); Snd.fx('ok'); break; } if (ny < 0 || ny >= b.h || nx < 0 || nx >= b.w) { Snd.fx('click'); continue; }
      x = nx; y = ny; me(); Snd.fx('pop'); if (!k(x, y)) continue; found.add(x + ',' + y); grid(); falls++; Snd.fx('ri'); cap(['Ri: “Not that one! He looked at that one! He looked at it for a whole second!”', 'Ri: “Off! That stone has been looked at by the Marshal. You’ve only been looked at by me.”', 'Ri: “That one is going to the museum. From the edge, please.”'][falls % 3]); await pause2(1.7); x = bi ? b.w : -1; y = 1; me(); if (falls % 2 === 0) await show();
    }
    h.off(); cap(bi ? 'Home! It took a while, but you haven’t stood on any history.' : 'The pump is dry, but the kettle has been to it, the historic way round.'); await done2(bi ? 'What a careful home' : 'And back again');
  }
  closeOv();
}

// ---- the bun, for real ----
async function breakBun() {
  page2('', R(-1800, -900, 4400, 2400, '#25233f') + '<g id="bn"></g>', 'It’s still warm in the middle.', '<button class="full" data-m="a">Hold to break it<s></s></button>'); ov.classList.add('still', 'dark'); q2('.call').hidden = true; const h = hands(), bar = q2('.moves s'); bar.style.transformOrigin = '0 0'; let k = 0, said = 0;
  const half = (g, s) => `<g transform="translate(${s * g * 46} 0) rotate(${s * g * 8} 380 200)"><clipPath id="h${s}"><rect x="${s < 0 ? 0 : 386}" y="0" width="386" height="330"/></clipPath><g clip-path="url(#h${s})">${bunArt(380, 268, 4)}</g></g>`;
  await frames(dt => { h.read(); if (h.hold) k = Math.min(1, k + dt / 3); else { if (k > .1 && !said) { said = 1; cap('Gently.'); } k = Math.max(0, k - dt * .3); } bar.style.transform = `scaleX(${k})`; put2('#bn', half(k * k, -1) + half(k * k, 1) + (k > .5 ? steam(380, 120, 1.4) : '')); return k >= 1; });
  Snd.fx('peel'); cap('One half is bigger.'); q2('.moves').innerHTML = BTN('left', '◀', 'Give him the bigger half') + BTN('right', '▶', 'Keep the bigger half'); h.on(); let d = ''; await frames(() => { h.read(); d = h.dir; return d === 'left' || d === 'right'; }); h.off(); Snd.fx('pop'); return d === 'left' ? 0 : 1;
}
