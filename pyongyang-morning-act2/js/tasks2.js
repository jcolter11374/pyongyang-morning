// Act two's hands-on tasks. Each resolves when it is finished.
const cap = t => { const c = ov.querySelector('.cap'); if (c) c.textContent = t; };
const btn = t => `<button>${t}</button>`;
const card = async (h, pic, c, b) => { openOv(`<h2>${h}</h2><div class="pic">${pic}</div><p class="cap">${c}</p>${btn(b)}`); peelable(ov); await press(ov.querySelector('button')); Snd.fx('pop'); };
const choose = (opts) => new Promise(r => { const d = ov.querySelector('.row'); d.innerHTML = opts.map(o => btn(o)).join(''); d.querySelectorAll('button').forEach((b, i) => b.onclick = () => { d.innerHTML = ''; Snd.fx('pop'); r(i); }); });
const svgAt = (svg, e) => { const r = svg.getBoundingClientRect(), v = svg.viewBox.baseVal, k = Math.min(r.width / v.width, r.height / v.height); return [(e.clientX - r.left - (r.width - v.width * k) / 2) / k + v.x, (e.clientY - r.top - (r.height - v.height * k) / 2) / k + v.y]; };

// ---- the photograph album: cover the gap ----
// Each photo has a white hole where somebody was. need = points that have to be covered.
const OH = { oh: () => `<svg x="-44" y="-44" width="88" height="88" viewBox="-46 -200 92 92">${Who.oh()}</svg>`, mrs: () => `<svg x="-44" y="-44" width="88" height="88" viewBox="-46 -194 92 92">${Who.mrs()}</svg>`, plant: () => `<g transform="scale(1)">${StkArt.plant}</g>`, balloon: () => `<g transform="scale(1.05)">${StkArt.balloon}</g>`, ray: () => `<g transform="scale(.95)">${StkArt.ray}</g>` };
const face2 = k => `<g class="ol">${/oh|mrs/.test(k) ? C(0, 0, 40, '#fff') : OH[k]()}</g>` + (/oh|mrs/.test(k) ? `<clipPath id="rd"><circle r="42"/></clipPath>` + C(0, 0, 44, '#fff') + `<g clip-path="url(#rd)">${C(0, 0, 42, '#ffe58a')}${OH[k]()}</g>` : OH[k]());
const gap = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" class="gap">${Who.pak()}</g>`;
const old = s => `<g style="filter:sepia(.75) saturate(.7)">${s}</g>`;
const PHOTOS = [
  { h: 'The day Building 14 opened', tray: ['oh', 'mrs', 'plant'], need: [[330, 128], [330, 185], [330, 245]],
    art: () => old(R(0, 0, 600, 300, '#cfe0e4') + R(60, 20, 480, 210, '#eab0a7') + [...Array(12)].map((_, i) => R(84 + i % 6 * 76, 36 + (i / 6 | 0) * 70, 44, 44, '#8fa5ad', 3)).join('') + R(0, 226, 600, 80, '#c3b8a6') + G(150, 286, `<g transform="scale(.95)">${Who.ri()}</g>`) + G(236, 286, folk(...FOLK[1])) + G(440, 290, `<g transform="scale(.95)">${Who.gran()}</g>`)) + gap(330, 288, 1),
    say: 'The space is for a family. It has always been a family.', done: 'The Oh family, on the day the building opened. Mr. Oh was minus four, and very well behaved.' },
  { h: 'New Year in the courtyard', tray: ['mrs', 'oh', 'plant', 'balloon'], need: [[210, 118], [204, 178], [212, 238], [268, 96]],
    art: () => old(R(0, 0, 600, 300, '#b9c4cc') + R(0, 210, 600, 90, '#eef1f2') + R(300, 40, 260, 170, '#eab0a7') + [0, 1, 2].map(i => R(322 + i * 80, 66, 48, 56, '#8fa5ad', 3)).join('') + [...Array(26)].map((_, i) => C((i * 97) % 600, (i * 53) % 210, 3, '#fff')).join('') + G(400, 290, `<g transform="scale(.9)">${Who.nabi()}</g>`) + G(490, 290, folk(...FOLK[5]))) + gap(210, 288) + `<g transform="translate(268 120) scale(.62)">${P('M-52 0q12-56 86-58 74 2 86 58-14-10-28 0-15-10-29 0-15-10-29 0-15-10-29 0-15-10-29 0-14-10-28 0z', '#fff', 'transform="translate(-34 0)"')}</g>`,
    say: 'He has left a gap in the shape of an umbrella as well. "He" is a figure of speech.', done: 'The Oh family, with a balloon. It was snowing balloons that year.' },
  { h: 'Bora\'s first day at school', tray: ['oh', 'mrs', 'plant', 'balloon'], hand: 1, need: [[222, 132], [216, 190], [214, 246], [296, 214]],
    art: () => old(R(0, 0, 600, 300, '#dfe6d8') + R(260, 30, 300, 180, '#fbf1e6') + R(380, 90, 70, 120, '#7d5136') + T(415, 74, 24, '학교', '#d9322e') + R(0, 208, 600, 92, '#c3b8a6') + G(338, 286, `<g transform="scale(.66)">${Who.bora()}</g>`)) + gap(214, 290) + L('M250 216q28 10 62 20', '#75805e', 15) + C(314, 236, 8, '#d9a583'),
    say: 'You look so happy. You are holding nobody\'s hand.', done: 'Your first day at school. You are holding hands with a balloon, which explains the smile.' }
];
async function albumTask() {
  for (const ph of PHOTOS) {
    const placed = [], left = ph.tray.slice(); let sel = null, slipped = 0, fin; const done = new Promise(r => fin = r);
    openOv(`<h2>${ph.h}</h2><div class="pic"><svg class="photo" viewBox="0 0 600 300" width="640"></svg></div><p class="cap">${ph.say}</p><div class="row tray"></div>`);
    const sv = ov.querySelector('.photo'), tray = ov.querySelector('.tray');
    const bare = () => ph.need.filter(n => !placed.some(s => Math.hypot(s.x - n[0], s.y - n[1]) < 52));
    const paint = () => {
      sv.innerHTML = ph.art() + placed.map((s, i) => `<g transform="translate(${s.x} ${s.y}) rotate(${i % 2 ? 6 : -5})"><g class="${s.fresh ? 'land' : ''}"><g class="pl">${face2(s.k)}</g></g></g>`).join(''); placed.forEach(s => s.fresh = 0);
      tray.innerHTML = left.map((k, i) => `<button class="stkb" data-i="${i}" aria-label="Sticker: ${{ oh: 'Mr. Oh', mrs: 'Mrs. Oh and the baby', plant: 'a plant', balloon: 'a balloon' }[k]}"><svg viewBox="-52 -58 104 116" width="62" height="68">${face2(k)}</svg></button>`).join('') + (left.length ? '' : btn('Peel them all off and try again'));
      tray.querySelectorAll('.stkb').forEach(b => { b.onclick = () => { if (sel === 'drag') { sel = null; return; } const t = bare()[0] || ph.need[0]; put(+b.dataset.i, t[0], t[1]); }; b.onpointerdown = e => drag(e, +b.dataset.i, b); });
      if (!left.length && bare().length) tray.querySelector('button').onclick = () => { placed.length = 0; left.push(...ph.tray); cap('Somebody is still showing. Nobody is still showing. Cover him.'); Snd.fx('peel'); paint(); };
      else if (!left.length) tray.innerHTML = '';
    };
    const put = (i, x, y) => {
      if (x < 0 || x > 600 || y < 0 || y > 300) return; placed.push({ k: left.splice(i, 1)[0], x, y, fresh: 1 }); Snd.fx('pop'); paint(); const n = bare().length;
      if (!n) { left.length = 0; tray.innerHTML = ''; setTimeout(fin, 500); } else if (left.length) cap(['What a lovely likeness! There is still a little space showing.', 'Closer! You can hardly see who isn\'t there.', 'Nearly a family.'][Math.min(2, placed.length - 1)]);
    };
    const drag = (e, i, b) => {
      const g = b.firstChild.cloneNode(true), x0 = e.clientX, y0 = e.clientY; let mv = 0; Object.assign(g.style, { position: 'fixed', zIndex: 20, pointerEvents: 'none', width: '88px', height: '98px', display: 'none' }); ov.append(g);
      const m = v => { if (Math.hypot(v.clientX - x0, v.clientY - y0) > 8) mv = 1; if (mv) Object.assign(g.style, { display: 'block', left: v.clientX - 44 + 'px', top: v.clientY - 49 + 'px' }); };
      const u = v => { removeEventListener('pointermove', m); removeEventListener('pointerup', u); removeEventListener('pointercancel', u); g.remove(); if (mv && v.type === 'pointerup') { sel = 'drag'; setTimeout(() => sel = null, 60); put(i, ...svgAt(sv, v)); } };
      addEventListener('pointermove', m); addEventListener('pointerup', u); addEventListener('pointercancel', u);
    };
    paint(); await done;
    if (ph.hand) {
      const h = placed.reduce((a, b) => Math.hypot(a.x - 296, a.y - 214) < Math.hypot(b.x - 296, b.y - 214) ? a : b), ox = h.x, oy = h.y;
      h.x = 420; h.y = 262; paint(); tray.innerHTML = ''; Snd.fx('peel'); cap('That one won\'t stay on the hand.'); tray.innerHTML = '<button class="hold"><i></i>Hold it down</button>'; await wait(300);
      const b = tray.querySelector('.hold'), slip = () => cap(['It came off again. Longer.', 'Longer than that. You held on for years.', 'It only needs you to let go last.'][slipped++ % 3]);
      b.addEventListener('pointerdown', () => { h.x = ox; h.y = oy; keep(); }); b.addEventListener('keydown', () => { h.x = ox; h.y = oy; keep(); });
      const keep = () => { sv.innerHTML = ph.art() + placed.map((s, i) => `<g transform="translate(${s.x} ${s.y}) rotate(${i % 2 ? 6 : -5})">${face2(s.k)}</g>`).join(''); };
      await hold(b, 5000, () => { h.x = 420; h.y = 262; keep(); slip(); Snd.fx('peel'); }); h.x = ox; h.y = oy; keep();
    }
    Snd.fx('ok'); tray.innerHTML = btn('How we laughed'); cap(ph.done); await press(tray.firstChild); Snd.fx('pop');
  }
  closeOv();
}

