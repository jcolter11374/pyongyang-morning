// The engine: state, the side panel, dialogue, moving about, saving. The story itself is in story5.js.
const KEY = 'pyongyang-morning-act5';
const fresh = () => ({ scene: 'apt', day: 6, time: 'day', dark: false, warm: 640, hes: 0, peel: 0, bx: 330, inv: ['cert'], f: {}, form: {}, rem: {}, step: 'open', next: 'open', land: '', stars: 0 });
let S = fresh(), busy = false, run = 0;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
const note = t => { const n = $('#note'); n.textContent = t; n.classList.remove('new'); void n.offsetWidth; if (t) n.classList.add('new'); };
const warm = n => { S.warm += n; hud(); };
const has = i => S.inv.includes(i), give = i => { if (!has(i)) S.inv.push(i); }, lose = i => S.inv = S.inv.filter(x => x !== i);

const joys = () => { const l = S.day === 6 ? JOYS : JOYS7, at = l.findIndex(j => j[0].includes(S.step)); return l.filter((_, i) => i <= at + 2).map((j, i) => [j[1], i < at]); };
let oldJoys = [];
function hud() { $('#wnum').textContent = S.warm + '%'; $('#wbar').style.width = Math.min(210, 120 + S.warm * .06) + 'px'; $('#smno').textContent = S.f.boraGone ? 'Not needed' : 'No. 2'; }

