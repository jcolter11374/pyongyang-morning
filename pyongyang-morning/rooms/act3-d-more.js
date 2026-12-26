// One more thing to play in act three: a thousand rabbits, of which there are four.
// Schools have been told to breed a thousand rabbits each, for the army (Radio Free Asia, April 2025).

NAMES.jang3 ||= ['The inspector', '검열원']; 
Who.jang3 = (m, down) => E(0, 0, 46, 8, '#0002') + R(-17, -36, 14, 36, '#4c4a52', 4) + R(4, -36, 14, 36, '#4c4a52', 4) + R(-23, -10, 20, 11, '#231d26', 5) + R(3, -10, 20, 11, '#231d26', 5)
  + P('M-34-136q34-12 68 0l6 102q-40 10-80 0z', '#8a7f9c') + P('M6-142q18 1 28 6l6 102q-17 4-31 5z', '#766b88') + L('M0-134v94', '#645a75', 3) + R(-26, -100, 18, 5, '#645a75', 2) + C(16, -116, 5, '#d9322e')
  + L('M33-128q18 34-6 50', '#766b88', 17) + L('M-33-128q-20 34 2 50', '#8a7f9c', 17) + G(-6, -84, R(-20, -14, 40, 26, '#8a3b3b', 3) + R(-16, -11, 32, 20, '#fbf6ec', 1) + L('M-10-5h20M-10 2h14', '#a39a90', 2))
  + (down ? '' : P('M-14-140l14 13 14-13z', '#f3ece2')) + E(0, down ? -158 : -166, 27, 28, '#ecc09c') + P(`M-29 ${down ? -166 : -176}q4-24 29-24t29 24q-14-9-29-9t-29 9z`, '#3b3436') + L(`M-14 ${down ? -158 : -166}h10M4 ${down ? -158 : -166}h10`, '#33222b', 2) + face(down ? -152 : -162, 27, m) + C(-9, down ? -152 : -162, 8, 'none', 'stroke="#33222b" stroke-width="2"') + C(9, down ? -152 : -162, 8, 'none', 'stroke="#33222b" stroke-width="2"');
Bust.jang3 = '-50 -214 100 100';

const FUR = [['#fffaf0', '#f0b8b0'], ['#b98a5c', '#e8b8a0'], ['#8f8a92', '#e0b0b0'], ['#4b4346', '#c08a8a']];
const bunny = (i, k = 1, back) => { const [c, pink] = FUR[i % 4]; return `<g transform="scale(${k})">` + E(0, 0, 24, 4, '#0002') + P('M-9-30q-13-30-6-38 10 0 12 34zM9-30q13-30 6-38-10 0-12 34z', c) + (back ? '' : P('M-9-34q-7-20-4-28 5 2 6 26zM9-34q7-20 4-28-5 2-6 26z', pink)) + E(0, -13, 22, 14, c) + C(0, -25, 15, c) + (back ? C(0, -12, 7, '#fff', 'opacity=".85"') : C(-6, -26, 2.4, '#33222b') + C(6, -26, 2.4, '#33222b') + P('M-3-21h6l-3 3z', '#d97b7b') + E(-11, -20, 3.4, 2.2, '#e58f86', 'opacity=".6"') + E(11, -20, 3.4, 2.2, '#e58f86', 'opacity=".6"') + R(-12, -5, 9, 6, c, 3) + R(3, -5, 9, 6, c, 3)) + '</g>'; };

