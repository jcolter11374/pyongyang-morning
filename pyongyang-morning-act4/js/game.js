const KEY = 'pyongyang-morning-act4';
const fresh = () => ({ scene: 'foot', night: false, dark: false, warm: 100, hes: 0, peel: 0, bx: 200, inv: ['gift'], f: { said: 0 }, next: 'open', land: '' });
let S = fresh(), busy = false, run = 0;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
const note = (t) => { const n = $('#note'); n.textContent = t; n.classList.remove('new'); void n.offsetWidth; if (t) n.classList.add('new'); };
const warm = (n) => { S.warm += n; hud(); };
const has = i => S.inv.includes(i), give = i => { if (!has(i)) S.inv.push(i); }, lose = i => S.inv = S.inv.filter(x => x !== i);
const never = () => new Promise(() => {});
const inside = () => !['foot', 'gate', 'back'].includes(S.scene);
const thought = () => LINES[S.f.line || 0];

const NAMES = { ri: ['Leader Ri', '리 인민반장'], spk: ['The loudspeaker', '방송'], bora: ['Bora', '보라'], jang: ['Housekeeper Jang', '장 관리인'], cook: ['Cook Ok-ja', '옥자 요리사'], doo: ['Mr. Do', '도 선생'], shin: ['Groundsman Shin', '신 정원사'], yun: ['Corporal Yun', '윤 하사'] };
const SHORT = { ri: 'Leader Ri', jang: 'Jang', cook: 'Ok-ja', doo: 'Mr. Do', shin: 'Shin', yun: 'Yun' };
const ITEMS = {
  gift: ['The gift', () => 'A flat box in red cloth. You are not to know what is in it, so that you can be surprised as well.'],
  buns: ['Yesterday\'s buns', () => 'Eleven buns. They have finished being admired.'],
  apron: ['An apron', () => 'It fits you. There are some small holes over the pocket, where a name was stitched.'],
  empty: ['The gift box', () => S.f.kite ? 'An empty box. Please don\'t shake it.' : 'An empty box. Empty boxes go home, so that they can be filled.'],
  cert: ['A certificate', () => '"With gratitude for your quilt, which was enjoyed by a Special Guest." The stamp is a little crooked. You remember doing it.']
};
const PROOF = { bed: 'A dent in the pillow', slips: 'Slippers, stepped out of', book: 'A page turned and underlined', bite: 'One bite from a persimmon' };
const parts = () => ['bed', 'slips', 'book', 'bite'].filter(k => S.f[k]);

function joys() {
  const f = S.f;
  if (!f.gift) return [['Carry the gift up the hill', 1], [f.gatein ? 'Give the gift to the house' : 'Be weighed at the gate']];
  if (f.leave) return [f.weighed ? ['Leave with nothing', 1] : ['Leave with nothing'], ['Look forward to next time']];
  if (f.hushed) return [['Enjoy the quiet room', 1], f.kite ? ['Leave the kite where it is', 1] : ['Leave the kite where it is'], ['Say goodbye to Housekeeper Jang']];
  return [
    f.sorted ? ['Find a home for the deliveries', 1] : ['Find a home for the deliveries'], f.bath ? ['Draw the bath', 1] : ['Draw the bath'],
    ...(f.sorted ? [f.carp ? ['Retire yesterday\'s buns', 1] : ['Retire yesterday\'s buns']] : []),
    parts().length === 4 ? ['Make it look as if someone lives here', 1] : [`Make it look as if someone lives here${f.doo ? ` (${parts().length} of 4)` : ''}`],
    f.served ? ['Serve dinner', 1] : ['Serve dinner'], f.lamps ? ['Light the house by eight', 1] : ['Light the house by eight']];
}
let oldJoys = [];
function hud() { $('#wlab').textContent = inside() ? 'Modesty' : 'Warmth'; $('#wnum').textContent = S.warm + '%'; $('#wbar').style.width = Math.min(230, S.warm * .6) + '%'; }

