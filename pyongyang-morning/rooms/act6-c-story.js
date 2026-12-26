// Act six: Lantern Night. The whole people, with one heart, thank him. Then the camera leaves, and takes the lights with it.
const fresh6 = fresh; fresh = form => Object.assign(fresh6(form), { act: 6, bx: share(240, 'front') });
ART.lamp = () => stageLamp(0, -22, '#ff7a5c', .9);
const bora6 = x => { S.bx = share(x); }, mine6 = () => is('mine') ? 1760 : 1380;
const joys6 = joys; joys = function () { const j = joys6(); j.splice(5, 0, S.f.tear ? ['Weep, but not yet', 1] : ['Learn when to weep']); return j; };
const goal6 = goal; goal = function () {
  if (S.strike) return S.hudp ? [] : sceneStk().filter(k => !S.ret.includes(k)).map(k => 'stk:' + k);
  const g = goal6(); if (!S.dark && S.scene === 'front' && S.f.met && !S.f.tear && !g.includes('dir')) g.push('dir'); return g;
};

Object.assign(X, {
  async open() {
    await say('spk', 'Good evening, happy residents of Building 14! It is Party Foundation Day. The Party of Kim Il Sung and Kim Jong Il is eighty-one, and communism is expected shortly.', 'In America, at the end of this month, children put on rags and go from door to door in the dark, asking strangers for food. We pity them.', 'Tonight is Lantern Night. It was a great success. Please go up to the roof, and have been there.');
    await say('dir', 'Is this everyone? Lovely. Lovely faces.');
    await markWalk([['Director', 'I’m the director, that’s Props round the back, and this is the camera.'], ['Director', 'We do one building a night. It’s the same festival, so it’s very well rehearsed.'], ['Director', 'All you have to do is have the time of your lives, by about half past ten.']]); render(1);
    if (is('mine')) await say('dir', 'And you’re… hm. You’re not on my list, love. There’s a star on your chalk mark. You must be helping me!', 'Stay on this side of the camera, and nobody will have to wonder.');
    else await ask('dir', 'And you are?', ['Having the time of my life!', 'So happy to be here!', 'Bora, happily!'], 'It’s only for the list. It wants a word in it.');
    if (is('told')) await say('dir', 'That’s one short. No, I tell a lie. He’s there, look, on his mark. Smiling away. Doesn’t blink. He’s a natural.');
    S.f.met = 1; note(is('told') ? 'Everybody is here! Nobody needs to be looked for.' : 'The festival is nearly ready to have been wonderful!');
  },
  async show1() {
    S.next = 'show1'; bora6(mine6()); S.roll = true; save(); render(1); await curtain('Lantern Night'); S.f.screen = 1; render(1);
    await say('dir', 'Places! First comes the mass dance. It breaks out all by itself, at eight sharp, so please don’t start until I shout.', 'The camera’s going up on the drone. From up there you’re only hats, so dance with your hats.');
    if (is('mine')) await say('dir', 'Yes, you too, love. You’re not on the list, but there’s a hole in the ring. I’m sure it’s nobody’s.');
    if (is('cheerful')) await say('min', '(through the smile) I can’t feel my cheeks. Is that good?');
    await danceTask(); warm(200); note('Everybody danced as one! Nobody was thinking anything!');
    await say('oh', 'What were we? Did anyone see what we were?'); await say('dir', 'You were a smile, sir. You were most of an eye.'); render(1);
    await say('dir', 'Now, that chair’s for the Marshal. He’s never come up to a roof, but it’s there on every one, in case. There’s a bell in the cushion.'); await wait(1500); Snd.fx('ok');
    await say('spk', 'The Marshal’s seat is occupied! The seat reports a weight of four kilos, and tremendous warmth! Long life! Long life!');
    await say('ri', is('blank') ? 'I’m only a resident. But there’s someone in that chair.' : 'There’s… someone in the Marshal’s seat.'); await say('jin', 'Everybody down. It’s rung. If it’s rung, we bow. I’m not finding out what happens if we don’t.');
    S.f.bow = await bowTask(); render(1);
    await say('dir', 'Small. Good whiskers. Doesn’t acknowledge anybody. Keep rolling, it’s the best likeness we’ve had.');
    note('The Marshal’s seat was filled at last! Building 14 bowed for a whole minute!'); warm(300); return X.power();
  },
  async power() {
    S.next = 'power'; save(); render(1); Snd.fx('click'); await say('dir', 'Now the wide shot. Walk with me. We’ll have to look at the city from end to end, and it’s got holes in it.');
    await roofWalk([['Director', 'That’s the Ryugyong Hotel over there, a hundred and five floors, the pride of the skyline. They began it in 1987.'], ['Bora', 'What’s it like inside?'], ['Director', 'It’s nearly ready.'], ['Director', 'It’s ever so dark tonight, though. He’ll be on that screen at nine, and he likes to see it lit.'], ['Director', 'Isn’t there any more electricity in the building?']]); await go('back', 560); bora6(900); render(1);
    await say('prop', 'You live here, don’t you? That’s your fuse board. I don’t like to touch it. It isn’t on my list.', 'The hotel hasn’t any guests, and it’s got to look as if they’re all in. So they’ll want what people want. Reading. Soup. That sort of thing.', 'There’s some of that downstairs. You’d know whose.');
    await switchTask(); S.f.hotel = 1; render(1); await say('prop', 'That’s got it. Look at that. You could see it from the river.', '…It’s funny. It’s got a hundred and five floors on, and yours has gone out.'); await ask('prop', 'Doesn’t it bother you?', ['It’s an honor to be out!', 'We weren’t using it!', 'It looks much better from the front!'], 'Sorry. I shouldn’t ask that. It isn’t on my list.');
    await go('front', 580); bora6(mine6()); render(1); warm(150); note('Every floor of the Ryugyong Hotel is lit! It has never looked so nearly ready!'); return X.speech();
  },
  async speech() {
    S.next = 'speech'; bora6(mine6()); S.f.screen = 1; save(); render(1);
    await say('spk', 'Nine o’clock! Silence, please, in your own words. Respected Comrade Kim Jong Un will now speak to each of you, personally, all at once.');
    S.f.screen = 'un'; render(1); Snd.fx('spk'); await say('un', 'Comrades.'); await say('ri', '(very quietly) Glasses off, that’s the warning. Watch the glasses.');
    await weepTask(); render(1); warm(200);
    await say('un', 'Thank you. I feel much better.'); await stayTask(); render(1); note('');
    await say('dir', '…Oh. Look at Grandmother. Oh, that’s perfect. Go in on that. Slowly.'); if (S.f.withGran) await say('dir', 'And the little one next to her. Look at that. You can’t teach that. I’ve tried, I’ve got a sign.');
    await ask('dir', 'What’s she so happy about, do you know?', ['The Marshal!', 'She’s always this happy!', 'Everything!'], 'Quickly, while they’re still running down.');
    await say('dir', 'Can she do it again, from the other side?'); await say('gran', 'No.'); await say('dir', '…No. That’s all right. We got it.'); S.f.screen = 1; render(1);
    note('The whole people, with one heart, thanked him! It was heard as far away as the house on the hill.'); return X.sub();
  },
  async tear() {
    S.next = 'tear'; save(); render(1);
    await say('dir', 'And… cut! That’s Lantern Night. Thank you, everyone. That was the happiest night of your lives.'); S.roll = false; S.f.screen = 0; warm(1000); Snd.fx('ok'); render(1);
    await say('prop', 'Right! Everything with a number on it comes back to me. Lanterns first.'); lose('lamp');
    await say('prop', 'Then the stickers. All of them, please. They’ve got to be up at Building 15 by eleven.', 'Yes, I know. You’ve been told to leave them alone all week. Now you can pull them off. Go on.');
    S.next = ''; S.strike = true; note('You may peel the stickers now! In fact, please hurry!');
  }
});
strikeStep = async function () {
  const f = S.f, n = sceneStk().filter(k => S.ret.includes(k)).length, all = sceneStk().length;
  if (n >= 2 && !f.noDrop) { render(1); await say('prop', 'City coming down! You there, with the nice strong arms. Take the other end.'); await carryTask(); f.noDrop = 1; f.moonDown = 1; Snd.fx('creak'); render(1); await say('prop', 'That’s the city and the moon. Thank you. Nobody ever takes the other end.'); }
  if (n >= 4 && !f.noTable) { f.noTable = 1; f.guestGone = 1; Snd.fx('nabi'); render(1); await packTask([['Props', 'Buns, wax, twelve. Pears, painted, nine. Fish, one. That’s the feast.'], ['Props', 'And the chair. Two hands, please! Somebody important very nearly sat in this.'], ['Jin', 'That’s my tray.'], ['Props', '…It’s on my list as the festival’s tray. Sorry. It’s a good tray.'], ['Props', 'If it hasn’t got a number, it can stay up here with you.']]); render(1); }
  if (n === all && !S.hudp) {
    await say('dir', 'That’s everything off the roof. Thank you, Building 14. You were very… you were on time.');
    await ask('dir', 'I’m one box of matches short. I always am, at this point in the evening.', ['Here they are!', 'I haven’t seen any matches!', 'Is it this box?']);
    await say('dir', 'No, no. Look, I’m writing “returned”. There. So those can’t be matches, can they.', 'It’s ever so dark up here once we’ve gone.');
    give('match'); f.crewGone = 1; f.hotel = 0; S.hudp = true; Snd.fx('ok'); render(1); note('Nearly done! The last few stickers are part of the game. Please hand those back too.');
  }
};

