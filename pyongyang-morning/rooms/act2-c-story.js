// Act two: The Marshal Is Coming. Tuesday, morning to night. S.p counts how far the day has got:
// 0 wake up, 1 meet the Ohs, 2 the leaves, 3 Min-ho, 4 the crossing, 5 the queue, 6 the bakery, 7 home, 8 the bag, 9 wait for him, 11 what he looked at, 13 night.
ACTS[2].fresh = () => ({ act: 2, v: 2, p: 0, hr: 0, day: 3, scene: 'apt', night: false, dark: false, warm: 100, hes: 0, peel: 0, temp: 4, bx: 420, inv: ['umb', 'letter'], f: { portraits: 1, cert: 1, deg: 1, end: 0, greeted: 0, talk: {} }, next: 'open', land: '' });
Object.assign(ITEMS, {
  cert: ['Certificate', () => '"With gratitude for your buns, which were enjoyed by Respected Comrade Kim Jong Un." It is dated yesterday.'],
  list: ['List of joys', () => '“One: be clean. Two: be ready. Three: be surprised.” It is in Leader Ri’s best handwriting.'],
  coupon: ['Bun coupon', () => '“Good for 100 buns.” It is much nicer than a bun, because it is good for a hundred.'],
  bun: ['Nothing', () => S.p >= 11 ? 'There is nothing in your bag. It has nearly gone cold.' : 'There is nothing in your bag. Careful, it’s hot.'],
  page: ['A page', () => `“${(S.f.page || ['It’s cold']).join('.” “')}.” Nobody said it.`]
});
// a scene from setpieces/, which is loaded when it is needed
const setPiece = async (path, bag = {}) => {
  const name = path.split('/').pop(); $('#panel').innerHTML = ''; note('');
  while (!SetPieces[name]) await Game.load(path).catch(() => { note('This part hasn’t arrived yet. Trying again!'); return wait(2500); });
  const r = await Kit.run(name, { ov, Snd, bag }); closeOv(); return r;
};
const WAITERS = ['gran', 'oh', 'mrs', 'min', 'jin', 'seat'], heard = () => WAITERS.filter(k => S.f.talk['_' + k]);
ACTS[2].joys = () => {
  const p = S.p, d = (n, t, after) => p > n ? [after || t, 1] : [t];
  if (p < 6) return [d(0, 'Hear the wonderful news'), d(1, 'Meet the new neighbors', 'Remember the old neighbors'), d(2, 'Tell the leaves where to fall', 'Admire the natural leaves'), ...(p >= 3 ? [d(4, 'Direct the traffic', 'Traffic directed'), d(5, 'Join the queue', 'Enjoy the queue')] : []), d(6, 'Fetch a hundred buns')];
  if (p < 9) return [d(6, 'Fetch a hundred buns', 'Fetch 112 of 100 buns'), d(8, 'Practice the welcome'), d(10, 'Welcome the Marshal')];
  return [d(8, 'Practice the welcome', 'Welcome the chair'), d(9, 'Wait a moment', 'Wait a moment (three hours)'), d(10, 'Welcome the Marshal'), ...(p > 10 ? [d(11, 'Live beside history', 'Don’t stand on history')] : []), ...(p > 12 ? [['Go home happy']] : [])];
};
ACTS[2].goal = () => {
  const p = S.p, s = S.scene; if (s === 'under') return S.f.torn || !S.f.sat ? [] : ['min']; if (s === 'apt') return p < 1 ? ['gran'] : ['door'];
  if (s === 'lobby') return p <= 1 ? ['d101'] : ['out'];
  if (s === 'yard') return p === 2 || p === 8 ? ['ri'] : p < 8 ? ['gate'] : p === 9 ? WAITERS.filter(k => !S.f.talk['_' + k]) : p === 13 ? ['min'] : [];
  if (s === 'ave') return p === 3 || p === 7 && !S.f.told7 ? ['min'] : p === 4 ? ['kang'] : p === 5 ? ['queue'] : p === 6 ? ['shopdoor'] : ['home'];
  return p === 6 ? ['jin'] : ['leave'];
};
ACTS[2].spot = id => null;
ACTS[2].hood = () => S.p < 1 ? ['gran', 'ri', 'nabi'] : ['gran', 'oh', 'mrs', ...(S.p >= 4 ? ['min'] : []), ...(S.p >= 7 ? ['jin'] : []), 'ri', 'nabi'];

