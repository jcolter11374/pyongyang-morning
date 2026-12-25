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

// ---- tying the scarf while the loudspeaker explains ----
async function scarfTask(lines) {
  const ST = [['left', 'Left side over'], ['right', 'Right side over'], ['up', 'Up through the middle'], ['down', 'Down through the loop'], ['up', 'Push the knot up'], ['down', 'Pull it tight']];
  page2('', R(-1800, -900, 4400, 2400, '#a9d8c6') + [...Array(46)].map((_, i) => R(-1000 + i * 60, -900, 26, 2400, '#b4dfce')).join('') + R(186, -60, 388, 520, '#c99b4e', 16) + R(202, -44, 356, 520, '#dff0ee', 8) + L('M230 300L330 -20M260 330L380 -10', '#ffffff', 10, 'opacity=".35"') + R(610, 60, 96, 84, '#7d5136', 8) + C(658, 102, 28, '#4a3328') + [0, 1, 2].map(i => L(`M636 ${92 + i * 10}h44`, '#c9a06a', 3)).join('') + '<g id="sf"></g>', 'The scarf is a corner of the Party’s flag. Tie it the way that everybody ties it.', BTN('left', '◀', '') + BTN('up', '▲', '') + BTN('down', '▼', '') + BTN('right', '▶', ''), '0 0 760 320');
  ov.classList.add('own', 'scarf5'); const h = hands(), tell = telling(lines, 58); let n = 0, t = 0, k = 0, md = '', end = 0, bad = 0, tied = 0, go = 0; mouse2((x, y, d) => { if (d) md = Math.abs(x - 380) > Math.abs(y - 200) * 1.1 ? x < 380 ? 'left' : 'right' : y < 200 ? 'up' : 'down'; });
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); const d = h.dir || md; md = ''; bad = Math.max(0, bad - dt * 2); k = Math.min(1, k + dt * 5); if (go) { go += dt; if (go > .9) { go = 0; if (tell.over) end = .01; else { n = 0; k = 1; } } }
    const need = ST[n], ready = t > 1 && !go && !end && tell.ready(); if (d && ready) { if (d === need[0]) { tell.pull(); n++; k = 0; Snd.note([262, 294, 330, 392, 440, 523][n - 1], Snd.now(), .1, .04, 'sine'); if (n === ST.length) { tied++; n = ST.length - 1; go = .01; Snd.fx(tell.over ? 'ok' : 'pop'); } } else { bad = 1; Snd.fx('click'); } }
    if (end) end += dt; const m = go || end ? 6 : n; head2(end ? 'Exactly like everybody' : go ? tell.over ? 'Perfect' : 'It leans to the west. Again!' : need[1]);
    q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', ready && b.dataset.m === need[0]));
    const red = '#d9322e', dk = '#b3262a', sw = (1 - k) * 14, x = 380 + Math.sin(bad * 20) * 5, y = 262, A = { left: 'M0 0l26-20v12h30v16h-30v12z', right: 'M56 0l-26-20v12H0v16h30v12z', up: 'M28-26l22 28H38v26H18V2H6z', down: 'M28 28L6 0h12v-26h20V0h12z' };
    put2('#sf', '<g transform="translate(53 -30) scale(.86)">' + G(x, 530, `<g transform="scale(3)">${hero()}</g>`) + E(x, y + 40, 78, 46, '#fbf6ea') + P(`M${x - 74} ${y - 6}Q${x} ${y + 34} ${x + 74} ${y - 6}L${x + 60} ${y - 22}Q${x} ${y + 10} ${x - 60} ${y - 22}z`, red)
      + (m < 1 ? P(`M${x - 66} ${y - 4}l-14 96 44-20 4-60z`, red) : P(`M${x - 50} ${y + 6}Q${x} ${y + 30} ${x + 44 - sw} ${y + 72}l-26 12Q${x - 20} ${y + 48} ${x - 62} ${y + 10}z`, red)) + (m < 2 ? P(`M${x + 66} ${y - 4}l14 96-44-20-4-60z`, dk) : P(`M${x + 50} ${y + 6}Q${x} ${y + 30} ${x - 44 + sw} ${y + 72}l26 12Q${x + 20} ${y + 48} ${x + 62} ${y + 10}z`, dk))
      + (m >= 3 ? P(`M${x - 14} ${y + 26}l${m >= 4 ? 0 : 4} -${m >= 4 ? 8 : 40}h22l6 40z`, red) : '') + (m >= 4 ? P(`M${x - 18} ${y + 18}h36l6 26q-24 10-48 0z`, red) + L(`M${x - 6} ${y + 20}l-3 24M${x + 7} ${y + 20}l3 24`, dk, 3) : '') + (m >= 6 ? P(`M${x - 6} ${y + 42}l-34 62 30-8 10-46zM${x + 6} ${y + 42}l34 62-30-8-10-46z`, red) : '')
      + (ready ? G(x - 28 + { left: -150, right: 150, up: 0, down: 0 }[need[0]], { left: 190, right: 190, up: 66, down: 300 }[need[0]] + Math.sin(t * 6) * 4, P(A[need[0]], '#ffd34d', 'stroke="#fff" stroke-width="4"')) : '') + '</g>' + R(-1800, 326, 4400, 1500, '#9c6b43') + R(-1800, 326, 4400, 9, '#7d5136'));
    return end > 1.6;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv(); S.f.scarfs = tied;
}

