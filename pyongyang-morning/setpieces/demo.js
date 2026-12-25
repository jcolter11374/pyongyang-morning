// The smallest set piece there is: a picture for the whole window, the stick, a talk and a result. Try it with index.html?set=demo
SetPieces.demo = async kit => {
  const { R, G, hero, Who } = Kit; let x = 300, got = 0;
  kit.draw(`<svg viewBox="0 0 1000 562" preserveAspectRatio="xMidYMax slice">${R(-1000, -1000, 3000, 1420, '#a9c3cf') + R(-1000, 420, 3000, 900, '#c3b8a6') + G(640, 500, Leaders.stand('un')) + G(780, 500, Who.ri())}<g id="b">${hero()}</g></svg>`);
  const b = kit.box.querySelector('#b'); let way = 0; kit.head('Walk to the Marshal'); kit.cap('The stick, the arrows or the buttons.'); kit.moves([['l', '◀', 'Left'], ['r', '▶', 'Right']], (id, on) => way = on ? id === 'l' ? -1 : 1 : 0);
  await kit.frames(dt => { x = Math.max(60, x + (kit.pad.x || way) * 260 * dt); b.setAttribute('transform', `translate(${x} 520) scale(1.05)`); b.classList.toggle('stroll', !!(kit.pad.x || way)); return x > 540; });
  await kit.say('un', 'This is a floor.', 'It should be under the people at all times.'); got = await kit.ask('ri', 'Did you write that down?', ['Every word!', 'Every word, twice!', 'I have become the word!']);
  kit.moves([], () => 0); kit.head('A floor!'); kit.cap('It has always been there. Now it is known why.'); Kit && kit.Snd.fx('ok'); await kit.button('Thank you'); return { got };
};
