# Authoring guide: adding and changing story content

Every Twine passage is now a TypeScript file in `src/story/passages/<area>/` (673 of them in 15 folders, plus date/time helpers in `src/story/widgets.ts`).
There is no Twine, no SugarCube and no build step to learn: edit a file and the running game redraws the current passage
(`npm run dev`, game state is kept).

## The 60-second version

```bash
npm run new:passage -- "Wizard Tower" --area locations --tags gray   # creates src/story/passages/locations/Wizard_Tower.ts
```

```ts
import { el, html, text, show, link, action, include, s } from '../../api';

export const meta = { name: 'Wizard Tower', tags: ['gray'] };

export default function p_Wizard_Tower() {
  el('div', { class: 'story' }, () => {
    html('<h3>Wizard Tower</h3>');
    text('A spiral stair climbs into the clouds. You have $');
    show(s.cash);
    text('.');
    if (s.cash >= 50) link('Buy a spell scroll', 'Wizard Tower', () => { s.cash -= 50; s.scrolls = (s.scrolls ?? 0) + 1; });
    link('Back home', 'Home');
  });
}
```

That's it: the file registers itself (no list to update; the folder is only for your own tidiness, the passage name in `meta` is what counts). Link to it from any passage with `link('Visit the tower', 'Wizard Tower')`,
or jump to it from the dev panel (press <kbd>`</kbd> in the game, "passages").

## Where things live

| Folder | What's in it |
|---|---|
| `core/` | start-up, StoryInit, options/settings menus, difficulty, sounds, reports, lore popups (History) |
| `creation/` | character creation and the opening tutorial |
| `home/` | your house: Home, rooms, bathroom, nursery, crafting stations, library, parties, end-of-day |
| `locations/` | towns and places (Market, Docks, Palace, Church, Velvet, ...) and their text passages |
| `npcs/` | named characters |
| `slaves/` | household/slave management: slots, traits, followers, academy, training, checks |
| `scenes/` | the intimate-scene engines and their text |
| `interaction/` | talking, persuading, gifts, askings and other conversation engines |
| `combat/` | combat, enemies, loot, arena, weapons |
| `exploration/` | scavenging, hunting, travel, maps, camp |
| `economy/` | selling/buying, jobs, businesses, production yields, prostitution houses |
| `inventory/` | inventory, clothing, drugs |
| `factions/` | faction and city/palace/fort effects |
| `events/` | random events and random-encounter generators |
| `quests/` | quests, clues, keypads/terminals, journal, mail |

The sorting used the passage names plus the link/include graph (`docs/analysis/passage-areas.json` has every passage's area). A few
passages are in a debatable folder; just move the file, nothing else needs to change (imports of `'../../api'` stay the same at this depth).

## How a passage works

A passage is a function that **appends output**. Everything else is ordinary TypeScript: `if`, `for`, helper functions, imports.
Code runs top to bottom each time the passage is shown.

| Old SugarCube markup | Now (TypeScript) |
|---|---|
| `$cash` (print) | `show(s.cash)` |
| `<<set $cash to 5>>` | `s.cash = 5;` |
| `<<set $cash -= 5>>` | `s.cash -= 5;` |
| `<<unset $flag>>` | `delete s.flag;` |
| `_temp` (temporary variable) | `t.temp` |
| `<<if $a is 1>> ... <<elseif ...>> ... <<else>> ... <</if>>` | `if (s.a === 1) { ... } else if (...) { ... } else { ... }` |
| `<<for _i range $items>>` | `for (t.i of values(s.items)) { ... }` |
| `<<print expr>>` | `print(expr)` |
| `[[Go|Market]]` | `link('Go', 'Market')` |
| `[[Buy|Market][$cash -= 5]]` | `link('Buy', 'Market', () => { s.cash -= 5; })` |
| `<<link "Rest">> ... <</link>>` (no navigation) | `action('Rest', () => { ... })` |
| `<<link "Rest" "Home">> ... <</link>>` | `action('Rest', () => { ... }, 'Home')` |
| `<<goto "Home">>` | `goto('Home')` (rest of the passage is skipped) |
| `<<include "Hud">>` | `include('Hud')` |
| `[img[Pics/x.png]]` | `image('Pics/x.png')` |
| `[img[Pics/x.png][Home]]` | `imageLink('Pics/x.png', 'Home')` |
| `<<timed 2s>> ... <</timed>>` | `timed('2s', () => { ... })` |
| `<<fadein 2s>> ... <</fadein>>` | `fadeIn('2s', () => { ... })` |
| `<<hovertip "Tip">> ... <</hovertip>>` | `hovertip('Tip', () => { ... })` |
| `<<audio "click" volume 0.8 play>>` | `audio('click', 'volume', 0.8, 'play')` |
| `<<addmins 30>>` / `<<time12hr>>` | `addmins(30)` / `time12hr()` (import from `'../widgets'`) |
| `<<popup "QuestTexts">>` | `popup('QuestTexts')` |
| `<div class="x">...</div>` | `el('div', { class: 'x' }, () => { ... })`, or `html('<div class="x">static</div>')` when there is no logic inside |

`api.ts` (`src/story/api.ts`) is the whole vocabulary; each function has a doc comment, so your editor shows help as you type.

## State variables

`s.<name>` is a story variable (formerly `$name`), `t.<name>` a temporary one (formerly `_name`).
`s` is typed from `src/story/state.gen.ts`, which lists all 4,681 existing variables, so **typos are compile errors** (`s.cahs` -> error)
and your editor autocompletes names. To introduce a new variable, add a line to that interface: `scrolls?: any;`.

Check your work any time with `npm run typecheck`.

## Writing a longer story or quest

Put related passages in their own files and connect them with `link(...)` / `goto(...)`. Share logic with normal functions:

```ts
// src/story/lib/quest.ts
import { s } from '../api';
export const questDone = (id: number) => s.quest_dengi >= id;
```

Anything importable from `../api` works inside passages. For text that is mostly prose with a bit of logic, mix `html(...)`/`text(...)`
with plain `if`s; for a branching scene use several small passages instead of one giant one (very large functions slow TypeScript down:
5 of the migrated passages are too big for it to check, see below).

## Running the original markup instead

Open `http://localhost:5173/?markup` to run the original SugarCube markup engine from `public/passages.json` (useful for comparisons,
see `docs/testing.md`). The default is the TypeScript passages. New passages exist only in TypeScript.

## Things to know about the migration

- **Behaviour is unchanged.** Rendering all 675 passages from your three real saves gives the same output as the original game
  (`docs/testing.md`), and a click-through bot found no errors.
- **Content bugs the migration surfaced** are listed in `docs/analysis/content-bugs.md`: 11 spots in the original text that are real mistakes
  (for example `s.swag += swa`, `s.chance += (-40, -30, -50, ...)`, `[...].contains(...)`, an undefined `deep`). They are kept as-is, marked with
  `// @ts-ignore -- original content bug`, so the game plays exactly as before; fix them when you like.
- **Five passages are too large** for TypeScript's flow analysis (`AskEngine`, `CombatRoll`, `EventStories`, `MScavingTexts`, `SlaveSay`) and have
  type checking switched off at the top of the file. Splitting them into smaller passages/functions would turn it back on.
- **Errors inside a passage** stop that passage at the failing line and leave a red marker you can hover; the passage that *included* it keeps going.
- **The Twine->TypeScript conversion tool (`tools/compile-story.ts`) is a one-time migration** and refuses to run without a scary flag, because it would overwrite your edits and the folder layout.
- Some old inline `<<script>>` code is kept verbatim inside `legacy(() => { ... })`; modernise it when convenient.
