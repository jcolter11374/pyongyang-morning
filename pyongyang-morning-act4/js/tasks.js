// The hands-on tasks. Each resolves when it is finished.
const $ = q => document.querySelector(q);
const wait = ms => new Promise(r => setTimeout(r, ms));
const ov = $('#ov');
function openOv(html) { $('#note').textContent = ''; ov.innerHTML = html; ov.hidden = false; }
function closeOv() { ov.hidden = true; ov.innerHTML = ''; }
const press = b => new Promise(r => b.addEventListener('click', r, { once: true }));
const cap = t => { const c = ov.querySelector('.cap'); if (c) c.textContent = t; };
const pic = s => { const p = ov.querySelector('.pic'); if (p) p.innerHTML = s; };
const next = async (t = 'Next') => { const b = document.createElement('button'); b.textContent = t; ov.append(b); b.focus({ preventScroll: true }); await press(b); b.remove(); Snd.fx('pop'); };
const view = (w, h, s) => `<svg viewBox="0 0 ${w} ${h}" width="${w}">${s}</svg>`;
const frameOv = (h, c, rest = '') => openOv(`<h2>${h}</h2><div class="pic"></div><p class="cap">${c}</p>${rest}`);
// svg pieces that act as buttons
function tappable(sel, fn) { ov.querySelectorAll(sel).forEach(e => { e.setAttribute('tabindex', 0); e.setAttribute('role', 'button'); e.style.cursor = 'pointer'; e.onclick = () => fn(e); e.onkeydown = k => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); fn(e); } }; }); }
// report press and release on a button, from pointer or keyboard
function held(btn, down, up) {
  let on = false; const d = e => { if (e.type === 'keydown' && (e.repeat || !/^( |Enter)$/.test(e.key))) return; if (e.type === 'keydown') e.preventDefault(); if (!on) { on = true; down(); } }, u = () => { if (on) { on = false; up(); } };
  btn.addEventListener('pointerdown', d); btn.addEventListener('keydown', d); btn.addEventListener('keyup', u); btn.addEventListener('blur', u); btn.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('pointerup', u); addEventListener('pointercancel', u);
  return () => { removeEventListener('pointerup', u); removeEventListener('pointercancel', u); };
}

const giftBox = (s = 1) => `<g transform="scale(${s})">` + R(-70, -34, 140, 34, '#d9322e', 4) + R(18, -34, 52, 34, '#b32523', 4) + P('M-10-34h20v34h-20z', '#f1c95d') + P('M0-34q-34-34-44-10 4 14 44 10zM0-34q34-34 44-10-4 14-44 10z', '#f1c95d') + C(0, -36, 7, '#dba83c') + '</g>';

