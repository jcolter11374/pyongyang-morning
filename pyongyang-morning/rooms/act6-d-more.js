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

// ---- which way they have always faced ----
async function alwaysTask(lines) {
  const DIR = ['left', 'right', 'up', 'down'], HEAD = { left: 'They’ve always faced left', right: 'They’ve always faced right', up: 'They’ve always looked up', down: 'They’ve always bowed' }, ROT = { left: 0, up: 90, right: 180, down: -90 };
  const h = open6('always6', 'They’ve always faced left', back6b('#ffb089', '#8d7a7f', 246) + [...Array(9)].map((_, i) => R(-520 + i * 190, 30 + i % 3 * 26, 120, 230, ['#ffd34d', '#f47fa0', '#7fd6b4'][i % 3], 4) + [...Array(9)].map((_, k) => R(-506 + i * 190 + k % 3 * 34, 48 + i % 3 * 26 + (k / 3 | 0) * 44, 22, 28, '#fff3c4', 2)).join('')).join('') + '<g id="aw"></g>', 'The director holds up which way it has always been. Turn them before anybody remembers.', BTN('left', '◀', '') + BTN('up', '▲', '') + BTN('down', '▼', '') + BTN('right', '▶', ''), '0 20 760 310');
  ov.classList.add('own'); const tell = telling(lines, 48); let want = 'left', now = '', t = 0, u = 0, wait6 = 0, n = 0, end = 0, md = '', a = 0, lift = 0, sq = 1, late = 0, swap = 0; mouse2((x, y, d) => { if (d) md = Math.abs(x - 330) > Math.abs(y - 190) * 1.4 ? x < 330 ? 'left' : 'right' : y < 190 ? 'up' : 'down'; });
  await frames(dt => {
    h.read(); t += dt; u += dt; tell.tick(dt); const d = h.dir || md; md = '';
    if (!end && now !== want && d) { if (d === want) { now = d; n++; u = 0; wait6 = .35; late = 0; Snd.fx('pop'); tell.pull(); if (tell.over) { end = .01; Snd.fx('ok'); } } else { late = 1; now = d; Snd.fx('click'); } }
    if (!end && now === want) { wait6 -= dt; if (wait6 < 0 && tell.ready()) { let q; do q = DIR[Math.random() * 4 | 0]; while (q === want); want = q; u = 0; swap = n > 3 && Math.random() < .4 ? .5 : 0; Snd.fx('click'); } }
    if (swap && now !== want && u > swap) { swap = 0; let q; do q = DIR[Math.random() * 4 | 0]; while (q === want || q === now); want = q; u = 0; Snd.fx('peel'); }
    if (end) end += dt; head2(end ? 'It’s never been different' : HEAD[want]); const turned = now === want;
    q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', !turned && u > 1.4 && b.dataset.m === want));
    const k = Math.min(1, dt * 9); a += ((now === 'left' ? -13 : now === 'right' ? 13 : 0) - a) * k; lift += ((now === 'up' ? 10 : 0) - lift) * k; sq += ((now === 'down' ? .84 : 1) - sq) * k;
    const one = (x, f, s = 1.2) => E(x, 306, 40, 7, '#0002') + G(x + a * 1.4, 306, `<g transform="rotate(${a.toFixed(1)}) scale(${s} ${(s * sq).toFixed(3)}) translate(0 ${(-lift * .4).toFixed(1)})">${f}</g>`) + (now === 'up' ? L(`M${x - 22} 126l-7-14M${x} 120v-16M${x + 22} 126l7-14`, '#fffaf0', 4) : '');
    put2('#aw', one(180, Who.oh()) + one(290, Who.mrs()) + one(400, hero()) + E(650, 306, 42, 7, '#0002') + G(650, 306, `<g transform="scale(1.2)">${Who.dir()}</g>`) + L('M602 226L566 120', '#7d5136', 7) + G(566, 90, R(-50, -44, 100, 88, turned ? '#4fb286' : '#d9322e', 10, 'stroke="#fff" stroke-width="5"') + `<g transform="rotate(${ROT[want]})">${P('M-32 0l28-26v15h32v22H-4v15z', '#fff')}</g>`));
    return end > 2;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv(); S.f.always = n;
}
D.oh = (old => async function () {
  const f = S.f; if (S.dark || S.strike || f.hoh) return old.call(this);
  f.hoh = 1; await say('oh', 'Good evening! We have always come to Lantern Night, ever since we have always lived here.', 'We were wondering. Which way do we usually face?');
  await alwaysTask([['Director', 'The way you did last year, please!'], ['Mrs. Oh', 'It’s the baby’s ninth. She’s four months old.'], ['Mr. Oh', 'We’ve practiced at home, with the curtains shut. We’ve always had those curtains.'], ['Director', 'That was the rehearsal’s last year. This is the real last year.'], ['Mr. Oh', 'Yes. Yes, that’s how we remember it.'], ['Mrs. Oh', 'We’re only checking. We know. We’ve always known.']]);
  render(1); warm(20); note('The Oh family is having a wonderful time, as they were told they had last year!');
})(D.oh);

// ---- in the dark, people talk while their hands are busy ----
darkJin = async function () {
  const f = S.f; if (!f.gdone) return say('jin', 'Can’t see my own hands. First time tonight they’ve looked clean.'); if (f.jdone) return say('jin', f.pak ? 'It’s a good light. That one there’s crooked. Leave it.' : 'Eight thousand mornings. I’ll be late for tomorrow’s, I think.');
  await say('jin', 'Bring that here. That’s a real one. Look at it, it can’t keep still.', 'I’ve only got this. Flour tin. They didn’t want it, it isn’t shiny. Here’s a skewer. Put some holes in it.');
  await tinTask([['Bora', 'There’s nobody at the house. The buns just get old.'], ['Jin', '…Nobody.'], ['Jin', 'Twenty-two years. That’s eight thousand mornings. I used to lie awake wondering if they were sweet enough.'], ['Jin', 'Right. Well. Tomorrow I’m going to miscount. I’m going to miscount like you’ve never seen.'], ['Bora', 'Why do you always count wrong?'], ['Jin', 'I don’t. I count right, and I say it wrong.'], ['Jin', 'Forty for the form. The other one falls down the stairs, and there’s generally somebody on the stairs.'], ['Bora', 'Were you scared, when they filmed you?'], ['Jin', 'Of the lens? No. I was scared of the fish. If I’d sneezed, that was the whole ocean gone.']]);
  f.jdone = 1; S.far = Math.max(S.far, 0); render(1); await wait(1400); await say('jin', S.holes.length === 8 ? 'Eight. Exactly eight. I’ll say it was seven.' : `${S.holes.length}. I counted properly that time. Don’t tell anyone I can.`);
};
darkRi = async function () {
  const f = S.f; if (!f.gdone) return say('ri', 'I’m not writing anything. I haven’t got the light for it.'); if (f.rdone) return say('ri', f.pak ? 'I can read it from here. It’s much shorter than I thought.' : 'You can see all the way through it now.');
  const a = await ask('ri', 'It leaves a mark, that sticker. Round the mouth. Does it show?', ['A bit.', 'No.']); await say('ri', a ? 'You’re a bad liar, Bora. I’ve got that down somewhere.' : 'Good. I’d hate to think there was nothing to see.');
  await say('ri', 'There’s another page. There always was. One for what I put, and one for what I saw.', is('blank') ? 'It was in my shoe when they took the rest.' : 'It lives behind the form. In twenty-six years nobody has turned it over.');
  const r = s => ['Leader Ri', s], b = s => ['Bora', s];
  await pageTask(is('told') ? [r('You haven’t asked me where he is.'), b('Where is he?'), r('I don’t know. That’s true. They don’t tell the person with the clipboard. That’s what the clipboard is for, so you’ve something to hold when you don’t know.'), r('I told his father that he’d been picked for something. He thanked me.'), b('I wrote it.'), r('You wrote down what you heard. I read it. I could have been slower at reading.'), r('I’ll be holding my half of it. I can’t hold yours for you. I would.')]
    : is('blank') ? [r('It’s odd. I keep going to hold the clipboard.'), b('I’m sorry about the box.'), r('Don’t be. It’s the only one I ever liked reading.'), b('Why did you say you’d lost it?'), r('Somebody had to have lost it. I’ve nice handwriting and no children. It seemed tidy.'), b('Does it feel lighter?'), r('My arm’s cold, where the band was. I never knew it was keeping me warm.'), r('The new one came at ten. I heard them on the stairs. Same name. Be kind to them, will you? They’ll be terrified.')]
      : is('cheerful') ? [r('‘Cheerful,’ you put.'), b('It was only a box.'), r('It is only a box. That’s how they get us to put people in it.'), b('I thought it would help him.'), r('It did. He’s here. Look at him, over there, being here.'), r('It cost him his face for an evening. I’ve seen people charged more.'), b('He hates it.'), r('I know. I saw when I pinned the sash on. He asked me whether it was flammable.')]
        : [r('‘It was me. I said it.’ Twenty-six years I’ve had that form, and nobody ever put themselves on it.'), b('What happens now?'), r('Mostly, they leave a space where you were, and wait for you to get out of it.'), r('So don’t. Keep standing in it. Stand in it with your elbows out.'), b('Can you see me?'), r('Yes. I’m looking right at you. I’m making a point of it.'), b('I’d write it again.'), r('I know you would. That’s what frightened me. Give me a minute.')]);
  f.rdone = 1; render(1); await wait(1400); await say('ri', 'I thought that I’d burn it one day.', 'It’s better like this. It’s the same fire, but you can read by it.');
};
kiteTask = (old => (form, lines) => old(form, lines || (is('told') ? 0 : [['Min-ho', 'It’s pulling. That’s it wanting to.'], ['Min-ho', 'Tell me again what was in there. I didn’t hear it properly the first time.'], ['Bora', 'Nobody.'], ['Min-ho', 'Nobody? But it’s all lit up. So we were all being quiet for nobody.'], ['Min-ho', 'That’s a lot of buns, for nobody.'], ['Bora', 'There’s a table for forty.'], ['Min-ho', 'Who sits at it?'], ['Bora', 'Your kite was on a hook, with a label.'], ['Min-ho', 'They hung it up? Properly?'], ['Min-ho', 'It’s higher than the house. Look how small the house is.']])))(kiteTask);

// ---- along the roof with the director ----
const roofWalk = lines => strollTask({ cls: 'roof6w', head: 'Mind the gaps', done: 'Not a gap in it', start: 'Walk with the director. Where there’s a gap in the painted city, you can see the other one. Put a star over it.', key: 'Star', dip: 0, first: 430, every: 400, lines,
  wall: cam => R(-1800, -900, 4400, 2400, '#22213f') + [...Array(12)].map((_, i) => { const x = -120 + i * 80 - cam % 80, k = i + Math.floor(cam / 80), g = (k * 80 - 120 + 80 * 0) , c = ['#ffb84d', '#f47fa0', '#7fd6b4', '#ffd34d', '#c78be0'][(k % 5 + 5) % 5]; return R(x, 36 + (k * 37 % 5) * 12, 80, 230, c, 0) + [...Array(8)].map((_, q) => R(x + 14 + q % 2 * 32, 60 + (k * 37 % 5) * 12 + (q >> 1) * 46, 20, 26, '#fff6cf', 2)).join(''); }).join('') + R(-1800, 256, 4400, 1300, '#8d7a7f') + R(-1800, 256, 4400, 8, '#0003'),
  stop: (i, ok, t) => R(-34, -40, 68, 296, '#17152b') + [0, 1, 2, 3, 4, 5].map(k => R(-24 + k % 2 * 28, 120 + (k >> 1) * 40, 18, 22, '#2a2747', 2)).join('') + L('M-34-40V256M34-40V256', '#6b4a34', 6) + (ok ? `<g transform="translate(0 140) scale(1.5) rotate(${Math.sin(t * 3) * 5})">${P('M0-46l13 30 33 3-25 21 8 32L0 23l-29 17 8-32-25-21 33-3z', '#ffd34d', 'stroke="#fff" stroke-width="6" stroke-linejoin="round"') + C(-9, -4, 3, '#3a2430') + C(9, -4, 3, '#3a2430') + L('M-9 7q9 8 18 0', '#3a2430', 3)}</g>` : ''), who: () => Who.dir() });
feastTask = (old => () => old([['Jin', 'Buns, twelve, wax. Pears, nine, painted on a box.'], ['Jin', 'Fish, one, cardboard, same fish as last year. And one persimmon, which is a photograph.'], ['Jin', 'It isn’t an empty table. It’s just got a lot of table on it. Bring the camera closer, and mind the gaps.']]))(feastTask);

// ---- behind the painted city, with Min-ho ----
const backWalk = lines => strollTask({ cls: 'back6w', head: 'This side: city', done: 'It’s standing up again', start: 'Walk along the back of the city with Min-ho. Push up any part that’s leaning. From the front, it never leans.', key: 'Push', dip: 0, first: 430, every: 390, lines,
  wall: cam => R(-1800, -900, 4400, 2400, '#2b2947') + [...Array(12)].map((_, i) => { const x = -130 + i * 86 - cam % 86, k = i + Math.floor(cam / 86), y = 30 + (k * 53 % 4) * 14; return R(x, y, 83, 240, ['#b98d5f', '#ad8156', '#c2976a'][(k % 3 + 3) % 3], 0) + L(`M${x + 8} ${y + 8}L${x + 74} 250M${x} ${y + 110}h83`, '#8a6340', 6); }).join('') + R(-1800, 256, 4400, 1300, '#6f6076') + R(-1800, 256, 4400, 8, '#0003'),
  stop: (i, ok, t) => R(-62, 0, 124, 258, '#17152b') + `<g transform="translate(0 258) rotate(${ok ? 0 : 9 + Math.sin(t * 2.4) * 2})">` + R(-60, -262, 120, 262, '#d1a679') + L('M-54-256L54-6M54-256L-54-6', '#a67a4f', 7) + R(-60, -262, 120, 262, '#0000', 0) + R(-44, -196, 88, 74, '#e6c79d', 4) + T(0, -146, 34, ['11', '9', '12', '13', '14'][Math.min(4, i)], '#4a3a3a') + (i < 4 ? L('M-34-178L34-138M34-178L-34-138', '#d9322e', 6) : '') + T(0, -100, 15, 'this side: city', '#5b432f') + '</g>', who: () => Who.min() });

// ---- signing for a lantern: that it's yours, and that it isn't ----
async function signTask(lines) {
  page2('Sign for the lantern', back6b('#4a3f63', '#7a6f78', 214) + '<g id="sg"></g>', 'Left, to say that it’s yours. Right, to say that it isn’t.', LR6('', 'It’s mine', 'It isn’t'), '0 20 760 310'); ov.classList.add('own', 'sign6');
  const h = hands(), tell = telling(lines, 46); let t = 0, n = 0, side = -1, u = 0, end = 0, cl = 0, bad = 0, rnd = 7; mouse2((x, y, d) => { if (d) cl = x < 380 ? -1 : 1; });
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); u = Math.min(1, u + dt * 4); bad = Math.max(0, bad - dt * 2); const d = h.dir === 'left' ? -1 : h.dir === 'right' ? 1 : cl; cl = 0;
    if (d && t > .8 && !end && u >= 1 && tell.ready()) { if (d === side) { n++; u = 0; rnd = (rnd * 13 + 5) % 17; side = rnd % 3 ? -side : side; Snd.fx('pop'); if (tell.pull() && tell.over) { end = .01; Snd.fx('ok'); } } else { bad = 1; Snd.fx('click'); cap(d < 0 ? 'That’s the one that says it isn’t.' : 'That’s the one that says it’s yours.'); } }
    if (end) end += dt; head2(end ? 'All signed, both ways' : `${n} signed`); q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', !end && u >= 1 && tell.ready() && b.dataset.m === (side < 0 ? 'left' : 'right')));
    const paper = (x, y, a, mine, sig, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + R(-66, -84, 132, 168, '#fffaf0', 4) + R(-66, -84, 132, 30, mine ? '#4fb286' : '#d9322e', 4) + T(0, -62, 17, mine ? 'It’s mine' : 'It isn’t mine', '#fff') + [0, 1, 2].map(i => L(`M-48 ${-36 + i * 18}h${[92, 78, 88][i]}`, '#cfc6b8', 4)).join('') + L('M-48 56h96', '#8a8078', 2) + (sig ? L('M-40 50q10-26 16-4t16-6 14 2 20-8 12 6 14 2', '#33507a', 4) : '') + '</g>';
    put2('#sg', G(120, 306, `<g transform="scale(1.15)">${Who.prop()}</g>`) + G(650, 306, `<g transform="scale(1.15)">${hero()}</g>`) + R(210, 236, 350, 24, '#8a6244', 6) + R(230, 258, 18, 60, '#6b4a34') + R(522, 258, 18, 60, '#6b4a34')
      + [...Array(Math.min(9, n))].map((_, i) => R(224 + i % 2 * 5, 230 - i * 5, 62, 5, '#fffaf0') + R(224 + i % 2 * 5, 234 - i * 5, 62, 1, '#cfc6b8')).join('') + (end ? stageLamp(388, 150, '#ff7a5c', 1.7) : paper(388 + (1 - u) * 240 + Math.sin(bad * 24) * 5, 148, 2 - side * 3, side < 0, 0)) + (u < 1 && n ? paper(388 - u * 150, 148 + u * 60, -8 * u, 1, 1, 1 - u * .6) : ''));
    return end > 1.8;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv();
}
D.min = (old => async function () {
  const f = S.f; if (S.dark || is('cheerful') || is('told') || S.strike || f.min) return old.call(this); f.min = 1; await say('min', 'I’m not hiding. I’m looking at the back of the city.');
  await backWalk([['Min-ho', 'It’s only wood. It says ‘this side: city’ so they don’t get it wrong.'], ['Min-ho', 'They’ve done four other buildings. Look, they cross them out.'], ...(is('mine') ? [['Min-ho', 'Mr. Oh said you wrote it down as you. That it was you who said it.'], ['Min-ho', 'You didn’t say it. I said it. You were just standing there.']] : [['Min-ho', 'I heard about the box. You left it empty. And Leader Ri said it got lost.'], ['Min-ho', 'I didn’t know that you could just leave it empty.']])]); render(1);
  await ask('min', 'Have you still got it? In the umbrella?', ['It’s a very healthy umbrella!', 'I love my umbrella!', 'What a lovely evening for umbrellas!']); await say('min', 'Good. There’s going to be wind. Not now. After.', 'I’ll come round and smile. Do I use the teeth? I’ve got one missing.');
  warm(30); note('You found Min-ho! He is on his way to being delighted!');
})(D.min);
D.prop = (old => async function () {
  const f = S.f; if (f.lamp || S.dark || S.strike) return old.call(this); await say('prop', 'Lantern? Name. No, don’t tell me your name, tell me a number. Fourteen. You’re Fourteen. Sign here to say that it’s yours, and here to say that it isn’t.');
  await signTask([['Props', 'That’s a genuine festival lantern. There’s a bulb inside. No flames, please. There’s a rule about flames near lanterns.'], ['Props', 'Forty lanterns, forty stars, one moon, one city. I’ve carried this city up more stairs than I can count.'], ['Props', 'You get fond of it. Then you go home, and yours isn’t lit.']]);
  f.lamp = 1; give('lamp'); warm(20); render(1); note('You have a lantern! It is yours until ten to eleven!');
})(D.prop);

// ---- along the chalk marks with the director: everybody's happiness has a place to stand ----
const markWalk = lines => strollTask({ cls: 'mark6', head: 'Find your marks', done: 'Happy in the right places', start: 'Go along the roof with the director. On each chalk cross, stop and be delighted.', key: 'Be delighted', dip: -.16, first: 430, every: 380, lines,
  wall: cam => R(-1800, -900, 4400, 2400, '#ffb089') + [...Array(12)].map((_, i) => { const x = -120 + i * 80 - cam % 80, k = i + Math.floor(cam / 80), y = 40 + (k * 37 % 5) * 12; return R(x, y, 80, 230, ['#ffd34d', '#f47fa0', '#7fd6b4', '#ffb84d', '#c78be0'][(k % 5 + 5) % 5]) + [...Array(8)].map((_, q) => R(x + 14 + q % 2 * 32, y + 24 + (q >> 1) * 46, 20, 26, '#fff6cf', 2)).join(''); }).join('') + R(-1800, 256, 4400, 1300, '#8d7a7f') + R(-1800, 256, 4400, 8, '#0003'),
  stop: (i, ok, t) => L('M-26 296l52 22M26 296l-52 22', '#fff', 8) + (ok ? [0, 1, 2, 3, 4].map(k => { const a = -Math.PI / 2 + (k - 2) * .5, r = 128 + Math.sin(t * 5 + k) * 6; return L(`M${Math.cos(a) * r} ${240 + Math.sin(a) * r}L${Math.cos(a) * (r + 26)} ${240 + Math.sin(a) * (r + 26)}`, '#fff', 7); }).join('') : R(-30, 226, 60, 30, '#fffaf0', 4) + T(0, 248, 19, ['Joy', 'Awe', 'Joy', 'Pride', 'Joy'][i % 5], '#d9322e')), who: () => Who.dir() });

// ---- everything with a number on it goes back ----
async function packTask(lines) {
  const crate = (x, w) => R(x - 74, 214, 148, 84, '#a9794c', 6) + [0, 1, 2].map(i => R(x - 74, 220 + i * 27, 148, 22, i % 2 ? '#b98a5b' : '#c39664', 3)).join('') + T(x, 263, 19, w, '#3f2c20'), who = (w, k = .8) => G(0, 66, `<g transform="scale(${k})">${Who[w]()}</g>`), bun = (x, y) => P(`M${x - 24} ${y}q2-36 24-38 22 2 24 38z`, '#fff3dc');
  const I = [[204, bun(-26, 40) + bun(26, 40) + bun(0, 8) + E(0, 44, 66, 9, '#ffd34d')], [209, R(-60, -34, 120, 84, '#8a5c3b', 4) + R(-50, -24, 100, 64, '#cbb676') + E(-20, 12, 20, 24, '#d8c03a') + E(22, 14, 20, 24, '#c9b22e')], [0, who('nabi', 1.3)], [231, P('M-66 8q50-50 104 0l30-26v52L38 8q-54 50-104 0z', '#8fb0bd') + C(-38, 2, 5, '#3a2a2a')], [0, who('oh')], [1, R(-34, -60, 68, 66, '#c0322b', 10) + R(-42, 4, 84, 20, '#e6bd62', 5) + R(-38, 24, 10, 42, '#e6bd62') + R(28, 24, 10, 42, '#e6bd62')], [0, who('gran')], [88, R(-70, 6, 140, 16, '#9aa1a6', 8) + R(-62, 0, 124, 8, '#b9bfc4', 4)], [0, who('min', .95)], [14, stageLamp(0, 0, '#ff7a5c', 1.3)], [237, G(0, 0, StkArt.star)], [0, who('jin')], [240, G(0, 0, StkArt.cloud)]];
  page2('Has it got a number?', back6b('#4a3f63', '#7a6f78', 214) + '<g id="pk"></g>', 'Anything with a number goes back in the box. Anything without one stays on the roof.', LR6('', 'In the box', 'It stays'), '0 20 760 310'); ov.classList.add('own', 'pack6');
  const h = hands(), tell = telling(lines, 40); let t = 0, n = 0, u = 0, out = 0, dir = 0, cl = 0, bad = 0, end = 0, packed = 0; mouse2((x, y, d) => { if (d) cl = x < 380 ? -1 : 1; });
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); u = Math.min(1, u + dt * 4); bad = Math.max(0, bad - dt * 2); const [num, art] = I[n % I.length], want = num ? -1 : 1, d = h.dir === 'left' ? -1 : h.dir === 'right' ? 1 : cl; cl = 0;
    if (out) { out += dt * 3; if (out >= 1) { out = 0; if (dir < 0) packed++; n++; u = 0; if (tell.over) { end = .01; Snd.fx('ok'); } } } else if (d && !end && t > .8 && u >= 1 && tell.ready()) { if (d === want) { dir = d; out = .01; Snd.fx(d < 0 ? 'pop' : 'click'); tell.pull(); } else { bad = 1; Snd.fx('click'); } }
    if (end) end += dt; head2(end ? 'All of it’s back' : `${packed} in the box`); q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', !end && !out && u >= 1 && tell.ready() && t > 2.4 && b.dataset.m === (want < 0 ? 'left' : 'right')));
    const x = 380 + dir * out * 236 + Math.sin(bad * 24) * 6, y = 160 - (1 - u) * 40 - Math.sin(out * Math.PI) * 60 + (dir < 0 ? out * 60 : out * 40);
    put2('#pk', G(664, 306, `<g transform="scale(1.1)">${Who.prop()}</g>`) + (end ? '' : G(x, y, `<g opacity="${u}">${art}` + (num ? G(46, 40, `<g transform="rotate(8)">${R(-26, -15, 52, 30, '#fffaf0', 4)}${T(0, 8, 20, num, '#d9322e')}</g>`) : '') + '</g>')) + crate(144, 'Bldg. 15'));
    return end > 1.6;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv();
}

// ---- Bora's hands are like ice again ----
async function rubTask(lines) {
  page2('', R(-1800, -900, 4400, 2400, '#141225') + [...Array(70)].map((_, i) => C(-500 + (i * 197.3) % 1760, -120 + (i * 61.8) % 330, i % 6 ? 1.3 : 2.2, '#fff', 'opacity=".5"')).join('') + '<g id="rb"></g>', 'Rub them warm, one way and then the other.', LR6('', '', ''), '0 20 760 310'); ov.classList.add('own', 'still', 'dark', 'rub6');
  const h = hands(), tell = telling(lines, 46); let t = 0, side = -1, x = 0, warm = 0, end = 0, cl = 0; mouse2((a, b, d) => { cl = a < 330 ? -1 : a > 430 ? 1 : 0; });
  const palm = (c, d) => P('M-46 20q-8-34 18-42l40-8q26 0 30 18l2 24q-6 22-40 24-40 2-50-16z', c) + [0, 1, 2, 3].map(i => L(`M${-16 + i * 15} ${-24 - (i % 3 ? 4 : 0)}q6-16 4-${26 + (i % 3 ? 6 : 0)}`, c, 14)).join('') + [0, 1, 2].map(i => L(`M${-9 + i * 15} -22v-14`, d, 2)).join('');
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); const d = Math.abs(h.x) > .4 ? Math.sign(h.x) : cl; x += ((d || 0) * 34 - x) * Math.min(1, dt * 7); if (d === side && Math.abs(x) > 22 && Math.sign(x) === d && !end) { side = -side; warm = Math.min(1, warm + .09); if (tell.pull() && tell.over) end = .01; } warm = Math.max(0, warm - dt * .02); if (end) end += dt;
    q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', !end && b.dataset.m === (side < 0 ? 'left' : 'right')));
    const mix = (a, b) => `rgb(${a.map((q, i) => Math.round(q + (b[i] - q) * warm)).join(',')})`, c = mix([150, 165, 196], [226, 178, 152]), e = mix([124, 140, 172], [196, 148, 124]);
    put2('#rb', P('M210 420L318 222l40 10-20 190z', '#cfcadb') + P('M550 420L442 222l-40 10 20 190z', '#cfcadb') + G(346, 196, palm(c, e)) + G(414, 198, `<g transform="scale(-1 1)">${palm(c, e)}</g>`) + P(`M${150 + x} -10L${286 + x} 116l30-30L${230 + x} -40z`, '#8a5468') + P(`M${610 - x} -10L${474 - x} 116l-30-30L${530 - x} -40z`, '#8a5468') + G(318 + x, 148, `<g transform="rotate(150) scale(-1.12 1.12)">${palm('#c9a08a', '#a67f6b')}</g>`) + G(442 - x, 148, `<g transform="rotate(-150) scale(1.12)">${palm('#c9a08a', '#a67f6b')}</g>`));
    return end > 1.8;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; ov.className = ''; closeOv();
}
darkGran = (old => async function () {
  const f = S.f; if (f.pak || f.gdone || f.blit || f.gtalk) return old(); const b = s => ['Bora', s], g = s => ['Grandma', s];
  await say('gran', is('mine') ? 'There you are. I had to look past that star all evening. Give me your hands. They’re like ice again.' : 'Come here. Your hands are like ice again.');
  await rubTask([b('It’s so dark. Even downstairs.'), g('It’s night. It’s been night the whole time. You just couldn’t see it for the lights.'), b('Were you really crying?'), g('Yes. They asked for happy ones. I just had the ones I had.'), ...(f.house === 0 ? [b('Did you mind, about the house? That there’s nobody?'), g('I’ve been turning it over all evening.')] : [b('I went in the house on the hill. There’s nobody there.'), g('…No. I don’t suppose there is.')]), g('All my life I’ve kept my voice down for them.'), ...(is('told') ? [b('I wrote it down, Grandma. What Min-ho said.'), g('I know you did. I’m not going to tell you that it’s all right. I’m going to sit here with you.')] : [])]);
  f.gtalk = 1; render(1); return old();
})(darkGran);
moonTask = (old => () => old([['Director', 'There is one up there already, but it isn’t in shot, and it won’t take direction.'], ['Director', 'This one’s been over every building in the district. It’s got a dent, but it doesn’t show from the front.']]))(moonTask);