// The inspector counts from the left, along the front. Bora takes the ones that have been counted round the back.
async function rabbitTask() {
  const N = 10, X = i => 62 + i * 70.5, LOOK = ['“A thousand,” says the inspector, “is a feeling. But I still have to feel it ten times.”', '“This one has a very familiar face.” “They’re all from one family,” says Eun-bi.', '“Did that one just run?” “They’re growing so fast,” says Teacher Yun.', '“White again. Good. White is an orderly color.”', '“This one’s out of breath.” “It’s excited to be counted.”'];
  page2('Rabbits: 0 of 1,000', R(-1800, -900, 4400, 2400, '#a9c9d3') + R(-1800, 60, 4400, 100, '#f0dfb4') + R(-1800, 52, 4400, 10, '#b0564c') + [...Array(34)].map((_, i) => R(-900 + i * 78, 78, 40, 50, '#8ea6b0', 2)).join('') + R(-1800, 158, 4400, 1500, '#d6bf94') + R(-1800, 156, 4400, 6, '#ad9a72') + '<g id="rb"></g>', 'Ten hutches, and four rabbits. When one’s been counted, take it round the back to a hutch that hasn’t.', BTN('left', '◀', 'Left') + BTN('down', '▼', 'Duck') + BTN('a', '', 'Pick up') + BTN('right', '▶', 'Right'), '0 26 760 288');
  ov.classList.add('own', 'rabbits'); const h = hands(), hut = [...Array(N)].map((_, i) => i < 4 ? i : -1); let bx = X(4), hold = -1, from = 0, t = 0, face3 = 1, ix = -90, at = 0, st = 'walk', st2 = 0, n = 0, moves = 0, seen = 0, wait3 = 0, look = 0, next = 9, duck = 0, want = null, wantA = 0, open = -1, lines = 0, looks = 0, end = 0;
  mouse2((x, y, d) => { if (d) { want = x; wantA = 1; if (y > 250) { want = null; wantA = 0; } } });
  const near = () => { const i = Math.round((bx - 62) / 70.5); return i >= 0 && i < N && Math.abs(X(i) - bx) < 30 ? i : -1; };
  await frames(dt => {
    h.read(); t += dt; const low = h.y > .5; duck += ((low ? 1 : 0) - duck) * Math.min(1, dt * 14); const was = bx;
    if (h.x) want = null; if (!low) { if (h.x) bx += h.x * 285 * dt; else if (want !== null) bx += Math.max(-285 * dt, Math.min(285 * dt, want - bx)); } bx = Math.max(20, Math.min(740, bx)); if (Math.abs(bx - was) > .3) face3 = bx > was ? 1 : -1;
    const k = near(), act = h.a || wantA && want !== null && Math.abs(want - bx) < 4; if (act) { wantA = 0; want = null; if (k >= 0) { if (hold < 0 && hut[k] >= 0) { if (open === k) cap('Not that one! He’s got his hand on it.'); else { hold = hut[k]; hut[k] = -1; from = k; Snd.fx('pop'); } } else if (hold >= 0 && hut[k] < 0) { hut[k] = hold; hold = -1; moves++; Snd.fx('peel'); } else if (hold >= 0) cap('Somebody already lives there.'); } }
    // the inspector
    if (look > 0) { look -= dt; if (look < 1.7 && look > .2 && duck < .55 && !end) { look = .2; seen++; Snd.fx('ri'); if (hold >= 0) { const b = [from, 0, 1, 2, 3].find(i => hut[i] < 0); hut[b] = hold; hold = -1; cap(['“What’s that you’ve got?” “A hat.” “Put it back, then. It isn’t cold.”', '“Is that a rabbit?” “It’s a volunteer.” “Then it can walk.”', '“You’re the hat girl.” The rabbit goes back where it came from.'][(seen - 1) % 3]); } else cap(['“What are you doing back there?” “Admiring the backs.”', '“You’re very tall, for a hutch.”', '“I thought I saw a girl.” “It’s a school,” says Teacher Yun.'][(seen - 1) % 3]); } if (look <= 0) next = 6.5 + n % 3 * 1.6; }
    else if (st !== 'end' && at > 0 && (next -= dt) < 0) { look = 2.6; Snd.fx('creak'); if (looks++ < 2) cap('He’s looking up! Duck!'); }
    else if (st === 'walk') { const to = at < N ? X(at) : 900; ix += Math.min(to - ix, 62 * dt); if (to - ix < .5) { st = 'open'; st2 = 0; open = at; Snd.fx('click'); } }
    else if (st === 'open') { st2 += dt; if (hut[at] >= 0 && st2 > .7) { n++; st = 'count'; st2 = 0; wait3 = 0; Snd.fx('ok'); if (n === 1) cap('“One rabbit. I count in hundreds, it’s quicker. One hundred.”'); else if (n % 2 === 0) cap(LOOK[lines++ % LOOK.length]); } else if (hut[at] < 0) { wait3 += dt; if (wait3 > 1 && wait3 - dt <= 1) cap(['“This one’s empty.” “It’s shy,” says Eun-bi. “If you look at your pencil, it comes out.”', '“Nobody’s in.” “It’ll be at a meeting.”', '“Empty.” “It’s resting, from being so many.”'][at % 3]); } }
    else if (st === 'count') { st2 += dt; if (st2 > 1.1) { open = -1; at++; if (at >= N) { st = 'end'; end = .01; } else st = 'walk'; } }
    if (end) end += dt; head2(`Rabbits: ${(n * 100).toLocaleString('en-US')} of 1,000`);
    const B = 176, up = look > 0 && look < 2.1, warn = look >= 2.1;
    let s = G(bx, 222 + duck * 30, (hold >= 0 ? G(0, -146, bunny(hold, .92), `opacity="${1 - duck}"`) : '') + `<g transform="scale(${face3 * .86} ${.86 - duck * .42})">${hero()}</g>` + (hold >= 0 && duck < .3 ? L('M-24-66L-20-140M24-66L20-140', '#fffaf0', 9) : ''));
    s += hut.map((r, i) => { const o = open === i, on = k === i && !end; return G(X(i), B, R(-33, 0, 66, 74, '#a9764c', 4) + P('M-37 3h74l-7-12h-60z', on ? '#ffd34d' : '#7d5136') + R(-26, 8, 52, 54, '#4b3324', 3) + (r >= 0 ? G(0, 60, bunny(r, .8, 0)) : '') + (o ? '' : [-18, -9, 0, 9, 18].map(q => L(`M${q} 9v52`, '#cdb98a', 1.6)).join('') + L('M-26 26h52M-26 44h52', '#cdb98a', 1.6)) + (i < at || i === at && st === 'count' ? C(24, 6, 10, '#4fb286') + L('M19 6l4 4 7-8', '#fff', 3) : '') + R(-28, 74, 9, 18, '#7d5136') + R(19, 74, 9, 18, '#7d5136') + (r >= 0 ? L(`M-16 66q6-9 12 0M4 66q6-9 12 0`, '#8fb08a', 3) : '')); }).join('');
    s += G(ix, 312, `<g transform="scale(.92)">${Who.jang3(0, !up && !warn)}</g>` + (warn ? G(34, -186, C(0, 0, 15, '#fff8ee') + T(0, 8, 24, '?', '#d9322e')) : up ? G(34, -186, C(0, 0, 17, '#d9322e') + T(0, 9, 25, '!', '#fff')) : '') + (st === 'count' ? T(0, -204 - st2 * 14, 24, '+100', '#d9322e', 'stroke="#fff8ee" stroke-width="5" paint-order="stroke"') : ''));
    put2('#rb', s); return end > 1.6;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok'); cap(`A thousand! The order has been carried out. So have the rabbits, ${moves} times.`); await done2('Congratulate all four'); closeOv(); return { moves, seen };
}
X.rabbits = async () => {
  S.next = 'rabbits'; save();
  await say('yun', 'All settled? Good. I didn’t see anything. I was admiring the gate.', 'Before you go. The Youth League has asked every school to raise a thousand rabbits, for the army. And today they’ve sent somebody to count ours.', 'We’ve got four.');
  await ask('yun', 'I don’t want anybody to tell a lie, Bora. I only want the rabbits to be… very present.', ['They’re quick for their size!', 'They could each do several!', 'Like the shoes, this morning!'], 'Hana’s fed them. They think it’s a party.');
  const r = await rabbitTask(); S.f.rabbits = 1; S.f.rseen = r.seen; warm(60); render(1); save();
  await say('jang3', 'A thousand. The regiment will be delighted. It’s asked for four hundred of them on Friday.'); await say('yun', 'We’ve only… just got to know them.'); await say('jang3', 'Send what you can carry. Write four hundred on the box.');
  await say('hana', 'Bora? What are they volunteering for?'); await ask('yun', 'It’s a great honor, Hana. They’re going to keep a soldier’s ears warm.', ['They’ll like that.', 'All of them?', 'I’ll go and shut the hutches.'], 'She has understood it. Look at her. Quick, somebody, ask her what seven eights are.');
  S.next = 'latch'; save(); await X.latch();
};
// Four hutches, one hook each. Nobody asks what you did about it, and nobody ever will.
X.latch = async () => {
  await wait(500); page2('', R(-1800, -900, 4400, 2400, '#8f8672') + R(-1800, 250, 4400, 1400, '#a8966f') + '<g id="rl"></g>', 'There’s a hook on the hutch. It goes up as easily as it goes down.', BTN('up', '▲', 'Lift it') + BTN('down', '▼', 'Leave it down'));
  ov.classList.add('own', 'still'); const draw = o => put2('#rl', R(180, 20, 400, 232, '#8a6444', 6) + P('M160 26h440l-24-40H184z', '#6b4a34') + R(206, 48, 348, 180, '#3f2c22', 4) + [0, 1, 2, 3].map(i => G(252 + i * 86, 224, bunny(i, 1.5))).join('') + (o ? '' : [...Array(12)].map((_, i) => L(`M${222 + i * 29} 48v180`, '#c9b88f', 2.4)).join('') + L('M206 108h348M206 168h348', '#c9b88f', 2.4)) + G(566, 138, C(0, 0, 6, '#33302e') + L(o ? 'M0 0l14-26' : 'M0 0h-26v8', '#33302e', 5)));
  draw(0); const h = hands(); let k = -1, t = 0; await frames(dt => { h.read(); t += dt; if (t > .6 && h.dir) k = h.dir === 'up' ? 1 : h.dir === 'down' ? 0 : -1; return k >= 0; }); h.off(); q2('.moves').innerHTML = ''; Snd.fx(k ? 'click' : 'pop');
  if (k) { draw(1); q2('.cap').textContent = 'Nobody comes out. It’s warm in there, and there’s cabbage. But it’s up.'; } else q2('.cap').textContent = 'It’s a good hook.';
  S.f.hook = k; save(); await wait(3600); ov.className = ''; closeOv(); S.next = ''; save(); await X.toBank();
};
X.toBank = async () => { await say('yun', 'Down to the embankment, then. You volunteered for stones, and iron. Wear your scarf up. There’s a… lot of sunshine coming off that river.'); await go('bank', 420); note('The embankment! Help wherever you like, as long as it’s all of it.'); };
D.yun = (old => async function () { const f = S.f; if (S.scene === 'class' || !f.count || !f.market || f.rabbits) return old.call(this); await X.rabbits(); })(D.yun);

// ---- recess: keeping it up ----
// The jegi, a shuttlecock that's kicked. Whoever it goes to says something while it's in the air. All of it matters for the faults afterwards.
async function jegiTask(lines) {
  const X3 = { Chol: 110, Hana: 262, 'Min-ho': 676 }, KID = { Chol: () => Who.chol(), Hana: () => Who.hana(), 'Min-ho': () => (Who.min || Who.minho)() };
  page2('Kicks: 0', R(-1800, -900, 4400, 2400, '#bfe0ea') + R(-1800, 40, 4400, 230, '#f0dfb4') + R(-1800, 32, 4400, 10, '#b0564c') + [...Array(30)].map((_, i) => R(-900 + i * 92, 74, 54, 78, '#8ea6b0', 3) + L(`M${-873 + i * 92} 74v78`, '#f0dfb4', 5)).join('') + T(380, 62, 22, 'We are happy', '#d9322e') + R(-1800, 262, 4400, 1300, '#cbb58d') + R(-1800, 262, 4400, 8, '#0002') + '<g id="jg"></g>', 'Get under it, and kick it just before it lands.', BTN('left', '◀', 'Left') + BTN('a', '', 'Kick') + BTN('right', '▶', 'Right'));
  ov.classList.add('own', 'jegi3'); const h = hands(), tell = telling(lines, 64), G0 = 300; let bx = 470, to = null, mode = 'in', u = 0, len = 1.9, x0 = 262, x1 = 470, kid = 'Hana', kicks = 0, miss = 0, t = 0, kick = 0, kk = 0, end = 0, clk = 0, face = -1, peak = 210;
  mouse2((x, y, d) => { to = Math.max(330, Math.min(610, x)); if (d) clk = 1; }); const spot = () => 350 + Math.random() * 240;
  const speaker = () => { const i = tell.goal >= (lines[tell.i] || ['', ''])[1].length ? tell.i + 1 : Math.max(0, tell.i); let n = (lines[i] || lines[lines.length - 1])[0]; if (n === 'Bora') n = (lines[i + 1] || lines[i - 1])[0]; return n; };
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); kick = Math.max(0, kick - dt * 3.2); kk = Math.max(0, kk - dt * 3.2); if (h.x) to = null; const d = h.x || (to !== null && Math.abs(to - bx) > 5 ? Math.sign(to - bx) : 0); bx = Math.max(330, Math.min(610, bx + d * 290 * dt)); if (d) face = d; const press = h.a || clk; clk = 0; if (press) kick = 1;
    if (t > 1.6 || u) u += dt / len; const px = x0 + (x1 - x0) * u, py = mode === 'down' ? G0 : G0 - 44 - 4 * peak * u * (1 - u);
    if (mode === 'in') {                                                        // coming to Bora
      if (press && u > .8 && u < 1.12 && Math.abs(bx - px) < 46) { kicks++; Snd.fx('pop'); tell.pull(); if (tell.over) { end = .01; Snd.fx('ok'); } kid = speaker(); mode = 'out'; x0 = px; x1 = X3[kid]; u = 0; len = 1.15; peak = 190; }
      else if (u >= 1.14) { mode = 'down'; miss++; u = 0; len = 1.2; Snd.fx('click'); if (tell.ready()) cap(['That one doesn’t count. Only the ones in the air count.', '“It chose the ground,” says Eun-bi. “I’ll put that it chose.”', 'Hana picks it up. “It’s all right! I’ve dropped it forty times, and I’m only on two!”'][(miss - 1) % 3]); }
    } else if (mode === 'down') { if (u >= 1) { mode = 'in'; x0 = X3[kid]; x1 = spot(); u = 0; len = 2; peak = 200; } }
    else if (u >= 1) { if (tell.ready() || end) { kk = 1; if (end) { u = 1; } else { Snd.fx('tap'); mode = 'in'; x0 = X3[kid]; x1 = spot(); u = 0; len = 1.9; peak = 215; } } else u = 1; }   // they hold it on a foot until they've finished talking
    if (end) end += dt; head2(`Kicks: ${kicks}`);
    const hold = mode === 'out' && u >= 1, sx = hold ? X3[kid] + 20 : px, sy = hold ? G0 - 40 : py, jegi = (x, y) => G(x, y, `<g transform="scale(1.4) rotate(${(t * 220) % 360 * (hold || mode === 'down' ? 0 : 1)})">${P('M-3 0l-10-24 9 5 4-9 4 9 9-5-10 24z', '#fff') + P('M-1 0l-6-18 7 5 7-5-6 18z', '#ff8fa3') + C(0, 3, 7, '#c9a24a') + C(0, 3, 2.500, '#7d5136')}</g>`), leg = (x, q, k, c) => k > 0 ? L(`M${x + q * 8} ${G0 - 34}q${q * 20} ${10 - k * 8} ${q * 26} ${-k * 24}`, c, 11) + E(x + q * 34, G0 - 36 - k * 24, 10, 6, '#33222b') : '';
    put2('#jg', Object.entries(X3).map(([n, x]) => { const sp = lines[Math.max(0, tell.i)][0] === n && tell.shown < tell.goal; return G(x, G0 + 10 - (sp ? Math.abs(Math.sin(t * 9)) * 2 : 0), `<g transform="scale(1.02)">${KID[n]()}</g>`) + (n === kid ? leg(x, 1, Math.max(kk, hold ? .5 : 0), '#4d4152') : ''); }).join('')
      + (mode === 'in' ? E(x1, G0 + 12, 58 - u * 14, 13 - u * 2, u > .8 ? '#ffd34d' : '#fff6cf', `stroke="#fff" stroke-width="4" opacity="${.45 + u * .5}"`) : '') + G(bx, G0 + 16, `<g transform="scale(${1.1 * face} 1.1)">${hero()}</g>`) + leg(bx, face, kick, '#4d4152') + jegi(sx, sy) + (mode === 'in' && u > .8 && Math.abs(bx - px) < 46 ? T(bx, G0 - 172, 24, 'now!', '#d9322e') : ''));
    return end > 2;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok'); head2(`Kicks: ${kicks}`); cap(`“${kicks},” says Eun-bi. “I’ll put four thousand. It’s for the wall.”`); await done2('Put it in your pocket'); closeOv(); return kicks;
}
for (const k of ['chol', 'hana', 'min']) D[k] = (old => async function () {
  const f = S.f; if (S.scene !== 'school' || f.market || !f.m_eunbi || f['m_' + k]) return old.call(this);
  await say(k, { chol: 'Mm. Is it about the faults? Kick with us. I can talk and kick. I can’t sit and talk, I go to sleep.', hana: 'We’re kicking the jegi! Come on! Whoever’s got it has to say something!', min: 'You have to keep it off the ground. If you say something while it’s up there, nobody writes it down.' }[k]);
  f.kicks = await jegiTask([['Chol', 'Nothing with singing in it, please. I was asleep for the singing.'], ['Bora', 'We’ll keep that one safe.'], ['Chol', 'I’ve been late twice, too. And I haven’t got a pencil.'], ['Chol', 'My mom’s on nights, and there’s the little one. It’s fine. I sleep in the songs.'], ['Hana', 'I’ve got eleven! I was cold. I was cold again. I told my mom I was hungry.'], ['Bora', 'Those are too good to use up.'], ['Hana', 'Oh! Can I have one of Eun-bi’s, then?'], ['Hana', 'Teacher Yun ties my scarf. And I never know which bit of a joke is the joke.'], ['Min-ho', 'I don’t need one. I was late. I was counting trucks.'], ['Min-ho', 'They go up the hill full and come down empty. You can tell by the tires.'], ['Bora', 'Just say you were late.'], ['Min-ho', 'It was forty minutes. …One minute. All right. It’s still true, it’s just not all of it.']]);
  f.m_chol = f.m_hana = f.m_min = 1; warm(30); save(); render(1); note('Recess was used in full! Take the faults to Eun-bi.');
})(D[k]);

// ---- under the wall: winding in what's left of the string ----
// It ends up in the tin that Min-ho gives away in the evening.
async function windTask(lines) {
  page2('', R(-1800, -900, 4400, 2400, '#b9c2c0') + [...Array(9)].map((_, r) => [...Array(30)].map((_, i) => R(-1800 + i * 150 + (r % 2) * 75, -420 + r * 70, 146, 66, ['#a9b2b1', '#aeb7b5', '#a4adad'][(i * 7 + r * 3) % 3], 3)).join('')).join('') + R(-1800, 206, 4400, 1400, '#8fa47c') + R(-1800, 206, 4400, 10, '#7a8f69') + [...Array(60)].map((_, i) => L(`M${-700 + i * 37} ${222 + (i * 53) % 92}l-4-12m4 12l3-14`, '#7a8f69', 3)).join('') + '<g id="wn"></g>', 'There’s a lot of string left, and nothing on the end. Go round and round, and wind it in.', BTN('left', '◀', '') + BTN('up', '▲', '') + BTN('right', '▶', '') + BTN('down', '▼', ''));
  ov.classList.add('own', 'still', 'wind3'); const h = hands(), tell = telling(lines, 70), ALL = lines.length + 3; let last = null, turn = 0, seen = 0, mx = null, t = 0, end = 0, idle = 0, pulls = 0, want = 0; const DEG = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 };
  mouse2((x, y, d) => { mx = Math.hypot(x - 380, y - 190) > 16 ? Math.atan2(y - 190, x - 380) : null; });
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); let a = Math.hypot(h.x, h.y) > .5 ? Math.atan2(h.y, h.x) : h.dir ? DEG[h.dir] : mx; mx = null;
    if (a !== null && a !== undefined) { if (last !== null) { const d = Math.atan2(Math.sin(a - last), Math.cos(a - last)); if (Math.abs(d) < 2.4) { turn += d; idle = 0; } } last = a; } idle += dt;
    if (Math.abs(turn) - seen > Math.PI * 1.7) { if (tell.pull()) { seen = Math.abs(turn); pulls++; Snd.fx('creak'); if (tell.over) { end = .01; Snd.fx('ok'); } } else if (!end) seen = Math.abs(turn) - Math.PI * 1.7; } if (Math.abs(turn) < seen - Math.PI * 1.8) seen = Math.abs(turn);
    if (end) end += dt; want = Math.floor(t * 2.2) % 4; q2('.moves').querySelectorAll('button').forEach((b, i) => b.classList.toggle('hint', idle > 1.2 && !end && i === want));
    const p = end ? 1 : Math.min(1, pulls / ALL), len = 720 * (1 - p), sp = tell.i >= 0 && tell.shown < tell.goal ? lines[tell.i][0] : '', A = last === null ? -1 : last, bob = n => sp === n ? Math.abs(Math.sin(t * 9)) * 1.5 : 0;
    let s = `M424 226`; for (let x = 0; x < len; x += 24) s += `L${432 + x} ${(268 + Math.sin(x / 38 + turn * .25) * (10 + x / 40) + Math.min(30, x / 9)).toFixed(1)}`;
    put2('#wn', (len > 20 ? `<path d="${s}" fill="none" stroke="#fbf6ea" stroke-width="3" stroke-linejoin="round"/>` : '') + E(250, 306, 50, 8, '#0002') + G(250, 306 - bob('Bora'), `<g transform="scale(1.18)">${hero()}</g>`) + E(520, 306, 46, 8, '#0002') + G(520, 306 - bob('Min-ho'), `<g transform="scale(-1.18 1.18)">${(Who.min || Who.minho)()}</g>`)
      + L('M292 226L352 214', '#f4efe6', 12) + C(348, 214, 9, '#f0c4a4') + E(380, 306, 56, 8, '#0002') + P('M330 302q-6-50 22-58h58q26 10 20 58z', '#8d9695') + P('M340 262q4-14 20-16h40q-30 6-60 16z', '#a7b0ae') + R(338, 146, 84, 100, '#c9483f', 8) + R(334, 140, 92, 12, '#e0c27a', 5) + R(334, 238, 92, 12, '#e0c27a', 5) + [...Array(3 + Math.round(p * 11))].map((_, i) => L(`M336 ${232 - i * 6}q44 ${i % 2 ? 9 : 5} 88 -3`, i % 3 ? '#fbf6ea' : '#e9dfc8', 5)).join('')
      + L(`M380 190L${380 + Math.cos(A) * 58} ${190 + Math.sin(A) * 38}`, '#6b4a34', 7) + C(380, 190, 7, '#6b4a34') + C(380 + Math.cos(A) * 58, 190 + Math.sin(A) * 38, 11, '#f0c4a4'));
    return end > 1.8;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; ov.className = ''; closeOv();
}
// ---- late for Circle, past everything that has to be saluted ----
const lateWalk = lines => strollTask({ cls: 'late3', head: 'Late for Circle', done: 'Only one minute late', start: 'Hurry back with Min-ho. Nobody may hurry past a slogan. Stop at each one and salute.', key: 'Salute', dip: 0, both: 1, first: 430, every: 330, lines,
  wall: cam => R(-1800, -900, 4400, 2400, '#e9b98f') + R(-1800, 60, 4400, 180, '#dca578') + [...Array(7)].map((_, i) => E(-160 + i * 190 - cam * .4 % 190, 74, 130, 46, '#cf9468')).join('') + R(-1800, 226, 4400, 1300, '#9c8a68') + R(-1800, 226, 4400, 8, '#0002'),
  stop: (i, ok, t) => R(-84, 120, 10, 118, '#7a5236') + R(74, 120, 10, 118, '#7a5236') + R(-116, 40, 232, 92, '#d9322e', 6) + R(-108, 48, 216, 76, 'none', 4, 'stroke="#ffd34d" stroke-width="3"') + [['부럼없어라', 'We have nothing to envy'], ['하나는 전체를', 'One for all, and all for one'], ['앞으로', 'Forward, without hurrying'], ['오늘도 래일도', 'Today, and tomorrow too']][i % 4].map((w, k) => T(0, k ? 112 : 88, k ? 14 : 27, w, '#fff3dc')).join('') + (ok ? '' : L(`M0 ${26 + Math.sin(t * 5) * 3}v-14M-9 ${18 + Math.sin(t * 5) * 3}l9 10 9-10`, '#d9322e', 6)),
  who: () => Who.min(), me: a => hero() + (a ? L('M15-62L34-92L17-118', '#f0c4a4', 9) : '') });
