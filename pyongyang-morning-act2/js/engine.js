// The engine shared by every act. Each act adds itself to ACTS: { fresh, joys, hood, goal, X (story beats), D (things you can click), end }.
const ACTS = {};
const KEY = n => 'pyongyang-morning-act' + n;
const act = () => ACTS[S.act || 1];
let S = { act: 2, f: {}, inv: [], warm: 100 }, busy = false, run = 0;
const save = () => { try { localStorage.setItem(KEY(S.act || 1), JSON.stringify(S)); } catch (e) {} };
const saved = n => { try { return JSON.parse(localStorage.getItem(KEY(n))); } catch (e) { return null; } };
const note = (t) => { const n = $('#note'); n.textContent = t; n.classList.remove('new'); void n.offsetWidth; if (t) n.classList.add('new'); };
const warm = (n) => { S.warm += n; hud(); };
const has = i => S.inv.includes(i), give = i => { if (!has(i)) S.inv.push(i); }, lose = i => S.inv = S.inv.filter(x => x !== i);
const never = () => new Promise(() => {});

const NAMES = { gran: ['Grandma Sun-hee', '선희 할머니'], pak: ['Uncle Pak', '박 아저씨'], ri: ['Leader Ri', '리 인민반장'], nabi: ['Nabi', '나비'], spk: ['The loudspeaker', '방송'], bora: ['Bora', '보라'] };
const ITEMS = {
  kettle: ['Kettle', () => S.f.pumped ? 'A full kettle. It weighs exactly as much as before, which is how you know the water is pure.' : 'A cheerful yellow kettle. It is almost full, in the sense of being a kettle.'],
  cert: ['Barley (certificate)', () => S.f.tea ? '"With gratitude for your barley, which was enjoyed by a Special Guest." It has already been tea once.' : 'A certificate. "With gratitude for your barley, which was enjoyed by a Special Guest."'],
  umb: ['Your umbrella', () => 'The handle is marked ㅂ. That is for Bora. It has always been for Bora.'],
  rain: ['Kettle', () => 'The kettle.'],
  grain: ['A twist of paper', () => 'Barley. About three cups of it.']
};

let oldJoys = [];
function hud() { $('#wlab').textContent = S.act === 2 ? 'Abundance' : 'Warmth'; $('#wnum').textContent = S.warm + '%'; $('#wbar').style.width = Math.min(230, S.warm * .9) + '%'; }

