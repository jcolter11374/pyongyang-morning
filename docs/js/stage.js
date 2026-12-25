// The camera for wide rooms. A room drawn for the whole window says so on its svg (data-w: how wide it is, in the units the
// scenes are drawn in). It then fills the window from edge to edge, and the camera follows Bora across it.
// Rooms live in rooms/, and are added to their act by build.mjs. Scenes without a wide drawing keep the older layout.
// Bora's place is still kept as 0 to 1000 in the saves, whatever the width of the room.
(() => {
  const root = document.documentElement, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), FLOOR = 640;
  let cam = null, lift = 0, zoom = 1, last = 0;
  // From act two on there are only wide rooms. In a tall window a card asks for the window to be turned.
  const WIDE_ONLY = [2, 3, 4, 5, 6], only = () => { const g = Game.running(); return !!g && WIDE_ONLY.includes(g.n); }, sideways = () => innerWidth > innerHeight * 1.15;
  Game.lying = () => sideways() || only();
  const turn = document.createElement('div'); turn.id = 'turn'; turn.hidden = true; turn.innerHTML = '<p><b>The view is wider than this.</b>Please turn your device on its side, or make the window wider. The country will wait.</p>';
  addEventListener('DOMContentLoaded', () => document.body.append(turn)); const ask = () => { const h = sideways() || !only(); if (turn.hidden !== h) turn.hidden = h; };
  Game.full = false; Game.lookAt = null; Game.close = null;                       // where the camera should also look, and { x, y, h } for a close-up
  Game.wide = on => { if (root.classList.contains('wide') !== on) { root.classList.toggle('wide', on); cam = null; dispatchEvent(new Event('fit')); } };
  const scene = () => { const g = Game.running(), s = g && g.root.querySelector('#scroll'); return s && s.firstElementChild; };
  Game.far = () => { const v = scene(); return v && +v.dataset.far || 0; };                     // nobody walks past this point
  Game.width = () => { const v = scene(); return v && +v.dataset.w || 1000; };
  const tops = new WeakMap(), leaders = v => { const p = v.querySelector('[data-h="portraits"],[data-h="ports"],[data-h="dports"],[data-h="screen"]:has(svg)'); if (!p) return 0; if (!tops.has(p)) tops.set(p, p.getBBox().y); return tops.get(p); };
  function look(t) {
    requestAnimationFrame(look); ask(); const dt = Math.min(.05, (t - last) / 1000), v = scene(), w = v && +v.dataset.w; last = t;
    if (Game.full) return Game.wide(true);                     // a set piece has the whole window
    if (!w) { cam = null; if (v || !Game.running()) Game.wide(false); return; }
    const g = Game.running(), S = g.game.bridge.S(), W = innerWidth, H = innerHeight, talk = g.root.querySelector('#panel .talk'), ov = g.root.querySelector('#ov'), b = v.querySelector('#bora');
    if (!talk && Game.lookAt !== null) Game.lookAt = null;
    let x = S.bx * w / 1000; if (b) { const m = getComputedStyle(b).transform.match(/matrix\(([^)]+)\)/); if (m) x = +m[1].split(',')[4]; }
    const near = Game.close, under = talk && ov.hidden ? talk.parentElement.getBoundingClientRect().top : 0, top = under ? leaders(v) : 0;
    // while somebody talks, the leaders on the wall are whole: nobody crops a portrait
    const tall = near ? near.h : Math.max(Math.min(600, Math.max(470, 800 * H / W)), top ? Math.min(700, (614 - top) * H / under) : 0), ease = k => cam === null ? 1 : 1 - Math.exp(-dt * k);
    zoom = cam === null ? tall : zoom + (tall - zoom) * ease(4); const s = Math.max(H / zoom, W / w), vw = W / s, vh = H / s;
    if (near) x = near.x; else if (Game.lookAt !== null) x = clamp((x + Game.lookAt) / 2, x - vw / 2 + 90, x + vw / 2 - 90);
    const box = under ? (H - under) / s - 34 : 0; lift += ((near ? near.y : Math.max(0, box)) - lift) * ease(7);
    const to = clamp(x - vw / 2, 0, w - vw); cam = cam === null ? to : clamp(cam + (to - cam) * ease(5), 0, Math.max(0, w - vw));
    v.style.width = w * s + 'px'; v.style.height = FLOOR * s + 'px'; v.style.transform = `translate3d(${-cam * s}px,${-(FLOOR - vh + lift) * s}px,0)`;
  }
  requestAnimationFrame(look);
  let was = Game.lying(); addEventListener('resize', () => { if (Game.lying() !== was) { was = !was; if (Game.running() && Game.redraw) Game.redraw(); } });
})();
