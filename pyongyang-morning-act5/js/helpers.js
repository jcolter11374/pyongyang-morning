// Shared by every task: the overlay on the stage, and holding a button down.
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

