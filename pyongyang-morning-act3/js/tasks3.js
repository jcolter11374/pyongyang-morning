// Act three's hands-on tasks. Each resolves when it is finished.
const $ = q => document.querySelector(q);
// Timers stop mattering once the player leaves for the title screen (run changes).
const wait = ms => new Promise(r => { const my = run; setTimeout(() => my === run && r(), ms); });
const ov = $('#ov');
function openOv(html, cls = '') { $('#note').textContent = ''; ov.className = cls; ov.innerHTML = html; ov.hidden = false; ov.scrollTop = 0; showStage(); }
// on a narrow screen the page may have scrolled down to the talk; bring the picture back
const showStage = () => { const s = $('#stage'); if (innerWidth < 960 && s.getBoundingClientRect().top < 0) s.scrollIntoView({ block: 'start' }); };
function closeOv() { ov.hidden = true; ov.innerHTML = ''; ov.className = ''; }
const press = b => new Promise(r => b.addEventListener('click', r, { once: true }));
const cap = t => { const c = ov.querySelector('.cap'); if (c) c.textContent = t; };
const pickOne = (root = ov) => new Promise(r => root.querySelectorAll('[data-p]').forEach(b => b.onclick = () => r(b.dataset.p)));
const svg = (w, h, s) => `<svg viewBox="0 0 ${w} ${h}" width="${w}"><defs>${radGrad}</defs>${s}</svg>`;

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

// ---- the register: forty children, thirty-six of them here ----
async function registerTask() {
  openOv(`<h2>Be counted</h2><p class="cap">You are number fourteen. Shout when it is fourteen.</p><div class="pic"><div id="num">1</div></div><button id="here">Present!</button>`);
  const num = ov.querySelector('#num'), b = ov.querySelector('#here'), my = run;
  const mine = { 14: '', 22: 'Twenty-two is at an aunt\'s in the country. Twenty-two is present. Could you, Bora?', 23: 'And Twenty-three, who is Twenty-two\'s brother. A little lower, please.', 31: 'Thirty-one has a cough, and is present. You needn\'t do the cough.', 37: 'Thirty-seven…' };
  const after = { 14: 'Fourteen!', 22: 'Very good. That sounded just like Twenty-two.', 23: 'Lovely. He\'s grown.', 31: 'Thank you, Thirty-one. Get well soon.', 37: 'Thank you. We\'ll say Thirty-seven is present until somebody tells us.' };
  for (let n = 1; n <= 40; n++) {
    num.textContent = n; num.className = n in mine ? 'me' : ''; num.style.animation = 'none'; void num.offsetWidth; num.style.animation = '';
    if (n in mine) { if (mine[n]) cap(mine[n]); b.onclick = null; await press(b); Snd.fx('ok'); cap(after[n]); await wait(n === 14 ? 700 : 1700); }
    else { Snd.note(300 + n * 37 % 260, Snd.now(), .12, .07); b.onclick = () => { if (my === run) cap(`You are not ${n}. ${n} is ${n}.`); }; await wait(330); }
  }
  num.textContent = '40'; b.remove(); cap('Forty of forty. Full attendance, by thirty-six children!'); Snd.fx('ok');
  const go = document.createElement('button'); go.textContent = 'Hooray!'; ov.append(go); await press(go); closeOv();
}

// ---- the lesson ----
async function lessonTask() {
  const Q = [
    ['Building 14 grows one persimmon. It sends one persimmon to a Special Guest. How many persimmons does Building 14 have?', ['None', 'Plenty', 'One certificate'], [[0, 'None… left to worry about! Very good.'], [1, 'Plenty is correct.'], [1, 'One certificate is correct, and shows working.']]],
    ['The plan was ten sacks of rice. The farm grew four. By how many sacks did the farm beat the plan?', ['It didn\'t', 'By one. The plan was always three.', 'By four'], [[0, 'It didn\'t… stop to count, it was so happy. Look at the plan again.'], [1, 'Correct! The plan was always three. I\'ll just fix the board.'], [0, 'Four is how many it grew. That number is not for looking at.']]],
    ['A train leaves the station at nine o\'clock. When does it arrive?', ['On time', 'It has arrived', 'Which train?'], [[1, 'On time. Whenever that is.'], [1, 'It has arrived. We are all on it.'], [0, 'The train. There\'s no need to see it.']]],
    ['Here is a map of all the happy countries. Point to the happiest.', ['This one', 'This one here', 'It\'s this one'], [[1, 'Correct!'], [1, 'Correct!'], [1, 'Correct! And without looking.']]]
  ];
  const map = P('M70 14q30-14 44 8 22 4 14 30 16 20-4 34-20 26-44 10-30-6-26-32-14-34 16-50z', '#f4f1e4', 'transform="translate(330 20) scale(1.1)"') + smile(436, 86, 1.4);
  for (let i = 0; i < Q.length; i++) {
    const [q, o, a] = Q[i]; let done = false; const no = new Set();
    while (!done) {
      const lines = i === 3 ? [q] : q.split('. '), body = lines.map((l, k) => T(400, (i === 3 ? 156 : 66) + k * 38, 22, l + (k < lines.length - 1 ? '.' : ''), '#f4f1e4')).join('');
      if (!no.size) { openOv(`<h2>Arithmetic of happiness, question ${i + 1}</h2><div class="pic">${svg(800, 210, R(0, 0, 800, 210, '#8a5c3b', 8) + R(12, 12, 776, 186, '#2f5a50', 3) + (i === 3 ? map : '') + body)}</div><p class="cap">Teacher Yun is looking at the correct answer.</p><div class="row"></div>`); }
      ov.querySelector('.row').innerHTML = o.map((t, k) => no.has(k) ? '' : `<button data-p="${k}">${t}</button>`).join('');
      const k = +await pickOne(); cap('“' + a[k][1] + '”');
      if (a[k][0]) { done = true; Snd.fx('ok'); ov.querySelector('.pic svg').insertAdjacentHTML('beforeend', stk('tick', 720, 150, 10, .8, 'land')); peelable(ov); ov.querySelector('.row').innerHTML = `<button data-p="x">${i < 3 ? 'Next question' : 'Class dismissed!'}</button>`; await pickOne(); Snd.fx('pop'); }
      else { Snd.fx('click'); no.add(k); }
    }
  }
  closeOv();
}

