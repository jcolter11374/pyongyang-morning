// The new hands-on tasks. Same rules as before: each resolves when it is finished.
const cap = t => { const c = ov.querySelector('.cap'); if (c) c.textContent = t; };
const btns = a => `<div class="row">${a.map((t, i) => `<button data-c="${i}">${t}</button>`).join('')}</div>`;
const choice = () => new Promise(r => ov.querySelectorAll('[data-c]').forEach(b => b.onclick = () => r(+b.dataset.c)));

// The loudspeaker calls, and the body works out what it was told.
async function exerciseTask() {
  const P4 = ['up', 'bend', 'march', 'rest'], L4 = ['Reach', 'Bend', 'March', 'Rest'];
  const calls = [['Admire the harvest, high on its shelf!', 'up', 'One!'], ['Now gather what has fallen from it!', 'bend', 'Two!'], ['Onward, in place!', 'march', 'Four!', 'Three was completed ahead of schedule.'],
    ['Gratitude has weight. Feel it on your shoulders!', 'bend', 'Five!'], ['Point to where the light is on!', 'up', 'Six!', 'It is on the hill. It is nearly always on the hill.'],
    ['Go to the shop! Come back! Go to the shop!', 'march', 'Seven!'], ['Relax completely!', 'march', 'Eight!', 'Relaxing is done at a brisk pace.'], ['Pick up the pencil. It may have been yours!', 'bend', 'Nine!'],
    ['Breakfast is served! Take it down from the cupboard!', 'up', 'Ten!', 'Breakfast was delicious.']];
  let pose = 'rest', n = '';
  openOv(`<h2>Morning exercises</h2><div class="pic"></div><p class="cap"></p><div class="timer beat"><i></i></div>${btns(L4)}`);
  const h = ov.querySelector('h2'), pic = ov.querySelector('.pic'), bar = ov.querySelector('.beat'); const draw = () => pic.innerHTML = gymView(pose, n); draw();
  cap('Do what the loudspeaker means.');
  await wait(1800);
  for (const [say, want, num, after] of calls) {
    h.textContent = say; Snd.fx('spk'); let ok = false, late = 0;
    while (!ok) {
      bar.innerHTML = '<i style="animation-duration:9s"></i>';
      const p = await Promise.race([choice(), wait(9000).then(() => -1)]);
      if (p < 0) { if (!late) S.hes++; late = 1; cap('The beat has waited for you. It wrote down how long.'); continue; }
      pose = P4[p]; ok = pose === want; if (!ok) { Snd.fx('click'); draw(); cap(want === 'march' && pose === 'rest' ? 'Resting is not one of the ways to relax.' : ['That is reaching. Nobody asked you to want anything.', 'That is bending. Too soon!', 'That is marching. Lovely, but where are you going?', 'That is resting. Rest is for after, and there is no after.'][p]); }
    }
    n = num; draw(); Snd.fx('pop'); bar.innerHTML = ''; cap(after || ['Splendid!', 'Splendid, again!', 'The whole building is splendid!'][calls.findIndex(c => c[0] === say) % 3]); await wait(after ? 2600 : 1300); pose = 'rest'; draw();
  }
  Snd.fx('ok'); h.textContent = 'You are warm!';
  openOv(`<h2>You are warm!</h2><div class="pic">${gymView('up', '10')}</div><p class="cap">You have used up the energy from breakfast. As there was no breakfast, this is pure profit.</p><button>Thank you</button>`);
  await press(ov.querySelector('button')); closeOv();
}

async function liftTask() {
  const o = { open: 1, t: '1' };
  openOv(`<h2>The elevator</h2><div class="pic">${liftView(o)}</div><p class="cap">It is running today! It has been running since it was installed.</p>${btns(['Floor 1', 'Floor 2', 'Floor 3', 'Floor 4', 'Floor 5'])}`);
  for (;;) { const f = await choice(); if (f === 2) break; Snd.fx('click'); cap(f === 0 ? 'You are on floor 1. You can feel the difference already.' : 'You live on floor 3. Going elsewhere would only make you homesick.'); }
  o.open = 0; o.lit = 3; o.s = 1; Snd.fx('creak');
  openOv(`<h2>Going up!</h2><div class="pic">${liftView(o)}</div><p class="cap">The doors have closed.</p><div></div>`); peelable(ov); await wait(2600);
  for (const [t, c] of [['1', 'You are moving. The sticker is very firm about it.'], ['1', 'Notice how smooth it is. You can hardly tell.'], ['2', 'Floor 2 went by. If you blinked, that was it.'], ['3', 'Floor 3!']]) { o.t = t; ov.querySelector('.pic').innerHTML = liftView(o); peelable(ov); Snd.fx(t === '1' ? 'click' : 'pop'); cap(c); await wait(3200); }
  o.open = 1; o.s = 0; Snd.fx('ok');
  openOv(`<h2>You have arrived</h2><div class="pic">${liftView(o)}</div><p class="cap">Welcome to floor 3. Please use the stairs to reach it.</p><button>Step out</button>`);
  await press(ov.querySelector('button')); closeOv();
}

