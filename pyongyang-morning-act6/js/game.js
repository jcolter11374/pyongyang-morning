const KEY = 'pyongyang-morning-act6';
const FORMS = ['blank', 'cheerful', 'told', 'mine'];
const fresh = form => ({ scene: 'front', form: form || 'blank', dark: false, strike: false, hudp: false, roll: false, warm: 340, hes: 0, bx: 120, ret: [], inv: ['umb', 'cert', 'letter'], f: {}, far: 0, waves: 0, subs: [], holes: [], next: 'open', land: '' });
let S = fresh(), busy = false, run = 0;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
const note = t => { const n = $('#note'); n.textContent = t; n.classList.remove('new'); void n.offsetWidth; if (t) n.classList.add('new'); };
const warm = n => { S.warm += n; hud(); };
const has = i => S.inv.includes(i), give = i => { if (!has(i)) S.inv.push(i); }, lose = i => S.inv = S.inv.filter(x => x !== i);
const never = () => new Promise(() => {});
const is = (...f) => f.includes(S.form);

const NAMES = { gran: ['Grandma Sun-hee', '선희 할머니'], jin: ['Comrade Jin', '진 동무'], ri: ['Leader Ri', '리 인민반장'], min: ['Min-ho', '민호'], oh: ['Mr. Oh', '오 씨'], mrs: ['Mrs. Oh', '오 씨 부인'], nabi: ['Nabi', '나비'], dir: ['The director', '감독'], prop: ['Props', '소품 담당'], spk: ['The loudspeaker', '방송'], bora: ['Bora', '보라'] };
const nm = w => w === 'ri' && is('blank') && !S.dark ? ['A resident', '주민'] : NAMES[w];
const bst = (w, c) => w === 'ri' && is('blank') ? `<svg class="${c || ''}" viewBox="${Bust.ri}" aria-hidden="true">${Who.ri0()}${S.f.mouth ? '' : G(0, -157, StkArt.grin)}</svg>` : w === 'ri' && !S.f.mouth ? `<svg class="${c || ''}" viewBox="${Bust.ri}" aria-hidden="true">${Who.ri()}${G(0, -157, StkArt.grin)}</svg>` : bust(w, c);
const ITEMS = {
  umb: ['Your umbrella', () => S.dark ? 'The handle is marked ㅂ.' : 'The handle is marked ㅂ. That is for Bora. It is a little thick in the middle, from good health.'],
  cert: ['A certificate', () => S.dark ? 'Good thick paper.' : '"With gratitude, on behalf of a Special Guest." You carried a gift up a hill, and this came down.'],
  letter: ['A letter', () => S.dark ? 'From Uncle Pak, to Eun-ji. It came back. It has never been opened.' : 'A letter. It has been returned, so it must have been a very good one.'],
  lamp: ['Lantern No. 14', () => 'It has a bulb in it. Flames are not permitted near lanterns.'],
  match: ['A box of matches', () => S.dark ? 'It rattles.' : 'This is not in your bag.']
};

function joys() {
  const f = S.f, hi = ['hgran', 'hjin', 'hoh', 'hri'].filter(k => f[k]).length;
  return [
    hi === 4 ? ['Enjoy the neighbors', 1] : [`Say good evening to everyone (${hi} of 4)`],
    f.lamp ? ['Look after Lantern No. 14', 1] : ['Collect your lantern'],
    is('told') ? ['Enjoy having nobody to look for', 1] : is('cheerful') ? f.min ? ['Admire Min-ho\'s sash', 1] : ['Admire Min-ho\'s sash'] : f.min ? ['See Min-ho smile', 1] : ['Find Min-ho and bring him to the festival'],
    f.feast ? ['Admire the enormous feast', 1] : ['Help the feast look bigger'],
    f.moon ? ['Admire the moon', 1] : ['Put up the moon'],
    f.count ? ['Know that all 40 are here', 1] : ['Count everybody'],
  ];
}
const ready = () => joys().every(j => j[1]);
const sceneStk = () => ['star1', 'star2', 'boom1', 'boom2', 'cloud', 'deg', 'seat'].concat(is('told') ? 'lamp' : [], is('mine') ? 'me' : []);
const hudStk = ['hx', 'hw', 'snd', 'joys', 'ttl', 'note'];
const total = () => sceneStk().length + hudStk.length;
let oldJoys = [];
function hud() {
  $('#wnum').textContent = S.warm + '%'; $('#wbar').style.width = Math.min(230, S.warm * .9) + '%';
  hudStk.forEach(k => { const e = $('#' + (k === 'joys' ? 'panel' : k)), out = S.ret.includes(k); if (k !== 'joys') e.classList.toggle('gone', out); e.classList.toggle('take', !!S.hudp && !out && (k !== 'note' || S.ret.length === total() - 1)); });
  if (S.dark) hudStk.forEach(k => { const e = $('#' + (k === 'joys' ? 'panel' : k)); e.classList.remove('take'); if (k === 'note' || k === 'joys') e.classList.remove('gone'); });
}

