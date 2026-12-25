// The hands-on parts of act six. Each resolves when it is finished.
const $ = q => document.querySelector(q);
// A pause that never ends if the player has left for the title screen, so an old scene can't talk over a new one.
const wait = ms => { const my = run; return new Promise(r => setTimeout(() => { if (my === run) r(); }, ms)); };
const ov = $('#ov');
function openOv(html) { $('#note').textContent = ''; ov.innerHTML = html; ov.hidden = false; }
function closeOv() { ov.hidden = true; ov.innerHTML = ''; }
const press = b => new Promise(r => b.addEventListener('click', r, { once: true }));
const cap = t => { const c = ov.querySelector('.cap'); if (c) c.textContent = t; };
const live = my => my === run && !ov.hidden;
// where a pointer is, in the drawing's own units
const at = (svg, e) => { const r = svg.getBoundingClientRect(), v = svg.viewBox.baseVal, k = Math.min(r.width / v.width, r.height / v.height); return [(e.clientX - r.left - (r.width - v.width * k) / 2) / k + v.x, (e.clientY - r.top - (r.height - v.height * k) / 2) / k + v.y]; };

// hold a button for ms; onLetGo(fraction) if released early
function hold(btn, ms, onLetGo) {
  return new Promise(res => {
    let t0 = 0, raf = 0; const bar = btn.querySelector('i');
    const go = e => { if (t0 || (e.type === 'keydown' && (e.repeat || !/^( |Enter)$/.test(e.key)))) return; if (e.type === 'keydown') e.preventDefault(); t0 = performance.now(); step(); };
    const step = () => { const p = (performance.now() - t0) / ms; bar.style.transform = `scaleX(${Math.min(1, p)})`; if (p >= 1) { t0 = 0; off(); res(); } else raf = requestAnimationFrame(step); };
    const up = () => { if (!t0) return; cancelAnimationFrame(raf); const p = (performance.now() - t0) / ms; t0 = 0; bar.style.transform = 'scaleX(0)'; onLetGo(p); };
    const off = () => { removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
    btn.addEventListener('pointerdown', go); btn.addEventListener('keydown', go); btn.addEventListener('keyup', up); btn.addEventListener('blur', up);
    btn.addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
  });
}

// ---------------- before the camera comes ----------------
// Five things to eat, a very long table, and a lens.
async function feastTask() {
  const my = run, F = [['buns', 80, -60], ['pears', 56, 250], ['bowls', 52, -210], ['persimmon', 42, 90], ['fish', 98, 170]].map(a => ({ k: a[0], w: a[1], x: a[2] }));
  const LONG = 280; let zoom = 1, moved = 0, done;
  openOv(`<h2>Help the feast look bigger</h2><div class="pic"><svg id="vf" viewBox="0 0 600 300" width="600"></svg></div><p class="cap">Drag the food together, so no empty table shows. This is all of the food, and it is plenty.</p><div class="row"><label for="zm">Camera closer</label><input id="zm" type="range" min="1" max="2.6" step="0.02" value="1"></div><button id="ok" hidden>Perfect abundance!</button>`);
  const svg = $('#vf'), fin = new Promise(r => done = r);
  svg.innerHTML = `<defs><clipPath id="vc"><rect width="600" height="262" rx="10"/></clipPath></defs><g clip-path="url(#vc)">${R(0, 0, 600, 262, '#ff9d7e')}<g id="w"></g></g>${L('M20 48V20h34M546 20h34v28M20 214v28h34M546 242h34v-28', '#fff', 4)}${C(566, 40, 6, '#ff3b30')}<text id="ab" x="300" y="290" font-size="22" text-anchor="middle" fill="#3a2430" font-family="Jua"></text>`;
  const w = svg.querySelector('#w');
  w.innerHTML = R(-LONG - 20, 170, LONG * 2 + 40, 120, '#fff1e0') + R(-LONG - 20, 166, LONG * 2 + 40, 9, '#ffe2c4') + F.map(f => `<g class="fd" data-k="${f.k}" tabindex="0" role="slider" aria-label="${f.k}" aria-valuenow="0"><rect x="${-f.w / 2 - 6}" y="-74" width="${f.w + 12}" height="86" fill="#fff" opacity="0"/>${food[f.k](0, 0)}</g>`).join('');
  const cover = () => { const half = 300 / zoom / 1.0, a = Math.max(-half, -LONG), b = Math.min(half, LONG); let got = 0; for (let x = a; x < b; x += 2) if (F.some(f => Math.abs(x - f.x) <= f.w / 2 + 4)) got += 2; return Math.min(1, got / (b - a)); };
  const draw = () => {
    w.setAttribute('transform', `translate(300 ${120 + 60 / zoom - 36 * (zoom - 1)}) scale(${zoom}) translate(0 -130)`);
    F.forEach((f, i) => { const g = w.querySelectorAll('.fd')[i]; g.setAttribute('transform', `translate(${f.x} 172)`); g.setAttribute('aria-valuenow', Math.round(f.x)); });
    const c = cover(); svg.querySelector('#ab').textContent = c > .985 ? 'Abundance 100%' : `Abundance ${Math.floor(c * 100)}%`; $('#ok').hidden = c <= .985;
    if (c > .985) cap('There! No one has ever seen this much food from this close.'); else if (moved > 7 && zoom < 1.2) cap('There isn\'t any more food. There could be less table. Try the camera.'); else if (zoom > 1.2) cap('Closer is always more. Keep going, and mind the gaps.');
  };
  let drag = null;
  w.querySelectorAll('.fd').forEach((g, i) => {
    g.onpointerdown = e => { e.preventDefault(); drag = { i, dx: F[i].x - (at(svg, e)[0] - 300) / zoom }; svg.setPointerCapture(e.pointerId); Snd.fx('pop'); };
    g.onkeydown = e => { const d = { ArrowLeft: -8, ArrowRight: 8 }[e.key]; if (!d) return; e.preventDefault(); F[i].x = Math.max(-LONG, Math.min(LONG, F[i].x + d)); moved += .3; draw(); };
  });
  svg.onpointermove = e => { if (!drag) return; F[drag.i].x = Math.max(-LONG, Math.min(LONG, (at(svg, e)[0] - 300) / zoom + drag.dx)); draw(); };
  svg.onpointerup = svg.onpointercancel = () => { if (drag) moved++; drag = null; draw(); };
  $('#zm').oninput = e => { zoom = +e.target.value; draw(); }; $('#ok').onclick = done; draw();
  await fin; if (!live(my)) return never(); Snd.fx('ok'); closeOv();
}

// One moon is needed. There are two.
async function moonTask() {
  const my = run; let y = 250, up = false, real = 0;
  const art = () => `<svg viewBox="0 0 600 300" width="600">${R(0, 0, 600, 300, '#22213f', 10)}${[...Array(26)].map((_, i) => C((i * 97) % 600, (i * 53) % 200, 1.3, '#fff', 'opacity=".5"')).join('')}
    ${real ? `<g class="hs" id="rm" tabindex="0" role="button" aria-label="The moon in the sky">${C(450, 80, 60, '#f3efdc', 'opacity=".1"') + C(450, 80, 36, '#f3efdc') + C(438, 70, 7, '#dcd6bd') + C(462, 92, 9, '#dcd6bd')}</g>` : ''}
    ${C(180, 90, 46, 'none', 'stroke="#fff" stroke-width="3" stroke-dasharray="7 8" opacity=".8"')}<g id="fm" class="hs" tabindex="0" role="button" aria-label="The moon on a pole">${L(`M180 ${y}V320`, '#8a5c3b', 7) + C(180, y, 62, '#fff3b0', 'opacity=".25"') + C(180, y, 40, '#ffe58a') + smile(180, y - 2, 1.4)}</g></svg>`;
  openOv(`<h2>Put up the moon</h2><div class="pic"></div><p class="cap">Hold the rope to raise it. Let go when it fills the circle.</p><button class="hold"><i></i>Hold the rope</button>`);
  const pic = ov.querySelector('.pic'), b = ov.querySelector('.hold'), draw = () => pic.innerHTML = art(); draw();
  await new Promise(res => {
    let last = performance.now(), told = 0;
    const dn = e => { if (e.type === 'keydown') { if (!/^( |Enter)$/.test(e.key)) return; e.preventDefault(); } if (!up) Snd.fx('creak'); up = true; }, of = () => up = false;
    b.onpointerdown = dn; b.onkeydown = dn; b.onkeyup = of; b.onblur = of; b.oncontextmenu = e => e.preventDefault(); addEventListener('pointerup', of); addEventListener('pointercancel', of);
    const step = n => {
      if (!live(my)) return; const d = Math.min(.05, (n - last) / 1000); last = n; y += up ? -62 * d : (y < 250 ? 9 * d : 0); y = Math.max(28, Math.min(250, y));
      if (y < 60 && !told) { told = 1; cap('A little lower. It has never been that high.'); }
      draw(); if (!up && Math.abs(y - 90) < 9) { y = 90; draw(); removeEventListener('pointerup', of); removeEventListener('pointercancel', of); return res(); } requestAnimationFrame(step);
    }; requestAnimationFrame(step);
  });
  Snd.fx('ok'); b.remove(); cap('Beautiful. It is always full, and it runs off the generator.'); await wait(2600); if (!live(my)) return never();
  real = 1; draw(); Snd.fx('pop'); cap('Oh. There are now two moons. Please keep the right one.');
  let tries = 0;
  await new Promise(res => { const bind = () => {
    const pick = (el, f) => { el.onclick = f; el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; };
    pick($('#fm'), () => { Snd.fx('click'); cap(++tries > 1 ? 'This one is staying. Please choose again, and choose the other one.' : 'Yes, that is the right one! So it is the other one that should go.'); });
    pick($('#rm'), res);
  }; bind(); });
  Snd.fx('pop'); pic.querySelector('svg').insertAdjacentHTML('beforeend', `<g transform="translate(450 84)" class="land"><g class="pl"><g class="ol">${StkArt.cloud}</g>${StkArt.cloud}</g></g>`);
  ov.insertAdjacentHTML('beforeend', '<button>One moon!</button>'); cap('A cloud has been put in front of it. The sky is much clearer now.');
  await press(ov.lastElementChild); closeOv();
}

// The form says forty.
async function countTask(form) {
  const my = run, need = 40; let n = 0;
  const mini = (w, x, y, s = .55) => G(x, y, `<g transform="scale(${s})">${Who[w]()}</g>`);
  const I = [
    ['Grandma Sun-hee.', 1, mini('gran', 330, 270)], ['Comrade Jin, who counts as one, reluctantly.', 1, mini('jin', 214, 262)], ['Mr. Oh.', 1, mini('oh', 258, 262)], ['Mrs. Oh and the baby. The baby is a full resident.', 2, mini('mrs', 288, 262, .5)],
    form === 'blank' ? ['A resident, formerly somebody.', 1, mini('ri0', 150, 266)] : ['Leader Ri, holding still to help.', 1, mini('ri', 150, 266)],
    form === 'told' ? ['Min-ho. He is smiling, so he is here.', 1, G(100, 236, `<g transform="scale(.42)">${StkArt.boy}</g>`)] : ['Min-ho.', 1, mini('min', 100, 272)],
    form === 'mine' ? ['You are counting, so you cannot be counted. A star has been counted instead.', 1, G(390, 254, `<g transform="scale(.6)">${StkArt.star}</g>`)] : ['You! You are here too.', 1, mini('bora', 390, 274)],
    ['Nabi. She was counted once for each foot.', 4, mini('nabi', 440, 274, .6), 1], ['Cardboard neighbors. They always come when asked.', 12, G(530, 276, [0, 1, 2].map(i => G(i * 20 - 20, -i * 3, P('M-15 0v-42q-5-18 15-20 20 2 15 20V0z', ['#e9c9b2', '#d9b8c4', '#c5d3c0'][i]) + C(0, -45, 11, '#f3dcc4') + smile(0, -46, .45))).join('')), 1],
    ['Three coats on the washing line. There is nobody in them tonight.', 3, G(505, 96, L('M-66-20Q0-6 66-24', '#d9d4dd', 2) + ['#a2566a', '#75805e', '#4a7fb0'].map((c, i) => P(`M${-52 + i * 38}-14h26l5 38-6 2-3-10v30h-20v-30l-3 10-6-2z`, c)).join('')), 1],
    ['Everybody\'s shadow. That is a second neighbor each.', 9, G(250, 284, E(0, 0, 176, 8, '#120f1f', 'opacity=".55"')), 1],
    ['Lanterns. Somebody must be holding them.', 3, G(60, 60, stageLamp(-30, 0, '#ff7a5c', .7) + stageLamp(0, 6, '#ffb52e', .7) + stageLamp(30, 0, '#ff6f91', .7)), 1],
    ['An umbrella, by the wall. One.', 1, G(566, 200, L('M0 0V-62q0-9 8-9', '#4a3a3a', 4) + P('M-5-4L-9-48q9-9 18 0L5-4z', '#3c4c7c')), 2]];
  openOv(`<h2>Count everybody</h2><div class="pic"><svg viewBox="0 0 600 300" width="600">${R(0, 0, 600, 200, '#4a3f63', 10) + R(0, 190, 600, 110, '#7a6f78') + R(0, 184, 600, 9, '#9a929d')}${I.map((a, i) => `<g class="cnt ${a[3] ? 'more' : ''}" data-i="${i}" tabindex="0" role="button" aria-label="Count ${a[0].split(/[.,!]/)[0]}">${a[2]}</g>`).join('')}</svg></div><p class="cap">The form says that all 40 residents are here. Tap each one to count them.</p><div class="tally">0 of 40</div>`);
  let more = 0; ov.querySelectorAll('.more').forEach(e => e.classList.add('wait'));
  await new Promise(res => ov.querySelectorAll('.cnt').forEach(g => {
    const f = () => {
      const a = I[g.dataset.i]; if (g.classList.contains('got') || g.classList.contains('wait')) return; g.classList.add('got'); n += a[1]; Snd.fx('pop'); $('.tally').textContent = `${n} of ${need}`; cap(a[0] + (a[1] > 2 ? ` That's ${a[1]}.` : ''));
      if (!more && !I.some((b, i) => !b[3] && !ov.querySelector(`[data-i="${i}"]`).classList.contains('got'))) { more = 1; setTimeout(() => { if (!live(my)) return; cap(`That is everyone, and it is ${n}. Please count more thoroughly.`); ov.querySelectorAll('.more').forEach(e => e.classList.remove('wait')); }, 1700); }
      if (n >= need) res();
    }; g.onclick = f; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } };
  }));
  Snd.fx('ok'); await wait(1300); if (!live(my)) return never(); cap('Forty of forty! Attendance is perfect, and nobody is missing.'); ov.insertAdjacentHTML('beforeend', '<button>Sign for them all</button>'); await press(ov.lastElementChild); closeOv();
}

