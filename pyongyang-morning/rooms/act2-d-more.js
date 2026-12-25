// Two more things to play before he comes: hair in accordance with the socialist lifestyle, and saving what matters from a fire.

// ---- hair ----
// Every head has a line, and every hair has to stop between it and the scalp. The clippers go round the head, and in and out.
async function hairTask() {
  const HEADS = [
    { id: 'oh', name: 'Mr. Oh', line: 34, skin: '#f0c7a2', c: '#33262a', len: i => 46 + (i * 37) % 30, first: 'Five centimeters is socialist. Anything longer is eating the food that was meant for the brain.', end: 'Leader Ri: “It isn’t so that you’ll look like him. Nobody may look like him. It’s so that you’ll look like each other.”' },
    { id: 'jin', name: 'Comrade Jin', line: 48, skin: '#e3b18d', c: '#8d8788', len: i => i % 5 === 2 ? 74 + i % 3 * 9 : 5, few: 1, first: 'Over fifty, a man may have seven centimeters, to go over the top. Jin has six hairs, and all of them have applied.', end: 'All six, within the limit. “I’d have liked to be asked,” says Jin.' },
    { id: 'min', name: 'Min-ho', line: 34, skin: '#f5cfb1', c: '#2d2028', len: i => 42 + (i * 53) % 26, tuft: 1, first: 'Min-ho has a piece that stands up. Leader Ri would like it to sit down, or to stand for something.', end: 'It has stayed down for a whole second. Leader Ri has written “stays down”.' }
  ];
  let short = 0;
  for (const o of HEADS) {
    page2(o.name, R(-1800, -900, 4400, 2400, '#a9d2cf') + [...Array(30)].map((_, i) => L(`M${-700 + i * 76}-900V252M-1800 ${-780 + i * 76}H2600`, '#fff', 2, 'opacity=".3"')).join('') + R(-1800, 252, 4400, 1300, '#8d7a6a') + R(-1800, 252, 4400, 8, '#0002') + G(622, 128, R(-74, -92, 148, 118, '#fffaf0', 5) + T(0, -64, 15, 'Approved', '#d9322e') + [0, 1, 2, 3, 4, 5].map(i => G(-46 + i % 3 * 46, -26 + (i / 3 | 0) * 42, C(0, 0, 13, '#f0c7a2') + P('M-14-2q0-15 14-15t14 15q-14-7-28 0z', '#33262a'))).join('')) + '<g id="hd"></g>', o.first, BTN('left', '◀', 'Round') + BTN('down', '▼', 'Closer') + BTN('up', '▲', 'Away') + BTN('right', '▶', 'Round'));
    ov.classList.add('own', 'hair'); const h = hands(), N = 29, H0 = 82, cx = 330, cy = 176, hair = [...Array(N)].map((_, i) => ({ a: (-200 + i * 220 / (N - 1)) * Math.PI / 180, l: o.few && i % 5 !== 2 ? 0 : o.len(i), v: 0 })), bits = []; let ang = -Math.PI * 1.1, rad = 86, t = 0, ok = 0, up = 0, hum = 0, mxy = null, spring = 0;
    mouse2((x, y) => { mxy = [x, y]; }); const tuft = o.tuft ? hair[14] : null; if (tuft) tuft.l = 78;
    await frames(dt => {
      h.read(); t += dt; if (h.x || h.y) { mxy = null; ang += h.x * 1.55 * dt; rad += -h.y * 62 * dt; } else if (mxy) { let a = Math.atan2(mxy[1] - cy, mxy[0] - cx); if (a > Math.PI * .3) a -= Math.PI * 2; ang += Math.max(-2.4 * dt, Math.min(2.4 * dt, a - ang)); const r = Math.hypot(mxy[0] - cx, mxy[1] - cy) - H0; rad += Math.max(-90 * dt, Math.min(90 * dt, r - rad)); }
      ang = Math.max(-Math.PI * 1.13, Math.min(Math.PI * .13, ang)); rad = Math.max(6, Math.min(96, rad)); let cut = 0; const nod = o.id === 'oh' && t > 4 ? 15 * Math.sin(t * 2.4) * Math.max(0, Math.sin(t * .8)) : 0; if (nod > 9 && !h.nod) { h.nod = 1; cap('Mr. Oh agrees with the loudspeaker, so he nods. Mind the clippers while he’s agreeing.'); }
      hair.forEach(q => { if (q.l && Math.abs(q.a - ang) < .085 && q.l > rad - nod * Math.sin(ang)) { const rad5 = Math.max(4, rad - nod * Math.sin(ang)); if (q.l - rad5 > .6) cut = 1; if (bits.length < 60 && q.l - rad5 > 2) bits.push({ x: cx + Math.cos(q.a) * (H0 + q.l), y: cy + Math.sin(q.a) * (H0 + q.l), v: 0, s: Math.random() * 90 - 45, l: Math.min(18, q.l - rad5) }); q.l = rad5; if (q.l < 15 && !q.s) { q.s = 1; short++; if (!h.sh) { h.sh = 1; cap('That bit’s rather short. Short is a style, and styles are Western. Leader Ri has colored it in.'); } } } });
      hum -= dt; if (cut && hum < 0) { hum = .09; Snd.clap(.05); }
      if (tuft && tuft.l <= o.line && spring < 2 && !up) up = t; if (up && t - up > 1.1) { up = 0; spring++; tuft.l = 66; Snd.fx('peel'); cap(spring === 1 ? 'It has got up again. It isn’t political. It’s just hair.' : 'Again! It must have a very good diet.'); }
      for (const b of bits) { b.v += 420 * dt; b.y += b.v * dt; b.x += b.s * dt; } while (bits.length && bits[0].y > 330) bits.shift();
      const left = hair.filter(q => q.l > o.line + 1).length; head2(left ? `${o.name}: ${left} too long` : `${o.name}, according to the lifestyle`); ok = left || up ? 0 : ok + dt; if (t > 14 && left && !h.t1) { h.t1 = 1; cap('The dotted line is the limit. Bring the clippers in to the line, and go once round.'); }
      const tip = [cx + Math.cos(ang) * (H0 + rad), cy + Math.sin(ang) * (H0 + rad)], deg = ang * 180 / Math.PI, arc = r => { const p = a => `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`; return `M${p(-Math.PI * 1.11)}A${r} ${r} 0 1 1 ${p(Math.PI * .11)}`; };
      put2('#hd', P(`M${cx - 128} 420q0-150 128-150t128 150z`, '#fffaf0') + `<g transform="translate(0 ${nod.toFixed(1)})">` + R(cx - 24, 236, 48, 44, o.skin) + hair.filter(q => q.l).map(q => L(`M${(cx + Math.cos(q.a) * 60).toFixed(1)} ${(cy + Math.sin(q.a) * 60).toFixed(1)}L${(cx + Math.cos(q.a) * (H0 + q.l)).toFixed(1)} ${(cy + Math.sin(q.a) * (H0 + q.l)).toFixed(1)}`, q.s ? '#5b4a50' : o.c, o.few ? 5 : 19, 'stroke-linecap="round"')).join('') + C(cx, cy, H0 - 2, o.skin) + (o.few ? '' : P(`M${cx - 81} ${cy - 6}q8-78 81-78t81 78q-26-30-81-30t-81 30z`, o.c)) + C(cx - 82, cy + 14, 13, o.skin) + C(cx + 82, cy + 14, 13, o.skin) + E(cx - 28, cy + 6, 6, 9, '#33222b') + E(cx + 28, cy + 6, 6, 9, '#33222b') + (o.id === 'oh' ? C(cx - 28, cy + 6, 21, 'none', 'stroke="#33262a" stroke-width="4"') + C(cx + 28, cy + 6, 21, 'none', 'stroke="#33262a" stroke-width="4"') + L(`M${cx - 7} ${cy + 6}h14`, '#33262a', 4) : '') + E(cx - 48, cy + 32, 13, 8, '#ef9a86', 'opacity=".5"') + E(cx + 48, cy + 32, 13, 8, '#ef9a86', 'opacity=".5"') + L(`M${cx - 20} ${cy + 40}q20 ${ok ? 16 : 4} 40 0`, '#8c3a3a', 5)
        + L(arc(H0 + o.line), '#d9322e', 4, 'stroke-dasharray="3 11" stroke-linecap="round"') + '</g>' + bits.map(b => L(`M${b.x} ${b.y}l${b.l * .5} ${b.l * .7}`, o.c, 4)).join('') + `<g transform="translate(${tip[0]} ${tip[1]}) rotate(${deg})">${P('M0-19h12v38H0z', '#c9c9d1') + [-14, -7, 0, 7, 14].map(q => L(`M0 ${q}h-7`, '#8d8797', 3)).join('') + R(12, -15, 74, 30, '#3f6d6a', 9) + R(28, -6, 34, 12, '#e8d38c', 4)}</g>`);
      return ok > .7;
    });
    h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok'); cap(o.end); await done2(o.id === 'min' ? 'Nobody looks Western' : 'Next head, please'); closeOv();
  }
  return short;
}

