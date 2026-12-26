export default [
  ['js/tasks3.js', `Math.max(0, th - .3) * 118 * gust`, `Math.max(0, th - .3) * 155 * gust`],
  // The kite: drawn as sharply as the window allows, and flown by the real Bora and the real Min-ho.
  ['js/tasks3.js', `openOv(\`<div class="pic"><canvas width="\${W}" height="\${H}"></canvas></div><p class="cap">“Hold it, and it climbs.`, `const fine = Math.min(3, Math.max(1, innerHeight * (window.devicePixelRatio || 1) / H)), kid = async svg => { const m = new Image(); await new Promise(r => { m.onload = m.onerror = r; m.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-70 -170 140 180" width="420" height="540">' + svg + '</svg>'); }); return m; }, kids = [await kid(hero()), await kid(Who.min())];
  openOv(\`<div class="pic"><canvas width="\${W * fine | 0}" height="\${H * fine | 0}"></canvas></div><p class="cap">“Hold it, and it climbs.`],
  ['js/tasks3.js', `    const h = cam + 200, low = [166, 178, 186]`, `    x.setTransform(fine, 0, 0, fine, 0, 0); const h = cam + 200, low = [166, 178, 186]`],
  ['js/tasks3.js', /\[\[110, '#35507e', '#2d2028'\][^\n]*/, `kids.forEach((m, i) => { if (m.width) x.drawImage(m, 62 + i * 70, gy - 104, 91, 117); });`],
  ['js/tasks3.js', `It sends one persimmon to a Special Guest.`, `It sends one persimmon to the Marshal.`],
  // Bora still has Pak's letter from act one.
  ['js/game3.js', `  thread: ['A loose thread'`, `  letter: ['A letter', () => 'It came back marked "no such sender". It is having a rest from being sent.'],\n  thread: ['A loose thread'`],
  // If Bora told Min-ho Pak's name in act two, they both use it. S.knows is set by js/shell.js.
  ['js/game3.js', `['The man on the bench. The one who gave you the string.',`, `[S.knows ? 'Uncle Pak. He gave you the string.' : 'The man on the bench. The one who gave you the string.',`],
  ['js/tasks3.js', `'“The string\\'s from the man on the bench. He said it was only good for one thing.”'`, `S.knows ? '“The string\\'s from Uncle Pak. He said it was only good for one thing.”' : '“The string\\'s from the man on the bench. He said it was only good for one thing.”'`],
  // Ri has been at it for twenty-six years in act five.
  ['js/game3.js', `for nineteen years`, `for twenty-six years`],
  // Rooms, tasks and story for the whole window are in rooms/act3-*.js. These let the act's engine draw them.
  ['js/game3.js', 'const fresh = () => ({', 'let fresh = () => ({'],
  ['js/game3.js', `has = i => S.inv.includes(i), give = i =>`, `has = i => S.inv.includes(i); let give = i =>`],
  ['js/game3.js', `S.inv.push(i); }, lose = i =>`, `S.inv.push(i); }; const lose = i =>`],
  ['js/game3.js', `<svg viewBox="0 0 1000 600" role="group"`, `<svg \${canvasOf()} role="group"`],
  ['js/game3.js', `transform:translate(\${S.bx}px,\${sc.y}px)" pointer-events="none"><g class="bob">\${Who.bora()}`, `transform:translate(\${boraX()}px,\${boraY()}px)" pointer-events="none">\${gotArt()}<g class="bob">\${hero()}`],
  ['js/game3.js', `goal().map(k => mark(...m[k]))`, `goal().filter(k => m[k]).map(k => mark(...m[k]))`],
  ['js/game3.js', `const sc = SC[S.scene], b = $('#bora'); S.bx = S.scene === 'hill' && S.f.flown ? 600 : sc.spot[id] ?? S.bx; if (S.night && id === 'min') S.bx = 340;`, `const b = $('#bora'), from = S.bx, at = Game.standAt(id); if (at) S.bx = at;`],
  ['js/game3.js', "b.style.transform = `translate(${S.bx}px,${sc.y}px)`; b.classList.add('walk'); follow(); await wait(Y_WALK); if (my !== run) return; b.classList.remove('walk');", "b.style.transform = `translate(${boraX()}px,${boraY()}px)`; b.classList.add('walk'); follow(); await stroll(b, from); if (my !== run) return; render(1);"],
  ['js/game3.js', "S.bx = 292; $('#bora').style.transform = 'translate(292px,574px)';", "S.bx = share(545); render(1);"],
  ['js/tasks3.js', `const my = run, W = 800, H = 440;`, `const my = run, H = 440, W = Math.max(800, Math.round(H * innerWidth / innerHeight));`],
  ['js/tasks3.js', `x.fillRect(560, gy - 70, 300, 80);`, `x.fillRect(560, gy - 70, W, 80);`],
  ['js/tasks3.js', `x.fillRect(530, gy - 62, 290, 74);`, `x.fillRect(530, gy - 62, W, 74);`],
  ['js/tasks3.js', `x.fillRect(522, gy - 70, 298, 12);`, `x.fillRect(522, gy - 70, W, 12);`],
  ['js/tasks3.js', `x.quadraticCurveTo(300, gy - 26, 820, gy + 2); x.lineTo(820, gy + 400);`, `x.quadraticCurveTo(300, gy - 26, W + 20, gy + 2); x.lineTo(W + 20, gy + 400);`],
  ['js/tasks3.js', `for (let i = 0; i < 30; i++) { const bh`, `for (let i = 0; i < W / 28 + 1; i++) { const bh`],
  ['js/tasks3.js', `for (let i = -1; i < 12; i++) { const ex`, `for (let i = -1; i < W / 82 + 2; i++) { const ex`],
  ['js/tasks3.js', `(cx + t * (8 + i % 5 * 3)) % 1000 - 100`, `(cx + t * (8 + i % 5 * 3)) % (W + 200) - 100`],
  ['js/game3.js', `note('What a lovely tidy hill! Everyone is hap')`, `note('What a lovely tidy hill! The Marsh')`],
  ['js/game3.js', `Today you moved four thousand stones. There is electricity for this.`, `Today you moved four thousand stones, and the American imperialists moved none. There is electricity for this.`],
  ['js/tasks3.js', "if (th < .34) { th = .34; if (!down) cap('“It\\'s dropping! Hold it!”'); }", "if (th < .34) { th = .34; if (!down && !low) { low = 1; cap('“It\\'s dropping! Hold it!”'); } } if (low && th > 1) { low = 0; cap('“That\\'s it. Now let it go a bit.”'); }"],
  ['js/tasks3.js', "tight = 0, full = 0; const MAX = 3000;", "tight = 0, full = 0, low = 0; const MAX = 3000;"],
  // Bora stands beside Min-ho, not in front of him
  ['js/game3.js', `{ scene: 'hill', bx: 400 }`, `{ scene: 'hill', bx: 363 }`],
  ['js/game3.js', `{ scene: 'class', night: true, bx: 625 }`, `{ scene: 'class', night: true, bx: 726 }`],
];