function idle() {
  const p = $('#panel'); p.className = '';
  if (S.ret.includes('joys') && !S.dark) { p.innerHTML = ''; hud(); return; }
  const bag = `<h3>${S.dark ? 'In your bag' : 'Your bag'}</h3><div class="bag">${S.inv.length ? S.inv.map(i => `<button data-item="${i}">${ITEMS[i][0]}</button>`).join('') : `<span>${S.dark ? 'Nothing.' : 'Room for more!'}</span>`}</div>`;
  if (S.dark) p.innerHTML = `<div class="idle"><h2>The roof</h2><div>${bag}</div><button class="link full" id="again">Leave the roof</button></div>`;
  else if (S.strike) p.innerHTML = `<div class="idle"><h2>Tidying up<small>정리</small></h2><div><h3>Tonight's last joy</h3><p>Every sticker belongs to the festival. Please peel them all off and give them back.</p><h3>${S.ret.length} of ${total()} returned</h3><ul>${sceneStk().every(k => S.ret.includes(k)) ? '<li class="ok">Stickers on the roof</li><li>Stickers on the game</li>' : '<li>Stickers on the roof</li>'}</ul></div></div>`;
  else {
    const j = joys(), hood = ['gran', 'jin', 'oh', 'mrs', 'ri', 'nabi'].concat(is('told') ? [] : 'min');
    p.innerHTML = `<div class="idle"><h2>${S.scene === 'front' ? 'Lantern Night' : 'Behind the scenery'}<small>${S.scene === 'front' ? '등불의 밤' : '무대 뒤'}</small></h2><div><h3>Tonight's joys</h3><ul>${j.map((a, i) => `<li class="${a[1] ? 'ok' : ''} ${oldJoys[i] && oldJoys[i] !== a[0] ? 're' : ''}">${a[0]}</li>`).join('')}</ul></div>
      <div><h3>Your neighbors <span>(40 of 40)</span></h3><div class="hood">${hood.map(w => `<figure>${bst(w)}${nm(w)[0]}</figure>`).join('')}</div>${bag}</div><button class="link full" id="again">Leave the festival</button></div>`;
    oldJoys = j.map(a => a[0]);
  }
  p.querySelectorAll('[data-item]').forEach(b => b.onclick = () => { Snd.fx('pop'); note(ITEMS[b.dataset.item][1]()); });
  const a = $('#again'); if (a) a.onclick = title; hud();
}
const scrollTalk = () => { if (innerWidth < 960) $('#panel').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
function talkBox(who, text) {
  $('#panel').className = ''; $('#panel').innerHTML = `<div class="talk"><div class="top">${bst(who, 'face')}<div class="who">${nm(who)[0]}<small>${nm(who)[1]}</small></div></div><p></p><p class="late" hidden></p><div class="ch" style="display:grid;gap:12px"></div></div>`;
  $('#panel p').textContent = text; scrollTalk(); Snd.fx(who === 'mrs' ? 'oh' : who); return $('#panel .ch');
}
async function say(who, ...lines) {
  for (const t of lines) { const c = talkBox(who, t); c.innerHTML = '<button>Next</button>'; const b = c.firstChild; b.focus({ preventScroll: true }); await press(b); b.remove(); Snd.fx('pop'); }
}
async function ask(who, text, opts, late) {
  const c = talkBox(who, text), my = run; let tm;
  const pick = await new Promise(r => {
    const put = (o, only) => { c.innerHTML = (late && !only ? '<div class="timer"><i style="animation-duration:15s"></i></div>' : '') + o.map((_, i) => `<button data-i="${i}"></button>`).join(''); c.querySelectorAll('button').forEach((b, i) => { b.textContent = o[i]; b.onclick = () => { clearTimeout(tm); r(i); }; }); };
    put(opts);
    if (late) tm = setTimeout(() => { if (my !== run) return; S.hes++; const l = $('#panel .late'); l.textContent = late; l.hidden = false; put([opts[0], opts[0], opts[0]], 1); }, 15000);
  });
  c.innerHTML = ''; Snd.fx('pop'); return pick;
}
// Ask as much as you like. rows: [what Bora says, [answers], optional who]
async function chat(who, first, rows, leave, need) {
  const left = rows.slice(); let q = first;
  while (left.length) {
    const can = left.length < rows.length && !(need && left.includes(need)), i = await ask(who, q, left.map(l => l[0]).concat(can ? [leave] : []));
    if (i >= left.length) break; const r = left.splice(i, 1)[0]; if (r[3]) r[3](); await say(r[2] || who, ...r[1]); q = '…';
  }
}

function goal() {
  const f = S.f;
  if (S.dark) { if (!f.gdone) return ['gran']; const g = [['jin', 'jdone'], ['ri', 'rdone'], ['min', 'kdone']].filter(a => !f[a[1]]).map(a => a[0]); return g.length ? g : f.pak ? ['gran'] : ['oh']; }
  if (S.strike) return [];
  if (S.scene === 'back') { const g = []; if (!f.lamp) g.push('prop'); if (!is('told', 'cheerful') && !f.min) g.push('min'); return g.length ? g : ['front']; }
  const g = []; if (!f.met) return ['dir']; if (!f.hgran) g.push('gran'); if (!f.hjin || !f.feast) g.push('jin'); if (!f.hoh) g.push('oh'); if (!f.hri || !f.count) g.push('ri'); if (is('cheerful') && !f.min) g.push('min'); if (!f.moon || ready()) g.push('dir'); if (!f.lamp || !is('told', 'cheerful') && !f.min) g.push('gap'); return g;
}
function render(keep) {
  document.body.classList.toggle('dark', S.dark); const front = S.scene === 'front', sc = $('#scroll'), sl = sc.scrollLeft, mk = S.dark ? darkMarks : front ? frontMarks : backMarks;
  const lampOn = S.dark && S.f.blit, kiteUp = S.dark && is('told') && !S.f.kdone;
  const extra = kiteUp ? HS('min', 'Min-ho\'s kite', G(200, 484, `<g transform="rotate(-9) scale(.8)">${kiteArt(KITE)}</g>`)) : '';
  const me = extra + `<g id="bora" style="transform:translate(${S.bx}px,582px)" pointer-events="none"><g class="bob">${lampOn ? C(38, -40, 120, 'url(#gl)') : ''}${Who.bora()}${S.f.lamp && !S.dark && !S.strike ? G(38, -52, stageLamp(0, 0, '#ff7a5c', .6)) : ''}${lampOn ? G(38, -20, `<g transform="scale(.7)">${Lan.bora()}</g>`) : ''}</g></g>`;
  sc.innerHTML = `<svg viewBox="0 0 1000 600" role="group" aria-label="${front ? 'The roof of Building 14' : 'Behind the scenery'}">${(front ? frontScene : backScene)(S, me)}${busy ? '' : goal().map(k => mark(...mk[k])).join('')}</svg>`;
  sc.scrollLeft = sl; S.land = ''; hud(); if (!keep) idle();
}
function follow() { const sc = $('#scroll'), w = sc.scrollWidth; if (w > sc.clientWidth + 4) sc.scrollTo({ left: S.bx / 1000 * w - sc.clientWidth / 2, behavior: 'smooth' }); }
const spot = id => ({ stairs: 80, thermo: 120, chair: 200, nabi: S.dark ? 760 : 210, table: 450, cam: 890, gap: 940, front: 930, tank: 130, coats: 350, gen: 500, prop: 580, card: 800, flat: 740, hill: 860, seat: S.dark ? 820 : 772 }[id] ?? (S.scene === 'back' ? 290 : (S.dark ? DARKAT : HOME)[id === 'oh' ? 'mrs' : id] + ({ ri: 70, gran: -60, dir: -80, jin: 40, min: 78, oh: 40 }[id] || 0)));
async function curtain(t) { const f = $('#fade'); f.textContent = t; f.hidden = false; $('#panel').innerHTML = ''; note(''); await wait(2300); f.hidden = true; }
async function go(scene, bx) { const f = $('#fade'); f.textContent = ''; f.hidden = false; await wait(420); S.scene = scene; S.bx = bx; f.hidden = true; render(1); follow(); }

// ---- stickers ----
const PEEL = { star1: 'That star is new. Please let it settle.', star2: 'This star is holding up the other one.', cloud: 'There is nothing behind the cloud. There is certainly not a moon.', deg: 'It is 22 degrees on the roof. The snow agrees.', seat: 'This seat is reserved for flowers.', lamp: 'This is Min-ho\'s place, and it is smiling. Please stop checking.', me: 'This star is standing exactly where you are not.' };
const TOOK = { star1: 'One star returned! There are plenty more on the list.', star2: 'Second star returned! The sky looks tidier without them.', boom1: 'Firework returned, unused!', boom2: 'Firework returned! It will be needed in Building 15 at eleven.', cloud: 'The cloud has been returned. Please do not look at what was behind it.', deg: '22 degrees returned! It is wanted downstairs somewhere else.', seat: 'The flowerbed has been returned. There has always been a folding stool there.', lamp: 'That was Min-ho\'s place. It has been folded up and put in the box.', me: 'Your star has been returned. Oh. There you are.' };
function peel(el) {
  const id = el.dataset.h.slice(4); if (el.classList.contains('off') || el.classList.contains('pulled')) return;
  if (S.strike) { if (busy || S.ret.includes(id)) return; el.classList.add('pulled'); Snd.fx('peel'); busy = true; S.ret.push(id); if (id === 'seat') S.f.seatOff = 1; note(TOOK[id]); const my = run; setTimeout(async () => { if (my !== run) return; await strikeStep(); if (my !== run || S.dark) return; busy = false; render(); save(); }, 520); return; }
  el.classList.add('off'); Snd.fx('peel'); note(PEEL[id] || 'Please leave it.'); setTimeout(() => { el.classList.remove('off'); Snd.fx('pop'); }, 2200);
}
async function strikeStep() {
  const f = S.f, n = sceneStk().filter(k => S.ret.includes(k)).length, all = sceneStk().length;
  if (n >= 2 && !f.noDrop) { f.noDrop = 1; f.moonDown = 1; Snd.fx('creak'); render(1); await say('prop', 'City coming down! Mind your backs, please.', 'It goes behind Building 15 next. They\'ve got a better city there already, but it isn\'t lit.'); }
  if (n >= 4 && !f.noTable) { f.noTable = 1; f.guestGone = 1; Snd.fx('nabi'); render(1); await say('prop', 'Buns, wax, twelve. Pears, painted, nine. Fish, one. That\'s the feast.', 'And the chair. Two hands, please! Somebody important very nearly sat in this.'); await say('jin', 'That\'s my tray.'); await say('prop', '…It\'s on my list as the festival\'s tray. Sorry. It\'s a good tray.'); }
  if (n === all && !S.hudp) {
    await say('dir', 'That\'s everything off the roof. Thank you, Building 14. You were very… you were on time.');
    await ask('dir', 'I\'m one box of matches short. I always am, at this point in the evening.', ['Here they are!', 'I haven\'t seen any matches!', 'Is it this box?']);
    await say('dir', 'No, no. Look, I\'m writing "returned". There. So those can\'t be matches, can they.', 'It\'s ever so dark up here once we\'ve gone.');
    give('match'); f.crewGone = 1; S.hudp = true; Snd.fx('ok'); note('Nearly done! The last few stickers are part of the game. Please hand those back too.');
  }
}
async function handBack(k) {
  if (!S.hudp || busy || S.dark || S.ret.includes(k) || k === 'note' && S.ret.length < total() - 1) return; busy = true; const my = run, e = $('#' + (k === 'joys' ? 'panel' : k)); e.classList.remove('take'); e.classList.add('rip'); Snd.fx('peel');
  await wait(520); if (my !== run) return; e.classList.remove('rip'); S.ret.push(k);
  if (k === 'snd' && Snd.ctx) Snd.mus.gain.setTargetAtTime(0, Snd.ctx.currentTime, .3);
  if (k === 'note') { note(''); busy = true; S.next = 'dark'; save(); hud(); await X.dark(); if (my !== run) return; busy = false; render(); return save(); }
  busy = false; render(); const left = total() - S.ret.length;
  note(left === 1 ? `This is the last sticker. It is number ${total()}. Thank you for coming, and good night!` : { hx: 'Weather returned! There isn\'t any now.', hw: 'Warmth returned! You had a lot of it.', snd: 'The music has been handed in. Wasn\'t it lovely?', joys: 'Your joys have been collected. They were all completed.', ttl: 'The name of the game has gone back in its box.' }[k]); hud(); save();
}

// ---- the story ----
const X = {
  async open() {
    await say('spk', 'Good evening, happy residents of Building 14! Tonight is Lantern Night. It was a great success.', 'Please go up to the roof and have been there.');
    await say('dir', 'Is this everyone? Lovely. Lovely faces. I\'m the director, that\'s Props round the back, and this is the camera.', 'We do one building a night. It\'s the same festival, so it\'s very well rehearsed. All you have to do is have the time of your lives, by about half past ten.');
    if (is('mine')) await say('dir', 'And you\'re… hm. You\'re not on my list, love. There\'s a star on your chalk mark. You must be helping me!', 'Stay on this side of the camera and nobody will have to wonder.');
    else await ask('dir', 'And you are?', ['Having the time of my life!', 'So happy to be here!', 'Bora, happily!'], 'It\'s only for the list. It wants a word in it.');
    if (is('told')) await say('dir', 'That\'s one short. No, I tell a lie. He\'s there, look, on his mark. Smiling away. Doesn\'t blink. He\'s a natural.');
    S.f.met = 1; note(is('told') ? 'Everybody is here! Nobody needs to be looked for.' : 'The festival is nearly ready to have been wonderful!');
  },
  async show1() {
    S.next = 'show1'; S.bx = is('mine') ? 850 : 580; S.roll = true; save(); render(1); await curtain('Lantern Night'); render(1);
    await say('dir', 'Places! Lanterns up, everyone! When the tune starts, we all wave together, out of nowhere, because we can\'t help it.');
    if (is('mine')) await say('dir', 'You wave from here, love, next to the lens. They\'ll all follow you. It\'ll look like they thought of it.');
    if (is('cheerful')) await say('min', '(through the smile) I can\'t feel my cheeks. Is that good?');
    await waveTask({ title: 'Lantern wave', rounds: 3, cap: 'Tap Left, Up or Right as each lantern reaches the line. The arrow keys work too.', solo: is('mine') });
    warm(200); note('The whole roof waved as one! Nobody was thinking anything!');
    await say('dir', 'Beautiful. Hold that. Hold… We\'ll just wait for the Special Guest to take their seat.'); render(1); await wait(2800);
    await say('ri', is('blank') ? 'I used to have the time written down for that.' : 'The Special Guest\'s seat is… there\'s someone in the Special Guest\'s seat.'); await say('dir', 'So there is! Small. Good whiskers. Keep rolling.');
    await say('spk', 'The Special Guest has arrived! The Special Guest is washing one leg.'); Snd.fx('nabi');
    note('A Special Guest came to Building 14! It has finally happened!'); warm(300); return X.power();
  },
  async power() {
    S.next = 'power'; save(); render(1); Snd.fx('click'); await say('prop', '(from behind the city) Er. We\'re losing the lanterns. The generator\'s coughing.');
    await say('dir', 'It can\'t cough, it\'s in the festival. Isn\'t there any more in the building?'); await go('back', 560);
    await say('prop', 'You live here, don\'t you? This is your fuse board. I don\'t like to touch it, it isn\'t on my list.', 'The lanterns want eighty more. Just turn off whatever nobody\'s using.');
    await switchTask(); render(1); await say('prop', 'That\'s got it. Look at that. You could see us from the river.', '…It\'s funny. The painted one\'s got every window lit, and yours has gone out.'); await ask('prop', 'Doesn\'t it bother you?', ['It\'s an honor to be out!', 'We weren\'t using it!', 'It looks much better from the front!'], 'Sorry. I shouldn\'t ask that. It isn\'t on my list.');
    await go('front', is('mine') ? 850 : 580); warm(150); note('Every window is lit! It says so on the city!'); return X.sub();
  },
  async sub() {
    S.next = 'sub'; save(); render(1);
    await say('dir', is('mine') ? 'Now I need a child for the interview. I\'ve only got the star. Well, you do the talking, and we\'ll point the camera at the star.' : 'Now, a little interview. You\'ll do. Stand there and look at the lens as if it were soup.', 'Don\'t worry about what you say. We\'ve no microphone. The words go on afterwards, down in town. A very nice man does them.', 'So say anything. Anything at all. Just keep your mouth moving.');
    S.subs = []; const last = await subtitleTask(S.form); render(1);
    await say('dir', ['"Everything we ever made." I\'ll… they\'ll put something nice on that.', '…', '"Our lights." Yes. Well. It comes out much the same, when it\'s typed up.'][last]);
    if (last === 1) await say('dir', 'I\'ve filmed that house from every roof in the city. I\'ve never once seen a curtain move.', 'Lovely. Lovely interview. Moving on!'); else await say('dir', 'Lovely. Moving on!');
    warm(100); note('What a natural! Every word of it will be yours.'); return X.fire();
  },
  async fire() {
    S.next = 'fire'; save(); render(1);
    await say('dir', 'Fireworks! I can\'t set them off, there\'s a rule about bangs. So I\'ll shout them, and you all look at where they are.');
    await fireTask(); S.f.fire = 1; render(1); warm(150); note('The sky over Building 14 was full of fireworks, and will be by Thursday!'); return X.tear();
  },
  async tear() {
    S.next = 'tear'; save(); render(1);
    await say('dir', 'One last shot. I need somebody overcome with joy. A tear, if anyone has one. I\'ve got drops if you…');
    render(1); note(''); await wait(2600);
    await say('dir', '…Oh. Look at Grandmother. Oh, that\'s perfect. Go in on that. Slowly.');
    await ask('dir', 'What\'s she so happy about, do you know?', ['The lanterns!', 'She\'s always this happy!', 'Everything!'], 'Quickly, while they\'re still running down.');
    await say('dir', 'Can she do it again, from the other side?'); await say('gran', 'No.'); await say('dir', '…No. That\'s all right. We got it.', 'Cut! That\'s Lantern Night. Thank you, everyone. That was the happiest night of your lives.');
    S.roll = false; warm(1000); Snd.fx('ok'); render(1);
    await say('prop', 'Right! Everything with a number on it comes back to me. Lanterns first.'); lose('lamp');
    await say('prop', 'Then the stickers. All of them, please, they\'ve got to be up at Building 15 by eleven.', 'Yes, I know. You\'ve been told to leave them alone. Now you can pull them off. Go on.');
    S.next = ''; S.strike = true; note('You may peel the stickers now! In fact, please hurry!');
  },
  async dark() {
    S.next = 'dark'; S.dark = true; S.strike = false; S.hudp = false; S.scene = 'front'; S.bx = 560; Object.assign(S.f, { noDrop: 1, noTable: 1, guestGone: 1, crewGone: 1, seatOff: 1, moonlit: 0 }); give('match'); save(); $('#panel').innerHTML = ''; note('');
    if (Snd.ctx) Snd.mus.gain.setTargetAtTime(0, Snd.ctx.currentTime, .05); Snd.fx('lights'); $('#hud').querySelectorAll('.take').forEach(e => e.classList.remove('take')); render(1); $('#panel').innerHTML = ''; await wait(3800); Snd.lev('windG', .07, 4); S.f.moonlit = 1; render(1); $('#panel').innerHTML = ''; await wait(3600);
    await say('gran', 'Well.'); await say('jin', 'That\'s the lot, then. They even took the string.');
    await say('oh', 'Should we go down?'); S.f.mouth = 1; render(1);
    await say('ri', 'There\'s nothing that says we should.', 'There\'s nothing that says anything. I\'ve been looking for it.');
    if (is('cheerful')) await say('min', 'Am I still doing it? The smile. Somebody tell me when it stops.');
    if (is('mine')) await say('gran', 'Bora. Come round here where we can see you.');
    if (is('told')) await say('jin', 'There\'s a gap by the wall. I keep not counting it.');
    await say('gran', 'I was told there would be lanterns.');
    S.next = '';
  },
  async sit() {
    S.next = 'sit'; save(); S.bx = 560; render(1);
    await say('gran', 'That tune they play. All day long, out of that box.', 'It was a song first. My mother had it from hers. There\'s a boat in it, and somebody who said they\'d only be a minute.');
    const lines = [['Grandma hums it. It\'s slower than you\'re used to.', 'Hum the next bit'], ['Mrs. Oh knows it too. She\'s been humming it to the baby.', 'Hum the next bit'], ['Somewhere below, behind the window of 303, an accordion finds the note.', 'Listen']];
    for (let i = 0; i < 3; i++) { const c = talkBox('gran', lines[i][0]); $('#panel .who').textContent = ''; Snd.hum(i, i + 2); await wait(i ? 5200 : 6200); S.far = Math.max(S.far, i + 1); render(1); talkAgain(lines[i][0]); const b = $('#panel .ch'); b.innerHTML = `<button>${lines[i][1]}</button>`; await press(b.firstChild); }
    await wait(1800);
    const L2 = [['jin', 'Over there, past the station. Somebody\'s got one lit.', 'And there. And two, by the river. No, that\'s three. I\'m not miscounting.'], ['mrs', 'She\'s gone to sleep. She never sleeps. We thought she didn\'t know how.'], is('told') ? ['ri', 'His father comes off shift at six. I\'ll wait for him by the door.', 'I\'ll tell him what I know. It\'ll take no time at all. I\'ll stay anyway.'] : ['min', 'That\'s nine. I counted them properly.', 'Do you think they can see us? I think they can see us.'], ['ri', 'I ought to write this down.', '…No.'], ['gran', 'You can see the river from here. I\'d forgotten we had one.']];
    let q = 'Are you cold?';
    for (let i = 0; ; i++) { const k = await ask('gran', q, i < L2.length ? ['Stay a bit longer', 'Go down'] : ['Go down']); if (k || i >= L2.length) break; S.far = Math.min(12, S.far + 2); render(1); await say(...L2[i]); q = i === L2.length - 1 ? 'It\'ll rain before light. I can smell it. Bring yours in with you, so it stays dry.' : 'Well?'; }
    if (S.far < 6) S.far = 6; busy = true; render(1); $('#panel').innerHTML = ''; note(''); await wait(4200); S.next = 'end'; save(); return end();
  },
  async morning() {
    S.next = 'morning'; save(); document.body.className = ''; $('#full').innerHTML = ''; S.dark = false; S.ret = []; S.strike = S.hudp = false; S.warm = 100; hud(); const my = run; $('.wx b').textContent = 'Sunny';
    Snd.play('day'); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, .1); Snd.lev('windG', 0); Snd.lev('rainG', .16, 2);
    const A = off => { const st = { day: 2, night: false, dark: false, temp: 4, land: '', f: { portraits: 1 } }; let s = aptScene(st); const sun = stk('sun', 330, 150, 8, .85, ''); s = s.replace(sun, ''); $('#scroll').innerHTML = `<svg viewBox="0 0 1000 600" role="group" aria-label="Apartment 302">${s}${G(222, 326, `<g transform="scale(.95)">${Lan.bora().replace(/<g class="fl">.*?<\/g>/, '').replace(C(0, -26, 60, 'url(#gl)'), '')}</g>`)}<g id="bora" style="transform:translate(330px,578px)" pointer-events="none"><g class="bob">${Who.bora()}</g></g>${off ? '' : stk('sun', 222, 296, 6, .95, '')}</svg>`; };
    A(0); const p = $('#panel'), hs = $('#scroll'); p.className = ''; await say('spk', 'Good morning, happy residents of Building 14! Today\'s weather is sunny. Tomorrow\'s weather has also been approved.', 'Last night was a great success. It has been collected.');
    await ask('gran', 'You\'re up, Bora. Did you sleep well?', ['I slept in total happiness!', 'Happily, and also totally!', 'I dreamed of waking up here!']);
    p.innerHTML = `<div class="idle"><h2>Apartment 302<small>302호</small></h2><div><h3>Today's joys</h3><ul><li>Dust the portraits</li><li>Get the barley from the jar</li><li>Fill the kettle at the pump</li><li>Make Grandma a hot cup of tea</li></ul></div></div>`;
    note('Today\'s joys have been chosen for you! There is nothing on the windowsill.');
    const nudge = setTimeout(() => { if (my === run) note('Please do not look at the windowsill. The sun is on it.'); }, 9000);
    await new Promise(r => { const f = e => { const h = e.target.closest('[data-h]'); if (!h || e.type === 'keydown' && e.key !== 'Enter') return; if (h.dataset.h === 'stk:sun') { hs.onclick = hs.onkeydown = null; r(h); } else note({ gran: '"It\'s a bright window, isn\'t it," says Grandma. "Go and see."', portraits: 'Portraits first! They have been waiting since yesterday, which was today.', window: 'Another dry morning. You can hear how dry it is.' }[h.dataset.h] || 'Portraits first!'); }; hs.onclick = f; hs.onkeydown = f; });
    clearTimeout(nudge); if (my !== run) return never(); Snd.fx('peel'); $('#scroll .stk').classList.add('pulled'); await wait(520); A(1); note('That is the sun. It comes off, but it should n'); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(0, Snd.ctx.currentTime, .8);
    p.innerHTML = ''; await wait(5200); if (my !== run) return never(); note(''); await wait(2400); if (my !== run) return never();
    document.body.classList.add('quiet'); await say('gran', 'Leave it off.', 'It\'ll keep the window warm.'); p.innerHTML = ''; await wait(4000); if (my !== run) return never();
    document.body.className = ''; S.next = 'done'; save(); $('#full').innerHTML = '<div id="fin"><div><h1>Pyongyang Morning</h1><p>평양의 아침</p><button>Good morning</button></div></div>'; $('#fin button').onclick = title; return never();
  }
};
const talkAgain = t => { talkBox('gran', t); $('#panel .who').textContent = ''; };