// ---- the drill ----
// Three portraits, held above everything, along a landing and down the stairs. Whatever isn't a portrait can be on fire.
async function drillTask() {
  const LONG = 1980, FOLK = [[330, 'gran', '“I’ll bring myself,” says Grandma. “Don’t you worry about me. Is he straight?”'], [640, 'mrs', '“Is there anybody for the baby?” “There’s a list,” says Leader Ri. “She’s on the back.”'], [980, 'oh', '“I’ve got the chair!” says Mr. Oh. “Nobody wants the chair,” says Leader Ri. He puts it back in the fire.'], [1320, 'nabi', 'Nabi is saving herself. She has always been a formalist.'], [1660, 'ri', '“Higher!” says Leader Ri. “Imagine that it’s real! No, don’t imagine that. Just higher.”']];
  const step = x => x < 760 ? 0 : x < 1000 ? (x - 760) * .42 : x < 1400 ? 101 : x < 1640 ? 101 + (x - 1400) * .42 : 202;
  page2('Save what matters', '<g id="dl"></g>', 'This is a drill. The building is on fire, in a practice way. First the portraits. Whichever way they lean, step under them.', BTN('left', '◀', 'Step left') + BTN('right', '▶', 'Step right'));
  ov.classList.add('own', 'drill'); const h = hands(); let x = 90, v = 0, a = .05, w = 0, t = 0, falls = 0, hold = 0, cam = 0, face = 1, best = 0, up = 0, mx = 0; const said = {};
  const ptr = e => { const m = q2('.scene svg').getScreenCTM(); mx = Math.max(-1, Math.min(1, ((e.clientX - m.e) / m.a - 380) / 150)); }; ov.onpointerdown = e => { if (!e.target.closest('.moves')) ptr(e); }; ov.onpointermove = e => { if (e.buttons && !e.target.closest('.moves')) ptr(e); }; const rel = () => mx = 0; addEventListener('pointerup', rel);
  const flame = (fx, fy, k, i) => G(fx, fy, `<g transform="scale(${k} ${(k * (1 + Math.sin(t * 7 + i * 2) * .09)).toFixed(3)})">${P('M-34 0q-14-38 12-66 4 16 14 18-4-34 14-52 8 34 24 48 16 24 4 52z', '#ff8a3d') + P('M-16 0q-6-22 8-36 8 10 12 8 12 14 6 28z', '#ffd34d') + smile(-2, -14, .7) + R(-2, 0, 5, 20, '#a87a38')}</g>`);
  await frames(dt => {
    h.read(); t += dt; const go5 = h.x || mx; if (hold > 0) { hold -= dt; a += (0 - a) * Math.min(1, dt * 7); w = 0; v = 0; }
    else {
      v += (44 + go5 * 74 - v) * Math.min(1, dt * 7); const st = (x > 760 && x < 1000 || x > 1400 && x < 1640) && Math.abs(v) > 14 ? Math.sin(x * .16) * .5 : 0; w += (2.5 * a - 1.15 * go5 + st * .7 + Math.sin(t * 1.1) * .16) * dt; w *= 1 - .25 * dt; a += w * dt; x = Math.max(60, x + v * dt); if (Math.abs(v) > 8) face = v > 0 ? 1 : -1; best = Math.max(best, x);
      if (Math.abs(a) > .82) { falls++; hold = 1.7; Snd.fx('ri'); a = Math.sign(a) * .82; x = Math.max(60, x - 40); cap(['Caught, by the corner. The floor will have to be criticized.', 'The Dear Leader leaned on the Great Leader. It has been put down as affection.', 'Caught! Nobody saw. Everybody saw. Nobody will say.'][(falls - 1) % 3]); }
    }
    for (const f of FOLK) if (!said[f[1]] && x > f[0] - 90 && hold <= 0) { said[f[1]] = 1; cap(f[2]); }
    cam += (x - 330 - cam) * Math.min(1, dt * 6); const cy = step(x), dy = y => y - cy * .999, FL = 292; head2(`The portraits: ${Math.max(0, Math.round((LONG - x) / 40))} m to safety`);
    const wallB = [...Array(18)].map((_, i) => { const wx = i * 170 - 260; return R(wx + 40, step(wx + 80) + 92, 74, 130, i % 3 ? '#94623f' : '#3f6d6a', 3) + C(wx + 102, step(wx + 80) + 160, 4, '#e8c867'); }).join('');
    const pts = []; for (let q = -900; q <= LONG + 1100; q += 20) pts.push(`${q} ${(step(Math.round(q / 40) * 40) + FL - 52).toFixed(1)}`);
    const stairs = `M-900 1400L${pts.join('L')}V1400z`;
    const fr = Leaders.ids.map((id, i) => R(-37, -96 - i * 98, 74, 94, '#8a5a24', 3) + R(-33, -92 - i * 98, 66, 86, '#dba83c', 2) + Leaders.svg(id, 58, 78, -29, -88 - i * 98)).join('');
    put2('#dl', R(-1800, -900, 4400, 2400, '#e7c7a4') + `<g transform="translate(${-cam} ${26 - cy})">${wallB + P(stairs, '#a9968c') + L(`M-900 ${FL - 52}L${pts.join('L')}`, '#fff', 4, 'opacity=".5"') + [180, 520, 860, 1180, 1520, 1800].map((q, i) => flame(q, step(q) + 236, 1.05, i)).join('') + G(LONG + 70, step(LONG) + 240, R(-60, -200, 130, 200, '#bfe3ee', 4) + T(5, -170, 20, 'Safety', '#d9322e'))
      + FOLK.map(f => G(f[0] + 34, step(f[0]) + 246, `<g transform="scale(${f[1] === 'nabi' ? 1.1 : .98})">${Who[f[1]]()}</g>`)).join('')}</g>` + G(x - cam, 288, `<g transform="scale(${face} 1)">${hero()}</g>` + L(`M-16-70L${-12 + a * 10}-${116}M18-70L${14 + a * 10}-${116}`, '#fffaf0', 11) + `<g transform="translate(0 -114) rotate(${(a * 57.3).toFixed(2)}) scale(.47)">${R(-52, -4, 104, 9, '#6d4a2e', 3) + fr}</g>`));
    return x >= LONG;
  });
  h.off(); removeEventListener('pointerup', rel); ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok'); head2('Everybody is safe'); cap(falls ? `All three of them, with ${falls === 1 ? 'one small lean' : falls + ' small leans'}. The residents may come down now, if they’d like to.` : 'All three of them, and never a tilt. The residents may come down now, if they’d like to.'); await done2('What a relief'); closeOv(); return falls;
}