function idle() {
  const j = joys(), p = $('#panel'), r = Rooms[S.scene], bag = `<h3>Your bag</h3><div class="bag">${S.inv.length ? S.inv.map(i => `<button data-item="${i}">${ITEMS[i][0]}</button>`).join('') : '<span>Room for more!</span>'}</div>`;
  const met = S.scene === 'foot' ? ['ri'] : S.f.gatein ? ['jang', 'cook', 'doo', 'shin', 'yun'] : ['yun'];
  p.className = ''; p.innerHTML = '<div class="idle">' + (S.dark ? '' : `<h2>${r.name}<small>${r.ko}</small></h2><div><h3>Today's joys</h3><ul>${j.map((a, i) => `<li class="${a[1] ? 'ok' : ''} ${oldJoys[i] && oldJoys[i] !== a[0] ? 're' : ''}">${a[0]}</li>`).join('')}</ul>`
    + (parts().length ? `<h3>Proof of the Guest</h3><ul class="proof">${parts().map(k => `<li>${PROOF[k]}</li>`).join('')}</ul>` : '') + '</div>'
    + `<div><h3>The household <span>(${met.length} of ${met.length})</span></h3><div class="hood">${met.map(w => `<figure>${bust(w)}${SHORT[w]}</figure>`).join('')}${S.f.gatein ? `<figure><svg viewBox="0 0 84 108" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${radGrad.replace('id="rad"', 'id="rad2"')}</defs><rect width="84" height="108" fill="url(#rad2)"/>${C(42, 54, 22, '#fffbe6')}</svg>The Guest</figure>` : ''}</div>${bag}</div><button class="link full" id="again">Start the day again</button>`) + '</div>';
  oldJoys = j.map(a => a[0]);
  p.querySelectorAll('[data-item]').forEach(b => b.onclick = () => { Snd.fx('pop'); note(ITEMS[b.dataset.item][1]()); });
  const a = $('#again'); if (a) a.onclick = () => title();
}
const scrollTalk = () => { if (innerWidth < 960) $('#panel').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
function talkBox(who, text) {
  $('#panel').innerHTML = `<div class="talk"><div class="top">${bust(who, 'face')}<div class="who">${NAMES[who][0]}<small>${NAMES[who][1]}</small></div></div><p></p><p class="late" hidden></p><div class="ch" style="display:grid;gap:12px"></div></div>`;
  $('#panel p').textContent = text; scrollTalk(); Snd.fx(who); return $('#panel .ch');
}
async function say(who, ...lines) {
  for (const t of lines) { const c = talkBox(who, t); c.innerHTML = '<button>Next</button>'; const b = c.firstChild; b.focus({ preventScroll: true }); await press(b); b.remove(); Snd.fx('pop'); }
}
// several people, taking turns
const scene = async (...turns) => { for (const [w, ...l] of turns) await say(w, ...l); };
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
  const f = S.f, s = S.scene;
  if (s === 'back') { const left = LOOK.filter(k => !f.seen[k]); return left.length ? left : ['b_home']; }
  if (S.dark) return [];
  if (s === 'gate') return S.night ? ['yun'] : f.gatein ? ['entry'] : ['yun'];
  if (!f.gift) return ['jang'];
  if (f.leave) return s === 'hall' ? ['front'] : [];
  if (f.hushed) return s === 'toys' ? (f.kite ? ['out'] : ['kite']) : s === 'room' ? (f.kite ? ['down'] : ['toyd']) : s === 'hall' ? (f.kite ? ['jang'] : ['up']) : [];
  const ready = f.sorted && f.bath && f.carp && parts().length === 4;
  if (s === 'hall') { const g = []; if (!f.sorted) g.push('pantry'); if (!f.bath || f.sorted && !f.carp) g.push('bathd'); if (parts().length < 4) g.push('up'); return g.length ? g : !f.served ? ['dining'] : !f.lamps ? ['board'] : ['quietd']; }
  if (s === 'pantry') return f.sorted ? ['backhall'] : f.cookmet ? ['deliv'] : ['cook'];
  if (s === 'bath') return !f.shinmet ? ['shin'] : !f.bath ? ['taps'] : f.sorted && !f.carp ? ['pond'] : ['backhall'];
  if (s === 'room') { if (!f.doo) return ['chair']; const g = []; if (!f.bed) g.push('bed'); if (!f.slips) g.push('slips'); if (!f.book) g.push('desk'); if (!f.bite) g.push('fruit'); return g.length ? g : ['down']; }
  if (s === 'dining') return f.served ? ['backhall'] : f.news ? ['places'] : ['jang'];
  return ready ? [] : [];
}
function render(keepPanel) {
  document.body.classList.toggle('dark', S.dark); document.body.classList.toggle('house', inside() && !S.dark); Snd.play(inside() ? 'house' : 'hill');
  const r = Rooms[S.scene], sc = $('#scroll'), sl = sc.scrollLeft, sit = S.scene === 'quiet';
  sc.innerHTML = `<svg viewBox="0 0 1000 600" role="group" aria-label="${r.name || 'A quiet place'}">${r.svg(S)}${sit ? '' : `<g id="bora" style="transform:translate(${S.bx}px,${r.y}px)" pointer-events="none"><g class="bob">${S.scene === 'back' ? sadBora() : Who.bora()}${has('apron') ? P('M-19-70h38l5 36q-24 8-48 0z', '#fbf6ec') + L('M-27-70h54', '#e5ddd0', 5) : ''}${has('gift') ? G(0, -40, giftBox(.5)) : has('empty') ? G(0, -40, giftBox(.5)) : ''}${inside() ? '' : fog(24, -104)}</g></g>`}${busy ? '' : goal().map(k => mark(...r.m[k])).join('')}</svg>`;
  sc.scrollLeft = sl; S.land = ''; hud(); if (!keepPanel) idle();
}
function follow() { const sc = $('#scroll'), w = sc.scrollWidth; if (w > sc.clientWidth + 4) sc.scrollTo({ left: S.bx / 1000 * w - sc.clientWidth / 2, behavior: 'smooth' }); }
const SPOT = { yun: 700, view: 200, house: 520, fountain: 500, wall: 420, entry: 620, box: 860, scales: 610, sign: 260, front: 90, pantry: 190, up: 336, dining: 460, bathd: 640, quilts: 730, board: 810, quietd: 900, chand: 440, ports: 770, backhall: 90, barley: 260, fruits: 580, buns: 830, oven: 850, cat: 300, cook: 620, deliv: 400, pond: 270, taps: 520, towels: 920, tub: 470, shin: 440, down: 80, toyd: 910, rwin: 400, bed: 250, chair: 480, slips: 400, desk: 700, fruit: 800, ward: 760, doo: 450, hatch: 900, dports: 480, head: 480, places: 480, out: 80, kites: 380, kite: 720, horse: 330, train: 470, balls: 700, dolls: 890, b_lamps: 440, b_quilts: 440, b_chair: 440, b_smoke: 440, b_fount: 430, b_kites: 440, b_home: 400 };
const spot = id => S.scene === 'hall' ? { jang: 470, speaker: 640, thermo: 860 }[id] ?? SPOT[id] : S.scene === 'dining' ? { jang: 340, cook: 700, speaker: 190 }[id] ?? SPOT[id] : SPOT[id];

// ---- stickers ----
const PEEL = { sun: 'That is the sun. It comes off, but it should not.', enough: 'There is a great deal of just enough behind that. Please leave it.', onebun: 'That is one bun, several times. Please leave it.', bulb: 'It is an ordinary bulb, with some friends. Please leave it.', puddle: 'A puddle! Somebody will mop it. Please leave it.', stool: 'It is a stool. The gold is structural. Please leave it.', kite: 'The kite is behind the kite. Please stop checking.' };
function peel(el) {
  if (el.classList.contains('off')) return; const id = el.dataset.h.slice(4); el.classList.add('off'); Snd.fx('peel'); S.peel++; note(PEEL[id]);
  setTimeout(() => { el.classList.remove('off'); Snd.fx('pop'); }, 2200);
}

const mute = (t = .4) => { if (Snd.ctx) Snd.mus.gain.setTargetAtTime(0, Snd.ctx.currentTime, t); };
const unmute = () => { if (Snd.ctx) Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, .3); };
async function curtain(t) { const f = $('#fade'); f.textContent = t; f.hidden = false; $('#panel').innerHTML = ''; note(''); await wait(2300); f.hidden = true; }
async function go(scene, bx) { const f = $('#fade'); f.textContent = ''; f.hidden = false; await wait(420); S.scene = scene; S.bx = bx; f.hidden = true; render(1); follow(); }

