# Spy network pictures

Flavour pictures for the spy network, one set per place the network watches. Folder layout, naming and the manifest command are set up;
they are shown on the report page and as thumbnails in Recent Reports (see "Where they are shown" below).

## Where they live

`public/Pics/Spy/<place>/<number>.jpg`, with `<place>` one of:

| Folder | Place |
|---|---|
| `tavern_own` | your tavern |
| `tavern_other` | other taverns |
| `docks` | the docks |
| `market` | the market |
| `wealthy` | the wealthy districts |
| `academy` | Whitehaven Academy |
| `palace` | the Palace and Senate |
| `faction_viking`, `faction_kymanto`, `faction_cyker`, `faction_bel`, `faction_ter`, `faction_preacher`, `faction_bandit`, `faction_ikaanos` | the faction agent targets (Aesir, Kymanto, Cyker, Bellemme, Teresto, Preacher's Hall, Bandits, the Republic) |
| `general` | anywhere; used when a place has no picture of its own |

The folder names are the target ids in `src/story/lib/spy-core.ts` (`TARGETS`), with `faction_` in front of a faction key. A new target gets a new folder with its id.

## Naming and format

- Number the pictures `1.jpg`, `2.jpg`, `3.jpg` ... in the place's folder, with no gaps. The game's own art uses the same numbered style (`Pics/Butt/0.png`, `Pics/Av12/...`).
- `.jpg` in lower case, 664 x 520 pixels (the size of the game's other scene pictures in `Pics/Interiors` and `Pics/Exterior`).
- Several pictures per place are fine. The game will pick one when a report is made and keep it with that report.
- A number can't be skipped: if `2.jpg` is missing, `3.jpg` is not found.

## After adding pictures

```bash
npm run spy:art
```

This scans the folders and writes `src/story/lib/spy-art.gen.ts` (how many pictures each place has, because a browser cannot list a folder). It also warns about misnamed files and gaps in the numbering. Run it every time you add, remove or renumber pictures: until you do, the game does not know about them.

## Things to know

- `public/Pics` is **not tracked by git** (all the game's media is excluded), so these pictures are not backed up on GitHub. Keep your own copy of the working files.
- At the moment `public/Pics` is a full copy of the game's `Pics` folder, not a link to it as the README describes. The app reads the copy, so put the pictures there. If that folder is ever replaced by a link to `../../Pics`, copy `Spy/` across first or it will be lost.
- `src/story/lib/spy-art.gen.ts` is tracked, so commit it after you run the command.

## Where they are shown

- **Report page (`SpyOp`, for operations, warnings and leverage):** a picture of the place across the top of the left page.
- **Recent Reports (page 3 of the Spy Network):** a small thumbnail beside each report; hovering it shows the full picture in the middle of the screen.
- **Not built (idea):** a thumbnail on the Targets page for places that have spies working there, with more pictures unlocking as the surveillance level rises.

Which picture a report gets is worked out from the report's id and its place, so it is always the same picture for that report (a report and its page show the same one). Reports for a place with no pictures use one from `general`; if that is empty too, no picture is shown and nothing looks broken.
Because the choice depends on how many pictures a place has, adding more pictures to a place can change which picture older reports show.