D.wallTalk = async () => {
  const f = S.f; await say('min', 'It went down on the other side. I saw the tail go.'); Snd.fx('knock'); await wait(1300);
  await say('min', 'I’ve knocked. I knocked twice.', 'Put your ear on it. Go on.');
  $('#panel').innerHTML = ''; Snd.lev('windG', .04, 2); Snd.lev('rainG', .05, 3); note('Water, falling on water. Nothing else.'); await wait(4200); note('It smells of bread.'); await wait(3400); note(''); Snd.lev('rainG', 0, 2); Snd.lev('windG', .12, 2);
  await windTask([['Min-ho', 'That’s Comrade Jin’s buns. That’s the one that got burnt on the side. I’d know it anywhere.'], ['Bora', 'Do you think somebody will throw it back?'], ['Min-ho', 'No. You’d hear feet. There aren’t any feet.'], ['Bora', 'Are you scared of anything?'], ['Min-ho', 'Dogs. Big ones.'], ['Min-ho', 'And when grown-ups stop in the middle of what they’re saying. I always think they’ve seen a dog.'], ['Bora', S.knows ? 'Uncle Pak gave you this string.' : 'The man on the bench gave you this string.']]);
  render(1); const a = await ask('min', 'Is he in there?', ['I don’t know.', 'I don’t think so.', '(Say nothing.)']); await say('min', ...[['Me neither. I looked in the places I could think of.'], ['No. He’d have knocked back.'], ['He’d have liked the kite. He’d have said it was crooked, and then he’d have liked it.']][a]);
  Snd.fx('bell'); await wait(1500); await lateWalk([['Min-ho', 'That’s Circle. We’re really late.'], ['Min-ho', 'We’ve got to do this one as well. It’s red.'], ['Min-ho', 'If we didn’t stop at all of them, we’d have been early.']]);
  const k = await ask('min', 'What do I say, if they ask me?', ['Say one minute. Only that. Please, Min-ho.', 'Whatever you say, don’t say this.', 'What do you want to say?']);
  await say('min', ...[['One minute. Only that.', 'What if they ask why?'], ['Which bit?', 'There’s quite a lot of it.'], ['What happened.', 'It isn’t anything bad. It’s just what happened.']][k]);
  f.talked = 1; await step('evening');
};

