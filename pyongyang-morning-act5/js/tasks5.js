// Act five's hands-on tasks. Each resolves when it is finished.
const cap = t => { const c = ov.querySelector('.cap'); if (c) c.textContent = t; };
const btns = (...a) => `<div class="row">${a.map((t, i) => `<button data-i="${i}">${t}</button>`).join('')}</div>`;
const pickBtn = () => new Promise(r => ov.querySelectorAll('.row [data-i]').forEach(b => b.onclick = () => r(+b.dataset.i)));
const side = html => { $('#panel').innerHTML = `<div class="rules">${html}</div>`; };

// ---- 1. lanterns ----
async function lanternTask() {
  const folds = [['The first fold', 'Bring the edge to the line, then let go.', 72, 'A valley fold. Humble, but useful.'], ['The second fold', 'This one is a mountain fold. It looks down on the others.', 46, 'Crisp! The paper is honored.'], ['The third fold', 'The back of the paper says "With gratitude for your". The rest is under your thumb.', 83, 'It is an old certificate. It has been promoted to a lantern.'], ['The last fold', 'Do not turn the paper over to see what was given.', 58, 'Folded! Nobody has ever folded anything like that, apart from everyone.']];
  for (const [i, [h, c, target, done]] of folds.entries()) {
    openOv(`<h2>${h}</h2><div class="pic"></div><p class="cap">${c}</p><input class="big" id="fold" type="range" min="0" max="100" value="4" aria-label="${h}">`);
    const r = ov.querySelector('#fold');
    const paint = () => { const v = +r.value, X = x => 90 + x * 4.2; ov.querySelector('.pic').innerHTML = `<svg viewBox="0 0 600 260" width="600">${R(70, 20, 460, 220, '#a96b48', 10) + R(X(v) + 2, 40, 510 - X(v), 180, '#d9322e', 2) + [...Array(i)].map((_, k) => L(`M${470 - k * 26} 40v180`, '#a51f20', 3)).join('')
      + P(`M${X(v)} 40h${Math.min(v * 2.1 + 6, 510 - X(v))}v180h${-Math.min(v * 2.1 + 6, 510 - X(v))}z`, '#fbf3e0') + (i > 1 ? T(X(v) + 74, 120, 16, '감사장', '#c9a24a') : '') + L(`M${X(v)} 40v180`, '#8f1b1e', 4) + L(`M${X(target)} 26v208`, '#fff', 3, 'stroke-dasharray="8 9"') + C(X(v), 130, 12, '#ffd34d') + L(`M${X(v) - 5} 130h10`, '#8a5a24', 3)}</svg>`; };
    r.oninput = paint; paint();
    await new Promise(ok => r.onchange = () => { const d = r.value - target; if (Math.abs(d) <= 3) { r.value = target; r.disabled = true; paint(); ok(); } else { Snd.fx('click'); cap(d < 0 ? 'Not quite to the line. That is a bend, and we have enough of those.' : 'Past the line! Nobody goes past the line. Bring it back.'); } });
    Snd.fx('ok'); cap(done); await wait(1700);
  }
  openOv(`<h2>Glue it</h2><div class="pic"><svg viewBox="0 0 300 240" width="380">${lantern(150, 118, 1.9)}</svg></div><p class="cap">The glue is flour and water, without the flour. Hold the seam until it believes you.</p><button class="hold"><i></i>Hold the seam</button>`);
  await hold(ov.querySelector('.hold'), 3200, p => { Snd.fx('click'); cap(p < .5 ? 'It sprang open. It is only excited.' : 'Nearly! It had started to come round to the idea.'); });
  Snd.fx('ok');
  openOv(`<h2>Light it</h2><div class="pic"><svg viewBox="0 0 300 240" width="380">${lantern(150, 118, 1.9)}</svg></div><p class="cap">Candles have been replaced by something brighter: a picture of one.</p><button>Stick on the flame</button>`);
  await press(ov.querySelector('button')); Snd.fx('match'); ov.querySelector('.pic').innerHTML = `<svg viewBox="0 0 300 240" width="380">${C(150, 118, 116, '#ffd977', 'opacity=".5"') + lantern(150, 118, 1.9) + stk('flame', 150, 124, -4, .8, 'land')}</svg>`; peelable(ov);
  cap('One lantern! It gives off all the light you can imagine.'); ov.querySelector('button').remove(); ov.insertAdjacentHTML('beforeend', '<button>Put it on the shelf</button>'); setTimeout(() => Snd.fx('ok'), 200); await press(ov.querySelector('button')); closeOv();
}