const mus = (v, t = .3) => { if (Snd.ctx) Snd.mus.gain.setTargetAtTime(v, Snd.ctx.currentTime, t); };
const X2 = ACTS[2].X, D2 = ACTS[2].D, under1 = X2.under;
const step2 = async (scene, p, bx = 200) => { if (p) S.p = p; await go(scene, bx); save(); };
X2.open = async () => {
  if (!S.v) Object.assign(S, ACTS[2].fresh());
  await say('spk', 'Good morning, happy residents of Building 14! It is the sixth of October. The US imperialists have failed to prevent it.', 'We have a wonderful announcement. Today, Respected Comrade Kim Jong Un will give Building 14 his on-the-spot guidance!', 'He will arrive at the right time, whenever that turns out to have been. Please be surprised.');
  note('The Marshal is coming! Say good morning to Grandma.'); S.next = '';
};
X2.practice = async () => {
  S.p = 8; S.next = 'practice'; S.scene = 'yard'; S.bx = 830; save(); render(1);
  await say('ri', 'We’ll practice until he comes. This chair will be playing the Marshal.'); await ask('ri', 'It’s a very good chair. It’s from upstairs. I mean, from above. Any questions for the chair?', ['Welcome, chair!', 'It looks just as I imagined!', 'It’s an honor to stand near it!'], 'The chair can wait. But I’ve got to write down a time.');
  await greetTask(); await say('gran', 'I’ve bowed to that chair before. It had longer legs.'); await say('ri', 'Now the arrival itself. There has been a difficulty with the carpet. The difficulty is its length.');
  await carpetTask(); S.p = 9; S.next = 'wait'; S.bx = 400; warm(140); Snd.fx('ok'); render(1); save(); await say('ri', 'That was very good. He’ll be here at three. It’s five to.'); await X2.wait();
};
X2.visit = async () => {
  S.p = 10; S.next = 'visit'; save(); render(1); const r = await setPiece('act2/guidance'); Object.assign(S.f, { word: r.word, page: r.page, box: 0 }); if (r.page && r.page.length) give('page');
  S.p = 11; S.hr = 1; S.next = 'after'; S.scene = 'yard'; S.bx = 260; warm(300); save(); await X2.after();
};
X2.after = async () => {
  S.p = 11; S.next = 'after'; S.scene = 'yard'; S.bx = 260; render(1);
  await say('spk', 'Happy residents! Today the Marshal looked at your bucket, your stones and your bread. Everything he looked at now belongs to the revolution. Please walk round it.');
  await say('ri', 'Under socialism the bread belongs to all of us. So it’s going up the hill, to him. All six. I’ve got it here as six.'); await ask('jin', 'Six. I packed it myself. You were there, Bora. How many was it?', ['Six!', 'I counted six!', 'Six, and one of them was burnt!'], 'It’s not a hard sum.');
  await say('ri', 'I’m not going to open the box. It’s got a ribbon on it.', 'There. Six.'); Snd.fx('creak'); give('cert');
  await say('gran', 'I’d like some tea, now I’ve been looked at. Bora, fetch a drop of water?'); await say('ri', 'Not in the bucket. And not across there. Or there. He turned his head, you see. I wrote down where.', 'Watch. I’ll show you what he looked at. The rest of the yard is still ours.');
  await relicTask(); S.p = 12; warm(60); await say('gran', 'Well done. It’s the longest way anybody’s ever walked to a pump that’s dry.', 'He looked at me as well, you know. I wonder where they’ll put me.');
  await say('ri', 'Go in now, everybody, and be happy indoors.', 'It went well. Nobody has to be moved. Moved, as in touched. By emotion. Good night, Bora.');
  await curtain('That night, which was lovely'); S.p = 13; S.night = true; S.next = ''; S.bx = 260; lose('list'); render(1); Snd.lev('windG', .04, 2); mus(.22, 1); note('Everyone has gone home happy! There is nobody in the courtyard.'); save();
};
X2.news = X2.after;
X2.under = async () => {
  S.next = 'under'; S.f.quiet = 1; S.scene = 'under'; S.bx = 500; S.f.sat = 0; S.f.torn = 0; mus(.03, 1.2); Snd.lev('windG', .07, 2); save(); render(1); $('#panel').innerHTML = ''; note('Everyone has gone home hap'); await wait(3000); note('');
  await say('min', 'See? It’s only paper. It’s held up with paste.', 'I came last night too. Nobody looks behind it. They all look at it.');
  const Q = [['Who made the bench?', ['I don’t know. It was here before the flowers.', 'There’s a letter scratched on it, down that end. It’s on your umbrella too.']], ['Were you scared today?', ['When the cars came. Everybody got taller.', 'My dad says you can tell how frightened a grown-up is by how good their posture is.']],
    ['Did you see him? The Marshal?', ['He looked at the bucket longer than he looked at my dad.', 'He’s got a cold, I think. Nobody wrote down that he’s got a cold. They wrote down the cough.', 'I thought he’d be different from people. I thought that was the point.']],
    ['Where does your father go at night?', ['He digs. He’s not allowed to say where, but he comes home with the wrong color mud.', 'It’s garden mud. We haven’t got a garden.']]]; let n = 0;
  while (Q.length) { const i = await ask('min', n ? 'You can ask something else. I don’t mind.' : 'You can say things here, if you want. I tested it. I said “it’s cold” and nothing happened.', Q.map(q => q[0]).concat(n > 1 ? ['(Sit for a bit.)'] : [])); if (i >= Q.length) break; await say('min', ...Q.splice(i, 1)[0][1]); n++; }
  const c = await ask('min', 'There was a man who sat here. He gave me my string. He said a kite’s no use without it, and I said I haven’t got a kite, and he said, well, now you’re halfway. I never asked what he was called.', ['Uncle Pak. He was called Uncle Pak.', 'I don’t know who you mean.', '(Look at the letter on the bench.)']); S.f.told = c;
  if (c === 0) await say('min', 'Uncle Pak.', 'Uncle Pak. All right. I’ll keep hold of that.'); else if (c === 1) await say('min', 'No. Nobody does.', 'It’s all right. You looked at the bench when you said it.'); else await say('min', '…ㅂ. That isn’t for Bora, is it.', 'I won’t say it, then. I’ll just know there’s a letter.');
  await say('min', 'You still smell of bun, you know.'); S.f.sat = 1; S.next = 'under2'; note(''); render(); save();
};

