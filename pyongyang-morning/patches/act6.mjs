export default [
  ['js/game.js', `'"Cheerful."'], ['told'`, `'“Cheerful.”'], ['told'`],
  ['js/game.js', `'"It was me. I said it."']]`, `'“It was me. I said it.”']]`],
  ['js/game.js', `Say good evening to everyone (`, `Say good evening (`],
  // The post opened it and closed it again in act one.
  ['js/game.js', `It came back. It has never been opened.`, `It came back. You haven\\'t read it.`],
  ['js/game.js', `'"With gratitude, on behalf of a Special Guest." You carried`, `'"With gratitude for your quilt, which was enjoyed by a Special Guest." You carried`],
  ['js/tasks.js', `'With gratitude, on behalf'`, `'With gratitude for your quilt,'`],
  ['js/tasks.js', `'of a Special Guest'`, `'enjoyed by a Special Guest'`],
  ['js/game.js', `['Mr. Oh', '오 씨']`, `['Mr. Oh', '오 아저씨']`],
  ['js/game.js', `['Mrs. Oh', '오 씨 부인']`, `['Mrs. Oh', '오 아주머니']`],
  ['js/game.js', `wait for the Special Guest to take their seat.`, `wait for the Special Guest to take his seat.`],
  // Act one has twenty-three residents, "as always". The forty belongs to the film.
  ['js/game.js', `But the number is forty. It\\'s always forty. You start from the forty and work back.`, `But the number is forty. We were twenty-three this morning, as always. You start from the forty and work back.`],
  ['js/game.js', `They want a head count, to go on the film. Forty residents. I\\'ve signed`, `They want a head count, to go on the film. We\\'re twenty-three, as always, and the film would like forty. I\\'ve signed`],
  // Ri has been at it for twenty-six years in act five.
  ['js/game.js', `Eleven years I\\'ve had that form`, `Twenty-six years I\\'ve had that form`],
  ['js/game.js', `In eleven years nobody has turned it over.`, `In twenty-six years nobody has turned it over.`],
  // Bora has had the kite in the umbrella since act five, whatever went on the form.
  ['js/game.js', `note('Min-ho\\'s kite. It was left at your door.')`, `note('Min-ho\\'s kite. You have kept it dry.')`],
  ['js/game.js', `'It\\'s his. It was outside the door this morning, with the string wound up properly.', 'He asked me to keep it until there was wind.'`, `'It\\'s his. I\\'ve had it in the umbrella all this time.', 'He asked me to keep it until there was wind.'`],
  // Bora told Min-ho about the house in act five's blackout.
  ['js/game.js', `'What was in there? You never said.'`, `'Tell me again what was in there. I didn\\'t hear it properly the first time.'`],
  ['js/game.js', `'That man\\'s string is still on it. The man on the bench. He said it was too long for him.'`, `S.knows ? 'Uncle Pak\\'s string is still on it. He said it was too long for him.' : 'That man\\'s string is still on it. The man on the bench. He said it was too long for him.'`],
  // The Ohs gave Bora the cup in act two. The cap is still on its hook in act five.
  ['js/game.js', `'We\\'ll keep his cup where it was. We just wanted to know whose it was.'`, `'We\\'ll keep his cap where it was. We just wanted to know whose it was.'`],
  ['js/game.js', `'There was a cup in the sink. It was still wet. And a cap on the hook.'`, `'It\\'s about the cup we gave you. And the cap, on the hook behind the door.'`],
  ['js/game.js', `'We\\'ve been calling him Sorry. We say it whenever we use the cup.'`, `'We\\'ve been calling him Sorry. We say it whenever we dust the cap.'`],
  // The baby also slept through act five's blackout.
  ['js/game.js', `'She\\'s gone to sleep. She never sleeps. We thought she didn\\'t know how.'`, `'She\\'s gone to sleep again. Twice in one night. We thought she didn\\'t know how.'`],
  // Rooms, tasks and story for the whole window are in rooms/act6-*.js. These let the act's engine draw them.
  ['js/art.js', 'const HS = (id, label, s) =>', 'let HS = (id, label, s) =>'],
  ['js/game.js', 'const fresh = form => ({', 'let fresh = form => ({'],
  ['js/game.js', `const has = i => S.inv.includes(i), give = i =>`, `const has = i => S.inv.includes(i); let give = i =>`],
  ['js/game.js', `S.inv.push(i); }, lose = i =>`, `S.inv.push(i); }; const lose = i =>`],
  ['js/game.js', 'const bst = (w, c) =>', 'let bst = (w, c) =>'],
  ['js/roof.js', /\bFAR\b/g, 'LIT_FAR'],
  // The chair is the Marshal's, and the cat is the cat.
  ['js/game.js', /Special Guest/g, 'Marshal'],
  ['js/game.js', `['Marshals', '1, for the first time'], ['Lantern waves', 'All, together']`, `['The Marshal’s chair', 'Occupied, for the first time'], ['In your place', (S.f.dance || 100) + '% of the dance'], ['Hotel floors lit', '105 of 105'], ['Hotel guests', '0']`],
  ['js/game.js', `['Tears', 'Happy ones']`, `['Tears', 'In time, except for one']`],
  ['js/game.js', `['I went in the house on the hill. There\\'s nobody there.', ['…No. I don\\'t suppose there is.', 'All my life I\\'ve kept my voice down for them.']]`, `S.f.house === 0 ? ['Did you mind, about the house? That there\\'s nobody?', ['I\\'ve been turning it over all evening.', 'All my life I\\'ve kept my voice down for them.']] : ['I went in the house on the hill. There\\'s nobody there.', ['…No. I don\\'t suppose there is.', 'All my life I\\'ve kept my voice down for them.']]`],
  ['js/game.js', `await say('jin', 'That\\'s the lot, then. They even took the string.');`, `await say('jin', 'That\\'s the lot, then. They even took the string.', 'The hotel\\'s gone out as well. A hundred and five floors, and nobody had to be woken.');`],
  // the song is hummed, not clicked through
  ['js/game.js', /const lines = \[\['Grandma hums it\.[\s\S]*?await press\(b\.firstChild\); \}\n    await wait\(1800\);/, "await humTask(); render(1); $('#panel').innerHTML = ''; await wait(1200);"],
  // what was in the house is told while the kite goes up
  ['js/game.js', /const nob = \['Nobody\.'[\s\S]*?'\(Open the umbrella a little\.\)', nob\);/, ''],
  // Jin names the dishes while they're pushed together
  ['js/game.js', /await say\('jin', 'Evening\. Don\\'t lick anything\.', 'Buns, twelve[\s\S]*?photograph\.'\);/, "await say('jin', 'Evening. Don’t lick anything.');"],
  ['js/game.js', /await say\('jin', 'The director says that the table looks empty\. It isn\\'t empty[^\n]*?Give me a hand\.'\);/, "await say('jin', 'The director says that the table looks empty. Give me a hand.');"],
  ['js/game.js', /await say\('dir', 'I need a moon behind their heads\.[^\n]*?'Ours is on a pole\. Pull it up for me\?'\);/, "await say('dir', 'I need a moon behind their heads. Ours is on a pole. Pull it up for me?');"],
  ['js/game.js', /return say\('dir', 'Lovely\. That moon\\'s been over[^\n]*?from the front\.'\);/, "return;"],
  // The far lights are looked for from the roof, while people talk
  ['js/game.js', /let q = 'Are you cold\?';\n    for \(let i = 0; ; i\+\+\) \{[^\n]*\n/, () => `if (S.f.ninth) L2.splice(1, 0, [is('told') ? 'mrs' : 'min', 'There\\'s one by the metro that isn\\'t moving. That\\'ll be somebody doing fractions.']);
    if (!await ask('gran', 'Are you cold?', ['Stay a bit longer', 'Go down'])) { await cityTask(L2.flatMap(([w, ...l]) => l.map(t => [{ jin: 'Comrade Jin', mrs: 'Mrs. Oh', min: 'Min-ho', ri: 'Leader Ri', gran: 'Grandma' }[w], t]))); S.far = 12; render(1); await ask('gran', 'It\\'ll rain before light. I can smell it. Bring yours in with you, so it stays dry.', ['Go down']); }\n`],
];
