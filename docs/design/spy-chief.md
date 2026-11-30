# Design: the Spy Chief title and spy network

Status: **built (2026-11-15)**: the title, the network screen, wages and the daily tick. The Caitlin quest that will use it is not built yet. Numbers are starting values to tune. Written 2026-11-15 from a read of the code and the newest save
(`MOR2/slavemasters-of-haalu-20260811-152139.save`).

## Goal

A new household title, the **Spy Chief**, who runs the MC's spy network and gives bonuses to gathering information (quality of results, number of
spies available). It also becomes the backbone for the "stolen research" quest involving Caitlin (see `docs/design/` for that quest when written).

## What the game already has (findings)

- **Titles are numbers on the NPC** (`npc.title`): 1 Head maid/Butler, 2 Pantry girl, 3 Quartermaster, 4 Nanny, 5 Floor crawler, 6 Skulduggerist,
  7 Head chef, 8 Nurse, 10 Slave mistress, 11 Herald, 12 Stewardess, 13 Skulduggerist (second label). **Next free number: 14.**
- **Where a title is wired up:**
  - assignment menu and eligibility: `src/story/passages/slaves/AbSlaves3.ts` (labels around the `t.titled = '...'` chain, links around `s.titlechange = N`)
  - applying / revoking: `home/MasterChange.ts` (`s.titlechange`), cleared when the NPC leaves in `slaves/ClearSlot.ts`
  - daily effects: `economy/JobTitle.ts` and `home/Mid.ts`
  - info popup text: `quests/QuestTexts.ts` (Quartermaster is `s.tutorial === 113`)
  - single-holder variable: Quartermaster uses `s.quarter` (set in `MasterChange`, reset in `Start`/`Patcher`/`ClearSlot`/`Home`)
- **Quartermaster is the template:** each bonus has a minimum skill, each penalty a matching low-skill risk, and Affection (Neutral+) is required.
- **Skulduggerist** (Rebecca-only unique title) already turns "information" into daily income from gangs. The Spy Chief is about information
  *quality and network size*, not income, so they do not overlap.