// ---- recess: who will have done what ----
const FAULTS = {
  late: ['One minute late', 'I was one minute late'], scarf: ['Untidy scarf', 'My scarf was untidy'], hum: ['Hummed out of key', 'I hummed, and not in the key provided'],
  hand: ['Proud of handwriting', 'I was proud of my handwriting'], pencil: ['Oversharpened a pencil', 'I sharpened a pencil more than it needed'], laugh: ['Laughed early', 'I laughed slightly before the joke']
};
async function marketTask() {
  const who = { eunbi: 'Eun-bi', chol: 'Chol', hana: 'Hana', min: 'Min-ho', bora: 'You' }, got = {}; let sel = null;
  const no = {
    eunbi: { late: 'I ring the bell. If I\'m late, everyone\'s late.', scarf: 'I won the Scarf Prize. They\'d have to ask for it back.', hand: 'I\'ve been proud of my handwriting three weeks running. People will think I\'m proud.' },
    chol: { late: 'I\'ve been late twice already. The third one\'s a different form.', hum: 'I was asleep for the singing. Please don\'t bring up the singing.', hand: 'I haven\'t got a pencil. They\'d ask what I was proud with.', pencil: 'I haven\'t got a pencil.' },
    hana: { late: 'I walk in with Teacher Yun. Then we\'d both be late.', scarf: 'Teacher Yun ties my scarf!', laugh: 'I never know which bit\'s the joke.' },
    min: { scarf: 'But I didn\'t do that one.', hum: 'I didn\'t, though. I can\'t hum. There\'s a gap.', hand: 'Have you seen my handwriting?', pencil: 'It\'s about this long. I\'d never.', laugh: 'I laughed after. I had to have it explained.' },
    bora: { late: 'You were on time. You were on time five times, counting Thirty-seven.', scarf: 'Grandma ties your scarf. That\'s Grandma\'s fault, and Grandma is not in this class.' }
  };
  const yes = { eunbi: 'Oh, that\'s nice. That\'s small.', chol: 'Mm. That\'ll do. Is it over?', hana: 'I\'ll practice being sorry!', min: 'I was late! That\'s true, that one. It was a lot more than one, though.', bora: 'Yours! You can feel yourself starting to have done it.' };
  openOv(`<h2>Share out the faults</h2><div class="pic"><div id="mk"></div></div><p class="cap">Everyone needs one small fault for this evening. Pick a fault, then pick who did it.</p><div class="row" id="cards"></div>`, 'top');
  await new Promise(done => {
    const draw = () => {
      ov.querySelector('#mk').innerHTML = Object.keys(who).map(k => `<button class="seat" data-w="${k}">${bust(k)}<b>${who[k]}</b><span>${got[k] ? FAULTS[got[k]][0] : 'Faultless, so far'}</span></button>`).join('');
      ov.querySelector('#cards').innerHTML = Object.keys(FAULTS).filter(c => !Object.values(got).includes(c)).map(c => `<button class="card ${sel === c ? 'on' : ''}" data-c="${c}" aria-pressed="${sel === c}">${FAULTS[c][0]}</button>`).join('') + (Object.keys(got).length === 5 ? '<button id="ok">That\'s everyone!</button>' : '');
      ov.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { sel = b.dataset.c; Snd.fx('pop'); cap(`“${FAULTS[sel][1]}.” Who did that?`); draw(); });
      ov.querySelectorAll('[data-w]').forEach(b => b.onclick = () => {
        const w = b.dataset.w;
        if (!sel) { if (got[w]) { sel = got[w]; delete got[w]; Snd.fx('pop'); cap('The fault is back on the table. It never happened, for now.'); draw(); } else cap('Pick a fault from the bottom first.'); return; }
        if (no[w][sel]) { Snd.fx('click'); cap(w === 'bora' ? no[w][sel] : `${who[w]}: “${no[w][sel]}”`); return; }
        const old = got[w]; got[w] = sel; sel = old || null; Snd.fx(old ? 'pop' : 'ok'); cap(w === 'bora' ? yes[w] : `${who[w]}: “${yes[w]}”`); draw();
      });
      const ok = ov.querySelector('#ok'); if (ok) { ok.onclick = () => done(); if (!sel) cap('Everyone has done something wrong. What a relief!'); }
    };
    draw();
  });
  closeOv(); return got;
}

// ---- volunteering, freely ----
async function formTask() {
  openOv(`<h2>Volunteer form</h2><div class="pic"><div id="form"><p>I, <b>Bora</b>, have decided by myself to volunteer for:</p>${['Moving stones', 'Sweeping the road', 'Collecting iron', 'Anything else'].map((t, i) => `<label><input type="checkbox" checked data-k="${i}"> ${t}</label>`).join('')}<div class="sig"><canvas width="520" height="130" tabindex="0" aria-label="Your signature. Sign over it, or press space."></canvas></div></div></div><p class="cap">Your signature is already here, to save you the trouble. Sign over it, so that it is yours.</p>`);
  ov.querySelectorAll('input').forEach(n => n.onchange = () => { Snd.fx('pop'); cap(['Stones have been chosen by you.', 'The road is looking forward to it.', 'Iron is optional, in that you opted for it.', 'That is only there in case there is anything else.'][n.dataset.k]); setTimeout(() => { n.checked = true; }, 500); });
  const cv = ov.querySelector('canvas'), x = cv.getContext('2d'); let len = 0, last = null;
  x.fillStyle = '#b9aca4'; x.font = '84px "Gowun Batang",serif'; x.textAlign = 'center'; x.fillText('보라', 260, 92); x.strokeStyle = '#25407c'; x.lineWidth = 6; x.lineCap = 'round';
  await new Promise(done => {
    const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 520 / r.width, (e.clientY - r.top) * 130 / r.height]; };
    const fin = () => { if (len > 260) { last = null; cv.onpointerdown = cv.onpointermove = cv.onkeydown = null; done(); } else cap('A little more. You are nearly you.'); };
    cv.onpointerdown = e => { try { cv.setPointerCapture(e.pointerId); } catch (_) {} last = at(e); };
    cv.onpointermove = e => { if (!last) return; const p = at(e); len += Math.hypot(p[0] - last[0], p[1] - last[1]); x.beginPath(); x.moveTo(...last); x.lineTo(...p); x.stroke(); last = p; };
    cv.onpointerup = cv.onpointercancel = () => { if (last) { last = null; fin(); } };
    cv.onkeydown = e => { if (e.key !== ' ') return; e.preventDefault(); x.strokeText('보라', 260, 92); len = 999; fin(); };
  });
  Snd.fx('ok'); cap('A perfect match! It is dated yesterday.'); ov.insertAdjacentHTML('beforeend', '<button data-p="1">Hand it in, freely</button>'); await pickOne(); closeOv();
}

