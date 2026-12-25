// Act five's tasks, played with the stick, the keys or the mouse, over the whole window.
const wall5 = (a, b, y = 252) => R(-1800, -900, 4400, 2400, a) + R(-1800, y, 4400, 1400, b) + R(-1800, y, 4400, 8, '#0002');
const once5 = (o, k) => !o[k] && (o[k] = 1), near5 = (v, a, b) => Math.max(a, Math.min(b, v)), LR5 = (a, l = 'Left', r = 'Right') => BTN('left', '◀', l) + a + BTN('right', '▶', r);
const mug5 = (w, m, x, y, k) => `<svg x="${x}" y="${y}" width="${k}" height="${k}" viewBox="${Bust[w]}">${Who[w](m)}</svg>`;
const bar5 = (x, y, w, v, c = '#4fb286') => R(x, y, w, 14, '#fff', 7, 'opacity=".55"') + R(x, y, Math.max(0, w * Math.min(1, v)), 14, c, 7);

// ---- a kite that isn't there, and an umbrella ----
async function hideTask() {
  const F = [['right', 'Fold the left side over', 'l'], ['left', 'Now the right side', 'r'], ['down', 'Fold the top down', 't'], ['up', 'And the bottom up', 'b']], o = { l: 1, r: 1, t: 1, b: 1 };
  page2('Fold up the kite', wall5('#c4913f', '#b07f35', 600) + '<g id="kt"></g><g id="um"></g>', 'It folds along its own sticks. Press the way that the paper has to go.', BTN('left', '◀', '') + BTN('up', '▲', '') + BTN('down', '▼', '') + BTN('right', '▶', '')); ov.classList.add('hide5'); const h = hands();
  const kite = () => { const x = -118 * o.l, y = -140 * o.t, w = 118 * (o.l + o.r), k = 140 * (o.t + o.b); return G(380, 156, R(x + 5, y + 7, w, k, '#0003') + R(x, y, w, k, '#f9f4e6', 0, 'stroke="#d8cdb6" stroke-width="3"') + [...Array(Math.floor(k / 20))].map((_, i) => L(`M${x + 5} ${y + 14 + i * 20}h${w - 10}`, '#9dbbd6', 2)).join('') + (o.r === 1 && o.t === 1 ? P('M56-140h62v60l-60-5z', '#d9322e') : '') + (o.l + o.r > .8 && o.t + o.b > 1.4 ? C(0, 0, 36, '#c4913f') : '') + L(`M${x} ${y}L${x + w} ${y + k}M${x + w} ${y}L${x} ${y + k}`, '#b08a4a', 6) + L(`M${x} ${y + 2}h${w}`, '#b08a4a', 8)); };
  put2('#kt', kite());
  for (const [d, t, k] of F) { head2(t); let go5 = 0; await frames(dt => { h.read(); if (!go5 && h.dir) { if (h.dir === d) { go5 = 1; Snd.fx('peel'); } else { Snd.fx('click'); cap('It’s a very well-made kite. It doesn’t bend that way.'); } } if (go5) { o[k] = Math.max(.14, o[k] - dt * 3.4); put2('#kt', kite()); } return o[k] <= .14; }); }
  await pause2(.5); put2('#kt', ''); head2('It has to look like an umbrella'); cap('Footsteps, on the stairs. Push in whatever is sticking out!');
  const pokes = [], where = { left: [-34, -20, -34], right: [34, -30, 30], up: [0, -142, 0] }; let t = 0, n = 0, next = .8, steps = 0; const seq = ['left', 'right', 'up', 'left', 'up', 'right', 'right', 'left', 'up', 'right'];
  await frames(dt => {
    h.read(); t += dt; next -= dt; if (next < 0 && pokes.length < seq.length) { pokes.push({ d: seq[pokes.length], in: 0, v: 0 }); next = 1.25 - pokes.length * .07; Snd.fx('pop'); }
    if (Math.floor(t * 1.7) > steps) { steps = Math.floor(t * 1.7); Snd.fx('step'); }
    if (h.dir) { const p = pokes.find(p => !p.in && p.d === h.dir); if (p) { p.in = 1; n++; Snd.fx('peel'); if (n === 4) cap('Second floor. Somebody is counting the steps, out loud.'); if (n === 7) cap('They’re on this landing. They’ve stopped.'); } }
    for (const p of pokes) p.v += ((p.in ? 0 : 1) - p.v) * dt * 12; const open = pokes.filter(p => !p.in).length;
    put2('#um', G(380, 316, G(0, 0, E(0, 0, 70, 10, '#0002') + pokes.map((p, i) => { const [x, y, r] = where[p.d]; return p.v < .03 ? '' : G(x * (.5 + p.v * .6), y - (p.d === 'up' ? 60 + p.v * 26 : 60 + i % 3 * 34), `<g transform="rotate(${p.d === 'up' ? 0 : r * 2.2}) scale(${.5 + p.v * .5})">${R(-17, -58, 34, 62, '#f9f4e6', 2, 'stroke="#d8cdb6" stroke-width="2"') + L('M-15-46h30M-15-34h30M-15-22h30', '#9dbbd6', 2) + L('M0-58v60', '#b08a4a', 5) + (i % 3 ? '' : P('M4-56h13v16z', '#d9322e'))}</g>`); }).join('')
      + L('M0-6V-246q0-26 26-26', '#4a3a3a', 11) + P('M-46-216h92l-32 206h-28z', '#3c4c7c') + P('M0-216h46l-32 206H0z', '#33426e') + L('M-36-128h72', '#26324d', 8) + C(26, -128, 6, '#e8c867')) + (open ? T(150, -150, 40, '!', '#fff') : '')));
    return n === seq.length && t > 2 && pokes.every(p => p.v < .06);
  });
  h.off(); head2('An umbrella'); Snd.fx('ok'); cap('The footsteps go on up. It was only the Ohs. They’ve always had footsteps.'); await done2('Lean it by the door'); closeOv();
}

