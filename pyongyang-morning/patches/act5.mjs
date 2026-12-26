export default [
  ['js/story5.js', `  umb: ['Your umbrella', () => S.dark`, `  letter: ['A letter', () => S.dark ? 'From Uncle Pak, to Eun-ji. It came back.' : 'It came back marked "no such sender". It is having a rest from being sent.'],\n  umb: ['Your umbrella', () => S.dark`],
  // The certificate says what it said when Bora stamped it in act four.
  ['js/story5.js', `'"With gratitude for the quilt, which is keeping a Special Guest warm." They have`, `'"With gratitude for your quilt, which was enjoyed by the Marshal." They have`],
  ['js/story5.js', `['Mr. Oh', '오 씨']`, `['Mr. Oh', '오 아저씨']`],
  ['js/story5.js', `['Mrs. Oh', '오 씨네']`, `['Mrs. Oh', '오 아주머니']`],
  // The Ohs' baby is a girl in acts two and six.
  ['js/story5.js', `We\\'ve explained it to him.`, `We\\'ve explained it to her.`],
  ['js/story5.js', `'He\\'s still asleep. Listen to that. Nothing.'`, `'She\\'s still asleep. Listen to that. Nothing.'`],
  ['js/story5.js', `'Shh. He\\'s asleep. It\\'s the loudspeaker that wakes him. This is the first time he\\'s slept through an evening.'`, `'Shh. She\\'s asleep. It\\'s the loudspeaker that wakes her. This is the first time she\\'s slept through an evening.'`],
  // Rooms, tasks and story for the whole window are in rooms/act5-*.js. These let the act's engine draw them.
  ['js/art.js', 'const HS = (id, label, s) =>', 'let HS = (id, label, s) =>'],
  ['js/game5.js', 'const fresh = () => ({', 'let fresh = () => ({'],
  ['js/game5.js', `const has = i => S.inv.includes(i), give = i =>`, `const has = i => S.inv.includes(i); let give = i =>`],
  ['js/game5.js', `S.inv.push(i); }, lose = i =>`, `S.inv.push(i); }; const lose = i =>`],
  ['js/story5.js', /const JOYS/g, 'let JOYS'],
  ['js/game5.js', `const joys = () => {`, `let joys = () => {`],
  ['js/game5.js', `<svg viewBox="0 0 1000 600" role="group" aria-label="\${sc.name[0]}">`, `<svg \${canvasOf()} role="group" aria-label="\${sc.name[0]}">`],
  ['js/game5.js', "transform:translate(${S.bx}px,${sc.y}px)${hide ? ';display:none' : ''}\" pointer-events=\"none\"><g class=\"bob\">${Who.bora(S.dark ? 1 : 0)}", "transform:translate(${boraX()}px,${boraY()}px)${hide ? ';display:none' : ''}\" pointer-events=\"none\">${gotArt()}<g class=\"bob\">${hero()}"],
  ['js/game5.js', `goal().map(k => mark(...sc.marks[k]))`, `goal().filter(k => sc.marks[k]).map(k => mark(...sc.marks[k]))`],
  ['js/game5.js', /const b = \$\('#bora'\), sc = SC\[S\.scene\];[\s\S]*?await wait\(480\);/g, "const b = $('#bora'), from = S.bx, at = Game.standAt(id); if (at) S.bx = at; b.style.transform = `translate(${boraX()}px,${boraY()}px)`; b.classList.add('walk'); follow(); await stroll(b, from); render(1);"],
  // Last night's card in the Marshal's tooth is what the form is about now.
  ['js/story5.js', `I only said it because it was true. I\\'d checked.', 'If you have to write it down, write it properly. Don\\'t put that I was shouting. I wasn\\'t shouting.'`, `I only said it because he was tired. You could see.', 'If you have to write it down, write it properly. Don\\'t put that I was laughing. I wasn\\'t laughing at him.'`],
  ['js/story5.js', `'They know he said it. They want to see if we\\'ll say so.'`, `'They know he said it. There were nine of us in that room, and a television. They want to see if we\\'ll say so.'`],
  // Comrade Jin talks while the two of them count stars
  ['js/story5.js', /return talkLoop\('jin', 'Forty-one\. Forty-two\.[\s\S]*?'\(Leave Jin to the stars\.\)'\)\.then\(async \(\) => \{ if/, "return (async () => { if (f.jstar) return say('jin', 'Go on. I\\'m still on the same one.'); f.jstar = 1; await say('jin', 'Forty-one. Forty-two. I\\'m counting stars. You don\\'t get to see them with everything lit. Come and look.'); await starTask([['Jin', 'Forty-three. Don\\'t tell anyone, or there\\'ll be a quota.'], ['Bora', 'Are you hungry?'], ['Jin', 'I\\'m a baker. It\\'s a kind of hungry where you know the recipe.'], ['Jin', 'Here. I made one real one, and miscounted it into my apron. Half\\'s yours.'], ['Bora', 'What did you put on your sheet, before I struck it out?'], ['Jin', 'You know what I put. You read it.'], ['Jin', 'It was good to write it down. I looked at it for a whole minute before you came.']]); render(1); give('bun'); Snd.fx('pop'); })().then(async () => { if"],
  // Ri walks up and down while Bora keeps the umbrella on the other side
  ['js/story5.js', /await say\('ri', 'Good\. Now\. Forty lanterns, four smiles[\s\S]*?taken away\.'\);/, "await sideTask([['Leader Ri', 'Good. Now. Forty lanterns, four smiles, two rows and one camera. That’s Lantern Night.'], ['Leader Ri', 'I have it written down in case it’s taken away.'], ['Leader Ri', 'You’ve brought an umbrella.'], ['Bora', 'It’s for the sunshine!'], ['Leader Ri', 'Good. There’s going to be a lot of it. It’s on the schedule.']]); render(1);"],
  // Jin's sums, along the empty hooks
  ['js/story5.js', "await say('jin', 'Forty. I make it forty. I\\'ve been doing this for twenty-two years, and numbers are like anybody. They like to be asked nicely.'); await say('min', 'But there\\'s twenty-four.'); await say('jin', 'There\\'s twenty-four, and there\\'s forty. You\\'ll need both, when you\\'re older.');", "await hookWalk([['Comrade Jin', 'Forty. I make it forty.'], ['Min-ho', 'But there’s twenty-four.'], ['Comrade Jin', 'I’ve been doing this for twenty-two years, and numbers are like anybody. They like to be asked nicely.'], ['Comrade Jin', 'There’s twenty-four, and there’s forty. You’ll need both, when you’re older.']]);"],
  // What Bora chose in the bakery and in the gift museum
  ['js/story5.js', `['They put it straight into a room!'`, `[S.f.croc ? 'A crocodile is wearing it!' : 'They put it straight into a room!'`],
  ['js/story5.js', `'It\\'s only pastry, this. Fold it, seal it, don\\'t open the oven. I\\'ll watch you do the first.'`, `S.f.word ? \`It\\'s only pastry, this. It\\'s to be more \${S.f.word}, the same as the bread. Fold it, seal it. I\\'ll watch you do the first.\` : 'It\\'s only pastry, this. Fold it, seal it, don\\'t open the oven. I\\'ll watch you do the first.'`],
];
