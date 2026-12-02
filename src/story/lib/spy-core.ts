// Spy Chief / spy network: the pure rules. No game state in here, so it can be unit-tested (`npm run test:spy`)
// and tuned in one place. Everything you are likely to want to rebalance is a constant at the top of this file.
// See docs/design/spy-chief.md for the reasoning.

// ---------------------------------------------------------------- tuning knobs
/** Minimum stats required for appointment as Spy Chief. Each entry maps a candidate stat key to a human‑readable label and a minimum threshold. All status states (including incarcerated or restrained) may still appoint a chief.
 * Keys: int, admin, charisma, discipline, willpower, masterlove.
 */
export const REQUIREMENTS = [
  { key: 'int', label: 'Intelligence', min: 50 },
  { key: 'admin', label: 'Administration', min: 20 },
  { key: 'charisma', label: 'Charisma', min: 40 },
  { key: 'discipline', label: 'Discipline', min: 40 },
  { key: 'willpower', label: 'Willpower', min: 25 },
  { key: 'masterlove', label: 'Affection', min: 50 },
] as const;

/** Rating tiers: how many spies the chief can run autonomously and the bonus they add to every intel roll.
 * Ordered from lowest to highest. Each tier has a `min` rating threshold, a maximum number of spies (`spies`)
 * that tier can manage without recruitment upgrades, and a `bonus` added to every intel roll.
 * Tiers: Rookie (0+), Established (40+), Professional (60+), Spymaster (80+).
 */
export const TIERS = [
  { name: 'Rookie', min: 0, spies: 2, bonus: 0 },
  { name: 'Established', min: 40, spies: 4, bonus: 5 },
  { name: 'Professional', min: 60, spies: 6, bonus: 10 },
  { name: 'Spymaster', min: 80, spies: 8, bonus: 15 },
] as const;

export const MAX_SPIES = 12;
/** One‑time purchase upgrades (dollars). `costs[level]` is the price of the NEXT level.
 * Each upgrade key maps to a label, maximum level, cost array, and an effect description string.
 * Upgrades: recruitment (adds spy slots), training (adds intel bonus + wage increase),
 * safehouses (reduces daily exposure per spy).
 */
export const UPGRADES = {
  recruit: { label: 'Recruitment', max: 4, costs: [2000, 5000, 10000, 20000], effect: '+1 spy per level' },
  training: {
    label: 'Training',
    max: 3,
    costs: [3000, 8000, 20000],
    effect: '+3 to every intel roll and +$10 wage per spy per level',
  },
  safehouses: {
    label: 'Safehouses',
    max: 3,
    costs: [2500, 7500, 18000],
    effect: '-0.75% daily exposure per spy per level',
  },
} as const;
export type UpgradeKey = keyof typeof UPGRADES;

/** Base dollars paid per active spy per day. */
export const BASE_WAGE = 25;
/** Additional wage per training level added to each spy's daily pay. */
export const WAGE_PER_TRAINING = 10;
/** Dollars required to replace a caught spy once the slot recovers. */
export const REPLACE_COST = 200;
/** A caught spy's slot comes back every this many days. */
export const RECOVERY_DAYS = 5;
/** Base % chance per spy per day of being caught, before any reductions. */
export const BASE_EXPOSURE = 4;
/** Minimum exposure floor; exposure will not drop below this %. */
export const MIN_EXPOSURE = 0.5;
/** Bonus added to the roll for each spy assigned to a target. */
export const SPY_ROLL_BONUS = 4;
/** Maximum number of spy bonuses that can stack on a single roll. */
export const SPY_ROLL_CAP = 20;
/** Daily surveillance gained per spy, scaled by the info bonus. */
export const INTEL_PER_SPY = 2;
/** Maximum accumulated intel on a target before it caps. */
export const INTEL_MAX = 100;
/** Daily loss on targets that have no spies assigned. */
export const INTEL_DECAY = 3;

// ---------------------------------------------------------------- types
/** A candidate NPC with stat values used to compute spy rating and appointment eligibility.
 * All stats are expected to be in the 0-100 range (except survival which may vary).
 * traitstealth is optional; if present and >0, a +5 bonus is added to the spy rating.
 */