- **NPC stats available** (as the game's own LOG screen labels them): attributes Strength, Dexterity, Stamina, Intelligence (`int`), Willpower, Kindness, Charisma, Beauty;
  skills Academics (`aca`), Science, Administration (`admin`), Medicine, Discipline, Domestic, Acrobatics (`acro`), Ranged, Melee, Dancing, **Performance** (field `per`), Gardening, Survival,
  plus Affection (`masterlove`), Respect, Fear, Happiness, Corruption and the `traitstealth` trait. NPCs have **no Stealth, Manipulate or Perception**
  (only the MC has Stealth/Manipulate). *Correction (2026-11-16): the first draft used "Perception" for the `per` field; it is Performance, so it was removed.*
- **Administration is low across the household** (median 7, upper quarter 10, a few high: Armand 92, Stacey 60), so its minimum is modest (20) and acts as a real filter.
- **Investment records** (`s.inve.cat` is Caitlin's clinic: `{ money, main, sec, three, standing, yield }`) are a ready template for a network record `s.inve.spy`.

## Role design

### Appointment minimums (household member, health >= 1, not bound)

| Stat | Minimum | Reason |
|---|---|---|
| Intelligence | 50 | analysis, avoiding false leads |
| Administration | 20 | running an organisation; few have it, so it filters |
| Charisma | 40 | handling informants |
| Discipline | 40 | keeps the network quiet |
| Willpower | 25 | resists being turned |
| Affection | 50 | loyalty (Quartermaster uses Neutral = 30) |

On the newest save this admits Stacey, Doyle, Ayden and Ellen (Armand has Administration 92 but Willpower 10). A narrow pool is intended: appointing is a real choice.

### Spy Rating (0-100)

Intelligence 35%, Administration 25% (scaled x2, capped at 100), Charisma 15%, Academics 10%, Discipline 10%, +5 for the stealth trait.
On the newest save: Stacey 88 (Spymaster), Doyle 60 (Professional), Ayden 58 and Ellen 58 (Established); household median 34. The Docks target's bonus uses Survival.

| Tier | Rating | Spies available | Info bonus |
|---|---|---|---|
| Rookie | < 40 | 2 | +0 |
| Established | 40-59 | 4 | +5 |
| Professional | 60-79 | 6 | +10 |
| Spymaster | 80+ | 8 | +15 |

Network investments (agents, training, safehouses via `s.inve.spy` levels) add on top; hard cap about 12 spies.

### Information quality (the "intel roll")

When a quest or event asks for information: `random(1,100)` + tier bonus + per-assigned-spy bonus + situational bonus (for example owning a tavern)
versus a difficulty. Result tiers: rumor, solid lead, confirmed fact, secret. Different information leans on different stats (Intelligence for analysis,
Charisma for taverns and informants).

### Assigning spies to targets

Own taverns, other taverns (Sultan's Cup, Alebarrel, Sloppy Moe's, Furry's, Dockgrave Tavern, Hunter's Oasis, Velvet Room), districts (Docks, Market,
Westside), factions, the Academy, the Palace. Each target yields something different: quest leads, raid warnings, trade/price edge, or leverage (Influence).

### Costs and risks

- daily wage per spy
- daily exposure chance per spy (reduced by Spy Rating); a caught spy is lost and gives a small faction penalty
- low-Intelligence chief: higher chance of false leads
- low Affection/Willpower: chance of the chief selling information
- network "goes dark" while the chief is injured, captured, or revoked, then rebuilds slowly under a replacement

### Progression

Slow gain of a "Spymaster" trait (like Quartermasters gain Perfectionist); network upgrades through `s.inve.spy`.

## Code touch-points (when built)

1. New title number 14, label and eligibility link in `AbSlaves3`, apply/revoke in `MasterChange`, clear in `ClearSlot`, holder variable `s.spychief` (initialised in `Start`/`Patcher`).
2. Info popup in `QuestTexts` under an unused id (highest in use is 1063).
3. Daily effects in `JobTitle`/`Mid` (copy the chief's rating into a global each day, as `Mid` does with `s.qtech`).
4. A "Spy network" line in `HouseControl`.
5. One helper `intelRoll(target, difficulty)` in a new `src/story/lib/` file, used by quests.
6. New state variables added to `src/story/state.gen.ts`.

Put the new logic in new files and keep edits to existing big passages to one-line hooks.

## Tie-in: "The Stolen Research" (Caitlin quest)

Each lead (own tavern, other taverns, the Academy, the Docks) becomes an `intelRoll`; a stronger network gives better clues. The quest triggers 10 days after
the clinic opens (`s.inve.cat` exists, `s.npc.av13.state === 0`; add an `opened: s.days` stamp where the clinic record is created in `events/RoamTexts.ts`).

## Decisions (2026-11-15)

1. **One holder only** (`s.spychief` = girlid, like `s.quarter`).
2. **Any status**: slaves and free household members alike.
3. **Real money per day**: wages are charged through the daily economy (`Economy2`), upgrades are one-time purchases.
4. **Open to anyone who qualifies** (no unique character).
5. **Full spy network screen** (`SpyNetwork`, linked from the Household Overview / `EcoList`), not just a popup.

Money scale (tunable in `src/story/lib/spy-core.ts`): wages $25/spy/day (+$10 per training level); upgrades $2k-$20k.
Your saves hold tens of millions of cash (test saves), but a normal daily net is roughly -$400..+$2,700, so prices target that.

## Implementation map (built)

- `src/story/lib/spy-core.ts`: pure rules (requirements, rating, tiers, capacity, bonuses, exposure, wages, targets, roll maths). Unit-tested by `npm run test:spy`.
- `src/story/lib/spy.ts`: game-state side (chief lookup, assignment, upgrades, `spyWagesPerDay()`, `spyDaily()`, `intelRoll()`).
- `src/story/passages/spy/SpyNetwork.ts`: the network screen. `spy/SpyTexts.ts`: the title info popup.
- Reports and operations: see `spy-reports.md`. More hooks: `Home`, `ShowReport`, `ChrSheet`, `QuestTexts`, `RaanaTravelAmbushEn`.
- Hooks: `AbSlaves3` (title menu entry), `MasterChange` (apply/revoke), `ClearSlot` (NPC leaves), `Economy2` (wages), `WeatherTimeEffect2` (daily tick), `EcoList` (link).
- New variables: `s.spychief`, `s.spynet`.
- Not built: the Caitlin quest (intentionally postponed).

## How it plays

1. Open a household member's menu, **Titles**, and choose **spy chief** (the (i) button explains the role). Anyone who meets the minimums can be appointed; the title is
   taken by one person at a time. If they are not eligible, hover the greyed entry to see which stats are short.
2. **Household Overview > spy network** opens the network screen: status, upgrades, and a row per target with `[-] n [+]` to assign spies.
3. Each day (at the daily economy tick): working spies build **surveillance** on their target, may be **caught** (exposure %), and sometimes produce a **report**.
   Wages ($25/spy/day, +$10 per training level) are part of the daily economy (`Economy2`). A caught spy is replaced every 5 days for $200 and returns to the same target.
4. If the chief is revoked, leaves, is injured or restrained, the network goes dark (no work, no wages; surveillance fades 3/day).

## For quests (the Caitlin quest will use this)

```ts
import { intelRoll } from '../../lib/spy';
const r = intelRoll('tavern_other', 55);   // target id, difficulty (default 50)
// r.quality: -1 no spies on that target, 0 rumor, 1 solid lead, 2 confirmed, 3 secret;  r.label is the word
if (r.quality >= 2) { /* reveal the clue */ }
```

Target ids: `tavern_own`, `tavern_other`, `docks`, `market`, `academy`, `palace`, and one per faction, `faction_<key>` (`faction_viking`, `faction_kymanto`, `faction_cyker`, `faction_bel`, `faction_ter`, `faction_preacher`, `faction_bandit`, `faction_ikaanos`, `faction_rebel`, `faction_elder`, `faction_moon`, `faction_christian`, `faction_mob`, `faction_muslim`, `faction_red`; `FACTIONS` in `spy-core.ts`). The roll is `1d100 + tier bonus + training + 4 per spy on the target (max 20)
+ chief-stat bonus (0-5) + surveillance/10 + 5 for your own tavern (3 for other taverns if you own one)` against the difficulty;
margin >= 0 lead, >= 20 confirmed, >= 40 secret.

## Tuning

Everything balance-related is a constant at the top of `src/story/lib/spy-core.ts` (requirements, tiers, wages, costs, exposure, roll bonuses). The report texts are
generic placeholders in the same file (`TARGETS[].reports`): rewrite them in your own voice. `npm run test:spy` re-checks the rules (16 tests, including against your save).
Browser console: `__mor.spy.status()`, `__mor.spy.intelRoll('docks', 50)`, `__mor.spy.daily()`.

## Verified

- 16 unit tests of the rules (after the Perception correction); typecheck clean.
- In the running game, against the newest save: appointing Stacey through the real Titles menu (title 14, `s.spychief` = 45; a second candidate is blocked), the network screen
  (assignments respect capacity; the upgrade charges real money), a real day-end through `WeatherTimeEffect2` (day advanced, surveillance = spies x 2 x (1 + bonus/20), report written,
  wages exactly -$210 for 6 spies at $35), 200 simulated days (stable network, no invalid state, replacements cost money and wait if you are broke), catch rate 1.36% vs 1.37% expected,
  save/load round trip, and a full re-render of every passage (same 102 context-dependent error markers as before, no new ones).
- Not tested by hand: how it feels to play, balance of costs against a normal early/mid-game economy, and the NPC-leaves path (`ClearSlot` mirrors the Quartermaster handling).

## Change (2026-11-30)

- **Caitlin's clinic is no longer a spy target**, not even for the Stolen Research quest (that quest's leads come from taverns and the other targets).
- **Faction agents are now one target per faction** (the list above) instead of one "all factions" target, so you pick which power to watch. Each has its own
  spies and surveillance. A faction that is not active (`state < 1`) cannot be targeted. Whitehaven (`his`) is left out because the Academy target already covers it.
- Old saves: spies assigned to the removed targets (`factions`, `clinic`) are dropped and become free to reassign (`dropRetiredTargets` in `spy.ts`).