// Three pairs of hands, one pile of paper, and a quota that is proud of you.
async function lineTask() {
  let paper = 23, a = 0, b = 0, made = 1, quota = 12; const names = [['bora', 'Bora folds'], ['min', 'Min-ho glues'], ['jin', 'Jin adds flames']], q = () => [paper, a, b];
  openOv(`<h2></h2><div class="pic line"></div><p class="cap">Press whoever has something in front of them. Fold, glue, flame.</p><div class="row trio">${names.map(([w, t], i) => `<button data-i="${i}">${t}</button>`).join('')}</div>`);
  const paint = () => { ov.querySelector('h2').textContent = `${made} made. Quota ${quota}.`; const v = q();
    ov.querySelector('.pic').innerHTML = `<svg viewBox="0 0 680 270" width="680">${R(0, 204, 680, 20, '#8f5638', 6)}${names.map(([w], i) => G(130 + i * 190, 236, `<g transform="scale(.9)">${Who[w]()}</g>`)).join('') + R(0, 204, 680, 66, '#a96b48', 6) + v.map((n, i) => [...Array(Math.min(12, n))].map((_, k) => i ? lantern(76 + i * 190 + k * 9, 204 - k * 2, .34, { c: i === 1 ? '#e8b9a4' : '#d9322e' }) : R(24 + (k % 2) * 3, 198 - k * 5, 56, 6, k % 2 ? '#d9322e' : '#e85a50', 1)).join('') + T(130 + i * 190, 256, 20, n, '#fff')).join('') + [...Array(Math.min(8, Math.ceil(made / 3)))].map((_, k) => lantern(618 + k % 2 * 36, 190 - (k / 2 | 0) * 44, .42, { f: 1 })).join('')}</svg>`;
    ov.querySelectorAll('.trio button').forEach((x, i) => x.classList.toggle('dim', !v[i])); };
  paint(); let idle = 0;
  const stop = async (t, nq) => { quota = nq; paint(); Snd.fx('spk'); cap(t); ov.querySelectorAll('button').forEach(x => x.disabled = true); await wait(3800); ov.querySelectorAll('button').forEach(x => x.disabled = false); };
  await new Promise(done => ov.querySelectorAll('.trio button').forEach((x, i) => x.onclick = async () => {
    const n = Math.min(2, q()[i]); if (!n) { Snd.fx('click'); return cap([['There is no more paper. This is known as completing the paper.', 'Min-ho is gluing the air, to keep in practice.', 'Comrade Jin has nothing to light, and is counting anyway.'][i], 'Nothing there yet! Try the hands before.'][idle++ % 2]); }
    if (i === 0) { paper -= n; a += n; } if (i === 1) { a -= n; b += n; } if (i === 2) { b -= n; made += n; } if (paper < 2 && i === 0) { a += paper; paper = 0; } Snd.fx('pop'); paint();
    if (i === 2 && made >= 12 && quota === 12) return stop('Quota met! In celebration, the quota has been raised to 20.', 20);
    if (i === 2 && made >= 20 && quota === 20) return stop('Quota met again! It is now 40, out of respect for you.', 40);
    if (made >= 24) { made = 24; paint(); setTimeout(done, 500); }
  }));
  cap('24 lanterns, and no more paper. The quota is 40. You are only 16 lanterns too happy.'); ov.querySelector('.trio').remove(); ov.insertAdjacentHTML('beforeend', '<button>Admire them</button>'); await press(ov.querySelector('button')); closeOv();
}