// ---- scrubbing: dirt moves one stone to the right, and only the last column has a drain ----
async function scrubTask() {
  const W = 5, H = 3, d = [2, 1, 1, 2, 1, 1, 2, 2, 1, 1, 2, 1, 2, 1, 2]; let n = 0;
  openOv(`<h2>Scrub the courtyard</h2><div class="pic"><svg class="st" viewBox="0 0 600 270" width="640"></svg></div><p class="cap">Every stone must be Clean. Press a stone to scrub it.</p><div class="row"></div>`);
  const sv = ov.querySelector('svg'), col = ['#e9dfcf', '#b3a48c', '#7c6d58'];
  const paint = () => {
    sv.innerHTML = R(0, 0, 600, 270, '#8f8474', 12) + d.map((v, i) => { const x = 14 + i % W * 108, y = 12 + (i / W | 0) * 84; return `<g class="hs" data-i="${i}" tabindex="0" role="button" aria-label="Stone ${i + 1}, ${['clean', 'dirty', 'very dirty'][v]}">${R(x, y, 100, 76, col[v], 9)}${v ? [...Array(v * 4)].map((_, k) => E(x + 18 + (k * 37 + i * 13) % 68, y + 16 + (k * 23 + i * 7) % 48, 7, 4, '#5d5040', 'opacity=".45"')).join('') : L(`M${x + 22} ${y + 54}l14-14M${x + 32} ${y + 58}l10-10`, '#fff', 4)}</g>`; }).join('') + R(558, 12, 30, 244, '#4c4c54', 6) + [...Array(10)].map((_, i) => R(563, 22 + i * 23, 20, 8, '#26262c', 3)).join('');
    sv.querySelectorAll('[data-i]').forEach(g => { const f = () => scrub(+g.dataset.i); g.onclick = f; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const k = g.dataset.i; f(); const q = sv.querySelector(`[data-i="${k}"]`); if (q) q.focus(); } }; });
  };
  let fin; const done = new Promise(r => fin = r);
  const scrub = i => {
    if (!d[i]) return cap('That stone is Clean. Scrubbing it again would be criticism.'); n++; d[i]--; Snd.fx('creak'); const edge = i % W === W - 1;
    if (!edge && d[i + 1] < 2) { d[i + 1]++; cap(['The dirt has moved next door. That happens.', 'Next door again. It is only visiting.', 'There is a drain on the right. The dirt has been told about it.', 'It has to go through everybody first.'][Math.min(3, n / 4 | 0)]); }
    else cap(edge ? 'Down the drain! It goes to another building.' : 'Next door is full, so that dirt has been thanked and dismissed.');
    paint(); if (d.every(v => !v)) setTimeout(fin, 500);
  };
  paint(); await done; Snd.fx('ok');
  cap(`Clean! It took ${n} scrubs. It is now so clean that it looks as if somebody told you to clean it.`);
  await choose(['Is that bad?']);
  // the leaves
  const X = [[110, 60], [420, 40], [250, 130], [500, 200], [170, 220]], lv = []; ov.querySelector('h2').textContent = 'Make it look natural';
  const lines = ['That one looks placed. It has been moved to where a leaf would fall.', 'Too close to the first. Leaves fall 1.4 meters apart.', 'Too proud. Corrected.', 'Beautiful! It was also moved.', 'Natural! Nobody has ever been here.'];
  cap('Here are five approved leaves. Drop them anywhere you like.'); 
  const leaf = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})" style="transition:transform .7s">${P('M-26 0q26-28 52 0-26 28-52 0z', '#d98a3a') + L('M-26 0h52', '#a5602a', 3)}</g>`;
  const show = () => { paint(); sv.querySelectorAll('[data-i]').forEach(g => { g.onclick = g.onkeydown = null; g.removeAttribute('tabindex'); }); sv.insertAdjacentHTML('beforeend', X.map(p => L(`M${p[0] - 8} ${p[1] - 8}l16 16M${p[0] + 8} ${p[1] - 8}l-16 16`, '#fff', 2.5, 'opacity=".8"')).join('') + lv.map(l => leaf(...l)).join('')); };
  show(); sv.setAttribute('tabindex', '0'); sv.setAttribute('aria-label', 'Courtyard. Press Enter to drop a leaf.');
  await new Promise(r => { let lock = 0; const drop = async (x, y) => { if (lock || lv.length >= 5) return; lock = 1; const k = lv.length; lv.push([x, y, 40]); Snd.fx('pop'); show(); await wait(650); Snd.fx('click'); lv[k] = [...X[k], k * 50]; show(); cap(lines[k]); await wait(500); lock = 0; if (k === 4) r(); };
    sv.onclick = e => drop(...svgAt(sv, e)); sv.onkeydown = e => { if (e.key === 'Enter') drop(300, 135); }; });
  Snd.fx('ok'); await choose(['It looks just as if nothing happened!']); closeOv();
}

