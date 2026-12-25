// More of act six to play, where it used to be talk: the camera, the bow, and the song.

// ---- the camera, while the director talks ----
// The frame may hold anybody who is happy, and nothing that is true. The director only gets on with the story while it's clean.
async function frameTask(lines) {
  const h = open6('frame6', 'Film only the festival', back6b('#2c2a52', '#4c4a5c', 268) + [...Array(9)].map((_, i) => R(-300 + i * 160, 150 - i * 37 % 60, 104, 118 + i * 37 % 60, '#232145')).join('') + '<g id="fr"></g>', 'Move the camera. Keep somebody happy in it, and keep out anything that isn’t in the festival.', LR6(), '0 66 760 262'); ov.classList.add('own');
  const folk = [[116, 'oh'], [236, 'mrs'], [380, 'jin'], [520, 'ri'], [650, 'gran']], GAPS = [176, 308, 450, 585, 60, 716], HALF = 98;
  const TRUE = [
    ['bucket', 'Not the bucket. The roof doesn’t leak, it’s being generous.', () => P('M-26-40h52l-7 40h-38z', '#7f8f9a') + E(0, -40, 26, 7, '#a9c6d4') + L('M-24-42q24-34 48 0', '#5b6670', 3) + C(0, -120, 5, '#8fd0f0') + C(0, -88, 5, '#8fd0f0')],
    ['washing', 'Not the washing. People can see what we’ve got.', () => L('M-52-172q52 12 104 0', '#cfc7b4', 3) + P('M-40-168q20 5 40 5v92h-40z', '#e8dfcc') + R(-32, -128, 18, 18, '#c98f6b', 2) + R(-22, -98, 14, 14, '#7fa8b8', 2) + P('M10-164l30-3v26l-8 34h-6l-3-28-3 30h-7z', '#c9b5d0')],
    ['prop', 'That’s Props, having a sleep. We’ve done four buildings since Monday.', () => G(44, -14, `<g transform="rotate(-90) scale(.8)">${Who.prop()}</g>`) + T(-18, -66, 22, 'z', '#fff') + T(2, -88, 28, 'z', '#fff')],
    ['plank', 'Not the plank! That’s only holding up the city.', () => R(-34, -168, 68, 168, '#a5764a', 3) + L('M-34-120h68M-34-60h68M44 0L-10-140', '#6b4a34', 7) + T(0, -132, 18, '도시 뒤', '#3a2430')],
    ['pigeon', 'That pigeon’s eating a wax bun. Go round it. It’ll be sorry.', () => E(0, -22, 24, 17, '#8f949c') + C(20, -40, 11, '#7d828a') + C(24, -42, 2.500, '#fff') + P('M30-41l11 4-11 3z', '#e59a4b') + L('M-5-6v6M6-6v6', '#e59a4b', 3) + P('M-22-24l-22-8 6 18z', '#7d828a') + E(48, -7, 13, 9, '#fff6e4')]
  ];
  let x = 380, to = null, t = 0, i = 0, n = 0, rest = 0, bad = 0, caught = 0, end = 0, deck = 0, idle = 0; const out = [];
  const c = q2('.cap'), show = (s, k) => { const o = document.createElement('span'), a = document.createElement('span'), z = document.createElement('span'); a.textContent = s.slice(0, k); z.textContent = s.slice(k); z.style.opacity = 0; o.append(a, z); c.replaceChildren(o); };
  mouse2(mx => { to = mx; });
  await frames(dt => {
    h.read(); t += dt; if (h.x) to = null; let v = h.x; if (to !== null) v = Math.abs(to - x) < 5 ? 0 : Math.sign(to - x); x = lim6(x + v * 270 * dt, HALF - 20, 780 - HALF);
    // two true things at a time, and never both on one side of the same person
    if (!end && t > 2.6 && out.length < (i > 1 ? 2 : 1) && (idle -= dt) < 0) { const k = deck++ % TRUE.length, free = GAPS.filter(g => out.every(o => Math.abs(o.x - g) > 200)), near = free.slice().sort((a, b) => Math.abs(a - x) - Math.abs(b - x)); out.push({ k, x: near[deck % 3 ? 0 : Math.min(1, near.length - 1)], y: 0, life: 4.4 + Math.random() * 1.4, d: Math.random() < .5 ? -1 : 1 }); idle = .7; Snd.fx('creak'); }
    for (const o of out) { o.life -= dt; if (end) o.life = Math.min(o.life, .3); o.y = lim6(o.y + (o.life > 0 ? 1.3 : -3) * dt, 0, 1); if (TRUE[o.k][0] === 'pigeon' && o.y === 1) o.x += o.d * 26 * dt; } for (let j = out.length; j--;) if (out[j].life < 0 && out[j].y <= 0) out.splice(j, 1);
    const hit = out.find(o => o.y > .55 && Math.abs(o.x - x) < HALF + 14), face1 = folk.some(f => Math.abs(f[0] - x) < HALF - 18);
    if (hit && !end) { bad += dt; if (bad > .3 && !hit.told) { hit.told = 1; caught++; n = 0; rest = 0; cap('“' + TRUE[hit.k][1] + '”'); Snd.fx('click'); } }
    else if (!hit) { bad = 0; if (!end && face1 && t > 1.6) { const s = lines[i]; if (n < s.length) { const w = n / 6 | 0; n += dt * 25; show(s, Math.ceil(n)); if ((n / 6 | 0) !== w) Snd.note(190 + Math.random() * 30, Snd.now(), .05, .03, 'triangle'); rest = 1.1; } else if ((rest -= dt) < 0) { n = 0; if (++i >= lines.length) { end = .01; Snd.fx('ok'); } } } }
    if (end) end += dt; const ok = !hit && face1; head2(end ? 'Nothing true in it' : hit ? 'That isn’t in the festival!' : face1 ? 'Filming happiness' : 'There’s nobody happy in it');
    const A = x - HALF, B = x + HALF, col = ok ? '#4fb286' : '#ff5b4a';
    put2('#fr', folk.map((f, j) => man(f[0], 306 - Math.abs(Math.sin(t * 2.2 + j)) * 3, f[1], .86) ).join('') + out.map(o => G(o.x, 312 + (1 - o.y) * 190, TRUE[o.k][2]())).join('')
      + `<path d="M-1800-900H2600V1500H-1800zM${A} 74V322H${B}V74z" fill="#0b0a18" fill-rule="evenodd" opacity=".36"/>` + L(`M${A} 104V74h30M${B - 30} 74h30v30M${B} 292v30h-30M${A + 30} 322h-30v-30`, col, 6) + C(B - 18, 92, 6, t % 1 < .5 ? '#ff3b30' : '#6b2b2b'));
    return end > 1.8;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv(); return caught;
}

// ---- the bow. Nobody may be the highest, and nobody is going to be the first up. ----
async function bowTask() {
  const h = open6('bow6', 'Bow to the seat', back6b('#2c2a52', '#4c4a5c', 262) + [...Array(9)].map((_, i) => R(-300 + i * 160, 150 - i * 37 % 60, 104, 112 + i * 37 % 60, '#232145') + [0, 1, 2].map(k => R(-286 + i * 160 + k * 30, 168 - i * 37 % 60, 13, 16, '#ffd977', 0, 'opacity=".75"')).join('')).join('') + '<g id="bo"></g>', 'Hold to bow. Go as low as everybody else, and no lower, or they’ll have to.', BTN('a', '', 'Hold: bow lower'), '20 82 730 246'); ov.classList.add('own');
  const row = [[84, 'mrs'], [196, 'oh'], [424, 'jin'], [530, 'ri']], BEATS = [[0, .34, 'Hold to bow. Go as low as everybody else, and no lower, or they’ll have to.'], [5, .52, 'Mr. Oh has gone lower. He says he always has.'], [9.5, .44, 'Somebody’s knee has clicked. Everybody pretends that it was the seat.'], [13, .66, 'Comrade Jin can see their own shoes. Now everybody has to see their own shoes.'], [17.5, .8, 'The Marshal has started on the other leg.'], [22, .92, 'It can’t go any lower than this. That’s been thought before.'], [26, .92, 'The Marshal has gone. There’s nobody in the seat.'], [28.5, .92, 'Nobody wants to be the first one up. Let go, if you dare.']];
  let b = 0, v = 0, t = 0, k = 0, g = .2, hi = 0, lo = 0, up = 0, md = 0, inn = 0, all = 0; mouse2((x, y, dn) => { if (dn) md = 1; }); const rel = () => md = 0; addEventListener('pointerup', rel);
  // bends somebody at the waist: legs stay where they are, the rest turns toward the seat
  const bend = (who, x, y, a, s, id) => { const art = who === 'bora' ? hero() : who === 'ri' ? riArt6() : Who[who](), w = who === 'bora' ? 46 : 62; return G(x, y, `<g transform="scale(${s})"><clipPath id="${id}a"><path d="M-160-400H160V-${w}H-160z"/></clipPath><clipPath id="${id}b"><path d="M-160-${w + 5}H160V60H-160z"/></clipPath><g clip-path="url(#${id}b)">${art}</g><g transform="rotate(${(a * 104).toFixed(1)} 0 -${w})"><g clip-path="url(#${id}a)">${art}</g></g></g>`); };
  Snd.fx('nabi');
  await frames(dt => {
    h.read(); t += dt; while (k < BEATS.length - 1 && t > BEATS[k + 1][0]) { k++; cap(BEATS[k][2]); Snd.fx(k === 2 ? 'click' : k === 6 ? 'nabi' : 'creak'); }
    const hold = h.hold || md, free = k === BEATS.length - 1; v += ((hold ? .42 : -.34) - v) * Math.min(1, dt * 7); b = lim6(b + v * dt, 0, 1); g += (BEATS[k][1] - g) * Math.min(1, dt * 1.6);
    if (t > 3 && !free) { all += dt; if (Math.abs(b - g) < .13) inn += dt; }
    if (!free && t > 4) { if (b < g - .15) { lo += dt; if (lo > 1 && !(h.w > t - 5)) { h.w = t; cap('You’re the tallest person on the roof. Mrs. Oh coughs at you.'); } } else lo = 0; if (b > g + .16) { hi += dt; if (hi > 1 && !(h.w > t - 5)) { h.w = t; cap('You’re lower than everybody. They all notice, and nobody thanks you.'); } } else hi = 0; }
    if (free && !up && (b < .6 || t > 40)) { up = .01; Snd.fx('ok'); cap(t > 40 ? 'The baby sneezes. Everybody takes it as an order.' : 'You’re up, so everybody’s up, all at once. They’ll say that it was unanimous.'); } if (up) { up += dt; g = Math.max(0, g - dt * 1.9); b = Math.min(b, g); }
    head2(up ? 'With one heart' : free ? 'The seat is empty' : b < g - .13 ? 'Lower!' : b > g + .13 ? 'Not that low!' : 'As one');
    const hy = a => 300 - 46 - Math.cos(a * 104 * Math.PI / 180) * 92, good = Math.abs(b - g) < .13, gone = k >= 6;
    put2('#bo', row.map((p, i) => bend(p[1], p[0], 302, lim6(g + Math.sin(t * 1.3 + i * 2) * .025, 0, 1), .9, 'bw' + i)).join('') + bend('bora', 312, 310, b, 1.12, 'bwb')
      + (free ? '' : L(`M30 ${hy(g)}H586`, good ? '#ffd34d' : '#ff8a7a', 5, 'stroke-dasharray="14 10"') + P(`M600 ${hy(b)}l22-13v26z`, good ? '#ffd34d' : '#fff'))
      + G(676, 306, `<g transform="scale(.9)">${guestChair(0, 0)}</g>`) + (gone ? '' : G(676, 232, `<g transform="scale(.95) rotate(${(Math.sin(t * 6) * 3).toFixed(1)})">${Who.nabi()}</g>`)));
    return up > 2.6;
  });
  removeEventListener('pointerup', rel); h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv(); return Math.round(inn / Math.max(.1, all) * 100);
}

// ---- the song, before it was the loudspeaker's ----
// Nothing to get wrong. Hum near a note, and a window somewhere lights up.
async function humTask() {
  const STEP = .42, tune = Music.tune, SEMI = { 1: 0, 2: 2, 3: 4, 5: 7, 6: 9, 8: 12, 9: 14 }, X0 = 330, V = 118, Y = s => 214 - s * 9.4, NOTES = tune.map((n, i) => n === '.' ? null : { i, s: SEMI[n], y: Y(SEMI[n]), hit: 0 }).filter(Boolean);
  NOTES.forEach((n, j) => { n.len = Math.min(((NOTES[j + 1]?.i ?? 48) - n.i) * STEP, 1.5); });
  const h = open6('hum6', '', night6() + [...Array(24)].map((_, i) => R(-900 + i * 110, 176 - i * 53 % 70, 84, 300, i % 2 ? '#1b1a35' : '#1f1e3a')).join('') + '<g id="hu"></g>', 'Grandma hums it. It’s slower than you’re used to. Go up and down with it.', BTN('up', '▲', 'Higher') + BTN('down', '▼', 'Lower'), '0 34 760 294'); ov.classList.add('own', 'still', 'dark');
  let y = 150, to = null, t = -2.6, part = -1, voice = 0; mouse2((mx, my) => { to = my; }); const wins = [...Array(24)].map((_, i) => [350 + (i * 157.3) % 420, 186 + (i * 23.7) % 66]);
  const SAY = ['Grandma hums it. It’s slower than you’re used to. Go up and down with it.', 'Mrs. Oh knows it too. She’s been humming it to the baby.', 'Somewhere below, behind the window of 303, an accordion finds the note.'], GAP = 1.5, at = i => i * STEP + (i / 16 | 0) * GAP;
  await frames(dt => {
    h.read(); t += dt; if (h.y) to = null; const v = to !== null ? lim6((to - y) * 9, -240, 240) : h.y * 190; y = lim6(y + v * dt, 74, 226);
    const p = t < -.1 ? -1 : Math.min(2, Math.floor((t + .1) / (16 * STEP + GAP))); if (p > part) { part = p; cap(SAY[p]); Snd.hum(p, p + 2); }
    for (const n of NOTES) { const d = t - .1 - at(n.i); if (d >= -.12 && d < n.len && Math.abs(n.y - y) < 21 && !n.hit) { n.hit = 1; voice++; Snd.note(440 * 2 ** ((72 + n.s - 69) / 12) / 2, Snd.now(), Math.max(.3, n.len - Math.max(0, d)), .06, 'triangle'); S.far = Math.min(6, Math.max(S.far, 1 + voice / 4 | 0)); } }
    const sing = NOTES.some(n => n.hit && t - .1 - at(n.i) < n.len && t - .1 >= at(n.i));
    put2('#hu', wins.map((w, i) => i < voice ? R(w[0], w[1], 9, 12, '#ffd977') + R(w[0] - 7, w[1] - 7, 23, 26, '#ffd977', 6, 'opacity=".18"') : '').join('') + R(-1800, 278, 4400, 1300, '#34324a') + R(-1800, 272, 4400, 8, '#4a4862')
      + NOTES.map(n => { const a = X0 + (at(n.i) + .1 - t) * V, w = Math.max(12, n.len * V - 16); return a > 1300 || a + w < -400 ? '' : `<g opacity="${lim6(a + w < X0 ? 1 - (X0 - a - w) / 200 : 1, 0, 1)}">` + (n.hit ? R(a - 8, n.y - 17, w + 16, 34, '#ffd34d', 17, 'opacity=".22"') : '') + R(a, n.y - 9, w, 18, n.hit ? '#ffd34d' : '#8d8ab5', 9) + '</g>'; }).join('')
      + L(`M${X0} 66V234`, '#fff', 2, 'opacity=".25"') + C(X0, y, 24, '#ffb52e', `opacity="${sing ? .4 : .16}"`) + C(X0, y, sing ? 12 : 9, '#fff3cd')
      + G(120, 326, `<g transform="scale(1.1) rotate(${(Math.sin(t * 1.25) * 2).toFixed(2)})">${Who.gran()}</g>`) + G(238, 330, `<g transform="scale(1.14) rotate(${(Math.sin(t * 1.25 + .3) * 2).toFixed(2)})">${hero()}</g>`));
    return t > 48 * STEP + GAP * 2 + 1.6;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; S.far = Math.max(S.far, 3); S.f.hum = voice; closeOv(); return voice;
}

const dir6b = D.dir;
D.dir = async function () {
  const f = S.f;
  if (!S.strike && f.met && f.moon && f.tear && ready() && !f.asked) {
    f.asked = 1; await say('dir', 'We’re ready when you are. Hold this on them a minute, would you? Only the lovely parts. I talk when I’m nervous.');
    f.framed = await frameTask(['Everybody asks who’ll watch it. Everybody will have seen it.', 'It goes up the hill, first. They’ve a special room for them.', 'I’ve never had one come back, so they must be very pleased.', 'This is my two hundred and twelfth Lantern Night. All of them were this one.', 'It has to be the same. If one building had a better night, there’d have to be a reason.', 'You get to know the faces. They’re different people, but you get to know the faces.']);
    render(1); await say('dir', f.framed > 2 ? 'I’ll cut the bucket out. I’ve cut out bigger.' : 'Lovely. You’d never know that there was anything there.');
  }
  return dir6b();
};
