// One more thing to do in act four: the quiet room, where they mend the quilt in the dark while they talk.
// Each patch is something Bora could ask about. Up and down is the needle; every stitch lets somebody say a little more.
const SEW = { patch: [
  ['#6b5f86', () => R(-26, -10, 52, 30, '#a99cc4') + P('M-32-10L0-34 32-10z', '#8a5f6c') + [-16, 0, 16].map(x => R(x - 4, -2, 8, 10, '#ffd98a')).join('')],
  ['#5d6d7e', () => C(0, 4, 22, '#c9783c') + P('M-12-16q12-10 24 0-12 8-24 0z', '#4f7a55') + P('M12-2a12 12 0 0 1 12 12l-6-3-3 5-4-6z', '#5d6d7e')],
  ['#6e6a58', () => R(-30, -14, 36, 26, '#8e8a72', 3) + R(8, -6, 20, 18, '#a7a288', 3) + C(-16, 16, 7, '#3a3642') + C(16, 16, 7, '#3a3642')],
  ['#59706a', () => P('M0-22q26 24 24 38h-48q-2-14 24-38z', '#e6e0d2') + R(-10, 2, 20, 14, '#3a4a46', 2)],
  ['#7a5c68', () => P('M-20-24h40l6 44q-26 8-52 0z', '#cbbfb4') + L('M-28-24h56', '#a4988f', 5) + L('M-6 0h12M-6 6h7', '#7a5c68', 2)],
  ['#4d5a7c', () => C(0, -4, 17, '#ffd98a') + R(-7, 12, 14, 9, '#a9a3b8', 2) + C(0, -4, 27, '#ffd98a', 'opacity=".2"')]
], folk: { shin: 120, cook: 250, bora: 380, jang: 510, doo: 640, yun: 760 }, name: { jang: 'Jang', cook: 'Ok-ja', doo: 'Mr. Do', shin: 'Shin', yun: 'Han' } };
async function sewTask(sewn, till) {
  const ST = 12, px = i => 65 + i * 126, art = { shin: () => Who.shin(), cook: () => Who.cook(), jang: () => Who.jang(), doo: () => Who.doo(), yun: () => (Who.han || Who.yun)(), bora: () => hero() };
  page2('', R(-1800, -900, 4400, 2400, '#2f2938') + [...Array(80)].map((_, i) => R(-700 + i % 20 * 110 + (i / 20 | 0) % 2 * 55, -190 + (i / 20 | 0) * 92, 104, 86, '#393145', 16)).join('') + '<g id="qf"></g><g id="qq"></g>', '', '', '0 -14 760 344'); head2(sewn.length ? '' : 'Mend a patch, and they’ll talk');
  ov.classList.add('own', 'still', 'dark', 'sew4'); const buttons = () => { q2('.moves').innerHTML = BTN('left', '◀', '') + BTN('up', '▲', 'Needle up') + BTN('down', '▼', lines ? 'Needle down' : 'Sew: ask') + BTN('right', '▶', '') + (sewn.length >= 3 ? BTN('a', '', 'Just sit') : ''); h.on(); };
  const h = hands(); let sel = QUIET.findIndex(q => !sewn.includes(q[0])), k = 0, up = 1, needle = 0, t = 0, who = '', lines = null, li = 0, shown = 0, goal = 0, hold = 0, rest = 0; const did = sewn.length;
  const ask4 = () => cap(sewn.includes(QUIET[sel][0]) ? 'That one’s mended.' : `“${QUIET[sel][1]}”`), c = q2('.cap'), put = (s, n) => { const a = document.createElement('span'), b = document.createElement('span'); a.textContent = s.slice(0, n); b.textContent = s.slice(n); b.style.opacity = 0; const o2 = document.createElement('span'); o2.append(a, b); c.replaceChildren(o2); };
  mouse2((x, y, dn) => { if (!dn || lines) return; const i = Math.round((x - 65) / 126); if (y > 175 && i >= 0 && i < 6) { sel = i; ask4(); } }); let sits = 0; buttons(); ask4();
  await frames(dt => {
    h.read(); t += dt; needle += ((up ? 0 : 1) - needle) * Math.min(1, dt * 16);
    if (!lines) {
      if (h.dir === 'left' || h.dir === 'right') { let n = sel; do n = (n + (h.dir === 'left' ? 5 : 1)) % 6; while (sewn.includes(QUIET[n]?.[0])); sel = n; ask4(); Snd.fx('click'); }
      if (h.a && sewn.length >= 3 && t > .5) { sits = 1; return true; }
      if ((h.dir === 'up' || h.dir === 'down') && t > .5 && !sewn.includes(QUIET[sel][0])) { lines = QUIET[sel][2].flatMap(([w, ...l]) => l.map(x => [w, x])); li = -1; goal = shown = 0; k = 0; hold = 0; up = h.dir === 'up'; head2(''); q2('[data-m=down]').lastChild.textContent = 'Needle down'; }
    }
    if (lines) {
      // a stitch: the needle goes the other way from last time
      if ((h.dir === 'up' && !up || h.dir === 'down' && up) && hold <= 0) {
        up = h.dir === 'up'; Snd.note(up ? 330 : 247, Snd.now(), .05, .03, 'sine'); hold = .34; k++;
        if (li < 0 || goal >= lines[li][1].length) { if (li + 1 >= lines.length) { lines = null; sewn.push(QUIET[sel][0]); S.f['q_' + QUIET[sel][0]] = 1; who = ''; Snd.fx('ok'); k = 0; if (sewn.length === till || sewn.length === QUIET.length) { rest = .01; return false; } buttons(); sel = QUIET.findIndex(q => !sewn.includes(q[0])); cap(['', 'What else?', 'Go on. There’s time.', 'You can ask. It doesn’t go anywhere.', 'Anything else?'][sewn.length] || 'What else?'); return false; } li++; shown = goal = 0; who = lines[li][0]; }
        goal = Math.min(lines[li][1].length, goal + 24);
        const L = lines[li][1]; while (goal < L.length && L[goal] !== ' ') goal++;
      }
      hold -= dt; if (lines && li >= 0) { shown = Math.min(goal, shown + dt * 46); put(`${SEW.name[who]}: “${lines[li][1]}”`, SEW.name[who].length + 3 + Math.ceil(shown) + (shown >= lines[li][1].length ? 1 : 0)); }
      q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', b.dataset.m === (up ? 'down' : 'up')));
    }
    if (!lines && !rest) q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', b.dataset.m === 'down'));
    const all = lines ? lines.reduce((a, l) => a + Math.ceil(l[1].length / 24), 0) : 1;
    put2('#qf', Object.entries(SEW.folk).map(([w, x]) => G(x, 214 + (w === who ? Math.sin(t * 7) * 1.5 : 0), `<g transform="scale(${w === 'bora' ? 1.02 : w === 'doo' ? .9 : .98})" opacity="${w === who || w === 'bora' ? 1 : .55}">${art[w]()}</g>`)).join(''));
    put2('#qq', P('M-700 206q380-32 640-10 120-22 220-6 110 14 220-4 110-16 220 4 100 14 220-6 300-20 700 14v300H-700z', '#463c55') + QUIET.map((q, i) => {
      const ok = sewn.includes(q[0]), on = i === sel && !rest, n = ok ? ST * 2 + 14 : lines && on ? Math.round(k / all * (ST * 2 + 14)) : 0, X = px(i), Y = 254, w = 104, hh = 92, per = 2 * (w + hh), open = !ok && !(lines && on);
      const st = [...Array(n)].map((_, j) => { let d = (j + .5) / (ST * 2 + 14) * per, a, b, v = 0; if (d < w) { a = -w / 2 + d; b = -hh / 2; } else if ((d -= w) < hh) { a = w / 2; b = -hh / 2 + d; v = 1; } else if ((d -= hh) < w) { a = w / 2 - d; b = hh / 2; } else { a = -w / 2; b = hh / 2 - (d - w); v = 1; } return v ? L(`M${a - 5} ${b}h10`, '#e9dfe6', 2.500) : L(`M${a} ${b - 5}v10`, '#e9dfe6', 2.500); }).join('');
      return `<g transform="translate(${X} ${Y}) rotate(${open ? (i % 2 ? 3 : -4) : 0})"><g opacity="${on || ok ? 1 : .6}">${R(-w / 2, -hh / 2, w, hh, SEW.patch[i][0], 5, on ? 'stroke="#ffcf7a" stroke-width="3"' : '')}${SEW.patch[i][1]()}</g>${st}</g>`; }).join('')
      + (lines ? G(px(sel) + 62, 214 - 26 + needle * 34, L('M0 18V-24', '#dfe3ea', 3) + `<ellipse cx="0" cy="-26" rx="3" ry="5" fill="none" stroke="#dfe3ea" stroke-width="2"/>` + L('M0-28q30-26 54 6', '#e9dfe6', 1.500)) : ''));
    if (rest) return (rest += dt) > 1.6; return false;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv(); return sits;
}

// ---- through the house with Housekeeper Jang ----
const hallWalk = lines => strollTask({ cls: 'jang4', head: 'This way, please', done: 'The House Book is satisfied', start: 'Walk with Housekeeper Jang. When you come to the portraits, bow. Everybody does, on the way to anything.', key: 'Bow', both: 1, first: 470, every: 520, lines,
  wall: cam => R(-1800, -900, 4400, 2400, '#f0dcae') + [...Array(12)].map((_, i) => R(-130 + i * 90 - cam * 1 % 90, -900, 34, 1130, '#ead29b')).join('') + R(-1800, 196, 4400, 60, '#9c5238') + R(-1800, 196, 4400, 7, '#e6bd62') + R(-1800, 256, 4400, 1300, '#b63a34') + R(-1800, 256, 4400, 9, '#e6bd62') + [...Array(5)].map((_, i) => G(-80 + i * 260 - cam % 260, 0, L('M0 236v26', '#e6bd62', 4) + C(0, 262, 5, '#e6bd62'))).join(''),
  stop: (i, ok) => trio4(-104, 66, 60, 78, 14) + (ok ? P('M-9 172l7 8 14-17', '#0000', 'stroke="#4fb286" stroke-width="6"') : R(-34, 164, 68, 9, '#ffd34d', 4)), who: () => Who.jang() });

// ---- the chair has to be warm all the way through ----
async function chairTask(lines) {
  page2('Warm the chair', R(-1800, -900, 4400, 2400, '#e6cf9f') + [...Array(30)].map((_, i) => R(-1000 + i * 90, -900, 34, 1120, '#dfc48c')).join('') + R(-1800, 214, 4400, 1300, '#8f4a3a') + R(-1800, 214, 4400, 8, '#e6bd62') + '<g id="ch"></g>', 'It has to be warm all the way through. Move along, and don’t leave a cold place behind you.', BTN('left', '◀', 'Shuffle') + BTN('right', '▶', 'Shuffle'), '0 20 760 310');
  ov.classList.add('own', 'chair4'); const h = hands(), tell = telling(lines, 58), N = 5, X = i => 236 + i * 72, heat = Array(N).fill(.2); let x = 380, t = 0, to = null, end = 0, all = 0; mouse2((a, b, d) => { to = a; });
  const mix = v => { const a = [120, 150, 190], b = [226, 96, 60]; return `rgb(${a.map((q, i) => Math.round(q + (b[i] - q) * v)).join(',')})`; };
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); if (h.x) to = null; const v = h.x || (to !== null && Math.abs(to - x) > 8 ? Math.sign(to - x) : 0); x = near4(x + v * 190 * dt, X(0), X(N - 1));
    heat.forEach((q, i) => { const d = Math.abs(X(i) - x); heat[i] = near4(q + (d < 80 ? .95 * (1 - d / 95) : -.03) * dt, 0, 1); }); const low = Math.min(...heat), deg = Math.round(20 + low * 19), ok = low > .5; all = ok ? all + dt : 0;
    if (!end && t > 2.5) { tell.pull(); if (tell.over && ok) { end = .01; Snd.fx('ok'); } } if (end) end += dt; head2(end ? '37 degrees' : `Coldest place: ${Math.min(36, deg)}°`);
    const cold = heat.indexOf(low); q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', !ok && !end && Math.abs(X(cold) - x) > 40 && b.dataset.m === (X(cold) < x ? 'left' : 'right')));
    put2('#ch', R(176, 40, 408, 190, '#7b2420', 34) + R(196, 58, 368, 160, '#a5332f', 26) + [...Array(8)].map((_, i) => C(234 + i % 4 * 97, 96 + (i >> 2) * 62, 6, '#e6bd62')).join('') + G(x, 262 - Math.abs(Math.sin(t * 9)) * (v ? 3 : 0), `<g transform="scale(1.1)">${hero()}</g>`) + R(166, 236, 428, 46, '#7b2420', 12) + heat.map((q, i) => R(X(i) - 35, 240, 70, 30, mix(q), 6)).join('') + R(150, 180, 42, 118, '#8a2a26', 16) + R(568, 180, 42, 118, '#8a2a26', 16) + R(170, 296, 26, 18, '#e6bd62', 4) + R(564, 296, 26, 18, '#e6bd62', 4) + E(670, 312, 38, 7, '#0002') + G(672, 310, `<g transform="scale(1.1)">${Who.doo()}</g>`));
    return end > 1.8;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv();
}

// ---- between Cook Ok-ja's shelves ----
const shelfWalk = lines => strollTask({ cls: 'shelf4', head: 'Past the shelves', done: 'You didn’t see a thing', start: 'Cook Ok-ja shows you round. Whenever you come to something nice, look at the floor.', key: 'Look at the floor', dip: .1, first: 430, every: 370, lines,
  wall: cam => R(-1800, -900, 4400, 2400, '#e4efe9') + [...Array(20)].map((_, i) => R(-120 + i * 52 - cam % 52, -900, 4, 1130, '#d2e2da')).join('') + R(-1800, 236, 4400, 1300, '#b9a58a') + R(-1800, 236, 4400, 8, '#0002'),
  stop: (i, ok, t) => R(-112, 30, 224, 12, '#8a6244') + R(-112, 118, 224, 12, '#8a6244') + R(-112, 206, 224, 12, '#8a6244') + L('M-106 30v200M106 30v200', '#6b4a34', 9) + [[0, 1, 2].map(k => P(`M${-66 + k * 66} 46q-26 26-14 54 14 20 28 0 12-28-14-54z`, '#c5533f') + L(`M${-66 + k * 66} 40v8`, '#fff', 5)).join('') + [0, 1, 2, 3].map(k => C(-72 + k * 48, 186, 20, '#f08a35') + P(`M${-82 + k * 48} 168h20l-10 8z`, '#4f8f52')).join(''), [0, 1].map(k => R(-88 + k * 98, 66, 78, 52, '#fff3dc', 6) + R(-88 + k * 98, 66, 78, 16, '#ff8fa3', 6) + C(-49 + k * 98, 60, 8, '#d9322e')).join('') + [0, 1, 2, 3, 4].map(k => R(-92 + k * 38, 154, 28, 52, ['#d9a45c', '#a2566a', '#75805e'][k % 3], 6) + R(-88 + k * 38, 146, 20, 10, '#cfd4d8', 3)).join(''), [0, 1, 2].map(k => E(-64 + k * 64, 92, 30, 24, '#ffd34d') + [0, 1, 2].map(q => C(-76 + k * 64 + q * 12, 86, 2.5, '#e0a92e')).join('')).join('') + [0, 1, 2].map(k => P(`M${-92 + k * 64} 190q24-24 48 0l14-12v28l-14-12q-24 22-48-4z`, '#8fb0bd')).join('')][i % 3] + (ok ? '' : [0, 1, 2].map(k => L(`M${-70 + k * 70} ${20 + Math.sin(t * 5 + k) * 3}v-14`, '#ffd34d', 6)).join('')), who: () => Who.cook(),
  me: a => hero() + (a ? '' : '') });

// ---- what the wind leaves in the pond ----
async function pondTask(lines) {
  page2('What blows over the wall', '<g id="pd"></g>', 'The wind puts things in the pond. Move the net up and down, and lift them out.', BTN('up', '▲', 'Up') + BTN('down', '▼', 'Down'), '0 20 760 310'); ov.classList.add('own', 'pond4');
  const h = hands(), tell = telling(lines, 56), art = [P('M-26 0q24-26 52 0-26 24-52 0z', '#d98a3d') + L('M-26 0h52', '#a8622a', 3), L('M-30 4q14-20 28 0t30-6', '#d9322e', 6), R(-26, -18, 52, 36, '#fffdf5', 2) + [0, 1, 2].map(i => L(`M-18 ${-9 + i * 9}h${[34, 26, 30][i]}`, '#8a8078', 3)).join(''), P('M-30 6Q0-26 34-14 14 14-30 6z', '#fff') + L('M-30 6Q4-8 34-14', '#c9c2b6', 3), P('M-24-20h48L0 24z', '#d9322e', 'opacity=".9"')]; let t = 0, y = 160, n = 0, x = 800, k = 0, end = 0, to = null, got = 0, miss = 0; mouse2((a, b) => { to = b; });
  await frames(dt => {
    h.read(); t += dt; tell.tick(dt); if (h.y) to = null; const v = h.y || (to !== null ? near4((to - y) / 24, -1, 1) : 0); y = near4(y + v * 230 * dt, 92, 246); const row = [118, 216, 150, 236, 104, 190][k % 6], ty = row + Math.sin(t * 2 + k) * 7; if (!end && !got) x -= (190 + k % 3 * 26) * dt;
    if (!got && !end && x < 232 && x > 176 && Math.abs(ty - y) < 32) { got = .01; n++; Snd.fx('pop'); tell.pull(); } if (got) { got += dt; if (got > .7) { got = 0; k++; x = 800; if (tell.over) { end = .01; Snd.fx('ok'); } } } else if (x < -40) { k++; x = 800; miss++; } if (end) end += dt;
    head2(end ? 'A clean pond' : `${n} out of the pond`); q2('.moves').querySelectorAll('button').forEach(b => b.classList.toggle('hint', !end && !got && Math.abs(ty - y) > 22 && b.dataset.m === (ty < y ? 'up' : 'down')));
    put2('#pd', R(-1800, -900, 4400, 2400, '#8fae74') + R(-1800, 66, 4400, 220, '#5fa3b5') + R(-1800, 66, 4400, 10, '#d8d2c2') + R(-1800, 278, 4400, 12, '#d8d2c2') + [...Array(12)].map((_, i) => L(`M${(i * 173 - t * 34 % 173) - 140} ${96 + i * 53 % 170}h52`, '#7fbccb', 4)).join('') + [0, 1, 2].map(i => { const a = (i * 290 + t * 26) % 1100 - 150; return `<g transform="translate(${a} ${130 + i * 46})" opacity=".55">${E(0, 0, 44, 15, '#e07a3a') + P('M-40 0l-24-14v28z', '#e07a3a')}</g>`; }).join('') + [[590, 100], [470, 262]].map(([a, b]) => E(a, b, 34, 12, '#6f9d5a')).join('')
      + (end ? '' : G(got ? 204 : x, got ? y - Math.sin(got / .7 * Math.PI) * 30 : ty, art[k % 5])) + L(`M96 306L204 ${y}`, '#8a6244', 9) + E(204, y, 40, 34, '#ffffff', 'opacity=".35"') + `<ellipse cx="204" cy="${y}" rx="40" ry="34" fill="none" stroke="#e8e2d4" stroke-width="6"/>` + G(78, 330, `<g transform="scale(1.05)">${hero()}</g>`) + G(690, 330, `<g transform="scale(1.1)">${Who.shin()}</g>`));
    return end > 1.6;
  });
  h.off(); ov.onpointermove = ov.onpointerdown = null; closeOv();
}
D.pond = (old => async function () {
  const f = S.f; if (!has('buns') || !f.shinmet) return old.call(this); await carpTask(); f.carp = 1; lose('buns'); warm(60); render(1); const s = q => ['Shin', q];
  await say('shin', 'Eleven. Well, ten and one floating. Take the net, will you, while you’re here.'); await pondTask([s('They used to be about so long, those carp. When I started.'), s('We get all sorts in that pond. Things blow over the wall. There was a kite only yesterday.'), ['Bora', 'Nobody has lost one that I know of!'], s('No. That’s what I thought.'), s('It had a red corner on it. I dried it off, before I hung it up. No reason.')]); render(1);
  note('The buns have been retired, with honors!');
})(D.pond);
