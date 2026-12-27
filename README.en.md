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
- **Look for discoveries.** There are 34 in the game.

## Good night

The game has an end. When the daily play time is up (15 minutes by default), Dino and the snowmen sing a lullaby, say goodbye and sleep until tomorrow.

## For grown-ups

Hold the «Для дорослих» (For grown-ups) button for two seconds. There you can:

- choose a level: first syllables, all syllables, or syllables and words;
- limit play time per day, add another 10 minutes, or say good night right away;
- choose how often Dino sets an exercise: every time, now and then, or rarely;
- turn the exercises off, so the child can just play;
- see which syllables and words the child knows and which they still mix up;
- erase the progress and start learning again.

A syllable counts as learned once the child gets it right on the first try on three different days.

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
