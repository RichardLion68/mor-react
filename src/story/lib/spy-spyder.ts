// The Spyder: head of a rival spy network, and the long storyline around her (see docs/design/spy-reports.md).
//
// Stages (s.spynet.arcs.spyder.stage):
//   whispers  rare rumours mention "someone behind the rumours" (no effect)
//   nuisance  she interferes: rival pressure on the network, poached contacts, false leads. Following leads gives clues.
//   hunt      enough clues: a journal entry and the SpyderHunt page where you prepare a counter-ambush (a real combat)
//   captured  she is beaten and you choose her fate (keep her as a household member, or sell/hand her over, depending on her motive)
//
// Her motive is random when she first appears and stays for the playthrough (a new game can roll a different one).
//
// Exported: SpyderStage, MotiveKey, SpyderArc, Motive, SPYDER tuning, first/last names,
//           whisperText(), addWhisper(), addClues(), spyderDaily(), hunt plans,
//           startHuntCombat(), setupHuntEnemies(), spyderBeaten(), fates(), resolveFate()
// The Spyder: head of a rival spy network, and the long storyline around her (see docs/design/spy-reports.md).
//
// Stages (s.spynet.arcs.spyder.stage):
//   whispers  rare rumours mention "someone behind the rumours" (no effect)
//   nuisance  she interferes: rival pressure on the network, poached contacts, false leads. Following leads gives clues.
//   hunt      enough clues: a journal entry and the SpyderHunt page where you prepare a counter-ambush (a real combat)
//   captured  she is beaten and you choose her fate (keep her as a household member, or sell/hand her over, depending on her motive)
// Her motive is random when she first appears and stays for the playthrough (a new game can roll a different one).
import { hasPassage, random, s } from '../api';
import * as core from './spy-core';
import { net } from './spy';
import { pushFeed } from './spy-reports';
import type { Effect } from './spy-effects';

export type SpyderStage = 'whispers' | 'nuisance' | 'hunt' | 'captured';
export type MotiveKey = 'republic' | 'faction' | 'broker' | 'house';

export interface SpyderArc {
  stage: SpyderStage;
  started: number; // day
  whispers: number;
  clues: number;
  motive: MotiveKey;
  faction?: string; // the paymaster, for motive 'faction'
  factionLabel?: string;
  first: string;
  last: string;
  plan?: 'bait' | 'courier' | 'corner';
  readyDay?: number; // the day the trap is ready to be sprung (plan chosen + its setup days)
  expiresDay?: number; // last day you can spring it; after that she slips away
  readyNoted?: boolean; // the "your trap is ready" report was issued
  hunting?: boolean; // the counter-ambush combat is under way
  escapes: number;
  talkDay?: number; // the day you last went over the file with your spy chief (once a week turns up a clue)
  kept?: boolean; // she was kept: until she is hired into the household, the network screen offers it
}

const today = () => Number(s.days) || 0;

/**
 * The Spyder hunt and cargo ambushes are real fights and reuse the HouseWars travel-ambush combat (passage RaanaTravelAmbushEn).
 * Without that passage (plain game) they are simply never offered.
 */
export const combatAvailable = (): boolean => hasPassage('RaanaTravelAmbushEn');

// ---------------------------------------------------------------- tuning
export const SPYDER = {
  activeDaysToAppear: 14, // network active this many days before the first whisper
  whispersToNuisance: 4,
  minDaysBeforeNuisance: 20,
  cluesToHunt: 5,
  pressureCap: 5,
  pressureChance: 0.15, // per day while she is a nuisance
  ambushWindow: 3, // days after the trap is ready that you can still spring it
} as const;

const FIRST = ['Seraphine', 'Isolde', 'Mireille', 'Vesper', 'Cassia', 'Delphine', 'Ilaria', 'Odette'];
const LAST = ['Voss', 'Marchetti', 'Dane', 'Quill', 'Valcourt', 'Ashgrove', 'Lazarev', 'Ferrant'];

