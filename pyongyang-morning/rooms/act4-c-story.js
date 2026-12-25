// Act four: The House on the Hill. Thursday. He lives on rice balls and sleeps in naps, so a house with six courses and a bed has to be kept ready for him.
const fresh4 = fresh; fresh = () => Object.assign(fresh4(), { bx: share(700, 'foot') });
Object.assign(ITEMS, {
  quilt: ['A quilt', () => 'Nine squares, entered as cloth. It’s for the gift wing. It’s still a bit warm from the box.'],
  cert: ['A certificate', () => '“With gratitude for your quilt, which was enjoyed by the Marshal.” The stamp is a little crooked. You remember doing it.']
});
const setPiece = async (path, bag = {}) => {
  const name = path.split('/').pop(); $('#panel').innerHTML = ''; note('');
  while (!SetPieces[name]) await Game.load(path).catch(() => { note('This part hasn’t arrived yet. Trying again!'); return wait(2500); });
  const r = await Kit.run(name, { ov, Snd, bag }); closeOv(); return r;
};
const ready4 = () => { const f = S.f; return f.sorted && f.bath && f.carp && f.wing && parts().length === 4; };
joys = () => {
  const f = S.f, j = (k, t) => k ? [t, 1] : [t];
  if (!f.gift) return [j(f.climbed, 'Carry the gift up the hill'), [f.gatein ? 'Give the gift to the house' : 'Be weighed at the gate']];
  if (f.leave) return [j(f.weighed, 'Leave with nothing'), ['Look forward to next time']];
  if (f.hushed) return [['Enjoy the quiet room', 1], j(f.kite, 'Leave the kite where it is'), ['Say goodbye to Housekeeper Jang']];
  if (f.served) return [['Serve dinner', 1], j(f.lamps, 'Light the house by eight')];
  // what the room she's in needs comes first, because the first thing left is what the corner of the screen says
  const L = [j(f.rice, 'Choose his rice'), j(f.sorted, 'Find a home for the deliveries'), j(f.bath, 'Draw the bath'), ...(f.sorted ? [j(f.carp, 'Retire yesterday’s buns')] : []), j(f.wing, 'Give the quilt to the gift wing'), j(parts().length === 4, `Make it look as if he sleeps here${f.doo && parts().length < 4 ? ` (${parts().length} of 4)` : ''}`), ['Serve dinner']], here = { room: /sleeps here/, bath: /bath|buns/, pantry: /rice|deliveries/, wing: /quilt/ }[S.scene];
  return here ? L.filter(l => here.test(l[0])).concat(L.filter(l => !here.test(l[0]))) : L;
};
goal = (old => () => {
  const f = S.f, s = S.scene; if (!f.gift || f.leave || f.hushed || S.dark || !['hall', 'pantry'].includes(s)) return old();
  if (s === 'pantry') return f.sorted ? ['backhall'] : !f.cookmet ? ['cook'] : !f.rice ? ['rice'] : ['deliv'];
  const g = []; if (!f.sorted) g.push('pantry'); if (!f.bath || f.sorted && !f.carp) g.push('bathd'); if (!f.wing) g.push('wing'); if (parts().length < 4) g.push('up'); return g.length ? g : !f.served ? ['dining'] : !f.lamps ? ['board'] : ['quietd'];
})(goal);

const X4 = Object.assign({}, X), D4 = Object.assign({}, D);
QUIET[0] = ['seen', 'Has he ever been here?', [['jang', 'No.'], ['cook', 'No.'], ['doo', 'He drove past today. I heard it was wonderful.'], ['shin', 'I was facing the wall.'], ['yun', 'I was facing the wall. I do it for a living.'], ['jang', 'It was got ready for the General, first. Seven years. He didn’t come either. Then it was got ready for the Marshal. We changed the pillow.', 'There are eleven houses like this one. There’s one on every hill with a view, and they’re all to be ready by eight, in case.'], ['doo', 'So there are ten other men, each of them sitting in a chair until it’s warm. I think about them quite often.', 'I don’t suppose any of us has been told about the others.']]];
QUIET[1][1] = 'I bit the persimmon. With the brass thing.';
QUIET.splice(3, 0, ['rice', 'Does he really live on rice balls?', [['cook', 'It’s what they told us about his father. One rice ball, and a nap in the car. I cried when I heard it. I was a girl. I gave my lunch away for a week.', 'Then I got sent up here to cook for him.'], ['shin', 'What did you do?'], ['cook', 'I made what was on the list. It was four pages.', 'I still can’t eat a rice ball, though. I get to thinking who went without it.']]]);