async function climbTask() {
  frameOv('Keep the gift level', 'There are 214 steps. Please do not count them.', '<div class="row"><button class="hold" id="lt">Lean left</button><button class="hold" id="rt">Lean right</button></div>');
  let tilt = 0, vel = 0, prog = 0, leg = 0, push = 0, t0 = performance.now(), gust = .5, ng = 0, live = true, stop = false;
  const offs = [['#lt', -1], ['#rt', 1]].map(([q, d]) => held(ov.querySelector(q), () => push = d, () => push = 0));
  const kd = e => { if (e.key === 'ArrowLeft') push = -1; if (e.key === 'ArrowRight') push = 1; }, ku = e => { if (/^Arrow(Left|Right)$/.test(e.key)) push = 0; };
  addEventListener('keydown', kd); addEventListener('keyup', ku);
  const draw = () => {
    const h = prog * 60;
    pic(view(700, 340, `<rect width="700" height="340" rx="14" fill="${['#a9c3cf', '#9db4c2', '#93a4b2'][Math.min(leg, 2)]}"/>` + P(`M0 340V${250 + leg * 26}q180-50 700 ${-10}V340z`, '#8c9a96') + [...Array(12)].map((_, i) => { const k = 1 - leg * .28; return R(10 + i * 40 * k, 340 - (90 - i * 23 % 40) * k, 30 * k, 90 * k, ['#b9a6a8', '#a9b5b0', '#bdb09d'][i % 3]); }).join('')
      + [...Array(9)].map((_, i) => { const y = 330 - i * 34 + h % 34; return P(`M${430 - i * 4 - 170} ${y}h340l-6 22h-328z`, i % 2 ? '#cfc4b8' : '#bfb3a6'); }).join('')
      + G(430, 318, Who.bora()) + `<g transform="translate(430 236) rotate(${tilt})"><g class="lvl">${giftBox()}</g>${L('M-100 12h200', '#fff', 3, 'stroke-dasharray="6 8" opacity=".7"')}</g>`
      + R(40, 22, 200, 18, '#fff8f4', 9) + R(40, 22, Math.max(18, 200 * (leg + prog) / 3), 18, '#d9322e', 9) + T(140, 60, 16, `${Math.min(214, Math.round((leg + prog) / 3 * 214))} steps, uncounted`, '#3a2430')));
    ov.dataset.tilt = tilt.toFixed(1);
  };
  const landings = [['A landing. You can see Building 14 from here. It is the one with the lights off, to let the others be seen.', 'Keep climbing'], ['Another landing, with a bench on it. The bench is reserved. It faces the wall, so that nobody has to look at the city.', 'Keep climbing'], ['The top! You are not tired. A sign says so.', 'Straighten your scarf']];
  draw();
  await new Promise(res => {
    const step = async now => {
      if (stop) return; const dt = Math.min(.05, (now - t0) / 1000); t0 = now;
      if (live) {
        ng -= dt; if (ng < 0) { ng = 1.1 + Math.random() * 1.5; gust = (Math.random() < .5 ? -1 : 1) * (12 + leg * 7 + Math.random() * 10); }
        vel += (gust + tilt * .9 + push * 62) * dt; vel *= 1 - 1.5 * dt; tilt += vel * dt;
        if (Math.abs(tilt) < 11) { prog += dt / 13; cap(Math.abs(tilt) < 4 ? 'Beautifully level.' : 'Level enough to be photographed.'); } else cap('Stop and straighten it! The gift may only go up while it is level.');
        if (Math.abs(tilt) > 32) { tilt = 0; vel = 0; prog = Math.max(0, prog - .15); Snd.fx('click'); cap('It nearly fell! It did not, though, so there is nothing to write down.'); live = false; draw(); await wait(1700); live = true; t0 = performance.now(); ng = .6; gust = 0; }
        if (prog >= 1) { live = false; tilt = 0; vel = 0; push = 0; Snd.fx('ok'); const l = landings[leg]; prog = 1; draw(); cap(l[0]); ov.querySelector('.row').style.visibility = 'hidden'; await next(l[1]); leg++; prog = 0; if (leg === 3) { stop = true; return res(); } ov.querySelector('.row').style.visibility = ''; t0 = performance.now(); live = true; }
        draw();
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  offs.forEach(f => f()); removeEventListener('keydown', kd); removeEventListener('keyup', ku); closeOv();
}

const scaleView = (kg, box) => view(420, 330, R(60, 296, 300, 22, '#55606b', 6) + R(280, 90, 16, 208, '#77828e') + C(288, 84, 70, '#fffaf0', 'stroke="#77828e" stroke-width="12"') + [...Array(12)].map((_, i) => `<path d="M288 26v10" stroke="#3a2430" stroke-width="3" transform="rotate(${i * 30} 288 84)"/>`).join('') + `<g transform="rotate(${kg * 4.4 - 60} 288 84)" class="ndlk">${L('M288 84V38', '#d9322e', 5)}</g>` + C(288, 84, 6, '#3a2430') + T(288, 120, 22, kg.toFixed(1), '#3a2430') + G(150, 298, Who.bora()) + (box ? G(150, 226, giftBox(.8)) : ''));
async function weighTask(kg, line, btn) { frameOv('Please be weighed', 'Stand still. The needle is thinking about you.'); pic(scaleView(0, 1)); for (const k of [kg + 2, kg - 1, kg + .6, kg]) { await wait(480); Snd.fx('click'); pic(scaleView(k, 1)); } await wait(300); Snd.fx('ok'); cap(line); await next(btn); closeOv(); }

const PATCH = [
  ['#a2566a', 'Purple, quilted. It is the lining of Grandma\'s good jacket. She told you the jacket had been getting too warm.'],
  ['#2f7f7c', 'Teal. It is the inside of Leader Ri\'s sleeve, where a sleeve can be shorter without anyone writing it down.'],
  ['#f4efe6', 'White cotton, from the baker. It still has flour in the seam.'],
  ['#35507e', 'Navy blue. It is the hem of your own school skirt. You thought it had shrunk.'],
  ['#c99a3a', 'Mustard yellow. It is the patch off Min-ho\'s jacket, so now there is a hole where the patch was.'],
  ['#d98ab0', 'Flowers, from the family who have always lived in 101. It still has the crease from the shop.'],
  ['#75805e', 'Olive green, with a breast pocket sewn shut. Nobody in Building 14 wears olive green.'],
  ['#8d7a6b', 'Brown wool, cut out of the middle of somebody\'s blanket, where it is thickest.'],
  ['#d9322e', 'Red. It is the end of the courtyard banner. It says "we".']
];
async function quiltTask() {
  frameOv('Open the gift', 'Nobody has told you what is in it.'); pic(view(420, 260, R(20, 200, 380, 20, '#9c5238', 6) + G(210, 200, giftBox(2)))); await next('Untie the red cloth'); Snd.fx('peel');
  const seen = new Set();
  frameOv('A quilt! Enter each square in the House Book', 'Touch each square, so that it can be written down.');
  const draw = () => {
    pic(view(640, 300, PATCH.map(([c], i) => `<g class="sq" data-i="${i}" aria-label="Square ${i + 1}">` + R(16 + i % 3 * 92, 12 + (i / 3 | 0) * 92, 90, 90, c, 3) + R(22 + i % 3 * 92, 18 + (i / 3 | 0) * 92, 78, 78, 'none', 2, 'stroke="#fff" stroke-width="2" stroke-dasharray="5 5" opacity=".7"')
      + (i === 6 ? R(44 + 0 * 92, 218, 34, 30, '#69734f', 2) + L('M44 224h34', '#fff', 2, 'stroke-dasharray="3 3"') : '') + (i === 8 ? T(245, 255, 30, '우리', '#fff') : '') + (i === 5 ? [0, 1, 2, 3].map(k => C(222 + k % 2 * 44, 124 + (k / 2 | 0) * 44, 8, '#fff', 'opacity=".7"')).join('') : '') + (seen.has(i) ? T(92 + i % 3 * 92, 30 + (i / 3 | 0) * 92, 18, '✓', '#fff') : '') + '</g>').join('')
      + R(330, 8, 296, 284, '#fffaf0', 4) + R(330, 8, 296, 34, '#a63b41', 4) + T(478, 32, 18, 'The House Book', '#f3d9a0') + [...seen].map((i, n) => T(478, 66 + n * 25, 16, i === 6 ? 'Cloth, green. Belonging to: cloth.' : 'Cloth. One.', '#3a2430')).join('')));
    tappable('.sq', e => { const i = +e.dataset.i; Snd.fx('pop'); if (!seen.has(i)) seen.add(i); draw(); cap(PATCH[i][1]); if (seen.size === 9 && !done) { done = true; fin(); } });
  };
  let done = false, fin; const p = new Promise(r => fin = r); draw(); await p; await next('Close the book');
  frameOv('Put it with the others', 'The quilt cupboard holds four hundred and twelve quilts. Now it holds four hundred and thirteen. None of them has ever been cold.');
  pic(view(560, 280, R(0, 0, 560, 280, '#5d3522', 8) + [...Array(60)].map((_, i) => R(8 + i % 5 * 110, 252 - (i / 5 | 0) * 22, 106, 20, ['#c27a8a', '#7fa7a0', '#d9b05e', '#7d88b5', '#cf7a5a', '#8fae7c'][(i * 7) % 6], 9) + L(`M${20 + i % 5 * 110} ${262 - (i / 5 | 0) * 22}h82`, '#fff', 1.5, 'stroke-dasharray="4 5" opacity=".5"')).join('') + [...Array(5)].map((_, i) => R(228 + i * 21, 5, 21, 20, PATCH[i][0])).join(''))); Snd.fx('ok'); await next('Shut the cupboard'); closeOv();
}

const certView = (what, from) => view(380, 220, R(6, 6, 368, 208, '#fffaf0', 6, 'stroke="#dba83c" stroke-width="8"') + T(190, 52, 28, '감사장', '#d9322e') + T(190, 90, 17, `With gratitude for your ${what},`, '#3a2430') + T(190, 116, 17, 'which was enjoyed by a Special Guest.', '#3a2430') + T(190, 170, 15, from, '#7a6a62'));
const seal = '<g class="land"><g class="pl"><g transform="translate(300 160) rotate(-14)">' + C(0, 0, 34, 'none', 'stroke="#d9322e" stroke-width="5"') + T(0, 8, 21, '감사', '#d9322e') + '</g></g></g>';
const DELIV = [
  ['Building 9', 'barley', 'A sack of barley, from Building 9.', () => sack(0, 40), 0, 'It goes in front of the other barley. The barley at the back is from before you were born, and has never been any trouble.'],
  ['Building 14', 'persimmon', 'A persimmon, from the courtyard of Building 14. There was one this year.', () => persim(0, 0, 3), 1, 'It has its own cushion. There are three hundred cushions, and every one of them is sat on.'],
  ['Building 3', 'ice skates', 'A pair of ice skates, child\'s size, from Building 3. They have been polished.', () => L('M-60 30h50M10 30h50', '#aab6bf', 6) + P('M-58 20v-50h24v24l24 8v18zM12 20v-50h24v24l24 8v18z', '#5b3b44'), 3, 'They go next to the other skates. The pond is not used for skating, because of the carp.'],
  ['Building 31', 'barley', 'A sack of barley, from Building 31. It is mostly sack.', () => `<g transform="scale(1 .5)">${sack(0, 70, '#d6c199')}</g>`, 0, 'It leans on the full ones very nicely.'],
  ['Building 14, the bakery', 'buns', 'BUNS', () => R(-84, -44, 168, 98, '#f4efe6', 6, 'stroke="#d9322e" stroke-width="5"') + [0, 1, 2, 3, 4].map(i => bun(-52 + i % 3 * 52, 2 + (i / 3 | 0) * 42, 1.05)).join('') + E(52, 38, 18, 7, 'none', 'stroke="#c9a88a" stroke-width="2" stroke-dasharray="4 4"') + P('M-73 42q-2-18 14-22v24z', '#5d4030', 'opacity=".6"'), 2, 'They go in front of the buns that came before them, which are moved along one, towards the carp.'],
  ['Building 22', 'song', 'A song, from Building 22. It has been written down so that it can be kept.', () => R(-46, -56, 92, 110, '#fffaf0', 3) + [0, 1, 2, 3].map(i => L(`M-34 ${-36 + i * 24}h68`, '#3a2430', 1.5) + C(-20 + i * 13, -40 + i * 24, 5, '#3a2430')).join(''), 3, 'It is shelved under S. Nobody has sung it, so it is as good as new.'],
  ['Building 17', 'apology', 'An apology, from Building 17. They had no barley.', () => `<g transform="rotate(-5)">${R(-50, -34, 100, 68, '#f4efe6', 3)}${[0, 1, 2].map(i => L(`M-38 ${-16 + i * 16}h${76 - i * 18}`, '#6d6377', 3)).join('')}</g>`, 3, 'There is a drawer for these. It is the only one that sticks.'],
  ['Building 14, Flat 302', 'barley', 'Three cups of barley, from Building 14, Flat 302. You know the jar it came out of.', () => `<g transform="scale(.8)">${sack(0, 50, '#e2d2ad')}</g>`, 0, 'You put it down in front of the other sacks. Then there is another sack in front of it.']
];
async function sortTask(chat) {
  const rooms = ['The Barley Room', 'The Fruit Room', 'The Bun Room', 'Everything Else We Are Grateful For'], wrong = ['The barley is already leaning on the door from the inside.', 'The fruit has cushions. This would be sat next to fruit.', 'The buns are being admired just now, and mustn\'t be startled.', 'There is a proper room for that. This is for things that have no proper room.'];
  for (let n = 0; n < DELIV.length; n++) {
    const [from, what, text, art, home, line] = DELIV[n]; const isBuns = what === 'buns';
    frameOv(`Where does it live? (${n + 1} of ${DELIV.length})`, isBuns ? 'A ribboned box of buns, from the bakery in Building 14. It has waited two days at the gate, being admired. One bun is burnt on one side. The card says six.' : text, `<div class="row two">${rooms.map((r, i) => `<button data-r="${i}">${r}</button>`).join('')}</div>`);
    pic(view(420, 200, R(60, 160, 300, 16, '#9c5238', 6) + `<g transform="translate(210 160) scale(1.35) translate(0 -56)">${art()}</g>` + R(270, 14, 140, 34, '#fffaf0', 4, 'stroke="#d9322e" stroke-width="3"') + T(340, 36, 13.5, from.replace('Building 14, ', '14, '), '#3a2430')));
    if (isBuns) await chat('buns');
    await new Promise(r => ov.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { if (+b.dataset.r === home) { Snd.fx('ok'); r(); } else { Snd.fx('click'); cap(wrong[b.dataset.r]); } }));
    ov.querySelector('.row').remove(); cap(line); await next('Take a certificate from the pile');
    ov.querySelector('h2').textContent = 'Stamp the certificate'; pic(certView(what, `To ${from}`)); cap('The pile was printed a long time ago. There is a gap for the word.'); if (what === 'apology') await chat('apology');
    if (n === 7) cap('There is one of these at home. You used to wonder who stamped it.');
    await next('Stamp it'); Snd.fx('knock'); pic(certView(what, `To ${from}`).replace('</svg>', seal + '</svg>')); await wait(850);
  }
  frameOv('One certificate left over', 'This one is for the quilt. The Guest enjoys it this evening, so it may as well be done now.'); pic(certView('quilt', 'To Bora, Building 14')); await next('Stamp your own'); Snd.fx('knock'); pic(certView('quilt', 'To Bora, Building 14').replace('</svg>', seal + '</svg>')); cap('Stamped! Housekeeper Jang will present it to you later, as a surprise.'); await next('Look forward to it'); closeOv();
}

async function bathTask() {
  const taps = [['Building 14', 6, 2, 'Building 14 coughs twice, and runs. It hasn\'t done that in your courtyard since the summer.'], ['Building 9', 12, 2, 'Building 9 comes out cloudy, then clear. Somebody\'s bucket has just stopped filling.'], ['The School', 46, 2, 'The School is lukewarm. It has come through the radiators, and brought the warmth along.'], ['The Clinic', 68, 4, 'The Clinic is the hottest. They have to boil theirs.']], used = [0, 0, 0, 0]; let vol = 0, heat = 0;
  frameOv('Draw the bath: 40 degrees, up to the gold line', 'Four taps. Each one says where it comes from, so that it can be thanked.', `<div class="row two">${taps.map((t, i) => `<button data-t="${i}">${t[0]}</button>`).join('')}</div>`);
  const draw = () => { const v = vol / 10, T0 = vol ? heat / vol : 0; pic(view(600, 240, P('M90 60h420q-4 150-70 156H160Q94 210 90 60z', '#fffaf0', 'stroke="#e8dfd0" stroke-width="8"') + `<clipPath id="tb"><path d="M94 60h412q-4 146-68 152H162Q98 206 94 60z"/></clipPath><g clip-path="url(#tb)">${R(90, 212 - v * 128, 420, 140, T0 > 30 ? '#7cc4d6' : '#8fb4d6') + E(300, 212 - v * 128, 210, 8, '#b5e2ec')}</g>` + L('M104 84h392', '#d9a21f', 4, 'stroke-dasharray="10 7"') + (T0 > 30 ? steam(220, 180 - v * 110, 1.3) + steam(380, 180 - v * 110, 1.3) : '') + G(548, 110, R(-30, -34, 74, 60, '#f6efe3', 8, 'stroke="#8c6b50" stroke-width="3"') + T(7, 6, 25, vol ? T0.toFixed(1) + '°' : '–', '#3a2430')))); };
  draw();
  await new Promise(r => ov.querySelectorAll('[data-t]').forEach(b => b.onclick = async () => {
    const i = +b.dataset.t, t = taps[i]; if (b.disabled) return; used[i]++; vol++; heat += t[1]; Snd.fx('creak'); Snd.fx('splash'); draw(); cap(used[i] === 1 ? t[3] : used[i] < t[2] ? `${t[0]} is still running. It is being very generous.` : `${t[0]} has stopped. That was all of it.`);
    if (used[i] === t[2]) { b.disabled = true; b.textContent = t[0] + ' (all gone)'; } if (vol === 10) r();
  }));
  await wait(900); Snd.fx('ok'); ov.querySelector('.row').remove(); cap(`${(heat / vol).toFixed(1)} degrees, exactly to the line. The bath was made to the right size: it takes all of it.`); await next('Turn off the taps, though they are off'); closeOv();
}

async function carpTask() {
  const said = ['The large one is called Unity. It has had nine today.', 'That one is called Plenty.', 'That one is also called Unity.', 'Plenty is having a rest. Throw it at the resting one.', 'A bun bounces off Unity.', 'The carp are swimming lower in the water than carp usually do.', 'Unity ate it, and looked sorry.', 'One carp takes a bun, swims round with it, and gives it back.', 'Eight, nine. Groundsman Shin is counting them in.', 'Plenty has gone to the bottom to be alone.', 'Nobody has come up for the last one.'];
  let n = 0, spot = [300, 150], left = [];
  frameOv('Retire yesterday\'s buns', 'They have been admired for a whole day. Touch a carp to give it one.');
  const fish = (x, y, r, k) => `<g class="fish" transform="translate(${x} ${y}) rotate(${r})" aria-label="A carp">` + E(0, 4, 62, 28, '#0002') + P('M-60 0q50-46 108 0l28-20v40l-28-20q-56 46-108 0z', k ? '#f0762e' : '#f6efe3') + E(-6, -4, 22, 11, k ? '#fff' : '#f0762e') + C(-44, -4, 4, '#33222b') + C(-60, 2, 6, '#5b2b2b') + '</g>';
  const draw = () => { pic(view(640, 280, R(0, 0, 640, 280, '#5f97a8', 16) + [...Array(7)].map((_, i) => L(`M${40 + i * 88} ${40 + i * 71 % 200}q20-10 44 0`, '#fff', 3, 'opacity=".35"')).join('') + (n < 11 ? fish(spot[0], spot[1], (n * 47) % 50 - 25, n % 2) : '') + left.map(([x, y]) => bun(x, y, 1)).join('') + G(560, 262, [...Array(Math.max(0, 11 - n))].map((_, i) => bun(-i % 6 * 24, -(i / 6 | 0) * 20, .6)).join('')))); tappable('.fish', toss); };
  let fin; const p = new Promise(r => fin = r);
  const toss = () => { Snd.fx('splash'); cap(said[n]); n++; spot = [120 + (n * 173) % 380, 80 + (n * 97) % 130]; if (n === 11) { left = [[320, 150]]; draw(); fin(); } else draw(); };
  draw(); await p; await wait(600); await next('Watch it float'); closeOv();
}

async function pillowTask() {
  frameOv('Dent the pillow', 'Press down for as long as a very important head would.', '<button class="hold"><i></i>Hold, then let go</button>');
  const draw = d => pic(view(520, 230, R(20, 170, 480, 40, '#a63b41', 10) + P(`M70 120q0-60 60-60h${90 - d * 20}q40 ${d * 70} 80 0h${90 - d * 20}q60 0 60 60 0 56-60 56H130q-60 0-60-56z`, '#fffaf0', 'stroke="#ded3c2" stroke-width="5"') + R(100, 214, 320, 10, '#f3d9d2', 5) + R(100 + 320 * .58, 214, 320 * .17, 10, '#4fb286', 5) + R(98 + 320 * Math.min(1, d), 208, 6, 22, '#d9322e', 3))); draw(0);
  const b = ov.querySelector('.hold');
  await new Promise(res => { let t = 0, raf; const step = () => { const d = (performance.now() - t) / 3200; draw(Math.min(1, d)); raf = requestAnimationFrame(step); };
    const off = held(b, () => { t = performance.now(); step(); }, () => { cancelAnimationFrame(raf); const d = (performance.now() - t) / 3200; if (d > .56 && d < .77) { off(); draw(d); res(); return; } Snd.fx('click'); cap(d < .25 ? 'That was a cat.' : d < .57 ? 'That was a light sleeper. The Guest sleeps deeply, on the nation\'s behalf.' : d < 1 ? 'That is a heavy head. A head may be great, but not heavy.' : 'That was two people. Please plump it up at once.'); setTimeout(() => draw(0), 500); }); });
  Snd.fx('ok'); b.remove(); cap('Perfect! Somebody has had wonderful dreams here, about everybody.'); await next('Smooth everything except the dent'); closeOv();
}

async function slipperTask() {
  const A = [0, 0]; frameOv('Leave the slippers carelessly', 'At present they look as if somebody tidied them.', ['Left', 'Right'].map((t, i) => `<div class="row"><label for="sl${i}">${t}</label><input id="sl${i}" type="range" min="-60" max="60" step="1" value="0"></div>`).join('') + '<button id="ok">Leave them like that</button>');
  const draw = () => pic(view(480, 230, E(240, 130, 200, 84, '#9e2f35') + E(240, 130, 180, 70, 'none', 'stroke="#e6bd62" stroke-width="4"') + A.map((a, i) => `<g transform="translate(${195 + i * 90} 130) rotate(${a})">${E(0, 0, 32, 58, '#b5322f') + E(0, 18, 22, 32, '#6d1f22') + L('M-18-30q18 18 36 0', '#f1c95d', 5) + C(0, -34, 5, '#f1c95d')}</g>`).join(''))); draw();
  ov.querySelectorAll('input').forEach((n, i) => n.oninput = () => { A[i] = +n.value; draw(); });
  await new Promise(r => ov.querySelector('#ok').onclick = () => { const [a, b] = A, m = Math.max(Math.abs(a), Math.abs(b)); const bad = m < 5 ? 'Those have been tidied. Carelessness has to be put in.' : m > 34 ? 'That is a fall. If the Guest had fallen we would have been told to be sad.' : Math.abs(a - b) < 6 ? 'They match. Nobody matches by accident.' : ''; if (bad) { Snd.fx('click'); cap(bad); } else r(); });
  Snd.fx('ok'); ov.querySelectorAll('.row').forEach(e => e.remove()); ov.querySelector('#ok').remove(); cap('Somebody stepped out of those while thinking about the harvest.'); await next('Tiptoe away'); closeOv();
}

const LINES = ['and so on', '(continued overleaf)', 'the weather was mild'];
async function bookTask() {
  const page = u => view(600, 280, P('M10 30q150-40 290 0 140-40 290 0v230q-150-34-290 0-140-34-290 0z', '#fffaf0', 'stroke="#dba83c" stroke-width="5"') + L('M300 30v230', '#d3c6b2', 4) + [...Array(8)].map((_, i) => L(`M40 ${62 + i * 23}q110-20 ${230 - i * 37 % 60} 0`, '#e5dccb', 7)).join('') + (u === undefined ? [...Array(8)].map((_, i) => L(`M330 ${62 + i * 23}q110-20 ${230 - i * 29 % 60} 0`, '#e5dccb', 7)).join('') : LINES.map((t, i) => T(446, 90 + i * 62, 22, t, '#3a2430') + (u === i ? L(`M${446 - t.length * 5} ${100 + i * 62}q${t.length * 5}-6 ${t.length * 10} 0`, '#d9322e', 4) : '')).join('')));
  frameOv('Turn one page', 'A book about the Special Guest. The page has been turned every day for twenty-two years, and there are four hundred pages, so it has been read twenty times. The words have worn off.'); pic(page()); await next('Turn it'); Snd.fx('peel');
  frameOv('Underline something', 'On this page there are still a few words left. The Guest often underlines things.', `<div class="row">${LINES.map((t, i) => `<button data-u="${i}">${t}</button>`).join('')}</div>`); pic(page(-1));
  const u = await new Promise(r => ov.querySelectorAll('[data-u]').forEach(b => b.onclick = () => r(+b.dataset.u))); Snd.fx('ok'); ov.querySelector('.row').remove(); pic(page(u)); cap('You underlined it with the Guest\'s own pencil. It has never needed sharpening. Somebody sharpens it.'); await next('Leave the book open'); closeOv(); return u;
}

async function biteTask() {
  frameOv('Take one bite', 'You may not bite it. There is a small brass thing for that. Touch the fruit where the Guest would begin.'); let bite = 0, tries = 0;
  const draw = () => pic(view(520, 280, R(0, 0, 520, 280, '#7b3b2a', 14) + E(230, 220, 150, 34, '#e6bd62') + E(230, 206, 136, 30, '#a63b41') + `<g class="fr" aria-label="The persimmon">${C(230, 130, 90, '#f0862e') + E(196, 104, 22, 28, '#ffb066')}</g>` + (bite ? C(bite[0], bite[1], 27, '#ffd59a') + [-20, 0, 20].map(k => C(bite[0] + k, bite[1] + 20, 12, '#ffd59a')).join('') : '') + `<g class="st" aria-label="The stalk">${P('M160 72q70-46 140 0-70 34-140 0z', '#5f8a56') + R(226, 30, 9, 24, '#5f4a34', 3)}</g>` + `<g transform="translate(430 150) rotate(18)">${R(-10, -90, 20, 100, '#d9a21f', 8) + P('M-28 10h56l-6 40h-44z', '#eebb35') + [-16, 0, 16].map(k => R(k - 6, 46, 12, 13, '#fff6d8', 3)).join('')}</g>`));
  draw(); await new Promise(r => { tappable('.st', () => { Snd.fx('click'); cap('Nobody begins at the stalk. That would be a question.'); }); const f = ov.querySelector('.fr'); tappable('.fr', () => {}); f.onclick = e => { let x = 262, y = 140; if (e.clientX) { const q = f.ownerSVGElement.getBoundingClientRect(); x = (e.clientX - q.left) * 520 / q.width; y = (e.clientY - q.top) * 280 / q.height; } const d = Math.hypot(x - 230, y - 130); if (d > 58) { x = 230 + (x - 230) * 58 / d; y = 130 + (y - 130) * 58 / d; } bite = [x, Math.max(112, y)]; r(); }; f.onkeydown = k => { if (/^( |Enter)$/.test(k.key)) { k.preventDefault(); f.onclick({}); } }; });
  Snd.fx('peel'); draw(); cap('A perfect bite! The piece goes in an envelope, and the envelope goes in the fire. You are not to lick the brass thing.'); await next('Do not lick the brass thing'); closeOv();
}

async function layTask() {
  const P0 = [['Rice bowl', 'The rice goes on the left. It has the shorter journey.', [210, 170], () => P('M-40-16h80q-6 38-26 40h-28q-20-2-26-40z', '#fffaf0', 'stroke="#e6bd62" stroke-width="4"') + E(0, -16, 40, 10, '#fff')], ['Soup bowl', 'The soup goes on the right, so that it can be leaned over.', [330, 170], () => P('M-42-14h84q-8 38-28 40h-28q-20-2-28-40z', '#a63b41', 'stroke="#e6bd62" stroke-width="4"') + E(0, -14, 42, 11, '#5b2329')], ['Spoon', 'The spoon goes beside the soup.', [412, 160], () => E(0, -34, 13, 18, '#e6bd62') + R(-3, -22, 6, 74, '#c79a3b', 3)], ['Chopsticks', 'The chopsticks go outside the spoon. They are gold, and too heavy to eat with.', [462, 160], () => R(-9, -50, 6, 100, '#e6bd62', 3) + R(3, -50, 6, 100, '#c79a3b', 3)], ['Small cup', 'The small cup goes at the top, for toasts to other people.', [394, 64], () => cup(0, 14, 0)], ['Napkin', 'The napkin goes on the far left, folded like a swan. It has been unfolded and folded by hand every day.', [112, 170], () => P('M-34 26q0-34 30-34 24 0 18-30 18 4 10 26-6 34-58 38z', '#fff', 'stroke="#ded3c2" stroke-width="3"')], ['Name card', 'The name card goes in the middle. It is blank, because everyone knows.', [240, 58], () => P('M-46 20v-34h92v34z', '#fffaf0', 'stroke="#e6bd62" stroke-width="4"')]];
  let sel = 0, done = new Set(); const slip = ['That is where something else has always gone.', 'If it went there, everything else would have to be somewhere.', 'The table is shaking its head.']; let sl = 0;
  frameOv('Lay the table for one', 'Choose a piece, then touch the outline where it goes.', '<div class="row bits"></div>');
  let fin; const p = new Promise(r => fin = r);
  const draw = () => { pic(view(580, 260, R(0, 0, 580, 260, '#fffaf0', 12) + R(8, 8, 564, 244, 'none', 10, 'stroke="#e6bd62" stroke-width="5"') + P0.map((q, i) => `<g class="sl" data-i="${i}" transform="translate(${q[2][0]} ${q[2][1]})" aria-label="${done.has(i) ? q[0] : 'An outline on the table'}">` + R(-44, -56, 88, 112, '#0000') + (done.has(i) ? q[3]() : `<g opacity=".16" style="filter:brightness(0)">${q[3]()}</g>`) + '</g>').join('')));
    ov.querySelector('.bits').innerHTML = P0.map((q, i) => done.has(i) ? '' : `<button data-b="${i}" aria-pressed="${sel === i}" class="${sel === i ? 'on' : ''}">${q[0]}</button>`).join(''); ov.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { sel = +b.dataset.b; Snd.fx('pop'); draw(); });
    tappable('.sl', e => { const i = +e.dataset.i; if (done.has(i)) return; if (i !== sel) { Snd.fx('click'); cap(slip[sl++ % 3]); return; } done.add(i); Snd.fx('ok'); cap(P0[i][1]); sel = P0.findIndex((_, k) => !done.has(k)); draw(); if (done.size === 7) fin(); }); };
  draw(); await p; await next('Step back and admire it'); closeOv();
}

// The Guest is served. The only skill is waiting.
async function dinnerTask(chat) {
  const soup = k => E(300, 214, 60, 16, '#fff', 'stroke="#e6bd62" stroke-width="5"') + (k === 0 ? E(300, 206, 46, 11, '#b0703a') : k === 1 ? E(300, 206, 44, 12, '#fff') + P('M262 200q38-34 78 0-38 18-78 0z', '#c98a6a') : [-22, 4, 30].map(x => bun(296 + x, 212, .8)).join(''));
  const C0 = [['The soup', ['The Guest is looking at the soup.', 'The Guest is blowing on it.', 'The Guest is remembering a time without soup, and is glad for all of us.', 'The Guest has stopped blowing on it.', 'It has stopped steaming.']], ['The fish and rice', ['The Guest has not begun. That is good manners.', 'Housekeeper Jang tilts her head. She is listening to the chewing.', 'The Guest is leaving the bones, thoughtfully.', 'The fish is looking at you. Please don\'t look back.', 'It has stopped steaming.']], ['The buns', ['They are the ones from Building 14. The burnt side has been turned to the wall.', 'The Guest is choosing.', 'The Guest cannot choose, because they are all so good.', 'Somewhere downstairs a clock is being quiet.', 'They have stopped steaming.']]];
  for (let c = 0; c < 3; c++) {
    let ready = false, early = 0; frameOv(C0[c][0], 'Stand behind the chair. Clear the plate when the Guest has finished, and not before.', '<button id="clr">Clear the plate</button>');
    const draw = s => pic(view(600, 280, R(0, 0, 600, 280, '#6f9a86', 12) + G(300, 200, R(-62, -180, 124, 180, '#e6bd62', 24) + R(-48, -166, 96, 150, '#a63b41', 16)) + R(0, 196, 600, 84, '#fffaf0') + L('M0 262h600', '#e6bd62', 4) + soup(c) + [...Array(s)].map((_, i) => steam(276 + i * 16, 186, .9)).join('')));
    const b = ov.querySelector('#clr'); let fin; const p = new Promise(r => fin = r); b.onclick = () => { if (ready) return fin(); Snd.fx('click'); early++; cap(early === 1 ? 'The Guest had not finished! You put it back exactly where it was.' : 'Not yet. You can tell from the way nothing has changed.'); };
    for (let i = 0; i < 5; i++) { draw(4 - i); await wait(i ? 350 : 1200); cap(C0[c][1][i]); if (i < 4) await wait(3300); } ready = true; await p; Snd.fx('pop'); await chat('course' + c);
  }
  closeOv();
}

const LAMPS = [['The front steps', 'Building 3', 'The front steps are lit! So are the lions on either side of them.'], ['The ballroom', 'Building 9', 'The ballroom is lit! Nobody has ever trodden on anybody\'s foot in it.'], ['The east corridor', 'Building 17', 'The east corridor is lit! Building 17 went out quietly. They have had practice.'], ['The carp pond', 'Building 31', 'The pond is lit from underneath! The carp have shut their eyes.'], ['The room for hats', 'The School', 'The hats are lit! The School had one window on. Somebody was still marking.'], ['The wardrobe', 'The Clinic', 'The wardrobe is lit! The Clinic flickered for a moment, and then was polite about it.'], ['The chair', 'Building 14', 'The chair is lit.']];
async function lampTask(chat) {
  const on = new Set([-1]); let n = 0;
  frameOv('Light the house', 'Housekeeper Jang has done the first lever herself. She always does the first one.', '<div class="row two levers"></div>');
  const B = [['22', 24, 96], ['3', 74, 70], ['9', 124, 118], ['17', 174, 84], ['31', 224, 104], ['School', 274, 60], ['Clinic', 338, 76], ['14', 402, 126]];
  const draw = () => { pic(view(640, 250, R(0, 0, 640, 250, '#1c1a36', 12) + B.map(([t, x, h], i) => { const w = i === 5 || i === 6 ? 56 : 42, off = on.has(i - 1); return R(x, 226 - h, w, h, off ? '#15132a' : '#3a3560') + [...Array(Math.floor((h - 12) / 18) * 3)].map((_, k) => R(x + 6 + k % 3 * (w - 14) / 3, 234 - h + (k / 3 | 0) * 18, 7, 10, off ? '#1d1a36' : k % 4 === 1 ? '#5a5480' : '#ffd36b')).join('') + T(x + w / 2, 243, 12, t, off ? '#4a4570' : '#cfc8ee'); }).join('')
      + P('M470 226q30-60 170-64v64z', '#292548') + R(500, 110, 124, 66, on.size > 1 ? '#ffe7ab' : '#6a6076') + P('M488 112l74-36 74 36z', '#b0453c') + [...Array(8)].map((_, i) => R(506 + i % 4 * 30, 118 + (i / 4 | 0) * 28, 18, 21, on.has(i - 1) ? '#ffc23c' : '#4b4456', 3)).join('') + C(562, 140, 30 + on.size * 9, '#ffd977', `opacity="${.03 * on.size}"`)));
    const l = ov.querySelector('.levers'); l.innerHTML = LAMPS.map((a, i) => on.has(i) || i === 6 && n < 6 ? '' : `<button data-l="${i}">${a[0]} <small>(${a[1]})</small></button>`).join(''); l.querySelectorAll('button').forEach(b => b.onclick = () => pull(+b.dataset.l)); };
  let fin; const p = new Promise(r => fin = r), pull = async i => { if (i === 6) { ov.querySelector('.levers').innerHTML = ''; await chat('last'); } on.add(i); n++; Snd.fx('lever'); Snd.fx('off'); draw(); cap(LAMPS[i][2]); if (n === 7) fin(); };
  draw(); await p; await wait(1400); await next('Look at how bright the house is'); closeOv();
}

async function foldTask() {
  let folds = 0, frac = 0, on = false, loud = false, stop = false, talked = 0; const lines = ['The paper is very loud. The footsteps stop outside the door. They wait for you to finish making the noise, and then they go on.', 'A floorboard creaks where nobody needed to stand on it, just as the paper does.', 'The footsteps cough, for rather a long time.'];
  const st = ['Undo the knot', 'Bring the tail in', 'Fold it down the middle', 'Fold it again, small enough for the box'];
  frameOv('Take the kite down, quietly', 'On the back, very small, in pencil: "If found, keep going." It is Min-ho\'s writing.'); pic(view(300, 260, G(150, 96, minKite(1.25)))); await next('Read it again'); 
  frameOv(st[0], 'Hold to fold. Let go when the footsteps come.', '<button class="hold"><i></i>Hold</button>');
  const b = ov.querySelector('.hold'), bar = b.querySelector('i');
  const draw = () => pic(view(520, 230, R(0, 0, 520, 230, loud ? '#c98a7d' : '#f0c1b0', 14) + R(0, 190, 520, 40, '#b48752') + (loud ? [0, 1, 2].map(i => `<g transform="translate(${370 + i * 44} 206) rotate(80)">${E(0, 0, 8, 14, '#b5322f') + L('M-4-6q4 4 8 0', '#f1c95d', 2)}</g>`).join('') + T(430, 60, 24, 'creak', '#7d3b3b') + T(464, 92, 18, 'creak', '#7d3b3b') : '') + G(210, 110, `<g transform="scale(${[1, 1, .52, .5][folds] || .5} ${[1, 1, 1, .5][folds] || .5})">${folds < 1 ? minKite(1) : kiteArt(kiteDrawing, folds < 2 ? 1 : 0)}</g>`)));
  draw(); const off = held(b, () => { on = true; if (loud) noisy(); }, () => on = false);
  const noisy = () => { Snd.fx('peel'); cap(lines[talked++ % 3]); };
  (async () => { while (!stop) { await wait(2600 + Math.random() * 1700); if (stop) return; loud = true; draw(); for (let i = 0; i < 4 && !stop; i++) { Snd.fx('step'); if (i === 1 && on) noisy(); await wait(480); } loud = false; if (!stop) draw(); } })();
  await new Promise(r => { let t = performance.now(); const step = now => { const dt = now - t; t = now; if (on && !loud) frac += dt / 2600; bar.style.transform = `scaleX(${Math.min(1, frac)})`; ov.dataset.loud = loud ? 1 : ''; if (frac >= 1) { frac = 0; folds++; Snd.fx('pop'); if (folds === 4) return r(); ov.querySelector('h2').textContent = st[folds]; draw(); cap(['The knot was a good one. Whoever tied it was taught.', 'The string goes in your pocket with the rest of it.', 'The bamboo bends. It is only broom.'][folds - 1]); } requestAnimationFrame(step); }; requestAnimationFrame(step); });
  stop = true; off(); b.remove(); ov.dataset.loud = ''; ov.querySelector('h2').textContent = 'In the box'; pic(view(420, 230, R(40, 180, 340, 16, '#b48752', 5) + G(210, 180, giftBox(1.8)))); cap('It fits, if nobody asks. Outside, the footsteps are Mr. Do\'s. He is walking a great deal louder than he needs to.'); await next('Shut the lid'); closeOv();
}