export interface Motive {
  key: MotiveKey;
  label: string;
  whispers: string[];
  /** what you learn when the hunt opens */
  reveal: (a: SpyderArc) => string;
}
export const MOTIVES: Motive[] = [
  {
    key: 'republic',
    label: "an agent of the Republic's intelligence service",
    whispers: [
      "They say someone in the Chancellor's inner circle is reading other people's mail.",
      "A clerk swears the Republic has a woman nobody has ever seen watching the city's secrets.",
    ],
    reveal: () => "She works for the Republic's intelligence service. The Chancellor wants to know everything you do.",
  },
  {
    key: 'faction',
    label: 'in the pay of a rival power',
    whispers: [
      "Whoever is paying her is not from the city, but their coin spends like everyone else's.",
      "A courier admitted he delivers to a woman and is paid from the same purse as {faction}'s mercenaries.",
    ],
    reveal: (a) =>
      `She is paid by ${a.factionLabel ?? 'a rival power'}, who want your network blinded before they move against you.`,
  },
  {
    key: 'broker',
    label: 'an independent broker who sells to the highest bidder',
    whispers: [
      'There is a woman who sells secrets to anyone, and whoever pays last owns the last secret.',
      'Every faction has bought from her at least once. None of them admits it.',
    ],
    reveal: () =>
      'She answers to nobody. Every power in the city buys from her, and she is happy to sell yours to all of them.',
  },
  {
    key: 'house',
    label: 'the last scion of a ruined noble house',
    whispers: [
      'A great house fell years ago, and its daughter has been quietly collecting debts of a different kind.',
      'They say she never forgets a slight, and a surprising number of people owe her one.',
    ],
    reveal: () =>
      'Her house was broken and she blames the people who profited from it, you included. She is patient, thorough and personal about it.',
  },
];
export const motiveOf = (a: SpyderArc) => MOTIVES.find((m) => m.key === a.motive) ?? MOTIVES[2];

// ---------------------------------------------------------------- state
export const arc = (): SpyderArc | undefined => net().arcs?.spyder as SpyderArc | undefined;

/** The name she goes by once you know it (the passage that defines her as a character uses this too). */
export const spyderProfile = () => {
  const a = arc();
  return { first: a?.first ?? 'Seraphine', last: a?.last ?? 'Voss' };
};

function start(factions: { key: string; label: string }[]) {
  const n = net();
  n.arcs = n.arcs ?? {};
  const keys: MotiveKey[] = ['republic', 'broker', 'house'];
  if (factions.length) keys.push('faction');
  const motive = keys[random(0, keys.length - 1)];
  const f = motive === 'faction' ? factions[random(0, factions.length - 1)] : undefined;
  n.arcs.spyder = {
    stage: 'whispers',
    started: today(),
    whispers: 0,
    clues: 0,
    motive,
    faction: f?.key,
    factionLabel: f?.label,
    first: FIRST[random(0, FIRST.length - 1)],
    last: LAST[random(0, LAST.length - 1)],
    escapes: 0,
  };
}

/** A line for a "whisper" rumour (with the paymaster filled in). */
export function whisperText(a: SpyderArc): string {
  const m = motiveOf(a);
  const pool = [
    'Somebody keeps ending up wherever your spies were an hour earlier. People call her the Spyder.',
    'A drunk quartermaster mentioned "the Spyder" and was sobered up very quickly by a stranger.',
    'Another rumour about the Spyder: a woman who needs no army, only a list of names.',
    ...m.whispers,
  ];
  const line = pool[random(0, pool.length - 1)];
  return line.replace('{faction}', a.factionLabel ?? 'a rival power');
}

export const addWhisper = () => {
  const a = arc();
  if (a && a.stage === 'whispers') a.whispers++;
};
export const addClues = (n: number) => {
  const a = arc();
  if (!a) return;
  a.clues += n;
};