// ---- stones ----
async function stonesTask() {
  const my = run, N = 27; let n = 0, moved = 0;
  const view = `<g id="ln">${G(140, 290, `<g transform="scale(1.35)">${Who.chol()}</g>`)}${G(400, 296, `<g transform="scale(1.35)">${Who.bora()}</g>`)}${G(660, 296, `<g transform="scale(1.35)">${Who.min()}</g>`)}</g><g id="st"></g>`;
  openOv(`<h2>Pass the stones along</h2><div class="pic">${svg(800, 320, R(0, 0, 800, 320, '#c5cdc6', 12) + P('M0 250q400-30 800 0v70H0z', '#b3a67c') + view)}</div><p class="cap">Take each stone as it reaches you, and pass it on. In time with the song, if you like the song.</p><div class="row"><b id="cnt">Stones moved: 0 of 10</b><button id="hv">Heave!</button></div>`);
  const st = ov.querySelector('#st'), b = ov.querySelector('#hv'), cnt = ov.querySelector('#cnt');
  const arc = (from, to, ms, id) => new Promise(r => { const t0 = performance.now(); const f = t => { if (my !== run) return; const p = Math.min(1, (t - t0) / ms), x = from + (to - from) * p, y = 208 - Math.sin(p * Math.PI) * 70; st.innerHTML = G(x, y, stoneArt(id, 1.4)); p < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); });
  const say = { 4: 'Min-ho: “That one\'s got a line on it.”', 10: 'The target has been reached! The target is now twenty.', 13: 'Min-ho: “That one\'s got a line on it as well.”', 17: 'Chol is passing them with both eyes shut. It makes no difference to the stones.', 20: 'Twenty! The target is now all of them.', 22: 'Min-ho: “Bora. That\'s the same one.”', 26: 'Min-ho: “I\'m going to look where they go.”' };
  const early = () => cap(['Eager! The stone isn\'t here yet.', 'You passed nothing on. It has been counted.', 'Lovely form. No stone.'][n % 3]);
  for (n = 1; n <= N; n++) {
    const id = (n - 1) % 9 + 1; b.onclick = () => { early(); moved++; };
    await arc(140, 400, Math.max(560, 1250 - n * 30), id); st.innerHTML = G(400, 204, stoneArt(id, 1.4)); b.classList.add('now'); b.onclick = null; Snd.note(196, Snd.now(), .2, .18, 'sine');
    await press(b); b.classList.remove('now'); Snd.fx('pop'); moved++; cnt.textContent = `Stones moved: ${moved} of ${n < 10 ? 10 : n < 20 ? 20 : moved}`; if (say[n]) cap(say[n]);
    await arc(400, 660, 420, id); st.innerHTML = ''; if (say[n] && n > 10) await wait(900);
  }
  // step back: the line is a circle
  const kids = [...Array(18)].map((_, i) => { const a = i / 18 * Math.PI * 2 + Math.PI / 2, x = 400 + Math.cos(a) * 300, y = 178 + Math.sin(a) * 104; return [y, G(x, y + 22, `<g transform="scale(.5)">${i === 0 ? Who.bora() : i === 1 ? Who.chol() : i === 17 ? Who.min() : [Who.eunbi, Who.hana, Who.chol][i % 3]()}</g>`)]; }).sort((a, b) => a[0] - b[0]).map(a => a[1]).join('');
  const ring = [...Array(9)].map((_, i) => `<g>${stoneArt(i + 1, .62)}</g>`).join('');
  openOv(`<h2>Stones moved: ${moved}</h2><div class="pic">${svg(800, 320, R(0, 0, 800, 320, '#b3a67c', 12) + E(400, 178, 250, 80, '#a5986e') + kids + `<g id="ring">${ring}</g>`)}</div><p class="cap">The line goes all the way round. It is very efficient. The stones never have to be put down.</p><div class="row"><button data-p="1">How well organized!</button></div>`);
  const g = [...ov.querySelectorAll('#ring>g')], t0 = performance.now(); let on = true;
  const spin = t => { if (!on || my !== run) return; g.forEach((e, i) => { const a = (t - t0) / 5200 + i / 9 * Math.PI * 2; e.setAttribute('transform', `translate(${400 + Math.cos(a) * 270} ${172 + Math.sin(a) * 88})`); }); requestAnimationFrame(spin); }; requestAnimationFrame(spin);
  await pickOne(); on = false; Snd.fx('pop');
  openOv(`<h2>Pass the stones along</h2><div class="pic">${svg(800, 320, R(0, 0, 800, 320, '#c5cdc6', 12) + P('M0 250q400-30 800 0v70H0z', '#b3a67c') + view + G(400, 204, stoneArt(4, 1.4)))}</div><p class="cap">Here is the one with the line on it.</p><div class="row"><button data-p="pass">Pass it on</button><button data-p="down">Put it down</button></div>`);
  const k = await pickOne();
  if (k === 'down') {
    if (Snd.ctx) Snd.mus.gain.setTargetAtTime(.06, Snd.ctx.currentTime, .3);
    openOv(`<h2></h2><div class="pic">${svg(800, 320, R(0, 0, 800, 320, '#c5cdc6', 12) + P('M0 250q400-30 800 0v70H0z', '#b3a67c') + view + G(490, 296, stoneArt(4, 1.4)))}</div><p class="cap"></p>`);
    await wait(2200); cap('Nobody is holding a stone.'); await wait(3400); cap('Chol has sat down. So have eleven others.'); await wait(3800);
    if (Snd.ctx) Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, .1); cap('For ten seconds there was no stone. This has been entered as a stone.'); Snd.fx('ok'); ov.insertAdjacentHTML('beforeend', '<button data-p="1">Lovely</button>'); await pickOne();
  } else { Snd.fx('ok'); await arcless(); }
  closeOv(); return { moved, down: k === 'down' };
}
async function arcless() { cap('It will be back in a minute!'); await wait(1800); }

