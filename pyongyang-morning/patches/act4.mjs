export default [
  // There is a Teacher Yun in act three.
  ['js/game.js', `['Corporal Yun', '윤 하사']`, `['Corporal Han', '한 하사']`],
  ['js/game.js', `yun: 'Yun' }`, `yun: 'Han' }`],
  ['js/game.js', `Speak to Corporal Yun!`, `Speak to Corporal Han!`],
  ['js/game.js', `Corporal Yun\\'s sentry box`, `Corporal Han\\'s sentry box`],
  ['js/house.js', `HS('yun', 'Corporal Yun'`, `HS('yun', 'Corporal Han'`],
  // Everybody in act two says "he" for the Special Guest.
  ['js/game.js', `'I\\'ve not met them myself, you understand.`, `'I\\'ve not met him myself, you understand.`],
  ['js/game.js', `'I\\'ve not met them, mind.`, `'I\\'ve not met him, mind.`],
  ['js/game.js', `I mean, I know that they\\'re busy.`, `I mean, I know that he\\'s busy.`],
  ['js/game.js', `You can\\'t expect them to be hungry after a persimmon.`, `You can\\'t expect him to be hungry after a persimmon.`],
  // The guest has a name. In every file, wherever he is spoken of.
  ...['js/game.js', 'js/tasks.js', 'js/house.js'].flatMap(f => [[f, /\b([Tt])he (?:Special )?Guest\b/g, '$1he Marshal']]),
  ['js/tasks.js', /\ba Special Guest\b/g, 'the Marshal'],
  ['js/game.js', /\ba Special Guest\b/g, 'the Marshal'],
  // Rooms, tasks and story for the whole window are in rooms/act4-*.js. These let the act's engine draw them.
  ['js/art.js', 'const HS = (id, label, s) =>', 'let HS = (id, label, s) =>'],
  ['js/game.js', 'const fresh = () => ({', 'let fresh = () => ({'],
  ['js/game.js', `const has = i => S.inv.includes(i), give = i =>`, `const has = i => S.inv.includes(i); let give = i =>`],
  ['js/game.js', `S.inv.push(i); }, lose = i =>`, `S.inv.push(i); }; const lose = i =>`],
  ['js/game.js', `<svg viewBox="0 0 1000 600" role="group" aria-label="\${r.name || 'A quiet place'}">`, `<svg \${canvasOf()} role="group" aria-label="\${r.name || 'A quiet place'}">`],
  ['js/game.js', "style=\"transform:translate(${S.bx}px,${r.y}px)\" pointer-events=\"none\"><g class=\"bob\">${S.scene === 'back' ? sadBora() : Who.bora()}", "style=\"transform:translate(${boraX()}px,${boraY()}px)\" pointer-events=\"none\">${gotArt()}<g class=\"bob\">${S.scene === 'back' ? hero().replace(face(-112, 26), face(-112, 26, 1)) : hero()}"],
  ['js/game.js', `goal().map(k => mark(...r.m[k]))`, `goal().filter(k => r.m[k]).map(k => mark(...r.m[k]))`],
  ['js/game.js', "const b = $('#bora'); S.bx = spot(id) ?? S.bx;", "const b = $('#bora'), from = S.bx, at = Game.standAt(id); if (at) S.bx = at;"],
  ['js/game.js', "b.style.transform = `translate(${S.bx}px,${Rooms[S.scene].y}px)`; b.classList.add('walk'); follow(); } await wait(480); if (my !== run) return;", "b.style.transform = `translate(${boraX()}px,${boraY()}px)`; b.classList.add('walk'); follow(); await stroll(b, from); } if (my !== run) return; render(1);"],
  // the questions in the quiet room are asked while mending the quilt (rooms/act4-d-more.js)
  ['js/game.js', /const left = QUIET\.slice\(\); let n = 0, last = 0;[\s\S]*?(await say\('cook', 'Here\. Eat that[\s\S]*?Have the rest\.'\);)\s*\}\s*\}/, "const sewn = []; $('#panel').innerHTML = ''; const sit = await sewTask(sewn, 2); if (!sit) { $1 S.f.soup = 0; $('#panel').innerHTML = ''; await sewTask(sewn, 9); }"],
];
