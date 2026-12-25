// A small world with a camera for act two's set pieces: still pictures in layers, and people who can be moved about between them.
// crossing.js and guidance.js load this file by themselves if it is not on the page yet. Its styles are in each piece's css file.
//
// Units are those of the rooms, 640 high, with y downwards. The camera has a middle (x), a bottom edge (y) and a height (h).
Kit.world = kit => {
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = (dt, k) => 1 - Math.exp(-dt * k);
  const box = document.createElement('div'); box.className = 'w2'; kit.box.replaceChildren(box);
  const all = new Set(), jobs = [], waits = [], w = { box, clamp, mix, ease, cam: { x: 500, y: 620, h: 430 }, room: 34, s: 1, time: 0, half: 400, dir: '', press: '', held: '', live: true };
  let lift = 0, was = '', tapped = '', last = 0;

  // a still picture that covers x, y, w, h of the world. near: 1 moves with the world, less is farther away.
  w.layer = (svg, o) => { const e = document.createElement('div'); e.className = 'w2l'; e.style.zIndex = o.z || 0; e.innerHTML = `<svg viewBox="${o.x} ${o.y} ${o.w} ${o.h}" preserveAspectRatio="none">${svg}</svg>`; box.append(e); const l = { near: 1, ...o, e, layer: 1, q: q => e.querySelector(q), remove: () => { all.delete(l); e.remove(); } }; all.add(l); return l; };
  // somebody or something that moves. x and y are where the feet are, k the size, z what is in front of what.
  w.add = (svg, o = {}) => {
    const e = document.createElement('div'); e.className = 'w2a ' + (o.cls || ''); e.innerHTML = `<svg width="1" height="1"><g>${svg}</g></svg>`; box.append(e);
    const a = { x: 0, y: 0, k: 1, r: 0, z: 1, flip: 1, on: true, ...o, e, g: e.firstChild.firstChild, q: q => e.querySelector(q), draw: s => { a.g.innerHTML = s; }, remove: () => { all.delete(a); e.remove(); } }; all.add(a); return a;
  };
  // words that belong to the scene, in real type
  w.words = (html, o = {}) => { const a = w.add('', o); a.e.innerHTML = `<b>${html}</b>`; a.type = 1; put(); return a; };
  let popped = [];  // a new word takes the place of an old one where the two would lie over each other
  w.pop = (text, x, y, cls = '') => { popped = popped.filter(o => { if (o.gone) return false; if (Math.abs(o.x - x) < 230 && Math.abs(o.y - y) < 60) { o.gone = 1; o.e.style.display = 'none'; return false; } return true; }); const a = w.words(text, { x, y, z: 900, cls: 'w2p ' + cls }); popped.push(a); let t = 0; w.job(dt => { t += dt; a.y = y - 30 * Math.min(1, t * 2.6); a.e.style.opacity = t > 1.1 ? clamp(1 - (t - 1.1) * 3, 0, 1) : 1; if (t > 1.45 || a.gone) { a.gone = 1; a.remove(); return true; } }); };
  w.job = f => { jobs.push(f); return f; };                    // runs on every frame until it returns true
  w.until = f => new Promise(r => waits.push({ f, r })); w.wait = s => { let t = 0; return w.until(dt => (t += dt) >= s); };

  const put = () => {
    const H = innerHeight, s = w.s = H / w.cam.h, by = w.cam.y + lift; w.half = innerWidth / 2 / s; w.top = by - w.cam.h; w.wx = px => (px - innerWidth / 2) / s + w.cam.x;
    for (const a of all) {
      if (a.layer) { if (a.s !== s) { a.s = s; a.e.style.width = a.w * s + 'px'; a.e.style.height = a.h * s + 'px'; } a.e.style.transform = `translate3d(${((a.x + (w.cam.x - 500) * (1 - a.near) - w.cam.x) * s + innerWidth / 2).toFixed(1)}px,${(H - (by - a.y) * s).toFixed(1)}px,0)`; continue; }
      if (a.on !== a.on0) { a.on0 = a.on; a.e.style.display = a.on ? '' : 'none'; } if (!a.on) continue; const z = Math.round(a.z); if (z !== a.z0) a.e.style.zIndex = a.z0 = z;
      const x = ((a.x - w.cam.x) * s + innerWidth / 2).toFixed(1), y = (H - (by - a.y) * s).toFixed(1); a.e.style.transform = a.type ? `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${a.r.toFixed(1)}deg) scale(${a.k.toFixed(3)})` : `translate(${x}px,${y}px) rotate(${a.r.toFixed(2)}deg) scale(${(a.k * s * a.flip).toFixed(4)},${(a.k * s).toFixed(4)})`;
    }
  };
  // buttons along the bottom, for the mouse and for fingers: they do what the directions and A do
  w.moves = list => kit.moves(list, (id, on) => { if (on) { tapped = id; w.held = id; } else if (w.held === id) w.held = ''; });
  w.lit = id => kit.ov.querySelectorAll('.moves [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === id)); w.hint = id => kit.ov.querySelectorAll('.moves [data-m]').forEach(b => b.classList.toggle('hint', b.dataset.m === id));
  kit.frames((dt, now) => {
    if (!w.live) return true; const real = clamp(now - last, 0, .05); last = now; const p = kit.pad, d = Math.abs(p.x) > .5 && Math.abs(p.x) >= Math.abs(p.y) ? (p.x < 0 ? 'left' : 'right') : Math.abs(p.y) > .5 ? (p.y < 0 ? 'up' : 'down') : '';
    w.dir = tapped && tapped !== 'a' ? tapped : d !== was ? d : ''; w.aNew = dt > 0 && (p.aNew || tapped === 'a'); w.a = p.a || w.held === 'a'; was = d; if (dt) tapped = '';
    if (dt) { w.time += dt; for (const f of jobs.slice()) if (f(dt)) jobs.splice(jobs.indexOf(f), 1); for (const x of waits.filter(x => x.f(dt))) { waits.splice(waits.indexOf(x), 1); x.r(); } }
    const said = kit.ov.querySelector('.said'), up = said && !said.hidden ? Math.max(0, (said.offsetHeight + 10 * kit.u()) / w.s - w.room) : 0; lift += (up - lift) * ease(real, 9); if (w.view) w.view(real); put(); return false;
  });
  w.close = () => { w.live = false; box.remove(); }; put();

  const n = (f, d, l, v, t) => kit.Snd.ctx && kit.Snd.note(f, kit.Snd.now(d), l, v, t);
  w.fx = k => ({
    whistle: () => { for (let i = 0; i < 7; i++) n(i % 2 ? 2350 : 2200, i * .035, .05, .04, 'square'); }, bell: () => [0, .14].forEach(d => { n(1760, d, .3, .08, 'sine'); n(2637, d, .2, .04, 'sine'); }),
    snap: () => { n(210, 0, .05, .3, 'square'); n(1400, .01, .03, .05, 'square'); }, up: () => { n(420, 0, .06, .12); n(630, .05, .1, .12); }, moo: () => { n(130, 0, .7, .14, 'sawtooth'); n(116, .3, .7, .12, 'sawtooth'); },
    engine: () => { for (let i = 0; i < 8; i++) n(58 + i % 2 * 6, i * .07, .09, .12, 'sawtooth'); }, car: () => { for (let i = 0; i < 6; i++) n(90 - i * 7, i * .06, .1, .13); }, pip: () => { n(760, 0, .16, .05, 'sine'); n(610, .2, .16, .05, 'sine'); },
    pen: () => { for (let i = 0; i < 3; i++) n(1900 + Math.random() * 900, i * .035, .02, .03, 'square'); }, drop: () => { n(300, 0, .12, .1, 'sine'); n(190, .09, .2, .1, 'sine'); }, turn: () => { n(330, 0, .05, .1, 'square'); n(247, .08, .22, .08, 'square'); },
    puff: () => { n(170, 0, .08, .16, 'sawtooth'); n(120, .07, .12, .16, 'sawtooth'); }, un: () => [118, 131, 110].forEach((f, i) => n(f, i * .13, .14, .13)), clap: () => { for (let i = 0; i < 24; i++) n(700 + Math.random() * 1500, i * .045 + Math.random() * .03, .02, .05, 'square'); }
  }[k] || (() => kit.Snd.fx(k)))();
  return w;
};
