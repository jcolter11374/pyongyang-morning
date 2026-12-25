// Act three: Kings of the Country. Wednesday. "The children are the kings of our country" is a real saying; this is what the kings do all day.
const fresh3 = fresh; fresh = () => Object.assign(fresh3(), { bx: share(980, 'school') });
Object.assign(ITEMS, {
  badge: ['A brass badge', () => '“Polished the Juche Tower.” It isn’t brass. It’s very well painted.'],
  medal: ['Medal', () => 'For collecting iron. It’s made of iron. Next year it can be collected.']
});
const setPiece = async (path, bag = {}) => {
  const name = path.split('/').pop(); $('#panel').innerHTML = ''; note('');
  while (!SetPieces[name]) await Game.load(path).catch(() => { note('This part hasn’t arrived yet. Trying again!'); return wait(2500); });
  const r = await Kit.run(name, { ov, Snd, bag }); closeOv(); return r;
};
joys = () => {
  const f = S.f; if (S.night) return [f.shared ? ['Be chosen', 1] : ['Share a fault'], ['Go home delighted']];
  if (!f.lesson) return [f.count ? ['Be present', 1] : ['Be present'], [f.sums ? 'Act out the leaders’ childhoods' : 'Learn to share', 0], ['Polish the Juche Tower']];
  if (!f.market) return [['Polish the Juche Tower', 1], ['Find a fault']];
  return [['Find a fault', 1], f.stones ? ['Be moved by stones', 1] : ['Move stones'], f.iron ? ['Win a medal for iron', 1] : ['Collect iron'], f.parts ? ['Tidy up some rubbish', 1] : ['Tidy up some rubbish'], ['Share a fault this evening']];
};
idle = (old => () => { if (S.scene === 'hill') { $('#panel').innerHTML = '<div class="idle"></div>'; return; } old(); })(idle);