// ---- the crossing ----
async function crossTask() {
  let go = 0, x = 0;
  const view = () => `<svg viewBox="0 0 600 260" width="640">` + R(0, 0, 600, 260, '#c3b8a6', 12) + R(0, 40, 600, 0, '#fff') + P('M130 0h340v260H130z', '#8b8a90') + R(262, 0, 76, 260, '#e8b83c') + L('M262 0v260M338 0v260', '#fff3cd', 5) + T(300, 60, 15, '특별', '#7a5a10') + T(300, 80, 15, '차로', '#7a5a10') + [0, 1, 2, 3, 4, 5, 6].map(i => R(140 + i * 47, 170, 28, 60, '#d8d4cc', 2, 'opacity=".55"')).join('')
    + R(96, 60, 8, 130, '#4c4c54', 3) + R(80, 14, 40, 74, '#3a3a40', 8) + C(100, 34, 13, go ? '#5a2a2a' : '#ff5a4f') + C(100, 67, 13, go ? '#5fd08a' : '#234a35') + G(40 + x * 480, 232, `<g transform="scale(.72)">${Who.min(1)}</g>`) + G(78 + x * 470, 244, `<g transform="scale(.72)">${Who.bora()}</g>`) + '</svg>';
  const draw = () => ov.querySelector('.pic').innerHTML = view();
  openOv(`<h2>Wait for the light</h2><div class="pic"></div><p class="cap">The middle lane is kept clear for the Special Guest. Please wait until he has passed.</p><div class="row"></div>`); draw(); await wait(2600);
  cap('Min-ho: "I\'ve counted the cars. Since spring there have been none."'); await choose(['What a well-kept lane!', 'None is a good number!', 'It\'s so ready!']);
  cap('Min-ho: "It\'s the only bit with no holes in it. I measured. The holes stop exactly at the line."'); await choose(['The holes are very polite!', 'We don\'t need it, so it\'s perfect!', 'I hadn\'t noticed any holes!']);
  cap('Nothing comes. It comes from the left, and then it goes on not coming to the right.'); await wait(4200);
  cap('Min-ho: "If he uses it, it\'ll wear out. If he doesn\'t, what\'s it for?"'); await choose(['It\'s for being kept clear!', 'It\'s for admiring from here!', 'Min-ho. Look at the light.'], 1);
  for (;;) {
    go = 0; draw(); cap('Any moment now.'); await wait(1800 + Math.random() * 1200); go = 1; draw(); Snd.fx('ok'); cap('Now! Before somebody important wants it!');
    ov.querySelector('.row').innerHTML = '<button class="hold"><i></i>Hold to cross</button>'; const b = ov.querySelector('.hold');
    let raf, st = 0; const mv = () => { if (st) { x = Math.min(1, (performance.now() - st) / 2600); draw(); } raf = requestAnimationFrame(mv); };
    const on = e => { if (e.repeat) return; if (!st) st = performance.now(); }; b.addEventListener('pointerdown', on); b.addEventListener('keydown', on); mv();
    const ok = await Promise.race([hold(b, 2600, () => {}).then(() => 1), new Promise(r => { const u = () => { if (st) setTimeout(() => r(0), 0); }; b.addEventListener('pointerup', u); b.addEventListener('pointercancel', u); b.addEventListener('keyup', u); addEventListener('pointerup', u, { once: true }); })]);
    cancelAnimationFrame(raf); st = 0; ov.querySelector('.row').innerHTML = ''; if (ok) break; x = 0; draw(); cap('You stopped on the way, so you never set out. Back to the curb!'); await wait(1800);
  }
  x = 1; go = 0; draw(); Snd.fx('ok'); cap('You\'re across! It took eleven minutes, and nobody was inconvenienced.'); await choose(['What a smooth road!']); closeOv();
}

