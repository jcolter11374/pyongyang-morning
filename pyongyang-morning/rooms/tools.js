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