// ---- the first lantern ----
lanternTask = async function () {
  const folds = [['The first fold', 'Bring the edge to the line, and press it flat.', 72, 'A valley fold. It’s humble, but useful.'], ['The second fold', 'This is a mountain fold. It looks down on the others.', 46, 'Crisp! The paper is honored.'], ['The third fold', 'The back of the paper says “With gratitude for your”. The rest is under your thumb.', 83, 'It’s an old certificate. It has been promoted to a lantern.'], ['The last fold', 'Don’t turn the paper over to see what was given.', 58, 'Nobody has ever folded anything like that, apart from everyone.']];
  for (const [i, [t, c, target, good]] of folds.entries()) {
    page2(t, wall5('#8f5638', '#7b4a30', 600) + '<g id="pp"></g>', c, LR5(BTN('a', '', 'Press flat'), 'Back', 'Fold')); ov.classList.add('lan5'); const h = hands(); let v = 6, vel = 0, down = 0, msg = 0; const X = x => 150 + x * 4.6;
    await frames(dt => {
      h.read(); msg -= dt; vel += (h.x * (150 + i * 30) - (h.x ? 0 : 26)) * dt; vel *= 1 - 3.2 * dt; v = near5(v + vel * dt, 4, 97); if (v <= 4 || v >= 97) vel = 0; const d = v - target;
      if (h.a) { if (Math.abs(d) <= 4.5) { v = target; down = 1; } else { Snd.fx('click'); cap(d < 0 ? 'Not quite at the line. That’s a bend, and we have enough of those.' : 'Past the line! Nobody goes past the line. Bring it back.'); } }
      const fw = Math.min(v * 2.3 + 8, X(100) - X(v)), ok = Math.abs(d) <= 4.5;
      put2('#pp', R(120, 14, 520, 300, '#a96b48', 12) + R(X(v), 40, X(100) - X(v), 248, '#d9322e', 2) + [...Array(i)].map((_, k) => L(`M${X(97) - k * 24} 40v248`, '#a51f20', 4)).join('') + P(`M${X(v)} 40h${fw}v248h${-fw}z`, '#fbf3e0') + (i > 1 && fw > 60 ? T(X(v) + fw / 2, 150, 22, '감사장', '#c9a24a') + T(X(v) + fw / 2, 178, 13, 'With gratitude', '#c9a24a') : '') + L(`M${X(v)} 40v248`, '#8f1b1e', 6) + L(`M${X(target)} 20v288`, ok ? '#ffd34d' : '#fff', ok ? 7 : 4, 'stroke-dasharray="12 11"') + `<g transform="translate(${X(v) + 4} 236)">${E(18, 0, 30, 20, '#f0c4a4') + E(4, -9, 12, 8, '#f5d3b8') + R(42, -14, 60, 28, '#f4efe6', 8)}</g>`);
      return down;
    }); h.off(); Snd.fx('ok'); cap(good); await pause2(1.3);
  }
  page2('Glue it', wall5('#8f5638', '#7b4a30', 600) + '<g id="gl"></g>', 'The glue is flour and water, without the flour. Hold the seam until it believes you.', BTN('a', '', 'Hold the seam')); ov.classList.add('glue5'); let h = hands(), p = 0, spr = 0;
  await frames(dt => { h.read(); if (h.hold) { p += dt / 3; spr = Math.max(0, spr - dt * 5); } else if (p > .03) { if (once5(h, 'let')) { Snd.fx('click'); cap(p < .5 ? 'It sprang open. It’s only excited.' : 'Nearly! It had started to come round to the idea.'); } p = Math.max(0, p - dt * .7); spr = Math.min(1, spr + dt * 6); } if (h.hold) h.let = 0; put2('#gl', G(380, 150, `<g transform="translate(${-spr * 14} 0) rotate(${-spr * 6})">${lantern(0, 0, 2.7)}</g>` + (spr > .05 ? `<g transform="translate(${spr * 26} 0) rotate(${spr * 10})" opacity=".55">${lantern(0, 0, 2.7)}</g>` : '')) + bar5(280, 306, 200, p)); return p >= 1; });
  h.off(); Snd.fx('ok');
  page2('Light it', wall5('#8f5638', '#7b4a30', 600) + '<g id="gl"></g>', 'Candles have been replaced by something brighter: a picture of one.', LR5(BTN('a', '', 'Stick it on'))); ov.classList.add('flame5'); h = hands(); let fx = 150, fy = 80, on = 0, t = 0; mouse2((x, y, d) => { fx = x; fy = y; if (d) on = 1; });
  await frames(dt => { h.read(); t += dt; fx = near5(fx + h.x * 330 * dt, 60, 700); fy = near5(fy + h.y * 260 * dt + Math.sin(t * 5) * .5, 20, 300); if (h.a) on = 1; if (on && Math.hypot(fx - 380, fy - 160) > 52) { on = 0; Snd.fx('click'); cap('That would be a fire. It has to go on the lantern.'); } put2('#gl', (on ? C(380, 150, 260, '#ffd977', 'opacity=".5"') : '') + lantern(380, 150, 2.7) + `<g transform="translate(${on ? 380 : fx} ${on ? 160 : fy}) scale(1.2)"><g class="ol">${StkArt.flame}</g>${StkArt.flame}</g>`); return on; });
  h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('match'); head2('One lantern'); cap('It gives off all the light that you can imagine.'); await done2('Put it on the shelf'); closeOv();
};

