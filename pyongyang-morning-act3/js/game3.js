const KEY = 'pyongyang-morning-act3';
const fresh = () => ({ scene: 'school', day: 4, night: false, warm: 640, hes: 0, peel: 0, bx: 500, inv: ['umb'], f: {}, next: 'open', land: '', got: {}, art: '', stones: 0, kg: 0, saw: 0, helped: 0, spare: 0 });
let S = fresh(), busy = false, run = 0;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
const note = (t) => { const n = $('#note'); n.textContent = t; n.classList.remove('new'); void n.offsetWidth; if (t) n.classList.add('new'); };
const warm = (n) => { S.warm += n; hud(); };
const has = i => S.inv.includes(i), give = i => { if (!has(i)) S.inv.push(i); }, lose = i => S.inv = S.inv.filter(x => x !== i);
const never = () => new Promise(() => {});
const music = (v, t = .4) => { if (Snd.ctx) Snd.mus.gain.setTargetAtTime(v, Snd.ctx.currentTime, t); };

// a few more noises
{ const old = Snd.fx.bind(Snd), n = (f, d, l, v, t) => Snd.note(f, Snd.now(d), l, v, t); const more = {
  min: () => [494, 440, 587].forEach((f, i) => n(f, i * .08, .09, .07)), eunbi: () => [587, 587, 659].forEach((f, i) => n(f, i * .07, .08, .06)), chol: () => [220, 196].forEach((f, i) => n(f, i * .2, .24, .08)), hana: () => [698, 784, 740].forEach((f, i) => n(f, i * .07, .08, .05)),
  yun: () => [349, 392, 370].forEach((f, i) => n(f, i * .1, .11, .07)), sweep: () => { Snd.lev('statG', .06, .05); setTimeout(() => Snd.lev('statG', 0, .2), 140); }, horn: () => [330, 330].forEach((f, i) => { n(f, i * .28, .22, .12, 'square'); n(f * 1.26, i * .28, .22, .08, 'square'); }),
  car: () => { Snd.lev('windG', .5, .5); setTimeout(() => Snd.lev('windG', 0, 1), 1100); }, clank: () => { n(820, 0, .3, .1, 'square'); n(1240, .01, .4, .06); }, pen: () => n(1500 + Math.random() * 500, 0, .025, .02, 'square'), stamp: () => { n(120, 0, .15, .4, 'sine'); n(784, .1, .4, .06); },
  snap: () => { n(1400, 0, .05, .16, 'square'); n(300, .03, .3, .08); }, bell: () => [0, .5, 1].forEach(d => { n(988, d, .9, .1); n(1976, d, .5, .03, 'sine'); }), above: () => [392, 494, 587, 784, 740, 587, 494, 440].forEach((f, i) => n(f, i * 1.1, 2.6, .05, 'sine')) };
  Snd.fx = k => { if (!Snd.ctx) return; more[k] ? more[k]() : old(k); }; }

const NAMES = { ri: ['Leader Ri', '리 인민반장'], spk: ['The loudspeaker', '방송'], bora: ['Bora', '보라'], min: ['Min-ho', '민호'], yun: ['Teacher Yun', '윤 선생님'], eunbi: ['Eun-bi', '은비'], chol: ['Chol', '철이'], hana: ['Hana', '하나'] };
const ITEMS = {
  umb: ['Your umbrella', () => 'The handle is marked ㅂ. It has always been yours, for three days now.'],
  thread: ['A loose thread', () => 'It was holding a sack together. The sack is happy to be a sheet. It is forty meters long.'],
  bamboo: ['Two bits of broom', () => 'Bamboo. The broom is lighter now, and sweeps just as much.'],
  tin: ['An empty tin', () => 'Full of potential! It isn\'t iron, so it didn\'t count.'],
  paper: ['The sun (face down)', () => 'You are looking after the sun. Please put it back when you have finished.'],
  kite: ['Nothing', () => 'You aren\'t holding anything.'],
  medal: ['Medal', () => 'For collecting iron. It is made of iron. Next year it can be collected.'],
  stone: ['A small stone', () => 'It has a line on it. It must be a chip off a bigger one.'],
  cert: ['Certificate', () => '"Bora volunteered, and was chosen, in that order."'],
  string: ['A tin of string', () => 'What was left. It isn\'t attached to anything.']
};

const three = () => S.f.stones && S.f.road && S.f.iron;
function joys() {
  const f = S.f;
  if (S.night) return [f.shared ? ['Be chosen', 1] : ['Share a fault'], ['Go home delighted']];
  if (!f.lesson) return [f.count ? ['Be present', 1] : ['Be present'], ['Learn something you know'], ['Have recess, spontaneously']];
  if (!f.form) return [['Learn something you know', 1], f.market ? ['Have a fault', 1] : ['Find a fault'], ['Decide to volunteer']];
  return [f.stones ? ['Be moved by stones', 1] : ['Move stones'], f.road ? ['Not see a car', 1] : ['Sweep the road'], f.iron ? ['Win a medal for iron', 1] : ['Collect iron'], ['Share a fault this evening']];
}
let oldJoys = [];
function hud() { $('#wnum').textContent = S.warm + '%'; $('#wbar').style.width = Math.min(230, S.warm * .3) + '%'; }
const HOOD = { school: ['yun', 'eunbi', 'chol', 'hana', 'min'], class: ['yun', 'eunbi', 'chol', 'hana', 'min'], bank: ['eunbi', 'chol', 'hana', 'min'], hill: [] };