// A letter is finished when it is no longer about anything.
async function letterTask() {
  const parts = ['My dear ', 0, ',\nIt is ', 1, ' here and I ', 2, ' you.\nThe pump has been ', 3, ' since spring.\nI ', 4, ' half of the bench for you.\nDo you have ', 5, ' where you are?\nSomebody here told me a joke. I ', 6, '.\nYour ', 7];
  const W = [['Eun-ji', 'daughter', 'Comrade'], ['cold', 'fresh', 'sunny'], ['miss', 'think of', 'congratulate'], ['dry', 'quiet', 'admired'], ['save', 'dust', 'am proud of'], ['enough to eat', 'a coat', 'a loudspeaker'], ['laughed until I cried', 'laughed', 'reported the joke'], ['father', 'old man', 'fellow resident']];
  const st = W.map(() => 0);
  openOv(`<h2>Improve the letter</h2><div class="letter"></div><p class="cap"></p><button id="seal">Seal it</button>`);
  const box = ov.querySelector('.letter'), left = () => st.filter(v => v < 2).length;
  const paint = k => {
    box.innerHTML = parts.map(p => typeof p === 'string' ? p.replace(/\n/g, '<br>') : `<button class="w ${st[p] === 2 ? 'ok' : ''}" data-w="${p}">${W[p][st[p]]}</button>`).join('');
    box.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const i = +b.dataset.w; st[i] = (st[i] + 1) % 3; Snd.fx(st[i] === 2 ? 'ok' : 'pop'); paint(i); });
    if (k != null) { const b = box.querySelector(`[data-w="${k}"]`); b.focus({ preventScroll: true }); }
    const n = left(); cap(n ? `Tap a word to improve it. ${n} ${n > 1 ? 'words are' : 'word is'} still about something.` : 'This letter is 100% cheerful and 0% about anything. It may be sealed.');
  };
  paint();
  await new Promise(r => ov.querySelector('#seal').onclick = () => { const n = left(); if (!n) return r(); Snd.fx('click'); cap(n > 5 ? 'It cannot be sealed yet. Somebody could tell who wrote it.' : `Not yet. ${n} ${n > 1 ? 'words' : 'word'} could still be understood.`); });
  Snd.fx('ok'); closeOv();
}