// ---- the line: whatever comes past needs one more thing ----
lineTask = async function () {
  const list = []; { const n = 12, st = Array(n).fill(0); let open = 2; while (st.some(x => x < 3)) { const can = st.map((x, i) => x < 3 && i < open ? i : -1).filter(i => i >= 0 && list.at(-1)?.i !== i), i = can.length ? can[(list.length * 7 + 3) % can.length] : st.findIndex(x => x < 3); list.push({ i, s: st[i] }); st[i]++; if (st[i] === 1 || open < n && list.length % 3 === 0) open = Math.min(n, open + 1); } }
  const WANT = ['left', 'up', 'right'], bundle = (s, x, y) => s === 0 ? G(x, y, R(-34, -12, 68, 12, '#d9322e', 1) + R(-30, -21, 64, 9, '#e85a50', 1)) : s === 1 ? lantern(x - 14, y - 36, .62, { c: '#e8b9a4' }) + lantern(x + 18, y - 33, .62, { c: '#e8b9a4' }) : lantern(x - 14, y - 36, .62) + lantern(x + 18, y - 33, .62);
  const doneArt = (s, x, y) => s === 2 ? lantern(x - 14, y - 36, .62, { f: 1 }) + lantern(x + 18, y - 33, .62, { f: 1 }) : bundle(s + 1, x, y);
  page2('Quota 12', wall5('#c2b1bd', '#8d7a72', 262) + '<g id="ln"></g>', 'Paper: fold it. Pale: glue it. Red: give it a flame.', BTN('left', '◀', 'Fold') + BTN('up', '▲', 'Glue') + BTN('right', '▶', 'Flame')); ov.classList.add('line5'); const h = hands();
  let made = 0, quota = 12, k = 0, speed = 118, belt = 0, hold = 0, hand = 0, side5 = '', slips = 0; const live = []; let gap = 0;
  await frames(dt => {
    h.read(); hold -= dt; hand -= dt; if (hold <= 0) { belt += speed * dt; gap -= speed * dt; for (const o of live) o.x -= speed * dt; }
    if (gap <= 0 && k < list.length) { live.push({ ...list[k++], x: 830, ok: 0 }); gap = 142; }
    if (h.dir && h.dir !== 'down' && hold <= 0) { hand = .16; side5 = h.dir; const o = live.filter(o => !o.ok && Math.abs(o.x - 380) < 82).sort((a, b) => a.x - b.x)[0];
      if (o) { if (WANT[o.s] === h.dir) { o.ok = 1; Snd.fx('pop'); if (o.s === 2) { made += 2; if (made >= 12 && quota === 12) { quota = 20; speed = 142; hold = 3; Snd.fx('spk'); cap('“Quota met! In celebration, it has been raised to twenty.”'); } else if (made >= 20 && quota === 20) { quota = 40; speed = 166; hold = 3; Snd.fx('spk'); cap('“Met again! It’s now forty, out of respect for you.”'); } } } else { Snd.fx('click'); slips++; cap([['That isn’t glue. It’s a fold.', 'You’ve folded the air. Jin counts it anyway.'], ['It wants glue. Min-ho has his finger in it, to help.', 'Glue, before it opens up about things.'], ['It wants its flame! It’s dark in there.', 'A flame. The picture, not the other kind.']][o.s][slips % 2]); } } }
    for (const o of live) if (o.x < 250 && !o.ok && !o.back) { o.back = 1; list.push({ i: o.i, s: o.s }); Snd.fx('click'); cap('One went by. Min-ho runs round with it, so that it can arrive again.'); }
    while (live.length && live[0].x < -760) live.shift(); head2(`${made} made. Quota ${quota}`);
    put2('#ln', G(170, 262, `<g transform="scale(.98)">${Who.min()}</g>`) + G(590, 262, `<g transform="scale(.98)">${Who.jin()}</g>`) + G(380, 268, `<g transform="scale(1.08)">${hero()}</g>`) + R(-1800, 226, 4400, 48, '#6d5f58') + R(-1800, 226, 4400, 8, '#8f7f77') + [...Array(70)].map((_, i) => R(-1600 + i * 64 - belt % 64, 238, 40, 28, '#5e514b', 4)).join('')
      + R(300, 220, 160, 60, '#ffd34d', 10, 'opacity=".28"') + live.map(o => o.ok ? doneArt(o.s, o.x, 228) : bundle(o.s, o.x, 228) + (Math.abs(o.x - 380) < 82 ? G(o.x, 256, C(0, 0, 19, '#ffd34d') + T(0, 9, 24, ['◀', '▲', '▶'][o.s], '#3a2430')) : '')).join('') + (hand > 0 ? `<g transform="translate(${380 + (side5 === 'left' ? -16 : side5 === 'right' ? 16 : 0)} 214)">${C(-22, 0, 10, '#f0c4a4') + C(22, 0, 10, '#f0c4a4')}</g>` : ''));
    return made >= 24;
  });
  h.off(); await pause2(.8); Snd.fx('ok'); head2('24 lanterns'); cap('And no more paper. The quota is forty. You are only sixteen lanterns too happy.'); await done2('Admire them'); closeOv();
};