// ---- the story ----
const LOOK = ['b_lamps', 'b_fount', 'b_smoke', 'b_quilts', 'b_kites', 'b_chair'];
const QUIET = [
  ['seen', 'Has anybody ever seen the Guest?', [['jang', 'No.'], ['cook', 'No.'], ['doo', 'No.'], ['shin', 'I saw a car once.'], ['cook', 'That was the fish being delivered.'], ['shin', 'It was a good car, though.'], ['jang', 'There are eleven houses like this one. There\'s one on every hill with a view, and they\'re all to be ready by eight, in case.'], ['doo', 'So there are ten other men, each of them sitting in a chair until it\'s warm. I think about them quite often.', 'I don\'t suppose any of us has been told about the others.']]],
  ['bite', 'I bit the persimmon. With the brass thing.', [['cook', 'I know you did, love. It\'s got three teeth. It\'s had the same three teeth since they bought it.', 'It was a lovely bite. I did enjoy it.'], ['jang', 'And I know that Mr. Do sits, and he knows that I turn the pages when there\'s nobody to help me.'], ['doo', 'She does the underlining beautifully. There was one last spring that I still say to myself.'], ['cook', 'You all looked so pleased, every time. I didn\'t like to say anything.'], ['jang', 'No. Nor did I.']]],
  ['where', 'Where does it all go?', [['cook', 'It goes to the carp. What the carp won\'t have goes in the furnace. I scrape it in with the door shut, so as not to smell it.'], ['shin', 'The barley turns grey by the spring. A lorry takes it away from the back, and a lorry brings more to the front.'], ['yun', 'It\'s the same lorry. I sign for it twice.'], ['cook', 'Twenty-two years of dinners. I\'ve never once been asked for the recipe.']]],
  ['apron', 'Who had the apron before me?', [['jang', 'A girl called Hye-rin. She was quick, and she hummed.', 'She asked where the buns went. She asked it in the hall, underneath the speaker.', 'I was standing beside her. I said that she\'d only meant which shelf.'], ['cook', 'You did say it, though. You did try.'], ['jang', 'I unpicked the name myself. It took me the whole evening, because she\'d sewn it on so well.']]],
  ['light', 'That was our building. The last lamp.', [['jang', 'Yes. The first one is mine. My mother is on the fourth floor of Twenty-two. I do hers before anybody else\'s, so that she isn\'t sat there wondering.'], ['yun', 'Nine is mine.'], ['shin', 'Thirty-one.'], ['cook', 'Seventeen. I expect you saw the apology. That\'s my brother\'s handwriting.'], ['doo', 'I haven\'t got one. I live in the cupboard on the landing. It\'s a good cupboard.']]]
];
const X = {
  async open() {
    await curtain('A sunny morning, on foot');
    render(1);
    await say('spk', 'Good morning, happy residents of Building 14! Today one of you will climb the hill, on behalf of everybody\'s legs.');
    await say('ri', 'Now, carry it flat. They\'ve told me it is splendid, so I\'ve put Splendid. I haven\'t been told what it is.', 'That business with the kite. You spoke very well yesterday, Bora. That\'s why it\'s you.');
    await ask('ri', 'So you\'ll go up, and give it to them, and come down. And if you see anything up there…', ['I\'ll see it with gratitude!', 'I\'ll only see the nice parts!', 'I\'ll look at my shoes, joyfully!'], 'Please pick one. I\'ve got to put down which.');
    await say('ri', 'Yes. Good. Keep it level, and be home by nine.');
    await climbTask(); warm(20); S.f.climbed = 1; S.next = ''; S.scene = 'gate'; S.bx = 300; render(1); note('You have arrived at the top, which is where the top is kept. Say good morning to the gate!');
  },
  async quiet() {
    S.scene = 'quiet'; S.dark = true; S.night = true; S.f.candle = 0; S.f.soup = 0; note(''); mute(.2); ['windG', 'rainG', 'statG'].forEach(g => Snd.lev(g, 0)); render(1); $('#panel').innerHTML = ''; await wait(2800);
    await scene(['jang', 'Pull the door to. Keep pulling, until it stops sounding like anything.', 'There.', 'There\'s no speaker in here. It\'s the only room in the city without one. They built it so that the Guest could have a rest from the gratitude.'],
      ['cook', 'We have it for ten minutes. Budge up. I brought the quilt, it was only going in the cupboard. It can go to the cupboard by way of here.'], ['doo', 'Nobody sits in the chair, if you don\'t mind. I\'ve been sitting in chairs all day.'], ['jang', 'Who\'s on the gate?'], ['yun', 'The gate.']);
    const left = QUIET.slice(); let n = 0, last = 0;
    while (left.length) {
      const o = left.map(l => l[1]).concat(n >= 3 ? ['(Just sit.)'] : []);
      const i = await ask('jang', n ? ['', 'What else?', 'Go on. There\'s time.', 'You can ask. It doesn\'t go anywhere.', 'Anything else?'][n] || 'What else?' : 'You can say things in here, if you\'ve got any.', o);
      if (i >= left.length) break; const t = left.splice(i, 1)[0]; await scene(...t[2]); n++; S.f['q_' + t[0]] = 1;
      if (n === 2) {
        await say('cook', 'Here. Eat that while you\'re thinking. It isn\'t stolen. I\'m allowed to taste, and I\'m tasting it with your mouth.'); S.f.soup = 1; render(1);
        const c = talkBox('cook', 'It\'s the soup from upstairs, before it went cold.'); c.innerHTML = '<button>Eat</button>'; await press(c.firstChild); $('#panel').innerHTML = ''; await wait(2600);
        await say('cook', 'When did you last have… no. Don\'t tell me. Have the rest.');
      }
    }
    S.f.soup = 0; render(1); $('#panel').innerHTML = ''; await wait(1800); S.f.candle = 1; render(1); await wait(2200);
    await scene(['shin', 'Look there. Somebody\'s got a candle.'], ['jang', 'Which is that?']);
    await ask('jang', 'Is that yours?', ['That\'s my grandmother.', 'Third floor. She\'s waiting up.', '(Nod.)']);
    await scene(['doo', 'It\'s very bright, isn\'t it? For the size of it.'], ['shin', 'A kite came over the wall yesterday. I\'m to bring in whatever comes over, and it goes up to the gift room, and it\'s written down as a gift from the wind.', 'It has a red corner. It\'s on the end hook. Whoever made it had thought about it.'],
      ['jang', 'I\'ve never counted the kites. I count the hooks.'], ['doo', 'I generally walk up and down that landing at about ten past eight.'], ['yun', 'I\'ve got the scales until nine.'], ['cook', 'Your box is by the stairs, love. I gave it a wipe.']);
    $('#panel').innerHTML = ''; await wait(2600);
    await say('jang', 'That\'s ten minutes.');
    S.f.hushed = 1; S.dark = false; S.next = ''; lose('apron'); give('empty'); Snd.fx('spk'); unmute(); S.scene = 'hall'; S.bx = 860; render(1); note('You have enjoyed the quiet room! Nothing was said, and it was lovely.'); warm(60);
    await say('jang', 'Well! What a refreshing silence.', 'Your box is empty, and ready to go home. Have a last look at the pretty things upstairs, if you like. I shall be here, facing the front door.');
  },
  async back() {
    S.scene = 'back'; S.dark = true; S.night = true; S.bx = 440; S.f.seen = S.f.seen || {}; note(''); mute(1); Snd.lev('windG', .1, 2); render(1); $('#panel').innerHTML = ''; await wait(2200);
  },
  async home() {
    S.f.gone = 1; note(''); $('#panel').innerHTML = ''; await wait(1600); S.next = 'end'; Snd.lev('windG', 0, 1); save(); end();
  }
};