// ---- the queue ----
async function queueTask() {
  let seed = 0, dir = 1;
  const view = (n) => { const a = Math.min(n - 1, 5), door = 226 + a * 74; let s = `<svg viewBox="0 0 600 260" width="640">` + R(0, 0, 600, 260, '#eab0a7', 12) + R(0, 214, 600, 46, '#c3b8a6') + (a < 5 ? R(door, 30, 90, 190, '#fbf1e6', 4) + R(door + 8, 38, 74, 182, '#1f6f6b', 3) + T(door + 45, 80, 16, '빵집', '#fff8ee') : '') + '<g id="qa" class="sl">';
    for (let i = 0; i < a; i++) s += G(200 + i * 74, 236, `<g transform="scale(${dir * .92} .92)">${folk(...FOLK[(seed + i) % 7])}</g>`);
    return s + `</g><g id="qm" class="sl">${G(122, 240, `<g transform="scale(.95)">${Who.bora()}</g>`)}${G(52, 240, `<g transform="scale(.95)">${Who.min(1)}</g>`)}</g></svg>`; };
  const legs = [[[23, 'You are twenty-third! What a good place to start from.'], [14, 'Min-ho: "A lady at the front has been here since the last visit."'], [9, 'Min-ho: "She wasn\'t in it when it started. Her mother was."'], [4, 'You can smell the bakery! It smells of door.'], [1, 'You are next!']],
    [[38, 'You are thirty-eighth! You already know the way.'], [20, 'Min-ho: "I like it better in this direction. You can see where we\'ve been."'], [8, 'The man in front says he isn\'t hungry. He came for the queue.'], [2, 'Min-ho: "What are they queuing for?" Nobody turns round. "For buns," says somebody, after a while.'], [1, 'You are next! Again!']]];
  for (let L2 = 0; L2 < 2; L2++) {
    for (const [n, line] of legs[L2]) {
      let open = 0; openOv(`<h2>Number ${n} in the queue</h2><div class="pic">${view(n)}</div><p class="cap">${line}</p><div class="row"><button id="stp">Step forward</button></div>`);
      if (n === 1) { ov.querySelector('.row').innerHTML = ''; await wait(2600); break; }
      await new Promise(r => {
        const b = $('#stp'), T0 = 2400 + Math.random() * 1800; setTimeout(() => { open = 1; const q = $('#qa'); if (q) q.style.transform = 'translateX(46px)'; Snd.fx('click'); }, T0);
        let early = 0; b.onclick = () => { if (!open) { Snd.fx('pop'); return cap(['That was somebody\'s heel. It has forgiven you.', 'There is no gap yet. Please enjoy where you are.', 'The queue moves when the queue moves.'][early++ % 3]); } b.onclick = null; $('#qm').style.transform = 'translateX(46px)'; Snd.fx('pop'); setTimeout(r, 500); };
      }); seed++;
    }
    Snd.fx('spk');
    if (!L2) { dir = -1; openOv(`<h2>An announcement!</h2><div class="pic">${view(6)}</div><p class="cap">"In the interest of fairness, the front of the queue is now at the back." Everyone turns round. Everyone is delighted.</p><div class="row"></div>`); await choose(['How fair!', 'I was hoping for this!', 'Thirty-eighth!']); dir = 1; }
    else { openOv(`<h2>The queue is complete!</h2><div class="pic">${view(1)}</div><p class="cap">"Thank you for queuing. There is no more queue today. Tomorrow's will be longer." Everyone goes home, very satisfied, with their bags folded.</p><div class="row"></div>`); await choose(['It was a wonderful queue!', 'I had such a good place in it!']); }
  }
  closeOv();
}