// ---- 2. counting: the same lanterns, past the same window ----
async function countTask() {
  const kinds = [{ c: '#d9322e' }, { c: '#d9322e', rib: '#42b9f5' }, { c: '#e0813c', star: 1 }, { c: '#e0813c', dot: 1 }, { c: '#c8484a', half: 1 }, { c: '#e0b04a', star: 1, rib: '#d9322e' }];
  const nm = ['Plain red', 'Blue ribbon', 'Star', 'Dots', 'Red and blue', 'Yellow'];
  let n = 24, mem = 2, last = [], slips = 0;
  openOv(`<h2></h2><div class="pic"></div><p class="cap">Send lanterns past the window. The counter remembers the last two.</p><div class="lans">${kinds.map((k, i) => `<button data-i="${i}" aria-label="${nm[i]}"><svg viewBox="-34 -62 68 134">${lantern(0, 0, 1, { ...k, f: !k.star && !k.dot && !k.half })}</svg></button>`).join('')}</div>`);
  const paint = i => { ov.querySelector('h2').textContent = `Counted: ${n} of 40`; ov.querySelector('.pic').innerHTML = `<svg viewBox="0 0 600 210" width="600">${R(0, 0, 600, 210, '#8a7480', 8) + R(190, 14, 220, 150, '#fbf1e6', 5) + R(202, 26, 196, 126, '#d9e6e0') + P('M202 126h196v26H202z', '#a99f90') + L('M20 34h560', '#6d4a2e', 4) + G(300, 126, L('M-10 0v-40M10 0v-40', '#4d5a66', 14) + R(-24, -4, 22, 10, '#2b2a2e', 3) + R(4, -4, 22, 10, '#2b2a2e', 3)) + (i != null ? `<g class="pass">${lantern(0, 92, .95, { ...kinds[i], f: !kinds[i].star && !kinds[i].dot && !kinds[i].half })}</g>` : '') + G(540, 208, `<g transform="scale(.8)">${Who.min()}</g>`)}</svg>`; };
  paint(); let busyC = false;
  const good = ['"Twenty-something. Lovely."', '"And another! Where do you keep them all?"', '"Oh, that is a nice one."', '"Yes. Next."', '"I have never seen that one before in my life."'];
  await new Promise(done => ov.querySelectorAll('.lans button').forEach(b => b.onclick = async () => {
    if (busyC) return; busyC = true; const i = +b.dataset.i, seen = last.includes(i); paint(i); Snd.fx(seen ? 'click' : 'pop'); await wait(620);
    if (seen) { slips++; n = Math.max(24, n - 1); cap(['"Haven\'t I met that one?" It went back round. One has been uncounted.', '"That one looks familiar." They are all equally beautiful, you explain.', '"Again?" Min-ho coughs. One has been uncounted.'][slips % 3]); }
    else { n++; last.push(i); while (last.length > mem) last.shift(); cap(good[n % 5]); }
    if (n === 30 && mem === 2) { mem = 3; cap('The counter has been given a chair, and now remembers the last three.'); }
    if (n === 36 && mem === 3) { mem = 4; cap('The counter has been given spectacles, and now remembers the last four.'); }
    paint(); if (n >= 40) return done(); busyC = false;
  }));
  Snd.fx('ok'); openOv(`<h2>Forty lanterns!</h2><div class="pic"><svg viewBox="0 0 600 220" width="600">${[...Array(24)].map((_, i) => lantern(40 + i % 12 * 47, i < 12 ? 64 : 164, .62, { ...kinds[i % 6], f: 1 })).join('')}</svg></div><p class="cap">Forty lanterns have been counted, and here are all 24 of them. Next year's quota is 41.</p><button>Hooray</button>`); await press(ov.querySelector('button')); closeOv();
}

