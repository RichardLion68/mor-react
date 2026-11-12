# Mods

The game's two official mods are **picture/video packs with no code**. All the logic that uses them (which folder to read, which
switch turns them on) was already part of the migrated passages, so nothing needed rewriting; this page records how they work in the port
and the tools around them.

## How they plug in

| Mod | Folder | Switched on by | Used for |
|---|---|---|---|
| **Sandman** | `../Mods/Sandman/Pics/Av<N>/...` (and `AvRan/Av<N>`, `Interiors`, `Combat`, ...) | `s.sandman === 1` per character (Options > Mods page: *Sandman's pics* sets every character's `sandman` flag) | alternative character artwork in menus, interactions, arena |
| **Animations** | `../Mods/Animations/Pics/Av<N>/*.mp4` | `s.macevid === 1` (Options > Mods: *Animations*) | short videos in service/interaction scenes |
| **Videos** (optional, not installed here) | `../Mods/Videos/*.gif` | `s.videos === 1` | a few animated gifs (arena, loot, annex) |

The folders are served straight from the game folder (`public/Mods` is a symlink to `../../Mods`), exactly like `Pics/`. Install a mod the
same way as before: drop its folder into `Mods/` next to the game, restart nothing, then switch it on in **Options > Mods** (options page 3).

## Checking your install: `npm run check:mods`

Prints which mods are installed, how big, and compares each with the mod `.zip` files sitting next to the game:

```
- Animations: installed, 475 files (1042 MB, 31 sub-folders); referenced by 2 passage(s)
- Sandman: installed, 4455 files (607 MB, 34 sub-folders); referenced by 6 passage(s)
- Videos: NOT INSTALLED; referenced by 3 passage(s)
- Animations vs "Animations(085 Public)June 19.zip": 31 picture folders in the zip, 31 installed (complete)
- Sandman vs "Sandman_mod(March 6 2025).zip": 34 picture folders in the zip, 34 installed (complete)
```

The same information is in the game's dev panel (press <kbd>`</kbd>, tab **mods**), together with every file that failed to load during
the current session and the passage that asked for it. (The dev server now answers a missing file with a real 404; before, it silently
returned the app page, which hid missing files.)

## State of the mods on this machine (found while porting)

- **Animations was only partly extracted** (just `AvRan`, 172 videos). The remaining 30 character folders were extracted from the zip on 2026-11-12 with
  `unzip -n ... -d Mods` (nothing overwritten); `npm run check:mods` now reports it complete (31 of 31 folders, 475 videos).
- **Two Sandman pictures are missing inside the pack itself** (`AvRan/Av107/inter_riding.png`, `inter_string2.png`): the game asks for them but
  the mod does not ship them (the original Twine build has the same gap).
- **The Videos mod is not installed**; the game only asks for it when `s.videos` is on.

## Notes for production packaging

Mod folders are large (Sandman ~0.6 GB, Animations up to ~1 GB). When the app is packaged later, keep them as optional downloads next to the
app rather than bundling them; the code already treats a missing mod as "pictures fail to load" (reported in the dev panel), not as a crash.
