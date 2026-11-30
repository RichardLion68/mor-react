# Spy reports, tips, warnings and operations (design, not built)

Status: **first version built (2026-11-30)** (framework, rumours, tips, three warnings, two operations, journal, LOG and Home notices); see "What is built" at the end. The rest of the design below is the plan. Today a report is one random placeholder line (see "What exists" below).
This extends [`spy-chief.md`](spy-chief.md). Your answers that shaped it: small tips apply automatically; bigger finds become **timed journal quests**
(intercept a shipment, sell the information, ...); warnings **expire and can hurt if ignored**; wording is drafted by me in editable TypeScript.

## What exists today

Each day a target with spies has a `spies x 12%` chance to log one of three canned lines (`Day N: Target: text`), newest first, 10 shown, 14 kept.
Nothing reads game state, nothing has an effect, and surveillance/quality is not used by reports. `intelRoll()` (quality -1..3) exists for quests but nothing calls it.

## Goals

1. A report should name **real things** from your game (a faction, a tavern, a ship, a person, a price) and **matter**.
2. A better network (more spies, higher surveillance, stronger chief) gives **better** reports, not just more of them.
3. Anything with a payoff and a decision becomes a **spy operation** with a deadline, shown on the network screen and in the Journal.
4. Ignoring things has a cost, but never a game-ending one, and the player can always see what is pending.
5. All wording and numbers live in small editable files (same style as the rest of the port).

## The report pipeline (daily, from `spyDaily()`)

1. **Find roll.** For each staffed target: chance = `spies x 12%` (as now) scaled by surveillance (`+0.3% per surveillance point`). Cap one find per target per day, and at most 2 new finds per day overall (no spam).
2. **Quality roll.** `intelRoll(target, difficulty)` gives quality 0..3 (rumour, solid lead, confirmed, secret). Difficulty depends on the kind of report (a rumour is easy, a secret is hard).
3. **Pick a kind** from that target's pool (table below). Each kind is a *generator*: it looks at the game state and returns a report, or `null` if it does not apply right now
   (no tavern owned, no raid possible, faction inactive, nothing to sell...). The pool is shuffled by weight, the first generator that returns something wins, so reports always use something that is true in this game.
4. **Resolve by type** (next section): flavour, auto-applied tip, expiring warning, or an operation (journal quest).

Quality decides which kinds are allowed and how good they are: quality 0 only gives rumours; 1 allows tips and small warnings; 2 allows operations and warnings with a counter; 3 gives the "secret" versions (bigger reward, longer deadline, sometimes extra options).

## Report types

| Type | Shown as | Needs | What it does | Deadline |
|---|---|---|---|---|
| **Rumour** | grey line | quality 0+ | Flavour with real names ("Captain Valdar's brig left Docks with no cargo"). No effect. Rare ones foreshadow a later operation. | none |
| **Tip** | green line `[applied]` | quality 1+ | Applies automatically, no choice. Small, temporary, capped: price edge (-5..15% on one shop category for 3-7 days), tavern gossip (+$ per day for a few days), a faction's standing-hint (shows true standing/power), reveal a visiting NPC's hidden trait. | 3-7 days (effect length) |
| **Warning** | red line, countdown | quality 1+ | Something bad is coming. You can **counter** it (costs money, guards or a day of an NPC) or ignore it. | 2-6 days |
| **Operation** | gold line, button **Open in journal** | quality 2+ | A multi-step opportunity with choices and a reward; creates a journal entry. | 5-12 days |
| **Leverage** | purple line | quality 2+ | Dirt on a person/faction. Becomes an operation with options: blackmail for cash, trade for standing/Influence, or sell it. | 6-10 days |

Every line shows the day, the target, and the quality word. Warnings and operations also show "N days left".

### Warnings: what they threaten (and the counters)

Each has a real mechanism that already exists in the game, so ignoring it can actually happen:

- **Raid on an outpost or the garrison** (HouseWars systems: manhunter raid, neighbour raid, faction attack): counter = pay for extra guards for the day (`$`), or raise defence; ignoring it lets the normal raid roll run with a penalty.
- **Theft or fraud against an investment** (`s.inve.*`): counter = move funds / hire an auditor (`$`); ignored = lose a percentage of that investment's money.
- **Kidnap attempt on a household member or child**: counter = assign a guard/escort for a day; ignored = the existing kidnap flow starts.
- **Faction squeeze** (a faction is about to cut your trade or raise tribute): counter = pay a bribe or spend an Influence point; ignored = faction standing -N or income -N for a week.
- **Informant in your household** (a rival has a spy among your slaves): counter = interrogate (opens a short scene/choice), ignored = your next few reports are worse.