// ---------------- the festival ----------------
// Lantern wave. The tune is the one that has been playing all week.
async function waveTask(o) {
  const my = run, LANE = [150, 300, 450], names = ['Left', 'Up', 'Right'], tune = Snd.tune, step = 270, rounds = o.rounds;
  const N = []; for (let r = 0; r < rounds; r++) tune.forEach((t, i) => { if (t === '.') return; const every = [6, 3, 3][r] || 3; if (i % every) { if (!(r > 1 && i % 6 === 5)) return; } N.push({ b: r * tune.length + i, l: +t < 4 ? 0 : +t < 6 ? 1 : 2 }); });
  openOv(`<h2>${o.title}</h2><div class="pic"><canvas width="1200" height="600" aria-label="Lanterns fall in three lanes. Press left, up or right as each reaches the line."></canvas></div><p class="cap">${o.cap}</p><div class="row pads">${names.map((t, i) => `<button data-l="${i}">${['◀', '▲', '▶'][i]} ${t}</button>`).join('')}</div>`);
  const cv = ov.querySelector('canvas'), x = cv.getContext('2d'); x.scale(2, 2); let hit = 0, missed = 0, dir = 1, lean = 0, flash = 0, word = '';
  const lead = 2400; if (Snd.ctx && Snd.ctx.state === 'running') Snd.band.wave(lead / 1000, rounds); const t0 = performance.now() + lead;
  const whisper = ['Mr. Oh whispers: "Left."', 'Grandma whispers: "Up, now."', 'Mrs. Oh whispers: "Right. We practised."'];
  const lamp = (px, py, c, a, sc = 1) => { x.save(); x.translate(px, py); x.rotate(a); x.scale(sc, sc); x.fillStyle = c; x.globalAlpha = .22; x.beginPath(); x.arc(0, 0, 34, 0, 7); x.fill(); x.globalAlpha = 1; x.beginPath(); x.moveTo(-14, -18); x.lineTo(14, -18); x.quadraticCurveTo(24, 0, 14, 18); x.lineTo(-14, 18); x.quadraticCurveTo(-24, 0, -14, -18); x.fill(); x.fillStyle = '#7d3b3b'; x.fillRect(-10, -23, 20, 5); x.fillRect(-10, 18, 20, 5); x.fillStyle = '#3a2430'; x.beginPath(); x.arc(-5, -3, 2, 0, 7); x.arc(5, -3, 2, 0, 7); x.fill(); x.strokeStyle = '#3a2430'; x.lineWidth = 1.800; x.beginPath(); x.arc(0, 1, 5, .3, 2.8); x.stroke(); x.restore(); };
  const go = l => { const now = performance.now() - t0; Snd.fx('tap'); const c = N.filter(n => !n.d && Math.abs(n.b * step - now) < 240).sort((a, b) => Math.abs(a.b * step - now) - Math.abs(b.b * step - now))[0]; flash = 1; word = 'Perfect!'; if (c && c.l === l) { c.d = 1; hit++; if (o.solo) dir = l; } };
  ov.querySelectorAll('[data-l]').forEach(b => b.onpointerdown = e => { e.preventDefault(); go(+b.dataset.l); });
  ov.querySelectorAll('[data-l]').forEach(b => b.onclick = e => { if (!e.detail) go(+b.dataset.l); });
  const key = e => { const l = { ArrowLeft: 0, ArrowUp: 1, ArrowRight: 2 }[e.key]; if (l === undefined || e.repeat) return; e.preventDefault(); go(l); }; addEventListener('keydown', key);
  const end = N.at(-1).b * step + 1500, cols = ['#ff7a5c', '#ffb52e', '#ff6f91'];
  await new Promise(res => { const f = () => {
    if (!live(my)) { removeEventListener('keydown', key); return; }
    const now = performance.now() - t0; x.fillStyle = '#4a2a4e'; x.fillRect(0, 0, 600, 300); x.fillStyle = '#ff9d7e'; x.fillRect(0, 0, 600, 74);
    const cur = N.filter(n => n.b * step <= now + 40).at(-1); if (cur) dir = cur.l; lean += ((dir - 1) * .5 - lean) * .18;
    for (let i = 0; i < 9; i++) lamp(60 + i * 60, 42 - (dir === 1 && cur ? 8 : 0), cols[i % 3], lean, .8);
    LANE.forEach((l, i) => { x.fillStyle = '#ffffff14'; x.fillRect(l - 46, 74, 92, 226); }); x.fillStyle = '#ffd34d'; x.fillRect(90, 250, 420, 5);
    for (const n of N) { const y = 250 - (n.b * step - now) * .1; if (n.d || y < 70 || y > 320) continue; if (y > 285 && !n.m) { n.m = 1; missed++; if (missed % 4 === 1) cap(whisper[n.l]); } lamp(LANE[n.l], y, cols[n.l], 0, 1); }
    if (flash > 0) { x.globalAlpha = flash; x.fillStyle = '#fff'; x.font = '30px Jua, sans-serif'; x.textAlign = 'center'; x.fillText(word, 300, 180); x.globalAlpha = 1; flash -= .03; }
    if (now < 0) { x.fillStyle = '#fff'; x.font = '44px Jua, sans-serif'; x.textAlign = 'center'; x.fillText(Math.ceil(-now / 800), 300, 180); }
    if (now > end) { removeEventListener('keydown', key); return res(); } requestAnimationFrame(f);
  }; f(); });
  Snd.fx('ok'); S.waves = (S.waves || 0) + hit;
  openOv(`<h2>Perfect!</h2><div class="pic"><svg viewBox="0 0 600 260" width="600">${R(0, 0, 600, 260, '#ff9d7e', 12)}${[...Array(9)].map((_, i) => stageLamp(60 + i * 60, 70 + i % 2 * 14, ['#ff7a5c', '#ffd34d', '#ff6f91'][i % 3], 1)).join('')}${T(300, 216, 34, `${N.length} of ${N.length} together`, '#7d2a2a')}</svg></div><p class="cap">${hit > N.length * .8 ? 'You waved as one person. That person did very well.' : 'Everybody waved as one, including the times you waved as another one.'}</p><button>Bow to the camera</button>`);
  await press(ov.querySelector('button')); closeOv();
}

