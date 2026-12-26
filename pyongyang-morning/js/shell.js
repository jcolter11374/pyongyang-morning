// Pyongyang Morning, all six acts: the title screen, the act list, the one save, and what is carried from act to act.
// The acts are in act1.js to act6.js. Each is a function, so nothing in one act can touch another. One act is running at a time.
const Game = { acts: {} };
(() => {
  const ACTS = [null,
    { name: 'A Perfect Day', ko: '완벽한 하루', when: 'Sunday, October 4, and Monday', word: 'one', go: 'Begin happily', about: 'Dust, brew, weigh, applaud and smile through one perfect day with the neighbors of Building 14.' },
    { name: 'The Marshal Is Coming', ko: '원수님께서 오신다', when: 'Tuesday', word: 'two', go: 'Begin very happily', about: 'Practice, scrub, bake and direct the traffic! Marshal Kim Jong Un is coming to Building 14, and he has never been late.' },
    { name: 'Kings of the Country', ko: '나라의 왕', when: 'Wednesday', word: 'three', go: 'Volunteer', about: 'Act out three perfect childhoods, polish the Juche Tower and share a fault. You have already volunteered.' },
    { name: 'The House on the Hill', ko: '언덕 위의 집', when: 'Thursday', word: 'four', go: 'Climb happily', about: 'Taste, float, tuck in and light one beautiful house for the Marshal, who is expected at any moment.' },
    { name: 'The Rehearsal', ko: '총연습', when: 'Friday and Saturday', word: 'five', go: 'Begin spontaneously', about: 'Fold lanterns, water the General’s flower and be one square of a very large picture. Everybody is practicing being surprised.' },
    { name: 'Lantern Night', ko: '등불의 밤', when: 'Saturday night, October 10', word: 'six', go: 'Go up to the roof', about: 'Weep on time, light an empty hotel and be filmed having the happiest night of your life.' }];
  const $ = q => document.querySelector(q), cover = $('#cover');

  // ---- one save ----
  // act: the act to continue. acts: the state of each unfinished act, as that act wrote it. ends: what an act had come to when it finished. kite: the drawing from act three.
  const KEY = 'pyongyang-morning', blank = () => ({ act: 0, acts: {}, ends: {}, kite: '', music: true });
  let save = blank();
  try { const old = JSON.parse(localStorage.getItem(KEY)); if (old && old.acts && old.ends) save = Object.assign(save, old); } catch (e) {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };
  const midway = n => { const s = save.acts[n]; return s && s.next !== 'done' ? s : null; };

  // ---- one act at a time ----
  // Sounds that only act one's own sound.js had, for people and set pieces who turn up in the others.
  const VOICES = { okc: [262, 247, 277], cha: [196, 220, 185, 196], baek: [392, 370, 415], pak: [165, 147, 175], kang: [349, 392, 349, 440], gen: [131, 123, 131] };
  function voices(Snd, n) {
    Snd.clap ||= function (v) {
      if (!this.ctx) return; const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime;
      s.buffer = this.buf; f.type = 'bandpass'; f.frequency.value = 900 + Math.random() * 900; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .09);
      s.connect(f); f.connect(g); g.connect(this.out); s.start(t, Math.random()); s.stop(t + .1);
    };
    if (n < 2) return; const own = Snd.fx; Snd.fx = function (k) { if (!VOICES[k]) return own.call(this, k); if (this.ctx) VOICES[k].forEach((f, i) => this.note(f, this.now(i * .1), .12, .09)); };
  }
  let now = null;
  const real = { setTimeout: window.setTimeout.bind(window), setInterval: window.setInterval.bind(window), clearInterval: window.clearInterval.bind(window) };
  function leave() {
    Game.redraw = Game.standAt = null; if (!now) return; const a = now; now = null; a.live = false; a.root.remove(); a.loops.forEach(real.clearInterval); a.listeners.forEach(l => window.removeEventListener(...l));
    document.querySelectorAll('link[data-act]').forEach(l => l.media = 'not all'); document.body.className = ''; delete document.body.dataset.time;
    const s = a.game.Snd; if (s && s.ctx) { s.out.gain.setTargetAtTime(0, s.ctx.currentTime, .1); real.setTimeout(() => s.ctx.close(), 600); }
  }
  // What an act sees instead of the page. Once the act has been left, its timers, listeners and queries all come to nothing.
  function enter(n) {
    leave(); const root = document.createElement('div'); root.id = 'game'; root.append($('#skeleton').content.cloneNode(true)); root.dataset.act = n; document.body.prepend(root); document.querySelector(`link[data-act="${n}"]`).media = 'all';
    const a = { n, root, live: true, loops: [], listeners: [] }, spare = document.createElement('div'), ifLive = f => (...x) => { if (a.live) f(...x); };
    const env = {
      document: { querySelector: q => root.querySelector(q), querySelectorAll: q => root.querySelectorAll(q), createElement: t => document.createElement(t), get body() { return a.live ? document.body : spare; } },
      setTimeout: (f, ms) => real.setTimeout(ifLive(f), ms), requestAnimationFrame: f => window.requestAnimationFrame(ifLive(f)),
      setInterval: (f, ms) => { const id = real.setInterval(ifLive(f), ms); a.loops.push(id); return id; },
      addEventListener: (...l) => { if (a.live) { a.listeners.push(l); window.addEventListener(...l); } }, removeEventListener: (...l) => window.removeEventListener(...l),
      localStorage: {
        getItem: k => k.endsWith('-kite') ? save.kite || null : JSON.stringify(save.acts[n] || (save.ends[n] && n < 6 ? { next: 'end', f: {} } : null)),
        setItem: (k, v) => { if (!a.live || a.done) return; if (k.endsWith('-kite')) save.kite = v; else { save.acts[n] = JSON.parse(v); save.act = n; } keep(); },
        removeItem: k => { if (k.endsWith('-kite')) save.kite = ''; keep(); }
      },
      title: () => title(), ended: s => a.live && ended(n, s)
    };
    a.game = Game.acts[n](env); voices(a.game.Snd, n); a.game.Snd.on = save.music; now = a;
    const b = root.querySelector('#snd'), show = () => { b.textContent = save.music ? 'Music on' : 'Music off'; b.setAttribute('aria-pressed', save.music); }; show();
    b.addEventListener('click', () => real.setTimeout(() => { if (a.live) { save.music = a.game.Snd.on; keep(); } }, 0));
    return a;
  }

  // ---- what is carried from act to act ----
  function carry(n, s) {
    const e = save.ends, warmFrom = { 3: 1, 5: 3, 6: 5 }[n];
    if (warmFrom && e[warmFrom]) s.warm = e[warmFrom].warm;
    if (n === 3 || n === 5) s.inv.push('letter');               // Pak's letter, from act one to the roof
    if (n === 3 || n === 6) s.knows = !!(e[2] && e[2].told);     // did Bora tell Min-ho Pak's name in act two?
    if (n === 4 && e[3] && e[3].hook !== undefined) s.f.hook = e[3].hook; // did the hook on the rabbit hutch go up?
    if (n === 5) Object.assign(s.f, { word: (e[2] || {}).word, croc: (e[4] || {}).croc }); // what bread officially became, and who got the quilt
    if (n === 6) Object.assign(s.f, { loose: (e[3] || {}).loose, nest: (e[3] || {}).nest, ninth: (e[3] || {}).ninth, house: (e[5] || {}).house });
    if (n === 6) for (let i = 1; i < 6; i++) s.hes += e[i] ? e[i].hes : 0; // the last page counts the whole week
    return s;
  }
  function ended(n, s) {
    save.ends[n] = { warm: s.warm, hes: s.hes || 0 };
    if (n === 2) Object.assign(save.ends[2], { told: s.f.told === 0, word: s.f.word });
    if (n === 4) save.ends[4].croc = s.f.croc;
    if (n === 3) Object.assign(save.ends[3], { loose: s.f.loose, nest: s.f.nest, ninth: s.f.ninth, hook: s.f.hook, stone: s.inv.includes('stone') }); // the lamp left loose, and the chip of stone
    if (n === 5) Object.assign(save.ends[5], { form: s.form.min, house: s.f.house });                 // what Bora wrote about Min-ho decides who is on the roof
    if (n === 6) return keep();
    delete save.acts[n]; save.act = n + 1; now.done = true; keep();
    const again = now.root.querySelector('#re') || [...now.root.querySelectorAll('#end button')].at(-1), next = document.createElement('button'), home = document.createElement('button'), row = document.createElement('div');
    next.textContent = `On to act ${ACTS[n + 1].word}: ${ACTS[n + 1].name}`; next.id = 'onward'; next.onclick = () => card(n + 1);
    home.textContent = 'Back to the title'; home.className = 'plain'; home.onclick = title; again.className = 'plain'; again.onclick = () => card(n, true);
    row.className = 'onward'; again.replaceWith(row); row.append(next, again, home);
  }

  // ---- the title screen, and a page before each act ----
  function hang(html) { cover.innerHTML = html; cover.hidden = false; cover.scrollTop = 0; }
  function play(n, over) {
    cover.hidden = true; cover.innerHTML = ''; const g = now.game, old = !over && midway(n), form = save.ends[5] && save.ends[5].form;
    if (old) return g.start(Object.assign(g.fresh(old.form), old));
    delete save.acts[n]; save.act = n; keep();
    if (n < 6 || form) return g.start(carry(n, g.fresh(form)));
    g.formPage();                                                // act six on its own still has to ask
  }
  // The picture stands to the right of the words, so its sky and its ground go on to the left.
  const far = m => m.replace(/ width="[^"]*"/, ' width="3600"').replace(/ x="[^"]*"/, ' x="-1800"');
  const spread = art => art.replace(/(<svg[^>]*>)(<rect[^>]*>)/, (m, svg, sky) => svg.replace(' slice', '') + far(sky).replace(/ y="[^"]*"/, ' y="-1800"').replace(/ height="[^"]*"/, ' height="2600"')).replace(/<rect[^>]*y="750"[^>]*>/, far)
    .replace(/V-20"/g, 'V-900"').replace('M-20 800V640q', 'M-1800 800V700Q-700 700-20 640q').replace(/M0 760Q(.*?)H0z/, 'M-1800 760H0Q$1H-1800z');
  function card(n, over) {
    const a = ACTS[n], art = spread(enter(n).game.poster());
    hang(`<div class="page act">${art}<div><div class="ko">${a.when}</div><h1>${a.name}</h1><div class="ko">${a.ko} · Act ${a.word} of six</div><p>${a.about}</p><div class="row"><button id="go">${!over && midway(n) ? 'Continue happily' : a.go}</button></div></div></div>`);
    $('#go').onclick = () => play(n, over); $('#go').focus({ preventScroll: true });
  }
  function title() {
    const art = spread(enter(1).game.poster()); leave(); const n = save.act, any = n > 0 && !(n === 6 && save.ends[6] && !midway(6));
    hang(`<div class="page">${art}<div><h1>Pyongyang Morning</h1><div class="ko">평양의 아침 · A cozy tale in six acts</div><p>One perfect week with the neighbors of Building 14, thanks to Respected Comrade Kim Jong Un. Everything has been arranged.</p>
      <div class="row">${any ? `<button id="cont">Continue happily<small>Act ${ACTS[n].word}: ${ACTS[n].name}</small></button>` : ''}<button id="new">${any || save.ends[6] ? 'Begin the week again' : 'Begin happily'}</button></div>
      <button id="list" class="plain" aria-expanded="false">Choose an act</button> <button id="small" class="plain" data-fs>Full screen</button> <button class="plain" data-ctl>Controls</button>
      <p class="fine">This is satire. The leaders are real. What they say and do here is made up.</p>
      <ol id="acts" hidden>${ACTS.slice(1).map((a, i) => { const k = i + 1, s = midway(k) ? 'Under way' : save.ends[k] ? 'Completed perfectly' : a.when; return `<li><button data-n="${k}"><b>${k}</b><span>${a.name}<small>${s}</small></span></button>${midway(k) ? `<button class="plain" data-again="${k}" aria-label="Start act ${a.word} again">From the start</button>` : ''}</li>`; }).join('')}</ol></div></div>`);
    if (any) $('#cont').onclick = () => card(n);
    let sure = !any; $('#new').onclick = () => { if (!sure) { sure = true; $('#new').textContent = 'Forget everything, and begin?'; return; } save = Object.assign(blank(), { music: save.music }); keep(); card(1); };
    $('#list').onclick = () => { const l = $('#acts'); l.hidden = !l.hidden; $('#list').setAttribute('aria-expanded', !l.hidden); if (!l.hidden) l.scrollIntoView({ block: 'nearest' }); };
    cover.querySelectorAll('[data-n]').forEach(b => b.onclick = () => card(+b.dataset.n)); cover.querySelectorAll('[data-again]').forEach(b => b.onclick = () => card(+b.dataset.again, true));
  }
  // A set piece's own files, fetched the first time it is played. 'act2/crossing' is setpieces/act2/crossing.js and .css.
  const got = {}, mark = document.documentElement.dataset.v, tail = mark ? `?v=${mark}` : '';
  Game.load = path => got[path] ||= new Promise((yes, no) => { const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = `setpieces/${path}.css${tail}`; const js = document.createElement('script'); js.src = `setpieces/${path}.js${tail}`; js.onload = yes; js.onerror = () => { js.remove(); css.remove(); delete got[path]; no(new Error(path)); }; document.head.append(css, js); });
  Game.title = title; Game.running = () => now; Game.state = () => ({ save, act: now && now.n });
  // index.html?set=name plays one set piece by itself, from setpieces/name.js. For building them; nothing in the game links here.
  function alone(name) {
    const js = document.createElement('script'); js.src = `setpieces/${name}.js`; js.onerror = title; document.head.append(js); const st = document.createElement('link'); st.rel = 'stylesheet'; st.href = `setpieces/${name}.css`; document.head.append(st);
    js.onload = () => { enter(1); hang(`<div class="page"><div><h1>${name}</h1><button id="go">Start</button></div></div>`); $('#go').onclick = async () => { cover.hidden = true; const a = enter(1); a.game.Snd.init(); const got = await Kit.run(name.split('/').pop(), { ov: a.root.querySelector('#ov'), Snd: a.game.Snd }); hang(`<div class="page"><div><h1>${name}</h1><p>Result: ${JSON.stringify(got)}</p><button id="go">Again</button></div></div>`); $('#go').onclick = () => location.reload(); }; };
  }
  const only = /[?&]set=([a-z0-9/-]+)/.exec(location.search);
  addEventListener('DOMContentLoaded', () => only ? alone(only[1]) : title());
})();
