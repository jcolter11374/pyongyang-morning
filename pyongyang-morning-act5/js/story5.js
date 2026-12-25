// What people say and do. The engine that runs it is in game5.js.
const NAMES = { gran: ['Grandma Sun-hee', '선희 할머니'], ri: ['Leader Ri', '리 인민반장'], min: ['Min-ho', '민호'], jin: ['Comrade Jin', '진 동무'], oh: ['Mr. Oh', '오 씨'], mrs: ['Mrs. Oh', '오 씨네'], nabi: ['Nabi', '나비'], spk: ['The loudspeaker', '방송'], cam: ['The camera', '사진기'], tel: ['The telephone', '전화'], bora: ['Bora', '보라'] };
const ITEMS = {
  gift: ['Gift box', () => S.f.hid ? 'An empty box. It has never been emptier.' : 'The gift box. The quilt was received with gratitude, by the box.'],
  cert: ['Certificate (quilt)', () => '"With gratitude for the quilt, which is keeping a Special Guest warm." They have a room for the certificates too.'],
  umb: ['Your umbrella', () => S.dark ? 'It\'s Uncle Pak\'s umbrella. The kite is inside it.' : S.f.hid ? 'Your umbrella. It is a little fatter than most umbrellas, from happiness.' : 'Your umbrella. It has always been yours.'],
  bun: ['Half a bun', () => S.dark ? 'It\'s still a bit warm. Jin had it inside the apron.' : 'Half of a bun that was miscounted.'],
  form: ['The form', () => { if (!S.dark) return 'The form! It is a pleasure to fill in, and compulsory.'; if (S.f.dMin && S.f.dRi) { hit('form'); return ''; } return S.f.dMin ? 'You want to know what happens to it first. Leader Ri would know.' : 'There\'s one page left, and he\'s sitting right there.'; }],
  slip: ['A pencil', () => 'A pencil. It has a rubber on the end, which is there for decoration.']
};
const PEEL = { flame: 'It is a picture of a flame. It has never gone out.', grin: 'Please leave that. Leader Ri is using it.', boy: 'That is a boy, and he is smiling. What more could you want from a boy?', girl: 'That is Bora. She is right there. Please stop looking for her.' };

const JOYS = [
  [['gran1'], 'Say good morning to Grandma'], [['gift', 'hide'], 'Get the gift box ready to go back'], [['out', 'ri1'], 'Return the box to Leader Ri'],
  [['down', 'lantern'], 'Make a lantern'], [['count'], 'Make forty lanterns'], [['up', 'smiles'], 'Hand out everybody\'s smiles'], [['seats'], 'Seat people by cheerfulness'], [['dress'], 'Rehearse being surprised'], [['eve'], 'Go home and be pleased'] ];
const JOYS7 = [ [['gran7'], 'Help Grandma be spontaneous'], [['out7', 'down7', 'jin7'], 'Help Comrade Jin be spontaneous'], [['min7'], 'Help Min-ho be spontaneous'], [['up7', 'ri7'], 'Meet the camera'], [['tel7'], 'Answer the telephone'], [['smile7'], 'Smile for the camera'], [['late'], 'Fill in the form'], [['stairs'], 'Carry your lantern to the roof'] ];

