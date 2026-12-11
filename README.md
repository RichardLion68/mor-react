# Masters of Raana — React port

A React + TypeScript + Vite port of the Twine/SugarCube game *Slavemasters of Haalu / Masters of Raana*, currently at game version **0.8.5.2 with the HouseWars mod (V16.171)**
(source: `MOR852/Masters of Raana/start_game_mod.html`; earlier sources `MOR2/start_game.html` (0.8.5.1) and `operations.html` (0.8.5) were superseded).
Local, single-player. The original files are untouched.

**New to this? Start with [`docs/authoring.md`](docs/authoring.md)**: every passage is now a TypeScript file you can edit
(`src/story/passages/`), with live reload and typed variables. `npm run new:passage -- "Name"` creates a new one.

## Version control (git)

This folder is a git repository (branch `main`). Game media (`Pics`, `Sounds`, `Fonts`, `Mods`) is **not** tracked; it lives next to the app.
Typical loop: `git status`, `git add -A`, `git commit -m "Add Wizard Tower quest"`; `git log --oneline` to browse, `git restore <file>` to undo an edit,
`git diff` to see what changed. The remote is `origin` (https://github.com/RichardLion68/mor-react.git); `git push` sends commits to GitHub and `git pull` brings others' commits in.

### Working in VS Code and with Claude in the same folder

VS Code and Claude edit the same files in this one folder, so there is nothing to sync between them. Trouble only comes from these habits:

- Use one folder and one branch. Do not open a second copy or clone of the repository.
- Commit your VS Code changes before asking Claude to work, so your edits are separate from Claude's in the history.
- Tell Claude when you have edited a file it is working on, so it re-reads it.
- Run `git pull` before starting if anyone else may have pushed.
- Do not edit the same file at the same moment as Claude; one save would overwrite the other.
- Do not hand work back with a half-finished edit sitting uncommitted.
- For a bigger change in VS Code, work on a branch (`git switch -c my-change`) and merge it into `main` when it works.
- If you hand-edit a passage in `src/story/passages`, add its name to the list of hand-edited passages in `docs/updating.md`, so a later game update keeps your edit.

## Run it

```bash
cd react-app
npm install        # once
npm run dev        # http://localhost:5173
```

Images, sounds, fonts and mods are served from the game folder through symlinks in `public/`
(`Pics`, `Sounds`, `Fonts`, `Mods` -> `../../<same name>`), so nothing is copied.
Do **not** run `npm run build` yet: it would copy ~4 GB of images into `dist/`. Production packaging is a later task.

Press <kbd>`</kbd> (backtick) in the game for the dev panel: jump to any passage, inspect/filter story variables, see engine errors.
`window.__mor` exposes `{ S, runtime, passages, play, importSaveText, exportSaveText }` in the browser console
(`S.v` = `$vars`, `S.t` = `_temps`).

## Offline use

The app needs no internet once `npm install` has been run: nothing is loaded from a CDN, Google Fonts or any other host
(only the Discord / wiki / SubscribeStar links on the lobby page need a connection, and only when clicked).
Fonts load from `public/Fonts`; if a font file is ever missing, `story.css` falls back to system fonts (Georgia, Trebuchet MS, Segoe Print / Comic Sans, Courier) so the game stays readable.
`story.css` was edited for this (a Google Fonts `@import` removed, fallback stacks added); re-running `tools/extract.mjs` would overwrite those edits.

## Status

**Phase 2** (done): all 673 passages and the date/time widgets were converted from SugarCube markup into readable, formatted TypeScript
against a small API (`src/story/api.ts`). Highlights:
- **Typed state:** `s.cash` (was `$cash`) is checked against `src/story/state.gen.ts` (4,681 variables), so typos are compile errors; `npm run typecheck` is clean.
- **Live reload:** edit a passage file and the current screen redraws with your game state kept; new files register themselves.
- **Same behaviour:** rendering all passages from your 3 real saves matches the original (565-570 identical + ~101 failing identically of 673 per save;
  only cosmetic meter markup and one test artifact differ); the click-through bot found 0 errors with identical coverage to the markup engine.
- **Content bugs surfaced** by the compiler: `docs/analysis/content-bugs.md` (11 real mistakes in the original text, kept as-is and annotated).
- `?markup` in the URL runs the old markup engine for comparison. The conversion tool is guarded (it would overwrite hand edits).
- **Folders:** passages are grouped into 15 areas (`src/story/passages/combat/`, `locations/`, `npcs/`, ...); see the table in `docs/authoring.md`.

**Milestone 1** (done): extractor, SugarCube parser/runtime, dependency map, Lobby -> Intro -> character creation -> Home playable.

**Milestone 2** (done): fidelity testing against the original with your real saves, plus the missing pieces it exposed.

- **Old `.save` files import** (Save dialog -> *Load from disk*). The port now saves in SugarCube's own format, so saves
  move **both ways** between this app and the Twine build. Slots (13) and disk saves both work.
- **Differential test:** all 675 passages rendered in both engines from each of your 3 real saves (late game; one mid-combat), same seeded randomness.
  Result per save: **~99% of passages identical or failing identically** (e.g. 571 identical + 101 same-failure of 673 on the newest save).
  Remaining differences are test artifacts: `StoryInit`, and passages whose output depends on random numbers (the original consumes one extra random per load).
  See `docs/testing.md` to repeat the test.
- **Random-walk bot:** 4,500 real clicks across the 3 saves (56-77 distinct passages each): **0 engine errors**.
- Fixed along the way (all found by the diff): `<<nobr>>` handling, `is not`, bold/italic nesting, `@@#id;..@@` spans, `@attr="expr"`,
  external links, `<<timed>>`/`<<linkreplace>>` markup, `<<textbox>>` attributes, bracket-balanced `[[link][setter]]`,
  `<<print>>`/naked `$vars` now render markup stored in variables, meters, `String.format`, passage tags as classes on `<body>`,
  and background music **playlists**.

| Piece | Where |
|---|---|
| Extractor (Twine HTML -> JSON/CSS) | `tools/extract.mjs` (one-time) |
| Parser, expression translator, renderer, macros | `src/engine/` |
| Dialog, audio + playlists, meters, hovertips, saves | `src/engine/*.ts` |
| React shell + dev panel | `src/App.tsx`, `src/DevPanel.tsx` |
| Dependency / variable map | `npm run analyze` -> `docs/analysis/` |
| Parser health check | `npm run parse-check` |
| Differential testing + bot | `tools/diff-*`, `tools/relay.mjs`, `docs/testing.md` |

## Known gaps / next steps

- **Not hand-played yet:** nobody has played combat, quests, scavenging, slave management, or the sex scenes end to end in the port.
  The diff and bot show they *render* and *navigate* identically/without errors, but long multi-step flows (a whole combat, a quest chain) deserve a real playthrough.
- **Mods:** `Sandman` and `Animations` are picture/video packs; the code that uses them was already migrated. See `docs/mods.md` (`npm run check:mods` reports what is installed).
- **Audio** is simple: `<<audio fadein/fadeout>>` timing is approximate; browsers block sound until the first click.
- **Content issues in the original** (`docs/analysis/report.md`): 78 references to passages that don't exist, 21 passages nothing links to,
  48 passages with unclosed `<div>`/`<center>` (SugarCube tolerates these; the port does too).
- **Bundle size:** the TypeScript passages total ~28 MB of source; fine for local dev, but production packaging (code-splitting, excluding `public/Pics`) is still to do.

## Layout

```
public/passages.json   extracted story (generated; loaded at startup)
src/data/              base.css (SugarCube core) + story.css (the game's 120 KB stylesheet)
src/story/             the game itself: api.ts (vocabulary), passages/<area>/*.ts, widgets.ts, state.gen.ts, index.ts
src/engine/            runtime, markup parser (legacy ?markup mode), renderer, dialog, audio, meters, saves
docs/original/         the original user script, for reference
docs/analysis/         generated graph/variable reports
docs/authoring.md      how to add and change story content
docs/updating.md       how to merge a newer release of the original game (done once: 0.8.5 -> 0.8.5.1)
docs/design/spy-chief.md the Spy Chief title and spy network (built; how it plays, how quests use it, tuning)
docs/design/spy-reports.md  proposed design for typed spy reports, tips, warnings and timed operations (not built)
docs/spy-art.md        where to put the spy network pictures, how to name them (npm run spy:art)
docs/twine-package.md   the Spy Network + Spymaster as an installer for the original Twine/SugarCube game (npm run twine:build)
docs/mods.md           mods: how they plug in, install check, what is missing here
docs/testing.md        how to run the differential tests
tools/                 extract, parse-check, analyze, diff harness/relay/compare
```

`story.css` had one typo fixed during import (`opacity; 1;` -> `opacity: 1;`); re-running `tools/extract.mjs` would overwrite it.
