// Act three's tasks, played with the stick, the keys or the mouse, over the whole window.
const wall3 = (a, b, y = 252) => R(-1800, -900, 4400, 2400, a) + R(-1800, y, 4400, 1400, b) + R(-1800, y, 4400, 8, '#0002');
const once = (o, k) => !o[k] && (o[k] = 1);

// ---- the register: forty children, thirty-six of them here ----
registerTask = async function () {
  const GAP = 86, X = n => n * GAP, gone = { 22: 'up', 23: 'down', 31: 'a', 37: 'any' }, kinds = ['eunbi', 'chol', 'hana'], looks = [[17.4, 18.6], [26.2, 27.4], [34, 35.2]];
  const call = { 22: 'Twenty-two is at an aunt’s in the country, and is present. Twenty-two has a high voice.', 23: 'Twenty-three is Twenty-two’s brother. Lower, please.', 31: 'Thirty-one has a cough, and is present. You needn’t do the cough.', 37: 'Thirty-seven…' };
  const thanks = { 14: 'Fourteen!', 22: 'Very good. That sounded just like Twenty-two.', 23: 'Lovely. He’s grown.', 31: 'Thank you, Thirty-one. Get well soon.', 37: 'Thank you. We’ll say Thirty-seven is present until somebody tells us.' };
  page2('Fourteen is you', wall3('#efdfb2', '#d6bf94', 226) + '<g id="rw"></g><g id="yn"></g><g id="bo"></g>', 'Stand on your number, and shout when it’s called.', BTN('left', '◀', 'Run') + BTN('up', '▲', 'High voice') + BTN('a', '', 'Own voice') + BTN('down', '▼', 'Low voice') + BTN('right', '▶', 'Run'), '0 0 760 330');
  ov.classList.add('register'); const h = hands();
  put2('#rw', [...Array(48)].map((_, i) => R(-300 + i * 90, 0, 60, 150, '#fbf6ea', 3) + R(-294 + i * 90, 6, 48, 138, '#9db3ba')).join('') + [...Array(40)].map((_, i) => { const n = i + 1; return E(X(n), 304, 31, 11, n in gone ? '#fffdf4' : '#f4ead0') + T(X(n), 311, 19, n, n === 14 || n in gone ? '#d9322e' : '#9a8462') + (n === 14 || n in gone ? '' : man(X(n), 272, n === 26 ? 'min' : kinds[n % 3], n % 3 === 2 ? .92 : .84)); }).join(''));
  let x = X(14), cam = x, n = 1, tick = -1.2, shout = 0, stun = 0, slow = 0, t = 0, mouse = null, wait3 = 0; const seen = {}; mouse2((mx, my, dn) => { mouse = dn ? mx + cam - 380 : mouse; });
  const calls = ['High', 'Low'];
  await frames(dt => {
    h.read(); t += dt; stun -= dt; if (h.x) mouse = null; let v = h.x; if (mouse !== null) { v = Math.abs(mouse - x) < 8 ? 0 : Math.sign(mouse - x); if (!v) mouse = null; }
    const pos = n + Math.max(0, Math.min(1, tick / .5)), look = looks.find(l => pos > l[0] - 1.1 && pos < l[1]), eyes = look && pos > look[0];
    if (stun > 0) v = 0; if (eyes && Math.abs(v) > .2) { stun = 1.1; v = 0; mouse = null; S.hes++; Snd.fx('yun'); cap('Yun: “Somebody is running, which would mean that somebody’s late, which nobody is.”'); slow = 1.6; }
    x = Math.max(X(1), Math.min(X(40), x + v * 390 * dt)); cam += (x - cam) * Math.min(1, dt * 7);
    const at = Math.round(x / GAP), on = Math.abs(x - X(at)) < 34, voice = h.a ? 'a' : h.dir === 'up' ? 'up' : h.dir === 'down' ? 'down' : '', mine = n === 14 || n in gone;
    if (mine) {
      if (once(seen, n)) { if (call[n]) { cap('Yun: “' + call[n] + '”'); Snd.fx('yun'); } } wait3 += dt;
      if (voice) {
        if (at !== n || !on) cap(at === 14 || !(at in gone) ? `You are standing on ${at}. ${n} is over there, by not being there.` : 'Not that one yet.');
        else if (n !== 14 && gone[n] !== 'any' && voice !== gone[n] && wait3 < 14) { Snd.fx('click'); cap(gone[n] === 'up' ? '“Higher. She’s only little.”' : gone[n] === 'down' ? '“Lower than that. He’s eleven.”' : '“That one’s got an ordinary voice. Like yours.”'); }
        else { Snd.note(voice === 'up' ? 740 : voice === 'down' ? 220 : 494, Snd.now(), .22, .2, 'triangle'); Snd.fx('ok'); shout = .9; cap('Yun: “' + thanks[n] + '”'); slow = n === 14 ? .5 : 1.7; n++; tick = 0; wait3 = 0; }
      }
    } else if ((slow -= dt) <= 0) { tick += dt; if (tick > .5) { tick = 0; Snd.note(300 + n * 37 % 260, Snd.now(), .1, .06); if (n === 40) return true; n++; if (n === 15) cap('That was you. Now, there are some numbers with nobody on them. It would be kind to stand on those.'); } }
    head2(n === 14 ? 'Fourteen!' : n in gone ? `${n}. ${n}?` : `${n}!`);
    if (look && !eyes && once(seen, 'l' + look[0])) cap('Teacher Yun is about to look up. Stand still.');
    q2('#rw').setAttribute('transform', `translate(${380 - cam} 0)`); shout -= dt;
    put2('#yn', G(380 + Math.max(-300, Math.min(300, (X(n) - cam) * .3)), 236, R(-52, -22, 104, 40, '#a9764c', 3) + G(0, -22, `<g transform="scale(.94)">${Who.yun(eyes ? 0 : 1)}</g>`) + (eyes ? G(40, -80, R(-26, -4, 52, 8, '#d9322e', 2)) : R(-42, -204, 84, 62, '#d9322e', 4) + T(0, -166, 21, '출석', '#fff8ee') + C(-42, -170, 7, '#eec4a4') + C(42, -170, 7, '#eec4a4'))));
    put2('#bo', G(380 + x - cam, 322 - Math.abs(v ? Math.sin(t * 15) * 7 : 0), `<g transform="scale(${v < 0 ? -.98 : .98} .98)">${hero()}</g>`) + (shout > 0 ? G(380 + x - cam + 30, 176, '<g transform="scale(.6)">' + P('M-54-26h108q14 0 14 14v24q0 14-14 14H-36l-22 18 6-18q-16 0-16-14v-24q0-14 14-14z', '#fffdf8') + T(0, 9, 26, '네!', '#d9322e') + '</g>') : '')); return false;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok'); head2('Forty of forty'); cap('Full attendance, by thirty-six children! Five of them were you.'); await done2('Hooray!'); closeOv();
};

// ---- soldier sums ----
const sumRoom = () => wall3('#efdfb2', '#c49a5a', 232) + R(-6, -300, 772, 524, '#8a5c3b', 4) + R(4, -300, 752, 512, '#2f5a50') + R(-1800, 226, 4400, 8, '#a9824a') + G(-96, 262, `<g transform="scale(1.02)">${Who.yun()}</g>`)
  + G(862, 246, R(-9, -500, 18, 420, '#5d5560') + R(-44, -84, 88, 84, '#55505e', 8) + R(-26, -60, 52, 36, '#26222c', 5) + P('M-12-28q-4-18 12-28 14 12 10 28z', '#f0913e')) + G(-236, 60, R(-44, -40, 88, 120, '#fffaf0', 4) + T(0, 0, 40, '7', '#d9322e') + T(0, 40, 19, '10월', '#3a2430'));
async function sumsTask() {
  const heroes = { 3: [210, 420, 630], 4: [190, 350, 510, 670], 1: [420] }, kids = ['eunbi', 'chol', 'min', 'hana'], DR = 66;
  const Q = [
    ['Three heroes catch twelve American soldiers. Share them out equally.', 3, 12, 4],
    ['Three brave uncles catch ten American soldiers. How many each?', 3, 10, 3],
    ['One hero catches two hundred and sixty-five, before breakfast.', 1, 265, 265]
  ];
  for (let i = 0; i < 2; i++) {
    const [q, H, N, each] = Q[i], xs = heroes[H], got = Array(H).fill(0); let sel = 0, left = N, put = 0, extra = 0, t = 0, over = 0, gone = 0;
    page2('Soldier sums', sumRoom() + T(400, 22, 22, q, '#f4f1e4') + '<g id="sm"></g>', i ? 'Go on. It comes out just the same.' : 'Give each hero the same number. They’re only cardboard. They come back every year.', BTN('left', '◀', 'Left') + BTN('a', '', 'Give him one') + BTN('right', '▶', 'Right')); ov.classList.add('sums'); const h = hands();
    const no = ['Eun-bi: “Three each. If I have four, I’m greedy, and heroes aren’t.”', 'Chol: “I’ve got my three. I’m tired from catching them.”', 'Min-ho: “Then I’d have more than Eun-bi. She’d write it down.”']; let nx = 0;
    const spots = () => extra ? [DR, ...xs] : xs, draw = () => put2('#sm', (extra ? G(DR, 262, R(-52, -58, 104, 72, '#8a5c3b', 4) + R(-44, -50, 88, 50 , '#a9764c', 3) + C(0, -26, 6, '#e8c867') + (gone ? [-26, 0, 26].map((k, j) => G(k, -48, `<g transform="scale(.42)">${yank({ scarf: j === 1 })}</g>`)).join('') + R(-48, -52, 96, 10, '#8a5c3b', 3) : '')) + T(DR, 296, 15, 'chalk', '#3a2430') : '')
      + xs.map((x, k) => { const w = kids[k]; return man(x, 254, w, .92) + [...Array(got[k])].map((_, j) => G(x - 42 + j % 4 * 28, 304 + (j / 4 | 0) * 14, `<g transform="scale(.5)">${yank({ patch: j % 3 === 1 })}</g>`)).join(''); }).join('')
      + (left || extra && !gone ? G(spots()[sel], 116 + Math.sin(t * 5) * 3, `<g transform="scale(.54)">${yank({ sad: extra })}</g>`) : ''));
    await frames(dt => {
      h.read(); t += dt; const sp = spots(); if (h.dir === 'left' && sel > 0) { sel--; Snd.fx('click'); } if (h.dir === 'right' && sel < sp.length - 1) { sel++; Snd.fx('click'); }
      head2(extra ? 'There is no remainder' : `${left} left`);
      if (h.a && t > .2) {
        if (extra) { if (sel === 0) { gone = 1; Snd.fx('creak'); draw(); return true; } Snd.fx('click'); cap(no[sel - 1]); if (++over > 3) cap('Min-ho: “There’s a drawer.”'); }
        else if (got[sel] >= each) { Snd.fx('click'); cap(['He has had his share. A hero is never greedy.', 'He’s full.', 'That one has enough Americans.'][nx++ % 3]); }
        else { got[sel]++; left--; Snd.fx('pop'); if (left === N - each * H) { if (!left) { draw(); return true; } extra = 1; sel = 0; sel = 1; cap('Yun: “Three each. And one over… No. There’s never one over.” The chalk drawer is open.'); Snd.fx('creak'); h.off(); q2('.moves').innerHTML = BTN('left', '◀', 'Left') + BTN('a', '', 'Put him here') + BTN('right', '▶', 'Right'); h.on(); } }
      } draw(); return false;
    });
    h.off(); Snd.fx('ok'); head2(i ? 'Three each, exactly' : 'Four each'); cap(i ? 'He isn’t alone in there. There are eight more from other years, and somebody has given one of them a scarf.' : 'Yun: “Correct. And what do we feel about them?” All: “Hatred!” Hana has made hers sit down, because he looked tired.'); await done2(i ? 'Shut the drawer' : 'Next sum');
  }
  // two hundred and sixty-five
  const [q] = Q[2]; page2('Before breakfast', sumRoom() + '<g id="sm"></g>', q + ' You be the hero. Hold out your arms.', BTN('left', '◀', 'Left') + BTN('right', '▶', 'Right')); ov.classList.add('sums'); const h = hands();
  let x = 380, n = 0, t = 0, next = 0, fall = [], miss = 0, to = null, pile = 0; mouse2(mx => to = mx);
  await frames(dt => {
    h.read(); t += dt; if (h.x) { to = null; x += h.x * 430 * dt; } else if (to !== null) x += Math.max(-430 * dt, Math.min(430 * dt, to - x)); x = Math.max(40, Math.min(720, x));
    if ((next -= dt) < 0 && t < 21) { next = Math.max(.32, .95 - t * .035); fall.push({ x: 60 + Math.random() * 640, y: -40, r: Math.random() * 40 - 20, s: 120 + t * 5 }); }
    fall = fall.filter(f => { f.y += f.s * dt; if (f.y > 168 && f.y < 215 && Math.abs(f.x - x) < 74) { const was = n; n = Math.min(262, n + 7 + pile % 4); pile++; Snd.fx('pop'); if (was < 100 && n >= 100) cap('A hundred! The song says he did it while thinking of his mother.'); return false; } if (f.y > 250) { miss++; n = Math.min(262, n + 7); Snd.fx('click'); if (miss % 4 === 1) cap(['That one surrendered by himself. It counts.', 'He ran away, in this direction. It counts.', 'He has been counted before he landed.'][(miss / 4 | 0) % 3]); return false; } return true; });
    head2(`${Math.min(265, n)} Americans`);
    put2('#sm', fall.map(f => G(f.x, f.y + 50, `<g transform="rotate(${f.r}) scale(.6)">${yank()}</g>`)).join('') + G(x, 316, `<g transform="scale(1.02)">${hero().replace(/class="arm al" style="/, 'class="arm al" style="transform:rotate(115deg);').replace(/class="arm ar" style="/, 'class="arm ar" style="transform:rotate(-115deg);')}</g>`) + [...Array(Math.min(9, pile / 2 | 0))].map((_, j) => G(x - 34 + j % 3 * 34, 206 - (j / 3 | 0) * 22, `<g transform="rotate(${j * 23 % 30 - 15}) scale(.42)">${yank({ patch: j % 2 })}</g>`)).join(''));
    return t > 21 && !fall.length;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok'); head2('Two hundred and sixty-five!'); cap('There are twenty-three cardboard Americans in the school. Every one of them has been caught eleven times. The hero is hungry.'); await done2('Hooray!'); closeOv();
}

// ---- the school play. The leaders are played by their portraits, because nobody else is good enough. ----
const royal = (id, w = 92, h = 118) => R(-w / 2 - 8, -h - 20, w + 16, h + 16, '#8a5a24', 4) + R(-w / 2 - 4, -h - 16, w + 8, h + 8, '#dba83c', 3) + Leaders.svg(id, w, h, -w / 2, -h - 12) + R(-4, -6, 8, 6, '#6b4a34');
const curtains = () => [0, 1].map(k => `<g transform="${k ? 'translate(760 0) scale(-1 1)' : ''}">${[...Array(34)].map((_, i) => R(-1700 + i * 51, -900, 51, 1300, i % 2 ? '#c9322e' : '#b32826')).join('')}</g>`).join('') + R(-1800, 296, 4400, 1100, '#8a5c3b') + R(-1800, 290, 4400, 12, '#b98a5e') + [...Array(34)].map((_, i) => P(`M${-1700 + i * 122} -40h122v36q-61 40-122 0z`, '#d9322e')).join('') + R(-1800, -900, 4400, 866, '#a5211f');
// 1: the grandfather folds the ground
async function foldTask() {
  const HOLDS = [['the river', 640, 'The Great Leader stands before a river, a thousand li away.'], ['Mount Paektu', 1240, 'And now, without having gone there, he’s on Mount Paektu.'], ['the enemy camp', 1840, 'Now he’s behind the enemy. The enemy is looking at the river.'], ['the river', 640, 'Now he’s at the river again, so that they’re looking at him.'], ['breakfast', 2380, 'And he is home before his breakfast gets cold.']];
  page2('Play one: Kim Il Sung folds the ground', `<defs><clipPath id="st3"><rect x="34" y="-34" width="692" height="330"/></clipPath></defs>` + curtains() + `<g clip-path="url(#st3)">${R(34, -34, 692, 330, '#cfe3e6')}<g id="cl"></g></g><g id="fr"></g>`, 'Bora and Chol work the scenery.', BTN('left', '◀', 'Wind back') + BTN('right', '▶', 'Wind on')); ov.classList.add('play'); const h = hands();
  const peak = (x, y, w, hh, c) => P(`M${x - w} ${y}L${x - 20} ${y - hh}l20-14 24 18L${x + w} ${y}z`, c) + P(`M${x - 46} ${y - hh + 34}L${x - 20} ${y - hh}l20-14 24 18 22 32-26-10-20 14-22-14z`, '#fff');
  const camp = { up: '', down: '' }; for (const k in camp) camp[k] = [0, 1, 2, 3].map(i => G(1740 + i * 62, 262, `<g transform="${k === 'down' ? `rotate(${i % 2 ? 84 : -84})` : ''} scale(.68)">${yank({ patch: i === 2 }).replace(/>US</, '>적<')}</g>`)).join('');
  const cloth = R(-900, 214, 4400, 100, '#a9b77c') + [-3, -2, -1].concat([...Array(12).keys()]).map(i => P(`M${i * 250} 216q90-${70 + (i + 3) % 3 * 30} 220 0z`, ['#8fa86f', '#9db67e'][(i + 4) % 2])).join('') + P('M560 214h150q30 40-20 84H540q50-40 20-84z', '#5fa0c4') + L('M580 240h80M566 268h96', '#ffffff99', 4) + peak(1240, 216, 190, 190, '#8aa0b0') + P('M1690 214l50-70 50 70zM1900 214l44-62 44 62z', '#7a8558') + R(2300, 120, 170, 96, '#e8cf9a') + P('M2280 122l105-52 105 52z', '#8a6a3a') + R(2350, 150, 50, 66, '#6b4a34') + G(2440, 236, E(0, 0, 40, 9, '#8f5638') + E(0, -8, 17, 7, '#fffaf0') + steam(0, -18, .8));
  let o = 200, v = 0, i = 0, still = 0, t = 0, fell = 0, hint = 0, turn = 0; cap('Yun: “' + HOLDS[0][2] + '”'); Snd.fx('yun');
  await frames(dt => {
    h.read(); t += dt; hint += dt; v += (h.x * 430 - v) * Math.min(1, dt * 5); if (!h.x && Math.abs(v) < 6) v = 0; o = Math.max(150, Math.min(2560, o + v * dt)); if (o <= 150 || o >= 2560) v = 0; turn += v * dt * .9; if (Math.abs(v) > 90 && (t * 6 | 0) !== ((t - dt) * 6 | 0)) Snd.note(150, Snd.now(), .04, .05, 'square');
    const g = HOLDS[i], off = o - g[1], near = Math.abs(off) < 52; head2(`Take him to ${g[0]}`);
    if (near && Math.abs(v) < 40) { if ((still += dt) > .55) { still = 0; hint = 0; Snd.fx('ok'); if (i === 2) fell = 1; i++; if (i >= HOLDS.length) return true; cap('Yun: “' + HOLDS[i][2] + '”'); Snd.fx('yun'); } } else still = 0;
    if (hint > 9) { hint = 4; cap(off > 0 ? 'He has gone past it. Wind him back. He meant to.' : 'Further on. He isn’t walking. The country is coming to him.'); }
    put2('#cl', G(380 - o, 0, cloth + camp[fell ? 'down' : 'up'])); put2('#fr', G(380, 290, E(0, 2, 60, 7, '#0003') + royal('sung', 96, 124) + C(-22, 0, 7, '#4b4346') + C(22, 0, 7, '#4b4346')) + [[70, 'chol'], [690, 0]].map(([x, w]) => G(x, 300, R(-9, -170, 18, 170, '#c2a05a', 6) + `<g transform="translate(0 -178) rotate(${turn})">${R(-22, -4, 44, 8, '#8a5c3b', 3)}</g>` + G(w ? -34 : 34, 0, `<g transform="scale(.9)">${w ? Who.chol() : hero()}</g>`))).join(''));
    return false;
  });
  h.off(); head2('He never took a step'); cap('Yun: “Six years ago the newspaper explained that people can’t fold the ground after all. So we do it with a modest expression.”'); await done2('Modestly, then');
}
// 2: the father is born
async function birthTask() {
  const ROPE = { up: ['▲', 'New star'], left: ['◀', 'Swallow'], right: ['▶', 'Rainbow'], down: ['▼', 'Spring'] };
  const TALE = [['It was winter on Mount Paektu, and it was dark.', ''], ['A swallow came down, to say that a great man was about to be born.', 'left'], ['A new star rose in the sky.', 'up'], ['Then a rainbow. And the General is not a person of one rainbow.', 'right', 2], ['And winter took one look at him, and changed to spring.', 'down']];
  const st = { star: 0, bird: 0, bow: 0, spring: 0 }; let bird = 0;
  page2('Play two: Kim Jong Il is born', `<defs><clipPath id="st3"><rect x="34" y="-34" width="692" height="330"/></clipPath></defs>` + curtains() + `<g clip-path="url(#st3)"><g id="sk"></g></g>` + G(690, 300, `<g transform="scale(.9)">${hero()}</g>`), '', Object.entries(ROPE).map(([k, [i, w]]) => BTN(k, i, w)).join('')); ov.classList.add('play'); const h = hands();
  const tree = (x, y, k) => L(`M${x} ${y}v-50M${x} ${y - 24}l-16-18M${x} ${y - 30}l18-20`, '#6b4a34', 6) + (k > .5 ? [[0, -62], [-20, -48], [22, -54], [-6, -40], [12, -74]].map(([a, b]) => C(x + a, y + b, 15, '#f4a6b8')).join('') : [[0, -56], [-18, -44], [20, -52]].map(([a, b]) => E(x + a, y + b, 12, 5, '#fff')).join(''));
  const draw = t => { const n = 1 - st.spring, bx = 120 + (1 - Math.min(1, bird)) * 420; put2('#sk', R(34, -34, 692, 330, st.spring > .5 ? '#9fd0e4' : '#2b2a52') + (st.spring > .5 ? '' : [...Array(30)].map((_, i) => C(50 + i * 97 % 670, -20 + i * 61 % 130, 1.6, '#fff')).join('')) + [1, 2].filter(b => st.bow >= b).map(b => ['#d9322e', '#f0a54a', '#ffd34d', '#4fb286', '#5a9fd0'].map((c, i) => `<path d="M${120 - b * 30 + i * 9} 230a${290 + b * 30 - i * 9} ${220 + b * 30 - i * 9} 0 0 1 ${580 + b * 60 - i * 18} 0" fill="none" stroke="${c}" stroke-width="9" opacity=".85"/>`).join('')).join('') + P('M34 230L240 40l30-20 36 26 60 66 60-50 300 170v64H34z', '#7d93a8') + P('M190 86L240 40l30-20 36 26 40 44-36-12-30 22-34-20z', '#fff') + R(34, 224, 692, 90, st.spring > .5 ? '#8fbf6f' : '#eef4f6')
      + [90, 180, 560, 640].map((x, i) => tree(x, 252 + i % 2 * 20, st.spring)).join('') + G(400, 262, R(-70, -64, 140, 66, '#8a5c3b') + [0, 1, 2].map(i => L(`M-70 ${-48 + i * 18}h140`, '#6b4a34', 3)).join('') + P('M-88-62L0-112 88-62z', st.spring > .5 ? '#6b7a4e' : '#fff') + R(-24, -44, 48, 46, '#ffe08a')) + (st.star ? G(400, 44 + (1 - st.star) * 180, `<g transform="scale(${1.1 + Math.sin(t * 4) * .06})">${P('M0-44l11 32h34L18 8l10 34L0 22l-28 20L-18 8l-27-20h34z', '#ffd34d') + smile(0, 2, .9)}</g>`) : '') + (st.bird ? G(bx, 96 - Math.sin(bird * 9) * 12, P('M-40-8Q-16-26 0-6 16-26 40-8 20-12 6 8L-12 26-6 8Q-20-10-40-8z', '#2b2a3a') + C(4, 0, 6, '#fffaf0')) : '') + (st.done ? G(400, 296, royal('il', 80, 104)) : '')); };
  const pull = k => { Snd.fx(k === 'left' ? 'nabi' : 'ok'); if (k === 'up') st.star = .05; if (k === 'left') { st.bird = 1; bird = 0; } if (k === 'right') st.bow = Math.min(2, st.bow + 1); if (k === 'down') st.spring = 1; };
  const wrong = { up: 'The star is early. It will be described as eager.', left: 'The swallow has come twice. It forgot to say who.', right: 'A rainbow, at night, before there’s anybody to be born for. How keen.', down: 'It’s spring already. The baby will have to hurry.' };
  let t = 0;
  for (let round = 0; round < 2; round++) {
    Object.assign(st, { star: 0, bird: 0, bow: 0, spring: 0, done: 0 }); if (round) { head2('Again, for the back row'); cap('Yun: “Lovely. Now without looking at your hands.”'); draw(t); await pause2(2.4); }
    head2(round ? 'By heart' : 'Play two: Kim Jong Il is born');
    for (const [say3, rope, times = 1] of round ? TALE.slice(1).sort(() => Math.random() - .5) : TALE) {
      let left = times, wait3 = 0, slip = 0; cap('Yun: “' + say3 + '”'); Snd.fx('yun'); const show = () => q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', b.dataset.m === rope && (!round || wait3 > 4.5)));
      if (!rope) { await frames(dt => { t += dt; draw(t); return (wait3 += dt) > 2.4; }); continue; } show();
      await frames(dt => { h.read(); t += dt; wait3 += dt; if (st.star) st.star = Math.min(1, st.star + dt * 1.1); if (st.bird) bird += dt * .7; draw(t); show(); if (h.dir && wait3 > .25) { if (h.dir === rope) { pull(rope); left--; wait3 = 0; } else if (!slip++) { Snd.fx('click'); cap(wrong[h.dir]); } } return left < 1; });
      let z = 0; await frames(dt => { t += dt; if (st.star) st.star = Math.min(1, st.star + dt * 1.1); if (st.bird) bird += dt * .7; draw(t); return (z += dt) > (round ? .8 : 1.5); });
    }
  }
  h.off(); q2('.moves').innerHTML = ''; st.done = 1; draw(t); Snd.fx('ok'); head2('A healthy baby, aged about sixty'); cap('The baby is played by his portrait. Min-ho wants to know who was outside to count the rainbows. Nobody has heard Min-ho.'); await done2('What a lovely baby');
}
// 3: the grandson drives, at three, and sails, at nine
async function driveTask() {
  page2('Play three: Kim Jong Un drives, aged three', R(-1800, -900, 4400, 2400, '#a9c98a') + `<g>${[...Array(26)].map((_, i) => tuft(-560 + i * 77, 60 + i * 53 % 260, '#8db06c')).join('')}</g><g id="rd"></g>`, 'Yun: “Aged three, the Marshal could drive, and never hit a tree.” You are a tree. Hana is also a tree.', BTN('left', '◀', 'Step aside') + BTN('right', '▶', 'Step aside')); ov.classList.add('play'); const h = hands();
  const treeOn = (who, k = 1) => `<g transform="scale(${k})">${who}` + P('M-50-104q-26-54 20-76 30-30 62 0 46 22 18 76-20 22-50 14-30 8-50-14z', '#4f9a5a') + E(0, -118, 27, 26, '#f5cfb1') + face(-114, 26) + C(-40, -140, 6, '#d9322e') + C(38, -156, 6, '#d9322e') + '</g>';
  let x = 380, hx = 560, to = null, c = null, n = 0, t = 0, hit = 0, z = 1.4; const N = 8; mouse2(mx => to = mx);
  const lines = ['He looked straight at the tree. The tree understood.', 'He turned without needing to turn the wheel.', 'He changed his mind about the road. The road was grateful.', 'Now faster. He was nearly four.'];
  await frames(dt => {
    h.read(); t += dt; if (h.x) { to = null; x += h.x * 340 * dt; } else if (to !== null) x += Math.max(-340 * dt, Math.min(340 * dt, to - x)); x = Math.max(40, Math.min(720, x));
    if (!c && (z -= dt) < 0) { if (n >= N) return true; const from = 100 + Math.random() * 560; c = { x: from, y: -70, v: 105 + n * 17, aim: x, turn: 0, hit: 0 }; n++; Snd.fx('horn'); if (n > 1 && n % 2) cap('Yun: “' + lines[(n / 2 | 0) % 4] + '”'); }
    if (c) { c.y += c.v * dt; c.turn += dt; if (c.y < 150) c.aim += (x - c.aim) * Math.min(1, dt * 1.6); c.x += (c.aim - c.x) * Math.min(1, dt * 1.5) + Math.sin(c.turn * 3) * 60 * dt; if (Math.abs(hx - c.x) < 110 && c.y > 60 && c.y < 330) hx += (hx > c.x ? 1 : -1) * 260 * dt; hx = Math.max(-60, Math.min(820, hx));
      if (!c.hit && c.y > 235 && c.y < 322 && Math.abs(c.x - x) < 74) { c.hit = 1; hit++; Snd.fx('creak'); cap(['The tree has apologized to the car.', 'The tree was planted in the wrong place, by enemies.', 'The tree will be spoken to.'][(hit - 1) % 3]); x += x > c.x ? 60 : -60; }
      if (c.y > 470) { c = null; z = .7; } }
    head2(n ? `Aged three and ${n === 1 ? 'one month' : n + ' months'}` : 'Stand like a tree');
    const car = c ? G(c.x, c.y, E(0, 2, 66, 10, '#0003') + `<g transform="rotate(${(c.aim - c.x) * -.06})">${man(0, -22, 'chol', .7)}${royal('un', 74, 90).replace('<rect', '<rect')}${P('M-62-46h124l8 40h-140z', '#c9322e') + R(-54, -40, 108, 8, '#e9625c', 3) + C(-46, -4, 13, '#2b2a2e') + C(46, -4, 13, '#2b2a2e') + C(-52, -26, 7, '#ffe08a') + C(52, -26, 7, '#ffe08a') + T(0, -14, 15, 'CAR', '#fff')}</g>`) : '';
    const lean = c && Math.abs(c.x - x) < 150 && c.y > 90 ? (x > c.x ? 6 : -6) : 0, b = [[318, G(x, 318, `<g transform="rotate(${lean})">${treeOn(hero())}</g>`)], [300, G(hx, 300, treeOn(Who.hana(), .8))], [c ? c.y : 0, car]].sort((a, d) => a[0] - d[0]).map(a => a[1]).join(''); put2('#rd', b); return false;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok'); head2(hit ? 'Not one crash' : 'He steered round everything'); cap(hit ? `The trees were bumped ${hit === 1 ? 'once' : hit + ' times'}. Nobody was driving at the time.` : 'Yun: “Beautiful. You’d hardly have known the trees were helping.”'); await done2('He was so good at it');
}
async function yachtTask() {
  page2('And at nine, he races a yacht', wall3('#bfe0ea', '#4f93b4', 150) + '<g id="se"></g>', 'He beat the head of a foreign yacht company. You are the foreigner. You must be very good, and lose.', `<button class="full" data-m="a">Hold to sail<s></s></button>`); ov.classList.add('play'); const h = hands();
  let m = 0, b = -40, vm = 0, vb = 0, t = 0, k = 0, last = -9, over = 0; const bar = q2('.moves s'); bar.style.transformOrigin = '0 0';
  const boat = (c, sail, who) => P('M-86-6h172l-26 34h-120z', c) + L('M0-6V-150', '#8a5c3b', 6) + P('M8-146q72 60 66 128H8z', sail) + P('M-8-130q-44 50-50 112h50z', '#fffaf0') + who;
  const said = (s) => { if (t - last > 3) { last = t; cap(s); } };
  await frames(dt => {
    h.read(); t += dt; const want = 95 + Math.sin(t * .9) * 60 + Math.sin(t * 2.3) * 34; vm += (Math.max(4, want) - vm) * Math.min(1, dt * 2); vb += ((h.hold || h.x > .4 ? 190 : 6) - vb) * Math.min(1, dt * 2.6); m += vm * dt; b += vb * dt; if (m - b > 330) b = m - 330;
    const gap = m - b, good = gap > 6 && gap < 135; if (good) k += dt / 19; else if (gap <= 6) { over += dt; b = Math.min(b, m + 46); said(['You are winning. Look at the view, or something.', 'Yun: “The foreigner is confused about which way is second.”', 'Slower! Foreigners know when to stop.'][Math.floor(t) % 3]); } else said(['Closer! He can’t beat somebody who isn’t there.', 'Yun: “A better foreigner, please. This one makes it look easy.”'][Math.floor(t) % 2]); if (good && t > 5) said(['Neck and neck, with one neck in front.', 'What a race! Nobody knows who’ll win, except everybody.', 'He isn’t even looking. It’s a portrait.'][Math.floor(t / 4) % 3]);
    head2(gap <= 6 ? 'Slow down!' : gap < 135 ? 'Nearly beating him' : 'Catch up!'); bar.style.transform = `scaleX(${Math.min(1, k)})`; const c = m - 60, wv = (y, s) => [...Array(16)].map((_, i) => { const x = ((i * 130 - c * s) % 2080 + 2080) % 2080 - 660; return L(`M${x} ${y}q20-9 40 0t40 0`, '#ffffff77', 5); }).join('');
    put2('#se', [...Array(4)].map((_, i) => P(`M${((i * 420 - c * .15) % 1680 + 1680) % 1680 - 460} 152q90-70 200 0z`, '#8fb58c')).join('') + wv(178, .5) + G(440, 216 + Math.sin(t * 2.4) * 5, `<g transform="rotate(${Math.sin(t * 1.7) * 3}) scale(.92)">${boat('#d9322e', '#ffd34d', G(-44, -2, `<g transform="scale(.74)">${royal('un', 74, 90)}</g>`))}</g>`) + wv(236, .8) + G(440 - gap, 300 + Math.sin(t * 2.1 + 1) * 6, `<g transform="rotate(${Math.sin(t * 1.9 + 2) * 3})">${boat('#35507e', '#e8f0f4', G(-46, 6, `<g transform="scale(.76)">${hero()}</g>` + P('M-24-116h48l-6-26h-36z', '#23262e') + R(-32, -118, 64, 7, '#23262e', 3) + L('M-14-82q14-9 28 0', '#6b4a34', 6)))}</g>`) + wv(322, 1.2)); return k >= 1;
  });
  h.off(); Snd.fx('ok'); head2('He wins, by a very little!'); cap('Yun: “Bora, that was a wonderful loss.” The foreigner’s mustache may go back in the drawer, with the Americans.'); await done2('Well sailed, Marshal'); closeOv();
}
async function playTask() { await foldTask(); await birthTask(); await driveTask(); await yachtTask(); }

// ---- volunteering, freely ----
formTask = async function () {
  const L4 = ['Polishing the Juche Tower', 'Collecting iron', 'Moving stones', 'Anything else'], back3 = ['The tower has already been told you’re coming.', 'Iron is optional, in that you opted for it.', 'Stones have been chosen by you.', 'That’s only there in case there is anything else.']; let sel = 0, off = -1, t = 0, tries = 0, sign = 0, mode = 0;
  page2('Volunteer form', wall3('#8f5638', '#7d4a30', 900) + '<g id="fm"></g>', 'You have decided, by yourself, to volunteer for all of these.', BTN('up', '▲', 'Up') + BTN('a', '', 'Untick') + BTN('down', '▼', 'Down')); ov.classList.add('form3'); const h = hands();
  const name = [['M300 250v34M300 268h24M324 250v34', 60], ['M344 262h0M340 284h52M366 284v-14', 70], ['M420 250v34q22 0 26-6M462 246v44M462 268h14', 100]];
  const draw = () => put2('#fm', R(150, 0, 470, 326, '#0003', 3, 'transform="translate(7 8) rotate(-1 380 160)"') + `<g transform="rotate(-1 380 160)">${R(150, 0, 470, 326, '#fffaf0', 3) + T(385, 36, 21, 'I, Bora, have decided by myself to volunteer for', '#3a2430') + L4.map((s, i) => (sel === i && !mode ? R(166, 56 + i * 42, 438, 38, '#ffe9a8', 5) : '') + R(182, 63 + i * 42, 24, 24, '#fff', 3, 'stroke="#3a2430" stroke-width="3"') + (off === i ? '' : L(`M187 ${74 + i * 42}l7 8 14-20`, '#d9322e', 5)) + `<text x="224" y="${83 + i * 42}" font-size="21" fill="#3a2430" font-family="Gowun Batang,serif">${s}</text>`).join('') + L('M230 296H560', '#3a2430', 2, 'stroke-dasharray="3 5"') + T(180, 294, 15, 'signed', '#8c7a70') + `<text x="250" y="288" font-size="50" fill="#ddd2c4" font-family="Gowun Batang,serif" letter-spacing="26">보라</text>` + (mode ? `<svg x="0" y="0" width="${250 + sign * 160}" height="330" viewBox="0 0 ${250 + sign * 160} 330"><text x="250" y="288" font-size="50" fill="#25407c" stroke="#25407c" font-family="Gowun Batang,serif" letter-spacing="26">보라</text></svg>` + G(250 + sign * 160, 262 + Math.sin(sign * 40) * 16, P('M0 0l10-26 34-52 14 10-36 52z', '#3a3a46') + P('M0 0l10-26 12 8z', '#e9c9a8')) : '')}</g>`);
  draw(); await frames(dt => { h.read(); t += dt; if (h.dir === 'up' || h.dir === 'down') { sel = (sel + (h.dir === 'up' ? 3 : 1)) % 4; Snd.fx('click'); } if (h.a && off < 0 && t > .3) { off = sel; t = 0; tries++; Snd.fx('peel'); } if (off >= 0 && t > .8) { cap(back3[off]); off = -1; Snd.fx('pop'); if (tries > 1) { draw(); return true; } } draw(); return false; });
  mode = 1; await pause2(1.4); head2('Sign it freely'); cap('It has been signed already, very lightly. Hold on, and go over it.'); q2('.moves').innerHTML = '<button class="full" data-m="a"><i>▶</i>Hold to sign</button>'; h.on();
  await frames(dt => { h.read(); if (h.hold || h.x > .4) { sign += dt / 2.6; if (Math.random() < .3) Snd.fx('pen'); } draw(); return sign >= 1; }); sign = 1.1; draw(); h.off(); Snd.fx('stamp'); head2('A perfect match!'); cap('It is dated yesterday.'); await done2('Hand it in, freely'); closeOv();
};

// ---- who will have done what ----
marketTask = async function () {
  const who = { eunbi: 'Eun-bi', chol: 'Chol', hana: 'Hana', min: 'Min-ho', bora: 'You' }, K = Object.keys(who), got = {}, X = [92, 236, 380, 524, 668]; let sel = 2, card = 0, t = 0;
  const no = {
    eunbi: { late: 'I ring the bell. If I’m late, everyone’s late.', scarf: 'I won the Scarf Prize. They’d have to ask for it back.', hand: 'I’ve been proud of my handwriting three weeks running. People will think I’m proud.' },
    chol: { late: 'I’ve been late twice already. The third one’s a different form.', hum: 'I was asleep for the singing. Please don’t bring up the singing.', hand: 'I haven’t got a pencil. They’d ask what I was proud with.', pencil: 'I haven’t got a pencil.' },
    hana: { late: 'I walk in with Teacher Yun. Then we’d both be late.', scarf: 'Teacher Yun ties my scarf!', laugh: 'I never know which bit’s the joke.' },
    min: { scarf: 'But I didn’t do that one.', hum: 'I didn’t, though. I can’t hum. There’s a gap.', hand: 'Have you seen my handwriting?', pencil: 'It’s about this long. I’d never.', laugh: 'I laughed after. I had to have it explained.' },
    bora: { late: 'You were on time. You were on time five times, counting Thirty-seven.', scarf: 'Grandma ties your scarf. That’s Grandma’s fault, and Grandma is not in this class.' }
  };
  const yes = { eunbi: 'Oh, that’s nice. That’s small.', chol: 'Mm. That’ll do. Is it over?', hana: 'I’ll practice being sorry!', min: 'I was late! That’s true, that one. It was a lot more than one, though.', bora: 'Yours! You can feel yourself starting to have done it.' };
  page2('Share out the faults', wall3('#efdfb2', '#d6bf94', 200) + '<g id="mk3"></g>', 'Everyone needs one small fault for this evening. It has to be something they might have done.', BTN('up', '▲', 'Another fault') + BTN('left', '◀', 'Left') + BTN('a', '', 'Offer it') + BTN('right', '▶', 'Right')); ov.classList.add('market'); const h = hands(), rest = () => Object.keys(FAULTS).filter(c => !Object.values(got).includes(c));
  const wide3 = s => { const w = s.split(' '), a = w.slice(0, Math.ceil(w.length / 2)).join(' '); return [a, w.slice(Math.ceil(w.length / 2)).join(' ')]; };
  const draw = () => put2('#mk3', K.map((k, i) => G(X[i], 262, `<g transform="scale(${k === 'hana' ? 1.02 : .95})">${k === 'bora' ? hero() : Who[k]()}</g>`) + (got[k] ? G(X[i], 268, R(-62, 0, 124, 48, '#fffaf0', 4) + wide3(FAULTS[got[k]][0]).map((s, j) => T(0, 20 + j * 20, 15.5, s, '#d9322e')).join('')) : T(X[i], 292, 16, k === 'bora' ? 'You' : who[k], '#6b5a56'))).join('') + G(X[sel], 74 + Math.sin(t * 4) * 3, R(-78, -52, 156, 74, '#0002', 6, 'transform="translate(4 5)"') + R(-78, -52, 156, 74, '#fff6cf', 6, 'stroke="#d9322e" stroke-width="4"') + wide3(FAULTS[rest()[card % rest().length]][0]).map((s, j) => T(0, -20 + j * 26, 20, s, '#3a2430')).join('') + P('M-12 22h24l-12 16z', '#d9322e')));
  await frames(dt => {
    h.read(); t += dt; if (h.dir === 'left') { sel = (sel + 4) % 5; Snd.fx('click'); } if (h.dir === 'right') { sel = (sel + 1) % 5; Snd.fx('click'); } if (h.dir === 'up') { card++; Snd.fx('pop'); } if (h.dir === 'down') { card += rest().length - 1; Snd.fx('pop'); }
    if (h.a && t > .3) { const c = rest()[card % rest().length], w = K[sel], own = w === 'bora'; if (no[w][c]) { Snd.fx('click'); cap(own ? no[w][c] : `${who[w]}: “${no[w][c]}”`); } else { const had = got[w]; got[w] = c; Snd.fx('ok'); if (K.every(k => got[k])) { cap(own ? yes[w] : `${who[w]}: “${yes[w]}”`); return true; } card = had ? rest().indexOf(had) : 0; cap(own ? yes[w] : `${who[w]}: “${yes[w]}”`); } }
    draw(); return false;
  });
  h.off(); const last = q2('#mk3'); last.innerHTML = K.map((k, i) => G(X[i], 262, `<g transform="scale(.95)">${k === 'bora' ? hero() : Who[k](0)}</g>`) + G(X[i], 268, R(-62, 0, 124, 48, '#fffaf0', 4) + wide3(FAULTS[got[k]][0]).map((s, j) => T(0, 20 + j * 20, 15.5, s, '#d9322e')).join(''))).join(''); await pause2(1.6); head2('Everybody has done something'); cap('Everyone has done something wrong. What a relief!'); await done2('That’s everyone'); closeOv(); return got;
};

// ---- stones ----
stonesTask = async function () {
  const N = 16, Q = []; let made = 0, moved = 0, t = 0, next = .6, hold3 = 0, fly = null, heap = 0;
  const bg = wall3('#cfdcd8', '#b9ab7c', 210), three3 = () => man(140, 290, 'chol', 1.05) + G(640, 296, `<g transform="scale(1.05)">${Who.min()}</g>`);
  page2('Pass the stones along', bg + '<g id="sn"></g>', 'Take each stone as it reaches you, and pass it on.', BTN('left', '◀', 'Take it') + BTN('right', '▶', 'Pass it on')); ov.classList.add('stones'); const h = hands();
  const say3 = { 4: 'Min-ho: “That one’s got a line on it.”', 8: 'The target has been reached! The target is now higher.', 13: 'Min-ho: “That one’s got a line on it as well.”', 15: 'Min-ho: “I think it’s the same one.”' };
  await frames(dt => {
    h.read(); t += dt; if (made < N && (next -= dt) < 0) { next = Math.max(.62, 1.35 - made * .05); Q.push({ id: made++ % 9 + 1, k: 0 }); } Q.forEach(q => q.k = Math.min(1, q.k + dt / .75)); const ready = Q.filter(q => q.k >= 1);
    if (h.dir === 'left' && !hold3) { if (ready.length) { hold3 = ready[0].id; Q.splice(Q.indexOf(ready[0]), 1); Snd.fx('pop'); } else cap('Eager! The stone isn’t here yet.'); }
    if (h.dir === 'right' && hold3) { fly = { id: hold3, k: 0 }; hold3 = 0; moved++; Snd.note(196, Snd.now(), .2, .18, 'sine'); if (say3[moved]) cap(say3[moved]); }
    if (fly && (fly.k += dt / .45) >= 1) fly = null; if (ready.length > 3 && once(S.f, 'heap')) cap('They’re piling up on your shoes. Chol passes them with both eyes shut.');
    q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', b.dataset.m === (hold3 ? 'right' : ready.length ? 'left' : ''))); head2(`Stones moved: ${moved} of ${moved < 8 ? 8 : N}`);
    const arc = (a, b, k, y0 = 226, up = 66) => [a + (b - a) * k, y0 - Math.sin(k * Math.PI) * up]; let r = 0;
    put2('#sn', three3() + G(390, 306, `<g transform="scale(1.12)">${hero()}</g>`) + Q.map(q => { const [x, y] = q.k < 1 ? arc(180, 330, q.k, 226 + 0) : [330 - r % 2 * 16, 300 - r++ * 26]; return G(x, y, stoneArt(q.id, 1.25)); }).join('') + (hold3 ? G(398, 226, stoneArt(hold3, 1.35)) : '') + (fly ? G(...arc(420, 610, fly.k), stoneArt(fly.id, 1.3)) : '')); return moved >= N && !fly;
  });
  h.off(); const kids = [...Array(18)].map((_, i) => { const a = i / 18 * Math.PI * 2 + Math.PI / 2, x = 380 + Math.cos(a) * 320, y = 160 + Math.sin(a) * 100; return [y, G(x, y + 26, `<g transform="scale(.6)">${i === 0 ? hero() : i === 1 ? Who.chol() : i === 17 ? Who.min() : [Who.eunbi, Who.hana, Who.chol][i % 3]()}</g>`)]; }).sort((a, b) => a[0] - b[0]).map(a => a[1]).join('');
  page2(`Stones moved: ${moved}`, wall3('#b9ab7c', '#b9ab7c', 900) + E(380, 160, 270, 78, '#a99b6c') + kids + '<g id="rg"></g>', 'The line goes all the way round. It’s very efficient. The stones never have to be put down.'); let z = 0, out = 0; q2('.moves').innerHTML = '<button class="full">How wonderful</button>'; q2('.moves button').onclick = () => out = 1;
  await frames(dt => { z += dt; put2('#rg', [...Array(9)].map((_, i) => { const a = z / 4.6 + i / 9 * Math.PI * 2; return G(380 + Math.cos(a) * 290, 146 + Math.sin(a) * 86, stoneArt(i + 1, .72)); }).join('')); return z > 1 && (out || Game.pad.aNew); }); Snd.fx('pop');
  page2('Here’s the one with the line on it', bg + three3() + G(390, 306, `<g transform="scale(1.12)">${hero()}</g>`) + '<g id="sn"></g>', '', BTN('right', '▶', 'Pass it on') + BTN('down', '▼', 'Put it down')); put2('#sn', G(398, 226, stoneArt(4, 1.45))); const h2 = hands(); let pick = ''; await pause2(.4); await frames(() => { h2.read(); pick = h2.dir === 'right' ? 'pass' : h2.dir === 'down' ? 'down' : ''; return !!pick; }); h2.off();
  if (pick === 'down') { music(.06, .3); head2(''); q2('.moves').innerHTML = ''; ov.classList.add('still'); put2('#sn', G(470, 312, stoneArt(4, 1.45))); cap(''); await pause2(1.8); cap('Nobody is holding a stone.'); await pause2(3); cap('Chol has sat down. So have eleven others.'); await pause2(3.4); music(.5, .1); ov.classList.remove('still'); cap('For ten seconds there was no stone. This has been entered as a stone.'); Snd.fx('ok'); await done2('Lovely'); }
  else { cap('It’ll be back in a minute!'); Snd.fx('ok'); await pause2(1.8); }
  closeOv(); return { moved, down: pick === 'down' };
};

// ---- iron ----
ironTask = async function () {
  const I = { nail: ['A nail', .1], bell: ['Bicycle bell', .3], hinge: ['Gate hinge', .4], ladle: ['Ladle', .4], medal: ['Last year’s medal', .2], lever: ['Pump handle', 1.6], pot: ['Hana’s pot', 2], weight: ['The weight', 0] }, K = Object.keys(I);
  const line = { nail: 'A nail. It was holding something up, but nobody can remember what.', bell: 'It rings when you put it on the scale. Goodbye!', hinge: 'From the school gate. The gate is very nearly still a gate.', ladle: 'It has always wanted to be a tractor.', medal: 'Last year’s medal for collecting iron. It is mostly looking forward to it.', lever: 'From the pump. The pump wasn’t using it.', pot: 'Hana: “Mom said it’s all right. We’ve got the lid.”' };
  const art = { nail: L('M0 0v-26M-7-26h14', '#5b6266', 5), bell: P('M-18 0q0-26 18-26t18 26z', '#9aa3a8') + C(0, -28, 4, '#5b6266'), hinge: R(-20, -22, 18, 22, '#6d6a66', 2) + R(2, -22, 18, 22, '#6d6a66', 2) + L('M0-26V2', '#4b4846', 5), ladle: L('M-20-34L6-8', '#7d8488', 6) + P('M-6-12h32q-2 16-16 16T-6-12z', '#7d8488'), medal: P('M-10-44h20l-4 20h-12z', '#d9322e') + C(0, -14, 14, '#9aa3a8') + T(0, -9, 13, '★', '#fff'), lever: L('M-28-4L20-24q10-4 14 6', '#4f6f7a', 9), pot: potArt(0, -10, .62), weight: R(-24, -40, 48, 40, '#3b4043', 5) + R(-8, -52, 16, 13, '#3b4043', 3) + T(0, -13, 20, '5', '#fff') };
  const on = new Set(); let sel = 0, t = 0, tilt = 1, trick = 0, z = 0, idle3 = 0; const total = () => [...on].reduce((a, k) => a + I[k][1], 0) + (trick ? 5 : 0);
  page2('Five kilos of iron', wall3('#cfdcd8', '#b9ab7c', 206) + '<g id="ir"></g>', 'Eun-bi: “Five kilos each. It’s voluntary, so nobody’s ever brought less.”', BTN('left', '◀', 'Left') + BTN('a', '', 'On or off') + BTN('right', '▶', 'Right')); ov.classList.add('iron'); const h = hands();
  await frames(dt => {
    h.read(); t += dt; idle3 += dt; if (h.dir === 'left') { sel = (sel + 7) % 8; Snd.fx('click'); } if (h.dir === 'right') { sel = (sel + 1) % 8; Snd.fx('click'); }
    if (h.a && t > .3) { const k = K[sel]; if (k === 'weight') { if (on.has('pot')) cap('The weight is quite happy where it is.'); else { trick = 1; Snd.fx('clank'); cap('The weight is made of iron. It weighs exactly five kilos.'); } } else if (on.has(k)) { on.delete(k); Snd.fx('pop'); cap(k === 'pot' ? 'Hana: “Oh. Are you sure?”' : 'Back off the scale.'); } else { on.add(k); Snd.fx('clank'); cap(line[k]); } idle3 = 0; }
    if (on.size === 6 && !on.has('pot') && !trick && idle3 > 2.6) { idle3 = -8; cap('Everything but the pot comes to three kilos. Min-ho is looking at the other side. “What’s that weight made of?”'); }
    const w = total(), met = w >= 4.99; tilt += ((trick ? -1 : Math.max(-1, Math.min(1, (5 - w) / 3))) - tilt) * Math.min(1, dt * 5); z = met ? z + dt : 0; head2(`${I[K[sel]][0]} · ${w.toFixed(1)} of 5 kilos`); const yl = 46 - tilt * 30, yr = 46 + tilt * 30;
    put2('#ir', R(374, 10, 12, 196, '#4b5358', 3) + L(`M210 ${yl}L550 ${yr}`, '#4b5358', 10) + L(`M210 ${yl}l-62 100M210 ${yl}l62 100M550 ${yr}l-62 100M550 ${yr}l62 100`, '#6d7478', 2.500) + [...on, ...(trick ? ['weight'] : [])].map((k, i) => G(156 + i % 4 * 36, yl + 100 - (i / 4 | 0) * 30, `<g transform="scale(.85)">${art[k]}</g>`)).join('') + (trick ? '' : G(550, yr + 100, art.weight)) + [[210, yl], [550, yr]].map(([x, y]) => P(`M${x - 84} ${y + 100}h168q-10 24-40 24h-88q-30 0-40-24z`, '#c9a24a')).join('')
      + K.map((k, i) => { const x = 60 + i * 91, off = on.has(k) || k === 'weight'; return (sel === i ? R(x - 44, 232, 88, 86, '#ffe9a8', 8) : '') + (off ? '' : G(x, 288, `<g transform="scale(${sel === i ? 1.1 : .95})">${art[k]}</g>`)) + (k === 'weight' ? P(`M${x - 8} 284l8-36 8 36z`, '#d9322e', `transform="rotate(-24 ${x} 270)"`) : '') + (sel === i ? T(Math.max(90, Math.min(670, x)), 227, 21, I[k][0], '#3a2430') : ''); }).join('') + man(700, 206, 'eunbi', .62) + man(60, 206, 'hana', .7)); return met && z > 1.4;
  });
  h.off(); const r = { pot: on.has('pot'), kg: total() }; Snd.fx('ok'); head2('Target met!'); cap(r.kg > 5.01 ? `Eun-bi: “${r.kg.toFixed(1)} kilos. That’s… is that the…” She looks at the empty side for some time. “Over target.”` : 'Eun-bi: “Five exactly. Thank you, Hana. It’s a very good pot.” Hana is given a medal, to cook in.'); await done2('Voluntarily!'); closeOv(); return r;
};

// ---- making the kite. Nobody is keeping score up here. ----
buildTask = async function () {
  const K3 = (o = {}) => `<g transform="translate(380 158) scale(2.5)">` + (o.face ? R(-45, -58, 90, 116, '#ffd34d', 2) + smile(0, -6, 2.4) : `<path fill-rule="evenodd" d="M-45-58h90v116h-90z${o.hole ? 'M0-17a17 17 0 1 0 .01 0z' : ''}" fill="#f9f4e6" stroke="#d8cdb6" stroke-width="2"/>` + [-46, -36, -26, 26, 36, 46].map(y => L(`M-44 ${y}h88`, '#9dbbd6', 1.2)).join('') + [-16, -6, 4, 14].map(y => L(o.hole ? `M-44 ${y}h23M21 ${y}h23` : `M-44 ${y}h88`, '#9dbbd6', 1.2)).join('') + L('M-32-57v114', '#e2a39c', 1.2)
    + ['7 × 6 = 42', '8 × 4 = 32', '9 × 3 = 26'].map((t, i) => `<text x="-28" y="${-39 + i * (i > 1 ? 34 : 10)}" font-size="8.5" fill="#4a5a7a" opacity=".8" font-family="Gowun Batang,serif">${t}</text>`).join('') + `<text x="24" y="52" font-size="9" fill="#c0443c" font-family="Gowun Batang,serif">9/10</text>`)
    + (o.cut ? L([...Array(Math.ceil(o.cut * 40))].map((_, i) => `${i ? 'L' : 'M'}${(17 * Math.sin(i / 40 * 6.283)).toFixed(1)} ${(-17 * Math.cos(i / 40 * 6.283)).toFixed(1)}`).join(''), '#6b5648', 1.6) + G(17 * Math.sin(o.cut * 6.283), -17 * Math.cos(o.cut * 6.283), P('M0 0l5-13 6 1-6 13z', '#9aa3a8') + R(5, -27, 7, 15, '#6b4a34', 2)) : '')
    + (o.tear ? P('M22-59h24v24z', '#a9b27d') : '') + (o.patch ? P('M20-59h26v24l-25-2z', '#d9322e') + L([...Array(o.sewn || 0)].map((_, i) => `M${22 + i * 4} ${-38 + (i % 2) * 2}l3 ${i % 2 ? -3 : 3}`).join(''), '#fff', 1.4) : '') + (o.art ? `<image href="${o.art}" x="-45" y="-58" width="90" height="116"/>` : '') + (o.st ? o.st.map(a => `<g transform="rotate(${a})">${L('M0-70V-17M0 17V70', '#b08a4a', 3.4)}</g>`).join('') : '') + '</g>';
  const bg = wall3('#c9cfb6', '#a9b27d', 230), show = (o, c, b) => { page2('', bg + `<g id="kt">${K3(o)}</g>`, c, b); ov.classList.add('still', 'kite3'); }, one = (words) => done2(words);
  show({ face: 1 }, 'The sun, off its sky.', ''); await one('Turn it over'); Snd.fx('peel');
  show({}, '“It’s got sums on the back. It’s somebody’s exercise book. They got nine out of ten.”', ''); await one('“I wonder who they were.”');
  // the hole: go round with the stick, and it has to join up
  show({}, '“It needs a hole, so the wind can get through. If you don’t give it one, it makes one. Go round.”', BTN('a', '', 'Hold to cut')); let h = hands(), cut = 0, a0 = null, ms = null; mouse2((x, y) => ms = [x, y]);
  await frames(dt => { h.read(); const p = h.x || h.y ? [h.x, h.y] : ms ? [(ms[0] - 380) / 60, (ms[1] - 158) / 60] : null; if (p && Math.hypot(...p) > .5) { const a = Math.atan2(p[1], p[0]); if (a0 !== null) { let d = a - a0; if (d > Math.PI) d -= 6.283; if (d < -Math.PI) d += 6.283; cut += Math.min(.12, Math.abs(d)) / 6.283 * .62; } a0 = a; } if (h.hold) cut += dt / 4; if (cut > .55 && cut < .6) cap('“Keep going round. It has to join up.”'); put2('#kt', K3({ cut: Math.min(1, cut) })); return cut >= 1; }); h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('peel');
  const st = [-20, 8]; for (let i = 0; i < 2; i++) { show({ hole: 1, st: st.slice(0, i + 1) }, i ? '“And the other one. However you think.”' : '“Two sticks, crossed. Turn it till you like it.”', BTN('left', '◀', 'Turn') + BTN('a', '', 'Like that') + BTN('right', '▶', 'Turn')); h = hands(); let t = 0; if (i) st[1] = -st[0] + 12; await frames(dt => { h.read(); t += dt; st[i] = Math.max(-88, Math.min(88, st[i] + h.x * 70 * dt)); put2('#kt', K3({ hole: 1, st: st.slice(0, i + 1) })); return t > .4 && h.a; }); h.off(); Snd.fx('pop'); }
  show({ hole: 1, st, tear: 1 }, '“Is it straight?” “Not very.” “That’s all right. Oh. The corner’s torn. What have we got that’s cloth?”', ''); await one('He bites the end off his scarf'); Snd.fx('peel');
  show({ hole: 1, st, patch: 1 }, '“It’s only the end. Nobody looks at the end.” In, and out.', BTN('down', '▼', 'In') + BTN('up', '▲', 'Out')); h = hands(); let sewn = 0; await frames(() => { h.read(); if (h.dir === (sewn % 2 ? 'up' : 'down')) { sewn++; Snd.fx('pen'); put2('#kt', K3({ hole: 1, st, patch: 1, sewn })); } q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', b.dataset.m === (sewn % 2 ? 'up' : 'down'))); return sewn >= 6; }); h.off(); await pause2(.6);
  // the one thing in the game that is up to you
  page2('', bg + `<g transform="translate(380 158) scale(2.5)">${kiteArt('', 0)}</g><foreignObject x="267" y="13" width="226" height="290"><canvas xmlns="http://www.w3.org/1999/xhtml" width="360" height="464" style="width:226px;height:290px;display:block"></canvas></foreignObject><g id="cu" pointer-events="none"></g>`, '“There’s a bit of charcoal. Do you want to put something on it? I don’t mind what.”', BTN('a', '', 'Hold to draw') + BTN('wipe', '', 'Rub it out') + BTN('go', '', 'That’s it')); ov.classList.add('still', 'kite3', 'draw3');
  const cv = q2('canvas'), x = cv.getContext('2d'); x.strokeStyle = '#3b3436'; x.lineWidth = 9; x.lineCap = x.lineJoin = 'round'; let c = [180, 330], was = null, any = false, mdown = 0, act3 = '', row = 0, ready = 0, dirWas = ''; const btns = [...q2('.moves').querySelectorAll('button')]; btns[1].onclick = () => act3 = 'wipe'; btns[2].onclick = () => act3 = 'go';
  const loc = (mx, my) => [(mx - 267) / 226 * 360, (my - 13) / 290 * 464]; const sv = q2('.scene svg'), mv = e => { if (e.target.closest('.moves')) return; const m = sv.getScreenCTM(); c = loc((e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d); if (e.type === 'pointerdown') { mdown = 1; was = null; } if (mdown) dot(); }, muf = () => { mdown = 0; was = null; };
  const dot = () => { const p = c.slice(); x.beginPath(); x.moveTo(...(was || [p[0] - .1, p[1]])); x.lineTo(...p); x.stroke(); was = p; any = true; }; ov.onpointerdown = ov.onpointermove = mv; addEventListener('pointerup', muf); let aHeld = 0; btns[0].onpointerdown = () => aHeld = 1;
  await frames(dt => {
    ready += dt; const p = Game.pad, l = Math.hypot(p.x, p.y), dn = p.a && row === 0 && ready > .5; const dir = l > .5 ? (Math.abs(p.x) > Math.abs(p.y) ? (p.x < 0 ? 'l' : 'r') : p.y < 0 ? 'u' : 'd') : '';
    if (!row) { if (l) { c[0] += p.x * 260 * dt; c[1] += p.y * 260 * dt; if (c[1] > 520) { row = 2; c[1] = 440; } c[0] = Math.max(-40, Math.min(400, c[0])); c[1] = Math.max(-20, c[1]); if (dn) dot(); } if (dn && !was) dot(); if (!dn && !mdown) was = null; }
    else { if (dir !== dirWas) { if (dir === 'l') row = Math.max(1, row - 1); if (dir === 'r') row = Math.min(2, row + 1); if (dir === 'u') { row = 0; c[1] = 400; } } if (p.aNew) act3 = row === 1 ? 'wipe' : 'go'; } dirWas = dir; btns.forEach((b, i) => b.classList.toggle('on', Game.pad.on && i === row));
    put2('#cu', G(267 + c[0] / 360 * 226, 13 + c[1] / 464 * 290, P('M0 0l6-14 16-24 9 6-16 24z', '#3b3436'))); if (act3 === 'wipe') { x.clearRect(0, 0, 360, 464); any = false; act3 = ''; Snd.fx('sweep'); } return act3 === 'go';
  }); removeEventListener('pointerup', muf); ov.onpointermove = ov.onpointerdown = null;
  let art = ''; if (any) { x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(180, 232, 70, 0, 7); x.fill(); const s = document.createElement('canvas'); s.width = 180; s.height = 232; s.getContext('2d').drawImage(cv, 0, 0, 180, 232); art = s.toDataURL('image/png'); }
  show({ hole: 1, st, patch: 1, sewn: 6, art }, any ? '“I like it. I don’t know what it is, but I like it.”' : '“Plain’s good. You can see it better.”', '<button class="full" data-m="a">Hold to tie the string<s></s></button>'); h = hands(); let k = 0; const bar = q2('.moves s'); await pause2(.5);
  await frames(dt => { h.read(); if (h.hold) k += dt / 2.6; else { if (k > .15 && k < .9) cap('“Tighter than that. It’s got to go a long way.”'); k = Math.max(0, k - dt); } bar.style.transform = `scaleX(${k})`; return k >= 1; }); h.off();
  show({ hole: 1, st, patch: 1, sewn: 6, art }, S.knows ? '“The string’s from Uncle Pak. He said it was only good for one thing.”' : '“The string’s from the man on the bench. He said it was only good for one thing.”', ''); await one('Stand up in the wind'); closeOv(); return art;
};

// ---- the evening: a fault has to be the right size ----
confessTask = async function (fault) {
  const A = [['It made me feel', [['a bit sorry', -1], ['sorry with my whole face', 0], ['unworthy of chairs', 2]]], ['I noticed it', [['just now', -1], ['during a song', 0], ['in a dream, and woke the whole building', 1]]], ['From now on I will', [['try', -2], ['improve by four percent', 0], ['write it out two hundred times', 1]]]], pick = [0, 2, 0]; let row = 0, t = 0, needle = 0, done3 = 0, msg = '';
  page2('Share your fault', wall3('#c9b189', '#a9764c', 900) + '<g id="cf"></g>', 'A good fault is big enough to be sorry for, and small enough to go home after.', BTN('up', '▲', 'Up') + BTN('left', '◀', 'Smaller') + BTN('a', '', 'Share it') + BTN('right', '▶', 'Bigger') + BTN('down', '▼', 'Down')); ov.classList.add('confess'); const h = hands(), sum = () => pick.reduce((a, p, i) => a + A[i][1][p][1], 0);
  await frames(dt => {
    h.read(); t += dt; const was = pick.join(); if (h.dir === 'up') { row = (row + 2) % 3; Snd.fx('click'); } if (h.dir === 'down') { row = (row + 1) % 3; Snd.fx('click'); } if (h.dir === 'left') pick[row] = Math.max(0, pick[row] - 1); if (h.dir === 'right') pick[row] = Math.min(2, pick[row] + 1); const v = sum();
    if (pick.join() !== was) { Snd.fx('pop'); msg = v < 0 ? 'Too small. It’s starting to sound like a boast.' : v > 0 ? 'Too big. That would need a different room.' : 'Perfectly sincere. You can almost remember doing it.'; cap(msg); } needle += (v - needle) * Math.min(1, dt * 7);
    if (h.a && t > .4) { if (!v) return true; Snd.fx('click'); cap(v < 0 ? 'Teacher Yun coughs. A little more sorry, perhaps.' : 'Teacher Yun coughs. A little less sorry, perhaps. Quickly.'); }
    const line = (s, x, y, z, c = '#3a2430') => `<text x="${x}" y="${y}" font-size="${z}" fill="${c}" font-family="Gowun Batang,serif">${s}</text>`;
    put2('#cf', R(90, 0, 580, 238, '#fffaf0', 8) + line(`“${FAULTS[fault][1]}.`, 118, 42, 25, '#d9322e') + A.map((a, i) => (row === i ? R(104, 62 + i * 56, 552, 48, '#ffe9a8', 8) : '') + line(a[0], 118, 93 + i * 56, 20) + line(a[1][pick[i]][0] + '.' + (i === 2 ? '”' : ''), 292, 93 + i * 56, 20, '#1f6f6b') + (row === i ? (pick[i] > 0 ? T(282, 93 + i * 56, 15, '◀', '#d9322e') : '') + (pick[i] < 2 ? T(646, 93 + i * 56, 15, '▶', '#d9322e') : '') : '')).join('') + R(90, 260, 580, 42, '#e98d8b', 10) + R(338, 260, 84, 42, '#3b9a72') + T(210, 288, 20, 'Boasting', '#fff') + T(380, 288, 20, 'Sincere', '#fff') + T(548, 288, 20, 'Another room', '#fff') + R(Math.max(96, Math.min(658, 380 + needle * 88)) - 4, 250, 9, 62, '#3a2430', 4)); return false;
  });
  h.off(); Snd.fx('ok'); closeOv();
};