// Everybody says one thing about him.
async function remember() {
  await say('gran', 'He never took the dry end of that bench. He\'d leave it for you.');
  await say('jin', 'Owed me eleven buns. I\'d put nine.');
  await say('ri', 'He used to say good morning before I\'d got the clipboard out. So that it didn\'t count.');
  if (!is('told')) await say('min', 'He gave me the string. He said it was too long for him.'); else await say('gran', 'He gave Min-ho that string, you know. He said it was too long for one person.');
  await say('oh', 'Good evening, Mr. Pak.');
}

const D = {
  async stairs() { note(S.dark ? '' : S.strike ? 'The crew is using the stairs. It is quicker to stay happy where you are.' : 'The stairs go down. The evening is going up!'); if (S.dark) await say('gran', 'Not yet.'); },
  thermo() { note(S.dark ? 'Four below.' : 'The thermometer is under the 22 degrees, keeping warm.'); },
  chair() { note(S.strike ? 'Props is measuring the chair for its blanket.' : 'The Special Guest\'s chair. It is the only seat with a back, so that the Special Guest can lean on us.'); },
  async nabi() { Snd.fx('nabi'); if (S.dark) return note('Nabi is warm.'); note('Nabi has taken the Special Guest\'s seat. Nobody has told her, and nobody is going to.'); },
  async cam() { note(S.strike ? 'The camera is asleep.' : S.roll ? 'The red light is on. That means you are happy.' : 'The camera. It can only see what is in front of it, so everything has been put there.'); },
  table() { return S.strike ? note('Please do not eat the feast. It is wanted tomorrow.') : S.f.feast ? note('What a feast! Do not walk round to the other side.') : D.jin(); },
  seat() { note(S.dark ? S.f.pak ? '' : 'A folding stool. One leg has been mended with wire.' : 'A folding stool. It is not reserved for anyone now.'); },
  async gap() { if (!S.f.met) return note('The director is trying to say good evening!'); if (S.strike) return note('Props has already packed the back of the scenery. There was more of it than the front.'); await go('back', 880); if (!S.f.bk) { S.f.bk = 1; note('You are behind the festival! It is just as lovely from here, if you don\'t look at it.'); } },
  async front() { await go('front', 880); },

  async dir() {
    const f = S.f; if (S.strike) return say('dir', 'Peel away. It\'s satisfying, isn\'t it? I shouldn\'t say that.');
    if (!f.met) return X.open();
    if (!f.moon) {
      await say('dir', 'I need a moon behind their heads. There is one up there already, but it isn\'t in shot, and it won\'t take direction.', 'Ours is on a pole. Pull it up for me?');
      await moonTask(); f.moon = 1; S.land = 'cloud'; warm(60); render(1); note('The moon is up! It is full, as it is every night at this time.');
      return say('dir', 'Lovely. That moon\'s been over every building in the district. It\'s got a dent, but it doesn\'t show from the front.');
    }
    if (!ready()) return say('dir', !f.count ? is('blank') ? 'Could somebody count them for me? The last person who counted things is sitting over there. Ask them how it goes.' : 'Has everyone been counted? Your Leader Ri has the form.' : !f.feast ? 'That table looks hungry. See what you and the baker can do.' : !f.lamp ? 'You\'ll want a lantern, love. Props is round the back, behind the city.' : 'Nearly! Say good evening to everyone first. It warms their faces up.');
    if (!f.asked) { f.asked = 1; await chat('dir', 'We\'re ready when you are. Anything you want to know?', [['Who will watch the film?', ['Oh, everybody will have seen it.', 'It goes up the hill, first. They\'ve a special room for them. I\'ve never had one come back, so they must be very pleased.']], ['Have you done many Lantern Nights?', ['Two hundred and twelve. All of them this one.', 'You get to know the faces. They\'re different people, but you get to know the faces.']], ['Is it always the same?', ['It has to be. If one building had a better night than another, there\'d have to be a reason.']]], 'We\'re ready!'); }
    await ask('dir', 'Shall we have the best night of our lives, then?', ['Yes!', 'We already are!', 'I can\'t remember a better one!'], 'It\'s all right. It starts whether you say it or not.');
    S.next = 'show1'; return X.show1();
  },

  async gran() {
    const f = S.f;
    if (S.dark) return darkGran();
    if (S.strike) return say('gran', 'Don\'t fuss. I had something in my eye. It was a festival.');
    if (f.hgran) return say('gran', 'I\'m sitting next to some flowers. They\'re very quiet company.');
    await say('gran', 'Bora! What a lovely lot of light. I can see right up my own sleeves.');
    await ask('gran', 'Is my face all right?', ['It\'s radiant, Grandma!', 'It\'s exactly like the poster!', 'You look delighted!'], '(to the camera) She\'s lost for words. It\'s the lights.');
    await say('gran', 'Good. It\'s the one I wear for the dentist.', 'They\'ve put me by the flowers. Mind you don\'t sit on them. Somebody might be… it might be bad for them.'); f.hgran = 1; warm(20); note('Grandma is having the best evening of her life, again!');
  },
  async jin() {
    const f = S.f;
    if (S.dark) return darkJin();
    if (S.strike) return say('jin', 'Twelve wax buns. They counted them back in twice. Nobody\'s ever done that with mine.');
    if (!f.hjin) {
      f.hjin = 1; await say('jin', 'Evening. Don\'t lick anything.', 'Buns, twelve, wax. Pears, nine, painted on a box. Fish, one, cardboard, same fish as last year. And one persimmon, which is a photograph.');
      await ask('jin', 'I made forty real ones this morning. Guess where they are.', ['With the Special Guest!', 'Being enjoyed on our behalf!', 'Somewhere they\'re appreciated!']); await say('jin', 'Up the hill. That\'s right. Thirty-nine, forty. Forty.');
    }
    if (f.feast) return say('jin', 'Best spread I ever stood behind. Don\'t breathe on the fish.');
    await say('jin', 'The director says that the table looks empty. It isn\'t empty. It\'s just got a lot of table on it. Give me a hand.');
    await feastTask(); f.feast = 1; warm(80); render(1); note('What a feast! There is so much food that it doesn\'t fit in the picture!'); await say('jin', 'So that\'s how it\'s done. Twenty-two years, I\'ve been making more buns.');
  },
  async oh() {
    const f = S.f; if (S.dark) return darkOh();
    if (S.strike) return say('oh', 'Is it over? Did we do it right? We thought about the wall the whole time. We love that wall.');
    if (f.hoh) return say('mrs', 'We have always loved Lantern Night. We\'ve always stood just here.');
    f.hoh = 1; await say('oh', 'Good evening! We have always come to Lantern Night, ever since we have always lived here.'); await say('mrs', 'It\'s the baby\'s ninth. She\'s four months old.');
    await ask('oh', 'We were wondering. Which way do we usually face?', ['Towards the happiness!', 'The same way as everyone!', 'This way! You\'re doing it perfectly!'], '(to the wall) We\'re only checking. We know. We\'ve always known.'); await say('oh', 'Yes. Yes, that\'s how we remember it.'); warm(20); note('The Oh family is having a wonderful time, as they were told they had last year!');
  },
  async ri() {
    const f = S.f; if (S.dark) return darkRi();
    if (S.strike) return say('ri', is('blank') ? 'I don\'t have to sign for any of it. I keep reaching for the pen.' : 'Forty lanterns out, forty lanterns in. That\'s… yes. That\'s all it says.');
    if (!f.hri) {
      f.hri = 1;
      if (is('blank')) { await say('ri', 'Good evening, Bora. I\'m a resident.', 'I\'m told there\'s a new Leader Ri. They kept the name, because of the stationery. They\'re due at ten, once they\'ve learned where the stairs are.'); await ask('ri', 'It\'s very relaxing, being a resident. You just stand here, and it\'s somebody else\'s fault.', ['You\'re very good at it!', 'You look so rested!', 'It suits you!'], 'Don\'t stop to think about it. I didn\'t.'); }
      else { await say('ri', 'Good evening, Bora! I\'m smiling. You may not be able to tell which one is me and which is the sticker.', is('told') ? 'Everyone\'s here. I\'ve a box for everyone, and there\'s something in every box.' : is('cheerful') ? 'Your friend is in the front row. It\'s an honor. I pinned the sash on myself. I pinned it… quite loosely.' : 'You\'re over there, with the camera. Good. Stay near the equipment. They count the equipment.'); await ask('ri', 'And you\'re well? You\'re sleeping?', ['Eight hours, all of them happy!', 'I sleep like a slogan!', 'Never better!'], 'It isn\'t for the form. …It\'s also for the form.'); }
      warm(20);
    }
    if (f.count) return say('ri', 'Forty. I heard you. It carried beautifully.');
    await say('ri', is('blank') ? 'The director wants a head count, and nobody\'s allowed to ask me. So don\'t ask me. But the number is forty. It\'s always forty. You start from the forty and work back.' : 'They want a head count, to go on the film. Forty residents. I\'ve signed it already, so it only needs to be true by half past.');
    await countTask(S.form); f.count = 1; warm(40); note('All 40 residents of Building 14 are here! Thank you for being so thorough!'); await say('ri', 'And the umbrella made forty.', '…Yes. That\'s right. It would.');
  },
  async min() {
    const f = S.f;
    if (S.dark) return darkMin();
    if (is('cheerful')) {
      if (S.strike) return say('min', '(through the smile) They\'ve taken the sash. I don\'t think they\'ve taken the smile. Can you see it anywhere?');
      if (f.min) return say('min', '(through the smile) I\'m not allowed to scratch.'); f.min = 1;
      await say('min', '(through the smile) I\'m Chosen. I\'ve got a sash.', '(through the smile) They said I\'m the first thing the camera sees, so if I stop, it all stops. Is that true? It doesn\'t sound true.'); await ask('min', '(through the smile) Have you still got the thing? Don\'t say what thing.', ['It\'s a lovely evening!', 'I love festivals!', 'What a beautiful sash!'], '(through the smile) That\'s what I thought.'); warm(20); return note('Min-ho is the most cheerful boy in Building 14! It says so across him!');
    }
    if (S.strike) return say('min', 'Is that the same moon? There\'s one behind the cloud. I saw it go in.');
    if (f.min) return say('min', 'I\'m doing it. This is me doing it.');
    f.min = 1; await say('min', 'I\'m not hiding. I\'m looking at the back of the city. It\'s only wood. It says "this side: city" so they don\'t get it wrong.', 'They\'ve done four other buildings. Look, they cross them out.');
    if (is('mine')) await say('min', 'Mr. Oh said you wrote it down as you. That it was you who said it.', 'You didn\'t say it. I said it. You were just standing there.'); else await say('min', 'I heard about the box. You left it empty. And Leader Ri said it got lost.', 'I didn\'t know that you could just leave it empty.');
    await ask('min', 'Have you still got it? In the umbrella?', ['It\'s a very healthy umbrella!', 'I love my umbrella!', 'What a lovely evening for umbrellas!']); await say('min', 'Good. There\'s going to be wind. Not now. After.', 'I\'ll come round and smile. Do I use the teeth? I\'ve got one missing.');
    warm(30); note('You found Min-ho! He is on his way to being delighted!');
  },
  async prop() {
    const f = S.f; if (f.lamp) return say('prop', 'Fourteen, wasn\'t it? I want it back with the same number on.');
    await say('prop', 'Lantern? Name. No, don\'t tell me your name, tell me a number. Fourteen. You\'re Fourteen.', 'That\'s a genuine festival lantern. There\'s a bulb inside. No flames, please. There\'s a rule about flames near lanterns.');
    await ask('prop', 'Sign here to say that it\'s yours, and here to say that it isn\'t.', ['I\'m happy to sign both!', 'It\'s mine! It isn\'t!', 'What beautiful paperwork!'], 'Everyone stops there. Just do the second one first.');
    await say('prop', 'Forty lanterns, forty stars, one moon, one city. I\'ve carried this city up more stairs than I can count.', 'You get fond of it. Then you go home, and yours isn\'t lit.'); f.lamp = 1; give('lamp'); warm(20); Snd.fx('ok'); note('You have a lantern! It is yours until ten to eleven!');
  },
  gen() { note('The generator. All the electricity that Building 14 has been saving up is here tonight, for the bulbs.'); },
  card() { note('Twenty-six more neighbors! They are flat, but they are very steady.'); },
  flat() { note('"9, 11, 12, 13, 14." Each building had the happiest night of its life. They have been crossed off.'); },
  coats() { note('Three coats, out to dry. They have frozen into the shape of people having a good time.'); },
  tank() { note('The water tank. If you knock on it, it says how much water there is. Bong!'); },
  hill() { note('The house on the hill. You have been inside. It was wonderful, and you did not notice anything.'); }
};

