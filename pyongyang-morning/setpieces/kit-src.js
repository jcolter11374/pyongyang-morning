// ---- the runner ----
// A set piece is SetPieces.name = async kit => result, in setpieces/name.js. It gets the whole window and is called by an act
// with Kit.run('name', { ov, Snd, bag }). setpieces/README.md says how to write one.
const VOICE = { ok: 'okc' }, NAMES = { gran: ['Grandma Sun-hee', '선희 할머니'], pak: ['Uncle Pak', '박 아저씨'], ri: ['Leader Ri', '리 인민반장'], nabi: ['Nabi', '나비'], ok: ['Comrade Ok', '옥 동무'], cha: ['Mr. Cha', '차 선생'], baek: ['Mrs. Baek', '백 아주머니'], spk: ['The loudspeaker', '방송'], bora: ['Bora', '보라'], un: ['The Marshal', '원수님'], sung: ['The Great Leader', '수령님'], il: ['The Dear Leader', '장군님'] };
async function runPiece(name, { ov, Snd, bag = {}, people = {} }) {
  const was = ov.className, wasHidden = ov.hidden; Game.full = true; Game.wide(true); ov.hidden = false; ov.className = 'own set';
  ov.innerHTML = '<div class="set"></div><div class="call"><b></b></div><div class="count" aria-hidden="true"></div><p class="cap" aria-live="polite"></p><div class="moves"></div><div class="said" hidden></div>';
  const q = s => ov.querySelector(s), box = q('.set'), said = q('.said'), moves = q('.moves'); let paused = 0;
  const frames = f => new Promise(done => { let last = performance.now(); const tick = t => { if (!ov.isConnected) return; const dt = Math.min(.04, (t - last) / 1000); last = t; if (f(paused ? 0 : dt, t / 1000)) return done(); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
  const wait = s => { let t = 0; return frames(dt => (t += dt) >= s); };
  const u = () => parseFloat(document.documentElement.style.getPropertyValue('--u')) || 1;
  const restart = (e, c) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
  const kit = {
    ov, box, bag, Snd, frames, wait, u, get pad() { return Game.pad; }, get W() { return innerWidth; }, get H() { return innerHeight; },
    draw: html => { box.innerHTML = html; return box.firstElementChild; },
    head: t => { const b = q('.call b'); if (b.textContent !== t) { b.textContent = t; restart(q('.call'), 'in'); } }, cap: t => { q('.cap').textContent = t; }, count: t => { q('.count').textContent = t; if (t) restart(q('.count'), 'in'); },
    // buttons along the bottom: [[id, icon, words], …]. on(id, pressed) hears the mouse or a finger; the gamepad is read from kit.pad.
    moves(list, on) {
      moves.innerHTML = list.map(m => `<button data-m="${m[0]}" class="${list.length < 2 ? 'full' : ''}">${m[1] ? `<i>${m[1]}</i>` : ''}${m[2]}<s></s></button>`).join('');
      moves.querySelectorAll('button').forEach(b => { b.onpointerdown = e => { b.setPointerCapture && e.isTrusted && b.setPointerCapture(e.pointerId); on(b.dataset.m, true); }; b.onpointerup = b.onpointercancel = () => on(b.dataset.m, false); b.onclick = e => { if (!e.detail) { on(b.dataset.m, true); on(b.dataset.m, false); } }; });
      return id => moves.querySelector(`[data-m="${id}"]`);
    },
    button: t => new Promise(done => { let out = 0, n = 0; moves.innerHTML = `<button class="full">${t}</button>`; moves.firstElementChild.onclick = () => out = 1; frames(dt => (n += dt) > .3 && (out || kit.pad.aNew)).then(() => { moves.innerHTML = ''; Snd.fx('pop'); done(); }); }),
    // speech, over the scene: say('ri', 'One.', 'Two.') waits for a press after each. ask() resolves to the number of the answer.
    async say(who, ...lines) { for (const t of lines) await card(who, t, ['Next']); },
    ask: (who, t, answers) => card(who, t, answers), people,
    called: who => ((NO[who] && NO[who].name) || NAMES[who] || [who])[0], voice: who => Snd.fx(VOICE[who] || who)
  };
  const NO = people;
  async function card(who, text, answers) {
    const [en, ko] = (NO[who] && NO[who].name) || NAMES[who] || [who, ''], art = NO[who] && NO[who].bust ? NO[who].bust : Leaders.ids.includes(who) ? Leaders.face(who) : bust(who); let at = 0, out = -1, t = 0, held = 1;
    paused++; ov.classList.add('talking'); said.hidden = false; said.innerHTML = `<div class="face">${art}</div><div class="who">${en}<small>${ko}</small></div><p></p><div class="ch">${answers.map((_, i) => `<button data-i="${i}"></button>`).join('')}</div>`; said.querySelector('p').textContent = text;
    const b = [...said.querySelectorAll('button')]; b.forEach((e, i) => { e.textContent = answers[i]; e.onclick = () => out = i; }); Snd.fx(VOICE[who] || who); let last = performance.now();
    await frames((_, now) => { const n = performance.now(); t += (n - last) / 1000; last = n; const y = kit.pad.y, d = y > .5 ? 1 : y < -.5 ? -1 : 0; if (d && !held) { at = (at + d + b.length) % b.length; Snd.fx('click'); } held = d; b.forEach((e, i) => e.classList.toggle('pf', i === at && b.length > 1)); if (t > .25 && kit.pad.aNew) out = at; return out >= 0; });
    paused--; said.hidden = true; ov.classList.remove('talking'); Snd.fx('pop'); return out;
  }
  try { return await SetPieces[name](kit); } finally { Game.full = false; ov.innerHTML = ''; ov.className = was; ov.hidden = wasHidden; }
}
return { R, P, L, C, E, G, T, HS, face, Who, Bust, bust, speaker, StkArt, stk, smile, kettle, steam, cup, hero, person, run: runPiece };
