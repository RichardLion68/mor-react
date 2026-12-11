// Spy Chief / spy network: game-state side. Rules and numbers live in ./spy-core.ts.

// State s.spychief holds the girlid of the current Spy Chief (0 / undefined = none),
// mirroring s.quarter for the Quartermaster. The spy network state s.spynet tracks
// assignments, accumulated intel, operations, tips, and lifecycle data.
//
// Exported symbols re-exported from ./spy-core: QUALITY, qualityLabel, TARGETS, FACTIONS,
//   factionTargetId, TIERS, REQUIREMENTS, UPGRADES, INTEL_MAX, MAX_SPIES, REPLACE_COST,
//   RECOVERY_DAYS, unmetRequirements, spyRating, tierOf, upgradeCost, statBonus.
// Types Target, Unmet, UpgradeKey, RollResult are also re-exported from ./spy-core.
//
// For quests: `intelRoll('tavern_other', 55)` returns { quality: -1..3, label, ... }.
//   quality -1 means nothing is covering that target.
// Spy Chief / spy network: game-state side. Rules and numbers live in ./spy-core.ts.
//
// State:  s.spychief  = girlid of the current Spy Chief (0 / undefined = none; mirrors s.quarter for the Quartermaster)
//         s.spynet    = { assign, recruit, training, safehouses, burned, intel, reports, caught, spent }
//
// For quests: `intelRoll('tavern_other', 55)` returns { quality: -1..3, label, ... }. quality -1 = nothing is covering that target.
import { random, s, values } from '../api';
import * as core from './spy-core';
import { pushFeed, reportsDaily } from './spy-reports';
import type { FeedEntry, Op, Tip } from './spy-reports';

export {
  QUALITY,
  qualityLabel,
  TARGETS,
  FACTIONS,
  factionTargetId,
  TIERS,
  REQUIREMENTS,
  UPGRADES,
  INTEL_MAX,
  MAX_SPIES,
  REPLACE_COST,
  RECOVERY_DAYS,
  unmetRequirements,
  spyRating,
  tierOf,
  upgradeCost,
  statBonus,
  intelRollCore,
} from './spy-core';
export type { Target, Unmet, UpgradeKey, RollResult } from './spy-core';

/** The title number used for "Spy chief" (see AbSlaves3 / MasterChange). */
export const SPY_CHIEF_TITLE = 14;

export interface SpyNet {
  assign: Record<string, number>; // spies working each target
  recruit: number;
  training: number;
  safehouses: number; // upgrade levels
  burned: number; // spy slots currently lost to being caught
  intel: Record<string, number>; // accumulated surveillance per target, 0-100
  lostFrom: string[]; // targets of caught spies, oldest first; a replacement goes back to the first one
  feed: FeedEntry[]; // typed reports, newest first (see spy-reports.ts)
  seen?: Record<string, number>; // report key -> day last issued (no-repeat window, see newFind)
  ops: Op[]; // open warnings, operations and leverage with deadlines
  tips: Tip[]; // running tip effects
  log: string[]; // resolved ops, newest first
  nextId: number;
  unread: number; // new feed entries since the network screen was last opened
  view?: number; // op shown on the operation page
  intercepting?: boolean; // an intercept combat is under way
  activeDays?: number; // days the network has been running (starts the Spyder's story)
  pressure?: number; // 0-10, rival pressure on the network (the Spyder and others): raises exposure, decays over time
  captives?: number; // captives taken by operations, waiting for the captive-intake flow
  knowledge?: Record<string, boolean>; // facts learned through the network (see spy-effects 'knowledge')
  arcs?: Record<string, any>; // long storylines (the Spyder, Caitlin), see docs/design/spy-reports.md
  caught: number;
  spent: number; // lifetime totals
}

export function net(): SpyNet {
  if (!s.spynet)
    s.spynet = {
      assign: {},
      recruit: 0,
      training: 0,
      safehouses: 0,
      burned: 0,
      intel: {},
      lostFrom: [],
      feed: [],
      seen: {},
      ops: [],
      tips: [],
      log: [],
      nextId: 1,
      unread: 0,
      caught: 0,
      spent: 0,
    };
  if (!s.spynet.lostFrom) s.spynet.lostFrom = [];
  if (!s.spynet.feed) {
    // saves from before typed reports: keep the old lines as plain notes
    const old: string[] = s.spynet.reports ?? [];
    s.spynet.feed = old.map((text, i) => ({ id: i + 1, day: 0, target: '', type: 'note', quality: 0, text }));
    s.spynet.nextId = old.length + 1;
    delete s.spynet.reports;
  }
  for (const [k, v] of [
    ['ops', []],
    ['tips', []],
    ['log', []],
    ['unread', 0],
  ] as const)
    if (s.spynet[k] === undefined) s.spynet[k] = v;
  dropRetiredTargets(s.spynet as SpyNet);
  return s.spynet as SpyNet;
}

