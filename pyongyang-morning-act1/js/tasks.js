// The hands-on tasks. Each resolves when it is finished.
const $ = q => document.querySelector(q);
const wait = ms => new Promise(r => setTimeout(r, ms));
const ov = $('#ov');
function openOv(html) { $('#note').textContent = ''; ov.innerHTML = html; ov.hidden = false; }
function closeOv() { ov.hidden = true; ov.innerHTML = ''; }
const press = b => new Promise(r => b.addEventListener('click', r, { once: true }));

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

async function portraitTask() {
  // 1. the cloth
  openOv(`<h2>Choose a cloth</h2><p class="cap">Portraits are dusted with The White Cloth.</p><div class="row">${['A white cloth', 'The other white cloth', 'The White Cloth'].map((t, i) => `<button data-c="${i}">${t}</button>`).join('')}</div><div></div>`);
  await new Promise(r => ov.querySelectorAll('button').forEach(b => b.onclick = () => {
    if (b.dataset.c === '2') { Snd.fx('ok'); r(); } else { Snd.fx('click'); ov.querySelector('.cap').textContent = ['That is a white cloth. It is for tables, and for people.', 'That one is for looking at The White Cloth.'][b.dataset.c]; }
  }));
  // 2. the dust
  openOv(`<h2>Dust the portraits</h2><div class="pic"><canvas width="800" height="380" tabindex="0" aria-label="Two dusty portraits. Drag to dust, or press space."></canvas></div><p class="cap">Cleanliness 0.000%. The portraits are too radiant to draw, so please imagine them.</p>`);
  const cv = ov.querySelector('canvas'), x = cv.getContext('2d'), cap = ov.querySelector('.cap');
  const F = [[130, 40, 230, 300], [440, 40, 230, 300]], N = 14, M = 18;
  const dust = document.createElement('canvas'); dust.width = 800; dust.height = 380; const dx = dust.getContext('2d');
  const cells = [];
  F.forEach(([a, b, w, h]) => { for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) cells.push({ x: a + (i + .5) * w / N, y: b + (j + .5) * h / M, on: 1 }); });
  const dab = c => { for (let k = 0; k < 5; k++) { dx.fillStyle = ['#8d8478', '#7c7368', '#a0978a'][k % 3]; dx.globalAlpha = .5; dx.beginPath(); dx.arc(c.x + Math.random() * 18 - 9, c.y + Math.random() * 18 - 9, 5 + Math.random() * 8, 0, 7); dx.fill(); } dx.globalAlpha = 1; };
  cells.forEach(dab);
  let mote = null, motes = 0, done, last = null; const fin = new Promise(r => done = r);
  const clean = () => 1 - cells.filter(c => c.on).length / cells.length;
  const draw = () => {
    x.fillStyle = '#a8d8cb'; x.fillRect(0, 0, 800, 380);
    F.forEach(([a, b, w, h]) => {
      x.fillStyle = '#8a5a24'; x.fillRect(a - 18, b - 18, w + 36, h + 36); x.fillStyle = '#dba83c'; x.fillRect(a - 10, b - 10, w + 20, h + 20);
      x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip();
      const g = x.createRadialGradient(a + w / 2, b + h / 2, 10, a + w / 2, b + h / 2, 190); g.addColorStop(0, '#fffbe0'); g.addColorStop(.6, '#ffe08a'); g.addColorStop(1, '#f2b53a'); x.fillStyle = g; x.fillRect(a, b, w, h);
      x.translate(a + w / 2, b + h / 2); x.fillStyle = '#fff6cfaa'; for (let i = 0; i < 12; i++) { x.rotate(Math.PI / 6); x.beginPath(); x.moveTo(0, 0); x.lineTo(-20, -240); x.lineTo(20, -240); x.fill(); }
      x.fillStyle = '#fffbe6'; x.beginPath(); x.arc(0, 0, 62, 0, 7); x.fill(); x.restore();
      x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip(); x.drawImage(dust, 0, 0); x.restore();
    });
    if (mote) { x.strokeStyle = '#d9322e'; x.lineWidth = 3; x.beginPath(); x.arc(mote.x, mote.y, 24, 0, 7); x.stroke(); x.fillStyle = '#5d544b'; x.beginPath(); x.arc(mote.x, mote.y, 4, 0, 7); x.fill(); }
  };
  const say = () => cap.textContent = `Cleanliness ${(clean() * 99).toFixed(3)}%. ${clean() > .8 ? 'Dust is returning. It is drawn to them.' : 'Overlap your strokes.'}`;
  const newMote = () => { const f = F[motes % 2]; mote = { x: f[0] + 40 + Math.random() * (f[2] - 80), y: f[1] + 40 + Math.random() * (f[3] - 80) }; cap.textContent = ['99.100%. One mote remains.', '99.600%. One further mote remains. The first one is not discussed.', '99.900%. This is the last mote. There was only ever this one.'][motes]; draw(); };
  const wipe = (px, py) => {
    if (mote) { if (Math.hypot(px - mote.x, py - mote.y) < 34) { Snd.fx('pop'); if (++motes === 3) { mote = null; draw(); done(); } else newMote(); } return; }
    dx.save(); dx.globalCompositeOperation = 'destination-out'; dx.beginPath(); dx.arc(px, py, 38, 0, 7); dx.fill(); dx.restore();
    cells.forEach(c => { if (Math.hypot(c.x - px, c.y - py) < 34) c.on = 0; });
    if (clean() > .965) { cells.forEach(c => c.on = 0); dx.clearRect(0, 0, 800, 380); newMote(); } else { say(); draw(); }
  };
  const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 800 / r.width, (e.clientY - r.top) * 380 / r.height]; };
  cv.onpointerdown = e => { try { cv.setPointerCapture(e.pointerId); } catch (_) {} last = at(e); wipe(...last); };
  cv.onpointermove = e => { if (!last || mote) return; const p = at(e), n = Math.ceil(Math.hypot(p[0] - last[0], p[1] - last[1]) / 16) || 1; for (let i = 1; i <= n && !mote; i++) wipe(last[0] + (p[0] - last[0]) * i / n, last[1] + (p[1] - last[1]) * i / n); last = p; };
  cv.onpointerup = cv.onpointercancel = () => last = null;
  cv.onkeydown = e => { if (e.key !== ' ') return; e.preventDefault(); if (mote) return wipe(mote.x, mote.y); const c = cells.filter(c => c.on)[0]; if (c) wipe(c.x + 15, c.y + 15); };
  const settle = setInterval(() => { if (mote || !motes === false) return; const c = cells.filter(c => !c.on); if (c.length > 60) { for (let i = 0; i < 2; i++) { const k = c[Math.random() * c.length | 0]; k.on = 1; dab(k); } say(); draw(); } }, 700);
  draw(); await fin; clearInterval(settle); Snd.fx('ok');
  // 3. the level
  const A = [-1.7, 1.2]; let nudged = false;
  openOv(`<h2>Straighten the portraits</h2><div class="pic"></div><p class="cap">Permitted deviation is 0.0 degrees.</p>${['Left', 'Right'].map((t, i) => `<div class="row"><label for="lv${i}">${t}</label><button class="sm" data-i="${i}" data-d="-1" aria-label="${t} portrait, a hair left">−</button><input id="lv${i}" type="range" min="-3" max="3" step="0.1" value="${A[i]}"><button class="sm" data-i="${i}" data-d="1" aria-label="${t} portrait, a hair right">+</button></div>`).join('')}`);
  const lvl = () => { ov.querySelector('.pic').innerHTML = `<svg viewBox="0 0 400 165" width="560"><defs>${radGrad}</defs>` + L('M20 14h360', '#fff', 2, 'stroke-dasharray="6 8"') + A.map((a, i) => `<g transform="rotate(${a * 3} ${120 + i * 160} 80)">${frame(78 + i * 160, 22, 84, 108)}</g>` + T(120 + i * 160, 160, 17, a.toFixed(1) + '°', a ? '#d9322e' : '#1f6f6b')).join('') + '</svg>'; };
  lvl();
  await new Promise(r => {
    const set = (i, v) => { A[i] = Math.max(-3, Math.min(3, Math.round(v * 10) / 10)) + 0; if (Object.is(A[i], -0)) A[i] = 0; ov.querySelector('#lv' + i).value = A[i]; const c = ov.querySelector('.cap');
      if (!A[i] && !nudged) { nudged = true; const o = 1 - i; A[o] = A[o] ? A[o] + (A[o] > 0 ? .4 : -.4) : .4; A[o] = Math.round(A[o] * 10) / 10; ov.querySelector('#lv' + o).value = A[o]; c.textContent = 'Perfect. The other one has moved, out of admiration.'; Snd.fx('pop'); }
      else if (A[0] || A[1]) c.textContent = Math.abs(A[0]) + Math.abs(A[1]) < .35 ? 'Nearly level. Nearly level is a kind of crooked.' : 'Permitted deviation is 0.0 degrees.';
      lvl(); if (!A[0] && !A[1]) setTimeout(r, 400); };
    ov.querySelectorAll('input').forEach((n, i) => n.oninput = () => set(i, +n.value));
    ov.querySelectorAll('.sm').forEach(b => b.onclick = () => set(+b.dataset.i, A[b.dataset.i] + b.dataset.d / 10));
  });
  Snd.fx('ok');
  // 4. the bow
  const pic = `<div class="pic"><svg viewBox="0 0 400 200" width="620"><defs>${radGrad}</defs>${frame(100, 14, 84, 108)}${frame(216, 14, 84, 108)}</svg></div>`;
  openOv(`<h2>Bow</h2>${pic}<p class="cap">Hold the button. You will know when to stop, because it will stop you.</p><button class="hold"><i></i>Hold to bow</button>`);
  await hold(ov.querySelector('.hold'), 4000, p => { Snd.fx('click'); ov.querySelector('.cap').textContent = p < .25 ? 'That was a nod. Nods are for neighbors.' : p < .7 ? 'That was a lean. Please begin again.' : 'So close! Please begin again, from the beginning.'; });
  Snd.fx('ok');
  openOv(`<h2>Inspection grade: 100.000%</h2><div class="pic"><svg viewBox="0 0 400 190" width="560"><defs>${radGrad}</defs>${frame(60, 24, 84, 108)}${frame(168, 24, 84, 108)}<g transform="translate(318 84) rotate(-12)">${C(0, 0, 50, 'none', 'stroke="#d9322e" stroke-width="6"')}${T(0, 2, 34, '합격', '#d9322e')}${T(0, 24, 15, 'Adequate', '#d9322e')}</g></svg></div><p class="cap">Your result is Adequate, which is the highest result.</p><button>Thank you</button>`);
  await press(ov.querySelector('button')); closeOv();
}