async function darkGran() {
  const f = S.f;
  if (f.pak) return X.sit();
  if (f.gdone) return say('gran', 'Go on round the others. I\'m not going anywhere. I\'ve got my reading.');
  if (!f.blit) {
    if (!f.gtalk) {
      await chat('gran', is('mine') ? 'There you are. I had to look past that star all evening.' : 'Come here. Your hands are like ice again.', [['It\'s so dark. Even downstairs.', ['It\'s night. It\'s been night the whole time. You just couldn\'t see it for the lights.']], ['Were you really crying?', ['Yes.', 'They asked for happy ones. I just had the ones I had.']], ['I went in the house on the hill. There\'s nobody there.', ['…No. I don\'t suppose there is.', 'All my life I\'ve kept my voice down for them.']]].concat(is('told') ? [['I wrote it down, Grandma. What Min-ho said.', ['I know you did.', 'I\'m not going to tell you that it\'s all right. I\'m going to sit here with you.']]] : []), '(Sit down next to her.)');
      f.gtalk = 1;
    }
    await say('gran', 'Now. Have you got anything stiff? Paper, or card. Something nobody needs.'); await foldTask(); lose('cert');
    await say('gran', 'That\'s the first use anybody\'s had from one of those since the last one.', 'And a candle end. I\'ve always got a candle end. Where are those things that aren\'t matches?'); await windTask(); f.blit = 1; Snd.fx('pop'); render(1); await wait(1400); save();
    await say('gran', 'There. Now I can see who I\'ve been sitting with.');
  }
  await say('gran', 'My turn. It\'s up my sleeve. Your grandfather left it under the kettle, the last winter. I\'ve never been able to make it out. He pressed so lightly.'); await letterTask();
  await say('gran', '…He knew that I knew.', 'Forty years I did that face for him. "Oh! Where did all this water come from?"', 'And he was doing his for me.'); await say('gran', 'Wrap it round the light, Bora. The writing side out.');
  f.gdone = 1; S.far = Math.max(S.far, 0); render(1); await wait(1600); await say('gran', 'Take yours round to the others. They\'ll have something on them. Everybody does.');
}
async function darkJin() {
  const f = S.f; if (!f.gdone) return say('jin', 'Can\'t see my own hands. First time tonight they\'ve looked clean.'); if (f.jdone) return say('jin', f.pak ? 'It\'s a good light. That one there\'s crooked. Leave it.' : 'Eight thousand mornings. I\'ll be late for tomorrow\'s, I think.');
  const hill = ['There\'s nobody at the house. The buns just get old.', ['…Nobody.', 'Twenty-two years. That\'s eight thousand mornings. I used to lie awake wondering if they were sweet enough.', 'Right. Well. Tomorrow I\'m going to miscount. I\'m going to miscount like you\'ve never seen.']];
  await chat('jin', 'Bring that here. That\'s a real one. Look at it, it can\'t keep still.', [hill, ['Why do you always count wrong?', ['I don\'t. I count right, and I say it wrong.', 'Forty for the form. The other one falls down the stairs, and there\'s generally somebody on the stairs.']], ['Were you scared, when they filmed you?', ['Of the lens? No. I was scared of the fish. If I\'d sneezed, that was the whole ocean gone.']]], '(Look at the tin.)', hill);
  await say('jin', 'I\'ve only got this. Flour tin. They didn\'t want it, it isn\'t shiny. Here\'s a skewer. Put some holes in it, and I\'ll count.'); await tinTask(); f.jdone = 1; S.far = Math.max(S.far, 0); render(1); await wait(1400);
  await say('jin', S.holes.length === 8 ? 'Eight. Exactly eight. I\'ll say it was seven.' : `${S.holes.length}. I counted properly that time. Don't tell anyone I can.`);
}
async function darkRi() {
  const f = S.f; if (!f.gdone) return say('ri', 'I\'m not writing anything. I haven\'t got the light for it.'); if (f.rdone) return say('ri', f.pak ? 'I can read it from here. It\'s much shorter than I thought.' : 'You can see all the way through it now.');
  const a = await ask('ri', 'It leaves a mark, that sticker. Round the mouth. Does it show?', ['A bit.', 'No.']); await say('ri', a ? 'You\'re a bad liar, Bora. I\'ve got that down somewhere.' : 'Good. I\'d hate to think there was nothing to see.');
  if (is('told')) {
    await chat('ri', 'You haven\'t asked me where he is.', [['Where is he?', ['I don\'t know. That\'s true. They don\'t tell the person with the clipboard. That\'s what the clipboard is for, so you\'ve something to hold when you don\'t know.', 'I told his father that he\'d been picked for something. He thanked me.']], ['I wrote it.', ['You wrote down what you heard. I read it. I could have been slower at reading.', 'I\'ll be holding my half of it. I can\'t hold yours for you. I would.']], ['(Say nothing.)', ['…Yes. That\'s what I do, too.']]], '(Stay there a minute.)');
  } else if (is('blank')) {
    await chat('ri', 'It\'s odd. I keep going to hold the clipboard.', [['I\'m sorry about the box.', ['Don\'t be. It\'s the only one I ever liked reading.']], ['Why did you say you\'d lost it?', ['Somebody had to have lost it. I\'ve nice handwriting and no children. It seemed tidy.']], ['Does it feel lighter?', ['My arm\'s cold, where the band was. I never knew it was keeping me warm.', 'The new one came at ten. I heard them on the stairs. Same name. Be kind to them, will you? They\'ll be terrified.']]], '(Look at what they\'re holding.)');
  } else if (is('cheerful')) {
    await chat('ri', '"Cheerful," you put.', [['It was only a box.', ['It is only a box. That\'s how they get us to put people in it.']], ['I thought it would help him.', ['It did. He\'s here. Look at him, over there, being here.', 'It cost him his face for an evening. I\'ve seen people charged more.']], ['He hates it.', ['I know. I saw when I pinned the sash on. He asked me whether it was flammable.']]], '(Look at what they\'re holding.)');
  } else {
    await chat('ri', '"It was me. I said it." Eleven years I\'ve had that form, and nobody ever put themselves on it.', [['What happens now?', ['Mostly, they leave a space where you were, and wait for you to get out of it.', 'So don\'t. Keep standing in it. Stand in it with your elbows out.']], ['Can you see me?', ['Yes. I\'m looking right at you. I\'m making a point of it.']], ['I\'d write it again.', ['I know you would. That\'s what frightened me. Give me a minute.']]], '(Look at what they\'re holding.)');
  }
  await say('ri', 'There\'s another page. There always was. One for what I put, and one for what I saw.', is('blank') ? 'It was in my shoe when they took the rest.' : 'It lives behind the form. In eleven years nobody has turned it over.'); await pageTask(); f.rdone = 1; render(1); await wait(1400); await say('ri', 'I thought that I\'d burn it one day.', 'It\'s better like this. It\'s the same fire, but you can read by it.');
}
async function darkMin() {
  const f = S.f, told = is('told');
  if (!f.gdone) return told ? note('Min-ho\'s kite. It was left at your door.') : say('min', is('cheerful') ? 'I think it\'s stopping. This side\'s stopped.' : 'There are loads of them. Stars. The other ones were in front.'); if (f.kdone) return told ? note('') : say('min', f.cut ? 'I can still see it. That one. No, that\'s a star. That one.' : 'It\'s still pulling. You can feel it wanting to.');
  if (told) {
    await say('bora', 'It\'s his. It was outside the door this morning, with the string wound up properly.', 'He asked me to keep it until there was wind.', 'There\'s wind.');
  } else {
    if (is('cheerful')) await say('min', 'It\'s gone. Feel. That\'s just my mouth, that\'s where it normally goes.', 'It was easier being hungry.');
    if (is('mine')) await say('min', 'They kept saying "nobody" when they meant you. I kept looking to see who nobody was.');
    await say('min', 'It\'s windy. I checked. You lick a finger, and the cold side\'s where it\'s from.');
    const nob = ['Nobody.', ['Nobody?', 'But it\'s all lit up. So we were all being quiet for nobody.', 'That\'s a lot of buns, for nobody.']]; await chat('min', 'What was in there? You never said.', [nob, ['A table for forty.', ['Who sits at it?']], ['Your kite. On a hook, with a label.', ['They hung it up? Properly?']]], '(Open the umbrella a little.)', nob);
    await say('min', 'You kept it dry!', 'That man\'s string is still on it. The man on the bench. He said it was too long for him.');
  }
  const c = await ask(told ? 'bora' : 'min', told ? 'It needs a light on the tail, and somebody to hold the string.' : 'It wants something on its tail, or it spins. Can we put a light on it? They\'ll just think it\'s a star.', ['Tie the light on.']); void c;
  await kiteTask(S.form); f.kdone = 1; render(1);
  const k = await ask(told ? 'bora' : 'min', told ? 'The string is pulling.' : 'It wants to go. It\'d go a lot further without us.', ['Tie on Uncle Pak\'s letter, and let go.', 'Let go.', 'Keep hold of it.']);
  if (k < 2) { f.cut = 1; if (!k) { lose('letter'); f.sent = 1; } Snd.fx('peel'); render(1); $('#panel').innerHTML = ''; await wait(2600); await say(told ? 'bora' : 'min', told ? (k ? 'It\'s over the river now.' : 'It\'s over the river. It\'s going the right way.') : k ? 'Look at it. It isn\'t even looking back.' : 'Where\'s it for?'); if (!told && !k) { const w = await ask('min', 'Where\'s it for?', ['His daughter.', 'Wherever the wind stops.']); await say('min', w ? 'That\'s a long way. It\'s got a good tail, though.' : 'Then it knows where it\'s going. It\'s got her name on.'); } }
  else await say(told ? 'bora' : 'min', told ? 'He can let it go himself. I\'ll tie it here till then.' : 'Yes. We\'ll tie it to the pipe. It can stay up while we do.');
}
async function darkOh() {
  const f = S.f; if (!f.gdone) return say('mrs', 'Is it all right to stop now? Would you tell us if it was?'); if (f.odone) return say('oh', 'We\'ll keep his cup where it was. We just wanted to know whose it was.');
  if (!(f.jdone && f.rdone && f.kdone)) return say('oh', 'You go round the others first. We\'re… working out how to ask something.');
  await say('oh', 'Can we ask you something? We\'ve been wanting to ask ever since we\'ve always lived here.'); await say('mrs', 'There was a cup in the sink. It was still wet. And a cap on the hook.');
  const a = await ask('mrs', 'Whose flat is it?', ['Uncle Pak\'s.', 'He was always on the bench. He heard that it would rain.', 'It\'s yours now.']);
  if (a === 0) await say('mrs', 'Pak.'); else { await say('mrs', a === 1 ? 'What was he called?' : 'It is. We know. But what was he called?'); await ask('mrs', 'We\'d like to be able to say it.', ['Uncle Pak.']); await say('mrs', 'Pak.'); }
  await say('mrs', 'We\'ve been calling him Sorry. We say it whenever we use the cup.'); await say('oh', 'This is off his shelf. A jam jar, with a bit of candle in it. We thought it ought to come up. We didn\'t know why until just now.');
  await say('gran', 'That\'s his stool, there. Under where the flowers were.', 'Bora. Have you got his umbrella?'); await umbrellaTask(); lose('umb'); f.odone = 1; f.pak = 1; S.far = Math.max(S.far, 0); render(1); $('#panel').innerHTML = ''; await wait(3600); await remember(); await say('gran', 'Come and sit down, Bora.');
}

