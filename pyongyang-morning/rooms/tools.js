// Helpers for tasks that fill the window. build.mjs gives them to every act from two on that has its own rooms.
const page2 = (head, svg, c, moves = '', box = '0 0 760 330') => { ov.className = ''; playOv(`<div class="call in"><b>${head}</b></div><div class="scene"><svg viewBox="${box}">${svg}</svg></div><p class="cap">${c}</p><div class="moves">${moves}</div>`); ov.classList.add('tea'); };
const q2 = s => ov.querySelector(s), put2 = (id, s) => q2(id).innerHTML = s, head2 = t => { const b = q2('.call b'); if (b.textContent !== t) b.textContent = t; };
// The pad, the keys and the buttons on the screen as one: dir is a direction just pressed, x and y what is held, a a fresh press.
function hands() {
  const h = { dir: '', x: 0, y: 0, a: 0, hold: 0 }; let was = '', tap = '', held = '';
  h.on = () => q2('.moves').querySelectorAll('[data-m]').forEach(b => { b.onpointerdown = () => tap = held = b.dataset.m; b.onclick = e => { if (!e.detail) tap = b.dataset.m; }; });
  const up = () => held = ''; addEventListener('pointerup', up); h.off = () => removeEventListener('pointerup', up);
  h.read = () => { const p = Game.pad, d = Math.abs(p.x) > .5 && Math.abs(p.x) >= Math.abs(p.y) ? (p.x < 0 ? 'left' : 'right') : Math.abs(p.y) > .5 ? (p.y < 0 ? 'up' : 'down') : ''; h.dir = tap && tap !== 'a' ? tap : d !== was ? d : ''; h.a = p.aNew || tap === 'a'; h.hold = p.a || held === 'a'; h.x = held === 'left' ? -1 : held === 'right' ? 1 : p.x; h.y = held === 'up' ? -1 : held === 'down' ? 1 : p.y; was = d; tap = ''; };
  h.on(); return h;
}
const pause2 = s => { let t = 0; return frames(dt => (t += dt) >= s); };
async function done2(words) { const m = q2('.moves'); m.innerHTML = `<button class="full">${words}</button>`; let out = 0, t = 0; m.firstElementChild.onclick = () => out = 1; await frames(dt => (t += dt) > .7 && (out || Game.pad.aNew)); Snd.fx('pop'); }
const BTN = (m, i, t) => `<button data-m="${m}">${i ? `<i>${i}</i>` : ''}${t}</button>`;
// where the mouse is, in the units of the picture
const mouse2 = f => { const sv = q2('.scene svg'); ov.onpointermove = ov.onpointerdown = e => { if (e.target.closest('.moves')) return; const m = sv.getScreenCTM(); f((e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d, e.type === 'pointerdown'); }; };

// Talking as a thing to do: a row of people with something to say, and somebody walking behind them who looks up from time to time.
// Hold to listen, let go while she looks. folk: { k, art, x, y, s, lines, cover }, one of them may be { lean } instead of lines.
// o: { cls, head, start, back, watcher, by, wx, caught, done }. Returns { caught, leaned }.
async function whisperTask(folk, o) {
  const watch = o.by || 'Leader Ri', head = typeof o.head === 'function' ? o.head : () => o.head;
  page2(head(0), o.back + '<g id="wb"></g><g id="wf"></g>', o.start, BTN('left', '◀', 'Left') + BTN('a', '', 'Hold: listen') + BTN('right', '▶', 'Right')); ov.classList.add('own', 'whisper');
  const h = hands(), st = folk.map(() => ({ i: 0, n: 0, wait: 0, done: 0 })), need = folk.filter(f => f.lines).length, REACH = 175, A = 40, B = 720;
  let sel = o.first || 0, bx = folk[sel].x + 56, t = 0, rx = o.wx || 640, rd = -1, mode = 0, mt = 3.4, caught = 0, leaned = 0, shy = 0, said = 0, end = 0, tap = 0, down = 0, walk = 0;
  mouse2((mx, my, dn) => { if (dn) { let b = 0; folk.forEach((f, i) => { if (Math.abs(f.x - mx) < Math.abs(folk[b].x - mx)) b = i; }); if (b === sel) down = 1; else tap = b + 1; } }); const up = () => down = 0; addEventListener('pointerup', up);
  const c = q2('.cap'), show = (s, n) => { const a = document.createElement('span'), b = document.createElement('span'); a.textContent = s.slice(0, n); b.textContent = s.slice(n); b.style.opacity = 0; const o2 = document.createElement('span'); o2.append(a, b); c.replaceChildren(o2); };
  await frames(dt => {
    h.read(); t += dt; mt -= dt; shy -= dt; if (mt <= 0) { mode = (mode + 1) % 3; mt = mode === 0 ? 2.6 + Math.random() * 2.4 : mode === 1 ? .85 : 1.6; if (mode === 1) Snd.fx('step'); if (mode === 0 && Math.random() < .4) rd = -rd; }
    if (mode === 0) { rx += rd * 74 * dt; walk += dt; if (rx < A) rd = 1; if (rx > B) rd = -1; }
    if (h.dir === 'left' || h.dir === 'right' || tap) { const was = sel; sel = tap ? tap - 1 : Math.max(0, Math.min(folk.length - 1, sel + (h.dir === 'left' ? -1 : 1))); tap = 0; if (sel !== was) Snd.fx('click'); }
    const f = folk[sel], s = st[sel], to = f.x + (f.x > 640 ? -58 : 58), near = Math.abs(bx - to) < 14; bx += Math.max(-420 * dt, Math.min(420 * dt, to - bx));
    const on = (h.hold || down) && near && shy < 0 && !end, seen = mode === 2 && Math.abs(rx - f.x) < REACH;
    if (on && f.lean && !s.done) { s.n += dt; if (seen) { s.done = 1; leaned = 2; shy = 1.2; cap(f.caught); Snd.fx('creak'); said = t; } else if (s.n > 2.2) { s.done = 1; leaned = 1; cap(f.lean); Snd.fx('creak'); said = t; } }
    else if (on && !s.done) {
      if (seen) { caught++; shy = 1.4; s.n = 0; S.hes++; Snd.fx('yun' in Snd ? 'yun' : 'click'); cap(f.cover || o.caught[(caught - 1) % o.caught.length]); said = t; }
      else { const L = f.lines[s.i]; if (s.n < L.length) { const w = Math.floor(s.n / 5); s.n += dt * 25; show(L, Math.ceil(s.n)); if (Math.floor(s.n / 5) !== w) Snd.note(170 + (sel * 53) % 150 + Math.random() * 24, Snd.now(), .05, .035, 'triangle'); s.wait = 1; } else if ((s.wait -= dt) < 0) { s.n = 0; if (++s.i >= f.lines.length) { s.done = 1; Snd.fx('ok'); said = t; if (f.after) cap(f.after); } } }
    }
    const got = st.filter((q, i) => q.done && folk[i].lines).length; head2(end ? o.done : head(got, need));
    if (got === need) { if (!end) { end = .01; mode = 0; mt = 9; } end += dt; }
    put2('#wb', (o.sky ? o.sky(got / need, t) : '') + (mode ? E(rx, 262, REACH, 22, '#fff3b0', `opacity="${mode === 1 ? .35 : .8}"`) : '') + G(rx, 252 - (mode ? 0 : Math.abs(Math.sin(walk * 6)) * 3), `<g transform="scale(${rd < 0 && !mode ? -.92 : .92} .92)">${o.watcher(mode)}</g>` + (mode ? G(0, -176, mode === 1 ? T(0, 0, 30, '…', '#3a2430') : C(-13, 0, 11, '#fff') + C(13, 0, 11, '#fff') + C(-13, 2, 5, '#33222b') + C(13, 2, 5, '#33222b')) : '')));
    put2('#wf', G(bx, 318, `<g transform="scale(${f.x > 640 ? 1 : -1} 1) rotate(${on ? -5 : 0})">${hero()}</g>`) + (end ? '' : E(f.x, f.y || 314, 58, 11, '#ffd34d', 'opacity=".75"')) + folk.map((q, i) => G(q.x, (q.y || 314) + (i === sel && on && !q.lean ? -2 : 0), `<g transform="scale(${(q.s || .9) * (i === sel && !end ? 1.07 : 1)})${i === sel && on ? ' rotate(' + (q.x > 640 ? -3 : 3) + ')' : ''}">${q.art()}</g>` + (st[i].done || end ? '' : G(q.lean ? 0 : 0, q.top || -132, P('M-22-15h44q9 0 9 9v12q0 9-9 9h-14l-8 9-8-9h-14q-9 0-9-9v-12q0-9 9-9z', i === sel ? '#ffd34d' : '#fffaf0') + T(0, 8, q.lean ? 15 : 24, q.lean ? 'lean' : '…', '#3a2430'))))).join(''));
    if (t - said > 9 && !on && !end) { said = t; cap(`Hold the button to listen. Let go when ${watch} looks up, or go to somebody she isn’t near.`); }
    return end > 1.8;
  });
  removeEventListener('pointerup', up); h.off(); ov.onpointermove = ov.onpointerdown = null; return { caught, leaned };
}

// Words that come out a little at a time, one pull after another. lines: [name, text]. pull() is false while there's still something to hear.
function telling(lines, per = 26) {
  const T = { i: -1, goal: 0, shown: 0, rest: 0, over: false }, len = () => T.i < 0 ? 0 : lines[T.i][1].length;
  T.ready = () => T.rest <= 0 && T.shown >= T.goal;
  T.pull = () => {
    if (!T.ready() || T.over) return false; if (T.i < 0 || T.goal >= len()) { if (T.i + 1 >= lines.length) return T.over = true; T.i++; T.goal = T.shown = 0; }
    const s = lines[T.i][1]; T.goal = Math.min(s.length, T.goal + per); while (T.goal < s.length && s[T.goal] !== ' ') T.goal++; T.rest = T.goal >= s.length ? .75 : .05; return true;
  };
  T.tick = dt => {
    if (T.shown < T.goal) { T.shown = Math.min(T.goal, T.shown + dt * 42); const [who, s] = lines[T.i], n = Math.ceil(T.shown), a = document.createElement('span'), b = document.createElement('span'), o = document.createElement('span'); a.textContent = `${who ? who + ': ' : ''}“${s.slice(0, n)}${n >= s.length ? '”' : ''}`; b.textContent = s.slice(n); b.style.opacity = 0; o.append(a, b); q2('.cap').replaceChildren(o); } else T.rest -= dt;
  };
  return T;
}
