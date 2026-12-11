# Spy Network + Spymaster for the original Twine/SugarCube game

The spy network and the Spymaster skill class were written for this React port. `twine/` turns the very same code into an
add-on for the original `start_game.html` (SugarCube 2.36, game 0.8.5.x) or the House Wars `start_game_mod.html`,
so someone else can install it with one Python script.

## What to hand out
`npm run twine:build` writes `twine/dist/`. Give people **`Spy_Network_Package.zip`**:
`Spy_Network_installer.py` (the installer, everything embedded), `README_INSTALL.txt` and `Spy_Network.twee` (optional, the new passages for editing in Twine).
The README for players is [twine/README_INSTALL.txt](../twine/README_INSTALL.txt). The installer never changes the original file:
it writes `start_game_spy.html` / `start_game_mod_spy.html` and creates `Pics/Spy/<place>/` folders.

## How it works
One source of truth: the TypeScript in `src/story/lib/spy*.ts` and `src/story/passages/spy/*.ts` is compiled by `tools/build-twine.mjs` (esbuild) with
`src/story/api.ts` swapped for `twine/shim/api.ts`. The shim implements the few helpers the spy code uses (`el, html, link, action, hovertip, dialog, popup,
include, s, t, ...`) on top of SugarCube's own `State`, `Engine`, `Dialog` and `Wikifier`. The result is one script that the installer appends to the game's
Story JavaScript. It defines

- the macro `<<spyui "Name">>`, which draws a whole screen (`SpyNetwork`, `SpyOp`, `SpyderHunt` ...) or a piece of one of the game's own screens
  (`EcoHeader`, `HomeNews`, `JournalEntries`, `TitleRow`, `ClassArrows` ...) and
- `window.SpyUI` (`daily()`, `wages()`, `ours()`, `hunting()`, `huntEnemies()`), called from a few patched lines.

The pieces that appear inside other screens live in `src/story/lib/spy-hooks.ts`, and the React passages call the same functions, so the React game and the add-on cannot drift apart.

## What the installer patches (twine/installer/installer_template.py, `PATCHES`)
New passages: `SpyNetwork, SpyOp, SpyCargoOutcome, SpyTexts, SpyderHunt, SpyderOutcome, Spyder` (each is just `<<spyui "Name">>`), plus the script and a little CSS.
Existing passages get a line added or a block wrapped (each patch is a regular expression, checked before anything is written):

| Passage | Change |
|---|---|
| EcoList | page arrows beside the banner; page 2 holds "spy network" |
| WeatherTimeEffect2 | `<<run SpyUI.daily()>>` after the day's cash is added |
| Economy2 | spy wages subtracted from `$cashtot` |
| Home, ShowReport, ChrSheet | news box, daily report block, journal entries |
| AbSlaves3, MasterChange, ClearSlot | the "spy chief" title (title 14) |
| RaanaTravelAmbushEn (House Wars only) | opening lines and the Spyder's guards for our own ambushes |
| Social, Chini, RanTexts, Bio, MCTraits, Creation4 | the Spymaster class (page 2, bonuses, refund, text, title, trait, intro) |

If a required anchor is not found (another game version) the installer lists it and writes nothing.
Without House Wars (`RaanaTravelAmbushEn` missing) the cargo ambush and the Spyder hunt are never offered (`combatAvailable()` in `lib/spy-spyder.ts`).

## Pictures
The browser cannot list a folder, so the installer counts `Pics/Spy/<place>/1.jpg, 2.jpg ...` and writes the table into the script.
After adding pictures run `python Spy_Network_installer.py --art-only start_game_spy.html`.

## Changing the game's spy code
Edit the TypeScript as usual, then `npm run twine:build` and re-run the installer on a clean game file to test:

```bash
npm run twine:build
python3 twine/dist/Spy_Network_installer.py --check "/path/to/Masters of Raana/start_game.html"
```

If a new feature touches another passage of the original game, add a `Patch(...)` to `PATCHES` and, if it needs drawing, a function in `spy-hooks.ts` and an entry in `twine/entry.ts`.

## Tested
Installed on a copy of 0.8.5.2 `start_game.html` and on the House Wars `start_game_mod.html`, then in the browser: spy network screens and buttons, daily tick through Conclude Day,
Home news, journal entries and popups, spy chief title menu, Spymaster class (buy, bonuses, trait popup, clear-all refund), the travel-ambush hooks (House Wars) and the vanilla gating.
Not tested: the Spyder fight played to the end, and games other than 0.8.5.2.