// ---- the buns ----
async function bunTask() {
  const tray = (real, st, extra = '') => `<svg viewBox="0 0 600 260" width="640">` + R(0, 0, 600, 260, '#b98a5c', 12) + R(20, 16, 560, 228, '#d9b27c', 10) + real.map((b, i) => bunArt(...b)).join('') + st.map(b => `<g class="pp" transform="translate(${b[0]} ${b[1]}) rotate(${b[2]}) scale(.5)"><g class="ol">${StkArt.bun}</g>${StkArt.bun}</g>`).join('') + extra + '</svg>';
  openOv(`<h2>Knead the dough</h2><div class="pic">${tray([], [], E(300, 150, 84, 44, '#f3e6cd') + E(280, 136, 40, 18, '#fff8ea'))}</div><p class="cap">Jin: "The order is for a hundred. The flour is for six. Lean on it."</p><div class="row"><button class="hold"><i></i>Hold to knead</button></div>`);
  await hold(ov.querySelector('.hold'), 5000, () => cap('Jin: "That was a pat. It isn\'t a dog. Lean."')); Snd.fx('ok');
  const real = [], says = ['One.', 'Two. Thumb underneath. Turn it.', 'Three. That\'s a good one. Don\'t tell it.', 'Four. My grandmother could do two at once.', 'Five. Pinch the top, or it opens its mouth.', 'Six. And that\'s the flour.'];
  openOv(`<h2>Shape a hundred buns</h2><div class="pic"></div><p class="cap">Turn the dough all the way round, then pinch it.</p><div class="row"></div>`);
  for (let i = 0; i < 6; i++) {
    let a = 0; const pic = ov.querySelector('.pic');
    const dr = () => pic.innerHTML = tray(real, [], `<g transform="translate(300 178) rotate(${a * 45})">${E(0, 0, 64 - a * 3, 48 + a * 2, '#f6ead3') + L('M0 0q30-6 40 14M0 0q-26 12-38-8', '#cdb68e', 4)}</g>`);
    dr(); const row = ov.querySelector('.row'); row.innerHTML = '<button id="tn">Turn</button><button id="pn">Pinch</button>';
    await new Promise(r => { $('#tn').onclick = () => { a++; Snd.fx('pop'); dr(); if (a > 7) cap('Jin: "It\'s a bun, not a wheel. Pinch it."'); }; $('#pn').onclick = () => { if (a < 4) { Snd.fx('click'); return cap(['Jin: "It\'s a lump yet. Turn it."', 'Jin: "Half a bun. Keep turning."'][a > 1 ? 1 : 0]); } r(); }; });
    real.push([92 + i * 84, 92, .95]); Snd.fx('ok'); cap(`Jin: "${says[i]}"`);
  }
  ov.querySelector('.pic').innerHTML = tray(real, []); ov.querySelector('.row').innerHTML = ''; await wait(2200);
  cap('6 of 100. Only 94 to go, and no flour to slow you down!'); await choose(['Where are the other ninety-four?']);
  const st = []; let c = 6; const step = [1, 1, 1, 2, 5, 9, 14, 21, 28, 24], line = ['7 of 100. See how even it is!', '8 of 100. No steaming needed!', '9 of 100. Jin looks at the wall.', '11 of 100. That one brought a friend.', '16 of 100. They are helping!', '25 of 100. Production is rising by itself!', '39 of 100. Norms are being exceeded in rooms you aren\'t in!', '60 of 100!', '88 of 100!', '112 of 100! The plan has been overfulfilled by 12 percent, and 6!'];
  openOv(`<h2>Shape a hundred buns</h2><div class="pic">${tray(real, st)}</div><p class="cap">Here is a sheet of buns. Press the tray to bake one!</p><div class="row"></div>`);
  await new Promise(r => { const pic = ov.querySelector('.pic'); const add = (x, y) => { const k = st.length > 9 ? 9 : hits; if (hits > 9) return; const n = Math.min(9, 1 + hits); st.push([x, y, Math.random() * 30 - 15]); for (let j = 1; j < n; j++) st.push([50 + Math.random() * 500, 150 + Math.random() * 78, Math.random() * 40 - 20]); c += step[hits]; cap(line[hits]); hits++; Snd.fx(hits > 6 ? 'ok' : 'pop'); draw(); if (hits > 9) setTimeout(r, 1500); }; let hits = 0;
    const draw = () => { pic.innerHTML = tray(real, st); const sv = pic.firstChild; sv.style.cursor = 'pointer'; sv.setAttribute('tabindex', 0); sv.setAttribute('role', 'button'); sv.setAttribute('aria-label', 'Tray. Press to add a bun.'); sv.onclick = e => add(...svgAt(sv, e)); sv.onkeydown = e => { if (e.key === 'Enter') { add(100 + Math.random() * 400, 190); pic.firstChild.focus(); } }; }; draw(); });
  await choose(['What a harvest!']);
}
// Jin counts to twenty under the breath, and so do you, while the loudspeaker helps.
async function steamTask() {
  let burnt = 0;
  const v = open => `<svg viewBox="0 0 600 250" width="640">` + R(0, 0, 600, 250, '#f2dfc4', 12) + R(0, 200, 600, 50, '#b98a5c') + R(170, 120, 260, 70, '#c99b62', 10) + L('M176 142h248M176 166h248', '#a87a42', 4) + (open ? [0, 1, 2, 3, 4, 5].map(i => bunArt(200 + i * 40, 122, .55, i === 4)).join('') + `<g transform="translate(300 40) rotate(-6)">${E(0, 0, 136, 20, '#d9b27c') + R(-14, -26, 28, 14, '#8a6236', 6)}</g>` : E(300, 118, 136, 20, '#d9b27c') + R(286, 90, 28, 16, '#8a6236', 6)) + steam(230, 84, 1.2) + steam(360, 84, 1.2) + '</svg>';
  for (;;) {
    openOv(`<h2>Lift the lid at twenty</h2><div class="pic">${v(0)}</div><p class="cap">Jin: "The clock stopped the year before last, so we count. I'll start. You finish. Lift it on twenty."</p><div class="row"></div>`);
    await choose(['Ready!']); let n = 0, hit = 0; ov.querySelector('.row').innerHTML = btn('Lift the lid'); ov.querySelector('.row button').onclick = () => hit = 1;
    const pa = { 9: '"Steel is up nine hundred percent!"', 11: '"Eighteen! Eighteen new songs!"', 13: 'Jin\'s lips are moving.', 15: '"Four! Four seasons, all of them spring!"', 17: 'Somebody outside is applauding a wall.' };
    while (!hit && n < 26) { n++; if (n <= 7) { cap(`Jin: "${['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'][n - 1]}."`); Snd.fx('jin'); } else { if (pa[n]) { cap(pa[n]); if (pa[n][0] === '"') Snd.fx('spk'); } else if (n === 8) cap('Jin: "…"'); Snd.note(150, Snd.now(), .06, .16, 'sine'); } for (let k = 0; k < 10 && !hit; k++) await wait(100); }
    if (n < 18) { Snd.fx('click'); cap(`Jin: "That's ${n}. Raw buns are for people with doctors. Lid on. Again."`); await choose(['Again!']); continue; }
    burnt = n > 21; ov.querySelector('.pic').innerHTML = v(1); Snd.fx('ok'); cap(burnt ? `Jin: "${n}. Late. That one's caught on the side. It's all right. It's still a bun."` : `Jin: "${n === 20 ? 'Twenty' : 'Near enough twenty'}. You've got it. One's caught on the side. One always does. That's how you know they're real."`); await choose(['They smell wonderful.']); break;
  }
}
async function sortTask() {
  const Q = [['bun'], ['stk'], ['bun'], ['burnt'], ['stk'], ['bun'], ['stk'], ['bun'], ['bun']]; let g = [], p = 0;
  openOv(`<h2>Who gets which bun?</h2><div class="pic"></div><p class="cap">Share them out fairly.</p><div class="row"></div>`);
  const draw = k => ov.querySelector('.pic').innerHTML = `<svg viewBox="0 0 600 250" width="640">` + R(0, 0, 600, 250, '#b98a5c', 12) + (k ? k === 'stk' ? `<g transform="translate(300 74) rotate(-5) scale(.95)"><g class="ol">${StkArt.bun}</g>${StkArt.bun}</g>` : bunArt(300, 96, 1.7, k === 'burnt') : '') + R(30, 150, 240, 84, '#c02624', 8) + R(24, 142, 252, 16, '#dba83c', 5) + T(150, 222, 17, 'For the Special Guest', '#fff3cd') + g.map((b, i) => bunArt(58 + i * 37, 196, .52, b)).join('') + R(330, 150, 240, 84, '#c99b62', 8) + T(450, 222, 17, 'For the people', '#3a2430') + [...Array(p)].map((_, i) => `<g transform="translate(${370 + i * 62} 182) scale(.42)">${StkArt.bun}</g>`).join('') + '</svg>';
  let moved = 0; const mv = ['That bun has volunteered to change boxes.', 'So has that one. They are very keen.', 'The people thank the bun for the thought.', 'It got there before you let go of it.'];
  for (const [k] of Q) {
    draw(k); const a = await choose(['For the Special Guest', 'For the people']);
    if (k === 'stk') { if (!a) { cap('A sticker? For him? He would be able to tell. It goes to the people, who would be too polite.'); } else cap('One sticker for the people! It will never go stale.'); p++; }
    else { g.push(k === 'burnt'); cap(a ? mv[moved++ % 4] : k === 'burnt' ? 'Even the burnt one! He enjoys the common touch.' : 'He\'ll be so pleased!'); }
    Snd.fx('pop'); draw();
  }
  await wait(1200); cap('A fair share: six for one, and one hundred and six for everybody.'); Snd.fx('ok'); await choose(['Nobody could complain!']); closeOv();
}