function idle() {
  const j = act().joys(), p = $('#panel');
  const hood = act().hood(), sc = SCENES[S.scene];
  p.className = ''; p.innerHTML = `<div class="idle"><h2>${sc.name}<small>${sc.ko}</small></h2>`
    + (S.dark || S.f.quiet ? '' : `<div><h3>Today's joys</h3><ul>${j.map((a, i) => `<li class="${a[1] ? 'ok' : ''} ${oldJoys[i] && oldJoys[i] !== a[0] ? 're' : ''}">${a[0]}</li>`).join('')}</ul>`
      + (act().yesterday && S.day > 1 && !(S.p > 3) ? `<h3>Yesterday</h3><ul>${act().yesterday.map(t => `<li class="ok">${t}</li>`).join('')}</ul>` : '') + '</div>'
      + `<div><h3>Your neighbors <span>(${hood.length} of ${hood.length})</span></h3><div class="hood">${hood.map(w => `<figure>${bust(w)}${NAMES[w][0]}${act().hearts ? act().hearts(w) : ''}</figure>`).join('')}</div>`)
    + (S.dark || S.f.quiet ? '<div>' : '') + `<h3>Your bag</h3><div class="bag">${S.inv.length ? S.inv.map(i => `<button data-item="${i}">${ITEMS[i][0]}</button>`).join('') : '<span>Room for more!</span>'}</div></div>`
    + (S.dark || S.f.quiet ? '' : '<button class="link full" id="again">Start the day again</button>') + '</div>';
  oldJoys = j.map(a => a[0]);
  p.querySelectorAll('[data-item]').forEach(b => b.onclick = () => { Snd.fx('pop'); if (act().item && act().item(b.dataset.item)) return; note(ITEMS[b.dataset.item][1]()); });
  const a = $('#again'); if (a) a.onclick = () => title();
}
const SCENES = {
  apt: { name: 'Apartment 302', ko: '302호', draw: aptScene, marks: aptMarks, foot: 578 },
  yard: { name: 'The courtyard', ko: '마당', draw: yardScene, marks: yardMarks, foot: 582 }
};
const scrollTalk = () => { if (innerWidth < 960) $('#panel').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
function talkBox(who, text, late) {
  $('#panel').innerHTML = `<div class="talk"><div class="top">${bust(who, 'face')}<div class="who">${NAMES[who][0]}<small>${NAMES[who][1]}</small></div></div><p></p><p class="late" hidden></p><div class="ch" style="display:grid;gap:12px"></div></div>`;
  $('#panel p').textContent = text; scrollTalk(); Snd.fx(who); return $('#panel .ch');
}
async function say(who, ...lines) {
  for (const t of lines) {
    const c = talkBox(who, t); c.innerHTML = '<button>Next</button>'; const b = c.firstChild; b.focus({ preventScroll: true }); await press(b); b.remove(); Snd.fx('pop');
  }
}
// Every option agrees. If you take too long, somebody notices.
async function ask(who, text, opts, late) {
  const c = talkBox(who, text), my = run; let tm;
  const pick = await new Promise(r => {
    const put = (o, only) => { c.innerHTML = (late && !only ? '<div class="timer"><i style="animation-duration:15s"></i></div>' : '') + o.map((_, i) => `<button data-i="${i}"></button>`).join(''); c.querySelectorAll('button').forEach((b, i) => { b.textContent = o[i]; b.onclick = () => { clearTimeout(tm); r(i); }; }); };
    put(opts);
    if (late) tm = setTimeout(() => { if (my !== run) return; S.hes++; Snd.fx(who); const l = $('#panel .late'); l.textContent = late; l.hidden = false; put([opts[0], opts[0], opts[0]], 1); }, 15000);
  });
  c.innerHTML = ''; Snd.fx('pop'); return pick;
}

function render(keepPanel) {
  document.body.classList.toggle('dark', S.dark); document.body.classList.toggle('quiet', !!S.f.quiet);
  const V = SCENES[S.scene], m = V.marks, sc = $('#scroll'), sl = sc.scrollLeft;
  sc.innerHTML = `<svg viewBox="0 0 1000 600" role="group" aria-label="${V.name}">${V.draw(S)}<g id="bora" ${V.nobora ? 'visibility="hidden"' : ''} style="transform:translate(${S.bx}px,${V.foot}px)" pointer-events="none"><g class="bob">${S.scene === 'yard' && S.act !== 2 && S.f.umbrella ? brolly() : ''}${Who.bora()}${S.temp < 12 && !S.f.lit && S.scene !== 'bake' ? fog(24, -104) : ''}</g></g>${busy || S.f.quiet && !act().goal().length ? '' : act().goal().map(k => mark(...m[k])).join('')}</svg>`;
  sc.scrollLeft = sl; S.land = ''; hud(); if (!keepPanel) idle();
}
function follow() { const sc = $('#scroll'), w = sc.scrollWidth; if (w > sc.clientWidth + 4) sc.scrollTo({ left: S.bx / 1000 * w - sc.clientWidth / 2, behavior: 'smooth' }); }
// ---- stickers ----
const PEEL = { water: 'There is water under the water. Please leave it.', steam: 'The steam is holding the cup together. Please leave it.', sun: 'That is the sun. It comes off, but it should not.', deg: 'It is 22 degrees all the way down.', flame: 'Careful! It is hot. It says so on the back.', flower: 'There is nothing under the flowerbed. Please stop checking.' };
function peel(el) {
  if (el.classList.contains('off')) return; const id = el.dataset.h.slice(4); el.classList.add('off'); Snd.fx('peel'); S.peel++;
  const c = ov.hidden ? null : ov.querySelector('.cap'); if (c) c.textContent = PEEL[id]; else note(PEEL[id]);
  setTimeout(() => { el.classList.remove('off'); Snd.fx('pop'); }, 2200);
}
function peelable(root) { root.querySelectorAll('.stk').forEach(e => { e.onclick = () => peel(e); e.onkeydown = k => { if (k.key === 'Enter') peel(e); }; }); }

async function curtain(t) { const f = $('#fade'); f.textContent = t; f.hidden = false; $('#panel').innerHTML = ''; note(''); await wait(2300); f.hidden = true; }
async function go(scene, bx) { const f = $('#fade'); f.textContent = ''; f.hidden = false; await wait(420); S.scene = scene; S.bx = bx; S.land = scene === 'yard' && (S.day === 2 || S.act === 2) ? 'flower' : ''; f.hidden = true; render(1); follow(); }

async function hit(id, el) {
  const D = act().D;
  if (id.startsWith('stk:') && !(D[id] && !busy && act().goal().includes(id))) return peel(el);
  if (busy || !D[id]) return; busy = true; const my = run; Snd.init();
  const b = $('#bora'); S.bx = act().spot(id) ?? S.bx;
  b.style.transform = `translate(${S.bx}px,${SCENES[S.scene].foot}px)`; b.classList.add('walk'); follow(); await wait(480); if (my !== run) return;
  await D[id]();
  if (my !== run || S.next === 'end') return; busy = false; if (S.act !== 2 && S.day === 1 && !S.night) S.next = ''; render(); save();
}
$('#scroll').addEventListener('click', e => { const h = e.target.closest('[data-h]'); if (h) hit(h.dataset.h, h); });
$('#scroll').addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const h = e.target.closest('[data-h]'); if (h) { e.preventDefault(); hit(h.dataset.h, h); } });
$('#snd').onclick = () => { const on = Snd.toggle(); $('#snd').textContent = on ? 'Music on' : 'Music off'; $('#snd').setAttribute('aria-pressed', on); };