// ---- the road, and the car that is not coming ----
const WALLS = [
  [`${[0, 1, 2, 3, 4].map(i => L(`M${120 + i * 14} 90v46`, '#8a7c62', 4)).join('')}${L('M112 124l74-22', '#8a7c62', 4)}${[0, 1, 2].map(i => L(`M${214 + i * 14} 92v44`, '#8a7c62', 4)).join('')}${L('M430 70v110M480 70v110M390 106h132M390 146h132', '#8a7c62', 4)}${L('M400 78l18 18M418 78l-18 18M446 118l18 18M464 118l-18 18', '#8a7c62', 4)}${C(501, 88, 10, 'none', 'stroke="#8a7c62" stroke-width="4"')}${C(501, 164, 10, 'none', 'stroke="#8a7c62" stroke-width="4"')}`, 'Somebody has been counting. Somebody else has been playing tic-tac-toe, over what looks like several years.'],
  [`${L('M150 60v150M150 80h22M150 108h22M150 140h22M150 178h22', '#8a7c62', 4)}${['9살', '8살', '7살', '6살'].map((t, i) => T(204, [88, 116, 148, 186][i], 18, t, '#8a7c62')).join('')}${L('M440 180q-20-60 30-70l6-24 18 18 24-2 12-20 4 32q34 40 0 72zM486 132v6M516 130v6M494 150q8 8 16 0', '#8a7c62', 4)}`, 'Children have been measuring themselves here. Everyone who has ever swept this road has stood where you are standing.'],
  [`${T(330, 170, 96, 'ㅂ', '#7d6f56')}${L('M430 120q50-56 100 0-12-8-25 0-12-8-25 0-13-8-25 0-12-8-25 0M480 118v58q0 12-12 12', '#7d6f56', 5)}`, 'ㅂ. And an umbrella. It has been scratched in with a nail, and painted over, and it is still there.']
];
async function roadTask() {
  const my = run; let saw = 0;
  const W = 800, H = 330;
  for (let round = 0; round < 3; round++) {
    openOv(`<h2>Sweep the road</h2><div class="pic"><canvas width="${W}" height="${H}" tabindex="0" aria-label="A road covered in leaves. Drag to sweep, or press space."></canvas></div><p class="cap">${['Sweep every leaf off the road, so that nobody in a car has to notice it. No car is coming.', 'Some new leaves. The road must have been so clean that they wanted to be on it.', 'Nearly there! Nearly there again!'][round]}</p><div class="row"><b id="pct"></b><button id="turn" hidden>Admire the wall!</button></div>`);
    const cv = ov.querySelector('canvas'), x = cv.getContext('2d'), pct = ov.querySelector('#pct'), turn = ov.querySelector('#turn');
    const L0 = 26, leaves = [...Array(L0)].map((_, i) => ({ x: 40 + Math.random() * 720, y: 80 + Math.random() * 170, a: Math.random() * 6, c: ['#c97b35', '#b35c2c', '#d9a441', '#9b6a34'][i % 4], vx: 0, vy: 0 }));
    let br = [400, 300], down = false, on = true, done; const swept = new Promise(r => done = r);
    const off = l => l.y < 48 || l.y > 282;
    const sweep = (nx, ny) => { const dx = nx - br[0], dy = ny - br[1]; leaves.forEach(l => { if (!off(l) && Math.hypot(l.x - nx, l.y - ny) < 46) { l.vx += dx * .16 + (l.x - nx) * .03; l.vy += dy * .16 + (l.y - ny) * .05; } }); br = [nx, ny]; };
    const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
    cv.onpointerdown = e => { try { cv.setPointerCapture(e.pointerId); } catch (_) {} down = true; br = at(e); Snd.fx('sweep'); };
    cv.onpointermove = e => { if (down) sweep(...at(e)); }; cv.onpointerup = cv.onpointercancel = () => down = false;
    cv.onkeydown = e => { if (e.key !== ' ') return; e.preventDefault(); const l = leaves.find(l => !off(l)); if (l) { br = [l.x, l.y - 30]; l.vy = 12; Snd.fx('sweep'); } };
    const draw = () => {
      if (!on || my !== run) return;
      x.fillStyle = '#9dac86'; x.fillRect(0, 0, W, H); x.fillStyle = '#7f7d7c'; x.fillRect(0, 48, W, 234); x.fillStyle = '#c9c2b2'; x.fillRect(0, 42, W, 9); x.fillRect(0, 279, W, 9);
      x.fillStyle = '#d8d3c4'; for (let i = 0; i < 8; i++) x.fillRect(20 + i * 104, 161, 58, 6);
      leaves.forEach(l => { l.x += l.vx; l.y += l.vy; l.vx *= .86; l.vy *= .86; l.x = Math.max(12, Math.min(W - 12, l.x)); l.a += l.vx * .04; if (l.y > 316) l.y = 316; if (l.y < 14) l.y = 14; x.save(); x.translate(l.x, l.y); x.rotate(l.a); x.fillStyle = l.c; x.beginPath(); x.moveTo(-15, 0); x.quadraticCurveTo(0, -13, 15, 0); x.quadraticCurveTo(0, 13, -15, 0); x.fill(); x.strokeStyle = '#0003'; x.lineWidth = 2; x.beginPath(); x.moveTo(-18, 0); x.lineTo(12, 0); x.stroke(); x.restore(); });
      x.save(); x.translate(...br); x.rotate(.25); x.fillStyle = '#c2a05a'; x.fillRect(-4, -110, 8, 90); x.fillStyle = '#d9322e'; x.fillRect(-12, -26, 24, 9); x.fillStyle = '#cfae62'; x.beginPath(); x.moveTo(-12, -18); x.lineTo(12, -18); x.lineTo(34, 22); x.lineTo(-34, 22); x.fill(); x.restore();
      const c = leaves.filter(off).length / L0; pct.textContent = `Spotless: ${Math.round(c * 100)}%`; if (c >= .92) done(); requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw); await swept;
    Snd.fx('horn'); pct.textContent = 'Spotless: 99%'; cap(['A horn! No car is coming. Quick, turn round and admire the wall!', 'The horn again! Nothing is coming, very fast!', 'Horn! You know what isn\'t coming!'][round]); turn.hidden = false;
    const ok = await Promise.race([press(turn).then(() => 1), wait(6000).then(() => 0)]); on = false;
    if (!ok) { saw++; Snd.fx('car'); openOv(`<h2>Oh!</h2><div class="pic">${svg(800, 330, R(0, 0, 800, 330, '#7f7d7c', 12) + R(0, 150, 800, 90, '#1f1d24', 0, 'opacity=".85"') + [...Array(7)].map((_, i) => R(i * 120, 160, 90, 26, '#3a3740')).join('') + [...Array(9)].map((_, i) => L(`M0 ${40 + i * 32}H800`, '#fff', 2, 'opacity=".18"')).join(''))}</div><p class="cap">You saw a car! It had curtains. Luckily you saw it so briefly that it was a bus.</p><button data-p="1">What a nice bus</button>`); await pickOne(); }
    else {
      Snd.fx('car'); const [a, t] = WALLS[round];
      openOv(`<h2>Admire the wall</h2><div class="pic">${svg(660, 270, R(0, 0, 660, 270, '#cfc3a8', 10) + [54, 108, 162, 216].map((y, i) => L(`M0 ${y}H660` + [0, 1, 2, 3, 4, 5].map(k => `M${k * 130 + i % 2 * 65} ${y - 54}v54`).join(''), '#bdb092', 2)).join('') + a + `<rect class="beam" x="-300" y="0" width="260" height="270" fill="#fff6cf" opacity=".55"/>`)}</div><p class="cap">Something goes past behind you. It isn't anything.</p>`);
      await wait(2600); cap(t); ov.insertAdjacentHTML('beforeend', '<button data-p="1">Turn back round</button>'); await pickOne();
    }
    Snd.fx('pop');
  }
  openOv(`<h2>Spotless!</h2><div class="pic">${svg(800, 300, R(0, 0, 800, 300, '#9dac86', 12) + R(0, 44, 800, 210, '#7f7d7c') + [...Array(22)].map((_, i) => E(40 + i * 173 % 720, 70 + i * 67 % 160, 14, 7, ['#c97b35', '#b35c2c', '#d9a441'][i % 3], `transform="rotate(${i * 41} ${40 + i * 173 % 720} ${70 + i * 67 % 160})"`)).join('') + stk('clean', 400, 140, -6, 1.5, 'land'))}</div><p class="cap">The car has gone by and the leaves have come back, so Eun-bi has put the sticker on. The road is spotless! ★★★★★</p><button data-p="1">Good work, road</button>`);
  Snd.fx('ok'); peelable(ov); await pickOne(); closeOv(); return saw;
}

