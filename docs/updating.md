# Updating to a newer release of the original game

The TypeScript passages are now the source of truth, so a new Twine release (a new `start_game.html`) has to be merged in, not just re-imported.
This is how version **0.8.5 -> 0.8.5.1** was applied (2026-11-12), and how to repeat it for the next release.

## What the update contained (0.8.5 -> 0.8.5.1)

- 3 new passages: `HomePics` (home), `Kateryna` (npcs), `Sultan` (locations: the new Sultan's Cup tavern in Gritter's Cove).
- 201 existing passages changed (204 in the Twine markup; 3 differed only in whitespace/comments). Biggest: `M4ScavingTexts`, `M4Scaving`, `Mid`, `Jobs`, `ScavEngineTexts`, `GenEn`, `SerfDoEngine`, `QuestTexts`.
- Script: drag-to-scroll world map (`.worldmap`, now `src/engine/worldmap.ts`); stamina bar tooltip fix.
- Stylesheet: world-map and map-marker classes (`.worldmap`, `.gc1`-`.gc4`, `.sultan`, ...).
- Media: 633 new pictures (new maps, character art), 4 new sounds, 85 updated files. Your previous copies of the 85 replaced files are in `MOR/_backup_before_0.8.5.1_update/`.

## Safe procedure (what was done)

1. **Extract the new file into a scratch copy of this project** and run the same conversion pipeline there
   (`tools/extract.mjs <new.html>`, `tools/analyze.ts`, `tools/compile-story.ts --really-overwrite-all-passages`, `tools/gen-state.ts`, prettier, `tools/ts-suppress.ts`, `tools/group-passages.ts --apply`).
   Never run the conversion in the real project: it overwrites everything.
2. **Compare scratch vs. your files by passage name** (`meta.name`). Because the conversion is deterministic, a passage whose Twine text did not change converts to a byte-identical
   file, so the set of differing files is exactly the set of upstream changes.
3. **Only copy a changed file over yours if you have not edited it** (`git status` / `git diff` is clean for that file). If you *have* edited a passage that also changed upstream,
   merge by hand: keep the scratch version next to it (e.g. `Foo.incoming.ts`) and diff the two.
4. Copy new passages into the folder that fits them; add them to `docs/analysis/passage-areas.json`.
5. Replace `public/passages.json`, `src/data/story.css` (re-apply the one-line CSS typo fix `opacity; 1;` -> `opacity: 1;` if it is still there) and `docs/original/user-script.js`;
   port any new script behaviour into `src/engine/` by hand.
6. Regenerate `src/story/state.gen.ts` (`npx tsx tools/gen-state.ts`) and run `npm run typecheck`.
7. Verify with the differential test against the **new** original (`docs/testing.md`; serve the folder that contains the new `start_game.html` on port 8081).
8. Sync new media: `rsync -a --ignore-existing --exclude=.DS_Store NEW/Pics/ MOR/Pics/` (same for `Sounds`), and decide separately about files that differ (back them up first).

Result for 0.8.5.1: 568 of 676 passages identical to the new original and 102 failing identically (needing link context) on the newest save; the rest are the known meter-markup and `StoryInit` test artifacts.

## Second update: 0.8.5.1 -> 0.8.5.2 + HouseWars (2026-11-30)

Same procedure, with these differences: the new file (`MOR852/Masters of Raana/start_game_mod.html`) is the 0.8.5.2 game *with* the HouseWars mod.
Only the 6 Spy Chief hook files were hand-edited, so after converting in a scratch copy the passage set was compared by name and everything that
differed was copied, except those 6, whose hooks were re-applied from the Spy Chief commit (`git show ab1f547`, `patch --fuzz=3`).
The runtime script is split by `tools/extract-mod-runtime.mjs` (see `docs/mods.md`). Result: 106 new + 262 changed passages, typecheck clean.

> **Hand-edited passages to re-merge after an update** (the three-way merge in the third update handles them): `AbSlaves3`, `MasterChange`, `ClearSlot`, `Economy2`, `WeatherTimeEffect2`, `EcoList` (Spy Chief), `M4ScavingTexts` (stray tag), and for spy reports `Home`, `ShowReport`, `ChrSheet`, `QuestTexts`, `RaanaTravelAmbushEn`; also `StoryInit` (browser tab title set to Fantasy Football) and `HouseControl` (auto-buy supplies toggles). New files of ours (never overwritten): `passages/spy/*`, `passages/npcs/Spyder.ts`, `lib/spy*.ts`, `lib/autobuy.ts`.

### Third update: HouseWars V16.145 -> V16.171 (2026-11-30)

Because several files now carried hand edits (Spy Chief hooks, one stray-tag fix), this time every passage was merged three ways by name:
old conversion (kept from the previous update) vs new conversion vs your file; untouched files were copied, edited ones merged with `git merge-file`
(5 clean merges, 0 conflicts; 58 passages updated, none added). Then `extract-mod-runtime`, CSS, state regeneration, differential test (663 identical,
103 same-failure, 16 known cosmetic/random-dependent differences of 782) and the fuzz bot (0 errors).

## If you edit passages that upstream also changes

Keep your edits in separate passages/files where possible (new files never conflict). For edits to existing passages, commit them in git first; the commit history then shows exactly what you changed
relative to the converted original, which makes a three-way merge (original -> your version, original -> new release) straightforward.
