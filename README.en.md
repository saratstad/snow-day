# Snow Day (Сніговий день)

[Українська](README.md) · **English**

A winter game for children learning to read in Ukrainian. Roll snowballs, build snowmen, change the weather and put letters together into first words. The game itself is in Ukrainian.

**[Play](https://saratstad.github.io/snow-day/)**

![Snowy mountains, the game menu and Dino the dinosaur asking for the syllable "МУ"](docs/screenshot.png)

## How to play

- **Roll a snowball.** Drag a finger or the mouse across the snow.
- **Build a snowman.** Stack three snowballs.
- **Make a word.** Roll lettered snowballs next to each other. Dino shows which syllable or word is needed.
- **Write your own.** Tap a blank snowball and choose a letter.
- **Change the weather.** There is snow, blizzard, rain, frost and sun. Snowmen melt in the rain, and frost turns everything wet to ice.
- **Travel to a new world.** Every name creates its own landscape, always the same one.
- **Look for discoveries.** There are 48 in the game.

## Fishing

![A crocodile fishing from a pier while fish carrying syllables swim below](docs/fishing.png)

Tap «Риболовля» (Fishing) in the menu. Dino asks for a syllable or a word, and Croc casts the line.

- **Catch a syllable.** Listen and tap the fish that carries it. Any other fish slips off the hook, and Dino says what was on it.
- **Build a syllable or a word.** Catch the letters and pieces in order, left to right.
- **Fill the bucket.** After five catches a chest comes up. Read a word to open it. The chests hold six treasures for the pier.
- **Feed Croc.** Every caught fish stays in the bucket for Croc. Tap Croc or the fish button and assemble the fish's letters in order from the alphabet tiles so Croc can eat it. Closing costs nothing.
- **Watch the weather.** It changes every four catches. In frost the lake freezes: tap anywhere on the ice to crack open one or more holes, and tap any open hole to move the bobber there.
- **Play with the pool.** When the ice melts, drifting floes bob on the waves – tap them to push them aside or split them. Tap open water to make ripples and waves, pop rising bubbles, sway the seaweed on the bottom, and watch for tiny minnows leaping out of the water.

The syllables, the voice and the progress are shared with the snow field.

## Croc's house

![Croc's house: a jar of letters, a shelf, a table and three things to get, each with its word](docs/house.png)

Every catch leaves its letters in the bucket. Tap the round button with the little house, and Croc carries the bucket home. «Хата Крокодила» in the menu leads there from the snow field too. The walk home is not counted in the daily play time, and a tap skips it.

- **Fill the jar.** Croc pours the letters out. Tap the jar to see which ones are there.
- **Choose a thing.** It costs exactly the letters of its word: МАК takes М, А and К. Letters that are still missing are shown as dotted outlines.
- **Spell the word.** Listen, look at the picture and put the letters in order. The first time the letters show faintly in their places; after that the word is spelled from memory.
- **Go back for more.** The lake offers syllables with the missing letters more often, and the next chest always holds them.
- **Furnish the house.** There are 17 things. Spell a word again to earn stars, up to three.

Closing the exercise costs nothing: letters are only spent on a finished word.

## Good night

The game has an end. When the daily play time is up (15 minutes by default), Dino and the snowmen sing a lullaby, say goodbye and sleep until tomorrow.

## For grown-ups

Hold the «Для дорослих» (For grown-ups) button for two seconds. There you can:

- choose a level: first syllables, all syllables, or syllables and words;
- limit play time per day, add another 10 minutes, or say good night right away;
- choose how often Dino sets an exercise: every time, now and then, or rarely;
- turn the exercises off, so the child can just play;
- see which syllables and words the child knows and which they still mix up;
- download a reading report (PDF) or all records (CSV);
- erase the progress and start learning again.

A syllable counts as learned once the child gets it right on the first try on three different days.

The report shows the reading stage, progress by day, known and new syllables, common mix-ups and what to practise next. It describes results in the game and is not a professional assessment. The file is made on the device and is not sent anywhere. The daily history starts with this version.

The game has no ads, no sign-up and no data collection. Progress is stored only in the browser on your device.

## Install on a phone or tablet

Open the game in a browser and choose "Add to Home Screen" (iPhone, iPad) or "Install app" (Android). After the first launch it also works offline.

## Run it yourself

There is nothing to build and there are no dependencies. Download the repository and start any web server in its folder, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

| File | Contents |
| --- | --- |
| `index.html` | The whole game: code, drawings, fonts and voice |
| `sw.js` | Offline support |
| `manifest.webmanifest`, `icon-*.png` | Name and icons for installing |

## Contributors

- [saratstad](https://github.com/saratstad) – author
- [xdereskx](https://github.com/xdereskx) – contributor

## License

© 2026 [saratstad](https://github.com/saratstad). Licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).

You are free to copy, change and share the game if you credit the author, link to the license and say whether you made changes. For example:

> "Snow Day" (Сніговий день) by saratstad, https://github.com/saratstad/snow-day, CC BY 4.0

The full text is in [LICENSE](LICENSE). The embedded Fredoka and Nunito fonts belong to their authors and are under the separate [SIL Open Font License 1.1](https://openfontlicense.org).