// ---- welcome practice ----
const MOVES = { bow: 'Bow', wave: 'Wave', flower: 'Flowers', gasp: 'Gasp' };
async function greetTask() {
  const who = [['gran', 96, .72], ['oh', 200, .86], ['bora', 300, 1], ['mrs', 400, .86], ['min', 500, 1]];
  const view = () => `<svg viewBox="0 0 600 270" width="640">` + R(0, 0, 600, 270, '#ffd9cf', 12) + R(0, 214, 600, 56, '#c02624') + who.map(([w, x, s]) => `<g transform="translate(${x} 246) scale(${s})"><g class="mv">${Who[w]()}<g class="fw" opacity="0">${L('M40-70v-26', '#43a35b', 5)}${[0, 72, 144, 216, 288].map(a => `<ellipse cx="40" cy="-114" rx="6" ry="10" fill="#ff6f91" transform="rotate(${a} 40 -102)"/>`).join('')}${C(40, -102, 7, '#ffd34d')}</g></g></g>`).join('') + '</svg>';
  const act1 = async (m) => { ov.querySelectorAll('.mv').forEach((g, i) => { g.style.transitionDelay = i * 25 + 'ms'; g.classList.add(m); }); Snd.fx({ bow: 'click', wave: 'pop', flower: 'peel', gasp: 'gasp' }[m]); await wait(520); ov.querySelectorAll('.mv').forEach(g => g.classList.remove(m)); await wait(230); };
  const rounds = [[['bow', 'wave', 'flower'], 'First, he arrives. Watch me, then do it.', 'The chair didn\'t react. That\'s a very good sign.'],
    [['gasp', 'bow', 'flower', 'wave'], 'Now he arrives and we\'re surprised. We\'ve been surprised since six this morning.', 'Better. Mr. Oh, your surprise started early.'],
    [['wave', 'wave', 'gasp', 'bow', 'gasp'], 'Now he arrives and we aren\'t surprised, because we never doubted. Then we\'re surprised by how right we were.', 'Yes. I believed that. The baby believed that.'],
    [['bow', 'bow', 'bow', 'flower', 'gasp', 'wave'], 'And last. He leaves. We\'re grateful, but not relieved. The gasp must not sound relieved.', 'That was… thank you. Everybody breathe in again.']];
  let miss = 0;
  for (const [seq, intro, praise] of rounds) {
    openOv(`<h2>Welcome practice</h2><div class="pic">${view()}</div><p class="cap">Ri: "${intro}"</p><div class="row"></div>`); await choose(['Watch Leader Ri']);
    for (;;) {
      for (const m of seq) { cap(`Ri: "${MOVES[m]}."`); await act1(m); }
      cap('Your turn, all together!'); const row = ov.querySelector('.row'); row.innerHTML = Object.entries(MOVES).map(([k, t]) => `<button data-m="${k}">${t}</button>`).join('');
      const ok = await new Promise(r => { let i = 0, lock = 0; row.querySelectorAll('button').forEach(b => b.onclick = async () => { if (lock) return; lock = 1; const good = b.dataset.m === seq[i]; await act1(b.dataset.m); if (!good) return r(0); cap(`${++i} of ${seq.length}`); lock = 0; if (i === seq.length) r(1); }); });
      row.innerHTML = ''; if (ok) break; miss++; Snd.fx('ri'); cap(['Ri: "Somebody did that from the heart. From the list, please."', 'Ri: "The chair noticed. Once more."', 'Ri: "Nearly. Nearly is what we say about the chair."'][miss % 3]); await wait(2300);
    }
    Snd.fx('ok'); cap(`Ri: "${praise}"`); await choose([praise === rounds[3][2] ? 'And breathe out!' : 'Again!']);
  }
  closeOv();
}
// Five pieces of carpet, one long walk. The one behind goes to the front.
async function carpetTask() {
  const N = 16; let pos = 1, tiles = [0, 1, 2, 3, 4], falls = 0, live = 1, fin; const done = new Promise(r => fin = r);
  const x = i => 24 + (i - Math.max(0, Math.min(N - 9, pos - 3))) * 64;
  openOv(`<h2>Roll out the carpet</h2><div class="pic"></div><p class="cap">Ri: "There's five meters of carpet and sixteen meters of courtyard. He mustn't touch the courtyard."</p><div class="row"></div>`);
  const draw = () => { ov.querySelector('.pic').innerHTML = `<svg viewBox="0 0 600 260" width="640">` + R(0, 0, 600, 260, '#c3b8a6', 12) + [...Array(N + 1)].map((_, i) => L(`M${x(i)} 176v64`, '#ada294', 2)).join('') + (x(N) < 640 ? R(x(N), 60, 70, 170, '#fbf1e6', 4) + R(x(N) + 8, 70, 56, 160, '#5a8f88', 3) + T(x(N) + 35, 54, 17, '14', '#d9322e') : '') + tiles.map(i => R(x(i) + 2, 180, 60, 56, '#c02624', 4) + R(x(i) + 7, 186, 50, 44, 'none', 3, 'stroke="#dba83c" stroke-width="3"')).join('')
    + `<g class="wk">${G(x(pos) + 32, 218, `<g transform="translate(-14 -10) scale(.8)">${Who.oh()}</g><g transform="translate(10 -34) scale(.62)">${seat(0, 0)}</g>`)}</g></svg>`; };
  draw(); await choose(['I\'ll bring the back to the front!']);
  const row = ov.querySelector('.row'); row.innerHTML = '<button id="mv">Move the last piece to the front</button>'; 
  $('#mv').onclick = () => { if (!live) return; const back = Math.min(...tiles), front = Math.max(...tiles); if (back >= pos) return cap('Mr. Oh is standing on that one!'); if (front >= N - 1) return cap('It reaches the door! Hold still and look rich.'); tiles = tiles.filter(t => t !== back).concat(front + 1); Snd.fx('peel'); draw(); };
  const lines = { 4: 'Mr. Oh, carrying the chair: "Is it… is it always this heavy?"', 7: 'Ri: "Faster. He\'s not used to waiting. We are."', 10: 'Min-ho: "It\'s the same bit. I drew a dot on it."', 13: 'Ri: "Nobody drew a dot on it."' };
  (async () => { while (pos < N - 1) { await wait(Math.max(620, 1250 - pos * 45)); if (ov.hidden) return; pos++; if (!tiles.includes(pos)) { live = 0; falls++; draw(); Snd.fx('click'); cap(['The chair has touched the courtyard! From the beginning, and nobody saw.', 'The chair is being very patient. From the beginning.', 'Ri has closed Ri\'s eyes. From the beginning.'][falls % 3]); await wait(2600); pos = 1; tiles = [0, 1, 2, 3, 4]; live = 1; draw(); continue; } if (lines[pos]) cap(lines[pos]); draw(); } fin(); })();
  await done; Snd.fx('ok'); row.innerHTML = ''; cap('The chair has arrived! It never once touched the ground we live on.'); await choose(['Welcome, chair!']); closeOv();
}

