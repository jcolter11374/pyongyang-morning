// Act three: the metro. Bora takes eight little ones from Revival to Victory, three stops, over a hundred meters down.
// Returns { ninth: 1 if the child who lives by the lamps was brought along, noted, swept, falls }.
// True of the real one: the names (Puhung, Yonggwang, Ponghwa, Sungni: Revival, Glory, Beacon, Victory), more than 110 m deep, 3.5 minutes of
// escalator with songs, 18 degrees all year, steel doors, chandeliers, newspapers behind glass, the mural "Song of a Bumper Crop",
// two portraits in every car, doors that shut hard. And the Juche Tower stands across the river, where the metro does not go.
SetPieces.metro = async kit => {
  if (typeof Stage2D === 'undefined') await new Promise((ok, no) => { const s = document.createElement('script'); const v = document.documentElement.dataset.v; s.src = 'setpieces/act3/stage2d.js' + (v ? '?v=' + v : ''); s.onload = ok; s.onerror = no; document.head.append(s); });
  const { KIDS, GROWN, child, clamp, lerp, ease, times, G } = Stage2D, { R, P, L, C, E } = Kit, N = 8, rnd = (a, b) => a + Math.random() * (b - a), out = { ninth: 0, noted: 0, swept: 0, falls: 0 };
  const g = await Stage2D.open(kit, { who: ['yun'] }), { x } = g, i = g.in;
  // the hats, for the corner of the screen: grey until the child has been found
  const hats = (on, n = N) => `<svg viewBox="0 0 ${n * 30} 30">${KIDS.slice(0, n).map((k, j) => G(j * 30 + 15, 24, P('M-12 0q0-17 12-17t12 17z', on(j) ? k.bare ? '#33262a' : k.hat : '#d8ccc4', on(j) ? 'stroke="#3a243066" stroke-width="1.5"' : '') + (k.bare ? '' : C(0, -18, 4, on(j) ? '#fff' : '#e9dfd8', `stroke="${on(j) ? k.hat : '#d8ccc4'}"`)))).join('')}</svg>`;
  const lampRow = (a, b, y) => times(Math.floor((b - a) / 26), n => C(a + n * 26, y, 4, '#fff6d0'));
  // a chandelier in coloured glass
  const chandelier = (cx, cy, s = 1) => G(cx, cy, L('M0-300V-60', '#c9a24a', 5) + times(4, n => E(0, -52 + n * 24, 30 + n * 27, 8, '#e0b84e') + times(5 + n * 2, k => { const a = (k + .5) / (5 + n * 2) * 2 - 1; return C(a * (28 + n * 27), -44 + n * 24, 8, ['#ffd34d', '#ff9fb0', '#8fdcc8', '#fff3c4', '#9fd0ff'][(k + n) % 5]) + C(a * (28 + n * 27) - 2, -47 + n * 24, 2.4, '#fff'); })) + E(0, 40, 26, 9, '#e0b84e') + C(0, 52, 12, '#ffd34d'), s);
  const marble = (a, y, w, h) => R(a, y, w, h, '#efe4d2') + times(Math.ceil(w / 120), n => R(a + n * 120, y, 3, h, '#d9c9b2') + L(`M${a + n * 120 + 18} ${y + h * .3}q24 ${h * .1} 40 ${h * .32}t34 ${h * .2}`, '#e2d3bd', 4));

  // ======== 1. the escalator ========
  async function escalator() {
    const SL = .3, ST = 56, kids = KIDS.slice(0, N).map((k, j) => ({ j, at: j + (j > 3 ? 2 : 1), bad: '', t: 0 })), bora = { at: 4.4, dir: 1, walk: 0 }; let going = 0, down = 0, act = null, passes = 0, scroll = 0;
    const WRONG = { up: ['Hands down', 'up'], back: ['Turn round', 'back'], sleep: ['Wake up', 'sleep'] }, others = []; let warden = null, flash = 0, next = 3;
    const py = a => a * ST * SL, floor = a => Math.floor(a) * ST * SL + ST * SL * ease(clamp((a % 1 - .62) / .38, 0, 1));
    for (let n = 0; n < 9; n++) others.push({ at: n * 2.1 - 2 + Math.random(), p: n % 4 });
    g.state = { part: 1, bora, kids, WRONG, get warden() { return warden; } }; // g.state is only read by test scripts
    g.cam.x = 5.5 * ST; g.cam.y = py(5.5) - 46; g.goal('Down to the platform'); g.tip(() => `${g.S() === 'Mouse' ? 'Click a child who has forgotten how to stand.' : `${g.S()}: walk along the stairs.  ${g.A()}: put a child straight.`}`);
    g.sim = dt => {
      g.cam.h = g.zoom(332, 400, 1000); if (going < 1) going = Math.min(1, going + dt * .5); scroll += dt * 150 * going; down = Math.min(110, down + dt * 2.35 * going);
      g.side(`−${Math.round(down)} m &nbsp; ${Math.round(9 + 9 * Math.min(1, down / 70))}°`);
      // along the stairs, or to where the mouse is
      let d = i.x; act = null; const reach = kids.filter(k => k.bad).map(k => ({ k, d: Math.abs(k.at + .5 - bora.at) })).sort((a, b) => a.d - b.d)[0];
      if (i.mouse && bora.goal !== undefined) d = Math.abs(bora.goal - bora.at) > .12 ? Math.sign(bora.goal - bora.at) : 0; else if (!i.mouse) bora.goal = undefined;
      if (i.click) { const a = i.mx / ST, hit = kids.filter(k => Math.abs(k.at + .5 - a) < .9).sort((p, q) => Math.abs(p.at + .5 - a) - Math.abs(q.at + .5 - a))[0]; bora.goal = clamp(hit ? hit.at + .5 : a, .6, 10.4); bora.want = hit; }
      bora.walk += (Math.abs(d) - bora.walk) * Math.min(1, dt * 12); bora.at = clamp(bora.at + d * 5.2 * dt, .6, 10.4); if (d) bora.dir = Math.sign(d);
      if (reach && reach.d < .75) { act = reach.k; if (i.aNew || i.mouse && bora.want === act) { act.bad = ''; act.t = 0; bora.want = null; bora.reach = .25; g.fx('pop'); g.note(660 + act.j * 40, .05, .15, .06); act = null; } }
      bora.reach = Math.max(0, (bora.reach || 0) - dt);
      others.forEach(o => { o.at -= dt * 3.1 * going; if (o.at < -5) { o.at += 19; o.p = Math.random() * 4 | 0; } }); kids.forEach(k => { if (k.bad) k.t += dt; });
      if (warden) { warden.at -= dt * 2.6; if (!warden.seen && warden.at < 5.4) { warden.seen = 1; const bad = kids.filter(k => k.bad); flash = 1; passes++;
        if (bad.length) { out.noted += bad.length; g.fx('knock'); g.cap(bad.length === 1 ? `${KIDS[bad[0].j].name} has been written down. It is only a first name.` : `${['', '', 'Two', 'Three', 'Four', 'Five'][bad.length] || 'Several'} children have been written down, in one line, to save paper.`); bad.forEach(k => { k.bad = ''; k.t = 0; }); }
        else { g.fx('ok'); g.cap(['Every child was facing forward. So was the escalator.', 'Eight children, standing the way stairs do. The attendant nodded.', 'Perfect. The attendant has asked how it is done.', 'Perfect again. It will be expected from now on.'][passes - 1] || 'Perfect.'); } } if (warden.at < -4) { warden = null; next = 2.2; } }
      else if (going === 1 && passes < 4 && (next -= dt) < 0) { // some of them forget, and then somebody comes
        const free = kids.filter(k => !k.bad).sort(() => Math.random() - .5), n = [2, 3, 4, 4][passes]; let k = 0; next = 1e9; const each = async () => { while (k < n) { const c = free[k++]; c.bad = Object.keys(WRONG)[Math.random() * 3 | 0]; c.t = 0; g.note(880, 0, .06, .05); await g.wait(.65); } warden = { at: 14.4 }; g.note(1900, 0, .12, .05); g.note(1900, .18, .3, .05); }; each();
      }
      flash = Math.max(0, flash - dt * 1.4);
    };
    g.paint = v => {
      g.box(v.l - 5, v.t - 5, v.w + 10, g.cam.h + 10, '#d8c8b4'); x.save(); x.transform(1, SL, 0, 1, 0, 0); // everything here leans with the stairs, and goes past
      const W0 = Math.floor((v.l + scroll) / 300) - 1; g.box(v.l - 5, -900, v.w + 10, 560, '#f3e9da'); g.box(v.l - 5, -345, v.w + 10, 10, '#c9a24a');
      for (let n = W0; n * 300 - scroll < v.r + 300; n++) { const a = n * 300 - scroll, k = ((n % 4) + 4) % 4; g.box(a, -335, 6, 420, '#c5b39c'); g.box(a + 20, -318, 262, 190, '#e4d6c2', 6); g.glow(a + 150, -350, 150, '#fff3c4', .8); g.oval(a + 150, -350, 25, 25, '#fffbe6');
        if (k === 1) { g.box(a + 62, -300, 176, 120, '#d9322e', 4); g.text(['지하도 우리의 하늘!', '앞으로!', '18°, 언제나'][((n >> 2) % 3 + 3) % 3], a + 150, -252, 25, '#fff'); g.text(['The ground is our sky', 'Forward, by standing still', 'Eighteen degrees, always'][((n >> 2) % 3 + 3) % 3], a + 150, -218, 14, '#ffe3da'); }
        if (k === 3) { g.box(a + 112, -286, 76, 66, '#7a5236', 8); g.oval(a + 150, -253, 23, 23, '#4b3324'); g.oval(a + 150, -253, 14 + Math.sin(g.t * 19) * 1.5, 14 + Math.sin(g.t * 19) * 1.5, '#38261b'); } }
      g.box(v.l - 5, -176, v.w + 10, 96, '#a08d78'); x.restore();
      // the stairs that go up, behind
      const UP = -92; others.concat(warden ? [Object.assign(warden, { w: 1 })] : []).sort((a, b) => a.at - b.at).forEach(o => { const a = o.at * ST, b = py(o.at) + UP; if (a < v.l - 90 || a > v.r + 90) return; if (o.w) { g.body('p2', a, b, { s: .86 }); g.text('검열', a, b - 184, 15, '#fff', { line: '#d9322e', w: 7 }); } else g.body('p' + (o.p === 2 ? 0 : o.p), a, b, { s: .8 }); });
      const rail = (off, c, d, h) => { x.save(); x.transform(1, SL, 0, 1, 0, 0); g.box(v.l - 5, off, v.w + 10, h, c); g.box(v.l - 5, off - 13, v.w + 10, 15, d, 7); x.restore(); }; rail(-118, '#c4a06a', '#3a2f33', 76);
      // ours
      for (let n = Math.floor(v.l / ST) - 1; n * ST < v.r + ST; n++) { const b = py(n); g.box(n * ST, b, ST + 1, 900, '#77706c'); g.box(n * ST, b, ST + 1, 5, '#e8c867'); for (let k = 0; k < 6; k++) g.box(n * ST + 5 + k * 9, b + 7, 3, 24, '#5f5956'); }
      g.body('yun', 10.5 * ST, py(10) + 2, { s: .95 }); kids.forEach(k => { const p = k.bad ? WRONG[k.bad][1] : 'stand', wob = k.bad === 'up' ? Math.sin(g.t * 9) * .09 : k.bad === 'sleep' ? .16 + Math.sin(g.t * 2) * .05 : 0; g.body(`k${k.j}_${p}`, (k.at + .5) * ST, py(k.at) + 2, { lean: wob, at: k.j * 2 }); });
      g.bora(bora.at * ST, floor(bora.at) + 15, { walk: bora.walk, dir: bora.dir, arms: bora.reach ? [-.2, -2] : undefined });
      x.save(); x.transform(1, SL, 0, 1, 0, 0); g.box(v.l - 5, 46, v.w + 10, 900, '#a9713f'); g.box(v.l - 5, 40, v.w + 10, 15, '#3a2f33', 7); g.box(v.l - 5, 64, v.w + 10, 6, '#e0b84e'); for (let n = Math.floor((v.l + scroll) / 190) - 1; n * 190 - scroll < v.r + 190; n++) { const a = n * 190 - scroll; g.box(a, 84, 172, 420, '#bb8350', 8); g.oval(a + 86, 118, 13, 13, '#fff3c4'); } x.restore();
      kids.forEach(k => { if (k.bad && k !== act) { const a = (k.at + .5) * ST, b = py(k.at) - 132 - Math.abs(Math.sin(g.t * 6)) * 8; g.oval(a, b, 14, 14, '#d9322e'); g.text('!', a, b + 1, 21, '#fff'); } }); if (act && act.bad) g.near((act.at + .5) * ST, Math.min(py(act.at) - 128, py(bora.at) - 160), WRONG[act.bad][0]);
      if (warden && !warden.seen) { const a = clamp(warden.at * ST, v.l + 60, v.r - 60); if (warden.at * ST > v.r - 40) { const b = py((v.r - 60) / ST) - 230; g.box(a - 86, b - 17, 140, 34, '#d9322e', 17); g.text('Attendant ▶', a - 16, b + 1, 19, '#fff'); } } if (flash) { x.globalAlpha = flash * .35; g.box(v.l - 5, v.t - 5, v.w + 10, g.cam.h + 10, '#fff'); x.globalAlpha = 1; }
    };
    await g.curtain('Wednesday. The class goes to the tower, by metro');
    const spk = 'Welcome to the deepest railway in the world! It is over one hundred meters down. The US imperialists cannot reach you here, and neither can the weather.';
    await g.say('yun', 'Eight little ones, Bora, and one of you. Everybody stands still and faces forward. The stairs do the going.'); g.hear('spk', spk); g.hear('kid0', 'My breath has stopped showing.'); g.hear('yun', 'It is eighteen degrees at the bottom. It is always eighteen degrees at the bottom.'); g.hear('kid3', 'Who is it for?'); g.hear('yun', '…The trains.'); await g.until(() => passes >= 4 && !warden);
    g.cap('');
  }

  // ======== 2. the platform ========
  async function platform() {
    const PW = 3040, FY = 548, wall = 446; g.side(hats(() => 0));
    const tiles = `<pattern id="ti" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M0 0H11M0 0V11" stroke="#5a4636" stroke-opacity=".17" stroke-width="1.3"/></pattern>`, grain = (a, b, n) => times(n, k => L(`M${a + k * 15} ${b}q-3-28 ${k % 3 * 4 - 3}-46`, '#d99a2b', 3) + E(a + k * 15 + k % 3 * 4 - 3, b - 50, 4, 10, '#f0c24c'));
    const painted = [[1090, 0, 'up'], [1172, 2, 'up'], [1336, 6, 'up'], [1420, 1, 'up'], [1506, 7, 'up'], [1672, 3, 'up'], [1754, 5, 'up']], real = 1254; // the gap in the dance is where Bom is standing
    const mural = `<defs>${tiles}<linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7cc3d8"/><stop offset="1" stop-color="#ffe2a6"/></linearGradient><clipPath id="mc"><rect x="960" y="150" width="930" height="262"/></clipPath></defs>` + R(944, 134, 962, 294, '#c9a24a', 6) + `<g clip-path="url(#mc)">` + R(960, 150, 930, 262, 'url(#ms)') + times(16, k => `<path d="M1425 330l-26-420h52z" fill="#fff3c0" opacity=".5" transform="rotate(${k * 22.5} 1425 330)"/>`) + C(1425, 262, 58, '#ffdf6b')
      + P('M940 330q200-90 420-30t560-20v140H940z', '#8fb86a') + P('M940 366q260-60 520-20t460-16v90H940z', '#c9c25a') + grain(964, 414, 62) + G(1010, 410, GROWN[1](), .92) + G(1832, 410, GROWN[0](), .92) + times(5, k => E(1580 + k * 23, 398 - (k % 2) * 13, 19, 15, '#e8842c') + L(`M${1580 + k * 23} ${384 - (k % 2) * 13}q3-6 8-6`, '#5f8a3a', 4)) + painted.map(([a, k, p]) => G(a, 414, child(KIDS[k], p), 1)).join('') + R(960, 150, 930, 262, 'url(#ti)') + '</g>' + R(1230, 428, 390, 20, '#b98d3b', 3);
    const leader = R(2324, 132, 520, 296, '#c9a24a', 6) + `<clipPath id="lc"><rect x="2338" y="146" width="492" height="268"/></clipPath><g clip-path="url(#lc)">` + R(2338, 146, 492, 268, '#ffe39a') + times(14, k => `<path d="M2584 300l-24-420h48z" fill="#fff6cf" opacity=".8" transform="rotate(${k * 360 / 14} 2584 300)"/>`) + [[2390, 0], [2458, 1], [2716, 2], [2786, 3]].map(([a, k]) => G(a, 430, GROWN[k](), 1.02)).join('') + G(2584, 462, Leaders.stand('sung'), 1.32) + R(2338, 146, 492, 268, 'url(#ti)') + '</g>';
    const back = marble(0, -160, PW, 620) + R(0, -160, PW, 60, '#d9c4a0') + lampRow(10, PW, -88) + mural + leader + times(9, k => { const a = [0, 262, 560, 884, 1960, 2262, 2890, 3010, 3200][k]; return R(a - 6, -160, 72, 612, '#d6b98f') + times(5, n => R(a + 4 + n * 12, -130, 4, 562, '#c2a377')) + R(a - 16, -160, 92, 34, '#c9a24a', 4) + R(a - 16, 418, 92, 34, '#b98d3b', 4); }) + R(0, 440, PW, 12, '#b98d3b')
      + R(0, 452, PW, 260, '#cbb79c') + times(Math.ceil(PW / 150), k => P(`M${k * 150} 452h75l-26 260h-75z`, '#dccab1')) + R(0, 452, PW, 7, '#a8937a')
      // the steel doors, with a wreath, so that nobody wonders
      + R(66, 176, 196, 278, '#6f7a80', 8) + R(82, 192, 164, 262, '#87939a', 6) + times(3, n => R(82, 226 + n * 74, 164, 12, '#66727a')) + times(4, n => C(98, 208 + n * 74, 6, '#c3ccd0') + C(230, 208 + n * 74, 6, '#c3ccd0')) + C(164, 308, 34, 'none', 'stroke="#5f8a56" stroke-width="13"') + C(164, 342, 8, '#d9322e');
    const stand = R(612, 300, 10, 180, '#7d5136') + R(858, 300, 10, 180, '#7d5136') + R(600, 262, 280, 146, '#7d5136', 5) + R(610, 272, 260, 126, '#fffaf0', 2) + times(3, n => R(620 + n * 84, 304, 74, 86, '#efe6d6', 1) + times(6, k => R(625 + n * 84, 344 + k * 7, 64, 3, '#b9ab98')) + C(657 + n * 84, 322, 14, '#ffd34d')) + P('M610 272h90l-70 126h-20z', '#fff', 'opacity=".35"');
    const bench = R(2030, 498, 236, 13, '#8f5638', 5) + R(2030, 462, 236, 13, '#8f5638', 5) + R(2046, 508, 12, 34, '#6b3f28') + R(2238, 508, 12, 34, '#6b3f28'), lamp = E(0, 0, 40, 8, '#0002') + R(-6, -186, 12, 186, '#b98d3b', 4) + R(-22, -10, 44, 11, '#a37a2e', 4) + P('M-46-176q10-44 46-44t46 44z', '#fff3c4') + R(-48, -180, 96, 8, '#c9a24a', 4), pipe = R(-17, -330, 34, 336, '#c98a5a', 10) + R(-23, -120, 46, 12, '#9d6538', 4) + R(-23, -250, 46, 12, '#9d6538', 4) + L('M-9-316V-10', '#e3ab7e', 4);
    await g.load({ pback: [back, 0, -160, PW, 872], stand: [stand, 596, 256, 290, 230], bench: [bench, 2024, 456, 250, 90], lamp: [lamp, -52, -226, 104, 238], pipe: [pipe, -28, -334, 56, 342], glass: [chandelier(0, 0), -140, -300, 280, 372] });
    // where each of them went, and why
    const spot = [[738, 474, 'stand', 'There\'s a picture of a potato. It\'s in color.', 'news'], [2154, 516, 'sleep', 'I only sat down to see how sitting down is, here.', 'bench'], [2448, 556, 'read', 'I\'ve done Thursday\'s homework. I\'ve started on Friday\'s. The lamp is on.', 'lamp'], [2944, 512, 'back', 'The pipe is warm. I\'m not hugging it, I\'m holding it up.', 'pipe'],
      [real, 432, 'up', 'They all looked so full. I wanted to see how they stand.', 'mural'], [208, 492, 'back', 'It\'s this thick! It\'s to keep out the noise of how happy we are.', 'door'], [1954, 528, 'stand', 'I\'m a grown-up. I\'m on my way to a shift.', 'queue'], [1560, 566, 'stand', 'I counted the lights. There were more than I have numbers.', 'light']];
    const kids = spot.map(([a, b, pose, line, id], j) => ({ j, x: 420 + j * 12, y: FY, hx: a, hy: b, pose, line, id, got: 0, run: 1, dir: 1 })), chain = [], bora = { x: 360, dir: 1, walk: 0 }, crowd = [], people = [[654, 512, 0], [826, 512, 1], [2070, 512, 3, 1], [2226, 512, 0, 1], [1912, 520, 1], [2006, 526, 0], [1370, 512, 2], [2800, 520, 3]]; let near = null, wave = null, waves = 0, holding = 0, stage = 'in', done = 0, look = 120, nag = 0;
    const DAN = { x: 2518, y: 552 };
    g.state = { part: 2, bora, kids, chain, crowd, get wave() { return wave; }, get stage() { return stage; } };
    g.cam.x = 620; g.cam.y = 190; g.cam.h = g.zoom(308);
    g.tip(() => stage === 'in' ? '' : wave ? `${g.S() === 'Mouse' ? 'Hold the mouse button' : 'Hold ' + g.A()}: everybody holds hands.` : g.S() === 'Mouse' ? 'Click where to walk, and click a child to take a hand.' : `${g.S()}: walk.  ${g.A()}: take a hand.`);
    const sweep = () => { wave = { t: 0, x: 0, warned: 0 }; waves++; g.lev('windG', .5, .8); g.note(70, 0, 1.6, .3, 'sine'); };
    g.sim = (dt, real_) => {
      const want = g.zoom(308, 430, 1500); g.cam.h += (want - g.cam.h) * Math.min(1, real_ * 3); if (stage === 'in') { g.cam.y += (look - g.cam.y) * Math.min(1, real_ * 1.6); g.cam.x += (760 - g.cam.x) * Math.min(1, real_ * .8); }
      kids.forEach(k => { // off they go, to wherever the light took them
        if (k.run && stage !== 'wait') { const d = Math.hypot(k.hx - k.x, k.hy - k.y), v = (520 + k.j * 26) * dt; if (d <= v) { k.x = k.hx; k.y = k.hy; k.run = 0; } else { k.dir = Math.sign(k.hx - k.x) || 1; k.x += (k.hx - k.x) / d * v; k.y += (k.hy - k.y) / d * v; } } });
      if (stage !== 'find') return; near = null; const cover = i.a || i.mouse && i.down, hold = cover && wave && chain.length; holding += ((hold ? 1 : 0) - holding) * Math.min(1, dt * 10);
      let d = i.x; if (i.mouse) { if (i.click || i.down && !wave) { const hit = kids.find(k => !k.got && !k.run && Math.abs(k.x - i.mx) < 42 && i.my > k.y - 135 && i.my < k.y + 20); if (i.click) bora.want = hit; bora.goal = hit ? hit.x : i.mx; } if (bora.goal !== undefined) d = Math.abs(bora.goal - bora.x) > 14 ? Math.sign(bora.goal - bora.x) : 0; } else bora.goal = undefined; if (hold) d = 0;
      bora.walk += (Math.abs(d) - bora.walk) * Math.min(1, dt * 12); bora.x = clamp(bora.x + d * 350 * dt, 70, PW - 60); if (d) bora.dir = Math.sign(d);
      g.follow(clamp(bora.x + bora.dir * 60, g.view().w / 2, PW - g.view().w / 2), FY - 134, dt, 4);
      let px = bora.x; chain.forEach((k, n) => { const gap = lerp(n ? 40 : 52, n ? 25 : 34, holding), dd = px - k.x, go = Math.abs(dd) > gap ? dd - Math.sign(dd) * gap : 0, v = clamp(go, -560 * dt, 560 * dt); k.x += v; k.y += (FY + (n % 2 ? 9 : -5) - k.y) * Math.min(1, dt * 7); k.walk = Math.min(1, Math.abs(v) / dt / 200); if (Math.abs(v) > .4) k.dir = Math.sign(v); px = k.x; });
      const c = kids.filter(k => !k.got && !k.run).map(k => [Math.abs(k.x - bora.x), k]).sort((a, b) => a[0] - b[0])[0]; if (c && c[0] < 62) near = c[1];
      if (near && !wave && (i.aNew || i.mouse && bora.want === near && c[0] < 34)) { const k = near; near = null; bora.want = null; bora.goal = undefined; k.got = 1; k.pose = 'stand'; chain.push(k); g.fx('pop'); g.note(523 * 2 ** (chain.length / 12), .06, .3, .08); g.side(hats(j => kids[j].got)); if (!k.told) { k.told = 1; if (k.id === 'lamp') lampTalk(k); else g.hear('kid' + k.j, k.line); } if (chain.length === N) g.cap('Eight hands, and Bora has two. It works out.'); }
      // a train on the other side lets everybody out at once
      if (!wave && waves < 3 && chain.length >= [2, 4, 7][waves] && !near && (nag += dt) > 1.6) { nag = 0; sweep(); }
      if (wave) { wave.t += dt; if (!wave.warned && wave.t > .1) { wave.warned = 1; g.fx('creak'); wave.dir = bora.x > g.cam.x ? -1 : 1; wave.dir = 1; for (let n = 0; n < 15; n++) crowd.push({ x: g.view().l - 330 - n * 47 - rnd(0, 26), y: FY + [-20, 22, 4][n % 3], p: Math.random() * 4 | 0, v: rnd(395, 430), at: n }); }
        crowd.forEach(p => { p.x += p.v * dt; }); const inIt = crowd.some(p => Math.abs(p.x - bora.x) < 40);
        if (inIt && !hold && chain.length && !(wave.hit) && waves + out.swept < 6) { wave.hit = 1; const lost = chain.splice(Math.max(0, chain.length - 2)); out.swept += lost.length; g.fx('knock'); lost.forEach((k, n) => { k.got = 0; k.run = 1; k.hx = clamp(bora.x + 430 + n * 60, 100, PW - 90 - n * 60); k.hy = FY - 14; k.pose = 'up'; }); g.side(hats(j => kids[j].got)); g.cap(lost.length > 1 ? 'Two of them have gone with the crowd. Going with the crowd is what they have been taught.' : 'One has gone with the crowd, as taught.'); }
        if (!crowd.some(p => p.x < g.view().r + 80)) { if (!wave.hit) { g.fx('ok'); g.cap('The crowd went round, like water round something small.'); } wave = null; crowd.length = 0; g.lev('windG', 0, 1); } }
      if (chain.length === N && !wave && bora.x > 2700) done = 1;
    };
    async function lampTalk(k) { await g.hear('kid2', k.line); await g.hear('kid8', 'That\'s my lamp. We can share. I\'m not lost, I\'m always here.'); }
    g.paint = v => {
      g.box(v.l - 5, v.t - 5, v.w + 10, g.cam.h + 10, '#cbb79c'); g.put('pback', 0, 0); [430, 1000, 1425, 1850, 2150, 2584, 3000].forEach((a, n) => { g.glow(a, 72, 300, '#fff0b8', .5); g.put('glass', a, 60 + Math.sin(g.t * .8 + n) * 1.5); });
      const all = []; const add = (y, f) => all.push([y, f]); kids.forEach(k => { const p = k.run ? 'stand' : k.pose, low = k.id === 'mural' && !k.got && !k.run && k.hy < 440; add(low ? 400 : k.y, () => g.body(`k${k.j}_${p}`, k.x, k.y, { walk: k.run ? 1 : k.got ? k.walk : 0, dir: k.dir, at: k.j * 1.7, lean: p === 'sleep' ? .15 : 0 })); });
      add(476, () => g.put('stand', 0, 0)); add(511, () => g.put('bench', 0, 0)); add(540, () => { g.glow(2484, 360, 230, '#ffe9a8', .85); g.put('lamp', 2484, 540); }); add(DAN.y, () => g.body('k8_read', DAN.x, DAN.y, { dir: -1 })); add(505, () => g.put('pipe', 2966, 505));
      people.forEach(([a, b, p, sit]) => add(b, () => g.body('p' + p, a, b, { s: sit ? .86 : 1, at: a }))); add(530, () => g.body('yun', 2820, 536, {})); add(FY, () => g.bora(bora.x, FY, { walk: bora.walk, dir: bora.dir, squat: holding * 6, arms: holding > .3 ? [-.7, .7] : undefined })); crowd.forEach(p => add(p.y, () => g.body('p' + p.p, p.x, p.y, { walk: 1, at: p.at })));
      all.sort((a, b) => a[0] - b[0]).forEach(a => a[1]());
      if (stage === 'find') { if (holding > .05) { x.globalAlpha = holding; [bora].concat(chain).forEach(k => { const a = k.x, b = k === bora ? FY - 182 : k.y - 130; g.text('♥', a, b + Math.sin(g.t * 6 + a) * 3, 20, '#d9322e', { line: '#fff', w: 5 }); }); x.globalAlpha = 1; }
        if (near && !wave) g.near(near.x, near.y - 128, 'Take a hand'); if (wave && !crowd.some(p => p.x > v.l)) { const a = v.l + 24, b = FY - 236; g.box(a, b - 19, 184, 38, '#d9322e', 19); g.text('A crowd! ▶', a + 92, b + 1, 22, '#fff'); } }
    };
    await g.curtain('부흥 · Revival'); g.goal('Revival'); await g.wait(1.6); look = FY - 134; await g.wait(1.5); g.sim && (stage = 'gone'); g.cam.y = FY - 134;
    await g.say('yun', 'The lights were on. That was all it took.', 'They have not run away, Bora. They have gone to admire things, separately. The train leaves with eight, or it leaves with a report.');
    stage = 'find'; g.goal('Find the little ones'); await g.until(() => done); stage = 'gone'; g.tip(''); await g.say('yun', 'All eight. And nobody was lost. I want that to be clear, in case anybody asks how long it took.');
  }

  // ======== 3. the doors ========
  async function doors() {
    const FY = 552, wag = { x: 1500 }, kids = KIDS.slice(0, N).map((k, j) => ({ j, x: -146 - j * 47, y: FY + (j % 2) * 9, st: 0 })), folk = []; let open = 0, clock = 0, shut = 1, next = 1.2, sent = 0, stage = 'come', hot = 0, bang = 0, bora = { x: -84, st: 0 }, slips = 0, all = 0;
    const car = R(-900, 212, 1800, 262, '#c8372f', 16) + R(-900, 212, 1800, 26, '#e7d6b4', 12) + R(-900, 392, 1800, 14, '#f1e3c4') + R(-900, 462, 1800, 26, '#4a4448') + [-640, -330, 330, 640].map(a => R(a - 112, 262, 224, 108, '#6b2a28', 12) + R(a - 104, 270, 208, 92, '#ffeebb', 8)).join('') + [-790, 790].map(a => R(a - 60, 250, 120, 226, '#a52b26', 8)).join('') + R(-84, 236, 168, 244, '#5b211f', 8) + T2('평양 지하철도', -330, 430) + T2('부흥 → 승리', 330, 430);
    function T2() { return ''; }
    await g.load({ car: [car + R(-74, 246, 148, 232, '#ffe9ae', 4) + R(-74, 440, 148, 38, '#b98d5b') + L('M-40 246v60M0 246v60M40 246v60', '#c9a24a', 4), -900, 206, 1800, 290], leaf: [R(0, 246, 75, 232, '#d9483f', 3) + R(12, 268, 51, 96, '#ffe9ae', 7) + R(12, 268, 51, 96, '#5b211f', 7, 'opacity=".18"') + R(5, 246, 4, 232, '#a52b26'), 0, 244, 76, 236],
      hall: [marble(-1500, -200, 3000, 680) + times(9, k => R(-1420 + k * 340, -200, 66, 680, '#d6b98f')) + R(-1500, 474, 3000, 260, '#cbb79c') + R(-1500, 474, 3000, 14, '#f1c94f') + times(20, k => P(`M${-1500 + k * 150} 488h75l-26 246h-75z`, '#dccab1')), -1500, -200, 3000, 934] });
    g.state = { part: 3, kids, folk, get open() { return open; }, get left() { return shut ? 0 : 4.4 + slips * .4 - clock; }, get stage() { return stage; } };
    g.goal('Everybody aboard'); g.cam.x = 40; g.tip(() => stage === 'go' ? `${g.A()}: send the next one, when the doorway is clear and the doors are open.` : '');
    g.sim = dt => {
      const need = g.zoom(330, 430, 1180); g.cam.h = need; g.cam.y = FY - 146; bang = Math.max(0, bang - dt * 4);
      if (stage === 'come') { wag.x *= Math.exp(-dt * 1.9); if (wag.x < 2) { wag.x = 0; stage = 'ready'; } return; } if (stage === 'leave') { wag.x -= dt * (all += dt * 300); return; } if (stage !== 'go') return;
      // the doors shut hard, open again, and are proud of it
      clock += dt; const long = 4.4 + slips * .4; if (shut && clock > 1.1) { shut = 0; clock = 0; g.note(520, 0, .1, .06); } else if (!shut && clock > long) { shut = 1; clock = 0; } if (!shut && clock > long - .75 && !hot) { hot = 1; g.note(1200, 0, .09, .06, 'square'); g.note(1200, .2, .09, .06, 'square'); } if (shut) hot = 0;
      const was = open; open = clamp(open + dt * (shut ? -7.5 : 3.2), 0, 1); if (shut && was > 0 && !open) { bang = 1; g.note(70, 0, .25, .45, 'sine'); g.note(160, 0, .09, .2, 'square'); }
      if ((next -= dt) < 0) { folk.push({ x: 560, y: FY - 26, p: [0, 1, 3][Math.random() * 3 | 0], st: 0, at: Math.random() * 6 }); next = rnd(1.15, 2.3) + (folk.length % 3 ? 0 : 1.1) + slips * .1; }
      folk.forEach(p => { const ahead = folk.some(q => q !== p && q.x < p.x && p.x - q.x < 74 && q.st < 1); if (p.st < 1) { const wait = p.x < 150 && (open < .9 || hot || clock > long - 1.3) && p.x > 96; if (!wait && !ahead) p.x -= 215 * dt; p.wk = !wait && !ahead; if (p.x < 26) p.st = 1; } else { p.y -= 130 * dt; p.st += dt * 2; } }); for (let n = folk.length; n--;) if (folk[n].st > 1.9) folk.splice(n, 1);
      const busy = folk.some(p => p.x < 82 && p.st < 1.55), k = kids.find(k => k.st === 0), moving = kids.some(k => k.st === 1) || bora.st;
      if ((i.aNew || i.click) && !moving) { if (k) { k.st = 1; k.t = 0; k.sx = k.x; k.sy = k.y; g.fx('click'); } else if (!bora.st) { bora.st = 1; bora.t = 0; } }
      const go = o => { o.t += dt / .52; const t = clamp(o.t, 0, 1); o.x = lerp(o.sx, 0, t); o.y = lerp(o.sy, FY - 76, t * t); const hit = t > .45 && (open < .72 || busy); if (hit) { o.st = o === bora ? 0 : -1; o.t = 0; o.bx = o.x; o.by = o.y; slips++; g.fx('knock'); g.cap(busy ? 'After you, comrade. After you. After you.' : 'The doors are in good health. Try again when they are resting.'); return 0; } return t >= 1; };
      kids.forEach(k => { if (k.st === 1 && go(k)) { k.st = 2; sent++; g.note(523 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12][k.j] / 12), 0, .35, .1); g.side(hats(j => kids[j].st === 2)); if (sent === 4) g.cap('Four inside. They are waving. Two of them at the ceiling.'); } if (k.st === -1) { k.t += dt * 3; const t = clamp(k.t, 0, 1); k.x = lerp(k.bx, k.sx, t); k.y = lerp(k.by, k.sy, t) - Math.sin(t * Math.PI) * 26; if (t >= 1) { k.st = 0; k.x = k.sx; k.y = k.sy; } } });
      let n = 0; kids.forEach(k => { if (k.st === 0) { const to = -146 - n++ * 47; k.wk = Math.abs(to - k.x) > 2; k.x += clamp(to - k.x, -180 * dt, 180 * dt); } else if (k.st) k.wk = 1; }); if (bora.st) { if (bora.sx === undefined) { bora.sx = bora.x; bora.sy = FY; } if (go(bora)) { stage = 'in'; } else if (!bora.st) { bora.x = bora.sx; bora.y = FY; } }
    };
    g.paint = v => {
      const sh = g.still ? 0 : bang * 5 * Math.sin(g.t * 90); x.save(); x.translate(0, sh); g.box(v.l - 5, v.t - 9, v.w + 10, g.cam.h + 18, '#cbb79c'); g.put('hall', 0, 0); g.put('car', wag.x, 0);
      const inside = (a, b, n, s = .8) => { x.save(); x.beginPath(); x.rect(a, 270, b, 92); x.clip(); return () => x.restore(); }; kids.filter(k => k.st === 2).forEach((k, n) => { const a = [-370, -290, -700, 290, 370, 610, 690, -610][n] + wag.x, un = inside(a - 60, 120); g.body(`k${k.j}_up`, a, 412, { s: 1, at: n * 2, lean: Math.sin(g.t * 5 + n) * .08 }); un(); });
      const o = open * 66; x.save(); x.beginPath(); x.rect(wag.x - 76, 240, 152, 246); x.clip(); folk.filter(p => p.st >= 1).forEach(p => { x.globalAlpha = clamp(2 - p.st, 0, 1); g.body('p' + p.p, p.x, p.y, { walk: 1, s: .97 }); x.globalAlpha = 1; }); g.put('leaf', wag.x - 75 - o, 0); g.put('leaf', wag.x + 75 + o, 0, { sx: -1 }); x.restore(); if (hot && !shut) { x.globalAlpha = .5 + .5 * Math.sin(g.t * 26); g.oval(wag.x, 224, 10, 10, '#ff5a4f'); x.globalAlpha = 1; } else g.oval(wag.x, 224, 8, 8, open > .7 ? '#7ee08a' : '#8c2f2a');
      const row = kids.filter(k => k.st < 2).map(k => [k.y, () => g.body(`k${k.j}_stand`, k.x, k.y, { walk: k.wk || k.st ? 1 : 0, at: k.j })]).concat(folk.filter(p => p.st < 1).map(p => [p.y, () => g.body('p' + p.p, p.x, p.y, { walk: p.wk ? 1 : 0, at: p.at, dir: -1 })])); if (stage !== 'in' && stage !== 'leave') row.push([FY + 5, () => g.bora(bora.x, bora.y || FY + 5, { walk: bora.st ? 1 : 0, arms: [-.2, -1.2 + Math.sin(g.t * 3) * .1] })]);
      // the attendant, with the round sign
      row.push([FY + 12, () => { const a = 320, b = FY - 144 - open * 50; g.body('p2', a, FY + 16, { s: 1.02 }); g.line([[a + 40, FY - 64], [a + 40, b + 18]], '#6b4a34', 6); g.oval(a + 40, b, 24, 24, '#fff8f4'); g.oval(a + 40, b, 18, 18, shut || hot ? '#d9322e' : '#4fb286'); }]); row.sort((a, b) => a[0] - b[0]).forEach(r => r[1]()); x.restore();
    };
    g.lev('windG', .4, .8); g.side(hats(() => 0)); await g.curtain(''); await g.until(() => stage === 'ready'); g.lev('windG', 0, .5); await g.say('yun', 'One at a time, Bora. The doors close with great conviction.'); stage = 'go'; clock = 0; shut = 1; await g.until(() => stage === 'in'); g.fx('ok'); g.tip(''); g.cap('Eight, and Bora. The doors have closed on nobody, which they will remember.'); shut = 1; await g.until(dt => (open = Math.max(0, open - dt * 6)) <= 0); await g.wait(1.4); stage = 'leave'; g.lev('windG', .4, 1); await g.wait(1.6);
  }

  // ======== 4. in the car ========
  async function ride() {
    const FY = 548, order = [3, 1, 5, 7, 0, 2, 4, 6], hold = order.map((j, n) => ({ j, dx: (n < 4 ? n - 4 : n - 3) * 46 + (n < 4 ? -14 : 14) })); let run_ = 0, speed = 0, lean = 0, vel = 0, push = 0, aim_ = 0, sway = 0, fall = 0, side = 1, on = false, dark = 0, black = 0, name = '', where = -9e3, tmr = 0, legT = 0, calm = 0, best = 0;
    const inside = R(-900, 40, 1800, 520, '#e9dcc0') + R(-900, 40, 1800, 60, '#f6efdf') + times(18, k => C(-850 + k * 100, 72, 7, '#fff8dc')) + R(-900, 408, 1800, 96, '#8e6a49') + R(-900, 430, 1800, 34, '#3f7a63', 8) + R(-900, 398, 1800, 20, '#4b8f75', 8) + R(-900, 500, 1800, 260, '#a89478') + times(19, k => R(-900 + k * 100, 500, 3, 260, '#94816a')) + R(-900, 498, 1800, 6, '#6d5238') + R(-900, 134, 1800, 8, '#b98d3b', 4);
    const win = [-660, -330, 0, 330, 660]; const cut = `<mask id="wm"><rect x="-900" y="40" width="1800" height="720" fill="#fff"/>${win.map(a => `<rect x="${a - 118}" y="196" width="236" height="150" rx="14"/>`).join('')}</mask>`, trim = win.map(a => R(a - 124, 190, 248, 162, 'none', 18, 'stroke="#b98d3b" stroke-width="10"')).join('');
    const pics = [-165, 165].map((a, n) => R(a - 39, 176, 78, 98, '#8a5a24', 4) + R(a - 35, 180, 70, 90, '#dba83c', 3) + Leaders.svg(['sung', 'il'][n], 62, 82, a - 31, 184)).join('');
    await g.load({ inside: [cut + `<g mask="url(#wm)">${inside}</g>` + trim + pics, -900, 40, 1800, 720], shine: [pics, -210, 170, 420, 110] }); await g.load(Object.fromEntries(GROWN.map((f, n) => ['s' + n, [`<clipPath id="sc"><rect x="-70" y="-220" width="140" height="172"/></clipPath>` + E(0, 34, 40, 6, '#0002') + R(-22, -10, 17, 42, ['#34363f', '#d9b79c', '#525a40', '#4c4853'][n], 5) + R(5, -10, 17, 42, ['#34363f', '#d9b79c', '#525a40', '#4c4853'][n], 5) + R(-27, 26, 23, 10, '#26242a', 5) + R(4, 26, 23, 10, '#26242a', 5) + `<g transform="translate(0 44)" clip-path="url(#sc)">${f()}</g>` + R(-33, -20, 66, 26, ['#454752', '#6f5a66', '#5a6247', '#5d5866'][n], 11), -66, -170, 132, 214]])));
    const STOP = { Glory: ['영광', '#a9d9cd'], Beacon: ['봉화', '#f3c9a0'], Victory: ['승리', '#ffe08a'] };
    g.state = { part: 4, get on() { return on; }, get lean() { return lean; }, get vel() { return vel; }, get push() { return push; } };
    g.cam.x = 0; g.side(hats(() => 1)); g.tip(() => on ? `${g.S() === 'Mouse' ? 'Move the mouse to the other side of the window' : `${g.S()} left and right`}: lean against the curve.` : '');
    g.sim = (dt, rt) => {
      g.cam.h = g.zoom(340, 500, 1350); g.cam.y = FY - 138; run_ += speed * rt; dark += (black - dark) * Math.min(1, rt * 9);
      if (!on) { lean *= Math.exp(-rt * 5); vel = 0; push *= Math.exp(-rt * 3); } sway += (-push * .5 - sway) * Math.min(1, rt * 5); if (!on || !dt) return;
      if (fall) { fall += dt; lean = side * Math.min(1, fall * 4) * 1.15 * (fall > 1.5 ? Math.max(0, 1 - (fall - 1.5) * 3) : 1); if (fall > 1.9) { fall = 0; lean = vel = 0; calm = 1.2; } return; }
      legT += dt; tmr -= dt; if (tmr < 0) { aim_ = (aim_ > 0 ? -1 : 1) * rnd(.65, 1) * (1 + .25 * best); tmr = rnd(1.5, 2.5); g.fx('creak'); } push += (aim_ - push) * Math.min(1, dt * 2.4); calm = Math.max(0, calm - dt);
      const me = i.mouse ? clamp((i.px / g.W - .5) * 3.2, -1, 1) : i.x, k = Math.max(.4, 1 - out.falls * .16) * (calm ? .3 : 1); vel += (push * 1.9 * k + lean * 2.6 * k + me * 3.5) * dt; vel *= Math.exp(-dt * 1.7); lean += vel * dt;
      if (Math.abs(lean) > .62) { side = Math.sign(lean); fall = .01; out.falls++; g.fx('knock'); g.note(330, .1, .15, .08); g.cap(['The whole row has sat down in the laps of the working class. The working class has moved up.', 'Down again! An old woman has two of them now, and does not want to give them back.', 'They have fallen over together, which is the correct way.'][(out.falls - 1) % 3]); }
    };
    g.paint = v => {
      g.box(v.l - 5, v.t - 5, v.w + 10, g.cam.h + 10, '#17131f'); x.save(); x.translate(0, 330); x.rotate((g.still ? .3 : 1) * sway * .045); x.translate(0, -330);
      // the tunnel, and now and then a palace
      x.save(); x.beginPath(); win.forEach(a => x.rect(a - 118, 196, 236, 150)); x.clip(); g.box(-900, 190, 1800, 162, '#241c26'); for (let n = -4; n < 5; n++) { const a = n * 420 - run_ % 420; g.box(a, 214, 70, 9, '#ffd98a', 4); g.box(a + 200, 190, 14, 160, '#332a36'); }
      if (name) { const a = where - run_; g.box(a - 900, 190, 1800, 162, STOP[name][1]); for (let n = -5; n < 6; n++) { g.box(a + n * 170 - 16, 190, 32, 160, '#d6b98f'); g.glow(a + n * 170 + 85, 208, 80, '#fff6cf', 1); g.oval(a + n * 170 + 85, 208, 24, 13, '#ffd34d'); } [-330, 0, 330, -660, 660].forEach(d => { g.box(a + d - 84, 262, 168, 54, '#fffaf0', 5); g.text(STOP[name][0], a + d, 281, 25, '#d9322e'); g.text(name, a + d, 303, 17, '#3a2430'); }); } x.restore();
      g.put('inside', 0, 0); [-790, -470, -250, 250, 480, 800].forEach((a, n) => g.body('s' + [0, 1, 3, 1, 0, 2][n], a, 480, { at: n * 2, lean: -sway * .05 }));
      for (let n = -8; n < 9; n++) { const a = n * 100 + 50, r = sway * .6; x.save(); x.translate(a, 142); x.rotate(-r); g.line([[0, 0], [0, 34]], '#7d5136', 5); x.strokeStyle = '#f6efdf'; x.lineWidth = 6; x.beginPath(); x.arc(0, 46, 12, 0, 7); x.stroke(); x.restore(); }
      const down = fall ? Math.min(1, fall * 4) * (fall > 1.5 ? Math.max(0, 1 - (fall - 1.5) * 3) : 1) : 0; hold.forEach((k, n) => { const s = Math.abs(k.dx) / 46, a = k.dx + lean * 60 * (1 - down) + side * down * 50, l = clamp(lean * (1 + s * .13), -.9, .9); g.body(`k${k.j}_${down > .3 ? 'up' : 'stand'}`, a, FY + (n % 2 ? 7 : 0), { lean: l * (1 - down) + side * down * (1.1 + (n % 3) * .12), at: n * 2 }); }); g.bora(lean * 40, FY + 12, { lean: lean * .85, arms: [.62, -.62], head: Math.abs(lean) > .34 ? 'b_gasp' : 'b_head' });
      x.restore(); if (dark > .02) { x.globalAlpha = dark * .9; g.box(v.l - 5, v.t - 5, v.w + 10, g.cam.h + 10, '#0c0a16'); x.globalAlpha = dark; g.glow(-165, 226, 100, '#ffe9a8', .55); g.glow(165, 226, 100, '#ffe9a8', .55); g.put('shine', 0, 0); x.globalAlpha = 1; }
      // how the row is standing
      if (on && !fall) { const a = 0, b = v.t + (g.top() + 12) / v.s, w = 104; g.box(a - w, b, w * 2, 16, '#fff8f4', 8); g.box(a - w * .42, b, w * .84, 16, '#8fd6a8', 8); const k = clamp(lean / .62, -1, 1); g.oval(a + k * w, b + 8, 14, 14, '#3a2430'); g.oval(a + k * w, b + 8, 10, 10, Math.abs(k) > .6 ? '#d9322e' : '#ffd34d'); }
    };
    const leg = async (to, sec, line) => { g.goal(`Next stop: ${to}`); name = ''; g.lev('windG', .3, 1); await g.until((dt) => (speed = Math.min(1100, speed + dt * 900)) >= 1100); legT = 0; tmr = .3; on = true; await g.until(() => legT > sec && !fall); on = false; best++; if (line) await line(); };
    const stop = async to => { name = to; where = run_ + 1500; g.lev('windG', .06, 1.2); await g.until(dt => { const left = where - run_; speed = Math.max(24, Math.min(1100, left * 1.6)); return left < 3; }); run_ = where; speed = 0; g.fx('ok'); };
    await g.curtain(''); await g.say('yun', 'Hold on to Bora, everybody. Bora, hold on to the idea.'); await leg('Glory', 13); g.hear('spk', 'Glory! This is Glory. Passengers for Glory, please be quick.'); await stop('Glory');
    g.hear('kid4', 'It\'s beautiful. Can we get off?'); g.hear('yun', 'We are only passing through Glory. Everybody is.');
    await leg('Beacon', 15); g.hear('spk', 'Beacon! Next, Victory. The rails between Beacon and Victory are perfectly straight.'); await stop('Beacon');
    g.goal('Next stop: Victory'); name = ''; await g.until(dt => (speed = Math.min(1100, speed + dt * 900)) >= 1100); legT = 0; tmr = .2; on = true; await g.until(() => legT > 8 && !fall); on = false;
    // the quiet part
    black = 1; g.music(0, .15); g.lev('windG', 0, .6); g.kit.box.classList.add('dark'); g.goal(''); await g.until(dt => (speed = Math.max(0, speed - dt * 700)) <= 0); await g.wait(1.2);
    await g.say('kid0', 'Oh. It\'s like home.'); await g.say('kid1', 'I can do up my buttons in this. Watch. You can\'t watch. But I have.'); await g.say('yun', 'Take the hand next to you, whoever it is.'); await g.wait(.8); await g.say('kid2', 'I\'ve got two, and they\'re both warm.'); await g.say('kid3', 'Teacher Yun? Could we live at Victory?'); await g.say('yun', 'People would notice.'); await g.say('kid3', 'Not if we were quiet.'); await g.wait(1.1);
    black = 0; g.kit.box.classList.remove('dark'); g.music(.5, .3); g.fx('spk'); await g.wait(.5); await g.say('spk', 'That was not a power cut. That was a minute of admiration for the tunnel. It has been counted as eighteen seconds.'); await stop('Victory');
  }

  // ======== 5. Victory: count them ========
  async function victory() {
    const FY = 548, line = []; let n = 0, on = false, pop = 0, step = 0, wrong = 0, dan = { x: -330, y: FY, go: 0 }, left = 0;
    await g.load({ vback: [marble(-1100, -180, 2200, 640) + R(-1100, 452, 2200, 300, '#cbb79c') + times(15, k => P(`M${-1100 + k * 150} 452h75l-26 300h-75z`, '#dccab1')) + [-620, 620].map(a => chandelier(a, 110)).join('') + chandelier(0, 74, 1.25) + times(8, k => R(-1040 + k * 290, -180, 60, 632, '#d6b98f') + R(-1050 + k * 290, 420, 80, 32, '#b98d3b', 4)) + R(-84, 236, 230, 82, '#d9322e', 8) + R(-77, 243, 216, 68, 'none', 5, 'stroke="#ffd34d" stroke-width="4"'), -1100, -180, 2200, 932] });
    const cast = [['k', 0], ['p', 1], ['k', 5], ['k', 3], ['p', 0], ['k', 7], ['k', 1], ['p', 2], ['p', 3], ['k', 6], ['k', 2], ['k', 4], ['p', 0], ['k', 8]]; const queue = l => { l.forEach(([t, j], k) => { line.push({ t, j, x: 620 + left, y: FY + (t === 'p' ? -20 : [0, 8][k % 2]), gone: 0 }); left += t === 'p' ? 120 : 98; }); }; const counted = new Set();
    g.cam.x = 0; g.goal('Count the little ones'); g.side(hats(() => 0)); g.tip(() => on ? `${g.A()}: count each child who passes the yellow line.` : '');
    const LINE = -40; g.state = { part: 5, line, LINE, get on() { return on; } }; g.sim = dt => {
      g.cam.h = g.zoom(330, 430, 1200); g.cam.y = FY - 134; pop = Math.max(0, pop - dt * 3); if (dan.go) dan.x += dan.go * 120 * dt; if (!on) return; const v = 132 + n * 8; line.forEach(o => { if (!o.stay) o.x -= v * dt; });
      if (i.aNew || i.click) { const o = line.filter(o => !o.done && Math.abs(o.x - LINE) < 48).sort((a, b) => Math.abs(a.x - LINE) - Math.abs(b.x - LINE))[0]; if (!o) { g.fx('click'); g.cap('Nobody was there. It has been counted as a visitor.'); } else if (o.t === 'p') { wrong++; g.fx('knock'); g.cap(['That is a grown-up. They were counted earlier, by somebody else.', 'That is an adult, comrade. It has stopped growing.'][wrong % 2]); } else { o.done = 1; counted.add(o.j); n = counted.size; pop = 1; g.kit.count(String(n)); g.note(523 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14][n - 1] / 12), 0, .4, .1); g.side(hats(j => counted.has(j), n > 8 ? 9 : 8)); } }
      if (line.every(o => o.x < LINE - 60)) { const missed = cast.filter(c => c[0] === 'k' && !counted.has(c[1])); line.length = 0; left = 0; if (missed.length) { g.cap(missed.length > 1 ? 'Some of them came past like water. Once more, please.' : 'One was missed. They have come round again, very pleased about it.'); queue(missed); } else on = false; }
    };
    g.paint = v => { g.box(v.l - 5, v.t - 5, v.w + 10, g.cam.h + 10, '#cbb79c'); g.put('vback', 0, 0); g.text('승리', -24, 277, 38, '#ffd34d'); g.text('Victory', 72, 279, 25, '#fff'); g.box(LINE - 5, FY - 40, 10, 100, '#f1c94f', 4);
      const all = line.map(o => [o.y, () => g.body(o.t === 'p' ? 'p' + o.j : `k${o.j}_${o.done ? 'up' : 'stand'}`, o.x, o.y, { walk: 1, dir: -1, at: o.j * 2 })]); if (!on && !line.length) { KIDS.slice(0, N).forEach((k, j) => all.push([FY + (j % 2) * 8, () => g.body(`k${j}_stand`, 90 + j * 46, FY + (j % 2) * 8, { at: j })])); all.push([FY + 4, () => g.body(`k8_${dan.go ? 'stand' : 'read'}`, dan.x, FY + 4, { walk: dan.go ? 1 : 0, dir: dan.go || 1 })]); }
      all.push([FY - 12, () => g.body('yun', -215, FY - 12)], [FY + 16, () => g.bora(-120, FY + 16, { arms: on ? [.1, -1.3 - pop * .7] : undefined })]); all.sort((a, b) => a[0] - b[0]).forEach(a => a[1]()); };
    queue(cast); await g.curtain(''); g.hear('spk', 'You have arrived at Victory! Please do not lean on it.'); await g.say('yun', 'Count them off, Bora. Grown-ups don\'t need counting. They\'ve been done.'); on = true; await g.until(() => !on); kit.count(''); g.tip(''); g.cap(''); dan.x = 40;
    const a = await g.ask('yun', 'How many have you got?', ['Nine.', 'Eight. And one more.']); await g.say('yun', a ? 'Then that is nine. "And one more" isn\'t a number.' : 'Nine. We left with eight.', 'It\'s always nice when there\'s enough.');
    await g.say('kid8', 'I\'m not with them. I only come for the light. I do my homework at Revival and I check it at Victory. They\'ve got more of it here.'); out.ninth = 1 - await g.ask('kid8', 'Are you going up on the tower? All of you?', ['Come with us. You\'ve been counted.', 'Stay with your lamp. It\'s a good one.']);
    if (out.ninth) { dan.go = 1; await g.say('kid8', 'Will the lamp be all right?'); await g.say('yun', 'It has been on since 1973. It can manage an afternoon.'); } else { dan.go = -1; await g.say('kid8', 'All right. If you come back, I\'ll be on fractions.'); }
    dan.go = 0; await g.say('yun', 'Now. The tower is on the other side of the river. The metro is not.', 'So we shall walk the last part. It is only a bridge.'); await g.say('spk', 'Thank you for traveling to Victory. You are nearly there!');
  }
  const from = g.bag.from || 1; for (const [n, f] of [escalator, platform, doors, ride, victory].entries()) if (n + 1 >= from) { await f(); if (n < 4) await g.fall(); } await g.end(); g.lev('windG', 0, .4); return out;
};