// The bulbs are hungry. The building has some electricity left in it.
async function switchTask() {
  const my = run, B = [['The stairs', 9, 'The stairs are off. Everybody knows how many there are.'], ['Water pump', 12, 'The pump is off. It hardly noticed.'], ['Elevator', 0, 'The elevator was not using any. It was a very easy sacrifice.'], ['Bakery oven', 14, 'The oven is off. Comrade Jin\'s dough will just have to be patient.'], ['301, reading lamp', 6, 'A boy was in the middle of a page. Now he can imagine the end.'], ['303', 8, 'The accordion does not run on electricity, but it has stopped as well.'], ['502', 10, 'Min-ho\'s father works nights, so he won\'t need to see it.'], ['101, the baby\'s heater', 11, 'The baby is up here with everyone, keeping warm by being held.'], ['302, your kitchen', 10, 'Your kitchen is off. You will be up here being warm anyway.'], ['The hill', -1, 'This one is painted on. It is always on, so it doesn\'t need a switch.']]; let n = 20;
  openOv(`<h2>Give the festival some light</h2><div class="pic brk"><div class="grid">${B.map((b, i) => `<button data-i="${i}" aria-pressed="true"><u></u>${b[0]}</button>`).join('')}</div></div><p class="cap">The lanterns are flickering. Switch something off downstairs, so that they can have it.</p><div class="fest">Festival <b>20%</b><i><u style="width:20%"></u></i></div>`);
  await new Promise(res => ov.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    const a = B[b.dataset.i]; if (b.classList.contains('off')) return cap('It is already helping.'); Snd.fx('click'); if (a[1] < 0) return cap(a[2]);
    b.classList.add('off'); b.setAttribute('aria-pressed', 'false'); n += a[1]; ov.querySelector('.fest b').textContent = n + '%'; ov.querySelector('.fest i u').style.width = n + '%'; cap(a[2]);
    if (n >= 100) setTimeout(res, 2400); else if (n > 86) cap(a[2] + ' Nearly there!');
  }));
  if (!live(my)) return never(); Snd.fx('ok'); cap('100%! Building 14 has never been so bright, on the outside of the top.'); ov.insertAdjacentHTML('beforeend', '<button>Glow!</button>'); await press(ov.lastElementChild); closeOv();
}