// ---- an umbrella with something in it, and Leader Ri walking up and down ----
async function sideTask(lines) {
  page2('Keep it behind you', wall5('#eab0a7', '#c3b8a6', 262) + [-330, -190, -50, 90, 230, 480, 620, 760, 900].map(x => R(x - 6, 24, 92, 110, '#fbf1e6', 4) + R(x, 30, 80, 98, '#bcd6da', 2)).join('') + '<g id="sd5"></g>', 'It’s a fat umbrella. Keep it on the side where Leader Ri isn’t.', LR5('', 'Left hand', 'Right hand'), '0 20 760 310');
  ov.classList.add('own', 'side5'); const h = hands(), tell = telling(lines, 52); let t = 0, rx = 640, go = 640, wait5 = 1.8, umb = -1, ux = -1, out = 0, caught = 0, end = 0, face = -1, shy = 0; mouse2((x, y, d) => { if (d || Math.abs(x - 380) > 70) umb = x < 380 ? -1 : 1; });
  await frames(dt => {
    h.read(); t += dt; if (h.x || h.dir === 'left' || h.dir === 'right') umb = (h.x || (h.dir === 'left' ? -1 : 1)) < 0 ? -1 : 1; ux += (umb - ux) * Math.min(1, dt * 10); const v = 215;
    if (Math.abs(go - rx) > 4) { face = Math.sign(go - rx); rx += face * Math.min(Math.abs(go - rx), v * dt); wait5 = .7 + Math.random() * 1.1; } else if (!end) { wait5 -= dt; if (wait5 < 0 && t > 3) go = Math.random() < .72 ? rx > 380 ? 110 + Math.random() * 70 : 580 + Math.random() * 70 : rx > 380 ? 580 + Math.random() * 70 : 110 + Math.random() * 70; }
    const side = Math.abs(rx - 380) < 46 ? 0 : Math.sign(rx - 380), bare = side && ux * side > .15; out = bare ? out + dt : 0; shy = Math.max(0, shy - dt);
    if (!shy) tell.tick(dt); if (!bare && !shy && !end && t > 1.4 && tell.pull() && tell.over) { end = .01; Snd.fx('ok'); }
    if (out > .75 && !shy && !end) { shy = 2.6; out = 0; caught++; Snd.fx('ri'); cap(['“That’s a fat umbrella,” says Leader Ri. It’s expecting a lot of sunshine.', '“Is something ticking in there?” No, Leader Ri. It’s only the ribs.', 'Leader Ri looks at the umbrella, and then for a long time at the sky.'][(caught - 1) % 3]); }
    if (end) end += dt; const uX = 380 + ux * 58, walk = Math.abs(go - rx) > 4 ? Math.abs(Math.sin(t * 10)) * 5 : 0;
    const ri = G(rx, 306 - walk, `<g transform="scale(${1.16 * (rx < 380 ? 1 : -1)} 1.16)">${Who.ri()}</g>`), bora = G(380, 312, `<g transform="scale(1.2)">${hero()}</g>`), um = G(uX, 312, `<g transform="rotate(${(ux * 7).toFixed(1)})">` + P('M0 0l-7-22Q-26-70-15-112h30q11 42-8 90z', '#34406b') + P('M0-20q-12-50-6-92h12q6 42-6 92z', '#46548a') + L('M0-112v-16q0-12 11-12', '#7d5136', 6) + P('M-13-100l-10-7 12-7z', '#ffd34d') + '</g>');
    put2('#sd5', E(rx, 308, 40, 7, '#0002') + ri + E(380, 314, 44, 8, '#0002') + um + bora + L(`M${380 + ux * 30} 246L${uX} 208`, '#f4efe6', 12) + C(uX, 206, 9, '#f0c4a4') + (bare && !shy ? T(rx, 92, 40, '?', '#d9322e') : ''));
    q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', !!bare && b.dataset.m === (side > 0 ? 'left' : 'right')));
    return end > 1.6;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv(); S.f.seenumb = caught;
}

// ---- the other sixteen lanterns ----
const hookWalk = lines => strollTask({ cls: 'hook5', head: 'The other sixteen', done: 'Forty, all present', start: 'Walk along the hooks with Comrade Jin. Sixteen of the lanterns are the kind that isn’t there. Count those too.', key: 'Count them', dip: 0, first: 420, every: 360, lines,
  wall: cam => R(-1800, -900, 4400, 2400, '#a87a5c') + R(-1800, 0, 4400, 236, '#c79a78') + [...Array(8)].map((_, i) => R(-140 + i * 140 - cam % 140, 0, 5, 236, '#b58865')).join('') + L('M-1800 58H2600', '#6d4a36', 7) + R(-1800, 236, 4400, 1300, '#8a6a58') + R(-1800, 236, 4400, 8, '#0002'),
  stop: (i, ok, t) => [0, 1, 2].map(k => { const x = -66 + k * 66, no = 25 + i * 3 + k; return L(`M${x} 58v16q0 12 10 8`, '#4b3324', 5) + (ok && no <= 40 ? `<path d="M${x - 21} 100q21-20 42 0v30q-21 20-42 0z" fill="none" stroke="#fff3dc" stroke-width="3" stroke-dasharray="6 7"/>` + T(x, 122, 19, no, '#fff3dc') : ''); }).join('') + (ok ? '' : L(`M0 ${108 + Math.sin(t * 5) * 4}v-14M-9 ${104 + Math.sin(t * 5) * 4}l9-10 9 10`, '#ffd34d', 6)),
  who: () => Who.jin(), me: a => hero() + (a ? L('M14-62L44-104', '#f0c4a4', 9) : '') });

// ---- carrying the General's flower across the yard ----
const potWalk = lines => strollTask({ cls: 'pot5', head: 'Carry the flower home', done: 'It has heard everything', start: 'Walk with Leader Ri. At each loudspeaker, lift the flower up, so that it can hear the General’s song.', key: 'Lift it up', dip: 0, first: 450, every: 440, lines,
  wall: cam => R(-1800, -900, 4400, 2400, '#cfe3ea') + R(-1800, 0, 4400, 262, '#eab0a7') + [...Array(9)].map((_, i) => { const x = -140 + i * 130 - cam % 130; return R(x, 36, 76, 98, '#fbf1e6', 4) + R(x + 6, 42, 64, 86, '#bcd6da', 2); }).join('') + R(-1800, 250, 4400, 1300, '#c3b8a6') + R(-1800, 250, 4400, 8, '#0002'),
  stop: (i, ok, t) => L('M0 262V84', '#7d6a62', 8) + P('M-6 60l52-24v72l-52-24z', '#8f969c') + R(-22, 56, 22, 32, '#6c7378', 4) + [0, 1].map(k => T(66 + k * 24, 62 + Math.sin(t * 4 + k * 2) * 8, 26, k ? '♪' : '♫', ok ? '#4fb286' : '#d9322e')).join(''),
  who: () => Who.ri(), me: a => { const u = a ? Math.sin(Math.min(1, a) * Math.PI) * 74 : 0; return hero() + G(0, -58 - u, `<g transform="scale(.8)">${R(-22, -4, 44, 32, '#b9713e', 5) + L('M0-4v-26', '#43a35b', 5) + [0, 60, 120, 180, 240, 300].map(d => `<g transform="translate(0 -40) rotate(${d})">${E(0, -13, 9, 13, '#d9322e')}</g>`).join('') + C(0, -40, 7, '#ffd34d')}</g>`) + (u > 8 ? L(`M-15-62L-14 ${-50 - u}M15-62L14 ${-50 - u}`, '#f4efe6', 9) : ''); } });

// ---- the paper flowers, which have been sat next to all evening ----
async function petalTask(lines) {
  const DIR = ['up', 'right', 'down', 'left']; page2('', R(-1800, -900, 4400, 2400, '#141225') + [...Array(70)].map((_, i) => C(-500 + (i * 197.3) % 1760, -120 + (i * 61.8) % 330, i % 6 ? 1.3 : 2.2, '#fff', 'opacity=".5"')).join('') + R(-1800, 268, 4400, 1300, '#211d35') + '<g id="pt"></g>', 'They’ve been squashed. Push each petal out, whichever way it points.', BTN('left', '◀', '') + BTN('up', '▲', '') + BTN('down', '▼', '') + BTN('right', '▶', ''), '0 20 760 310');
  ov.classList.add('own', 'still', 'dark', 'petal5'); const h = hands(), tell = telling(lines, 56), F = [...Array(4)].map((_, f) => [0, 1, 2, 3].map(k => 0)), order = [[0, 2, 1, 3], [1, 3, 0, 2], [3, 0, 2, 1], [2, 1, 3, 0]], col = ['#ff8fa3', '#ffb84d', '#c08be0', '#ff8fa3']; let n = 0, u = 0, t = 0, end = 0, mv = ''; mouse2((x, y) => { const dx = x - 430, dy = y - 170; mv = Math.hypot(dx, dy) < 26 ? '' : Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 'left' : 'right' : dy < 0 ? 'up' : 'down'; });
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); const now = Math.abs(h.x) > .5 && Math.abs(h.x) >= Math.abs(h.y) ? h.x < 0 ? 'left' : 'right' : Math.abs(h.y) > .5 ? h.y < 0 ? 'up' : 'down' : mv, f = n >> 2, k = n < 16 ? order[f][n % 4] : -1, on = k >= 0 && now === DIR[k];
    if (t > 1 && (on || n >= 16) && !end) { if (tell.pull() && tell.over) { end = .01; Snd.fx('ok'); } } if (on) { u += dt * .42; if (u >= 1) { F[f][k] = 1; n++; u = 0; Snd.note([330, 392, 440, 523][n % 4], Snd.now(), .12, .03, 'sine'); } } else u = Math.max(0, u - dt * .3); if (end) end += dt;
    if (n < 16) F[f][k] = u; q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', !on && !end && k >= 0 && b.dataset.m === DIR[k]));
    const flower = (x, y, s, i) => G(x, y, `<g transform="scale(${s})">` + L('M0 0q6 60 0 118', '#5f9a68', 9) + [0, 1, 2, 3].map(q => { const o = F[i][q], c = col[i]; return `<g transform="rotate(${q * 90})">` + (o < 1 ? P(`M-9 0q${-6 - o * 14} ${-16 - o * 16} ${2 - o * 2} ${-26 - o * 34}l7 6 6-8q${10 + o * 10} ${18 - o * 6} 3 ${28 + o * 36}z`, c, `opacity="${.55 + o * .45}"`) : E(0, -36, 24, 32, c)) + '</g>'; }).join('') + C(0, 0, 14, '#ffe9b0') + '</g>');
    const i0 = Math.min(3, f); put2('#pt', G(120, 312, `<g transform="scale(1.2)" opacity=".86">${Who.gran()}</g>`) + G(222, 314, `<g transform="scale(1.16)" opacity=".86">${hero()}</g>`) + R(606, 246, 150, 60, '#6b4a34', 8) + [0, 1, 2, 3].filter(i => i !== i0 || end).map((i, j) => flower(630 + j * 34, 218 - j % 2 * 16, .5, i)).join('') + (end ? '' : flower(430, 168, 1.5, i0) + (k >= 0 ? `<g transform="translate(430 168) rotate(${k * 90}) translate(0 ${-112 - Math.sin(t * 6) * 5})">${P('M0-16l15 18H-15z', '#ffd34d')}</g>` : '')));
    return end > 1.8;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; ov.className = ''; closeOv(); S.f.petals5 = n;
}
D.granYard = (old => async function () {
  const f = S.f; if (!S.dark) return old.call(this); if (f.dGran && f.petals5) return say('gran', 'Go round the others, love. I’m all right. I’ve got my flowers.');
  star('dGran'); await say('gran', 'I’ve got the flowers next to me. They’re paper. I’ve been sitting here all evening next to his seat, not looking at it.');
  await petalTask([['Bora', 'Do you miss him?'], ['Grandma', 'Every morning. I go to shout down to him about the weather.'], ['Grandma', 'He’d have hated this. Three hours sitting up straight. He’d have said something by now, and we’d all have had to not hear it.'], ['Bora', 'I still have his umbrella.'], ['Grandma', 'I know. He only ever lent it to people he liked. He told me once he’d been waiting for you to be tall enough.'], ['Bora', 'They gave me a form about everyone.'], ['Grandma', 'I know. What did you put for me?'], ['Grandma', 'Cheerful. Hm. Well, I’m seventy-four, I’ve been cheerful. Rub it out if you want the space.']]); render(1);
  await say('gran', 'I can’t tell you what to put for the boy. I’ve been asked things like that. I didn’t always do it right.', 'I’ll think the same of you in the morning. That’s the only thing I can promise, so I’m promising it.');
})(D.granYard);

// ---- the two talks in the dark that need a pair of hands ----
const night5 = id => R(-1800, -900, 4400, 2400, '#141225') + [...Array(70)].map((_, i) => C(-500 + (i * 197.3) % 1760, -120 + (i * 61.8) % 330, i % 6 ? 1.3 : 2.2, '#fff', 'opacity=".5"')).join('') + `<g id="${id}"></g>`;

// The baby has never slept through an evening before. Rock her while her parents talk.
async function rockTask(lines) {
  page2('', night5('rk'), 'Rock her. Go the way that she’s going.', LR5('', '', ''), '0 20 760 310'); ov.classList.add('own', 'still', 'dark', 'rock5');
  const h = hands(), tell = telling(lines, 60); let t = 0, ph = 0, amp = 8, end = 0, stir = 0, md = 0; mouse2(x => { md = x < 330 ? -1 : x > 430 ? 1 : 0; });
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); ph += dt * 1.9; const way = Math.cos(ph) > 0 ? 1 : -1, go = h.x || md, ok = Math.sign(go) === way && go; amp = near5(amp + (ok ? 5 : go ? -4 : -1.6) * dt, 3, 15); stir = near5(stir + (go && !ok && Math.abs(Math.cos(ph)) > .35 ? dt * 1.4 : -dt), 0, 1);
    if (t > 1.2 && ok && !end && tell.pull() && tell.over) { end = .01; } if (end) end += dt;
    q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', !end && !ok && b.dataset.m === (way < 0 ? 'left' : 'right')));
    const a = Math.sin(ph) * amp, awake = stir > .6;
    put2('#rk', G(110, 318, `<g transform="scale(1.24)" opacity=".8">${Who.oh()}</g>`) + G(650, 318, `<g transform="scale(1.24)" opacity=".8">${hero()}</g>`) + `<g transform="rotate(${a} 380 330)">` + P('M236 246q144 104 288 0l-14 36q-130 66-260 0z', '#6b4a34') + P('M226 150h308l-26 118q-128 44-256 0z', '#8a6244') + [0, 1, 2, 3].map(i => L(`M${270 + i * 73} 156l${8 - i * 5} 118`, '#744f36', 5)).join('') + E(380, 152, 156, 26, '#5b3f2c') + P('M244 150q136-60 272 0 4 60-136 64-140-4-136-64z', '#c98da0') + P('M244 162q136 46 272 0l-4 26q-132 44-264 0z', '#b3758a') + G(380, 118, E(0, 0, 50, 44, '#e2b79c') + P('M-12-42q12-14 22 2-8 4-22-2z', '#4a3530') + (awake ? C(-18, 2, 4, '#3a2a2a') + C(18, 2, 4, '#3a2a2a') + E(0, 20, 6, 5, '#a35a5a') : L('M-26 2q8 7 16 0M10 2q8 7 16 0', '#5a4038', 3.4) + L('M-6 19q6 4 12 0', '#a35a5a', 3)) + E(-30, 14, 8, 5, '#d99a8c') + E(30, 14, 8, 5, '#d99a8c')) + '</g>');
    return end > 1.8;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; ov.className = ''; closeOv();
}