function idle() {
  const j = joys(), p = $('#panel'), sc = SC[S.scene], up = S.scene === 'hill', hood = S.night && S.scene === 'school' ? ['min'] : HOOD[S.scene];
  if (up) { p.innerHTML = '<div class="idle"></div>'; return; }
  p.innerHTML = `<div class="idle"><h2>${sc.t}<small>${sc.ko}</small></h2><div><h3>Today's joys</h3><ul>${j.map((a, i) => `<li class="${a[1] ? 'ok' : ''} ${oldJoys[i] && oldJoys[i] !== a[0] ? 're' : ''}">${a[0]}</li>`).join('')}</ul></div>`
    + `<div><h3>Your classmates <span>(40 of 40)</span></h3><div class="hood">${hood.map(w => `<figure>${bust(w)}${NAMES[w][0]}</figure>`).join('')}</div>`
    + `<h3>Your bag</h3><div class="bag">${S.inv.map(i => `<button data-item="${i}">${ITEMS[i][0]}</button>`).join('')}</div></div><button class="link full" id="again">Back to the title</button></div>`;
  oldJoys = j.map(a => a[0]);
  p.querySelectorAll('[data-item]').forEach(b => b.onclick = () => { Snd.fx('pop'); note(ITEMS[b.dataset.item][1]()); });
  $('#again').onclick = () => title();
}
const scrollTalk = () => { if (innerWidth < 960) $('#panel').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
function talkBox(who, text) {
  $('#panel').innerHTML = `<div class="talk"><div class="top">${bust(who, 'face')}<div class="who">${NAMES[who][0]}<small>${NAMES[who][1]}</small></div></div><p></p><p class="late" hidden></p><div class="ch" style="display:grid;gap:12px"></div></div>`;
  $('#panel p').textContent = text; scrollTalk(); Snd.fx(who); return $('#panel .ch');
}
async function say(who, ...lines) {
  for (const t of lines) { const c = talkBox(who, t); c.innerHTML = '<button>Next</button>'; const b = c.firstChild; b.focus({ preventScroll: true }); await press(b); b.remove(); Snd.fx('pop'); }
}
// Every option agrees. If you take too long, somebody notices. late = [line] lets the silence stand instead.
async function ask(who, text, opts, late, quiet) {
  const c = talkBox(who, text), my = run; let tm;
  const pick = await new Promise(r => {
    const put = (o, bar) => { c.innerHTML = (bar ? '<div class="timer"><i style="animation-duration:15s"></i></div>' : '') + o.map((_, i) => `<button data-i="${i}"></button>`).join(''); c.querySelectorAll('button').forEach((b, i) => { b.textContent = o[i]; b.onclick = () => { clearTimeout(tm); r(quiet && o.length === 1 ? 'quiet' : i); }; }); };
    put(opts, late || quiet);
    if (late || quiet) tm = setTimeout(() => { if (my !== run) return; S.hes++; if (quiet) return put([quiet]); Snd.fx(who); const l = $('#panel .late'); l.textContent = late; l.hidden = false; put([opts[0], opts[0], opts[0]]); }, 15000);
  });
  c.innerHTML = ''; Snd.fx('pop'); return pick;
}

function goal() {
  const f = S.f;
  if (S.scene === 'hill') return f.flown ? (f.talked ? [] : ['minw']) : ['min'];
  if (S.night) return S.scene === 'school' ? ['min'] : [];
  if (S.scene === 'class') return ['yun'];
  if (S.scene === 'school') { if (!f.count) return ['yun']; if (!f.lesson) return ['school']; if (!f.market) { const g = ['eunbi', 'chol', 'hana', 'min'].filter(k => !f['m_' + k]); return !f.m_eunbi ? ['eunbi'] : g.length ? g : ['eunbi']; } return ['yun']; }
  if (!f.met) return ['min']; const g = []; if (!f.stones) g.push('stones'); if (!f.road) g.push('broom'); if (!f.iron) g.push('scales');
  return g.length ? g : !f.parts ? ['min'] : !f.sunoff ? ['sun'] : ['path'];
}
function render(keepPanel) {
  const b = document.body, sc = SC[S.scene]; scarfCut = !!S.f.made; b.classList.toggle('up', S.scene === 'hill'); b.classList.toggle('hush', !!S.f.hush);
  const el = $('#scroll'), sl = el.scrollLeft, m = sc.marks;
  el.innerHTML = `<svg viewBox="0 0 1000 600" role="group" aria-label="${sc.t || 'The hill'}">${sc.draw(S)}<g id="bora" style="transform:translate(${S.bx}px,${sc.y}px)" pointer-events="none"><g class="bob">${Who.bora()}</g></g>${busy ? '' : goal().map(k => mark(...m[k])).join('')}</svg>`;
  el.scrollLeft = sl; S.land = ''; hud(); if (!keepPanel) idle();
}
function follow() { const sc = $('#scroll'), w = sc.scrollWidth; if (w > sc.clientWidth + 4) sc.scrollTo({ left: S.bx / 1000 * w - sc.clientWidth / 2, behavior: 'smooth' }); }

// ---- stickers ----
const PEEL = { water: '', sun: 'That is the sun. It comes off, but it should not.', sun2: 'That is the spare sun. There is only one of those.', flame: 'Careful! It is hot. It says so on the back.', pupil: 'There is a pupil under the pupil. Please leave them to their work.', pupil2: 'Twenty-three is concentrating.', pupil3: 'Thirty-seven has never been so cheerful.', clean: 'There are no leaves under there. They are on top of the road, underneath.', tick: 'It is correct all the way down.' };
function peel(el) {
  const id = el.dataset.h.slice(4);
  if (id === 'sun' && S.scene === 'bank' && S.f.parts && !busy && ov.hidden) return hit('sun', el);
  if (el.classList.contains('off')) return; el.classList.add('off'); Snd.fx('peel'); S.peel++;
  if (ov.hidden) note(PEEL[id]); else cap(PEEL[id]);
  setTimeout(() => { el.classList.remove('off'); Snd.fx('pop'); }, 2200);
}
function peelable(root) { root.querySelectorAll('.stk').forEach(e => { e.onclick = () => peel(e); e.onkeydown = k => { if (k.key === 'Enter') peel(e); }; }); }

// ---- the story ----
async function step(k) { S.next = k; save(); await X[k](); }
const back = (text) => { S.next = ''; if (text) note(text); };
const X = {
  async open() {
    render(1);
    await say('spk', 'Good morning, happy residents of Building 14! The Special Guest enjoyed yesterday\'s visit very much.', 'Today is Volunteer Day. You will be delighted to hear that you have already signed up.');
    back('School! Teacher Yun is taking the register. Go and be counted!');
  },
  async climb() {
    // the wire only goes so far up
    const f = S.f; await curtain('Up the hill, to look at how clean it is');
    Object.assign(S, { scene: 'hill', bx: 400 }); render(1); $('#panel').innerHTML = ''; document.body.classList.add('fading'); Snd.lev('windG', .1, 3); music(.2, 1);
    note('What a lovely tidy hill! Everyone is hap'); await wait(3000); music(.06, 1); note('What a    ely  idy   ll'); await wait(2300); note('   t           y'); music(0, .6); Snd.lev('windG', .17, 2); await wait(2200); note('');
    document.body.classList.remove('fading'); await wait(1600);
    await say('min', 'That\'s the last one. The wire stops there. I walked along it once, to see.', 'You can hear it stop, if you stand here.');
    const k = await ask('min', 'Listen.', ['It\'s so quiet.', 'So it can\'t hear us?', '(Listen.)']);
    await say('min', ...[['There\'s a bird, though. And the grass does that.'], ['I don\'t think so. I said some things to check. Nothing happened.', 'I said "bucket". That was the first one.'], ['…', 'There. That\'s the wind on its own.']][k]);
    await say('min', 'I\'ve got everything. Do you want to help me make it?'); back();
  },
  async evening() {
    document.body.classList.add('fading'); music(.5, 1); Snd.lev('windG', 0, 1); await curtain('Back down, and one minute late');
    document.body.classList.remove('fading'); Object.assign(S, { scene: 'class', night: true, bx: 625 }); lose('paper'); lose('thread'); lose('bamboo'); lose('tin'); oldJoys = []; render(1); Snd.fx('ok');
    note('There you are! Nothing happened this afternoon, and it was all counted.'); warm(60);
    await say('spk', 'Good evening, happy volunteers! Today you moved four thousand stones. There is electricity for this.');
    await say('yun', 'Sit down, sit down. Everybody\'s here. Leader Ri has come to listen.', 'Remember, a small one each. And then one for a friend.');
    await say('ri', 'Please don\'t mind me. I\'m only the pen.');
    const F = k => FAULTS[S.got[k] || { eunbi: 'pencil', chol: 'scarf', hana: 'hum', min: 'late', bora: 'hand' }[k]][1];
    await say('eunbi', `${F('eunbi')}. I think about it at night. I have stopped.`);
    await say('yun', 'Thank you, Eun-bi. Very clear. You could hear the full stop.');
    await say('chol', `${F('chol')}.`, 'I\'m sorry about it with my eyes open.');
    await say('yun', 'Thank you, Chol. You may close them now, in reflection.');
    await say('hana', `${F('hana')}! I'm very sorry! And I was cold.`);
    note('Hana was cold'); music(.1, .2); await wait(1700);
    await say('yun', '…Cold with excitement.', 'She hadn\'t finished her sentence. She was cold with excitement. Weren\'t you, Hana?');
    music(.5, .3); note('Hana was cold with excitement!'); await say('hana', 'Yes! I was! I still am!'); await say('ri', '"With excitement." Got that.');
    await say('yun', 'Bora. When you\'re ready. That\'s now.');
    await confessTask(S.got.bora || 'hand'); warm(50); render(1);
    await ask('yun', 'Beautiful. And one for a friend. You have something about Min-ho, I think.', ['Min-ho was one minute late.', 'He was late, by one minute!', 'One minute late, was Min-ho!'], 'It\'s only a minute, Bora. He can spare it.');
    await say('yun', 'One minute. Thank you. That\'s just the right size. And why were you late, Min-ho?');
    S.f.hush = 1; render(1); music(0, .15); note(''); $('#panel').innerHTML = ''; await wait(1700);
    await say('yun', 'No. You don\'t have to…'); $('#panel').innerHTML = '';
    await coverTask();
    S.f.hush = 0; S.f.shared = 1; render(1); await wait(900);
    await say('ri', '"My kite went over the wall as our gift. Nobody lives there who isn\'t thinking of us. It smelled of our buns, which is how we knew they had arrived."', 'That\'s…', 'I\'ve been writing these down for nineteen years. That\'s the best one I\'ve ever had.');
    music(.5, .1); Snd.fx('ok'); note('What a heartwarming evening! Nobody said anything!'); warm(200);
    await say('ri', 'A gift, though. From Building 14. That went up there on its own, without a form.', 'It\'ll have to go again. Properly. Something in a box, carried by hand. By a volunteer.');
    await ask('ri', 'You signed up for "Anything else" this morning, Bora.', ['What an honor!', 'I was hoping it was me!', 'I remember deciding that!'], 'It\'s a very nice signature. It\'s even in the right place.');
    give('cert'); Snd.fx('ok'); note('You have been chosen! Tomorrow you will carry Building 14\'s gift to the house on the hill!'); render(1);
    await say('ri', 'Tomorrow morning. Clean shoes.', 'You finish other people\'s sentences very well, Bora. I\'d only do it when you have to.');
    await say('yun', 'Class dismissed. Straight home, please. All forty.');
    await step('dusk');
  },
  async dusk() { await go('school', 480); document.body.classList.remove('fading'); back('What a perfect Volunteer Day! Min-ho is on the bench by the gate, being proud of you.'); }
};
async function curtain(t) { showStage(); const f = $('#fade'); f.textContent = t; f.hidden = false; $('#panel').innerHTML = ''; note(''); await wait(2300); f.hidden = true; }
async function go(scene, bx) { showStage(); const f = $('#fade'); f.textContent = ''; f.hidden = false; await wait(420); S.scene = scene; S.bx = bx; f.hidden = true; render(1); follow(); }

const D = {
  // ---- school ----
  async yun() {
    const f = S.f;
    if (S.scene === 'class') {
      if (f.lesson) return;
      await say('yun', 'Good morning, all forty. We have arithmetic first. Don\'t work it out. Just think how it makes you feel.');
      await lessonTask(); f.lesson = 1; warm(30);
      await say('yun', 'Well done. Now, this evening is Sharing Circle. Everybody shares one fault of their own, and one of a friend\'s.', 'A small one, please. Not nothing. Nothing worries people. But small.', 'You have fifteen minutes of recess. Eun-bi has a list, in case anyone hasn\'t done anything.');
      await go('school', 463); return note('Recess! Please run about. Running about ends at ten forty-five.');
    }
    if (!f.count) {
      await say('yun', 'Good morning, Bora. Stand on your number. There\'s one on the ground, under the frost.');
      await ask('yun', 'I\'ll need somebody with a good loud voice today. Somebody with several.', ['I have several!', 'I can be loud in all of them!', 'How many would you like?'], 'It\'s only counting. We already know what it comes to.');
      await registerTask(); f.count = 1; warm(20);
      await say('min', 'There\'s thirty-six. I counted shoes and halved it.');
      await say('yun', 'Forty, Min-ho. You\'ve… forgotten to count the ones who are being modest.', 'Inside, everyone. It\'s nearly as warm as out here.');
      return note('Full attendance! The classroom is open.');
    }
    if (!f.market) return say('yun', f.lesson ? 'Go on, play. I\'ll be here. I\'m correcting the marks, before you\'ve done the work. It saves disappointment.' : 'In you go, Bora. Wipe your feet, if there\'s anywhere to wipe them.');
    await say('yun', 'All settled? Good. I didn\'t see anything. I was admiring the gate.', 'Now, then. Volunteering. I have your form here.');
    await formTask(); f.form = 1; warm(30);
    await say('yun', 'Thank you, Bora. It\'s so much easier when people decide for themselves.', 'Down to the embankment. Stay together. And wear your scarf up, there\'s a… lot of sunshine coming off that river.');
    await go('bank', 420); note('The embankment! Help wherever you like, as long as it is all three.');
  },
  async school() { const f = S.f; if (S.night) return note('School is over. It was a great success, and will be repeated.'); if (!f.count) return note('Be counted first! Otherwise who would be going in?'); if (f.lesson) return note('The classroom is resting its voice.'); await go('class', 325); if (!f.seen) { await wait(500); f.seen = 1; note('Every seat is taken! Some of them have been taken very quietly.'); } },
  async eunbi() {
    const f = S.f;
    if (S.scene === 'class') return note('Eun-bi is sitting up straighter than the chair.');
    if (S.scene === 'bank') return f.iron ? say('eunbi', 'I\'ve written "over target". There isn\'t a box for how.') : D.scales();
    if (f.market) return say('eunbi', 'Practice yours in your head. Not out loud. Somebody might think you meant it.');
    if (!f.m_eunbi) {
      f.m_eunbi = 1; await say('eunbi', 'I\'ve got the list. Six faults, and five of us, so there\'s one to spare if somebody\'s isn\'t good enough.', 'They\'re all quite small. I washed them up a bit.');
      await say('eunbi', 'I can\'t have Late, because I ring the bell. I can\'t have Scarf, because I won the prize. And I\'ve been proud of my handwriting three weeks running.');
      return say('eunbi', 'Go and ask the others what they\'ve had already. It has to be something they might have done.');
    }
    if (!['chol', 'hana', 'min'].every(k => f['m_' + k])) return say('eunbi', 'Ask everyone first. It\'s no good giving somebody a fault that doesn\'t fit.');
    await say('eunbi', 'Right. Who\'s done what?'); S.got = await marketTask(); f.market = 1; warm(40);
    await say('eunbi', 'And then one for a friend. You say Min-ho\'s, he says yours, I\'ll say Chol\'s, and we all look surprised.');
    await say('min', 'What if I want to say something nice about somebody?'); await say('eunbi', '…There\'s no form for that.');
    Snd.fx('bell'); note('Recess was spontaneous, and is over. Teacher Yun has something for you to decide!');
  },
  async chol() {
    const f = S.f; if (S.scene === 'class') return note('Chol is listening with both eyes shut, to let more in.');
    if (f.market || !f.m_eunbi) return say('chol', f.market ? 'Is it evening yet?' : 'Mm? Present. I\'m present.');
    f.m_chol = 1; await say('chol', 'Mm. Is it a fault you want? Don\'t give me anything with singing in it. I was asleep for the singing.');
    await ask('chol', 'That\'s not a fault. That\'s a real one.', ['We\'ll keep that one safe.', 'Nobody saw. I was singing loudly.', 'You were humming. In your sleep.']);
    await say('chol', 'I\'ve been late twice, too. And I haven\'t got a pencil, so nothing with a pencil in it.', 'My mom\'s on nights, and there\'s the little one. It\'s fine. I sleep in the songs.');
  },
  async hana() {
    const f = S.f; if (S.scene === 'class') return note('Hana is trying so hard that the desk is shaking.');
    if (S.scene === 'bank') return f.iron ? note('Hana has gone to stand by the river.') : D.scales();
    if (f.market || !f.m_eunbi) return say('hana', f.market ? 'I\'ve been practicing! I\'m sorry! I\'m so sorry! Was that good?' : 'It\'s my first Sharing Circle! I\'ve got loads!');
    f.m_hana = 1; await say('hana', 'I\'ve got eleven! I wrote them on my arm. Do you want to hear?', 'I was cold. I was cold again. I told my mom I was hungry. I had a dream about my dad. I was cold in the dream.');
    await ask('hana', 'Which one\'s the best?', ['Those are too good to use up.', 'Save those. Keep them for best.', 'Pull your sleeve down, Hana.']);
    await say('hana', 'Oh. All right. Can I have one of Eun-bi\'s, then?', 'Teacher Yun ties my scarf, and we walk in together. And I never know which bit of a joke is the joke.');
  },
  async min() {
    const f = S.f;
    if (S.scene === 'hill') return f.flown ? (f.talked ? null : D.wallTalk()) : D.build();
    if (S.night) return D.bench();
    if (S.scene === 'class') return say('min', 'Those ones at the back have been smiling since nine o\'clock. I\'ve been watching. They don\'t blink.');
    if (S.scene === 'bank') {
      if (!f.met) {
        f.met = 1; await say('min', 'I\'m going to do it today. The kite. I need two sticks, and some paper, and something to wind the string on.', 'And more string. I\'ve only got eleven meters. I measured it on the stairs.');
        await ask('min', 'I told Teacher Yun about it. Teacher Yun said "that\'s nice" and went a funny color.', ['What a tidy idea!', 'I\'ll look out for some rubbish!', 'I didn\'t hear anything, and it sounds lovely!']);
        return note('Volunteering has begun! If you see any rubbish, such as sticks, you may tidy it up.');
      }
      if (!three()) return say('min', f.stones || f.road || f.iron ? `That's ${[0, 'one', 'two'][[f.stones, f.road, f.iron].filter(Boolean).length]}. There's more over there.` : 'The broom\'s got sticks in it. The sacks have got string in them. I\'m just saying what\'s there.');
      if (!f.parts) {
        f.parts = 1; await say('min', 'Two sticks. String. A tin to wind it on. That only leaves paper.', 'There isn\'t any paper. I asked. They\'re saving it for certificates.');
        await say('min', 'That\'s coming loose, though. Look. The corner.', 'The sun.'); return note('The sun is perfectly secure!');
      }
      return say('min', f.sunoff ? 'Come on, then. Before anyone starts singing.' : 'It\'s flapping. Suns don\'t normally flap.');
    }
    if (!f.count) return say('min', 'Morning. I\'m number twenty-six. I checked, and there\'s nobody standing on twenty-two.');
    if (f.market || !f.m_eunbi) return say('min', f.market ? 'I\'m good at late. I\'ve got lots of examples.' : 'Eun-bi\'s got a list of things we did wrong. I wanted to see if I was on it.');
    f.m_min = 1; await say('min', 'I don\'t need one. I\'ve got one. I was late.', 'I was counting trucks. They go up the hill full and come down empty. You can tell by the tires.');
    await ask('min', 'Nineteen. Do you want to know what was in them?', ['Just say you were late!', 'One minute late. That\'s all!', 'Late is lovely! Stop there!']);
    await say('min', 'It was forty minutes.', '…One minute. All right. It\'s still true, it\'s just not all of it.');
  },
  gate() { note(S.f.iron ? 'The gate has given its hinge. It is open to everyone, all the time, whatever happens.' : '"Let us learn!" The gate has two hinges, which is one more than some gates.'); },
  tally() { note('Volunteers: 100%. Yesterday was a rest day, and that was 100% as well.'); },
  banner() { note('"Volunteering is joyful." Attendance is taken.'); },
  hill() { note('The house on the hill. It has a wall round it, so that it won\'t be disturbed by how much we love it.'); },
  speaker() { note(S.scene === 'class' ? 'It can hear a pin drop, but it would prefer you to hand the pin in.' : 'The loudspeaker wishes you a happy morning. It has a wire that goes all the way back to somewhere.'); },
  // ---- classroom ----
  window() { note('The window has a lovely view of outside. It is letting some of it in.'); },
  portraits() { note('They are in every room, in case you go into another room.'); },
  board() { note('"Present: 40 of 40." It is painted on, to save chalk.'); },
  chart() { note('The effort chart. Everyone has made the most effort.'); },
  cstove() { note('Each pupil brings one piece of firewood in the morning. It is a very good stove for looking at.'); },
  // ---- embankment ----
  async stones() {
    const f = S.f; if (!f.met) return note('Say hello to Min-ho first! He is standing very near some sacks.'); if (f.stones) return note('The stones have all been moved. They are exactly where they were.');
    await say('chol', 'You stand here. They come from that side, they go to that side. Don\'t think about it. That\'s what makes your arms hurt.');
    const r = await stonesTask(); S.stones = r.moved; f.stones = 1; if (r.down) { f.down = 1; give('stone'); } give('thread'); warm(70); render(1);
    await say('min', 'I went all the way round. It\'s the same nine.', ...(r.down ? ['A bit came off the one with the line, when you put it down. You should have it. You\'re the only one who\'s ever let it stop.'] : []), 'This was coming out of one of the sacks.');
    note('You tidied up a loose thread! It was forty meters long.');
  },
  async broom() {
    const f = S.f; if (!f.met) return note('Say hello to Min-ho first! The leaves will keep coming.'); if (f.road) return note('The road is spotless. Please don\'t look at it, in case it stops.');
    S.saw = await roadTask(); f.road = 1; S.land = 'clean'; give('bamboo'); warm(70); render(1);
    await say('min', 'The broom\'s got nine sticks in the handle, all tied up. It only needs seven.', 'I tried it with seven. It\'s the same broom.');
    note('You tidied up a worn broom! Two bits of it, anyway.');
  },
  async scales() {
    const f = S.f; if (!f.met) return note('Say hello to Min-ho first! He weighs less than five kilos of iron looks.'); if (f.iron) return note('The scales are level. They have never been happier.');
    const r = await ironTask(); S.kg = r.kg; f.iron = 1; f.pot = r.pot ? 1 : 0; give('medal'); give('tin'); warm(70); render(1);
    if (r.pot) await say('hana', 'Do they make it into something? Mom\'ll want to know what it is now.');
    else await say('hana', 'I can take it home? The pot?', 'I\'ll say it was too good.');
    await say('min', 'Eun-bi threw this back. It\'s only tin. It\'s round, though.'); note('An empty tin! What a lot of room there is in it.');
  },
  async sun() {
    const f = S.f; if (!f.parts || f.sunoff) return;
    const e = document.querySelector('[data-h="stk:sun"]'); Snd.fx('peel'); if (e) { e.classList.add('off'); } note('That is the sun. It comes off, but it should n'); await wait(1300);
    f.sunoff = 1; give('paper'); render(1); note(''); music(.12, .3); await wait(1700);
    await say('min', 'It\'s not even warm.', 'It\'s good paper, though. Put it up your sweater.'); music(.5, .5);
    S.spare = 1; render(1); Snd.fx('pop'); note('There! The sun is out, as it has been all day. It is a little further away than usual.');
  },
  async path() {
    const f = S.f; if (!three()) return note('The path goes up to the wall. There is nothing to volunteer for up there yet.'); if (!f.sunoff) return note(f.parts ? 'The path goes up to the wall. Min-ho is still looking at the sun.' : 'Min-ho has something to tell you first.');
    await say('eunbi', 'Where are you two going? Circle\'s at five.');
    await ask('eunbi', 'I have to write down where you\'re going.', ['To see how clean the hill is!', 'To admire the wall!', 'To volunteer for more hill!'], 'I\'ll put "hill". You can\'t go wrong with "hill".');
    await say('eunbi', 'One minute late, remember. That\'s all you\'ve got. Don\'t use it all at once.');
    await step('climb');
  },
  // ---- the hill ----
  async build() {
    await say('min', 'Sit here. It\'s out of the wind. Bring the sun.');
    S.art = await buildTask(); S.f.made = 1; lose('paper'); lose('bamboo'); try { S.art ? localStorage.setItem('pyongyang-morning-kite', S.art) : localStorage.removeItem('pyongyang-morning-kite'); } catch (e) {}
    render(1); save();
    await say('min', 'You hold it first. I\'ll run.'); $('#panel').innerHTML = '';
    S.f.held = await flyTask(S.art) === 'hold' ? 1 : 0; S.f.flown = 1; S.bx = 600; Snd.lev('windG', .12, 2); render(1);
  },
  wall() { if (S.f.flown) return S.f.talked ? null : D.wallTalk(); note('A wall. It is taller than it looks from the bottom.'); },
  pole() { note('The wire has been cut off short. It must have run out.'); },
  async wallTalk() {
    const f = S.f;
    await say('min', 'It went down on the other side. I saw the tail go.'); Snd.fx('knock'); await wait(1300);
    await say('min', 'I\'ve knocked. I knocked twice.', 'Put your ear on it. Go on.');
    $('#panel').innerHTML = ''; Snd.lev('windG', .04, 2); Snd.lev('rainG', .05, 3); note('Water, falling on water. Nothing else.'); await wait(4200); note('It smells of bread.'); await wait(3400); note(''); Snd.lev('rainG', 0, 2); Snd.lev('windG', .12, 2);
    await say('min', 'That\'s Comrade Jin\'s buns. That\'s the one that got burnt on the side. I\'d know it anywhere.');
    const left = [
      ['Do you think somebody will throw it back?', ['No.', 'You\'d hear feet. There aren\'t any feet.']],
      ['The man on the bench. The one who gave you the string.', ['Is he in there?'], async () => { const a = await ask('min', '…Is he?', ['I don\'t know.', 'I don\'t think so.', '(Say nothing.)']); await say('min', ...[['Me neither. I looked in the places I could think of.'], ['No. He\'d have knocked back.'], ['He\'d have liked the kite. He\'d have said it was crooked, and then he\'d have liked it.']][a]); }],
      ['Are you scared of anything?', ['Dogs. Big ones.', 'And when grown-ups stop in the middle of what they\'re saying. I always think they\'ve seen a dog.']]
    ];
    while (left.length) {
      const o = left.map(l => l[0]).concat(left.length < 3 ? ['We should go back down.'] : []);
      const i = await ask('min', left.length === 3 ? 'What are you thinking?' : 'And what else?', o); if (i >= left.length) break;
      const [, l, more] = left.splice(i, 1)[0]; await say('min', ...l); if (more) await more();
    }
    Snd.fx('bell'); await wait(1500);
    await say('min', 'That\'s Circle. We\'re really late.');
    const k = await ask('min', 'What do I say, if they ask me?', ['Say one minute. Only that. Please, Min-ho.', 'Whatever you say, don\'t say this.', 'What do you want to say?']);
    await say('min', ...[['One minute. Only that.', 'What if they ask why?'], ['Which bit?', 'There\'s quite a lot of it.'], ['What happened.', 'It isn\'t anything bad. It\'s just what happened.']][k]);
    f.talked = 1; await step('evening');
  },
  // ---- dusk ----
  async bench() {
    const f = S.f; S.f.last = 1; $('#panel').innerHTML = '';
    await say('min', 'I only said what was there.');
    const a = await ask('min', 'Was it wrong?', ['It was wonderful!', 'Everyone was so happy!', 'I was proud of you!'], null, '(Sit down next to him.)');
    if (a === 'quiet') { S.bx = 292; $('#bora').style.transform = 'translate(292px,574px)'; music(.08, 1); note(''); f.sat = 1; await wait(3200); note('Two children are waiting for a bus. There is no bus.'); await wait(2600); }
    await say('min', a === 'quiet' ? '…' : 'You\'re doing the voice.', 'You kept finishing my sentences.', 'They were finished, though. I\'d finished them.');
    const b = await ask('min', 'Is it still my kite? Now that it\'s a gift?', ['It\'s everybody\'s kite!', 'It\'s in a lovely place!', 'It was always a gift!'], null, 'Yes.');
    await say('min', b === 'quiet' ? 'All right.' : 'Oh.', 'You\'re going up there tomorrow. With the box.');
    await say('min', 'Take this. It\'s what was left. I don\'t need it if there\'s nothing on the end.'); give('string'); Snd.fx('pop');
    note(b === 'quiet' ? 'You said nothing to each other, for some time, very cheerfully.' : 'You have been given a tin! There is some rubbish in it.');
    await say('min', 'If you see it, you don\'t have to say anything. Just see it.'); $('#panel').innerHTML = ''; await wait(1800); music(.5, .5);
    await say('spk', 'Good night, happy volunteers! Tomorrow Bora will carry our gift to the house on the hill. Bora is too excited to sleep, and is asleep.');
    S.next = 'end'; save(); end();
  }
};

const Y_WALK = 480;
async function hit(id, el) {
  if (id.startsWith('stk:')) return peel(el);
  if (busy || !D[id]) return; busy = true; const my = run; Snd.init();
  const sc = SC[S.scene], b = $('#bora'); S.bx = S.scene === 'hill' && S.f.flown ? 600 : sc.spot[id] ?? S.bx; if (S.night && id === 'min') S.bx = 340;
  b.style.transform = `translate(${S.bx}px,${sc.y}px)`; b.classList.add('walk'); follow(); await wait(Y_WALK); if (my !== run) return; b.classList.remove('walk');
  await D[id](); if (my !== run || S.next === 'end') return; busy = false; render(); showStage(); save();
}
$('#scroll').addEventListener('click', e => { const h = e.target.closest('[data-h]'); if (h) hit(h.dataset.h, h); });
$('#scroll').addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const h = e.target.closest('[data-h]'); if (h) { e.preventDefault(); hit(h.dataset.h, h); } });
$('#snd').onclick = () => { const on = Snd.toggle(); $('#snd').textContent = on ? 'Music on' : 'Music off'; $('#snd').setAttribute('aria-pressed', on); };