// ---- iron ----
async function ironTask() {
  const I = { nail: ['A nail', .1], bell: ['Bicycle bell', .3], hinge: ['Gate hinge', .4], ladle: ['Ladle', .4], medal: ['Medal for collecting iron', .2], lever: ['Pump handle', 1.6], pot: ['Hana\'s pot', 2] }, my = run;
  const line = { nail: 'A nail. It was holding something up, but nobody can remember what.', bell: 'It rings when you put it on the scale. Goodbye!', hinge: 'From the school gate. The gate is very nearly still a gate.', ladle: 'It has always wanted to be a tractor.', medal: 'Last year\'s medal for collecting iron. It is mostly last year\'s iron.', lever: 'The pump handle from your courtyard. It wasn\'t doing anything. It never was.', pot: 'Hana: “Mom said bring the small one. There\'s only the one, so I brought that.”' };
  const on = new Set(); let trick = false, told = false, res;
  const art = { nail: L('M0 0v-26M-7-26h14', '#5b6266', 5), bell: P('M-18 0q0-26 18-26t18 26z', '#9aa3a8') + C(0, -28, 4, '#5b6266'), hinge: R(-20, -22, 18, 22, '#6d6a66', 2) + R(2, -22, 18, 22, '#6d6a66', 2) + L('M0-26V2', '#4b4846', 5), ladle: L('M-20-34L6-8', '#7d8488', 6) + P('M-6-12h32q-2 16-16 16T-6-12z', '#7d8488'), medal: P('M-9-40h18l-5 18h-8z', '#d9322e') + C(0, -12, 12, '#dba83c') + smile(0, -14, .4), lever: L('M-30-4q30-24 58-16', '#2f4f55', 9) + C(30, -20, 7, '#d9322e'), pot: potArt(0, -8, .8) };
  const weight = G(0, 0, R(-24, -40, 48, 40, '#3b4043', 5) + R(-8, -52, 16, 13, '#3b4043', 3) + T(0, -13, 20, '5', '#fff'));
  openOv(`<h2>Collect five kilos of iron</h2><div class="pic"></div><p class="cap">Eun-bi: “Five kilos each. It's voluntary, so nobody's ever brought less.”</p><div class="row" id="its"></div>`, 'top');
  const total = () => [...on].reduce((a, k) => a + I[k][1], 0) + (trick ? 5 : 0);
  await new Promise(done => {
    const draw = () => {
      const w = total(), d = trick ? 1 : Math.max(-1, Math.min(1, (w - 5) / 3)), a = d * -13, yl = 110 + d * 48, yr = 110 - d * 48, met = w >= 4.99;
      const put = [...on].map((k, i) => G(250 - 62 + i % 4 * 42, yl + 88 - (i / 4 | 0) * 34, `<g transform="scale(.82)">${art[k]}</g>`)).join('') + (trick ? G(250 + 34, yl + 88, weight) : '');
      ov.querySelector('.pic').innerHTML = svg(800, 270, R(0, 0, 800, 270, '#c5cdc6', 12) + R(392, 60, 16, 180, '#4b5358', 3) + R(330, 236, 140, 14, '#4b5358', 4) + L(`M250 ${yl - 20}L550 ${yr - 20}`, '#4b5358', 10) + L(`M250 ${yl - 20}l-60 108M250 ${yl - 20}l60 108M550 ${yr - 20}l-60 108M550 ${yr - 20}l60 108`, '#6d7478', 2.5) + put + (trick ? '' : `<g id="wt" class="hs" tabindex="0" role="button" aria-label="The five kilo weight">${G(550, yr + 88, weight)}</g>`)
        + P(`M170 ${yl + 88}h160q-10 24-40 24h-80q-30 0-40-24z`, '#c9a24a') + P(`M470 ${yr + 88}h160q-10 24-40 24h-80q-30 0-40-24z`, '#c9a24a') + T(400, 44, 24, w.toFixed(1) + ' kg', '#3a2430'));
      ov.querySelector('#its').innerHTML = Object.keys(I).map(k => `<button class="card ${on.has(k) ? 'on' : ''}" data-i="${k}" aria-pressed="${on.has(k)}">${I[k][0]}</button>`).join('') + (met ? '<button id="ok">Hand it in</button>' : '');
      ov.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const k = b.dataset.i; if (on.has(k)) { on.delete(k); cap(k === 'pot' ? 'Hana: “Oh. Are you sure?”' : 'Back off the scale.'); } else { on.add(k); cap(line[k]); } Snd.fx(on.has(k) ? 'clank' : 'pop'); draw(); if (!on.has('pot') && on.size === 6 && !trick && !told) { told = true; hint(); } });
      const wt = ov.querySelector('#wt'); if (wt) { const mv = () => { trick = true; Snd.fx('clank'); draw(); cap('Min-ho has a point. The weight is made of iron. It weighs exactly five kilos.'); }; wt.onclick = mv; wt.onkeydown = e => { if (e.key === 'Enter') mv(); }; }
      const ok = ov.querySelector('#ok'); if (ok) ok.onclick = () => done();
    };
    const hint = async () => { await wait(1500); if (my === run && !trick && !on.has('pot')) cap('Everything but the pot comes to three kilos. Min-ho is looking at the other side of the scales. “What\'s that weight made of?”'); };
    draw(); setTimeout(() => { if (my === run && !told && !trick && !ov.hidden && ov.querySelector('#its')) { told = true; cap('Min-ho is looking at the other side of the scales. “What\'s that weight made of?”'); } }, 40000);
  });
  res = { pot: on.has('pot'), kg: total() }; Snd.fx('ok');
  openOv(`<h2>Target met!</h2><div class="pic">${svg(400, 220, P('M150 10h100l-22 80h-56z', '#d9322e') + P('M185 10h30l-6 80h-18z', '#fff') + C(200, 142, 62, '#b98a2c') + C(200, 142, 53, '#ffd34d') + smile(200, 134, 2))}</div><p class="cap">${res.kg > 5.01 ? `Eun-bi: “${res.kg.toFixed(1)} kilos. That's… is that the…” She looks at the empty scale. “It's iron,” says Min-ho. “It is iron,” says Eun-bi, and writes it down.` : 'Eun-bi: “Five kilos exactly. Well done.”'} You have won a medal for collecting iron. It contains about four nails.</p><button data-p="1">Pin it on</button>`);
  await pickOne(); closeOv(); return res;
}