const dir6 = D.dir, sit6 = X.sit;
X.sit = () => { render(1); return sit6(); };
Object.assign(D, {
  async dir() {
    const f = S.f; if (S.strike || !f.met || !f.moon || f.tear) return dir6();
    await say('dir', 'He’s on the screen at nine. He’ll be moved. He’s generally moved by about the middle.', 'So you’ll need to be moved as well. Not before him, or it looks as if you knew. Not after him, or it looks as if you had to think.');
    await ask('dir', 'Have you ever done it on purpose?', ['I weep every time I see him!', 'I’ve never needed a purpose!', 'I’m nearly weeping now!'], 'It’s all right. Everybody’s first one is a yawn.');
    await say('dir', 'I hold the sign up here, look. Come on. Everybody learns it on this roof, or on the last one.'); await tearTask(); f.tear = 1; warm(40); render(1); note('You can weep at exactly the right moment! It is a skill for life.');
    return say('dir', 'That’s it. And off again. The off is the hard part. I had a man on Building 11 who couldn’t find the off.');
  },
  hotel() { note(S.dark ? 'The Ryugyong Hotel. They’ve turned it off. It’s the same as it was before, only you’ve seen it.' : S.f.hotel ? 'A hundred and five floors, and every guest is up!' : 'The Ryugyong Hotel. It has been nearly ready since before Mr. Oh was married. It’s resting.'); },
  tower() { note((S.dark ? S.f.loose ? 'The torch on the Juche Tower. One of the lamps in it comes and goes. You know which one.' : 'The torch on the Juche Tower. That one stays on.' : 'The Juche Tower! One stone for every day of the Great Leader’s first seventy years.') + (S.f.nest === 1 ? ' There’s a nest on one of them.' : S.f.nest === 0 ? ' A magpie lives in 1962.' : '')); },
  hill() { note(S.dark ? 'The house on the hill. All of its windows are lit. You know who’s in it.' : 'The house on the hill. You have been inside. It was wonderful, and you did not notice anything.'); },
  screen() { note(S.f.screen ? 'The screen! It’s the largest in the district, so that he can see us better.' : 'It’s only a screen. It’s on the end of Building 15, where the windows were.'); },
  board() { note(S.f.hotel ? 'Building 14’s fuse board. Everything on it is off, so it’s very safe.' : 'Building 14’s fuse board. Each switch is somebody’s evening.'); }
});

