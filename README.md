# Cozy Crash

Explore cozy, colorful rooms packed with things to find and things to smash.
Hunt for objects, wreck the furniture, or do both, and sort your finds into the bins!

Five rooms, for phones and computers, in English and Odia. Plain HTML, CSS and JavaScript, with no build step and no outside services.

## Play it on your computer

Unzip the folder and double-click `index.html`.

To test it the way a real website runs (needed for installing it and offline play), run this in the folder, then open http://localhost:8000:

    python3 -m http.server 8000

## Put it online

Upload everything in this folder to any static web host. There is nothing to build.

## Where things are

| File | What it holds |
|---|---|
| `js/lang.js` | English and Odia. Every Odia translation is in this file |
| `js/art.js` | Drawings of every object and piece of furniture |
| `js/rooms.js` | The chapters: what stands where, and what is hidden |
| `js/game.js` | The rules: hitting, sorting, tray, rage, hints |
| `js/sound.js` | Sounds, made in code |
| `js/picture.js` | Draws the room and the effects |
| `js/main.js` | Chapter and About screens, taps and saved progress |
| `css/style.css` | Colors and layout |
| `sw.js` | Offline play. If you add a file, list it here |

Progress and best times are saved in each player's own browser.

Fonts: Lilita One, Nunito and Baloo Bhaina 2 (Odia), under the SIL Open Font License (see `fonts/`).