async function start(state) {
  run++; const my = run; S = state; busy = true; $('#full').innerHTML = ''; closeOv(); $('#fade').hidden = true; note(''); oldJoys = [];
  Snd.init(); if (Snd.ctx) { Snd.ctx.resume(); Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, .1); ['windG', 'statG'].forEach(g => Snd.lev(g, 0)); Snd.lev('rainG', S.act !== 2 && S.day === 2 ? .2 : 0); }
  if (S.next === 'end') return act().end();
  render(1); $('#panel').innerHTML = ''; follow();
  const X = act().X; if (S.next && X[S.next]) { await X[S.next](); if (my !== run) return; if (S.next === 'open') S.next = ''; }
  busy = false; render(); save();
}
function title() {
  const N = +Object.keys(ACTS)[0], old = saved(N); run++; document.body.className = '';
  const b = (x, y, w, h, c) => R(x, y, w, h, c) + [...Array(Math.floor((w - 14) / 26) * Math.floor(h / 40))].map((_, i) => { const n = Math.floor((w - 14) / 26); return R(x + 12 + i % n * 26, y + 14 + (i / n | 0) * 40, 14, 20, '#fff8ee', 2, 'opacity=".75"'); }).join('');
  $('#full').innerHTML = `<div id="title"><svg class="bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${R(0, 0, 1200, 800, '#ffd9cf')}${[...Array(18)].map((_, i) => `<path d="M600 640L540-500h120z" fill="#ffc6bb" transform="rotate(${i * 20} 600 640)"/>`).join('')}${C(600, 640, 210, '#ffd34d')}
    ${b(60, 470, 150, 330, '#a8d8cb')}${b(220, 540, 130, 260, '#f0a59e')}${b(850, 520, 130, 280, '#b9cfe0')}${b(990, 440, 160, 360, '#f0a59e')}${b(1150, 560, 90, 240, '#a8d8cb')}${b(-40, 590, 96, 210, '#b9cfe0')}${R(0, 750, 1200, 60, '#d9322e')}
    ${G(330, 772, Who.jin())}${G(452, 772, `<g transform="scale(1.05)">${Who.min()}</g>`)}${G(570, 772, `<g transform="scale(1.12)">${Who.bora()}</g>`)}${G(700, 772, `<g transform="scale(1)">${Who.ri()}</g>`)}${G(800, 774, Who.nabi())}</svg>
    <div><h1>Pyongyang Morning</h1><div class="ko">평양의 아침 · Act two: The Special Guest</div><p>Scrub, queue, bake and welcome! Somebody wonderful is coming to Building 14, and he has never been late.</p>
    <div class="row">${old && old.next !== 'end' && old.p ? '<button data-go="c">Continue happily</button>' : ''}<button data-go="n">Begin happily</button><button data-go="n">Begin very happily</button></div></div></div>`;
  $('#full').querySelectorAll('[data-go]').forEach(b => b.onclick = () => start(b.dataset.go === 'c' ? old : ACTS[N].fresh()));
}
// The last page of an act: every row is good news.
function endPage(sub, rows, foot, btns) {
  document.body.className = ''; if (Snd.ctx) Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, 1);
  $('#full').innerHTML = `<div id="end"><h1>A perfect day!</h1><p>${sub}</p><dl>${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl><p>${foot}</p><div class="row">${btns.map((b, i) => `<button data-i="${i}">${b[0]}</button>`).join('')}</div></div>`;
  $('#full').scrollTop = 0; $('#full').querySelectorAll('button').forEach((b, i) => b.onclick = btns[i][1]);
}
