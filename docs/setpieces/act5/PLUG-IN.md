# Act five: the mass games and the flower show

Two set pieces, each one `.js` file with a `.css` file beside it. Nothing else in the game was changed.

| File | Try it alone | Run it in the act |
| --- | --- | --- |
| `mass-games.js`, `mass-games.css` | `index.html?set=act5/mass-games` | `await Kit.run('mass-games', { ov, Snd, bag })` |
| `flower-show.js`, `flower-show.css` | `index.html?set=act5/flower-show` | `await Kit.run('flower-show', { ov, Snd, bag })` |

Order in the act: the flower show in the daytime, the mass games in the evening, the form that night.
Both bring their own copies of Min-ho, Jin and the Ohs, used only while `Kit.Who` lacks them.

## Mass games

Bora sits in row 21, seat 17, of the card section at the Rungrado May Day Stadium, and turns a colored card on the beat.
The show is seen as television shows it. The better she keeps time, the further away the camera goes.
A practice comes first, and goes round again until it is right or has been heard three times. Mistakes in the show never end it.

Result:

- `turns`, `together`: how many cards were turned, and how many of them in time.
- `wrongCard`: always `true`. The tired boy in seat 18 shows the wrong card, in the Marshal's tooth.
- `said`: what Bora answers when Leader Ri asks who said "That one's tired": `'tv'`, `'me'` or `'min'`.
- `leaned`: `true` if Bora leaned over and covered seat 18 as well. If `false`, the picture gets a sticker over the tooth.

The form later that night can ask about `said` and `leaned`.

The music is a list of notes in `SCORE`, played by the game's own band as the theme `mass-games`. The cards follow the band's clock, not a timer.
Start the act's own song again after the scene if the scene did not come from it.

## Flower show

Building 14 has one Kimjongilia and one heater, and the heater is for the flower. Sunlight is at one end of the room and warmth at the other.
Whoever stands at the heater gets warm. When Leader Ri looks in, everybody has to be admiring the flower. Then the electricity goes to the Ryugyong Hotel.
Last comes the exhibition hall, where the pot is found again by the end of Min-ho's kite string (left over from act three).

Result:

- `petals`: 40 if none are missing.
- `sentOut`: how many times Leader Ri sent the neighbors away from the heater, 0 to 3.
- `warmed`: how many of the six were warm when the electricity went.
- `found`: always `true`.

The flower cannot die and nobody can get stuck. After fourteen wrong pots in the hall, Min-ho points at the right one.

## Where the details come from

- The mass games are held at the Rungrado May Day Stadium. The last ones known were in October 2025. None were found announced for 2026, so this is the game's invention.
- The picture is made by thousands of schoolchildren turning the pages of a book of colored cards. Reports give 12,000 to 30,000.
- Kimilsungia: a violet Dendrobium orchid from Bogor, offered by President Sukarno in 1965. Kim Il Sung is said to have declined first.
- Kimjongilia: a red begonia bred by Kamo Mototeru of Japan, 1988. It likes 15 to 25 degrees and long days.
- Exhibitions of both flowers are real, also for Party Foundation Day (KCNA, October 2010). Model rockets stood among the flowers in February 2016 (AP).
- "Samsu County. The grower is having a rest in the country, for six months": Daily NK reported a greenhouse manager there sentenced to six months of labor when the flowers froze. One source, not confirmed.
- Invented for the joke: number 1,114, the shared first place, the paper flowers, 22 degrees.