// Leader Ri can't see their own hands. Bora can find them.
async function handTask(lines, shake = 1) {
  page2('', night5('hd'), 'Leader Ri’s hands won’t keep still. Put yours over them, and go where they go.', LR5('', '', ''), '0 20 760 310'); ov.classList.add('own', 'still', 'dark', 'hands5');
  const h = hands(), tell = telling(lines, 64); let t = 0, x = 300, warm = 0, end = 0, to = null; mouse2(a => { to = a; });
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); if (h.x) to = null; const r = 380 + (Math.sin(t * .62) * 92 + Math.sin(t * 1.37 + 1) * 34) * shake, v = h.x || (to !== null ? near5((to - x) / 30, -1, 1) : 0); x = near5(x + v * 175 * dt, 190, 570); const on = Math.abs(x - r) < 42; warm = near5(warm + (on ? .5 : -.3) * dt, 0, 1);
    if (t > 1 && on && !end && tell.pull() && tell.over) end = .01; if (end) end += dt; q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', !on && !end && b.dataset.m === (r < x ? 'left' : 'right')));
    const j = (1 - warm) * 3 * shake, q = r + Math.sin(t * 31) * j, palm = (c, d, s) => P('M-46 20q-8-34 18-42l40-8q26 0 30 18l2 24q-6 22-40 24-40 2-50-16z', c) + [0, 1, 2, 3].map(i => L(`M${-16 + i * 15} ${-24 - (i % 3 ? 4 : 0)}q6-16 4-${26 + (i % 3 ? 6 : 0)}`, c, 14)).join('') + [0, 1, 2].map(i => L(`M${-9 + i * 15} -22v-14`, d, 2)).join('');
    put2('#hd', C(q, 190, 130, 'url(#gl)', `opacity="${warm * .55}"`) + P(`M${q - 150} 420L${q - 74} 214l46 8 6 200z`, '#2d5a55') + P(`M${q + 150} 420L${q + 74} 214l-46 8-6 200z`, '#2d5a55') + G(q - 38, 196, palm('#b98d76', '#9a705c')) + G(q + 38, 200, `<g transform="scale(-1 1)">${palm('#b98d76', '#9a705c')}</g>`)
      + P(`M${x - 128} 20L${x - 62} 136l36-14L${x - 70} -20z`, '#cfcadb') + P(`M${x + 128} 20L${x + 62} 136l-36-14L${x + 70} -20z`, '#cfcadb') + G(x - 34, 158, `<g transform="scale(.8 -.8)">${palm('#dcb49b', '#c2957d')}</g>`) + G(x + 34, 160, `<g transform="scale(-.8 -.8)">${palm('#dcb49b', '#c2957d')}</g>`));
    return end > 1.6;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; ov.className = ''; closeOv();
}
D.oh = (old => async function () {
  if (!S.dark || S.f.dOhs2) return old.call(this); star('dOhs'); S.f.dOhs2 = 1; await say('mrs', 'Shh. She’s asleep. It’s the loudspeaker that wakes her. This is the first time she’s slept through an evening.');
  await rockTask([['Mr. Oh', 'We haven’t always lived there, you know. In 101.'], ['Mr. Oh', 'You do know. Everybody knows. It was a Tuesday. We had an hour to pack.'], ['Mr. Oh', 'There was a cap, on the hook behind the door. We didn’t know what to do with it. I dust it.']]); render(1);
  const a = await ask('oh', 'What was he like?', ['He mended radios.', 'He always knew when it was going to rain.', 'He was kind to me.']); await say('oh', ['There’s a screwdriver in the drawer. It’s worn down to fit somebody’s hand. I wondered.', 'That’ll be why there’s a kettle on the outside sill. We’d left it there. We didn’t like to move it.', 'Yes. It feels like that, in there. We both said so.'][a]); return say('mrs', 'We’ll remember that. Not "always". Just from now on.');
})(D.oh);
D.riDark = async function () {
  star('dRi'); await say('ri', 'Sit down, if you like. I can’t see my own hands. It’s restful.'); if (!S.f.off) { S.f.off = 1; await say('ri', 'It came off when the lights went. It takes a bit of skin with it.'); }
  const Q = [['Are you frightened?', 1, ['Since Thursday. Before that I was only careful.', 'I thought careful was a different thing. It’s the same thing, in good shoes.']],
    ['What did you write about Uncle Pak?', 1.25, ['One word. I was given it, and I wrote it down.', 'I kept thinking there must have been something worse than that on the page, for what came after. There wasn’t. I’ve looked. It was enough.', 'It was my handwriting.']],
    ['There’s a page in here about you.', .8, ['I know. Don’t tell me what it says.', 'All evening I’ve been wondering which of these chairs had the pencil. And it’s you. …I’m glad, I think. Write what you like. I always did.']],
    ['What happens to Min-ho’s page?', 1.1, ['They know he said it. There were nine of us in that room, and a television. They want to see if we’ll say so.', 'If you write it down, that’s that. If you write "cheerful", they’ll be pleased, and they’ll want to see a lot more of it.', 'If you leave it empty… an empty box has to be somebody’s fault. I’ve never sent one up.', 'I can’t tell you which. I’m the last person who should tell you which.']]];
  let first = 1; while (Q.length) { const i = await ask('ri', first ? 'You’ve got the book on your knee. Ask me, if you want to ask me.' : 'Go on.', [...Q.map(q => q[0]), ...(first ? [] : ['(Leave Leader Ri in the dark a while.)'])]); if (i >= Q.length) break; first = 0; const [q] = Q.splice(i, 1); await handTask(q[2].map(s => ['Leader Ri', s]), q[1]); render(1); }
};