// ---- along the front row with Leader Ri, saying good evening ----
const rowWalk = lines => strollTask({ cls: 'row6', head: 'The front row', done: 'Everybody is having a lovely time', start: 'Walk along the front row. Say good evening to everyone in it. They’ve been told that you’re surprised to see them.', key: 'Good evening!', dip: -.1, first: 440, every: 380, lines,
  wall: cam => R(-1800, -900, 4400, 2400, '#ffb089') + [...Array(12)].map((_, i) => { const x = -120 + i * 80 - cam % 80, k = i + Math.floor(cam / 80), y = 40 + (k * 37 % 5) * 12; return R(x, y, 80, 230, ['#ffd34d', '#f47fa0', '#7fd6b4', '#ffb84d', '#c78be0'][(k % 5 + 5) % 5], 0, 'opacity=".75"'); }).join('') + R(-1800, 256, 4400, 1300, '#8d7a7f') + R(-1800, 256, 4400, 8, '#0003'),
  stop: (i, ok, t) => { const k = ['jin', 'mrs', 'oh', 'gran'][i % 4], n = k === 'gran' ? 1.25 : 1; return G(0, 282 - (ok ? Math.abs(Math.sin(t * 5)) * 7 : 0), `<g transform="scale(${n})">${Who[k]()}</g>`) + stageLamp(52, 150 - (ok ? 30 : 0), ['#ff7a5c', '#ffb52e', '#ff6f91'][i % 3], .9); }, who: () => Who[is('blank') ? 'ri0' : 'ri']() });
