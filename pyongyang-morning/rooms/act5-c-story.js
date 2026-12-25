// Act five: The Rehearsal. Friday, and the Saturday that it was for. Single-hearted unity, practiced until nobody could tell.
const fresh5 = fresh; fresh = () => Object.assign(fresh5(), { bx: share(700, 'apt') });
const setPiece = async (path, bag = {}) => {
  const name = path.split('/').pop(); $('#panel').innerHTML = ''; note('');
  while (!SetPieces[name]) await Game.load(path).catch(() => { note('This part hasn’t arrived yet. Trying again!'); return wait(2500); });
  const r = await Kit.run(name, { ov, Snd, bag }); closeOv(); Snd.play('rehearsal'); return r;
};
Object.assign(ITEMS, { cert: ['Certificate (quilt)', () => '“With gratitude for your quilt, which was enjoyed by the Marshal.” It isn’t clear when. They have a room for the certificates too.'] });
Object.assign(PEEL, { deg: 'Twenty-two degrees! It’s been twenty-two degrees since Sunday. It’s a very steady sticker.', steam: 'It is steaming. The tea underneath it is resting.' });
JOYS.splice(5, 1, [['up', 'flower'], 'Keep the General’s flower warm'], [['smiles'], 'Hand out everybody’s smiles']);
JOYS[JOYS.length - 1] = [['eve'], 'Watch unity on television'];
const D5 = Object.assign({}, D), X5 = Object.assign({}, X), place5 = (scene, x, o = {}) => Object.assign(S, { scene, bx: share(x, scene) }, o);