export interface Candidate {
  int: number;      // Intelligence attribute
  charisma: number; // Charisma attribute
  admin: number;    // Administration attribute
  aca: number;      // Academics / ACA attribute
  survival?: number; // Survival skill (optional)
  discipline: number; // Discipline attribute
  willpower: number; // Willpower attribute
  masterlove: number; // Affection / Masterlove attribute
  health: number;   // Current health (1-100 typically)
  bondage: number;  // Bondage level (0 = free, higher = more restrained)
  state: number;    // State of the candidate (0 = inactive, >0 = active)
  traitstealth?: number; // Optional stealth trait bonus contributor
}

/** Individual stat keys that contribute to the spy rating calculation.
 * Used for referencing the relevant stat when computing stat bonuses for targets.
 */
export type StatKey = 'int' | 'survival' | 'charisma' | 'admin' | 'aca' | 'discipline';

/** A target that spies can be assigned to watch. Each target has an ID, label, blurb, the chief stat
 * that provides a situational bonus when running intel on that target, optional tavern need flag,
 * optional faction affiliation, and a list of generic report lines that can be drawn from.
 * The `stat` field determines which candidate stat adds a situational bonus (via statBonus).
 * If `needs` is 'tavern', the target is only available when the player owns a tavern.
 * `faction` links this target to a specific faction key in `s.faction`; faction targets have
 * one dedicated slot per faction.
 */
export interface Target {
  id: string;           // Unique identifier used for assignment and intel tracking
  label: string;        // Human‑readable name shown on the spy network screen
  blurb: string;        // Short descriptive flavor text for the target
  /** which chief stat adds a situational bonus when running this target */
  stat: StatKey;        // The candidate stat that grants a bonus (int, charisma, survival, etc.)
  /** target is only available when the game says so (see spy.ts) */
  needs?: 'tavern';     // If 'tavern', player must own a tavern to staff this target
  /** faction agents: the key in `s.faction` this target watches */
  faction?: string;     // If set, this target represents eyes inside that faction
  reports: string[];    // Generic report lines that can be used when generating rumors/tips
}

// ---------------------------------------------------------------- targets
// The report lines are generic placeholders: rewrite them in your own voice.
export const TARGETS: Target[] = [
  {
    id: 'tavern_own',
    label: 'Your tavern',
    blurb: 'Patrons talk freely where they think they are among friends.',
    stat: 'charisma',
    needs: 'tavern',
    reports: [
      'A regular let slip who has been spending far more than they earn.',
      'Your staff overheard a quarrel between two merchants over a missing ledger.',
      'A drunk traveller bragged about work he was paid not to discuss.',
    ],
  },
  {
    id: 'tavern_other',
    label: 'Other taverns',
    blurb: 'Plant listeners in the rival taverns of the city.',
    stat: 'charisma',
    reports: [
      'Two men at a corner table went quiet whenever the barkeep came near.',
      'A stranger has been buying rounds and asking about your household.',
      'Rumours about a theft are circulating among the late-night crowd.',
    ],
  },
  {
    id: 'docks',
    label: 'The Docks',
    blurb: 'Cargo, smugglers and who is arriving or leaving.',
    stat: 'survival',
    reports: [
      'A crate was unloaded at night with no manifest.',
      'Dockhands say a certain captain is paying for silence.',
      'Smuggler activity is up along the east pier.',
    ],
  },
  {
    id: 'market',
    label: 'The Market',
    blurb: 'Prices, shortages and who is cornering what.',
    stat: 'int',
    reports: [
      'A merchant is quietly buying up an entire shipment.',
      'Prices of medical supplies jumped without explanation.',
      'A stall owner knows more about your affairs than she should.',
    ],
  },
  {
    id: 'wealthy',
    label: 'The wealthy districts',
    blurb: 'Salons, private libraries and the people who own them.',
    stat: 'charisma',
    reports: [
      'A collector is selling off part of a private library through a middleman.',
      'A dinner party ended early after two guests were heard arguing about money.',
      'A noble house has been quietly paying off its servants.',
    ],
  },
  {
    id: 'academy',
    label: 'Whitehaven Academy',
    blurb: 'Scholars, rivals and stolen papers.',
    stat: 'aca',
    reports: [
      'A junior researcher is suddenly very well funded.',
      'Two faculty members are feuding over credit for a paper.',
      'A restricted archive was accessed outside of hours.',
    ],
  },
  {
    id: 'palace',
    label: 'The Palace and Senate',
    blurb: 'Court politics and who is whispering to whom.',
    stat: 'admin',
    reports: [
      'A senator cancelled three meetings and was seen leaving by a side gate.',
      'A clerk is selling copies of private correspondence.',
      'The court is divided over a proposal that has not been made public.',
    ],
  },
];