// The director says you can say anything you like.
async function subtitleTask(form) {
  const my = run, mineView = form === 'mine';
  const view = (sub, talk) => `<svg viewBox="0 0 600 320" width="600"><defs><clipPath id="sc"><rect width="600" height="320" rx="12"/></clipPath></defs><g clip-path="url(#sc)">${R(0, 0, 600, 320, '#ff9d7e')}${[...Array(14)].map((_, i) => `<path d="M300 330L275-300h50z" fill="#ffb691" transform="rotate(${i * 26} 300 330)"/>`).join('')}${stageLamp(90, 40, '#ff7a5c', 1.2)}${stageLamp(510, 40, '#ffb52e', 1.2)}${mineView ? G(300, 210, `<g transform="scale(1.7)">${StkArt.star}</g>`) : `<g transform="translate(300 372) scale(1.75)" class="${talk ? 'talk1' : ''}">${Who.bora()}</g>`}${R(0, 268, 600, 52, '#1a1226', 0, 'opacity=".78"')}<text x="300" y="301" font-size="21" text-anchor="middle" fill="#ffe58a" font-family="Jua">${sub}</text></g>${L('M20 46V20h30M550 20h30v26', '#fff', 4)}${C(560, 44, 6, '#ff3b30')}</svg>`;
  const Q = [
    ['How do you feel tonight?', [['I\'m cold.', 'Tonight my heart is a stove.'], ['My feet hurt.', 'I could stand here forever.'], ['I\'d like to go in now.', 'I never want this to end.']]],
    ['And what did you have for supper?', [['Half a bun.', 'We were given everything.'], ['What did you have?', 'There was enough for all of us.'], ['It was wax. I checked.', 'It looked delicious.']]],
    ['Is there somebody you wish could see this?', [['Yes.', 'Yes.'], ['He\'d have brought his radio.', 'The whole world is listening.'], ['I\'m not supposed to say.', 'There are no words for my joy.']]],
    ['Last one. What\'s in the house on the hill?', [['Everything we ever made.', 'Everything we could ever want.'], ['There\'s nobody in it.', 'There is room in it for everybody.'], ['Our lights.', 'Our light.']]]];
  const after = ['', 'Behind the camera, nobody moves.', 'Grandma is looking at the floor.', 'Comrade Jin drops a tray. It bounces. It is a very good tray.'];
  let first = 1;
  for (let i = 0; i < Q.length; i++) {
    openOv(`<h2>${Q[i][0]}</h2><div class="pic">${view(first ? '(sound will be added later)' : '…', 0)}</div><p class="cap">${first ? 'Say anything you like! Only your mouth is being filmed.' : 'Anything at all!'}</p><div class="row">${Q[i][1].map((a, j) => `<button data-j="${j}">${a[0]}</button>`).join('')}</div>`); first = 0;
    const j = await new Promise(r => ov.querySelectorAll('[data-j]').forEach(b => b.onclick = () => r(+b.dataset.j))); if (!live(my)) return never();
    S.subs = (S.subs || []).concat(j); Snd.fx('bora');
    openOv(`<h2>${Q[i][0]}</h2><div class="pic">${view('…', 1)}</div><p class="cap said">“${Q[i][1][j][0]}”</p><div class="row"></div>`); await wait(1700); if (!live(my)) return never();
    ov.querySelector('.pic').innerHTML = view(Q[i][1][j][1], 0); Snd.fx('ok'); await wait(1300); if (!live(my)) return never();
    ov.querySelector('.row').innerHTML = `<button>${i < 3 ? 'Next question' : 'Thank you'}</button>`; if (after[i]) { const c = ov.querySelector('.cap'); c.classList.remove('said'); c.textContent = after[i]; } await press(ov.querySelector('.row button'));
  }
  closeOv(); return S.subs.at(-1);
}