// ---- 3. smiles ----
const bigFace = (w, m, fr = 1) => `<svg viewBox="${Bust[w]}" width="230" height="230" class="mug">${Who[w](m)}</svg>`;
const faceDefs = [['c', 'Corners'], ['k', 'Cheeks'], ['e', 'Eyes']];
function smileUi(who, no, title, m, line) {
  openOv(`<h2>Smile No. ${no}: ${title}</h2><div class="pic two"><figure>${bigFace(who, { c: 5, k: 5, e: 2 })}<figcaption>As approved</figcaption></figure><figure id="you"></figure></div><p class="cap">${line}</p><div class="sliders">${faceDefs.map(([k, t]) => `<label>${t}<input type="range" min="0" max="10" step="1" value="${m[k]}" data-k="${k}"></label>`).join('')}</div>`);
}
async function smileTask(who, no, title, target, line, notes) {
  const m = { c: 2, k: 1, e: 8 }; smileUi(who, no, title, m, line); ov.querySelector('figure').innerHTML = bigFace(who, target) + '<figcaption>As approved</figcaption>';
  const paint = () => ov.querySelector('#you').innerHTML = bigFace(who, m) + '<figcaption>As worn</figcaption>'; paint();
  const go = document.createElement('button'); go.textContent = 'Hold it there'; ov.append(go); let slips = 0;
  ov.querySelectorAll('input').forEach(i => i.oninput = () => { m[i.dataset.k] = +i.value; paint(); });
  await new Promise(r => go.onclick = () => {
    const off = faceDefs.map(([k]) => m[k] - target[k]).map(d => Math.abs(d) <= 1 ? 0 : d); if (!off.some(Boolean)) return r();
    Snd.fx('click'); const j = off.findIndex(Boolean); slips++;
    cap(j === 0 ? (off[0] < 0 ? 'The corners are low. A low corner is a kind of remark.' : 'Too high at the corners. What is so funny?') : j === 1 ? (off[1] < 0 ? 'More cheek! Cheeks are where the harvest is.' : 'Less cheek, please. Always.') : (off[2] > 0 ? 'The eyes are joining in. Please ask them to wait outside.' : 'The eyes are too wide. It looks as if they have seen something.')); });
  go.remove(); ov.querySelector('.sliders').remove(); Object.assign(m, target); paint(); Snd.fx('ok'); cap(notes); ov.insertAdjacentHTML('beforeend', '<button>Approved</button>'); await press(ov.querySelector('button')); closeOv();
}

// Leader Ri's smile will not stay where it is put.
async function riSmile() {
  const target = { c: 7, k: 6, e: 2 }, m = { c: 3, k: 2, e: 3 }; smileUi('ri', 1, 'Setting an Example', m, 'Help Leader Ri find the corners.'); ov.querySelector('figure').innerHTML = bigFace('ri', target) + '<figcaption>As approved</figcaption>';
  const you = ov.querySelector('#you'), paint = () => you.innerHTML = bigFace('ri', m) + '<figcaption>As worn</figcaption>', ins = [...ov.querySelectorAll('input')]; paint();
  const say = ['The left corner slipped. Try again.', 'It was there, for a moment. It has gone down again.', 'Every time you let go, it falls.', 'Leader Ri says to take your time. Leader Ri says there isn\'t any.', 'It is shaking a little. That will be the draft.'];
  let tries = 0, held = null;
  await new Promise(r => ins.forEach(i => { i.oninput = () => { m[i.dataset.k] = +i.value; paint(); };
    i.onchange = async () => { you.classList.add('tremble'); const k = i.dataset.k; await wait(700); while (m[k] !== (k === 'e' ? 0 : 1) && ov.contains(i)) { m[k] += m[k] > (k === 'e' ? 0 : 1) ? -1 : 1; i.value = m[k]; paint(); await wait(110); } Snd.fx('click'); cap(say[Math.min(4, tries)]); if (++tries >= 5) r(); }; }));
  ins.forEach(i => i.disabled = true); await wait(2600);
  Snd.fx('pop'); you.insertAdjacentHTML('beforeend', `<svg class="over" viewBox="-60 -60 120 120">${stk('grin', 0, 0, -4, 1, 'land')}</svg>`); you.classList.remove('tremble'); you.classList.add('fixed'); peelable(ov); ov.querySelector('.sliders').remove(); await wait(500); Snd.fx('ok');
  ov.querySelector('h2').textContent = 'Smile No. 1: perfect!'; cap('All fixed! It will not slip now.'); ov.insertAdjacentHTML('beforeend', '<button>Lovely</button>'); await press(ov.lastElementChild); closeOv();
}