// ---------------------------------------------------------------- faction agents
// One target per faction, so you choose which powers to watch. `key` is the faction's key in `s.faction`.
export const FACTIONS = [
  { key: 'viking', label: 'Aesir Tribe' },
  { key: 'kymanto', label: 'Kymanto Syndicate' },
  { key: 'cyker', label: 'House Cyker' },
  { key: 'bel', label: 'House Bellemme' },
  { key: 'ter', label: 'House Teresto' },
  { key: 'preacher', label: "Preacher's Hall" },
  { key: 'bandit', label: 'Bandit faction' },
  { key: 'ikaanos', label: 'The Republic' },
  { key: 'rebel', label: 'Freedom Alliance' },
  { key: 'elder', label: 'Kingdom of New Eden' },
  { key: 'moon', label: 'Church of the Two Moons' },
  { key: 'christian', label: 'Catholic Church' },
  { key: 'mob', label: 'House Carozza' },
  { key: 'muslim', label: 'The Caliphate' },
  { key: 'red', label: 'Redhaven District' },
] as const;

export const factionTargetId = (key: string) => `faction_${key}`;

const factionReports = (name: string) => [
  `A courier for the ${name} made an unscheduled trip across the city.`,
  `The ${name} is recruiting among your former contacts.`,
  `An informant reports unrest inside the ${name}.`,
];

for (const f of FACTIONS)
  TARGETS.push({
    id: factionTargetId(f.key),
    label: f.label,
    blurb: 'Eyes inside this power.',
    stat: 'int',
    faction: f.key,
    reports: factionReports(f.label),
  });

// ---------------------------------------------------------------- rules
export type Unmet = { label: string; have: number; min: number };

/** Requirements the candidate does not meet (empty array = may be appointed). */
export function unmetRequirements(n: Candidate): Unmet[] {
  return REQUIREMENTS.filter((r) => (n[r.key] ?? 0) < r.min).map((r) => ({
    label: r.label,
    have: n[r.key] ?? 0,
    min: r.min,
  }));
}

/** 0-100. Intelligence 35%, Administration 25% (x2, capped), Charisma 15%, Academics 10%, Discipline 10%, +5 stealth trait. */
export function spyRating(n: Candidate): number {
  const r =
    0.35 * n.int +
    0.25 * Math.min(100, n.admin * 2) +
    0.15 * n.charisma +
    0.1 * Math.min(100, n.aca) +
    0.1 * n.discipline +
    ((n.traitstealth ?? 0) > 0 ? 5 : 0);
  return Math.max(0, Math.min(100, Math.round(r)));
}

export const tierOf = (rating: number) => [...TIERS].reverse().find((t) => rating >= t.min) ?? TIERS[0];

/** Why the chief cannot run the network right now (null = active). */
export function unavailableReason(n: Candidate | undefined): string | null {
  if (!n) return 'No Spy Chief is appointed.';
  if (n.state < 1) return 'The Spy Chief is no longer in your household.';
  if (n.health < 1) return 'The Spy Chief is incapacitated.';
  if (n.bondage > 0) return 'The Spy Chief is restrained.';
  return null;
}

export interface Levels {
  recruit: number;
  training: number;
  safehouses: number;
}

export function capacity(rating: number, lv: Levels, burned: number): number {
  return Math.max(0, Math.min(MAX_SPIES, tierOf(rating).spies + lv.recruit) - burned);
}
export const infoBonus = (rating: number, lv: Levels) => tierOf(rating).bonus + lv.training * 3;
export const exposurePct = (rating: number, lv: Levels) =>
  Math.max(MIN_EXPOSURE, BASE_EXPOSURE - rating / 30 - lv.safehouses * 0.75);