D.ri = (old => async function () {
  const f = S.f; if (S.dark || S.strike || f.hri) return old.call(this); f.hri = 1; const r = s => [is('blank') ? 'A resident' : 'Leader Ri', s], b = s => ['Bora', s];
  await say('ri', is('blank') ? 'Good evening, Bora. I’m a resident.' : 'Good evening, Bora! I’m smiling. You may not be able to tell which one is me and which is the sticker.');
  await rowWalk(is('blank') ? [r('I’m told there’s a new Leader Ri. They kept the name, because of the stationery.'), r('They’re due at ten, once they’ve learned where the stairs are.'), r('It’s very relaxing, being a resident. You just stand here, and it’s somebody else’s fault.'), b('You look so rested!'), r('Don’t stop to think about it. I didn’t.')]
    : [r(is('told') ? 'Everyone’s here. I’ve a box for everyone, and there’s something in every box.' : is('cheerful') ? 'Your friend is in the front row. It’s an honor. I pinned the sash on myself. I pinned it… quite loosely.' : 'You’re over there, with the camera. Good. Stay near the equipment. They count the equipment.'), r('And you’re well? You’re sleeping?'), b('Eight hours, all of them happy!'), r('It isn’t for the form. …It’s also for the form.')]);
  warm(20); render(1); return old.call(this);
})(D.ri);