// ---- where they go in the day ----
const out2 = D2.out; D2.out = async function () {
  if (S.p === 2 && !S.f.drill) {
    Snd.fx('spk'); await say('spk', 'This is a drill, happy residents! If there is ever a fire, the US imperialists will have started it. Please save what is most precious to you. It has been chosen for you.');
    await ask('mrs', 'What do we take? We’ve only just… we’ve always known what to take.', ['The portraits!', 'Whatever’s highest on the wall!', 'Follow me!'], 'I had my hand on the baby. I expect that comes after.');
    S.f.leans = await drillTask(); S.f.drill = 1; warm(40); render(1); await say('oh', 'We were very quick. I’ve timed it. If it had been real, there’d have been nothing left but them.'); save();
  }
  return out2();
};
const practice2 = X2.practice; X2.practice = async () => {
  if (!S.f.hair) {
    S.p = 8; S.next = 'practice'; S.scene = 'yard'; S.bx = 830; save(); render(1);
    await say('ri', 'First, hair. It’s been on the television. “Let us trim our hair in accordance with the socialist lifestyle.” Here are the clippers.');
    S.f.short = await hairTask(); S.f.hair = 1; warm(40); save(); render(1); await say('gran', 'They used to do that with a bowl. You got to eat out of it afterwards.');
  }
  return practice2();
};

