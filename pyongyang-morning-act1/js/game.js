const KEY = 'pyongyang-morning-act1-v2';
const fresh = () => ({ scene: 'apt', day: 1, night: false, dark: false, warm: 100, hes: 0, peel: 0, temp: 11, bx: 330, inv: [], f: {}, next: 'open', land: '' });
let S = fresh(), busy = false, run = 0;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
const note = (t) => { const n = $('#note'); n.textContent = t; n.classList.remove('new'); void n.offsetWidth; if (t) n.classList.add('new'); };
const warm = (n) => { S.warm += n; hud(); };
const has = i => S.inv.includes(i), give = i => { if (!has(i)) S.inv.push(i); }, lose = i => S.inv = S.inv.filter(x => x !== i);
const never = () => new Promise(() => {});

const NAMES = { gran: ['Grandma Sun-hee', '선희 할머니'], pak: ['Uncle Pak', '박 아저씨'], ri: ['Leader Ri', '리 인민반장'], nabi: ['Nabi', '나비'], ok: ['Comrade Ok', '옥 동무'], cha: ['Mr. Cha', '차 선생'], baek: ['Mrs. Baek', '백 아주머니'], spk: ['The loudspeaker', '방송'], bora: ['Bora', '보라'] };
const ITEMS = {
  kettle: ['Kettle', () => S.f.pumped ? 'A full kettle. It weighs exactly as much as before, which is how you know the water is pure.' : 'A cheerful yellow kettle. It is almost full, in the sense of being a kettle.'],
  cert: ['Barley (certificate)', () => S.f.tea ? '"With gratitude for your barley, which was enjoyed by a Special Guest." It has already been tea once.' : 'A certificate. "With gratitude for your barley, which was enjoyed by a Special Guest."'],
  umb: ['Your umbrella', () => 'The handle is marked ㅂ. That is for Bora. It has always been for Bora.'],
  rain: ['Kettle', () => 'The kettle.'],
  btn: ['Spare button', () => 'A brass button, from Grandfather\'s coat. The coat was needed elsewhere.'],
  candle: ['Candle end', () => 'Half a candle. The other half was enjoyed by the electricity.'],
  match: ['Matches', () => S.f.tea ? 'One match. You had two, and one was a big success.' : 'Two matches. One to light it, and one for when that doesn\'t.'],
  letter: ['Uncle Pak\'s letter', () => 'A very happy letter, from a fellow resident to a comrade. It feels like two pages. You only helped with one.'],
  coup: ['Sugar coupon', () => '"Good for one lump of sugar." The date has been changed eleven times.'],
  stamp: ['Stamp', () => 'A stamp with the house on the hill on it. You are asked not to lick that side.'],
  ration: ['Ration', () => 'Corn, 500 g. You could close your hand around it, but it would be disrespectful.'],
  back: ['Returned letter', () => 'It is stamped "No such sender." It has been opened and closed again, very neatly.'],
  sugar: ['Sugar', () => 'One lump of sugar, wrapped in a coupon.'],
  grain: ['A twist of paper', () => 'Barley. About three cups of it.']
};

function joys() {
  const f = S.f, j = (id, todo, ok, txt) => [ok ? txt : todo, ok ? 1 : 0, id];
  const post = j('let', f.letter ? 'Post Uncle Pak\'s letter' : 'Help Uncle Pak with a letter', f.posted, 'Write to nobody in particular');
  if (S.day === 1) return [
    j('ex', 'Enjoy the morning exercises', f.exer, 'Be warm'),
    j('por', 'Dust the portraits', f.portraits, 'Dust the portraits'),
    j('bar', 'Get the barley from the jar', f.cert, 'Read about the barley'),
    j('mat', 'Borrow a match from a neighbor', f.match, 'Own two matches'),
    j('pum', 'Fill the kettle at the pump', f.pumped, 'Show the kettle to the pump'),
    ...(f.letter ? [] : [post]),
    ...(f.hunt && f.hunt < 4 ? [j('cat', 'Find Nabi: ' + CLUE[f.hunt])] : []),
    j('rat', 'Fetch the ration from the shop', f.ration, 'Receive 500 g'), ...(f.letter ? [post] : []),
    j('rad', 'Help Uncle Pak with his radio', f.radio, 'Admire Uncle Pak\'s radio'),
    j('tea', 'Make Grandma a hot cup of tea', f.tea, 'Give Grandma a cup')
  ];
  return [j('gm', 'Say good morning to everyone', f.riDone, 'Enjoy the flowerbed'), ...(f.riDone ? [j('sho', 'Visit Comrade Ok', f.sugar, 'Look at the shelf')] : []), j('sit', 'Sit with Grandma', f.end, 'Sit indoors')];
}
const CLUE = ['', 'somewhere that is always about to move', 'beside something she can\'t have', 'where one waits one\'s turn'];
const PLACE = { apt: ['Apartment 302', '302호'], landing: ['The third floor', '3층'], lobby: ['The lobby', '1층'], yard: ['The courtyard', '마당'], shop: ['The People\'s Shop', '인민 상점'] };
const SCENE = { apt: aptScene, landing: landingScene, lobby: lobbyScene, yard: yardScene, shop: shopScene };
const MARKS = { apt: aptMarks, yard: yardMarks,
  landing: { d301: [125, 120], d302: [327, 120], d303: [529, 120], down: [880, 226] },
  lobby: { out: [84, 116], post: [237, 176], photo: [238, 46], lift: [615, 90], up: [860, 160], nabi: [615, 58] },
  shop: { leave: [81, 116], ok: [880, 188], q3: [340, 478], nabi: [230, 452] } };
const footY = () => S.scene === 'apt' ? 578 : 582;
let oldJoys = {};
function hud() { $('#wnum').textContent = S.warm + '%'; $('#wbar').style.width = Math.min(230, S.warm * .9) + '%'; }