// Everyone's half kilo weighs half a kilo.
async function weighTask() {
  let used = 0;
  const round = async (to, big, target, intro, thumb) => {
    const o = { g: 0, w: 0, big, used, to, d: 0 };
    openOv(`<h2>${to}: 500 g</h2><div class="pic"></div><p class="cap">${intro}</p>${btns(['Put on the weight'])}`);
    const draw = () => { o.d = o.w ? (target - o.g) / target * 13 : o.g ? -13 : 0; if (Math.abs(o.d) < .01) o.d = 0; ov.querySelector('.pic').innerHTML = scaleView(o); }; draw();
    await choice(); o.w = 1; Snd.fx(big ? 'knock' : 'pop'); draw();
    ov.querySelector('.row').outerHTML = btns(['Add a scoop', 'Add a pinch', 'Take a pinch back', 'It balances']); cap(big ? 'That is the Special Guest\'s 500 g. It is the same as anyone\'s 500 g, but more so.' : 'That is a resident\'s 500 g. It has been polished a great deal, over the years.');
    for (;;) {
      const c = await choice(); const left = 1010 - o.used;
      if (c === 3) { if (Math.abs(target - o.g) < 5) break; Snd.fx('click'); cap(o.g > target ? 'Too much! Imagine if somebody had eaten it.' : big ? 'Not yet. The Special Guest is not a small half kilo.' : 'Not yet. Nearly full is a different color on the form.'); continue; }
      if (c === 2) { if (!o.g) continue; const q = Math.min(10, o.g); o.g -= q; o.used -= q; Snd.fx('pop'); draw(); continue; }
      const q = Math.min(c ? 10 : 100, left);
      if (q <= 0) { cap('The bin is empty. This is how you know the harvest has been fully enjoyed.'); Snd.fx('click'); if (thumb) { await wait(2200); break; } continue; }
      o.g += q; o.used += q; Snd.fx('pop'); draw();
      if (big && o.g >= 400 && o.g < 500) cap('Keep going. It is only half a kilo.'); else if (o.g > target + 5) cap('A little over. Take a pinch back before it gets used to it.'); else if (thumb && o.used >= 1010) cap('That was the last of the bin, and the scale still says no.'); else if (Math.abs(o.g - target) < 5) cap('Level!');
    }
    if (thumb) { o.thumb = 1; const real = o.g; o.g = target; draw(); o.g = real; Snd.fx('pop'); ov.querySelector('.row').outerHTML = btns(['It balances']); cap('Comrade Ok rests her thumb on the pan. Everybody looks at the shelf.'); await choice(); }
    used = o.used; Snd.fx('ok');
  };
  await round('Special Guest', 1, 760, 'The Special Guest is always served first, wherever that may be.');
  await round('Apartment 302', 0, 130, 'Next, a household of two. Use the residents\' weight.');
  await round('Apartment 101', 0, 170, 'Comrade Pak. The last portion in the bin.', 1);
  closeOv();
}

async function pawTask() {
  const p = { prints: [] };
  const show = (c, a, pre) => { openOv(`<h2>${pre || 'Nabi\'s papers'}</h2><div class="pic">${formView(p)}</div><p class="cap">${c}</p>${btns(a)}`); return choice(); };
  let i = await show('Class background?', ['Mouser, third generation', 'Independent', 'Orange']); p.a = 'Class background: ' + ['mouser', 'under review', 'orange, mostly'][i]; Snd.fx('pop');
  i = await show(['A working family. Good.', '"Independent" has been changed to "under review". It means the same.', 'That is not a class, but the box is full now.'][i], ['Sleeping', 'Being elsewhere', 'Looking at things']); p.b = 'Occupation: ' + ['night watch', 'travel, authorized', 'inspector'][i]; Snd.fx('pop');
  i = await show('And her attitude to the harvest?', ['Has never complained of it', 'Has sat on it', 'Has not seen it']); p.c = 'Attitude to the harvest: ' + ['grateful', 'supportive', 'patient'][i]; Snd.fx('pop');
  await show('Now the paw. Aim for "Resident signs here".', ['Press the paw']); p.prints.push([330, 200]); Snd.fx('nabi');
  await show('That was "Office use only". She does seem to be using it.', ['Press the paw again']); p.prints.push([200, 254]); Snd.fx('nabi');
  await show('That was "Reason for refusal". It is a good reason.', ['Press the paw, firmly']); p.prints.push([440, 256]); Snd.fx('ok');
  await show('That was "Approved by".', ['Oh dear'], 'Nabi has approved it'); closeOv();
}

// Nobody wants to be the first to stop.
async function applauseTask() {
  let k = 0, lv = .5, t = 0, quiet = 0, stops = 0, heard = 0, ci = 0;
  const caps = [[0, 'Tap to clap. Keep the applause above the line.'], [7, 'It was a very good sentence. It deserves this.'], [13, 'Everyone is clapping because everyone is clapping.'], [20, 'Leader Ri is watching Mr. Cha\'s hands. Mr. Cha is watching Leader Ri\'s.'], [27, 'It would be natural to stop about now. Nobody has.'], [34, 'Mrs. Baek is clapping with her eyes closed.'], [41, 'Somebody has to be last, and nobody may be first.'], [48, 'What was the sentence?']];
  openOv(`<h2>Spontaneous applause</h2><div class="pic"></div><p class="cap"></p><div class="lvl"><b></b><i></i></div><div class="row"><button id="clap">Clap</button><button id="stop">Stop clapping</button></div>`);
  const pic = ov.querySelector('.pic'), bar = ov.querySelector('.lvl i'); const draw = () => pic.innerHTML = handsView(k, stops && quiet > 0 ? 5 : 0); draw();
  ov.querySelector('#clap').onclick = () => { k++; lv = Math.min(1, lv + .13); quiet = 0; Snd.clap(.35); draw(); };
  ov.querySelector('#stop').onclick = () => { stops++; S.hes++; quiet = 3; lv = Math.min(lv, .2); Snd.fx('click'); draw(); cap(['Five heads turn. You were only changing hands.', 'After you. No, after you.', 'Leader Ri claps a little louder, to cover the hole you made.'][Math.min(2, stops - 1)]); };
  ov.querySelector('#clap').focus({ preventScroll: true });
  while (t < 54) {
    await wait(100); lv = Math.max(0, lv - .014); if (quiet > 0) { quiet -= .1; if (quiet <= 0) draw(); } if (lv > .3) t += .1; else if (quiet <= 0 && lv < .12) { quiet = 3; if (!heard++) S.hes++; cap('People can hear you not clapping.'); draw(); }
    bar.style.width = lv * 100 + '%'; bar.className = lv > .3 ? '' : 'low'; if (Math.random() < .55) Snd.clap(.12);
    if (ci < caps.length && t >= caps[ci][0] && quiet <= 0) cap(caps[ci++][1]);
  }
  cap(''); ov.querySelector('h2').textContent = '“Thank you. And tonight there is plenty of electr'; Snd.fx('spk'); for (let i = 0; i < 24; i++) { Snd.clap(.15); await wait(100); }
  closeOv();
}

