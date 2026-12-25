// A copy of ../pyongyang-morning/js/music.js. Edit that one, then run its build.mjs.
// The music for all six acts. Each act has a song of its own. Act one's is the old tune, which comes back in act six, whole and then hummed.
// Nothing is recorded: each theme is worked out as a list of notes, and a band plays the list with the synthesised instruments below.
//
//   const band = Music.band(audioContext, outputNode, 'day');   band.tick() must be called about eight times a second.
//   band.play('house')          change theme; coming back to a theme picks it up at the part where it was left
//   band.wave(2.4, 2)           the plain tune, starting in exactly 2.4 seconds, twice through (act six's lantern wave)
//   Music.compile('day')        the notes themselves, for the listening page and for checking levels
//
// This is the only copy to edit. build.mjs puts copies in the separate acts' folders.
const Music = (() => {
  // ---- the old tune ----
  // Numbers are steps of the major scale: 1 is do, 8 is do again, 6, is the la below. One bar is four beats of three; a beat is written "first . last".
  // How late "last" falls (theme.off) turns the same notes into a lullaby (2/3), a skip (1/2) or a march (3/4).
  const TUNE = '5 . 6 8 . 6 5 . 3 5 . . 3 . 5 6 . 5 3 . 2 1 . . 2 . 3 5 . 6 8 . 9 8 . 6 5 . 3 2 . 3 1 . . . . .';
  const TUNES = {
    A: [TUNE, 'I IV I I I IV vi I V I IV IV I V I I'],
    // The same tune with small steps filled in.
    a: ['5 5 6 8 9 6 5 . 3 5 . 5 3 . 5 6 6 5 3 . 2 1 . 1 2 . 3 5 . 6 8 9 10 8 . 6 5 6 3 2 . 3 1 . . . . .', 'I vi I I I IV vi I V I IV IV I V I I'],
    // The middle, which goes up where the tune goes down.
    B: ['8 . 9 10 . 9 8 . 6 8 . . 6 . 8 9 . 8 6 . 5 3 . . 5 . 6 5 . 3 2 . 3 5 . . 6 . 5 3 . 5 2 . 3 2 . .', 'I I IV IV IV V vi I I I V V IV I V V'],
    // The tune's own steps, turned upside down. The nearest any of this comes to being sad.
    C: ['3 . 2 1 . 2 3 . 5 3 . . 2 . 1 6, . 1 2 . 3 2 . . 3 . 5 6 . 5 8 . 6 5 . . 5 . 3 2 . 3 1 . . . . .', 'vi vi I I ii IV V V I IV IV I I V I I'],
    // The players wait.
    '-': [Array(48).fill('.').join(' '), 'I I vi vi IV IV V V I I vi vi IV V I I']
  };
  // ---- the songs ----
  // Written with lengths: 5:1.5 is step 5 held for a beat and a half, #4 and b6 are bent notes, 5, is an octave lower, r is a rest. IV:2 is a chord lasting two beats.
  const SONGS = {
    // Act two: a polka that cannot stand still.
    polka: [`10:.25 #9:.25 10:.25 8:.25 5:1  10:.25 #9:.25 10:.25 8:.25 5:1  9:.5 9:.25 8:.25 7:.5 9:.5  8:.5 5:.5 10:1  10:.25 10:.25 #8:.5 6:.5 #8:.5  9:.25 10:.25 11:.5 9:1  7:.25 8:.25 9:.5 11:.5 7:.5  8:1 r:1
      10:.25 #9:.25 10:.25 8:.25 5:1  10:.25 #9:.25 10:.25 8:.25 5:1  11:.5 11:.25 10:.25 9:.5 11:.5  10:.5 8:.5 12:1  12:.25 12:.25 #11:.5 9:.5 #11:.5  12:1 7:1  12:.5 11:.25 10:.25 9:.5 7:.5  8:.5 8:.5 8:1`,
      'I:4 V7:2 I:2 VI:2 ii:2 V7:2 I:2  I:4 ii:2 I:2 II:2 V:2 V7:2 I:2'],
    trio: ['3:1.5 4:.5 5:2 8:1.5 7:.5 6:2 9:1.5 8:.5 7:1 6:1 5:1 #4:.5 4:.5 3:2  3:1.5 4:.5 5:2 10:1.5 9:.5 8:1 6:1 4:1 6:1 5:1 3:1 2:1 7,:1 1:2',
      'I:6 IV:2 II:2 V:2 V7:2 I:2  I:6 vi:2 IV:2 I:2 V7:2 I:2'],
    gallop: ['6:.5 6:.25 7:.25 8:.5 6:.5 10:1 8:1 9:.5 9:.25 10:.25 11:.5 9:.5 10:2 10:.5 10:.25 9:.25 8:.5 10:.5 9:.5 8:.5 7:1 #5:.5 6:.5 7:.5 #5:.5 6:1 r:1', 'vi:4 ii:2 vi:4 ii:1 III:3 vi:2'],
    // Act three: a counting song with gaps for the stones, a work song, and the kite.
    count: ['1:.5 1:.5 2:.5 2:.5 3:1 r:1  3:.5 3:.5 4:.5 4:.5 5:1 r:1  6:.5 5:.5 4:.5 3:.5 4:1 2:1  5:1 5:.5 5:.5 5:1 r:1  1:.5 1:.5 2:.5 2:.5 3:1 r:1  3:.5 3:.5 4:.5 4:.5 5:1 r:1  8:.5 7:.5 6:.5 5:.5 4:.5 3:.5 2:.5 7,:.5  1:1 1:.5 1:.5 1:1 r:1',
      'I:8 IV:2 ii:2 V:4  I:8 I:1 IV:1 ii:1 V:1 I:4'],
    haul: ['6:1.5 5:.5 6:1 3:1  5:1.5 4:.5 3:2  4:1.5 3:.5 4:1 2:1  3:3 r:1  6:1.5 7:.5 8:1 6:1  7:1 5:1 3:2  2:1 3:1 4:1 #5:1  6:3 r:1', 'vi:4 iii:4 ii:4 iii:4 vi:4 iii:4 ii:3 III:1 vi:4'],
    kite: ['5:1 8:3  7:1 9:1 5:2  6:1 10:3  9:1.5 8:.5 9:2  11:1 10:1 8:2  10:1 9:1 6:2  7:1 8:1 9:1 7:1  8:4', 'I:4 V:4 vi:4 V:4 IV:4 ii:4 V:4 I:4'],
    // Act four, outside: five steps to the bar, so there is always one more than you were ready for.
    climb: ['2:3 4:2  6:4 5:1  4:2 5:1 3:2  2:5  2:3 6:2  8:3 7:2  6:2 7:1 5:2  6:5', 'ii:10 IV:3 I:2 ii:5 ii:5 IV:3 V:2 ii:2 V:3 vi:5'],
    ridge: ['9:1 10:1 11:1 10:1 9:1  8:2 9:1 6:2  7:1 8:1 9:1 8:1 7:1  5:3 r:2  4:1 5:1 6:1 5:1 4:1  8:2 6:1 4:2  5:2 4:1 3:2  2:5', 'ii:5 IV:5 V:10 IV:10 I:5 ii:5'],
    // Act four, indoors: a waltz in a minor key, all sighs and good manners.
    waltz: ['10:2 9:1 8:2 7:1 #5:1 6:1 7:1 6:3  11:2 10:1 9:2 8:1 7:1 8:1 9:1 #5:3  10:2 9:1 8:2 7:1 6:1 7:1 8:1 11:3  10:1 #9:1 10:1 8:2 6:1 7:1 8:1 #5:1 6:3', 'vi:6 III:3 vi:3 ii:6 III7:3 III:3 vi:6 IV:3 ii:3 vi:6 III7:3 vi:3'],
    ballroom: ['5:3 10:2 9:1 8:1 7:1 8:1 6:3  4:3 9:2 8:1 7:1 6:1 7:1 5:3  5:3 10:2 8:1 11:2 9:1 6:3  b6:2 8:1 10:2 8:1 9:1 8:1 7:1 8:3', 'I:9 IV:3 ii:6 V:6 I:6 ii:3 IV:3 iv:3 I:3 V7:3 I:3'],
    dust: ['10:3 9:3 8:3 7:3 8:1 10:1 13:1 12:3 11:1 9:1 7:1 #5:3', 'vi:3 V:3 IV:3 III:3 vi:3 I:3 V7:3 III:3'],
    // Act five: a march for brass, a part where everyone is cross, and a tender part played because it says so.
    march: ['1:.75 1:.25 3:1 5:1 3:1  8:2 7:.5 6:.5 5:1  6:.75 6:.25 4:1 8:1 6:1  5:3 r:1  #4:.75 5:.25 6:1 2:1 #4:1  5:2 7:.5 6:.5 5:1  4:.75 4:.25 3:1 2:1 7,:1  1:3 r:1', 'I:8 IV:4 I:4 II:4 V:4 V7:4 I:4'],
    cross: ['10:.5 10:.5 10:.5 r:.5 6:1 r:1  9:.5 9:.5 9:.5 r:.5 #5:1 r:1  8:.5 8:.5 7:.5 7:.5 6:1 8:1  7:3 r:1  12:.5 12:.5 12:.5 r:.5 8:1 r:1  11:.5 11:.5 11:.5 r:.5 9:1 r:1  8:1 9:1 #11:1 9:1  12:3 r:1', 'vi:4 III7:4 vi:4 III:4 I:4 ii:4 II7:4 V:4'],
    tender: ['3:3 2:1 1:2 5:2 6:3 5:1 5:2 3:2 4:3 3:1 2:2 6:2 5:2 #4:2 5:4  3:3 2:1 1:2 5:2 8:3 7:1 7:2 6:2 6:2 4:2 5:2 3:2 2:2 7,:2 1:4', 'I:8 IV:4 I:4 ii:8 V:2 II:2 V:4  I:8 vi:4 III:2 vi:2 IV:4 I:4 V7:4 I:4'],
    // Act six: a hymn to nobody in particular, and a dance in threes.
    hymn: ['1:2 3:1 2:1  5:3 5:1  6:2 8:1 6:1  5:4  4:2 6:1 4:1  3:2 5:1 3:1  2:1.5 3:.5 #4:1 2:1  5:4  8:2 7:1 6:1  7:2 3:2  6:2 5:1 4:1  5:2 1:2  4:1 5:1 6:1 8:1  10:2 8:2  9:2 7:2  8:4', 'I:4 V:4 IV:4 I:4 IV:4 I:4 II:4 V:4  vi:4 iii:4 IV:4 I:4 ii:2 IV:2 I:4 V:4 I:4'],
    dance: ['6 . . 6 5 3 6 . . 10 . . 9 10 9 8 6 . 8 . . 6 . . 3 . . 3 5 6 8 . . 6 . . 5 6 5 3 2 . 3 . . . . . 10 . . 10 9 8 9 . . 6 . . 8 9 8 6 5 . 6 . . 3 . . 5 . . 6 8 9 10 . 9 8 . 6 8 . . 7 . . 6 . . . . .', 'vi:4 V:1 IV:3 vi:2 IV:2 I:1 V:1 vi:2 I:2 V:1 ii:1 IV:1 I:1 vi:2 V:2 I:1 IV:2 III:1 vi:2'],
    // The old tune, as it is in act one.
    old: [TUNE, 'I IV I I I IV vi I V I IV IV I V I I'],
    // Nobody has the tune.
    vamp: ['r:16', 'I:4 vi:4 ii:4 V:4'], dark: ['r:16', 'vi:4 ii:4 III:4 vi:4'], five: ['r:20', 'ii:10 IV:5 ii:5'], threes: ['r:12', 'vi:6 III:3 vi:3']
  };
  const DEG = [0, 0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21], CHORD = { I: [0, 4, 7], ii: [2, 5, 9], iii: [4, 7, 11], IV: [5, 9, 0], V: [7, 11, 2], vi: [9, 0, 4], II: [2, 6, 9], III: [4, 8, 11], VI: [9, 1, 4], iv: [5, 8, 0], V7: [7, 11, 5], II7: [2, 6, 0], III7: [4, 8, 2] };
  const semis = d => DEG[parseInt(d.replace(/^[#b]/, ''))] + ({ '#': 1, b: -1 }[d[0]] || 0) - (d.endsWith(',') ? 12 : 0), hz = m => 440 * 2 ** ((m - 69) / 12);

  // ---- the instruments ----
  // w: strength of each harmonic. pluck: dies away by itself; otherwise it is held (a: attack, r: release). vib: wobble in cents. wet: echo of the room.
  const INST = {
    box: { w: [1, 0, 0, .2, 0, .05], pluck: 1.5, v: .17, pan: .1, wet: .3 },
    tri: { w: [1, .27, .11, .02, .04, 0, .02], pluck: 1.4, v: .15, pan: 0, wet: .2 },
    glock: { w: [1, 0, .12, 0, 0, .1], pluck: .9, v: .1, pan: .3, wet: .35 },
    pizz: { w: [1, .5, .25, .12, .06], pluck: .5, v: .25, pan: -.2, wet: .2 },
    harp: { w: [1, .45, .2, .1, .05], pluck: 1.1, v: .1, pan: -.3, wet: .3 },
    spinet: { w: [1, .8, .75, .55, .5, .4, .3, .25, .2, .15, .1], pluck: .95, v: .15, pan: -.15, wet: .45, lp: 5200 },
    flute: { w: [1, .22, .07, .02], a: .05, r: .12, v: .12, pan: -.12, wet: .3, vib: 9, rate: 5 },
    recorder: { w: [1, .05, .22, .02, .07], a: .025, r: .05, v: .1, pan: -.2, wet: .15 },
    recorder2: { w: [1, .06, .25, .02, .08], a: .035, r: .06, v: .08, pan: .3, wet: .15, cents: 9 },
    reed: { w: [1, .6, .5, .38, .3, .2, .14, .1, .06], a: .04, r: .07, v: .1, pan: .22, wet: .15, lp: 2600, two: 11 },
    string: { w: [1, .55, .4, .3, .22, .16, .11, .08, .06], a: .18, r: .35, v: .075, pan: -.25, wet: .4, lp: 2300, two: 9, vib: 5, rate: 5.3 },
    choir: { w: [1, .55, .2, .26, .3, .1, .04, .03], a: .14, r: .3, v: .1, pan: 0, wet: .5, lp: 2700, two: 14, vib: 12, rate: 4.6 },
    brass: { w: [1, .85, .7, .52, .38, .26, .18, .12, .07], a: .035, r: .09, v: .1, pan: .15, wet: .25, lp: 3000 },
    horn: { w: [1, .6, .3, .14, .06], a: .06, r: .14, v: .11, pan: -.3, wet: .3 },
    tuba: { w: [1, .6, .3, .14, .06], a: .02, r: .06, v: .19, pan: 0, wet: .1 },
    bass: { w: [1, .25, .08], pluck: .95, v: .2, pan: 0, wet: .1 }
  };
  // Drums are a burst of noise, a falling thump, or both.
  const DRUM = {
    boom: { sine: [92, 46], len: .3, v: .42 }, timp: { sine: [104, 88], len: .8, v: .3, wet: .3 }, snare: { noise: ['bandpass', 1900, .6], len: .11, v: .2, sine: [210, 170], sv: .07 },
    brush: { noise: ['highpass', 5200, .7], len: .05, v: .07 }, crash: { noise: ['highpass', 4200, .5], len: 1.5, v: .13, wet: .3 }, clap: { noise: ['bandpass', 1300, 1.2], len: .09, v: .2, wet: .25 },
    clink: { sine: [2350, 2290], len: .07, v: .08, noise: ['bandpass', 3400, 5], nv: .2 }, stone: { sine: [420, 260], len: .09, v: .2, noise: ['bandpass', 900, 2], nv: .3 }, wood: { sine: [980, 940], len: .06, v: .16 }, tick: { sine: [1500, 1480], len: .04, v: .12 }, baton: { sine: [1240, 1150], len: .07, v: .5, wet: .3 }
  };
  // For the old tune: one bar, twelve slots to four beats: three to a beat. The last slot of each beat swings with the tune. A capital is louder.
  const BEATS = {
    soft: { brush: '..x..x..x..x' }, step: { wood: 'x.....x.....', brush: '..x..x..x..x' }, skip: { boom: 'x.....x.....', brush: '...x.....x..', wood: '..x..x..x..x' },
    parade: { boom: 'X.....X.....', snare: '..xX....xX.x', brush: 'x..x..x..x..' }, school: { snare: 'x.xx..x.xx.x', boom: 'X.....X.....' }, stones: { stone: 'X.....x.....', clink: '...X..x..X.x' },
    waltz: { brush: '.xx.xx.xx.xx' }, big: { boom: 'X..x..X..x..', snare: '..xX.x..xX.x', brush: 'x.xx.xx.xx.x' }, huge: { timp: 'X..x..X..xxx', boom: 'X.....X.....', snare: '..xX.x..xXxx', clap: '...X.....X..' }, tap: { baton: 'X..X..X..X..' }, count: { tick: 'x..x..x..x..' }
  };

  // The songs' own drums. One bar each, cut into as many equal slots as there are letters.
  const BARS = {
    polka: { boom: 'X...', wood: '..x.', brush: '..xx' }, trot: { wood: 'x.xxx.x.' }, trill: { snare: 'X.xxX.xx', boom: 'X...X...' },
    answer: { stone: '......X.', clink: '......xX' }, heave: { stone: 'X.....x.', clink: '..X...X.', boom: 'x.......' }, class: { boom: 'X...X...', snare: '..x...xx', stone: '......X.', clink: '......xX' },
    five: { wood: 'x..x.', brush: '.xx.x' }, three: { brush: '.xx' }, ticker: { wood: 'x..', tick: '.xx' },
    march: { boom: 'X.......X.......', snare: 'x...X.xxx...X.xx' }, strut: { boom: 'X.......X...X...', snare: 'x...x.xxx...X.xx', brush: '..x...x...x...x.' }, tapping: { wood: 'x...x...', tick: 'X.X.X.X.' },
    slow: { timp: 'X......x', brush: '..x...x.' }, vast: { timp: 'X...X.xx', boom: 'X...X...', snare: '..X...Xx' }, janggu: { boom: 'X..x..X.xx..', wood: '..x..x.x..xx', clap: '...X.....X..' }, folk: { boom: 'X..x..X.xx..', wood: '..x..x.x..xx' }
  };

  // ---- the themes ----
  // Each part is [tune, who plays what, options]. beat: seconds in a beat. key: the note called do. Options: up (semitones), v (loudness), beats (stop short).
  // "lead.box/flute" gives the tune to the box the first time through the theme and the flute the next, so it takes twice the theme's length to repeat exactly.
  // lead: the tune. alto: the same shape, lower. round: the tune again, a bar late. bass, chord and drum: how, then who. hold: long notes. bell: the first note of each bar.
  const T = {
    // Act one. A music box on a windowsill. The first time round it is the tune just as it always was.
    day: { name: 'A Perfect Day', act: 1, beat: .81, off: 2 / 3, key: 72, gain: 1, parts: [
      ['A', 'lead.tri bass.walk.bass'], ['A', 'lead.tri bass.walk.bass hold.string', { v: .95 }], ['B', 'lead.flute bass.walk.bass chord.roll.harp'], ['A', 'lead.box/flute bass.walk.bass chord.roll.harp drum.soft'],
      ['-', 'chord.roll.harp bass.long.bass', { v: .8 }], ['C', 'lead.box/tri hold.string bass.long.bass', { v: .9 }], ['a', 'lead.flute/box alto.pizz bass.walk.bass chord.roll.harp'], ['B', 'lead.tri/flute hold.string bass.walk.bass drum.soft'],
      ['A', 'lead.box round.flute bass.long.bass', { v: .95 }], ['-', 'hold.string bell.glock bass.long.bass', { v: .7 }], ['C', 'lead.flute chord.roll.harp bass.long.bass', { v: .9 }], ['a', 'lead.tri/box alto.flute bass.walk.bass chord.roll.harp drum.soft'],
      ['B', 'lead.box/tri bass.walk.bass chord.pluck.pizz', { v: .9 }], ['A', 'lead.flute/box alto.pizz hold.string bass.walk.bass chord.roll.harp drum.soft'], ['-', 'bell.box bass.long.bass', { v: .6 }]] },
    // Act two. An accordion that has been told somebody is coming.
    guest: { name: 'The Special Guest', act: 2, beat: .45, off: .5, bar: 2, key: 74, gain: .93, parts: [
      ['vamp', 'chord.oom.reed bass.oom.tuba drum.polka', { beats: 8, v: .8 }], ['polka', 'lead.reed bass.oom.tuba chord.oom.pizz drum.polka'], ['trio', 'lead.flute/tri alto.reed bass.oom.tuba chord.oom.pizz drum.polka', { up: 5, low: 1, v: .95 }], ['polka', 'lead.reed/flute bell.glock bass.oom.tuba chord.oom.pizz drum.polka'],
      ['gallop', 'lead.pizz/reed bass.oom.bass chord.oom.pizz drum.trot', { v: .9 }], ['gallop', 'lead.reed/flute alto.pizz bass.oom.tuba chord.oom.pizz drum.trot'], ['vamp', 'fan.horn bass.oom.tuba drum.trill', { beats: 8, v: .9 }], ['trio', 'lead.horn/reed hold.string bass.oom.bass chord.roll.harp', { up: 5, low: 1, v: .85 }],
      ['vamp', 'chord.oom.pizz bass.oom.bass', { v: .7 }], ['polka', 'lead.pizz/tri bass.oom.bass drum.trot', { v: .85 }], ['trio', 'lead.reed up.flute alto.horn bass.oom.tuba chord.oom.pizz drum.polka', { up: 5, low: 1 }], ['gallop', 'lead.flute/pizz hold.string bass.oom.bass drum.trot', { v: .9 }], ['polka', 'lead.reed lead.flute bell.glock bass.oom.tuba chord.oom.pizz drum.trill'], ['gallop', 'lead.horn/flute hold.string chord.roll.harp bass.long.bass', { low: 1, v: .8 }], ['trio', 'lead.flute/reed alto.pizz bass.oom.bass chord.oom.pizz drum.trot', { up: 5, low: 1, v: .85 }], ['polka', 'lead.reed alto.reed up.glock bass.oom.tuba chord.oom.pizz drum.polka', { up: 2 }], ['vamp', 'bell.glock bass.long.bass', { beats: 8, v: .65 }]] },
    // Act three. School recorders, nearly together, and somebody moving stones.
    school: { name: 'Happy Volunteers', act: 3, beat: .46, off: .5, bar: 4, key: 77, gain: 1, parts: [
      ['vamp', 'drum.class', { beats: 8, v: .8 }], ['count', 'lead.recorder lead.recorder2 drum.answer'], ['count', 'lead.recorder lead.recorder2 bass.two.tuba chord.back.pizz drum.class'], ['haul', 'lead.horn/reed bass.two.bass drum.heave', { low: 1, v: .95 }], ['haul', 'lead.reed/horn alto.horn bass.two.tuba drum.heave', { low: 1 }],
      ['count', 'lead.recorder alto.recorder2 bass.two.tuba chord.back.pizz drum.class'], ['vamp', 'chord.roll.harp bass.long.bass', { beats: 8, v: .75 }], ['kite', 'lead.flute chord.roll.harp bass.long.bass', { v: .85 }], ['kite', 'lead.flute/box hold.string chord.roll.harp bass.long.bass', { v: .85 }], ['dark', 'bass.two.bass drum.heave', { v: .8 }],
      ['haul', 'lead.pizz/tri bass.two.bass drum.heave', { low: 1, v: .9 }], ['count', 'lead.glock/box bass.two.pizz drum.answer', { v: .85 }], ['count', 'lead.recorder lead.recorder2 alto.reed bell.glock bass.two.tuba chord.back.pizz drum.class', { up: 2 }], ['kite', 'lead.recorder/flute hold.string bass.two.bass chord.roll.harp', { v: .85 }], ['vamp', 'drum.answer bass.long.bass', { beats: 8, v: .7 }]] },
    // Act four, going up. Careful feet, and a parcel.
    hill: { name: 'The House on the Hill: the climb', act: 4, beat: .5, off: .5, bar: 5, key: 65, gain: 1, parts: [
      ['five', 'bass.steps.pizz drum.five', { beats: 10, v: .8 }], ['climb', 'lead.horn bass.steps.pizz'], ['climb', 'lead.flute/horn bass.steps.pizz hold.string drum.five'], ['ridge', 'lead.flute bass.steps.pizz chord.roll.harp drum.five', { v: .9 }], ['five', 'bell.glock hold.string bass.long.bass', { v: .7 }],
      ['ridge', 'lead.box/flute bass.steps.harp hold.string', { v: .85 }], ['climb', 'lead.horn up.flute alto.string bass.steps.pizz drum.five', { up: 3 }], ['five', 'bass.steps.pizz', { beats: 10, v: .7 }]] },
    // Act four, indoors. A waltz for rooms with nobody in them.
    house: { name: 'The House on the Hill: indoors', act: 4, beat: .5, off: .5, bar: 3, key: 70, gain: 1, wet: 1.9, parts: [
      ['threes', 'bass.one.bass chord.after.spinet', { beats: 6, v: .8 }], ['waltz', 'lead.spinet bass.one.bass chord.after.spinet'], ['ballroom', 'lead.string/flute bass.one.bass chord.after.harp hold.string', { v: .95 }], ['waltz', 'lead.flute/spinet bass.one.bass chord.after.spinet drum.three', { v: .95 }], ['dust', 'lead.box bass.long.bass', { v: .8 }],
      ['dust', 'lead.box hold.string bass.long.bass', { v: .8 }], ['ballroom', 'lead.spinet/string alto.flute hold.string bass.one.bass chord.after.harp drum.three'], ['threes', 'drum.ticker', { v: .8 }], ['waltz', 'lead.spinet lead.string bass.one.bass chord.after.spinet drum.three'], ['dust', 'lead.glock/box bass.one.bass', { v: .7 }]] },
    // Act five. A marching band that is stopped, tapped at, and started again from the top with more people in it.
    rehearsal: { name: 'The Rehearsal', act: 5, beat: .5, off: .5, bar: 4, key: 70, gain: 1, parts: [
      ['vamp', 'drum.tap', { beats: 4, v: .7 }], ['march', 'lead.brass bass.two.tuba drum.march', { beats: 15 }], ['vamp', '', { beats: 3 }], ['vamp', 'drum.tap', { beats: 4, v: .7 }], ['march', 'lead.brass alto.horn bass.two.tuba chord.back.pizz drum.march'], ['cross', 'lead.brass/reed alto.horn bass.two.tuba drum.strut'], ['march', 'lead.brass/flute bell.glock alto.horn bass.two.tuba chord.back.pizz drum.march'],
      ['vamp', 'drum.tapping', { beats: 8, v: .8 }], ['tender', 'lead.horn/flute hold.string bass.long.bass drum.tapping', { up: 5, v: .85 }], ['cross', 'lead.pizz/horn bass.two.pizz drum.tapping', { v: .85 }], ['march', 'lead.flute/recorder bass.two.bass chord.back.pizz drum.tapping', { v: .85, beats: 27 }], ['vamp', '', { beats: 3 }], ['vamp', 'drum.tap', { beats: 4, v: .7 }],
      ['cross', 'lead.brass lead.reed alto.horn bass.two.tuba drum.strut'], ['tender', 'lead.brass lead.reed up.flute hold.choir bass.two.tuba chord.back.horn drum.strut', { up: 5, low: 1 }], ['march', 'lead.brass lead.reed up.flute alto.horn hold.choir bass.two.tuba chord.back.pizz drum.strut'], ['vamp', 'bass.long.bass hold.string', { v: .6 }]] },
    // Act six. Everybody, all at once, and one step higher whenever it seems to be over. Just before the end they reach for the old tune.
    lantern: { name: 'Lantern Night', act: 6, beat: .66, off: 2 / 3, bar: 4, key: 67, gain: 1, parts: [
      ['vamp', 'drum.vast bass.long.tuba hold.string', { beats: 8, v: .8 }], ['hymn', 'lead.brass alto.horn hold.string bass.two.tuba drum.slow'], ['dance', 'lead.reed/flute bass.oom.bass chord.pluck.pizz drum.folk'], ['dance', 'lead.reed up.flute alto.pizz bass.oom.tuba hold.string drum.janggu'], ['hymn', 'lead.choir up.glock alto.horn hold.string bass.two.tuba drum.vast', { up: 1 }],
      ['vamp', 'chord.roll.harp bass.long.bass', { beats: 8, v: .7, up: 1 }], ['hymn', 'lead.flute/horn chord.roll.harp hold.string bass.long.bass', { up: 1, v: .8 }], ['dance', 'lead.recorder/reed alto.reed bass.oom.tuba chord.pluck.pizz drum.janggu', { up: 2 }], ['old', 'lead.choir lead.brass bell.glock hold.string bass.oom.tuba drum.vast', { up: 3 }], ['hymn', 'lead.brass lead.choir up.flute alto.horn hold.string bass.two.tuba drum.vast', { up: 4 }], ['vamp', 'drum.slow bass.long.bass', { beats: 8, v: .7 }]] },
    // The lantern wave in act six is played along to this, so its tune and its speed must stay as they are.
    wave: { name: 'The lantern wave', act: 6, beat: .81, off: 2 / 3, key: 72, gain: .82, parts: [['A', 'lead.tri lead.brass hold.choir bell.glock bass.oom.tuba drum.big', { plain: 1 }]] }
  };

  // ---- from a theme to a list of notes ----
  const cache = {};
  function compile(name, round = 0) {
    const k = name + round % 2; if (cache[k]) return cache[k];
    const th = T[name], notes = [], parts = []; let at = 0, seed = 7;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, near = (pc, mid) => pc + 12 * Math.round((mid - pc) / 12);
    for (const [tune, who, o = {}] of th.parts) {
      const own = SONGS[tune], [line, chords] = own || TUNES[tune], bar = own ? th.bar : 4, cells = line.trim().split(/\s+/), timed = line.includes(':');
      const ch = chords.trim().split(/\s+/).flatMap(c => Array(+(c.split(':')[1] || 1)).fill(c.split(':')[0])), L = ch.length;
      const key = th.key + (o.up || 0) - (o.low ? 12 : 0), len = Math.min(o.beats || L, L), vol = (o.v || 1) * th.gain, from = notes.length;
      const slot = i => (i / 3 | 0) + [0, th.off / 2, th.off][i % 3];                     // where a slot of the old tune falls, in beats
      const put = (inst, b, len1, m, v) => { if (b < len - .001 && b >= 0) notes.push({ t: (at + b) * th.beat + (o.plain ? 0 : rnd() * .012), d: Math.min(len1, len - b + .1) * th.beat, inst, m, v: v * vol * (o.plain ? 1 : .92 + rnd() * .16) }); };
      const mel = [], add = (b, d, c) => mel.push({ b, d, m: key + semis(c), beat: Math.floor(b + .001), on: b % 1 < .001 });
      if (timed) { let b = 0; for (const c of cells) { const [n, d] = c.split(':'); if (n !== 'r') add(b, +d, n); b += +d; } if (Math.abs(b - L) > .001) throw Error(`${tune}: ${b} beats of tune, ${L} of chords`); }
      else cells.forEach((c, i) => { if (c !== '.') { let j = i + 1; while (j < cells.length && cells[j] === '.') j++; add(slot(i), Math.min((j < cells.length ? slot(j) : L) - slot(i), 1.9), c); } });
      const tones = b => CHORD[ch[Math.min(L - 1, b)]].map(p => p + key), root = b => near(tones(b)[0], 43);
      for (const w of who.split(' ').filter(Boolean)) {
        const [job, x, y] = w.split('.'), alt = (y || x).split('/'), inst = alt[round % alt.length], sing = !INST[inst] || !INST[inst].pluck;
        const legato = n => sing ? n.d * .94 : Math.max(n.d, INST[inst].pluck / th.beat);
        if (job === 'lead') mel.forEach(n => put(inst, n.b, legato(n), n.m, n.on ? 1 : .86));
        if (job === 'up') mel.forEach(n => { if (n.on) put(inst, n.b, legato(n), n.m + 12, .42); });
        if (job === 'round') mel.forEach(n => { if (n.b + 4 < L - .5) put(inst, n.b + 4, legato(n), n.m - (key > 73 ? 12 : 0), .6); });
        if (job === 'alto') mel.forEach(n => { const under = tones(n.beat).flatMap(p => [p - 12, p, p + 12]).filter(p => p <= n.m - 3).sort((a, b) => b - a)[0]; put(inst, n.b, legato(n), under, .55); });
        const wait = tune === '-' || cells[0].startsWith('r');
        if (job === 'bell') for (let b = 0, i = 0; b < L; b += wait && bar !== 5 ? 2 : bar, i++) put(inst, b, 2, near(tones(b)[wait ? [2, 0, 1, 2][i % 4] : 0], 84), .75);
        if (job === 'fan') [[0, 0], [th.off, 0], [1, 0], [2, 1], [3, 2], [4, 0], [4 + th.off, 0], [5, 0], [6, 2], [7, 1]].forEach(([b, i]) => [0, 1].forEach(v => put(inst, b, .8, near(CHORD.I[(i + v) % 3] + key, 67 + i * 4 - v * 5), .7 - v * .2)));
        if (job === 'hold') for (let b = 0; b < L;) { let e = b + 1; while (e < L && ch[e] === ch[b] && e < b + Math.max(4, bar)) e++; tones(b).forEach(p => put(inst, b, e - b, near(p, 62), .5)); b = e; }
        const fresh = b => b % bar === 0 || ch[b] !== ch[b - 1];                         // a new bar or a new chord
        if (job === 'bass') for (let b = 0; b < L; b++) {
          if (x === 'long') { if (own ? fresh(b) : b % 2 === 0) { let e = b + 1; while (own && e < L && !fresh(e)) e++; put(inst, b, own ? e - b : 2, root(b), .8); } }
          if (x === 'walk') put(inst, b, 1, b % 2 ? near(tones(b)[b % 4 === 1 ? 2 : 1], 48) : root(b), b % 2 ? .65 : .85);
          if (x === 'oom') put(inst, b, .6, b % 2 && ch[b] === ch[b - 1] ? near(tones(b)[2], 40) : root(b), b % 2 ? .7 : .9);
          if (x === 'two' && (b % 2 === 0 || fresh(b))) put(inst, b, .9, b % 4 === 2 && !fresh(b) ? near(tones(b)[2], 40) : root(b), b % 4 ? .75 : .9);   // first and third beats of a march
          if (x === 'one' && b % 3 === 0) put(inst, b, 1.6, root(b), .9);                                                                              // first beat of a waltz
          if (x === 'steps') { const up = near(root(b), 48), t = tones(b), k = [0, 2, 0, 1, 2][b % 5]; put(inst, b, .9, k ? near(t[k], up + 7) : up + (b % 5 ? 12 : 0), b % 5 ? .55 : .85); }
        }
        if (job === 'chord') for (let b = 0; b < L; b++) {
          const v = tones(b).map(p => near(p, 64)).sort((a, c) => a - c);
          if (x === 'oom') v.slice(0, 2).forEach(m => put(inst, b + th.off, .3, m, .42));
          if (x === 'back' && b % 2) v.forEach(m => put(inst, b, .4, m, .4));                 // second and fourth beats of a march
          if (x === 'after' && b % 3) v.forEach(m => put(inst, b, .5, m, .34));                // second and third beats of a waltz
          if (x === 'pluck') v.forEach(m => put(inst, b, .5, m, .4));
          if (x === 'roll') v.forEach((m, i) => put(inst, b + i * (th.off > .6 ? 1 / 3 : .25), .7, m, i ? .5 : .62));
        }
        if (job === 'drum') for (const [d, p] of Object.entries(BARS[x] || BEATS[x])) for (let b = 0; b < L; b += BARS[x] ? bar : 4) [...p].forEach((c, i) => { if (c !== '.') put(d, b + (BARS[x] ? i / p.length * bar : slot(i)), .2, 0, c === 'X' ? 1 : .55); });
        if (job === 'drum' && /big|huge|strut|vast/.test(x)) put('crash', 0, 1, 0, 1);
      }
      parts.push({ t: at * th.beat, d: len * th.beat, tune, who, up: o.up || 0, n: notes.length - from }); at += len;
    }
    notes.sort((a, b) => a.t - b.t);
    return cache[k] = { name, title: th.name, notes, parts, len: at * th.beat, wet: th.wet || 1 };
  }

  // ---- the band ----
  function band(c, out, first, again = 0) {
    // A small room: noise dying away over a second and a bit. It goes through `out` too, so a scene that cuts the music cuts its echo.
    const room = c.createConvolver(), wet = c.createGain(), ir = c.createBuffer(2, c.sampleRate * 1.3 | 0, c.sampleRate); let s = 11;
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let y = 0; for (let i = 0; i < d.length; i++) { s = s * 16807 % 2147483647; y += (s / 1073741823.5 - 1 - y) * .35; d[i] = y * (1 - i / d.length) ** 3; } }
    room.buffer = ir; room.connect(wet); wet.connect(out);
    const hiss = c.createBuffer(1, c.sampleRate, c.sampleRate), hd = hiss.getChannelData(0); for (let i = 0; i < hd.length; i++) { s = s * 16807 % 2147483647; hd[i] = s / 1073741823.5 - 1; }
    const desks = {};
    function desk(k, spec) {
      if (desks[k]) return desks[k];
      const g = c.createGain(), p = c.createStereoPanner(), send = c.createGain(), d = { in: g }; p.pan.value = spec.pan || 0; send.gain.value = spec.wet || 0;
      if (spec.lp) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = spec.lp; f.Q.value = .3; g.connect(f); f.connect(p); } else g.connect(p);
      p.connect(out); p.connect(send); send.connect(room);
      if (spec.w) d.wave = c.createPeriodicWave(new Float32Array(spec.w.length + 1), new Float32Array([0, ...spec.w]));
      if (spec.vib) { const l = c.createOscillator(); d.vib = c.createGain(); l.frequency.value = spec.rate; d.vib.gain.value = spec.vib; l.connect(d.vib); l.start(); }
      return desks[k] = d;
    }
    const free = (o, ...n) => { o.onended = () => n.forEach(x => x.disconnect()); };
    // Every gain is made silent first, or a note can click by starting a hair before its own fade-in.
    function sound(n, at) {
      const dr = DRUM[n.inst], spec = dr || INST[n.inst], d = desk(n.inst, spec), g = c.createGain(); g.connect(d.in); if (!dr) g.gain.value = 0;
      if (dr) {
        if (dr.sine) { const o = c.createOscillator(), a = c.createGain(); a.gain.value = 0; o.frequency.setValueAtTime(dr.sine[0], at); o.frequency.exponentialRampToValueAtTime(dr.sine[1], at + dr.len * .6); a.gain.setValueAtTime(0, at); a.gain.linearRampToValueAtTime((dr.sv || dr.v) * n.v, at + .004); a.gain.exponentialRampToValueAtTime(.0006, at + dr.len); o.connect(a); a.connect(g); o.start(at); o.stop(at + dr.len + .02); free(o, o, a, ...(dr.noise ? [] : [g])); }
        if (dr.noise) { const b = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain(); a.gain.value = 0; b.buffer = hiss; b.loop = true; f.type = dr.noise[0]; f.frequency.value = dr.noise[1]; f.Q.value = dr.noise[2]; a.gain.setValueAtTime(0, at); a.gain.linearRampToValueAtTime((dr.nv || dr.v) * n.v, at + .003); a.gain.exponentialRampToValueAtTime(.0006, at + dr.len); b.connect(f); f.connect(a); a.connect(g); b.start(at, at * 7.3 % .9); b.stop(at + dr.len + .02); free(b, b, f, a, g); }
        return;
      }
      const v = spec.v * n.v, e = g.gain; let end;
      if (spec.pluck) { const l = Math.min(spec.pluck, Math.max(.3, n.d * 1.3)); end = at + l; e.setValueAtTime(0, at); e.linearRampToValueAtTime(v, at + .008); e.exponentialRampToValueAtTime(.0005, end); }
      else { const hold = Math.max(at + spec.a, at + n.d - spec.r * .5); end = hold + spec.r; e.setValueAtTime(0, at); e.linearRampToValueAtTime(v, at + spec.a); e.linearRampToValueAtTime(v * .82, hold); e.linearRampToValueAtTime(0, end); }
      const os = (spec.two ? [-spec.two / 2, spec.two / 2] : [spec.cents || 0]).map(ct => { const o = c.createOscillator(); o.setPeriodicWave(d.wave); o.frequency.value = hz(n.m); o.detune.value = ct; if (d.vib) d.vib.connect(o.detune); o.connect(g); o.start(at); o.stop(end + .03); return o; });
      free(os.at(-1), ...os, g);
    }
    // name: the theme now playing. t0: when its beginning was, or would have been. i: the next note.
    const left = {}; let name = first, song = compile(first), t0 = c.currentTime + .2, i = 0, round = 0, waves = 0;
    const cue = (n, at, part = 0, r = 0) => { name = n; round = r; song = compile(n, r); part = Math.min(part, song.parts.length - 1); const t = song.parts[part].t; t0 = at - t; i = song.notes.findIndex(x => x.t >= t - .001); if (i < 0) i = song.notes.length; wet.gain.value = song.wet; };
    const where = () => { const t = c.currentTime - t0; return Math.max(0, song.parts.findLastIndex(p => p.t <= t + .05)); };
    cue(first, t0, 0, again);
    return {
      // A sleeping page is only woken about once a second, so more is laid out in advance. An offline context (it has a length) is never "running" beforehand.
      tick(ahead = document.hidden ? 2.5 : .35) {
        if (c.state !== 'running' && !('length' in c)) { t0 += Math.max(0, c.currentTime + .1 - (t0 + (song.notes[i] ? song.notes[i].t : song.len))); return; }
        for (;;) {
          if (i >= song.notes.length) {
            if (t0 + song.len > c.currentTime + ahead) return; const at = t0 + song.len;
            if (name === 'wave' && left.wave && --waves < 1) cue(left.wave, at, ...left[left.wave]); else cue(name, at, 0, name === 'wave' ? 0 : round + 1);
            continue;
          }
          const at = t0 + song.notes[i].t; if (at > c.currentTime + ahead) return;
          if (at < c.currentTime - .15) t0 += c.currentTime + .05 - at; else { sound(song.notes[i], Math.max(at, c.currentTime)); i++; }
        }
      },
      play(n, part) { if (n === name && part === undefined) return; left[name] = [where(), round]; const l = left[n] || [0, 0]; cue(n, c.currentTime + .45, part === undefined ? l[0] : part, l[1]); },
      wave(lead, times) { left[name] = [where(), round]; if (name !== 'wave') left.wave = name; waves = times; cue('wave', c.currentTime + lead); },
      now: () => ({ name, round, t: c.currentTime - t0, song })
    };
  }

  // The same tune, slower, the way it went before it was borrowed. Hummed: it swells and fades, and no two people start quite together.
  function hum(c, out, part, voices) {
    const t = TUNE.split(' ').slice(part * 16, part * 16 + 16), wave = c.createPeriodicWave(new Float32Array(5), new Float32Array([0, 1, .16, .05, .02])), reed = c.createPeriodicWave(new Float32Array(8), new Float32Array([0, 1, .6, .5, .38, .3, .2, .14]));
    for (let v = 0; v < voices; v++) t.forEach((x, i) => {
      if (x === '.') return; let j = i + 1; while (j < 16 && t[j] === '.') j++;
      const at = c.currentTime + .1 + i * .42 + v * .03, len = Math.min((j - i) * .42 + .12, 1.5), o = c.createOscillator(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(), vol = [.065, .052, .026, .016, .026][v];
      o.setPeriodicWave(v === 3 ? reed : wave); o.frequency.value = hz(72 + semis(x)) / [2, 4, 2, 1, 4][v]; o.detune.value = [0, -4, 7, 3, 5][v];
      l.frequency.value = 4.700 + v * .3; lg.gain.setValueAtTime(0, at); lg.gain.linearRampToValueAtTime(11, at + Math.min(.7, len)); l.connect(lg); lg.connect(o.detune);
      g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .11); g.gain.linearRampToValueAtTime(vol * .75, at + len * .65); g.gain.linearRampToValueAtTime(0, at + len + .1);
      o.connect(g); g.connect(out); o.start(at); l.start(at); o.stop(at + len + .15); l.stop(at + len + .15);
    });
  }
  return { tune: TUNE.split(' '), themes: T, compile, band, hum };
})();