function idle() {
  const all = joys(), p = $('#panel'), nd = all.filter(a => a[1]).length, j = [...all.filter(a => a[1]).slice(-2), ...all.filter(a => !a[1]).slice(0, 3)], more = Math.max(0, nd - 2);
  const hood = ['gran', 'pak', 'ri', 'nabi', 'baek', 'cha', 'ok'].filter(w => !(w === 'pak' && S.day === 2) && !({ baek: !S.f.baek1, cha: !S.f.cha1, ok: !S.f.queued })[w]);
  p.className = ''; p.innerHTML = `<div class="idle"><h2>${PLACE[S.scene][0]}<small>${PLACE[S.scene][1]}</small></h2>`
    + (S.dark ? '' : `<div><h3>Today's joys</h3><ul>${more ? `<li class="ok">${more} other ${more > 1 ? 'joys' : 'joy'}</li>` : ''}${j.map(a => `<li class="${a[1] ? 'ok' : ''} ${oldJoys[a[2]] && oldJoys[a[2]] !== a[0] ? 're' : ''}">${a[0]}</li>`).join('')}</ul>`
      + (S.day === 2 ? `<h3>Yesterday</h3><ul>${['Received 500 g', 'Wrote to nobody', 'Enjoyed the flowerbed alone', 'Drank tea'].map(t => `<li class="ok">${t}</li>`).join('')}</ul>` : '') + '</div>'
      + `<div><h3>Your neighbors <span>(${hood.length} of ${hood.length})</span></h3><div class="hood">${hood.map(w => `<figure>${bust(w)}${NAMES[w][0]}</figure>`).join('')}</div>`)
    + (S.dark ? '<div>' : '') + `<h3>Your bag</h3><div class="bag">${S.inv.length ? S.inv.map(i => `<button data-item="${i}">${ITEMS[i][0]}</button>`).join('') : '<span>Room for more!</span>'}</div></div>`
    + (S.dark ? '' : '<button class="link full" id="again">Start the day again</button>') + '</div>';
  all.forEach(a => oldJoys[a[2]] = a[0]);
  p.querySelectorAll('[data-item]').forEach(b => b.onclick = () => { Snd.fx('pop'); note(ITEMS[b.dataset.item][1]()); });
  const a = $('#again'); if (a) a.onclick = () => title();
}
const scrollTalk = () => { if (innerWidth < 960) $('#panel').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
function talkBox(who, text, late) {
  $('#panel').innerHTML = `<div class="talk"><div class="top">${bust(who, 'face')}<div class="who">${NAMES[who][0]}<small>${NAMES[who][1]}</small></div></div><p></p><p class="late" hidden></p><div class="ch" style="display:grid;gap:12px"></div></div>`;
  $('#panel p').textContent = text; scrollTalk(); Snd.fx(who === 'ok' ? 'okc' : who); return $('#panel .ch');
}
async function say(who, ...lines) {
  for (const t of lines) {
    const c = talkBox(who, t); c.innerHTML = '<button>Next</button>'; const b = c.firstChild; b.focus({ preventScroll: true }); await press(b); b.remove(); Snd.fx('pop');
  }
}
// Every option agrees. If you take too long, somebody notices.
async function ask(who, text, opts, late) {
  const c = talkBox(who, text), my = run; let tm;
  const pick = await new Promise(r => {
    const put = (o, only) => { c.innerHTML = (late && !only ? '<div class="timer"><i style="animation-duration:15s"></i></div>' : '') + o.map((_, i) => `<button data-i="${i}"></button>`).join(''); c.querySelectorAll('button').forEach((b, i) => { b.textContent = o[i]; b.onclick = () => { clearTimeout(tm); r(i); }; }); };
    put(opts);
    if (late) tm = setTimeout(() => { if (my !== run) return; S.hes++; Snd.fx(who); const l = $('#panel .late'); l.textContent = late; l.hidden = false; put([opts[0], opts[0], opts[0]], 1); }, 15000);
  });
  c.innerHTML = ''; Snd.fx('pop'); return pick;
}

function goal() {
  const f = S.f, c = S.scene, day2 = S.day === 2;
  if (S.dark) return f.blackout ? ['window'] : [];
  // where in the building the next thing is, then the way there
  const at = (scene, ...ids) => {
    if (c === scene) return ids;
    const o = ['apt', 'landing', 'lobby', 'yard', 'shop'], up = o.indexOf(scene) < o.indexOf(c);
    return up ? [{ landing: 'd302', lobby: !day2 && f.radio && !f.lifted ? 'lift' : 'up', yard: 'home', shop: 'leave' }[c]] : [{ apt: 'door', landing: 'down', lobby: 'out', yard: 'shop' }[c]];
  };
  if (day2) return !f.baek2 ? at('landing', 'd301') : !f.cha2 ? at('landing', 'd303') : !f.photo ? at('lobby', 'photo') : f.back !== 2 ? at('lobby', 'post') : !f.riDone ? at('yard', 'ri') : !f.sugar ? at('shop', 'ok') : !f.rainw ? at('apt', 'sill') : at('apt', !f.grain || f.poured ? 'gran' : 'stove');
  if (!f.greeted) return ['gran']; if (!f.exer) return ['speaker']; if (!f.portraits) return at('apt', 'portraits');
  if (!f.kettle || !f.cert) return at('apt', ...[!f.kettle && 'stove', !f.cert && 'jar'].filter(Boolean));
  if (!f.asked) return at('apt', 'gran');
  if (!f.match) return at('landing', !f.baek1 || has('candle') ? 'd301' : 'd303');
  if (!f.pumped) return at('yard', 'pump'); if (!f.letter) return at('yard', 'pak');
  if (!f.queued) return c === 'shop' ? (f.sentBack ? ['q3'] : ['ok']) : at('shop');
  if (f.hunt && f.hunt < 4) return (S.miss || 0) < 3 ? [] : at({ 1: 'lobby', 2: 'yard', 3: 'shop' }[f.hunt], 'nabi');
  if (!f.ration) return at('shop', 'ok'); if (!f.posted) return at('lobby', 'post'); if (!f.radio) return at('yard', 'pak');
  return at('apt', has('ration') || f.tea ? 'gran' : 'stove');
}
function render(keepPanel) {
  document.body.classList.toggle('dark', S.dark); document.body.classList.toggle('quiet', !!S.f.quiet);
  const m = MARKS[S.scene], sc = $('#scroll'), sl = sc.scrollLeft;
  sc.innerHTML = `<svg viewBox="0 0 1000 600" role="group" aria-label="${PLACE[S.scene][0]}">${SCENE[S.scene](S)}<g id="bora" style="${S.dark && S.scene === 'yard' ? 'filter:brightness(.4);' : ''}transform:translate(${S.bx}px,${footY()}px)" pointer-events="none"><g class="bob">${S.day === 2 && S.scene === 'yard' && S.f.umbrella ? brolly() : ''}${Who.bora()}${S.temp < 12 && !S.f.lit ? fog(24, -104) : ''}</g></g>${busy || S.f.quiet && !goal().length ? '' : goal().map(k => m[k] ? mark(...m[k]) : '').join('')}</svg>`;
  sc.scrollLeft = sl; S.land = ''; hud(); if (!keepPanel) idle();
}
function follow() { const sc = $('#scroll'), w = sc.scrollWidth; if (w > sc.clientWidth + 4) sc.scrollTo({ left: S.bx / 1000 * w - sc.clientWidth / 2, behavior: 'smooth' }); }
const SPOT = { door: 120, window: 250, sill: 250, thermo: 420, portraits: 440, speaker: 790, calendar: 800, jar: 830, stove: 800, gran: 440, table: 430, home: 130, banner: 480, pump: 420, bench: 540, pak: 560, radio: 760, nabi: 770, tree: 900, ri: 350, hill: 900, shop: 440, d301: 230, d302: 330, d303: 430, lspk: 620, lwin: 650, down: 800, out: 130, post: 240, photo: 240, d101: 470, lift: 600, up: 740, leave: 130, shelf: 420, list: 620, spike: 640, ok: 760, scale: 640, q1: 610, q2: 500, q3: 270 };

// ---- stickers ----
const PEEL = { water: 'There is water under the water. Please leave it.', steam: 'The steam is holding the cup together. Please leave it.', sun: 'That is the sun. It comes off, but it should not.', deg: 'It is 22 degrees all the way down.', flame: 'Careful! It is hot. It says so on the back.', flower: 'There is nothing under the flowerbed. Please stop checking.', go: 'It is moving. The sticker would not lie to you, and it is the only part that could.', fresh: 'Under the freshness there is plaster. Plaster is always fresh.' };
function peel(el) {
  if (el.classList.contains('off')) return; const id = el.dataset.h.slice(4); el.classList.add('off'); Snd.fx('peel'); S.peel++;
  const c = ov.hidden ? null : ov.querySelector('.cap'); if (c) c.textContent = PEEL[id]; else note(PEEL[id]);
  setTimeout(() => { el.classList.remove('off'); Snd.fx('pop'); }, 2200);
}
function peelable(root) { root.querySelectorAll('.stk').forEach(e => { e.onclick = () => peel(e); e.onkeydown = k => { if (k.key === 'Enter') peel(e); }; }); }

// ---- the story ----
const X = {
  async open() {
    await say('spk', 'Good morning, happy residents of Building 14! Today\'s weather is sunny. Tomorrow\'s weather has also been approved.', 'Breakfast was delicious.');
    note('Grandma is up. Say good morning, and mean it!');
  },
  async inspect() {
    S.f.ri1 = 1; Snd.fx('knock'); await wait(700); render(1);
    await say('ri', 'Household inspection! It\'s only a social call. I\'ve brought the form.', 'The portraits… straight. Not a mote. I\'ll put Adequate.', 'And the room is, let me see…');
    S.f.deg = 1; S.land = 'deg'; render(1); Snd.fx('ok');
    const a = await ask('ri', '…twenty-two degrees. So warm that you should both keep your coats on.', ['We were about to open a window!', 'Some nights it\'s nearly twenty-three!', 'I\'m wearing two coats, for joy!'], 'Take your time, Bora. I\'m only writing down how long.');
    if (a === 1) await say('ri', 'Don\'t say twenty-three. Then I\'d have to go and get the other form.');
    const b = await ask('ri', 'And Comrade Pak, downstairs. He\'s cheerful?', ['Extremely cheerful!', 'He\'s cheerful in a quiet way!', 'So cheerful he never leaves his radio!'], 'It\'s only a box on the form. It wants a word in it.');
    S.f.told = b;
    await say('ri', ['Extremely. Good. I\'ll write that down.', 'Quiet. How do you spell… no. I know how to spell it.', 'His radio. Yes. He does love that radio.'][b], 'Broadcast at eight tonight. There will be electricity for it.');
    warm(40); S.next = 'evening'; save(); await X.evening();
  },
  async evening() {
    S.dark = false; S.f.blackout = 0; S.f.sill = 0; await curtain('That evening');
    Object.assign(S, { night: true, dark: false, scene: 'yard', temp: 5, bx: 560 }); render(1); note('The whole building has come down to enjoy the broadcast!');
    await say('ri', 'Everybody\'s here. Twenty-four of twenty-four, counting the cat. We are counting the cat.');
    await say('pak', 'She plays, Leader Ri. Clear as a bell. Bora fixed her.');
    await say('spk', 'Good evening, happy residents of Building 14! The harvest has been counted, and it is higher than the number.', 'You may respond as you feel.');
    await applauseTask();
    S.dark = true; note(''); Snd.fx('click'); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(0, Snd.ctx.currentTime, .03); Snd.lev('windG', .16, 2); render(1);
    $('#panel').innerHTML = ''; await wait(3200);
    await say('pak', 'Well. My hands are warm, anyway.');
    await chat('pak', ['Stay a minute. Nobody can see who\'s standing with who.', 'Anything else?', '(Say good night.)'], [
      ['Will she get your letter?', ['No.', 'But somebody has to read it before they can send it back. So that\'s one person.']],
      ['Is it really going to rain?', ['By morning. You can smell it, if you stand still.', 'We don\'t often get to stand still.']],
      ['Why did you paint the step?', ['So you wouldn\'t fall.', 'It isn\'t complicated.']]]);
    await say('pak', 'I gave the boy in 502 my kite string this morning. He says all he needs now is a hill.', 'Go up to your grandmother. Mind the fourth step.');
    note(''); $('#panel').innerHTML = ''; await darkClimb();
    S.next = 'night'; save(); await X.night();
  },
  async night() {
    Object.assign(S, { night: true, dark: true, scene: 'apt', temp: 5, bx: 430 }); S.f.blackout = 0; S.f.sill = 0; S.f.kettle = 1; give('kettle'); render(1); note(''); $('#panel').innerHTML = '';
    if (Snd.ctx) Snd.mus.gain.setTargetAtTime(0, Snd.ctx.currentTime, .03); Snd.lev('windG', .16, 1); await wait(900);
    await say('gran', 'There you are. I counted your steps.', 'Come here by the candle. Your hands are… no, they\'re warm. Was it a good sentence?');
    await chat('gran', ['Well? Nobody\'s listening. Say something.', 'What else?', '(Sit with her.)'], [
      ['The pump was dry, Grandma.', ['I know. I carried that kettle down there every morning for two years before you did.']],
      ['Uncle Pak says it\'s going to rain.', ['He said that out loud? To you?', 'He\'s never been careful. It\'s what I like about him.']],
      ['What was Grandfather like?', ['He could smell rain. He\'d put the kettle out on the sill at night, and in the morning he\'d act surprised.', 'Every time. Forty years.']]]);
    await say('gran', 'Put the kettle out on the sill, Bora. Quick, before the lights come back.');
    S.f.blackout = 1; busy = false; render(); save(); await never();
  },
  async sill() {
    S.f.sill = 1; lose('kettle'); Snd.fx('creak'); render(1); await wait(1700);
    S.dark = false; Snd.fx('spk'); Snd.lev('windG', 0); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, .1); render(1);
    note('Nothing happened just now, for sixteen minutes. It was lovely!'); warm(60);
    await say('spk', 'icity for everyone! Good night, happy residents. Tomorrow is sunny.');
    S.next = 'day2'; save(); await X.day2();
  },
  async day2() {
    await curtain('The next sunny morning');
    Object.assign(S, { day: 2, night: false, dark: false, scene: 'apt', temp: 4, bx: 330, land: 'sun' }); S.f.sill = 1; oldJoys = {}; Snd.lev('rainG', .2, 2); warm(80); render(1);
    note('Your journal and your neighbors have been tidied overnight!');
    await say('spk', 'Good morning, happy residents of Building 14! Today\'s weather is sunny, as it was always going to be.');
    await say('gran', 'Morning, Bora. What a lot of… sunshine.', 'Go and say good morning to everyone. Every door. The kettle can wait.');
    S.next = '';
  },
  async riYard() {
    S.f.riDone = 1;
    await say('ri', 'Good morning, Bora! Mind your step, the sunshine is slippery.', 'I was admiring the flowerbed.');
    await ask('ri', 'It\'s always been here, you know. I have the form.', ['What a lovely flowerbed!', 'I remember when it was planted!', 'I\'ve never seen anything else there!'], 'Everybody looks at it. That\'s all right. That\'s what it\'s for.');
    await say('ri', 'You left your umbrella. There, by the flowers.');
    await ask('ri', 'It\'s yours, Bora. It has always been yours.', ['Yes. It\'s mine!', 'I\'d forgotten it was mine!', 'It has my letter on it!'], 'Please take it. I\'m not supposed to have it.');
    give('umb'); S.f.umbrella = 1; Snd.fx('ok'); await say('ri', 'Good. Comrade Ok wants you at the shop. She says the list adds up.', 'Then straight home. Keep… cool.');
    note('You found your umbrella! It was never lost, and it is not raining.'); warm(100);
  },
  async finale() {
    S.f.quiet = 1; if (Snd.ctx) Snd.mus.gain.setTargetAtTime(0, Snd.ctx.currentTime, 1.5); note(''); render(1); $('#panel').innerHTML = ''; await realTea(has('sugar'));
    Object.assign(S.f, { lit: 1, poured: 1 }); lose('rain'); ['grain', 'cert', 'match', 'sugar'].forEach(lose); S.temp = 9; S.bx = 440; render(1);
    await wait(1500);
    await say('gran', 'Three. I\'ve counted wrong.', 'Leave it there. It\'ll keep the table warm.');
    S.f.end = 1; S.temp = 12; render(1);
    const c = talkBox('gran', 'Drink, before it gets cold.'); c.innerHTML = '<button>Drink the tea</button>'; await press(c.firstChild);
    note('Nothing is happening in Apartment 302.'); $('#panel').innerHTML = ''; await wait(4500); S.next = 'end'; save(); end();
  }
};
// In the dark, the answers are different from each other.
async function chat(who, [first, again, bye], left) {
  const n = left.length;
  while (left.length) {
    const i = await ask(who, left.length === n ? first : again, left.map(l => l[0]).concat(left.length < n ? [bye] : []));
    if (i >= left.length) break; await say(who, ...left.splice(i, 1)[0][1]);
  }
}
async function curtain(t) { const f = $('#fade'); f.textContent = t; f.hidden = false; $('#panel').innerHTML = ''; note(''); await wait(2300); f.hidden = true; }
async function go(scene, bx) { const f = $('#fade'); f.textContent = ''; f.hidden = false; await wait(420); S.scene = scene; S.bx = bx; S.land = S.day === 2 && scene === 'yard' ? 'flower' : ''; f.hidden = true; render(1); follow(); }

