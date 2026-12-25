// Changes act one needs when it is part of the joined game. Each is [file, text as it is in the separate act, text to use instead].
export default [
  ['js/game.js', `half kilo. You can tell by the label.'`, `half kilo. Everything’s free, dear, that’s socialism. Communism is when there’s some.'`],
  // In act two Min-ho has the string and no kite.
  ['js/game.js', `He says all he needs now is a hill.`, `He says all he needs now is a kite.`],
  // Rooms drawn for the whole window (rooms/act1-apartment.js, js/stage.js).
  ['js/game.js', `<svg viewBox="0 0 1000 600" role="group"`, `<svg \${canvasOf()} role="group"`],
  ['js/game.js', `transform:translate(\${S.bx}px,\${footY()}px)" pointer-events="none">`, `transform:translate(\${boraX()}px,\${boraY()}px)" pointer-events="none">\${gotArt()}`],
  ['js/game.js', `\${Who.bora()}\${S.temp < 12`, `\${hero()}\${S.temp < 12`],
  ['js/game.js', `const b = $('#bora'); S.bx = id`, `const b = $('#bora'), from = S.bx; S.bx = id`],
  ['js/game.js', "b.style.transform = `translate(${S.bx}px,${footY()}px)`; b.classList.add('walk'); follow(); await wait(480);", "const at = Game.standAt(id); if (at) S.bx = at; b.style.transform = `translate(${boraX()}px,${boraY()}px)`; b.classList.add('walk'); follow(); await stroll(b, from); if (my === run) render(1);"],
  ['js/game.js', `const has = i => S.inv.includes(i), give = i =>`, `let give = i =>`],
  ['js/game.js', `S.inv.push(i); }, lose = i =>`, `S.inv.push(i); }; const has = i => S.inv.includes(i), lose = i =>`],
  ['js/game.js', `S.land = 'steam'; S.bx = 440;`, `S.land = 'steam'; S.bx = seat();`],
  ['js/game.js', `temp: 11, bx: 330`, `temp: 11, bx: 420`],
  ['js/game.js', `temp: 4, bx: 330`, `temp: 4, bx: 420`],
  ['js/game.js', `S.temp = 9; S.bx = 440;`, `S.temp = 9; S.bx = seat();`],
  ['js/game.js', `scene: 'apt', temp: 5, bx: 430`, `scene: 'apt', temp: 5, bx: seat()`],
  ['js/art.js', `R(0, 250, 600, 90, '#c08f3f', 10) + stoveArt(230, 300)`, `R(-1500, 250, 3600, 900, '#c08f3f') + R(-1500, 250, 3600, 8, '#a87a38') + stoveArt(230, 300)`],
  // A shorter, quicker opening.
  ['js/game.js', `  if (S.day === 1) return [
`, `  if (S.day === 1) return [
    j('gm', 'Say good morning to Grandma', f.greeted, 'Mean it'),
`],
  ['js/game.js', `'Good girl. Exercises, then portraits, then tea. Then anything else, if there is anything else.'); return note('Today\\'s joys have been chosen for you! The loudspeaker is waiting to begin.');`, `'Good girl. Exercises, then portraits, then tea.'); return note('Today\\'s joys have been chosen for you! The loudspeaker is waiting.');`],
  ['js/game.js', `return note('Exercises complete! Now the portraits. They have been watching, and they are encouraged.');`, `return note('You have used up the energy from breakfast. As there was no breakfast, this is pure profit!');`],
  ['js/game.js', `'Portraits dusted! Inspection grade: Adequate. This took the correct amount of your morning.'`, `'Portraits dusted! Now fetch the kettle and the barley.'`],
  ['js/game.js', `  jar() {`, `  async jar() {`],
  ['js/game.js', `warm(10); Snd.fx('ok'); note('You got barley! (Certificate: "With gratitude for your barley, which was enjoyed by a Special Guest.")');`, `warm(10); await certificate(); note(S.f.kettle ? 'Kettle and barley! Show Grandma how well it is going.' : 'Now the kettle. It is on the stove.');`],
  ['js/game.js', `return note('You picked up the kettle! Now it needs barley, and water from the pump.');`, `return note(f.cert ? 'Kettle and barley! Show Grandma how well it is going.' : 'You picked up the kettle! Now the barley, from the jar.');`],
  ['js/game.js', `'Now, the stove. We\\'re out of matches. Don\\'t look so worried, everyone else has plenty. Everyone always has plenty.', 'Mrs. Baek at 301 will have some. She won\\'t say no, she\\'ll only say what she\\'s short of.', 'Here, a button off your grandfather\\'s coat. You never know who\\'s missing one.'`, `'We\\'re out of matches. Mrs. Baek at 301 will have some. Everyone always has plenty.', 'Here, a button off your grandfather\\'s coat. You never know who\\'s missing one.'`],
  ['js/game.js', `return note('You got a button! Every shortage is somebody\\'s opportunity to share.');`, `return note('You got a button! Now out of the door, to Mrs. Baek.');`],
  ['js/game.js', `'Good. Now, I\\'ve been keeping something back. It\\'s for a special guest.'`, `'Good. Now, I\\'ve been keeping something back. It never got as far as the jar.'`],
  ['js/game.js', `'Don\\'t look at me like that. I know perfectly well who it\\'s for.'`, `'Don\\'t look at me like that. The Marshal has had his.'`],
  // The courtyard, in the evening and on day two.
  ['js/game.js', `scene: 'yard', temp: 5, bx: 560`, `scene: 'yard', temp: 5, bx: yardAt(800) ?? 560`],
  ['js/game.js', `'Good evening, happy residents of Building 14! The harvest has been counted, and it is higher than the number.', 'You may respond as you feel.'`, `'Good evening, happy residents of Building 14! The harvest has been counted, and it is higher than the number.', 'Respected Comrade Kim Jong Un has said one word about it. The word was “Good”.', 'You may now respond as you feel.'`],
  ['js/game.js', `  if (S.dark) return f.blackout ? ['window'] : [];`, `  if (S.dark) return f.blackout ? ['window'] : [];
  if (c === 'mansu') return hillGoal();`],
  ['js/game.js', `    j('rat', 'Fetch the ration from the shop'`, `    ...(f.letter ? [j('man', 'Bow on Mansu Hill', f.mansu, 'Be looked down on, kindly')] : []),
    j('rat', 'Fetch the ration from the shop'`],
  ['js/game.js', `The shop will still have everything later.'); await go('shop', 170);`, `The shop will still have everything later.'); if (S.day === 1 && !f.mansu && Game.lying()) return D.climb(); await go('shop', 170);`],
  // The official line, in the apartment: the leaders by name and title, the Party, socialism, the revolution, and the US imperialists for whatever is broken.
  ['js/game.js', `'Good morning, happy residents of Building 14! Today\\'s weather is sunny. Tomorrow\\'s weather has also been approved.', 'Breakfast was delicious.'`, `'Good morning, happy residents of Building 14! Thanks to Respected Comrade Kim Jong Un, the sun has come up.', 'In the night, the US imperialists lowered the temperature of your apartment. Breakfast was delicious.'`],
  ['js/game.js', `['I slept in total happiness!', 'Happily, and also totally!', 'I dreamed of waking up here!']`, `['In the Marshal\\'s care!', 'Happily, like all the masses!', 'I dreamed about the Party!']`],
  ['js/game.js', `'Enjoy the morning exercises'`, `'Exercise for the revolution'`],
  ['js/game.js', `j('por', 'Dust the portraits', f.portraits, 'Dust the portraits')`, `j('por', 'Dust the leaders', f.portraits, 'Dust the leaders')`],
  ['js/game.js', `'A certificate. "With gratitude for your barley, which was enjoyed by a Special Guest."'`, `'A certificate. "With gratitude for your barley, which was enjoyed by Respected Comrade Kim Jong Un."'`],
  ['js/game.js', `'"With gratitude for your barley, which was enjoyed by a Special Guest." It has already been tea once.'`, `'"With gratitude for your barley, which was enjoyed by Respected Comrade Kim Jong Un." It has already been tea once.'`],
  ['js/game.js', `'It is the current year, as it has been for some time.'`, `'October, 2026. The years used to be counted from the Great Leader\\'s birth. That has been corrected, and has never happened.'`],
  ['js/game.js', `'The portraits are watching the weather. They agree with it.'`, `'The three leaders are watching the weather. It is doing as they said.'`],
  ['js/game.js', `'Say good morning to Grandma first! Then to them!'`, `'Say good morning to Grandma first! Then to them!'`],
  ['js/game.js', `'The portraits… straight. Not a mote. I\\'ll put Adequate.'`, `'The Great Leader, straight. The Dear Leader, straight. The Marshal… straight. I\\'ll put Adequate.'`],
  ['js/game.js', `Tea brewed! ★★★★★ The best tea ever made in this kettle today!`, `Tea brewed! ★★★★★ A great victory for socialist tea!`],
  ['js/game.js', `note(S.day === 2 ? 'Another dry morning. You can hear how dry it is.' : S.night ? 'Every light in the city is on. They are being kept together, on the hill, for safety.' : 'The city! On the hill is the People\\'s Fountain, which runs all day. It is enjoyed on the people\\'s behalf.');`, `S.look = (S.look || 0) + 1; note(S.day === 2 ? 'Another dry morning, as the Party foretold. You can hear how dry it is.' : S.night ? 'Every light in the city is on. They are being kept together, in the hotel, for safety.' : ['The Juche Tower! One stone for every day of the Great Leader\\'s first seventy years. The torch is never out, so you always know where the electricity is.', 'The Ryugyong Hotel! 105 floors, and not one complaint from a guest since 1987.', 'On the hill is the People\\'s Fountain, which runs all day. The Marshal enjoys it on the people\\'s behalf.'][(S.look - 1) % 3]);`],
  // Nobody is a "Special Guest" any more.
  ['js/game.js', `The Special Guest sends a certificate.`, `The Marshal sends a certificate.`],
  ['js/game.js', `It is reserved for a Special Guest, and we are all thrilled.`, `It is reserved for the Marshal, and we are all thrilled.`],
  ['js/tasks2.js', `That is the Special Guest\\'s 500 g.`, `That is the Marshal\\'s 500 g.`],
  ['js/tasks2.js', `The Special Guest is not a small half kilo.`, `The Marshal is not a small half kilo.`],
  ['js/tasks2.js', `round('Special Guest', 1, 760, 'The Special Guest is`, `round('The Marshal', 1, 760, 'The Marshal is`],
  // the talk by the candle happens while Grandma winds wool
  ['js/game.js', /await chat\('gran', \['Well\? Nobody[\s\S]*?Forty years\.'\]\]\]\);/, "await say('gran', 'Good. Hold your hands up. Nobody’s listening.'); await woolTask(); render(1);"],
  // the room is twenty-two degrees, and nobody's breath may show
  ['js/game.js', /const a = await ask\('ri', '…twenty-two degrees[\s\S]*?other form\.'\);/, "await breathTask([['Leader Ri', '…twenty-two degrees. So warm that you should both keep your coats on.'], ['Leader Ri', 'It was twenty-two in January, too. It’s been a very good year for it.'], ['Leader Ri', 'If anybody’s breath could be seen, I’d have to write it down. And then it would be cold.'], ['Leader Ri', 'You’re both very quiet. I’ll put “content”.']]); render(1);"],
  // Pak walks her along the building, and everybody waves
  ['js/game.js', /await say\('pak', 'I\\'ll just fold it up\. There\.'[^\n]*?Nobody asked me to\.'\);/, "await say('pak', 'I’ll just fold it up. There. I’ll walk you to the corner.'); await pakWalk([['Uncle Pak', 'It wants a stamp. Comrade Ok has them, at the People’s Shop.'], ['Uncle Pak', 'And take my sugar coupon. One lump. I hand it in every month, and one of these months it’ll work.'], ['Uncle Pak', 'Mind the fourth step in the lobby. I painted the edge white, so it shows in the dark. Nobody asked me to.']]); render(1);"],
  ['js/game.js', /await say\('ok', 'There\\'s your half kilo\.[^\n]*?Here\\'s his stamp\.'\);/, "await say('ok', 'There’s your half kilo. Hold it where people can see it.'); await ricePast([['Comrade Ok', 'Everything’s free, dear, that’s socialism. Communism is when there’s some.'], ['Comrade Ok', 'And Comrade Pak’s sugar coupon. No sugar this month. He sends it every month, and every month I put it on the spike.'], ['Comrade Ok', 'It’s a good coupon. Tell him it’s been very well looked after. Here’s his stamp.']]); render(1);"],
];