// ---- the scenes ----
X.open = async () => {
  await say('spk', 'Good morning, happy residents of Building 14! It is Friday, the ninth of October.', 'Tomorrow the Party is eighty-one years old. It has never once been wrong, so it has had nothing to learn.', 'There will be a lantern on every roof. That is our oldest tradition. It was decided on Tuesday.');
  await say('spk', 'In America they have streetlights, and nobody is thanked for them. We pity them.', 'A camera is coming to film our single-hearted unity, exactly as it always is. So today, everyone will practice it.');
  note('What a treat! Say good morning to Grandma. She has been up since the announcement.'); S.step = 'gran1';
};
X.evening = async () => {
  await curtain('That evening'); place5('apt', 1296, { time: 'eve', seated: 0, sitting: 0, step: 'eve', riIn: 0 }); render(1);
  if (!S.f.games) {
    note('A quiet evening at home! It will be loud shortly.');
    await say('gran', 'Three times I gasped. I’ve pulled something.', 'Sit. There’s soup. It’s mostly the bowl, but the bowl’s warm.');
    await ask('gran', 'Did you enjoy being surprised?', ['I can’t wait to be surprised again!', 'It was just as I remembered it!', 'I was surprised every time!'], '(to the loudspeaker) She’s speechless. It’s going round.');
    await say('spk', 'Building 14! In honor of tomorrow, you have been granted two hours of electricity. It is for the television. Please do not use it for anything else, such as seeing.');
    await say('gran', 'The Ohs’ set works. They’re carrying it up. Everybody’s coming in here, because of our wall. It’s got the best portraits.', 'Mind your bowl.');
    if (!S.f.aerial) { const w = await aerialTask(); S.f.aerial = 1; S.f.weather = w.south; warm(30); save(); } const r = await setPiece('act5/mass-games'); Object.assign(S.f, { games: 1, said: r.said, leaned: r.leaned, turns: r.turns, together: r.together }); warm(60); save(); render(1);
  }
  await say('gran', 'That’s them all gone home. Mind the… no. Leader Ri’s still here.');
  Snd.fx('creak'); S.riIn = 1; render(1); await wait(700);
  await say('ri', 'It’s only me. I’m only putting the chairs back. There weren’t any chairs, so I’m nearly done.', 'I haven’t brought the form.');
  await say('gran', 'You always bring the form.'); await say('ri', '…No. Not tonight. Is it nearly nine?');
  await say('spk', 'It is nine o’clock, happy residents! The loudspeaker has its own electricity, for emergencies. Please enjoy forty minutes of accordion.'); Snd.lev('statG', .01, 1);
  await say('ri', 'There. It can’t hear anything over itself. We’ve got until twenty to ten.', ...{ tv: ['Bora said it was the television.', 'I’ve written down “the television”. I don’t know what they’ll do to it.'], me: ['Bora said, “I did.” Just like that. In front of a set that was still switched on.', 'I wrote that you were talking to a card. It’s the best I could do with it.'], min: ['Bora said it was only about the card.', 'It was. That’s what frightens me. It was exactly about the card.'] }[S.f.said] || []);
  await say('ri', 'There were nine of us in here, and they’ll have it by the morning. Somebody always gets asked how they enjoyed the program.', 'They telephoned today. They asked if Building 14 is cheerful. I said extremely.', 'They asked how I knew.');
  await say('ri', 'Twenty-six years, and nobody has ever asked me how I knew.');
  await ask('ri', 'There’s a new form. I’ve seen the corner of it. It has my name on the top, where the other names go.', ['Perhaps it’s a prize!', 'You’re the most cheerful leader we have!', 'I’m sure it’s a lovely form!'], 'You don’t have to say anything. I wouldn’t, either.');
  await say('ri', 'Yes. That’s what I’d have said. Word for word.', 'I have to wear Number One tomorrow. “Setting an Example.” I’ve been at the mirror since five and I can’t… would you look at it for me, Bora? You’re good at them.');
  note(''); await riSmile(); S.f.grin = 1; S.riFixed = 1; render(1);
  await say('ri', 'Mm. Thank you, Bora. That’s. Very firm.', 'I’ll see you tomorrow. Smiling.');
  S.riIn = 0; render(1); Snd.fx('creak'); await wait(900);
  await say('gran', 'Twenty-six years I’ve been frightened of that knock.', 'I never once thought about who’d be frightened on the other side of it.', '…Eat your bowl.');
  Snd.lev('statG', 0); warm(60); return scene('open7');
};
X.open7 = async () => {
  await curtain('Saturday, the tenth of October'); place5('apt', 700, { day: 7, time: 'day', step: 'gran7', riIn: 0 }); oldJoys = []; render(1); give('slip');
  await say('spk', 'Good morning, happy residents of Building 14! It is Party Foundation Day. It has already been a great success.', 'The camera may wish to ask you something. You will find your spontaneous remark under your door. Please prepare it.');
  note('Everyone has a remark! Grandma’s is in her own words, for now.');
};
X.late = async () => {
  await curtain('Half past seven, in your assigned seats'); place5('yard', 1360, { time: 'late', seated: 1, sitting: 1, step: 'late', ring: 0 }); give('form'); render(1);
  await say('spk', 'Good evening, happy residents! This is the last rehearsal before the real thing, which will be the same.', 'Please hold your lanterns, wear your smiles, and sit exactly like yourselves until ten o’clock.');
  note('The camera is watching the whole building. The whole building is watching the camera.');
  await say('min', 'You’ve got the book.', 'I can see my name on the last page. It’s upside down from here.');
  await say('ri', 'Begin with page one, Bora. Nice clear letters. It’s only words in boxes.');
  note(''); await formLight(S.form); $('#panel').innerHTML = ''; await wait(3400);
  Object.assign(S, { dark: true, stars: 0, sitting: 0 }); S.bx = share(1360, 'yard'); Snd.fx('click'); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(0, Snd.ctx.currentTime, .03); Snd.lev('windG', .13, 3); closeOv(); note(''); const dark5 = S; S.step = 'late'; render(1); $('#panel').innerHTML = ''; await wait(4200);
  await say('oh', 'Is it… are we still doing it?'); await say('jin', 'The red light’s gone out.'); await say('ri', 'Nobody move.'); await wait(1500);
  await say('ri', 'No. I don’t know why I said that. Move if you want to.');
  await say('gran', 'Look up there. They’ve still got theirs. And that hotel, look, all the way up. There’s nobody in that, either.');
  const a = await ask('gran', 'Eight o’clock. Every lamp in that house on the hill, and not one down here.', ['There’s nobody in it, Grandma. I looked.', 'I turned ours off. I pulled the lever, up there. It had our number on it.', '(Don’t say anything.)']);
  await say('gran', ...[['No.', 'I think I’ve known that for a long time. It’s different, hearing it.'], ['They’d have put your hand on it, I suppose. And given you a certificate.', 'You know now. That’s all anybody can do with it.'], ['You’ve gone quiet.', 'That’s all right. It’s allowed, just now.']][a]);
  S.f.house = a; S.stars = 1; S.step = 'dark'; note('');
};
X.light = async () => { S.bx = share(1360, 'yard'); return X5.light(); };
X.coda = async () => {
  const o = S.form.min; await curtain('A quarter to ten'); place5('yard', 500, { time: 'late', dark: false, seated: 1, sitting: 0, step: 'stairs' }); warm(100);
  if (o === 'told') { S.f.minGone = 1; S.skip = ['min', 'bora']; S.land = 'boy'; give('cert2'); } else if (o === 'cheerful') S.f.chosen = 1; else if (o === 'blank') { S.f.noRi = 1; S.armband = 1; Who.plain = 1; } else { S.f.boraGone = 1; S.land = 'girl'; }
  render(1); Snd.fx('ok');
  await say('spk', 'Happy residents! It is time. Please go up to the roof, one row at a time, in whatever order you have been given.', 'Tonight Respected Comrade Kim Jong Un will be looking at every one of us, on a very large screen.');
  note({ told: 'Everybody is here who should be!', cheerful: 'The Chosen boy will go first. He is so happy that he has been asked not to stop.', blank: 'A new Leader Ri will be along at ten. They have kept the name, to save on stationery.', mine: 'Please look at the lovely seating! Every seat is full, including the one you aren’t in.' }[o]);
};