// The fireworks will be added. Please look at where they will be.
async function fireTask() {
  const my = run, calls = ['Up there! On the left!', 'Another! Higher! It\'s red!', 'Boom. Big one. Everybody say ah.', 'Boom. Over the city, please.', 'That one\'s in the shape of a flower!', 'Boom, boom. Two at once, if you can.', 'And one you can hear but not see.', 'The crowd goes wild. That\'s you.', 'Biggest one of the night, right in the middle!'];
  openOv(`<h2>Enjoy the fireworks</h2><div class="pic"><svg id="fw" viewBox="0 0 600 300" width="600" tabindex="0" role="button" aria-label="Empty sky. Tap to look at a firework.">${R(0, 0, 600, 300, '#17162e', 10)}<g id="fg"></g>${P('M0 300v-34h70v-22h54v30h66v-40h48v44h80v-26h60v20h70v-40h52v34h100v34z', '#0e0d1e')}</svg></div><p class="cap">The fireworks will be added afterwards. Tap the sky where you would like to see one.</p><div class="tally"></div>`);
  let n = 0; const fg = $('#fg'), sv = $('#fw');
  await new Promise(res => {
    const boom = (x, y) => { if (n >= calls.length) return; const k = ['boomA', 'boomB', 'boomC'][n % 3], sc = n === calls.length - 1 ? 2.6 : n === 6 ? 0 : .8 + Math.random() * .5; if (sc) fg.insertAdjacentHTML('beforeend', `<g transform="translate(${x} ${y}) scale(${sc})" class="land"><g class="pl"><g class="ol">${StkArt[k]}</g>${StkArt[k]}</g></g>`); Snd.fx('dir'); Snd.fx('pop'); n++; if (n < calls.length) cap(`"${calls[n]}"`); else setTimeout(res, 900); };
    sv.onclick = e => { const p = at(sv, e); boom(Math.max(40, Math.min(560, p[0])), Math.max(40, Math.min(215, p[1]))); };
    sv.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); boom(80 + (n * 173) % 460, 60 + (n * 71) % 130); } };
    cap(`"${calls[0]}" The fireworks will be added afterwards, so tap the sky to look at one.`);
  });
  if (!live(my)) return never(); Snd.fx('ok'); cap('The best fireworks ever seen in this sky! None of them made a sound.'); ov.insertAdjacentHTML('beforeend', '<button>Ah!</button>'); await press(ov.lastElementChild); closeOv();
}

// ---------------- after the camera has gone ----------------
const nightBox = (inner, h = 320) => `<svg viewBox="0 0 600 ${h}" width="600"><defs>${glow}</defs>${inner}</svg>`;
// Fold the certificate into something useful.
async function foldTask() {
  const my = run, crease = (x1, y1, x2, y2) => L(`M${x1} ${y1}L${x2} ${y2}`, '#ffcf7a', 5, 'stroke-dasharray="3 11" class="crs"');
  const paper = (x, y, w, h) => R(x, y, w, h, '#efe3c4', 1);
  const V = [
    paper(190, 40, 220, 240) + R(202, 52, 196, 216, 'none', 1, 'stroke="#c9a24a" stroke-width="4"') + T(300, 110, 30, '감사장', '#b03a2e') + T(300, 150, 16, 'With gratitude, on behalf', '#6b5a48') + T(300, 172, 16, 'of a Special Guest', '#6b5a48') + C(300, 222, 20, '#b03a2e', 'opacity=".75"') + crease(300, 40, 300, 280),
    paper(190, 40, 110, 240) + P('M300 40l12 6v228l-12 6z', '#cdbf9b') + crease(190, 160, 300, 160),
    paper(190, 100, 110, 120) + P('M190 220h110l8 8H198z', '#cdbf9b') + [0, 1, 2, 3].map(i => crease(212 + i * 22, 118, 212 + i * 22, 184)).join(''),
    paper(190, 100, 110, 120) + [0, 1, 2, 3].map(i => L(`M${212 + i * 22} 112v78`, '#17131f', 4)).join('') + crease(190, 100, 300, 100),
    G(300, 270, `<g transform="scale(3.6)">${Lan.bora().replace(/<g class="fl">.*?<\/g>/, '').replace(C(0, -26, 60, 'url(#gl)'), '')}</g>`)];
  const c = ['It\'s good thick paper. It always is.', 'In half again.', 'Little cuts along the fold. Grandma\'s thumbnail will do for scissors.', 'Now open it out and bring the edges round.', 'It\'s a bit crooked.'], b = ['Fold it', 'Fold it', 'Cut it', 'Open it', 'Hold it up'];
  for (let i = 0; i < V.length; i++) { openOv(`<h2></h2><div class="pic">${nightBox(V[i])}</div><p class="cap">${c[i]}</p><button>${b[i]}</button>`); if (i === 4) ov.querySelector('.pic').style.opacity = .8; const svg = ov.querySelector('svg'); await new Promise(r => { ov.querySelector('button').onclick = r; svg.style.cursor = 'pointer'; svg.onclick = r; }); if (!live(my)) return never(); Snd.fx('peel'); }
  closeOv();
}

