# Spyder playtest checklist

The Spyder arc (design: `docs/design/spy-reports.md`, code: `src/story/lib/spy-spyder.ts`, pages `SpyderHunt` and `SpyderOutcome`) has only been run in a simulation, never hand-played.
This checklist gets you to each stage quickly. Back up your save first (Save dialog, _Save to disk_).

Press the backtick key in the game to open the dev panel; the snippets below are pasted into the browser console (F12). `__mor.S.`v` is the game state.

## 0. Setup shortcuts

Jump to the **hunt** stage (pick any motive: `republic`, `faction`, `broker`, `house`):

```js
const v = __mor.S.v;
v.spynet.arcs ??= {};
v.spynet.arcs.spyder = {
  stage: 'hunt',
  started: v.days - 90,
  whispers: 4,
  clues: 5,
  motive: 'broker',
  first: 'Seraphine',
  last: 'Voss',
  escapes: 0,
};
v.cash = 50000;
v.spynet.intel.docks = 40; // needed for the "Turn one of her couriers" plan
__mor.play('SpyNetwork');
```

For `motive: 'faction'` also set `faction: 'ikaanos'` and `factionLabel: 'the Republic'` (use any faction key that exists in your save).
Jump to an earlier stage by setting `stage: 'whispers'` (with `whispers: 0, clues: 0`) or `stage: 'nuisance'` (with `whispers: 4, clues: 0`).

## 1. Whispers and nuisance (play it naturally, or skip)

Needs a Spy Chief and spies assigned. First whisper about 14 active days after the network starts; nuisance after 4 whispers and 20 days.

- [ ] Rumours mention a mysterious "someone" / "woman" (no mechanical effect).
- [ ] After the whispers, a red **[warning]** "People call her the Spyder" appears in Recent Reports, and rival pressure shows on the Spy Network screen.
- [ ] Pressure rises over time but never above 5, and fades (1 per 5 days) when she is quiet.
- [ ] Following her leads (bait leads / trails in reports) raises `clues`. Check: `__mor.S.v.spynet.arcs.spyder.clues`.
- [ ] At 5 clues the stage becomes `hunt` (go to step 2).

## 2. The hunt opens

- [ ] Recent Reports (page 3 of Spy Network) shows an **[operation]** line telling you her motive.
- [ ] Journal has an entry **SPY: THE SPYDER** (hover shows the same text, no overlap). Clicking it opens a text with the link "Plan the counter-ambush".
- [ ] Home shows "The Spyder: found, ready to be taken".
- [ ] Spy Network, page 1 (Targets), has a "needs attention" entry with **Plan the counter-ambush**.
- [ ] All three of those links go to the `SpyderHunt` page.

## 3. Choosing a plan (`SpyderHunt`)

- [ ] The page shows her name and the motive text. Three plans are listed with costs.
- [ ] **Bait** costs $1,500. **Courier** costs $3,000 and shows a red reason if no target has surveillance 30+. **Corner** is free.
- [ ] With too little cash a plan shows "You need $X" and does not select.
- [ ] Choosing a plan deducts the cash once and shows "Your people are setting it up. The trap will be ready in N days at (place)". There is no **Spring the trap** button yet, and no way to change or cancel the plan (no refund).
- [ ] Setup times: Bait 2 days, Courier 3 days, Corner 1 day.
- [ ] While waiting, the Spy Network "needs attention" entry, Home and the journal all say "trap ready in N days" (the entry button reads "See the trap").
- [ ] When the ready day arrives (after Conclude Day), a **[operation]** report says the trap is ready and gives the place. The entries now say "trap ready, N days left" with a button **Go to the ambush**, and the plan's scene text shows on the left page of `SpyderHunt`.
- [ ] You have 3 days after the ready day. The "days left" count goes red at 1.
- [ ] Leaving the page and coming back keeps the chosen plan.

## 4. The fight

Start with **Bait** (2 guards, you have the initiative), then repeat with **Corner** (4 guards, they have the initiative) and **Courier** (1 guard).

- [ ] **Spring the trap** opens the combat screen with the intro text "The trap closes..." and the correct number of **HER BODYGUARD** enemies plus **THE SPYDER**.
- [ ] With the initiative you act first; with Corner they do.
- [ ] Enemy strength follows your Total Power Value (shown on the household control screen): power under 50 = rifle guards with 80 health; 50-149 automatic rifles, 110; 150-499 heavy rifles, 170; 500-999 heavy rifles with duraplate, 210; 1000-2499 plasma, 260; 2500+ plasma with wega armour, 300. The Spyder scales alongside. Does the difficulty feel right at your power? (Note it, with your power value.) The table is `HUNT_BANDS` in `src/story/lib/spy-spyder.ts`.
- [ ] The Spyder only counts as beaten when **she** is down or captured, not just the guards.
- [ ] Winning ends on the `SpyderOutcome` page (not the usual travel or home screen).
- [ ] The combat gives loot of 800.

## 5. Losing, walking away, or being too late

Also test **missing the window**: choose a plan, then end days until more than 3 days after the ready day without springing it.
- [ ] A note says you did not reach the trap in time; stage returns to `nuisance`, plan cleared, clues -2, `escapes` +1, pressure +1. The plan's cost is lost.

Run the fight again (reset to hunt) and lose, or flee.

- [ ] After the next day passes: a note "The Spyder slipped away from your trap" appears.
- [ ] Stage returns to `nuisance`, clues drop by 2 (never below 2), pressure +1, `escapes` +1, `hunting` false.
- [ ] You can get back to `hunt` by earning more clues, and the plans work again.
- [ ] If you open `SpyderOutcome` directly without winning it says "The trap is not sprung, or she got away".

## 6. The outcome (`SpyderOutcome`)

Test each motive. The choices are:

| Motive   | Extra choice                      | Expected                                                                   |
| -------- | --------------------------------- | -------------------------------------------------------------------------- |
| any      | **Keep her**                      | opens `RoamAdd` for `av57` (see step 7)                                    |
| republic | Hand her to the Republic          | standing +6 with the Republic, Influence +8                                |
| faction  | Ransom her to her paymaster       | +$18,000, standing +5 with that faction                                    |
| broker   | Trade her freedom for her network | surveillance +25 on every target, +$5,000, knowledge flag `spyder_network` |
| house    | Let her go, on terms              | Influence +6, knowledge flag `spyder_house`                                |

- [ ] The result message shows after the choice, with the effects listed in brackets, and a **Continue** back to Spy Network.
- [ ] Rival pressure resets to 0 and the stage is `captured`.
- [ ] A note about the fate appears in Recent Reports.
- [ ] After a non-keep choice, no "needs attention" / journal / Home entries for the Spyder remain.
- [ ] The fate cannot be chosen twice (reload the page after choosing).

## 7. Keeping her

- [ ] **Keep her** opens the add-to-household page with her pre-filled (name from the arc, not "Kateryna").
- [ ] Her stats are right: Intelligence 98, Charisma 98, Beauty 97, Willpower 90, Administration 80, Academics 85, Performance 85, Strength 25, Melee 10.
- [ ] If you leave the page without hiring her, Spy Network (Targets page) shows "is waiting to join your household" with **Bring her in**, and it still works.
- [ ] Once hired she appears in the NPC menu, and the "waiting" line disappears.
- [ ] She can be made Spy Chief (Titles menu); her stealth trait counts toward the Spy Chief rating.
- [ ] Her pictures are missing (`Pics/Av57/` is empty). That is expected; note which screens look broken.
- [ ] Check the day-end (Conclude Day) still works with her in the household.

## 8. Save and reload

- [ ] Save during each stage (whispers, nuisance, hunt, mid-plan, captured), reload, and confirm the state and the buttons are the same.
- [ ] Load an old save from before the Spyder existed: no errors, and the arc starts normally once the network is active.

## What to report back

For each failed item: the step number, what you clicked, what you expected and what happened, plus any red error in the dev panel or the browser console. A screenshot helps. A short note on whether the fight was too easy or too hard is also useful.