/** The trap was not sprung in time: she slips away (the plan's cost is lost), clues drop and the pressure rises. */
function slipAway(a: SpyderArc, text: string) {
  const n = net();
  a.plan = undefined;
  a.readyDay = a.expiresDay = undefined;
  a.readyNoted = false;
  a.escapes++;
  a.clues = Math.max(2, a.clues - 2);
  n.pressure = Math.min(SPYDER.pressureCap, (n.pressure ?? 0) + 1);
  a.stage = 'nuisance';
  pushFeed({ target: '', type: 'note', quality: 0, text: text + ' You need fresh leads to find her again.' });
}

// ---------------------------------------------------------------- daily
/** Called from reportsDaily. `active`: the network is running. `factions`: factions in play (for her paymaster). */
export function spyderDaily(active: boolean, factions: { key: string; label: string }[]) {
  const n = net();
  n.activeDays = (n.activeDays ?? 0) + (active ? 1 : 0);
  let a = arc();
  if (!a) {
    if (active && n.activeDays >= SPYDER.activeDaysToAppear) start(factions);
    return;
  }
  const day = today();
  // the trap is ready: say so once; if you do not come in time she is gone
  if (a.stage === 'hunt' && a.plan && !a.hunting && a.readyDay !== undefined) {
    if (day > (a.expiresDay ?? a.readyDay)) {
      slipAway(a, 'You did not reach the trap in time, and the Spyder was long gone by then.');
    } else if (day >= a.readyDay && !a.readyNoted) {
      a.readyNoted = true;
      const pl = PLANS.find((p) => p.id === a.plan);
      pushFeed({
        target: '',
        type: 'operation',
        quality: 2,
        text: `The trap for the Spyder is ready (${pl?.place ?? 'the place is set'}). Spring it within ${SPYDER.ambushWindow} days or she will be gone.`,
      });
    }
  }
  if (a.hunting && s.combat !== 43) {
    // the counter-ambush did not end in her capture (you lost or walked away): she slips away and tightens the screws
    a.hunting = false;
    a.plan = undefined;
    a.readyDay = a.expiresDay = undefined;
    a.escapes++;
    a.clues = Math.max(2, a.clues - 2);
    n.pressure = Math.min(SPYDER.pressureCap, (n.pressure ?? 0) + 1);
    pushFeed({
      target: '',
      type: 'note',
      quality: 0,
      text: 'The Spyder slipped away from your trap. She will be more careful now; you need fresh leads to find her again.',
    });
    a.stage = 'nuisance';
  }
  if (
    a.stage === 'whispers' &&
    a.whispers >= SPYDER.whispersToNuisance &&
    day - a.started >= SPYDER.minDaysBeforeNuisance
  ) {
    a.stage = 'nuisance';
    n.pressure = Math.max(n.pressure ?? 0, 1);
    pushFeed({
      target: '',
      type: 'warning',
      quality: 1,
      text: 'The whispers have become a pattern: someone is working against your network. People call her the Spyder.',
    });
  }
  if (a.stage === 'nuisance') {
    if (Math.random() < SPYDER.pressureChance) n.pressure = Math.min(SPYDER.pressureCap, (n.pressure ?? 0) + 1);
    if (a.clues >= SPYDER.cluesToHunt && combatAvailable()) {
      a.stage = 'hunt';
      pushFeed({
        target: '',
        type: 'operation',
        quality: 2,
        text: `Your spies have enough to find the Spyder. ${motiveOf(a).reveal(a)} Open "The Spyder" in your journal or from the spy network.`,
      });
    }
  }
}