// Keep your hand between the wind and the match.
async function windTask() {
  const my = run; let tries = 0;
  for (;;) {
    openOv(`<h2></h2><div class="pic"></div><p class="cap">${tries ? 'Watch the way the smoke leans. Put your hand on the side the wind comes from.' : 'The wind keeps changing its mind. Keep your hand on the side it comes from.'}</p><div class="row pads"><button data-s="-1">Left hand</button><button data-s="1">Right hand</button></div>`);
    const pic = ov.querySelector('.pic'); let side = -1, wind = -1, next = 2.6, str = .75, t = 0, lean = 0, catchp = 0, last = performance.now(); const ease = 1 / (1 + tries * .7); Snd.fx('match');
    const set = v => side = v; ov.querySelectorAll('[data-s]').forEach(b => { b.onclick = () => set(+b.dataset.s); }); const key = e => { if (e.key === 'ArrowLeft') set(-1); if (e.key === 'ArrowRight') set(1); }; addEventListener('keydown', key);
    pic.onpointerdown = pic.onpointermove = e => { const r = pic.getBoundingClientRect(); if (e.type === 'pointerdown' || e.pointerType === 'mouse') set(e.clientX < r.left + r.width / 2 ? -1 : 1); };
    const won = await new Promise(res => { const f = n => {
      if (!live(my)) { removeEventListener('keydown', key); return; }
      const d = Math.min(.05, (n - last) / 1000); last = n; t += d; next -= d; if (next < 0) { wind = Math.random() < .75 ? -wind : wind; next = 1.5 + Math.random() * 1.9; Snd.lev('windG', .1 + Math.random() * .16, .5); }
      const safe = side === wind; str += (safe ? .3 : -.42 * ease) * d; str = Math.min(1, str); if (safe) catchp += d / 13; lean += ((safe ? wind * -.12 : wind * -.8) - lean) * .12;
      const hand = s => `<g transform="translate(${300 + s * 74} 210) scale(${s} 1)" opacity="${side === s ? 1 : .13}">${P('M34 70q22-60 6-96-6-34-22-34-12 2-10 26-14 8-14 30 2 40 6 74z', '#d9a583') + L('M8-28q-6 24-2 44M18-46q-6 30-2 60', '#b98463', 3)}</g>`;
      pic.innerHTML = nightBox(R(0, 0, 600, 320, '#100d1a') + C(300, 190, 40 + 130 * str, 'url(#gl)') + [...Array(9)].map((_, i) => { const p = ((t * (.5 + i * .07) + i * .37) % 1), x = wind < 0 ? p * 600 : 600 - p * 600; return L(`M${x} ${34 + i * 32}h${-wind * -46}`, '#8fa3c0', 2, `opacity="${.45 * Math.sin(p * 3.14)}"`); }).join('') + G(300, 268, `<g transform="scale(2.300)">${Lan.bora().replace(/<g class="fl">.*?<\/g>/, '').replace(C(0, -26, 60, 'url(#gl)'), '')}</g>`).replace('<g ', `<g opacity="${.35 + catchp * .65}" `) + `<g transform="translate(300 196) rotate(${lean * 57}) scale(${.5 + str * 1.3})">${P('M0-40q16 22 0 40-16-16 0-40z', '#ffc85a') + P('M0-20q7 10 0 20-7-8 0-20z', '#fff3cf')}</g>` + hand(-1) + hand(1));
      if (str <= 0 || catchp >= 1) { removeEventListener('keydown', key); return res(catchp >= 1); } requestAnimationFrame(f);
    }; requestAnimationFrame(f); });
    if (won) break; tries++; openOv(`<h2></h2><div class="pic"></div><p class="cap">It's out. ${['There are more in the box.', 'Grandma holds the box closer to you.', 'Nobody minds. There\'s no program tonight.'][Math.min(2, tries - 1)]}</p><button>Strike another</button>`); await press(ov.querySelector('button'));
  }
  Snd.lev('windG', .05, 2); openOv(`<h2></h2><div class="pic">${nightBox(R(0, 0, 600, 320, '#100d1a') + C(300, 180, 230, 'url(#gl)') + G(300, 290, `<g transform="scale(3.600)">${Lan.bora()}</g>`))}</div><p class="cap">It's lit.</p><button>Turn round</button>`); await press(ov.querySelector('button')); closeOv();
}

