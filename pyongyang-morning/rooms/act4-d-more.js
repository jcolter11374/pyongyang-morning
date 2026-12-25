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