const D = {
  // ---- the gate ----
  async yun() {
    const f = S.f;
    if (S.night) return D.leaveGate();
    if (f.gatein) return say('yun', 'Go on through. It opens inward, on the whole.');
    await say('yun', 'Halt! Happily.', 'I\'ve got to ask who you are, even though they telephoned, and even though I watched you come up.');
    await ask('yun', 'Name, building and purpose?', ['Bora, Building 14, gratitude!', 'Bora, Building 14, more gratitude!', 'Bora! Fourteen! I\'ve brought a splendid!'], 'It isn\'t a hard one. It\'s only that I can\'t fill it in for you.');
    await say('yun', 'Gratitude. That\'s the usual. Onto the scales, please, you and the box together.', 'Everybody is weighed going in, and weighed going out. It\'s so that nothing gets lost on somebody.');
    await weighTask(34.1, '34.1 kilograms, including the box and the scarf.', 'Step down');
    await say('yun', 'Thirty-four point one. They\'ve put three for the gift, so you\'ll be thirty-one point one when you come out. I\'ll write it in now, to save us both the time.');
    const a = await ask('yun', 'You\'re looking at the windows. Did you want to ask something?', ['Is the Special Guest well?', 'Is the Special Guest having a nice day?', 'Does the Special Guest ever wave?'], 'Everybody asks. It\'s all right to ask, so long as it\'s that.');
    await say('yun', ['Radiant, from what I hear.', 'Always. They\'re built with them in.', 'I expect so. I face outwards, so I\'d not have seen.'][a], 'I\'ve not had the pleasure myself. I only do the gate. Housekeeper Jang will know. She\'s in there all day.');
    f.gatein = 1; warm(20); Snd.fx('creak'); render(1); note('The gate has opened! It is not often asked to.');
  },
  async entry() {
    if (S.night) return note('You have already been inside. It was enjoyed.'); if (!S.f.gatein) return note('The gate is closed, in a welcoming way. Speak to Corporal Yun!');
    await go('hall', 130); if (!S.f.hall) { S.f.hall = 1; warm(40); note('Your warmth has been exchanged for modesty, which is better indoors.'); }
  },
  view() { note(S.night ? 'The city is resting its lights.' : 'The city is all still there. Building 14 is the one that looks as if it is about to say something.'); },
  house() { note(S.night ? 'Every window is lit, so that the Guest can see how much there is to see.' : 'Fifty-one rooms. It has been called simple by everyone who was asked.'); },
  fountain() { note('The People\'s Fountain! It runs all day and all night, so that the people know it is there.'); },
  wall() { note('The wall keeps out draughts, foxes, and questions about the wall.'); },
  box() { note('Corporal Yun\'s sentry box. It has a small heater, which has been told about electricity.'); },
  scales() { note('The scales are accurate to a tenth of a kilogram, or one bun.'); },
  sign() { note('The sign says that there is no view. It is quite a large sign, because of the view.'); },
  async leaveGate() {
    await say('yun', 'Halt. Happily.', 'Onto the scales, please. It\'s only so that I can write thirty-one point one, which I have already written.');
    await weighTask(31.6, '31.6 kilograms.', 'Stand very still');
    await say('yun', 'Thirty-one point…');
    await ask('yun', '…There\'s half a kilogram here that didn\'t go in.', ['That\'s the gratitude!', 'I\'ve been made very welcome!', 'I think it\'s the soup, comrade!'], 'I\'m not asking what it is. I\'m asking what I should call it.');
    await say('yun', 'That\'ll be it. Things do weigh more at night. It\'s the dark.', 'Thirty-one point one. There. It looks the same as if I\'d never weighed you.');
    note(''); await say('yun', '(very quietly) Mine was a fish. It was blue. I was nine, and it went over just there, by the pine.', '(very quietly) I asked for this posting. I\'ve been along every hook in that room. It isn\'t there.', '(very quietly) Mind the ribbon on that. It\'s come a bit loose.', 'Safe home, comrade! Watch your step, it\'s sunny!');
    S.f.weighed = 1; S.next = 'back'; save(); await X.back();
  },
  // ---- the hall ----
  async jang() {
    const f = S.f; if (S.scene === 'dining') return D.dinner();
    if (!f.gift) {
      await say('jang', 'Shoes on the rack, please. Socks may stay, if they\'re sincere.', 'You\'re standing on the heated floor now. Give it a moment.'); note('Your feet are warm! They will be returned to normal on your way out.');
      await say('jang', 'I\'m Housekeeper Jang, and this is the House Book. Whatever comes in goes into the book, and then it goes into the house, and then it stays.');
      await ask('jang', 'Now, let\'s see what Building 14 has sent to somebody they\'ve never met.', ['It\'s splendid!', 'I hope it\'s splendid enough!', 'It was no trouble to anybody!'], 'You may answer in the hall. It\'s the speaker\'s favorite room.');
      await quiltTask(); lose('gift'); f.gift = 1; warm(60); Snd.fx('ok'); render(1); note('The gift has been enjoyed by the cupboard!');
      await ask('jang', 'Twenty-two degrees in every room, day and night. So you can imagine how glad we are of a quilt.', ['It must be lovely to have so many!', 'In case it\'s twenty-one!', 'Quilts like to be together!'], 'I count them every spring, to give them some air.');
      await say('jang', 'The girl who does the evening round with me is away. She has been away for some time. You\'ll have her apron.'); give('apron'); render(1);
      await say('jang', 'The house has to be ready by eight. It has been ready by eight every evening for twenty-two years.', 'Cook has the deliveries. Groundsman Shin has the bath. Mr. Do is upstairs with the chair. Then it\'s dinner, and then it\'s the lamps.');
      const a = await ask('jang', 'You\'ve got a question on your face. You had better have it here, where I can see it.', ['Is the Guest pleased with the house?', 'What is the Guest like?', 'Will the Guest be down for dinner?'], 'It can be a small one.');
      await say('jang', ['I have never been told otherwise.', 'Considerate. Very light on the furniture.', 'Dinner is served every evening, and it\'s always finished with.'][a], 'I\'ve not met them myself, you understand. I do the downstairs. Cook would know. The plates come from her, and they go back to her.');
      return note('A whole house to get ready! Start wherever you like, as long as you finish by eight.');
    }
    if (f.kite) return D.goodbye();
    if (f.hushed) return say('jang', 'I\'m only looking at the front door. I shall be looking at it for a quarter of an hour.');
    if (f.lamps) return say('jang', 'It\'s eight o\'clock. We go and check on the quiet room now. All of us. It takes ten minutes.');
    if (f.served) return say('jang', 'A quarter to eight. The lamp board is by the cupboard. I\'ve done the first one.');
    return say('jang', parts().length === 4 && f.carp ? 'All done? Then come through to the dining room.' : ['The pantry is behind you, the bath is on the right, and the best room is up the stairs.', 'Don\'t run. Nobody has ever been late for the Guest.', 'If you hear footsteps overhead, that\'s a very good sign.'][f.said++ % 3]);
  },
  async goodbye() {
    await say('jang', 'There you are. And there\'s your box.');
    await ask('jang', 'Boxes go home empty, so that they can be filled. It is empty, isn\'t it?', ['It\'s empty!', 'It has never been emptier!', 'You can hear how empty it is!'], 'I don\'t need to look. I only need to hear it said.');
    await say('jang', 'Empty. I\'ll put Empty.', 'Hold still, this ribbon\'s coming undone. I\'ll do you a double knot. You want to be careful going down, with an empty one. They crush.', 'And I have a surprise for you, from the Special Guest.');
    give('cert'); Snd.fx('ok'); frameOv('A certificate!', 'It is the one you stamped this afternoon.'); pic(certView('quilt', 'To Bora, Building 14').replace('</svg>', seal + '</svg>')); await next('Be surprised'); closeOv(); warm(100);
    await ask('jang', 'Enjoyed. By a Special Guest. What do you say?', ['I\'ll put it in the barley jar!', 'I never expected it!', 'I\'ll treasure the stamp!'], 'I know. But it\'s got to be something.');
    await say('jang', 'Good night, Bora. You\'ve a very good hand with a pillow.'); S.f.leave = 1; note('Time to go home! Your feet are being returned to normal.');
  },
  async front() {
    if (!S.f.leave) return note(S.f.gift ? 'The house isn\'t ready yet. It is only nearly ready, and has been since it was built.' : 'You have only just arrived! Give the gift to Housekeeper Jang.');
    await go('gate', 600); note('Outside! It is sunny, in the sense that it was.');
  },
  async pantry() { if (!S.f.gift) return note('The gift first!'); if (S.f.lamps) return note('The pantry is asleep, on its feet.'); await go('pantry', 130); if (!S.f.pan) { S.f.pan = 1; warm(30); note('The pantry! There is just enough here.'); } },
  async bathd() { if (!S.f.gift) return note('The gift first!'); if (S.f.lamps) return note('Groundsman Shin is letting the bath out.'); await go('bath', 130); if (!S.f.bat) { S.f.bat = 1; warm(30); note('The bath! Please mind the water. There is some.'); } },
  async up() { if (!S.f.gift) return note('The gift first!'); if (S.f.lamps && !S.f.hushed) return note('It is eight o\'clock. Housekeeper Jang is waiting by the thick door.'); await go('room', 130); if (!S.f.upp) { S.f.upp = 1; warm(30); note('The best room! It is thought to be occupied.'); } },
  async dining() {
    const f = S.f; if (!f.gift) return note('The gift first!'); if (f.served) return note('Dinner is over. It was delicious.');
    if (!(f.sorted && f.bath && f.carp && parts().length === 4)) return note('Dinner is served when everything else is ready. It is keeping warm. It has a room for that.');
    await go('dining', 130); note('The dining room! It seats forty, and has never had to.');
  },
  quilts() { note(S.f.gift ? 'Four hundred and thirteen quilts. They are keeping each other warm.' : 'A cupboard of quilts. It is hoping for one more.'); },
  board() { const f = S.f; if (f.lamps) return note('Every lamp in the house is on! The levers are still warm.'); if (!f.served) return note('The lamp board. It has a lever for each part of the house, and the name of a building under each lever, to say thank you.'); return D.lamps(); },
  async quietd() {
    const f = S.f; if (f.hushed) return note('The quiet room is having some time to itself.'); if (!f.lamps) return note('A very thick door. Behind it is the quiet room, where nothing is said, by arrangement.');
    S.next = 'quiet'; save(); const fd = $('#fade'); fd.textContent = ''; fd.hidden = false; $('#panel').innerHTML = ''; note(''); await wait(900); fd.hidden = true; await X.quiet();
  },
  speaker() { note('The loudspeaker is very good quality. You can hear it breathing in.'); },
  ports() { note('The portraits look exactly the same as yours at home. They look warmer, but that is the room.'); },
  thermo() { S.f.th = (S.f.th || 0) + 1; note(S.f.th === 1 ? 'The thermometer says 22. There is no sticker on it. You check.' : 'It still says 22. It says it without any help.'); },
  chand() { note('Sixty bulbs. They are on in the daytime too, so that they won\'t forget how.'); },
  // ---- the pantry ----
  async cook() {
    const f = S.f; if (S.scene === 'dining') return f.news ? say('cook', 'Go on and lay the table. I\'ll keep the soup steaming.') : D.dinner();
    if (!f.cookmet) {
      await say('cook', 'You\'re from Fourteen. I can always tell. You looked at the shelf, and then you looked at the floor.', 'I\'m Ok-ja. I\'ve cooked dinner here for twenty-two years. Six courses on a Sunday.');
      const a = await ask('cook', 'You\'ll be wanting to know what the Guest likes to eat. They all do.', ['Does the Guest like dumplings?', 'Does the Guest ever have seconds?', 'Does the Guest finish everything?'], 'Take your time. It\'s warm in here.');
      await say('cook', ['There\'s never been one word against a dumpling.', 'Never asked. That\'s breeding.', 'Every plate comes back finished with. Never a mark on it. I\'ve never known such a tidy eater.'][a], 'I\'ve not met them, mind. I send it up through the hatch. It\'s Mr. Do upstairs you want. He has the chair straight after. Or straight before. I forget which.');
      f.cookmet = 1; await say('cook', 'There\'s the afternoon\'s deliveries, look. Everything has a place. The place is full, so you put it in front.'); return note('The deliveries are on the table, waiting to belong somewhere!');
    }
    if (!f.sorted) return say('cook', 'On the table there, love. And every one of them gets a certificate. We don\'t take things without saying who enjoyed them.');
    return say('cook', f.carp ? 'Dinner\'s nearly on. I\'m only waiting for upstairs.' : 'Those buns are for Groundsman Shin, for the carp. Through the hall and on the right.');
  },
  async deliv() {
    const f = S.f; if (f.sorted) return note('A tidy pile of certificates. They go out tonight, on the lorry that brings the barley.'); if (!f.cookmet) return note('Say hello to Cook Ok-ja first!');
    await sortTask(async k => {
      if (k === 'buns') { await ask('cook', 'Fourteen\'s baker, that is. Always comes up right, does Comrade Jin. Six, it says. How many do you make it?', ['Six! One of them is shy!', 'It\'s six if you count the card!', 'Six, and so well behaved!'], 'I\'ve got a good long memory for buns and a very short one for numbers.'); await say('cook', 'Six. I get six as well.'); idle(); }
      if (k === 'apology') { await say('cook', 'Let me see that one.', 'Nice handwriting.', 'No, that\'s all right. You stamp it. Put that it was enjoyed.'); idle(); }
    });
    f.sorted = 1; give('buns'); warm(80); render(1); note('Everything has been put where it already was!');
    await say('cook', 'That\'s you done. Now these are yesterday\'s buns. They\'ve had their day, so they\'re retired. Take them to Groundsman Shin, by the pond.', 'All eleven. He counts them in.');
  },
  barley() { note('Barley from every building in the city. The sacks at the back are holding up the wall, and the wall is holding up the sacks.'); },
  fruits() { note(S.f.sorted ? 'The persimmon from Building 14 is on the top shelf, by the window. It can nearly see home.' : 'Three hundred persimmons on three hundred cushions. They are turned every hour, so that they don\'t get bored.'); },
  buns() { note('Fresh buns, for the Guest\'s breakfast. Then they are for the Guest\'s lunch. Then they are for looking at.'); },
  oven() { note('Three ovens. Two of them are on to keep the third one company.'); },
  cat() { Snd.fx('nabi'); note('This cat looks exactly like Nabi, only more so. It can\'t be Nabi. Nabi has told nobody about this.'); },
  async backhall() { await go('hall', { pantry: 190, bath: 640, dining: 500 }[S.scene]); if (S.f.served && !S.f.lamps) note('A quarter to eight! The lamps are next.'); },
  // ---- the bath ----
  async shin() {
    const f = S.f;
    if (!f.shinmet) {
      f.shinmet = 1; await say('shin', 'Mind where you put your feet. That\'s water, that is.', 'I\'m Shin. I do the garden, the fountain, the pond, and anything else that\'s wet.');
      await ask('shin', 'Which building are you? Fourteen? With the green pump?', ['That\'s our pump! It\'s shy!', 'It\'s a very peaceful pump!', 'It gives everything it has!'], 'It\'s got a red knob on the handle. I only know because of the drawings.');
      await say('shin', 'Aye. Well. I\'ve got the other end of it.');
      await ask('shin', 'Forty degrees, up to the gold line, every night. I let it out again at nine.', ['The Guest must be so clean!', 'Does the Guest like bubbles?', 'It must be a very quick bath!'], 'There\'s an echo in here. You\'ve only got to say half of it.');
      await say('shin', 'I couldn\'t say. I\'m not in here when it\'s going on. I\'ll tell you what, though: never once left a wet towel.', 'Taps are on the wall, there.'); return note('Draw the bath! The taps have the names of old friends on them.');
    }
    if (!f.bath) return say('shin', 'You\'ll want all four taps. No one of them has got enough.');
    if (f.sorted && !f.carp) return say('shin', 'Are those the buns? The pond\'s behind me. They\'ll have heard you coming.');
    return say('shin', f.carp ? 'I\'ll skim that last one off before anybody\'s sorry about it.' : 'Cook\'ll have some buns for the pond. She generally does.');
  },
  async taps() { const f = S.f; if (f.bath) return note('The taps are empty, and proud of it.'); if (!f.shinmet) return D.shin(); await bathTask(); f.bath = 1; warm(80); render(1); note('The bath is drawn! Nobody is allowed to be in it, which keeps it lovely.'); await say('shin', 'Bang on the line. That\'s all four of them dry until morning.', 'You\'ll have noticed yours takes a while to come back. That\'s not the pump\'s fault. I\'ve always wanted to tell somebody that.'); },
  tub() { return S.f.bath ? note('It is a puddle, forty degrees, two meters deep.') : note('The bath is empty. It is the only thing here that is, and it won\'t be for long.'); },
  towels() { note('Thirty-six towels. They are washed when they have been used, and also when they haven\'t.'); },
  async pond() {
    const f = S.f; if (!has('buns')) return note(f.carp ? 'The carp are lying down.' : 'The carp pond. The carp are the largest residents of the hill.');
    if (!f.shinmet) return D.shin();
    await carpTask(); f.carp = 1; lose('buns'); warm(60); render(1); note('The buns have been retired, with honors!');
    await say('shin', 'Eleven. Well, ten and one floating.', 'They used to be about so long, those carp. When I started.');
    await ask('shin', 'We get all sorts in that pond. Things blow over the wall. There was a kite only yesterday.', ['I\'ve never seen a kite!', 'What a lucky kite!', 'Nobody has lost one that I know of!'], 'I\'m only passing the time. It\'s all wrote down as gifts, whatever it is.');
    await say('shin', 'No. That\'s what I thought.', 'It had a red corner on it. I dried it off, before I hung it up. No reason.');
  },
  // ---- the best room ----
  async chair() {
    const f = S.f; if (f.doo) return note('The chair is warm! Somebody must have only just got up.');
    await say('doo', 'Don\'t get up. No. I mean that I can\'t get up. One more minute, please. It has to be warm all the way through.', '…', 'There. Thirty-seven degrees.');
    f.doo = 1; render(1); await say('doo', 'I\'m Do. I do the chair. I do the slippers as well: I walk them up and down at night, so that they will have been walked in.', 'There was an examination. They measured my feet, and I\'d passed.');
    await say('doo', 'Housekeeper Jang says you\'re to help make it look as if someone lives here. Not just anyone. Someone.', 'It\'s the bed, the slippers, the book and the fruit. It should be careless, but it mustn\'t be untidy.'); note('Make the room look lived in! Try not to be seen to have tried.');
  },
  async doo() {
    if (S.f.hushed) return say('doo', 'I\'m about to walk up and down on the landing. I may be some time. I may cough.');
    if (parts().length === 4) return say('doo', 'Would you look at that. You\'d swear they had only just stepped out.');
    return say('doo', ['The pillow wants a good firm think.', 'I\'d do the bite last. It turns brown, and then it looks like yesterday\'s.', 'When I\'ve finished the slippers they\'re quite warm. I try not to notice.'][S.f.said++ % 3]);
  },
  async lived(k, task) {
    const f = S.f; if (!f.doo) return note('Mr. Do is in the middle of warming the chair. It is rude to start without him.'); if (f[k]) return note({ bed: 'A dent! Somebody has been asleep here.', slips: 'Somebody has stepped out of these.', book: `Somebody has underlined "${thought()}".`, bite: 'One bite! Somebody was here.' }[k]);
    const r = await task(); if (k === 'book') f.line = r; f[k] = 1; warm(40); render(1); note(`Proof! ${PROOF[k]}. The Guest has been here!`);
    if (parts().length === 4) {
      await say('doo', 'Oh, that\'s good. That\'s very good. If I didn\'t know better, I\'d go and put the kettle on.');
      const a = await ask('doo', 'I do know better, of course. I mean, I know that they\'re busy.', ['You must see the Guest every day!', 'What is the Guest\'s voice like?', 'Does the Guest say thank you for the chair?'], 'It\'s only that somebody\'s usually asked me by now.');
      await say('doo', ['Me? No. I\'m always out of the chair before.', 'I\'ve heard footsteps at night. Up and down. But that… well. That was footsteps.', 'It\'s never been complained of. For a chair, that\'s the same thing.'][a], 'You want to ask the young man on the gate. He\'d see anybody who came or went.'); note('Everybody knows somebody who has nearly met the Guest!');
    }
  },
  bed() { return D.lived('bed', pillowTask); }, slips() { return D.lived('slips', slipperTask); }, desk() { return D.lived('book', bookTask); }, fruit() { return D.lived('bite', biteTask); },
  rwin() { note(S.night ? 'You can\'t see the city from here at night. You can see the room again, with you in it.' : 'The curtains are kept half drawn. The city is thought to be tiring to look at.'); },
  ward() { note('Sixty coats. Some of them have never been outside, and one of them has asked.'); },
  async down() { await go('hall', 340); },
  async toyd() { if (!S.f.hushed) return note('A small door. It is the gift room, for things that were given without being asked for. It is not on today\'s round.'); await go('toys', 130); note('The gift room! Everything here was a surprise to the person who gave it.'); },
  // ---- the gift room ----
  async out() { await go('room', 860); if (S.f.kite) note('The landing is empty. You can hear someone being noisy on it.'); },
  async kite() {
    const f = S.f; if (f.kite) return note('The kite is still there. Well done!'); note('"Gift of the wind. Building unknown. Received with gratitude." It has a red corner.'); $('#panel').innerHTML = ''; await wait(2400);
    mute(.6); await foldTask(); f.kite = 1; S.land = 'kite'; warm(100); render(1); Snd.fx('ok'); unmute(); note('You have left the kite exactly where it is! Well done!');
  },
  kites() { note('Five other kites. The labels say "Gift of the wind", with five different dates.'); },
  horse() { note('A rocking horse. It has been rocked every Thursday, by Mr. Do, with his eyes closed.'); },
  train() { note('A train set. It has one station, and the train is already there.'); },
  balls() { note('Three balls and one small shoe. Somebody went home from a game with one shoe on, and said it had always been like that.'); },
  dolls() { note('Six dolls. They were asked whether they wanted to be played with, and nobody wrote down the answer.'); },
  // ---- dinner and lamps ----
  async dinner() {
    const f = S.f; if (f.served) return say('jang', 'The lamps, Bora. In the hall.'); if (f.news) return say('jang', 'The table, please. Seven pieces, and nobody at the other thirty-nine places.');
    await say('jang', 'Bora! Have you heard? There\'s been a page turned.', `And underlined. "${thought()[0].toUpperCase() + thought().slice(1)}." I've read it over several times. There's such a lot in it.`, 'I\'ve telephoned it down to the broadcasting office.');
    await say('cook', 'And the persimmon! One bite! Twenty-two years I\'ve been sending up fruit, and there\'s one bite out of it!', 'It was Fourteen\'s. I put yours on the top, love. I thought, well. You never know.');
    await ask('cook', 'Excuse me. It\'s the onions. We\'re not having onions.', ['It must have been a wonderful persimmon!', 'The Guest has such good taste!', 'I\'m so happy for the persimmon!'], 'You needn\'t say anything. Only, the speaker\'s on.');
    f.news = 1; note('Everyone has seen the proof! Now lay the table.');
  },
  async places() {
    const f = S.f; if (f.served) return note('Forty places, all clean. One of them has been washed.'); if (!f.news) return D.dinner();
    await layTask(); f.laid = 1; warm(40); render(1); await say('cook', 'Soup\'s coming up. Mind, it\'s hot. It\'s beef.'); idle();
    await dinnerTask(async k => {
      if (k === 'course0') { await say('cook', 'It\'s come back. All of it. Was it all right?'); await ask('jang', 'Bora was behind the chair. What did the Guest make of the soup?', ['Speechless with pleasure!', 'Too moved to swallow!', 'The Guest is saving it for everyone!'], 'It has to go in the book while it\'s still true.'); }
      if (k === 'course1') await ask('jang', 'And the fish?', ['The fish was honored!', 'The Guest left it for the fish\'s sake!', 'It was eaten with the eyes!'], 'Take the plate with you while you think. It\'s heavy when it\'s full.');
      if (k === 'course2') { await say('cook', 'Not one bun. Well. There was the persimmon, of course. You can\'t expect them to be hungry after a persimmon.'); await say('jang', 'I\'ll put: "The Guest dined well, and thought of others."', 'That\'s dinner. The hatch, please, Cook, and then the furnace.'); }
      idle();
    });
    f.served = 1; warm(100); S.night = false; render(1); note('Dinner was delicious! Every plate came back full of gratitude.'); await say('jang', 'A quarter to eight. It\'s time for the lamps. Come through to the hall when you\'ve folded the swan.');
  },
  hatch() { note(S.f.served ? 'The dinner has gone down through the hatch. You can hear the furnace saying grace.' : 'The dinner comes up through here, and goes back down through here. It gets quite a tour.'); },
  dports() { note('The portraits face the table. They have watched eight thousand dinners, and never once asked for the salt.'); },
  head() { note('The Guest\'s chair. Mr. Do warmed it at six. Please don\'t touch it, or he will have to start again.'); },
  async lamps() {
    await say('jang', 'Each lever does a part of the house. The city hasn\'t enough for both, so it\'s lent to us, by whoever is written underneath.', 'I\'ve done the first one. You may do the rest in any order you like, and we\'ll have yours at the end.'); idle();
    await lampTask(async () => {
      note(''); await say('spk', 'Good evening, happy residents! Tonight\'s thought comes from the hill itself. It was underlined this very afternoon.', `The thought is: "${thought()[0].toUpperCase() + thought().slice(1)}."`, 'Please discuss it with your families, by the light of your lamps. Tonight there is plenty of electricity.');
      await ask('jang', 'It goes off at eight, whoever does it. I\'ve found that it\'s kinder if it\'s somebody who knows them. Gently, now.', ['Gently!', 'As gently as I can!', 'So gently that nobody will notice!'], 'I can\'t do this one for you. I would. It wants a name in the book.'); idle();
    });
    S.f.lamps = 1; S.night = true; warm(200); render(1); note('The house is ready! It is eight o\'clock, and you could read a newspaper in any of the fifty-one rooms.');
    await say('jang', 'Thank you, Bora. Eight exactly.', 'Now we go and check on the quiet room. It\'s that thick door. All the staff check it, every evening. It takes ten minutes.');
  },
  // ---- looking back ----
  async b(k, t) { S.f.seen[k] = 1; note(t); await wait(700); },
  b_lamps() { return D.b('b_lamps', 'The lamps. That\'s Nine, and Seventeen, and the School. The one over the chair is ours.'); },
  b_fount() { return D.b('b_fount', 'The fountain. That\'s our pump.'); },
  b_smoke() { return D.b('b_smoke', 'The chimney. That\'s the dinner. You can smell the fish from here.'); },
  b_quilts() { return D.b('b_quilts', 'The cupboard, behind that small window. Grandma\'s jacket is in there. So is somebody\'s green one.'); },
  b_kites() { return D.b('b_kites', 'The gift room. Five kites and an empty hook.'); },
  b_chair() { return D.b('b_chair', 'Mr. Do, at the window. He puts one hand up. Then he sits down again, to start on tomorrow.'); },
  async b_home() {
    if (LOOK.some(k => !S.f.seen[k])) return note('Flat 302. She\'s still up.'); note('Flat 302.');
    $('#panel').innerHTML = '<div class="talk"><p>The box hardly weighs anything.</p><button>Go home</button></div>'; scrollTalk(); await press($('#panel button')); return X.home();
  }
};