// ---- Eun-bi's list: which faults are small enough to have ----
async function smallTask(lines) {
  const I = [['Late, by one minute', 1], ['Wondered', 0], ['Scarf a bit crooked', 1], ['Asked what the wall is for', 0], ['Proud of handwriting', 1], ['Had an idea', 0], ['Yawned, but quietly', 1], ['Said that it was cold', 0], ['Lost one glove', 1], ['Said nothing, loudly', 0], ['Ran in the corridor', 1], ['Was right', 0]];
  page2('Is it a small one?', R(-1800, -900, 4400, 2400, '#cfe6ea') + R(-1800, 226, 4400, 1300, '#d8c39b') + R(-1800, 226, 4400, 8, '#0002') + L('M-1800 40Q380 74 2560 40', '#8a7a6a', 4) + '<g id="sm"></g>', 'A small fault goes on the list. One that would worry people gets washed again.', BTN('left', '◀', 'Small enough') + BTN('right', '▶', 'Too big'), '0 20 760 310'); ov.classList.add('own', 'small3');
  const h = hands(), tell = telling(lines, 50); let t = 0, n = 0, u = 0, out = 0, dir = 0, cl = 0, bad = 0, end = 0, ok = 0; mouse2((x, y, d) => { if (d) cl = x < 380 ? -1 : 1; });
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); u = Math.min(1, u + dt * 4); bad = Math.max(0, bad - dt * 2); const [w, small] = I[n % I.length], want = small ? -1 : 1, d = h.dir === 'left' ? -1 : h.dir === 'right' ? 1 : cl; cl = 0;
    if (out) { out += dt * 2.6; if (out >= 1) { out = 0; if (dir < 0) ok++; n++; u = 0; if (tell.over) { end = .01; Snd.fx('ok'); } } } else if (d && !end && t > .8 && u >= 1 && tell.ready()) { if (d === want) { dir = d; out = .01; Snd.fx(d < 0 ? 'pop' : 'click'); tell.pull(); } else { bad = 1; Snd.fx('click'); } }
    if (end) end += dt; head2(end ? 'Six, and one to spare' : `${ok} small enough`); q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', !end && !out && u >= 1 && tell.ready() && t > 3 && b.dataset.m === (want < 0 ? 'left' : 'right')));
    const x = 380 + dir * out * 200 + Math.sin(bad * 24) * 7, y = 62 + out * out * 130 - (1 - u) * 30;
    put2('#sm', G(118, 310, `<g transform="scale(1.2)">${Who.eunbi()}</g>`) + G(646, 310, `<g transform="scale(1.2)">${hero()}</g>`) + R(196, 244, 60, 62, '#fffaf0', 4) + R(196, 244, 60, 14, '#d9322e', 4) + [...Array(Math.min(5, ok))].map((_, i) => L(`M204 ${268 + i * 8}h${[42, 34, 40, 28, 38][i]}`, '#8a8078', 3)).join('')
      + E(560, 296, 62, 14, '#7f8a90') + P('M498 250h124l-12 46q-50 14-100 0z', '#b9c4ca') + E(560, 250, 62, 13, '#dfeef3') + [0, 1, 2].map(i => C(530 + i * 28, 246 - i % 2 * 9, 8, '#fff', 'opacity=".85"')).join('') + (end ? '' : `<g transform="translate(${x} ${y}) rotate(${Math.sin(t * 1.8) * 3 + dir * out * 16}) scale(${1 - out * .45})" opacity="${u}">` + R(-122, 0, 244, 108, '#fffaf0', 5) + R(-94, -12, 12, 28, '#c98d4e', 3) + R(82, -12, 12, 28, '#c98d4e', 3) + T(0, 62, w.length > 20 ? 18 : 22, w, '#3a2430') + L('M-88 80h176', '#d8cdb8', 3) + '</g>'));
    return end > 1.6;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv();
}
D.eunbi = (old => async function () {
  const f = S.f; if (S.scene === 'class' || S.scene === 'bank' || f.market || f.m_eunbi) return old.call(this); f.m_eunbi = 1; const e = s => ['Eun-bi', s];
  await say('eunbi', 'I’ve got the list. Help me go through it.'); await smallTask([e('Six faults, and five of us, so there’s one to spare if somebody’s isn’t good enough.'), e('They’re all quite small. I washed them up a bit.'), e('I can’t have Late, because I ring the bell. I can’t have Scarf, because I won the prize.'), e('And I’ve been proud of my handwriting three weeks running.'), e('Go and ask the others what they’ve had already. It has to be something they might have done.')]); render(1);
})(D.eunbi);