// Hold something out. Resolves to the item they take, or nothing.
async function offer(who, q, no) {
  const can = S.inv.filter(i => ['kettle', 'cert', 'btn', 'candle'].includes(i));
  for (;;) { const i = await ask(who, q, can.map(k => 'Offer: ' + ITEMS[k][0].toLowerCase()).concat('(Come back later.)')); if (i >= can.length) return ''; const k = can[i]; if (!no[k]) return k === 'btn' || k === 'candle' ? k : ''; await say(who, no[k]); }
}
const D = {
  // ---- apartment ----
  async gran() {
    const f = S.f;
    if (S.dark) return say('gran', 'On the sill. Outside the glass. Quick.');
    if (S.day === 2) {
      if (!f.riDone) return say('gran', 'Every door, Bora. Say good morning to everyone who\'s there.');
      if (!f.sugar) return say('gran', 'Comrade Ok was asking for you.');
      if (!f.rainw) return say('gran', 'Bring the kettle in, will you? Off the sill.');
      if (!f.grain) { await say('gran', 'Is it heavy?', 'Good. Now, I\'ve been keeping something back. It\'s for a special guest.'); f.grain = 1; give('grain'); await say('gran', 'Don\'t look at me like that. I know perfectly well who it\'s for.', 'That certificate of yours. Does it burn, do you think?'); return note('Grandma gave you some paper. How practical!'); }
      return say('gran', 'Use the certificate to start it. It\'s good thick paper.');
    }
    if (!f.greeted) {
      await ask('gran', 'You\'re up, Bora. Did you sleep well?', ['I slept in total happiness!', 'Happily, and also totally!', 'I dreamed of waking up here!'], '(to the loudspeaker) She\'s only choosing the best word.');
      f.greeted = 1; await say('gran', 'Good girl. Exercises, then portraits, then tea. Then anything else, if there is anything else.'); return note('Today\'s joys have been chosen for you! The loudspeaker is waiting to begin.');
    }
    if (!f.exer) return say('gran', 'Do your exercises. I\'ll do mine sitting down, by watching.');
    if (!f.portraits) return say('gran', 'Portraits first. The White Cloth, mind. Not the other one.');
    if (!f.kettle || !f.cert) return say('gran', 'Kettle\'s on the stove and barley\'s in the jar. That\'s where they\'re kept.');
    if (!f.asked) {
      f.asked = 1; give('btn');
      await say('gran', 'Now, the stove. We\'re out of matches. Don\'t look so worried, everyone else has plenty. Everyone always has plenty.', 'Mrs. Baek at 301 will have some. She won\'t say no, she\'ll only say what she\'s short of.', 'Here, a button off your grandfather\'s coat. You never know who\'s missing one.');
      return note('You got a button! Every shortage is somebody\'s opportunity to share.');
    }
    if (!f.match) return say('gran', 'Try the neighbors. If one of them needs something, one of the others has it. That\'s how a building works.');
    if (has('ration')) { lose('ration'); f.given = 1; await say('gran', 'Half a kilo. My. It\'s light, for its weight.', 'This will last us till Friday. They don\'t say which.'); return note('Ration delivered! The cupboard is now fuller than it looks.'); }
    if (!f.tea) return say('gran', f.radio ? 'A full kettle? Put it on, then. I\'ll look forward to it.' : 'The pump\'s in the courtyard. Keep your scarf on, so the warmth doesn\'t get out.');
  },
  async portraits() {
    if (S.dark) return note('It\'s too dark to see them.');
    if (S.day === 2) return note('The portraits are watching the weather. They agree with it.');
    if (!S.f.greeted) return note('Say good morning to Grandma first! Then to them!');
    if (!S.f.exer) return note('Exercises first! The loudspeaker has been warming up without you!'); if (S.f.portraits) return note('Still Adequate!');
    await portraitTask(); S.f.portraits = 1; warm(20); S.temp = 10; note('Portraits dusted! Inspection grade: Adequate. This took the correct amount of your morning.');
  },
  jar() {
    if (S.f.cert) return note('The jar is empty, to leave room for more barley.');
    if (!S.f.portraits) return note('Portraits first!');
    S.f.cert = 1; give('cert'); warm(10); Snd.fx('ok'); note('You got barley! (Certificate: "With gratitude for your barley, which was enjoyed by a Special Guest.")');
  },
  async stove() {
    const f = S.f;
    if (S.dark) return note('Cold.');
    if (S.day === 2) { if (f.grain) return X.finale(); return note('The stove is resting after yesterday\'s big success.'); }
    if (!f.portraits) return note('Portraits first!');
    if (!f.kettle) { f.kettle = 1; give('kettle'); Snd.fx('ok'); return note('You picked up the kettle! Now it needs barley, and water from the pump.'); }
    if (f.tea) return note('Tea made here! Five stars!');
    if (!f.cert) return note('You need barley. It\'s in the jar marked barley!');
    if (!f.pumped) return note('You need water! There is plenty of pump in the courtyard.');
    if (!f.asked || !f.match) return note('You need a match! Grandma knows somebody who has plenty.'); if (!f.radio) return note('Uncle Pak is still waiting with his radio!'); if (has('ration')) return note('Give Grandma the ration first. She likes to see it while it is all there.');
    await falseTea(); f.tea = 1; warm(50); S.temp = 6; S.land = 'steam'; S.bx = 440; note('Tea brewed! ★★★★★ The best tea ever made in this kettle today!'); render(1);
    await say('gran', 'Ah. Careful, it\'s hot.', 'You have some too. Growing girls get the full half.');
    await ask('gran', 'How is it?', ['It\'s delicious!', 'I can taste every grain!', 'It\'s the best tea I\'ve ever had!'], '(to the loudspeaker) She\'s savoring it.');
    await say('gran', 'That\'s your grandfather\'s recipe. He was very light on the water, too.');
    S.next = 'inspect'; save(); await X.inspect();
  },
  async window() {
    if (S.dark && S.f.blackout) return X.sill();
    if (S.day === 2 && !S.f.rainw) return D.sill();
    note(S.day === 2 ? 'Another dry morning. You can hear how dry it is.' : S.night ? 'Every light in the city is on. They are being kept together, on the hill, for safety.' : 'The city! On the hill is the People\'s Fountain, which runs all day. It is enjoyed on the people\'s behalf.');
  },
  sill() {
    if (S.dark) return; if (!S.f.sugar) return note('The kettle is airing. There is nothing in it, such as rain.');
    if (S.f.rainw) return; S.f.rainw = 1; S.f.sill = 0; give('rain'); Snd.fx('pop'); note('You picked up the kettle. It is the same as ever. Please use both hands.');
  },
  thermo() { note(S.dark ? `${S.temp} degrees.` : `The thermometer says ${S.temp}. It is only little, and doing its best.`); },
  async speaker() { if (S.day === 1 && !S.dark && S.f.greeted && !S.f.exer) { await exerciseTask(); S.f.exer = 1; warm(20); return note('Exercises complete! Now the portraits. They have been watching, and they are encouraged.'); } note(S.dark ? 'It\'s off.' : 'The loudspeaker has a knob for louder. It cannot be turned off, so nobody has to worry about forgetting to turn it on.'); },
  calendar() { note(S.dark ? 'You can\'t read it.' : 'It is the current year, as it has been for some time.'); },
  table() { note(S.dark ? 'One candle.' : S.f.tea ? 'Two cups, both drunk to the bottom!' : 'The table is set for breakfast, which was delicious.'); },
  async door() {
    const f = S.f; if (S.dark) return note('Not now.');
    if (S.day === 2) { if (f.sugar) return note('You\'ve already met everyone!'); return go('landing', 330); }
    if (!f.greeted) return note('Say good morning to Grandma first!'); if (!f.exer) return note('Exercises first! The loudspeaker is waiting.'); if (!f.portraits) return say('gran', 'Portraits first, Bora.');
    if (!f.kettle || !f.cert) return note(f.kettle ? 'Get the barley from the jar first!' : 'Take the kettle with you! It\'s on the stove.');
    if (!f.asked) return D.gran();
    await go('landing', 330); if (!f.land1) { f.land1 = 1; warm(10); note('The third floor! Your neighbors are just behind their doors, listening for you.'); }
  },
  // ---- the third floor ----
  async d302() { await go('apt', 160); if (S.day === 2) note(S.f.sugar ? 'Home, and perfectly dry!' : 'Home!'); },
  async d301() {
    const f = S.f; if (S.day === 1 && f.match) return say('baek', 'Thank you for the candle, Bora. He\'s on page nine.');
    Snd.fx('knock'); await wait(600); S.open = 'baek'; render(1);
    if (S.day === 2) {
      if (f.baek2) await say('baek', 'Good morning, Bora. Again.');
      else {
        await say('baek', 'Good morning, Bora. Such sunshine.');
        await ask('baek', 'And you slept well? You didn\'t hear… you slept well?', ['I heard nothing, very happily!', 'I slept through all of it!', 'There was nothing to hear!'], '(to the loudspeaker) She\'s thinking how well she slept.');
        await say('baek', 'No. That\'s right. There was nothing to hear, at about four o\'clock.', 'My boy finished his book. Tell your grandmother it was a good candle.'); f.baek2 = 1;
      }
    } else {
      if (!f.baek1) { f.baek1 = 1; await say('baek', 'Good morning, Bora! We\'re all very well. Thank you for not asking.', 'Matches? Oh, we\'ve got plenty. We\'ve got two.', 'It\'s only that my boy wants to finish his book at night, and the lamp is so bright he can\'t see by it. We don\'t need anything. If there were a candle, we wouldn\'t need that either.'); }
      const i = await offer('baek', 'What have you got there?', { kettle: 'It\'s a lovely kettle. He\'s tried reading by ours.', cert: 'A certificate! We have that one. It does burn, but it doesn\'t last.', btn: 'That\'s a good button. We\'re all buttoned here. It\'s Mr. Cha who comes undone.' });
      if (i === 'candle') { lose('candle'); give('match'); f.match = 1; warm(20); Snd.fx('ok'); await say('baek', 'Oh. Oh, that\'s half a candle.', 'Take both matches. One to light it, and one for when that doesn\'t.'); note('You got two matches! Everyone in Building 14 has everything, one thing at a time.'); }
    }
    S.open = '';
  },
  async d303() {
    const f = S.f; if (S.day === 1 && f.cha) { Snd.fx('box'); return note('Mr. Cha is practicing the approved song, fully buttoned.'); }
    if (S.day === 1 && !f.baek1) return note('Mr. Cha is getting ready for inspection. Try Mrs. Baek at 301 first!');
    Snd.fx('knock'); await wait(600); S.open = 'cha'; render(1);
    if (S.day === 2) {
      if (f.cha2) await say('cha', 'I\'ll play something cheerful. I\'ll play it quietly.');
      else {
        await say('cha', 'Good morning. I was just going to practice. I always wait until nine, for the gentleman on the ground floor.', 'There\'s no gentleman on the ground floor.');
        await ask('cha', 'So I can play as loud as I like. Isn\'t that nice?', ['How nice for everyone!', 'Loud music is the happiest!', 'He never… nobody ever minded!'], 'You don\'t have to answer. No, I\'m sorry, you do.'); Snd.fx('box');
        await say('cha', 'I find I don\'t want to, much.'); f.cha2 = 1;
      }
    } else {
      if (!f.cha1) { f.cha1 = 1; await say('cha', 'Is it inspection already? No? Good. I\'m completely ready, except for my second button.', 'It fell off during the applause last month, and I couldn\'t very well stop to look for it.', 'A man with a missing button is a man who has given something away. That\'s how they\'ll put it.'); }
      const i = await offer('cha', 'What\'s that you\'ve got?', { kettle: 'I could hold it in front of the gap. No. They\'d ask why I was holding a kettle.', cert: 'Congratulations. I don\'t think I can sew it on.' });
      if (i === 'btn') { lose('btn'); give('candle'); f.cha = 1; warm(20); Snd.fx('ok'); render(1); await say('cha', 'Brass! That\'s better than the ones that match.', 'Have this candle end. I play in the dark anyway. It\'s the same three chords, they\'re always where I left them.'); note('You got half a candle!'); }
    }
    S.open = '';
  },
  async down() {
    const f = S.f; if (S.day === 1 && !f.match) return note('Grandma needs a match first! Your neighbors have plenty.');
    if (S.day === 2 && !(f.baek2 && f.cha2)) return note('Every door! Say good morning on this floor first.');
    await go('lobby', 700); if (!f.lob) { f.lob = 1; note('The lobby! The elevator is very popular. Please mind the fourth step.'); } else if (S.day === 2 && !f.photo) note('The photograph has been cleaned overnight. Please check it.');
  },
  lspk() { note('The landing has its own loudspeaker, so that nobody has to be alone between apartments.'); },
  lwin() { note('You can see the house on the hill from every window in the building. The building was turned around, for this.'); },
  // ---- the lobby ----
  async up() {
    const f = S.f; if (S.day === 1 && f.radio && !f.lifted) return note('The elevator is running today! It would be a shame to hurt its feelings.');
    if (S.day === 2 && !f.sugar) return note('There are still people to say good morning to.');
    await go('landing', 800); if (S.day === 2) note('The fourth step has been painted to match the others. Now they all look safe.');
  },
  async lift() {
    if (S.day === 2) return note('The elevator is on floor 1, on its way.');
    if (S.f.lifted) return note('One ride a day. It needs time to come down.');
    if (!S.f.radio) return note('The elevator is for coming home. Going down, people tend to arrive anyway.');
    await liftTask(); S.f.lifted = 1; warm(20); note('What a ride! Now take the stairs to where you are.');
  },
  async out() {
    const f = S.f; if (S.day === 2 && !f.photo) return note('Please check the photograph on your way past!'); if (S.day === 2 && f.back !== 2) return note('There\'s something in the post box.');
    await go('yard', 170); if (!f.yard) { f.yard = 1; warm(10); note('The courtyard! Everybody is here who should be.'); }
  },
  async photo() {
    const f = S.f; if (S.day === 1) return note('The residents of Building 14, all twenty-four. Uncle Pak is in the middle, blinking.');
    if (f.photo) return note('The residents of Building 14, all twenty-three, and some flowers.');
    await photoTask(); f.photo = 1; f.back = 1; warm(40); note('Thank you for confirming the photograph! Yesterday now matches today.');
  },
  async post() {
    const f = S.f;
    if (S.day === 2) { if (f.back === 2) return note('No more post. Every box is empty, to be fair to all of them.'); if (!f.photo) return note('Please check the photograph first!'); f.back = 2; give('back'); Snd.fx('pop'); return note('A letter has come back! It is stamped "No such sender."'); }
    if (!f.letter) return note('Post boxes for every apartment. There is no post today, which means there is no bad news.');
    if (f.posted) return note('Posted! It is probably on its way, or somewhere.');
    if (!has('stamp')) return note('It needs a stamp! Comrade Ok has them, at the People\'s Shop.');
    f.posted = 1; lose('letter'); lose('stamp'); warm(20); Snd.fx('ok'); note('Letter posted! It will be read by everyone it needs to be read by.');
  },
  d101() { if (S.day === 2) { Snd.fx('click'); return note('101. The paint is new. Nobody lives there, very quietly.'); } note('Uncle Pak\'s door. He\'ll be out on his bench. His slippers are lined up, facing out.'); },
  // ---- the shop ----
  async leave() { await go('yard', 490); },
  shelf() { note(S.day === 2 ? 'Ham, fruit and tins. It is all exactly as fresh as yesterday.' : 'Ham, fruit and tins! The ham is wood, the fruit is plaster, and the tins are pictures of tins. None of it has ever gone off.'); },
  list() { note(S.day === 2 ? 'Twenty-three residents. The line where the other name was is very clean.' : S.f.hunt === 4 ? 'Twenty-four residents, all signed. Nabi has approved it.' : 'Twenty-four residents, twenty-three signatures.'); },
  spike() { note(S.f.sugar ? 'The spike is one coupon lighter. Nobody has noticed.' : 'Coupons go on the spike once they have been appreciated.'); },
  scale() { note('The scale is accurate. It is the weights that have opinions.'); },
  q1() { note('The brick is holding a place for Mr. Cha. It has been here since Tuesday and has never once complained. It is being considered for a certificate.'); },
  q2() { note('The hat is holding a place for whoever was under it. The hat is second.'); },
  async q3() {
    const f = S.f; if (!f.sentBack) { f.sentBack = 1; }
    note('An empty basket. The label says 302. It\'s yours! You have been in this queue since Thursday.'); await wait(2600);
    f.queued = 1; Snd.fx('ok'); render(1); await D.ok();
  },
  async ok() {
    const f = S.f;
    if (S.day === 2) {
      if (f.sugar) return say('ok', 'It adds up. Go home, Bora.');
      await say('ok', 'Twenty-three. I\'ve been through the list twice, and it adds up. It\'s always added up.', 'Only, there\'s a portion left over this morning. There\'s never a portion left over.');
      await ask('ok', 'The scale must be wrong.', ['Scales are often wrong!', 'What a generous scale!', 'Maybe somebody wasn\'t hungry!'], '(to the shelf) She\'s doing the sum in her head. So did I.');
      f.sugar = 1; give('sugar'); Snd.fx('pop'); await say('ok', 'Hold your bag open. Don\'t look in it.', 'Somebody\'s coupon was on the spike. It\'s been there every month. There\'s no name on it now, I looked.');
      return note('Comrade Ok gave you nothing, and you thanked her for it.');
    }
    if (!f.queued) { f.sentBack = 1; await say('ok', 'Good morning, dear! There\'s a queue. I can\'t serve you before the brick.'); return note('Find out where you are in the queue!'); }
    if (!f.hunt) {
      await say('ok', '302? You were first. You\'ve been first for days. I did wonder.', 'Now, I\'d love to give you your ration, but the list doesn\'t add up. Twenty-four names, twenty-three signatures.', 'It\'s the cat. Somebody wrote her down, and I can\'t cross her out without a reason. The form for reasons is only for people.');
      await say('ok', 'Bring Nabi in to sign, and everybody can eat. She likes to sit somewhere that\'s always about to move.');
      f.hunt = 1; S.miss = 0; return note('Find Nabi! She is somewhere that is always about to move.');
    }
    if (f.hunt < 4) return say('ok', 'No cat, no corn. It\'s nothing personal. She likes to sit ' + CLUE[f.hunt] + '.');
    if (f.ration) return say('ok', 'Come back next week. The brick will save your place.');
    await say('ok', 'Twenty-four! That adds up. Now come round here and help me weigh. My wrists are too happy for it.');
    await weighTask(); f.ration = 1; f.coup = 1; lose('coup'); give('ration'); give('stamp'); warm(40); Snd.fx('ok'); render(1);
    await say('ok', 'There\'s your half kilo. You can tell by the label.', 'And Comrade Pak\'s sugar coupon. No sugar this month. He sends it every month, and every month I put it on the spike.', 'It\'s a good coupon. Tell him it\'s been very well looked after. Here\'s his stamp.');
    note('You received 500 g! Please carry it with both hands, so that people can see.');
  },
  // ---- courtyard ----
  async home() { if (S.day === 2 && !S.f.riDone) return note('Leader Ri is over there. Say good morning first!'); await go('lobby', 160); },
  async shop() { const f = S.f; if (S.day === 2 && !f.riDone) return note('Leader Ri is standing in front of the sign. Say good morning!'); if (S.day === 1 && !f.letter) return note(f.pumped ? 'Uncle Pak has something for you first!' : 'The pump first! The shop will still have everything later.'); await go('shop', 170); if (!f.shop1) { f.shop1 = 1; warm(10); note('The People\'s Shop! Look at that shelf. That is what it is for.'); } },
  async pump() {
    if (S.day === 2) return note('The pump is still running, in its way.');
    if (S.f.pumped) return note('The pump has given everything it has.');
    S.pull = (S.pull || 0) + 1; const lv = $('#lever'); lv.style.transform = 'rotate(24deg)'; setTimeout(() => lv.style.transform = '', 260); Snd.fx('creak'); await wait(550);
    if (S.pull < 3) return note(['Creak! The water is gathering its enthusiasm. Pump again!', 'Creak! Almost! You can hear it not being far away. Pump again!'][S.pull - 1]);
    S.f.pumped = 1; S.land = 'water'; warm(30); S.temp = 8; Snd.fx('ok'); note('Splash! Water fetched! The kettle is full!'); render(1); await wait(1700);
    S.bx = 520; $('#bora').style.transform = 'translate(520px,582px)';
    await say('pak', 'It hasn\'t run since they put in the f', '…Since we stopped needing it.', 'Come over here a minute, Bora. You\'ve got good spelling.');
  },
  async pak() {
    if (S.f.radio) return say('pak', 'Lovely sunny day tomorrow. I\'ll be on my bench, I expect. Where else would I be?');
    if (!S.f.pumped) return say('pak', 'Morning, Bora. Off to the pump? I\'ll look the other way. It\'s shy.');
    const f = S.f;
    if (!f.letter) {
      await say('pak', 'It\'s a letter to my daughter. They send them back if they aren\'t cheerful enough.', 'I\'ve written down what I wanted to say. I think that\'s the trouble with it.');
      await letterTask();
      await say('pak', 'Well. That\'s very good. It doesn\'t sound like me at all.');
      await ask('pak', 'She\'ll read it and think, he\'d never say that. And then she\'ll know it was me.', ['It sounds so happy!', 'She\'ll love the part about the loudspeaker!', 'I\'ve never improved anything so much!']);
      await say('pak', 'I\'ll just fold it up. There.', 'It wants a stamp. Comrade Ok has them, at the People\'s Shop. And take my sugar coupon. One lump. I hand it in every month, and one of these months it\'ll work.', 'Mind the fourth step in the lobby. I painted the edge white, so it shows in the dark. Nobody asked me to.');
      f.letter = 1; give('letter'); give('coup'); warm(20); Snd.fx('ok'); return note('You got a letter! Fetch your ration from the shop, and a stamp with it.');
    }
    if (!f.posted) return say('pak', has('stamp') ? 'You\'ve got the stamp? The post box is in the lobby. Then come and help me with this radio.' : 'Comrade Ok has the stamps. Follow the sign. She\'s fair, you know. It isn\'t her scale.');
    await say('pak', 'Posted? Good. No sugar? No. Well, next month.', 'Now, Leader Ri wants it playing for the broadcast tonight. It plays. It only coughs a bit.', 'Turn the dial for me, slowly. Up past seventy. My hands are so warm today that they won\'t keep still.');
    await radioTask();
    await say('pak', 'Rain by morning, then. I\'d better bring in the');
    await ask('pak', '…Sunny. It said sunny. You heard it say sunny.', ['I heard Our Station.', 'I didn\'t hear anything, Uncle Pak.', 'It was very sunny.']);
    await say('pak', 'Good girl. My daughter never heard anything either. She had wonderful hearing.', 'You know, a person might leave a kettle outside a window at night. A sunny night like this one. Just for the air.');
    S.f.radio = 1; warm(30); S.temp = 7; Snd.fx('ok'); note('Radio repaired! It now receives 1 of 1 stations.');
  },
  radio() { return S.f.pumped && !S.f.radio ? D.pak() : note(S.f.radio ? 'Our Station is playing your favorite song. It is everybody\'s favorite song.' : 'A sealed radio. The paper seal keeps the other stations from getting in, though there are none.'); },
  bench() { note(S.day === 2 ? 'This is where the flowerbed has always been.' : 'A bench. It seats one Uncle Pak.'); },
  async nabi() {
    const f = S.f; Snd.fx('nabi');
    if (f.hunt === 3) { await say('ok', 'There she is, waiting her turn. More than some do. Bring her up here.'); await pawTask(); f.hunt = 4; warm(20); render(1); note('Nabi is a resident! She is under nobody\'s supervision, having approved it herself.'); await say('ok', 'She\'s signed under "Approved by." Well. I can\'t overrule that.'); return D.ok(); }
    if (f.hunt && f.hunt < 3) { f.hunt++; S.miss = -1; Snd.fx('pop'); return note(f.hunt === 2 ? 'Nabi looks at the form, and leaves! She has gone to sit beside something she can\'t have.' : 'Nabi has thought it over, and leaves! She has gone to wait her turn, like everybody else.'); }
    note(S.day === 2 ? 'Nabi is looking at nothing. She has been looking at it all morning.' : f.hunt === 4 ? 'Nabi is a full resident now. She looks about the same.' : 'You asked Nabi if she is happy. Nabi is under review.');
  },
  tree() { note(S.day === 2 ? 'The persimmon has been collected! The Special Guest sends a certificate.' : 'This year\'s persimmon. It is reserved for a Special Guest, and we are all thrilled.'); },
  banner() { note('"We are happy." It is there in case anyone needs to check.'); },
  hill() { note('The house on the hill. Nobody lives there, very comfortably.'); },
  ri() { return X.riYard(); }
};

