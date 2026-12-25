// Walking about, and playing with a gamepad or the keyboard. Works for every act from the outside: the acts know nothing about it.
// Outdoors and indoors: left and right walk Bora, up and down choose between things in reach, A does it.
// Everywhere else (talk, tasks, lists): directions move between the choices, A chooses.
// A task with a picture to rub, sweep or draw on is listed in PLATES, and the stick moves a ring over it.
(() => {
  const $ = q => document.querySelector(q), root = document.documentElement, body = () => document.body;
  const KEY = 'pyongyang-morning-pad'; let swap = false; try { swap = localStorage.getItem(KEY) === 'swap'; } catch (e) {}
  const run = () => Game.running(), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---- small screens lying on their side get their own layout (css/pad.css) ----
  // Wider and shorter still (a browser with its bars showing, or a small frame): the scene takes the whole height
  // on the left, and the words get a column of their own beside it (html.dk).
  const fit = () => {
    const w = innerWidth, h = innerHeight, wide = root.classList.contains('wide'), small = !wide && h <= 580 && w > h * 1.15, dock = small && (w / h >= 2 || h < 300), css = root.style;
    root.classList.toggle('hh', small); root.classList.toggle('dk', dock); root.classList.toggle('xs', dock && h < 260);
    css.setProperty('--u', clamp(Math.min(.5 + h / 900, w / 540), .66, 2).toFixed(3)); // the size of the words in a wide room
    css.setProperty('--col', Math.round(Math.max(w - h * 5 / 3, Math.min(290, w * .46))) + 'px');
    css.setProperty('--z', dock ? Math.max(.74, Math.min(1, h / 300)).toFixed(3) : 1); css.setProperty('--tz', small ? Math.max(.6, Math.min(1, h / 320)).toFixed(3) : 1);
  };
  addEventListener('resize', fit); addEventListener('fit', fit); fit();

  // ---- what is on the screen besides the game ----
  const el = (id, html = '') => { const d = document.createElement('div'); d.id = id; d.innerHTML = html; d.hidden = true; return d; };
  const pill = el('near'), ring = el('ring'), hint = el('hint'), ctl = el('ctl');
  const btnA = () => `<kbd>${keys ? 'Enter' : swap ? 'B' : 'A'}</kbd>`;
  addEventListener('DOMContentLoaded', () => body().append(pill, ring, hint, ctl));

  // ---- which part of the game is waiting for an answer ----
  const seen = e => { if (!e || !e.isConnected) return false; const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility !== 'hidden'; };
  const PICK = 'button:not(:disabled),input:not(:disabled),[role=button],[role=slider],svg [tabindex="0"]';
  const NOT = '.pads button,.wait,.got,.torn,.off,.pulled,#jr,#fs,svg.st[tabindex],[aria-label^="Tray."],#fw,svg.st[tabindex] [data-i]';
  const list = (box, q = PICK, no = NOT) => box ? [...box.querySelectorAll(q)].filter(e => !e.matches(no) && !e.closest('[hidden]') && seen(e)) : [];
  function where() {
    const ctl = $('#ctl'); if (ctl && !ctl.hidden) return { at: 'list', box: ctl, all: list(ctl), ctl };
    const cover = $('#cover'); if (cover && !cover.hidden) return { at: 'list', box: cover, all: list(cover) };
    const g = run(); if (!g) return { at: 'none', all: [] };
    const q = s => g.root.querySelector(s), full = q('#full'), ov = q('#ov'), panel = q('#panel'), S = g.game.bridge.S();
    if (full.firstChild) return { at: 'list', box: full, all: list(full) };
    if (!q('#fade').hidden) return { at: 'none', all: [] };
    const talk = panel.querySelector('.talk') ? list(panel) : [];
    if (!ov.hidden) return { at: 'task', box: ov, all: list(ov).concat(talk) };
    if (talk.length) return { at: 'talk', box: panel, all: talk };
    const take = [...g.root.querySelectorAll('.take')].filter(seen), scene = q('#scroll'), hs = [...scene.querySelectorAll('[data-h]')].filter(e => !e.matches('.off,.pulled') && seen(e));
    if (take.length) return { at: 'pick', box: g.root, all: take };
    if (S.next === 'morning' && !panel.querySelector('.talk')) return { at: 'pick', box: scene, all: panel.firstChild ? hs : [] };
    if (g.game.bridge.busy()) return { at: 'none', all: [] };
    if (root.classList.contains('jr')) return { at: 'list', box: panel, all: list(panel), journal: 1 };
    if (S.strike && Game.width() <= 1000) return { at: 'pick', box: scene, all: hs.filter(e => e.dataset.h.startsWith('stk:')) };
    const bora = q('#bora'); if (!bora || !seen(bora)) { const aim = g.game.bridge.goal(), first = e => aim.includes(e.dataset.h) ? 0 : 1; return { at: 'pick', box: scene, all: [...hs].sort((a, b) => first(a) - first(b)) }; }
    return { at: 'walk', box: scene, all: hs, bora, S, g };
  }

  // ---- choosing between things ----
  let cur = null, mark = '', rect = null, boxWas = null;
  const name = e => [e.tagName, e.id, JSON.stringify(e.dataset), e.dataset.h || Object.keys(e.dataset).length ? '' : e.textContent.trim().slice(0, 40)].join('|');
  const mid = r => [r.left + r.width / 2, r.top + r.height / 2];
  function light(e) { if (cur && cur !== e) cur.classList.remove('pf'); cur = e; if (e) { if (!e.classList.contains('pf')) e.classList.add('pf'); mark = name(e); rect = e.getBoundingClientRect(); } }
  // Tasks redraw themselves after every press, so the chosen thing has to be found again.
  function settle(w) {
    if (cur && w.all.includes(cur)) { rect = cur.getBoundingClientRect(); return; }
    if (!w.all.length) return light(null);
    let e = w.box === boxWas && mark && w.all.find(x => name(x) === mark);
    if (!e && w.box === boxWas && rect && w.at !== 'talk') { const [x, y] = mid(rect); e = w.all.map(o => { const m = mid(o.getBoundingClientRect()); return [Math.hypot(m[0] - x, m[1] - y), o]; }).sort((a, b) => a[0] - b[0])[0]; e = e && e[0] < 170 ? e[1] : null; }
    boxWas = w.box; light(e || w.all.find(x => x.matches(HOLD)) || w.all[0]);
  }
  function move(w, dx, dy) {
    settle(w); if (!cur) return; const a = cur.getBoundingClientRect(), [x, y] = mid(a); let best = null, least = 1e9;
    for (const e of w.all) {
      if (e === cur) continue; const r = e.getBoundingClientRect(), [ex, ey] = mid(r);
      const along = dx ? (ex - x) * dx : (ey - y) * dy, side = dx ? Math.max(0, Math.max(r.top - a.bottom, a.top - r.bottom)) + Math.abs(ey - y) * .3 : Math.max(0, Math.max(r.left - a.right, a.left - r.right)) + Math.abs(ex - x) * .3;
      if (along < 5 || dx && side > along * 2.2) continue; const d = along + side * 2 + (dx && Math.abs(ey - y) > (a.height + r.height) * .35 ? 700 : 0); if (d < least) { least = d; best = e; }
    }
    if (best) { light(best); best.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    else if (dy && cur.matches('input[type=range]') && w.all[w.all.indexOf(cur) + dy]) light(w.all[w.all.indexOf(cur) + dy]); // sliders side by side: left and right are taken
    else if (dy) scroller(w).scrollBy({ top: dy * 90, behavior: 'smooth' });
  }
  const scroller = w => { let e = w.box; while (e && e !== body() && e.scrollHeight <= e.clientHeight + 2) e = e.parentElement; return e || document.scrollingElement; };

  // ---- pressing, letting go, and sending arrows to the tasks that listen for them ----
  const mouse = (e, type, x, y, C = PointerEvent) => { if (x === undefined) [x, y] = mid(e.getBoundingClientRect()); e.dispatchEvent(new C(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 77, pointerType: 'pad', isPrimary: true, button: 0 })); };
  const key = (type, k, to) => (to || body()).dispatchEvent(new KeyboardEvent(type, { key: k, bubbles: true, cancelable: true }));
  const HOLD = '.hold'; let held = null, grab = null;
  function down(w) {
    if (!cur || !w.all.includes(cur)) return;
    if (cur.matches('.fd')) { grab = grab ? null : cur.dataset.k; cur.classList.toggle('held', !!grab); return; }
    if (cur.matches(HOLD)) { held = cur; mouse(cur, 'pointerdown'); return; }
    if (cur.matches('input[type=range]')) return move(w, 0, 1);
    mouse(cur, 'click', undefined, undefined, MouseEvent);
  }
  function up() { if (held) { const h = held; held = null; mouse(h.isConnected ? h : body(), 'pointerup', 0, 0); } }
  // a slider: one tap is one step, and holding the direction slides it
  function slide(e, d, dt, first) {
    const min = +e.min, max = +e.max, st = +e.step || 1; e._v = first || e._v === undefined ? +e.value : e._v;
    e._v = clamp(e._v + (first ? d * Math.max(st, (max - min) / 200) : d * (max - min) / 3.4 * dt), min, max);
    const v = Math.round((Math.round((e._v - min) / st) * st + min) * 1000) / 1000; if (v !== +e.value) { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); slid = e; rested = 0; }
  }
  // some tasks only look when the slider is let go
  let slid = null, rested = 0;
  const letGo = () => { const e = slid; slid = null; if (e && e.isConnected && !e.disabled) e.dispatchEvent(new Event('change', { bubbles: true })); };

  // ---- pictures that are rubbed, swept or drawn on ----
  // rub: pressed whenever the ring moves. draw: pressed while A is held. tap: A presses once. point: only looks where the ring is.
  const PLATES = [
    ['canvas[aria-label^="Two dusty"]', 'rub', 'Move the stick to dust', 1], ['canvas[aria-label^="A road"]', 'rub', 'Move the stick to sweep'], ['.sig canvas', 'rub', 'Sign with the stick'],
    ['#dr canvas', 'draw', 'Stick to move, hold A to draw'], ['svg.st[tabindex]', 'tap', 'Stick to move, A to drop a leaf'], ['[aria-label^="Tray."]', 'tap', 'Stick to move, A to bake'],
    ['#fw', 'tap', 'Stick to move, A for a firework'], ['[aria-label^="A flour tin"]', 'tap', 'Stick to move, A to punch a hole'], ['[aria-label^="A folded page"]', 'point', 'Move the light with the stick']];
  let plate = null, px = .5, py = .5, pressing = false, still = 0, redo = 0, onPlate = true;
  function findPlate(w) {
    if (w.at !== 'task') return null;
    for (const [q, how, words, again] of PLATES) { const e = w.box.querySelector(q); if (e && seen(e) && !(how === 'tap' && !/tin/.test(q) || how === 'point' ? w.box.querySelector('button') : 0) && (q !== '.sig canvas' || e.onpointerdown) && (q !== 'canvas[aria-label^="A road"]' || $('#game #turn').hidden)) return { e, how, words, again }; }
    return null;
  }
  const spot = () => { const r = plate.e.getBoundingClientRect(); return [r.left + r.width * px, r.top + r.height * py]; };
  const lift = () => { if (pressing && plate) mouse(plate.e, 'pointerup', ...spot()); pressing = false; };
  const free = w => w.at === 'task' && w.box.classList.contains('own'); // the task reads Game.pad itself
  function overPlate(w, x, y, dt, aDown, aNew) {
    const p = findPlate(w); if (!p || !plate || p.e !== plate.e && p.words !== plate.words) { if (plate) lift(); plate = p; px = p && /page/.test(p.words + (p.e.ariaLabel || '')) ? .15 : .5; py = .5; onPlate = true; if (p) p.e.setPointerCapture = () => {}; }
    if (!p) return false; plate = p; const r = p.e.getBoundingClientRect(), len = Math.hypot(x, y);
    if (len) {
      onPlate = true; still = 0; const v = 430 * Math.max(.5, r.width / 560) * dt * len; px = clamp(px + x * v / r.width, .01, .99); py = clamp(py + y * v / r.height, .01, .99);
      if (p.how === 'rub') { redo += dt; if (!pressing || p.again && redo > .12) { if (pressing) lift(); mouse(p.e, 'pointerdown', ...spot()); pressing = true; redo = 0; } }
      mouse(p.e, 'pointermove', ...spot());
    } else if (p.how === 'rub' && pressing && (still += dt) > .35) lift();
    if (onPlate) {
      if (p.how === 'draw') { if (aNew) { mouse(p.e, 'pointerdown', ...spot()); pressing = true; } else if (!aDown) lift(); }
      if (p.how === 'tap' && aNew) mouse(p.e, 'click', ...spot(), MouseEvent);
      if (p.how === 'rub' && aNew) { lift(); mouse(p.e, 'pointerdown', ...spot()); pressing = true; still = 0; }
    }
    const [sx, sy] = spot(); ring.style.transform = `translate(${sx}px,${sy}px)`; ring.className = p.how + (pressing ? ' on' : '');
    return true;
  }

  // ---- walking ----
  let near = null, chosen = '', walking = false, vx = 0, hinted = 0, goalX = null;
  const place = (w, e) => { const v = w.box.firstElementChild.getBoundingClientRect(), r = e.getBoundingClientRect(), k = 1000 / v.width; return { l: (r.left - v.left) * k, r: (r.right - v.left) * k, t: (r.top - v.top) * k, b: (r.bottom - v.top) * k }; };
  function reach(w) {
    const x = w.S.bx, goals = w.g.game.bridge.goal().flatMap(k => [k, 'stk:' + k]);
    return w.all.map(e => { const p = place(w, e), st = Game.standAt && Game.width() > 1000 ? Game.standAt(e.dataset.h) : NaN, c = isNaN(st) ? clamp((p.l + p.r) / 2, 30, 970) : st, in_ = isNaN(st) ? Math.min((p.r - p.l) * .3, 90) : 0, off = Math.max(0, Math.min(Math.abs(c - x), isNaN(st) ? 1e4 : Math.abs((p.l + p.r) / 2 - x)) - in_), id = e.dataset.h;
      return { e, id, p, off, far: Math.abs(c - x) * .6 + off + (560 - Math.min(560, p.b)) * .1 + (id.startsWith('stk:') ? 60 : 0) - (goals.includes(id) ? 70 : 0) }; }).filter(o => o.off < (Game.width() > 1000 ? goals.includes(o.id) ? 58 : 30 : 75)).sort((a, b) => a.far - b.far);
  }
  function stop(w) { if (!walking) return; walking = false; vx = 0; w && w.bora && w.bora.classList.remove('stroll'); }
  function walk(w, x, dt, fast) {
    if (goalX !== null) { const d = goalX - w.S.bx; if (x || Math.abs(d) < 8) goalX = null; else x = Math.sign(d); }
    const U = Game.width() > 1000 ? 1.12 / Game.width() * 1000 : 1, want = x * (fast ? 620 : 370) * U; vx += (want - vx) * Math.min(1, dt * 12); if (!x && Math.abs(vx) < 18) vx = 0;
    if (!vx) return stop(w);
    if (!walking) { walking = true; w.bora.style.transition = 'none'; w.bora.classList.remove('walk'); }
    w.bora.classList.add('stroll'); w.bora.style.transition = 'none'; const W = Game.width(), edge = 60000 / W; w.S.bx = clamp(w.S.bx + vx * dt, W > 1000 ? edge : 36, Game.far() ? Game.far() * 1000 / W : 964);
    w.bora.style.transform = w.bora.style.transform.replace(/translate\([^,]+,/, `translate(${(w.S.bx * W / 1000).toFixed(1)}px,`); w.bora.classList.toggle('left', vx < 0);
    const s = w.box; if (s.scrollWidth > s.clientWidth + 4) s.scrollLeft = w.S.bx / 1000 * s.scrollWidth - s.clientWidth / 2; chosen = ''; fadeNote(1);
  }
  function aim(w, dy) {
    const all = reach(w); let o = all.find(a => a.id === chosen) || all[0];
    if (dy && all.length > 1) { const up = all.slice().sort((a, b) => (a.p.t + a.p.b) - (b.p.t + b.p.b)), i = up.indexOf(o); o = up[(i + dy + up.length) % up.length]; chosen = o.id; }
    if (near && (!o || near !== o.e)) near.classList.remove('near'); near = o ? o.e : null; if (!o) { pill.hidden = true; return; }
    near.classList.add('near'); const r = near.getBoundingClientRect(), v = w.box.firstElementChild.getBoundingClientRect(), label = near.getAttribute('aria-label') || '';
    const html = `${btnA()}<span></span>${all.length > 1 ? '<i>▲▼</i>' : ''}`; if (pill._h !== html + label) { pill._h = html + label; pill.innerHTML = html; pill.querySelector('span').textContent = label; }
    pill.hidden = false; if (root.classList.contains('wide')) { const b = w.bora.querySelector('.head').getBoundingClientRect(); pill.hidden = !!w.bora.querySelector('.got-it'); pill.style.transform = `translate(${clamp(b.left + b.width / 2 - pill.offsetWidth / 2, 6, innerWidth - pill.offsetWidth - 6)}px,${b.top - pill.offsetHeight - 10}px)`; return; }
    const wd = pill.offsetWidth, x = clamp(r.left + r.width / 2 - wd / 2, Math.max(6, v.left), Math.min(innerWidth, v.right) - wd - 6), y = clamp(r.top - pill.offsetHeight - 8, Math.max(v.top, root.classList.contains('wide') ? parseFloat(root.style.getPropertyValue('--u')) * 50 : 0) + 4, innerHeight - 50); pill.style.transform = `translate(${x}px,${y}px)`;
  }
  // Before an act takes over and walks Bora to the spot itself, give it back its own way of walking.
  const act = w => { if (!near) return; const e = near; stop(w); goalX = null; w.bora.style.transition = ''; void w.bora.getBoundingClientRect(); if (e.dataset.h) mouse(e, 'click', undefined, undefined, MouseEvent); };
  // Press on the empty floor, and Bora goes there.
  addEventListener('click', e => { if (!e.isTrusted || !e.target.closest) return; const s = e.target.closest('#game #scroll'); if (!s || e.target.closest('[data-h]')) return; const w = where(); if (w.at !== 'walk') return; const v = s.firstElementChild.getBoundingClientRect(); goalX = clamp((e.clientX - v.left) / v.width * 1000, 40, 960); });

  // ---- the header on a small screen: the next joy, and the journal ----
  const journal = on => { root.classList.toggle('jr', on); light(null); boxWas = null; };
  let noteText = '', noteAt = 0, talkText = '', talkAt = 0, upWas = 0;
  function fadeNote(now) { if (now && performance.now() - noteAt > 1400) noteAt = -1e9; }
  function tidy(w) {
    const g = run(); if (!g) return; const n = g.root.querySelector('#note'), j = g.root.querySelector('#jr'), li = g.root.querySelector('#panel .idle li:not(.ok)');
    if (n.textContent !== noteText) { noteText = n.textContent; noteAt = performance.now(); }
    n.classList.toggle('old', performance.now() - noteAt > 3500 + noteText.length * 55 && !n.classList.contains('take'));
    // Words said just before a task would cover the lower half of its picture, so they leave once they have been read.
    const said = g.root.querySelector('#panel .talk'), words = said ? said.textContent : '', ov = g.root.querySelector('#ov');
    if (words !== talkText || ov.hidden) { if (words !== talkText) g.root.querySelector('#panel').scrollTop = 0; talkText = words; talkAt = performance.now(); }
    g.root.querySelector('#panel').classList.toggle('past', !!said && !said.querySelector('button') && performance.now() - talkAt > 1800 + words.length * 45);
    const pn = g.root.querySelector('#panel'), up = said && ov.hidden && !pn.classList.contains('take') && root.classList.contains('hh') && !root.classList.contains('dk') ? pn.offsetHeight + 4 : 0;
    if (up !== upWas) { upWas = up; root.style.setProperty('--up', up); }
    const t = li ? li.textContent : 'Your bag'; if (g.root.querySelector('#panel .idle') && j.textContent !== t) j.textContent = t;
    j.hidden = !(w.at === 'walk' || w.journal); if (root.classList.contains('jr') && !w.journal) journal(false);
  }
  addEventListener('click', e => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    if (t.closest('#jr')) journal(!root.classList.contains('jr'));
    else if (t.closest('[data-ctl]')) controls(ctl.hidden);
    else if (t.closest('[data-swap]')) { swap = !swap; try { localStorage.setItem(KEY, swap ? 'swap' : ''); } catch (x) {} say(); controls(true); }
    else if (t.closest('[data-fs]')) { const d = document; if (d.fullscreenElement) d.exitFullscreen(); else if (root.requestFullscreen) root.requestFullscreen({ navigationUI: 'hide' }).then(() => screen.orientation.lock('landscape').catch(() => {})).catch(() => { const b = t.closest('#small'); if (b) b.textContent = e.isTrusted ? 'Not available here' : 'Tap this one with a finger'; }); }
    else if (root.classList.contains('jr') && !t.closest('#panel') && e.isTrusted) journal(false);
  });

  // ---- the controls page, which also shows what the browser hears from the gamepad ----
  function controls(show) {
    ctl.hidden = !show; light(null); boxWas = null; if (!show) return; const yes = swap ? 'B' : 'A', no = swap ? 'A' : 'B';
    ctl.innerHTML = `<div><h2>Controls</h2><dl><dt>Stick or D-pad, left and right</dt><dd>Walk</dd><dt>Up and down</dt><dd>Choose between things in reach</dd><dt><kbd>${yes}</kbd></dt><dd>Do it, or hold it</dd><dt><kbd>${no}</kbd></dt><dd>Hurry, or close</dd><dt><kbd>Y</kbd> or <kbd>X</kbd></dt><dd>Joys, neighbors and bag</dd><dt>Keyboard</dt><dd>Arrows, Enter, Shift and J</dd></dl>
      <p id="heard"></p><div class="row"><button data-swap>Swap A and B</button><button data-ctl>Close</button></div></div>`;
  }
  let heard = '';
  function listen() {
    const h = $('#heard'); if (!h) return; let t = 'No gamepad yet. Press any button on it.';
    try { const g = [...navigator.getGamepads()].filter(Boolean)[0]; if (g) { const b = g.buttons.map((x, i) => x.pressed || x.value > .5 ? i : -1).filter(i => i >= 0); t = `${(g.id || 'Gamepad').slice(0, 48)} (${g.mapping || 'no standard layout'}). Pressed: ${b.length ? b.join(', ') : 'nothing'}. Sticks: ${g.axes.map(v => v.toFixed(1)).join(' ')}`; } } catch (e) { t = 'This page is not allowed to hear the gamepad here.'; }
    if (t !== heard || h.textContent !== t) h.textContent = heard = t;
  }

  // ---- words at the bottom of the screen ----
  let words = '';
  const say = () => { words = ''; };
  function tell(w) {
    let t = ''; const A = btnA(), K = keys ? 'Arrows' : 'Stick';
    if (plate) t = plate.words.replace('the stick', keys ? 'the arrows' : 'the stick').replace('Stick', K).replace(/\bA\b/, A) + (w.all.length && !keys ? ' &nbsp; D-pad for the buttons' : '');
    else if (w.at === 'walk' && w.S.dark && w.S.f.dMin && w.S.f.dRi && w.S.inv.includes('form')) t = `${keys ? '<kbd>J</kbd>' : '<kbd>Y</kbd>'} the form is in your bag`;
    else if (w.at === 'walk' && hinted < 9) t = `${K}: walk &nbsp; ${A} do it &nbsp; ${keys ? '<kbd>J</kbd> joys and bag &nbsp; <kbd>Shift</kbd> hurry' : `<kbd>Y</kbd> joys and bag &nbsp; <kbd>${swap ? 'A' : 'B'}</kbd> hurry`}`;
    else if (w.at === 'task' && w.box.querySelector('.pads,#lt')) t = keys ? 'Use the arrow keys' : 'Use the stick or the D-pad';
    else if (cur && cur.matches('.fd')) t = grab ? `Left and right to move it, ${A} to put it down` : `${A} to pick it up`;
    else if (cur && cur.matches('input[type=range]')) t = 'Left and right to slide it';
    else if ((w.at === 'list' || w.at === 'talk') && cur && cur.getBoundingClientRect().top > innerHeight - 20) t = `${A} or down to read on`;
    else if (w.journal) t = keys ? '<kbd>J</kbd> close' : `<kbd>Y</kbd> close`;
    if (t !== words) { words = t; hint.innerHTML = t; } hint.hidden = !t || !on; hint.className = w.journal || w.at === 'task' ? 'side' : '';
  }

  // ---- reading the buttons ----
  let freeIn = '', freeAt = 0, walkedAt = 0; // a press meant for the last words of a talk doesn't start the next thing
  Game.pad = { on: false, keys: false, A: 'A', x: 0, y: 0, a: false, aNew: false };
  let on = false, keys = false; const show = v => { if (on !== v) { on = v; root.classList.toggle('pad', v); } };
  addEventListener('pointerdown', e => { if (e.isTrusted) { show(false); if (near) near.classList.remove('near'); } }, true);
  const kd = new Set(), ARROW = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd', a: 'l', d: 'r', w: 'u', s: 'd' }; let kNew = new Set();
  let padAt = -1e9;
  addEventListener('keydown', e => {
    if (!e.isTrusted || e.ctrlKey || e.metaKey || e.altKey || performance.now() - padAt < 150) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key, w = where(); let c = ARROW[k];
    if (w.at === 'none' || k === 'Tab') { if (k === 'Tab') show(false); return; }
    const own = w.at === 'task' && (w.box.querySelector('.pads,#lt') || document.activeElement && document.activeElement.matches('input[type=range],.fd,[aria-label^="A folded page"]') && !on); // the task reads the arrows itself
    if (/^(Enter| |e)$/.test(k)) { if (!on && document.activeElement !== body() && document.activeElement.matches('button,input,[tabindex]')) return; c = 'a'; if (k === ' ' && w.at === 'task' && document.activeElement.matches('canvas')) return; }
    if (k === 'j' || k === 'Escape' && w.journal) c = 'y'; if (k === 'Shift') c = 'b'; if (!c || own && c !== 'a') return;
    if (c !== 'b') { e.preventDefault(); e.stopPropagation(); if (document.activeElement !== body()) document.activeElement.blur(); keys = true; if (!on) { show(true); say(); } }
    if (!e.repeat) kNew.add(c); kd.add(c);
  }, true);
  addEventListener('keyup', e => { if (!e.isTrusted) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key, c = ARROW[k] || { Enter: 'a', ' ': 'a', e: 'a', j: 'y', Escape: 'y', Shift: 'b' }[k]; if (c) { if (kd.has(c) && c === 'a') e.preventDefault(); kd.delete(c); } }, true);
  addEventListener('blur', () => { kd.clear(); });
  function pads() {
    let all = []; try { all = [...navigator.getGamepads()].filter(Boolean); } catch (e) {}
    const o = { x: 0, y: 0, dx: 0, dy: 0, sy: 0, a: false, b: false, y_: false }, dead = v => Math.abs(v) < .24 ? 0 : (Math.abs(v) - .24) / .76 * Math.sign(v);
    for (const p of all) {
      const b = i => !!(p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > .5)), ax = i => dead(p.axes[i] || 0);
      o.x += ax(0); o.y += ax(1); o.dx += b(15) - b(14); o.dy += b(13) - b(12); if (p.mapping !== 'standard' && p.axes.length >= 8) { o.dx += Math.round(ax(6)); o.dy += Math.round(ax(7)); }
      if (p.mapping === 'standard') o.sy += ax(3); o.a = o.a || b(swap ? 1 : 0); o.b = o.b || b(swap ? 0 : 1); o.y_ = o.y_ || b(3) || b(2) || b(9);
    }
    for (const k of ['x', 'y', 'dx', 'dy', 'sy']) o[k] = clamp(o[k], -1, 1); return o;
  }

  // ---- the loop ----
  let last = performance.now(), was = { a: 0, y_: 0 }, dirWas = '', rep = 0, sent = '', lastAt = '';
  function loop(t) {
    requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000); last = t;
    const p = pads(), any = p.x || p.y || p.dx || p.dy || p.a || p.b || p.y_ || p.sy; if (any) { padAt = t; if (!on || keys) { keys = false; show(true); say(); } }
    const kx = kd.has('r') - kd.has('l'), ky = kd.has('d') - kd.has('u'), a = p.a || kd.has('a') || kNew.has('a'), aNew = a && !was.a, yNew = (p.y_ || kd.has('y') || kNew.has('y')) && !was.y_;
    if (!a && was.a) up(); was = { a, y_: p.y_ || kd.has('y') };
    const w = where(); if (w.ctl) listen(); tidy(w); if (w.at !== lastAt) { lastAt = w.at; grab = null; if (w.at !== 'walk') { stop(w); goalX = null; } }
    if (w.at === 'walk') { if (goalX !== null || walking) { if (!on) { walk(w, 0, dt, p.b); } } } else { pill.hidden = true; if (near) { near.classList.remove('near'); near = null; } }
    Object.assign(Game.pad, { on, keys, A: swap ? 'B' : 'A', x: clamp(p.x + p.dx + (kx || kNew.has('r') - kNew.has('l')), -1, 1), y: clamp(p.y + p.dy + (ky || kNew.has('d') - kNew.has('u')), -1, 1), a, aNew }); // kNew: keys tapped quicker than a frame
    if (free(w)) { light(null); plate = null; kNew.clear(); pill.hidden = ring.hidden = hint.hidden = true; return; }
    if (!on) { kNew.clear(); if (cur) light(null); pill.hidden = ring.hidden = hint.hidden = true; plate = null; return; }
    // the stick counts as a direction, once per push and then repeating
    const sx = p.x + p.dx + kx, sy = p.y + p.dy + ky, dir = Math.abs(sx) > .45 && Math.abs(sx) >= Math.abs(sy) ? (sx > 0 ? 'r' : 'l') : Math.abs(sy) > .45 ? (sy > 0 ? 'd' : 'u') : ''; let step = '';
    const quick = [...kNew].find(k => 'lrud'.includes(k)) || ''; kNew.clear();
    if (dir !== dirWas) { dirWas = dir; step = dir; rep = .38; } else if (dir && (rep -= dt) < 0) { step = dir; rep = .13; } if (!step && !dir && quick) step = quick;
    const D = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] }[step], fresh = step && rep > .3;
    if (w.at === 'walk') {
      light(null); plate = null; ring.hidden = true; if (sx || hinted) hinted += dt; if (yNew) { stop(w); return journal(true); }
      walk(w, Math.abs(sx) < .1 || Math.abs(sy) > Math.abs(sx) * 1.6 ? 0 : clamp(sx, -1, 1), dt, p.b || kd.has('b')); aim(w, D && D[1] && fresh ? D[1] : 0); const place = w.S.scene; if (place !== freeIn || walkedAt < performance.now() - 200) { freeIn = place; freeAt = performance.now(); } walkedAt = performance.now(); if (aNew && walkedAt - freeAt > 450) act(w); return tell(w);
    }
    if (w.journal && (yNew || p.b)) return journal(false); if (w.ctl && p.b) return controls(false);
    // tasks that already listen for the arrow keys
    const own = w.at === 'task' && w.box.querySelector('.pads,#lt'), want = own && dir ? { l: 'ArrowLeft', r: 'ArrowRight', u: 'ArrowUp', d: 'ArrowDown' }[dir] : '';
    if (want !== sent) { if (sent) key('keyup', sent); if (want) key('keydown', want); sent = want; }
    const useStick = [p.x + (findPlate(w) && !w.all.length ? p.dx : 0) + (keys ? kx : 0), p.y + (findPlate(w) && !w.all.length ? p.dy : 0) + (keys ? ky : 0)];
    const m = Math.hypot(...useStick), over = overPlate(w, ...(m > 1 ? useStick.map(v => v / m) : useStick), dt, a, aNew); ring.hidden = !over || !onPlate;
    if (p.sy) scroller(w).scrollTop += p.sy * 700 * dt;
    if (over) { // the stick has the picture, the D-pad has the buttons
      const by = p.dx || p.dy; if (by && fresh && w.all.length) { lift(); if (onPlate) { onPlate = false; settle(w); } else move(w, ...D); }
      if (onPlate) { light(null); return tell(w); } settle(w); if (aNew) down(w); return tell(w);
    }
    if (own && !w.all.length) { light(null); return tell(w); }
    if (slid && (dir && 'lr'.includes(dir) ? (rested = 0) : (rested += dt) > .45 || dir || aNew)) letGo();
    settle(w); const c = cur;
    // On a page longer than the screen, read down to the buttons before they can be pressed.
    if ((w.at === 'list' || w.at === 'talk') && c && c.getBoundingClientRect().top > innerHeight - 20 && (aNew || D && D[1])) { scroller(w).scrollBy({ top: aNew ? innerHeight * .65 : D[1] * 110, behavior: 'smooth' }); return tell(w); }
    if (c && c.matches('input[type=range]') && dir && 'lr'.includes(dir)) { if (fresh) slide(c, dir === 'r' ? 1 : -1, dt, 1); else if (rep < .13) slide(c, dir === 'r' ? 1 : -1, dt * Math.max(.35, Math.min(1, Math.abs(sx)))); }
    else if (c && c.matches('.fd') && grab && dir && 'lr'.includes(dir)) { c._d = (c._d || 0) + dt * 24; while (c._d > 1) { c._d--; key('keydown', want || (dir === 'r' ? 'ArrowRight' : 'ArrowLeft'), c); } }
    else if (D && !own && !held) { if (grab) { grab = null; c && c.classList.remove('held'); } move(w, ...D); }
    if (aNew) down(w); tell(w);
  }
  requestAnimationFrame(loop);
  // A gamepad button does not count as a touch for the browser, so sound waits for the first real one.
  addEventListener('pointerdown', () => { const g = run(), s = g && g.game.Snd; if (s && s.ctx && s.ctx.state === 'suspended') s.ctx.resume(); }, true);
})();