async function falseTea() {
  const o = { paper: 0 }, steps = [['Light the stove', 'The match goes out. What a cozy flame!', () => { o.sf = 1; o.land = 'flame'; }], ['Add the barley', 'The certificate goes in. Smell that!', () => { o.paper = 1; o.land = ''; }], ['Pour the tea', 'Not a drop spilled!', () => { o.ss = 1; o.cups = [400, 480]; o.land = 'steam'; }]];
  for (const [btn, line, fx] of steps) {
    openOv(`<h2>${btn}</h2><div class="pic">${teaView(o)}</div><p class="cap">Stop the needle on Perfect.</p><div class="meter">Perfect<i></i></div><button>Now!</button>`);
    peelable(ov); await press(ov.querySelector('button')); fx(); Snd.fx(btn[0] === 'L' ? 'match' : 'pop'); setTimeout(() => Snd.fx('ok'), 150);
    openOv(`<h2>Perfect!</h2><div class="pic">${teaView(o)}</div><p class="cap">${line}</p><button>${btn[0] === 'P' ? 'Serve Grandma' : 'Next'}</button>`);
    peelable(ov); await press(ov.querySelector('button'));
  }
  closeOv();
}

async function realTea(sugar) {
  const o = { fire: 0 };
  const show = (h, c, b) => openOv(`<h2>${h}</h2><div class="pic">${teaView(o)}</div><p class="cap">${c}</p>${b}`);
  show('', 'The certificate is thick, dry paper.', '<button>Tear it into strips</button>'); await press(ov.querySelector('button')); Snd.fx('peel');
  show('', 'One match left.', '<button>Strike it</button>'); await press(ov.querySelector('button')); Snd.fx('match'); o.fire = .5;
  show('', 'It catches, barely.', '<button class="hold"><i></i>Hold to blow on it</button>');
  await hold(ov.querySelector('.hold'), 3500, () => ov.querySelector('.cap').textContent = 'Slowly. It needs longer than that.');
  o.fire = 1.15; show('', 'There.', '<button>Put in the barley</button>'); await press(ov.querySelector('button')); Snd.fx('pop');
  show('', 'Now you wait.', ''); Snd.lev('statG', .012, 4); await wait(5000);
  o.st = 1; show('', 'You can smell it.', ''); await wait(3500);
  show('', '', '<button>Pour</button>'); await press(ov.querySelector('button')); o.tea = 1; o.cups = [390, 465, 540]; Snd.lev('statG', 0);
  if (sugar) { show('', 'Three cups. One lump of sugar.', '<button>Put it in the third cup</button>'); await press(ov.querySelector('button')); Snd.fx('pop'); }
  show('', sugar ? '' : 'Three cups.', '<button>Carry them to the table</button>'); await press(ov.querySelector('button')); closeOv();
}