// ---- making the kite. Nobody is keeping score up here. ----
async function buildTask() {
  const K = (o = {}) => `<g transform="translate(300 150) scale(1.9)">` + (o.face ? `<g>${R(-45, -58, 90, 116, '#ffd34d', 2) + smile(0, -6, 2.4)}</g>` : `<path fill-rule="evenodd" d="M-45-58h90v116h-90z${o.hole ? 'M0-17a17 17 0 1 0 .01 0z' : ''}" fill="#f9f4e6" stroke="#d8cdb6" stroke-width="2"/>` + [-46, -36, -26, 26, 36, 46].map(y => L(`M-44 ${y}h88`, '#9dbbd6', 1.2)).join('') + (o.hole ? [-16, -6, 4, 14].map(y => L(`M-44 ${y}h23M21 ${y}h23`, '#9dbbd6', 1.2)).join('') : [-16, -6, 4, 14].map(y => L(`M-44 ${y}h88`, '#9dbbd6', 1.2)).join('')) + L('M-32-57v114', '#e2a39c', 1.2)
    + (o.sums ? `<g opacity="${o.hole ? .55 : .9}">` + ['7 × 6 = 42', '8 × 4 = 32', '9 × 3 = 26'].map((t, i) => `<text x="-28" y="${-39 + i * (i > 1 ? 34 : 10)}" font-size="8.5" fill="#4a5a7a" font-family="Gowun Batang,serif">${t}</text>`).join('') + `<text x="26" y="52" font-size="9" fill="#c0443c" font-family="Gowun Batang,serif" text-anchor="middle">9/10</text></g>` : '')
    + (o.tear ? P('M22-59h24v24z', '#a9b27d') : '') + (o.patch ? P('M20-59h26v24l-25-2z', '#d9322e') + L('M23-39l20 1.500M22-55l-.5 13', '#fff', 1.2, 'stroke-dasharray="3 3"') : '')
    + (o.art ? `<image href="${o.art}" x="-45" y="-58" width="90" height="116"/>` : '') + (o.st ? `<g transform="rotate(${o.st[0]})">${L('M0-70V-16M0 16V70', '#b08a4a', 3.4)}</g><g transform="rotate(${o.st[1]})">${L('M0-70V-16M0 16V70', '#b08a4a', 3.4)}</g>` + L('M-47-57h94', '#b08a4a', 4) : '')) + '</g>';
  const show = (o, c, b) => openOv(`<h2></h2><div class="pic">${svg(600, 310, K(o))}</div><p class="cap">${c}</p>${b}`, 'plain');
  show({ face: 1 }, 'The sun, off its sky.', '<button data-p="1">Turn it over</button>'); await pickOne(); Snd.fx('peel');
  show({ sums: 1 }, '“It\'s got sums on the back. It\'s somebody\'s exercise book.”', '<button data-p="1">Look closer</button>'); await pickOne();
  show({ sums: 1 }, '“They got nine out of ten. That\'s good. I wonder who they were.”', '<button class="hold"><i></i>Hold to cut the hole</button>');
  await hold(ov.querySelector('.hold'), 3200, () => cap('“Keep going round. It has to join up.”')); Snd.fx('peel');
  show({ sums: 1, hole: 1 }, '“That\'s so the wind can get through. If you don\'t give it a hole, it makes one.”', '<button data-p="1">Pick up the bamboo</button>'); await pickOne();
  const st = [-20, 8];
  show({ sums: 1, hole: 1, st }, '“Two sticks, crossed. However you think.”', `<div class="row"><input type="range" id="s0" min="-80" max="80" value="${st[0]}" aria-label="First stick"><input type="range" id="s1" min="-80" max="80" value="${st[1]}" aria-label="Second stick"><button data-p="1">Like that</button></div>`);
  ov.querySelectorAll('input').forEach((n, i) => n.oninput = () => { st[i] = +n.value; ov.querySelector('.pic').innerHTML = svg(600, 310, K({ sums: 1, hole: 1, st })); }); await pickOne();
  show({ sums: 1, hole: 1, st, tear: 1 }, '“Is it straight?” “Not very.” “That\'s all right. Oh. The corner\'s torn.”', '<button data-p="1">What have we got that\'s cloth?</button>'); await pickOne(); Snd.fx('peel');
  show({ sums: 1, hole: 1, st, patch: 1 }, 'He bites the end off his scarf. “It\'s only the end. Nobody looks at the end.”', '<button data-p="1">Sew it on</button>'); await pickOne();
  // the one thing in the game that is up to you
  openOv(`<h2></h2><div class="pic"><div id="dr">${svg(180, 232, `<g transform="translate(90 116) scale(2)">${kiteArt('', 0)}</g>`)}<canvas width="360" height="464" aria-label="The kite. Draw on it if you like."></canvas></div></div><p class="cap">“There's a bit of charcoal. Do you want to put something on it? I don't mind what.”</p><div class="row"><button data-p="wipe">Rub it out</button><button data-p="ok">It's done</button></div>`, 'plain');
  const cv = ov.querySelector('canvas'), x = cv.getContext('2d'); let last = null, any = false; x.strokeStyle = '#3b3436'; x.lineWidth = 9; x.lineCap = x.lineJoin = 'round';
  const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 360 / r.width, (e.clientY - r.top) * 464 / r.height]; };
  const line = (a, b) => { x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke(); };
  cv.onpointerdown = e => { try { cv.setPointerCapture(e.pointerId); } catch (_) {} last = at(e); any = true; line(last, [last[0] + .1, last[1]]); }; cv.onpointermove = e => { if (!last) return; const p = at(e); line(last, p); last = p; }; cv.onpointerup = cv.onpointercancel = () => last = null;
  while (await pickOne() === 'wipe') { x.clearRect(0, 0, 360, 464); any = false; Snd.fx('sweep'); }
  let art = ''; if (any) { x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(180, 232, 70, 0, 7); x.fill(); const s = document.createElement('canvas'); s.width = 180; s.height = 232; s.getContext('2d').drawImage(cv, 0, 0, 180, 232); art = s.toDataURL('image/png'); }
  show({ sums: 1, hole: 1, st, patch: 1, art }, any ? '“I like it. I don\'t know what it is, but I like it.”' : '“Plain\'s good. You can see it better.”', '<button class="hold"><i></i>Hold to tie the string</button>');
  await hold(ov.querySelector('.hold'), 2600, () => cap('“Tighter than that. It\'s got to go a long way.”'));
  show({ sums: 1, hole: 1, st, patch: 1, art }, '“The string\'s from the man on the bench. He said it was only good for one thing.”', '<button data-p="1">Stand up in the wind</button>'); await pickOne(); closeOv();
  return art;
}