/** Saves made before faction agents were split per faction / the clinic target was removed: forget those targets (their spies become free). */
function dropRetiredTargets(n: SpyNet) {
  const known = new Set(core.TARGETS.map((x) => x.id));
  for (const id of Object.keys(n.assign)) if (!known.has(id)) delete n.assign[id];
  for (const id of Object.keys(n.intel)) if (!known.has(id)) delete n.intel[id];
  n.lostFrom = n.lostFrom.filter((id) => known.has(id));
}

/** The household member who currently holds the title (any status), if any. */
export function chief(): any | undefined {
  for (const n of values(s.npc)) if (n && n.title === SPY_CHIEF_TITLE) return n;
  return undefined;
}

export const ownsTavern = (): boolean => [s.mch?.yardslot7?.type, s.mch?.yardslot8?.type].includes(14);

/** Reason a target cannot be used right now (null = available). */
export function targetBlocked(t: core.Target): string | null {
  if (t.needs === 'tavern' && !ownsTavern()) return 'You do not own a tavern.';
  if (t.faction) {
    const f = (s.faction as any)?.[t.faction];
    if (!f || f.state < 1) return 'This faction is not active.';
  }
  return null;
}

/** Perk of the Spymaster Expert skill class (s.back_spy >= 3). infoBonus +2 = +10% intel (intel scales by 1 + infoBonus/20). */
export const SPYMASTER = { infoBonus: 2, exposureMult: 0.75, rating: 5 };

export interface Status {
  chief: any | undefined;
  active: boolean;
  reason: string | null;
  rating: number;
  tier: ReturnType<typeof core.tierOf>;
  cap: number;
  assigned: number;
  free: number;
  infoBonus: number;
  exposure: number;
  wage: number;
  wagesPerDay: number;
}

export function status(): Status {
  const n = net();
  const c = chief();
  const reason = core.unavailableReason(c);
  const active = reason === null;
  const master = s.back_spy >= 3; // Spymaster skill class (Expert): better intel, harder to catch, steadier Chief
  const rating = c ? core.spyRating(c) + (master ? SPYMASTER.rating : 0) : 0;
  const lv = { recruit: n.recruit, training: n.training, safehouses: n.safehouses };
  const cap = active ? core.capacity(rating, lv, n.burned) : 0;
  const assigned = Object.values(n.assign).reduce((a, b) => a + b, 0);
  const wage = core.wagePerSpy(lv);
  return {
    chief: c,
    active,
    reason,
    rating,
    tier: core.tierOf(rating),
    cap,
    assigned,
    free: Math.max(0, cap - assigned),
    infoBonus: core.infoBonus(rating, lv) + (master ? SPYMASTER.infoBonus : 0),
    exposure:
      (core.exposurePct(rating, lv) + Math.min(10, n.pressure ?? 0) * 0.5) * (master ? SPYMASTER.exposureMult : 1), // rival pressure makes agents easier to catch
    wage,
    wagesPerDay: active ? Math.min(assigned, cap) * wage : 0, // you only pay spies you put to work
  };
}

/** Dollars charged per day by the daily economy (Economy2). */
export const spyWagesPerDay = (): number => status().wagesPerDay;

/** If capacity shrank (caught spies, chief lost) take spies off the busiest targets. */
function clampAssignments(cap: number) {
  const n = net();
  let sum = Object.values(n.assign).reduce((a, b) => a + b, 0);
  while (sum > cap) {
    const [id] = Object.entries(n.assign).sort((a, b) => b[1] - a[1])[0] ?? [];
    if (!id || n.assign[id] <= 0) break;
    n.assign[id]--;
    sum--;
  }
}

/** Add (+1) or remove (-1) a spy on a target. Returns a message for the screen. */
export function assign(targetId: string, delta: 1 | -1): string {
  const n = net();
  const st = status();
  const t = core.TARGETS.find((x) => x.id === targetId);
  if (!t) return 'Unknown target.';
  const cur = n.assign[targetId] ?? 0;
  if (delta < 0) {
    if (cur > 0) n.assign[targetId] = cur - 1;
    return '';
  }
  const blocked = targetBlocked(t);
  if (blocked) return blocked;
  if (!st.active) return st.reason ?? 'The network is dark.';
  if (st.free <= 0) return 'No free spies. Upgrade recruitment or appoint a stronger Spy Chief.';
  n.assign[targetId] = cur + 1;
  return '';
}

