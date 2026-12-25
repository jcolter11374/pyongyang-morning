# Pyongyang Morning, all six acts

`index.html` is the joined game: one title screen, an act list, one save.

- **The acts still live in their own folders**, `../pyongyang-morning-act1/` to `act6/`, each playable alone. Edit an act there, then run `node build.mjs` here and republish this folder. `js/act1.js` to `act6.js` and `css/act1.css` to `act6.css` are generated.
- `patches/actN.mjs` holds the few lines that only the joined game changes. If an act is edited under one of them, the build stops and names it.
- `js/music.js` is the music for every act: a song for each act, and the old tune hummed at the end of act six. Edit it here only. The build copies it into the act folders.
- `js/shell.js` holds the title screen, the save and `carry()`, which hands choices on: Pak's name (act two) to acts three and six, page five of the form (act five) to act six, warmth, hesitations, Pak's letter, the kite drawing, the loose tower lamp (act three) and what was said about the house (act four).
- The save is one localStorage key, `pyongyang-morning`.
- An act's own title screen is not shown here, only its picture. Its words before each act are in `ACTS` in `js/shell.js`.
- `rooms/actN-*.js` holds rooms drawn for the whole window, and the tasks redone to go with them. `build.mjs` adds them to the end of their act. All six acts are rebuilt this way. `js/stage.js` fills the window with such a room (an svg with `data-w`, its width) and moves the camera; `css/wide.css` holds its floating words and the opening's tasks. A task whose `#ov` has the class `own` reads the stick, keys and buttons itself from `Game.pad`.
- `js/pad.js` and `css/pad.css` hold the gamepad and keyboard controls, free walking, the Controls page and the layout for small landscape screens (made for a Retroid Pocket 5). They sit outside the acts and read each act through `bridge`, which `build.mjs` adds to it. A new task made of buttons, sliders or hold buttons works by itself. A task with a picture to rub, draw or tap on needs a line in `PLATES` in `pad.js`.
- Check changes at 731x411 and 640x330 as well as on a desktop screen.