async function start(state) {
  run++; const my = run; S = state; S.f.hush = 0; busy = true; $('#full').innerHTML = ''; closeOv(); $('#fade').hidden = true; note(''); oldJoys = []; document.body.classList.remove('fading');
  Snd.init(); if (Snd.ctx) { Snd.ctx.resume(); ['windG', 'statG', 'rainG'].forEach(g => Snd.lev(g, 0)); if (S.scene === 'hill') Snd.lev('windG', .15, 1); music(S.scene === 'hill' ? 0 : .5, .1); }
  if (S.next === 'end') return end();
  render(1); $('#panel').innerHTML = ''; follow();
  if (S.next && X[S.next]) { await X[S.next](); if (my !== run) return; }
  busy = false; render(); save();
}
function title() {
  const old = saved(); run++; document.body.className = ''; closeOv(); music(.5); ['windG', 'statG', 'rainG'].forEach(g => Snd.lev(g, 0));
  const stones = [[560, 734, 1], [604, 736, 2], [650, 734, 4], [582, 706, 5], [628, 706, 7]].map(([x, y, n]) => G(x, y, stoneArt(n, 1.05))).join('');
  $('#full').innerHTML = `<div id="title"><svg class="bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${R(0, 0, 1200, 800, '#cfe6ea')}${[...Array(18)].map((_, i) => `<path d="M600 640L540-500h120z" fill="#bfdde3" transform="rotate(${i * 20} 600 640)"/>`).join('')}${C(600, 640, 210, '#ffd34d')}
    ${hillHouse(1010, 540, .9)}${P('M-20 800V640q260-120 520-40 260 60 720-60v260z', '#8fb08a')}${R(0, 750, 1200, 60, '#d9322e')}
    ${G(270, 772, `<g transform="scale(1.05)">${Who.eunbi()}</g>`)}${G(364, 772, `<g transform="scale(1.05)">${Who.chol()}</g>`)}${G(460, 772, `<g transform="scale(1.15)">${Who.bora()}</g>`)}${G(744, 772, `<g transform="scale(1.15)">${Who.min()}</g>`)}${G(840, 772, `<g transform="scale(1.1)">${Who.hana()}</g>`)}${G(930, 772, Who.yun())}${stones}</svg>
    <div><h1>Happy Volunteers</h1><div class="ko">행복한 자원 봉사 · Pyongyang Morning, act three</div><p>Go to school, move some stones, share a fault and be chosen. You have already agreed.</p>
    <div class="row">${old && old.next !== 'end' && old.f && old.f.count ? '<button id="cont">Continue happily</button>' : ''}<button id="new1">Volunteer</button><button id="new2">Volunteer willingly</button></div></div></div>`;
  $('#new1').onclick = $('#new2').onclick = () => start(fresh()); if ($('#cont')) $('#cont').onclick = () => start(Object.assign(fresh(), old));
}
function end() {
  document.body.className = ''; music(.5, 1); const f = S.f;
  const rows = [['Weather', 'Sunny (spare)'], ['Warmth', S.warm + '%'], ['Present', '40 of 40'], ['Volunteered', 'Willingly, yesterday'], ['Stones moved', S.stones], ['Stones', '9'], ['Iron collected', S.kg.toFixed(1) + ' kg'], ['Pots', f.pot ? '1, delighted to help' : '1, still a pot'], ['Cars seen', S.saw ? `${S.saw}, a bus` : 'What cars?'], ['Your fault', (FAULTS[S.got.bora] || FAULTS.hand)[0]], ['Kites', '1, given'], ['Min-ho', 'One minute late'], ['Times you hesitated', S.hes ? `${S.hes}, noted` : '0, noted'], ['Stickers checked', S.peel ? `${S.peel}. Why?` : '0. Good!'], ['Suns', '1. Please return the other']];
  $('#full').innerHTML = `<div id="end"><h1>You've been chosen!</h1><p>Act three is complete. Here is what happened.</p><dl>${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl><p>In act four you will be delighted to go up the hill.</p><button id="re">Volunteer again</button></div>`;
  $('#full').scrollTop = 0; $('#re').onclick = title;
}
title();
