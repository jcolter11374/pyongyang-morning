# Metro, tower, gifts

Three set pieces that share one canvas stage, `act3/stage2d.js` (camera, bitmaps, Bora, the eight little ones, passengers). Each loads it by itself. Keep `act3/` and `act4/` side by side, because `act4/gifts` uses files from `act3/`.

| Play it alone | Where | Pass in `kit.bag` | Returns |
|---|---|---|---|
| `?set=act3/metro` | act three, Wed Oct 7, before the tower | nothing | `{ ninth, noted, swept, falls }` |
| `?set=act3/tower` | right after the metro | `ninth` from the metro | `{ polished, nest, loose }` |
| `?set=act4/gifts` | act four, Thu Oct 8, a wing of the house on the hill | nothing | `{ shine, cups, croc }` |

- `ninth` 1: Dan, the bareheaded child who does homework under the station lamps, came along. Dan then stands with the class and is there inside the torch.
- `nest` 1: the magpie's nest was left on its day. `loose` 1: the last lamp was left loose, so a few windows in Building 14 stay lit. Act six could remember that one.
- `croc` 1: the crocodile got the quilt from Building 14; 0: it is number 220,001 on the shelf. `cups`: how many of six arrived. `shine`: per cent of floor polished.
- For testing, `kit.bag.from` starts at a part: metro 1 to 5, tower 1 to 4, gifts 1 to 4. `g.state` is only read by test scripts.

Things later scenes should know: Min-ho has found the seventeen leap days that the tower leaves out, and means to keep February 29, 2028 for himself. Tan's great-uncle went down to dig the metro on October 20, 1971, and nobody says what happened. Housekeeper Jang sits down only when the lights think that nobody is there. The olive green square in the quilt is still nobody's.
The gifts scene assumes that the quilt left Building 14 before it starts.