// ---------------------------------------------------------------- the hunt
export interface HuntPlan {
  id: 'bait' | 'courier' | 'corner';
  label: string;
  cost: number;
  guards: number;
  setupDays: number; // days between choosing the plan and the trap being ready
  place: string; // where the ambush happens (shown while you wait)
  initiative: boolean; // you spring it (true) or they have the initiative (false)
  scene: string;
  note: string;
  available: () => string | null; // reason it cannot be chosen, or null
}
export const PLANS: HuntPlan[] = [
  {
    id: 'bait',
    label: 'Bait her with a false report',
    cost: 1500,
    guards: 2,
    setupDays: 2,
    place: 'a lane near the docks, where the false report says you will be',
    initiative: true,
    scene:
      'You feed her network a report she cannot resist: a meeting, a hostage, a ledger of your debts. Your people take the ground an hour before she arrives with her bodyguards. When her carriage turns into the lane, the lane is already closed behind it.',
    note: 'Costs $1,500. Ready in 2 days. Two guards. You have the initiative.',
    available: () => null,
  },
  {
    id: 'courier',
    label: 'Turn one of her couriers',
    cost: 3000,
    guards: 1,
    setupDays: 3,
    place: 'the house where her courier says she sleeps',
    initiative: true,
    scene:
      'One of her couriers has been a very patient man; a good price and a better threat make him a very helpful one. He tells you where she sleeps tonight and who guards the door. Your people are already inside when she comes down the stairs.',
    note: 'Costs $3,000, needs strong surveillance somewhere. Ready in 3 days. One guard. You have the initiative.',
    available: () =>
      Object.values(net().intel).some((v) => v >= 30)
        ? null
        : 'You need at least one target under real surveillance (30 or more).',
  },
  {
    id: 'corner',
    label: 'Corner her at her next meeting',
    cost: 0,
    guards: 4,
    setupDays: 1,
    place: 'the street where your spies say her next meeting will be',
    initiative: false,
    scene:
      "No tricks. You go where your spies say she will be and wait in the open. She notices you a moment before you notice her, and the street fills with armed men who were never part of anyone's plan.",
    note: 'Free. Ready in 1 day. Four guards. They have the initiative.',
    available: () => null,
  },
];

export function chooseHuntPlan(id: HuntPlan['id']): string {
  const a = arc();
  const plan = PLANS.find((p) => p.id === id);
  if (!a || !plan) return '';
  const why = plan.available();
  if (why) return why;
  if (plan.cost > (Number(s.cash) || 0)) return `You need $${plan.cost.toLocaleString()}.`;
  s.cash -= plan.cost;
  net().spent += plan.cost;
  a.plan = id;
  a.readyDay = today() + plan.setupDays;
  a.expiresDay = a.readyDay + SPYDER.ambushWindow;
  a.readyNoted = false;
  return '';
}

/** Where the trap stands: no plan yet, being set up, ready to spring, or (after the window) lapsed. */
export function trapStatus(a: SpyderArc | undefined) {
  if (!a || a.stage !== 'hunt' || !a.plan || a.readyDay === undefined)
    return { state: 'choose' as const, toReady: 0, left: 0 };
  const day = today();
  const plan = PLANS.find((p) => p.id === a.plan);
  if (day < a.readyDay) return { state: 'waiting' as const, toReady: a.readyDay - day, left: 0, plan };
  return { state: 'ready' as const, toReady: 0, left: Math.max(0, (a.expiresDay ?? a.readyDay) - day), plan };
}

/** Start the counter-ambush: the existing travel-ambush combat (43), with the Spyder and her guards (see RaanaTravelAmbushEn). */
export function startHuntCombat(): string {
  const a = arc();
  const plan = PLANS.find((p) => p.id === a?.plan);
  if (!a || !plan || trapStatus(a).state !== 'ready') return '';
  const n = net();
  a.hunting = true;
  n.view = undefined;
  s.combat = 43;
  s.raanaAmbushActive = true;
  s.raanaAmbushStealthSuccess = false;
  if (plan.initiative) delete s.amb;
  else s.amb = true;
  s.raanaAmbushTier = 2;
  s.raanaAmbushDestination = 'SpyderOutcome';
  s.raanaAmbushDestinationWopos = s.wopos;
  s.raanaAmbushOrigin = 'SpyNetwork';
  s.raanaAmbushOriginWopos = s.wopos;
  delete s.raanaAmbushVictoryProcessed;
  delete s.raanaAmbushStealthGain;
  return '';
}