async function darkClimb() {
  let n = 0;
  const show = c => { openOv(`<h2></h2><div class="pic">${darkStairs(n)}</div><p class="cap">${c}</p>${btns(['Step', 'Long step'])}`); return choice(); };
  let c = 'It\'s darker than the yard. You\'ll have to count.';
  while (n < 9) {
    const long = await show(c); c = ['', 'One.', 'Two.', 'Three.', '', 'Five.', 'Six.', 'Seven.', 'Eight.', 'Nine.'];
    if (n === 3 && !long) { Snd.fx('knock'); n = 0; c = 'Your foot goes through where a step should be. You sit down hard, and start again from the bottom.'; continue; }
    if (long && n !== 3) { Snd.fx('click'); c = n === 2 ? 'You stop yourself. That would land you on the fourth.' : 'Too far. Your hand finds the rail, and you step back.'; continue; }
    n += long ? 2 : 1; Snd.fx('click'); c = c[Math.min(9, n)];
  }
  await wait(900); closeOv();
}

// Each difference you point out is corrected, in yesterday.
async function photoTask() {
  const v = { pak: 1, step: 1, num: 1, cup: 1 }, now = { pak: 0, step: 0, num: 0, cup: 0 };
  const said = { num: 'The banner has always said that. Look, so does yesterday\'s.', step: 'There was never any white paint. Somebody must have been worrying about the dark.', cup: 'One cup. Who would the other one have been for?', pak: 'Those are flowers. They were flowers yesterday, too. Look.' };
  openOv(`<h2>Find the differences</h2><div class="two"><figure><svg id="was" viewBox="0 0 480 324"></svg>Yesterday</figure><figure><svg id="is" viewBox="0 0 480 324"></svg>Today</figure></div><p class="cap">The photograph has been checked against itself. Tap anything that is different. There are 0 differences.</p><button id="sign">There are no differences</button>`);
  const draw = () => { ov.querySelector('#was').innerHTML = groupPhoto(v); ov.querySelector('#is').innerHTML = groupPhoto(now); ov.querySelectorAll('[data-d]').forEach(e => { if (v[e.dataset.d]) { e.setAttribute('tabindex', 0); e.setAttribute('role', 'button'); e.setAttribute('aria-label', 'Part of the photograph'); } e.onclick = () => hitD(e.dataset.d); e.onkeydown = k => { if (k.key === 'Enter') hitD(e.dataset.d); }; }); };
  const left = () => Object.values(v).filter(Boolean).length;
  const hitD = d => { if (!v[d]) return cap('No difference there.'); v[d] = 0; Snd.fx('peel'); draw(); cap(said[d] + (left() ? ' Please keep checking.' : ' That was the last of no differences.')); };
  draw();
  await new Promise(r => ov.querySelector('#sign').onclick = () => { if (!left()) return r(); Snd.fx('click'); cap(['', 'Correct! But you are still looking at something.', 'Correct! But please look again, until you are sure.', 'Correct! There are no differences, and you have not found all of them.', 'Correct! Please check anyway. It is only honest.'][left()]); });
  Snd.fx('ok'); closeOv();
}