async function hit(id, el) {
  if (id.startsWith('stk:')) return peel(el);
  if (busy || !D[id]) return; busy = true; const my = run; Snd.init();
  const b = $('#bora'); S.bx = spot(id) ?? S.bx;
  if (b) { b.style.transform = `translate(${S.bx}px,${Rooms[S.scene].y}px)`; b.classList.add('walk'); follow(); } await wait(480); if (my !== run) return;
  await D[id]();
  if (my !== run || S.next === 'end') return; busy = false; render(); save();
}
$('#scroll').addEventListener('click', e => { const h = e.target.closest('[data-h]'); if (h) hit(h.dataset.h, h); });
$('#scroll').addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const h = e.target.closest('[data-h]'); if (h) { e.preventDefault(); hit(h.dataset.h, h); } });
$('#snd').onclick = () => { const on = Snd.toggle(); $('#snd').textContent = on ? 'Music on' : 'Music off'; $('#snd').setAttribute('aria-pressed', on); };

async function start(state) {
  run++; const my = run; S = state; busy = true; $('#full').innerHTML = ''; closeOv(); $('#fade').hidden = true; note(''); oldJoys = [];
  Snd.init(); if (Snd.ctx) { Snd.ctx.resume(); if (S.dark) mute(); else unmute(); ['windG', 'statG', 'rainG'].forEach(g => Snd.lev(g, 0)); }
  if (S.next === 'end') return end();
  render(1); $('#panel').innerHTML = ''; follow();
  if (S.next && X[S.next]) { await X[S.next](); if (my !== run || S.next === 'end') return; }
  busy = false; render(); save();
}
function title() {
  const old = saved(); run++; document.body.className = '';
  $('#full').innerHTML = `<div id="title"><svg class="bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${R(0, 0, 1200, 800, '#ffd9cf')}${[...Array(18)].map((_, i) => `<path d="M600 560L540-600h120z" fill="#ffc6bb" transform="rotate(${i * 20} 600 560)"/>`).join('')}
    ${P('M0 760Q330 585 600 585t600 175v40H0z', '#a8d8cb')}${P('M540 800q-10-90 40-140t10-70h20q-20 40 20 80t30 130z', '#fff0e0')}
    ${G(600, 588, '<g transform="scale(.7)">' + R(-190, -110, 380, 120, '#fffaf0') + P('M-222-108L0-206 222-108z', '#d9322e') + R(-222, -108, 444, 12, '#ffd34d') + [...Array(9)].map((_, i) => R(-184 + i * 44, -96, 13, 106, '#ffe9c9')).join('') + [...Array(8)].map((_, i) => R(-164 + i * 44, -78, 20, 52, '#ffc23c', 10)).join('') + R(-24, -54, 48, 64, '#a63b41', 6) + '</g>')}
    ${G(250, 776, `<g transform="scale(.98)">${Who.jang()}</g>`)}${G(380, 782, `<g transform="scale(.98)">${Who.cook()}</g>`)}${G(600, 786, `<g transform="scale(1.12)">${Who.bora()}</g>`)}${G(600, 736, giftBox(.62))}${G(806, 780, `<g transform="scale(.98)">${Who.doo()}</g>`)}${G(930, 780, `<g transform="scale(.98)">${Who.shin()}</g>`)}</svg>
    <div><h1>The House on the Hill</h1><div class="ko">평양의 아침 · A cozy tale, act four</div><p>Sort, pour, polish and light one beautiful house for a Guest who is expected at any moment.</p>
    <div class="row">${old && old.next !== 'end' && old.f && old.f.climbed ? '<button id="cont">Continue happily</button>' : ''}<button id="new1">Begin happily</button><button id="new2">Begin very happily</button></div></div></div>`;
  $('#new1').onclick = $('#new2').onclick = () => start(fresh()); if ($('#cont')) $('#cont').onclick = () => start(old);
}
function end() {
  document.body.className = ''; unmute();
  const rows = [['Weather', 'Sunny'], ['Modesty', S.warm + '%'], ['Gifts given', '1, splendid'], ['Guests met', '0, radiantly'], ['Proof of the Guest', '4 pieces, all new'], ['The Guest\'s thought for the day', `"${thought()[0].toUpperCase() + thought().slice(1)}"`], ['Buns counted', '6 of 6'], ['Lamps lit', '51 rooms'], ['Kites', 'Still there'], ['Your weight on leaving', '31.1 kg, as written'], ['Times you hesitated', S.hes ? `${S.hes}, noted` : '0, noted'], ['Stickers checked', S.peel ? `${S.peel}. Why?` : '0. Good!']];
  $('#full').innerHTML = `<div id="end"><h1>A perfect visit!</h1><p>Act four is complete. Here is what happened.</p><dl>${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl><p>Act five has already been rehearsed.</p><button id="re">Have the same day again</button></div>`;
  $('#full').scrollTop = 0; $('#re').onclick = title;
}
title();