// ---- the same lanterns, past the same window ----
countTask = async function () {
  const K = [{ c: '#d9322e', f: 1 }, { c: '#d9322e', rib: '#42b9f5' }, { c: '#e0813c', star: 1 }, { c: '#5f9a7a', dot: 1 }, { c: '#c8484a', half: 1 }, { c: '#e0b04a', star: 1, rib: '#d9322e' }];
  page2('Counted: 24 of 40', wall5('#b9a7b4', '#8d7a72', 262) + '<g id="cw"></g>', 'Send them past again, but never one that the counter has just seen. The counter remembers two.', LR5(BTN('a', '', 'Send it past'))); ov.classList.add('count5'); const h = hands();
  let n = 24, mem = 2, sel = 0, go5 = null, t = 0, slips = 0, nod = 0; const last = [], good = ['“Twenty-something. Lovely.”', '“And another! Where do you keep them all?”', '“Oh, that’s a nice one.”', '“Yes. Next.”', '“I’ve never seen that one before in my life.”'];
  mouse2((x, y, d) => { if (y > 190) { sel = near5(Math.round((x - 130) / 100), 0, 5); } if (d && y > 190) h.send = 1; });
  await frames(dt => {
    h.read(); t += dt; nod -= dt; if (h.dir === 'left') { sel = (sel + 5) % 6; Snd.fx('click'); } if (h.dir === 'right') { sel = (sel + 1) % 6; Snd.fx('click'); }
    if ((h.a || h.send) && !go5 && t > .5) go5 = { i: sel, u: 0, seen: last.includes(sel) }; h.send = 0;
    if (go5) { go5.u += dt * 1.25; if (go5.u > .5 && once5(go5, 'judged')) {
      if (go5.seen) { slips++; n = Math.max(24, n - 1); nod = .8; Snd.fx('click'); cap(['“Haven’t I met that one?” One has been uncounted.', '“That one looks familiar.” They’re all equally beautiful, you explain.', '“Again?” Min-ho coughs. One has been uncounted.'][slips % 3]); }
      else { n++; Snd.fx('pop'); last.push(go5.i); cap(good[n % 5]); if (n === 30 && mem === 2) { mem = 3; cap('The counter has been given a chair, and now remembers three.'); Snd.fx('spk'); } if (n === 36 && mem === 3) { mem = 4; cap('The counter has been given spectacles, and now remembers four.'); Snd.fx('spk'); } while (last.length > mem) last.shift(); } } if (go5.u >= 1) go5 = null; }
    head2(`Counted: ${n} of 40`); const x5 = go5 ? 130 + go5.u * 500 : 0;
    put2('#cw', R(196, 0, 368, 172, '#fbf1e6', 6) + R(210, 12, 340, 148, '#d9e6e0') + R(210, 122, 340, 38, '#a99f90') + G(300, 122, L('M-15 0v-84M15 0v-84', '#4d5a66', 22) + P('M-40-128h80l6 52h-92z', '#4d5a66') + R(-38, -6, 35, 15, '#2b2a2e', 4) + R(3 + (nod > 0 ? Math.abs(Math.sin(t * 16)) * 5 : 0), -6, 35, 15, '#2b2a2e', 4)) + (mem > 2 ? L('M346 122v-46h60v46M346 78h60', '#8a5c3b', 7) : '') + (mem > 3 ? G(450, 132, C(-12, 0, 11, 'none', 'stroke="#3a2430" stroke-width="4"') + C(14, 0, 11, 'none', 'stroke="#3a2430" stroke-width="4"') + L('M-1 0h4', '#3a2430', 4)) : '')
      + (go5 ? lantern(x5, 96 + Math.sin(go5.u * 12) * 5, 1.15, K[go5.i]) + G(x5 - 44, 300, `<g transform="scale(.9)">${Who.min()}</g>`) : G(728, 300, `<g transform="scale(.9)">${Who.min()}</g>`)) + R(70, 288, 620, 12, '#8f5638', 6) + K.map((o, i) => go5 && go5.i === i ? '' : (i === sel && !go5 ? E(130 + i * 100, 286, 42, 8, '#ffd34d') : '') + lantern(130 + i * 100, (i === sel && !go5 ? 222 + Math.sin(t * 6) * 2 : 240), i === sel ? .98 : .8, o)).join(''));
    return n >= 40 && !go5;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok'); put2('#cw', [...Array(24)].map((_, i) => lantern(72 + i % 12 * 56, i < 12 ? 84 : 210, .82, { ...K[i % 6], f: 1 })).join('')); head2('Forty lanterns!'); cap('Forty have been counted, and here are all 24 of them. Next year’s quota is 41.'); await done2('Hooray'); closeOv();
};

// ---- smiles, which do not always stay where they are put ----
const REST5 = { gran: { c: 2, k: 1, e: 7, pull: .16 }, jin: { c: 3, k: 2, e: 6, pull: .06 }, min: { c: 8, k: 9, e: 9, pull: .2 }, ri: { c: 1, k: 1, e: 0, pull: 1.5 } };
async function smiling5(who, head, target, line, tick) {
  const part = [['c', 'Corners'], ['k', 'Cheeks'], ['e', 'Eyes']], rest = REST5[who], m = { c: rest.c, k: rest.k, e: rest.e }; let sel = 0, t = 0, ok = 0, drawn = '';
  page2(head, wall5('#f0c9b8', '#d9a48f', 292) + `<g id="ap">${R(70, 6, 230, 240, '#fffaf0', 5) + R(78, 14, 214, 204, '#a8d8c8', 3) + mug5(who, target, 80, 16, 200) + T(185, 238, 17, 'As approved', '#3a2430')}</g><g id="wn"></g><g id="gg"></g>`, line, LR5(BTN('up', '▲', 'More') + BTN('down', '▼', 'Less'), '', '')); ov.classList.add('smile5'); const h = hands();
  mouse2((x, y, d) => { if (x > 570 && d) { sel = near5(Math.floor((y - 16) / 80), 0, 2); m[part[sel][0]] = near5((x - 580) / 150 * 10, 0, 10); } });
  await frames(dt => {
    h.read(); t += dt; if (h.dir === 'left') { sel = (sel + 2) % 3; Snd.fx('click'); } if (h.dir === 'right') { sel = (sel + 1) % 3; Snd.fx('click'); }
    const key = part[sel][0]; if (Math.abs(h.y) > .3) m[key] = near5(m[key] - h.y * dt * 7, 0, 10); part.forEach(([k], i) => { if (Math.abs(h.y) > .3 && i === sel) return; m[k] += Math.sign(rest[k] - m[k]) * Math.min(Math.abs(rest[k] - m[k]), rest.pull * dt * (who === 'min' && Math.sin(t * 1.3) > .8 ? 6 : 1)); });
    const off = part.map(([k]) => m[k] - target[k]), good = off.map(d => Math.abs(d) <= 1.25); ok = good.every(Boolean) ? ok + dt : 0;
    const q = Object.fromEntries(part.map(([k]) => [k, Math.round(m[k] * 4) / 4])), id = JSON.stringify(q); if (id !== drawn) { drawn = id; put2('#wn', R(320, 6, 230, 240, '#fffaf0', 5) + R(328, 14, 214, 204, '#a8d8c8', 3) + mug5(who, q, 330, 16, 200) + T(435, 238, 17, 'As worn', '#3a2430')); }
    put2('#gg', part.map(([k, w], i) => G(570, 14 + i * 80, (i === sel ? R(-8, -6, 186, 66, '#fff', 12, 'opacity=".75"') : '') + T(82, 14, 19, w, i === sel ? '#d9322e' : '#3a2430') + R(10, 30, 150, 12, '#0002', 6) + R(10 + near5(target[k] - 1.25, 0, 10) * 15, 26, 37, 20, '#4fb286', 6, `opacity="${good[i] ? 1 : .5}"`) + C(10 + m[k] * 15, 36, 13, good[i] ? '#fffaf0' : '#ffd34d', 'stroke="#3a2430" stroke-width="4"'))).join('') + (ok ? bar5(330, 254, 210, ok / 1.4) : ''));
    return tick(ok, off, dt, m);
  }); h.off(); ov.onpointermove = ov.onpointerdown = null; return m;
}
smileTask = async function (who, no, title, target, line, notes) {
  let t = 0, nag = 6; await smiling5(who, `No. ${no}: ${title}`, target, line, (ok, off, dt) => { t += dt; nag -= dt; if (nag < 0 && !ok) { nag = 5; const j = off.findIndex(d => Math.abs(d) > 1.25); if (j >= 0) cap(j === 0 ? off[0] < 0 ? 'The corners are low. A low corner is a kind of remark.' : 'Too high at the corners. What is so funny?' : j === 1 ? off[1] < 0 ? 'More cheek! Cheeks are where the harvest is.' : 'Less cheek, please. Always.' : off[2] > 0 ? 'The eyes are joining in. Please ask them to wait outside.' : 'The eyes are too narrow to be seen being glad.'); } return ok > 1.4; });
  Snd.fx('ok'); put2('#wn', R(320, 6, 230, 240, '#fffaf0', 5) + R(328, 14, 214, 204, '#a8d8c8', 3) + mug5(who, target, 330, 16, 200) + T(435, 238, 17, 'As worn', '#3a2430') + `<g transform="rotate(-10 500 200)">${R(456, 184, 92, 32, 'none', 5, 'stroke="#d9322e" stroke-width="4"') + T(502, 207, 18, '합격', '#d9322e')}</g>`); cap(notes); await done2('Approved'); closeOv();
};
riSmile = async function () {
  const target = { c: 7, k: 6, e: 2 }, says = ['The left corner slipped. Try again.', 'It was there for a moment. It’s gone down again.', 'Every time you let go, it falls.', 'Leader Ri says to take your time. Leader Ri says there isn’t any.', 'It’s shaking a little. That’ll be the draft.']; let t = 0, k = 0;
  await smiling5('ri', 'No. 1: Setting an Example', target, 'Help Leader Ri find the corners.', (ok, off, dt, m) => { t += dt; if (ok > .3 || t > 4.6) { if (ok > .3) { m.c = 2; m.k = 2; } t = 0; Snd.fx('click'); cap(says[k]); k++; } return k > 5; });
  ov.querySelector('.moves').innerHTML = ''; await pause2(1.2); const g = q2('#wn'), put = y => `<g transform="translate(436 ${y}) rotate(-4) scale(1.15)"><g class="ol">${StkArt.grin}</g>${StkArt.grin}</g>`; put2('#gg', put(-200));
  cap('There’s a sticker for this.'); await done2('Put it on'); put2('#gg', put(151)); Snd.fx('peel'); await pause2(.5); Snd.fx('ok'); head2('No. 1: perfect!'); cap('All fixed! It won’t slip now.'); await done2('Lovely'); closeOv();
};

// ---- the seating plan: everybody has sat down, and all of them wrongly ----
seatTask = async function () {
  const ppl = { gran: 'Grandma', jin: 'Jin', ri: 'Leader Ri', min: 'Min-ho', oh: 'Mr. Oh', mrs: 'Mrs. Oh', bora: 'You', flowers: 'Reserved' }, at = ['jin', 'flowers', 'ri', 'oh', 'mrs', 'min', 'bora', 'gran']; // 0 to 3 is the back row, 4 to 7 the front
  const P5 = w => at.indexOf(w), row = w => P5(w) >> 2, col = w => P5(w) % 4, beside = (a, b) => row(a) === row(b) && Math.abs(col(a) - col(b)) === 1, touch = (a, b) => beside(a, b) || col(a) === col(b);
  const rules = [['The Ohs: together, in front, as always', () => row('oh') && row('mrs') && beside('oh', 'mrs')], ['Leader Ri: in front, but not at an end.', 'People leave from ends', () => row('ri') && col('ri') % 3], ['Min-ho: right behind Leader Ri,', 'in case his face does something', () => !row('min') && col('min') === col('ri')], ['You: next to Min-ho, smiling for two', () => beside('bora', 'min')], ['Jin: in front, holding a bun', () => row('jin')], ['Grandma: at an end, so that she can', 'get up and be grateful', () => col('gran') % 3 === 0], ['Grandma and Jin: never touching.', 'They’d talk', () => !touch('gran', 'jin')]];
  const face1 = (w, x, y, k) => w === 'flowers' ? `<svg x="${x - k / 2}" y="${y}" width="${k}" height="${k}" viewBox="-50 -140 100 100">${flowers(1)}</svg>` : w === 'bora' ? `<svg x="${x - k / 2}" y="${y}" width="${k}" height="${k}" viewBox="-46 -160 92 92">${hero()}</svg>` : mug5(w, 1, x - k / 2, y, k);
  page2('Seat them by cheerfulness', wall5('#8f2a27', '#7b2220', 700) + '<g id="st"></g>', 'Pick somebody up, and swap them with somebody else.', LR5(BTN('a', '', 'Pick up'), '', '')); ov.classList.add('seat5'); const h = hands();
  let cur = 5, held = -1, t = 0, tries = 0, dirty = 1, press5 = 0; const X = i => 66 + i % 4 * 102, Y = i => i < 4 ? 20 : 168; mouse2((x, y, d) => { if (x > 460) return; const c = near5(Math.round((x - 66) / 102), 0, 3), r = y > 158 ? 1 : 0; if (cur !== r * 4 + c) { cur = r * 4 + c; dirty = 1; } if (d) press5 = 1; });
  const paint = () => { const res = rules.map(r => !!r.at(-1)()); let y = 14; put2('#st', R(8, 6, 426, 150, '#a5332f', 6) + R(8, 158, 426, 150, '#c23c36', 6) + at.map((w, i) => { const on = i === cur, up = i === held; return G(X(i), Y(i) - (up ? 12 : 0), R(-46, -6, 92, 134, up ? '#ffe58a' : on ? '#ffd34d' : '#fbe9d8', 8) + face1(w, 0, 0, 90) + T(0, 116, 17, ppl[w], w === 'flowers' ? '#8c7a70' : '#3a2430')); }).join('') + R(448, 2, 330, 312, '#fffaf0', 6) + rules.map((r, i) => { const l = r.slice(0, -1), s = G(478, y + 14, C(-10, -3, 10, res[i] ? '#4fb286' : '#e3d6c6') + (res[i] ? T(-10, 3, 15, '✓', '#fff') : '') + l.map((q, j) => `<text x="8" y="${3 + j * 18}" font-size="16.5" fill="${res[i] ? '#2f7f5f' : '#3a2430'}">${q}</text>`).join('')); y += 28 + (l.length - 1) * 18; return s; }).join('')); return res.every(Boolean); };
  await frames(dt => {
    h.read(); t += dt; const was = cur; if (h.dir === 'left' && cur % 4) cur--; if (h.dir === 'right' && cur % 4 < 3) cur++; if (h.dir === 'up' && cur > 3) cur -= 4; if (h.dir === 'down' && cur < 4) cur += 4; if (was !== cur) { Snd.fx('click'); dirty = 1; }
    if ((h.a || press5) && t > .4) { dirty = 1; if (at[cur] === 'flowers') { Snd.fx('nabi'); cap(['That seat is reserved. Nabi is in it, but she isn’t on the list, so she isn’t.', 'It’s reserved for flowers. It isn’t anybody’s seat, and never was.'][tries++ % 2]); } else if (held < 0) { held = cur; Snd.fx('peel'); } else { [at[held], at[cur]] = [at[cur], at[held]]; held = -1; Snd.fx('pop'); } } press5 = 0;
    if (dirty) { dirty = 0; return paint() && held < 0; }
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok'); cur = -1; paint(); head2('Perfectly fair'); cap('Everyone is seated by cheerfulness, and cheerfulness is decided by where you sit.'); await done2('How fair'); closeOv();
};

// ---- the dress rehearsal ----
dressTask = async function () {
  const pose = { raise: { up: 1 }, smile: { mood: { c: 9, k: 7, e: 1 } }, gasp: { mood: { c: 0, k: 2, e: 0 }, up: 1 }, laugh: { mood: { c: 10, k: 9, e: 9 }, bob: 1 } }, KEYS = { up: 'raise', down: 'smile', left: 'gasp', right: 'laugh' }, SAY = { raise: 'Lanterns up!', smile: 'Smile!', gasp: 'Gasp!', laugh: 'Laugh!' };
  page2('Take one', wall5('#eab0a7', '#c3b8a6', 268) + '<g id="sd"></g><g id="tb"></g>', '', BTN('left', '◀', 'Gasp') + BTN('up', '▲', 'Lantern') + BTN('down', '▼', 'Smile') + BTN('right', '▶', 'Laugh')); ov.classList.add('dress5'); const h = hands();
  const draw = k => put2('#sd', G(380 - 531 * .86, 306 - 568 * .86, `<g transform="scale(.86)">${stands({ lan: 1, ...(pose[k] || {}) })}</g>`)); draw();
  const listen = s => { let t = 0, got = null; return frames(dt => { h.read(); t += dt; if (h.dir) got = KEYS[h.dir]; put2('#tb', bar5(280, 312, 200, 1 - t / s, '#ffd34d')); return got || t >= s; }).then(() => { put2('#tb', ''); return got; }); };
  const shout = t => { head2(t); Snd.fx('spk'); }, slip = { raise: 'That was a lantern. It’s up too soon, and can see the mistake.', smile: 'That was a smile. We haven’t got to smiling.', gasp: 'That was a gasp. What did you see? There’s nothing to see.', laugh: 'That was a laugh. At what?' };
  cap('Do each thing as soon as you hear it.'); await pause2(2.2); let s = 2.6;
  for (const k of ['raise', 'smile', 'gasp', 'laugh', 'smile', 'raise', 'gasp']) for (;;) { shout(SAY[k]); const a = await listen(s); if (a === k) { draw(k); Snd.fx('pop'); await pause2(.7); draw(); head2(''); await pause2(.15); s = Math.max(1.3, s - .2); break; } Snd.fx('click'); cap(a ? slip[a] : 'Your joy was late. Please be glad sooner.'); await pause2(1.6); }
  head2('Too joyful'); cap('“It looked like joy,” says the loudspeaker. “Again, please, and let it come from the script.”'); await done2('Take two'); q2('.moves').innerHTML = BTN('left', '◀', 'Gasp') + BTN('up', '▲', 'Lantern') + BTN('down', '▼', 'Smile') + BTN('right', '▶', 'Laugh'); h.on();
  head2('Take two'); cap('Only do what you’re told to do spontaneously. If nobody says “spontaneously”, don’t move.'); await pause2(4.4);
  for (const [k, sp] of [['smile', 1], ['laugh', 0], ['gasp', 1], ['raise', 1], ['smile', 0], ['gasp', 0], ['laugh', 1], ['raise', 0], ['smile', 1]]) for (;;) { shout(sp ? `Spontaneously, ${SAY[k][0].toLowerCase() + SAY[k].slice(1)}` : SAY[k]); const a = await listen(sp ? 3 : 1.9); if (sp ? a === k : !a) { if (sp) draw(k); else cap('Nobody moved. Beautiful.'); Snd.fx('pop'); await pause2(.75); draw(); break; } Snd.fx('click'); cap(!sp ? 'You did that because you were told to! Wait for the word.' : a ? slip[a] : 'That was the spontaneous one! You missed your chance to have it.'); await pause2(2); }
  head2('Much better'); cap('“Nobody could tell what anyone was feeling. Now without any cues. The camera mustn’t think that you were told.”'); await done2('Take three');
  const seq = ['gasp', 'raise', 'smile', 'laugh', 'smile']; for (let ok = 0; !ok;) {
    q2('.moves').innerHTML = ''; head2('Take three'); cap('Tomorrow you’ll be surprised by these, in this order.'); await pause2(1.8); for (const k of seq) { draw(k); head2({ raise: 'Lantern', smile: 'Smile', gasp: 'Gasp', laugh: 'Laugh' }[k]); Snd.fx('pop'); await pause2(.95); draw(); head2(''); await pause2(.2); }
    q2('.moves').innerHTML = BTN('left', '◀', 'Gasp') + BTN('up', '▲', 'Lantern') + BTN('down', '▼', 'Smile') + BTN('right', '▶', 'Laugh'); h.on(); head2('Be surprised'); cap('Now!'); ok = 1;
    for (const [i, k] of seq.entries()) { const a = await listen(30); draw(a); if (a !== k) { ok = 0; Snd.fx('click'); cap('That was a different surprise. Please forget everything, and be surprised again.'); await pause2(2.4); draw(); break; } Snd.fx('pop'); cap(['Oh!', 'Oh, look!', 'How unexpected!', 'Ha ha ha!', 'What a surprise it all was.'][i]); await pause2(.45); if (i < 4) draw(); }
  }
  h.off(); await pause2(.8); Snd.fx('ok'); head2('Perfect'); cap('“It will never be as good as that again, so please do it exactly the same tomorrow.”'); await done2('Lower your lantern'); closeOv();
};

// ---- spontaneous remarks, with a pencil ----
strikeTask = async function (who, text, bad, min, praise) {
  const words = text.split(' '), cut = new Set(), bare = w => w.toLowerCase().replace(/’/g, "'").replace(/[^a-z']/g, ''), pos = []; let x = 26, y = 52; const big = words.length < 8 ? 44 : words.length > 26 ? 30 : 32, wid = w => w.length * big * .5 + 6;
  if (words.length < 8) x = 380 - words.reduce((a, w) => a + wid(w) + big * .3, 0) / 2, y = 80; const x0 = x; for (const w of words) { const l = wid(w); if (x + l > 730) { x = x0; y += big * 1.72; } pos.push([x + l / 2, y, l]); x += l + big * .3; }
  page2('Make it spontaneous', wall5('#a87a4c', '#94693f', 700) + R(4, -4, 752, 322, '#fffaf0', 4) + '<g id="wd"></g>', 'Strike out words until it’s cheerful. You can’t add any. Nobody puts words in anyone’s mouth.', LR5(BTN('a', '', 'Strike out'), '', '') + BTN('up', '▲', '') + BTN('down', '▼', 'Read it')); ov.classList.add('strike5'); const h = hands();
  const left = () => words.filter((_, i) => !cut.has(i)), read = () => { const s = left().join(' ').replace(/[.,]+$/, ''); return s ? s[0].toUpperCase() + s.slice(1) + '.' : '(silence)'; };
  let sel = 0, t = 0, dirty = 1, out5 = null, tap5 = 0; const N = words.length; mouse2((mx, my, d) => { let b = my > 252 ? N : pos.findIndex(p => Math.abs(mx - p[0]) < p[2] / 2 + 4 && Math.abs(my - p[1] + 8) < big * .8); if (b >= 0 && b !== sel) { sel = b; dirty = 1; } if (d && b >= 0) tap5 = 1; });
  await frames(dt => {
    h.read(); t += dt; const was = sel, d = h.dir; if (d === 'left') sel = sel === N ? N - 1 : Math.max(0, sel - 1); if (d === 'right') sel = Math.min(N, sel + 1);
    if (d === 'up' || d === 'down') { if (sel === N) { if (d === 'up') sel = N - 1; } else { const [px, py] = pos[sel], rows = [...new Set(pos.map(p => p[1]))], r = rows[rows.indexOf(py) + (d === 'up' ? -1 : 1)]; if (r) sel = pos.reduce((b, p, i) => p[1] === r && (b < 0 || Math.abs(p[0] - px) < Math.abs(pos[b][0] - px)) ? i : b, -1); else if (d === 'down') sel = N; } }
    if (was !== sel) { dirty = 1; Snd.fx('click'); }
    if ((h.a || tap5) && t > .4) { dirty = 1; if (sel < N) { cut.has(sel) ? cut.delete(sel) : cut.add(sel); Snd.fx(cut.has(sel) ? 'peel' : 'pop'); } else { const k = left().map(bare), b = k.find(w => bad[w]); if (!b && k.length >= min) out5 = read(); else { Snd.fx('click'); cap(b ? bad[b] : 'That’s too short to be spontaneous. Put a word or two back.'); } } } tap5 = 0;
    if (dirty) { dirty = 0; const r = read(), long = r.length > 58, at5 = long ? r.lastIndexOf(' ', r.length / 2 + 4) : 0; put2('#wd', words.map((w, i) => { const [a, b, l] = pos[i]; return (i === sel ? R(a - l / 2 - 5, b - big * .92, l + 10, big * 1.3, '#ffd34d', 6) : '') + T(a, b, big, w, cut.has(i) ? '#c9bcae' : '#3a2430') + (cut.has(i) ? L(`M${a - l / 2 - 2} ${b - big * .3}q${l / 2}-7 ${l + 4} 2`, '#d9322e', 4) : ''); }).join('') + R(16, 258, 728, 50, sel === N ? '#ffd34d' : '#f1e4d2', 10) + (long ? T(380, 279, 16.5, `“${r.slice(0, at5)}`, '#3a2430') + T(380, 300, 16.5, `${r.slice(at5 + 1)}”`, '#3a2430') : T(380, 291, Math.min(24, 1100 / r.length), `“${r}”`, '#3a2430'))); }
    return out5;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok'); head2('Approved!'); cap(praise.replace(/^Approved! /, '')); await done2('Read it out'); closeOv(); return out5;
};

// ---- the camera looks at you, and then away, and then at you ----
holdSmile = async function () {
  page2('Smile while it’s looking', wall5('#dba8a0', '#c3b8a6', 278) + '<g id="cm"></g>', 'Hold the smile when it looks at you. Rest your face when it doesn’t.', BTN('a', '', 'Hold: smile')); ov.classList.add('hold5'); const h = hands();
  const LOOK = [2, 1.8, 2.6, 1.2, 1, 3], REST = [1.6, 1.3, 1.5, .8, .7, 1], says = ['It has noticed you.', 'It would like to know what you’re smiling about.', 'Don’t blink. Or blink cheerfully.', 'It’s pretending to look at the tree.', 'It looked back. It thought it had heard something.', 'Almost. Your face is doing very well without you.']; let i = 0, on = 0, t = REST[0] + 1.4, turn = 1, tired = 0, miss = 0, face5 = 0, time = 0;
  await frames(dt => {
    h.read(); time += dt; t -= dt; tired = near5(tired + (h.hold && tired < 1.05 ? dt / 3.7 : -dt / 1.5), 0, 1.1); if (tired >= 1) h.spent = 1; if (tired < .55) h.spent = 0; const smile5 = h.hold && !h.spent; face5 += ((smile5 ? 1 : 0) - face5) * dt * 14;
    if (t < .45 && !on && once5(h, 'w' + i)) Snd.fx('creak'); if (t <= 0) { on = !on; if (on) { t = LOOK[i]; miss = 0; cap(says[i]); } else { i++; t = REST[i] ?? 0; } }
    turn += ((on || t < .35 ? 0 : 1) - turn) * dt * 9;
    if (on) { miss = smile5 ? Math.max(0, miss - dt) : miss + dt; if (miss > .55) { Snd.fx('click'); S.hes++; cap(h.spent ? 'Your face got tired, and it saw. Rest it when you can, and smile again.' : 'It saw you not smiling. Smile again, as if you had been all along.'); on = 0; t = 1.8; } }
    if (tired > .92 && smile5 && !on) cap('It isn’t even looking. Save some.');
    const q = { c: 2 + face5 * 4, k: 2 + face5 * 4, e: 3 }; head2(on ? 'It’s looking!' : i >= 6 ? 'Thank you' : 'It’s looking at something else');
    put2('#cm', G(250, 318, `<g transform="scale(1.75)"><g transform="translate(0 -139) scale(${1 - turn * 1.8} 1) translate(0 139)">${realcam(0, 0, 1, on)}</g></g>`) + (on ? P('M150 74L520 30v210z', '#ff3b30', 'opacity=".12"') : '') + R(500, 20, 210, 210, '#fffaf0', 6) + `<svg x="506" y="26" width="198" height="198" viewBox="-46 -166 92 92">${R(-46, -166, 92, 92, '#a8d8c8') + hero().replace(face(-112, 26), face(-112, 26, q))}</svg>` + G(500, 240, bar5(0, 0, 210, 1 - tired, h.spent ? '#d9322e' : '#4fb286') + T(105, 34, 16, 'cheeks', '#3a2430')) + G(630, 330, '')); return i >= 6;
  });
  h.off(); Snd.fx('ok'); cap('It has no further questions.'); await done2('Put your face away'); closeOv();
};

// ---- the form ----
const sheet5 = (i, name, q, body, dim) => R(-1800, -900, 4400, 2400, dim ? '#15131f' : '#6d4a3a') + G(0, 0, R(66, -10, 628, 344, '#0004', 4, 'transform="translate(5 6)"') + R(66, -10, 628, 344, dim ? '#a9a6bd' : '#fffaf0', 4) + `<text x="88" y="16" font-size="15" fill="#8c7a70">Residents of Building 14</text><text x="672" y="16" font-size="15" fill="#8c7a70" text-anchor="end">Page ${i} of 5</text>` + T(380, 46, 27, name, dim ? '#241f38' : '#3a2430') + q.map((s, j) => T(380, 74 + j * 22, 18, s, dim ? '#3a3454' : '#6b5648')).join('') + body);
async function pick5(i, name, q, opts, c, dim, now = '') {
  page2('', '<g id="fm"></g>', c, ''); ov.classList.add('form5'); if (dim) ov.classList.add('still', 'dark'); const y0 = 74 + q.length * 22 + (now ? 34 : 4), gap = Math.min(46, (324 - y0) / opts.length), h = hands(); let sel = 0, t = 0, dirty = 1, got = -1, tap5 = 0;
  mouse2((x, y, d) => { const k = Math.floor((y - y0) / gap); if (k >= 0 && k < opts.length && x > 80 && x < 680) { if (k !== sel) { sel = k; dirty = 1; } if (d) tap5 = 1; } });
  await frames(dt => { h.read(); t += dt; if (h.dir === 'up' && sel) { sel--; dirty = 1; } if (h.dir === 'down' && sel < opts.length - 1) { sel++; dirty = 1; } if (dirty) { dirty = 0; if (t > .1) Snd.fx('click'); put2('#fm', sheet5(i, name, q, (now ? T(380, y0 - 12, 24, now, dim ? '#4a4668' : '#35507e') : '') + opts.map((o, k) => R(130, y0 + k * gap, 500, gap - 7, k === sel ? (dim ? '#dcd9ea' : '#ffd34d') : dim ? '#918ea8' : '#f1e4d2', 8) + T(380, y0 + k * gap + (gap - 7) / 2 + 7, Math.min(21, 880 / o.length + 6), o, dim ? '#1d1930' : '#3a2430')).join(''), dim)); } if ((h.a || tap5) && t > .45) got = sel; tap5 = 0; return got >= 0; });
  h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx(dim ? 'peel' : 'ok'); return got;
}
// written slowly, with the button held down: it can still be stopped
async function write5(i, name, q, words) {
  page2('', '<g id="fm"></g>', 'Hold to write.', BTN('a', '', 'Hold to write')); ov.classList.add('write5', 'still', 'dark'); const h = hands(); let n = 0, idle5 = 0, tick = 0;
  await frames(dt => { h.read(); if (h.hold) { n = Math.min(words.length, n + dt * 8.5); idle5 = 0; if (Math.floor(n) > tick) { tick = Math.floor(n); if (tick % 3 === 0) Snd.fx('peel'); } } else idle5 += dt; if (idle5 > 2.5 && n > 0) cap('The pencil has stopped. It doesn’t mind waiting.'); else if (h.hold) cap(''); const s = words.slice(0, n | 0); put2('#fm', sheet5(i, name, q, L('M140 200h480', '#6d6987', 2) + T(380, 190, 30, s || ' ', '#2a2f52') + G(380 + s.length * 7.4 + 6, 190, `<g transform="rotate(28)">${R(-4, -84, 9, 74, '#b88a3c', 2) + P('M-4-10h9l-4 11z', '#2a2430')}</g>`), 1)); return n >= words.length; });
  h.off(); await pause2(.8);
}
formLight = async function (form) {
  const pages = [['gran', 'Sun-hee, 302', 'Yes, she’s cheerful. Put that. She’s right behind you.', ['Cheerful', 'Very cheerful', 'Extremely cheerful']], ['jin', 'Comrade Jin, the bakery', 'Jin has nodded. It may have been at a bun.', ['Cheerful', 'Cheerful, with flour', 'Extremely cheerful']], ['ohs', 'The Oh family, 101', 'They’ve always been cheerful. They said so just now, both at once.', ['Cheerful', 'Always cheerful', 'Extremely cheerful']], ['ri', 'Ri, Leader of Building 14', 'Leader Ri is looking at the sky, where there’s nothing to look at.', ['Cheerful', 'Very cheerful', 'Extremely cheerful']]];
  for (const [i, [k, name, c, o]] of pages.entries()) { form[k + '0'] = o[await pick5(i + 1, name, ['This person is (choose one):'], o, c)]; form[k] = 'cheerful'; }
  page2('', '<g id="fm"></g>', 'There’s a wrong answer to this one.', ''); ov.classList.add('form5'); put2('#fm', sheet5(5, 'Min-ho, 502', ASK5, ['He said it was perfect', 'He said it was extremely perfect', 'He said it was the most perf'].map((o, k) => R(130, 128 + k * 48, 500, 40, '#f1e4d2', 8) + T(380, 155 + k * 48, 21, o, '#3a2430')).join('')));
};
const ASK5 = ['It is known that this person said something about', 'the Marshal’s tooth. Write down what was said.'];
formDark = async function (form) {
  const V = ['cheerful', 'true', 'blank'], one = async (i, k, name, was, truth, c) => { const r = await pick5(i, name, ['This person is:'], ['Leave it', `Write: ${truth}`, 'Rub it out'], c, 1, `“${was}”`); if (r === 1) await write5(i, name, ['This person is:'], truth); form[k] = V[r]; };
  await one(1, 'gran', 'Sun-hee, 302', form.gran0 || 'Cheerful', 'She misses somebody', 'The paper is only paper now. There’s enough light from the hill to see your own hand.');
  await one(2, 'jin', 'Comrade Jin, the bakery', form.jin0 || 'Cheerful', 'Counts wrong on purpose, so there’s enough', 'It’s pencil. It comes off.');
  await one(3, 'ohs', 'The Oh family, 101', form.ohs0 || 'Cheerful', 'They have lived here since a Tuesday', 'Shh. The baby’s asleep.');
  await one(4, 'ri', 'Ri, Leader of Building 14', form.ri0 || 'Cheerful', 'Is frightened', 'Leader Ri isn’t looking.');
  const M = [['Write: He said it was perfect', 'He said it was perfect.', 'cheerful'], ['Write down what he said', '“That one’s tired.”', 'told'], ['Write nothing', '', 'blank'], ['Write: It was me. I said it.', 'It was me. I said it.', 'mine']];
  for (;;) {
    const c = await pick5(5, 'Min-ho, 502', ASK5, M.map(m => m[0]), 'There’s nothing in this box yet.', 1); if (M[c][1]) await write5(5, 'Min-ho, 502', ASK5, M[c][1]);
    if (!await pick5(5, 'Min-ho, 502', ASK5, ['Leave it like that', 'Rub it out'], c === 2 ? 'It’s an empty box.' : 'It’s still pencil.', 1, M[c][1] || '(nothing)')) { form.min = M[c][2]; break; }
  }
  closeOv();
};