/**
 * How tough her people are, by your Total Power Value (s.mcpower, the number on the household control screen).
 * The bands start at the power thresholds the rest of the game uses (50, 150, 500, 1000) and the stats are taken from
 * the existing travel-ambush tiers (RaanaTravelAmbushEn), so the fight keeps pace with you from mid game to late game.
 * Tune the fight here: one row per band, the last band whose `power` you reach is used.
 */
interface Fighter {
  weapon: string;
  health: number;
  wpskill: number;
  dex: number;
  armor: string;
  soak: number;
}
export interface HuntBand {
  power: number;
  guard: Fighter;
  spyder: Fighter;
}
export const HUNT_BANDS: HuntBand[] = [
  {
    power: 0,
    guard: { weapon: 'rifle', health: 80, wpskill: 75, dex: 60, armor: 'hleather', soak: 14 },
    spyder: { weapon: 'pistol', health: 110, wpskill: 85, dex: 90, armor: 'padded', soak: 8 },
  },
  {
    power: 50,
    guard: { weapon: 'automaticrifle', health: 110, wpskill: 90, dex: 65, armor: 'combat', soak: 25 },
    spyder: { weapon: 'pistol', health: 130, wpskill: 95, dex: 95, armor: 'padded', soak: 8 },
  },
  {
    power: 150,
    guard: { weapon: 'rifle50', health: 170, wpskill: 120, dex: 80, armor: 'combat', soak: 25 },
    spyder: { weapon: 'revolver', health: 160, wpskill: 120, dex: 100, armor: 'hleather', soak: 15 },
  },
  {
    power: 500,
    guard: { weapon: 'rifle50', health: 210, wpskill: 150, dex: 100, armor: 'duraplate', soak: 35 },
    spyder: { weapon: 'revolver', health: 200, wpskill: 145, dex: 110, armor: 'hleather', soak: 15 },
  },
  {
    power: 1000,
    guard: { weapon: 'plasma', health: 260, wpskill: 170, dex: 110, armor: 'duraplate', soak: 35 },
    spyder: { weapon: 'revolver', health: 240, wpskill: 165, dex: 120, armor: 'combat', soak: 25 },
  },
  {
    power: 2500,
    guard: { weapon: 'plasma', health: 300, wpskill: 190, dex: 120, armor: 'wega', soak: 43 },
    spyder: { weapon: 'plasma', health: 280, wpskill: 185, dex: 130, armor: 'combat', soak: 25 },
  },
];
export const huntBand = (power = Number(s.mcpower) || 0): HuntBand =>
  [...HUNT_BANDS].reverse().find((b) => power >= b.power) ?? HUNT_BANDS[0];