// Move the light behind the page.
async function letterTask() {
  const my = run, W = [['Rain tonight.', 300, 78], ['The kettle\'s out on the sill.', 262, 134], ['When I\'m surprised in the morning,', 312, 190], ['be surprised with me.', 330, 246]], seen = new Set(); let x = 80, y = 290;
  openOv(`<h2></h2><div class="pic"><svg viewBox="0 0 600 320" width="600" tabindex="0" aria-label="A folded page. Move the light behind it with the pointer or arrow keys."><defs>${glow}<radialGradient id="lt" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="118"><stop stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="lm"><g id="lmg"><circle r="118" fill="url(#lt)"/></g>${W.map((_, i) => `<rect id="wk${i}" x="60" y="${W[i][2] - 34}" width="480" height="50" fill="#fff" opacity="0"/>`).join('')}</mask></defs>${R(70, 22, 460, 276, '#5d5140', 3)}${L('M300 22v276M70 160h460', '#4d4335', 2)}<g mask="url(#lm)">${R(70, 22, 460, 276, '#ffe2a6', 3)}${L('M300 22v276M70 160h460', '#e8c680', 2)}${W.map(w => `<text x="${w[1]}" y="${w[2]}" font-size="25" text-anchor="middle" fill="#5b3a1c" font-family="Gowun Batang,serif">${w[0]}</text>`).join('')}</g><g id="spk">${C(0, 0, 5, '#ffcf7a')}</g></svg></div><p class="cap">The pencil has faded. Hold the light behind it.</p><div class="row"></div>`);
  const svg = ov.querySelector('svg');
  const mv = () => { $('#lmg').setAttribute('transform', `translate(${x} ${y})`); $('#spk').setAttribute('transform', `translate(${x} ${y})`); W.forEach((w, i) => { if (!seen.has(i) && Math.abs(y - w[2] + 8) < 30 && Math.abs(x - w[1]) < 90) { seen.add(i); setTimeout(() => { const k = $('#wk' + i); if (k) k.style.cssText = 'opacity:.75;transition:opacity 1.5s'; }, 300); } }); };
  svg.onpointermove = svg.onpointerdown = e => { [x, y] = at(svg, e); mv(); }; svg.onkeydown = e => { const d = { ArrowLeft: [-22, 0], ArrowRight: [22, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]; if (d) { e.preventDefault(); x += d[0]; y += d[1]; mv(); } }; mv();
  while (seen.size < 4) { await wait(150); if (!live(my)) return never(); } await wait(2200); if (!live(my)) return never();
  ov.querySelector('.row').innerHTML = '<button>Give it back to her</button>'; await press(ov.querySelector('.row button')); closeOv();
}

// Any pattern you like. Comrade Jin is keeping count.
async function tinTask() {
  const my = run, H = [], X = 170, Y = 34, W = 260, HH = 246; const count = ['One.', 'Two.', 'Two.', 'Three.', 'Four.', 'Four again. That was a small one.', 'Seven.', 'Eight.', 'Eight.', 'Eight. I\'m tired.', 'Nine.', 'Twelve.', 'Twenty-two. One for every year.', 'I\'ve lost my place. Carry on.', 'Carry on.', 'It\'s your tin.'];
  openOv(`<h2></h2><div class="pic"><svg viewBox="0 0 600 310" width="600" tabindex="0" role="button" aria-label="A flour tin. Tap it to punch a hole."><defs>${glow}</defs>${R(X, Y, W, HH, '#7f868b', 12)}${R(X + 150, Y, W - 150, HH, '#747a7f', 12)}${L(`M${X} ${Y + 22}h${W}M${X} ${Y + HH - 22}h${W}`, '#676d72', 4)}<g id="hg"></g></svg></div><p class="cap">Tap the tin to punch a hole. Put them where you like.</p><div class="row"></div>`);
  const svg = ov.querySelector('svg'), hg = $('#hg');
  await new Promise(res => {
    const put = (px, py) => { if (px < X + 8 || px > X + W - 8 || py < Y + 8 || py > Y + HH - 8 || H.length > 60) return; H.push([(px - X) / W, (py - Y) / HH]); hg.insertAdjacentHTML('beforeend', C(px, py, 26, 'url(#gl)') + C(px, py, 5, '#ffe08a')); Snd.fx('tin'); cap(count[Math.min(H.length - 1, count.length - 1)]); if (H.length === 8) { ov.querySelector('.row').innerHTML = '<button>That\'s it</button>'; ov.querySelector('.row button').onclick = res; } };
    svg.onclick = e => put(...at(svg, e)); svg.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const n = H.length; put(X + 30 + (n * 61) % (W - 60), Y + 30 + (n * 43) % (HH - 60)); } };
  });
  if (!live(my)) return never(); S.holes = H; closeOv();
}

// What Ri saw, and what Ri put.
async function pageTask() {
  const my = run, Lx = [['302.', 'Coats on indoors.', 'I put: warm.'], ['Bakery.', '40 buns on the form, 39 in the basket.', 'I put: 40.'], ['303.', 'Accordion, after ten at night. Sad one.', 'I put: nothing heard.'], ['502.', S.form === 'told' ? 'A good boy. Asks things.' : 'Asked me what the pump is for.', 'I put: interested in water.'], ['101.', 'They can\'t find the light switch.', 'I put: have always lived there.'], ['101, before.', 'Said it would rain.', 'I put: cheerful. It wasn\'t enough of a word.'], ['Mine.', 'Frightened.', 'I put: 22 degrees.']]; let n = 0;
  openOv(`<h2></h2><div class="strips">${Lx.map((l, i) => `<button data-i="${i}"><b>${l[0]}</b> ${l[1]} <i>${l[2]}</i></button>`).join('')}</div><p class="cap">Tear along the lines. Seven strips will go round.</p><div class="row"></div>`);
  await new Promise(res => ov.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (b.classList.contains('torn')) return; b.classList.add('torn'); Snd.fx('peel'); if (++n === 7) { ov.querySelector('.strips').classList.add('all'); cap('That\'s all of it.'); ov.querySelector('.row').innerHTML = '<button>Put the light inside</button>'; ov.querySelector('.row button').onclick = res; } }));
  if (!live(my)) return never(); closeOv();
}

