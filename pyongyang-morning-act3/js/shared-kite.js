// Needs the helpers in art.js.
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
