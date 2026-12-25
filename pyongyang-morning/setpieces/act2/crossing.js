// Act two: the traffic officer. The avenue has been cleared since five so that the Marshal can see how well the traffic flows,
// and Bora stands in for an officer whose gloves are being ironed.
//
// The signals are the real ones. Face or back towards a road: that road stops. Side towards it: it goes. Baton up: about to change.
// Returns { counted, slips, saluted, ambulance: 'before' | 'after' }. ambulance is 'before' if Bora let it cross the cleared
// avenue. Nobody in the scene ever mentions it.
SetPieces.crossing = async kit => {
  if (!Kit.world) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'setpieces/act2/world.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
  const { R, P, L, C, E, G, T, person, face, Who } = Kit, w = Kit.world(kit), { clamp, mix, ease } = w; w.box.classList.add('crossing'); w.room = 78;

  // ---- the crossing, seen from the front. X runs along the side road, Z away along the avenue, and Bora stands at 0, 0 ----
  const HZ = 262, D = 330, near = Z => D / (D + Z), at = (X, Z) => { const k = near(Z); return { x: 500 + X * k, y: HZ + (505 - HZ) * k, k }; }, pt = (X, Z, h = 0) => { const p = at(X, Z); return `${p.x.toFixed(1)} ${(p.y - h * p.k).toFixed(1)}`; };
  const quad = (a, b, c, d, f) => P(`M${a}L${b}L${c}L${d}z`, f);
  // a block of flats on the corner of the avenue: its front, and its side running away along the road
  const block = (side, X, wide, Z0, Z1, h, front, flank, roof, n) => {
    const a = at(side * X, Z0), k = a.k, W = wide * k, x = side < 0 ? a.x - W : a.x, y = a.y - h * k; let s = quad(pt(side * X, Z0), pt(side * X, Z0, h), pt(side * X, Z1, h), pt(side * X, Z1), flank);
    for (let r = 0; r < n[1]; r++) { const lo = h * (r + .35) / (n[1] + .3), hi = lo + h * .5 / (n[1] + .3); for (let i = 0; i < n[2]; i++) { const z = q => { const t = q / n[2], ka = 1 / (D + Z0), kb = 1 / (D + Z1); return Z0 + (Z1 - Z0) * t; }; s += quad(pt(side * X, z(i + .25), lo), pt(side * X, z(i + .25), hi), pt(side * X, z(i + .75), hi), pt(side * X, z(i + .75), lo), '#ffffff3d'); } }
    s += R(x, y, W, h * k, front) + R(x - 4 * k, y - 9 * k, W + 8 * k, 12 * k, roof); const cw = W / n[0], rh = h * k / (n[1] + .3);
    for (let r = 0; r < n[1]; r++) for (let i = 0; i < n[0]; i++) s += R(x + cw * (i + .22), y + rh * (r + .3), cw * .56, rh * .56, '#fff8ee', 2 * k) + R(x + cw * (i + .27), y + rh * (r + .36), cw * .46, rh * .44, (i * 7 + r * 5) % 6 === 2 ? '#c9d9cf' : '#8fa9b5'); return s;
  };
  const hotel = G(500, HZ + 6, P('M-58 0L-4-172 4-172 58 0z', '#8fb0c0') + P('M0-176L4-172 58 0H20z', '#7799ab') + P('M-58 0L-4-172-1-172-22 0z', '#a5c3cf') + L('M-46-36h92M-36-70h72M-25-104h50M-15-138h30', '#ffffff55', 2) + P('M-5-168L0-190 5-168z', '#6d8d9e'));
  const juche = G(742, HZ + 40, P('M-15 0L-10-170h20l5 170z', '#d8d0c4') + P('M3-170h7l5 170H4z', '#bdb3a6') + R(-15, -178, 30, 10, '#c9bfb1', 2) + `<g class="torch">${P('M-13-178q-10-22 6-36 0 12 8 10-2-14 8-24 2 16 9 22 8 14-3 28z', '#d9322e') + P('M-6-178q-4-14 6-22 10 10 6 22z', '#ff9d5c')}</g>`);
  const lines = [...Array(16)].map((_, i) => { const z = 205 + i * 90; return quad(pt(-4, z), pt(4, z), pt(4, z + 45), pt(-4, z + 45), '#f4ecdf'); }).join('');
  const zebra = (z0, z1) => [...Array(9)].map((_, i) => { const x = -188 + i * 44; return quad(pt(x, z0), pt(x + 24, z0), pt(x + 24, z1), pt(x, z1), '#efe7da'); }).join('');
  const street = `<defs><linearGradient id="xs" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fb9cf"/><stop offset="1" stop-color="#f6e2d3"/></linearGradient><linearGradient id="xr" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a79f98"/><stop offset="1" stop-color="#8c857f"/></linearGradient></defs>`
    + R(-1100, -500, 3200, 500 + HZ + 8, 'url(#xs)') + [[250, 70, 1], [820, 20, 1.3], [40, 10, 1.2], [1250, 90, 1]].map(a => G(a[0], a[1], `<g transform="scale(${a[2]})" opacity=".75">${E(0, 0, 62, 15, '#fff') + E(-26, -10, 28, 15, '#fff') + E(16, -14, 34, 19, '#fff')}</g>`)).join('')
    + P(`M-1100 ${HZ + 8}V214Q-300 176 80 226T560 236 1100 196 2100 240V${HZ + 8}z`, '#a9bfae') + hotel + juche
    + R(-1100, HZ + 4, 3200, 700, '#cfc3b1') + quad(pt(-222, 3200), pt(222, 3200), pt(222, -200), pt(-222, -200), 'url(#xr)') + R(-1100, at(0, 152).y, 3200, at(0, -72).y - at(0, 152).y, '#968f89')
    + quad(pt(-222, 152), pt(222, 152), pt(222, -72), pt(-222, -72), '#9a938d') + lines + zebra(160, 192)
    + [-1, 1].map(s => block(s, 300, 190, 1700, 2600, 260, '#b9cfe0', '#9db6c8', '#e6eef2', [4, 5, 3]) + block(s, 300, 210, 980, 1500, 300, s < 0 ? '#f0c9a8' : '#a8d8cb', s < 0 ? '#d9ad8a' : '#8bbfb1', '#fbf1e6', [4, 6, 3]) + block(s, 300, 330, 560, 880, 280, s < 0 ? '#a8d8cb' : '#eab0a7', s < 0 ? '#8bbfb1' : '#cf948c', '#fbf1e6', [6, 5, 3])).join('')
    + block(-1, 300, 1700, 232, 480, 300, '#eab0a7', '#cf948c', '#fbf1e6', [20, 5, 3]) + block(1, 300, 1700, 232, 480, 158, '#b9cfe0', '#9db6c8', '#fff8ee', [20, 2, 3]);
  // the long red banner on the front of the building. "Long live Respected Comrade Kim Jong Un!"
  const sign = `<g class="sign" transform="translate(192 285) scale(.68)">${R(-148, -62, 296, 38, '#d9322e', 3) + R(-144, -58, 288, 30, 'none', 2, 'stroke="#ffd34d" stroke-width="1.8"') + T(0, -36, 21, '경애하는 김정은동지 만세!', '#fff8ee')}</g>`;
  const kerb = quad(pt(-1900, 160), pt(-222, 160), pt(-222, 152), pt(-1900, 152), '#fbf1e6') + quad(pt(1900, 160), pt(222, 160), pt(222, 152), pt(1900, 152), '#fbf1e6') + quad(pt(-1500, -72), pt(-222, -72), pt(-222, -200), pt(-1500, -200), '#cfc3b1') + quad(pt(1500, -72), pt(222, -72), pt(222, -200), pt(1500, -200), '#cfc3b1') + quad(pt(-1500, -72), pt(-222, -72), pt(-222, -80), pt(-1500, -80), '#fbf1e6') + quad(pt(1500, -72), pt(222, -72), pt(222, -80), pt(1500, -80), '#fbf1e6');
  const wires = L(`M-1100 ${at(0, 100).y - 208}H2100`, '#6d6a72', 2) + L(`M-1100 ${at(0, 100).y - 200}H2100`, '#6d6a72', 1.6);
  w.layer(street + sign + kerb, { x: -1100, y: -500, w: 3200, h: 1400, z: 0 }); w.layer(wires, { x: -1100, y: 0, w: 3200, h: 700, z: 400 });
  const ring = w.layer(E(500, 505, 82, 25, '#0002') + E(500, 503, 80, 24, '#fff8ee') + E(500, 503, 62, 18, '#d9322e') + E(500, 503, 56, 16, '#fff8ee'), { x: 300, y: 400, w: 400, h: 200, z: 498 });

  // ---- Bora on duty: a cap that was made for somebody else, white gloves and a striped baton ----
  const cap = P('M-34-140q-8-24 12-30 22-8 44 0 20 6 12 30z', '#fbfaf6') + P('M8-173q8 1 14 3 20 6 12 30H18q6-18-10-33z', '#dfe5ea') + R(-31, -144, 62, 11, '#2f5f9e', 3) + P('M-30-134q30 14 60 0l2 6q-32 15-64 0z', '#22242e') + C(0, -147, 7, '#e8c867') + P('M0-152l1.5 3.4 3.7.3-2.8 2.4.9 3.6-3.3-2-3.3 2 .9-3.6-2.8-2.4 3.7-.3z', '#d9322e');
  const officer = E(0, 0, 40, 7, '#0003') + R(-17, -40, 12, 36, '#4d4152', 4) + R(5, -40, 12, 36, '#4d4152', 4) + P('M-19-10h14q8 2 8 9h-22z', '#2b2230') + P('M3-10h14q8 2 8 9H3z', '#2b2230')
    + `<g class="body"><g class="back"></g>` + P('M-26-86h52l10 55q-36 11-72 0z', '#35507e') + P('M5-84h21l10 54q-15 5-29 5z', '#2a406a') + P('M-26-92q26-14 52 0l3 34q-29 7-58 0z', '#f4efe6') + P('M8-97q12 1 18 5l3 34q-9 2-18 3z', '#e2dace') + P('M-19-95q19 12 38 0l-3 13q-16 8-32 0z', '#d9322e') + P('M-3-84l-9 26 12-5 11 6-8-27z', '#c02624')
    + `<g class="hd">` + C(0, -122, 32, '#2d2028') + L('M-27-114q-13 14-7 34M27-114q13 14 7 34', '#2d2028', 12) + C(-34, -82, 5, '#d9322e') + C(34, -82, 5, '#d9322e') + E(0, -116, 26, 25, '#f5cfb1') + `<g class="fc">${face(-111, 26)}</g>` + P('M-28-119q2-16 12-20h32q10 4 12 20-14-3-18-10-14 8-38 10z', '#2d2028') + `<g class="cp">${cap}</g></g><g class="front"></g></g>`;
  const bora = w.add(officer, { x: 500, y: 503, k: 1.04, z: 500 }), B = { body: bora.q('.body'), hd: bora.q('.hd'), fc: bora.q('.fc'), cp: bora.q('.cp'), back: bora.q('.back'), front: bora.q('.front') };
  // each arm: elbow and hand. bat: which hand has the baton, and which way it points
  const POSE = { rest: { l: [-37, -66, -31, -44], r: [37, -66, 31, -44], bat: 200, turn: 0 }, up: { l: [-37, -66, -31, -44], r: [50, -98, 50, -142], bat: 0, turn: 0 }, side: { l: [-54, -88, -86, -90], r: [54, -88, 86, -90], bat: 90, turn: 0 }, long: { l: [-46, -92, -78, -100], r: [12, -66, 4, -48], bat: -90, turn: -1 }, salute: { l: [-37, -66, -31, -44], r: [60, -104, 31, -134], bat: 0, turn: 0 } };
  const cur = { l: POSE.rest.l.slice(), r: POSE.rest.r.slice(), bat: 200, turn: 0 }; let sig = 'rest', stiff = 1, bump = 0, saluting = 0, sway = 0;
  const arm = (s, a, c) => L(`M${25 * s}-86L${a[0].toFixed(1)} ${a[1].toFixed(1)} ${a[2].toFixed(1)} ${a[3].toFixed(1)}`, c, 12) + C(a[2], a[3], 9.5, '#fff', 'stroke="#d5dde0" stroke-width="1.6"');
  w.job(dt => {
    const p = POSE[saluting > 0 ? 'salute' : sig], q = ease(dt, 26), sag = sig === 'rest' || saluting > 0 ? 0 : (1 - stiff) * (sig === 'up' ? 24 : 34); saluting -= dt; bump = Math.max(0, bump - dt * 5);
    for (const h of ['l', 'r']) for (let i = 0; i < 4; i++) cur[h][i] = mix(cur[h][i], p[h][i] + (i % 2 && (sig !== 'long' || h === 'l') && (sig !== 'up' || h === 'r') ? sag * (i === 3 ? 1 : .5) : 0), q); cur.turn = mix(cur.turn, p.turn, q); cur.bat = mix(cur.bat, p.bat + (sig === 'side' ? sag : sig === 'long' ? -sag : sag * .6), q);
    const long = sig === 'long' && saluting <= 0, hand = long ? cur.l : cur.r, stick = `<g transform="translate(${hand[2].toFixed(1)} ${hand[3].toFixed(1)}) rotate(${(saluting > 0 ? 160 : cur.bat).toFixed(1)})">${R(-3.5, -54, 7, 58, '#fbfaf6', 3) + [-52, -36, -20].map(y => R(-3.5, y, 7, 8, '#d9322e')).join('')}</g>`;
    B.back.innerHTML = arm(1, cur.r, '#e2dace').replace(/^/, long ? '' : '<!---->') ; B.front.innerHTML = (long ? '' : arm(1, cur.r, '#e9e2d6')) + (saluting > 0 ? '' : stick) + arm(-1, cur.l, '#f4efe6'); if (!long) B.back.innerHTML = '';
    B.fc.setAttribute('transform', `translate(${(cur.turn * 12).toFixed(1)} 0)`); B.hd.setAttribute('transform', `translate(${(cur.turn * 4).toFixed(1)} ${(-bump * 3).toFixed(1)})`); B.cp.setAttribute('transform', `translate(${(cur.turn * 5 + sway * 3).toFixed(1)} ${(4 - bump * 7).toFixed(1)}) rotate(${(sway * 5).toFixed(1)} 0 -140)`); B.body.setAttribute('transform', `scale(${(1 - Math.abs(cur.turn) * .16).toFixed(3)} ${(1 + bump * .035).toFixed(3)})`); sway *= Math.exp(-dt * 3);
  });

  // ---- the officer, ironing at the kerb ----
  const kangArt = m => person({ m, coat: '#3f6fae', shade: '#335d95', skin: '#f3cbab', legs: '#2f3950', mid: L('M0-140v96', '#28497a', 3) + [-116, -92, -68].map(y => C(6, y, 3, '#e8d38c')).join('') + L('M-37-92q37 12 74 0', '#f4efe6', 7), back: C(-17, -152, 13, '#2d2028') + C(17, -152, 13, '#2d2028') + C(0, -174, 31, '#2d2028'), top: P('M-28-176q4-16 28-16t28 16q-14-6-28-6t-28 6z', '#2d2028') + G(0, -46, `<g transform="scale(1.02)">${cap}</g>`) });
  const kang = w.add(kangArt(), { ...at(-352, 178), z: 60 }); kang.k = at(0, 178).k; kit.people.kang = { name: ['Lieutenant Kang', '강 중위'], bust: `<svg viewBox="-50 -232 100 100">${kangArt()}</svg>` };
  const board = w.add(E(0, 0, 70, 7, '#0002') + L('M-44-62L36 0M44-62L-36 0', '#8a5c3b', 6) + P('M-72-72h122q18 1 24 9H-72z', '#f3e8da') + R(-72, -64, 146, 6, '#d8c6b2', 2) + P('M-44-72q-6-10 6-12l22-1q8-8 14 0l14 4q4 7-4 9z', '#fff') + `<g class="iron">${P('M-10-72q2-16 22-17h12v17z', '#8d9aa0') + L('M-4-90q10-10 24 0', '#3a2430', 5)}</g>` + L('M70-66q34 10 30 62', '#3a2430', 2), { ...at(-452, 172), k: at(0, 172).k, z: 62 });

  // the count, on a board of its own by the road
  let counted = 0, shown = 0; const tally = w.add(E(0, 0, 66, 7, '#0002') + R(-46, -60, 8, 60, '#8a5c3b') + R(38, -60, 8, 60, '#8a5c3b') + R(-86, -152, 172, 98, '#8a5c3b', 6) + R(-80, -146, 160, 86, '#d9322e', 3) + T(0, -120, 21, '오늘의 교통', '#ffd34d') + R(-68, -112, 136, 44, '#fff8ee', 3) + `<g class="n">${T(0, -78, 38, '0', '#3a2430')}</g>`, { ...at(372, 182), k: at(0, 182).k, z: 64 }), num = tally.q('.n text');
  w.job(dt => { if (shown < counted) { shown = Math.min(counted, shown + Math.max(1, (counted - shown) * dt * 4)); const n = Math.floor(shown).toLocaleString('en-US'); if (num.textContent !== n) num.textContent = n; } });

  // people waiting at the corner, who have been there for some time
  const wrap = c => R(-30, -52, 60, 40, c, 12) + L('M-30-32h60M0-52v40', '#0002', 3);
  const folk = [[Who.baek(1), 520, 214], [Who.cha(1), 605, 222], [person({ m: 1, coat: '#8c7a62', shade: '#776650', skin: '#eab892', legs: '#4d4650', back: C(0, -174, 31, '#3a2d30'), top: P('M-30-176q4-22 30-22t30 22q-30-9-60 0z', '#59624a') }), 688, 206]].map(a => w.add(a[0], { ...at(a[1], a[2]), k: at(0, a[2]).k, z: 40 })); folk.push(w.add(wrap('#c99b62'), { ...at(565, 188), k: .6, z: 58 }));

  // ---- things on wheels, all heading right as drawn ----
  const wheel = (x, r, f = '#3a3138') => G(x, -r, `<g class="wheel">${C(0, 0, r, 'none', `stroke="${f}" stroke-width="${r * .2}"`) + [0, 60, 120].map(a => `<path d="M${-r} 0H${r}" stroke="#8d8078" stroke-width="2" transform="rotate(${a})"/>`).join('') + C(0, 0, r * .2, f)}</g>`);
  const tyre = (x, r) => G(x, -r, C(0, 0, r, '#3a3138') + C(0, 0, r * .5, '#b9b1a8') + `<g class="wheel">${L(`M${-r * .4} 0h${r * .8}M0 ${-r * .4}v${r * .8}`, '#8d8078', 2.5)}</g>`);
  const rider = (coat, hat) => `<g class="jog">${L('M-6-70L10-40 2-16', '#4d4650', 11) + P('M-22-72q-2-46 16-48 22 2 20 46-18 8-36 2z', coat) + L('M8-108q20 8 26 24', coat, 10) + C(35, -82, 5.5, '#e2b08a') + C(4, -140, 20, '#3a2d30') + E(8, -136, 18, 19, '#eab892') + P('M-17-142q0-22 21-22 20 0 22 18l12 5q-26-3-55-1z', hat) + E(17, -137, 2.4, 3.4, '#33222b') + L('M14-126q5 3 8 0', '#7d3b3b', 2.4)}</g>`;
  const goose = G(-46, -62, R(-22, -4, 44, 26, '#c99b62', 5) + `<g class="jog">${E(0, -10, 19, 13, '#fffdf7') + L('M12-14q6-10 4-26', '#fffdf7', 8) + C(17, -43, 7, '#fffdf7') + P('M22-45l12 3-12 4z', '#f0862e') + C(18, -45, 1.6, '#33222b')}</g>`);
  const ART = {
    bike: () => E(0, 0, 62, 6, '#0002') + wheel(-42, 27) + wheel(44, 27) + L('M-42-27L-16-56 26-56 8-22-16-56M8-22h-50M26-56l18 29M26-56l-3-16h10', '#c02624', 5) + L('M-24-62h18', '#3a2430', 6) + goose + rider('#6f7f5e', '#59624a'),
    bikes: () => E(0, 0, 62, 6, '#0002') + wheel(-42, 27) + wheel(44, 27) + L('M-42-27L-16-56 26-56 8-22-16-56M8-22h-50M26-56l18 29M26-56l-3-16h10', '#2f7f7c', 5) + L('M-24-62h18', '#3a2430', 6) + G(-46, -62, R(-24, -20, 48, 42, '#e9e2d6', 9) + L('M-24-4h48', '#c9bfb1', 3)) + rider('#7a8a99', '#7d3b3b'),
    ox: () => E(10, 0, 140, 9, '#0002') + G(76, 0, `<g class="jog">${P('M-62-34q-6-52 38-52h46q26 0 26 30 0 26-22 26h-76z', '#b98250') + P('M46-78q8-22 34-18 20 4 22 22 0 16-18 16-28 0-38-20z', '#a87142') + L('M66-94q-2-16 10-20M80-94q8-12 20-10', '#f3e8da', 6) + E(98, -70, 11, 9, '#e2b98e') + E(80, -80, 2.6, 4, '#33222b') + L('M-60-70q-14 14-10 40', '#8f5f35', 5)}</g>` + R(-50, -40, 13, 38, '#a87142', 4) + R(-28, -40, 13, 38, '#8f5f35', 4) + R(20, -40, 13, 38, '#a87142', 4) + R(38, -40, 13, 38, '#8f5f35', 4)) + L('M10-50H-60', '#8a5c3b', 7) + R(-150, -62, 120, 13, '#94673f', 3) + [[-128, -78, '#9fc08a'], [-96, -78, '#b7d3a0'], [-64, -78, '#9fc08a'], [-112, -98, '#b7d3a0'], [-80, -98, '#9fc08a']].map(a => C(a[0], a[1], 18, a[2]) + L(`M${a[0] - 9} ${a[1] - 6}q9 10 18 0M${a[0]} ${a[1] - 10}v20`, '#7da069', 2.5)).join('') + wheel(-92, 34),
    bus: () => E(0, 0, 176, 11, '#0002') + `<g class="pole">${L('M-40-128L-120-196M-52-128L-132-190', '#4c4854', 4)}</g>` + R(-168, -132, 336, 118, '#f4ead8', 16) + R(-168, -62, 336, 48, '#d9322e', 10) + R(-168, -66, 336, 8, '#ffd34d') + [-148, -94, -40, 14, 68].map((x, i) => R(x, -120, 46, 46, '#8fa9b5', 6) + (i < 4 ? C(x + 23, -92, 13, ['#3a2d30', '#59624a', '#3a2a2c', '#7d3b3b'][i]) + E(x + 24, -88, 11, 12, '#eab892') + R(x + 8, -78, 32, 4, '#8fa9b5') : '')).join('') + P('M122-120h32q12 0 12 14v32h-44z', '#a9c9d6') + [...Array(9)].map((_, i) => T(-120 + i * 26, -32, 15, '★', '#ffd34d')).join('') + tyre(-104, 21) + tyre(104, 21),
    amb: () => E(0, 0, 100, 9, '#0002') + P('M-92-16v-74q0-12 12-12h112q8 0 14 10l18 28 26 8q8 3 8 12v28z', '#fffdf7') + P('M36-92h2q4 0 8 8l12 20H36z', '#8fa9b5') + R(-92, -44, 188, 7, '#c9bfb1') + P('M-52-92h14v14h14v14h-14v14h-14v-14h-14v-14h14z', '#d9322e') + `<g class="lamp">${P('M-6-102q0-14 12-14t12 14z', '#d9322e')}</g>` + C(50, -72, 8, '#eab892') + C(50, -77, 8, '#3a2d30') + tyre(-54, 18) + tyre(58, 18) + C(94, -34, 5, '#ffe58a'),
    truck: () => E(0, 0, 84, 9, '#0002') + `<g class="smoke">${C(52, -170, 11, '#8f8a86')}</g><g class="smoke" style="animation-delay:-.75s">${C(52, -170, 11, '#a39e99')}</g>` + R(44, -166, 17, 60, '#5b5550', 5) + R(-74, -120, 148, 60, '#7d8a5c', 5) + [-50, -18, 14, 44].map((x, i) => C(x, -122, 17, i % 2 ? '#e0b45a' : '#cfa045')).join('') + P('M-52-60l6-54q2-10 12-10h68q10 0 12 10l6 54z', '#5f7f5a') + P('M-40-74l4-36h72l4 36z', '#a9c9d6') + C(-14, -88, 11, '#3a2d30') + E(-14, -85, 10, 11, '#eab892') + R(-62, -72, 124, 46, '#6d8f66', 9) + R(-26, -64, 52, 26, '#4c6447', 4) + L('M-20-56h40M-20-48h40', '#8fae86', 3) + C(-46, -52, 9, '#fff3c4') + C(46, -52, 9, '#fff3c4') + R(-66, -30, 132, 10, '#4c4854', 4) + R(-62, -22, 22, 22, '#3a3138', 5) + R(40, -22, 22, 22, '#3a3138', 5),
    car: () => E(0, 0, 80, 9, '#0004') + R(-62, -24, 24, 24, '#17151c', 5) + R(38, -24, 24, 24, '#17151c', 5) + P('M-44-62l10-34q3-9 13-9h42q10 0 13 9l10 34z', '#1d1c25') + P('M-35-64l8-27q2-6 8-6h38q6 0 8 6l8 27z', '#343544') + P('M-20-97h16l-14 33h-14z', '#5d6075', 'opacity=".8"') + P('M-72-22v-28q0-14 14-15l18-2h80l18 2q14 1 14 15v28q0 5-6 5H-66q-6 0-6-5z', '#24232d') + P('M-70-50q4-12 14-13l18-2h76l18 2q10 1 14 13-70-10-140 0z', '#3a3a49') + R(-24, -50, 48, 23, '#101017', 4) + L('M-16-49v21M-8-49v21M0-49v21M8-49v21M16-49v21', '#8d8d9b', 2) + E(-50, -43, 13, 8, '#fff8dc') + E(50, -43, 13, 8, '#fff8dc') + R(-72, -23, 144, 7, '#8d8d9b', 3) + G(-60, -66, L('M0 0v-26', '#8d8d9b', 2) + P('M0-26h22l-5 7 5 7H0z', '#d9322e'))
  };
  // road: side or long. way: 1 to the right, -1 to the left. A side road's traffic keeps to its right, so the big ones pass behind Bora.
  const all = []; let stopAll = 0;
  function drive(kind, road, way = 1, v = 190, o = {}) {
    const side = road === 'side', X0 = Math.max(620, (w.half + 40) / .78 + 190), c = { kind, road, way, max: v, v, len: { ox: 150, bus: 176, amb: 100 }[kind] || 66, p: side ? -X0 : 2300, braked: 0, held: 0, a: w.add(ART[kind](), { z: 1 }), ...o }; if (side) c.a.flip = way; c.end = side ? X0 : -210; all.push(c); place(c); return c;
  }
  // p counts up along the side road, and down along the avenue
  const inside = c => c.road === 'side' ? c.p > -232 - c.len && c.p < 232 + c.len : c.p < 178 && c.p > -130, atLine = c => c.road === 'side' ? -262 - c.len - c.p : c.p - 208, done = c => c.road === 'side' ? c.p > c.end : c.p < c.end;
  function place(c) { const q = c.road === 'side' ? at(c.p * c.way, c.way > 0 ? -44 : 96) : at(-112, c.p); Object.assign(c.a, { x: q.x, y: q.y, k: q.k * (c.road === 'side' ? 1 : 1.05) }); c.a.z = c.road === 'side' ? c.way > 0 ? 560 : 474 : c.p > 0 ? 100 + 390 * (1 - c.p / 2400) : 600; c.a.on = c.road !== 'long' || c.p < 2290; c.a.e.classList.toggle('go', c.v > 8); }
  w.job(dt => {
    stopAll -= dt; stiff = Math.max(0, stiff - dt / 7);
    for (const c of all.slice()) {
      const line = atLine(c), past = line < 0, free = (sig === c.road || c.free) && stopAll <= 0 && !all.some(o => o !== c && o.road !== c.road && inside(o)); let want = c.max * (c.road === sig ? .45 + .55 * Math.min(1, stiff * 1.7) : 1);
      if (!past && !free) want = Math.min(want, Math.max(0, (line - 4) * 1.7)); if (past && inside(c) && c.crawl) want = c.crawl(dt); if (!past && !free && line < c.max * .55 && !c.braked) { c.braked = 1; if (c.road === 'side' && c.kind !== 'ox') w.fx('bell'); }
      if (!past && c.v < 12 && !free) c.held += dt; c.v += (want - c.v) * ease(dt, want < c.v ? 5 : 2.2); if (!past && !free && line < 5) c.v = 0; const was = c.p; c.p += (c.road === 'side' ? 1 : -1) * c.v * dt; place(c);
      if (c.p * was <= 0 && was !== c.p && !c.passed) { c.passed = 1; if (c.onPass) c.onPass(); } if (done(c)) { c.a.remove(); all.splice(all.indexOf(c), 1); c.gone = 1; }
    }
  });

  // ---- signals ----
  let slips = 0, onSnap = null, rules = true, avenue = false; const BUTTONS = () => [['side', '◀▶', 'Side road'], ['up', key(), 'Baton up'], ['long', '▲▼', 'Avenue']], key = () => kit.pad.on ? kit.pad.keys ? 'Enter' : kit.pad.A : '';
  function signal(s, quiet) {
    if (s === sig && s === 'up') return; if (s !== sig && s !== 'up' && sig !== 'up' && rules && !quiet) { slips++; w.fx('whistle'); stopAll = .9; sig = 'up'; stiff = 1; bump = 1; w.lit('up'); w.pop('Baton up first!', 500, 318); if (onSnap) onSnap('slip'); return; }
    const again = s === sig; sig = s; stiff = 1; bump = 1; w.fx(s === 'up' ? 'up' : 'snap'); w.lit(s); if (onSnap) onSnap(s, again);
  }
  w.job(() => { const d = w.dir; if (!listening) return; if (d === 'left' || d === 'right' || d === 'side') signal('side'); else if (d === 'up' && w.held !== 'up' || d === 'down' || d === 'long') signal('long'); else if (d === 'up' || w.aNew) signal('up'); });
  let listening = false, mode = null; w.job(() => { if (mode !== null && mode !== key()) listen(true); }); const listen = on => { listening = on; mode = on ? key() : null; w.moves(on ? BUTTONS() : []); if (on) w.lit(sig); }, call = t => { kit.head(t); if (t) w.fx('spk'); }, hintFor = road => w.hint(sig === road ? '' : sig === 'up' ? road : 'up');
  const good = c => c.braked ? w.pop(c.held > 6 ? 'Go on, then!' : 'On your way!', 500, 318, 'good') : w.pop(['Crisp!', 'Splendid!', 'Not a wheel slowed!'][crisp++ % 3], 500, 318, 'good'); let crisp = 0;
  // wait for one thing to pass. The buttons help more the longer it takes.
  const pass = async (c, slow = 9) => { let t = 0; await w.until(dt => { t += dt; if (t > slow && !inside(c) && !c.passed) hintFor(c.road); return c.passed || c.gone; }); w.hint(''); good(c); counted++; kit.Snd.fx('ok'); };

  // the camera
  const cam = { x: 500, y: 620, h: 0 }; let low = false;  // in a low, wide window the slogan hangs further left, clear of the line at the top
  w.view = dt => { const a = innerWidth / innerHeight, h = cam.h || (a > 2 ? 420 : clamp(860 / a, 430, 620)); if (a > 2 !== low) { low = a > 2; w.box.querySelector('.sign').setAttribute('transform', `translate(${low ? 62 : 192} 285) scale(.68)`); } w.cam.h = w.cam.h === 430 && !w.time ? h : mix(w.cam.h, h, ease(dt, 3)); w.cam.x = mix(w.cam.x, cam.x, ease(dt, 3)); w.cam.y = mix(w.cam.y, cam.y, ease(dt, 3)); };
  w.cam.x = 390; cam.x = 390; w.view(1);

  // ======== the scene ========
  bora.x = 372; bora.y = 470; bora.k = .82; bora.z = 300; B.cp.style.display = 'none'; B.front.style.display = 'none';
  const bare = `<g>${arm(-1, POSE.rest.l, '#f4efe6').replace(/<circle.*$/, C(-31, -44, 6.5, '#f0c4a4')) + arm(1, POSE.rest.r, '#e9e2d6').replace(/<circle.*$/, C(31, -44, 6.5, '#f0c4a4'))}</g>`, bareArms = document.createElementNS('http://www.w3.org/2000/svg', 'g'); bareArms.innerHTML = bare; B.body.append(bareArms);
  await w.wait(.5);
  await kit.say('kang', 'Bora! Good. You have arms.', 'The Marshal’s motorcade will pass today, and there is a crease in my left glove.');
  const first = await kit.ask('kang', 'Stand in for me while I iron it out. The avenue has been clear since five this morning, so that he can see how well the traffic flows.', ['It is flowing beautifully!', 'What do I do if a car comes?']);
  await kit.say('kang', first ? 'Direct it. And if no car comes, direct that.' : 'It takes a great deal of directing. Here. My cap, my spare gloves, my baton.');
  kit.Snd.fx('ok'); bareArms.remove(); B.cp.style.display = B.front.style.display = ''; cam.x = 500; let walk = 0; await w.until(dt => { walk = Math.min(1, walk + dt / 1.1); bora.x = mix(372, 500, walk); bora.y = mix(470, 503, walk) - Math.abs(Math.sin(walk * 16)) * 5; bora.k = mix(.82, 1.04, walk); return walk >= 1; }); bora.z = 500; bora.y = 503;

  // 1. the signals, one at a time, each with something to use it on
  listen(true); call('Baton up: everything is about to change'); let t = 0; w.hint('up'); await w.until(() => sig === 'up'); w.hint(''); kit.Snd.fx('ok'); await w.wait(1.1);
  let c = drive('bike', 'side', 1, 175); call('Face the avenue, and the side road goes'); w.hint('side'); await pass(c, 0);
  await w.wait(.5); c = drive('truck', 'long', 1, 330); call('On the avenue! Baton up, then side-on'); await pass(c, 1.5);

  // 2. traffic that has been announced
  // the loudspeaker names it, Bora waves it through, and the board counts it. The road is empty.
  async function announced(text, road, n, time) {
    call(text); let t = 0, on = 0, late = 0; await w.until(dt => { t += dt; if (t > time && !late) { late = 1; } if (t > time * .75) hintFor(road); if (sig === road) { on += dt; if (on - dt <= 0) { counted += n; w.pop('+' + n.toLocaleString('en-US'), at(372, 182).x, 312, 'good'); kit.Snd.fx('pop'); } } return on > .95; }); w.hint(''); return late;
  }
  await w.wait(.6); await announced('From the left: the record harvest, in forty trucks!', 'side', 40, 6); await w.wait(1);
  c = drive('bikes', 'side', 1, 185); call('And behind the harvest, a bicycle'); await pass(c);
  // 3. two at once: the ox is slow, and cannot be hurried by a loudspeaker
  const ox = drive('ox', 'side', -1, 92); call('A cart of cabbages from the right. The ox is a volunteer'); let truck = null, moo = 0;
  await w.until(() => { if (!truck && ox.p > -420) { truck = drive('truck', 'long', 1, 300); w.fx('engine'); } if (!moo && ox.braked) { moo = 1; w.fx('moo'); } if (ox.held > 4) hintFor('side'); return ox.passed; }); w.hint(''); good(ox); counted++; kit.Snd.fx('ok');
  if (!truck.passed) { call('Now the truck, once the ox has finished'); await pass(truck, 5); } else { counted++; good(truck); }

  // 4. the plan for the hour, on the beat
  await w.wait(.6); const PLAN = [['Two hundred coaches of delighted tourists, on the avenue!', 'long', 200], ['Three hundred tractors, from the left!', 'side', 300], ['Every one of them wishes to go back!', 'side', 300], ['The entire fishing fleet, on the avenue!', 'long', 90], ['One ambulance, not needed by anyone!', 'side', 1]];
  // a repeat: the arm has only to be snapped again
  for (let i = 0; i < PLAN.length; i++) { const [text, road, n] = PLAN[i], same = i && PLAN[i - 1][1] === road; if (same) { call(text); let ok = 0, tt = 0; onSnap = s => { if (s === road) ok = 1; }; await w.until(dt => { tt += dt; if (tt > 3) w.hint(road); return ok; }); onSnap = null; w.hint(''); counted += n; w.pop('+' + n, at(372, 182).x, 312, 'good'); kit.Snd.fx('pop'); await w.wait(.8); } else await announced(text, road, n, 5.5 - i * .6); }
  kit.Snd.fx('ok'); call('The avenue has fulfilled its plan before lunch!'); await w.wait(2.2);

  // 5. the trolleybus stops in the middle, and every crisp signal is one push
  const nudge = { v: 0, n: 0 }, bus = drive('bus', 'side', -1, 165, { crawl: dt => { if (bus.p < -60 && !nudge.stuck) return 165; if (!nudge.stuck) { nudge.stuck = 1; } nudge.v *= Math.exp(-dt * 1.9); return nudge.v; } }); call('The trolleybus from the right'); await w.until(dt => { if (!bus.braked && bus.p < -500) return false; if (bus.held > 3) hintFor('side'); return nudge.stuck; }); w.hint('');
  bus.v = 0; const pole = bus.a.q('.pole'); pole.setAttribute('transform', 'rotate(-24 -46 -128)'); w.fx('drop'); call('The trolleybus has been stopped by the US imperialists'); await w.wait(2.4);
  const push = [[-205, 'ok'], [-255, 'cha']].map((a, i) => { const f = w.add(i ? Who.cha(1) : Who.ok(1), { k: .74, z: 475 }); f.dx = a[0]; return f; }); const follow = w.job(() => { push.forEach((f, i) => { const q = at(-(bus.p + f.dx), 88 - i * 10); f.x = q.x; f.y = q.y; f.r = -clamp(nudge.v / 9, 0, 13); }); return bus.gone; });
  call('Wave it on! ◀▶ Every wave is a push'); let early = 0; onSnap = (s, again) => { if (s !== 'side') return; if (nudge.v > 62) { if (!early++) w.pop('Let them breathe', 500, 318); return; } nudge.v = 150; nudge.n++; w.pop(['Heave!', 'And again!', 'With feeling!', 'For the plan!'][nudge.n % 4], bus.a.x, 330, 'good'); };
  let idle = 0; await w.until(dt => { idle = nudge.v < 30 ? idle + dt : 0; w.hint(idle > 1.2 ? sig === 'long' ? 'up' : 'side' : ''); return bus.p > 236; }); onSnap = null; bus.crawl = null; w.hint(''); push.forEach(f => f.remove()); pole.setAttribute('transform', ''); counted++; kit.Snd.fx('ok'); call('The trolleybus has overcome!'); await w.wait(2.2);

  // 6. the avenue is cleared. Then something comes that needs to cross it.
  call('He is coming! Clear the avenue and hold it'); await w.until(dt => { t += dt; if (sig !== 'long') hintFor('long'); return sig === 'long'; }); w.hint(''); await w.wait(1.6);
  avenue = true; let ambulance = 'after'; const amb = drive('amb', 'side', -1, 230, { onPass: () => { if (!cars.length) ambulance = 'before'; } }), cars = []; call('Nothing may cross the avenue'); let pips = 0, stage6 = 0; t = 0;
  await w.until(dt => {
    t += dt; if ((pips += dt) > 1.9 && !amb.passed) { pips = 0; w.fx('pip'); } if (sig === 'long' && stiff < .3) w.hint('long'); else if (sig === 'long') w.hint(''); if (t > 6 && !stage6) { stage6 = 1; call(amb.passed ? 'Nothing has crossed the avenue' : 'Nothing is waiting to cross the avenue'); }
    if (t > 13 && stage6 === 1) { stage6 = 2; call(sig === 'long' ? 'Hold it. He may already be nearly here' : 'Turn your side to the avenue!'); } return t > 19 && !inside(amb);
  });
  const waiting = !amb.passed; if (waiting) amb.max = 0;

  // 7. nine identical black cars. Salute each one as it passes the circle.
  rules = false; listening = false; signal('long', 1); listen(false); w.moves([['a', key(), 'Salute']]); call('The motorcade! Salute each car as it passes you'); avenue = false; cam.y = 612;
  const GAP = [0, 1.55, 1.5, 1.3, 1.3, 2.3, 1.05, .95, .95], SPEED = 640; let next = 0, sent = 0, saluted = 0, over = 0, due = [], noticed = 0; const lateLines = ['That car looked at you', 'That one has slowed down to look at you', 'A curtain moved'];
  await w.until(dt => {
    next -= dt; if (sent < 9 && next <= 0) { const slow = sent === 5; const car = { a: w.add(ART.car(), { z: 1, cls: 'x-car' }), p: 2300, i: sent, v: slow ? 430 : SPEED }; cars.push(car); due.push(car); sent++; next = sent < 9 ? GAP[sent] : 0; }
    for (const q of cars) { if (q.out) continue; q.p -= q.v * dt; const g = at(-112, q.p); Object.assign(q.a, { x: g.x, y: g.y, k: g.k * 1.12, z: q.p > 0 ? 100 + 390 * (1 - q.p / 2400) : 600 - q.p }); if (!q.near && q.p < 330) { q.near = 1; w.hint(q.i < 2 ? 'a' : ''); } if (!q.by && q.p < 0) { q.by = 1; w.fx('car'); sway = -1; } if (!q.ok && !q.miss && q.p < -SPEED * .24) { q.miss = 1; over++; w.pop(lateLines[noticed++ % 3], 500, 306); w.fx('turn'); } if (q.p < -205) { q.out = 1; q.a.remove(); } }
    if (w.aNew) { saluting = .5; bump = 1; w.fx('snap'); const q = cars.find(q => !q.ok && !q.miss && q.p < q.v * .42 && q.p > -SPEED * .24); if (q) { q.ok = 1; saluted++; over++; w.hint(''); w.pop(q.i === 5 ? 'He nodded! Or it did!' : ['One!', 'Two!', 'Three!', 'Four!', 'Five!', '', 'Seven!', 'Eight!', 'Nine!'][q.i], 500, 306, 'good'); kit.Snd.fx('pop'); } }
    return over === 9 && cars.length === 9 && cars.every(q => q.out);
  });
  counted += 9; w.moves([]); kit.head(''); await w.wait(.9);

  // 8. and the side road, which has been waiting
  if (waiting) { listen(true); sig = 'long'; w.lit('long'); stiff = 1; rules = true; amb.max = 150; amb.braked = 1; const lamp = amb.a.q('.lamp'); lamp.classList.remove('lamp'); lamp.setAttribute('opacity', '.35'); let q = 0; await w.until(dt => { q += dt; if (q > 2.5) hintFor('side'); return amb.passed; }); w.hint(''); await w.until(() => amb.gone || amb.p > 330); listen(false); }
  sig = 'rest'; await w.wait(.5);

  // the officer comes back
  board.remove(); cam.x = 430; cam.y = 620; kang.z = 499; const box2 = w.add(R(-26, -30, 52, 24, '#fff8ee', 3) + R(-26, -30, 52, 24, 'none', 3, 'stroke="#d9322e" stroke-width="2.5"') + P('M-14-10q-3-10 2-12l3 4 1-6 3 0 1 6 3-5q5 3 1 13zM4-10q-3-10 2-12l3 4 1-6 3 0 1 6 3-5q5 3 1 13z', '#dfe7ee'), { z: 501 }); walk = 0; const k0 = { x: kang.x, y: kang.y, k: kang.k };
  await w.until(dt => { walk = Math.min(1, walk + dt / 1.5); kang.x = mix(k0.x, 350, walk); kang.y = mix(k0.y, 500, walk) - Math.abs(Math.sin(walk * 18)) * 4; kang.k = mix(k0.k, .98, walk); Object.assign(box2, { x: kang.x, y: kang.y - 58 * kang.k, k: kang.k }); return walk >= 1; });
  await kit.say('kang', 'Finished. Look at them. Not one crease. They are much too good to wear.');
  const cars9 = await kit.ask('kang', 'I heard it go by. How many cars were there?', ['Nine.', 'One.', 'What cars?']);
  await kit.say('kang', ['There was one. The other eight were also it.', 'That is right. All nine of them.', 'Very good. You have done this before.'][cars9], 'You should think about it, Bora. It is a post for life, until you are twenty-six.');
  const a26 = await kit.ask('kang', 'I will be here every day, in any weather.', ['When are you twenty-six?', 'How wonderful!']);
  if (!a26) await kit.say('kang', 'Thursday.'); else await kit.say('kang', 'Yes. Until Thursday.');
  kit.head('Vehicles directed: ' + counted.toLocaleString('en-US')); kit.Snd.fx('ok'); await kit.button('Hand back the baton'); w.close();
  return { counted, slips, saluted, ambulance };
};