// Let the string out when it pulls. Hold it when it doesn't.
async function kiteTask(form) {
  const my = run; let h = 6, ten = .5, give = false, wind = .5, t = 0, x = 0, last = performance.now(), best = 0, dips = 0;
  openOv(`<h2></h2><div class="pic"><canvas width="1200" height="600" aria-label="A kite with a light on its tail."></canvas></div><p class="cap">Hold to let the string out when it pulls tight. Let go of the button when it slackens.</p><div class="pull"><i></i></div><button class="hold"><i></i>Hold to give it string</button>`);
  const cv = ov.querySelector('canvas'), c = cv.getContext('2d'); c.scale(2, 2); const b = ov.querySelector('.hold'), bar = ov.querySelector('.pull i'); Snd.lev('windG', .14, 1);
  const img = new Image(); img.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -70 120 210" width="240" height="420">${kiteArt(KITE)}</svg>`);
  const dn = e => { if (e.type === 'keydown') { if (!/^( |Enter)$/.test(e.key)) return; e.preventDefault(); } give = true; }, of = () => give = false; b.onpointerdown = dn; b.onkeydown = dn; b.onkeyup = of; b.onblur = of; b.oncontextmenu = e => e.preventDefault(); addEventListener('pointerup', of); addEventListener('pointercancel', of);
  const said = form === 'told' ? [[25, 'It lifts.'], [45, 'He tied the corners himself. They hold.'], [70, 'It\'s over the wall now.'], [88, 'It\'s higher than the house.']] : [[25, '"It\'s pulling. That\'s it wanting to."'], [45, '"Give it some. Not all of it."'], [70, '"That\'s the wall. That\'s where I lost it last time."'], [88, '"It\'s higher than the house," says Min-ho. "Look how small the house is."']]; let si = 0;
  await new Promise(res => { const f = n => {
    if (!live(my)) { removeEventListener('pointerup', of); return; }
    const d = Math.min(.05, (n - last) / 1000); last = n; t += d; wind = .52 + .3 * Math.sin(t * .9) + .16 * Math.sin(t * 2.3); ten += (wind * .78 - (give ? .92 : 0)) * d; ten = Math.max(-.02, Math.min(1.04, ten));
    if (ten > 1) { h = Math.max(4, h - 9); ten = .62; dips++; Snd.fx('peel'); cap('Too tight. It dips, and catches itself.'); } else if (ten < .03) { h = Math.max(4, h - 13 * d); if (!give) ten += d * .25; } else if (give) h += 7.2 * d; else h += 1.7 * d;
    if (si < said.length && h > said[si][0]) cap(said[si++][1]); best = Math.max(best, h);
    bar.style.left = Math.max(0, Math.min(1, ten)) * 100 + '%'; bar.style.background = ten > .8 ? '#e08a5a' : ten < .18 ? '#6f86b0' : '#ffcf7a'; x = Math.sin(t * .8) * 22 + (ten - .5) * 30;
    const cam = h * 4.4, g = c.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, '#0f1026'); g.addColorStop(1, '#2b2a4e'); c.fillStyle = g; c.fillRect(0, 0, 600, 300);
    for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${.3 + i % 4 * .15})`; c.fillRect((i * 137) % 600, ((i * 71) % 420) + cam * .12 - 100, 1.6, 1.6); }
    c.fillStyle = '#1b1a35'; c.beginPath(); c.moveTo(300, 330 + cam * .55); c.quadraticCurveTo(430, 150 + cam * .55, 640, 190 + cam * .55); c.lineTo(640, 700); c.lineTo(300, 700); c.fill();
    const hy = 186 + cam * .55, hs = Math.max(.35, 1 - h / 150); c.save(); c.translate(490, hy); c.scale(hs, hs); c.fillStyle = '#ffe9ae'; c.fillRect(-40, -18, 80, 40); c.fillStyle = '#f3c65c'; c.beginPath(); c.moveTo(-48, -18); c.lineTo(0, -42); c.lineTo(48, -18); c.fill(); c.fillStyle = '#ffc83d'; for (const w of [-28, -10, 10, 28]) c.fillRect(w - 3, -12, 7, 30); c.restore();
    c.fillStyle = '#17162c'; for (let i = 0; i < 9; i++) c.fillRect(i * 72 - 10, 216 + (i * 37) % 60 + cam, 66, 400);
    const kx = 230 + x, ky = 250 - Math.min(150, h * 3.1), ks = .5 - h * .0018; c.strokeStyle = '#ffffff88'; c.lineWidth = 1; c.beginPath(); c.moveTo(120, 300 + Math.min(60, h)); c.quadraticCurveTo(150 + (1 - ten) * 20, 300 - ten * 20, kx, ky); c.stroke();
    const lg = c.createRadialGradient(kx, ky + 36, 2, kx, ky + 36, 74); lg.addColorStop(0, 'rgba(255,207,122,.75)'); lg.addColorStop(1, 'rgba(255,207,122,0)'); c.fillStyle = lg; c.fillRect(kx - 80, ky - 44, 160, 160);
    c.save(); c.translate(kx, ky); c.rotate(x / 130); c.scale(ks, ks); if (img.complete && img.naturalWidth) c.drawImage(img, -60, -70, 120, 210); c.restore(); c.fillStyle = '#ffe9b8'; c.beginPath(); c.arc(kx, ky + 38, 4, 0, 7); c.fill();
    if (h >= 96) { removeEventListener('pointerup', of); removeEventListener('pointercancel', of); return res(); } requestAnimationFrame(f);
  }; requestAnimationFrame(f); });
  b.remove(); Snd.lev('windG', .05, 2); await wait(3200); if (!live(my)) return never(); closeOv();
}

async function umbrellaTask() {
  const my = run, um = o => nightBox(R(0, 0, 600, 320, '#100d1a') + (o ? C(300, 150, 240, 'url(#gl)') : '') + (o ? G(300, 330, `<g transform="scale(1.700)">${openUmb(0, 0)}${Lan.oh().replace(C(0, -20, 54, 'url(#gl)'), '').replace(/^/, '<g transform="translate(0 -32) scale(.8)">')}</g></g>`) : G(300, 300, `<g transform="scale(1.500)">${L('M0 0V-172q0-14 14-14t14 14', '#4a3a3a', 6) + P('M0-6L-15-146q15-14 30 0z', '#3c4c7c') + L('M-9-90q9 5 18 0', '#2c3a62', 3) + T(34, -160, 20, 'ㅂ', '#c9b28a')}</g>`)));
  openOv(`<h2></h2><div class="pic">${um(0)}</div><p class="cap">The handle is marked ㅂ. That is for Pak.</p><button class="hold"><i></i>Hold to open it</button>`);
  await hold(ov.querySelector('.hold'), 2200, () => cap('It\'s stiff. It needs a longer push.')); if (!live(my)) return never(); Snd.fx('creak');
  openOv(`<h2></h2><div class="pic">${um(1)}</div><p class="cap"></p><button>Stand it on his bench stool</button>`); await press(ov.querySelector('button')); closeOv();
}