X.open = async () => {
  render(1);
  await say('spk', 'Good morning, happy residents of Building 14! It is the seventh of October. The US imperialists have not slept, because of our strength.', '“Children are the kings of our country,” said Great Leader Kim Il Sung. Today the kings will volunteer, for socialism. They have already signed up.');
  back('School! Teacher Yun is taking the register. Go and be counted!');
};
X.trip = async () => {
  const f = S.f; render(1); S.next = 'trip'; save();
  if (!f.metro) { const r = await setPiece('act3/metro'); Object.assign(f, { metro: 1, ninth: r.ninth, noted: r.noted, falls: r.falls }); save(); }
  if (!f.tower) { const r = await setPiece('act3/tower', { ninth: f.ninth }); Object.assign(f, { tower: 1, nest: r.nest, loose: r.loose }); save(); }
  f.lesson = 1; f.form = 1; warm(120); give('badge'); S.scene = 'school'; S.bx = share(1130); S.next = ''; render(1); Snd.fx('ok'); save();
  await say('yun', 'Forty out, forty back. I counted you on both sides.', 'You have fifteen minutes of recess. Socialism is one for all, and all for one. So at Sharing Circle this evening, everybody shares one fault of their own, and one of a friend’s.', 'A small one, please. Not nothing. Nothing worries people. But small. Eun-bi has a list, in case anyone hasn’t done anything.');
  note('Recess! Please run about. Running about ends at ten forty-five.');
};
const D3 = Object.assign({}, D);
Object.assign(D, {
  async yun() {
    const f = S.f;
    if (S.scene === 'class') {
      if (S.night) return;
      if (!f.sums) {
        await say('yun', 'Good morning, all forty. Arithmetic first. We’re sharing today. Sharing is when everybody has the same, and nobody asks how many there were.'); await ask('yun', 'We’ll use the Americans. Who’ll hold them?', ['I’ll share them fairly!', 'I hate them very equally!', 'They look cold!'], 'They’re in the drawer marked “chalk”. The chalk isn’t anywhere.');
        await sumsTask(); f.sums = 1; warm(30); render(1); save(); await say('min', 'Two hundred and sixty-five, before breakfast. When did he have time to be a hero?'); await say('yun', 'He was a hero while he did it, Min-ho.');
      }
      if (!f.play) {
        await say('yun', 'Now the play, for Saturday. “The Childhoods.” Great Leader Kim Il Sung, Dear Leader Kim Jong Il and Marshal Kim Jong Un, when they were your age and already finished.'); await ask('yun', 'I can’t ask any of you to play them. Nobody’s good enough. They’ll be played by their portraits.', ['What wonderful casting!', 'They look just like themselves!', 'What shall I be?'], 'You’re good at being several people, Bora. You can be the weather.');
        await playTask(); f.play = 1; warm(60); render(1); save(); await say('hana', 'I was a tree! Did you see? He didn’t hit me at all!'); await say('min', 'Can he really drive when he’s three? Can he reach?'); await say('yun', 'It’s in the book, Min-ho.', 'It’s in the teacher’s book. I’d leave it in there.');
      }
      await say('yun', 'Now, then. Volunteering. I have your form here, Bora.'); await formTask(); warm(30); render(1);
      await say('yun', 'It’s so much easier when people decide for themselves.', 'You’ll take the little ones on the metro. Eight of them. They hold on to each other, and you hold on to the front.', 'Teacher Yun is one person, you see. That’s a rule I’ve never been able to get round.'); return step('trip');
    }
    if (!f.count) {
      await say('yun', 'Good morning, Bora. There’s a number on the ground for everybody. Even if there isn’t an everybody for the number.');
      await ask('yun', 'I’ll need somebody with a good loud voice today. Somebody with several.', ['I have several!', 'I can be loud in all of them!', 'How many would you like?'], 'It’s only counting. We already know what it comes to.');
      await registerTask(); f.count = 1; warm(20); render(1); await say('min', 'There’s thirty-six. I counted shoes and halved it.'); await say('yun', 'Forty, Min-ho. You’ve… forgotten to count the ones who are being modest.', 'Inside, everyone. It’s nearly as warm as out here.'); return note('Full attendance! The classroom is open.');
    }
    if (!f.market) return say('yun', 'Go on, play. I’ll be here. I’m correcting the marks, before you’ve done the work. It saves disappointment.');
    await say('yun', 'All settled? Good. I didn’t see anything. I was admiring the gate.', 'Down to the embankment, then. You volunteered for stones, and iron. Wear your scarf up. There’s a… lot of sunshine coming off that river.');
    await go('bank', 420); note('The embankment! Help wherever you like, as long as it’s all of it.');
  },
  async school() { const f = S.f; if (S.night) return note('School is over. It was a great success, and will be repeated.'); if (!f.count) return note('Be counted first! Otherwise who would be going in?'); if (f.lesson) return note('The classroom is resting its voice.'); await go('class', 325); if (!f.seen) { await wait(500); f.seen = 1; note('Every seat is taken! Some of them have been taken very quietly.'); } },
  cdoor() { note('The bell hasn’t rung. The bell is Eun-bi.'); }, curtain() { note(S.f.play ? 'The stage. There is still a little spring on it.' : 'The stage. The curtain has been washed so often that it has given up being velvet.'); },
  yank() { note(['An American, made of cardboard, for sports day. He’s been hit so often that he has had to be drawn again. Whoever did it gave him nicer eyes.', 'The American. You throw things at him, and he falls over. Then somebody has to help him up.'][S.f.yank ? 1 : 0]); S.f.yank = 1; },
  tally() { note('Volunteers: 100%. Yesterday was a rest day, and that was 100% as well.'); }, banner() { note('“We have nothing to envy in the world.” It’s true. Nobody here has been told of anything.'); },
  portraits() { note(S.scene === 'class' ? 'They’re in every room, in case you go into another room.' : 'They are over the door, so that everyone goes in under them and comes out from under them.'); }, tower3() { note('The Juche Tower. There’s one very clean stone in it, two-thirds of the way up. You can’t see it from here, but you know.'); }, river() { note('The river. It has come all this way without a permit.'); },
  hill() { note('The house on the hill. It has a wall round it, so that it won’t be disturbed by how much we love it.'); },
  async broom() {
    const f = S.f; if (!f.met) return note('Say hello to Min-ho first!'); if (f.road) return note('The broom is lighter now, and sweeps just as much.'); f.road = 1; Snd.fx('creak'); give('bamboo'); warm(20); render(1);
    await say('min', 'It’s got nine sticks in the handle, all tied up. It only needs seven.', 'I tried it with seven. It’s the same broom.'); note('You tidied up a worn broom! Two bits of it, anyway.');
  }
});
end = () => {
  document.body.className = ''; music(.5, 1); const f = S.f;
  const rows = [['Weather', 'Sunny (spare)'], ['Warmth', S.warm + '%'], ['Present', '40 of 40'], ['Volunteered', 'Willingly, yesterday'], ['Americans caught', '265, before breakfast'], ['Remainder', 'None. See drawer'], ['Rabbits', f.rabbits ? f.hook ? '1,000. The hook was up' : '1,000. One box' : '1,000'], ['Rainbows', '2'], ['Trees hit by the Marshal', 'None'], ['Children on the metro', f.ninth ? 'Eight, or nine' : 'Eight'], ['Juche Tower', 'Clean, on one stone'], ['Stones moved', S.stones], ['Stones', '9'], ['Iron collected', S.kg.toFixed(1) + ' kg'], ['Pots', f.pot ? '1, delighted to help' : '1, still a pot'], ['Your fault', (FAULTS[S.got.bora] || FAULTS.hand)[0]], ['Kites', '1, given'], ['Min-ho', 'One minute late'], ['Times you hesitated', S.hes ? `${S.hes}, noted` : '0, noted'], ['Suns', '1. Please return the other']];
  $('#full').innerHTML = `<div id="end"><h1>You’ve been chosen!</h1><p>Act three is complete. Here is what happened.</p><dl>${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl><p>In act four you will be delighted to go up the hill.</p><button id="re">Volunteer again</button></div>`;
  $('#full').scrollTop = 0; $('#re').onclick = () => title();
};