async function hit(id, el) {
  if (id.startsWith('stk:')) return peel(el);
  if (busy || !D[id]) return; busy = true; const my = run; Snd.init();
  const b = $('#bora'); S.bx = id === 'gran' && S.f.end ? S.bx : SPOT[id] ?? S.bx; if (S.day === 2 && id === 'nabi') S.bx = 440; else if (id === 'nabi' && S.f.hunt < 4) S.bx = { lobby: 600, yard: 850, shop: 330 }[S.scene];
  b.style.transform = `translate(${S.bx}px,${footY()}px)`; b.classList.add('walk'); follow(); await wait(480); if (my !== run) return;
  if (S.f.hunt && S.f.hunt < 4 && !['home', 'shop', 'out', 'leave', 'up', 'down', 'd302', 'door'].includes(id)) S.miss = (S.miss || 0) + 1; else if (S.f.hunt && S.f.hunt < 4) S.miss = (S.miss || 0) + .5;
  await D[id]();
  if (my !== run || S.next === 'end') return; busy = false; if (S.day === 1 && !S.night) S.next = ''; render(); save();
}
$('#scroll').addEventListener('click', e => { const h = e.target.closest('[data-h]'); if (h) hit(h.dataset.h, h); });
$('#scroll').addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const h = e.target.closest('[data-h]'); if (h) { e.preventDefault(); hit(h.dataset.h, h); } });
$('#snd').onclick = () => { const on = Snd.toggle(); $('#snd').textContent = on ? 'Music on' : 'Music off'; $('#snd').setAttribute('aria-pressed', on); };