/** Buy the next level of an upgrade with real money. Returns a message ('' on success). */
export function buyUpgrade(key: core.UpgradeKey): string {
  const n = net();
  const level = n[key];
  const cost = core.upgradeCost(key, level);
  if (cost === null) return `${core.UPGRADES[key].label} is already at the maximum.`;
  if ((s.cash ?? 0) < cost)
    return `You need $${cost.toLocaleString()} for the next ${core.UPGRADES[key].label.toLowerCase()} level.`;
  s.cash -= cost;
  n.spent += cost;
  n[key] = level + 1;
  return '';
}

/** Roll for information on one target. Quests call this. */
export function intelRoll(targetId: string, difficulty = 50): core.RollResult {
  const n = net();
  const st = status();
  const target = core.TARGETS.find((x) => x.id === targetId);
  if (!target) throw new Error(`unknown spy target "${targetId}"`);
  const spies = st.active ? (n.assign[targetId] ?? 0) : 0;
  // owning a tavern helps with tavern intelligence
  const extra = targetId === 'tavern_own' ? 5 : targetId === 'tavern_other' && ownsTavern() ? 3 : 0;
  return core.intelRollCore({
    rng: Math.random,
    infoBonus: st.infoBonus,
    spies,
    statBonus: st.chief ? core.statBonus(target, st.chief) : 0,
    intel: n.intel[targetId] ?? 0,
    extra,
    difficulty,
  });
}

function log(line: string, target = '') {
  pushFeed({ target, type: 'note', quality: 0, text: line });
}

/** Once per day (called from WeatherTimeEffect2 after the daily economy is applied). */
export function spyDaily() {
  const n = net();
  const st = status();
  if (!st.active) {
    for (const id of Object.keys(n.intel)) n.intel[id] = Math.max(0, n.intel[id] - core.INTEL_DECAY);
    reportsDaily(false); // running tips and open warnings still run their course
    return;
  }
  for (const t of core.TARGETS) {
    const spies = n.assign[t.id] ?? 0;
    if (spies <= 0 || targetBlocked(t)) {
      n.intel[t.id] = Math.max(0, (n.intel[t.id] ?? 0) - core.INTEL_DECAY);
      continue;
    }
    n.intel[t.id] = Math.min(
      core.INTEL_MAX,
      (n.intel[t.id] ?? 0) + spies * core.INTEL_PER_SPY * (1 + st.infoBonus / 20),
    );
    // exposure
    for (let i = 0; i < spies; i++) {
      if (random(1, 10000) / 100 < st.exposure) {
        n.assign[t.id]--;
        n.burned++;
        n.caught++;
        n.lostFrom.push(t.id);
        log(
          `an agent watching ${t.label.toLowerCase()} was caught. ${st.chief?.girlname ?? 'The chief'} cleans up the trail.`,
        );
      }
    }
  }
  // A caught spy is replaced every few days (for a fee) and goes back to the target they were lost from.
  // If you cannot afford the fee the slot stays empty until you can.
  if (n.burned > 0 && s.days % core.RECOVERY_DAYS === 0 && (s.cash ?? 0) >= core.REPLACE_COST) {
    s.cash -= core.REPLACE_COST;
    n.spent += core.REPLACE_COST;
    n.burned--;
    const id = n.lostFrom.shift();
    const target = core.TARGETS.find((x) => x.id === id);
    const cap = core.capacity(
      st.rating,
      { recruit: n.recruit, training: n.training, safehouses: n.safehouses },
      n.burned,
    );
    const used = Object.values(n.assign).reduce((a, b) => a + b, 0);
    if (id && target && !targetBlocked(target) && used < cap) {
      n.assign[id] = (n.assign[id] ?? 0) + 1;
      log(`a replacement agent is back watching ${target.label.toLowerCase()}.`);
    }
  }
  reportsDaily(true);
  clampAssignments(
    core.capacity(st.rating, { recruit: n.recruit, training: n.training, safehouses: n.safehouses }, n.burned),
  );
}

// Dev handle for the browser console / automated checks: __mor.spy.status(), __mor.spy.intelRoll('docks', 50), __mor.spy.daily()
(window as any).__mor = Object.assign((window as any).__mor ?? {}, {
  spy: { status, intelRoll, daily: spyDaily, net, chief },
});
