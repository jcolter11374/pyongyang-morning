// Everything audible is synthesised here. The music stays lovely whatever happens.
const Snd = {
  on: true, ctx: null, theme: 'lantern',
  init() {
    if (this.ctx) return;
    try {
      const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.out = c.createGain(); this.out.gain.value = this.on ? .8 : 0; this.out.connect(c.destination);
      this.mus = c.createGain(); this.mus.gain.value = .5; this.mus.connect(this.out);
      const buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.buf = buf;
      this.rainG = this.loop('lowpass', 1500); this.windG = this.loop('bandpass', 320); this.statG = this.loop('highpass', 2200);
      this.band = Music.band(c, this.mus, this.theme);
      setInterval(() => this.tick(), 120);
    } catch (e) { this.ctx = this.band = null; }
  },
  loop(type, f) {
    const c = this.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.buf; s.loop = true; fl.type = type; fl.frequency.value = f; g.gain.value = 0;
    s.connect(fl); fl.connect(g); g.connect(this.out); s.start(); return g;
  },
  lev(name, v, t = .6) { if (this.ctx) this[name].gain.setTargetAtTime(v, this.ctx.currentTime, t / 3); },
  toggle() { this.on = !this.on; this.init(); if (this.ctx) this.out.gain.value = this.on ? .8 : 0; return this.on; },
  note(f, at, len, v, type = 'triangle', dest) {
    if (!this.ctx) return;
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .012);
    g.gain.exponentialRampToValueAtTime(.0008, at + len); o.connect(g); g.connect(dest || this.out); o.start(at); o.stop(at + len + .05);
  },
  // The music itself is in music.js. A scene can ask for another theme with Snd.play('house').
  play(theme) { this.theme = theme; if (this.band) this.band.play(theme); },
  tick() { this.band.tick(); },
  now(d = 0) { return this.ctx ? this.ctx.currentTime + d : 0; },
  fx(k) {
    if (!this.ctx) return;
    const n = (f, d, l, v, t) => this.note(f, this.now(d), l, v, t);
    ({ ok: () => [784, 988, 1175, 1568].forEach((f, i) => n(f, i * .08, .5, .12)),
      pop: () => { n(500, 0, .09, .2, 'sine'); n(900, .05, .12, .15, 'sine'); },
      peel: () => { for (let i = 0; i < 6; i++) n(300 + i * 90, i * .03, .04, .06, 'sawtooth'); },
      creak: () => { for (let i = 0; i < 9; i++) n(170 + Math.sin(i) * 40 + i * 9, i * .05, .06, .06, 'sawtooth'); },
      knock: () => [0, .18, .36].forEach(d => { n(110, d, .12, .5, 'sine'); n(190, d, .05, .2, 'square'); }),
      click: () => n(140, 0, .05, .35, 'square'),
      gran: () => [330, 294, 311].forEach((f, i) => n(f, i * .1, .11, .07)),
      pak: () => [165, 147, 175].forEach((f, i) => n(f, i * .12, .13, .1)),
      ri: () => [440, 494, 440, 523].forEach((f, i) => n(f, i * .075, .08, .06)),
      spk: () => [523, 659, 784].forEach((f, i) => n(f, i * .16, .4, .09, 'square')),
      nabi: () => { n(620, 0, .2, .09); n(480, .15, .3, .09); },
      match: () => { this.lev('statG', .12, .05); setTimeout(() => this.lev('statG', 0, .3), 180); },
      ballad: () => [392, 466, 440, 349, 392].forEach((f, i) => n(f, i * .5, .9, .07, 'sine')) }[k] || (() => {}))();
  }
};
// ---- act six ----
Snd._fx = Snd.fx;
Snd.fx = function (k) {
  if (!this.ctx) return; const n = (f, d, l, v, t) => this.note(f, this.now(d), l, v, t);
  const m = { jin: () => [131, 123, 139].forEach((f, i) => n(f, i * .13, .14, .11)), min: () => [494, 440, 587].forEach((f, i) => n(f, i * .08, .09, .07)), oh: () => [262, 294, 262, 311].forEach((f, i) => n(f, i * .08, .09, .07)), bora: () => [523, 494, 523].forEach((f, i) => n(f, i * .09, .1, .07)),
    dir: () => [196, 220, 185].forEach((f, i) => n(f, i * .09, .1, .1, 'square')), prop: () => [349, 330, 370].forEach((f, i) => n(f, i * .09, .1, .07)), tap: () => n(1047, 0, .08, .08), tin: () => { n(1900, 0, .12, .1); n(2700, 0, .06, .05, 'square'); }, lights: () => [0, .5, .9].forEach((d, i) => { n(90 - i * 12, d, .2, .5, 'sine'); n(160, d, .05, .2, 'square'); }) }[k];
  m ? m() : this._fx(k);
};
Snd.tune = Music.tune;
// The same tune, slower, the way it went before it was borrowed. It is not part of the music, so it is heard when the music is off the air.
Snd.hum = function (part, voices) { if (this.ctx) Music.hum(this.ctx, this.out, part, voices); };