// ---- flying it ----
async function flyTask(art) {
  const my = run, W = 800, H = 440;
  openOv(`<div class="pic"><canvas width="${W}" height="${H}"></canvas></div><p class="cap">“Hold it, and it climbs. Let it go, and it goes.”</p><button class="hold" id="pull"><i></i>Hold the string</button>`, 'plain fly');
  const cv = ov.querySelector('canvas'), x = cv.getContext('2d'), b = ov.querySelector('#pull');
  const img = new Image(); const loaded = new Promise(r => { img.onload = img.onerror = r; }); 
  img.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-50 -64 100 124" width="300" height="372">${kiteArt('', 0)}</svg>`); await loaded;
  const pic = new Image(); if (art) { pic.src = art; await new Promise(r => { pic.onload = pic.onerror = r; }); }
  let down = false; const on = e => { if (e.type === 'keydown') { if (!/^( |Enter)$/.test(e.key)) return; e.preventDefault(); } down = true; b.classList.add('now'); }, up = () => { down = false; b.classList.remove('now'); };
  [b, cv].forEach(n => { n.addEventListener('pointerdown', on); n.addEventListener('contextmenu', e => e.preventDefault()); }); b.addEventListener('keydown', on); b.addEventListener('keyup', up); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  let len = 90, th = .5, t = 0, cam = 0, alt = 0, kx = 0, ky = 0, mode = 'fly', loose = 0, best = 0, sway = 0, above = 0, tight = 0, full = 0; const MAX = 3000;
  const caps = [[150, '“It\'s up! It\'s up!”'], [420, '“Not so hard. It goes if you let it.”'], [700, '“You can see our building. It\'s quite small.”'], [950, '“What can it see? Can it see who\'s eating the buns?”'], [1150, '“It\'s a kite, Bora. It can\'t tell us.”'], [1320, '“I hadn\'t thought about that part.”'], [1620, '“It\'s gone in the cloud.”'], [1820, '“It\'s still pulling, though.”']]; let ci = 0;
  const clouds = [...Array(26)].map((_, i) => [i * 137 % 1000 - 100, 1560 + i * 83 % 520, 90 + i * 47 % 120]);
  const lerp = (a, c, k) => a.map((v, i) => v + (c[i] - v) * k), rgb = c => `rgb(${c.map(Math.round)})`;
  const loop = done => { let prev = performance.now(); const f = now => {
    if (my !== run) return; const dt = Math.min(.05, (now - prev) / 1000); prev = now; t += dt;
    const gust = .75 + .3 * Math.sin(t * .7) + .2 * Math.sin(t * 1.9 + 1);
    if (mode === 'fly') {
      if (down) { th += (1.28 - th) * dt * .9 * gust; len = Math.max(80, len - 24 * dt); tight = Math.min(1, tight + dt); }
      else { const sp = Math.max(0, th - .3) * 118 * gust; len = Math.min(MAX, len + sp * dt); th -= dt * .13 * (1.35 - th * .5); if (len < MAX) tight = Math.max(0, tight - dt * 2); }
      if (th < .34) { th = .34; if (!down) cap('“It\'s dropping! Hold it!”'); }
    }
    sway += dt * gust; const wob = Math.sin(sway * 1.7) * .035;
    if (mode === 'loose') loose += dt;
    kx = Math.cos(th + wob) * len * .16 + 60; alt = Math.sin(th + wob) * len; if (mode === 'loose') { alt = Math.max(60, best - loose * loose * 260); kx = 60 + 40 * loose + Math.cos(th) * len * .16; }
    ky = alt; cam += ((mode === 'loose' ? Math.max(0, ky - 200) : Math.max(0, ky - 210)) - cam) * Math.min(1, dt * 2.6);
    if (len >= MAX && !full) { full = 1; cap('“That\'s nearly all of it. Hold it now, it\'ll climb.”'); }
    while (ci < caps.length && mode === 'fly' && alt > caps[ci][0]) cap(caps[ci++][1]);
    draw(); if (mode === 'fly' && alt > 2250) above += dt;
    if (done()) return; requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const Y = a => H - 60 - (a - cam);
  const draw = () => {
    const h = cam + 200, low = [166, 178, 186], mid = [222, 224, 226], hi = [96, 158, 214], top = [52, 104, 176];
    const c1 = h < 1500 ? lerp(low, mid, h / 1500) : h < 2200 ? lerp(mid, hi, (h - 1500) / 700) : lerp(hi, top, Math.min(1, (h - 2200) / 1000)), c0 = h < 1700 ? lerp([214, 214, 208], mid, h / 1700) : h < 2300 ? lerp(mid, [255, 226, 176], (h - 1700) / 600) : [255, 226, 176];
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, rgb(c1)); g.addColorStop(1, rgb(c0)); x.fillStyle = g; x.fillRect(0, 0, W, H);
    // the sun, which nobody has drawn a face on
    if (h > 1900) { const sy = 120 + (1 - Math.min(1, (h - 1900) / 700)) * 160, sa = Math.min(1, (h - 1900) / 500), sg = x.createRadialGradient(290, sy, 10, 290, sy, 420); sg.addColorStop(0, `rgba(255,253,240,${sa})`); sg.addColorStop(.1, `rgba(255,250,222,${sa})`); sg.addColorStop(.14, `rgba(255,238,180,${sa * .6})`); sg.addColorStop(.45, `rgba(255,226,160,${sa * .25})`); sg.addColorStop(1, 'rgba(255,226,160,0)'); x.fillStyle = sg; x.fillRect(0, 0, W, H); }
    // the city
    const p = .45, cy = H - 120 + cam * p; if (cy < H + 260) { for (let i = 0; i < 30; i++) { const bh = 30 + i * 37 % 66; x.fillStyle = ['#aa9d9f', '#9ba6a4', '#ada293'][i % 3]; x.fillRect(i * 28 - 10, cy - bh, 22, bh + 200); x.fillStyle = '#87919a'; for (let k = 0; k < 6; k++) x.fillRect(i * 28 - 6 + k % 2 * 9, cy - bh + 6 + (k / 2 | 0) * 12, 5, 6); } }
    // hill, wall and what the wall is round
    const gy = Y(0); if (gy < H + 520) {
      x.fillStyle = '#b9bd92'; x.fillRect(560, gy - 70, 300, 80); x.fillStyle = '#f7ecdc'; x.fillRect(640, gy - 128, 150, 62); x.fillStyle = '#c9574b'; x.beginPath(); x.moveTo(622, gy - 128); x.lineTo(715, gy - 172); x.lineTo(808, gy - 128); x.fill(); x.fillStyle = '#d9c8b1'; for (let i = 0; i < 6; i++) x.fillRect(650 + i * 25, gy - 122, 7, 54);
      x.fillStyle = '#eaf4f8'; x.fillRect(598, gy - 104 + Math.sin(t * 9) * 3, 5, 40); x.fillRect(588, gy - 92, 4, 28); x.fillRect(609, gy - 92, 4, 28);
      x.fillStyle = '#d8cdb8'; x.fillRect(530, gy - 62, 290, 74); x.fillStyle = '#b0564c'; x.fillRect(522, gy - 70, 298, 12);
      x.fillStyle = '#98a46c'; x.beginPath(); x.moveTo(-10, gy + 10); x.quadraticCurveTo(300, gy - 26, 820, gy + 2); x.lineTo(820, gy + 400); x.lineTo(-10, gy + 400); x.fill();
      [[110, '#35507e', '#2d2028'], [150, '#4a7fb0', '#33262a']].forEach(([px, c, hr]) => { x.fillStyle = c; x.fillRect(px - 8, gy - 26, 16, 22); x.fillStyle = '#f5cfb1'; x.beginPath(); x.arc(px, gy - 34, 9, 0, 7); x.fill(); x.fillStyle = hr; x.beginPath(); x.arc(px, gy - 37, 9.5, Math.PI, 0); x.fill(); x.fillStyle = '#d9322e'; x.fillRect(px - 6, gy - 27, 12, 4); });
    }
    // cloud
    clouds.forEach(([cx, ca, r], i) => { const yy = Y(ca), xx = (cx + t * (8 + i % 5 * 3)) % 1000 - 100; if (yy < -260 || yy > H + 260) return; const cg = x.createRadialGradient(xx, yy, 5, xx, yy, r * 1.5); cg.addColorStop(0, 'rgba(255,255,255,.85)'); cg.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = cg; x.fillRect(xx - r * 1.5, yy - r * 1.5, r * 3, r * 3); });
    if (h > 1950) { const up = Math.min(1, (h - 1950) / 600), by = -120 + up * up * (3 - 2 * up) * (H + 30); [['#f3d9c4', 0, 88, 46], ['#fbe9da', 26, 74, 38], ['#fffaf4', 56, 92, 44]].forEach(([c, dy, a, e], k) => { x.fillStyle = c; x.beginPath(); for (let i = -1; i < 12; i++) { const ex = i * 82 + (t * (6 + k * 5)) % 82, ey = by + dy + (i * 29 + k * 17) % 22; x.moveTo(ex + a, ey); x.ellipse(ex, ey, a, e, 0, 0, 7); } x.fill(); x.fillRect(0, by + dy + 14, W, H + 400); }); }
    // string and kite
    const sx = 260 + kx * .52, sy = Y(ky); x.strokeStyle = 'rgba(70,60,56,.75)'; x.lineWidth = 1.6; x.beginPath(); if (mode !== 'loose') { const hy = Y(28); x.moveTo(118, hy); x.quadraticCurveTo((118 + sx) / 2 + 30, (hy + sy) / 2 + 60 * (1 - tight), sx, sy); } else { x.moveTo(sx - 60 - loose * 20, sy + 150); x.quadraticCurveTo(sx - 10, sy + 90, sx, sy); } x.stroke();
    x.save(); x.translate(sx, sy); x.rotate(.22 + wob2() + (mode === 'loose' ? Math.sin(loose * 3) * .5 : 0)); const s = Math.max(.75, 1.25 - ky / 6000); x.scale(s, s);
    x.strokeStyle = '#8a7a66'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(0, 56); x.bezierCurveTo(Math.sin(t * 5) * 18, 76, Math.sin(t * 5 + 1) * -18, 98, Math.sin(t * 5 + 2) * 14, 124); x.stroke(); x.drawImage(img, -50, -64, 100, 124); if (art) x.drawImage(pic, -45, -58, 90, 116); x.restore();
  };
  const wob2 = () => Math.sin(sway * 1.7) * .12 + Math.sin(sway * 4.1) * .04;
  Snd.lev('windG', .2, 2);
  await new Promise(r => loop(() => { if (above > 2.5) r(); return mode === 'done'; }));
  // above the cloud
  cap(''); Snd.fx('above'); await wait(5200); cap('“What\'s it like up there, do you think?”'); await wait(3600);
  b.outerHTML = '<div class="row" id="fr"><button data-p="1">“Sunny.”</button></div>'; await pickOne(); ov.querySelector('#fr').innerHTML = ''; await wait(5000);
  cap('“That\'s it. That\'s all the string there is.”'); Snd.lev('windG', .42, 2); tight = 1; await wait(3400);
  cap('It is pulling very hard.'); ov.querySelector('#fr').innerHTML = '<button data-p="hold">Hold on</button><button data-p="go">Let it go</button>'; const k = await pickOne(); ov.querySelector('#fr').innerHTML = '';
  if (k === 'hold') { cap('You both hold on.'); await wait(3000); Snd.fx('snap'); cap('The string breaks.'); } else { Snd.fx('snap'); cap('You open your hand.'); }
  best = ky; mode = 'loose'; Snd.lev('windG', .16, 3); await wait(4200); cap('“Oh.”'); await wait(1600); cap('It goes over the wall.'); await wait(3200); mode = 'done';
  removeEventListener('pointerup', up); removeEventListener('pointercancel', up); closeOv(); return k;
}

// ---- the evening ----
async function confessTask(fault) {
  const A = [['It made me feel', [['a bit sorry', -1], ['sorry with my whole face', 0], ['unworthy of chairs', 2]]], ['I noticed it', [['just now', -1], ['during a song', 0], ['in a dream, and woke the whole building', 1]]], ['From now on I will', [['try', -2], ['improve by four percent', 0], ['write it out two hundred times', 1]]]];
  const pick = [null, null, null]; const sum = () => pick.reduce((a, p, i) => a + (p === null ? 0 : A[i][1][p][1]), 0);
  openOv(`<h2>Share your fault</h2><p id="sent"></p><div class="gauge"><span>Boasting</span><b>Sincere</b><span>Another room</span><i></i></div><div id="opts"></div><p class="cap">A good fault is big enough to be sorry for and small enough to go home after.</p><div class="row" id="go"></div>`, 'top');
  await new Promise(done => {
    const draw = () => {
      const s = sum(), full = pick.every(p => p !== null); ov.querySelector('#sent').textContent = `“${FAULTS[fault][1]}.` + A.map((a, i) => pick[i] === null ? '' : ` ${a[0]} ${a[1][pick[i]][0]}.`).join('') + '”';
      ov.querySelector('.gauge i').style.left = Math.max(2, Math.min(98, 50 + s * 15)) + '%';
      ov.querySelector('#opts').innerHTML = A.map((a, i) => `<div class="row"><b>${a[0]}…</b>${a[1].map((o, k) => `<button class="card ${pick[i] === k ? 'on' : ''}" data-r="${i}" data-k="${k}">${o[0]}</button>`).join('')}</div>`).join('');
      ov.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { pick[b.dataset.r] = +b.dataset.k; Snd.fx('pop'); const v = sum(); cap(!pick.every(p => p !== null) ? 'Go on. Everyone is listening with great interest.' : v < 0 ? 'Too small. It is starting to sound like a boast.' : v > 0 ? 'Too big. That would need a different room.' : 'Perfectly sincere. You can almost remember doing it.'); draw(); });
      ov.querySelector('#go').innerHTML = full ? '<button id="sh">Share it</button>' : ''; const sh = ov.querySelector('#sh');
      if (sh) sh.scrollIntoView({ block: 'nearest' }); if (sh) sh.onclick = () => { if (!sum()) { Snd.fx('ok'); done(); } else { Snd.fx('click'); cap(sum() < 0 ? 'Teacher Yun coughs. A little more sorry, perhaps.' : 'Teacher Yun coughs. A little less sorry, perhaps. Quickly.'); } };
    }; draw();
  });
  closeOv();
}

