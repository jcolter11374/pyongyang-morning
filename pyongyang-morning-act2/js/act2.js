// Act two: The Special Guest. One day, morning to night. S.p counts how far the day has got (see goal()).
{
Object.assign(NAMES, { min: ['Min-ho', '민호'], jin: ['Comrade Jin', '진 동무'], oh: ['Mr. Oh', '오 아저씨'], mrs: ['Mrs. Oh', '오 아주머니'] });
Object.assign(ITEMS, {
  umb: ['Your umbrella', () => 'It has a ㅂ on the handle, for Bora. It isn\'t raining. It never was.'],
  letter: ['A letter', () => 'It came back marked "no such sender". Since nobody sent it, there is nobody to give it back to.'],
  list: ['List of joys', () => '"One: be clean. Two: be ready. Three: be surprised." It is in Leader Ri\'s best handwriting.'],
  cup: ['A cup marked ㅂ', () => 'ㅂ is for Bora! You must have had it for years. It\'s a grown-up\'s cup, with a chip where the thumb goes.'],
  coupon: ['Bun coupon', () => '"Good for 100 buns." It is much nicer than a bun, because it is good for a hundred.'],
  bun: ['Nothing', () => S.hr > 3 ? 'There is nothing in your bag. It has nearly gone cold.' : S.p >= 13 ? 'There is nothing in your bag. It is still a bit warm.' : 'There is nothing in your bag. Careful, it\'s hot.'],
  cert: ['Certificate', () => '"With gratitude for your buns, which were enjoyed by a Special Guest." It is dated yesterday.']
});
SCENES.lobby = { name: 'The lobby', ko: '현관', draw: lobbyScene, marks: { d101: [705, 112], up: [120, 150], out: [921, 122], oh: [705, 262] }, foot: 582 };
SCENES.ave = { name: 'Abundance Avenue', ko: '풍요 거리', draw: aveScene, marks: { get min() { return S.p >= 8 ? [724, 360] : S.p === 7 ? [604, 380] : [268, 382]; }, queue: [740, 330], shopdoor: [934, 204], home: [55, 188] }, foot: 584 };
SCENES.bake = { name: 'The Happiness Bakery', ko: '행복 빵집', draw: bakeScene, marks: { jin: [720, 268], leave: [74, 138] }, foot: 584 };
SCENES.under = { name: 'Behind the flowerbed', ko: '꽃밭 뒤', draw: underScene, marks: { min: [590, 316] }, foot: 508, nobora: 1 };
const YM = { ri: [230, 326], gate: [940, 468], min: [560, 380], home: [89, 138], pump: [330, 336] };
const WM = { ri: [172, 306], jin: [268, 296], seat: [392, 446], gran: [505, 376], oh: [652, 352], mrs: [742, 352], min: [856, 404], nabi: [452, 492] };
SCENES.yard = { ...SCENES.yard, get marks() { return S.p === 14 ? WM : YM; } };

const fresh = () => ({ act: 2, p: 0, hr: 0, day: 3, scene: 'apt', night: false, dark: false, warm: 100, hes: 0, peel: 0, temp: 4, bx: 330, inv: ['umb', 'letter'], f: { portraits: 1, cert: 1, deg: 1, end: 0, greeted: 0, talk: {} }, next: 'open', land: '' });
const TALKS = ['gran', 'jin', 'oh', 'mrs', 'min', 'seat', 'nabi', 'ri'];
const talked = () => TALKS.filter(k => S.f.talk['_' + k]);

// During a task the side panel shows the day's list, not the last thing somebody said.
const openPlain = openOv;
openOv = html => { openPlain(html); if (!S.f.quiet) { idle(); const a = $('#again'); if (a) a.remove(); } };

function joys() {
  const p = S.p, d = (n, t, after) => p > n ? [after || t, 1] : [t];
  if (p < 6) return [d(0, 'Hear the wonderful news'), d(2, 'Meet the new neighbors', 'Remember the old neighbors'), d(4, 'Scrub the courtyard', 'Admire the courtyard, which was like that'), d(9, 'Fetch a hundred buns'), d(15, 'Welcome the Special Guest')];
  if (p < 12) return [d(5, 'Admire the courtyard, which was like that'), d(6, 'Cross the road', 'Cross the road safely'), d(7, 'Buy buns at the front of the queue', 'Enjoy the queue'), d(9, 'Fetch a hundred buns', 'Fetch 112 of 100 buns'), d(15, 'Welcome the Special Guest')];
  return [d(9, 'Fetch 112 of 100 buns'), d(13, 'Practice the welcome', 'Welcome the chair'), d(14, 'Wait a moment', 'Wait a moment (nine hours)'), p > 15 ? ['Remember the Special Guest', 1] : ['Welcome the Special Guest'], ...(p > 15 ? [['Go home happy']] : [])];
}
function goal() {
  const p = S.p, s = S.scene;
  if (s === 'under') return S.f.torn || !S.f.sat ? [] : ['min'];
  if (s === 'apt') return p < 1 ? ['gran'] : ['door'];
  if (s === 'lobby') return p <= 2 ? ['d101'] : ['out'];
  if (s === 'yard') return p === 4 || p === 12 ? ['ri'] : p === 5 ? ['gate'] : p === 14 ? TALKS.filter(k => !S.f.talk['_' + k]) : p === 16 ? ['min'] : [];
  if (s === 'ave') return p === 6 || p === 10 ? ['min'] : p === 7 ? ['queue'] : p === 8 ? ['shopdoor'] : ['home'];
  return p === 9 ? ['jin'] : ['leave'];
}
const SPOT = { door: 120, window: 250, thermo: 420, portraits: 440, speaker: 790, calendar: 800, jar: 830, stove: 800, gran: 440, table: 430,
  'lobby.d101': 600, 'lobby.oh': 590, 'lobby.lift': 348, 'lobby.mail': 517, 'lobby.notice': 517, 'lobby.up': 250, 'lobby.out': 900,
  'yard.home': 130, 'yard.pump': 400, 'yard.banner': 480, 'yard.bench': 540, 'yard.nabi': 460, 'yard.tree': 880, 'yard.gate': 900, 'yard.hill': 880, 'yard.ri': 400,
  'ave.min': 200, 'ave.queue': 600, 'ave.shopdoor': 880, 'ave.home': 110, 'ave.block': 225, 'ave.tram': 300, 'ave.display': 800, 'ave.sign': 800, 'ave.lane': 340, 'ave.light': 320, 'ave.hill': 340,
  'bake.jin': 540, 'bake.leave': 120, 'bake.gchair': 330, 'bake.sack': 410, 'bake.clock': 400, 'bake.spk': 440, 'bake.bwin': 340, 'bake.counter': 540, 'bake.shelf': 540, 'bake.steamer': 860, 'bake.gbox': 540 };
const WAIT = { ri: 100, jin: 330, seat: 460, gran: 440, oh: 590, mrs: 810, min: 820, nabi: 450 };
const spot = id => S.scene === 'yard' && S.p >= 13 && S.p < 16 && WAIT[id] || (S.scene === 'yard' && S.p === 16 && id === 'min' ? 490 : S.scene === 'ave' && id === 'min' && S.p >= 7 ? 650 : S.scene === 'ave' && S.p === 6 && /queue|shopdoor|display|sign/.test(id) ? 330 : SPOT[S.scene + '.' + id] ?? SPOT[id]);
const mus = (v, t = .3) => { if (Snd.ctx) Snd.mus.gain.setTargetAtTime(v, Snd.ctx.currentTime, t); };

const X = {
  async open() {
    await say('spk', 'Good morning, happy residents of Building 14! Today\'s weather is sunny, and has been asked to stay.', 'We have a wonderful announcement. Today, Building 14 will be visited by a Special Guest!', 'He will arrive at any moment between now and when he arrives. Please be surprised.');
    note('A visit! Say good morning to Grandma, and mean it!'); S.next = '';
  },
  // the afternoon: practice, wait, news
  async practice() {
    S.p = 13; S.hr = 0; S.f.bg = 0; S.scene = 'yard'; S.bx = 320; S.next = 'practice'; save(); render(1);
    await say('ri', 'Is that everybody? Good. Stand where the leaves are. Between the leaves. Don\'t disturb the leaves.');
    await say('ri', 'We\'ll practice until he comes. This chair will be playing the Special Guest.');
    await ask('ri', 'It\'s a very good chair. It\'s from upstairs. I mean, from above. Any questions for the chair?', ['Welcome, chair!', 'It looks just as I imagined!', 'It\'s an honor to stand near it!'], 'The chair can wait. The chair has all day. But I\'ve got to write down a time.');
    await greetTask(); if (S.p !== 13) return;
    await say('gran', 'I\'ve bowed to that chair before. It had longer legs.'); await say('ri', 'Now the arrival itself. There has been a difficulty with the carpet. The difficulty is its length.');
    await carpetTask(); S.p = 14; S.next = ''; warm(140); Snd.fx('ok');
    await say('ri', 'That was very good. He\'ll be here at three. It\'s five to.', 'So we wait. You may talk quietly while you wait, as long as it looks like waiting.');
    note('He\'ll be here any moment! Pass the time with your neighbors.');
  },
  async news() {
    S.p = 15; S.next = 'news'; S.hr = 6; save(); render(1); await wait(700);
    Snd.fx('phone'); await wait(1500); await say('ri', 'That\'s the telephone. Stand straight. No, straighter. Mrs. Oh, the baby.', 'Yes. Yes, this is Building 14. Yes, we\'re all… Yes. I see. At what time?', '…At three. Yes. Of course it was. Thank you.');
    await say('ri', 'Comrades. The visit has taken place.');
    await ask('ri', 'It was at three. It lasted an hour. He was deeply moved.', ['It was the best hour of my life!', 'I\'ll never forget it!', 'So was I!'], 'You were here, Bora. We were all here. That\'s the one part of it that\'s true.');
    await say('spk', 'Happy residents of Building 14! Today a Special Guest visited your courtyard. He admired your stones, your leaves, and a little girl who smiled.', 'He tasted a bun, and said that it was a bun. Those who were present will remember it for the rest of their lives, starting now.');
    await say('oh', 'I thought he\'d be… no. No, he was just the right height.'); await say('min', 'I was looking the whole time.'); await say('gran', 'You blinked, dear.');
    await visitPhoto(); S.f.photo = 1; await say('ri', 'And the buns are to go up the hill, so that he can go on enjoying them. All six. I\'ve got it here as six.');
    await ask('jin', 'Six. I packed it myself. You were there, Bora. How many was it?', ['Six!', 'I counted six!', 'Six, and one of them was burnt!'], 'It\'s not a hard sum.');
    await say('ri', 'I\'m not going to open the box. It\'s got a ribbon on it.', 'There. Six.'); Snd.fx('creak');
    S.f.bg = 1; give('cert'); warm(300); render(1); await wait(700); note('The buns have gone up the hill! You got a certificate!'); await wait(2600);
    await say('ri', 'Well done, everybody. Really. Go home now and be happy indoors.', 'Bora. That was a good welcome. The chair… it was a very good chair.');
    await curtain('That night, which was lovely'); S.p = 16; S.night = true; S.next = ''; S.bx = 200; lose('list'); render(1); Snd.lev('windG', .04, 2); mus(.22, 1); note('Everyone has gone home happy! There is nobody in the courtyard.'); save();
  },
  // behind the sticker, where the game does not look
  async under() {
    S.next = 'under'; S.f.quiet = 1; S.scene = 'under'; S.f.sat = 0; S.f.torn = 0; mus(.03, 1.2); Snd.lev('windG', .07, 2); save(); render(1); $('#panel').innerHTML = '';
    note('Everyone has gone home hap'); await wait(3400); note('');
    await say('min', 'See? It\'s only paper. It\'s held up with paste.', 'I come here most nights. Nobody looks behind it. They all look at it.');
    const Q = [['Who made the bench?', ['I don\'t know. It was here before the flowers.', 'There\'s a letter scratched on it, down that end. It\'s on your umbrella too.']],
      ['Were you scared today?', ['When the telephone rang. Everybody got taller.', 'My dad says you can tell how frightened a grown-up is by how good their posture is.']],
      ['Did you see him? The Guest?', ['No. Did you?', 'I thought maybe it was me. I thought everyone could see him and I was doing it wrong.', 'I\'ve thought that about a lot of things.']],
      ['Where does your father go at night?', ['He digs. He\'s not allowed to say where, but he comes home with the wrong color mud.', 'It\'s garden mud. We haven\'t got a garden.']]];
    let n = 0; while (Q.length) { const i = await ask('min', n ? 'You can ask something else. I don\'t mind.' : 'You can say things here, if you want. I tested it. I said "it\'s cold" and nothing happened.', Q.map(q => q[0]).concat(n > 1 ? ['(Sit for a bit.)'] : [])); if (i >= Q.length) break; await say('min', ...Q.splice(i, 1)[0][1]); n++; }
    const c = await ask('min', 'There was a man who sat here. He gave me my string. He said a kite\'s no use without it, and I said I haven\'t got a kite, and he said, well, now you\'re halfway. I never asked what he was called.', ['Uncle Pak. He was called Uncle Pak.', 'I don\'t know who you mean.', '(Look at the letter on the bench.)']);
    S.f.told = c;
    if (c === 0) await say('min', 'Uncle Pak.', 'Uncle Pak. All right. I\'ll keep hold of that.');
    else if (c === 1) await say('min', 'No. Nobody does.', 'It\'s all right. You looked at the bench when you said it.');
    else await say('min', '…ㅂ. That isn\'t for Bora, is it.', 'I won\'t say it, then. I\'ll just know there\'s a letter.');
    await say('min', 'You still smell of bun, you know.');
    S.f.sat = 1; S.next = 'under2'; note(''); render(); save();
  },
  async under2() { S.f.quiet = 1; S.f.sat = 1; S.f.torn = 0; mus(.03, 1); Snd.lev('windG', .07, 2); render(); },
  async share() {
    $('#panel').innerHTML = ''; const h = await breakBun(); S.f.share = h; S.f.torn = 1; lose('bun'); closeOv(); render(1); $('#panel').innerHTML = ''; await wait(1200);
    if (h === 0) await say('min', 'That\'s the big half.', 'You did that on purpose. I saw you look at them both.'); else await say('min', 'This is the most bun I\'ve ever had.', 'You needn\'t look like that. I\'d have kept the big one too.');
    const t = await ask('bora', has('cup') ? 'The cup is in your bag. The chip fits a thumb that isn\'t yours.' : 'There\'s room on the bench for one more.', ['Put it at the end of the bench', 'Keep it safe']);
    if (t === 0) { S.f.cupOut = 1; lose('cup'); render(1); $('#panel').innerHTML = ''; await wait(1300); await say('min', 'Wait.'); S.f.third = 1; render(1); $('#panel').innerHTML = ''; Snd.fx('pop'); await wait(1600); await say('min', 'It\'s only a corner. He was quite thin.'); }
    else await say('min', 'You should. It\'s a good cup.');
    await say('min', 'Real ones don\'t taste like the window.', 'It\'s funny. Six went up the hill. And I\'ve lived here nine years and I\'ve never seen anybody come down it.');
    await say('min', 'I\'m going to make a kite. I\'ve got the string.', 'If it went high enough you could see in. You could see who\'s eating all the buns.');
    const e = await ask('min', 'Would you hold the other end?', ['Yes.', 'Not so loud.', '(Eat your bun.)']); S.f.kite = e;
    if (e === 1) await say('min', 'You\'re whispering. You don\'t need to, in here.'); else if (e === 2) await say('min', 'All right. Eat first.');
    const b = talkBox('min', 'It\'s gone cold. It\'s still good.'); b.innerHTML = '<button>Finish the bun</button>'; await press(b.firstChild); $('#panel').innerHTML = ''; note(''); await wait(4200);
    Snd.fx('spk'); note('…ppy! There is nobody in the courtyard, and nobody is behind the flowerbed.'); await wait(4200); S.next = 'end'; save(); end();
  }
};
async function arrive(scene, bx, p) { if (p) S.p = p; await go(scene, bx); save(); }

const LOOK = {
  apt: {
    portraits: 'The portraits have been told about the visit. They already knew.', jar: 'The jar has been moved to the front of the shelf, so that he can see how empty it isn\'t.', stove: 'The stove is off, to show how warm it is without it.',
    window: 'They are painting the avenue! They\'ve started with the side that faces the road, and they\'ve finished with it too.', thermo: 'The thermometer has been asked to say 22 until he\'s gone.', speaker: 'It has been turned up in honor of the visit. It goes up to Up.',
    calendar: 'Today is marked "today". They really have thought of everything.', table: 'Two cups. There were three, but one of them was a mistake.'
  },
  lobby: { up: 'The fourth step is still broken. It has been painted, so that he can trip on something beautiful.', lift: 'The elevator is resting. It says so. It has been resting since it was installed, to be fresh for today.', notice: '"WELCOME." There is a second notice under it that says "WELCOME" to someone else.', mail: 'One letterbox has a new name on it. The paste is still wet. It has always been still wet.' },
  yard: { pump: 'The pump has been painted blue where the water would be.', bench: 'There is no bench there. It is a very comfortable flowerbed.', tree: 'Somebody has tied a paper persimmon to the tree, in case he remembers having the real one.', banner: 'The banner still says "We are happy." It has been ironed.', hill: 'The house on the hill. He might be setting out this very minute, or be there already, or be here.', home: 'No going in now. You might miss him!', nabi: 'Nabi has washed one ear for the occasion.' },
  ave: { block: 'New homes! They have wonderful fronts.', tram: 'The tram is arriving. It has been arriving since spring, and the passengers are thrilled with how close they are.', hill: 'You can see the house on the hill from everywhere. That\'s how it keeps an eye on being admired.', lane: 'The middle lane. It has never had a single accident, or car.', light: 'The light is for the middle lane. The rest of the road is on its honor.', sign: 'The Happiness Bakery. It says so in letters bigger than the bakery.', display: 'Look at them all! They look exactly as good as they did last year.' },
  bake: { bwin: 'From here you can see the queue that isn\'t there any more. It was a lovely queue.', clock: 'Five to eight. It was five to eight on the best day the bakery ever had, and it has stayed there out of respect.', spk: 'The loudspeaker is dusted with flour. It has had more flour than most people.', gchair: 'A chair reserved for the Special Guest. It has never been sat on, and it is the only thing in here that has been replaced twice.', sack: 'A flour sack. The sack is full-sized.', counter: 'The counter is worn down in one place, where people lean to look.', shelf: 'The shelves are ready for abundance.', steamer: 'The steamer is the warmest thing on the avenue. Please don\'t mention it.', gbox: 'The box for the hill. It has a ribbon, so that it can\'t be opened by accident.' }
};

const T2 = {
  // ---- the long wait. Each talk uses up more of the afternoon.
  async gran() {
    await say('gran', 'My knees have been welcoming him since the first time. I was your age. We had real flowers. We had to give them back.');
    await ask('gran', 'He didn\'t come that day either. Afterwards they told us what he\'d said. Do you want to know what he said?', ['I\'d love to know!', 'I bet it was wonderful!', 'I already know it by heart!']);
    await say('gran', '"What a nice courtyard."', 'Forty years I\'ve wondered how he knew.', 'Lean on me if you\'re tired. No, properly. It only looks like affection.');
  },
  async jin() {
    await say('jin', 'Twenty-two years I\'ve baked for him. Six a day. Do you know what I\'ve had back?');
    await ask('jin', 'Certificates. They burn well, but they make the bread taste of gratitude.', ['Gratitude is delicious!', 'You must have so many!', 'Six a day! He must love buns!']);
    await say('jin', 'That\'s forty-eight thousand buns. For one man. He\'d be the size of the tram.', 'I said that quietly, didn\'t I? One, two, three. Yes. That was quiet.');
  },
  async oh() {
    await say('oh', 'It\'s a lovely view from here. We\'ve always loved this view. Haven\'t we always loved it.');
    await ask('oh', 'Is there anything we used to do, on days like this? Me and my wife? Any… habits?', ['You used to hum!', 'You always looked after the radio!', 'You always said if it was going to rain!'], 'I only want to be sure I\'m still doing it.');
    await say('oh', 'Did I? I\'ll start. I\'ll carry on, I mean.', 'We had a house with a plum tree, before we had always lived here. Please don\'t remember that. I\'m trying not to.');
  },
  async mrs() {
    await say('mrs', 'She\'s been so good. She hasn\'t cried once. I think she\'s watching how we do it.');
    await ask('mrs', 'There\'s a nail in our wall, at just the height for a coat. A big coat. I keep hanging nothing on it.', ['It\'s a very good nail!', 'It\'s always been your nail!', 'Baby will be tall enough one day!']);
    await say('mrs', 'I found a razor behind the pipe. I washed it and put it back.', 'I don\'t know what you\'re supposed to do. I thought, if it was ours, I\'d want somebody to wash it.');
  },
  async min() {
    await say('min', 'I\'ve been counting. The sun\'s moved four chimneys. The chair hasn\'t moved at all.');
    await ask('min', 'If he comes when it\'s dark, how will he know we\'re smiling?', ['He\'ll hear it!', 'We\'ll smile louder!', 'He\'ll be told!']);
    await say('min', 'What do teeth sound like?', 'My face hurts here and here. I\'m going to let this side have a turn off, and then swap.');
  },
  async seat() {
    note('You asked the chair if it was comfortable.'); await wait(2400); note('The chair has been here since one o\'clock, and it is the only one who has been offered a cushion.'); await wait(3400);
    S.f.sit = await new Promise(r => { const c = $('#panel'); c.innerHTML = '<div class="talk"><p>Your legs hurt. The chair is right there. Nobody is looking at you. Everybody is looking at the gate.</p><div class="ch" style="display:grid;gap:12px"><button>Keep standing, joyfully</button><button>Lean on it a little</button></div></div>'; scrollTalk(); c.querySelectorAll('button').forEach((b, i) => b.onclick = () => r(i)); }); Snd.fx('pop');
    if (S.f.sit) { Snd.fx('creak'); await say('ri', 'Bora. Is that chair wobbling?', 'Then it was kind of you to hold it up. I\'ll put that. "Supported the Guest."'); } else await say('ri', 'Good posture, Bora. The chair\'s, I mean. Look at it. Do that.');
  },
  async nabi() {
    Snd.fx('nabi'); note('Nabi has walked down the middle of the red carpet.'); await wait(2600);
    await say('ri', 'No. No, no. Shoo. That\'s… everybody hold still. Did anybody bow?');
    await ask('gran', 'I did. It was a reflex.', ['So did I!', 'We all did!', 'She looked important!']);
    await say('ri', 'Then Nabi has been received. I\'ll have to fill that in. Species… Rank…');
  },
  async ri() {
    await say('ri', 'He\'s only late in the sense of not being here. I\'ve sent a note up to ask if he\'d like us to be more patient.');
    await ask('ri', 'You\'re not tired, are you? Nobody\'s tired? I\'ve got "tired" printed on the form, and it frightens me.', ['I could stand here forever!', 'Tired of not welcoming him!', 'I\'ve never been so awake!'], 'Please. Just say one. It doesn\'t matter which. They\'re all the same one.');
    await say('ri', 'Thank you. I\'ve been in these shoes since four.', 'My mother was a building leader. She used to say, you\'ll know it\'s a good visit if nobody has to be moved afterwards.', '…Moved, as in touched. By emotion. Go and stand somewhere, Bora.');
  }
};

const D = {
  ...Object.fromEntries(['portraits', 'jar', 'stove', 'thermo', 'speaker', 'calendar', 'table', 'window', 'lift', 'mail', 'notice', 'pump', 'bench', 'tree', 'banner', 'hill', 'block', 'tram', 'lane', 'light', 'sign', 'bwin', 'clock', 'spk', 'gchair', 'sack', 'counter', 'shelf', 'steamer', 'gbox'].map(k => [k, () => note(LOOK[S.scene][k])])),
  up() { note(LOOK.lobby.up); },
  async display() { note(LOOK.ave.display); if (S.p >= 8) { await wait(1500); await say('min', 'That one\'s got a tooth mark. That was me. It\'s my best tooth mark.'); } },
  async gran() {
    if (S.p === 14 || S.scene === 'yard') return wt('gran');
    if (S.p > 0) return say('gran', 'Go on, then. He might come early. He\'s done everything else.');
    S.f.greeted = 1;
    await ask('gran', 'A Special Guest. Well. Did you hear that, Bora? Aren\'t we lucky.', ['We\'re the luckiest building!', 'I\'ve never been so surprised!', 'I was already smiling!'], '(to the loudspeaker) She\'s speechless. You can put speechless.');
    await say('gran', 'I\'ve been visited six times. I still haven\'t met him.', 'That\'ll mean the good soap. It\'s in the drawer in its paper. We don\'t use it. We just let people see that we could.');
    Snd.fx('knock'); await wait(800); S.f.ri1 = 1; render(1);
    await say('ri', 'Good morning, household! You\'ve heard. Good. I heard at four this morning, so I\'ve had time to be delighted.', 'Everything has to be ready, and it has to look as if it\'s always been ready. That takes much longer.');
    await ask('ri', 'You\'re a careful girl, Bora. You\'ll help me today, won\'t you?', ['I was about to beg to!', 'I\'d be sad if I couldn\'t!', 'I\'ve already started!'], 'I\'ve written yes. I only wondered how you\'d say it.');
    await ask('gran', 'What time is he coming, Leader Ri? So I can put my teeth in.', ['(Wait to hear.)']);
    await say('ri', 'He\'s coming at the right time.', 'Here\'s the list. One, clean. Two, ready. Three, surprised. You start in the lobby. There\'s a family in 101 to say hello to.');
    await ask('ri', 'The Ohs. You remember the Ohs. They\'ve always lived there.', ['Of course! The Ohs!', 'I remember them so well!', 'Good old 101!'], 'Everybody\'s remembering them this morning. I\'ve been going from door to door.');
    give('list'); S.p = 1; Snd.fx('ok'); warm(40); S.f.ri1 = 0; render(1);
    await say('gran', '…The Ohs.', 'Be nice to them, Bora. It isn\'t their fault how long they\'ve lived there.'); note('You got a list of joys! Go down to the lobby!');
  },
  async door() { if (S.p < 1) return note('Say good morning to Grandma first!'); await arrive('lobby', 290, 2); note(S.f.lob ? '' : 'The lobby! Somebody has painted everything you can reach from the door.'); S.f.lob = 1; },
  async d101() {
    if (S.p > 2) return D.oh();
    Snd.fx('knock'); await wait(800); S.f.oh = 1; render(1);
    await say('oh', 'Good morning! We\'re the Ohs! We have always lived here!'); await say('mrs', 'We love this wall. We have always loved this wall.');
    await ask('oh', 'And you\'re… no, don\'t tell me. I\'ve known you all your life. You\'re Bora.', ['And you\'re Mr. Oh!', 'You haven\'t changed a bit!', 'It\'s so good to see you again, again!']);
    await say('oh', 'Ha! That\'s right. It\'s on the… I remember it. I don\'t need the card.');
    await say('mrs', 'We\'ve been given the building\'s photograph album to bring up to date. There\'s a sheet of stickers of us. They\'re very good. They must have been taken some time ago, because I\'m smiling.');
    await ask('mrs', 'Would you help us? You\'d know where we were standing.', ['You were always in the middle!', 'I know just the spot!', 'It\'ll be like old times!']);
    await albumTask(); S.f.album = 1; warm(60); note('The album is up to date! Building 14 has never lost anybody.');
    await say('mrs', 'There. Look at us. We\'ve had such a full life.');
    await say('oh', 'Bora, could I… just quietly. A few things have slipped my mind.');
    const q = [['If a man had always lived here, where would he say the light switch was?', ['Behind the door, where you\'ve always hit your elbow!', 'By the stove, where you put it!', 'You don\'t use it! You like the dark!'], 'Of course. Behind the coat. Behind the door. Silly of me.'],
      ['And the tap. It makes a noise like somebody clearing their throat. Does it… do I know why?', ['It\'s saying good morning!', 'You were always going to fix it!', 'It has done that since you moved… since always!'], 'I was going to fix it. Yes. I\'m sorry I never got round to it.'],
      ['And in the evening. A little girl might come by. To help with something. A radio, say.', ['I don\'t remember anything like that!', 'That was somebody else\'s bench!', 'You\'ve never had a radio!'], 'No. No, we never have. Only there\'s a clean square on the shelf, the size of one.']];
    for (const [t, o, a] of q) { await ask('oh', t, o); await say('oh', a); }
    await say('mrs', 'Oh! And this was at the back of the cupboard. It isn\'t ours. I mean, it isn\'t ours any more. It\'s got a letter on it.');
    await ask('mrs', 'ㅂ. That\'s you, isn\'t it? Bora? Do say it\'s you. I don\'t like to throw it away.', ['Yes. It\'s mine.', 'That\'s where I left it!', 'ㅂ is for Bora!']);
    give('cup'); S.p = 3; Snd.fx('ok'); render(1); await say('oh', 'We\'ll see you at the welcome! We\'ll be the ones who\'ve always been there!'); note('You found your cup! It was never anyone else\'s.');
  },
  async oh() { if (S.scene === 'yard') return wt('oh'); await say('mrs', 'We\'re just standing in our doorway, the way we do.'); await say('oh', 'Behind the door! I found it! I mean, it\'s still there!'); },
  mrs() { return wt('mrs'); },
  async out() { if (S.p < 3) return note('Say hello to the neighbors in 101 first! You\'ve missed them so much!'); if (S.p === 3) S.p = 4; await arrive('yard', 190); if (S.p === 4) note('The flowerbed has grown overnight! It\'s doing so well.'); },
  async home() { if (S.scene === 'ave') { if (S.p < 6) return; if (S.p < 10) return note('Not without the buns!'); if (S.p === 10) return note('Min-ho is looking at your bag!'); await arrive('yard', 820, 12); return note('Home! Leader Ri has been standing very casually by the gate.'); } note(LOOK.yard.home); },
  async ri() {
    if (S.p === 14) return wt('ri');
    if (S.p === 5) return say('ri', 'The bakery\'s on the avenue. A hundred buns. Don\'t cross until it\'s green.');
    if (S.p === 4) {
      await say('ri', 'There you are. Now. The courtyard.', 'He\'ll come in at the gate and he\'ll look down. They always look down, I\'m told. It\'s a sort of habit you\'d get into.');
      await ask('ri', 'What do you see, when you look down?', ['Lovely stones!', 'A floor worthy of him!', 'Nothing that shouldn\'t be there!'], 'It isn\'t a trick. I just can\'t see it any more. I\'ve looked at it too long.');
      await say('ri', 'There\'s a stain there, by the flowerbed. Four little marks, like the feet of… It\'s where the shade was. Start with that.', 'The water\'s in the bucket. Please don\'t ask it where it\'s been.');
      await scrubTask(); S.f.scrub = 1; S.f.leaves = 1; S.p = 5; S.land = ''; warm(80); render(1); Snd.fx('ok');
      await say('ri', 'Oh, that\'s good. It looks as though no one has ever walked here.');
      await ask('ri', 'Do you think he\'ll like it?', ['He\'ll love it!', 'He\'ll want to live here!', 'He\'ll look down for hours!'], 'I\'d like him to. I know that sounds… I really would.');
      await say('ri', 'Buns next. Here\'s a coupon for a hundred, from the Happiness Bakery. The baker will say it can\'t be done. That\'s how you know it\'s the right baker.'); give('coupon'); return note('You got a coupon! It\'s like having buns already!');
    }
    // the bag
    await say('ri', 'You\'re back. And the buns went off to be labeled? Good. A hundred and twelve, the baker telephoned. I\'m so proud I had to sit down.', 'I\'ve been asked to look in everybody\'s bag today. It\'s only for the joy of it.');
    await ask('ri', 'What\'s in yours, Bora?', ['Nothing!', 'Nothing at all!', 'Only my umbrella, and nothing!'], 'You\'ve gone very still. Everyone does. It\'s only a bag.');
    Snd.fx('creak'); note(''); $('#panel').innerHTML = ''; await wait(2600);
    await say('ri', '…', 'It\'s warm.');
    await ask('ri', 'This nothing you\'ve got. It\'s warm.', ['It\'s a very sunny nothing!', 'I\'ve been carrying it carefully!', '(Say nothing.)'], 'I\'ve got to write a word in the box, Bora. I\'m thinking of one.');
    await say('ri', 'Yes. I\'ve known nothing to be like that. My mother used to bring some home in her sleeve.', 'I\'ll put "umbrella". Do your bag up. All the way up.'); warm(20);
    await say('ri', 'Come on, everybody\'s here. We\'re going to practice.'); S.p = 13; await X.practice();
  },
  async gate() { if (S.p < 5) return note('Scrub the courtyard first! He\'ll be looking down!'); if (S.p === 5) { await arrive('ave', 150, 6); return note('Abundance Avenue! It was finished this morning, from the front.'); } note('He\'ll come in by this gate. Please don\'t use it up.'); },
  async min() {
    const p = S.p; if (S.scene === 'under') return X.share();
    if (p === 14) return wt('min');
    if (p === 16) { await say('min', 'Psst. Bora. It\'s Min-ho.', 'I want to show you something. It\'s round the back. There isn\'t supposed to be a back.'); await curtain(''); return X.under(); }
    if (p === 6) {
      await say('min', 'Hello. I\'m Min-ho. I live in 502. I\'m waiting to cross.'); 
      await ask('min', 'You\'re from the third floor. You\'ve got the umbrella. It isn\'t raining, though.', ['It\'s never raining!', 'It\'s for the sun!', 'I just like holding it!']);
      await say('min', 'It rained yesterday. I was in it.', 'Are you going to the bakery? I go every day to look. The ones in the window are plaster. I licked one.');
      await ask('min', 'It tasted like the wall of our stairs. I licked that too, to be sure.', ['What delicious-looking plaster!', 'They\'re so well made!', 'Did anybody see you?']);
      await say('min', 'I don\'t think so. You\'re the first person who\'s asked that instead of saying it was lovely.', 'We could cross together. It takes a while. It\'s better with two, because one can watch the light and one can watch the road.');
      await crossTask(); S.p = 7; S.bx = 650; warm(50); render(1); await say('min', 'That\'s my record. I got stuck in the middle once and had to salute.'); return note('You crossed the road! The queue is just ahead.');
    }
    if (p === 7) return say('min', 'That\'s the queue. I\'ll stand behind you. If you\'re behind me, people think I\'m by myself.');
    if (p === 8) return say('min', 'I\'ll wait here. I\'m not allowed in since the licking. Will you tell me what it\'s like? Not the shop. The smell.');
    if (p === 10) {
      await say('min', 'You were ages. I heard counting.');
      await ask('min', 'Where are the buns?', ['They\'re being delivered, with a ribbon!', 'There were a hundred and twelve!', 'Everybody\'s getting one!']);
      await say('min', 'Everybody\'s getting one of those? The flat ones?');
      await ask('min', '…You smell like a bun.', ['I smell like nothing!', 'It\'s my natural smell!', 'That\'s the avenue! It\'s very abundant!']);
      await say('min', 'You smell like nothing with a crust on it.', 'It\'s all right. I won\'t say. I\'m only telling you so that you know people can smell it.');
      await ask('min', 'What was it like? When they lifted the lid?', ['Like a warm coat.', 'Like when somebody\'s home.', 'Like nothing. Like the best nothing.']);
      await say('min', 'I\'ll remember that. I\'ll have it later.', 'We should go back the long way, on the other side from the painters. The wind\'s behind us.'); S.p = 11; S.bx = 640; return note('Min-ho is walking home with you. Neither of you is carrying anything!');
    }
    return say('min', 'I\'m walking on this side of you. So the smell\'s on the inside.');
  },
  async queue() { if (S.p < 7) return note('That\'s on the other side of the road!'); await queueTask(); S.p = 8; warm(60); render(1); await wait(500); Snd.fx('creak'); await say('jin', 'You. With the umbrella. Have you got steady hands?'); await ask('jin', 'I don\'t want to know if you\'re happy. I want to know about the hands.', ['Very happy! And steady!', 'My hands are thrilled!', 'They\'re steady.']); await say('jin', 'Bring them in, then. The queue\'s finished, so now we can make the buns.'); note('The bakery is open to you! What an honor!'); },
  async shopdoor() { if (S.p < 7) return note('That\'s on the other side of the road!'); if (S.p === 7) return note('The door is for people who have queued.'); if (S.p > 8) return note('The bakery has closed, to rest after so much plenty.'); await arrive('bake', 180, 9); note('The Happiness Bakery! You can feel your fingers in here.'); },
  async leave() { if (S.p < 10) return note('Jin is waiting for your hands!'); await arrive('ave', 830, 10); note('Back on the avenue, with nothing in your bag!'); },
  async jin() {
    if (S.scene === 'yard') return wt('jin'); if (S.p > 9) return say('jin', 'Go on. Walk, don\'t run. Running looks like you\'ve got something.');
    if (!S.f.shaped) {
      await say('jin', 'Let\'s see it. A hundred. Hm.', 'It was a hundred last time. It\'s always a hundred. It\'s a very round number, for something nobody\'s counted.');
      await ask('jin', 'You know what this coupon\'s made of? Better flour than I get.', ['How generous!', 'It\'s a beautiful coupon!', 'Could we bake the coupon?']);
      await say('jin', 'Hah. I\'ve thought about it.', 'Right. There\'s an apron on the hook. It\'s too long. Everybody\'s too short for it since my boy.', 'He\'s well. He writes. It\'s very good handwriting. It isn\'t his, but it\'s very good. Hands on the dough.');
      await bunTask(); S.f.shaped = 1; S.f.stuck = 1; closeOv(); S.next = ''; warm(112); render(1); save();
      await say('jin', 'A hundred and twelve. It\'ll be in the paper tomorrow. It was in the paper yesterday, in fact.'); 
    }
    if (!S.f.steamed) {
      await say('jin', 'Now the six. These ones need steam. Did anybody ever teach you to count under your breath?'); await ask('jin', 'It\'s how you keep hold of a number while somebody\'s shouting a better one at you.', ['I love better numbers!', 'I can try.', 'What do you count?']);
      await say('jin', 'Everything. Loaves. Steps. Who\'s in the shop. Who was in the shop last week.');
      await steamTask(); S.f.steamed = 1; closeOv(); render(1); save();
    }
    await say('jin', 'Now the part I don\'t like. Best ones up the hill. The rest for the building. You choose. It\'ll come out the same.');
    await sortTask(); S.f.box = 1; render(1);
    await say('jin', 'Six. I\'ll count them into the box, so it\'s official.', 'One.', 'Two.', 'Three.', 'Four.'); await say('jin', 'Hold your bag open a second. It\'s in my light.'); Snd.fx('pop'); await wait(900); await say('jin', 'Six.');
    await ask('jin', 'I make that six. What do you make it?', ['Six!', 'I also make it six!', 'There was no five!'], 'I\'ve been a baker for thirty years, and I\'ve never once been good at sums.');
    give('bun'); lose('coupon'); S.p = 10; Snd.fx('ok'); await say('jin', 'Good. Then that\'s six in the box and nothing in your bag.', 'Keep the nothing the right way up. It\'s hot. And don\'t eat it by yourself. It\'s bad for you, eating nothing by yourself.');
    note('112 buns! They\'ll be delivered with a ribbon. You are carrying nothing.');
  },
  seat() { return wt('seat'); },
  nabi() { if (S.p === 14) return wt('nabi'); Snd.fx('nabi'); note(LOOK.yard.nabi); },
  carve() { note('ㅂ'); }
};
const AGAIN = { gran: ['gran', 'Shift your weight. Left, then right. That\'s dancing, if anybody asks.'], jin: ['jin', 'One, two, three, four… all still here.'], oh: ['oh', 'Hm hm hm. Is that the tune? Did I hum that?'], mrs: ['mrs', 'Shh. She\'s asleep with her eyes open. She\'s so clever.'], min: ['min', 'I\'ve swapped sides.'], ri: ['ri', 'Any moment. That\'s the wonderful thing about moments.'] };
async function wt(k) {
  if (S.p !== 14) return; if (S.f.talk['_' + k]) return AGAIN[k] ? say(...AGAIN[k]) : note(k === 'seat' ? 'The chair is still being very good.' : 'Nabi has been received.');
  await T2[k](); S.f.talk['_' + k] = 1; const n = talked().length; S.hr = [0, 1, 1, 2, 3, 3, 4, 5, 6][n]; S.temp = Math.max(1, 4 - (n / 3 | 0));
  const T3 = ['', 'It is five to three!', 'It is five to three!', 'It is still five to three!', 'It is nearly five to three!', 'The sun is sitting down, out of excitement.', 'It is five to three, and getting dark!', 'The lights are on in the house on the hill. All of them.', 'It is five to three.'];
  warm(15); note(T3[n]); if (n === TALKS.length) { render(1); await wait(2400); await X.news(); }
}

function end() {
  Snd.lev('windG', 0, 2);
  const rows = [['Weather', 'Sunny'], ['The Special Guest', 'Came at three. Stayed an hour'], ['Abundance', S.warm + '%'], ['Buns baked', '112 of 100'], ['Buns sent up the hill', '6 of 6'], ['Buns unaccounted for', 'Nothing'], ['Building 14, neighbors lost', 'None, ever'], ['Time spent queuing', 'All of it'], ['Times you hesitated', S.hes ? `${S.hes}, noted` : '0, noted'], ['Stickers checked', S.peel ? `${S.peel}. Why?` : '0. Good!'], ['The chair', 'Promoted']];
  endPage('Act two is complete. Here is what happened.', rows, 'Act three will be sunny, and you will volunteer for it.', [['Have the same day again', () => title()]]);
}
ACTS[2] = { fresh, joys, goal, X, D, end, spot, yesterday: ['Found your umbrella', 'Met everyone there is', 'Sat indoors'],
  hood: () => S.p < 2 ? ['gran', 'ri', 'nabi'] : ['gran', 'oh', 'mrs', ...(S.p >= 6 ? ['min'] : []), ...(S.p >= 9 ? ['jin'] : []), 'ri', 'nabi'] };
}