/** Fill the enemy slots (called from RaanaTravelAmbushEn when `hunting`): her guards in slots 1-4, the Spyder herself in slot 5. */
export function setupHuntEnemies() {
  const a = arc();
  const plan = PLANS.find((p) => p.id === a?.plan) ?? PLANS[0];
  const band = huntBand();
  const e = s as any;
  const stats = (i: number, f: Fighter) => ({
    [`enemy${i}_weapon`]: f.weapon,
    [`enemy${i}_health`]: f.health,
    [`enemy${i}_htype`]: f.health,
    [`enemy${i}_wpskill`]: f.wpskill,
    [`enemy${i}_dex`]: f.dex,
    [`enemy${i}_armor`]: f.armor,
    [`enemy${i}_soak`]: f.soak,
  });
  for (let i = 1; i <= 4; i++) {
    if (i <= plan.guards) {
      Object.assign(e, {
        [`enemy${i}_type`]: 12,
        [`enemy${i}_pos`]: 1,
        [`enemy${i}_state`]: 2,
        [`enemy${i}_poswant`]: 2,
        [`enemy${i}`]: 'HER BODYGUARD',
        [`enemy${i}_sex`]: 'him',
        [`enemy${i}_id`]: 5,
        ...stats(i, band.guard),
      });
    } else {
      Object.assign(e, { [`enemy${i}_pos`]: 0, [`enemy${i}_state`]: -1 });
    }
  }
  Object.assign(e, {
    enemy5_type: 216,
    enemy5_pos: 1,
    enemy5_state: 2,
    enemy5_poswant: 2,
    enemy5: 'THE SPYDER',
    enemy5_sex: 'her',
    enemy5_id: 5,
    ...stats(5, band.spyder),
  });
  s.loot = 800;
}

/** True when the Spyder was beaten in the combat that just ended (all enemies are down when you win). */
export const spyderBeaten = () => Number((s as any).enemy5_health) <= 0 || (s as any).enemy5_taken === 1;

// ---------------------------------------------------------------- after the fight
export interface Fate {
  id: string;
  label: string;
  note: string;
  effects: Effect[];
  keep?: boolean; // she joins your household (goes through the normal "add NPC" flow)
}

export function fates(a: SpyderArc): Fate[] {
  const keep: Fate = {
    id: 'keep',
    label: 'Keep her',
    note: 'She joins your household as a captive. Very intelligent, very persuasive, not to be trusted.',
    effects: [],
    keep: true,
  };
  const out: Fate[] = [keep];
  if (a.motive === 'republic')
    out.push({
      id: 'republic',
      label: 'Hand her to the Republic',
      note: "The Chancellor's people pay in favours.",
      effects: [
        { t: 'standing', faction: 'ikaanos', label: 'The Republic', n: 6 },
        { t: 'influence', n: 8 },
      ],
    });
  if (a.motive === 'faction' && a.faction)
    out.push({
      id: 'ransom',
      label: `Ransom her to ${a.factionLabel}`,
      note: 'They pay well to have her back, and they know you could have kept her.',
      effects: [
        { t: 'cash', n: 18000 },
        { t: 'standing', faction: a.faction, label: a.factionLabel ?? 'her paymaster', n: 5 },
      ],
    });
  if (a.motive === 'broker')
    out.push({
      id: 'network',
      label: 'Trade her freedom for her network',
      note: 'She gives you her contacts and walks away: every target is better watched.',
      effects: [
        { t: 'surveillance', n: 25 },
        { t: 'cash', n: 5000 },
        { t: 'knowledge', key: 'spyder_network', label: 'her old network now works for you' },
      ],
    });
  if (a.motive === 'house')
    out.push({
      id: 'house',
      label: 'Let her go, on terms',
      note: 'You take her oath and her debts, and let her leave. Her old allies remember who was merciful.',
      effects: [
        { t: 'influence', n: 6 },
        { t: 'knowledge', key: 'spyder_house', label: "a ruined house's debts are yours to call" },
      ],
    });
  return out;
}

/** Apply a fate. Returns the message, and whether she should now be added to the household. */
export function resolveFate(
  a: SpyderArc,
  fate: Fate,
  apply: (e: Effect[]) => string[],
): { text: string; keep: boolean } {
  const got = apply(fate.effects);
  a.stage = 'captured';
  a.hunting = false;
  a.plan = undefined;
  a.readyDay = a.expiresDay = undefined;
  a.kept = !!fate.keep;
  const n = net();
  n.pressure = 0;
  const text = `The Spyder: ${fate.label.toLowerCase()}.${got.length ? ' (' + got.join(', ') + ')' : ''}`;
  pushFeed({ target: '', type: 'note', quality: 0, text });
  return { text, keep: !!fate.keep };
}

export { core };
