// One more thing to play in act five: getting the mass games to come out of the Ohs' television.
// Real: sets are sold fixed to the state channels, and people have been punished for watching the South.
async function aerialTask() {
  const lamp = R(-1800, -900, 4400, 2400, '#7fc4b4') + [...Array(40)].map((_, i) => T(-900 + i * 74, 60 + i % 2 * 50, 18, '☆', '#a9dccf')).join('') + R(-1800, 214, 4400, 1500, '#c08a4c') + R(-1800, 208, 4400, 8, '#e98d8b');
  page2('Find the program', lamp + '<defs><clipPath id="atv"><rect x="62" y="44" width="322" height="188" rx="12"/></clipPath></defs><g id="ae"></g>', 'The Ohs’ set gets one station, and tonight it isn’t getting it. Hold the aerial, and lean about until everybody stops shouting.', BTN('left', '◀', 'Lean left') + BTN('down', '▼', 'Lower') + BTN('up', '▲', 'Higher') + BTN('right', '▶', 'Lean right'));
  ov.classList.add('own', 'aerial'); const h = hands(); let ax = .1, ay = .2, t = 0, got = 0, stage = 0, south = 0, heard = 0, to = null, line = 0, bird = 0, still = 0, end = 0; const NEED = [2.4, 3, 4.2];
  mouse2((x, y) => { if (x > 420) to = [near5((x - 590) / 130, -1, 1), near5((230 - y) / 170, 0, 1)]; });
  const goal = () => stage === 0 ? [-.62, .7] : stage === 1 ? [.55 + Math.sin(t * .5) * .16, .28 + Math.cos(t * .4) * .1] : [Math.sin(t * .32) * .6, .55 + Math.sin(t * .45) * .28], SOUTH = [.8, .95];
  // what they shout is always true, for once
  const SAY = { left: ['“Left a bit!” “Whose left?” “The Party’s left!”', '“More to the left! It’s the correct direction!”', '“Left! Think of the revolution, and then lean!”'], right: ['“Right a bit!” “There’s nothing correct on the right.” “There’s a leg on it!”', '“To the right, love, but don’t tell anybody we said so.”', '“Right! No, that way! The way that isn’t left!”'], up: ['“Higher! Socialism is always higher!”', '“Up! It’s up there somewhere, with the hotel.”', '“Higher, love. As if you were thanking somebody.”'], down: ['“Lower! It’s a modest sort of picture!”', '“Down a bit! Bow with it!”', '“Lower. That’s it. Like a voice.”'], here: ['“There! Don’t move! Don’t breathe! Breathe in a different room!”', '“There! That’s it! I can see all of the masses!”', '“Stay like that, love. It’s only three hours.”'] };
  await frames(dt => {
    h.read(); t += dt; if (h.x || h.y) to = null; if (to) { ax += near5(to[0] - ax, -.9 * dt, .9 * dt); ay += near5(to[1] - ay, -.8 * dt, .8 * dt); } ax = near5(ax + h.x * .85 * dt, -1, 1); ay = near5(ay - h.y * .75 * dt, 0, 1);
    const g = goal(), near = p => Math.max(0, 1 - Math.hypot(ax - p[0], (ay - p[1]) * 1.1) / .6), ours = stage > 2 ? 1 : near(g), theirs = stage > 2 ? 0 : near(SOUTH) * (stage < 2 ? 1 : 0), on = theirs > ours && theirs > .35, clear = Math.max(ours, theirs);
    if (on && theirs > .5) { south += dt; if (!heard) { heard = 1; Snd.fx('note'); cap('A kitchen. Somebody comes in out of the rain, and a woman says, “Have you eaten?”'); } else if (heard === 1 && south > 3.4) { heard = 2; cap('Nobody in the room is shouting. “That’s weather,” says Leader Ri. “That’s only weather. Move along, Bora.”'); } else if (heard === 2 && south > 8) { heard = 3; cap('“…It’s very good weather,” says Mrs. Oh, very quietly.'); } }
    if (ours > .62 && !on) got += dt; else got = Math.max(0, got - dt * .35);
    if (stage < 3 && got > NEED[stage]) { got = 0; stage++; Snd.fx('ok'); cap(['', 'A picture! It hasn’t got any sound, so everybody cheers for it. Now find the sound. It’s kept somewhere else.', 'Sound! Now hold it there. The wind has got hold of the other end.', 'That’s it! Nobody breathe. Mr. Oh ties you to the curtain rail with his scarf, and it stays.'][stage]); line = t; if (stage === 2) bird = t; }
    if (stage < 3 && t - line > 3.6 && !(on && heard < 3 && south < 9)) { line = t; const dx = goal()[0] - ax, dy = goal()[1] - ay; cap(SAY[ours > .62 ? 'here' : Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 'left' : 'right' : dy > 0 ? 'up' : 'down'][still++ % 3]); }
    head2(stage > 2 ? 'Program found' : ['Find the picture', 'Find the sound', 'Hold it still'][stage]);
    const N = Math.round((1 - clear) * 70), rnd = i => { const v = Math.sin(i * 91.7 + Math.floor(t * 14) * 37.3) * 43758.5; return v - Math.floor(v); };
    const show = on ? R(62, 44, 322, 188, '#e8b878') + R(76, 60, 92, 86, '#46597a', 3) + [...Array(9)].map((_, i) => L(`M${82 + i * 10} ${64 + (t * 90 + i * 31) % 70}l-3 10`, '#9fb4d0', 2)).join('') + C(260, 62, 26, '#ffe9b0', 'opacity=".8"') + R(62, 190, 322, 50, '#a56a3e') + R(212, 178, 120, 14, '#7d4d2e', 3) + P('M250 178q2-14 22-14t22 14z', '#fffaf0') + L('M262 158q-5-8 0-14M280 158q-5-8 0-14', '#fff', 3, 'opacity=".7"') + G(196, 232, P('M-34 0q-2-70 34-76 36 6 34 76z', '#5f8fae') + P('M-17 0q-2-44 17-50 19 6 17 50z', '#fffaf0') + L('M24-60q26 10 40 18', '#5f8fae', 14) + C(66, -40, 6, '#f1c7a6') + C(0, -100, 27, '#5a3a2c') + E(0, -94, 21, 22, '#f1c7a6') + P('M-23-98q4-20 23-20t23 20q-12-10-23-10t-23 10z', '#5a3a2c') + L('M-11-94q3-3 6 0M5-94q3-3 6 0M-5-84q5 5 10 0', '#33222b', 2))
      : R(62, 44, 322, 188, '#b5231f') + [...Array(12)].map((_, i) => `<path d="M223 150L205-90h36z" fill="#d9483a" transform="rotate(${i * 30 + t * 6} 223 150)"/>`).join('') + C(223, 136, 46, '#ffd34d') + T(223, 148, 34, '81', '#d9322e') + [...Array(3)].map((_, r) => [...Array(15)].map((_, i) => { const up = Math.sin(t * 5 + i * .5 + r) > 0 ? 7 : 0; return R(66 + i * 21.4, 184 + r * 17 - up, 14, 16, ['#fffaf0', '#ffb3c1', '#ffd34d'][r], 3); }).join('')).join('');
    const slip = clear > .8 ? 0 : Math.sin(t * 9) * (1 - clear) * 40;
    let s = E(223, 262, 200, 14, '#0002') + R(110, 246, 226, 16, '#7d5136', 3) + R(40, 24, 366, 228, '#5b4a44', 14) + R(56, 38, 334, 200, '#1d1a20', 14) + `<g clip-path="url(#atv)"><g transform="translate(${slip.toFixed(1)} 0)" opacity="${(.15 + clear * .85).toFixed(2)}">${show}</g>${[...Array(N)].map((_, i) => R(62 + rnd(i) * 310, 44 + rnd(i + 99) * 186, 8 + rnd(i + 7) * 46, 3, i % 2 ? '#fff' : '#8a8a92', 0, 'opacity=".75"')).join('')}</g>` + C(376, 244, 3.500, stage > 1 ? '#4fb286' : '#d9322e');
    if (stage < 3) s += R(80, 28, 286, 6, '#0006', 3) + R(80, 28, 286 * Math.min(1, got / NEED[stage]), 6, '#ffd34d', 3);
    // Bora on the sill, with the other end of the wire
    const bx = 590 + ax * 105, by = 246, tip = [bx + ax * 46, by - 112 - 46 - ay * 92];
    s += R(452, -60, 276, 216, '#fbf6ea', 4) + R(464, -48, 252, 192, '#4d5b84') + [0, 1, 2, 3, 4].map(i => R(470 + i * 50, 74 - i * 37 % 50, 40, 90 + i * 37 % 50, '#3a456a')).join('') + L('M590-48v192', '#fbf6ea', 7) + R(440, 150, 300, 14, '#fbf6ea', 3) + R(470, 246, 240, 14, '#8a5c3b', 4) + R(482, 260, 12, 60, '#6b4a34') + R(688, 260, 12, 60, '#6b4a34');
    s += L(`M392 210Q${(392 + bx) / 2} 300 ${bx - 8} ${by - 50}`, '#33302e', 3) + G(bx, by, `<g transform="rotate(${(ax * 13).toFixed(1)}) scale(.92)">${hero()}</g>`) + L(`M${bx + ax * 22 + 20} ${by - 58}L${tip[0]} ${tip[1] + 10}`, '#fffaf0', 10) + L(`M${bx + ax * 24 + 20} ${by - 66}L${tip[0]} ${tip[1]}`, '#8d949a', 4) + G(...tip, L('M0 0l-34-30M0 0l34-30M-24-10h48', '#c9ced4', 4) + C(0, 0, 5, '#5b6064') + (stage === 2 ? G(Math.sin(t * 2) * 3, -14, E(0, -8, 13, 9, '#8f949c') + C(10, -17, 6.500, '#7d828a') + C(12, -18, 1.600, '#33222b') + P('M16-17l7 2-7 2z', '#e59a4b')) : ''));
    if (stage === 2 && bird && t - bird > 1.6) { bird = 0; cap('A pigeon has sat down on the end of it. It’s from the loudspeaker. It looks surprised.'); }
    put2('#ae', s); if (stage > 2) end += dt; return end > 2.4;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; await done2('Sit down with everybody'); closeOv(); return { south: south > 3 ? 1 : 0 };
}

// ---- nine o'clock: the loudspeaker plays the accordion, and can't hear anything over itself ----
// Leader Ri can only talk while it's loud. Hold to let her, and let go when the tune goes quiet.
async function accordionTask(lines) {
  page2('Nine o’clock', R(-1800, -900, 4400, 2400, '#5f8f8a') + [...Array(60)].map((_, k) => T(-800 + (k % 30) * 66, 20 + (k / 30 | 0) * 74 + k % 2 * 30, 15, '☆', '#78a7a1')).join('') + R(-1800, 168, 4400, 72, '#b58583') + R(-1800, 162, 4400, 8, '#e9d3c4') + R(-1800, 236, 4400, 1200, '#9a6e35') + R(-1800, 236, 4400, 8, '#0002') + '<g id="ac"></g>', 'Hold to let Leader Ri talk, while the accordion is loud. Let go before it goes quiet, or it’ll hear her.', BTN('a', '', 'Hold: let her talk'));
  const mus5 = v => { if (Snd.ctx) Snd.mus.gain.setTargetAtTime(v, Snd.ctx.currentTime, .2); }; mus5(0);
  ov.classList.add('own', 'accordion'); const h = hands(), TUNE = [0, 4, 7, 12, 7, 4, 2, 5, 9, 14, 9, 5, -1, 2, 7, 11, 7, 2, 0, 4, 7, 4, 0, -5]; let i = 0, n = 0, t = 0, beat = 0, b = 0, loud = 1, mt = 6, vol = 1, shy = 0, pause = 0, heard = 0, end = 0, talk = 0, md = 0;
  mouse2((x, y, dn) => { if (dn) md = 1; }); const up = () => md = 0; addEventListener('pointerup', up); const c = q2('.cap'), show = (s, k) => { const o2 = document.createElement('span'), a = document.createElement('span'), z = document.createElement('span'); a.textContent = s.slice(0, k); z.textContent = s.slice(k); z.style.opacity = 0; o2.append(a, z); c.replaceChildren(o2); };
  await frames(dt => {
    h.read(); t += dt; mt -= dt; shy -= dt; if (mt < 0) { loud = 1 - loud; mt = loud ? 5 + Math.random() * 3 : 1.9 + Math.random(); }
    const fading = loud && mt < 1.1; vol += ((loud ? fading ? .45 : 1 : .06) - vol) * Math.min(1, dt * 7);
    if ((beat -= dt) < 0) { beat = .21; const f = 220 * 2 ** (TUNE[b++ % TUNE.length] / 12); Snd.note(f * 2, Snd.now(), .2, .055 * vol, 'sawtooth'); if (b % 3 === 1) Snd.note(f, Snd.now(), .5, .05 * vol, 'square'); }
    const on = (h.hold || md) && shy < 0 && !end; talk = on;
    if (on && !loud && mt < 1.9) { heard++; shy = 1.6; n = 0; S.hes++; Snd.fx('click'); cap(['“What a lovely accordion!” says Grandma, straight at it. Leader Ri has stopped with her mouth open.', '“And so many notes!” says Grandma. “Somebody must have counted them.”', 'Grandma coughs until it starts up again. She can keep that up for hours.'][(heard - 1) % 3]); }
    else if (on) { const [w, L] = lines[i]; if (n < L.length) { n += dt * 26; show(L, Math.ceil(n)); pause = 1; } else if ((pause -= dt) < 0) { n = 0; if (++i >= lines.length) { i = lines.length - 1; end = .01; Snd.fx('ok'); } } }
    if (end) end += dt; head2(end ? 'Twenty to ten' : !loud ? 'It’s gone quiet' : fading ? 'It’s nearly the end of the verse' : 'The accordion is loud');
    const who = lines[i][0], w = [...Array(7)].map((_, k) => { const r = 40 + ((t * 70 + k * 40) % 280), a = -.5 + k * .22; return G(256 + Math.cos(a + .5) * r * 1.4, 84 + Math.sin(a) * r * .55, T(0, 0, 34, k % 2 ? '♪' : '♫', '#fff3cd'), '') .replace('<g ', `<g opacity="${(vol * Math.max(0, 1 - r / 320)).toFixed(2)}" `); }).join('');
    put2('#ac', G(206, 74, `<g transform="scale(${1 + vol * .07 * Math.sin(t * 15)})">${R(-52, -46, 104, 92, '#7d5136', 8) + C(0, 0, 34, '#c9a06a') + [8, 17, 26].map(r => C(0, 0, r, 'none', 'stroke="#7d5136" stroke-width="3"')).join('')}</g>`) + w + (vol < .3 ? G(288, 66, T(0, 0, 40, '?', '#ffd34d')) : '')
      + R(136, 142, 140, 12, '#0004', 6) + R(136, 142, 140 * vol, 12, vol > .7 ? '#4fb286' : vol > .3 ? '#ffd34d' : '#d9322e', 6)
      + G(650, 304, `<g transform="scale(.95)">${Who.gran()}</g>`) + G(336, 312, `<g transform="scale(1.02)">${hero()}</g>`) + G(486, 314 - (talk && who === 'ri' ? Math.abs(Math.sin(t * 9)) * 2 : 0), `<g transform="scale(1)${talk && who === 'ri' ? ' rotate(-2)' : ''}">${Who.ri(1)}</g>`) + G(412, 326, R(-74, -30, 148, 10, '#7d5136', 4) + R(-60, -22, 8, 24, '#6b4a34') + R(52, -22, 8, 24, '#6b4a34') + P('M-14-30q-4-16 14-16t14 16z', '#fff8f4') + C(34, -36, 9, '#fff8f4')));
    return end > 1.4;
  });
  removeEventListener('pointerup', up); h.off(); ov.onpointermove = ov.onpointerdown = null; mus5(.5); closeOv(); return heard;
}

// ---- the telephone can hear whether you're smiling ----
// The smile sinks by itself. Hold to lift it, and keep it off the top: the voice only goes on while it can hear the right amount.
async function phoneTask(lines) {
  page2('Smile, so that they can hear it', R(-1800, -900, 4400, 2400, '#eab0a7') + [-330, -190, -50, 690, 830, 970].map(x => R(x - 6, 24, 92, 122, '#fbf1e6', 4) + R(x, 30, 80, 110, '#bcd6da', 2)).join('') + R(-1800, 270, 4400, 1300, '#c3b8a6') + '<g id="ph"></g>', 'Hold to lift the corners. Let go before it’s too much. They can hear teeth.', BTN('a', '', 'Hold: smile'), '0 8 760 316');
  ov.classList.add('own', 'phone5'); const h = hands(), tell = telling(lines.map(s => ['Telephone', s]), 40); let v = .35, dv = 0, t = 0, md = 0, end = 0, out = 0, inn = 0, all = 0, said = 0; mouse2((x, y, d) => { if (d) md = 1; }); const up = () => md = 0; addEventListener('pointerup', up);
  await frames(dt => {
    h.read(); t += dt; dv += ((h.hold || md ? .62 : -.42) - dv) * Math.min(1, dt * 5); v = near5(v + dv * dt, 0, 1); if (v === 0 || v === 1) dv = 0;
    const lo = .46, hi = .8, ok = v > lo && v < hi; if (t > 2.5 && !end) { all += dt; if (ok) { inn += dt; out = 0; tell.tick(dt); if (tell.pull() && tell.over) { end = .01; Snd.fx('ok'); } else if (tell.shown < tell.goal && (t * 14 | 0) !== said) { said = t * 14 | 0; if (said % 2) Snd.note(300 + Math.random() * 60, Snd.now(), .04, .02, 'square'); } } else { out += dt; if (out > .9 && out - dt <= .9) { Snd.fx('click'); cap(v < lo ? ['“You have stopped smiling. We heard it go.”', '“Is there something the matter with the line? It sounds like a face.”'][S.hes++ % 2] : ['“That is too much. What have you heard?”', '“That was nearly a laugh. Who is there with you?”'][S.hes++ % 2]); } } }
    if (end) end += dt; head2(end ? 'They’ve hung up' : ok ? 'They can hear it' : v < .5 ? 'They can’t hear it' : 'They can hear too much');
    const m = { c: v * 11, k: 2 + v * 6, e: v > hi ? 8 : 2 }, col = ok ? '#4fb286' : '#d9322e';
    put2('#ph', `<g data-v="${v.toFixed(3)}"></g>` + R(150, 30, 96, 140, '#4b3a34', 10) + R(162, 76, 72, 80, '#6a544b', 6) + C(198, 116, 26, '#e9dfd2') + C(198, 116, 9, '#4b3a34') + [0, 1, 2, 3, 4, 5, 6].map(i => C(198 + Math.cos(i * .8 - .6) * 18, 116 + Math.sin(i * .8 - .6) * 18, 3, '#6a544b')).join('') + L(`M198 170Q210 262 ${330} 226`, '#2a2222', 5)
      + G(392, 480, `<g transform="scale(2.35)">${hero()}</g>`) + E(392, 240, 27, 14, '#f5cfb1') + (v > hi ? P(`M372 234q20 ${8 + v * 30} 40 0z`, '#a5333a') + P('M375 235h34l-2 5h-30z', '#fff') : L(`M374 ${240 - (v - .4) * 12}Q392 ${240 + (v - .4) * 40} 410 ${240 - (v - .4) * 12}`, '#33222b', 4.500)) + L('M322 178q-16 34 6 58', '#2a2222', 17) + C(320, 176, 15, '#2a2222') + C(334, 238, 15, '#2a2222')
      + R(560, 30, 40, 226, '#fffaf0', 20) + R(566, 256 - hi * 226, 28, (hi - lo) * 226, '#4fb286', 6, 'opacity=".55"') + C(580, 246 - v * 206, 17, col, 'stroke="#fff" stroke-width="4"') + T(638, 60, 17, 'too much', '#8c4a42') + T(634, 256 - (hi + lo) / 2 * 226 + 6, 19, 'gladly', '#2f7f5f') + T(630, 244, 17, 'silence', '#8c4a42'));
    return end > 1.4;
  });
  removeEventListener('pointerup', up); h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv(); S.f.phone = Math.round(inn / Math.max(.1, all) * 100);
}

// ---- stars, which nobody has ordered ----
// Look about in the dark. Wherever Bora looks for a moment a star comes out, and Comrade Jin counts it, and says a bit more.
async function starTask(lines) {
  page2('', '<defs><radialGradient id="gz"><stop stop-color="#5d5f9a" stop-opacity=".75"/><stop offset="1" stop-color="#5d5f9a" stop-opacity="0"/></radialGradient></defs>' + R(-1800, -900, 4400, 2400, '#0d0e22') + '<g id="sr"></g>', 'Look about. They come out if you look at them for a moment.', BTN('left', '◀', '') + BTN('up', '▲', '') + BTN('down', '▼', '') + BTN('right', '▶', ''), '0 0 760 324');
  ov.classList.add('own', 'still', 'dark', 'stars5'); const h = hands(), tell = telling(lines, 44), found = []; let x = 380, y = 120, to = null, t = 0, gap = 0, end = 0, n = 0, last = [380, 120]; mouse2((mx, my) => { to = [mx, my]; });
  const make = () => { let b; for (let i = 0; i < 30; i++) { b = [70 + Math.random() * 620, 34 + Math.random() * 150]; if (Math.hypot(b[0] - last[0], b[1] - last[1]) > 130 && !(b[0] > 220 && b[0] < 520 && b[1] > 118) && found.every(f => Math.hypot(f[0] - b[0], f[1] - b[1]) > 44)) break; } return { x: b[0], y: b[1], v: 0 }; }; let near = [make(), make()];
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); if (h.x || h.y) to = null; let vx = h.x, vy = h.y; if (to) { const d = Math.hypot(to[0] - x, to[1] - y); if (d > 6) { vx = (to[0] - x) / d; vy = (to[1] - y) / d; } } x = near5(x + vx * 260 * dt, 30, 730); y = near5(y + vy * 240 * dt, 16, 206);
    for (const s of near) if (!end && Math.hypot(s.x - x, s.y - y) < 40) { s.v += dt * 1.7; if (s.v >= 1 && tell.ready() && t > 1.4) { s.got = 1; found.push([s.x, s.y]); last = [s.x, s.y]; n++; Snd.note([523, 587, 659, 784, 880][n % 5], Snd.now(), .5, .03, 'sine'); tell.pull(); if (tell.over) { end = .01; Snd.fx('ok'); } } else s.v = Math.min(1, s.v); } else s.v = Math.max(0, s.v - dt * .5);
    near = near.map(s => s.got ? make() : s); if (end) end += dt;
    const tw = (a, b, k, r = 4) => `<g opacity="${k.toFixed(2)}">${C(a, b, r * 3.4, '#cfd6ff', 'opacity=".16"') + P(`M${a} ${b - r * 2}l${r * .5} ${r * 1.5} ${r * 1.5} ${r * .5}-${r * 1.5} ${r * .5}-${r * .5} ${r * 1.5}-${r * .5}-${r * 1.5}-${r * 1.5}-${r * .5} ${r * 1.5}-${r * .5}z`, '#fffbe6')}</g>`;
    put2('#sr', `<g data-gx="${x}" data-gy="${y}"></g>` + near.map(s => `<g data-st="1" data-sx="${s.x}" data-sy="${s.y}"></g>`).join('') + `<circle cx="${x}" cy="${y}" r="92" fill="url(#gz)"/>` + found.map(([a, b], i) => tw(a, b, .75 + .25 * Math.sin(t * 2 + i * 1.7), 4 + i % 3)).join('') + near.map(s => tw(s.x, s.y, .16 + .1 * Math.sin(t * 3 + s.x) + s.v * .75, 3 + s.v * 2.5)).join('') + (end ? [...Array(60)].map((_, i) => C(20 + i * 197.3 % 720, 14 + i * 61.8 % 200, i % 4 ? 1.5 : 2.5, '#fff', `opacity="${Math.min(.8, end * .6)}"`)).join('') : '')
      + P('M-1800 236h1900v-26h90v26h520v-40h110v40h1900v900H-1800z', '#070814') + `<g opacity=".72">` + G(300, 322, `<g transform="scale(.95)">${Who.jin(1)}</g>`) + G(440, 324, `<g transform="scale(1)">${hero()}</g>`) + '</g>' + (n ? T(600, 300, 34, 42 + n, '#8f93c9') : ''));
    return end > 2.4;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv(); S.f.starsSeen = 42 + n;
}