// ---- what people say ----
Object.assign(D, {
  async umb() {
    if (S.step !== 'hide') return D5.umb(); await hideTask();
    S.f.kiteOut = 0; S.f.hid = 1; give('umb'); render(1); await say('gran', 'That’s a fat umbrella.', 'It must be expecting a lot of sunshine.', 'Take the box down to Leader Ri, then. And Bora. That boy will ask you about it. Don’t answer him indoors.'); S.step = 'out';
  },
  async door() {
    const s = S.step; if (s === 'out') { S.step = 'ri1'; give('gift'); await go('yard', 90); return note('The courtyard! There are new stands, so that everybody can sit where they are put.'); }
    if (s === 'out7') { S.step = 'down7'; await go('yard', 90); return note('The camera came in the night! Nobody came with it. Its red light is on.'); } return D5.door();
  },
  async up() {
    if (S.step === 'up') {
      S.step = 'flower'; await go('yard', 210); await say('ri', 'Forty. Good. They’ve sent something else, while you were down there. It’s in a pot.', 'It’s his flower. The General’s, I mean, Kim Jong Il’s. A Kimjongilia. One for each building, and it’s to be open by tomorrow. It’s been given a heater.');
      await ask('ri', 'You’ll come and help me look after it, won’t you? I’ve never kept anything alive on purpose.', ['I’ll love it like a neighbor!', 'I’ll give it all my sunshine!', 'I’ll keep it warmer than any of us!'], 'It’s only a begonia. I didn’t say that. It’s much more than a begonia.');
    }
    if (S.step === 'flower') {
      if (!S.f.flower) { const r = await setPiece('act5/flower-show'); Object.assign(S.f, { flower: 1, petals: r.petals, sentOut: r.sentOut, warmed: r.warmed }); warm(80); }
      S.step = 'smiles'; place5('yard', 700); render(1);
      await say('ri', 'First prize. We’re sharing it with everyone who entered, and everyone entered.', 'There’s a man in Samsu County who grew them for a living. He’s having six months’ rest. The boiler went out.');
      await say('ri', 'Now. That box there is the rehearsal camera. The real one is still coming.', 'Everybody’s been given a smile, and nobody’s got it on properly. Grandma, Comrade Jin and the boy. You’ve got a good eye, Bora. Put them right.'); return note('Match each smile to the chart. Grandma, Comrade Jin and Min-ho are waiting to be happy.');
    }
    return D5.up();
  },
  async tel() {
    if (S.dark || S.step !== 'tel7') return D5.tel(); S.ring = 0; render(1);
    await say('tel', 'Building 14. Is Leader Ri smiling?'); await ask('tel', 'We ask because we can see that they are.', ['Enormously!', 'You can see every tooth!', 'They haven’t stopped since last night!'], 'Hello? We can hear you deciding.');
    await say('tel', 'And who is this? Is this the child who went up the hill?', 'We have all your certificates. We have your family’s class background, back to a great-grandfather. It’s good. It can be corrected.');
    await ask('tel', 'Then you are a reliable child. We would like this week’s form done by you.', ['What an honor!', 'I’ve always wanted a form!', 'I’ll use my best pencil!'], 'It is not really a question. It only goes up at the end.');
    await say('tel', 'Leader Ri usually does it. But Leader Ri is in it.', 'There is a page about a boy. Last night, during the tooth, he said something. We already know what it was.', 'We would like to see whether anybody tells us.'); Snd.fx('click'); await wait(700);
    await say('ri', 'They’ve asked for you.', 'No, don’t explain. I know what they sound like when they’ve decided.', 'Here. It’s a good form. I’ve kept it very neat. You’ll find there’s a word that fits every box, and it’s always the same word.');
    give('form'); Snd.fx('ok'); S.step = 'smile7'; note('You have been given the form! Before you begin, the camera would like to look at you.');
  },
  async gran() {
    if (S.scene === 'yard' || S.step !== 'gran7') return D5.gran();
    await say('gran', 'They’ve given me a sheet for my remark. “In your own words,” it says. So I wrote some.');
    const r = await strikeTask('gran', 'My husband hung our lantern in this window every year, and when the wind took it he laughed, and I would give anything to hear that again.',
      { husband: '“Husband” makes people look round for him. Strike him out.', he: 'There’s a “he” in it. Who is “he”? Best not.', wind: 'There’s wind in it. Foundation Day doesn’t have wind.', took: '“Took” is an unhappy word. Nothing is taken. Things are given, quickly.', would: '“Would” sounds as if you don’t already have it.', give: 'She has given enough! It sounds as if there might be more.', anything: '“Anything” is a lot to promise on camera.', again: '“Again” suggests that it stopped.', when: '“When” makes people wonder when.' }, 5, 'It’s still entirely her own words. There are just fewer of them.');
    S.rem.gran = r; await say('gran', `“${r}”`, 'Well. I don’t suppose he’d mind. He never finished his sentences either.');
    await ask('gran', 'Does it sound like me?', ['It sounds exactly like you!', 'It sounds like everyone!', 'It’s the most like you you’ve ever been!'], '(to the loudspeaker) She’s moved. So am I. We’re both moved.'); warm(20); S.step = 'out7'; note('Remark prepared! Comrade Jin and Min-ho have theirs downstairs in the workroom.');
  },
  async min() {
    if (S.step !== 'min7' || S.dark) return D5.min();
    await say('min', S.f.leaned ? 'You leaned over. I saw. You did your card and his.' : 'They put a sticker on his tooth. It’ll still be there. It’s last year’s, so it’ll always be there.', S.f.leaned ? 'Do you think he got into trouble, the one who was tired? It was last year. He’s probably had it by now.' : 'I only said it because he was. You could tell from how he held it.');
    await say('min', 'I’ve done my remark. I’ve only got one. It’s true, though. I checked.');
    const r = await strikeTask('min', 'I don’t want to.', { "don't": 'There’s one word in there that’s spoiling it for the others.' }, 3, 'It only needed one little cut. It’s the happiest remark in the building.');
    S.rem.min = r; S.f.remMin = 1; await say('min', `“${r}”`, 'Is that still me saying it?');
    await ask('min', 'It’s got my name on the top. And it’s all my words. So is it me?', ['It’s every bit you!', 'It’s you, but tidier!', 'It’s what you meant to mean!'], '(to the loudspeaker, from Jin) They’re admiring the penmanship.');
    await say('min', 'Leader Ri did one too. I saw it on the table upstairs. It was all crossed out. Every word. There was just the full stop.'); S.step = 'up7'; note('Everyone is ready to be spontaneous! Go up and meet the camera.');
  },
  ohs() { return say('oh', S.day === 7 ? 'Good morning! We have always loved this camera.' : S.step === 'smiles' || S.step === 'seats' ? 'We’re just airing them. We’ll go wherever we’ve always been.' : 'Good morning! We have always sat on these stands. They were put up yesterday.'); },
  async page() { if (S.f.dMin && S.f.dRi) return D.form(); note(ITEMS.form[1]()); },
  async minDark() { await D5.minDark(); book5(); }, async riDark() { await D5.riDark(); book5(); },
  pump() { note(S.dark ? 'The handle is cold. It’s always been cold.' : 'The pump is in the picture, so it has been painted. It has never looked so much like water.'); },
  sights() { note(S.dark ? 'The Ryugyong Hotel, all hundred and five floors of it, with flowers running up one side. The light’s falling on the washing lines over here.' : 'The Juche Tower, and the Ryugyong Hotel. The hotel is resting. It’s got a big night.'); },
  tree() { note(S.dark ? 'One persimmon. You can’t see who it belongs to.' : 'The persimmon will be in the picture. It has been told which side is its best.'); },
  poster() { note(S.dark ? 'You can’t see the fist. You can just see the thumb.' : '“Crush imperialism!” The fist has been here all week, and hasn’t been offered a seat.'); }
});
const book5 = () => { if (S.f.dMin && S.f.dRi && !S.f.book) { S.f.book = 1; note('The form is on your seat, where you left it. There’s one page to go.'); } };
const camTalk = D.cam; D.cam = async () => { if (S.dark || S.step !== 'dress') return camTalk(); S.bx = share(1360, 'yard'); return camTalk(); };
goal = (old => () => S.dark && S.f.dMin && S.f.dRi ? ['page'] : S.dark || S.step !== 'flower' ? old() : ['ri'])(goal);
const riTalk = D.ri; D.ri = async () => S.step === 'flower' && S.scene === 'yard' ? D.up() : riTalk();
end = (old => () => { old(); const p = [...document.querySelectorAll('#end dl')].at(-1); if (!p || S.f.together == null) return; p.insertAdjacentHTML('beforeend', `<div><dt>Cards turned</dt><dd>${S.f.together} of ${S.f.turns}, as one</dd></div><div><dt>The flower</dt><dd>First, with everyone</dd></div>`); })(end);