// He has said it, so it is written down. It can't be unsaid. It can be finished.
async function coverTask() {
  const my = run, R3 = [
    ['My kite went over the wall', 'Min-ho: “I was late because my kite went over the wall.”', [['and we want it back', 0], ['as our gift', 1], ['by accident', 0], ['and we followed it', 0]], 'Leader Ri: “I didn\'t catch the end of that. My hearing is very poor this evening.”', 'Leader Ri: “A gift. I see. And they were… glad to have it?”'],
    ['Nobody lives there', 'Min-ho: “I don\'t know. We knocked. Nobody lives there.”', [['any more', 0], ['and we listened for ages', 0], ['who isn\'t thinking of us', 1], ['as far as we could tell', 0]], 'Teacher Yun\'s chalk snaps in half. Teacher Yun spends a long time looking for the other half.', 'Leader Ri: “…who isn\'t thinking of us. No. Quite right. Nobody.”'],
    ['It smelled of our buns', 'Min-ho: “It smelled of our buns, though. The burnt one and everything.”', [['because they were ours', 0], ['and we were hungry', 0], ['which is how we knew they had arrived', 1], ['all of them', 0]], 'Eun-bi coughs. Then Chol coughs. Then all thirty-six children cough, and Thirty-seven.', 'Leader Ri: “…how we knew they had arrived.” Leader Ri is writing very neatly.']
  ];
  const lines = [];
  for (const [a, said, o, help, good] of R3) {
    let ok = false; const gone = new Set();
    openOv(`<div class="pic"><div id="led"><p class="old"></p><p class="cur"><span></span><i class="blot"></i></p></div></div><p class="cap"></p><div id="tl"></div>`, 'ledger');
    ov.querySelector('.old').textContent = lines.join(' '); cap(said); const cur = ov.querySelector('.cur span'), blot = ov.querySelector('.blot');
    const write = async (txt, from = '') => { for (let i = 1; i <= txt.length; i++) { cur.textContent = from + txt.slice(0, i); if (i % 2) Snd.fx('pen'); await wait(46); } };
    await wait(1600); await write(a); await wait(500);
    while (!ok) {
      blot.style.animation = 'none'; void blot.offsetWidth; blot.style.animation = 'blot 16s linear forwards'; cap('It is written down. You can\'t take it out. You can finish it.');
      ov.querySelector('#tl').innerHTML = o.map(([t], i) => gone.has(i) ? '' : `<button data-p="${i}">…${t}.</button>`).join('');
      const k = await Promise.race([pickOne(), wait(16000).then(() => 'late')]); ov.querySelector('#tl').innerHTML = ''; blot.style.animation = 'none';
      if (k !== 'late' && o[k][1]) { await write(' ' + o[k][0] + '.', a); lines.push(cur.textContent); Snd.fx('stamp'); cap(good); ok = true; await wait(400); ov.querySelector('#tl').innerHTML = '<button data-p="n">Next</button>'; await pickOne(); }
      else { if (k === 'late') S.hes++; else { gone.add(+k); await write(' ' + o[k][0].slice(0, 5), a); } S.helped = (S.helped || 0) + 1; await wait(500); cur.textContent = a; cap(help); Snd.fx('click'); await wait(3600); }
    }
  }
  openOv(`<div class="pic"><div id="led"><p class="cur">${lines.join(' ')}</p></div></div><p class="cap">Leader Ri reads it through to the end, and then reads it through again.</p><div id="tl"></div>`, 'ledger');
  await wait(4200); if (my !== run) return; ov.querySelector('#tl').innerHTML = '<button data-p="1">Breathe in</button>'; await pickOne(); closeOv();
}