// ---- the photograph of the visit ----
async function visitPhoto() {
  let put = 0; const v = () => `<svg class="photo" viewBox="0 0 600 270" width="640">` + R(0, 0, 600, 270, '#eab0a7', 12) + R(0, 206, 600, 64, '#c3b8a6') + G(90, 250, `<g transform="scale(.8)">${Who.gran()}</g>`) + G(186, 252, `<g transform="scale(.9)">${Who.oh()}</g>`) + seat(300, 256, .95) + G(396, 252, `<g transform="scale(.9)">${Who.mrs()}</g>`) + G(470, 254, Who.min(1)) + G(548, 254, `<g transform="scale(.9)">${Who.ri()}</g>`) + (put ? `<g transform="translate(300 160)"><g class="land"><g class="pl"><g class="ol">${StkArt.ray}</g>${StkArt.ray}</g></g></g>` : '') + '</svg>';
  openOv(`<h2>A photograph of the visit</h2><div class="pic">${v()}</div><p class="cap">Everyone is in it who was here. Please add who wasn't.</p><div class="row"><button class="stkb" aria-label="Sticker: the Special Guest"><svg viewBox="-96 -96 192 192" width="74" height="74">${StkArt.ray}</svg></button></div>`);
  await press(ov.querySelector('.stkb')); put = 1; Snd.fx('ok'); ov.querySelector('.pic').innerHTML = v(); cap('There he is! He looks just like his portrait.'); await choose(['I remember it perfectly!', 'He was sitting right there!', 'He was taller than the chair!']); closeOv();
}

// ---- the bun, for real ----
async function breakBun() {
  const v = (t) => `<svg viewBox="0 0 600 260" width="600">` + (t ? `<g transform="translate(-34 0) rotate(-8 270 150)"><clipPath id="ha"><rect x="0" y="0" width="304" height="260"/></clipPath><g clip-path="url(#ha)">${bunArt(300, 200, 3)}</g></g><g transform="translate(34 0) rotate(8 330 150)"><clipPath id="hb"><rect x="304" y="0" width="300" height="260"/></clipPath><g clip-path="url(#hb)">${bunArt(300, 200, 3)}</g></g>` + steam(300, 90, 1) : bunArt(300, 200, 3)) + '</svg>';
  openOv(`<h2></h2><div class="pic">${v(0)}</div><p class="cap">It's still warm in the middle.</p><div class="row"><button class="hold"><i></i>Hold to break it</button></div>`);
  await hold(ov.querySelector('.hold'), 3200, () => cap('Gently.')); Snd.fx('peel'); ov.querySelector('.pic').innerHTML = v(1); cap('One half is bigger.');
  return choose(['Give him the bigger half', 'Keep the bigger half']);
}