Ignored warnings resolve once, on their deadline day, with a short result line in the reports. Consequences are always bounded (a percentage, a few days), never permanent.

### Operations (journal quests): worked example

*"Rival cargo" (target: Docks or a faction; quality 2+)*
1. A spy reports that a rival faction's shipment of `<cargo>` (a real trade good the game has: medicine, weapons, slaves, luxury...) will pass `<place>` in `<N>` days.
2. A journal entry appears: **"Intercept or sell"**, with a countdown.
3. Choices: **Intercept** (sets an ambush: you pick escorts, then a real combat against the guards, using the combat engine the way the travel ambush does; win = the cargo goes to your inventory or is sold, plus standing loss with that faction), **Sell the tip** (instant cash, a share of the cargo's value, no risk), or **Ignore** (it expires, a rumour later says the shipment arrived).
4. Reward and risk scale with quality: a "secret" report shows the guard strength and gives the better option (fewer guards or a shortcut).

Other operation templates (each is a small data file: text, steps, choices, rewards):
- **Smuggler's drop** (Docks): buy contraband cheap, resell, or report them to the Republic for standing.
- **Defector** (Palace/Factions/Academy): a minor official wants out; hide them (cost, ongoing small intel bonus), sell them to their rivals, or turn them in.
- **Missing cargo / rival heist** (Market): a merchant lost goods; recover them for a reward, or find the thief and demand a cut.
- **Informant for hire** (Taverns): hire a talker as a permanent +1 surveillance on a target for a wage.
- **Academy find** (Academy): stolen/forgotten research or a gifted student; buy, steal, or recruit (can feed existing slave/NPC recruitment).
- **Faction leverage** (Factions/Palace): see Leverage above.

## Payoffs per target

| Target | Typical reports | Typical payoffs |
|---|---|---|
| Your tavern | rumours, tips, small leads | tavern income boost for days; hints about other targets (raises their surveillance) |
| Other taverns | rumours, tips, informant for hire | who is looking for you; names for faction operations |
| The Docks | cargo operations, smuggler's drop, raid warnings | cargo, cheap goods, intercept combat |
| The Market | price tips, missing cargo, fraud warnings | price edge on a category, investment protection |
| Whitehaven Academy | research find, student find, rival theft warning | research items/skill boosts, recruits |
| Palace and Senate | defector, leverage, squeeze warning | Influence/standing, blackmail cash |
| Each faction (15) | faction-flavoured warnings (their attacks/tribute), leverage on their leader, shipments | standing, Power data, ambush rewards; warnings tied to their real `faction.*` state |

Faction reports use each faction's real leader and numbers (`s.faction.<key>.leader`, `power`, `standing`), so Aesir read differently from the Republic.

## Display

The right-hand column of the network screen keeps the **Recent reports** list but becomes a typed feed:

1. **Needs attention** at the top: active warnings and operations with countdowns and buttons (**Counter**, **Open in journal**).
2. **Recent reports**: the last 10 informational lines (rumours, tips, resolved warnings), colour-coded by type, with a small type tag.
3. A **new-report marker** (a number) on the Household Overview "spy network" link so you notice reports without opening the screen.
4. Operations also appear in the **Journal** under their own heading, written like the existing quest entries (a few paragraphs, the current step, the choices). The network screen lists them in short form and links across.

## Data model (new `s.spynet` fields)

```
s.spynet.feed:  { id, day, target, type, quality, text, status }[]        // informational lines (replaces `reports`, 14 -> 30 kept)
s.spynet.ops:   { id, kind, target, quality, created, expires, step, data }[]   // warnings + operations in progress (max 3 open at once)
s.spynet.log:   short result lines of resolved ops (last 20)
```

- `kind` indexes a **template** in `src/story/spy/ops/<kind>.ts`: `{ needs(state) -> params|null, text, steps, choices, reward, deadline }`. Adding a new operation = adding one file.
- Reports and templates live under `src/story/spy/`, separate from the pure rules in `spy-core.ts`, so the unit tests can cover the pipeline (find roll, quality, generator selection, expiry, consequences) without the game.
- Old saves: `reports` (strings) are converted into feed entries of type `rumour`.

## Balance defaults (all in one tunable file)

- Max new finds per day: 2. Max open ops/warnings: 3 (extra finds become rumours/tips).
- Tip size: price 5-15%, 3-7 days; income tip: $20-150/day for 3-7 days (scaled to your daily economy; saves with huge cash are not special-cased).
- Warning loss if ignored: 5-15% of the thing at risk, or one raid roll at a penalty; counter costs about 20-40% of the loss it prevents.
- Operation rewards: scale with quality and the real value of the thing (cargo price, faction power); a sold tip pays 30-50% of the value, an intercept 100% minus risk.
- Spies caught while on an operation's target can leave it stale (it expires), so the network's risk matters.

## Tie-in with the Caitlin "Stolen Research" quest

The quest becomes a **campaign operation** built on the same framework: its leads (own tavern, other taverns, the Academy, the Docks, a faction) are reports of kind `caitlin_lead`; each needs quality 2+ on its target and
adds a clue to the journal entry. Collecting enough clues unlocks the confrontation. Still not built; decisions about the thief and rewards are open (see `spy-chief.md`).

## Build plan (when approved)

1. **Framework**: feed and ops data model, find/quality pipeline, template loader, old-save conversion, unit tests. Screen shows the typed feed. (No new content yet beyond rumours/tips.)
2. **Tips and rumours** for every target, using real state; auto-applied effects; new-report marker.
3. **Warnings** with counters and consequences (start with investment theft, faction squeeze, raid).
4. **First operations**: "Rival cargo" (including the ambush combat) and "Defector"; journal entries for ops.
5. **Remaining operation templates**, then the Caitlin campaign.
6. Play-test numbers with a real save, then tune.

## Open questions for you

1. **Journal**: the existing journal is driven by `QuestTexts` / `s.tutorial` ids. I propose a separate "Spy operations" section in the journal (new entries listed under it) instead of adding ids to that table. OK?
2. **Ambush combats**: should an intercept use the existing travel-ambush combat (random guards scaled by an Underworld/faction power) or hand-built encounters per operation?
3. **Cargo**: which real trade goods should shipments be (I will pick from what the game already has unless you name some)?
4. **Notifications**: marker on the Household Overview link only, or also a line on the Home screen when a warning/operation is about to expire?
5. **Difficulty**: should the network be generous (most days have something) or sparse (a few meaningful finds a week)? Default above is sparse-ish: about 2-4 notable reports a week with a decent network.

## Your answers (2026-11-30) and what they decided

1. Spy operations get their own entries in the Journal (not new quest ids): done, as entries named `SPY: <title>` at the top of the journal list.
2. Intercepts use the existing travel-ambush combat (combat 43, tier from the rival faction's Power): done.
3. Cargo is "just about everything the game has": 12 stockpile goods (medicine, wine, tobacco, leather, cloth, steel, copper, silver, gold, timber, emeralds, diamonds) land in your stores; rifles, luxury goods and captives are sold on the spot. List in `spy-content.ts` (`CARGO`).
4. Notifications: a "THE SPY NETWORK" block in the Home news area (new reports, open items with days left), and a "SPY NETWORK" section at the top of the daily LOG (the NPC log popup).
5. Pacing starts sparse (`PACE` in `spy-core.ts`). With 6 spies on 5 targets the simulation gave about 1 operation/warning a week plus tips and rumours.

## What is built (2026-11-30)

- **Pipeline** (`spy-reports.ts`, run from `spyDaily()`): per staffed target a find chance (`PACE.findPerSpy` x spies x surveillance), max 2 finds a day, max 3 open warnings/operations; quality from `intelRoll` picks which generators are allowed.
- **Rumours** use real faction leaders, men and Power. **Tips** (cash per day for a few days: tavern gossip, price edge; cross-target surveillance; +1 faction standing) apply automatically.
- **Warnings** (counter for money or take the consequence at the deadline): skimming at one of your investments (loses days of its income), a faction squeeze (standing -3 or a bribe), an informant (surveillance -20 on every target). Raids and kidnap attempts from the design are not built yet.
- **Operations**: *Rival cargo* (set an ambush = a real combat, sell the tip, or ignore) and *Leverage* (blackmail, trade for standing, sell). Both appear in the Journal and on the new `SpyOp` page.
- **Screens**: network screen has "needs attention" and a typed, coloured feed; `SpyOp` shows the choices; `SpyCargoOutcome` pays out after the ambush; old saves' plain report lines become notes.
- **Hooks into existing passages** (hand edits, listed so a future game update can re-apply them): `Home` (news block), `ShowReport` (LOG section), `ChrSheet` (journal entries), `QuestTexts` (journal view for id 17001), `RaanaTravelAmbushEn` (intro text when you spring the ambush).
- **Not built yet**: other operation templates (defector, smuggler's drop, missing cargo, informant for hire, Academy find), raid and kidnap warnings, price effects that touch the real shop prices (tips pay a daily cash saving instead), the Caitlin campaign, tuning with real play.
