// Act two's story, rooms and tasks are in rooms/act2-*.js. These only let its engine draw them.
export default [
  ['js/act2.js', `which were enjoyed by a Special Guest." It is dated`, `which were enjoyed by the Marshal." It is dated`],
  ['js/engine.js', `<svg viewBox="0 0 1000 600" role="group"`, `<svg \${canvasOf()} role="group"`],
  ['js/engine.js', `transform:translate(\${S.bx}px,\${V.foot}px)" pointer-events="none"><g class="bob">`, `transform:translate(\${boraX()}px,\${boraY()}px)" pointer-events="none">\${gotArt()}<g class="bob">`],
  ['js/engine.js', `\${Who.bora()}\${S.temp < 12`, `\${hero()}\${S.temp < 12`],
  ['js/engine.js', `const b = $('#bora'); S.bx = act().spot(id) ?? S.bx;`, `const b = $('#bora'), from = S.bx; S.bx = act().spot(id) ?? S.bx;`],
  ['js/engine.js', "b.style.transform = `translate(${S.bx}px,${SCENES[S.scene].foot}px)`; b.classList.add('walk'); follow(); await wait(480);", "const at = Game.standAt(id); if (at) S.bx = at; b.style.transform = `translate(${boraX()}px,${boraY()}px)`; b.classList.add('walk'); follow(); await stroll(b, from); if (my === run) render(1);"],
  ['js/engine.js', `has = i => S.inv.includes(i), give = i =>`, `has = i => S.inv.includes(i); let give = i =>`],
  ['js/engine.js', `S.inv.push(i); }, lose = i =>`, `S.inv.push(i); }; const lose = i =>`],
  ['js/act2.js', `async function wt(k) {`, `var wt = async function (k) {`],
  ['js/act2.js', `ACTS[2] = { fresh,`, `var end = end2; ACTS[2] = { fresh,`],
  ['js/act2.js', `function end() {`, `function end2() {`]
];
