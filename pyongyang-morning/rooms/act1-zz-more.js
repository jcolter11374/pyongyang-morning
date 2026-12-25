// Two more things to play in act one: the paper that comes over from the south, and the hour of electricity before the broadcast.

// ---- pick up the lies, without reading them ----
// Every sheet has a side with words on it. With her eyes open Bora sees where the sheets are, and sooner or later what they say.
async function leafletTask() {
  const SAY = ['Rain on Monday night.', 'How are you?', 'It is 4 degrees where you are.', 'There is a number you can call.', 'Is your grandmother well?', 'Dear reader,', 'What does your rice cost?', 'We used to be one town.', 'This is only a weather map.', 'You can keep the bag.'];
  const COMMENT = ['That one was read. Kindly forget it.', 'Read, by accident. An accident takes one second. That took two.', 'You know that now. Please stop.', 'It’s only a lie if it’s about something.'];
  page2('Pick up the lies', R(-1800, -900, 4400, 2400, '#cfe3ea') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => R(-340 + i * 150, 96, 96, 170, '#f0b9ad') + [0, 1, 2, 3, 4, 5].map(k => R(-326 + i * 150 + k % 2 * 40, 110 + (k / 2 | 0) * 44, 24, 28, '#8fabb5', 2)).join('')).join('') + R(-1800, 250, 4400, 1300, '#c9bda9') + R(-1800, 250, 4400, 8, '#0002') + '<g id="lp"></g>', 'The puppets in the south have sent us paper, on an American wind. Catch it in the sack. Don’t read it: when the words turn round, shut your eyes.', BTN('left', '◀', 'Left') + BTN('a', '', 'Hold: eyes shut') + BTN('right', '▶', 'Right'));
  ov.classList.add('own', 'leaflet'); const h = hands(); let mx = null, bx = 380, t = 0, sent = 0, got = 0, read = 0, shut = 0, face = 1, pie = 0, calm = 0; const air = [], down = [], ALL = 13;
  mouse2((x, y, d) => { mx = x; });
  const sheet = (o, k) => { const c = Math.cos(o.a), words = c > 0; return G(o.x, o.y, `<g transform="rotate(${Math.sin(o.a * .7) * 16}) scale(${Math.max(.08, Math.abs(c)).toFixed(3)} 1)">` + (o.pie ? R(-24, -17, 48, 34, '#d9322e', 5) + R(-18, -11, 36, 22, '#fff', 4) + T(0, 6, 14, '파이', '#d9322e') : R(-30, -21, 60, 42, words ? '#fffdf5' : '#d5dbe0', 2) + (words ? [0, 1, 2, 3].map(i => L(`M-22 ${-12 + i * 8}h${[42, 36, 44, 20][i]}`, '#3a2430', 3)).join('') : L('M-30-21L30 21', '#c4ccd2', 2))) + '</g>'); };
  await frames(dt => {
    h.read(); t += dt; const was = bx; if (h.x) { mx = null; bx += h.x * 330 * dt; } else if (mx !== null) bx += Math.max(-330 * dt, Math.min(330 * dt, mx - bx)); bx = Math.max(40, Math.min(720, bx)); if (Math.abs(bx - was) > .4) face = bx > was ? 1 : -1;
    shut += ((h.hold ? 1 : 0) - shut) * Math.min(1, dt * 12);
    if (sent < ALL && t > 1.2 + sent * 3.6 - (sent > 6 ? (sent - 6) * .7 : 0)) { const i = sent++; air.push({ i, x: 90 + (i * 233) % 580, y: -30, a: Math.PI * (i % 2 ? .75 : 1.2), v: .8 + (i % 4) * .14, seen: 0, pie: i === 8 }); if (i === 8) cap('That one isn’t paper. It’s a cake. Leader Ri says it’s poisoned, and she would like it brought to her carefully.'); }
    for (const o of air) {
      o.y += (30 + Math.abs(Math.cos(o.a)) * 16) * dt; o.x += Math.sin(t * 1.3 + o.i * 2) * 46 * dt; o.a += o.v * dt;
      if (!o.pie && !o.known && Math.cos(o.a) > .5 && o.y > 24 && shut < .5) { o.seen += dt; if (o.seen > 1.15) { o.known = 1; Snd.fx('ri'); cap(`“${SAY[read % SAY.length]}” ${COMMENT[read % 4]}`); read++; } }
      if (o.y > 122 && o.y < 200 && Math.abs(o.x - bx) < 44) { o.gone = 1; got++; Snd.fx('pop'); if (o.pie) { pie = 1; cap('A small round cake, in a wrapper. It’s heavier than it looks. Most things here are the other way round.'); } }
      else if (o.y > 278) { o.gone = 1; down.push({ x: o.x, y: 278, a: Math.PI, i: o.i, pie: o.pie }); }
    }
    for (let i = air.length; i--;) if (air[i].gone) air.splice(i, 1);
    for (let i = down.length; i--;) if (Math.abs(down[i].x - bx) < 26) { if (down[i].pie) pie = 1; down.splice(i, 1); got++; Snd.fx('peel'); }
    head2(got < ALL ? `Lies: ${got} of ${ALL}` : 'All of the lies'); const dark = shut * .97;
    put2('#lp', C(560 - t * 14, 34, 26, '#fff') + L(`M${560 - t * 14} 60v26`, '#8a8f99', 2) + R(546 - t * 14, 86, 28, 16, '#c9ced4', 2) + down.map(o => G(o.x, o.y + 6, R(-28, -7, 56, 13, '#d5dbe0', 2))).join('') + R(-1800, -900, 4400, 2400, '#1a1420', 0, `opacity="${dark}"`)
      + G(bx, 304, `<g transform="scale(${face * 1.05} 1.05)">${hero()}</g>` + L('M-26-62L-34-138M26-62L34-138', '#fffaf0', 11) + G(0, -166, P('M-42 0h84l-12 40h-60z', '#a98a5c') + E(0, 0, 42, 9, '#6f5836')) + (shut > .5 ? [-1, 1].map(q => R(q * 7.5 - 6, -84, 12, 15, '#f5cfb1', 5) + L(`M${q * 7.5 - 5}-75q5 4 10 0`, '#33222b', 2.6)).join('') : '')) + air.map(sheet).map((s, i) => `<g opacity="${Math.max(air[i].y < 40 ? 0 : .1, 1 - shut * 1.1)}">${s}</g>`).join(''));
    if (t > 20 && t < 20.1 && !read) cap('Very good. You couldn’t say what any of them say.'); if (got >= ALL) calm += dt; return calm > .8;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; Snd.fx('ok'); cap(read ? `Thirteen collected. You read ${read}. Leader Ri has written down none, because there is no box for some.` : 'Thirteen collected, and not one of them read. Nobody knows what they were wrong about.'); await done2('Close the sack'); closeOv(); return { read, pie };
}
X.leaf = async () => {
  S.next = 'leaf'; save(); render(1); S.f.ri1 = 1;
  await say('spk', 'Happy residents! Please pick up all of the paper. Touching it may cause the hand to rot, so please be quick, and use your hands.');
  await say('ri', 'There you are, Bora. You’re quick, and you’re not a great reader. I put that down as a kindness.');
  const r = await leafletTask(); S.f.leaf = 1; S.f.read = r.read; warm(40); render(1);
  await ask('ri', 'Thirteen. And what do they say?', ['I don’t know!', 'Lies!', 'I couldn’t tell you!'], 'It isn’t a trick. It’s the next box.');
  await say('ri', 'Good. That’s just what I thought, when I read them.', 'And that cake is poisoned. I’ll have to deal with it myself.'); Snd.fx('peel'); await wait(900);
  await say('ri', '…It’s got something soft in the middle.', 'I’ve broken a piece off for you. So that you’ll know it again.'); warm(10); S.next = ''; S.f.ri1 = 0; note('The sky is clean! Your hands are fine.'); render(); save();
};
const leave1 = D.leave; D.leave = async function () { await leave1(); if (S.day === 1 && S.f.ration && !S.f.leaf) await X.leaf(); };

// ---- one hour of light ----
// There is one lead. It has to be in the loudspeaker whenever Leader Ri goes past, and in everything else the rest of the time.
async function hourTask() {
  const I = [['the kettle', 214, 6.5, 'The kettle’s hot! Grandma fills two bottles, and puts them in the bed.'], ['the brick', 328, 5.5, 'The brick is warm. It’s for your feet, until about Tuesday.'], ['the lamp', 442, 7, 'The battery is full! That’s a week of evenings, if they’re short ones.'], ['the iron', 556, 5, 'Grandma irons your scarf, and then warms her hands on it.'], ['the pot', 670, 8, 'Friday’s corn, cooked on Sunday. Friday can look after itself.']], SPK = 92;
  page2('It’s seven o’clock', R(-1800, -900, 4400, 2400, '#f3d9a6') + [...Array(60)].map((_, i) => R(-1780 + i * 74, -900, 22, 1130, '#fff', 0, 'opacity=".22"')).join('') + R(-1800, 226, 4400, 1300, '#b98549') + R(-1800, 226, 4400, 8, '#0002') + '<g id="hr"></g>', 'The electricity has come early, to warm up for the broadcast. It’s only for the loudspeaker. There’s one lead, and an hour.', BTN('left', '◀', 'Left') + BTN('a', '', 'Plug it in here') + BTN('right', '▶', 'Right'));
  ov.classList.add('own', 'hour'); const h = hands(), fill = [0, 0, 0, 0, 0], said = {}; let bx = 150, plug = -1, t = 0, face = 1, to = null, click = 0, ri = 0, next = 11, visits = 0, caught = 0, off = 0, mark = 0; const LONG = 96, spot = i => i < 0 ? SPK : I[i][1];
  mouse2((x, y, d) => { if (d) { to = x; click = 1; } });
  const near = () => { let b = -2, m = 58; for (let i = -1; i < 5; i++) { const q = Math.abs(spot(i) - bx); if (q < m) { m = q; b = i; } } return b; };
  const thing = [() => P('M-26-6h52q8-34-10-42h-32q-18 8-10 42z', '#eebb35') + L('M-18-48q18-26 36 0', '#6d4a2e', 5) + P('M24-34l18-12 4 6-20 22z', '#d9a21f'), () => R(-34, -28, 68, 26, '#b5563f', 3) + L('M-34-15h68M-10-28v13M12-15v13', '#8f3f2c', 3), () => R(-24, -30, 48, 28, '#3f6d6a', 4) + R(-10, -66, 20, 36, '#fff3cf', 8) + R(-14, -72, 28, 8, '#3f6d6a', 3), () => P('M-34-4q2-26 34-28h26v28z', '#8d8797') + L('M-10-32q2-16 32-12v12', '#4b3b3f', 7), () => R(-34, -40, 68, 38, '#5d6675', 8) + R(-40, -46, 80, 9, '#7a8494', 4) + C(0, -50, 5, '#4b3b3f')];
  await frames(dt => {
    h.read(); t += dt; if (off > 0) off -= dt; const was = bx; if (h.x) { to = null; bx += h.x * 380 * dt; } else if (to !== null) { bx += Math.max(-380 * dt, Math.min(380 * dt, to - bx)); } bx = Math.max(60, Math.min(710, bx)); if (Math.abs(bx - was) > .4) face = bx > was ? 1 : -1;
    const n = near(), act = h.a || click && to !== null && Math.abs(to - bx) < 4; if (act) { click = 0; to = null; if (n > -2 && n !== plug) { plug = n; Snd.fx('click'); if (n >= 0 && fill[n] >= 1) cap('That one’s finished. It only looks as if it could do with more.'); } }
    if (plug >= 0 && off <= 0 && t < LONG) { if (fill[plug] < 1) { fill[plug] += dt / I[plug][2] / 1.15; if (fill[plug] >= 1) { fill[plug] = 1; Snd.fx('ok'); cap(I[plug][3]); } } }
    next -= dt; if (!ri && next < 0 && t < LONG - 8) { ri = 6.4; visits++; mark = 0; Snd.fx('creak'); cap(visits === 1 ? 'Footsteps! Leader Ri is coming along the landing. Put the lead back in the loudspeaker!' : ['She’s coming back. She heard a kettle.', 'Footsteps, and a pencil.', 'Again! She only wants to enjoy the electricity with you.'][visits % 3]); }
    if (ri > 0) { ri -= dt; if (ri < 2.9 && ri > .7 && !mark) { mark = 1; if (plug === -1) cap(['“Lovely and loud,” says Leader Ri. “I’ll put loud.”', '“You’re not using it for anything else?” “What else is there?” says Grandma.', '“Can you smell corn?” “Only the harvest,” says Grandma. “On the news.”'][(visits - 1) % 3]); else { mark = 2; caught++; plug = -1; off = 3.4; Snd.fx('ri'); cap(['The loudspeaker has stopped! Grandma says it was only drawing breath, and plugs it in again.', '“It’s gone quiet.” “It’s respect,” says Grandma, with one hand on the plug.', 'Grandma does the loudspeaker’s voice until you’ve found the plug. She’s very good at it.'][(caught - 1) % 3]); } } if (ri <= 0) { ri = 0; next = 7.5 + (visits % 3) * 2.2; } }
    const m = Math.min(59, Math.floor(t / LONG * 60)), done = fill.filter(v => v >= 1).length; head2(done === 5 ? 'Everything’s warm' : `7:${String(m).padStart(2, '0')}`); if (t > LONG - 14 && !said.late) { said.late = 1; cap('Nearly eight. Then it belongs to the harvest.'); }
    const flick = Math.sin(t * 31) > .93 ? .72 : 1, door = 380, seen = ri > 0 && ri < 3.6, k = seen ? Math.min(1, (3.6 - ri) * 3, ri * 2) : 0;
    put2('#hr', C(380, -8, 210, '#fff3b0', `opacity="${.3 * flick}"`) + L('M380-60V10', '#6d4a2e', 3) + C(380, 20, 13, '#fff3b0') + R(door - 62, 58, 124, 168, '#6d4a2e', 3) + R(door - 52, 68, 104, 158, '#3b2a24') + (k ? `<svg x="${door - 52}" y="68" width="104" height="158" viewBox="0 0 104 158">${G(52 + (1 - k) * 90, 176, `<g transform="scale(.86)">${Who.ri()}</g>`)}</svg>` : R(door - 52, 68, 104, 158, '#94623f', 2) + C(door + 38, 150, 5, '#e8c867')) + (ri > 3.6 ? [0, 1, 2].map(i => G(door + 86 + i * 26 - (6.4 - ri) * 10, 214, E(0, 0, 9, 4, '#0004'))).join('') : '')
      + G(SPK, 110, R(-40, -38, 80, 72, '#7d5136', 6) + C(0, -2, 27, '#c9a06a') + [0, 1, 2].map(i => C(0, -2, 8 + i * 7, 'none', 'stroke="#7d5136" stroke-width="2"')).join('') + (plug === -1 && off <= 0 ? L('M50-22q12 20 0 40M60-32q20 30 0 60', '#d9322e', 4, `opacity="${.5 + .5 * Math.sin(t * 9)}"`) : ''))
      + I.map((o, i) => G(o[1], 236, R(-46, 0, 92, 8, '#7d5136', 3) + (n === i ? E(0, 2, 52, 10, '#ffd34d', 'opacity=".7"') : '') + thing[i]() + R(-40, 14, 80, 10, '#fff', 5, 'opacity=".55"') + R(-40, 14, 80 * fill[i], 10, fill[i] >= 1 ? '#4fb286' : '#f0a03c', 5) + (plug === i && off <= 0 ? L('M-14-84q-8-12 0-22M4-84q-8-12 0-22M22-84q-8-12 0-22', '#fff', 3, 'opacity=".8"') : ''))).join('')
      + L(`M380-60Q${(380 + spot(plug)) / 2} ${70 + Math.abs(380 - spot(plug)) * .12} ${spot(plug)} ${plug < 0 ? 146 : 222}`, '#3a2430', 4) + G(spot(plug), plug < 0 ? 146 : 222, R(-7, -9, 14, 16, '#3a2430', 3)) + G(bx, 312, `<g transform="scale(${face * .92} .92)">${hero()}</g>`));
    return done === 5 && ri <= 0 || t > LONG;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; const n = fill.filter(v => v >= 1).length; if (n === 5) { cap('All of it, with time over. Grandma holds the lead for a moment, and then gives it back to the loudspeaker.'); } else { head2('Eight o’clock'); Snd.fx('click'); cap(`${['Nothing', 'One thing', 'Two things', 'Three things', 'Four things'][n]} done. The rest can stay the way it always is.`); }
  Snd.fx('ok'); await done2('Thank him for the light'); closeOv(); return { n, caught };
}
const evening1 = X.evening; X.evening = async () => {
  if (S.day === 1 && !S.f.hour) {
    S.f.ri1 = 0; Snd.fx('creak'); render(1); await wait(700); await say('gran', 'That’s her gone. Now, listen.', 'It comes on at seven, so that it’ll be warm by eight. Your grandfather could get a week’s living into that hour. Quick, find the lead.'); Snd.fx('lights'); render(1);
    const r = await hourTask(); S.f.hour = 1 + r.n; warm(30 + r.n * 10); save();
    await say('gran', r.n === 5 ? 'Look at that. We’re rich until Tuesday.' : r.n > 2 ? 'That’ll do us. Your grandfather once ironed a sock by mistake, he was hurrying so much.' : 'Never mind. We had it on, and we were in the same room as it.', 'Coat. We’ve got to go down and be grateful for it.');
  }
  return evening1();
};

// ---- by the candle: Grandma winds up a jumper that somebody doesn't need any more ----
// Bora holds the wool. It comes off one hand and then the other, and Grandma talks as it comes.
async function woolTask() {
  const L1 = [['Grandma', 'It’s your grandfather’s jumper. The elbows went. It’s going to be a hat.'], ['Bora', 'The pump was dry, Grandma.'], ['Grandma', 'I know. I carried that kettle down there every morning for two years before you did.'], ['Bora', 'Uncle Pak says it’s going to rain.'], ['Grandma', 'He said that out loud? To you?'], ['Grandma', 'He’s never been careful. It’s what I like about him.'], ['Bora', 'What was Grandfather like?'], ['Grandma', 'He could smell rain. He’d put the kettle out on the sill at night, and in the morning he’d act surprised.'], ['Grandma', 'Every time. Forty years.'], ['Grandma', 'There. That’s all of him. It always looks like more when it’s got arms.']];
  const total = L1.reduce((a, l) => a + Math.ceil(l[1].length / 28), 0);
  page2('Hold the wool', R(-1800, -900, 4400, 2400, '#1f1826') + '<defs><radialGradient id="cg"><stop stop-color="#ffcf7a" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient></defs>' + R(-1800, 262, 4400, 1300, '#2b2130') + '<g id="wl"></g>', 'Hold your hands up. Lean to the side that the wool is coming off.', BTN('left', '◀', 'Lean left') + BTN('right', '▶', 'Lean right'), '0 24 760 306');
  ov.classList.add('own', 'still', 'dark', 'wool1'); const h = hands(), tell = telling(L1); let side = -1, lean = 0, n = 0, t = 0, end = 0, to = 0, ball = 0; mouse2((x, y) => { to = x < 480 ? -1 : x > 560 ? 1 : 0; });
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); const d = h.x || to; if (h.x) to = 0; lean += (d - lean) * Math.min(1, dt * 9);
    if (!end && t > 1 && lean * side > .62 && tell.pull()) { n++; side = -side; Snd.note(side > 0 ? 262 : 220, Snd.now(), .09, .03, 'sine'); if (tell.over) { end = .01; Snd.fx('ok'); } }
    if (end) end += dt; const k = Math.min(1, n / total), warm1 = tell.ready() && !end; ball += (k - ball) * Math.min(1, dt * 4);
    q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', warm1 && b.dataset.m === (side < 0 ? 'left' : 'right')));
    const bx = 520, hx = q => bx + q * 62 + lean * 16, hy = q => 142 + q * lean * 15, left = Math.max(0, Math.round((1 - k) * 9)), from = [hx(side), hy(side) - 8], B = [262, 236], r = 9 + ball * 23, fl = 1 + Math.sin(t * 11) * .05 + Math.sin(t * 23) * .03;
    put2('#wl', `<circle cx="394" cy="196" r="${300 * fl}" fill="url(#cg)"/>` + G(208, 306, `<g transform="scale(1.12)">${Who.gran()}</g>`) + G(bx, 312, `<g transform="scale(1.16) rotate(${(lean * 5).toFixed(1)})">${hero()}</g>`) + [-1, 1].map(q => L(`M${bx + q * 29 + lean * 6} 214L${hx(q)} ${hy(q) + 14}`, '#f4efe6', 14) + C(hx(q), hy(q), 9, '#f0c4a4')).join('')
      + [...Array(left)].map((_, i) => L(`M${hx(-1)} ${hy(-1) - 6 + i * 1.8}Q${bx + lean * 16} ${hy(0) + 26 + i * 6} ${hx(1)} ${hy(1) - 6 + i * 1.8}`, i % 3 ? '#6f8f78' : '#86a68e', 4)).join('')
      + (end ? '' : L(`M${from[0]} ${from[1]}Q${(from[0] + B[0]) / 2} ${200 + Math.sin(t * 3) * 8} ${B[0]} ${B[1]}`, warm1 ? '#b9d8bf' : '#86a68e', 3.500) + (warm1 ? C(...from, 13, 'none', `stroke="#ffd34d" stroke-width="4" opacity="${.5 + .5 * Math.abs(Math.sin(t * 4))}"`) : ''))
      + G(B[0], B[1], C(0, 0, r, '#6f8f78') + `<g transform="rotate(${n * 47})">${[-.6, -.2, .2, .6].map(a => L(`M${-r * .85} ${a * r * .6}Q0 ${a * r * 1.6} ${r * .85} ${a * r * .6}`, '#86a68e', 2.500)).join('')}</g>`)
      + R(340, 262, 108, 10, '#5b4a44', 4) + R(352, 270, 8, 40, '#4b3b38') + R(428, 270, 8, 40, '#4b3b38') + R(385, 222, 18, 40, '#f4ecd8', 3) + G(394, 218, `<g transform="scale(${fl.toFixed(3)})">${P('M0-28q14 18 0 30-14-12 0-30z', '#ffcf5a') + P('M0-14q6 9 0 15-6-6 0-15z', '#fff6d8')}</g>`));
    return end > 1.5;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv(); S.f.wool = 1;
}

// ---- twenty-two degrees ----
// The form says that it's warm. Breath can be seen in a cold room, so while Ri is looking, nobody has any.
async function breathTask(lines) {
  page2('Twenty-two degrees', R(-1800, -900, 4400, 2400, '#a9d8c6') + [...Array(46)].map((_, i) => R(-1000 + i * 60, -900, 26, 1100, '#b4dfce')).join('') + R(-1800, 196, 4400, 70, '#e9aea4') + R(-1800, 196, 4400, 8, '#fbf1e6') + R(-1800, 262, 4400, 1300, '#d9a55a') + R(-1800, 262, 4400, 8, '#0002') + R(16, 34, 150, 112, '#fbf1e6', 4) + R(26, 44, 130, 92, '#5d6f96') + L('M91 44v92M26 90h130', '#fbf1e6', 5) + '<g id="br"></g>', 'In a warm room, nobody can see your breath. When Leader Ri looks up, hold it.', BTN('a', '', 'Hold: don’t breathe'), '0 20 760 310');
  ov.classList.add('own', 'breath1'); const h = hands(), tell = telling(lines, 60); let t = 0, st = 'write', u = 0, len = 2.6, air = 1, md = 0, end = 0, seen = 0, told = 0, puffT = 0; const puffs = []; mouse2((x, y, d) => { if (d) md = 1; }); const up = () => md = 0; addEventListener('pointerup', up);
  const puff = (x, y, q) => puffs.push({ x, y, q, a: 1 });
  await frames(dt => {
    h.read(); t += dt; u += dt; const want = h.hold || md, held = want && air > 0; air = Math.max(0, Math.min(1, air + (held ? -dt / 4.6 : dt / 1.3))); if (!held) { puffT += dt; if (puffT > .55) { puffT = 0; puff(322, 178, 1); } } else puffT = .4;
    if (st === 'write' && (t % 1.5) < dt) puff(196, 196, 1);                 // Grandma never gets it wrong
    if (st === 'write' && u > len) { st = 'soon'; u = 0; Snd.fx('click'); } else if (st === 'soon' && u > .95) { st = 'look'; u = 0; told = 0; len = 2.3 + Math.random() * .7; if (!end) tell.pull(); if (tell.over) { end = .01; Snd.fx('ok'); } }
    else if (st === 'look') { if (!held && !end && !told && u > .3) { told = 1; seen++; Snd.fx('ri'); cap(['“What was that?” It was steam, from the tea. “I didn’t think it was hot enough for steam.”', '“Something came out of you.” Joy, Leader Ri! “…Try to keep it in.”', '“I nearly saw that,” says Leader Ri, and looks at the ceiling until it has gone.'][(seen - 1) % 3]); } if (u > len && (told || tell.ready())) { st = 'write'; u = 0; len = 1.7 + Math.random() * .9; } }
    if (!told) tell.tick(dt); if (end) end += dt;
    for (const p of puffs) { p.x += p.q * 26 * dt; p.y -= 12 * dt; p.a -= dt * .85; } while (puffs.length && puffs[0].a <= 0) puffs.shift();
    head2(end ? '22 degrees' : st === 'look' ? 'She’s looking!' : st === 'soon' ? 'The pencil has stopped' : 'She’s writing');
    q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', (st === 'soon' || st === 'look') && !held && !end)); const looks = st === 'look', r = 1.2;
    put2('#br', G(150, 312, `<g transform="scale(${r})">${Who.gran()}</g>`) + G(276, 312, `<g transform="scale(${r})">${hero()}</g>`) + (held ? E(262, 197, 9, 7, '#f0a99c') + E(291, 197, 9, 7, '#f0a99c') : '') + puffs.map(p => `<g opacity="${(p.a * .85).toFixed(2)}">${C(p.x, p.y, 9 + (1 - p.a) * 14, '#fff') + C(p.x + 13, p.y - 5, 7 + (1 - p.a) * 10, '#fff')}</g>`).join('')
      + G(590, 314 + (looks ? 0 : 3), `<g transform="scale(${looks ? -1.2 : -1.16} 1.2) rotate(${looks ? 0 : 5})">${Who.ri()}</g>`) + (looks ? '' : L(`M520 236l${st === 'write' ? Math.sin(t * 22) * 6 : 0} -14`, '#d9a441', 5)) + (st === 'soon' ? T(590, 96, 44, '!', '#d9322e') : '')
      + R(214, 268, 124, 12, '#fffaf0', 6) + R(214, 268, Math.max(1, 124 * air), 12, air < .3 ? '#d9322e' : '#4fb0dd', 6));
    return end > 2;
  });
  removeEventListener('pointerup', up); h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv(); S.f.breath = seen;
}

// ---- to the corner with Uncle Pak: everybody at a window gets a wave ----
const pakWalk = lines => strollTask({ cls: 'pak1', head: 'To the corner', done: 'Everybody knows him', start: 'Walk with Uncle Pak. When there’s somebody at a window, wave.', key: 'Wave', dip: -.08, first: 430, every: 370, lines,
  wall: cam => R(-1800, -900, 4400, 2400, '#cfe3ea') + R(-1800, 0, 4400, 262, '#f0b9ad') + [...Array(8)].map((_, i) => { const x = -190 + i * 370 / 2 - cam % 185; return R(x + 60, 54, 70, 92, '#fbf1e6', 4) + R(x + 66, 60, 58, 80, '#a9c4c9', 2); }).join('') + R(-1800, 250, 4400, 1300, '#c9bda9') + R(-1800, 250, 4400, 8, '#0002'),
  stop: (i, ok, t) => { const w = ['baek', 'cha', 'gran', 'ok'].filter(k => Who[k]), k = w[i % w.length]; return R(-66, 40, 132, 128, '#fbf1e6', 5) + R(-58, 48, 116, 112, '#8fabb5', 3) + `<svg x="-58" y="48" width="116" height="112" viewBox="-58 -112 116 112"><g transform="translate(0 ${(k === 'gran' ? 46 : 74) + (ok ? Math.sin(t * 6) * 3 : 10)})"><g transform="scale(.98)">${k ? Who[k]() : ''}</g></g></svg>` + R(-72, 158, 144, 12, '#fffaf0', 3) + (ok ? T(78, 60 + Math.sin(t * 4) * 5, 26, '♥', '#d9322e') : ''); }, who: () => Who.pak() });

// ---- past the queue, with half a kilo held where everybody can see it ----
const ricePast = lines => strollTask({ cls: 'rice1', head: 'Past the queue', done: 'Everybody has seen it', start: 'Comrade Ok sees you out. Whenever you pass a place in the queue, hold up the half kilo, so that it can see.', key: 'Hold it up', dip: 0, first: 430, every: 360, lines,
  wall: cam => R(-1800, -900, 4400, 2400, '#f3e3c2') + [...Array(5)].map((_, i) => { const x = -160 + i * 230 - cam % 230; return R(x, 48, 206, 12, '#b98a5b') + R(x, 128, 206, 12, '#b98a5b') + L(`M${x + 8} 60v68M${x + 198} 60v68`, '#a87a4c', 5); }).join('') + R(-1800, 250, 4400, 1300, '#c98d63') + R(-1800, 250, 4400, 8, '#0002'),
  stop: (i, ok, t) => G(0, ok ? -Math.abs(Math.sin(t * 5)) * 8 : 0, [R(-34, 236, 68, 34, '#b5543f', 4) + L('M-34 253h68', '#944131', 3), E(0, 268, 46, 9, '#6d5a44') + P('M-28 266q0-42 28-42t28 42z', '#8b7355'), R(-26, 204, 52, 66, '#8f969c', 8) + R(-32, 198, 64, 12, '#b9bfc4', 5), P('M-44 270v-20q22 0 28-26h26v46z', '#4a3a3a')][i % 4]) + R(-46, 280, 92, 26, '#fffaf0', 4) + T(0, 299, 17, ['Mrs. Baek', 'Mr. Cha', 'First', 'Tuesday'][i % 4], '#5b432f') + (ok ? T(46, 220, 24, '♥', '#d9322e') : ''), who: () => Who.ok(),
  me: a => { const u = a ? Math.sin(Math.min(1, a) * Math.PI) * 74 : 0; return hero() + G(0, -52 - u, P('M-24 16q-6-36 12-42h24q18 6 12 42z', '#efe0bd') + L('M-14-24h28', '#b9713e', 5) + T(0, 8, 13, '500 g', '#7a5a3a')) + (u > 8 ? L(`M-15-62L-14 ${-44 - u}M15-62L14 ${-44 - u}`, '#f4efe6', 9) : ''); } });