// ---- 4. the seating plan ----
async function seatTask() {
  const ppl = { gran: 'Grandma', jin: 'Jin', ri: 'Leader Ri', min: 'Min-ho', oh: 'Mr. Oh', mrs: 'Mrs. Oh', bora: 'You' };
  const at = { F0: null, F1: null, F2: null, F3: null, B0: null, B1: 'flowers', B2: null, B3: null }; let sel = null, tries = 0;
  const where = w => Object.keys(at).find(k => at[k] === w), row = w => where(w)[0], col = w => +where(w)[1], beside = (a, b) => row(a) === row(b) && Math.abs(col(a) - col(b)) === 1, touch = (a, b) => beside(a, b) || (col(a) === col(b) && row(a) !== row(b));
  const rules = [
    ['The Ohs sit side by side in the front row, where they have always sat.', () => row('oh') === 'F' && row('mrs') === 'F' && beside('oh', 'mrs')],
    ['Leader Ri is in the front row, but never on the end. People leave from ends.', () => row('ri') === 'F' && col('ri') % 3 !== 0],
    ['Min-ho sits right behind Leader Ri, in case his face does something.', () => row('min') === 'B' && col('min') === col('ri')],
    ['You sit beside Min-ho, and smile enough for two.', () => beside('bora', 'min')],
    ['Comrade Jin is in the front row, holding a bun.', () => row('jin') === 'F'],
    ['Grandma has an end seat, so she can get up to be grateful.', () => col('gran') % 3 === 0],
    ['Grandma and Comrade Jin are not next to each other, or one behind the other. They would talk.', () => !touch('gran', 'jin')]];
  const panel = res => side(`<h2>The seating plan<small>좌석표</small></h2><ol>${rules.map((r, i) => `<li class="${res ? res[i] ? 'ok' : 'no' : ''}">${r[0]}</li>`).join('')}</ol><p>One seat in the second row is reserved. It isn't empty. It has flowers in it.</p>`);
  panel(); openOv(`<h2>Seat everyone by cheerfulness</h2><div class="plan"></div><div class="pool"></div><p class="cap">Choose a person, then a seat. The rules are ${innerWidth < 960 && innerHeight > 580 ? 'below' : 'on the right'}.</p><button class="go">Check the plan</button>`);
  const face1 = w => `<svg viewBox="${w === 'flowers' ? '-46 -140 92 92' : Bust[w]}" aria-hidden="true">${w === 'flowers' ? flowers(1) : Who[w]()}</svg>`;
  const paint = () => {
    ov.querySelector('.plan').innerHTML = ['B', 'F'].map(r => `<div><span>${r === 'B' ? 'Second row (also the front)' : 'Front row'}</span>${[0, 1, 2, 3].map(c => { const w = at[r + c]; return `<button class="seat ${w ? 'full' : ''} ${w && w === sel ? 'sel' : ''}" data-s="${r + c}" aria-label="${r === 'B' ? 'Second' : 'Front'} row seat ${c + 1}${w ? ', ' + (ppl[w] || 'reserved') : ', free'}">${w ? face1(w) + `<b>${ppl[w] || 'Reserved'}</b>` : ''}</button>`; }).join('')}</div>`).join('');
    const free = Object.keys(ppl).filter(w => !where(w)); ov.querySelector('.pool').innerHTML = free.length ? free.map(w => `<button class="tok ${sel === w ? 'sel' : ''}" data-w="${w}">${face1(w)}<b>${ppl[w]}</b></button>`).join('') : '<span>Everyone has a seat. How cheerful!</span>';
    ov.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { sel = sel === b.dataset.w ? null : b.dataset.w; Snd.fx('pop'); paint(); });
    ov.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const s = b.dataset.s, w = at[s];
      if (w === 'flowers') { Snd.fx('nabi'); return cap(['That seat is reserved. Nabi is sitting in it, but she isn\'t on the list, so she isn\'t.', 'It is reserved for flowers. It is not anybody\'s seat, and never was.'][tries++ % 2]); }
      if (!sel) { if (w) { sel = w; paint(); } return; } const from = where(sel); at[s] = sel; if (from) at[from] = w || null; if (from === s) at[s] = sel; sel = null; Snd.fx('pop'); paint(); });
  };
  paint();
  await new Promise(r => ov.querySelector('.go').onclick = () => {
    if (Object.keys(ppl).some(w => !where(w))) { Snd.fx('click'); return cap('Somebody is still standing. Standing is for after the applause.'); }
    const res = rules.map(x => x[1]()); panel(res); if (res.every(Boolean)) return r();
    Snd.fx('click'); cap(`${res.filter(x => !x).length === 1 ? 'One rule is' : res.filter(x => !x).length + ' rules are'} unhappy. The rules can't be moved, so please move a person.`); });
  Snd.fx('ok'); const rank = ['F0', 'F1', 'F2', 'F3', 'B0', 'B1', 'B2', 'B3'];
  side(`<h2>Cheerfulness, in order<small>명랑 순위</small></h2><ol class="rank">${rank.map(k => `<li>${ppl[at[k]] || '(flowers)'}</li>`).join('')}</ol>`);
  ov.querySelector('.pool').innerHTML = ''; const go = ov.querySelector('.go'); go.textContent = 'How fair'; cap('Perfect! Everyone is seated by cheerfulness, and cheerfulness is decided by where you sit.'); await press(go); closeOv();
}