// ---- the city, looked at from the roof with its lights off ----
async function cityTask(lines) {
  page2('', '<defs><radialGradient id="gz6"><stop stop-color="#7a6a86" stop-opacity=".6"/><stop offset="1" stop-color="#7a6a86" stop-opacity="0"/></radialGradient></defs>' + R(-1800, -900, 4400, 2400, '#12132a') + '<g id="fr6"></g>', 'Look out over the city. It’s all still there.', BTN('left', '◀', '') + BTN('up', '▲', '') + BTN('down', '▼', '') + BTN('right', '▶', ''), '0 0 760 324');
  ov.classList.add('own', 'still', 'dark', 'far6'); const h = hands(), tell = telling(lines, 44), SPOT = [[588, 132], [668, 176], [96, 206], [196, 226], [138, 158], [470, 148], [560, 206], [716, 112], [52, 130], [232, 128], [506, 122], [640, 226]], found = []; let x = 380, y = 150, to = null, t = 0, i = 0, v = 0, end = 0; mouse2((a, b) => { to = [a, b]; });
  const block = (a, w, top, c) => R(a, top, w, 400, c) + [...Array(Math.floor(w / 24))].map((_, k) => [0, 1, 2, 3].map(q => R(a + 9 + k * 24, top + 14 + q * 27, 10, 13, '#0c0d1e')).join('')).join('');
  const back = [-802, 0, 802].map(o => [[-40, 118, 104], [84, 92, 132], [182, 104, 100], [292, 86, 150], [384, 74, 122], [464, 112, 118], [582, 78, 84], [666, 130, 96]].map(([a, w, top], k) => block(a + o, w, top, k % 2 ? '#1d1f3c' : '#191b35')).join('')).join('') + R(-1800, 236, 4400, 30, '#20264a') + [...Array(40)].map((_, k) => L(`M${-820 + k * 61} ${246 + k % 3 * 6}h26`, '#2d3563', 3)).join('');
  const lamp = (a, b, k) => C(a, b, 26, '#ffb95e', `opacity="${(.2 * k).toFixed(2)}"`) + `<g opacity="${k.toFixed(2)}">${R(a - 5, b - 7, 10, 14, '#ffd98a', 4)}</g>`;
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); if (h.x || h.y) to = null; let vx = h.x, vy = h.y; if (to) { const d = Math.hypot(to[0] - x, to[1] - y); if (d > 6) { vx = (to[0] - x) / d; vy = (to[1] - y) / d; } } x = lim6(x + vx * 250 * dt, 30, 730); y = lim6(y + vy * 220 * dt, 70, 240);
    const s = SPOT[i]; if (s && !end) { if (Math.hypot(s[0] - x, s[1] - y) < 42) { v = Math.min(1, v + dt * 1.5); if (v >= 1 && tell.ready() && t > 1.4) { found.push(s); i++; v = 0; Snd.note([392, 440, 523, 587][i % 4], Snd.now(), .7, .03, 'sine'); tell.pull(); if (tell.over || i >= SPOT.length) end = .01; } } else v = Math.max(0, v - dt * .5); } if (end) end += dt;
    put2('#fr6', `<g data-gx="${x}" data-gy="${y}"></g>` + (s && !end ? `<g data-st="1" data-sx="${s[0]}" data-sy="${s[1]}"></g>` : '') + back + `<circle cx="${x}" cy="${y}" r="88" fill="url(#gz6)"/>` + found.map(([a, b], k) => lamp(a, b, .84 + .14 * Math.sin(t * 2.4 + k * 1.9))).join('') + (s && !end ? lamp(s[0], s[1], .14 + .08 * Math.sin(t * 3) + v * .7) : '')
      + P('M-1800 292h4400v900h-4400z', '#090a16') + `<g opacity=".8">${G(330, 330, `<g transform="scale(.95)">${Who.gran()}</g>`) + G(424, 332, hero())}</g>`);
    return end > 3;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; ov.className = ''; closeOv(); return found.length;
}
