// The mass games, watched on television in Building 14. The band says a rhythm and the cards answer it. The player turns one card,
// a single dot in the picture. The better they keep time, the further the camera pulls away and the smaller they get. A mistake brings it back.
// Result: { turns, together, wrongCard, said: 'tv' | 'me' | 'min', leaned }. See PLUG-IN.md in this folder.
SetPieces['mass-games'] = async kit => {
  const { P, L, C, E, R, G, Who, StkArt } = Kit, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k);
  const COLS = 96, ROWS = 40, ME = [50, 20], TIRED = [51, 20];      // row 21, seats 17 and 18

  // ---- the people the kit does not have (from act two's cast) ----
  Object.assign(Who, Object.fromEntries(Object.entries(CAST()).filter(([k]) => !Who[k])));
  const face = (w, box) => `<svg viewBox="${box}">${Who[w]()}</svg>`;
  Object.assign(kit.people, { min: { name: ['Min-ho', '민호'], bust: face('min', '-46 -160 92 92') } });

  // ---- the song ----
  // Each line is one call and one answer, a bar each: rhythm in beats | the band's notes | the cards' notes | chord of each bar.
  // Notes are steps of the scale. 0-2 is a card held up from the first beat to the third.
  const BEAT = .52, BAR = 4 * BEAT;
  const SCORE = [
    { name: 'The Sun Rises', key: 70, lead: 'brass', low: 5, far: 13, pairs: ['0 2|1 5|3 5|I I', '0 1 2|5 6 8|8 6 5|IV I', '0 2|2 5|4 2|V V', '0 1 2|5 4 2|3 2 1|V I', '0 1 2 3|1 3 5 8|8 8 9 10|I I'] },
    { name: 'Another Record Harvest', key: 70, lead: 'reed', low: 5, far: 21, pairs: ['0 1 1.5 2|6 6 7 8|10 9 8 6|vi vi', '0 .5 1 2|4 4 6 8|8 8 6 5|IV I', '0 1 1.5 2|3 3 5 6|8 6 5 3|vi iii', '0 .5 1 2 3|2 3 4 6 5|4 3 2 5 7|ii V', '0 .5 1 1.5 2|8 7 6 5 3|5 6 7 9 8|vi I'] },
    { name: 'Science Soars', key: 72, lead: 'brass', low: 5, far: 30, pairs: ['0 1 2|5 5 5|8 8 8|I I', '0 1.5 3|6 6 8|9 9 11|IV ii', '0 .5 1 2|7 7 9 5|5 5 7 9|V V', '0 1.5 2 3|8 6 5 3|3 5 6 8|vi I', '0 .5 1 1.5 2 2.5 3|1 2 3 4 5 6 7|5 6 7 8 9 10 12|V I'] },
    { name: 'Two Immortal Flowers', key: 75, lead: 'flute', low: 9, far: 34, soft: 1, pairs: ['0-2|5|8|I I', '0-1.5 2-3.5|6 8|6 4|IV IV', '0 1-3|3 5|5 3|vi iii', '0-1 1.5-3|2 6|7 5|ii V', '0 1 2-4|3 5 8|10 9 8|I I'] },
    { name: 'The Respected Comrade', key: 72, lead: 'brass', low: 5, far: 58, big: 1, pairs: ['0 1 1.5 2|1 3 4 5|5 6 7 8|I I', '0 1.5 2 3|6 6 7 8|11 10 9 8|IV IV', '0 .5 1 2 3|5 5 6 7 9|9 9 8 7 5|V V', '0 .5 1 1.5 2|3 3 5 5 8|8 8 10 10 12|vi I', '0 1.5 2 2.5 3|4 6 8 6 4|5 7 9 11 7|IV V', '0 1 2 3|8 8 8 8|10 9 11 12|I I'] }];
  const DEG = [0, 0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23], CH = { I: [0, 4, 7], ii: [2, 5, 9], iii: [4, 7, 11], IV: [5, 9, 0], V: [7, 11, 2], vi: [9, 0, 4] };
  const near = (pc, m) => pc + 12 * Math.round((m - pc) / 12), PAUSE = 3;
  // Works out every note of the band and every turn of the cards from the same lines, so they cannot drift apart.
  function compose(chapters, intro, pause, tail) {
    const notes = [], turns = [], pairs = [], marks = []; let bar = 0; const put = (inst, b, d, m, v) => notes.push({ t: (bar * 4 + b) * BEAT, d: d * BEAT, inst, m, v });
    const drums = (big, soft) => { if (soft) return [0, 1, 2, 3].forEach(b => put('brush', b + .5, .1, 0, .6)); put('boom', 0, .1, 0, .9); put('boom', 2, .1, 0, .7); [1, 2.75, 3].forEach(b => put('snare', b, .1, 0, b === 3 ? .8 : .5)); if (big) { [1.5, 3.5, 3.75].forEach(b => put('snare', b, .1, 0, .55)); put('timp', 0, .1, 0, .7); } };
    const back = (key, ch, soft) => { const t = CH[ch].map(p => p + key), low = near(t[0], 43); if (soft) { put('bass', 0, 4, low, .8); t.concat(t[0] + 12).forEach((p, i) => { put('harp', i * .5, 1, near(p, 64) + (i === 3 ? 12 : 0), .6); put('harp', 2 + i * .5, 1, near(p, 64) + (i === 3 ? 12 : 0), .45); }); return; } put('tuba', 0, .8, low, .85); put('tuba', 2, .8, near(t[2], 40), .7); t.forEach(p => [1, 3].forEach(b => put('pizz', b, .3, near(p, 63), .4))); };
    for (let i = 0; i < intro; i++, bar++) { if (i === intro - 1) [0, 1, 2, 3].forEach(b => put('baton', b, .1, 0, .8)); else { drums(0); back(70, 'I'); } }
    chapters.forEach((c, ci) => {
      marks.push({ t: bar * BAR, ch: ci }); let k = 0; const all = c.pairs.reduce((n, p) => n + p.split('|')[0].split(' ').length, 0);
      c.pairs.forEach((line, pi) => {
        const [rh, a, b, ch] = line.split('|').map(x => x.split(' ')), cells = rh.map(x => { const [s, e] = x.split('-').map(Number); return { b: s, e: e === undefined ? null : e }; }), len = i => cells[i].e !== null ? cells[i].e - cells[i].b : Math.min(.9, (cells[i + 1] ? cells[i + 1].b : 4) - cells[i].b);
        const pair = { t: bar * BAR, cells, ch: ci, last: pi === c.pairs.length - 1 }; pairs.push(pair);
        cells.forEach((x, i) => { const m = c.key + DEG[+a[i]]; put(c.lead, x.b, len(i), m, 1); if (c.big) put('reed', x.b, len(i), m - 12, .6); }); put('brush', 0, .1, 0, .8); back(c.key, ch[0], c.soft); if (!c.soft) drums(0); bar++;
        cells.forEach((x, i) => { // the answer: voices, and the sound of a great many cards
          const m = c.key + DEG[+b[i]]; put('choir', x.b, len(i), near(m, 67), 1); put('glock', x.b, .8, m + (m < 78 ? 12 : 0), .7); if (c.big) put('brass', x.b, len(i), m, .6); put('clap', x.b, .1, 0, c.soft ? .35 : .75); put('brush', x.b, .1, 0, 1);
          turns.push({ t: (bar * 4 + x.b) * BEAT, end: x.e === null ? 0 : (bar * 4 + x.e) * BEAT, ch: ci, k: ++k, n: all, pair, i }); });
        back(c.key, ch[1], c.soft); drums(c.big, c.soft); bar++;
      });
      const n = ci < chapters.length - 1 ? pause : tail; if (n) { marks.push({ t: bar * BAR, ch: ci, rest: 1 }); const next = chapters[ci + 1];
        if (next) for (let i = 0; i < n; i++, bar++) { const ch = ['I', 'IV', 'V'][i % 3]; back(next.key, ch, 0); put('crash', 0, 1, 0, i ? 0.001 : .8); CH[ch].forEach(p => put('horn', 0, 3.5, near(p + next.key, 62), .6)); if (i === n - 1) [0, 1, 2, 3].forEach(b => put('baton', b, .1, 0, .7)); else drums(0); }
        else bar += n; }
    });
    notes.sort((x, y) => x.t - y.t); return { notes, turns, pairs, marks, len: bar * BAR };
  }
  // The band in music.js plays a list of notes; this hands it a list of its own under a new name.
  const book = (name, s) => { Music.themes[name] = { name, act: 5, beat: BEAT, off: .5, bar: 4, key: 70, gain: 1, parts: [['vamp', '']] }; [0, 1].forEach(r => Object.assign(Music.compile(name, r), { notes: s.notes, len: s.len, parts: [{ t: 0, d: s.len, n: s.notes.length }] })); return s; };
  const drill = book('mass-drill', compose([{ ...SCORE[0], pairs: ['0 2|1 5|3 5|I I', '0 1 2|5 6 8|8 6 5|IV I'] }], 0, 0, 0)), song = book('mass-games', compose(SCORE, 2, PAUSE, 0)); book('mass-hush', { notes: [], len: 60 });
  const Snd = kit.Snd, before = Snd.theme || 'rehearsal', play = n => { if (Snd.band) Snd.band.play(n, 0); free = performance.now() / 1000 + .45; };
  // Song time comes from the sound itself. With no sound (a gamepad alone cannot switch it on in a browser) an ordinary clock stands in.
  let free = 0; const heard = () => Snd.band && Snd.ctx && Snd.ctx.state === 'running', time = name => { if (heard()) { const n = Snd.band.now(); return n.name === name ? n.t - Math.min(.12, Snd.ctx.outputLatency || 0) : -1; } return performance.now() / 1000 - free; };
  const loudness = Snd.mus && Snd.mus.gain.value; if (Snd.mus) Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, .1);
  // the snap of your own card, the moment it is turned
  const snap = good => { if (!Snd.ctx) return; const c = Snd.ctx, b = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; b.buffer = Snd.buf || (kit.hiss = kit.hiss || (() => { const x = c.createBuffer(1, c.sampleRate / 2, c.sampleRate), d = x.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return x; })()); f.type = 'bandpass'; f.frequency.value = good ? 2600 : 900; f.Q.value = .8; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(good ? .5 : .3, t + .003); g.gain.exponentialRampToValueAtTime(.001, t + .08); b.connect(f); f.connect(g); g.connect(Snd.out); b.start(t, Math.random()); b.stop(t + .1); };

  // ---- the pictures, painted and then cut into cards ----
  const INK = ['#d9322e', '#a5202a', '#7a1d26', '#f7c948', '#f0862e', '#fff8ee', '#f5cfab', '#dca780', '#e58f7c', '#8fc7e8', '#3f7fc0', '#24315e', '#5aa65c', '#2f6b45', '#1d191e', '#a45bb8', '#7b3a92', '#f3a6b8', '#8a5a3a', '#c9ced2'];
  const rgb = INK.map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))), Z = 6, easel = document.createElement('canvas'); easel.width = COLS * Z; easel.height = ROWS * Z; const p = easel.getContext('2d', { willReadFrequently: true });
  const near3 = (r, g, b) => { let best = 0, least = 1e9; rgb.forEach((q, i) => { const d = (q[0] - r) ** 2 * .9 + (q[1] - g) ** 2 * 1.2 + (q[2] - b) ** 2 * .7; if (d < least) { least = d; best = i; } }); return best; };
  const cut = paint => { p.setTransform(Z, 0, 0, Z, 0, 0); p.globalAlpha = 1; paint(); const d = p.getImageData(0, 0, COLS * Z, ROWS * Z).data, out = new Uint8Array(COLS * ROWS), memo = {}; const ink = (x, y) => { const o = (y * COLS * Z + x) * 4, key = d[o] << 16 | d[o + 1] << 8 | d[o + 2]; return memo[key] ??= near3(d[o], d[o + 1], d[o + 2]); };
    // the color most of the card's place has, so that the soft edges of the painting don't give odd ones
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const v = [[3, 3], [1, 1], [4, 1], [1, 4], [4, 4]].map(q => ink(x * Z + q[0], y * Z + q[1])); out[y * COLS + x] = v.reduce((m, q) => v.filter(z => z === q).length > v.filter(z => z === m).length ? q : m, v[0]); } return out; };
  const box = (x, y, w, h, c) => { p.fillStyle = c; p.fillRect(x, y, w, h); }, dot = (x, y, r, c, ry = r) => { p.fillStyle = c; p.beginPath(); p.ellipse(x, y, r, ry, 0, 0, 7); p.fill(); }, shape = (c, ...pts) => { p.fillStyle = c; p.beginPath(); pts.forEach((q, i) => i ? p.lineTo(...q) : p.moveTo(...q)); p.fill(); };
  const rays = (x, y, a, b, n = 16, turn = 0) => { box(0, 0, COLS, ROWS, a); for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2 + turn, w = Math.PI / n / 1.1; shape(b, [x, y], [x + Math.cos(t - w / 2) * 130, y + Math.sin(t - w / 2) * 130], [x + Math.cos(t + w / 2) * 130, y + Math.sin(t + w / 2) * 130]); } };
  const un = Leaders.img('un'); await new Promise(r => { if (un.complete && un.naturalWidth) r(); else { un.onload = un.onerror = r; } });
  const portrait = (sx, sy, sw, sh, x, y, w, h) => { const q = un.naturalWidth / 200; p.imageSmoothingEnabled = true; p.drawImage(un, sx * q, sy * q, sw * q, sh * q, x, y, w, h); };
  // His mouth, from the same shapes as the portrait, near enough to count the teeth.
  const smile = () => { box(0, 0, COLS, ROWS, '#f5cfab'); [[4, 12], [92, 12]].forEach(q => dot(...q, 13, '#e58f7c', 10)); p.strokeStyle = '#dca780'; p.lineWidth = 2; p.lineCap = 'round'; p.beginPath(); p.moveTo(9, 3); p.quadraticCurveTo(4, 8, 8, 15); p.moveTo(87, 3); p.quadraticCurveTo(92, 8, 88, 15); p.moveTo(34, 38.4); p.quadraticCurveTo(48, 40.5, 62, 38.4); p.stroke();
    const mouth = new Path2D('M12 8Q48 17 84 8Q80 36 48 36Q16 36 12 8z'); p.fillStyle = '#7a1d26'; p.fill(mouth); p.save(); p.clip(mouth); dot(48, 37, 17, '#e58f7c', 7); p.fillStyle = '#fff8ee'; p.fill(new Path2D('M12 5Q48 15 84 5L82 17Q72 27 48 27Q24 27 14 17z')); p.fillStyle = '#c9ced2'; [-31, -21, -11, 0, 11, 21, 31].forEach(d => p.fillRect(48 + d - .5, 5, 1, 24)); p.restore(); };
  const PAINT = [
    (k, n) => { // the sun comes up behind Mount Paektu, a step with every turn
      const f = k / n, y = mix(47, 14, f); rays(50, y, f > .55 ? '#f0862e' : f > .25 ? '#d9322e' : f > 0 ? '#a45bb8' : '#24315e', f > .55 ? '#f7c948' : f > 0 ? '#f0862e' : '#24315e', 18, k * .12); dot(50, y, 13.5, '#f7c948'); dot(50, y, 11.5, k === n ? '#fff8ee' : '#d9322e'); if (k === n) dot(50, y, 9.5, '#d9322e');
      shape('#3f7fc0', [0, 32], [14, 25], [24, 30], [36, 21], [43, 25], [50, 23 + (k < 4 ? 0 : 3)], [58, 25], [66, 20], [78, 29], [88, 24], [96, 30], [96, 40], [0, 40]); shape('#fff8ee', [30, 25.5], [36, 21], [43, 25], [40, 27], [36, 25], [33, 28]); shape('#fff8ee', [60, 24], [66, 20], [72, 24.5], [69, 26], [66, 24], [63, 27]); shape('#24315e', [0, 36], [20, 32], [44, 37], [70, 33], [96, 37], [96, 40], [0, 40]);
    },
    (k, n) => { // rice that grows with every turn, and a tractor that crosses it
      const f = k / n; box(0, 0, COLS, ROWS, '#8fc7e8'); dot(82, 8, 5, '#f7c948'); [[12, 7], [36, 5], [62, 9]].forEach(([x, y]) => { dot((x + k * 1.6) % 100, y, 6, '#fff8ee', 2); dot((x + 4 + k * 1.6) % 100, y - 1.5, 3.4, '#fff8ee', 2); }); box(0, 34, COLS, 6, '#8a5a3a');
      for (let i = 0; i < 24; i++) { const x = i * 4 + 2, h = 3 + f * 24 + (i * 7 % 5) * f, bend = Math.sin(i * 1.3 + k * 1.9) * 1.6 * f; box(x - .5, 38 - h, 1, h, f > .6 ? '#f7c948' : '#5aa65c'); if (f > .25) for (let j = 0; j < 2 + f * 6; j++) dot(x + (j % 2 ? 1.1 : -1.1) + bend * (1 - j / 9), 38 - h + j * 1.9, 1.15, f > .6 ? j % 3 ? '#f7c948' : '#f0862e' : '#2f6b45'); }
      const tx = mix(-14, 108, f); box(tx, 28, 9, 5, '#d9322e'); box(tx + 1, 23, 5, 5, '#d9322e'); box(tx + 2, 24, 3, 3, '#fff8ee'); dot(tx + 1.5, 34, 4, '#1d191e'); dot(tx + 1.5, 34, 1.6, '#c9ced2'); dot(tx + 9, 35, 2.6, '#1d191e'); box(0, 38, COLS, 2, '#8a5a3a');
    },
    (k, n) => { // three, two, one, and up it goes
      const up = Math.max(0, k - 3) / (n - 3); if (k > 0 && k < 4) { rays(48, 20, '#24315e', '#3f7fc0', 14, k * .2); dot(48, 20, 17, '#d9322e'); dot(48, 20, 15, '#fff8ee'); p.fillStyle = '#d9322e'; p.font = '30px "Black Han Sans",Jua,sans-serif'; p.textAlign = 'center'; p.textBaseline = 'middle'; p.fillText(4 - k, 48.5, 21.5); return; }
      box(0, 0, COLS, ROWS, up > .6 ? '#24315e' : up > .25 ? '#3f7fc0' : '#8fc7e8'); for (let i = 0; i < 34; i++) if (up > .3) box((i * 37) % 96, (i * 23 + k * 3) % 40, 1, 1, '#fff8ee');
      const y = k ? mix(20, 9, up) : 24, sway = k ? (k % 2 ? .5 : -.5) : 0; if (k) for (let i = 0; i < 8; i++) { dot(51 + Math.sin(i * 2.4 + k) * (2 + i * 1.4), y + 13 + i * 3.6, 3 + i * 1.3, i < 2 ? '#f7c948' : i < 4 ? '#f0862e' : i % 2 ? '#c9ced2' : '#fff8ee'); }
      shape('#d9322e', [45 + sway, y + 12], [40 + sway, y + 17], [40 + sway, y + 9], [45 + sway, y + 3]); shape('#d9322e', [57 + sway, y + 12], [62 + sway, y + 17], [62 + sway, y + 9], [57 + sway, y + 3]); box(45 + sway, y - 8, 12, 21, '#fff8ee'); box(53 + sway, y - 8, 4, 21, '#c9ced2'); shape('#d9322e', [45 + sway, y - 8], [51 + sway, y - 17], [57 + sway, y - 8]); box(45 + sway, y + 1, 12, 2, '#3f7fc0'); dot(51 + sway, y - 3, 2.3, '#d9322e'); if (!k) { box(0, 37, COLS, 3, '#2f6b45'); box(36, 6, 2, 31, '#1d191e'); box(36, 14, 9, 1.4, '#1d191e'); box(36, 24, 9, 1.4, '#1d191e'); }
    },
    (k, n) => { // the orchid opens first, because it is older
      const a = clamp(k / (n * .5), 0, 1), b = clamp((k - n * .3) / (n * .7), 0, 1); rays(48, 44, '#f3a6b8', '#fff8ee', 26, k * .06); const petal = (x, y, t, l, w, c) => { p.save(); p.translate(x, y); p.rotate(t); dot(0, -l * .55, w, c, l * .55); p.restore(); };
      box(27, 20, 1.4, 20, '#2f6b45'); petal(27, 40, -.9, 15, 2.4, '#5aa65c'); petal(28, 40, .8, 13, 2.4, '#2f6b45'); box(62.4, 24, 1.6, 16, '#2f6b45'); petal(62, 40, -1, 16, 4, '#5aa65c'); petal(64, 40, 1, 16, 4, '#2f6b45');
      const r = 4 + a * 12; for (let i = 0; i < 3; i++) petal(28, 18, i * 2.09 + 3.14, r, r * .22, '#a45bb8'); [-1.25, 1.25].forEach(t => petal(28, 18, t, r * 1.12, r * .4, '#a45bb8')); [-1.25, 1.25].forEach(t => petal(28, 18, t, r * .8, r * .16, '#f3a6b8')); if (a > .3) { petal(28, 18, 3.14, r * .55, r * .2, '#7b3a92'); dot(28, 18, 1.6, '#fff8ee'); }
      const q = 4 + b * 14; for (let ring = 0; ring < 4; ring++) { const m = 12 - ring * 2, l = q * (1 - ring * .23); for (let i = 0; i < m; i++) petal(63, 20, i / m * 6.283 + ring * .3 + k * .03, l, l * .3, (i + ring) % 2 ? '#d9322e' : ring % 2 ? '#f3a6b8' : '#a5202a'); } dot(63, 20, 1 + b, '#f7c948');
    },
    (k, n) => { // the Marshal, a few strips at a time, and then only his smile
      const near = n - 4; if (k > near) { smile(); if (k < n) { const w = (n - k) * 12; box(0, 0, w, ROWS, '#d9322e'); box(COLS - w, 0, w, ROWS, '#d9322e'); if (k < n) box(ME[0] - 3, 15, 6, 10, '#a5202a'); } return; }
      const f = k / near; rays(48, 20, '#d9322e', '#f7c948', 20, k * .1); if (!k) return dot(48, 20, 15, '#fff8ee'); dot(48, 20, 23, '#fff8ee'); p.save(); p.beginPath(); const strips = 9; for (let i = 0; i < strips; i++) if ((i * 5 % strips) < f * strips) p.rect(20, i * ROWS / strips, 56, ROWS / strips + .1); p.clip(); portrait(20, 24, 160, 172, 48 - 18.6 * 1.05, 0, 39, 41.9); p.restore();
    }];
  const reel = song.turns.reduce((o, t) => { (o[t.ch] ||= [cut(() => PAINT[t.ch](0, t.n))]).push(cut(() => PAINT[t.ch](t.k, t.n))); return o; }, []);
  const LAST = reel[4].at(-1), wrongInk = 2;                         // dark red, like the mouth behind the teeth

  // ---- the stand ----
  const stage = kit.draw('<div class="mg-room"></div>').parentElement; stage.classList.add('mg'); stage.innerHTML = '<canvas aria-label="The television, and the stand of cards"></canvas>' + faces(); const cv = stage.querySelector('canvas'), c = cv.getContext('2d'), crowd = stage.querySelector('.faces');
  const flat = document.createElement('canvas'); flat.width = COLS; flat.height = ROWS; const fx = flat.getContext('2d'), px = fx.createImageData(COLS, ROWS);
  let W, H, r; const fit = () => { r = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; }; fit(); addEventListener('resize', fit);
  const shown = new Uint8Array(reel[0][0]), was = new Uint8Array(shown), at = new Float32Array(COLS * ROWS).fill(-9), id = (x, y) => y * COLS + x, me = id(...ME), sleepy = id(...TIRED);
  let now = 0, cam = { x: 48, y: 24, h: 112 }, aim = { ...cam }, speed = 2, lift = 0, liftTo = 0, mood = 0, tired = 0, lean = 0, patch = 0, look = 0, beatAt = -9, pal = true, tiredLift = 0;
  const TURN = .2, set = (i, v, t) => { was[i] = shown[i]; shown[i] = v; at[i] = t; };
  // Everybody turns: a card that keeps its color still turns, if it is near enough to be seen. Each child is a hair early or late.
  const all = (f, t) => { for (let i = 0; i < f.length; i++) { if (i === me || i === sleepy) continue; if (f[i] !== shown[i] || cam.h < 13) set(i, f[i], t + ((i * 7919) % 97) / 97 * .05); } beatAt = t; };
  const HAIR = ['#2d2028', '#33262a', '#241d22', '#3a2a2c'], SKIN = ['#f5cfb1', '#f0c4a4', '#eabb96'];
  function kid(x, y, i, open) { // one child, in a space one card wide
    const mine = i === me, tir = i === sleepy, h = (x * 13 + y * 7) % 4, sk = mine ? '#f5cfb1' : SKIN[(x + y * 3) % 3]; c.fillStyle = '#f4efe6'; c.beginPath(); c.ellipse(.5, 1.02, .4, .3, 0, 0, 7); c.fill(); c.fillStyle = '#d9322e'; c.beginPath(); c.moveTo(.3, .74); c.lineTo(.7, .74); c.lineTo(.5, .98); c.fill();
    c.fillStyle = HAIR[h]; c.beginPath(); c.arc(.5, .33, .27, 0, 7); c.fill(); if (mine) { c.strokeStyle = '#2d2028'; c.lineWidth = .11; c.lineCap = 'round'; c.beginPath(); c.moveTo(.27, .36); c.quadraticCurveTo(.15, .42, .16, .54); c.moveTo(.73, .36); c.quadraticCurveTo(.85, .42, .84, .54); c.stroke(); c.fillStyle = '#d9322e'; c.beginPath(); c.arc(.15, .37, .06, 0, 7); c.arc(.85, .37, .06, 0, 7); c.fill(); }
    const dy = (tir ? tired * .04 : 0) - .1; c.fillStyle = sk; c.beginPath(); c.ellipse(.5, .47 + dy, .245, .235, 0, 0, 7); c.fill(); c.fillStyle = HAIR[h]; c.beginPath(); c.moveTo(.24, .42 + dy); c.quadraticCurveTo(.28, .15 + dy, .5, .15 + dy); c.quadraticCurveTo(.72, .15 + dy, .76, .42 + dy); c.quadraticCurveTo(.62, .3 + dy, .5, .32 + dy); c.quadraticCurveTo(.38, .3 + dy, .24, .42 + dy); c.fill();
    if (!open) return; const s = mood * Math.sign(ME[0] - x) * (Math.abs(ME[0] - x) < 6 && Math.abs(ME[1] - y) < 4 && !mine ? .035 : 0) + (tir ? -.03 * lean : 0), lid = tir ? 1 - tired * .8 : 1; c.fillStyle = '#33222b'; [-.095, .095].forEach(e => { c.beginPath(); c.ellipse(.5 + e + s, .5 + dy, .03, Math.max(.008, .042 * lid), 0, 0, 7); c.fill(); }); if (tir && tired > .3) { c.strokeStyle = '#b98a77'; c.lineWidth = .014; [-.095, .095].forEach(e => { c.beginPath(); c.arc(.5 + e, .54 + dy, .04, .3, 2.8); c.stroke(); }); }
    c.fillStyle = '#e58f86aa'; [-.15, .15].forEach(e => { c.beginPath(); c.ellipse(.5 + e, .57 + dy, .05, .032, 0, 0, 7); c.fill(); }); c.strokeStyle = '#7d3b3b'; c.lineWidth = .022; c.beginPath(); if (tir && tired > .5) { c.moveTo(.46, .62 + dy); c.lineTo(.54, .62 + dy); } else { c.moveTo(.44, .6 + dy); c.quadraticCurveTo(.5, .66 + dy, .56, .6 + dy); } c.stroke();
  }
  function card(x, y, i, s) {
    const k = (now - at[i]) / TURN, turning = k > 0 && k < 1, mine = i === me, col = INK[k >= .5 || k < 0 && shown[i] === was[i] ? shown[i] : k > 0 ? was[i] : was[i]], sq = turning ? Math.abs(Math.cos(k * Math.PI)) : 1, up = mine ? lift : i === sleepy ? tiredLift : 0, big = s > 30;
    c.save(); c.translate(x, y); if (big) kid(x, y, i, 1); const nearness = clamp((s - 30) / 25, 0, 1);
    const droop = i === sleepy ? tired * .07 : 0, slide = mine ? lean * .95 : 0; c.translate(.5 + slide, .6 + .11 * (big ? nearness : 0) + droop - up * .75); if (mine) c.rotate(big ? -.025 : 0); if (i === sleepy) c.rotate(tired * .09);
    const w = big ? .94 : .97, h = (big ? .82 - .26 * nearness : .97) * sq; if (!big) c.translate(0, -.1); c.fillStyle = '#0003'; if (big) c.fillRect(-w / 2 + .02, -h / 2 + .035, w, h); c.fillStyle = col; c.fillRect(-w / 2, -h / 2, w, h); if (turning) { c.fillStyle = k < .5 ? '#0002' : '#fff4'; c.fillRect(-w / 2, -h / 2, w, h); }
    if (big) { c.fillStyle = '#ffffff30'; c.fillRect(-w / 2, -h / 2, w, .05 * sq); c.fillStyle = '#0000001c'; c.fillRect(-w / 2, h / 2 - .06 * sq, w, .06 * sq);
      if (mine) { c.strokeStyle = '#ffffff40'; c.lineWidth = .03; c.beginPath(); for (let q = -3; q < 4; q++) { c.moveTo(q * .13 - .08, -h * .36); c.lineTo(q * .13 + .08, h * .36); } c.stroke(); c.strokeStyle = '#8a5a3a'; c.lineWidth = .018; c.strokeRect(-w / 2 + .01, -h / 2 + .01, w - .02, Math.max(.01, h - .02)); } // colored at home, with a crayon
      c.fillStyle = mine ? '#f5cfb1' : SKIN[(x + y * 3) % 3]; [-1, 1].forEach(q => { c.beginPath(); c.ellipse(q * w * .47, .1, .052, .085, q * .2, 0, 7); c.fill(); }); }
    c.restore();
  }
  // the backs of the neighbors' heads, dark against the screen
  function backs() {
    const D = '#17121f', edge = '#4a3c55', b = (now - beatAt) < .16 ? .5 : 0, blob = (x, y, rx, ry, f = D) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); }, body = (x, y, w) => { c.fillStyle = D; c.beginPath(); c.moveTo(x - w, y + 60); c.quadraticCurveTo(x - w, y + 6, x, y + 5); c.quadraticCurveTo(x + w, y + 6, x + w, y + 60); c.fill(); }, rim = (x, y, a) => { c.strokeStyle = edge; c.lineWidth = .7; c.beginPath(); c.arc(x, y, a, -2.5, -.64); c.stroke(); };
    const one = (x, y, s, f) => { c.save(); c.translate(x, y); c.scale(s, s); f(); c.restore(); };
    one(-14, 62, 1.05, () => { body(0, 6, 15); blob(0, 0, 8, 9); blob(-5, -13, 7, 6); blob(4, -14, 7, 7); blob(0, -17, 6, 5); c.fillStyle = D; c.fillRect(-8.6, -12, 17.2, 7); rim(0, -13, 11); }); // Jin's hat
    one(110, 61, 1, () => { body(0, 6, 14); blob(0, 0, 8.6, 9.4); rim(0, 0, 9); }); one(90, 67, .95, () => { body(0, 6, 12); blob(0, 0, 9, 9.4); blob(0, -10, 4.4, 4); rim(0, 0, 9.4); }); // the Ohs
    one(13, 67, 1, () => { body(0, 7, 15); blob(0, 0, 9.4, 9.2); blob(0, -10.4, 4.6, 4.2); c.strokeStyle = edge; c.lineWidth = 1; c.beginPath(); c.moveTo(-6.5, -10.5); c.lineTo(6.5, -10.5); c.stroke(); rim(0, 0, 9.6); }); // Grandma
    one(70, 67, 1, () => { body(0, 7, 13); [[-7, -2, 5], [7, -2, 5], [-4.6, -8, 5.4], [4.6, -8, 5.4], [0, -10, 5.2]].forEach(a => blob(a[0], a[1], a[2], a[2])); blob(0, 0, 8.6, 8.8); rim(0, -9, 5.4); }); // Leader Ri
    one(31, 72, .9, () => { body(0, 6, 11); blob(0, 0, 8.6, 8.4); blob(-8.6, 1, 2, 2.6); blob(8.6, 1, 2, 2.6); c.strokeStyle = D; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-2, -7); c.lineTo(-3, -11); c.moveTo(2, -7); c.lineTo(4, -10.6); c.stroke(); rim(0, 0, 8.8); }); // Min-ho
    one(50, 73 - b, 1, () => { body(0, 6, 11); blob(0, 0, 9, 8.8); c.strokeStyle = D; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-7.6, 2); c.quadraticCurveTo(-12, 6, -10, 12); c.moveTo(7.6, 2); c.quadraticCurveTo(12, 6, 10, 12); c.stroke(); blob(-10, 11, 1.7, 1.7, '#8f2a27'); blob(10, 11, 1.7, 1.7, '#8f2a27'); rim(0, 0, 9.2);
      const k = clamp((now - at[me]) / TURN, 0, 1), sq = Math.abs(Math.cos(k * Math.PI)); c.save(); c.translate(0, -15.4 - lift * 5); c.strokeStyle = D; c.lineWidth = 3; c.beginPath(); c.moveTo(-10, 22); c.lineTo(-7.4, 3); c.moveTo(10, 22); c.lineTo(7.4, 3); c.stroke(); c.fillStyle = INK[k < .5 ? was[me] : shown[me]]; c.fillRect(-7.4, -5.4 * sq, 14.8, 10.8 * sq); c.fillStyle = '#0000002e'; c.fillRect(-7.4, -5.4 * sq, 14.8, 10.8 * sq); c.strokeStyle = '#8a5a3a'; c.lineWidth = .5; c.strokeRect(-7.4, -5.4 * sq, 14.8, 10.8 * sq); c.restore(); });
  }
  const cat = new Image(); cat.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="400" viewBox="-45 -98 90 100">${Who.nabi()}</svg>`);
  const rr = (x, y, w, h, q, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, q); c.fill(); };
  function room(s, x0, x1, y0, y1) {
    const g = c.createRadialGradient(48, 26, 20, 48, 30, 130); g.addColorStop(0, '#6d7d8f'); g.addColorStop(.45, '#3a4358'); g.addColorStop(1, '#171728'); c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, y1 - y0); c.fillStyle = '#ffffff08'; for (let x = Math.floor(x0 / 9) * 9; x < x1; x += 9) c.fillRect(x, y0, 3, 74 - y0);
    c.fillStyle = '#2b2435'; c.fillRect(x0, 72, x1 - x0, 60); c.fillStyle = '#4d4358'; c.fillRect(x0, 71, x1 - x0, 1.4);
    Leaders.ids.forEach((w, i) => { const x = -43.4 + i * 13.4, y = 8, im = Leaders.img(w); rr(x - .9, y - .9, 13.2, 16.6, .6, '#6b4622'); rr(x - .4, y - .4, 12.2, 15.6, .3, '#b98c36'); if (im.complete && im.naturalWidth) c.drawImage(im, x, y, 11.4, 14.8); }); c.fillStyle = '#17172855'; c.fillRect(-44.9, 6.5, 41, 18);
    // the window: every light in the city is off, except two
    rr(114, 0, 46, 44, .8, '#5c5266'); rr(116, 2, 42, 40, .4, '#141329'); c.save(); c.beginPath(); c.rect(116, 2, 42, 40); c.clip(); c.fillStyle = '#23203f'; [[116, 20, 9], [126, 26, 8], [147, 22, 11]].forEach(a => c.fillRect(a[0], a[1], a[2], 40)); c.beginPath(); c.moveTo(135, 42); c.lineTo(142, 9); c.lineTo(149, 42); c.fill(); const t = c.createRadialGradient(130, 13, 0, 130, 13, 9); t.addColorStop(0, '#ff8a4acc'); t.addColorStop(1, '#ff8a4a00'); c.fillStyle = '#3a3558'; c.fillRect(128.6, 16, 2.8, 30); c.fillStyle = t; c.fillRect(120, 3, 20, 20); c.fillStyle = '#ffb35a'; c.beginPath(); c.moveTo(128, 15); c.quadraticCurveTo(129, 11, 130, 9); c.quadraticCurveTo(133, 13, 132, 15); c.fill(); c.restore(); c.fillStyle = '#5c5266'; c.fillRect(136.2, 2, 1.6, 40);
    rr(4, 61, 88, 24, 1.4, '#3f2b27'); rr(4, 61, 88, 3, 1, '#5d4037'); rr(9, 67, 36, 14, .6, '#35231f'); rr(51, 67, 36, 14, .6, '#35231f'); if (cat.complete && cat.naturalWidth) c.drawImage(cat, 76, -22.6, 18, 20);
    c.shadowColor = '#bcd6ff66'; c.shadowBlur = 30 * r; rr(-4, -4, 104, 64, 3, '#241d26'); c.shadowBlur = 0; rr(-3, -3, 102, 1, .5, '#4b4050'); rr(91, 56.4, 1.6, 1.6, .8, '#d9322e'); c.fillStyle = '#7a6c80'; c.font = '2.4px Jua,sans-serif'; c.textAlign = 'center'; c.fillText('대동강', 48, 58.4);
  }
  function field() {
    c.fillStyle = '#3d8a50'; c.fillRect(0, 40, COLS, 14); c.fillStyle = '#c9574b'; c.fillRect(0, 40, COLS, 1.3); c.fillStyle = '#4a9b5e'; for (let i = 0; i < 6; i++) c.fillRect(i * 16, 41.3, 8, 13); const b = Math.max(0, 1 - (now - beatAt) / .3); // the gymnasts
    for (let row = 0; row < 3; row++) for (let i = 0; i < 25; i++) { const x = 2 + i * 3.84 + (row % 2) * 1.9, y = 45.4 + row * 3.7 - b * (i + row) % 2 * .8; c.fillStyle = ['#f3a6b8', '#fff8ee', '#f7c948'][row]; c.beginPath(); c.moveTo(x - .9, y + 1.7); c.lineTo(x, y - .7); c.lineTo(x + .9, y + 1.7); c.fill(); c.fillStyle = '#2d2028'; c.beginPath(); c.arc(x, y - 1, .55, 0, 7); c.fill(); c.strokeStyle = c.fillStyle = ['#d9322e', '#a45bb8', '#d9322e'][row]; c.lineWidth = .35; c.beginPath(); const a = b * 2.4; c.moveTo(x - 1.5, y - a); c.lineTo(x, y); c.lineTo(x + 1.5, y - a); c.stroke(); }
  }
  function draw(strip) {
    const s = H * r / cam.h, ox = W * r / 2 - cam.x * s, oy = H * r / 2 - cam.y * s, x0 = -ox / s, x1 = x0 + W * r / s, y0 = -oy / s, y1 = y0 + cam.h, inside = x0 >= 0 && x1 <= COLS && y0 >= 0 && y1 <= ROWS;
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#14111d'; c.fillRect(0, 0, cv.width, cv.height); c.setTransform(s, 0, 0, s, ox, oy); if (!inside) { room(s, x0, x1, y0, y1); c.save(); c.beginPath(); c.roundRect(0, 0, COLS, 54, 1.4); c.clip(); c.fillStyle = '#1a1622'; c.fillRect(0, 0, COLS, 54); if (y1 > ROWS) field(); } else { c.save(); c.fillStyle = '#1a1622'; c.fillRect(x0, y0, x1 - x0, cam.h); }
    const xa = Math.max(0, Math.floor(x0)), xb = Math.min(COLS - 1, Math.ceil(x1)), ya = Math.max(0, Math.floor(y0) - 1), yb = Math.min(ROWS - 1, Math.ceil(y1)), cell = s / r;
    if (cell > 14) { for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) { const i = id(x, y); if (i !== me) card(x, y, i, cell); if (i === sleepy) card(...ME, me, cell); } }
    else { // from far away: one small picture, and only the cards that are turning drawn one by one
      const turning = []; for (let i = 0; i < shown.length; i++) { const k = (now - at[i]) / TURN, v = rgb[k >= 1 || shown[i] === was[i] ? shown[i] : was[i]]; px.data.set([v[0], v[1], v[2], 255], i * 4); if (k > 0 && k < 1 && shown[i] !== was[i]) turning.push(i); } fx.putImageData(px, 0, 0); c.imageSmoothingEnabled = false; c.drawImage(flat, 0, 0);
      c.fillStyle = '#1a1622'; for (const i of turning) { const k = (now - at[i]) / TURN, q = Math.abs(Math.cos(k * Math.PI)), x = i % COLS, y = i / COLS | 0; c.fillStyle = '#1a1622'; c.fillRect(x, y, 1.02, 1.02); c.fillStyle = INK[k < .5 ? was[i] : shown[i]]; c.fillRect(x, y + (1 - q) / 2, 1.02, q); }
      if (cell > 4) { c.strokeStyle = '#0000001f'; c.lineWidth = .07; c.beginPath(); for (let x = xa; x <= xb; x++) { c.moveTo(x, 0); c.lineTo(x, ROWS); } for (let y = ya; y <= yb; y++) { c.moveTo(0, y); c.lineTo(COLS, y); } c.stroke(); } if (lean > .5) { c.fillStyle = INK[shown[me]]; c.fillRect(...TIRED, 1, 1); }
    }
    if (patch > 0) { c.save(); c.translate(TIRED[0] + .5, TIRED[1] + .5); const q = 1 + (1 - Math.min(1, patch * 4)) * 2; c.scale(q, q); c.rotate(-.12); c.fillStyle = '#0004'; c.beginPath(); c.arc(.35, .45, 4.3, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 4.3, 0, 7); c.fill(); c.fillStyle = '#ffd34d'; c.beginPath(); c.arc(0, 0, 3.7, 0, 7); c.fill(); c.fillStyle = '#3a2430'; [-1.2, 1.2].forEach(e => { c.beginPath(); c.ellipse(e, -.7, .42, .7, 0, 0, 7); c.fill(); }); c.strokeStyle = '#3a2430'; c.lineWidth = .45; c.lineCap = 'round'; c.beginPath(); c.arc(0, .3, 1.7, .4, 2.74); c.stroke(); c.restore(); }
    if (!inside) { const g = c.createLinearGradient(0, 0, 60, 54); g.addColorStop(0, '#ffffff1c'); g.addColorStop(.35, '#ffffff05'); g.addColorStop(1, '#ffffff00'); c.fillStyle = g; c.fillRect(0, 0, COLS, 54); if (cam.h > 45) { rr(3, 2.6, 19, 5.6, 1.2, '#d9322e'); c.fillStyle = '#fff'; c.font = '3.4px Jua,sans-serif'; c.textAlign = 'center'; c.fillText('LIVE 2025', 12.5, 6.6); } } c.restore(); if (!inside && y1 > 50) backs();
    if (pal && cell <= 30 && !patch) { // where you are
      const X = (ME[0] + .5) * s + ox, Y = ME[1] * s + oy, u = kit.u() * r, bob = Math.max(0, 1 - (now - beatAt) / .25) * 4 * u; c.setTransform(1, 0, 0, 1, X, Y - 3 * u - bob); c.fillStyle = '#fff8f4'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-7 * u, -11 * u); c.lineTo(7 * u, -11 * u); c.fill(); c.beginPath(); c.roundRect(-23 * u, -30 * u, 46 * u, 21 * u, 9 * u); c.fill(); c.fillStyle = '#d9322e'; c.font = `${15 * u}px Jua,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('You', 0, -19 * u); c.textBaseline = 'alphabetic'; }
    if (strip) ribbon(strip);
  }
  // The strip of beats along the bottom: the band plays its half, then the same shape comes again for the cards.
  function ribbon({ pair, t }) {
    const u = kit.u() * r, w = Math.min(640 * u, W * r * .95), h = 50 * u, x = (W * r - w) / 2, y = H * r - h - 12 * u, bt = (t - pair.t) / BEAT, side = bt >= 4 ? 1 : 0, half = w / 2; c.setTransform(1, 0, 0, 1, x, y);
    c.fillStyle = '#3a243044'; c.beginPath(); c.roundRect(0, 4 * u, w, h, h / 2); c.fill(); c.fillStyle = '#fff8f4'; c.beginPath(); c.roundRect(0, 0, w, h, h / 2); c.fill(); c.save(); c.beginPath(); c.roundRect(0, 0, w, h, h / 2); c.clip(); c.fillStyle = side ? '#ffd34d' : '#f6d9d2'; c.fillRect(side * half, 0, half, h); c.restore();
    c.fillStyle = '#d9322e'; c.font = `${13 * u}px Jua,sans-serif`; c.textAlign = 'left'; c.textBaseline = 'middle'; const pad = 74 * u, len = half - pad - 34 * u; ['Band', 'You'].forEach((q, i) => { const X0 = i * half; c.globalAlpha = i === side ? 1 : .55; c.fillStyle = '#d9322e'; c.font = `${17 * u}px Jua,sans-serif`; c.fillText(q, X0 + 20 * u, h / 2 + u);
      c.fillStyle = '#3a243030'; for (let b = 0; b < 4; b++) c.fillRect(X0 + pad + b / 4 * len * 4 / 3.5 - u, h * .34, 2 * u, h * .32);
      pair.cells.forEach((n, j) => { const X = X0 + pad + n.b / 3.5 * len, state = i ? pair.got && pair.got[j] : bt > n.b ? 1 : 0; if (n.e !== null) { c.fillStyle = state === 1 ? '#d9322e' : '#caa79f'; c.beginPath(); c.roundRect(X - 5 * u, h / 2 - 5 * u, (n.e - n.b) / 3.5 * len + 5 * u, 10 * u, 5 * u); c.fill(); } const pop = i === 0 && Math.abs(bt - n.b) < .25 ? 1.3 : 1; c.beginPath(); c.arc(X, h / 2, 9.5 * u * pop, 0, 7); c.fillStyle = state === 1 ? '#d9322e' : state === 2 ? '#8b7f86' : '#fff8f4'; c.fill(); c.lineWidth = 3 * u; c.strokeStyle = state === 2 ? '#8b7f86' : '#d9322e'; c.stroke(); }); });
    c.globalAlpha = 1; const q = bt - side * 4; if (q > -.4 && q < 4) { const X = side * half + pad + Math.min(q, 3.9) / 3.5 * len; c.fillStyle = '#3a2430'; c.beginPath(); c.moveTo(X, h * .2); c.lineTo(X - 6 * u, 0); c.lineTo(X + 6 * u, 0); c.fill(); c.fillRect(X - u, 0, 2 * u, h); } c.textBaseline = 'alphabetic';
  }
  function step(dt) { now += dt; const k = 1 - Math.exp(-dt * speed); cam.h *= Math.pow(aim.h / cam.h, k); cam.x += (aim.x - cam.x) * k; cam.y += (aim.y - cam.y) * k; lift += (liftTo - lift) * (1 - Math.exp(-dt * 22)); mood = Math.max(0, mood - dt * .7); }
  // The three distances: the room, the screen, and the seats round row 21, seat 17.
  const wide = n => Math.max(n, n * 1.9 / (W / H)), toRoom = () => aim = { x: 48, y: 25, h: wide(100) }, toScreen = () => { const h = Math.max(76, 108 / (W / H)); aim = { x: 48, y: h * .5 - 13, h }; };
  const toSeat = h => { const m = clamp(h, 3.9, 60), k = clamp((m - 24) / 20, 0, 1); aim = { x: mix(ME[0] + .5, 48, k), y: mix(ME[1] + .5 + m * .07, m * .35, k), h: m }; };

  // ---- turning the card ----
  let press = 0, held = 0; const downOn = e => { if (e.button) return; press = 1; held = 1; }, letGo = () => held = 0; stage.addEventListener('pointerdown', downOn); addEventListener('pointerup', letGo); addEventListener('pointercancel', letGo);
  const state = { together: 0, turns: 0, run: 0, lag: .02 }; let keyWas = false;
  // Plays one piece of music through. on(t) hears the time and may stop it early by returning true.
  async function perform(name, s, { from = 0, to = s.len, camera, on }) {
    let i = 0, m = 0, hold = null; const T = s.turns, frame = t => reel[t.ch][t.k]; s.pairs.forEach(q => q.got = []); T.forEach(t => { t.done = 0; t.all = 0; t.tir = 0; });
    const good = (t, d) => { t.done = 1; t.pair.got[t.i] = 1; state.together++; state.run++; state.lag = clamp(state.lag + (d - state.lag) * .12, -.05, .14); snap(1); set(me, frame(t)[me], now); if (t.end) { hold = t; liftTo = 1; } }, bad = t => { if (t) { t.done = 2; t.pair.got[t.i] = 2; } state.run = Math.floor(state.run * .25); mood = 1; };
    let first = true, lastT = -9; await kit.frames(dt => {
      let t = time(name); if (t < lastT - 1 && !first) return true; if (first && t > .5 && t > s.len - 1) t = -1; if (t >= -.6) first = false; lastT = t; step(dt); const padNow = kit.pad.a, hit = press || padNow && !keyWas, hand = held || padNow; keyWas = padNow; press = 0;
      while (i < T.length && T[i].t <= t) { const q = T[i++]; all(frame(q), now); state.turns++; }
      for (const q of T) { if (!q.done && t - state.lag > q.t + .19) { bad(q); } if (!q.tir && t > q.t + tired * .42) { q.tir = 1; if (!(q === T.at(-1) && name === 'mass-games')) set(sleepy, frame(q)[sleepy], now); else tiredLift = 0; } }
      if (hit) { const q = T.find(q => !q.done && Math.abs(t - state.lag - q.t) < .19); if (q) good(q, t - q.t); else if (T.some(q => q.t > t && q.t - t < 1.2)) { snap(0); mood = 1; state.run = Math.floor(state.run * .4); const cur = T.filter(q => q.t <= t).at(-1), nx = T.find(q => q.t > t); set(me, (nx ? frame(nx) : cur ? frame(cur) : reel[0][0])[me], now); } }
      if (hold && (!hand || t > hold.end + .25)) { if (t < hold.end - .3) { hold.pair.got[hold.i] = 2; state.together--; state.run = Math.floor(state.run * .4); mood = 1; } liftTo = 0; hold = null; }
      const pair = s.pairs.find(q => t >= q.t - .02 && t < q.t + 2 * BAR), mark = s.marks.filter(q => q.t <= t).at(-1); camera(t, mark, pair, T); if (kit.bag.watch) kit.bag.watch({ name, t, T, state, cam }); draw(pair && { pair, t }); return on && on(t) || t >= to;
    });
    liftTo = 0;
  }
  const still = (secs, f) => { let t = 0; return kit.frames(dt => { step(dt || .016); t += dt; if (f) f(t, dt); draw(); return t >= secs; }); };
  // While somebody speaks, the picture goes on moving behind them.
  const said = async job => { let on = true; const loop = () => { if (!on || !cv.isConnected) return; step(.016); draw(); requestAnimationFrame(loop); }; loop(); try { return await job(); } finally { on = false; } };

  // ---- the evening ----
  pal = false; toRoom(); cam = { ...aim }; kit.head('The mass games'); await still(1.6);
  await said(async () => { await kit.say('spk', 'Good evening! Building 14 has been granted two hours of electricity, for watching unity.', 'We now go live to last year.'); toScreen(); await kit.say('ri', 'Every dot in that picture is a schoolchild with a book of colored cards.', 'Bora will turn along from here. In her heart she has row 21, seat 17.'); await kit.say('gran', 'Sit close, everybody. Closer. It\'s for the view.'); });
  speed = 1.7; toSeat(4.6); kit.head('Row 21, seat 17'); await still(2.4);
  await said(() => kit.say('ri', 'The band says it. The cards answer it, in exactly the same time.', 'Listen to the band. Then turn your card.'));
  const how = kit.pad.keys ? 'Enter' : kit.pad.on ? kit.pad.A : 'Click, or tap anywhere'; pal = true;
  // Practice goes round until it has been answered once all through, or three times anyway.
  kit.head(`Turn: ${how}`); for (let go = 0; go < 3; go++) { state.together = 0; play('mass-drill'); if (go) kit.head(go === 1 ? 'Again, more together' : `Turn: ${how}`); await perform('mass-drill', drill, { to: drill.len - .12, camera: () => toSeat(4.6) }); if (state.together >= 4) break; }
  Object.assign(state, { together: 0, turns: 0, run: 0 }); for (let i = 0; i < shown.length; i++) set(i, reel[0][0][i], now + .02 * (i % COLS) / 4); play('mass-hush'); kit.head('Adequate!'); Snd.fx('ok'); speed = 2.2; toScreen(); pal = false; await still(1.6); await said(() => kit.say('ri', 'Good. The better you do it, the less anybody will notice you.')); pal = true;

  // What the room says while the picture is whole. The band plays on underneath.
  const TALK = [['The sun is Kim Il Sung, the Great Leader. It comes up on the beat.', 'Grandma: Look at their little arms.'], ['The rice is 24 rows high, and fully harvested by applause.', 'Min-ho: When do they eat?'], ['The rocket has gone up every evening, and has never come down.', 'Mr. Oh: Our niece was in row 12. She slept until spring.'], ['Kimilsungia, for the Great Leader. Kimjongilia, for the Dear Leader.', `Jin: ${song.turns.filter(q => q.ch < 4).length} turns so far. I counted.`]];
  let shownMark = null, line = ''; const cap = q => { if (q !== line) kit.cap(line = q); };
  play('mass-games'); await perform('mass-games', song, { to: song.turns.at(-1).t + 1.1, camera: (t, mark, pair) => {
    if (!mark) { toSeat(5); speed = 1.6; return; } const ch = SCORE[mark.ch];
    if (mark !== shownMark) { shownMark = mark; if (!mark.rest) { kit.head(ch.name); cap(''); const first = reel[mark.ch][0]; if (mark.ch) { for (let i = 0; i < shown.length; i++) if (shown[i] !== first[i]) set(i, first[i], now + (i % COLS) * .004); } } tired = [0, 0, .3, .55, .85][mark.ch]; }
    if (mark.rest) { speed = 2.4; toScreen(); cap(TALK[mark.ch][t - mark.t < 1.6 * BAR ? 0 : 1]); }
    else { const best = ch.far, k = clamp(state.run / 9, 0, 1), end = pair && pair.last && t > pair.t + BAR * .8; speed = mood > .6 ? 5 : 1.1; if (end) toScreen(); else toSeat(mix(ch.low, best, ease(k))); }
  } });

  // ---- one card ----
  // The last turn was the smile. Seat 18 did not turn.
  set(me, LAST[me], now); play('mass-hush'); kit.head(''); cap(''); pal = false; tired = 1; speed = .5; for (let i = 0; i < LAST.length; i++) if (i !== sleepy && i !== me && shown[i] !== LAST[i]) set(i, LAST[i], now); set(sleepy, wrongInk, now - 9); speed = .42; aim = { x: TIRED[0] + .5, y: TIRED[1] + 1, h: 20 }; await still(4.2);
  crowd.classList.add('on'); await kit.wait(2.6); await kit.say('min', 'That one\'s tired.'); await kit.wait(1.7); const a = await kit.ask('ri', 'Who said that?', ['The television.', 'I did. I was talking to my card.', 'Min-ho. Only about the card.']), told = ['tv', 'me', 'min'][a];
  await kit.say('ri', ...[['The television doesn\'t speak out of turn.', 'It must have been the wind, then. In the television.'], ['Cards are for turning, Bora. I\'ll write down that you were talking to it.'], ['Only about the card. I see.', 'I\'ll only write down what was only said.']][a]);
  if (told === 'min') await kit.say('gran', 'He\'s a child. It\'s late.');
  // Seat 18, close to. Bora may lean her own card across. Nobody asks her to.
  crowd.classList.remove('on'); speed = 1.5; aim = { x: ME[0] + 1, y: ME[1] + .75, h: 3.6 }; stage.classList.add('lean'); let push = 0, leanOn = 0, waited = 0, wanted = false; await still(2.2); kit.cap('Row 21, seat 18.'); kit.moves([['lean', '▶', 'Lean over']], (_, v) => push = v);
  await kit.frames(dt => { step(dt); waited += dt; const want = push || kit.pad.x > .4 || kit.pad.a; leanOn = clamp(leanOn + dt * (want ? .75 : -.3) + (want && !wanted ? .2 : 0), 0, 1); wanted = want; lean += (ease(leanOn) - lean) * Math.min(1, dt * 9); if (want) waited = Math.min(waited, 9); draw(); return leanOn >= 1 || waited > 11; });
  const leaned = leanOn >= 1; lean = leaned ? 1 : 0; kit.moves([], () => 0); kit.cap(''); if (leaned) { Snd.fx('pop'); tired = .7; await still(2.2); } stage.classList.remove('lean'); speed = 1.6; toScreen(); await still(2.2);
  if (!leaned) { Snd.fx('peel'); await still(.5, (_, dt) => patch += dt); patch = 1; await still(.8); }
  play(before); kit.head('Perfect unity'); await said(() => kit.say('spk', ...(leaned ? ['There! A perfect smile, exactly as it was last year.'] : ['There! A technical smile has been added to the smile.']), 'The electricity has now finished enjoying itself. Good night!'));
  const n = state.turns - state.together; kit.cap(`${state.together} of ${state.turns} turns were everybody's. ${n ? `${n} ${n === 1 ? 'was' : 'were'} yours, and ${n === 1 ? 'has' : 'have'} been noted.` : 'None were yours. Well done!'}`); stage.classList.add('lean'); await said(() => kit.button('Good night'));
  removeEventListener('resize', fit); removeEventListener('pointerup', letGo); removeEventListener('pointercancel', letGo); if (Snd.mus) Snd.mus.gain.setTargetAtTime(loudness, Snd.ctx.currentTime, .2);
  return { turns: state.turns, together: state.together, wrongCard: true, said: told, leaned };

  // The room as the television sees it: everybody has seen the tooth, and everybody is still smiling.
  function faces() {
    const row = [['oh', 345, 545, 1.5], ['jin', -355, 540, 1.45], ['ri', 80, 566, 1.45], ['mrs', 215, 556, 1.55], ['gran', -215, 584, 1.55], ['min', -72, 590, 1.6]];
    return `<svg class="faces" viewBox="-500 0 1000 562" preserveAspectRatio="xMidYMax slice" aria-label="The neighbors, lit by the television"><defs><radialGradient id="mgl" cx=".5" cy="1.05" r="1"><stop stop-color="#fff1e6" stop-opacity=".5"/><stop offset=".55" stop-color="#c8463f" stop-opacity=".2"/><stop offset="1" stop-color="#0b0918" stop-opacity=".78"/></radialGradient></defs>${R(-1500, -900, 3000, 2000, '#2a2840') + [...Array(34)].map((_, i) => R(-1200 + i * 70, -900, 22, 1300, '#fff', 0, 'opacity=".03"')).join('') + R(-1500, 400, 3000, 700, '#3b3040')}${row.map(a => G(a[1], a[2], `<g transform="scale(${a[3]})">${Who[a[0]](0)}</g>`)).join('')}<g class="glow"><rect x="-1500" y="-900" width="3000" height="2000" fill="url(#mgl)"/></g></svg>`;
  }
  // Min-ho, Jin and the Ohs, as act two drew them. Left out as soon as the kit has them.
  function CAST() { const face = (y, r, m) => E(-r * .38, y, 3, 4, '#33222b') + E(r * .38, y, 3, 4, '#33222b') + E(-r * .6, y + r * .38, 5.5, 3.5, '#e58f86', 'opacity=".7"') + E(r * .6, y + r * .38, 5.5, 3.5, '#e58f86', 'opacity=".7"') + L(m ? `M-6 ${y + r * .45}h12` : `M-7 ${y + r * .38}q7 7 14 0`, '#7d3b3b', 2.6); return {
  // Min-ho, Bora's age: grown out of his blue jacket, hair cut at home, missing one tooth, kite string round his wrist.
  min: (m) => E(0, 0, 36, 7, '#0002') + R(-16, -40, 12, 36, '#6b6258', 4) + R(4, -40, 12, 36, '#5d554c', 4) + R(-13, -14, 7, 7, '#f0c4a4') + R(7, -14, 7, 7, '#f0c4a4') + R(-20, -9, 17, 10, '#4a3a2e', 5) + R(3, -9, 17, 10, '#4a3a2e', 5)
    + P('M-25-90q25-14 50 0l3 52q-28 8-56 0z', '#4a7fb0') + P('M6-96q12 2 19 6l3 52q-9 3-18 4z', '#3c6a96') + L('M0-94v54', '#2f5679', 2.5) + R(-20, -62, 14, 13, '#e0b04a', 2) + L('M-20-62l14 13', '#a87a2a', 1.6, 'stroke-dasharray="2 3"')
    + L('M-24-86q-13 14-8 28', '#4a7fb0', 12) + L('M24-86q13 14 8 28', '#3c6a96', 12) + L('M-32-57v8M32-57v8', '#f0c4a4', 9) + C(-32, -46, 6, '#f0c4a4') + C(32, -46, 6, '#f0c4a4') + L('M26-54h12M26-51h12', '#fbf6ec', 2) + L('M37-50q8 10 2 22', '#fbf6ec', 1.8)
    + P('M-13-97l13 11 13-11z', '#f3ece2') + C(-27, -114, 6, '#f0c9a8') + C(27, -114, 6, '#f0c9a8') + E(0, -116, 27, 26, '#f5cfb1') + P('M-29-118q-2-28 29-29 31 1 29 29l-7-9-8 5-8-7-9 7-8-6-9 6z', '#33262a') + L('M-6-146q-2-9 6-12M4-146q4-6 10-5', '#33262a', 4)
    + face(-111, 26, m) + (m ? '' : R(1.5, -101, 4, 4, '#7d3b3b', 1)),
  // Comrade Jin, the baker: broad, floury, tall white hat, sleeves rolled, always counting under the breath.
  jin: (m) => E(0, 0, 58, 9, '#0002') + R(-26, -36, 20, 34, '#5b5560', 5) + R(6, -36, 20, 34, '#4e4853', 5) + R(-31, -10, 26, 11, '#2b2a2e', 5) + R(5, -10, 26, 11, '#2b2a2e', 5)
    + P('M-44-46q-8-80 44-86 52 6 44 86-44 12-88 0z', '#c98a52') + P('M12-131q36 8 32 85-14 4-28 6z', '#b37743') + P('M-29-112h58l7 82q-36 10-72 0z', '#fdf8ee') + L('M-29-112l-6-14M29-112l6-14', '#fdf8ee', 6) + R(-15, -72, 30, 20, '#eee5d5', 3)
    + L('M-40-114q-20 18-13 40', '#c98a52', 21) + L('M40-114q20 18 13 40', '#b37743', 21) + L('M-52-72q4 14 18 16M52-72q-4 14-18 16', '#e5b48f', 14) + C(-31, -56, 9, '#e5b48f') + C(31, -56, 9, '#e5b48f') + C(-45, -66, 4, '#fff', 'opacity=".8"') + C(47, -64, 3, '#fff', 'opacity=".8"')
    + E(0, -154, 33, 30, '#eabb96') + P('M-34-160q-3 14 2 22l5-20zM34-160q3 14-2 22l-5-20z', '#6b5a56') + P('M-32-170q-18-34 8-40 8-16 24-10 18-8 26 10 24 8 6 40z', '#fffdf7') + P('M8-219q14 0 18 9 24 8 6 40H18q8-24-10-49z', '#ece4d6') + R(-34, -178, 68, 15, '#f7f0e2', 4)
    + L('M-19-162q6-5 11-2M19-162q-6-5-11-2', '#6b5a56', 3) + face(-150, 31, m) + C(-21, -133, 3.4, '#fff', 'opacity=".9"') + C(17, -164, 2.6, '#fff'),
  // The Oh family, who have always lived in 301.
  oh: (m) => E(0, 0, 42, 8, '#0002') + R(-17, -44, 13, 40, '#5a5f6e', 4) + R(4, -44, 13, 40, '#4e5361', 4) + R(-22, -9, 19, 10, '#2b2a2e', 5) + R(3, -9, 19, 10, '#2b2a2e', 5) + P('M-32-128q32-12 64 0l6 86q-38 9-76 0z', '#c9a24a') + P('M6-133q16 1 26 5l6 86q-16 4-30 5z', '#b08a38')
    + P('M-13-133l13 34 13-34z', '#f3ece2') + P('M-4-124h8l3 20-7 6-7-6z', '#a2566a') + L('M-32-120q-18 26-6 50', '#c9a24a', 15) + L('M32-120q18 26 6 50', '#b08a38', 15) + C(-38, -66, 8, '#efc5a2') + C(38, -66, 8, '#efc5a2')
    + E(0, -160, 27, 29, '#f1c7a6') + P('M-29-160q-2-34 30-34 30 0 28 34-6-16-14-19-20 8-36 4-6 4-8 15z', '#2f2529') + face(-155, 27, m) + L('M-20-158a9 9 0 1 0 18 0 9 9 0 1 0-18 0M2-158a9 9 0 1 0 18 0 9 9 0 1 0-18 0M-2-158h4', '#5b4a3c', 2),
  mrs: (m) => E(0, 0, 50, 8, '#0002') + P('M-24-84h48l22 80q-46 10-92 0z', '#d8738a') + P('M8-84h16l22 80q-16 4-32 5z', '#c25d76') + P('M-27-126q27-11 54 0l-2 46q-25 7-50 0z', '#f6e3c3') + P('M-6-128l6 14 6-14 5 30-11 22-9-24z', '#d8738a') + L('M-27-118q-18 22 2 40M27-118q18 22-2 40', '#f6e3c3', 15)
    + P('M-22-96q22-18 44 0l-2 30q-20 12-40 0z', '#fffaf0') + E(8, -92, 14, 13, '#f5cfb1') + P('M-6-94q2-14 15-13 12 2 13 13-14-6-28 0z', '#3a2a2c') + E(4, -90, 1.6, 2.2, '#33222b') + E(12, -90, 1.6, 2.2, '#33222b') + C(-22, -76, 7, '#efc5a2') + C(24, -76, 7, '#efc5a2')
    + C(0, -178, 13, '#3a2a2c') + E(0, -152, 30, 31, '#3a2a2c') + E(0, -146, 25, 26, '#f3cbab') + P('M-27-150q3-22 27-24 24 2 27 24-14-14-27-14t-27 14z', '#3a2a2c') + face(-143, 25, m)
  }; }
};