// ---- 5. the dress rehearsal ----
const CUES = [['raise', 'Raise your lantern'], ['smile', 'Smile'], ['gasp', 'Gasp'], ['laugh', 'Laugh']];
const CALL = { raise: 'Lanterns up!', smile: 'Smile!', gasp: 'Gasp with wonder!', laugh: 'Laugh!' };
async function dressTask() {
  const pose = { raise: { up: 1 }, smile: { mood: { c: 9, k: 7, e: 1 } }, gasp: { mood: { c: 0, k: 2, e: 0 }, up: 1 }, laugh: { mood: { c: 10, k: 9, e: 9 }, bob: 1 } };
  const draw = k => ov.querySelector('.pic').innerHTML = `<svg viewBox="262 190 540 390" width="640">${stands({ lan: 1, ...(pose[k] || {}) })}</svg>`;
  const setup = h => { openOv(`<h2>${h}</h2><div class="pic"></div><p class="cap call"></p><div class="timer"><i></i></div><div class="row">${CUES.map(([k, t]) => `<button data-k="${k}">${t}</button>`).join('')}</div>`); draw(); };
  const call = t => { cap(t); Snd.fx('spk'); };
  // waits for a press, or for time to run out
  const listen = ms => new Promise(r => { const bar = ov.querySelector('.timer i'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = `t ${ms}ms linear both`; const tm = setTimeout(() => { off(); r(null); }, ms); const bs = [...ov.querySelectorAll('[data-k]')], off = () => { clearTimeout(tm); bs.forEach(b => b.onclick = null); bar.style.animation = 'none'; }; bs.forEach(b => b.onclick = () => { off(); r(b.dataset.k); }); });
  const verdict = async (h, t, b) => { setup(h); ov.querySelector('.row').remove(); ov.querySelector('.timer').remove(); cap(t); ov.insertAdjacentHTML('beforeend', `<button>${b}</button>`); await press(ov.lastElementChild); };
  const wrong = { raise: 'That was a lantern. It is up too soon, and can see the mistake.', smile: 'That was a smile. We have not got to smiling.', gasp: 'That was a gasp. What did you see? There is nothing to see.', laugh: 'That was a laugh. At what?' };
  // take one: do as you are told
  setup('Take one'); call('Do each thing as soon as you hear it.'); await wait(2600);
  for (const k of ['raise', 'smile', 'gasp', 'smile', 'laugh', 'raise']) for (;;) { call(CALL[k]); const a = await listen(5000); if (a === k) { draw(k); Snd.fx('pop'); await wait(950); draw(); break; } Snd.fx('click'); cap(a ? wrong[a] : 'Your joy was late. Please be glad sooner.'); await wait(2200); }
  await verdict('Take one', '"Too joyful," says the loudspeaker. "It looked like joy. Again, please, and let it come from the script."', 'Take two');
  // take two: only what is spontaneous
  setup('Take two'); call('This time, only do what you are told to do spontaneously. If you are not told it is spontaneous, do nothing.'); await wait(5200);
  for (const [k, sp] of [['smile', 1], ['laugh', 0], ['gasp', 1], ['raise', 1], ['smile', 0], ['gasp', 0], ['laugh', 1], ['raise', 0], ['smile', 1]]) for (;;) { call(sp ? 'Spontaneously, ' + CALL[k][0].toLowerCase() + CALL[k].slice(1) : CALL[k]); const a = await listen(sp ? 5000 : 3000);
    if (sp ? a === k : !a) { if (sp) draw(k); else cap('Nobody moved. Beautiful.'); Snd.fx('pop'); await wait(1000); draw(); break; } Snd.fx('click'); cap(!sp ? 'You did that because you were told to! It has to be spontaneous. Wait for the word.' : a ? wrong[a] : 'That was the spontaneous one! You missed your chance to have it.'); await wait(2700); }
  await verdict('Take two', '"Much better. Nobody could tell what anyone was feeling. Once more, without any cues. The camera mustn\'t think you were told."', 'Take three');
  // take three: from memory
  const seq = ['gasp', 'raise', 'smile', 'laugh', 'smile']; let ok = false;
  while (!ok) {
    setup('Take three'); ov.querySelector('.row').style.visibility = 'hidden'; ov.querySelector('.timer').style.visibility = 'hidden'; Snd.fx('spk'); cap('Tomorrow you will be surprised by, in this order:'); await wait(2200);
    for (const k of seq) { draw(k); cap(CUES.find(c => c[0] === k)[1] + '.'); Snd.fx('pop'); await wait(1250); draw(); await wait(250); }
    ov.querySelector('.row').style.visibility = ''; cap('Now! Be surprised.'); ok = true;
    for (const [i, k] of seq.entries()) { const a = await new Promise(r => ov.querySelectorAll('[data-k]').forEach(b => b.onclick = () => r(b.dataset.k))); draw(a); if (a !== k) { ok = false; Snd.fx('click'); cap('That was a different surprise. Please forget everything, and be surprised again.'); await wait(3000); break; } Snd.fx('pop'); cap(['Oh!', 'Oh, look!', 'How unexpected!', 'Ha ha ha!', 'What a surprise it all was.'][i]); }
  }
  await wait(1300); Snd.fx('ok'); await verdict('Take three', '"Perfect. It will never be as good as that again, so please do it exactly the same tomorrow."', 'Lower your lantern'); closeOv();
}

// ---- 6. spontaneous remarks ----
async function strikeTask(who, text, bad, min, hints) {
  const words = text.split(' '), cut = new Set(), bare = w => w.toLowerCase().replace(/[^a-z']/g, ''); let tries = 0;
  openOv(`<h2>Prepare a spontaneous remark</h2><p class="strike">${words.map((w, i) => `<button data-w="${i}" aria-pressed="false">${w}</button>`).join(' ')}</p><p class="cap">Strike out words until the remark is cheerful. You can't add any. Nobody is putting words in anyone's mouth.</p><p class="out"></p><button class="go">Read it out</button>`);
  const left = () => words.filter((_, i) => !cut.has(i)), read = () => { let s = left().join(' ').replace(/[.,]+$/, ''); return s ? s[0].toUpperCase() + s.slice(1) + '.' : '(silence)'; };
  const paint = () => ov.querySelector('.out').textContent = read(); paint();
  ov.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const i = +b.dataset.w; cut.has(i) ? cut.delete(i) : cut.add(i); b.classList.toggle('cut', cut.has(i)); b.setAttribute('aria-pressed', cut.has(i)); Snd.fx(cut.has(i) ? 'peel' : 'pop'); paint(); });
  await new Promise(r => ov.querySelector('.go').onclick = () => { const k = left().map(bare), b = k.find(w => bad[w]); if (!b && k.length >= min) return r(); Snd.fx('click'); tries++;
    cap(b ? bad[b] : 'That is too short to be spontaneous. Put a word or two back.'); });
  const out = read(); Snd.fx('ok'); ov.querySelectorAll('[data-w]').forEach(b => b.disabled = true); ov.querySelector('.out').textContent = `"${out}"`; cap(hints); const g = ov.querySelector('.go'); g.textContent = 'Approved'; await press(g); closeOv(); return out;
}

// ---- the camera looks at you ----
async function holdSmile() {
  openOv(`<h2>The camera is looking at you</h2><div class="pic"><svg viewBox="0 0 400 230" width="560">${R(0, 0, 400, 230, '#34373f', 10) + realcam(230, 260, 1.25)}</svg></div><p class="cap">Hold your smile until the red light looks at somebody else.</p><button class="hold"><i></i>Hold your smile</button>`);
  const lines = ['It has noticed you.', 'It is still noticing you.', 'It would like to know what you are smiling about.', 'Do not blink. Or blink cheerfully.', 'Almost. Your face is doing very well without you.']; const b = ov.querySelector('.hold'); let k = 0, tm = null;
  b.addEventListener('pointerdown', () => { clearInterval(tm); k = 0; tm = setInterval(() => cap(lines[Math.min(4, k++)]), 1700); }); b.addEventListener('keydown', e => { if (!e.repeat) { clearInterval(tm); k = 0; tm = setInterval(() => cap(lines[Math.min(4, k++)]), 1700); } });
  await hold(b, 9000, () => { clearInterval(tm); Snd.fx('click'); cap('You stopped. It saw you stop. Smile again, as if you had been smiling all along.'); }); clearInterval(tm); Snd.fx('ok'); closeOv();
}

// ---- the form ----
const sheet = (i, name, q, body) => `<div class="sheet"><div class="hd"><span>Residents of Building 14</span><span>Page ${i} of 5</span></div><h2>${name}</h2><p>${q}</p>${body}</div>`;
async function formLight(form, say) {
  const pages = [['gran', 'Sun-hee, 302', 'Yes, she\'s cheerful. Put that. She\'s right behind you.'], ['jin', 'Comrade Jin, bakery', 'Jin has nodded. It may have been at a bun.'], ['ohs', 'The Oh family, 101', 'They have always been cheerful. They said so just now, both at once.'], ['ri', 'Ri, Leader of Building 14', 'Leader Ri is looking at the sky, where there is nothing to look at.']];
  const opts = [['Cheerful', 'Very cheerful', 'Extremely cheerful'], ['Cheerful', 'Cheerful, with flour', 'Extremely cheerful'], ['Cheerful', 'Always cheerful', 'Extremely cheerful'], ['Cheerful', 'Very cheerful', 'Extremely cheerful']];
  for (const [i, [k, name, note]] of pages.entries()) {
    openOv(sheet(i + 1, name, 'This person is (choose one):', `<div class="opts">${opts[i].map((o, j) => `<button data-i="${j}">${o}</button>`).join('')}</div>`) + `<p class="cap">${note}</p>`);
    form[k + '0'] = opts[i][await new Promise(r => ov.querySelectorAll('[data-i]').forEach(b => b.onclick = () => r(+b.dataset.i)))]; form[k] = 'cheerful'; Snd.fx('ok');
  }
  openOv(sheet(5, 'Min-ho, 502', 'It is known that this person said something at school. Write down what was said.', `<div class="opts"><button data-i="0">He said he was cheerful</button><button data-i="1">He said he was very cheerful</button><button data-i="2">He said he was extr</button></div>`) + '<p class="cap">There is a wrong answer to this one.</p>');
}
async function formDark(form) {
  const say = (i, name, q, now, opts, c) => { openOv(sheet(i, name, q, `<p class="pencil">${now}</p><div class="opts">${opts.map((o, j) => `<button data-i="${j}">${o}</button>`).join('')}</div>`) + `<p class="cap">${c}</p>`); return new Promise(r => ov.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { Snd.fx('peel'); r(+b.dataset.i); })); };
  const V = ['cheerful', 'true', 'blank'], q = 'This person is:';
  form.gran = V[await say(1, 'Sun-hee, 302', q, form.gran0 || 'Cheerful', ['Leave it', 'Write: She misses somebody', 'Rub it out'], 'The paper is only paper now. There is enough light from the hill to see your own hand.')];
  form.jin = V[await say(2, 'Comrade Jin, bakery', q, form.jin0 || 'Cheerful', ['Leave it', 'Write: Counts wrong on purpose, so there\'s enough', 'Rub it out'], 'It\'s pencil. It comes off.')];
  form.ohs = V[await say(3, 'The Oh family, 101', q, form.ohs0 || 'Cheerful', ['Leave it', 'Write: They have lived here since a Tuesday', 'Rub it out'], '')];
  form.ri = V[await say(4, 'Ri, Leader of Building 14', q, form.ri0 || 'Cheerful', ['Leave it', 'Write: Is frightened', 'Rub it out'], 'Leader Ri isn\'t looking.')];
  const M = [['Write: He is cheerful', 'He is cheerful.', 'cheerful'], ['Write down what he said', 'You write it down, just as he said it. It is one sentence long.', 'told'], ['Write nothing', '', 'blank'], ['Write: It was me. I said it.', 'It was me. I said it.', 'mine']];
  for (;;) {
    const c = await say(5, 'Min-ho, 502', 'It is known that this person said something at school. Write down what was said.', '', M.map(m => m[0]), 'There is nothing in this box yet.');
    const d = await say(5, 'Min-ho, 502', 'Write down what was said.', M[c][1] || '&nbsp;', ['Leave it like that', 'Rub it out'], c === 2 ? 'It is an empty box.' : 'It\'s still pencil.');
    if (!d) { form.min = M[c][2]; break; }
  }
  closeOv();
}
