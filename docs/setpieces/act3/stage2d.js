// A canvas stage for the set pieces that need many people, a moving camera or things that slide: the metro, the Juche Tower
// and the gift hall. It sits on top of the shared kit (setpieces/README.md): speech, headline, caption and input are the kit's,
// and this adds the camera, pictures kept as bitmaps, Bora, the little ones and the passengers.
// Each of the three loads this file by itself if it is not on the page yet.
const Stage2D = (() => {
  const PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  // ---- drawing: strings, as everywhere in the game ----
  const { R, P, L, C, E, T } = Kit, G = (x, y, s, k = 1, e = '') => `<g transform="translate(${x} ${y}) scale(${k})" ${e}>${s}</g>`;
  const times = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const face = (y, r, mouth = 'smile') => (mouth === 'asleep' ? L(`M${-r * .38 - 5} ${y}q5 4 10 0M${r * .38 - 5} ${y}q5 4 10 0`, '#33222b', 2.6) : E(-r * .38, y, 3, 4, '#33222b') + E(r * .38, y, 3, 4, '#33222b'))
    + E(-r * .6, y + r * .38, 5.5, 3.5, '#e58f86', 'opacity=".7"') + E(r * .6, y + r * .38, 5.5, 3.5, '#e58f86', 'opacity=".7"')
    + (mouth === 'gasp' ? E(0, y + r * .5, 5.5, 7.5, '#7d3b3b') : L(mouth === 'flat' ? `M-6 ${y + r * .45}h12` : `M-7 ${y + r * .38}q7 7 14 0`, '#7d3b3b', 2.6));

  // ---- Bora, in parts, so that legs, arms and head move on their own (the same drawing as in rooms/act1-apartment.js) ----
  const boraHead = m => C(0, -122, 32, '#2d2028') + L('M-27-114q-13 14-7 34M27-114q13 14 7 34', '#2d2028', 12) + C(-34, -82, 5, '#d9322e') + C(34, -82, 5, '#d9322e') + E(0, -116, 26, 25, '#f5cfb1') + face(-112, 26, m) + L('M-13-122q4-3 7-1M13-122q-4-3-7-1', '#2d2028', 2)
    + P('M-28-119q2-27 28-28 26 1 28 28-14-3-18-15-14 13-38 15z', '#2d2028') + L('M-12-142q8-5 18-3', '#5d4654', 3);
  const BORA = {
    b_leg: [R(-6, -4, 12, 36, '#4d4152', 4) + P('M-8 26h14q8 2 8 9h-22z', '#2b2230'), -12, -8, 30, 48], // hangs from the hip
    b_arm: [L('M0 0q8 16 4 36', '#f4efe6', 12) + C(4, 39, 6.5, '#f0c4a4'), -12, -12, 32, 64],          // hangs from the shoulder
    b_body: [P('M-26-86h52l10 55q-36 11-72 0z', '#35507e') + P('M5-84h21l10 54q-15 5-29 5z', '#2a406a') + L('M-14-60l-4 30M14-60l4 30', '#2a406a', 2) + P('M-26-92q26-14 52 0l3 34q-29 7-58 0z', '#f4efe6') + P('M8-97q12 1 18 5l3 34q-9 2-18 3z', '#e2dace') + C(0, -70, 1.8, '#b9ad9b')
      + P('M-19-95q19 12 38 0l-3 13q-16 8-32 0z', '#d9322e') + P('M-3-84l-9 26 12-5 11 6-8-27z', '#c02624'), -44, -106, 88, 86],
    b_head: [boraHead('smile'), -48, -160, 96, 92], b_flat: [boraHead('flat'), -48, -160, 96, 92], b_gasp: [boraHead('gasp'), -48, -160, 96, 92]
  };

  // ---- the little ones: too young for a red scarf, each with a hat of their own ----
  const KIDS = [['Jun', '준', '#e0a52e', '#5b7f8f'], ['Nari', '나리', '#d9695f', '#a8737f'], ['Dol', '돌', '#4f8f77', '#7d6b58'], ['Sol', '솔', '#7a6fb0', '#8a9a72'], ['Bom', '봄', '#e58aa5', '#5f7390'], ['Gil', '길', '#5aa0c8', '#94694f'], ['Tan', '탄', '#8a4f2c', '#66806c'], ['Byol', '별', '#f1e2b8', '#8b5d6b'], ['Dan', '단', '#8d8788', '#6b7280']].map(([name, ko, hat, coat], i) => ({ name, ko, hat, coat, bare: i === 8 }));
  const child = (k, pose = 'stand') => {
    const { hat, coat, bare } = k, girl = KIDS.indexOf(k) % 2, back = pose === 'back', skin = '#f5cfb1', arm = (d, x, y) => L(d, coat, 11) + C(x, y, 5, skin);
    return E(0, 0, 25, 5, '#0002') + R(-12, -20, 9, 18, '#4d4152', 3) + R(3, -20, 9, 18, '#4d4152', 3) + R(-15, -6, 13, 7, '#2b2230', 3) + R(2, -6, 13, 7, '#2b2230', 3)
      + (pose === 'up' ? arm('M-15-52q-14-14-12-34', -27, -88) + arm('M15-52q14-14 12-34', 27, -88) : '')
      + P('M-18-58q18-9 36 0l5 42q-23 7-46 0z', coat) + (back ? '' : L('M0-60v43', '#0002', 2) + C(5, -46, 2, '#fff', 'opacity=".7"') + C(5, -33, 2, '#fff', 'opacity=".7"')) + P('M4-62q8 0 14 4l5 42q-8 3-15 4z', '#0000001c')
      + (pose === 'up' ? '' : pose === 'read' ? L('M-17-52q-10 14 2 20M17-52q10 14-2 20', coat, 11) + P('M-17-42l17 4 17-4v18l-17 4-17-4z', '#fffaf0') + L('M0-38v18', '#c9b9a5', 2) + L('M-13-35l9 2M-13-30l9 2M13-35l-9 2M13-30l-9 2', '#b7a894', 1.5) + C(-17, -32, 4.5, skin) + C(17, -32, 4.5, skin) : arm('M-17-53q-10 12-6 25', -23, -26) + arm('M17-53q10 12 6 25', 23, -26))
      + (girl && !back ? L('M-20-76q-7 10-3 20M20-76q7 10 3 20', '#33262a', 7) : '') + E(0, -80, 23, 22, back ? '#33262a' : skin) + (back ? '' : P('M-22-84q2-18 22-18t22 18q-10-8-22-8t-22 8z', '#33262a') + G(0, 0, face(-77, 20, pose === 'sleep' ? 'asleep' : pose === 'up' ? 'smile' : k.flat || pose === 'read' ? 'flat' : 'smile'), 1))
      + (bare ? P('M-23-80q0-25 23-25t23 25q-8-13-23-13t-23 13z', '#33262a') : P('M-24-88q0-25 24-25t24 25z', hat) + R(-26, -93, 52, 10, '#fff', 5, 'opacity=".55"') + R(-26, -93, 52, 10, hat, 5, 'opacity=".55"') + C(0, -115, 7, '#fffaf0'));
  };
  // ---- other passengers. Everybody wears the pin. ----
  const pin = (x, y) => R(x, y, 7, 5, '#d9322e', 1);
  const GROWN = [
    () => R(-20, -40, 15, 38, '#3b3d47', 4) + R(5, -40, 15, 38, '#34363f', 4) + R(-24, -9, 21, 10, '#26242a', 5) + R(3, -9, 21, 10, '#26242a', 5) + P('M-33-132q33-13 66 0l5 98q-38 9-76 0z', '#5d6473') + P('M5-138q16 1 28 6l5 98q-15 4-30 5z', '#525967') + L('M0-134v98', '#444a57', 3) + L('M-32-124q-16 26-8 54', '#5d6473', 16) + L('M32-124q16 26 8 54', '#525967', 16) + C(-39, -66, 7, '#e6bd98') + C(39, -66, 7, '#e6bd98') + pin(-20, -116) + E(0, -160, 27, 28, '#ecc3a0') + P('M-29-166q2-28 29-28t29 28q-29-9-58 0z', '#3f4450') + P('M-31-165q31-11 62 0l5 6q-36-9-72 0z', '#30343e') + face(-155, 27, 'flat'),
    () => P('M-24-60h48l8 34q-32 8-64 0z', '#6f5a66') + R(-14, -28, 11, 26, '#d9b79c', 4) + R(4, -28, 11, 26, '#d9b79c', 4) + R(-19, -8, 17, 9, '#3a3036', 4) + R(3, -8, 17, 9, '#3a3036', 4) + P('M-30-128q30-12 60 0l4 76q-34 9-68 0z', '#97707a') + P('M5-134q14 1 25 6l4 76q-14 4-28 5z', '#87626c') + L('M-29-120q-16 24-4 50', '#97707a', 14) + L('M29-120q16 24 4 50', '#87626c', 14) + C(-32, -68, 7, '#efc5a2') + C(32, -68, 7, '#efc5a2') + pin(-18, -114) + E(0, -154, 32, 32, '#3b2c30') + E(0, -150, 25, 26, '#f1c7a6') + P('M-27-154q3-22 27-23 24 1 27 23-14-12-27-12t-27 12z', '#3b2c30') + face(-147, 25, 'flat') + G(40, -66, R(-14, 0, 28, 30, '#7d6b4e', 4) + L('M-8 0q8-14 16 0', '#5f5039', 3)),
    () => R(-19, -40, 15, 38, '#5a6247', 4) + R(4, -40, 15, 38, '#525a40', 4) + R(-24, -10, 21, 11, '#26242a', 5) + R(3, -10, 21, 11, '#26242a', 5) + P('M-32-134q32-12 64 0l4 88q-36 9-72 0z', '#7b8560') + P('M5-140q15 1 27 6l4 88q-15 4-30 5z', '#6e7855') + R(-36, -74, 72, 9, '#4a4431') + R(-6, -75, 12, 11, '#d8bb63', 2) + L('M0-136v60', '#59623f', 3) + L('M-31-126q-16 26-8 52', '#7b8560', 16) + L('M31-126q16 26 8 52', '#6e7855', 16) + C(-39, -70, 7, '#dcae8a') + C(39, -70, 7, '#dcae8a') + pin(-20, -118) + E(0, -160, 27, 28, '#e3b591') + P('M-40-176q40-32 80 0l-9 10q-31-10-62 0z', '#7b8560') + P('M-32-168q32-10 64 0l3 7q-35-8-70 0z', '#d9322e') + C(0, -176, 5, '#e7c45c') + face(-153, 27, 'flat'),
    () => P('M-30-66h60l6 42q-36 9-72 0z', '#5d5866') + R(-15, -26, 11, 24, '#4c4853', 4) + R(4, -26, 11, 24, '#4c4853', 4) + R(-19, -8, 17, 9, '#2b2a2e', 4) + R(3, -8, 17, 9, '#2b2a2e', 4) + P('M-32-112q32-14 64 0l2 56q-34 10-68 0z', '#8a7f5c') + L('M-31-104q-16 18 2 40M31-104q16 18-2 40', '#7b7150', 14) + E(0, -62, 14, 10, '#eec6a2') + pin(-22, -98) + P('M-34-128q-2-42 34-42t34 42q-8 20-34 20t-34-20z', '#b8a5a8') + E(0, -134, 24, 25, '#eec09c') + L('M-12-146q4-3 8 0M4-146q4-3 8 0', '#8d7c7c', 2) + face(-131, 24, 'flat')
  ].map(f => () => E(0, 0, 40, 7, '#0002') + f());


  // ---- people from the later acts, as they are drawn there ----
  const CAST = (() => {
    const face = Kit.face, scarf = () => P('M-19-95q19 12 38 0l-3 13q-16 8-32 0z', '#d9322e') + P('M-3-85l-9 27 12-5 11 6-8-28z', '#c02624');
    const Who = { min: (m) => E(0, 0, 36, 7, '#0002') + R(-16, -40, 12, 36, '#6b6258', 4) + R(4, -40, 12, 36, '#5d554c', 4) + R(-13, -14, 7, 7, '#f0c4a4') + R(7, -14, 7, 7, '#f0c4a4') + R(-20, -9, 17, 10, '#4a3a2e', 5) + R(3, -9, 17, 10, '#4a3a2e', 5)
    + P('M-25-90q25-14 50 0l3 52q-28 8-56 0z', '#4a7fb0') + P('M6-96q12 2 19 6l3 52q-9 3-18 4z', '#3c6a96') + L('M0-94v54', '#2f5679', 2.5) + R(-20, -62, 14, 13, '#e0b04a', 2) + L('M-20-62l14 13', '#a87a2a', 1.6, 'stroke-dasharray="2 3"')
    + L('M-24-86q-13 14-8 28', '#4a7fb0', 12) + L('M24-86q13 14 8 28', '#3c6a96', 12) + L('M-32-57v8M32-57v8', '#f0c4a4', 9) + C(-32, -46, 6, '#f0c4a4') + C(32, -46, 6, '#f0c4a4') + L('M26-54h12M26-51h12', '#fbf6ec', 2) + L('M37-50q8 10 2 22', '#fbf6ec', 1.8)
    + P('M-13-97l13 11 13-11z', '#f3ece2') + C(-27, -114, 6, '#f0c9a8') + C(27, -114, 6, '#f0c9a8') + E(0, -116, 27, 26, '#f5cfb1') + P('M-29-118q-2-28 29-29 31 1 29 29l-7-9-8 5-8-7-9 7-8-6-9 6z', '#33262a') + L('M-6-146q-2-9 6-12M4-146q4-6 10-5', '#33262a', 4)
    + face(-111, 26, m) + (m ? '' : R(1.5, -101, 4, 4, '#7d3b3b', 1)),
      yun: (m) => E(0, 0, 42, 8, '#0002') + R(-14, -30, 11, 28, '#d9b79c', 4) + R(4, -30, 11, 28, '#d9b79c', 4) + R(-19, -9, 17, 10, '#3a3036', 5) + R(3, -9, 17, 10, '#3a3036', 5) + P('M-25-86h50l8 60q-33 9-66 0z', '#4c5568') + P('M4-86h21l8 60q-13 4-27 5z', '#414a5b')
    + P('M-31-136q31-13 62 0l2 56q-33 9-66 0z', '#7a8b9c') + P('M6-142q14 1 25 6l2 56q-14 4-27 5z', '#6b7b8c') + P('M-12-141l12 24 12-24z', '#fbf6ec') + L('M0-116v36', '#566473', 2.6) + L('M-30-128q-18 26-3 50', '#7a8b9c', 15) + L('M30-128q18 26 3 50', '#6b7b8c', 15) + C(-32, -76, 7, '#eec4a4') + C(32, -76, 7, '#eec4a4')
    + E(-40, -92, 5, 9, '#fff', 'opacity=".55"') + E(40, -88, 5, 8, '#fff', 'opacity=".55"') + R(30, -90, 5, 15, '#fff', 2) + C(0, -196, 13, '#6a5a5c') + E(0, -168, 30, 30, '#6a5a5c') + E(0, -162, 26, 27, '#f1c9aa') + P('M-28-166q2-24 28-25 26 1 28 25-10-15-28-15t-28 15z', '#6a5a5c')
    + face(-158, 26, m) + L('M-19-159a8.500 8.500 0 1 0 17 0 8.500 8.500 0 1 0-17 0M2-159a8.500 8.500 0 1 0 17 0 8.500 8.500 0 1 0-17 0M-2-159h4', '#4a4450', 2),
      jang: (m) => E(0, 0, 48, 8, '#0002') + P('M-34-6q-4-70 10-92h48q14 22 10 92-34 10-68 0z', '#33394f') + P('M6-98h18q14 22 10 92-14 5-28 5z', '#272c3f') + R(-20, -9, 17, 10, '#1c1a24', 5) + R(3, -9, 17, 10, '#1c1a24', 5)
    + P('M-33-144q33-12 66 0l-7 52h-52z', '#33394f') + P('M-17-86h34l6 66q-23 8-46 0z', '#f4efe6') + R(-26, -92, 52, 9, '#e5ddd0', 3)
    + L('M-31-136q-19 32 4 52', '#33394f', 17) + L('M31-136q17 36-8 52', '#272c3f', 17) + G(0, -84, R(-24, -20, 48, 36, '#8c2f35', 3) + R(-20, -16, 40, 28, '#a63b41', 2) + T(0, 3, 13, '장부', '#f3d9a0')) + E(-24, -78, 8, 7, '#ecc6a6') + E(24, -78, 8, 7, '#ecc6a6')
    + C(-27, -58, 7, 'none', 'stroke="#c9a24a" stroke-width="3"') + L('M-27-51v14M-30-51l-5 12M-24-51l4 11', '#c9a24a', 3) + P('M-15-147l15 14 15-14z', '#fbf6ec')
    + C(0, -211, 13, '#8f8a93') + C(0, -178, 33, '#8f8a93') + E(0, -172, 27, 27, '#f0cba9') + P('M-28-176q2-27 28-28 26 1 28 28-9-16-28-17-19 1-28 17z', '#8f8a93') + face(-168, 27, m) + L('M-17-170a7 7 0 1 0 14 0a7 7 0 1 0-14 0M3-170a7 7 0 1 0 14 0a7 7 0 1 0-14 0M-3-170h6', '#5b5358', 1.8) };
    const min = Who.min; Who.min = m => min(m) + scarf(); return Who;
  })();
  const BUST = { min: '-46 -160 92 92', yun: '-48 -212 96 96', jang: '-48 -210 96 96' };
  const NAME = { yun: ['Teacher Yun', '윤 선생님'], min: ['Min-ho', '민호'], jang: ['Housekeeper Jang', '장 관리인'] };

  // ---- a stage ----
  // who: the people from CAST that this piece needs. Everything is measured in the game's own units, in which Bora is 154 tall.
  async function open(kit, { who = [], pics = {} } = {}) {
    const root = kit.box; kit.draw('<canvas></canvas><div class="s2-side"></div><div class="s2-cur in"></div>'); const q = s => root.querySelector(s), cv = q('canvas'), x = cv.getContext('2d'), hud = q('.s2-side'), cur = q('.s2-cur'); root.classList.add('s2');
    const g = { kit, cv, x, W: 0, H: 0, t: 0, cam: { x: 0, y: 0, h: 480 }, sim: null, paint: null, talking: false, pic: {}, bag: kit.bag || {}, still: matchMedia('(prefers-reduced-motion:reduce)').matches, in: { x: 0, y: 0, a: false, aNew: false, px: 0, py: 0, mx: 0, my: 0, down: false, click: false, mouse: false } };
    let dpr = 1, over = false, low = 80;
    const fit = () => { dpr = Math.min(2, devicePixelRatio || 1); g.W = innerWidth; g.H = innerHeight; cv.width = g.W * dpr; cv.height = g.H * dpr; }; fit(); addEventListener('resize', fit);
    const RS = clamp(Math.max(innerHeight, screen.height * .9) * dpr / 460, 1, 2.4); // how finely pictures are kept: good enough for full screen, too

    // Pictures: strings become bitmaps once, and are only copied after that.
    const picture = (svg, x0, y0, w, h, scale) => new Promise(done => {
      const im = new Image(), k = scale || RS, c = document.createElement('canvas'); c.width = Math.ceil(w * k); c.height = Math.ceil(h * k); Object.assign(c, { x0, y0, uw: w, uh: h });
      im.onload = () => { c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); done(c); }; im.onerror = () => { console.error('A picture did not load'); done(c); };
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${w} ${h}" width="${c.width}" height="${c.height}">${svg}</svg>`);
    });
    g.load = async list => { await Promise.all(Object.entries(list).map(async ([n, a]) => { g.pic[n] = await picture(...a); })); };
    g.put = (n, px, py, o) => {
      const c = typeof n === 'string' ? g.pic[n] : n; if (!c) return; if (!o) return x.drawImage(c, px + c.x0, py + c.y0, c.uw, c.uh); const { r = 0, s = 1, sx = 1, sy = 1, a = 1 } = o;
      x.save(); x.globalAlpha *= a; x.translate(px, py); if (r) x.rotate(r); x.scale(s * sx, s * sy); x.drawImage(c, c.x0, c.y0, c.uw, c.uh); x.restore();
    };
    g.text = (t, px, py, size, fill, o = {}) => { x.save(); x.font = `${size}px ${o.font || 'Jua,"Gowun Dodum",sans-serif'}`; x.textAlign = o.align || 'center'; x.textBaseline = 'middle'; x.fillStyle = fill; if (o.a !== undefined) x.globalAlpha *= o.a; if (o.line) { x.lineWidth = o.w || size * .3; x.strokeStyle = o.line; x.lineJoin = 'round'; x.strokeText(t, px, py); } x.fillText(t, px, py); x.restore(); };
    g.box = (a, b, w, h, c, r = 0) => { x.fillStyle = c; if (!r) return x.fillRect(a, b, w, h); x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
    g.oval = (a, b, w, h, c) => { x.fillStyle = c; x.beginPath(); x.ellipse(a, b, w, h, 0, 0, 7); x.fill(); };
    g.line = (d, c, w = 3) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.beginPath(); d.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke(); };
    const glows = {}; g.glow = (a, b, r, c, al = 1) => { let k = glows[c]; if (!k) { k = glows[c] = document.createElement('canvas'); k.width = k.height = 128; const q = k.getContext('2d'), f = q.createRadialGradient(64, 64, 0, 64, 64, 64); f.addColorStop(0, c); f.addColorStop(1, c.slice(0, 7) + '00'); q.fillStyle = f; q.fillRect(0, 0, 128, 128); } x.save(); x.globalAlpha *= al; x.drawImage(k, a - r, b - r, r * 2, r * 2); x.restore(); };

    // The camera. x, y is the middle of the part of the window that no words cover; h is how much of the world is seen from top to bottom.
    g.top = () => 60 * kit.u(); g.low = () => low * kit.u();
    g.view = () => { const s = g.H / g.cam.h, mid = (g.top() + g.H - g.low()) / 2; return { s, ox: g.W / 2 - g.cam.x * s, oy: mid - g.cam.y * s, l: g.cam.x - g.W / 2 / s, r: g.cam.x + g.W / 2 / s, t: g.cam.y - mid / s, b: g.cam.y + (g.H - mid) / s, w: g.W / s, free: (g.H - g.low() - g.top()) / s }; };
    g.world = (px, py) => { const v = g.view(); return [(px - v.ox) / v.s, (py - v.oy) / v.s]; };
    g.follow = (tx, ty, dt, rate = 5) => { const e = 1 - Math.exp(-dt * rate); g.cam.x += (tx - g.cam.x) * e; if (ty !== null) g.cam.y += (ty - g.cam.y) * e; };
    // The height that makes `need` units fit between the words, at least `min` for the whole window, and never wider than `wide`.
    g.zoom = (need, min = 430, wide = 1e9) => Math.min(Math.max(min, need * g.H / Math.max(60, g.H - 86 * kit.u() - g.top())), wide * g.H / g.W);

    // input: the kit's pad, and the mouse
    let clicked = false, wasA = true, moved = 0; const at = e => { const r = cv.getBoundingClientRect(); g.in.px = e.clientX - r.left; g.in.py = e.clientY - r.top; g.in.mouse = true; };
    cv.addEventListener('pointermove', at); cv.addEventListener('pointerdown', e => { at(e); g.in.down = clicked = true; }); const up = () => { g.in.down = false; }; for (const k of ['pointerup', 'pointercancel', 'blur']) addEventListener(k, up);
    const read = () => { const i = g.in, p = kit.pad; i.x = p.x; i.y = p.y; if (Math.abs(i.x) + Math.abs(i.y) > .1 || p.a) i.mouse = false; i.a = p.a && !g.talking; i.aNew = i.a && !wasA; wasA = p.a; i.click = clicked && !g.talking; clicked = false; if (g.talking) i.x = i.y = 0; [i.mx, i.my] = g.world(i.px, i.py); };
    g.A = () => kit.pad.keys ? 'Enter' : kit.pad.on ? kit.pad.A : 'Click'; g.S = () => kit.pad.on ? kit.pad.keys ? 'Arrows' : 'Stick' : 'Mouse';

    // sound
    const Snd = kit.Snd; g.fx = k => Snd.fx(k); g.note = (f, d = 0, l = .1, v = .08, type) => { if (Snd.ctx) Snd.note(f, Snd.now(d), l, v, type); }; g.lev = (n, v, t) => { if (Snd.ctx) Snd.lev(n, v, t); }; g.music = (v, t = .5) => { if (Snd.ctx) Snd.mus.gain.setTargetAtTime(v, Snd.ctx.currentTime, t); };

    // The loop. sim and until() stand still while somebody is speaking; ambient(dt) never does.
    const waits = new Set(); let last = performance.now(), hold = 0, tip = '', shown = null;
    const loop = now => {
      if (over) return; if (!cv.isConnected) return g.close(); requestAnimationFrame(loop); const dt = Math.min(.04, (now - last) / 1000), go = g.talking ? 0 : dt; last = now; g.t += dt; read(); low += ((g.talking ? 136 : 86) - low) * (1 - Math.exp(-dt * 7));
      if (g.sim) g.sim(go, dt); for (const w of [...waits]) if ((go || w.always) && w.f(dt)) { waits.delete(w); w.done(); }
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.globalAlpha = 1; if (g.paint) { const v = g.view(); x.save(); x.translate(v.ox, v.oy); x.scale(v.s, v.s); g.paint(v); x.restore(); if (g.after) g.after(); }
      next(go); if (hold > 0) hold -= go; const t = hold > 0 ? shown : typeof tip === 'function' ? tip() : tip; if (t !== g._cap) kit.cap(g._cap = t);
    };
    g.until = (f, always) => new Promise(done => waits.add({ f, done, always })); g.wait = s => { let t = 0; return g.until(dt => (t += dt) >= s); };
    g.close = () => { over = true; removeEventListener('resize', fit); for (const k of ['pointerup', 'pointercancel', 'blur']) removeEventListener(k, up); root.classList.remove('s2', 'dark'); kit.ov.classList.remove('s2-on'); };

    // words
    g.goal = t => kit.head(t); g.side = h => { if (hud._h !== h) hud.innerHTML = hud._h = h; };
    g.cap = t => { shown = t; hold = t ? 1.6 + t.length * .055 : 0; }; g.tip = t => { tip = t || ''; };
    const talk = async f => { g.talking = true; g.in.down = false; const r = await f(); g.talking = false; return r; };
    // g.hear: somebody talks while the game goes on. Lines wait for one another, and g.say and g.ask wait for them.
    const strip = document.createElement('p'), line = []; strip.className = 's2-hear'; strip.hidden = true; strip.setAttribute('aria-live', 'polite'); strip.innerHTML = '<b></b><span></span>'; root.append(strip);
    let hearing = null; const quiet = () => g.until(() => !hearing && !line.length);
    const next = dt => {
      if (hearing) { const cap = kit.ov.querySelector('.cap'), r = cap.getBoundingClientRect(); strip.style.bottom = (innerHeight > 260 && cap.textContent && r.height ? root.getBoundingClientRect().bottom - r.top + 5 : 10) + 'px'; }
      if (hearing && (hearing.t -= dt) <= 0) { hearing.done(); hearing = null; strip.hidden = true; } if (hearing || !line.length || !dt) return;
      hearing = line.shift(); strip.firstChild.textContent = kit.called(hearing.id); strip.lastChild.textContent = hearing.text; strip.hidden = false; kit.voice(hearing.id);
    };
    g.hear = (id, ...lines) => Promise.all(lines.map(text => new Promise(done => line.push({ id, text, done, t: 1.1 + text.split(' ').length * .29 }))));
    g.say = async (id, ...lines) => { await quiet(); return talk(() => kit.say(id, ...lines)); }; g.ask = async (id, t, answers) => { await quiet(); return talk(() => kit.ask(id, t, answers)); };
    // Each part of a piece starts with a curtain that lifts, with or without a line on it, and ends with one that falls.
    g.curtain = async t => { cur.textContent = t || ''; cur.classList.add('in'); kit.ov.classList.add('s2-cut'); let n = 0; const long = .35 + (t ? .9 + t.length * .035 : .1); await g.until(dt => (n += dt) > long, 1); cur.classList.remove('in'); kit.ov.classList.remove('s2-cut'); };
    g.fall = async f => { await quiet(); cur.textContent = ''; cur.classList.add('in'); kit.ov.classList.add('s2-cut'); let n = 0; await g.until(dt => (n += dt) > .35, 1); g.sim = g.paint = null; g.goal(''); g.side(''); g.tip(''); g.cap(''); g.lev('windG', 0, .4); if (f) f(); };
    g.end = async () => { await quiet(); cur.textContent = ''; cur.classList.add('in'); kit.ov.classList.add('s2-cut'); let n = 0; await g.until(dt => (n += dt) > .4, 1); g.close(); kit.ov.classList.remove('s2-cut'); };

    // Bora. walk: 0 to 1, how fast. dir: 1 or -1. arms: how far each is raised, in radians.
    g.bora = (px, py, o = {}) => {
      const w = o.walk || 0, ph = g.t * 7.5, sw = Math.sin(ph) * .5 * w, bob = Math.abs(Math.cos(ph)) * 4 * w + (w ? 0 : Math.sin(g.t * 2.4) * .8), d = o.dir || 1, s = o.s || 1, ar = o.arms || [-sw * .9, sw * .9];
      x.save(); x.translate(px, py); if (o.shade !== false) g.oval(0, 0, 40 * s, 7 * s, '#0003'); x.scale(s * d, s); if (o.lean) x.rotate(o.lean * d); const legs = o.legs || [sw, -sw];
      for (const i of [0, 1]) { x.save(); x.translate(i ? 11 : -11, -36); x.rotate(legs[i]); g.put('b_leg', 0, 0); x.restore(); } x.translate(0, -bob); if (w) x.rotate(.05 * w); if (o.squat) x.translate(0, o.squat);
      const arm = i => { x.save(); x.translate(i ? 25 : -25, -87); x.rotate(ar[i]); g.put('b_arm', 0, 0, i ? undefined : { sx: -1 }); x.restore(); };
      arm(0); if (!o.front) arm(1); g.put('b_body', 0, 0); if (o.front) arm(1); if (o.scarf) o.scarf(x); g.put(o.head || 'b_head', w * 3, 0); x.restore();
    };
    // Anybody drawn in one piece: they waddle.
    g.body = (n, px, py, o = {}) => { const w = o.walk || 0, ph = g.t * 8 + (o.at || 0), s = o.s || 1; x.save(); x.translate(px, py); x.rotate((o.lean || 0) + Math.sin(ph) * .085 * w); g.put(n, 0, -Math.abs(Math.cos(ph)) * 4.5 * w, { sx: (o.dir || 1) * s, sy: s * (1 + (w ? 0 : Math.sin(g.t * 2.2 + (o.at || 0)) * .008)), a: o.a === undefined ? 1 : o.a }); x.restore(); };
    // What A would do here, over the thing itself.
    g.near = (px, py, label) => { const v = g.view(), f = 17 * kit.u() / v.s, key = g.A(); x.font = `${f}px Jua,sans-serif`; const kw = x.measureText(key).width + f, w = x.measureText(label).width + kw + f * 1.4, h = f * 1.75, a = clamp(px - w / 2, v.l + 8, v.r - w - 8), b = Math.max(py - h, v.t + (g.top() + 4) / v.s); g.box(a, b, w, h, '#fff8f4', h / 2); g.box(a + h * .12, b + h * .12, kw, h * .76, '#ffd34d', h * .38); g.text(key, a + h * .12 + kw / 2, b + h * .54, f * .88, '#3a2430'); g.text(label, a + kw + f * .55, b + h * .54, f, '#3a2430', { align: 'left' }); };

    kit.ov.classList.add('s2-on'); for (const n of who) kit.people[n] = { name: NAME[n], bust: `<svg viewBox="${BUST[n]}">${CAST[n]()}</svg>` };
    KIDS.forEach((k, i) => { kit.people['kid' + i] = { name: [k.name, k.ko], bust: `<svg viewBox="-34 -122 68 68">${child(k)}</svg>` }; });
    const all = Object.assign({}, BORA); KIDS.forEach((k, i) => ['stand', 'up', 'read', 'sleep', 'back'].forEach(p => { all[`k${i}_${p}`] = [child(k, p), -36, -126, 72, 134]; })); GROWN.forEach((f, i) => { all['p' + i] = [f(), -62, -204, 124, 214]; });
    for (const n of who) all[n] = [CAST[n](), -90, -232, 180, 246]; const fonts = document.fonts ? Promise.race([Promise.all(['16px Jua', '16px "Black Han Sans"', '16px "Gowun Batang"'].map(f => document.fonts.load(f, '가Aa'))), new Promise(r => setTimeout(r, 2500))]).catch(() => 0) : 0;
    await Promise.all([g.load(Object.assign(all, pics)), fonts]); requestAnimationFrame(loop); return g;
  }
  return { open, KIDS, GROWN, CAST, child, face, clamp, lerp, ease, times, G };
})();