function idle() {
  const p = $('#panel'), nm = SC[S.scene].name, hood = ['gran', 'jin', 'min', 'oh', 'mrs', 'ri', 'nabi'].filter(w => !(w === 'min' && S.f.minGone)), gone = S.f.boraGone;
  const j = joys().slice(-6);
  p.className = ''; p.innerHTML = `<div class="idle"><h2>${nm[0]}<small>${nm[1]}</small></h2>`
    + (S.dark ? '<div>' : `<div><h3>${gone ? 'Somebody\'s joys' : 'Today\'s joys'}</h3><ul>${j.map(a => `<li class="${a[1] ? 'ok' : ''} ${oldJoys.length && !oldJoys.includes(a[0]) ? 're' : ''}">${a[0]}</li>`).join('')}</ul></div><div><h3>${gone ? 'The neighbors' : 'Your neighbors'} <span>(${hood.length} of ${hood.length})</span></h3><div class="hood">${hood.map(w => `<figure>${bust(w)}${NAMES[w][0]}</figure>`).join('')}</div>`)
    + `<h3>${gone ? 'A bag' : 'Your bag'}</h3><div class="bag">${S.inv.map(i => `<button data-item="${i}">${ITEMS[i][0]}</button>`).join('') || '<span>Room for more!</span>'}</div></div>`
    + (S.dark ? '' : '<button class="link full" id="again">Start the act again</button>') + '</div>';
  oldJoys = j.map(a => a[0]);
  p.querySelectorAll('[data-item]').forEach(b => b.onclick = () => { if (busy) return; Snd.fx('pop'); const t = ITEMS[b.dataset.item][1](); if (t) note(t); });
  const a = $('#again'); if (a) a.onclick = () => title();
}
const scrollTalk = () => { if (innerWidth < 960) $('#panel').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
const extraBust = { cam: () => `<svg class="face" viewBox="-90 -215 170 170">${realcam(0, 0)}</svg>`, tel: () => `<svg class="face" viewBox="-36 -40 72 80">${phone(0, 0)}</svg>` };
function talkBox(who, text) {
  $('#panel').innerHTML = `<div class="talk"><div class="top">${extraBust[who] ? extraBust[who]() : who === 'spk' ? bust(who, 'face') : `<svg class="face" viewBox="${Bust[who]}" aria-hidden="true">${Who[who](S.dark || who === 'ri' ? 1 : who === 'min' && S.day === 7 && !S.f.chosen ? 1 : S.f.chosen && who === 'min' ? { c: 9, k: 8, e: 1 } : 0)}${who === 'ri' && S.f.grin && !S.dark && !S.f.noRi && S.riFixed ? `<g transform="translate(0 -159) scale(.5) rotate(-4)"><g class="ol">${StkArt.grin}</g>${StkArt.grin}</g>` : ''}</svg>`}<div class="who">${NAMES[who][0]}<small>${NAMES[who][1]}</small></div></div><p></p><p class="late" hidden></p><div class="ch"></div></div>`;
  $('#panel p').textContent = text; scrollTalk(); Snd.fx(who); return $('#panel .ch');
}
async function say(who, ...lines) {
  for (const t of lines) { const c = talkBox(who, t); c.innerHTML = '<button>Next</button>'; const b = c.firstChild; b.focus({ preventScroll: true }); await press(b); b.remove(); Snd.fx('pop'); }
}
// Every option agrees, unless it is dark. If you take too long, somebody notices.
async function ask(who, text, opts, late) {
  const c = talkBox(who, text), my = run; let tm;
  const pick = await new Promise(r => {
    const put = (o, only) => { c.innerHTML = (late && !only ? '<div class="timer"><i style="animation-duration:18s"></i></div>' : '') + o.map((_, i) => `<button data-i="${i}"></button>`).join(''); c.querySelectorAll('button').forEach((b, i) => { b.textContent = o[i]; b.onclick = () => { clearTimeout(tm); r(i); }; }); };
    put(opts);
    if (late) tm = setTimeout(() => { if (my !== run) return; S.hes++; Snd.fx(who); const l = $('#panel .late'); l.textContent = late; l.hidden = false; put([opts[0], opts[0], opts[0]], 1); }, 18000);
  });
  c.innerHTML = ''; Snd.fx('pop'); return pick;
}
// A scripted scene is saved at its start, so leaving in the middle replays it from there.
async function scene(name) { S.next = name; save(); await X[name](); S.next = ''; }

function render(keepPanel) {
  Who.plain = S.f.noRi ? 1 : 0;
  document.body.classList.toggle('dark', S.dark); document.body.dataset.time = S.time;
  const sc = SC[S.scene], el = $('#scroll'), sl = el.scrollLeft, hide = S.scene === 'yard' && S.sitting;
  el.innerHTML = `<svg viewBox="0 0 1000 600" role="group" aria-label="${sc.name[0]}">${sc.art(S)}<g id="bora" style="transform:translate(${S.bx}px,${sc.y}px)${hide ? ';display:none' : ''}" pointer-events="none"><g class="bob">${Who.bora(S.dark ? 1 : 0)}</g></g>${busy ? '' : goal().map(k => mark(...sc.marks[k])).join('')}</svg>`;
  el.scrollLeft = sl; S.land = ''; hud(); if (!keepPanel) idle();
}
function follow() { const sc = $('#scroll'), w = sc.scrollWidth; if (w > sc.clientWidth + 4) sc.scrollTo({ left: S.bx / 1000 * w - sc.clientWidth / 2, behavior: 'smooth' }); }
function peel(el) {
  if (el.classList.contains('off')) return; const id = el.dataset.h.slice(4); el.classList.add('off'); Snd.fx('peel'); S.peel++;
  const c = ov.hidden ? null : ov.querySelector('.cap'); if (c) c.textContent = PEEL[id]; else if (!busy) note(PEEL[id]);
  setTimeout(() => { el.classList.remove('off'); Snd.fx('pop'); }, 2200);
}
function peelable(root) { root.querySelectorAll('.stk').forEach(e => { e.onclick = () => peel(e); e.onkeydown = k => { if (k.key === 'Enter') peel(e); }; }); }
async function curtain(t) { const f = $('#fade'); f.textContent = t; f.hidden = false; $('#panel').innerHTML = ''; note(''); await wait(2500); f.hidden = true; }
async function go(scene, bx) { const f = $('#fade'); f.textContent = ''; f.hidden = false; await wait(420); S.scene = scene; S.bx = bx; f.hidden = true; render(1); follow(); }

async function hit(id, el) {
  if (id.startsWith('stk:')) return peel(el);
  if (busy || !D[id]) return; busy = true; const my = run; Snd.init();
  const b = $('#bora'), sc = SC[S.scene]; S.bx = sc.spot[id] ?? S.bx; if (S.scene === 'yard' && S.seated && id === 'ri') S.bx = 660; if (S.scene === 'yard' && S.seated && id === 'jin') S.bx = 780; if (S.scene === 'yard' && S.seated && id === 'gran') S.bx = 300;
  b.style.transform = `translate(${S.bx}px,${sc.y}px)`; b.classList.add('walk'); follow(); await wait(480); if (my !== run) return;
  await D[id](); if (my !== run || S.next === 'end') return;
  busy = false; render(); save();
}
$('#scroll').addEventListener('click', e => { const h = e.target.closest('[data-h]'); if (h) hit(h.dataset.h, h); });
$('#scroll').addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const h = e.target.closest('[data-h]'); if (h) { e.preventDefault(); hit(h.dataset.h, h); } });
$('#snd').onclick = () => { const on = Snd.toggle(); $('#snd').textContent = on ? 'Music on' : 'Music off'; $('#snd').setAttribute('aria-pressed', on); };