async function hit(id, el) {
  if (id.startsWith('stk:')) return S.next === 'morning' ? 0 : peel(el);
  if (busy || !D[id] || S.next === 'morning') return; busy = true; const my = run; Snd.init();
  const b = $('#bora'); S.bx = spot(id); b.style.transform = `translate(${S.bx}px,582px)`; b.classList.add('walk'); follow(); await wait(480); if (my !== run) return;
  await D[id](); if (my !== run || S.next === 'end') return; busy = false; render(); save();
}
$('#scroll').addEventListener('click', e => { const h = e.target.closest('[data-h]'); if (h) hit(h.dataset.h, h); });
$('#scroll').addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const h = e.target.closest('[data-h]'); if (h) { e.preventDefault(); hit(h.dataset.h, h); } });
hudStk.forEach(k => { const e = $('#' + (k === 'joys' ? 'panel' : k)); e.addEventListener('click', ev => { if (S.hudp) { ev.preventDefault(); handBack(k); } }); });
$('#snd').addEventListener('click', () => { if (S.hudp) return; const on = Snd.toggle(); $('#snd').textContent = on ? 'Music on' : 'Music off'; $('#snd').setAttribute('aria-pressed', on); });

async function start(state) {
  run++; const my = run; S = state; busy = true; $('#full').innerHTML = ''; closeOv(); $('#fade').hidden = true; note(''); oldJoys = []; $('.wx b').textContent = 'Festive'; document.body.className = ''; document.querySelectorAll('.gone,.take,.rip').forEach(e => e.classList.remove('gone', 'take', 'rip'));
  Snd.init(); Snd.play('lantern'); if (Snd.ctx) { Snd.ctx.resume(); Snd.mus.gain.setTargetAtTime(S.dark || S.ret.includes('snd') ? 0 : .5, Snd.ctx.currentTime, .1); ['statG', 'rainG'].forEach(g => Snd.lev(g, 0)); Snd.lev('windG', S.dark ? .05 : 0); }
  if (S.next === 'end') return end(); if (S.next === 'morning') return X.morning();
  render(1); $('#panel').innerHTML = ''; follow();
  if (S.next && X[S.next]) { await X[S.next](); if (my !== run || S.next === 'end') return; if (S.next === 'open') S.next = ''; }
  busy = false; render(); if (S.hudp && S.ret.length === total() - 1) { note(`This is the last sticker. It is number ${total()}. Thank you for coming, and good night!`); hud(); } save();
}
// Act five decides this. Played alone, this act asks.
function formPage() {
  const O = [['blank', '(Leave it empty.)'], ['cheerful', '"Cheerful."'], ['told', 'What he really said.'], ['mine', '"It was me. I said it."']];
  $('#full').innerHTML = `<div id="form"><div><p>Earlier this evening the lights went out, and you had a form on your knee. Nobody was looking.</p><div class="box">Flat 502. Min-ho. Is he happy?<b></b></div>${O.map(o => `<button data-f="${o[0]}">${o[1]}</button>`).join('')}<small>This happens at the end of act five. Your answer changes who is on the roof.</small></div></div>`;
  $('#full').scrollTop = 0; $('#form').querySelectorAll('button').forEach(b => b.onclick = () => start(fresh(b.dataset.f)));
}
function title() {
  const old = saved(); run++; document.body.className = ''; closeOv(); if (Snd.ctx) { Snd.lev('rainG', 0); Snd.lev('windG', 0); }
  const go1 = old && old.f && old.f.met && !['end', 'done'].includes(old.next);
  $('#full').innerHTML = `<div id="title"><svg class="bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${R(0, 0, 1200, 800, '#ffb691')}${[...Array(18)].map((_, i) => `<path d="M600 640L540-500h120z" fill="#ffc9a8" transform="rotate(${i * 20} 600 640)"/>`).join('')}${C(600, 610, 190, '#ffe58a')}${smile(600, 510, 3)}
    ${[-40, 60, 160, 260, 860, 960, 1060, 1150].map((x, i) => { const h = 200 + (i * 71) % 130; return R(x, 760 - h, 94, h, ['#e9897f', '#7bd0c0', '#c86bffaa', '#ff6f91'][i % 4]) + [...Array(12)].map((_, k) => R(x + 12 + k % 3 * 26, 760 - h + 16 + (k / 3 | 0) * 38, 15, 20, '#fff8d8', 2)).join(''); }).join('')}${R(0, 750, 1200, 60, '#8a5c3b')}
    ${[80, 200, 330, 870, 1000, 1120].map((x, i) => stageLamp(x, 380 + i % 2 * 40, ['#ff7a5c', '#ffb52e', '#ff6f91'][i % 3], 1.3)).join('')}${G(330, 774, `<g transform="scale(.95)">${Who.jin()}</g>`)}${G(440, 774, `<g>${Who.min()}</g>`)}${G(580, 774, `<g transform="scale(1.12)">${Who.bora()}</g>`)}${G(720, 774, Who.ri())}${G(830, 774, Who.nabi())}</svg>
    <div><h1>Lantern Night</h1><div class="ko">평양의 아침 · A cozy tale, act six</div><p>Hang the moon, wave your lantern and be filmed having the happiest night of your life.</p>
    <div class="row">${go1 ? '<button id="cont">Continue happily</button>' : ''}<button id="new1">Begin happily</button></div></div></div>`;
  $('#new1').onclick = formPage; if ($('#cont')) $('#cont').onclick = () => start(old);
}
function end() {
  document.body.className = ''; document.querySelectorAll('.gone').forEach(e => e.classList.remove('gone')); Snd.lev('windG', 0); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, .1); Snd.fx('ok');
  const rows = [['Weather', 'Festive'], ['Residents present', '40 of 40'], ['Special Guests', '1, for the first time'], ['Lantern waves', 'All, together'], ['Moons', '1'], ['Fireworks', 'To be added'], ['Electricity', 'All of it'], ['Tears', 'Happy ones'], [{ blank: 'Leader Ri', cheerful: 'Most cheerful resident', told: 'Min-ho', mine: 'Bora' }[S.form], { blank: 'As before', cheerful: 'Min-ho', told: 'Present. See sticker', mine: 'Nobody by that name' }[S.form]], ['Times you hesitated', S.hes ? `${S.hes}, noted` : '0, noted'], ['Lanterns', '40 out, 40 in'], ['Stickers returned', `${total()} of ${total()}. Thank you!`], ['Matches', 'Returned'], ['After the festival', 'Nothing']];
  $('#full').innerHTML = `<div id="end"><h1>A perfect festival!</h1><p>The week is complete. Everyone had the happiest night of their lives, and it ended at ten to eleven.</p><dl>${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl><p>Tomorrow will be the same, by popular demand.</p><button id="re">Have the same day again</button></div>`;
  $('#full').scrollTop = 0; $('#re').onclick = () => { run++; X.morning(); };
}
title();
