# Set pieces

One file each: `setpieces/<name>.js` (letters, digits and dashes), registering one function.

```js
SetPieces['my-piece'] = async kit => { …; return { stars: 3 }; };   // return what the act should remember
```

`setpieces/demo.js` is the smallest one that works. Open `index.html?set=demo` through a local web server (not file://) to play it; `?set=my-piece` plays yours. After changing act one's drawings or `kit-src.js`, run `node build.mjs`.

## What you are given

- `kit.draw(html)` fills the window. Use one `<svg viewBox="0 0 1000 562" preserveAspectRatio="xMidYMax slice">` (or a canvas) and paint well past its edges, because the window's shape changes.
- `kit.pad`: `x`, `y` (-1 to 1, stick, D-pad and arrow keys alike), `a` (A, Enter or Space held), `aNew` (just pressed). Read it every frame.
- `await kit.frames((dt, now) => done)` runs every frame until you return true. It gets dt 0 while someone is speaking. `await kit.wait(seconds)`.
- `kit.head('…')` headline, `kit.cap('…')` caption, `kit.count('3')` big number, `kit.moves([[id, icon, words], …], (id, pressed) => …)` buttons for mouse and touch, `await kit.button('Thank you')` one button to go on.
- `await kit.say('ri', 'One.', 'Two.')`, `await kit.ask('ri', 'Well?', ['Yes!', 'Of course!'])` gives the answer's number. Speakers: gran pak ri nabi ok cha baek bora spk un sung il, or add your own: `kit.people.han = { name: ['Corporal Han', '한 상등병'], bust: '<svg …>' }`.
- `kit.Snd`: `note(freq, at, length, volume, type)`, `now(d)`, `fx('ok' | 'pop' | 'peel' | 'creak' | 'knock' | 'click')`, `clap(volume)`. The music's beat: `Snd.band.now().t`.
- `kit.bag` carries what the act passes in. `kit.u()` is the scale for words; in CSS use `calc(18px*var(--u))`.
- `Kit`: `R P L C E G T` (drawing), `Who.gran()` and the other neighbors (feet at 0, 0), `person`, `hero()` (Bora; class `stroll` makes her walk), `kettle`, `cup`, `speaker`.
- `Leaders` (js/leaders.js): `art(id)` portrait 200 x 260, `svg(id, w, h, x, y)`, `img(id)` for a canvas, `stand(id)` whole man with his feet at 0, 0 (`.al` and `.ar` arms, `.head`; class `talk` on a parent moves his mouth), `face(id)`. Ids: `sung`, `il`, `un`. Use these drawings; don't make others.

The headline takes the top 75 units, the caption and buttons the bottom 110 (`kit.u()` times that, in pixels). On a wide, low window only about 385 of the 562 picture units show, from the bottom up. Keep faces and things that matter out from under the words: raise the floor, or leave out the caption.

## Rules

1. Check 960x370, 960x540, 731x411, 565x185, 1280x720, 1024x768 and 1920x1080. Look at the pictures yourself. Nothing overlaps, nothing is cut off, no empty bands, no pale boxes with a small picture inside, no ring around the chosen button.
2. Everything works with the stick and A alone, with the keyboard alone, and with the mouse alone. Nobody can get stuck, and a missed step is forgiven by the third try.
3. Real play, not one button pressed several times. Two to five minutes. No waiting for the sake of waiting.
4. The official ideology, played completely straight, drives the scene. The Party and the leaders are the joke; the neighbors, the soldiers and ordinary Americans never are. The game never explains or winks.
5. Real names and titles: Kim Il Sung, the Great Leader, the Eternal President; Kim Jong Il, the Dear Leader, the General; Respected Comrade Kim Jong Un, the Marshal. Present day: October 4 to 10, 2026. Real details are checked against a source.
6. No page errors. Remove your own listeners and timers when you finish. Styles go in `setpieces/<name>.css`, each rule starting with a class of your own.
7. Only touch your own files. Pictures and sounds are drawn or made in code; nothing is loaded from other sites.
