# Design: the Spy Chief title and spy network

Status: **plan, nothing built yet.** Numbers are starting values to tune. Written 2026-11-15 from a read of the code and the newest save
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
- **NPC stats available:** Intelligence (`int`), Perception (`per`), Charisma, Administration (`admin`), Academics (`aca`), Willpower, Discipline, Affection
  (`masterlove`), Acrobatics (`acro`), Survival, plus the `traitstealth` trait. NPCs have **no Stealth or Manipulate skill** (only the MC does).
- **Perception is low across the household** (median 9, upper quarter 20, max 84) so its minimum must be low.
- **Investment records** (`s.inve.cat` is Caitlin's clinic: `{ money, main, sec, three, standing, yield }`) are a ready template for a network record `s.inve.spy`.

## Role design

### Appointment minimums (household member, health >= 1, not bound)

| Stat | Minimum | Reason |
|---|---|---|
| Intelligence | 50 | analysis, avoiding false leads |
| Perception | 15 | deliberately low (almost nobody has more) |
| Charisma | 40 | handling informants |
| Discipline | 40 | keeps the network quiet |
| Willpower | 25 | resists being turned |
| Affection | 50 | loyalty (Quartermaster uses Neutral = 30) |

On the newest save this admits 4 of ~50 NPCs: Stacey, Nicole, Celeste, Wilma. A narrow pool is intended: appointing is a real choice.

### Spy Rating (0-100)

Roughly: Intelligence 35%, Perception 25% (scaled x2, capped), Charisma 15%, Administration/Academics 15%, Discipline 10%, +5 for the stealth trait.
On the newest save: Stacey 79, Armand 61, Nicole 57; household median 38.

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

Each lead (own tavern, other taverns, clinic staff, the Academy) becomes an `intelRoll`; a stronger network gives better clues. The quest triggers 10 days after
the clinic opens (`s.inve.cat` exists, `s.npc.av13.state === 0`; add an `opened: s.days` stamp where the clinic record is created in `events/RoamTexts.ts`).

## Open questions

1. Single holder only (as Quartermaster), or more than one chief?
2. Slaves too, or free household members only? (Quartermaster accepts any status.)
3. Real money per day, only Influence, or both?
4. Open to anyone who qualifies, or tied to a unique character like Skulduggerist/Rebecca?
5. How visible: a simple popup showing the rating, or a full "Spy network" screen where each spy is assigned a target?