// ---- scripted scenes ----
const X = {
  async open() {
    await say('spk', 'Good morning, happy residents of Building 14! Today\'s weather is sunny.', 'Tomorrow night is Lantern Night, our oldest tradition. A camera is coming to film us exactly as we always are.', 'So today, everyone will practice it.');
    note('What a treat! Say good morning to Grandma. She has been up since the announcement.'); S.step = 'gran1';
  },
  async evening() {
    await curtain('That evening'); Object.assign(S, { time: 'eve', scene: 'apt', bx: 430, seated: 0, sitting: 0, step: 'eve', riIn: 0 }); render(1);
    note('A quiet evening at home! It will be loud shortly.');
    await say('gran', 'Three times I gasped. I\'ve pulled something.', 'Sit. There\'s soup. It\'s mostly the bowl, but the bowl\'s warm.');
    await ask('gran', 'Did you enjoy being surprised?', ['I can\'t wait to be surprised again!', 'It was just as I remembered it!', 'I was surprised every time!'], '(to the loudspeaker) She\'s speechless. It\'s going round.');
    Snd.fx('knock'); await wait(900); S.riIn = 1; S.bx = 400; render(1);
    await say('ri', 'It\'s only me. It\'s only a social call.', 'I haven\'t brought the form.');
    await say('gran', 'You always bring the form.');
    await say('ri', '…No. Not tonight. Is it nearly eight?');
    await say('spk', 'It is eight o\'clock, happy residents! Please enjoy forty minutes of accordion.');
    note('The accordion is very loud, so that nobody has to miss it by talking.'); Snd.lev('statG', .01, 1);
    await say('ri', 'There. It can\'t hear anything over itself. We\'ve got until twenty to nine.', 'They telephoned again. They asked if Building 14 is cheerful. I said extremely.', 'They asked how I knew.');
    await say('ri', 'Twenty-six years, and nobody has ever asked me how I knew.');
    await ask('ri', 'There\'s a new form. I\'ve seen the corner of it. It has my name on the top, where the other names go.', ['Perhaps it\'s a prize!', 'You\'re the most cheerful leader we have!', 'I\'m sure it\'s a lovely form!'], 'You don\'t have to say anything. I wouldn\'t, either.');
    await say('ri', 'Yes. That\'s what I\'d have said. Word for word.', 'I have to wear Number One tomorrow. "Setting an Example." I\'ve been at the mirror since five and I can\'t… would you look at it for me, Bora? You\'re good at them.');
    note(''); await riSmile(); S.f.grin = 1; S.riFixed = 1; render(1);
    note('Leader Ri is feeling much better! You can tell from the outside.');
    await say('ri', 'Mm. Thank you, Bora. That\'s. Very firm.', 'I\'ll see you tomorrow. Smiling.');
    S.riIn = 0; render(1); Snd.fx('creak'); await wait(900);
    await say('gran', 'Twenty-six years I\'ve been frightened of that knock.', 'I never once thought about who\'d be frightened on the other side of it.', '…Eat your bowl.');
    Snd.lev('statG', 0); warm(60); return scene('open7');
  },
  async open7() {
    await curtain('The next sunny morning'); Object.assign(S, { day: 7, time: 'day', scene: 'apt', bx: 330, step: 'gran7', riIn: 0 }); oldJoys = []; render(1); give('slip');
    await say('spk', 'Good morning, happy residents of Building 14! Tonight is Lantern Night. It has already been a great success.', 'The camera may wish to ask you something. You will find your spontaneous remark under your door. Please prepare it.');
    note('Everyone has a remark! Grandma\'s is in her own words, for now.');
  },
  async late() {
    await curtain('Half past seven, in your assigned seats'); Object.assign(S, { time: 'late', scene: 'yard', seated: 1, sitting: 1, step: 'late', ring: 0 }); give('form'); render(1);
    await say('spk', 'Good evening, happy residents! This is the last rehearsal before the real thing, which will be the same.', 'Please hold your lanterns, wear your smiles, and sit exactly like yourselves until ten o\'clock.');
    note('The camera is watching the whole building. The whole building is watching the camera.');
    await say('min', 'You\'ve got the book.', 'I can see my name on the last page. It\'s upside down from here.');
    await say('ri', 'Begin with page one, Bora. Nice clear letters. It\'s only words in boxes.');
    note(''); await formLight(S.form); $('#panel').innerHTML = ''; await wait(3400);
    // the lights go
    S.dark = true; S.stars = 0; S.seated = 1; S.sitting = 0; S.bx = 760; Snd.fx('click'); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(0, Snd.ctx.currentTime, .03); Snd.lev('windG', .13, 3); closeOv(); note(''); render(1); $('#panel').innerHTML = '';
    await wait(4200);
    await say('oh', 'Is it… are we still doing it?');
    await say('jin', 'The red light\'s gone out.');
    await say('ri', 'Nobody move.');
    await wait(1500);
    await say('ri', 'No. I don\'t know why I said that. Move if you want to.');
    await say('gran', 'Look up there. They\'ve still got theirs.');
    const a = await ask('gran', 'Eight o\'clock. Every lamp in that house, and not one down here.', ['There\'s nobody in it, Grandma. I looked.', 'I turned ours off once. I pulled the switch, up there. I didn\'t know what it was.', '(Don\'t say anything.)']);
    await say('gran', ...[['No.', 'I think I\'ve known that for a long time. It\'s different, hearing it.'], ['How would you have known? They\'d have given you a certificate for it.', 'You know now. That\'s all anybody can do with it.'], ['You\'ve gone quiet.', 'That\'s all right. It\'s allowed, just now.']][a]);
    S.f.house = a; S.stars = 1; S.step = 'dark'; note('');
  },
  async light() {
    await formDark(S.form); render(1); $('#panel').innerHTML = ''; await wait(2500);
    S.dark = false; S.step = 'light'; S.sitting = 1; S.land = 'grin'; Snd.fx('spk'); Snd.lev('windG', 0); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, .1); render(1); warm(90);
    note('Nothing happened just now, for thirty-one minutes. You all did it perfectly!');
    await say('spk', 'emely cheerful! Thank you, happy residents. That was the best sitting still we have ever had.');
    await say('ri', 'The form, please, Bora.'); lose('form');
    const other = ['gran', 'jin', 'ohs', 'ri'].filter(k => S.form[k] !== 'cheerful');
    if (other.length) await say('ri', other.length === 1 ? 'I can\'t quite read your writing on one of these. I\'ll put "Very".' : 'I can\'t quite read your writing on some of these. I\'ll put "Very".', ...(S.form.ri === 'true' ? ['And this one, about me.', '…I\'ll put "Very" there too. Thank you.'] : []));
    note(''); await wait(700);
    await ({
      told: async () => { await say('ri', 'And page five.', '…', 'It\'s very neat.', 'I can\'t lose a page with something on it, Bora. I could have lost an empty one.'); await say('spk', 'A certificate has been awarded in Building 14! It is for handwriting.'); note('You earned a certificate for handwriting! It has been put with the other one.'); },
      cheerful: async () => { await say('ri', 'And page five. "He is cheerful."', '…Yes. They\'ll like that. They\'ll like that very much.', 'They always want to see more of it.'); await say('spk', 'We have just heard of an exceptionally cheerful boy in Building 14! He has been Chosen.'); note('Min-ho has been Chosen! It is an honor, and there is a sash.'); },
      blank: async () => { await say('ri', 'And page five.', '…There\'s nothing on it.'); await ask('ri', 'You know there\'s nothing on it.', ['Yes.', 'Yes, Leader Ri.', 'I ran out of time.']); await say('ri', 'An empty box has to be somebody\'s fault. That\'s how the form works.', 'I must have lost what was written there. I\'m always losing things. I\'ll tell them so.'); note('An administrative matter is being enjoyed by Leader Ri!'); },
      mine: async () => { await say('ri', 'And page five.', '…', 'Bora. This says "I".'); await ask('ri', 'You\'ve made a slip of the pencil. Haven\'t you.', ['No, Leader Ri.', 'It\'s what I meant to write.', 'It\'s quite clear.']); await say('ri', 'Yes. It is. It\'s the clearest one I\'ve ever been given.', 'I\'ll see where they put you. I\'ll ask for somewhere with a view.'); note('Bora has a new seat! It is a very special one, and hard to find.'); }
    })[S.form.min]();
    await wait(1800); return scene('coda');
  },
  async coda() {
    const o = S.form.min; await curtain('A quarter to ten'); Object.assign(S, { time: 'late', scene: 'yard', dark: false, seated: 1, sitting: 0, step: 'stairs', bx: 262 }); warm(100);
    if (o === 'told') { S.f.minGone = 1; S.skip = ['min', 'bora']; S.land = 'boy'; give('cert2'); } else if (o === 'cheerful') { S.f.chosen = 1; } else if (o === 'blank') { S.f.noRi = 1; S.armband = 1; Who.plain = 1; } else { S.f.boraGone = 1; S.land = 'girl'; }
    render(1); Snd.fx('ok');
    await say('spk', 'Happy residents! It is time for Lantern Night. Please go up to the roof, one row at a time, in whatever order you have been given.');
    note({ told: 'Everybody is here who should be!', cheerful: 'The Chosen boy will go first. He is so happy that he has been asked not to stop.', blank: 'A new Leader Ri will be along at ten. They have kept the name, to save on stationery.', mine: 'Please look at the lovely seating! Every seat is full, including the one you aren\'t in.' }[o]);
  }
};
ITEMS.cert2 = ['Certificate (handwriting)', () => '"With gratitude for your handwriting, which was enjoyed by everyone who needed to read it."'];

