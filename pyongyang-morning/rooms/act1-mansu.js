// Mansu Hill, on the way to the shop: two bronze leaders, 22 meters high. In the room Bora sees as much of them as Bora would.
// Anything drawn in color can be cast in bronze.
const bronze = s => s.replace(/#([0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-f])/gi, (m, h) => { if (h.length === 3) h = [...h].map(c => c + c).join(''); const v = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)), l = Math.min(1, .16 + (v[0] * .3 + v[1] * .59 + v[2] * .11) / 255 * .78), a = [82, 50, 24], b = [246, 200, 126]; return '#' + a.map((c, i) => Math.round(c + (b[i] - c) * l).toString(16).padStart(2, '0')).join(''); });
const castSung = bronze(Leaders.stand('sung').replace('class="arm al" style="', 'style="transform:rotate(118deg) scaleY(1.25);')).replace(/<ellipse[^>]*#0003[^>]*>/, ''), castIl = bronze(Leaders.stand('il')).replace(/<ellipse[^>]*#0003[^>]*>/, '');
const posy = (x, y, k = 1, c = ['#d6568f', '#e23b2e', '#e77fae']) => G(x, y, `<g transform="scale(${k})">${P('M-13-30L0 0l13-30z', '#fff8ee') + P('M-13-30L0 0V-30z', '#e9e0d2') + L('M-7-8h14', '#d9322e', 4) + C(-10, -36, 9, c[0]) + C(9, -37, 9, c[1]) + C(0, -45, 9, c[2]) + C(-10, -36, 3, '#ffe08a') + C(9, -37, 3, '#ffe08a') + C(0, -45, 3, '#ffe08a')}</g>`);
Object.assign(Who, {
  guide: m => person({ m, coat: '#7a2f52', shade: '#632443', skin: '#f3c9a8', legs: '#4d3a45', mid: L('M0-130v120', '#4f1c36', 2.5) + C(-15, -116, 6, '#d9322e') + C(-15, -117, 2.6, '#f3c9a8'), back: C(0, -176, 32, '#2d2028') + C(0, -207, 12, '#2d2028'), top: P('M-28-170q0-32 28-32t28 32q-8-16-28-18t-28 18z', '#2d2028') }),
  flo: m => person({ m, coat: '#d98a4b', shade: '#c07538', skin: '#efc39e', legs: '#5b4a55', mid: P('M-26-108q26 8 52 0l5 76q-31 8-62 0z', '#fff6e4') + L('M-22-108L-14-138M22-108L14-138', '#fff6e4', 5), back: C(0, -174, 32, '#4a3530'), top: P('M-30-172q0-31 30-31t30 31q-12-12-30-12t-30 12z', '#6fa38f') + L('M-29-174q29-16 58 0', '#5a8f7a', 4) })
});
Object.assign(Bust, { guide: '-50 -226 100 100', flo: '-50 -226 100 100' }); Object.assign(NAMES, { guide: ['The guide', '안내원'], flo: ['The flower seller', '꽃장수'] });
Object.assign(ITEMS, { flow: ['Flowers', () => 'Six flowers with a ribbon. The ribbon is a little creased, where other people have been moved.'] });
ART.flow = () => posy(0, 26, .95); PLACE.mansu = ['Mansu Hill', '만수대'];
const MW = 2300, stall = (x, mine) => R(x - 92, 340, 9, 230, '#8a5c3b') + R(x + 84, 340, 9, 230, '#8a5c3b') + R(x - 100, 500, 200, 72, '#c99b4e', 4) + R(x - 100, 500, 200, 9, '#e0b562', 3) + P(`M${x - 118} 346l22-52h192l22 52z`, '#d9322e') + [0, 1, 2].map(i => P(`M${x - 72 + i * 58} 346l${6 - i * 2}-52h29l${8 + i * 1}52z`, '#fff8ee')).join('') + [-68, -34, 0, 34].map((d, i) => posy(x + d, 504, .95, i % 2 ? ['#e23b2e', '#d6568f', '#ff8fa8'] : undefined)).join('') + (mine ? posy(x + 70, 504, 1.05) + R(x + 52, 512, 38, 20, '#ffd34d', 2) + T(x + 71, 527, 12, 'fresh', '#3a2430') : posy(x + 68, 504, .95)) + R(x - 62, 524, 104, 34, '#fff8ee', 2) + T(x - 10, 547, 17, '꽃 flowers', '#d9322e');
const wideMansu = S => {
  const f = S.f; let s = `<defs><linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fbcd6"/><stop offset="1" stop-color="#f6e6d2"/></linearGradient><linearGradient id="mf" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c9bfae"/><stop offset="1" stop-color="#e0d7c6"/></linearGradient></defs>` + R(-60, -900, MW + 120, 1420, 'url(#ms)');
  // the museum behind, with the holy mountain on it
  s += R(620, 40, 1180, 420, '#efe4cf') + R(620, 40, 1180, 14, '#d9cbb0') + P('M640 440V210q120 30 210-60 90-70 170-20 70-90 180-40 130 20 220 80 180 30 360 40v230z', '#7fa8c4') + P('M850 150q90-70 170-20 70-90 180-40l-50 60-70-20-60 50-80-10z', '#fff') + P('M640 440v-90q300-70 560-20t580-30v140z', '#5f8d86');
  s += [[40, 330, 90], [140, 290, 70], [1890, 300, 120], [2030, 350, 90], [2140, 270, 80]].map(([x, y, w], i) => R(x, y, w, 220, ['#dba8a0', '#a9c2bb', '#cdbca4'][i % 3]) + [...Array(Math.floor(w / 24) * 6)].map((_, k) => R(x + 9 + k % Math.floor(w / 24) * 24, y + 12 + (k / Math.floor(w / 24) | 0) * 28, 11, 14, '#fff8ee', 1, 'opacity=".7"')).join('')).join('');
  s += [330, 430, 530, 1850, 2250].map((x, i) => R(x - 6, 400, 12, 110, '#6f5240') + E(x, 370, 44, 76, i % 2 ? '#5d8a5a' : '#6b9a62')).join('') + R(-60, 500, MW + 120, 700, 'url(#mf)') + R(-60, 500, MW + 120, 8, '#0002') + [548, 604].map(y => L(`M-60 ${y}H${MW + 60}`, '#00000014', 3)).join('') + [...Array(20)].map((_, i) => L(`M${i * 130} 508L${i * 150 - 200} 690`, '#00000012', 3)).join('');
  // the two of them
  s += HS('sung', 'The Great Leader, 22 meters', G(1010, 432, `<g transform="scale(4.1)">${castSung}</g>`)) + HS('il', 'The Dear Leader, 22 meters', G(1390, 432, `<g transform="scale(4.1)">${castIl}</g>`));
  s += HS('feet', 'Lay flowers and bow', R(760, 428, 880, 90, '#a9a093', 4) + R(760, 428, 880, 12, '#c4bbad', 4) + R(720, 512, 960, 26, '#958c80', 3) + R(720, 512, 960, 7, '#b5ac9e', 3) + [...Array(17)].map((_, i) => posy(790 + i * 50, 526 - i % 3 * 5, .8 + i % 3 * .1, [['#e23b2e', '#d6568f', '#ff8fa8'], ['#d6568f', '#e77fae', '#c23f79'], ['#fff', '#ffd9e4', '#e77fae']][i % 3])).join('') + (f.laid && !f.mansu ? posy(1204, 546, 1.15) : ''));
  s += HS('rules', 'The rules', E(680, 572, 30, 6, '#0002') + R(674, 440, 12, 130, '#6b4a34') + R(590, 330, 180, 128, '#fff8ee', 5, 'stroke="#d9322e" stroke-width="5"') + ['Both leaders, whole.', 'Bow together.', 'Hands out of pockets.', 'Feel free.'].map((t, i) => T(680, 362 + i * 26, 16, t, i === 3 ? '#d9322e' : '#3a2430')).join(''));
  s += HS('stand', 'Flowers', E(300, 574, 120, 10, '#0002') + G(300, 560, `<g transform="scale(1.1)">${Who.flo()}</g>`) + stall(300, 0));
  s += HS('guide', 'The guide', G(1760, 582, `<g transform="scale(1.12)">${Who.guide()}</g>`));
  if (f.mansu) s += HS('cart', 'Flowers, fresh', E(1990, 574, 120, 10, '#0002') + G(2010, 560, `<g transform="scale(1.1)">${Who.flo()}</g>`) + stall(1990, 1));
  s += HS('on', 'On to the shop', E(2180, 570, 30, 7, '#0002') + R(2173, 372, 14, 198, '#6b4a34', 3) + P('M2110 380h140l28 28-28 28h-140z', '#fff8ee', 'stroke="#b0564c" stroke-width="5"') + T(2180, 404, 19, '상점', '#d9322e') + T(2180, 425, 16, 'the shop', '#3a2430'));
  return s;
};
SCENE.mansu = wideMansu; MARKS.mansu = {};
addRoom('mansu', { w: MW, far: 2200, draw: wideMansu, enter: { yard: 120 }, stand: { stand: 452, rules: 680, sung: 1010, feet: 1200, il: 1390, guide: 1650, cart: 1900, on: 2140 }, who: { flo: 300, guide: 1760 },
  marks: { stand: [300, 270], feet: [1200, 356], guide: [1760, 318], on: [2180, 346] } });
const hillGoal = () => { const f = S.f; return f.mansu ? ['on'] : f.bowed ? ['guide'] : has('flow') ? ['feet'] : ['stand']; };
Object.assign(D, {
  async climb() { await go('mansu', 60); if (!S.f.hill1) { S.f.hill1 = 1; warm(10); note('Mansu Hill! Everybody is free to come here, and nobody is free to go past.'); } },
  async stand() {
    if (S.f.mansu || S.f.laid) return say('flo', 'One bunch each, dear. It has to last.');
    if (has('flow')) return say('flo', 'Carry them in front, with both hands. He likes to see them coming.');
    await say('flo', 'Fresh flowers for the Great Leader and the Dear Leader!'); await ask('flo', 'Of your own free will?', ['Of my own free will!', 'Of everybody’s free will!', 'As freely as I can!'], '(to the loudspeaker) She’s choosing her will.');
    await say('flo', 'That’s what everybody says. That’ll be your bus fare.', 'Please don’t smell them. It wears them out.'); Snd.fx('ok'); give('flow'); note('You got flowers! Lay them at the leaders’ feet. You can’t miss the feet.');
  },
  rules() { note('Both leaders must be whole in every photograph. Several people have been cut off, but never those two.'); },
  sung() { note('Great Leader Kim Il Sung. He used to look serious, in a tunic. In 2012 he was given a smile, glasses and a suit, and has always had them.'); },
  il() { note('Dear Leader Kim Jong Il, his son. He was put up in a long coat, and changed into a parka the year after. He had been cold, and nobody had liked to say.'); },
  async feet() {
    const f = S.f; if (f.mansu) return note('Your flowers have already been appreciated.'); if (f.bowed) return note('You have bowed. The guide at the end has a request!');
    if (!has('flow')) return note('Nobody comes empty-handed. The flowers are back by the trees!');
    lose('flow'); f.laid = 1; Snd.fx('pop'); render(1); await wait(900); await bowTask(); f.bowed = 1; warm(30); Snd.fx('ok'); note('Two bows! The leaders did not react, which is the best thing they can do.');
  },
  async guide() {
    const f = S.f; if (f.mansu) return say('guide', 'Come again. It is always an unforgettable day, and we do check.');
    if (!f.bowed) return say('guide', 'Flowers first, then the bow. You can feel something of your own afterward, if there’s time.');
    await say('guide', 'You have steady hands. This family has come all the way from Hamhung to be photographed.', 'Both leaders, please. Whole. Head to shoes. The family can go anywhere.');
    await photoHill(); f.mansu = 1; warm(40); render(1); await say('guide', 'Perfect! They will treasure it. They’re the four dots.'); note('A perfect photograph! On to the shop, past the flowers.');
  },
  cart() { return D.on(1); },
  async on(stay) {
    const f = S.f; if (!f.mansu) return note(f.bowed ? 'The guide has a request first!' : 'Nobody just walks past them. Flowers first!');
    if (!f.again) { f.again = 1; await say('flo', 'Fresh flowers! For the Great Leader and the Dear Leader! Laid only once!'); await ask('flo', 'Didn’t I just see you?', ['Those are my flowers!', 'What lovely new flowers!', 'They look very experienced!']); await say('flo', 'They’re everybody’s flowers, dear. That’s what the Party is for.', 'He gets three hundred bunches a day. We’ve got eleven.'); }
    if (stay === 1) return note('Your ribbon is on the one at the end.'); await go('shop', 170); if (!f.shop1) { f.shop1 = 1; warm(10); note('The People’s Shop! Look at that shelf. That is what it is for.'); }
  }
});

// ---- the bow ----
// Everybody goes down together. Nobody may be the first up, and it does not do to be the last.
const behind = (c, h, tail) => P('M-34 0q-10-70 6-92 28-16 56 0 16 22 6 92z', c) + P('M4-97q14 1 24 5 16 22 6 92H4z', '#0002') + C(0, -118, 25, h) + (tail ? L('M-20-112q-14 12-10 30M20-112q14 12 10 30', h, 11) + C(-31, -80, 5, '#d9322e') + C(31, -80, 5, '#d9322e') + P('M-20-94h40l-20 26z', '#d9322e') : E(0, -97, 13, 6, '#e6b48d'));
async function bowTask() {
  const folk = [['#5d5f86', '#3a3230'], ['#8fa86b', '#4a3530'], ['#c98a4b', '#d9635c'], null, ['#75805e', '#4c4a44'], ['#a8597a', '#2d2028'], ['#4d6d86', '#8f8a88']], xs = [80, 180, 280, 380, 480, 580, 680];
  playOv(`<div class="call in"><b>Bow together</b></div><div class="scene"><svg viewBox="0 0 760 330">${R(-1800, -900, 4400, 2400, '#a9cbd8') + R(-1800, -900, 4400, 1060, '#efe4cf') + P('M-1800 160V-60q400-90 900-20t900-60 900 40 900-20 700 30 700 30V160z', '#7fa8c4') + G(180, 120, `<g transform="scale(3.4)">${castSung}</g>`) + G(580, 120, `<g transform="scale(3.4)">${castIl}</g>`) + R(-300, 116, 1360, 74, '#a9a093', 4) + R(-300, 116, 1360, 10, '#c4bbad', 4) + R(-1800, 190, 4400, 1200, '#d5cbb9') + R(-1800, 186, 4400, 10, '#958c80') + [...Array(26)].map((_, i) => posy(-270 + i * 52, 200 - i % 3 * 4, .8, [['#e23b2e', '#d6568f', '#ff8fa8'], ['#d6568f', '#e77fae', '#c23f79'], ['#fff', '#ffd9e4', '#e77fae']][i % 3])).join('')}${xs.map((x, i) => `<g class="bw" data-i="${i}">${folk[i] ? behind(...folk[i]) : behind('#f4efe6', '#2d2028', 1)}</g>`).join('')}</svg></div><p class="cap"></p><div class="moves"><button class="full"><i>▼</i>Hold to bow</button></div>`);
  ov.classList.add('tea', 'bowing'); const g = [...ov.querySelectorAll('.bw')], b = ov.querySelector('.moves button'); let held = 0; b.onpointerdown = () => held = 1; b.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') held = 1; }; b.onkeyup = () => held = 0; const off = () => held = 0; addEventListener('pointerup', off);
  const low = xs.map(() => 0), aim = xs.map(() => 0); const put = () => g.forEach((e, i) => e.setAttribute('transform', `translate(${xs[i]} ${326 + low[i] * 10}) scale(${1.12 + low[i] * .05} ${1.12 * (1 - low[i] * .46)})`)); put();
  for (const [who, first, len, fakes] of [['the Great Leader', 'For the Great Leader. Down, and stay down until everybody is up.', 7.5, [[2.6, 1], [4.8, 5]]], ['the Dear Leader', 'And for the Dear Leader. A little longer, so that he doesn’t feel second.', 9.5, [[2, 4], [3.8, 0], [6.4, 2]]]]) {
    cap(first); ov.querySelector('.call b').textContent = 'Bow to ' + who; let t = 0, more = 0, was = 0, told = 0, up = 0, end = 0;
    await frames(dt => {
      const me = Game.pad.y > .4 || Game.pad.a || held; low[3] += ((me ? 1 : 0) - low[3]) * Math.min(1, dt * 7); if (low[3] > .8) was = 1; if (was || t < .9) t += dt; if (!was) { t = Math.min(t, .9); }
      const over = t > len + more; xs.forEach((_, i) => { if (i === 3) return; let a = t > .35 + (i % 3) * .1 ? 1 : 0; fakes.forEach(k => { if (k[1] === i && t > k[0] && t < k[0] + .75) a = .35; }); if (over && t > len + more + (i * 37 % 5) * .07) a = 0; low[i] += (a - low[i]) * Math.min(1, dt * 7); });
      if (was && !over && low[3] < .45 && !up) { up = 1; more = Math.max(more, t + 2.2 - len); S.hes++; Snd.fx('click'); cap(['Somebody was first up. It was you. Down again, and mean it.', 'Not yet. Nobody has ever been told off for bowing too long.', 'The others can hear you standing.'][Math.min(2, told++)]); } if (low[3] > .8) up = 0;
      if (!told && t > 2.6 && t < 2.7) cap('Somebody thought it was over. Somebody was mistaken.'); if (over && !end) { end = t; Snd.fx('pop'); cap('Everybody is up!'); }
      put(); return end && (low[3] < .3 && t > end + .5 || t > end + 6);
    });
    cap(t - end < 1.7 ? 'Neither first nor last. Nobody noticed you at all. Well done!' : 'You were last. That is very moving, and has been written down.'); t = 0; await frames(dt => { low[3] += (0 - low[3]) * Math.min(1, dt * 7); put(); return (t += dt) > 2.1; });
  }
  removeEventListener('pointerup', off); closeOv();
}

// ---- the photograph ----
// Both of them, whole, in one picture. The family can go anywhere.
const hillView = bird => R(-1800, -900, 4400, 2400, '#a9cbd8') + R(60, 40, 640, 240, '#efe4cf') + P('M66 262V160q70 10 120-30 50-40 95-12 40-50 100-22 72 12 122 44 90 16 190 22v100z', '#7fa8c4') + P('M186 130q50-40 95-12 40-50 100-22l-28 34-38-12-34 28-44-6z', '#fff') + R(-1800, 270, 4400, 1200, '#d5cbb9') + G(310, 268, castSung.replace(/^/, '')) + G(450, 268, castIl) + R(240, 266, 280, 24, '#a9a093', 2) + R(240, 266, 280, 4, '#c4bbad', 2) + [...Array(13)].map((_, i) => posy(250 + i * 21.5, 294, .3)).join('')
  + [[352, '#5d5f86'], [366, '#a8597a'], [381, '#d98a4b'], [392, '#6fa38f']].map(([x, c], i) => G(x, 306, `<g transform="scale(${i > 1 ? .085 : .115})">${R(-34, -140, 68, 140, c, 20) + C(0, -170, 32, '#3a3230') + E(0, -164, 24, 24, '#f1c9a9')}</g>`)).join('') + (bird ? `<g class="bird">${G(311, 40, E(0, 0, 9, 6, '#8d97a8') + C(8, -5, 4, '#6f7a90') + P('M12-5l5 1-5 2z', '#e8a33c') + P('M-7-1l-9 5 9 1z', '#6f7a90'))}</g>` : '');
async function photoHill() {
  playOv(`<div class="call in"><b>Both leaders, whole</b></div><div class="scene"><svg viewBox="0 0 760 330"><g id="hv">${hillView(0)}</g><g id="vf"></g></svg></div><div class="flash"></div><p class="cap">Move the camera until neither of them is missing anything.</p><div class="moves"><button class="full">Take it</button></div>`); ov.classList.add('tea', 'photo');
  const svg = ov.querySelector('.scene svg'), vf = ov.querySelector('#vf'), flash = ov.querySelector('.flash'), hv = ov.querySelector('#hv'), head = ov.querySelector('.call b'), FW = 344, FH = 288, c = { x: 220, y: 215 }; let tap = 0, to = null, t = 0, bird = 0, shot = 0, cool = 0, tries = 0;
  ov.querySelector('.moves button').onclick = e => { e.stopPropagation(); tap = 1; }; ov.onpointermove = ov.onpointerdown = e => { if (e.target.closest('.moves')) return; const m = svg.getScreenCTM(); to = [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d]; };
  const box = { l: 212, r: 497, t: 38, b: 292 };
  await frames(dt => {
    const p = Game.pad, sp = 170; t += dt; cool -= dt; if (p.x || p.y) { to = null; c.x += p.x * sp * dt; c.y += p.y * sp * dt; } else if (to) { c.x += (to[0] - c.x) * Math.min(1, dt * 5); c.y += (to[1] - c.y) * Math.min(1, dt * 5); }
    c.x = Math.max(120, Math.min(640, c.x)); c.y = Math.max(60, Math.min(290, c.y)); const w = 1 + shot * .5, x = c.x + (Math.sin(t * 1.3) * 13 + Math.sin(t * 2.9) * 5) * w - FW / 2, y = c.y + (Math.cos(t * 1.7) * 5 + Math.sin(t * 3.7) * 2.5) * w - FH / 2;
    if (shot === 1) { const b = t % 4.2 < 2.3 ? 1 : 0; if (b !== bird) { bird = b; hv.innerHTML = hillView(b); if (b) Snd.note(700, Snd.now(), .12, .05, 'sine'); } }
    const cut = y > box.t ? 't' : y + FH < box.b ? 'b' : x > box.l ? 'l' : x + FW < box.r ? 'r' : '', col = cut ? '#fff' : '#ffd34d';
    vf.innerHTML = `<path d="M-1800-900h4400v2400h-4400zM${x} ${y}v${FH}h${FW}v-${FH}z" fill="#1a1622" fill-rule="evenodd" opacity=".55"/>` + [[x, y, 1, 1], [x + FW, y, -1, 1], [x, y + FH, 1, -1], [x + FW, y + FH, -1, -1]].map(a => L(`M${a[0] + 34 * a[2]} ${a[1]}H${a[0]}V${a[1] + 34 * a[3]}`, col, 6)).join('');
    if ((tap || p.aNew) && cool < 0) { tap = 0; cool = .9; flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); Snd.fx('click'); Snd.note(1800, Snd.now(), .04, .1, 'square');
      if (cut) { tries++; cap({ t: 'The tops of the leaders are missing. That is where they keep everything.', b: 'The leaders have no shoes in this one. That has never happened.', l: 'The Great Leader’s hand is missing. He was pointing at the future with it.', r: 'That is only some of the Dear Leader. Please hand over the picture.' }[cut]); }
      else if (bird) cap('There is a pigeon on the Great Leader. There has never been a pigeon. Take it again.');
      else { shot++; Snd.fx('ok'); if (shot === 1) { head.textContent = 'One more, to be safe'; cap('Whole! One more, in case anybody questions the first one. Oh. A pigeon.'); } else if (shot === 2) { bird = 0; hv.innerHTML = hillView(0); head.textContent = 'And one with the family in it'; cap('No pigeon! Now one with the family. They are in front of the shoes.'); } else { c.out = [x, y]; return true; } } } tap = 0;
    return false;
  });
  ov.onpointermove = ov.onpointerdown = null; const [x, y] = c.out; closeOv();
  playOv(`<div class="call in"><b>The family from Hamhung</b></div><div class="paper"><svg viewBox="0 0 420 250">${R(45, 0, 330, 250, '#fffdf6', 3) + `<svg x="57" y="12" width="306" height="204" viewBox="${x} ${y + 14} ${FW} ${FW * 204 / 306}" preserveAspectRatio="xMidYMid slice">${hillView(0)}</svg>` + T(210, 238, 16, 'October 4, 2026. A happy family.', '#3a2430')}</svg></div><p class="cap">Both leaders are whole, and nobody else is in the way.</p><div class="moves"><button class="full">Lovely</button></div>`); ov.classList.add('cert'); let o = 0, z = 0; ov.querySelector('button').onclick = () => o = 1; await frames(dt => (z += dt) > .7 && (o || Game.pad.aNew)); closeOv();
}