async function radioTask() {
  openOv(`<h2>Turn the dial, slowly</h2><div class="pic"></div><p class="cap"></p><input class="big" id="dial" type="range" min="0" max="100" value="20" aria-label="Radio dial">`);
  const d = ov.querySelector('input'), cap = ov.querySelector('.cap'), pic = ov.querySelector('.pic'); let heard = 0, inside = 0;
  const said = ['Our Station.', 'Also Our Station.', 'Our Station, but further along.', 'Our Station. You are doing very well.', 'Still Our Station, after all these years.'];
  const air = ['…and across the whole peninsula, cloud thickening through the evening…', '…rain moving in from the west overnight, and heavy by morning…', '…so if you\'re going out tomorrow, wherever you\'re listening, do take an umb—'];
  const paint = () => {
    const v = +d.value, near = Math.abs(v - 73);
    pic.innerHTML = radioView(v, false); Snd.lev('statG', near < 2.5 ? .015 : near < 12 ? .07 : .02, .1); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(near < 2.5 ? 0 : near < 12 ? .15 : .5, Snd.ctx.currentTime, .05);
    inside = near < 2.5; if (!inside) { cap.className = 'cap'; cap.textContent = near < 12 ? 'Our Station, with some enthusiasm behind it.' : said[Math.min(4, v / 20 | 0)]; if (heard) heard = 0; }
  };
  d.oninput = paint; paint(); let t = 0;
  while (heard < 3) { await wait(100); if (!inside) { t = 0; continue; } if (t % 34 === 0) { cap.className = 'cap air'; cap.textContent = air[heard]; Snd.fx('ballad'); } if (++t % 34 === 0) heard++; }
  Snd.fx('click'); Snd.lev('statG', 0, .05); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, .05); d.disabled = true; pic.innerHTML = radioView(20, false);
  cap.className = 'cap'; cap.textContent = 'That was static. Static has no opinions about tomorrow.'; await wait(3200); closeOv();
}