const talkLoop = async (who, first, again, left, bye) => { // several real questions, in any order
  const n = left.length; while (left.length) { const o = left.map(l => l[0]).concat(left.length < n ? [bye] : []), i = await ask(who, left.length === n ? first : again, o); if (i >= left.length) break; const [, lines, fn] = left.splice(i, 1)[0]; for (const l of lines) typeof l === 'string' ? await say(who, l) : await say(l[0], ...l.slice(1)); if (fn) fn(); } };
const star = k => { if (!S.f[k]) { S.f[k] = 1; S.stars = (S.stars || 0) + 1; } };

// ---- things you can click, by scene and moment ----
const D = {
  // ---- apartment ----
  async gran() {
    if (S.scene === 'yard') return D.granYard();
    const s = S.step;
    if (s === 'gran1') {
      await say('gran', 'There she is. You were late down off that hill last night.');
      await ask('gran', 'Did they like the quilt?', ['They put it straight into a room!', 'It will never be used up!', 'I got a certificate!'], '(to the loudspeaker) She\'s still full of wonder. It takes a while to go down.');
      await say('gran', 'I was eleven weeks on that quilt. I\'m glad it\'s got a room.', 'Leader Ri wants the gift box back this morning, for the next gift.');
      await ask('gran', 'It is empty, isn\'t it?', ['It\'s empty!', 'It\'s very nearly empty!', 'It\'s full of gratitude!'], 'Bora. I moved it to sweep. It rattled.');
      await say('gran', 'Mm. Then see if you can\'t make it a bit emptier.'); S.step = 'gift'; return note('Grandma is being so helpful about the box! There is nothing in it.');
    }
    if (s === 'gift') return say('gran', 'The box is there on the floor. I haven\'t looked in it. I haven\'t looked in it twice.');
    if (s === 'hide') return say('gran', 'Somewhere nobody asks about. We haven\'t got many of those left.');
    if (s === 'out') return say('gran', 'Go on down. And keep your corners up. There\'s a chart, now.');
    if (s === 'gran7') {
      await say('gran', 'They\'ve given me a sheet for my remark. "In your own words," it says. So I wrote some.');
      const r = await strikeTask('gran', 'My husband hung our lantern in this window every year, and when the wind took it he laughed, and I would give anything to hear that again.',
        { husband: '"Husband" makes people look round for him. Strike him out.', he: 'There is a "he" in it. Who is "he"? Best not.', wind: 'There is wind in it. Lantern Night does not have wind.', took: '"Took" is an unhappy word. Nothing is taken. Things are given, quickly.', would: '"Would" sounds as if you don\'t already have it.', give: 'She has given enough! It sounds as if there might be more.', anything: '"Anything" is a lot to promise on camera.', again: '"Again" suggests that it stopped.', when: '"When" makes people wonder when.' }, 5, 'Approved! It is still entirely her own words. There are just fewer of them.');
      S.rem = S.rem || {}; S.rem.gran = r; await say('gran', `"${r}"`, 'Well. I don\'t suppose he\'d mind. He never finished his sentences either.');
      await ask('gran', 'Does it sound like me?', ['It sounds exactly like you!', 'It sounds like everyone!', 'It\'s the most like you you\'ve ever been!'], '(to the loudspeaker) She\'s moved. So am I. We\'re both moved.');
      warm(20); S.step = 'out7'; return note('Remark prepared! Comrade Jin and Min-ho have theirs downstairs in the workroom.');
    }
    if (s === 'out7') return say('gran', 'Go and see to the others. I\'ll sit here and be spontaneous.');
  },
  gift() {
    if (S.step !== 'gift') return note(S.f.kiteOut ? 'The box is empty! At last it is the same as what they said about it.' : 'The gift box. It is going back this morning.');
    S.f.kiteOut = 1; S.step = 'hide'; Snd.fx('peel'); note('The box is empty, apart from Min-ho\'s kite. It is not here, and it must go somewhere else.');
  },
  kite() { note('You do not have a kite. Put it somewhere good.'); },
  jar() { note(S.step === 'hide' ? 'The barley jar is looked into every day, to make sure it is still empty. Not there.' : 'The barley jar. It is full of room.'); },
  portraits() { note(S.step === 'hide' ? 'Behind the portraits! But they would feel it. Not there.' : S.time === 'eve' ? 'They glow a little in the evenings. It is the varnish, and the greatness.' : 'The portraits have seen the rehearsal schedule. They wrote it.'); },
  stove() { note(S.step === 'hide' ? 'Nobody would look in the stove. But one day it might be lit! One day.' : 'The stove. It has been warm in the past, and is proud of it.'); },
  calendar() { note('It is still the current year. Lantern Night is marked with a red circle, and so is every other day.'); },
  thermo() { note(`It says ${S.time === 'eve' ? 6 : 9}. Lanterns are expected to help.`); },
  speaker() { note(S.time === 'eve' ? 'It is playing the accordion as loudly as anyone could wish.' : 'The loudspeaker. It has been practicing too. It gasped twice in the night.'); },
  window() { note(S.time === 'eve' ? 'Eight o\'clock. The lamps have come on in the house on the hill, all at once, as if somebody had pulled a switch. You know which switch.' : S.day === 7 ? 'The city is getting ready. Every window has a picture of a lantern in it.' : 'The house on the hill. You were there yesterday. It has four hundred lamps and nobody to read by them.'); },
  table() { note(S.time === 'eve' ? 'Two bowls. The soup is modest about itself.' : 'Breakfast was delicious. It was announced.'); },
  chart() { note('The Chart of Approved Smiles. 1: Setting an Example. 2: Modest Delight. 3: Gratitude for Weather. 4: Bread. There used to be six, but somebody meant one.'); },
  async umb() {
    if (S.step !== 'hide') return note('Your umbrella. Nobody has ever asked to look inside an umbrella on a sunny day.');
    S.f.kiteOut = 0; S.f.hid = 1; give('umb'); Snd.fx('ok'); render(1); note('The kite folds up along its sticks and slides into your umbrella. What a well-made umbrella!'); await wait(1700);
    await say('gran', 'That\'s a fat umbrella.', 'It must be expecting a lot of sunshine.', 'Take the box down to Leader Ri, then. And Bora. That boy will ask you about it. Don\'t answer him indoors.'); S.step = 'out';
  },
  async door() {
    const s = S.step;
    if (s === 'gran1' || s === 'gran7') return note('Grandma first! Then the world.');
    if (s === 'gift' || s === 'hide') return note(s === 'gift' ? 'Don\'t forget the gift box!' : 'You can\'t go out while there isn\'t a kite on the floor.');
    if (s === 'out') { S.step = 'ri1'; give('gift'); await go('yard', 170); return note('The courtyard! There are new stands, so that everybody can sit where they are put.'); }
    if (s === 'out7') { S.step = 'down7'; await go('yard', 170); return note('The camera came in the night! Nobody came with it. Its red light is on.'); }
  },
  // ---- courtyard ----
  async ri() {
    const s = S.step, f = S.f;
    if (S.scene === 'apt') return;
    if (S.dark) return D.riDark();
    if (s === 'ri1') {
      await say('ri', 'Bora! Home from the hill. And there\'s the box. Empty?'); 
      await ask('ri', 'Of course it\'s empty. Why did I ask? I don\'t know why I asked.', ['It\'s completely empty!', 'You can shake it!', 'There was never anything in it!'], 'You\'d say, wouldn\'t you? If it weren\'t?');
      lose('gift'); await say('ri', 'Good. Now. Forty lanterns, four smiles, two rows and one camera. That\'s Lantern Night. I have it written down in case it\'s taken away.');
      S.ring = 1; render(1); Snd.fx('tel'); await wait(1500);
      await say('ri', 'That\'s for me.', '(into the telephone) Building 14. Yes. Yes. Extremely.', '(into the telephone) …No. No, I hadn\'t noticed. Yes, I\'ll look out for it.');
      S.ring = 0; render(1); await say('ri', 'It was nothing. They were only ringing to hear how I\'d answer.', 'Go down to the workroom, Bora. The steps are there, by the door. Comrade Jin\'s been lent to us from the bakery, to help with the paper.');
      S.step = 'down'; return note('Leader Ri is fine! Lanterns are being made in the workroom.');
    }
    if (s === 'seats') {
      await say('ri', 'Everybody has a face. Good. Now they need somewhere to put it.', 'I\'ve had the seating plan since Monday. I keep doing it, and it keeps coming out as one of us too many. Would you try?');
      await seatTask(); f.seated = 1; warm(30); render(1);
      await say('ri', 'And there was a seat left over the whole time. The one with the flowers.', '…I\'d been counting it. Out of habit.'); await say('ri', 'Places, everybody! Bora, when you\'re ready, stand by the camera and we\'ll begin.');
      S.step = 'dress'; S.seated = 1; return note('Everyone is seated in order of how happy they are. You can tell by the seats.');
    }
    if (s === 'ri7') {
      await say('ri', 'It hasn\'t blinked, Bora. It\'s been here since five and it hasn\'t blinked.', 'I\'ve said good morning to it. Several times. In case it was testing whether I would.');
      await ask('ri', 'Do I look all right?', ['You\'ve never looked more like yourself!', 'It hasn\'t moved at all!', 'You\'re setting an example!'], '(It\'s hard to tell what Leader Ri is thinking. That is what it\'s for.)');
      S.ring = 1; render(1); Snd.fx('tel'); await wait(1200);
      await say('ri', 'That\'ll be for me.', '…', 'Would you get it? My hands are being an example.'); S.step = 'tel7'; return note('The telephone is ringing! It must have good news to be so loud.');
    }
    if (s === 'tel7') return say('ri', 'It\'s still ringing. They like to be answered by the fifth one.');
    if (s === 'stairs') return f.noRi ? say('ri', 'I don\'t know where to put my hands. I\'ve had a clipboard since I was thirty.', 'It\'s all right, Bora. I\'ve been sitting here for nearly an hour, and nobody has been afraid of me. It\'s quite…', 'Go on up. Keep warm. I\'m allowed to say warm, now.')
      : say('ri', ...{ told: ['Both rows present. All… both rows present.', 'Don\'t look at the seat. Everybody looks at the seat. Look at me.'], cheerful: ['They rang to say how pleased they are with him. They rang twice.'], mine: ['You\'re to stand behind the camera tonight. You\'ll hold the cable.', 'It\'s the one place it can\'t see. I asked for it specially.'] }[S.form.min]);
    return say('ri', { down: 'The workroom\'s down those steps. Mind the last one. It\'s cheerful, but it isn\'t there.', up: 'Smiles next.', smiles: 'One smile each. Match the chart, and don\'t let anybody keep the change.', dress: 'Stand by the camera, Bora. It\'s only a box. Please behave exactly as if it weren\'t.', down7: 'Good morning, Bora. Good morning, camera.' }[s] || 'Good. Yes. Good.');
  },
  async tel() {
    if (S.dark) return note('There\'s no sound in it at all.');
    if (S.step !== 'tel7') return note('The telephone. It only goes one way, and it\'s this way.');
    S.ring = 0; render(1); await say('tel', 'Building 14. Is Leader Ri smiling?');
    await ask('tel', 'We ask because we can see that they are.', ['Enormously!', 'You can see every tooth!', 'They haven\'t stopped since last night!'], 'Hello? We can hear you deciding.');
    await say('tel', 'And who is this? Is this the child who went up the hill?', 'We have your certificate here. We have a copy of all your certificates.');
    await ask('tel', 'Then you are a reliable child. We would like this week\'s form done by you.', ['What an honor!', 'I\'ve always wanted a form!', 'I\'ll use my best pencil!'], 'It is not really a question. It only goes up at the end.');
    await say('tel', 'Leader Ri usually does it. But Leader Ri is in it.', 'There is a page about a boy. We already know that he said something. We would like to see whether anybody tells us.');
    Snd.fx('click'); await wait(700); S.bx = 690; $('#bora').style.transform = `translate(690px,${SC.yard.y}px)`; await wait(500);
    await say('ri', 'They\'ve asked for you.', 'No, don\'t explain. I know what they sound like when they\'ve decided.', 'Here. It\'s a good form. I\'ve kept it very neat. You\'ll find there\'s a word that fits every box, and it\'s always the same word.');
    give('form'); Snd.fx('ok'); S.step = 'smile7'; note('You have been given the form! Before you begin, the camera would like to look at you.');
  },
  async cam() {
    const s = S.step;
    if (S.dark) return note('The red light is off. It\'s just a thing on legs.');
    if (S.day === 6) {
      if (s === 'dress') { S.seated = 1; S.sitting = 1; render(1); await say('ri', 'This is a rehearsal for tomorrow\'s rehearsal. Lanterns ready. Remember, none of us knows what is about to happen.'); await dressTask(); warm(60); render(1); await say('ri', 'That was… yes. Go home, everybody. Go home the way you\'d go home.'); note('Rehearsal complete! Joy level: Consistent.'); await wait(1600); return scene('evening'); }
      return note('The rehearsal camera. It is a box, with a picture of looking on the front.');
    }
    if (s === 'smile7') { await say('ri', 'It\'s turning round. Number Two, Bora. Modest Delight.'); await holdSmile(); warm(40); note('The camera has seen you! It has no further questions.'); await say('ri', 'It liked that. I think it liked that.', 'Seven thirty, in your seat. Bring the form. You can fill it in while we sit still.'); return scene('late'); }
    if (s === 'stairs') return note(S.form.min === 'mine' ? 'This is where you\'ll be standing. It has a very good view of everyone it can see.' : 'The camera is coming up to the roof too. It takes the stairs by itself, and nobody discusses it.');
    note(['The camera is looking at you. Go about your day!', 'It is still looking. It thinks you are doing very well at walking past.'][S.peel % 2]);
  },
  async granYard() {
    const s = S.step, f = S.f;
    if (S.dark) { star('dGran');
      return talkLoop('gran', 'I\'ve got the flowers next to me. They\'re paper. I\'ve been sitting here all evening next to his seat, not looking at it.', 'What else, love?', [
        ['Do you miss him?', ['Every morning. I go to shout down to him about the weather.', 'He\'d have hated this. Three hours sitting up straight. He\'d have said something by now, and we\'d all have had to not hear it.']],
        ['I still have his umbrella.', ['I know. He only ever lent it to people he liked.', 'He told me once he\'d been waiting for you to be tall enough.']],
        ['They gave me a form about everyone.', ['I know. What did you put for me?', 'Cheerful. Hm. Well, I\'m seventy-four, I\'ve been cheerful. Rub it out if you want the space.', 'I can\'t tell you what to put for the boy. I\'ve been asked things like that. I didn\'t always do it right.', 'I\'ll think the same of you in the morning. That\'s the only thing I can promise, so I\'m promising it.']]], '(Hold her hand for a minute.)');
    }
    if (s === 'smiles') { if (f.smGran) return say('gran', '(through her teeth) Go away, Bora. I\'m grateful for the weather.');
      await say('gran', 'Number Three. "Gratitude for Weather." What did I do to get Number Three?'); await smileTask('gran', 3, 'Gratitude for Weather', { c: 7, k: 6, e: 2 }, 'Match the approved smile. The eyes are not on the chart.', 'Grandma is grateful for weather! It is the same smile she had at her wedding, except for the smile.');
      f.smGran = 1; await say('gran', 'I had a smile of my own once. I don\'t know which number it was.'); return D.smiled(); }
    if (s === 'stairs') return say('gran', ...{ told: ['Give me your arm on the stairs.', '…', 'I said I\'d think the same of you. I do. Give me your arm.'], cheerful: ['Poor lamb. Look at that sash.', 'He\'s here, though. He\'s here. Give me your arm on the stairs.'], blank: ['Leader Ri gave me a hand up onto the step just now. Didn\'t write it down or anything.', 'Give me your arm on the stairs.'], mine: ['There\'s a picture of you on your chair. It isn\'t a bit like you.', 'I\'ll hold on to the real one, thank you. Give me your arm.'] }[S.form.min]);
    return say('gran', 'My end seat. So I can get up and be grateful.');
  },
  async jin() {
    const s = S.step, f = S.f;
    if (S.dark) { star('dJin');
      return talkLoop('jin', 'Forty-one. Forty-two. I\'m counting stars. You don\'t get to see them with everything lit. Don\'t tell anyone, or there\'ll be a quota.', 'Mm?', [
        ['Are you hungry?', ['I\'m a baker. It\'s a kind of hungry where you know the recipe.', 'Here. I made one real one, and miscounted it into my apron. Half\'s yours.'], () => { give('bun'); Snd.fx('pop'); }],
        ['What did you put on your sheet, before I struck it out?', ['You know what I put. You read it.', 'It was good to write it down. I looked at it for a whole minute before you came.']]], '(Leave Jin to the stars.)').then(async () => { if (!f.buns) { f.buns = 1; const a = await ask('jin', 'Those buns, on the hill. You were up there. Tell me straight.', ['Nobody ate them. There\'s nobody there.', 'They\'d gone hard.', 'They looked beautiful.']); await say('jin', ...[['Twenty-two years.', '…They were good buns.'], ['They would. You have to eat them the same day.', 'Twenty-two years. The same day.'], ['Ha. That\'s kind.', 'You\'re a terrible liar, Bora. Try to stay one.']][a]); } });
    }
    if (S.scene === 'yard') {
      if (s === 'smiles') { if (f.smJin) return say('jin', '(without moving) Is it still on? I can\'t feel it.');
        await say('jin', 'Number Four. "Bread." I\'ve been a baker all my life, and I\'ve never seen bread do that.'); await smileTask('jin', 4, 'Bread', { c: 9, k: 4, e: 1 }, 'Number Four shows the teeth, as a guarantee.', 'Comrade Jin is smiling like bread! Eleven teeth, as counted by Comrade Jin.'); f.smJin = 1; await say('jin', 'One, two… eleven. There\'s twelve really. I\'m keeping one back.'); return D.smiled(); }
      if (s === 'stairs') return say('jin', ...{ told: ['I made eight for the roof.', 'One, two, three, four, five, six… seven.', 'Eight. I\'m going to go on saying eight.'], cheerful: ['Front row, that boy. They\'ve told him not to eat, in case he chews.', 'I\'ve miscounted one into his sash.'], blank: ['Leader Ri\'s had half a bun. Said thank you. I had to sit down.'], mine: ['They said seven buns, not eight. I said, who\'s not having one? They said nobody\'s not having one.', 'So that\'s eight. Yours is in your left pocket.'] }[S.form.min]);
      return say('jin', 'Front row. I\'ve got a bun to hold. It\'s wood. I checked, in case.');
    }
    if (s === 'lantern') {
      await say('jin', 'One, two, three Boras. No, one. Good. Come and wash your hands. No, there\'s no water. Come and shake your hands.', 'It\'s only pastry, this. Fold it, seal it, don\'t open the oven. I\'ll watch you do the first.');
      await lanternTask(); f.first = 1; warm(20); render(1);
      await say('min', 'That\'s a sticker.');
      await say('jin', 'It\'s a flame.');
      await say('min', 'I licked it. It\'s a sticker.');
      await say('spk', 'The workroom has made one lantern! The quota is twelve. There is no hurry. Please hurry.');
      await say('jin', 'You heard. Bora folds, the boy glues, I\'ll do the fire. Keep it moving, and nobody count out loud except me.'); await lineTask(); f.made = 1; warm(40); render(1);
      await say('jin', 'Twenty-four. And forty wanted.', 'Now, there\'s a window up there. The counter sits outside it, and counts whatever goes past. Not whatever there is. Whatever goes past.');
      await ask('min', 'So if one went past twice…', ['Then it would be two lovely lanterns!', 'Then there would be more to go round!', 'What a happy idea to have by accident!'], '(to the loudspeaker) He\'s only doing sums.');
      await say('jin', 'I didn\'t hear that. I was busy telling you to do it.'); S.step = 'count'; return note('Forty lanterns are wanted, and there are 24. Go to the counting window, and let them all be seen!');
    }
    if (s === 'jin7') {
      await say('jin', 'I\'ve done my remark. One sheet, one sentence. I baked it a bit long.');
      const r = await strikeTask('jin', 'There has been no flour since the buns went up the hill, so this loaf is painted wood, and I am sorry.', { no: 'There is a "no" in it. It is a small word, but it gets into everything.', painted: '"Painted" is a detail. Nobody needs the details of a loaf.', wood: 'Let\'s not say what the loaf is made of. It is made of pride.', sorry: 'Sorry? What for? If there is something to be sorry for, there is a different form.' }, 5, 'Approved! It is short, but so is bread, sometimes.');
      S.rem = S.rem || {}; S.rem.jin = r; f.remJin = 1; render(1); await say('jin', `"${r}"`, '…That\'s very good. I almost believe in it. I could nearly slice it.', 'Do the boy\'s. He\'s been looking at his for an hour.'); S.step = 'min7'; return note('Two remarks prepared! Min-ho has written his very quickly.');
    }
    return say('jin', { count: 'Window\'s there. Pick one it hasn\'t seen lately. It has a short memory, and we\'re very fond of it.', up: 'Off you go up. I\'ll be along. I\'ve got a smile to collect.', min7: 'See to the boy. Go gently. It\'s a short one.', up7: 'Go on up. I\'ll bring the loaf. Mind, it\'s heavy.' }[s] || 'Mind the glue. It\'s shy.');
  },
  async min() {
    const s = S.step, f = S.f;
    if (S.dark) return D.minDark();
    if (S.scene === 'yard') {
      if (s === 'smiles') { if (f.smMin) return say('min', 'Is this what my face is doing? I can\'t check.');
        await say('min', 'I tried it. It doesn\'t go. I think you have to be thinking of something.');
        const j = await ask('min', 'What do you think of?', ['The pigeon that sits on the loudspeaker, and looks surprised.', 'Leader Ri\'s camera. It\'s a box.', '(Cross your eyes at him.)']);
        await say('min', ['It does! Every morning! It looks like it\'s been told off!', 'It says "lens" on it! In pencil!', 'Ha! Do it again. No, don\'t, I\'ll…'][j]); f.real = 1; note('An unlisted smile has been seen in the courtyard. Would its owner please put it back.'); Snd.fx('spk'); await wait(2600);
        await smileTask('min', 2, 'Modest Delight', { c: 5, k: 5, e: 2 }, 'That was not on the chart. Please help Min-ho to stop, and then to smile.', 'Much better. Min-ho\'s smile is now the same as yours, and has no gap in it.'); f.smMin = 1; await say('min', 'The other one was easier.', 'Did you see it? Up there? You know. The…'); await ask('min', 'You know what I mean.', ['I saw nothing at all!', 'I saw some very nice curtains!', 'Ask me later, happily!'], '(The camera is only a box. But Leader Ri is looking.)'); await say('min', 'Okay.', 'When\'s later?'); return D.smiled(); }
      if (s === 'stairs') return say('min', ...{ cheerful: ['(without moving his mouth) They said if I stop, they have to start again.', '(without moving his mouth) What did you put?', '(without moving his mouth) …Oh. Thank you. I think.'], blank: ['Leader Ri told me to keep my scarf on. Like a normal person would.', 'You didn\'t put anything, did you. I can tell. It\'s all quiet.'], mine: ['They\'ve stopped looking at me.', 'Bora. Why have they stopped looking at me?', '…You didn\'t have to do that. I\'m going to come and stand next to you. They can\'t stop me, you\'re not there.'] }[S.form.min] || ['…']);
      return say('min', 'I\'m behind Leader Ri. All I can see is hair.');
    }
    if (s === 'min7') {
      await say('min', 'I\'ve only got one. It\'s true, though. I checked.');
      const r = await strikeTask('min', 'I don\'t want to.', { "don't": 'There is one word in there that is spoiling it for the others.' }, 3, 'Approved! It only needed one little cut. It is the happiest remark in the building.');
      S.rem = S.rem || {}; S.rem.min = r; f.remMin = 1; await say('min', `"${r}"`, 'Is that still me saying it?');
      await ask('min', 'It\'s got my name on the top. And it\'s all my words. So is it me?', ['It\'s every bit you!', 'It\'s you, but tidier!', 'It\'s what you meant to mean!'], '(to the loudspeaker, from Jin) They\'re admiring the penmanship.');
      await say('min', 'Leader Ri did one too. I saw it on the table upstairs. It was all crossed out. Every word. There was just the full stop.'); S.step = 'up7'; return note('Everyone is ready to be spontaneous! Go up and meet the camera.');
    }
    return say('min', { down: '…', lantern: 'I\'m on glue. It isn\'t glue.', count: 'I\'ll run round and bring them back. I\'m fast. I\'ve timed it.', up: 'Twenty-four. I counted them after. It\'s still twenty-four.', jin7: 'Mine\'s finished. It didn\'t take long.', up7: 'Go on. I\'m practicing wanting to.' }[s] || 'My face aches already.');
  },
  async smiled() { const f = S.f; if (f.smGran && f.smJin && f.smMin) { await say('oh', 'We\'ve brought our own! We were up all night with them. We have always had these smiles.'); await say('mrs', 'The baby\'s hasn\'t come in yet. We\'ve explained it to him.'); S.step = 'seats'; warm(30); return note('All smiles have been handed out! Leader Ri has the seating plan.'); } note('One more person is smiling correctly!'); },
  ohs() { if (S.step === 'down7' || S.day === 7) return say('oh', 'Good morning! We have always loved this camera.'); return say('oh', 'Good morning! We have always sat on these stands. They were put up yesterday.'); },
  async oh() {
    if (S.dark) { star('dOhs'); if (S.f.dOhs2) return say('mrs', 'He\'s still asleep. Listen to that. Nothing.'); S.f.dOhs2 = 1;
      await say('mrs', 'Shh. He\'s asleep. It\'s the loudspeaker that wakes him. This is the first time he\'s slept through an evening.'); await say('oh', 'We haven\'t always lived there, you know. In 101.', 'You do know. Everybody knows. It was a Tuesday. We had an hour to pack.', 'There was a cap, on the hook behind the door. We didn\'t know what to do with it. I dust it.');
      const a = await ask('oh', 'What was he like?', ['He mended radios.', 'He always knew when it was going to rain.', 'He was kind to me.']); await say('oh', ['There\'s a screwdriver in the drawer. It\'s worn down to fit somebody\'s hand. I wondered.', 'That\'ll be why there\'s a kettle on the outside sill. We\'d left it there. We didn\'t like to move it.', 'Yes. It feels like that, in there. We both said so.'][a]); return say('mrs', 'We\'ll remember that. Not "always". Just from now on.'); }
    if (S.step === 'stairs') return say('oh', S.f.minGone ? 'We\'ve been told he always… we\'ve been told that seat has always been…' : 'Up we go! We\'ve always loved the roof.', ...(S.f.minGone ? ['I can\'t do that one. I\'m sorry. I can\'t say that one.'] : ['…Bora. The cap\'s still on the hook. I thought you\'d want to know.']));
    return say('oh', 'We\'re side by side! Where we\'ve always been!');
  },
  mrs() { return D.oh(); },
  flowers() { note(S.dark ? 'Paper flowers in a wooden box. Nabi has gone to sleep where he used to sit.' : S.step === 'stairs' ? 'Nabi will stay and look after the reserved seat.' : 'The reserved seat. It is reserved for flowers, and Nabi is one of them.'); },
  nabi() { Snd.fx('nabi'); note(S.day === 7 ? 'Nabi looked straight into the camera, and the camera looked away.' : 'Nabi has not been given a smile. She was measured for one, and somebody bled.'); },
  seat_bora() { note(S.dark ? 'Your seat.' : S.f.boraGone ? 'Somebody very cheerful is in your seat.' : 'Your seat, at the end, beside Min-ho.'); }, bora() { return D.seat_bora(); },
  seat_min() { note(S.f.minGone ? 'The seat is full. Look how full it is.' : 'Min-ho\'s seat.'); },
  armband() { note('A red armband, folded very neatly. Somebody will be along for it at ten.'); },
  banner() { note(S.dark ? 'You can\'t read it.' : '"Let\'s smile naturally." It is the law of nature, and also the other kind.'); },
  hill() { note(S.dark ? 'Four hundred lamps, and nobody home. It\'s enough light to write by, down here.' : S.time === 'day' ? 'The house on the hill. It looked bigger from the inside, and emptier from everywhere.' : 'The house on the hill is lit up beautifully. It is looking forward to seeing us from there.'); },
  async home() {
    if (S.dark) return note('Nobody\'s going in yet.');
    if (S.step === 'stairs') { await say('gran', S.f.boraGone ? 'Come on. All of you that\'s here.' : 'Come on, then. Up we go.'); return finish(); }
    note('There is so much to look forward to out here! Home will still be there. It has been told to be.');
  },
  async cellar() {
    if (S.dark) return note('It\'s black as a boot down there.'); const s = S.step;
    if (s === 'ri1') return note('Give Leader Ri the box first!');
    if (s === 'down') { S.step = 'lantern'; await go('shop', 160); return note('The workroom! It is below ground, where the light keeps better.'); }
    if (s === 'down7') { S.step = 'jin7'; await go('shop', 160); return note('Everybody in the workroom is preparing to be spontaneous.'); }
    note('The workroom is resting. It made forty lanterns, in its way.');
  },
  // ---- the workroom ----
  async up() {
    const s = S.step; if (s === 'lantern' || s === 'count') return note('Lanterns first! The courtyard is only outdoors.'); if (s === 'jin7' || s === 'min7') return note('There are still remarks to prepare!');
    if (s === 'up') { S.step = 'smiles'; await go('yard', 250); await say('ri', 'There you are. This is the rehearsal camera. The real one is still coming. This one\'s a box.', 'Everybody\'s been given a smile, and nobody\'s got it on properly. Grandma, Comrade Jin and the boy. You\'ve got a good eye, Bora. Put them right.'); return note('Match each smile to the chart. Grandma, Comrade Jin and Min-ho are waiting to be happy.'); }
    S.step = 'ri7'; await go('yard', 250); note('The camera is waiting beside Leader Ri. Or the other way round.');
  },
  async hatch() {
    if (S.step !== 'count') return note(S.f.counted ? 'The counter has gone home, very impressed.' : 'The counting window. You can see the counter\'s shoes. They look official.');
    await say('spk', 'The counter is ready, and is looking at the window. Please show us your forty lanterns.'); await countTask(); S.f.counted = 1; warm(40); render(1);
    await say('jin', 'Forty. I make it forty. I\'ve been doing this for twenty-two years, and numbers are like anybody. They like to be asked nicely.'); await say('min', 'But there\'s twenty-four.'); await say('jin', 'There\'s twenty-four, and there\'s forty. You\'ll need both, when you\'re older.'); S.step = 'up'; note('A record harvest of lanterns! Smiles are being handed out in the courtyard.');
  },
  shelf() { note(S.f.counted ? 'Forty lanterns. Please don\'t go up close, where there are fewer.' : S.f.made ? 'Twenty-four lanterns, burning steadily. You can put your hand right on the flame.' : 'A shelf. It is full of anticipation.'); },
  board() { note(S.f.counted ? 'Forty made. The quota is now 41. It got shy when it saw how well you were doing.' : 'The quota board. The chalk is rationed, but numbers are free.'); },
  spk() { note(S.day === 7 ? 'The loudspeaker is humming to itself. It has a remark too.' : 'The loudspeaker reaches even down here, so that nobody feels underground.'); },
  // ---- the dark ----
  async riDark() {
    star('dRi'); await say('ri', 'Sit down, if you like. I can\'t see my own hands. It\'s restful.'); if (!S.f.off) { S.f.off = 1; await say('ri', 'It came off when the lights went. It takes a bit of skin with it.'); }
    return talkLoop('ri', 'You\'ve got the book on your knee. Ask me, if you want to ask me.', 'Go on.', [
      ['Are you frightened?', ['Since Thursday. Before that I was only careful.', 'I thought careful was a different thing. It\'s the same thing, in good shoes.']],
      ['What did you write about Uncle Pak?', ['One word. I was given it, and I wrote it down.', 'I kept thinking there must have been something worse than that on the page, for what came after. There wasn\'t. I\'ve looked. It was enough.', 'It was my handwriting.']],
      ['There\'s a page in here about you.', ['I know. Don\'t tell me what it says.', 'All evening I\'ve been wondering which of these chairs had the pencil. And it\'s you. …I\'m glad, I think. Write what you like. I always did.']],
      ['What happens to Min-ho\'s page?', ['They know he said it. They want to see if we\'ll say so.', 'If you write it down, that\'s that. If you write "cheerful", they\'ll be pleased, and they\'ll want to see a lot more of it.', 'If you leave it empty… an empty box has to be somebody\'s fault. I\'ve never sent one up.', 'I can\'t tell you which. I\'m the last person who should tell you which.']]], '(Leave Leader Ri in the dark a while.)');
  },
  async minDark() {
    if (S.f.dMin) return say('min', 'I\'m all right. I\'m looking at that house.'); await say('min', 'My face hurts.', 'Is it later now?');
    await ask('min', 'You said to ask you later.', ['It\'s in the umbrella. I got it back for you.', 'I found your kite, Min-ho.', '(Open the umbrella, just a little.)']);
    await say('min', '…', 'It\'s got my string on it.', 'It went right over, didn\'t it? Over the wall. I didn\'t see it come down.');
    const a = await ask('min', 'What\'s in there?', ['Everything. All of it.', 'Nobody.', 'Jin\'s buns. Even the burnt one.']); await say('min', ...[['All the things that go up?', 'So they\'re not used up. They\'re just… there.'], ['Nobody? I thought there\'d be somebody.', 'I was going to be angry at somebody.'], ['The burnt one? I liked that one.', 'I\'d have eaten that one.']][a]);
    await say('min', 'You keep it. They look in our flat. Nobody looks in an umbrella.', 'Just till there\'s wind.');
    const b = await ask('min', 'That\'s the page with me on it, isn\'t it?', ['Yes.', 'There\'s nothing on it yet.', 'I don\'t know what to write.']); await say('min', ...[['Okay.'], ['Okay.'], ['I don\'t either. I\'ve been trying to think, and I can\'t think of a good one.']][b], 'I only said it because it was true. I\'d checked.', 'If you have to write it down, write it properly. Don\'t put that I was shouting. I wasn\'t shouting.');
    star('dMin'); S.f.dMin = 1;
  },
  async form() { return scene('light'); }
};

// Where the red markers point.
function goal() {
  const s = S.step, f = S.f; if (S.dark) return [];
  return ({ gran1: ['gran'], gift: ['gift'], hide: ['umb', 'jar', 'portraits'], out: ['door'], ri1: ['ri'], down: ['cellar'], lantern: ['jin'], count: ['hatch'], up: ['up'], smiles: ['gran', 'jin', 'min'].filter((w, i) => !f[['smGran', 'smJin', 'smMin'][i]]), seats: ['ri'], dress: ['cam'],
    gran7: ['gran'], out7: ['door'], down7: ['cellar'], jin7: ['jin'], min7: ['min'], up7: ['up'], ri7: ['ri'], tel7: ['tel'], smile7: ['cam'], stairs: ['home'] })[s] || [];
}
