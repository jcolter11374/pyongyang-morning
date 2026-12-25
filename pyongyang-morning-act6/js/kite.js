// Min-ho and his kite. Shared by every act that shows either one, so they always look the same.
// Needs the helpers in art.js (R, P, L, C, E, G, T, face, Who, Bust).
// Same school uniform as Bora. Hair that will not lie down, ears that stick out, one patched elbow, sleeves a size too short.
Who.minho = (m) => E(0, 0, 36, 7, '#0002') + R(-17, -40, 13, 38, '#4b5568', 4) + R(4, -40, 13, 38, '#414a5c', 4) + R(-20, -9, 17, 10, '#2b2230', 5) + R(3, -9, 17, 10, '#2b2230', 5)
  + P('M-26-92q26-14 52 0l3 54q-29 8-58 0z', '#f4efe6') + P('M8-98q12 2 18 6l3 54q-11 3-21 4z', '#e2dace')
  + L('M-25-88q-15 14-12 30', '#f4efe6', 12) + L('M25-88q15 14 12 30', '#e2dace', 12) + L('M-37-60l-1 8M37-60l1 8', '#f0c4a4', 8) + C(-38, -48, 6, '#f0c4a4') + C(38, -48, 6, '#f0c4a4')
  + R(29, -80, 12, 12, '#a8b9c9', 2, 'transform="rotate(-24 35 -74)"') + L('M31-80l9 4M30-71l9 4', '#6b7f92', 1.6)
  + P('M-19-95q19 12 38 0l-3 13q-16 8-32 0z', '#d9322e') + P('M4-85l-3 27 11-7 11 4-10-26z', '#c02624')
  + E(-28, -113, 7, 9, '#f0c4a4') + E(28, -113, 7, 9, '#f0c4a4') + E(-28, -113, 3.5, 5, '#dda585') + E(28, -113, 3.5, 5, '#dda585')
  + E(0, -116, 26, 25, '#f5cfb1') + P('M-28-116q-1-30 28-31 28 1 28 31-6-4-8-12-6 6-12 5-4 5-12 3-8 4-14 0-6 0-10 4z', '#3a2a24')
  + P('M-10-144l-7-15 13 9 1-17 9 16 12-9-6 17z', '#3a2a24') + face(-112, 26, m) + (m ? '' : R(-2, -101.6, 4, 4, '#fff', 1));
Bust.minho = '-46 -168 92 92';

// The kite is a Korean shield kite: a tall rectangle with a round hole in the middle.
// It is a smiling sun sticker turned face down. Stickers are printed on the backs of old exercise books, so it has faint blue lines.
// The red patch on the corner is the end of Min-ho's scarf. Short string tail. 90 wide, 116 tall, centred on 0,0.
// drawing: optional image URL of what the player drew on it (180x232).
const kiteArt = (drawing, tail = 1) => '<g>' + (tail ? L('M0 56q-14 18 0 34t-2 34', '#8a7a66', 2.4) : '')
  + `<path fill-rule="evenodd" d="M-45-58h90v116h-90zM0-17a17 17 0 1 0 .01 0z" fill="#f9f4e6" stroke="#d8cdb6" stroke-width="2"/>`
  + [-46, -36, -26, 26, 36, 46].map(y => L(`M-44 ${y}h88`, '#9dbbd6', 1.2)).join('') + [-16, -6, 4, 14].map(y => L(`M-44 ${y}h23M21 ${y}h23`, '#9dbbd6', 1.2)).join('') + L('M-32-57v114', '#e2a39c', 1.2)
  + P('M20-59h26v24l-25-2z', '#d9322e') + L('M23-39l20 1.500M22-55l-.5 13', '#fff', 1.2, 'stroke-dasharray="3 3"')
  + (drawing ? `<image href="${drawing}" x="-45" y="-58" width="90" height="116"/>` : '')
  + L('M-43-56L-12-16M12 16L43 56M43-56L12-16M-12 16L-43 56', '#b08a4a', 3) + L('M-45-57h90', '#b08a4a', 4) + '</g>';