// ---- soup, with one noodle in it ----
async function soupTask(lines) {
  page2('Soup, with a noodle', R(-1800, -900, 4400, 2400, '#9c6238') + [...Array(24)].map((_, i) => L(`M-1800 ${-300 + i * 62}h4400`, '#8a5530', 4)).join('') + '<g id="sp"></g>', 'There’s a noodle in it. Hold the spoon under it for a moment, and it’s yours.', LR5('', '', ''), '0 20 760 310'); ov.classList.add('own', 'soup5');
  const h = hands(), tell = telling(lines, 58); let t = 0, x = 380, ph = 0, on = 0, sip = 0, n = 0, end = 0, to = null, v = .8; mouse2(a => { to = a; });
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); if (h.x) to = null; const go = h.x || (to !== null ? near5((to - x) / 24, -1, 1) : 0); x = near5(x + go * 215 * dt, 250, 510); ph += dt * v; const nx = 380 + Math.sin(ph) * 112 + Math.sin(ph * 2.3 + n) * 16, hit = Math.abs(nx - x) < 34;
    if (sip) { sip += dt; if (sip > .9) { sip = 0; ph += 2.4; v = .7 + (n * 7 % 5) * .13; if (tell.over) end = .01; } } else if (!end) { on = near5(on + (hit ? dt * 1.5 : -dt), 0, 1); if (on >= 1 && tell.ready()) { on = 0; n++; sip = .01; Snd.fx('pop'); tell.pull(); } } if (end) end += dt;
    head2(end ? 'Not one noodle left' : n ? `The same noodle, ${n} time${n > 1 ? 's' : ''}` : 'Soup, with a noodle'); q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', !hit && !end && !sip && b.dataset.m === (nx < x ? 'left' : 'right')));
    const up = sip ? Math.sin(Math.min(1, sip / .9) * Math.PI) * 46 : 0, nood = (a, b) => L(`M${a - 26} ${b}q10-16 20 0t20 0 14-6`, '#fff1c4', 8);
    put2('#sp', E(380, 186, 222, 124, '#0002') + E(380, 172, 216, 120, '#f6efe2') + E(380, 168, 188, 98, '#dcd0bb') + E(380, 172, 180, 90, '#d9a45c') + E(330, 150, 60, 16, '#e6b978') + [0, 1, 2].map(i => C(300 + i * 74 + Math.sin(t + i) * 5, 200 - i % 2 * 44, 5, '#7da35f')).join('') + (sip || end ? '' : nood(nx, 168 + Math.sin(t * 3) * 3))
      + (end ? '' : G(x, 178 - up, P('M20 6L156 104l16-14L36-10z', '#b9bfc4') + E(0, 4, 42, 24, '#cfd4d8') + E(0, 2, 34, 17, sip ? '#d9a45c' : '#dfae69') + (sip ? nood(4, 2) : '') + (on ? `<circle cx="0" cy="2" r="50" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="${on * 314} 314" transform="rotate(-90 0 2)"/>` : ''))));
    return end > 1.6;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv();
}