X.morning = async function () {
  S.next = 'morning'; save(); document.body.className = ''; $('#full').innerHTML = ''; S.scene = 'apt'; S.dark = false; S.ret = []; S.strike = S.hudp = false; S.warm = 100; S.bx = share(560, 'apt'); hud(); const my = run; $('.wx b').textContent = 'Sunny';
  Snd.play('day'); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(.5, Snd.ctx.currentTime, .1); Snd.lev('windG', 0); Snd.lev('rainG', .16, 2); const hs = $('#scroll'), p = $('#panel');
  const A = off => { hs.innerHTML = `<svg ${canvasOf()} role="group" aria-label="Apartment 302">${wideApt({ act: 6, day: 1, date: '11', week: '일', night: false, dark: false, temp: 4, f: { portraits: 1, cert: 1, tea: 1 } })}${G(836, 352, `<g transform="scale(1.25)" pointer-events="none">${plain(Lan.bora())}</g>`)}<g id="bora" style="transform:translate(${boraX()}px,594px)" pointer-events="none"><g class="bob">${hero()}</g></g>${off ? '' : stk('sun', 836, 312, 6, 1.1, '')}</svg>`; };
  p.className = ''; A(0); await say('spk', 'Good morning, happy residents of Building 14! It is Sunday. Today’s weather is sunny. Tomorrow’s weather has also been approved.', 'Last night was a great success. It has been collected.');
  await ask('gran', 'You’re up, Bora. Did you sleep well?', ['I slept in total happiness!', 'Happily, and also totally!', 'I dreamed of waking up here!']);
  p.innerHTML = ''; note('Today’s joys: dust the portraits, find the barley, fill the kettle, make the tea. There is nothing on the windowsill.');
  const nudge = setTimeout(() => { if (my === run) note('Please do not look at the windowsill. The sun is on it.'); }, 9000);
  p.innerHTML = '<i hidden></i>'; await new Promise(r => { const f = e => { const h = e.target.closest('[data-h]'); if (!h || e.type === 'keydown' && e.key !== 'Enter') return; if (h.dataset.h === 'stk:sun') { hs.onclick = hs.onkeydown = null; r(h); } else note({ gran: '“It’s a bright window, isn’t it,” says Grandma. “Go and see.”', portraits: 'Portraits first! They have been waiting since yesterday, which was today.', window: 'Another dry morning. You can hear how dry it is.' }[h.dataset.h] || 'Portraits first!'); }; hs.onclick = f; hs.onkeydown = f; });
  clearTimeout(nudge); if (my !== run) return never(); Snd.fx('peel'); $('#scroll [data-h="stk:sun"]').classList.add('pulled'); p.innerHTML = ''; await wait(520); A(1); note('That is the sun. It comes off, but it should n'); if (Snd.ctx) Snd.mus.gain.setTargetAtTime(0, Snd.ctx.currentTime, .8);
  await wait(5200); note(''); await wait(2400); document.body.classList.add('quiet'); await say('gran', 'Leave it off.', 'It’ll keep the window warm.'); p.innerHTML = ''; await wait(4000);
  document.body.className = ''; S.next = 'done'; save(); $('#full').innerHTML = '<div id="fin"><div><h1>Pyongyang Morning</h1><p>평양의 아침</p><button>Good morning</button></div></div>'; $('#fin button').onclick = title; return never();
};
WIDE.apt = { w: AW, far: FAR, draw: () => '', who: { gran: 1460, spk: 1290 }, stand: STAND, marks: {} };