// ---- behind the paper wall: the string that Uncle Pak gave Min-ho ----
// A string game for two. Pinch where the string crosses, first on one side and then on the other, and he talks while it changes.
// Q: [question, [answers]]. Before each new one, the two crossings are two things to ask.
async function stringTask(Q) {
  // every figure crosses at the same two places, so that there's always something to pinch
  const q0 = .385, fig = (e, a, b) => [[-1, -e], [-q0, 0], a, [q0, 0], [1, -e], [1, e], [q0, 0], b, [-q0, 0], [-1, e]], SH = [fig(1, [0, .9], [0, -.9]), fig(1, [0, .3], [0, -.3]), fig(.3, [0, 1], [0, -1]), fig(1, [.2, -.9], [-.2, .9]), fig(.6, [0, -.6], [0, .6])];
  page2('', R(-1800, -900, 4400, 2400, '#211d35') + [...Array(12)].map((_, i) => R(-300 + i * 120, -60, 7, 330, '#39324c') + L(`M${-300 + i * 120} 20l116 90`, '#332d46', 5)).join('') + R(-1800, 268, 4400, 1300, '#2c2740') + '<g id="sg"></g>', 'Min-ho’s got a string, for playing with while you talk. Pinch it where it crosses.', BTN('left', '◀', 'Pinch left') + BTN('right', '▶', 'Pinch right'), '0 20 760 310');
  ov.classList.add('own', 'still', 'dark', 'string2'); const h = hands(), rest = Q.slice(), ask2 = () => { const [a, b] = rest; cap(b ? `◀ “${a[0]}”   ▶ “${b[0]}”` : `“${a[0]}”`); };
  let tell = null, want = 0, at = SH[0].map(p => p.slice()), k = 0, t = 0, end = 0, tap = 0, pin = [0, 0], open = 0; mouse2((x, y, dn) => { if (dn) tap = x < 380 ? -1 : 1; });
  await frames(dt => {
    h.read(); t += dt; const d = h.dir === 'left' ? -1 : h.dir === 'right' ? 1 : tap; tap = 0; pin = pin.map(p => Math.max(0, p - dt * 3));
    if (!tell && t > 2.4 && !open && !end) { open = 1; ask2(); }
    if (d && open && !tell) { const i = d > 0 && rest[1] ? 1 : 0, [, A] = rest.splice(i, 1)[0]; tell = telling(A.map(s => ['Min-ho', s])); open = 0; want = d; }
    if (tell) { tell.tick(dt); if (d && d === want && tell.pull()) { pin[d > 0 ? 1 : 0] = 1; want = -want; k++; Snd.note([330, 392, 294, 440][k % 4], Snd.now(), .09, .03, 'sine'); if (tell.over) { tell = null; if (rest.length) { open = 1; ask2(); } else { end = .01; Snd.fx('ok'); } } } }
    if (end) end += dt; const to = SH[(k >> 1) % SH.length], hot = open || tell && tell.ready(); at.forEach((p, i) => { p[0] += (to[i][0] - p[0]) * Math.min(1, dt * 6); p[1] += (to[i][1] - p[1]) * Math.min(1, dt * 6); });
    q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', !!hot && (open ? b.dataset.m === 'left' || rest.length > 1 : b.dataset.m === (want < 0 ? 'left' : 'right'))));
    const X = p => 380 + p[0] * 104, Y = p => 150 + p[1] * 40, spot = q => { const on = open ? q < 0 || rest.length > 1 : tell && tell.ready() && want === q; return on ? C(380 + q * 40, 150, 15, 'none', `stroke="#ffd34d" stroke-width="4" opacity="${.5 + .5 * Math.abs(Math.sin(t * 4))}"`) : ''; }, talk = tell && !tell.ready();
    put2('#sg', R(96, 246, 568, 18, '#5a4636', 5) + R(120, 262, 14, 48, '#463629') + R(628, 262, 14, 48, '#463629') + T(600, 260, 15, 'ㅂ', '#8a705a')
      + G(196, 318, `<g transform="scale(1.16)">${hero()}</g>`) + G(566, 318 - (talk ? Math.abs(Math.sin(t * 9)) * 1.5 : 0), `<g transform="scale(1.16)">${(Who.min || Who.minho)()}</g>`)
      + [[-1, '#f4efe6', 226], [1, '#4a7fb0', 536]].map(([q, c, sx]) => [-1, 1].map(v => L(`M${sx} ${226 + v * 5}L${380 + q * 118} ${150 + v * 34}`, c, 12) + C(380 + q * 112, 150 + v * 36, 8, '#f0c4a4')).join('')).join('')
      + `<path d="M${at.map(p => `${X(p).toFixed(1)} ${Y(p).toFixed(1)}`).join('L')}z" fill="none" stroke="#e9dfc8" stroke-width="4" stroke-linejoin="round"/>` + spot(-1) + spot(1) + pin.map((p, i) => p > 0 ? C(380 + (i ? 1 : -1) * 40, 150, 8 + p * 5, '#f0c4a4') : '').join(''));
    return end > 1.2;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv(); S.f.string = 1;
}

// ---- along the windows of Abundance Avenue ----
const windowWalk = lines => strollTask({ cls: 'window2', head: 'Look at all that', done: 'You are quite full', start: 'Walk along the windows with Min-ho. Stop at each one and admire it, until you feel you have eaten.', key: 'Admire it', dip: 0, first: 430, every: 380, lines,
  wall: cam => R(-1800, -900, 4400, 2400, '#f3dcc8') + R(-1800, -900, 4400, 916, '#e9c9ae') + [...Array(8)].map((_, i) => R(-140 + i * 140 - cam % 140, 16, 5, 220, '#e2c3a6')).join('') + R(-1800, 236, 4400, 1300, '#c9c0b4') + R(-1800, 236, 4400, 8, '#0002'),
  stop: (i, ok, t) => R(-120, 28, 240, 26, '#d9322e', 5) + [0, 1, 2, 3, 4, 5].map(k => P(`M${-120 + k * 40} 54h40q0 16-20 16t-20-16z`, k % 2 ? '#fff3e4' : '#d9322e')).join('') + R(-108, 72, 216, 132, '#8a5c3b', 6) + R(-100, 80, 200, 116, '#dff0f2', 3)
    + [[0, 1, 2].map(k => bunArt(-60 + k * 60, 176, .62)).join('') + [0, 1].map(k => bunArt(-30 + k * 60, 144, .62)).join(''), [0, 1, 2].map(k => P(`M${-88 + k * 64} 184q24-30 48 0l12-10v24l-12-10q-24 24-48-4z`, '#9fb9c4') + C(-78 + k * 64, 182, 3, '#3a2430')).join('') + R(-94, 190, 188, 6, '#fff'), [0, 1, 2, 3].map(k => C(-66 + k * 44, 174, 19, ['#e2483a', '#f0a13a'][k % 2]) + P(`M${-68 + k * 44} 156q8-12 14-6-4 8-14 6z`, '#4f8f52')).join('') + [0, 1, 2].map(k => C(-44 + k * 44, 142, 19, ['#f0a13a', '#e2483a'][k % 2])).join('')][i % 3]
    + P('M-88 84h34l-46 60v-48z', '#fff', 'opacity=".6"') + (ok ? '' : L(`M0 ${16 + Math.sin(t * 5) * 3}v-14M-9 ${8 + Math.sin(t * 5) * 3}l9 10 9-10`, '#d9322e', 6)),
  who: () => Who.min(), me: a => hero() + (a ? [0, 1].map(k => P(`M${-34 + k * 62} ${-150 - a * 26 - k * 10}c-9-13-23 0 0 14 23-14 9-27 0-14z`, '#ff6f91')).join('') : '') });

// ---- six real buns, counted into the box ----
async function countTask() {
  const N = ['One.', 'Two.', 'Three.', 'Four.', '', 'Six.'], bun = (x, y, s = 1) => bunArt(x, y, s), X = i => 212 + i * 46;
  page2('Official buns', bakeWall(150) + R(-1800, 150, 4400, 1200, '#b98a5c') + R(-1800, 150, 4400, 8, '#a37748') + '<g id="cb"></g>', 'Comrade Jin: “I’ll count them into the box, so it’s official.”', BTN('a', '', 'Put one in')); ov.classList.add('own', 'count2');
  const h = hands(), key = q2('.moves button'); let clk = 0, down = 0, n = 0, u = 0, bag = 0, t = 0, end = 0, lit = 0; mouse2((x, y, d) => { if (d && !down) clk = 1; down = d; });
  await frames(dt => {
    h.read(); t += dt; const press = (h.a || clk) && !u && t > .9; clk = 0; const five = n === 4;
    if (u) { u += dt / .75; if (u >= 1) { u = 0; Snd.fx('click'); cap(`Comrade Jin: “${N[n]}”`); n++; if (n === 4) { key.lastChild.textContent = 'Hold your bag open'; cap('Comrade Jin: “Four. Hold your bag open a second. It’s in my light.”'); } if (n === 6) { end = .01; Snd.fx('ok'); } } }
    else if (!end && five) { bag = Math.max(0, Math.min(1, bag + ((h.hold || down) && t > .9 ? dt / 2.6 : -dt * .8))); if (bag >= 1) { n = 5; Snd.fx('pop'); cap('Comrade Jin looks at the ceiling. Something in your bag is warm.'); key.lastChild.textContent = 'Put one in'; t = -.4; } }
    else if (press && !end) { u = .01; Snd.fx('pop'); }
    if (end) end += dt; head2(end ? 'Six, officially' : five ? 'The light is bad here' : 'Official buns'); key.classList.toggle('hint', !end && !u); const open = five ? .35 + .65 * Math.min(1, bag * 3) : n > 4 && !end ? .2 : 0, f = Math.max(0, bag * 1.5 - .5), left = n >= 5 ? 6 - n : 6 - n;
    put2('#cb', E(380, 308, 330, 14, '#0002') + E(108, 256, 92, 13, '#fffaf0') + [...Array(Math.max(0, left - (u ? 1 : 0) - (five && f > 0 ? 1 : 0)))].map((_, i) => bun([58, 108, 158, 82, 132, 108][i], [246, 246, 246, 214, 214, 182][i], .8)).join('')
      + (u ? (() => { const x = 120 + (X(n > 4 ? 4 : n) - 120) * u, y = 214 + 32 * u - Math.sin(u * Math.PI) * 90; return bun(x, y, .8); })() : '') + [...Array(n > 5 ? 5 : Math.min(n, 4))].map((_, i) => bun(X(i), 246, .8)).join('') + R(180, 252, 270, 58, '#c02624', 7) + R(172, 242, 286, 16, '#dba83c', 5) + T(315, 292, 19, 'For the Marshal', '#fff3cd')
      + G(640, 314, `<g transform="scale(-1.2 1.2)">${hero()}</g>`) + G(570, 262, `<path d="M-34-8q-4 54 34 54t34-54z" fill="#7a5a8a"/><ellipse cy="-8" rx="34" ry="${3 + open * 11}" fill="#4d3759"/>`) + (five && f > 0 ? bun(120 + 450 * f, 214 + 36 * f - Math.sin(f * Math.PI) * 130, .8 * (1 - f * .2)) + `<path d="M536 262q0 46 34 46t34-46q-34 14-68 0z" fill="#7a5a8a"/>` : '') + (n > 4 ? [0, 1].map(k => L(`M${558 + k * 22} ${238 - (t * 14 + k * 9) % 22}q6-8 0-16`, '#fff', 4)).join('') : ''));
    return end > 1.8;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv();
}