async function start(state) {
  run++; const my = run; S = state; busy = true; $('#full').innerHTML = ''; closeOv(); $('#fade').hidden = true; note(''); oldJoys = [];
  Snd.init(); if (Snd.ctx) { Snd.ctx.resume(); Snd.mus.gain.setTargetAtTime(S.dark ? 0 : .5, Snd.ctx.currentTime, .1); Snd.lev('windG', S.dark ? .13 : 0); Snd.lev('statG', 0); }
  if (S.next === 'end') return end();
  render(1); $('#panel').innerHTML = ''; follow();
  if (S.next && X[S.next]) { await scene(S.next); if (my !== run) return; }
  busy = false; render(); save();
}
function title() {
  const old = saved(); run++; document.body.className = ''; document.body.dataset.time = ''; Who.plain = 0; if (Snd.ctx) { Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, .1); Snd.lev('windG', 0); }
  const cont = old && old.next !== 'end' && old.step && old.step !== 'open';
  $('#full').innerHTML = `<div id="title"><svg class="bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${R(0, 0, 1200, 800, '#ffd9cf')}${[...Array(18)].map((_, i) => `<path d="M600 640L540-500h120z" fill="#ffc6bb" transform="rotate(${i * 20} 600 640)"/>`).join('')}
    ${[[70, 330, 1.5], [215, 455, 1.1], [985, 455, 1.1], [1130, 330, 1.5]].map((a, i) => L(`M${a[0]} ${a[1] - 60 * a[2]}V-20`, '#8f2a27', 3) + lantern(a[0], a[1], a[2], { on: 1, f: 1, c: i % 3 ? '#e0813c' : '#d9322e' })).join('')}
    <g transform="translate(600 772) scale(1.12) translate(-531 -560)">${stands({ mood: { c: 9, k: 8, e: 1 } })}</g></svg>
    <div><h1>The Rehearsal</h1><div class="ko">평양의 아침 · Pyongyang Morning, act five</div><p>Fold lanterns, hand out smiles and practice being surprised. A camera is coming to see how happy you are.</p>
    <div class="row">${cont ? '<button id="cont">Continue happily</button>' : ''}<button id="new1">Begin happily</button><button id="new2">Begin spontaneously</button></div></div></div>`;
  $('#new1').onclick = $('#new2').onclick = () => start(fresh()); if ($('#cont')) $('#cont').onclick = () => start(old);
}
async function finish() { S.next = 'end'; save(); await curtain('Up the stairs, one row at a time'); end(); }
function end() {
  document.body.className = ''; document.body.dataset.time = ''; if (Snd.ctx) Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, 1);
  const o = S.form.min, n = ['gran', 'jin', 'ohs', 'ri'].filter(k => S.form[k] !== 'cheerful').length;
  const rows = [['Weather', 'Sunny, including at night'], ['Warmth', S.warm + '%'], ['Lanterns made', '40'], ['Lanterns', '24'], ['Rehearsal', 'Spontaneous'], ['Remarks prepared', '3, in their own words'],
    ['The form', n ? 'Received, and tidied' : 'Received'], ['Page five', { told: 'Beautifully written', cheerful: 'Very well liked', blank: 'Lost by somebody', mine: 'Under review' }[o]], ['Neighbors', o === 'told' ? '6 of 6, as always' : o === 'mine' ? '7 of 7, and a picture' : '7 of 7'],
    ['Times you hesitated', `${S.hes}, noted`], ['Stickers checked', S.peel ? `${S.peel}. Why?` : '0. Good!'], ['Umbrellas', '1, fat']];
  $('#full').innerHTML = `<div id="end"><h1>A perfect rehearsal!</h1><p>Act five is complete. Here is what happened.</p><dl>${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl><p>Act six will be sunny, after dark.</p><button id="re">Rehearse it again</button></div>`;
  $('#full').scrollTop = 0; $('#re').onclick = title;
}
title();