export const wagePerSpy = (lv: Levels) => BASE_WAGE + lv.training * WAGE_PER_TRAINING;
export const statBonus = (target: Target, n: Candidate) => Math.min(5, Math.floor((n[target.stat] ?? 0) / 20));
export const upgradeCost = (key: UpgradeKey, level: number): number | null => {
  const u = UPGRADES[key];
  return level >= u.max ? null : u.costs[level];
};

export const QUALITY = ['rumor', 'solid lead', 'confirmed', 'secret'] as const;
export const qualityLabel = (q: number): string => (q < 0 ? 'no coverage' : QUALITY[Math.min(3, q)]);
export type Quality = -1 | 0 | 1 | 2 | 3; // -1 = no coverage

/** margin = roll total minus difficulty. */
export const qualityOf = (margin: number): 0 | 1 | 2 | 3 => (margin >= 40 ? 3 : margin >= 20 ? 2 : margin >= 0 ? 1 : 0);

export interface RollInput {
  rng: () => number; // 0..1
  infoBonus: number;
  spies: number;
  statBonus: number;
  intel: number; // accumulated surveillance on this target, 0-100
  extra?: number; // situational (e.g. owning a tavern)
  difficulty?: number;
}
export interface RollResult {
  roll: number;
  total: number;
  difficulty: number;
  margin: number;
  quality: Quality;
  label: string;
}

export function intelRollCore(i: RollInput): RollResult {
  const difficulty = i.difficulty ?? 50;
  if (i.spies <= 0) return { roll: 0, total: 0, difficulty, margin: -999, quality: -1, label: 'no coverage' };
  const roll = Math.floor(i.rng() * 100) + 1;
  const total =
    roll +
    i.infoBonus +
    Math.min(SPY_ROLL_CAP, i.spies * SPY_ROLL_BONUS) +
    i.statBonus +
    Math.floor(i.intel / 10) +
    (i.extra ?? 0);
  const margin = total - difficulty;
  const quality = qualityOf(margin);
  return { roll, total, difficulty, margin, quality, label: QUALITY[quality] };
}

// ---------------------------------------------------------------- reports: the pure part
// See docs/design/spy-reports.md. The game-state side (what a report says, what it changes) is src/story/lib/spy-reports.ts.
export type ReportType = 'rumour' | 'tip' | 'warning' | 'operation' | 'leverage' | 'note';

/** Tunable pacing. "Sparse" start: a decent network gives a few notable reports a week. */
export const PACE = {
  findPerSpy: 0.06, // chance per spy per day that a staffed target yields something
  findIntelBonus: 1, // x(1 + intel/100 * this)
  findCap: 0.6,
  maxFindsPerDay: 2,
  maxOpen: 3, // warnings + operations open at once; more finds become rumours
  feedKept: 30,
  noRepeatDays: 7, // the same report (same text, or same kind of find on the same target) is not issued again within this many days
  logKept: 20,
} as const;

export const findChance = (spies: number, intel: number): number =>
  spies <= 0 ? 0 : Math.min(PACE.findCap, spies * PACE.findPerSpy * (1 + (intel / INTEL_MAX) * PACE.findIntelBonus));

export interface Weighted {
  weight: number;
  minQuality: number;
}

/**
 * Weighted random order of the candidates allowed at this quality; the first one whose `make` returns something wins.
 * `make` returns null when the generator does not apply to the current game state.
 */
export function pickGenerator<G extends Weighted, R>(
  gens: G[],
  quality: number,
  rng: () => number,
  make: (g: G) => R | null,
): { gen: G; result: R } | null {
  const pool = gens.filter((g) => g.minQuality <= quality && g.weight > 0);
  while (pool.length) {
    const total = pool.reduce((a, g) => a + g.weight, 0);
    let r = rng() * total;
    let i = 0;
    for (; i < pool.length - 1; i++) {
      r -= pool[i].weight;
      if (r < 0) break;
    }
    const [gen] = pool.splice(i, 1);
    const result = make(gen);
    if (result !== null) return { gen, result };
  }
  return null;
}

export const daysLeft = (expires: number, today: number) => Math.max(0, expires - today);
export const isExpired = (expires: number, today: number) => today > expires;