async function start(state) {
  run++; const my = run; S = state; S.open = ''; busy = true; $('#full').innerHTML = ''; closeOv(); $('#fade').hidden = true; note(''); oldJoys = {};
  Snd.init(); if (Snd.ctx) { Snd.ctx.resume(); Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, .1); ['windG', 'statG'].forEach(g => Snd.lev(g, 0)); Snd.lev('rainG', S.day === 2 ? .2 : 0); }
  if (S.next === 'end') return end();
  render(1); $('#panel').innerHTML = ''; follow();
  if (S.next && X[S.next]) { await X[S.next](); if (my !== run) return; if (S.next === 'open') S.next = ''; }
  busy = false; render(); save();
}
function title() {
  const old = saved(); run++; document.body.className = '';
  const b = (x, y, w, h, c) => R(x, y, w, h, c) + [...Array(Math.floor((w - 14) / 26) * Math.floor(h / 40))].map((_, i) => { const n = Math.floor((w - 14) / 26); return R(x + 12 + i % n * 26, y + 14 + (i / n | 0) * 40, 14, 20, '#fff8ee', 2, 'opacity=".75"'); }).join('');
  $('#full').innerHTML = `<div id="title"><svg class="bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${R(0, 0, 1200, 800, '#ffd9cf')}${[...Array(18)].map((_, i) => `<path d="M600 640L540-500h120z" fill="#ffc6bb" transform="rotate(${i * 20} 600 640)"/>`).join('')}${C(600, 640, 210, '#ffd34d')}
    ${b(60, 470, 150, 330, '#a8d8cb')}${b(220, 540, 130, 260, '#f0a59e')}${b(850, 520, 130, 280, '#b9cfe0')}${b(990, 440, 160, 360, '#f0a59e')}${b(1150, 560, 90, 240, '#a8d8cb')}${b(-40, 590, 96, 210, '#b9cfe0')}${R(0, 750, 1200, 60, '#d9322e')}
    ${G(440, 772, old && old.next === 'end' ? `<g transform="translate(-10 -48) scale(.72)">${StkArt.flower}</g>` : `<g transform="scale(1.02)">${Who.pak()}</g>`)}${G(570, 772, `<g transform="scale(1.12)">${Who.bora()}</g>`)}${G(700, 772, `<g transform="scale(1)">${Who.ri()}</g>`)}${G(800, 774, Who.nabi())}</svg>
    <div><h1>Pyongyang Morning</h1><div class="ko">평양의 아침 · A cozy tale, act one</div><p>Dust, brew, weigh, applaud and smile through one perfect day with the neighbors of Building 14.</p>
    <div class="row">${old && old.next !== 'end' && old.f && old.f.greeted ? '<button id="cont">Continue happily</button>' : ''}<button id="new1">Begin happily</button><button id="new2">Begin very happily</button></div></div></div>`;
  $('#new1').onclick = $('#new2').onclick = () => start(fresh()); if ($('#cont')) $('#cont').onclick = () => start(old);
}
function end() {
  document.body.className = ''; Snd.lev('rainG', .06, 2); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, 1);
  const rows = [['Weather', 'Sunny'], ['Warmth', S.warm + '%'], ['Portraits', '100.000%, Adequate'], ['Tea, yesterday', '★★★★★'], ['Tea, today', 'No tea was made'], ['Ration', '500 g, by weight'], ['Letters sent', 'None were sent'], ['Residents', '23 of 23, as always'], ['Times you hesitated', S.hes ? `${S.hes}, noted` : '0, noted'], ['Stickers checked', S.peel ? `${S.peel}. Why?` : '0. Good!'], ['Umbrellas', '1. Yours']];
  $('#full').innerHTML = `<div id="end"><h1>A perfect day!</h1><p>Act one is complete. Here is what happened.</p><dl>${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl><p>Act two will be sunny.</p><button id="re">Have the same day again</button></div>`;
  $('#full').scrollTop = 0; $('#re').onclick = title;
}
title();
