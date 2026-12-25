// Changes act one needs when it is part of the joined game. Each is [file, text as it is in the separate act, text to use instead].
export default [
  // In act two Min-ho has the string and no kite.
  ['js/game.js', `He says all he needs now is a hill.`, `He says all he needs now is a kite.`],
  // Rooms drawn for the whole window (rooms/act1-apartment.js, js/stage.js).
  ['js/game.js', `<svg viewBox="0 0 1000 600" role="group"`, `<svg \${canvasOf()} role="group"`],
  ['js/game.js', `transform:translate(\${S.bx}px,\${footY()}px)" pointer-events="none">`, `transform:translate(\${boraX()}px,\${boraY()}px)" pointer-events="none">\${gotArt()}`],
  ['js/game.js', `\${Who.bora()}\${S.temp < 12`, `\${hero()}\${S.temp < 12`],
  ['js/game.js', `const b = $('#bora'); S.bx = id`, `const b = $('#bora'), from = S.bx; S.bx = id`],
  ['js/game.js', "b.style.transform = `translate(${S.bx}px,${footY()}px)`; b.classList.add('walk'); follow(); await wait(480);", "if (inApt() && STAND[id]) S.bx = STAND[id] / AW * 1000; b.style.transform = `translate(${boraX()}px,${boraY()}px)`; b.classList.add('walk'); follow(); await stroll(b, from); if (my === run) render(1);"],
  ['js/game.js', `const has = i => S.inv.includes(i), give = i =>`, `let give = i =>`],
  ['js/game.js', `S.inv.push(i); }, lose = i =>`, `S.inv.push(i); }; const has = i => S.inv.includes(i), lose = i =>`],
  ['js/game.js', `S.land = 'steam'; S.bx = 440;`, `S.land = 'steam'; S.bx = seat();`],
  ['js/game.js', `S.temp = 9; S.bx = 440;`, `S.temp = 9; S.bx = seat();`],
  ['js/game.js', `scene: 'apt', temp: 5, bx: 430`, `scene: 'apt', temp: 5, bx: 520`],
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
  ['js/game.js', `return note('You got a button! Every shortage is somebody\\'s opportunity to share.');`, `return note('You got a button! Now out of the door, to Mrs. Baek.');`]
];