Object.assign(D2, {
  async gran() {
    if (S.scene === 'yard') return wt('gran'); if (S.p > 0) return say('gran', 'Go on, then. He might come early. He’s done everything else.'); S.f.greeted = 1;
    await ask('gran', 'The Marshal, in our courtyard. Well. Did you hear that, Bora? Aren’t we lucky.', ['We’re the luckiest building!', 'I’ve never been so surprised!', 'I was already smiling!'], '(to the loudspeaker) She’s speechless. You can put speechless.');
    await say('gran', 'I’ve welcomed his grandfather, and his father, and the car his father was in.', 'That’ll mean the good soap. We don’t use it. We just let people see that we could.'); Snd.fx('knock'); await wait(800); S.f.ri1 = 1; render(1);
    await say('ri', 'Good morning, household! You’ve heard. Good. I heard at four this morning, so I’ve had time to be delighted.', 'He may look in. He must see a home that wants for nothing. So nothing you want, need or use can be out.'); await ask('ri', 'Will you put it away, Bora? All of it. It’s only so that he can see how well you live.', ['We won’t need any of it!', 'I’ve already started!', 'Where shall we live?'], 'I’ve written yes. I only wondered how you’d say it.');
    await packTask(); S.f.packed = 1; warm(40); render(1); await say('ri', 'Beautiful. It looks as if nobody has ever needed to live here.'); await ask('gran', 'What time is he coming, Leader Ri? So I can put my teeth in.', ['(Wait to hear.)']); await say('ri', 'At the right time.', 'Here’s the list. One, clean. Two, ready. Three, surprised. And say hello to the Ohs, in 101. You remember the Ohs. They’ve always lived there.');
    give('list'); S.p = 1; Snd.fx('ok'); S.f.ri1 = 0; render(1); await say('gran', '…The Ohs.', 'Be nice to them, Bora. It isn’t their fault how long they’ve lived there.'); note('You got a list of joys! Go down to the lobby!');
  },
  async door() { if (S.p < 1) return note('Say good morning to Grandma first!'); await step2('lobby', 0, 290); if (!S.f.lob) { S.f.lob = 1; note('The lobby! Somebody has painted everything he can reach from the door.'); } },
  async up() { await step2('apt', 0, 200); },
  async d101() {
    if (S.p > 1) return D2.oh(); Snd.fx('knock'); await wait(800); S.f.oh = 1; render(1); await say('oh', 'Good morning! We’re the Ohs! We have always lived here!'); await say('mrs', 'We love this wall. We have always loved this wall.');
    await ask('oh', 'And you’re… no, don’t tell me. I’ve known you all your life. You’re Bora.', ['And you’re Mr. Oh!', 'You haven’t changed a bit!', 'It’s so good to see you again, again!']); await say('oh', 'Ha! That’s right. It’s on the… I remember it. I don’t need the card.');
    await say('mrs', 'We’ve been given the building’s photograph album to bring up to date. There’s a sheet of stickers of us. They must have been taken some time ago, because I’m smiling.'); await albumTask(); S.f.album = 1; warm(60); render(1); await say('mrs', 'There. Look at us. We’ve had such a full life.');
    await ask('oh', 'Bora, just quietly. The tap makes a noise like somebody clearing their throat. Do I know why?', ['It’s saying good morning!', 'You were always going to fix it!', 'It has done that since you moved… since always!']); await say('oh', 'I was going to fix it. Yes. I’m sorry I never got round to it.', 'And there’s a clean square on the shelf, the size of a radio. We’ve never had a radio.');
    await say('mrs', 'Oh! And this was at the back of the cupboard. It isn’t ours any more. It’s got a letter on it.'); await ask('mrs', 'ㅂ. That’s you, isn’t it? Bora? Do say it’s you. I don’t like to throw it away.', ['Yes. It’s mine.', 'That’s where I left it!', 'ㅂ is for Bora!']);
    give('cup'); S.p = 2; Snd.fx('ok'); render(1); await say('oh', 'We’ll see you at the welcome! We’ll be the ones who’ve always been there!'); note('You found your cup! It was never anyone else’s.');
  },
  async oh() { if (S.scene === 'yard') return wt('oh'); await say('mrs', 'We’re just standing in our doorway, the way we do.'); },
  post() { note('One letterbox has a new name on it. The paste is still wet. It has always been still wet.'); }, photo() { note('The residents of Building 14, all twenty-six. Mr. Oh is waving. He has been cut out very carefully.'); }, frame() { note('The frame is still empty. It has been moved a little to the left, where he will be standing.'); }, lift() { note('The elevator is resting. It has been resting since it was installed, to be fresh for today.'); },
  async out() { if (S.p < 2) return note('Say hello to the neighbors in 101 first! You’ve missed them so much!'); await step2('yard', 0, 190); if (S.p === 2) note('The flowerbed has grown overnight! It’s doing so well.'); },
  async home() { if (S.scene === 'ave') { if (S.p < 7) return note(S.p < 3 ? 'Not yet!' : 'Not without the buns!'); if (!S.f.told7) return note('Min-ho is looking at your bag!'); await step2('yard', 8, 860); return note('Home! Leader Ri has been standing very casually by the gate.'); } if (S.p < 8) return step2('lobby', 0, 160); note('No going in now. You might miss him!'); },
  sights() { note(S.night ? 'The torch is lit. So is the hotel. Between them, it is quite dark.' : 'The Juche Tower and the Ryugyong Hotel. The windows that face the Marshal’s road have been washed. All the windows have been turned to face it.'); }, poster() { note('A fist, crushing an American hat. The paint is fresh, and so is the hat.'); }, hill() { note('One of the Marshal’s houses. He might be setting out this very minute, or be there already, or be here.'); }, tree() { note('Somebody has tied a paper persimmon to the tree, in case he remembers having the real one.'); },
  pump() { note('The pump has been painted blue where the water would be.'); }, banner() { note('The banner still says “We are happy.” It has been ironed.'); }, lane() { note('The avenue. It has been clear since five this morning, so that he can see how well the traffic flows.'); }, bwin() { note('From here you can see the queue that isn’t there any more. It was a lovely queue.'); },
  gchair() { note('A chair reserved for the Marshal. It has never been sat on, and it is the only thing in here that has been replaced twice.'); }, gbox() { note('The box for the Marshal. It has a ribbon, so that it can’t be opened by accident.'); },
  async ri() {
    if (S.p === 9) return say('ri', 'He’s only late in the sense of not being here. You’re not tired? I’ve got “tired” printed on the form, and it frightens me.');
    if (S.p === 2) {
      await say('ri', 'There you are. Now. The courtyard. He’ll come in at the gate and he’ll look down. They always look down, I’m told.'); await ask('ri', 'What do you see, when you look down?', ['Lovely stones!', 'A floor worthy of him!', 'No leaves!'], 'It isn’t a trick. I’ve looked at it too long.');
      await say('ri', 'It’s October. There ought to be leaves, but not just any leaves, and not just anywhere. I’ve been given six, and a drawing.'); await scrubTask(); S.f.leaves = 1; S.p = 3; S.land = ''; warm(80); render(1); Snd.fx('ok');
      await say('ri', 'Oh, that’s good. It looks as though no one has ever walked here.'); await ask('ri', 'Do you think he’ll like it?', ['He’ll love it!', 'He’ll want to live here!', 'He’ll look down for hours!'], 'I’d like him to. I know that sounds… I really would.'); await say('ri', 'Buns next. Here’s a coupon for a hundred, from the Happiness Bakery. The baker will say it can’t be done. That’s how you know it’s the right baker.'); give('coupon'); return note('You got a coupon! It’s like having buns already!');
    }
    if (S.p !== 8) return say('ri', 'The bakery’s on the avenue. A hundred buns. Mind the traffic, if there is any.');
    await say('ri', 'You’re back. A hundred and twelve, the baker telephoned. I’m so proud I had to sit down.', 'I’ve been asked to look in everybody’s bag today. It’s only for the joy of it.'); await ask('ri', 'What’s in yours, Bora?', ['Nothing!', 'Nothing at all!', 'Only my umbrella, and nothing!'], 'You’ve gone very still. Everyone does. It’s only a bag.');
    Snd.fx('creak'); note(''); $('#panel').innerHTML = ''; await wait(2200); await say('ri', '…', 'It’s warm.'); await ask('ri', 'This nothing you’ve got. It’s warm.', ['It’s a very sunny nothing!', 'I’ve been carrying it carefully!', '(Say nothing.)'], 'I’ve got to write a word in the box, Bora. I’m thinking of one.');
    await say('ri', 'Yes. I’ve known nothing to be like that. My mother used to bring some home in her sleeve.', 'I’ll put “umbrella”. Do your bag up. All the way up.'); warm(20); await say('ri', 'Come on, everybody’s here.'); await X2.practice();
  },
  async gate() { if (S.p < 3) return note('See to the courtyard first! He’ll be looking down!'); if (S.p < 8) { await step2('ave', 0, 150); if (S.p === 3) note('Abundance Avenue! It was finished this morning, from the front.'); return; } note('He’ll come in by this gate. Please don’t use it up.'); },
  async min() {
    const p = S.p; if (S.scene === 'under') return X2.share(); if (p === 9) return wt('min');
    if (p === 13) { await say('min', 'Psst. Bora. It’s Min-ho.', 'I want to show you something. It’s round the back. There isn’t supposed to be a back.'); await curtain(''); return X2.under(); }
    if (p === 3) {
      await say('min', 'Hello. I’m Min-ho. I live in 502. I’m waiting to cross.'); await ask('min', 'You’ve got the umbrella. It isn’t raining, though.', ['It’s never raining!', 'It’s for the sun!', 'I just like holding it!']); await say('min', 'It rained yesterday. I was in it.', 'Are you going to the bakery? I go every day to look. The ones in the window are plaster. I licked one.');
      await ask('min', 'It tasted like the wall of our stairs. I licked that too, to be sure.', ['What delicious-looking plaster!', 'They’re so well made!', 'Did anybody see you?']); await say('min', 'I’ve been counting cars since breakfast. None.', 'She won’t let us over until she’s ironed her glove. I think she wants somebody to stand on the box.'); S.p = 4; render(1); return note('Lieutenant Kang needs somebody who has arms.');
    }
    if (p === 4) return say('min', 'I’ve got arms, but I’ve got a cap on. You’re not allowed two caps.'); if (p === 5) return say('min', 'That’s the queue. I’ll stand behind you. If you’re behind me, people think I’m by myself.'); if (p === 6) return say('min', 'I’ll wait here. I’m not allowed in since the licking. Will you tell me what it’s like? Not the shop. The smell.');
    if (!S.f.told7) {
      await ask('min', 'You were ages. I heard counting. Where are the buns?', ['They’re being delivered, with a ribbon!', 'There were a hundred and twelve!', 'Everybody’s getting one!']); await say('min', 'Everybody’s getting one of those? The flat ones?'); await ask('min', '…You smell like a bun.', ['I smell like nothing!', 'It’s my natural smell!', 'That’s the avenue! It’s very abundant!']);
      await say('min', 'You smell like nothing with a crust on it.', 'It’s all right. I won’t say. I’m only telling you so that you know people can smell it.'); await ask('min', 'What was it like? When they lifted the lid?', ['Like a warm coat.', 'Like when somebody’s home.', 'Like nothing. Like the best nothing.']); await say('min', 'I’ll remember that. I’ll have it later.'); S.f.told7 = 1; return note('Back to Building 14. You aren’t carrying anything!');
    }
    return say('min', 'I’ll walk on this side of you. So the smell’s on the inside.');
  },
  async kang() { if (S.p < 4) return note('Min-ho looks as if he has something to say first.'); const r = await setPiece('act2/crossing'); S.f.cars = r.counted; S.f.ambulance = r.ambulance; S.p = 5; S.bx = share(1500); warm(90); render(1); save(); note('You crossed the road! Everybody else in the city is queuing.'); },
  async queue() { if (S.p < 5) return note('That’s on the other side of the road!'); await queueTask(); S.p = 6; warm(60); S.bx = share(2130); render(1); await wait(500); Snd.fx('creak'); await say('jin', 'You. With the umbrella. Have you got steady hands?'); await ask('jin', 'I don’t want to know if you’re happy. I want to know about the hands.', ['Very happy! And steady!', 'My hands are thrilled!', 'They’re steady.']); await say('jin', 'Bring them in, then. The queue’s finished, so now we can make the buns.'); note('The bakery is open to you! What an honor!'); },
  async shopdoor() { if (S.p < 6) return note(S.p < 5 ? 'That’s on the other side of the road!' : 'The door is for people who have queued.'); if (S.p > 6) return note('The bakery has closed, to rest after so much plenty.'); await step2('bake', 0, 180); note('The Happiness Bakery! You can feel your fingers in here.'); },
  async leave() { if (S.p < 7) return note('Jin is waiting for your hands!'); await step2('ave', 0, 830); note('Back on the avenue, with nothing in your bag!'); },
  async jin() {
    if (S.scene === 'yard') return wt('jin'); if (S.p > 6) return say('jin', 'Go on. Walk, don’t run. Running looks like you’ve got something.');
    if (!S.f.shaped) { await say('jin', 'Let’s see it. A hundred. Hm. It’s always a hundred. It’s a very round number, for something nobody’s counted.'); await ask('jin', 'You know what this coupon’s made of? Better flour than I get.', ['How generous!', 'It’s a beautiful coupon!', 'Could we bake the coupon?']); await say('jin', 'Hah. I’ve thought about it.', 'There’s an apron on the hook. Everybody’s too short for it since my boy.', 'He’s well. He writes. It’s very good handwriting. It isn’t his, but it’s very good. Hands on the dough.'); await bunTask(); S.f.shaped = 1; S.f.stuck = 1; S.next = ''; warm(112); render(1); save(); await say('jin', 'A hundred and twelve. It’ll be in the paper tomorrow. It was in the paper yesterday, in fact.', 'Now the six. These ones need steam. Did anybody ever teach you to count under your breath?', 'It’s how you keep hold of a number while somebody’s shouting a better one at you.'); }
    if (!S.f.steamed) { await steamTask(); S.f.steamed = 1; render(1); save(); }
    await say('jin', 'Now the part I don’t like. Best ones for the Marshal. The rest for the building. You choose. It’ll come out the same.'); await sortTask(); S.f.box = 1; render(1); await say('jin', 'I’ll count them into the box, so it’s official.', 'One. Two. Three. Four.', 'Hold your bag open a second. It’s in my light.'); Snd.fx('pop'); await wait(900); await say('jin', 'Six.');
    await ask('jin', 'I make that six. What do you make it?', ['Six!', 'I also make it six!', 'There was no five!'], 'I’ve been a baker for thirty years, and I’ve never once been good at sums.'); give('bun'); lose('coupon'); S.p = 7; Snd.fx('ok'); await say('jin', 'Then that’s six in the box and nothing in your bag.', 'Keep the nothing the right way up. It’s hot. And don’t eat it by yourself. It’s bad for you, eating nothing by yourself.'); note('112 buns! They’ll be delivered with a ribbon. You are carrying nothing.');
  },
  mrs() { return wt('mrs'); }, seat() { return wt('seat'); }, nabi() { Snd.fx('nabi'); note(S.p === 9 ? 'Nabi has walked down the middle of the red carpet. Two people bowed.' : 'Nabi has washed one ear for the occasion.'); }, display() { note('Look at them all! They look exactly as good as they did last year.'); },
  carve() { note('ㅂ'); }
});
// the wait: six neighbors in a line, and the afternoon goes by. Leader Ri walks behind them, and looks up.
X2.wait = async () => {
  S.p = 9; S.next = 'wait'; S.hr = 0; save(); const wall = R(-1800, -900, 4400, 2400, '#eeb4aa') + [...Array(20)].map((_, i) => R(-1100 + i * 160, 20, 80, 90, '#8fabb5', 0, 'stroke="#fbf1e6" stroke-width="8"')).join('') + R(-1800, 214, 4400, 1200, '#c9bda9') + R(-1800, 280, 4400, 52, '#c02624') + R(-1800, 285, 4400, 5, '#dba83c');
  const r = await whisperTask([
    { k: 'gran', x: 66, s: .84, top: -150, art: () => Who.gran(), lines: ['My knees have been welcoming this family since I was your age. We had real flowers. We had to give them back.', 'His grandfather didn’t come, that day. Afterwards they told us what he’d said.', '“What a nice courtyard.” Sixty years I’ve wondered how he knew.'], cover: '“Such a lovely straight gate,” says Grandma, loudly.' },
    { k: 'oh', x: 196, s: .92, top: -190, art: () => Who.oh(), lines: ['Is there anything I used to do, on days like this? Any… habits? I only want to be sure I’m still doing it.', 'We had a house with a plum tree, before we had always lived here. Please don’t remember that. I’m trying not to.'], cover: '“Haven’t we always loved this view!” says Mr. Oh.' },
    { k: 'mrs', x: 322, s: .92, top: -190, art: () => Who.mrs(), lines: ['She hasn’t cried once. I think she’s watching how we do it.', 'I found a razor behind the pipe. I washed it and put it back. I thought, if it was ours, I’d want somebody to wash it.'], cover: 'The baby salutes. It might have been wind.' },
    { k: 'seat', x: 446, y: 312, s: 1.15, top: -112, art: chair2, lean: 'You lean on the chair a little. It doesn’t mind. It’s the only one here who isn’t waiting.', caught: 'Ri: “Is that chair wobbling? Then it was kind of you to hold it up. I’ll put that. ‘Supported the Marshal.’”' },
    { k: 'min', x: 566, s: 1, top: -158, art: () => Who.min(), lines: ['I’ve been counting. The sun’s moved four chimneys. The chair hasn’t moved at all.', 'If he comes when it’s dark, how will he know we’re smiling?', 'My face hurts here and here. I’m going to let this side have a turn off, and then swap.'], cover: '“I was only breathing,” says Min-ho. “I’ve stopped.”' },
    { k: 'jin', x: 694, s: .92, top: -210, art: () => Who.jin(), lines: ['Twenty-two years I’ve baked for them. Six a day. That’s forty-eight thousand buns.', 'I’ve had certificates back. They burn well, but they make the bread taste of gratitude.'], cover: '“One, two, three,” says Jin. “I was counting. It’s a hobby.”' }
  ], { back: wall, first: 0, head: n => ['Five to three', 'Five to three', 'Still five to three', 'Nearly five to three', 'Five to three, for the second hour', 'Five to three, for the third hour'][n] || 'Five to three', start: 'You may talk quietly, as long as it looks like waiting. Hold to listen. Let go when Leader Ri looks up.', watcher: () => Who.ri(1), done: 'That’s the signal!',
    sky: u => G(-60 + u * 860, -4 + Math.abs(u - .4) * 46, C(0, 0, 34, '#ffd34d', 'opacity=".5"') + C(0, 0, 24, '#ffd34d')) });
  closeOv(); S.f.sit = r.leaned ? 1 : 0; WAITERS.forEach(k => S.f.talk['_' + k] = 1); S.hr = 1; warm(90); render(1); Snd.fx('phone'); await wait(1400); await say('ri', 'That’s the signal. Stand straight. No, straighter. Mrs. Oh, the baby.'); await X2.visit();
};
const chair2 = () => R(-22, -84, 44, 50, '#c02624', 6, 'stroke="#dba83c" stroke-width="5"') + R(-25, -38, 50, 12, '#dba83c', 3) + R(-22, -26, 6, 28, '#8f5638') + R(16, -26, 6, 28, '#8f5638');
wt = async function () { if (S.p === 9) await X2.wait(); };
end = function () {
  Snd.lev('windG', 0, 2); const w = { round: 'Round, by order', quiet: 'Quiet, by order', patient: 'Patient, by order' }[S.f.word] || 'Bread, by order';
  endPage('Act two is complete. Here is what happened.', [['Weather', 'Sunny'], ['The visit', 'Ninety seconds. It will take years to describe'], ['The bucket', 'Historic'], ['Bread', w], ['Abundance', S.warm + '%'], ['Buns baked', '112 of 100'], ['Buns sent up the hill', '6 of 6'], ['Buns unaccounted for', 'Nothing'], ['Vehicles directed', String(S.f.cars ?? 'All of them')], ['Building 14, neighbors lost', 'None, ever'], ['Times you hesitated', S.hes ? `${S.hes}, noted` : '0, noted'], ['Stickers checked', S.peel ? `${S.peel}. Why?` : '0. Good!'], ['The chair', 'Promoted']], 'Act three will be sunny, and you will volunteer for it.', [['Have the same day again', () => title()]]);
};
ACTS[2].end = end;
