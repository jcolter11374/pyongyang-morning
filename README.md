# Pyongyang Morning

A satirical cozy game in six acts, for the browser.

- `pyongyang-morning/` is the whole game joined together. Its [README](pyongyang-morning/README.md) explains how it is built.
- `pyongyang-morning-act1/` to `pyongyang-morning-act6/` are the six acts. Each also plays alone.

To play, open `pyongyang-morning/index.html` in a browser. To change an act, edit its folder, then run `node build.mjs` inside `pyongyang-morning/`. Music is the exception: edit `pyongyang-morning/js/music.js`.

`docs/` is the copy that GitHub Pages serves. After changing the game, run `node publish.mjs` to refresh it.