X.open = async () => {
  const my = run; await curtain('A sunny morning, on foot'); if (my !== run) return never(); render(1);
  await say('spk', 'Good morning, happy residents of Building 14! It is the eighth of October. The US imperialists have been looking at our hill all night, because they only have flat ones.', 'Today one of you will climb it, to Respected Comrade Kim Jong Un, on behalf of everybody’s legs. That is what collective means.');
  await say('ri', 'Now, carry it flat. They’ve told me it’s splendid, so I’ve put Splendid. I haven’t been told what it is.', 'It’s going to him. To his house. He sleeps four minutes a night, you know, and lives on rice balls, for our sake. So it’ll be a very plain house.');
  await ask('ri', 'You’ll go up, and give it to them, and come down. And if you see anything up there…', ['I’ll see it with gratitude!', 'I’ll only see the plain parts!', 'I’ll look at my shoes, joyfully!'], 'Please pick one. I’ve got to put down which.');
  await say('ri', 'Yes. Good. If he drives by, face the wall. Everybody does. It’s so that nobody has seen him more than anybody else.', 'Keep it level, and be home by nine.');
  await climbTask(); warm(20); S.f.climbed = 1; S.next = ''; S.scene = 'gate'; S.bx = share(330, 'gate'); render(1); note('You have arrived at the top, which is where the top is kept. Say good morning to the gate!');
};
Object.assign(D, {
  async yun() {
    const f = S.f; if (S.night || f.gatein) return D4.yun();
    await say('yun', 'Halt! Happily.', 'You’ll have seen him go by, then. Not seen. You’ll have been facing the wall, very near him.');
    await ask('yun', 'Wasn’t it wonderful?', ['The best wall I’ve ever seen!', 'I could tell it was him by the wheels!', 'I waved behind me!'], 'I’ve got to ask everyone. I’ve got to ask myself, at the end of the shift.');
    await say('yun', 'Nine times this year he’s been past here. He never stops. That’s how busy he is.', 'Onto the scales, please, you and the box together. Everybody is weighed going in, and weighed going out. It’s so that nothing gets lost on somebody.');
    await weighTask(34.1, '34.1 kilograms, including the box and the scarf.', 'Step down');
    await say('yun', 'Thirty-four point one. They’ve put three for the gift, so you’ll be thirty-one point one when you come out. I’ll write it in now, to save us both the time.');
    const a = await ask('yun', 'You’re looking at the windows. Did you want to ask something?', ['Is the Marshal at home?', 'Is it a very plain house?', 'Does he ever wave?'], 'Everybody asks. It’s all right to ask, so long as it’s that.');
    await say('yun', ['He’s always at home. That’s what makes it a home. He’s just not in.', 'Very. It’s got fifty-one plain rooms.', 'I expect so. I face outwards, so I’d not have seen.'][a], 'Housekeeper Jang will know. She’s in there all day.', ...f.hook === undefined ? [] : [f.hook ? 'If you see any rabbits, you haven’t. Four went in under the fence this morning. I couldn’t weigh them. They wouldn’t stay on.' : 'We get our new hats tomorrow. Rabbit. They’ve told me which one’s mine already. It’s the gray.']);
    f.gatein = 1; warm(20); Snd.fx('creak'); render(1); note('The gate has opened! It is not often asked to.');
  },
  async jang() {
    const f = S.f; if (S.scene === 'dining') return D.dinner(); if (f.gift) return !f.hushed && !f.served && !f.lamps && !ready4() ? say('jang', ['The pantry is behind you, the bath is past the dining room, and the gift wing is the metal door.', 'Don’t run. Nobody has ever been late for him.', 'If you hear footsteps overhead, that’s a very good sign.'][f.said++ % 3]) : D4.jang();
    await say('jang', 'Shoes on the rack, please. Socks may stay, if they’re sincere.', 'You’re standing on the heated floor now. Give it a moment.'); note('Your feet are warm! They will be returned to normal on your way out.');
    await say('jang', 'I’m Housekeeper Jang, and this is the House Book. Whatever comes in goes into the book, and then it goes into the house, and then it stays.');
    await ask('jang', 'Now, let’s see what Building 14 has sent him.', ['It’s splendid!', 'I hope it’s splendid enough!', 'It was no trouble to anybody!'], 'You may answer in the hall. It’s the speaker’s favorite room.');
    await quiltTask(); lose('gift'); give('quilt'); f.gift = 1; warm(60); Snd.fx('ok'); render(1);
    await say('jang', 'It’s twenty-two degrees in every room, day and night. So you can imagine how glad we are of a quilt. It’s to go in the gift wing, through the metal door, when you’ve a hand free.');
    await say('jang', 'Now. The Marshal takes one rice ball a day, and sleeps in naps, for our sake. Everyone knows that. So this house has to be ready for a man who doesn’t eat and doesn’t sleep.', 'To each according to his needs. He needs six courses and a bed, so that he can go without them.');
    await ask('jang', 'You look as if you were about to say something.', ['It’s so that he can turn them down!', 'What a lot of not eating!', 'I was about to say hooray!'], 'It’s all right. I say it quite often. I say it on the stairs.');
    await say('jang', 'The girl who does the evening round with me is away. She has been away for some time. You’ll have her apron.'); give('apron'); render(1);
    await say('jang', 'The house has to be ready by eight. It has been ready by eight every evening for twenty-two years. For the General, Kim Jong Il, and then for his son, the Marshal.', 'Cook has the rice, and the deliveries. Groundsman Shin has the bath. Mr. Do is upstairs with the chair. Then it’s dinner, and then it’s the lamps.');
    note('A whole house to get ready! Start wherever you like, as long as you finish by eight.');
  },
  async cook() {
    const f = S.f; if (S.scene === 'dining' || f.cookmet && f.rice) return D4.cook(); if (f.cookmet) return say('cook', 'The rice first, love. It’s on the table there, under the glass.');
    await say('cook', 'You’re from Fourteen. I can always tell. You looked at the shelf, and then you looked at the floor.', 'I’m Ok-ja. I’ve cooked dinner here for twenty-two years. Six courses, and a rice ball.');
    const a = await ask('cook', 'You’ll be wanting to know what he likes to eat. They all do.', ['Does he like the rice balls?', 'Does he ever have seconds?', 'Does he finish everything?'], 'Take your time. It’s warm in here.');
    await say('cook', ['There’s never been one word against them.', 'Never asked. That’s breeding.', 'Every plate comes back finished with. Never a mark on it. I’ve never known such a tidy eater.'][a], 'I’ve not met him, mind. I send it up through the hatch. It’s Mr. Do upstairs you want. He has the chair straight after. Or straight before. I forget which.');
    f.cookmet = 1; render(1); await say('cook', 'Now, his rice. It’s done by hand, one grain at a time. Nothing chipped, nothing cracked. It’s cooked over wood from Mount Paektu, so that it’ll feel at home.', 'You’ve got young eyes. I’ll do the wood.'); note('The rice is on the table, under the glass!');
  },
  async rice() {
    const f = S.f; if (f.rice) return note('The perfect rice is under a cloth. The rest has gone in a sack marked “the people”. It isn’t a bad sack.'); if (!f.cookmet) return note('Say hello to Cook Ok-ja first!');
    await riceTask(); f.rice = 1; warm(50); render(1); note('One rice ball, chosen by hand!');
    await say('cook', 'That’s him done till morning. It goes in the freezer with the others. We bring one out for the photograph.'); await ask('cook', 'What did you do with the chipped ones?', ['They’re for the people!', 'They looked very happy to be chipped!', 'I am the people!'], 'It isn’t a trick, love. I’ve got to weigh them.');
    await say('cook', 'That’s the afternoon’s deliveries next to you. Everything has a place. The place is full, so you put it in front.'); note('The deliveries are waiting to belong somewhere!');
  },
  async deliv() { if (S.f.cookmet && !S.f.rice) return note('Rice first! The deliveries have been waiting for years. They’re good at it.'); return D4.deliv(); },
  async wing() {
    const f = S.f; if (!f.gift) return note('The gift first!'); if (f.lamps) return note('The gifts have been told good night.'); if (f.wing) return note(f.croc ? 'The gift wing. The crocodile is asleep, under nine squares of cloth.' : 'The gift wing. The quilt is number two hundred and twenty thousand and one.');
    await say('jang', 'The gift wing. Two hundred and twenty thousand presents, from presidents and generals, and one from an American who’s good at basketball.', 'They all wanted to give him something. It’s how we know he’s loved abroad. I’ll come in with you. You’ll need somebody to be amazed at.');
    const r = await setPiece('act4/gifts'); Object.assign(f, { wing: 1, croc: r.croc, cups: r.cups, shine: r.shine }); lose('quilt'); warm(120); S.scene = 'hall'; S.bx = share(1650, 'hall'); render(1); Snd.fx('ok'); note('The quilt has been given! It has never been so far from a bed.');
  },
  async dining() {
    const f = S.f; if (!f.gift) return note('The gift first!'); if (f.served) return note('Dinner is over. It was delicious.');
    if (!ready4()) return note('Dinner is served when everything else is ready. It is keeping warm. It has a room for that.'); await go('dining', 130); note('The dining room! It seats forty, and has never had to.');
  },
  async chair() {
    const f = S.f; if (f.doo) return D4.chair();
    await say('doo', 'Don’t get up. No. I mean that I can’t get up. One more minute, please. It has to be warm all the way through.', '…', 'There. Thirty-seven degrees.');
    f.doo = 1; render(1); await say('doo', 'I’m Do. I do the chair. There was an examination. They measured my feet, and I’d passed.', 'You’re to help make it look as if he sleeps here. But he doesn’t sleep. Everybody knows that. So it’s got to look as if he slept here for four minutes, and was sorry.');
    await say('doo', 'It’s the bed, the slippers, the book and the fruit. It should be careless, but it mustn’t be untidy.'); note('Make the room look lived in! Try not to be seen to have tried.');
  },
  async dinner() {
    const f = S.f; if (f.served) return D4.dinner(); if (f.news) return say('jang', 'The table, please. Seven pieces, and nobody at the other thirty-nine places.'); return D4.dinner();
  },
  async places() {
    const f = S.f; if (f.served) return note('Forty places, all clean. One of them has been washed.'); if (!f.news) return D.dinner();
    if (!f.laid) { await layTask(); f.laid = 1; warm(40); render(1); save(); await say('cook', 'Soup’s coming up. It’s beef. You’ll have to fetch it from the kitchen door. I’m not allowed on the carpet.'); }
    if (!f.soup1) { await soupTask(); f.soup1 = 1; save(); await say('jang', 'Now stand behind the chair, and be ready.'); }
    if (!f.dined) {
      await dinnerTask(async k => {
        if (k === 'course0') { await say('cook', 'It’s come back. All of it. Was it all right?'); await ask('jang', 'Bora was behind the chair. What did he make of the soup?', ['Speechless with pleasure!', 'Too moved to swallow!', 'He’s saving it for everyone!'], 'It has to go in the book while it’s still true.'); }
        if (k === 'course1') await ask('jang', 'And the fish?', ['The fish was honored!', 'He left it for the fish’s sake!', 'It was eaten with the eyes!'], 'Take the plate with you while you think. It’s heavy when it’s full.');
        if (k === 'course2') await say('cook', 'Not one bun. Well. There was the persimmon, of course. You can’t expect him to be hungry after a persimmon.'); idle();
      }); f.dined = 1; save();
    }
    await say('jang', 'I’ll put: “He dined on a single rice ball, and thought of others.” There’s a picture to go with it, for the newspaper.', 'Cook, would you bring the rice ball? And the rest of the dinner had better stand somewhere. There’s only the one table.'); idle();
    await photoTask(); f.served = 1; warm(100); S.night = false; render(1); note('Dinner was delicious! Every plate came back full of gratitude.');
    await say('cook', 'My sister cuts those pictures out. She’s got them all round the mirror. She says, “How can we complain?”'); await say('jang', 'The hatch, please, Cook, and then the furnace.', 'A quarter to eight, Bora. It’s time for the lamps. Come through to the hall when you’ve folded the swan.');
  },
  async lamps() {
    await say('jang', 'Each lever does a part of the house. The city hasn’t enough for both, so it’s lent to us, by whoever is written underneath.', 'I’ve done the first one. You may do the rest in any order you like, and we’ll have yours at the end.'); idle();
    await lampTask(async () => {
      closeOv(); note(''); await say('spk', 'Good evening, happy residents! In America the lights are on all night, so that people can see what they haven’t got. Here we are spared that.', `Tonight’s thought was underlined this very afternoon, on the hill. The thought is: “${thought()[0].toUpperCase() + thought().slice(1)}.”`, 'Please discuss it with your families, by the light of your lamps. There is plenty of electricity.');
      await ask('jang', 'Yours goes off at eight, whoever does it. I’ve found that it’s kinder if it’s somebody who knows them. Gently, now.', ['Gently!', 'As gently as I can!', 'So gently that nobody will notice!'], 'I can’t do this one for you. I would. It wants a name in the book.'); idle();
    });
    S.f.lamps = 1; S.night = true; warm(200); render(1); note('The house is ready! It is eight o’clock, and you could read a newspaper in any of the fifty-one rooms.');
    await say('jang', 'Thank you, Bora. Eight exactly.', 'Now we go and check on the quiet room. It’s that thick door. All the staff check it, every evening. It takes ten minutes.');
  },
  thermo() { return D4.thermo(); }, view() { note(S.night ? 'The city is resting its lights.' : 'The city is all still there. Building 14 is the one that looks as if it’s about to say something.'); },
  ports() { note('Kim Il Sung, Kim Jong Il and Kim Jong Un. They look just the same as yours at home. They look warmer, but that’s the room.'); },
  b_quilts() { return D.b('b_quilts', S.f.croc ? 'The gift wing, behind that small window. There’s a crocodile in there with Grandma’s jacket over it. And somebody’s green one.' : 'The gift wing, behind that small window. Grandma’s jacket is on a shelf in there. So is somebody’s green one.'); }
});
// where she stands after a door, now that the rooms are wider
X.quiet = async () => { S.bx = share(930, 'quiet'); await X4.quiet(); S.bx = share(2050, 'hall'); render(1); };
end = () => {
  document.body.className = ''; unmute(); const f = S.f;
  const rows = [['Weather', 'Sunny'], ['Modesty', S.warm + '%'], ['Times he passed', '13, in one minute'], ['Times he stopped', 'He’s very busy'], ['Proof that he sleeps here', '4 pieces, all new'], ['His sleep', '13 minutes, by hand'], ['His supper', '1 rice ball, and 6 courses nearby'], ['His thought for the day', `“${thought()[0].toUpperCase() + thought().slice(1)}”`], ['Buns counted', '6 of 6'], ['Quilts', f.croc ? '1, on a crocodile' : 'No. 220,001'], ['Lamps lit', '51 rooms'], ['Kites', 'Still there'], ['Your weight on leaving', '31.1 kg, as written'], ['Times you hesitated', S.hes ? `${S.hes}, noted` : '0, noted'], ['Stickers checked', S.peel ? `${S.peel}. Why?` : '0. Good!']];
  $('#full').innerHTML = `<div id="end"><h1>A perfect visit!</h1><p>Act four is complete. Here is what happened.</p><dl>${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl><p>Act five has already been rehearsed.</p><button id="re">Have the same day again</button></div>`;
  $('#full').scrollTop = 0; $('#re').onclick = () => title();
};
