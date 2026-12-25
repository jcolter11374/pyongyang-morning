// Act three: the Juche Tower. The class looks up at it, Bora polishes nine of its days from a cradle, sits a while where the
// loudspeaker cannot reach, and screws the last lamps into the torch.
// bag.ninth: 1 if the child from the metro came along. Returns { polished, nest: 1 if the nest was left where it was, loose: 1 if the last lamp was }.
// True of the real one: 170 m, of which 20 are the torch; 25,550 blocks, 70 rows of 365, one for each day Kim Il Sung had lived when he
// turned seventy on April 15, 1982, with the leap days left out (there were seventeen); an elevator; the bronze figures with a
// hammer, a sickle and a writing brush, 30 m; a torch that stays lit when the city does not. The Washington Monument is 169 m.
SetPieces.tower = async kit => {
  if (typeof Stage2D === 'undefined') await new Promise((ok, no) => { const s = document.createElement('script'); const v = document.documentElement.dataset.v; s.src = 'setpieces/act3/stage2d.js' + (v ? '?v=' + v : ''); s.onload = ok; s.onerror = no; document.head.append(s); });
  const { KIDS, clamp, lerp, ease, times, G } = Stage2D, { R, P, L, C, E } = Kit, out = { polished: 0, nest: 0, loose: 0 };
  const g = await Stage2D.open(kit, { who: ['yun', 'min'] }), { x } = g, i = g.in, dan = g.bag.ninth, PI = Math.PI;
  const ROW = 60, TOP = -70 * ROW, half = y => lerp(430, 262, clamp(y / TOP, 0, 1)), yearY = y => -(y - 1912 + .5) * ROW, yearAt = y => clamp(Math.floor(1912 - y / ROW), 1912, 1981), metres = y => clamp(Math.round(-y / (70 * ROW) * 150), 0, 170);
  const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const date = (y, m, d) => [`${d} ${MON[m - 1]} ${y}`, DAY[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]];

  // ---- pictures ----
  const stone = (a, b, w, k) => R(a + 1.5, b + 1.5, w - 3, ROW - 3, ['#efe6da', '#ebe1d3', '#f2eadf', '#e8ddcf'][k % 4], 3) + R(a + 3, b + ROW - 8, w - 6, 4, '#00000009', 2);
  const course = o => R(-450, 0, 900, ROW, '#cfc2b0') + times(9, k => stone(-450 - o + k * 112, 0, 112, k * 7 + (o ? 2 : 0)));
  // The city across the river: the same hotel as in every window of act one, and Building 14 where Bora can find it.
  const block = (a, w, h, c, d) => R(a, 300 - h, w, h, c) + R(a + w - 9, 300 - h, 9, h, d), wins = (a, w, h, c) => times(Math.floor((h - 14) / 17), r => times(Math.floor((w - 14) / 15), k => R(a + 7 + k * 15, 309 - h + r * 17, 8, 9, c)));
  const B = [[-1240, 90, 120], [-1130, 60, 170], [-1050, 110, 90], [-920, 70, 150], [-830, 100, 110], [-700, 60, 190], [-620, 120, 100], [-480, 70, 140], [-390, 90, 95], [-160, 90, 105], [-60, 60, 160], [20, 110, 90], [150, 70, 145], [380, 80, 120], [480, 110, 85], [610, 60, 175], [690, 100, 100], [810, 70, 150], [900, 120, 95], [1040, 60, 165], [1120, 110, 110]];
  const HOME = [250, 105, 128]; // Building 14
  const hotel = G(-265, 300, P('M0-296q15 162 86 296H-86q71-134 86-296z', '#8fb4c6') + P('M0-296q15 162 86 296H17Q8-150 0-296z', '#76a0b5') + times(5, k => L(`M${-14 - k * 12} ${-232 + k * 48}H${14 + k * 12}`, '#ffffff66', 2.4)) + C(0, -294, 3.4, '#fff'), 1);
  const far = R(-1300, 296, 2600, 60, '#a9c0a4') + P('M-1300 250q300-60 700-20t800-10 1100 10v90h-2600z', '#b5cbb0') + hotel + B.map(([a, w, h], k) => block(a, w, h, ['#d9cfc2', '#e6cdb8', '#c9d3cf', '#e3d8c0'][k % 4], '#0000001a') + wins(a, w, h, '#8d9aa0')).join('') + block(...HOME, '#e0c1a0', '#c9a583') + wins(...HOME, '#7f8b92')
    + R(-1300, 330, 2600, 150, '#86b4c4') + times(26, k => L(`M${-1280 + k * 101} ${352 + (k * 37) % 90}h${40 + k % 3 * 22}`, '#ffffff55', 3)) + R(-1300, 324, 2600, 10, '#cdbfa8') + R(-1300, 470, 2600, 500, '#a8bf95') + times(30, k => C(-1290 + k * 90, 486 + (k * 29) % 60, 20 + k % 3 * 7, ['#8fae7f', '#9dbb8b', '#c9a85e'][k % 3]));
  const FIG = (tool, c) => P('M-20 0l4-92q16-12 32 0l4 92z', c) + P('M-26-150q26-14 52 0l-6 64h-40z', c) + L('M22-142L44-214', c, 15) + C(0, -172, 19, c) + tool;
  const statue = R(-150, -26, 300, 30, '#cabda9', 3) + R(-128, -44, 256, 20, '#dcd1bf', 3) + G(-64, -44, FIG(L('M44-214v-34', '#8a6236', 8) + R(28, -266, 34, 20, '#7a5630', 3), '#a5783f')) + G(64, -44, FIG(L('M44-214q-6-44 24-52-14 18-6 36', '#7a5630', 7), '#9c7039')) + G(0, -44, FIG(L('M44-214v-26', '#8a6236', 7) + P('M37-240h14l-7-30z', '#7a5630'), '#b3854a'), 1.08);
  const torch = R(-292, -46, 584, 50, '#fbf6ec', 5) + R(-292, -8, 584, 12, '#d8ccbc', 4) + times(13, k => R(-282 + k * 45, -92, 7, 48, '#c9a24a')) + R(-292, -98, 584, 9, '#c9a24a', 4) + P('M-150-46h300l-28-96h-244z', '#c9a24a') + P('M40-46h110l-28-96H40z', '#ab863a') + R(-170, -162, 340, 26, '#e0b84e', 6)
    + P('M-150-160q-90-190 66-330 8 64 48 88 34-88 10-176 214 150 176 418z', '#e23b2e') + P('M-70-160q-52-110 24-196 14 48 44 60 18-48 6-96 116 100 90 232z', '#f2683f') + P('M-20-160q-22-62 16-104 30 34 44 104z', '#ffc65a') + times(4, k => L(`M${-96 + k * 60} -166q-14-90 ${10 + k * 4}-190`, '#ffffff38', 4));
  const cradle = R(-128, 0, 256, 15, '#a9713f', 4) + R(-128, 11, 256, 6, '#7d5136', 3) + L('M-120 0v-62h240v62', '#7d5136', 6) + L('M-120-32h240', '#7d5136', 4);
  const bucket = E(0, 0, 19, 4, '#0002') + P('M-19-30h38l-5 30h-28z', '#6f93a8') + P('M4-30h15l-5 30H4z', '#5d7f94') + E(0, -30, 19, 6, '#a8d3e0') + L('M-19-31q19-34 38 0', '#4b4f57', 2.6);
  const nest = E(0, 0, 58, 17, '#7b5a38') + times(13, k => L(`M${-58 + k * 9} ${6 - k % 3 * 4}q24-${12 + k % 4 * 5} 46 ${k % 2 * 6}`, ['#9a7447', '#6b4c2d', '#b08a58'][k % 3], 4)), magpie = E(0, -14, 27, 17, '#fff') + P('M-26-16q20-26 46-14l-16 16z', '#23262f') + P('M-20-12l-52 10 6-12z', '#23262f') + C(22, -30, 13, '#23262f') + P('M33-33l16 5-15 4z', '#3a3a3a') + C(26, -33, 2.4, '#fff');
  const plaza = R(-1500, 0, 3000, 700, '#d9cfbd') + times(24, k => P(`M${-1500 + k * 130} 0h62l-44 700h-108z`, '#e4dbcb')) + R(-1500, 0, 3000, 8, '#c2b59f') + R(-505, -34, 1010, 36, '#e3d8c6', 4) + R(-465, -66, 930, 34, '#efe6d8', 4);
  const door = R(-70, -196, 140, 134, '#c9a24a', 5) + R(-58, -184, 116, 122, '#5a4636', 3) + L('M0-184v122', '#c9a24a', 4) + R(-100, -222, 200, 24, '#d9322e', 4);
  await g.load({ c0: [course(0), -450, 0, 900, ROW, 1.3], c1: [course(56), -450, 0, 900, ROW, 1.3], far: [far, -1300, 0, 2600, 760, 1.2], statue: [statue, -170, -330, 340, 336], torch: [torch, -300, -680, 600, 686], cradle: [cradle, -132, -70, 264, 90], bucket: [bucket, -24, -52, 48, 58], nest: [nest, -66, -24, 132, 46], magpie: [magpie, -76, -48, 128, 56], plaza: [plaza, -1500, -70, 3000, 770, 1], door: [door, -104, -226, 208, 168] });

  // ---- the view that all four parts share. dusk: 0 by day, 1 when the lamps are on. ----
  const mixc = (a, b, t) => '#' + [1, 3, 5].map(k => Math.round(lerp(parseInt(a.substr(k, 2), 16), parseInt(b.substr(k, 2), 16), t)).toString(16).padStart(2, '0')).join('');
  const LITWIN = B.flatMap(([a, w, h], b) => { const l = []; for (let r = 0; r < Math.floor((h - 14) / 17); r++) for (let k = 0; k < Math.floor((w - 14) / 15); k++) if ((b * 31 + r * 17 + k * 7) % 11 < 3) l.push([a + 7 + k * 15, 309 - h + r * 17]); return l; });
  const HOMEWIN = times(6, r => times(6, k => `${k},${r}`)).match(/\d,\d/g).slice(0, 24).map(s => s.split(',').map(Number)).map(([k, r]) => [HOME[0] + 7 + k * 15, 309 - HOME[2] + r * 17]);
  const sky = (v, up, dusk, home = 24, px = .9) => {
    const s = x.createLinearGradient(0, v.t, 0, v.b); s.addColorStop(0, mixc('#8ec9e6', '#39365e', dusk)); s.addColorStop(.62, mixc('#d5ecf3', '#c77f6f', dusk)); s.addColorStop(1, mixc('#eef6f2', '#f0b483', dusk)); x.fillStyle = s; x.fillRect(v.l - 5, v.t - 5, v.w + 10, g.cam.h + 10);
    const k = Math.max(1, v.w / 2300), a = g.cam.x * px, b = v.t + g.cam.h * lerp(.5, .66, up) - 300 * k; x.save(); x.translate(a, b); x.scale(k, k); g.put('far', 0, 0); if (dusk > .02) { x.globalAlpha = dusk * .62; g.box(-1300, 0, 2600, 760, '#2d2a4d'); x.globalAlpha = dusk; for (const [p, q] of LITWIN) g.box(p, q, 8, 9, '#ffd98a'); HOMEWIN.forEach(([p, q], n) => { if (n < home) g.box(p, q, 8, 9, '#ffe9a8'); }); x.globalAlpha = 1; } x.restore();
    return (p, q) => [a + p * k, b + q * k, k];
  };
  const shaft = (v, dusk) => {
    for (let r = Math.max(0, Math.floor(-v.b / ROW)); r < 70 && -(r + 1) * ROW < v.b; r++) { const b = -(r + 1) * ROW, w = half(b); if (b + ROW < v.t) break; x.save(); x.beginPath(); x.rect(-w, b, w * 2, ROW + 1); x.clip(); g.put(r % 2 ? 'c1' : 'c0', 0, b); g.box(w * .52, b, w, ROW + 1, '#6b553c1f'); x.restore(); if (r % 5 === 4) g.box(-w - 5, b - 3, w * 2 + 10, 7, '#d8ccbc', 3); }
    if (v.t < TOP + 20) g.put('torch', 0, TOP); if (dusk > .02) { x.globalAlpha = dusk * .3; g.box(-half(v.b), v.t - 5, half(v.b) * 2, Math.min(g.cam.h + 10, -v.t + 5), '#3a2f58'); x.globalAlpha = 1; }
  };
  const flame = (k = 1) => g.glow(0, TOP - 330, 620, '#ff8a4a', .4 * k + Math.sin(g.t * 3) * .02);
  const putDoor = () => { g.put('door', 0, 0); g.text('주체', 0, -209, 18, '#ffd34d'); };
  const crowd = (y, more) => { const l = KIDS.slice(0, dan ? 9 : 8).map((k, j) => [y + (j % 2) * 13, () => g.body(`k${j}_${more && more(j) || 'stand'}`, -430 + j * 58, y + (j % 2) * 13, { at: j * 2 })]); l.sort((a, b) => a[0] - b[0]).forEach(a => a[1]()); };

  // ======== 1. looking up ========
  async function foot() {
    let up = 0, seen = 0, look = false, vel = 0; const marks = [[30, 'Thirty meters. That is as high as the bronze people reach, and they have their arms up.'], [70, 'Seventy meters. In stone, that is 1944.'], [120, 'One hundred and twenty. A bird went past underneath.'], [150, 'One hundred and fifty. The days stop here.']];
    const foot_ = () => Math.max(g.zoom(370, 470, 1700), 900 * g.H / g.W); g.state = { part: 1, get look() { return look; }, get up() { return up; } }; g.goal('Look at the tower');
    g.tip(() => look && !g._capheld ? `${g.S() === 'Mouse' ? 'Move the mouse to the top of the window' : g.S() + ' up'}: look up. Keep going.` : '');
    g.sim = dt => {
      const d = !look ? 0 : i.mouse ? clamp((g.H * .42 - i.py) / (g.H * .3), -1, 1) : -i.y; vel += (d * lerp(620, 1050, ease(up / 1500)) - vel) * Math.min(1, dt * 4); if (look) up = clamp(up + vel * dt, 0, 4560);
      g.cam.h = foot_(); g.cam.x = -50; g.cam.y = -96 - up; const m = clamp(Math.round(up / 4560 * 170), 0, 170); if (look || m) g.side(`${m} m`); if (seen < marks.length && m >= marks[seen][0]) { g.cap(marks[seen++][1]); g.note(520 + seen * 90, 0, .2, .06); } if (m >= 170 && look) look = false;
    };
    g.paint = v => { sky(v, clamp(up / 4200, 0, 1), 0); shaft(v, 0); if (v.t < TOP - 100) flame(.8); if (v.b > -330) { g.put('plaza', 0, 0); putDoor(); g.put('statue', 590, 26); const back = up > 5; crowd(66); g.body('yun', 118, 62, { dir: -1 }); g.body('min', 214, 74, { at: 2 }); g.bora(300, 84, { head: back ? 'b_gasp' : 'b_head' }); } };
    await g.curtain('The Tower of the Juche Idea');
    const spk = 'Welcome to the tallest stone tower in the world! It is one hundred and seventy meters high. The Washington Monument is one meter shorter, and has been informed.';
    await g.say('yun', 'Heads back, everybody. If your hat falls off, that is respect.'); look = true; g.hear('spk', spk); await g.until(() => !look && up > 4500); await g.wait(1.6); g.cap('One hundred and seventy. The torch is never out.'); await g.wait(2);
    await g.fall(); g.sim = () => { g.cam.h = foot_(); g.cam.y = -96; }; up = 0; g.paint = v => { sky(v, 0, 0); shaft(v, 0); g.put('plaza', 0, 0); putDoor(); g.put('statue', 590, 26); crowd(66, j => j === 2 && 'back'); g.body('yun', 118, 62, { dir: -1 }); g.body('min', 214, 74, { at: 2 }); g.bora(300, 84); }; await g.curtain('');
    await g.say('yun', 'There is one stone for every day Great Leader Kim Il Sung had lived when he turned seventy. Twenty-five thousand, five hundred and fifty.');
    await g.say('min', 'That\'s seventy times three hundred and sixty-five.'); await g.say('yun', 'Very good, Min-ho.'); await g.say('min', 'So there\'s seventeen missing. The leap days.');
    await g.say('yun', 'Man is the master of everything and decides everything.', 'That includes February.');
    await g.say('min', 'I\'ve got the table of days. I\'ll read them up to you through the pipe.'); await g.say('yun', 'Nine of them have dust on. Bora has the cloth. The rest of us will have the feeling.');
  }

  // ======== 2. polishing the days ========
  async function polish() {
    const RAD = 31, CW = 20, list = [
      { d: [1912, 4, 15], x: -235, talk: async () => { await g.hear('min', 'That\'s the first one. "On this day the sun rose."', 'It says a big foreign ship went down the same morning.'); await g.hear('yun', 'From respect.'); } },
      { d: [1923, 3, 16], x: 190, talk: async () => { await g.hear('min', '"He set out on foot, a thousand ri, for learning." He was ten.'); await g.hear('kid5', 'I walked from the bridge.'); } },
      { d: [1945, 8, 15], x: -190, soot: 1, talk: async () => { await g.hear('min', '"Liberated the country."'); await g.hear('kid2', 'The whole day?'); await g.hear('yun', 'By lunch.'); } },
      { d: [1953, 10, 5], x: 120, talk: async () => { await g.hear('min', '"Gave guidance at a cement works."'); await g.hear('kid3', 'My grandmother was born on that one! She was born at home. It was raining, she says.'); await g.hear('min', 'It doesn\'t say rain.'); } },
      { d: [1957, 5, 14], x: -120, talk: async () => { await g.hear('min', 'That\'s yours, Bora. The one they gave you. "Gave guidance on turnips."'); await g.hear('kid1', 'It\'s shinier than the others.'); await g.hear('min', 'It\'s the same as the others. It\'s only been done.'); } },
      { d: [1961, 6, 3], x: 130, nest: 1 },
      { d: [1968, 12, 9], x: -130, talk: async () => { await g.hear('min', '"Snow fell, according to plan."'); await g.hear('kid1', 'My grandparents got married on it. There\'s one photograph. He blinked.'); } },
      { d: [1971, 10, 20], x: 95, soot: 1, hush: 1, talk: async () => { await g.say('min', 'This one says "Nothing is reported for this day."'); await g.say('kid6', 'My great-uncle dug the metro. He went down on that one.'); await g.say('kid5', 'When did he come up?'); g.lev('windG', .5, .8); await g.wait(2.2); await g.say('yun', 'Go over it once more, Bora. Nicely.'); } },
      { d: [1982, 4, 15], x: -40, talk: async () => { await g.hear('min', 'That\'s the last one. He was seventy. "On this day the tower was finished."'); await g.hear('kid7', 'Which one is mine?'); await g.hear('min', 'They stop, Byol.'); await g.hear('kid7', 'Then when do I start?'); await g.hear('yun', 'You have started. It just isn\'t on the tower.'); } }
    ].map((p, n) => { // dust, that a cloth really takes off
      const w = p.nest ? 200 : 250, h = p.nest ? 112 : 124, y = Math.max(TOP + 74, Math.min(-146, yearY(p.d[0]))), c = document.createElement('canvas'), q = c.getContext('2d'), k = 1.5; c.width = (w + 40) * k; c.height = (h + 40) * k; q.scale(k, k); q.translate(20, 20); q.filter = 'blur(3px)';
      for (let m = 0; m < 95; m++) { const a = Math.random() * w, b = Math.random() * h, r = 12 + Math.random() * 20; q.fillStyle = (p.soot ? ['#5a4c42', '#6d5b4a', '#4b4039'] : ['#9a8564', '#ab9571', '#8a7757'])[m % 3]; q.globalAlpha = .34; q.beginPath(); q.ellipse(a, b, r * 1.3, r, 0, 0, 7); q.fill(); } q.globalAlpha = 1; if (!p.soot) for (let m = 0; m < 7; m++) { q.fillStyle = '#f7f3ea'; q.beginPath(); q.ellipse(20 + Math.random() * (w - 40), 16 + Math.random() * (h - 40), 7, 5, 0, 0, 7); q.fill(); q.fillRect(20 + Math.random() * (w - 40), 20 + Math.random() * 40, 4, 22); }
      q.filter = 'none'; q.globalCompositeOperation = 'destination-out'; const cells = []; for (let a = CW / 2; a < w; a += CW) for (let b = CW / 2; b < h; b += CW) cells.push({ a, b, on: 1 }); return Object.assign(p, { n, w, h, y, c, q, k, cells, all: cells.length, done: 0, text: date(...p.d) }); });
    const cloth = { x: 40, y: -96, wet: 1, press: 0 }, cr = { x: -40, y: 6, dir: 1 }, trail = [], sparks = []; let on = false, gust = 0, nextGust = 9, gusts = 0, busy = null, shine = [], bird = 1, heard = null, last = null, squeak = 0, sway = 0;
    g.state = { part: 2, cloth, list, get on() { return on; }, get at() { return [cloth.x + sway, cloth.y]; } }; g.goal('Polish the days'); g.cam.y = -150; g.cam.x = 0;
    g.tip(() => !on ? '' : `${g.S() === 'Mouse' ? 'Hold the mouse button and rub. Let go to wet the cloth.' : `${g.S()}: move the cloth.  Hold ${g.A()}: rub.  Let go: wet it again.`}`);
    const find = () => list.filter(p => !p.done).sort((a, b) => Math.abs(a.y - cloth.y) - Math.abs(b.y - cloth.y))[0];
    const finish = async p => { p.done = 1; busy = p; out.polished++; p.cells.length = 0; g.fx('ok'); [523, 659, 784].forEach((f, k) => g.note(f, k * .09, .4, .07)); for (let k = 0; k < 14; k++) sparks.push({ x: p.x + (Math.random() - .5) * p.w, y: p.y + (Math.random() - .5) * p.h, t: Math.random() * .5 }); await g.wait(p.hush ? 1.4 : .8); g.cap('');
      if (p.nest) { await g.say('min', '"Praised the magpies." There\'s a nest on it.'); const a = await g.ask('yun', 'There isn\'t a nest in the plan of the tower.', ['Wash round it.', 'Move it up a year.']); out.nest = a ? 0 : 1; if (a) { p.move = 1e-3; await g.say('min', 'She\'s in 1962 now.'); } else await g.say('min', 'She\'s looking at the cloth. I think she\'s going to say something about the corner.'); } else if (p.hush) await p.talk(); else heard = p.talk();
      busy = null; if (p.n < 8 && find()) g.cap(['The next one is higher up.', 'Up a bit. A few years.', 'Years go past quickly from here.', '', 'The class is very small now, and still in line.', '', '', ''][out.polished - 1] || ''); };
    g.sim = (dt, real) => {
      const need = g.zoom(360, 430, 1500); g.cam.h = need; const v = g.view(); let dx = i.x, dy = i.y, press = i.a; if (!on || busy) dx = dy = 0;
      gust = Math.max(0, gust - dt); if (on && !busy) nextGust -= dt; if (nextGust < 0) { nextGust = 12 + Math.random() * 5; gust = 3.4; g.lev('windG', .55, .5); g.cap(['The wind has come to help. It was asked to.', 'More wind. Its attendance is very good.', 'The wind again. It holds one end, and Bora holds the other.'][gusts++ % 3]); setTimeout(() => g.lev('windG', .12, 1), 3000); }
      sway = Math.sin((3.4 - gust) * 3.7) * 62 * Math.sin(clamp(gust / 3.4, 0, 1) * PI);
      const away = busy ? busy.x > 0 ? -1 : 1 : 0; if (busy) { const e = 1 - Math.exp(-real * 4); cloth.x += (busy.x + away * 104 - cloth.x) * e; cloth.y += (busy.y + 26 - cloth.y) * e; } else if (i.mouse && on && dt) { const tx = i.mx - sway, ty = i.my, d = Math.hypot(tx - cloth.x, ty - cloth.y), s = Math.min(1, 900 * dt / Math.max(1, d)); cloth.x += (tx - cloth.x) * s; cloth.y += (ty - cloth.y) * s; press = i.down; if (!press || Math.abs(ty - g.cam.y) > v.free * .36) { const e = (i.py - g.H * .5) / (g.H * .5); if (Math.abs(e) > .55) cloth.y += Math.sign(e) * (Math.abs(e) - .55) * 1300 * dt; } }
      else { const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; } const s = press ? 330 : 440; cloth.x += dx * s * dt; cloth.y += dy * s * dt; }
      cloth.y = clamp(cloth.y, TOP + 24, -28); const w = half(cloth.y) - 26; cloth.x = clamp(cloth.x, -w, w); const X = cloth.x + sway; press = press && on && !busy;
      cloth.press += ((press ? 1 : 0) - cloth.press) * Math.min(1, dt * 14); const moved = last ? Math.hypot(X - last[0], cloth.y - last[1]) : 0; const from = last || [X, cloth.y]; last = [X, cloth.y];
      if (press) cloth.wet = Math.max(0, cloth.wet - dt * .3); else if (dt) { if (cloth.wet < .45 && !cloth.dunk) { cloth.dunk = 1; g.note(300, 0, .1, .05); g.note(420, .08, .12, .05); } cloth.wet = Math.min(1, cloth.wet + dt * 3.4); if (cloth.wet > .9) cloth.dunk = 0; }
      if (press && moved > .5) { const r = cloth.wet > .02 ? RAD : 12; squeak += moved; if (squeak > 85) { squeak = 0; g.note((cloth.wet > .02 ? 940 : 1650) + Math.random() * 160, 0, .05, .028); } if (cloth.wet > .02) trail.push({ x: X, y: cloth.y, t: 1 });
        for (const p of list) if (!p.done && Math.abs(p.y - cloth.y) < 140) for (let s = 0; s <= 1; s += Math.min(1, 12 / moved)) { const a = lerp(from[0], X, s) - p.x + p.w / 2, b = lerp(from[1], cloth.y, s) - p.y + p.h / 2; p.q.globalAlpha = p.soot ? .3 : .5; p.q.beginPath(); p.q.ellipse(a, b, r * 1.12, r, 0, 0, 7); p.q.fill(); p.cells = p.cells.filter(c => Math.hypot(c.a - a, c.b - b) > r || (c.on -= p.soot ? .22 : .4) > 0); }
        const p = list.find(p => !p.done && p.cells.length <= p.all * .09); if (p) finish(p); }
      trail.forEach(t => t.t -= dt * .8); while (trail.length && (trail[0].t <= 0 || trail.length > 90)) trail.shift(); sparks.forEach(s => s.t += dt); while (sparks.length && sparks[0].t > 1.6) sparks.shift(); list.forEach(p => { if (p.done && p.glow !== 1) p.glow = Math.min(1, (p.glow || 0) + dt * 1.6); if (p.move) p.move = Math.min(1, p.move + real * .9); });
      if (Math.abs(dx) > .3) cr.dir = Math.sign(dx); const side = away ? -away : X > half(cloth.y) - 150 ? 1 : X < -half(cloth.y) + 150 ? -1 : cr.side || 1; cr.side = side; const e = 1 - Math.exp(-(busy ? real : dt) * 6); cr.x += (X - side * 98 - cr.x) * e; cr.y += (Math.min(4, cloth.y + 104) - cr.y) * e;
      g.follow(clamp(cloth.x * .55, -170, 170), busy ? Math.min(-130, busy.y + 20) : Math.min(-130, cloth.y + 18), real, busy ? 3 : 5); g.side(`${busy ? busy.d[0] : yearAt(cloth.y)} &nbsp; ${metres(cloth.y)} m`);
    };
    g.paint = v => {
      const up = clamp(-g.cam.y / 4200, 0, 1), dusk = ease(clamp((up - .45) / .55, 0, 1)) * .8; sky(v, up, dusk); shaft(v, dusk); if (v.t < TOP + 200) flame(dusk);
      if (v.b > -330) { g.put('plaza', 0, 0); putDoor(); g.put('statue', 590, 26); }
      for (const p of list) { if (p.y < v.t - 100 || p.y > v.b + 100) continue; if (p.done) { const a = p.glow; x.globalAlpha = a * .75; g.box(p.x - 56, p.y - 28, 112, 56, '#fffdf6', 3); x.globalAlpha = 1; if (a > .3) { g.text(p.text[0], p.x, p.y - 8, 14.5, '#7a5a34', { a }); g.text(p.text[1], p.x, p.y + 12, 13, '#b04a3a', { a }); } } else x.drawImage(p.c, p.x - p.w / 2 - 20, p.y - p.h / 2 - 20, p.w + 40, p.h + 40);
        if (p.nest) { const m = ease(p.move || 0), hop = Math.sin(m * PI) * 34, b = p.y - 62 - m * ROW * 1.25 - hop; g.put('magpie', p.x + 30, b - 6 + (Math.sin(g.t * 2.2) > .93 ? -5 : 0), { sx: cloth.x > p.x ? 1 : -1 }); g.put('nest', p.x + 30, b); } }
      trail.forEach(t => { x.globalAlpha = t.t * .22; g.oval(t.x, t.y, 30, 26, '#ffffff'); }); x.globalAlpha = 1; sparks.forEach(s => { if (s.t < .5) return; const k = Math.sin((s.t - .5) / 1.1 * PI) * 9; if (k > 0) { g.line([[s.x - k, s.y], [s.x + k, s.y]], '#fff', 2.6); g.line([[s.x, s.y - k], [s.x, s.y + k]], '#fff', 2.6); } });
      if (v.b > -330) { crowd(66); g.body('yun', 118, 62, { dir: -1 }); g.body('min', 214, 74, { at: 2 }); }
      const X = cloth.x + sway, S0 = [cr.x + cr.side * 31, cr.y - 85], ux = X - S0[0], uy = cloth.y - S0[1], ul = Math.hypot(ux, uy) || 1, arm = Math.atan2(-ux * cr.side, uy), tilt = clamp(-sway * .0012, -.09, .09), s = cr.side; x.save(); x.translate(cr.x, cr.y); x.rotate(tilt); g.line([[-120, -62], [-104, v.t - cr.y - 60]], '#7d6a52', 4); g.line([[120, -62], [104, v.t - cr.y - 60]], '#7d6a52', 4); g.put('bucket', -s * 74, 1); g.bora(s * 6, 2, { dir: s, front: true, arms: [cloth.dunk ? .9 : .1, arm], head: 'b_head', walk: 0, shade: false }); g.put('cradle', 0, 0); x.restore();
      const h = Math.min(30, ul * .4); g.line([[S0[0] + ux / ul * h, S0[1] + uy / ul * h], [X, cloth.y]], '#a9713f', 6); g.oval(S0[0] + ux / ul * 40, S0[1] + uy / ul * 40, 7, 7, '#f0c4a4'); x.save(); x.translate(X, cloth.y); x.rotate(Math.sin(X * .05) * .12 * cloth.press); const q = 1 - cloth.press * .1; g.box(-27 * q, -19 * q, 54 * q, 38 * q, '#0002', 9); g.box(-26 * q, -21 * q, 52 * q, 37 * q, mixc('#e9dcc6', '#8fd0dc', cloth.wet), 9); g.box(-20 * q, -15 * q, 40 * q, 7, '#ffffff66', 4); x.restore(); if (cloth.wet > .5 && cloth.press < .3) g.oval(X + 12, cloth.y + 22 + (g.t * 60 % 40), 2.6, 4, '#8fd0dc');
      const p = on && !busy && find(); if (p && (p.y < v.t + 40 || p.y > v.b - 40)) { const u = 1 / v.s * kit.u(), a = v.l + 104 * u + 6, up_ = p.y < v.t + 40, b = up_ ? v.t + 84 * u : v.b - 74 * u; g.box(a - 92 * u, b - 18 * u, 184 * u, 36 * u, '#fff8f4', 18 * u); g.text(`${up_ ? '▲' : '▼'} Dust, ${p.d[0]}`, a, b + 1, 18 * u, '#3a2430'); }
    };
    await g.curtain(''); on = true; g.lev('windG', .08, 1); await g.until(() => list.every(p => p.done) && !busy); await heard; on = false; g.tip(''); g.cap('');
    await g.say('yun', 'Thank you, everybody! That is every day anybody will ask about. Now the little ones will go home by the bridge.', 'Min-ho, take the lamps up to Bora. The elevator is that way. It goes to both floors.');
  }

  // ======== 3. where the loudspeaker does not reach ========
  async function above() {
    let look = 0, far_ = [0, 0], t = 0, told = 0; const things = [[-430, 'The hotel has a hundred and five floors. Nobody has left a light on.'], [300, 'Building 14. The third window is Grandma. She is early with the lamp, or it is late.']]; let next = 2;
    g.state = { part: 3, get seen() { return far_; }, get look() { return look; } }; g.goal(''); g.side(''); kit.box.classList.add('dark'); g.lev('windG', .14, 1.5); g.music(0, 1.5); g.cam.x = 0; g.cam.y = TOP - 84;
    g.sim = (dt, real) => { t += dt; g.cam.h = g.zoom(330, 420, 1100); const d = i.mouse ? clamp((i.px / g.W - .5) * 2.6, -1, 1) : i.x; if (dt && told) look = clamp(look + (Math.abs(d) > .15 ? d : 0) * 260 * dt, -330, 330); g.follow(look, TOP + 24 - g.view().free / 2, real, 3); if (told) { if (look < -210 && !far_[0]) { far_[0] = 1; g.cap(things[0][1]); } if (look > 210 && !far_[1]) { far_[1] = 1; g.cap(things[1][1]); } } };
    g.paint = v => { sky(v, 1, 1, 24, .35); flame(.9); g.bora(-52, TOP - 16, { arms: [.15, -.5], shade: false }); g.body('min', 52, TOP - 16, { at: 1 }); g.box(-900, TOP - 46, 1800, 500, '#8d8195', 4); g.box(-900, TOP - 46, 1800, 10, '#b3a6b4', 4); for (let r = 0; r < 6; r++) g.box(-900, TOP + 14 + r * ROW, 1800, 3, '#776c82');
      for (let k = 0; k <= 32; k++) g.box(-900 + k * 56 - 3, TOP - 88, 6, 50, '#a9883e'); g.box(-900, TOP - 94, 1800, 9, '#c9a24a', 4); };
    await g.curtain(''); await g.wait(1.6); await g.say('min', 'It doesn\'t come up this far. The loudspeaker.', '…You can hear the flag ropes.'); told = 1; g.tip(() => t > 0 && !(far_[0] && far_[1]) ? `${g.S() === 'Mouse' ? 'Move the mouse' : g.S() + ' left and right'}: look round.` : '');
    let w = 0; await g.until(dt => (far_[0] && far_[1] ? (w += dt) > 4.5 : (w += dt * .35) > 9)); g.tip(''); g.cap(''); told = 0; look = 0;
    await g.say('min', 'I looked up the seventeen days. In the table.', 'There\'s nothing. It goes from the twenty-eighth to the first. For all of them.', 'So he wasn\'t anywhere.'); await g.wait(1.5);
    const a = await g.ask('min', 'What do you think everybody did?', ['Stayed in.', 'The same as always.', 'Say nothing.']); if (a < 2) await g.say('min', a ? 'But with nobody giving guidance.' : 'I\'d have stayed in. I\'d have had the whole blanket.'); else await g.wait(1.8);
    await g.say('min', 'There\'s another one in 2028. A Tuesday.', 'I\'m not going to tell anyone. I\'m just going to have it.'); await g.wait(2.4); g.lev('windG', .05, 1.5);
  }

  // ======== 4. the lamps in the torch ========
  async function lamps() {
    const N = 5, at = k => -340 + k * 130, tight = times(N, () => '0').split('').map(Number), TURNS = 3; let cur = 0, on = false, ang = null, spin = 0, cur_x = at(0), tick = 0, end = 0, loose = false, back = 0, full = 0; kit.box.classList.remove('dark'); g.music(1, 1.5);
    const home = () => Math.round(24 - tight.reduce((a, b) => a + (b >= 1 ? 1 : 0), 0) / N * 24); g.state = { part: 4, tight, get cur() { return cur; }, get on() { return on; }, get full() { return full; } }; g.goal('Light the torch'); g.cam.x = -180;
    const HELP = () => g.S() === 'Mouse' ? 'Hold on the right of the lamp to screw it in, on the left to loosen it.' : `${g.S()} right: screw it in.  Left: loosen it.`; g.tip(() => !on ? '' : full ? `${g.S() === 'Mouse' ? 'Click Bora' : g.A()}: leave it like that.` : HELP());
    g.sim = dt => {
      g.cam.h = Math.max(g.zoom(340, 430, 1500), 860 * g.H / g.W); g.follow(lerp(-180, 0, cur / (N - 1)), null, dt, 2); g.cam.y = 156 - g.view().free / 2; cur_x += (at(cur) - cur_x) * Math.min(1, dt * 5); let d = 0;
      if (on) { if (i.mouse) { const a = i.mx - at(cur); if (i.down && Math.abs(a) < 150 && !(full && Math.abs(i.mx - bx()) < 46 && i.my > -20)) d = Math.sign(a); } else { d = Math.abs(i.x) > .35 ? i.x : 0; const m = Math.hypot(i.x, i.y); if (m > .6 && !kit.pad.keys) { const n = Math.atan2(i.y, i.x); if (ang !== null) { let q = n - ang; if (q > PI) q -= 2 * PI; if (q < -PI) q += 2 * PI; if (Math.abs(q) < 1.6) d += q / Math.max(dt, .008) / 5; } ang = n; } else ang = null; } }
      const was = tight[cur], now = clamp(was + d * dt * .52, 0, 1); tight[cur] = now; spin += (now - was) * TURNS * 2 * PI; tick += Math.abs(now - was); if (tick > .055) { tick = 0; g.note(1300 + now * 700, 0, .03, .035); }
      if (now >= 1 && was < 1) { g.fx('ok'); g.note(392 * 2 ** (cur / 6), 0, .7, .09); if (cur < N - 1) { cur++; g.cap(['The torch is a little warmer. Five windows across the river have finished for the day.', 'Two. The river has turned orange, in agreement.', 'Three. Building 14 is going to bed early. It is good for them.', 'Four. You could read by it, if you were a river.'][cur - 1]); } else { full = 1; loose = false; g.cap('Five. The torch is at full strength. Building 14 is contributing.'); } }
      if (full && was >= 1 && now < 1) { g.note(330, 0, .3, .07); } if (full && now < .72 && !loose) { loose = true; back++; g.cap('Across the river, somebody in Building 14 found the other sock.'); }
      if (full && now < .62) tight[cur] = .62; if (full && !end && (i.aNew && !i.mouse || i.click && Math.abs(i.mx - bx()) < 60 && i.my > -40)) end = 1;
    };
    const bx = () => cur_x - 62; let seenGlow = 0;
    g.paint = v => {
      const n = tight.filter(k => k >= 1).length + tight[cur] % 1 * .3; seenGlow += (n / N - seenGlow) * .06; const at_ = sky(v, 1, 1, home(), 1); const [hx, hy, k] = at_(HOME[0] + HOME[1] / 2, 300 - HOME[2]); g.text('14', hx, hy - 14 * k, 24 * k, '#fff3dc');
      x.globalAlpha = .2 + seenGlow * .16; g.box(v.l - 5, v.t - 5, v.w + 10, g.cam.h + 10, '#e2482e'); x.globalAlpha = 1; for (let a = -900; a <= 900; a += 300) g.line([[a * 1.05, v.b + 10], [a, 0], [a * .86, v.t - 10]], '#8a2f25', 9); g.line([[v.l - 5, v.t + g.cam.h * .24], [v.r + 5, v.t + g.cam.h * .24]], '#8a2f25', 6);
      g.box(v.l - 5, 128, v.w + 10, 600, '#8a6a34'); g.box(v.l - 5, 128, v.w + 10, 9, '#e0b84e'); for (let a = -1000; a < 1000; a += 90) g.box(a, 146, 4, 500, '#77592a');
      for (let j = 0; j < N; j++) { const a = at(j), t = tight[j], lit = t >= 1, y = -26 - (1 - t) * 16, there = j <= cur; g.box(a - 8, 34, 16, 96, '#c9a24a'); g.box(a - 30, 118, 60, 12, '#c9a24a', 4); g.box(a - 21, 8, 42, 32, '#5a4636', 5); if (lit) g.glow(a, y - 26, 190, '#ffd27a', .8); if (!there) continue;
        x.save(); x.translate(a, y); if (j === cur) x.rotate(Math.sin(spin) * .05); g.box(-13, 14, 26, 26, '#b9b4ad', 3); for (let r = 0; r < 3; r++) g.line([[-13, 20 + r * 7 + Math.sin(spin) * 2], [13, 17 + r * 7 + Math.sin(spin) * 2]], '#8d8780', 2.4); g.oval(0, -22, 34, 40, lit ? '#fff0b8' : t > .9 ? '#ffe2a0' : '#e9e2d8'); g.oval(-11, -34, 7, 11, '#ffffffb0'); g.line([[-8, 10], [-6, -14], [0, -6], [6, -14], [8, 10]], lit ? '#ff9a2e' : '#a59a8c', 2.6); x.restore(); }
      const b = tight[cur], tw = Math.sin(spin * 1.5) * .22; g.body('min', cur_x - 176, 126, { at: 1 }); if (cur < N - 1) for (let k = 0; k < N - 1 - cur; k++) g.oval(cur_x - 150 + k * 9, 72 - k % 2 * 8, 10, 12, '#f3ecdf'); if (dan) g.body('k8_read', cur_x - 262, 126, { at: 3 });
      g.bora(bx(), 124, { dir: 1, front: true, arms: [.12, -2.15 + tw] }); if (on && !end) { const r = 58, y = -48, s = i.mouse ? Math.sign(i.mx - at(cur)) : 0; for (const q of [-1, 1]) { if (q < 0 && !b) continue; const a = at(cur) + q * r, on_ = full ? q < 0 : q > 0; x.globalAlpha = on_ ? .95 : .45; g.text(q > 0 ? '↻' : '↺', a, y, 40, '#fff8f4', { line: '#8a2f25', w: 7 }); } x.globalAlpha = 1; if (full) g.near(bx(), 124 - 190, 'Leave it'); }
      if (seenGlow > .02) { x.globalAlpha = seenGlow * .12; g.box(v.l - 5, v.t - 5, v.w + 10, g.cam.h + 10, '#ffb04a'); x.globalAlpha = 1; }
    };
    await g.curtain('Inside the torch'); g.hear('min', 'There\'s five gone out. I\'ve got five.', 'It isn\'t supposed to be able to go out, so they\'re just called tired.'); if (dan) g.hear('kid8', 'It\'s the best light I\'ve ever done a fraction in.'); on = true; await g.until(() => full); await g.wait(1.5);
    await g.say('min', 'That\'s our building.', 'It was.'); await g.until(() => end); on = false; g.tip(''); g.cap(''); out.loose = tight[N - 1] < 1 ? 1 : 0;
    if (out.loose) await g.say('min', 'That one\'s only tired, then.', '…Leave it. I\'ll say I counted five.'); else await g.say('min', 'You can see it from everywhere. You could see it from our kitchen, if you knew where the kitchen was.');
    await g.say('spk', out.loose ? 'The torch of Juche is burning at full strength! Any window that appears to be lit is a reflection.' : 'The torch of Juche is burning at full strength! Building 14 is thanked for its warmth.');
  }
  const from = g.bag.from || 1; for (const [n, f] of [foot, polish, above, lamps].entries()) if (n + 1 >= from) { await f(); if (n < 3) await g.fall(); } await g.end(); g.lev('windG', 0, .4); g.music(1, .5); return out;
};