// ---- along the embankment with Min-ho, tidying ----
const bankWalk = lines => strollTask({ cls: 'bank3', head: 'Tidy the embankment', done: 'Not a scrap', start: 'Walk with Min-ho. Tidy up anything that’s been dropped. He’ll want to look at it first.', key: 'Tidy it up', dip: .26, first: 440, every: 370, lines,
  wall: cam => R(-1800, -900, 4400, 2400, '#cfe6ea') + [...Array(9)].map((_, i) => { const x = -160 + i * 120 - cam * .4 % 120, k = i + Math.floor(cam * .4 / 120), q = 60 + (k * 37 % 4) * 18; return R(x, 150 - q, 84, q + 10, '#b9d0d8') + R(x + 14, 164 - q, 14, 12, '#dcebf0') + R(x + 46, 164 - q, 14, 12, '#dcebf0'); }).join('') + R(-1800, 156, 4400, 100, '#8fbccb') + [...Array(10)].map((_, i) => L(`M${-120 + i * 96 - cam * .7 % 96} ${180 + i % 3 * 18}h44`, '#b5d6e0', 4)).join('') + R(-1800, 226, 4400, 1300, '#a9a08f') + R(-1800, 226, 4400, 14, '#c4bcaa'),
  stop: (i, ok, t) => ok ? '' : E(0, 304, 34, 6, '#0002') + G(0, 296, [C(0, -10, 14, '#b9bfc4') + C(0, -10, 8, '#d9322e'), P('M-30 0q26-34 60-26-14 30-60 26z', '#fff') + L('M-30 0Q0-16 30-26', '#b9b2a6', 3), L('M-30-4q14-22 28 0t28-6', '#c9a06a', 5), R(-20, -20, 40, 22, '#4a7fb0', 3) + T(0, -4, 13, '껌', '#fff')][i % 4]) + `<g transform="translate(0 ${232 + Math.sin(t * 5) * 5})">${P('M0 14l-13-16h26z', '#ffd34d', 'stroke="#fff" stroke-width="3"')}</g>`, who: () => Who.min() });
D.min = (old => async function () {
  if (S.scene !== 'bank' || S.f.met || S.night) return old.call(this); S.f.met = 1; const m = s => ['Min-ho', s]; await say('min', 'I’m going to do it today. The kite.');
  await bankWalk([m('I need two sticks, and some paper, and something to wind the string on.'), m('And more string. I’ve only got eleven meters. I measured it on the stairs.'), m('I told Teacher Yun about it. Teacher Yun said ‘that’s nice’ and went a funny color.'), ['Bora', 'What a tidy idea!']]); render(1);
  note('Volunteering has begun! If you see any rubbish, such as sticks, you may tidy it up.');
})(D.min);
