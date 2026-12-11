// Spy reports: the game-state side of docs/design/spy-reports.md.
//
// Every day each staffed target may yield a report. A report is one of:
//   - rumour: flavour text with real faction/leader names (variety via patterns)
//   - tip: automatic daily effect (cash, surveillance, standing changes)
//   - warning: open item with a deadline (counter or take consequence)
//   - operation/leverage: journal quests with steps and choices
//
// What reports SAY lives in ./spy-content.ts (rumour lines, good lists, scandals);
// the numbers (pacing, sizes, chances) are PACE in ./spy-core.ts and the constants below.
// Pure pieces (find chance, generator picking) are unit-tested in tools/test-spy.ts.
//
// State: s.spynet tracks feed (newest first), ops (with deadlines), tips (running effects),
//   and log (daily resolution lines).
//
// Exported types: FeedEntry (a single feed line), Op (open item with deadline),
//   Tip (running cash-per-day effect), FactionInfo (faction details).
// Exported functions: activeFactions(), reportsDaily(), opActions(), finishIntercept(),
//   and various helper types and interfaces for the spy network UI.
import { random, s } from '../api';
import * as core from './spy-core';
import { net, ownsTavern, status } from './spy';
import { applyEffects, describeEffects, staceyResearching, type Effect } from './spy-effects';
import { addWhisper, arc as spyderArc, combatAvailable, spyderDaily, whisperText } from './spy-spyder';
import {
  CARGO,
  FACTION_RUMOURS,
  FACTION_RUMOURS_BY,
  GENERIC_RUMOURS,
  GOODS,
  SCANDALS,
  fill,
  patternRumour,
  pick,
} from './spy-content';

export type { ReportType } from './spy-core';

export interface FeedEntry {
  id: number;
  day: number;
  target: string;
  type: core.ReportType;
  quality: number;
  text: string;
  opId?: number;
}

/** An open item with a deadline: a warning to counter, an operation (journal quest) or leverage to use. */
export interface Op {
  id: number;
  kind:
    | 'theft'
    | 'squeeze'
    | 'informant'
    | 'cargo'
    | 'leverage'
    | 'rival'
    | 'stacey_books'
    | 'stacey_prof'
    | 'spyder_lead'
    | 'spyder_poach'
    | 'spyder_trap';
  target: string;
  type: 'warning' | 'operation' | 'leverage';
  quality: number;
  created: number;
  expires: number; // last day it can be acted on
  title: string;
  text: string;
  step: string; // 'open' | 'combat' ...
  data: Record<string, any>;
}

/** A running tip effect: cash per day for a few days. */
export interface Tip {
  until: number;
  cash: number;
  label: string;
}

const today = () => Number(s.days) || 0;

// ---------------------------------------------------------------- helpers
export interface FactionInfo {
  key: string;
  label: string;
  leader: string;
  power: number;
  men: number;
  standing: number;
}

export function activeFactions(): FactionInfo[] {
  const out: FactionInfo[] = [];
  for (const f of core.FACTIONS) {
    const x = (s.faction as any)?.[f.key];
    if (!x || x.state < 1) continue;
    out.push({
      key: f.key,
      label: f.label,
      leader: String(x.leader ?? 'their leader').startsWith('$') ? 'their leader' : String(x.leader ?? 'their leader'),
      power: Number(x.power) || 0,
      men: Number(x.men) || 0,
      standing: Number(x.standing) || 0,
    });
  }
  return out;
}

const factionByKey = (key: string) => activeFactions().find((f) => f.key === key);
const anyFaction = (): FactionInfo | undefined => {
  const l = activeFactions();
  return l.length ? l[random(0, l.length - 1)] : undefined;
};

const money = (n: number) => '$' + Math.round(n).toLocaleString();
/** "the Aesir Tribe", "the Republic", "House Cyker" (no article before a House). */
const the = (label: string) =>
  label.startsWith('House ') ? label : label.startsWith('The ') ? 'the ' + label.slice(4) : 'the ' + label;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function addStanding(key: string, delta: number) {
  const x = (s.faction as any)?.[key];
  if (!x || typeof x.standing !== 'number') return;
  x.standing = Math.max(0, Math.min(150, x.standing + delta));
}

/** Investments that pay daily income (yield), with a name where the game makes it clear. */
const INVESTMENT_NAMES: Record<string, string> = {
  orph: 'the orphanage',
  harg: "Toshi's business",
  cat: "Caitlin's clinic",
};
function investments(): { key: string; name: string; yield: number }[] {
  const out: { key: string; name: string; yield: number }[] = [];
  for (const [k, v] of Object.entries((s.inve as any) ?? {})) {
    const y = Number((v as any)?.yield) || 0;
    if (y >= 1) out.push({ key: k, name: INVESTMENT_NAMES[k] ?? 'one of your business ventures', yield: y });
  }
  return out;
}

// ---------------------------------------------------------------- feed
export function pushFeed(e: Omit<FeedEntry, 'id' | 'day'>): FeedEntry {
  const n = net();
  const entry: FeedEntry = { ...e, id: n.nextId++, day: today() };
  n.feed.unshift(entry);
  if (n.feed.length > core.PACE.feedKept) n.feed.length = core.PACE.feedKept;
  n.unread++;
  return entry;
}

function logResult(line: string) {
  const n = net();
  n.log.unshift(`Day ${today()}: ${line}`);
  if (n.log.length > core.PACE.logKept) n.log.length = core.PACE.logKept;
}

// ---------------------------------------------------------------- generators
interface Ctx {
  target: core.Target;
  quality: number;
  faction?: FactionInfo; // for faction targets: that faction
}
interface Draft {
  type: core.ReportType;
  text: string;
  tip?: Tip;
  after?: () => void; // applied immediately (tips)
  op?: Omit<Op, 'id' | 'created' | 'target' | 'quality'>;
}
interface Gen extends core.Weighted {
  id: string;
  applies: (t: core.Target) => boolean;
  make: (c: Ctx) => Draft | null;
}

const isFaction = (t: core.Target) => !!t.faction;

/** What a rival is up to (used by the rumour operation). */
const RIVAL_PLOTS: ((buyer: string) => string)[] = [
  () => 'is about to move against a smaller rival',
  () => 'has been secretly arming a new force',
  () => "is negotiating a quiet alliance behind everyone's back",
  (b) => `is planning to undercut ${b} on a big contract`,
  () => 'is hiding a failure that would embarrass them badly',
];
const notFaction = (t: core.Target) => !t.faction;
const anyTarget = () => true;

const GENS: Gen[] = [
  // ---- rumours: flavour with real names
  {
    id: 'rumour',
    weight: 40,
    minQuality: 0,
    applies: anyTarget,
    make: (c) => {
      const f = c.faction ?? anyFaction();
      // mostly built from patterns (endless variety), sometimes a hand-written line
      const built = Math.random() < 0.65;
      const pool = c.faction
        ? (FACTION_RUMOURS_BY[c.faction.key] ?? FACTION_RUMOURS)
        : (GENERIC_RUMOURS[c.target.id] ?? GENERIC_RUMOURS.default);
      const line = built ? patternRumour(c.target.id, !!c.faction) : pick(pool);
      if (!f && /\{(faction|Faction|leader|power|men)\}/.test(line))
        return { type: 'rumour', text: patternRumour(c.target.id, false).replace(/\{\w+\}/g, 'someone') };
      return {
        type: 'rumour',
        text: fill(line, {
          faction: f ? the(f.label) : '',
          Faction: f ? cap(the(f.label)) : '',
          leader: f?.leader ?? '',
          power: f?.power ?? 0,
          men: f?.men ?? 0,
        }),
      };
    },
  },
  // ---- tips: applied automatically
  {
    id: 'tip-tavern',
    weight: 25,
    minQuality: 1,
    applies: (t) => t.id === 'tavern_own' || t.id === 'tavern_other',
    make: (c) => {
      if (c.target.id === 'tavern_own' && !ownsTavern()) return null;
      const days = random(3, 6);
      const cash = random(40, 120) + c.quality * 20;
      const own = c.target.id === 'tavern_own';
      return {
        type: 'tip',
        text: own
          ? `Patrons are talking your tavern up. Takings should rise for ${days} days (+${money(cash)}/day).`
          : `A regular in a rival tavern is steering customers your way for ${days} days (+${money(cash)}/day).`,
        tip: { until: today() + days, cash, label: 'tavern gossip' },
      };
    },
  },
  {
    id: 'tip-price',
    weight: 25,
    minQuality: 1,
    applies: (t) => t.id === 'docks' || t.id === 'market',
    make: (c) => {
      const days = random(3, 7);
      const cash = random(50, 160) + c.quality * 25;
      const good = pick(GOODS);
      return {
        type: 'tip',
        text: `The price of ${good} is about to dip for ${days} days. Buying through your contacts saves roughly ${money(cash)}/day.`,
        tip: { until: today() + days, cash, label: `${good} price edge` },
      };
    },
  },
  {
    id: 'tip-cross',
    weight: 15,
    minQuality: 1,
    applies: anyTarget,
    make: (c) => {
      const n = net();
      const others = core.TARGETS.filter((t) => t.id !== c.target.id && (n.assign[t.id] ?? 0) > 0);
      if (!others.length) return null;
      const t = others[random(0, others.length - 1)];
      const gain = 10 + c.quality * 5;
      return {
        type: 'tip',
        text: `A contact there points your spies at the right people for ${t.label}: surveillance there +${gain}.`,
        after: () => {
          n.intel[t.id] = Math.min(core.INTEL_MAX, (n.intel[t.id] ?? 0) + gain);
        },
      };
    },
  },
  {
    id: 'tip-goodwill',
    weight: 20,
    minQuality: 1,
    applies: isFaction,
    make: (c) => {
      const f = c.faction;
      if (!f || f.standing < 0 || f.standing >= 99) return null;
      return {
        type: 'tip',
        text: `A small favour arranged through ${the(f.label)} improves how ${f.leader} sees you (standing +1).`,
        after: () => addStanding(f.key, 1),
      };
    },
  },
  // ---- warnings: counter them or take the consequence at the deadline
  {
    id: 'warn-theft',
    weight: 12,
    minQuality: 1,
    applies: (t) => t.id === 'market' || t.id === 'palace' || t.id === 'docks',
    make: (c) => {
      const inv = investments();
      if (!inv.length) return null;
      const v = inv[random(0, inv.length - 1)];
      const atRisk = Math.max(200, v.yield * random(4, 8));
      const days = random(2, 4);
      return {
        type: 'warning',
        text: `Someone is planning to skim ${v.name}. If nobody stops it you stand to lose ${money(atRisk)}. ${days} days left.`,
        op: {
          kind: 'theft',
          type: 'warning',
          expires: today() + days,
          title: `Skimming at ${v.name}`,
          text: `Your spies learned that people close to ${v.name} are preparing to skim it. Put a stop to it before they act, or accept the loss.`,
          step: 'open',
          data: { atRisk, counter: Math.round(atRisk * 0.3), name: v.name },
        },
      };
    },
  },
  {
    id: 'warn-squeeze',
    weight: 12,
    minQuality: 1,
    applies: (t) => isFaction(t) || t.id === 'palace',
    make: (c) => {
      const f = c.faction ?? anyFaction();
      if (!f || f.standing < 3) return null;
      const days = random(3, 5);
      const bribe = Math.round(1500 + Math.min(f.power, 8000) * 0.5);
      return {
        type: 'warning',
        text: `${cap(the(f.label))} are about to squeeze you (tribute or trade). A well-placed bribe of ${money(bribe)} would settle it. ${days} days left.`,
        op: {
          kind: 'squeeze',
          type: 'warning',
          expires: today() + days,
          title: `${f.label} want a cut`,
          text: `${f.leader} of ${the(f.label)} intends to lean on you. Paying the right people now is cheaper than the trouble later.`,
          step: 'open',
          data: { faction: f.key, label: f.label, counter: bribe, standingLoss: 3 },
        },
      };
    },
  },
  {
    id: 'warn-informant',
    weight: 8,
    minQuality: 2,
    applies: anyTarget,
    make: () => {
      const days = random(2, 4);
      return {
        type: 'warning',
        text: `Someone in your household is selling information to a rival. A discreet sweep costs ${money(800)}. ${days} days left.`,
        op: {
          kind: 'informant',
          type: 'warning',
          expires: today() + days,
          title: 'An informant in the household',
          text: 'One of your own is passing your movements to a rival. A sweep will find them; if you wait, your network will pay for it.',
          step: 'open',
          data: { counter: 800 },
        },
      };
    },
  },
  // ---- operations (journal quests)
  {
    id: 'op-cargo',
    weight: 14,
    minQuality: 2,
    applies: (t) => combatAvailable() && (t.id === 'docks' || t.id === 'market' || isFaction(t)),
    make: (c) => {
      const owner = c.faction ?? anyFaction();
      if (!owner) return null;
      const cargo = pick(CARGO);
      const value = Math.round((random(3000, 9000) * (0.7 + 0.3 * c.quality)) / 50) * 50;
      const qty = cargo.var ? Math.max(1, Math.round(value / cargo.unit)) : 0;
      const days = random(6, 9) + (c.quality >= 3 ? 3 : 0);
      const tier = Math.max(1, Math.min(5, 1 + Math.floor(owner.power / 1500) - (c.quality >= 3 ? 1 : 0)));
      return {
        type: 'operation',
        text: `${cap(the(owner.label))} are moving ${cargo.label} (about ${money(value)}). Intercept it or sell the tip. ${days} days left.`,
        op: {
          kind: 'cargo',
          type: 'operation',
          expires: today() + days,
          title: `${owner.label} cargo`,
          text: `A shipment of ${cargo.label} belonging to ${the(owner.label)} will pass through your reach. It is worth about ${money(value)}. You can set an ambush and take it (their guards will fight) or sell the information to others for a share of the value.`,
          step: 'open',
          data: {
            owner: owner.key,
            ownerLabel: owner.label,
            cargo: cargo.id,
            cargoLabel: cargo.label,
            value,
            qty,
            tier,
            sell: Math.round(value * 0.4),
          },
        },
      };
    },
  },
  {
    id: 'op-leverage',
    weight: 10,
    minQuality: 2,
    applies: (t) => t.id === 'palace' || t.id === 'wealthy' || t.id === 'academy' || isFaction(t),
    make: (c) => {
      const f = c.faction ?? anyFaction();
      if (!f) return null;
      const days = random(6, 9);
      const worth = Math.round((random(2000, 6000) * (0.7 + 0.3 * c.quality)) / 50) * 50;
      const sc = pick(SCANDALS);
      return {
        type: 'leverage',
        text: `Your spies have proof that ${f.leader} of ${the(f.label)} ${sc.what}. Blackmail, expose or sell it. ${days} days left.`,
        op: {
          kind: 'leverage',
          type: 'leverage',
          expires: today() + days,
          title: `Something on ${f.leader}`,
          text: `Proof that ${f.leader} of ${the(f.label)} ${sc.what}. It can be used against them in private, made public (which would shake the city), handed back for goodwill, or sold to their enemies.`,
          step: 'open',
          data: { faction: f.key, label: f.label, leader: f.leader, worth, scandal: sc.id },
        },
      };
    },
  },
  // ---- rumours about rivals that you can act on: warn them or sell it to someone else
  {
    id: 'op-rival',
    weight: 14,
    minQuality: 1,
    applies: (t) => isFaction(t) || ['tavern_other', 'palace', 'docks', 'market', 'wealthy'].includes(t.id),
    make: (c) => {
      const all = activeFactions();
      const x = c.faction ?? anyFaction();
      const others = all.filter((f) => f.key !== x?.key && f.standing >= 0);
      if (!x || !others.length) return null;
      const buyer = others[random(0, others.length - 1)];
      const worth = Math.round((random(1200, 4000) * (0.7 + 0.3 * c.quality)) / 50) * 50;
      const days = random(4, 7);
      const what = pick(RIVAL_PLOTS)(buyer.label ? the(buyer.label) : 'a rival');
      return {
        type: 'operation',
        text: `Your spies overheard that ${the(x.label)} ${what}. You could warn them, sell what you know to ${the(buyer.label)}, or keep quiet. ${days} days left.`,
        op: {
          kind: 'rival',
          type: 'operation',
          expires: today() + days,
          title: `${cap(the(x.label))}: a plot`,
          text: `Word reached your spies that ${the(x.label)} ${what}. Warning them would earn their gratitude; ${the(buyer.label)} would pay for the same information and would think better of you for it.`,
          step: 'open',
          data: { x: x.key, xLabel: x.label, buyer: buyer.key, buyerLabel: buyer.label, worth },
        },
      };
    },
  },
  // ---- Stacey's research: books from important people, professors lending their expertise
  {
    id: 'op-stacey-books',
    weight: 20,
    minQuality: 1,
    applies: (t) => t.id === 'wealthy' || t.id === 'palace',
    make: (c) => {
      if (!staceyResearching()) return null;
      const f = anyFaction();
      const gain = random(8, 14) + c.quality * 2;
      const cost = random(800, 2000);
      const days = random(5, 8);
      return {
        type: 'operation',
        text: `An important collector owns a rare book bearing on Stacey's investigation. Your spies can arrange access. ${days} days left.`,
        op: {
          kind: 'stacey_books',
          type: 'operation',
          expires: today() + days,
          title: "A book for Stacey's research",
          text: `One of the city's wealthy has a private library with something Stacey needs for her current investigation. Your people can arrange for her to read it: for a price, or by calling in a favour${f ? ` from ${the(f.label)}` : ''}.`,
          step: 'open',
          data: { gain, cost, faction: f?.key ?? '', label: f?.label ?? '' },
        },
      };
    },
  },
  {
    id: 'op-stacey-prof',
    weight: 20,
    minQuality: 1,
    applies: (t) => t.id === 'academy',
    make: (c) => {
      if (!staceyResearching()) return null;
      const gain = random(10, 16) + c.quality * 2;
      const days = random(5, 8);
      return {
        type: 'operation',
        text: `A Whitehaven professor has the expertise Stacey is missing. Persuade him one way or another. ${days} days left.`,
        op: {
          kind: 'stacey_prof',
          type: 'operation',
          expires: today() + days,
          title: 'A professor for Stacey',
          text: "A professor at the Academy could unlock the next step of Stacey's investigation, but he is not inclined to help an outsider. Your spies know what he would pay to keep quiet, and what he would accept to be helpful.",
          step: 'open',
          data: { gain, cost: random(1000, 2500) },
        },
      };
    },
  },
  // ---- the Spyder (see spy-spyder.ts)
  {
    id: 'rumour-spyder',
    weight: 14,
    minQuality: 0,
    applies: anyTarget,
    make: () => {
      const a = spyderArc();
      if (!a || (a.stage !== 'whispers' && a.stage !== 'nuisance')) return null;
      return { type: 'rumour', text: whisperText(a), after: addWhisper };
    },
  },
  {
    id: 'warn-spyder-poach',
    weight: 14,
    minQuality: 1,
    applies: anyTarget,
    make: () => {
      const a = spyderArc();
      if (!a || a.stage !== 'nuisance') return null;
      const days = random(2, 4);
      return {
        type: 'warning',
        text: `Someone is buying your contacts out from under you. A little money would keep them loyal. ${days} days left.`,
        op: {
          kind: 'spyder_poach',
          type: 'warning',
          expires: today() + days,
          title: 'Your contacts are being bought',
          text: 'Informants on your payroll are being approached with better offers. Whoever is doing it knows exactly who your people are.',
          step: 'open',
          data: { counter: 700 },
        },
      };
    },
  },
  {
    id: 'warn-spyder-trap',
    weight: 10,
    minQuality: 1,
    applies: anyTarget,
    make: () => {
      const a = spyderArc();
      if (!a || a.stage !== 'nuisance') return null;
      if (Object.values(net().assign).every((v) => !v)) return null;
      const days = random(2, 3);
      return {
        type: 'warning',
        text: `A convenient tip looks like bait for your agents. Checking it first costs ${money(400)}. ${days} days left.`,
        op: {
          kind: 'spyder_trap',
          type: 'warning',
          expires: today() + days,
          title: 'A lead that smells like a trap',
          text: 'A very generous source has offered your spies a gift-wrapped lead. It is too clean, and too well timed.',
          step: 'open',
          data: { counter: 400 },
        },
      };
    },
  },
  {
    id: 'op-spyder-lead',
    weight: 22,
    minQuality: 2,
    applies: anyTarget,
    make: (c) => {
      const a = spyderArc();
      if (!a || a.stage !== 'nuisance') return null;
      const days = random(4, 7);
      const clues = c.quality >= 3 ? 2 : 1;
      return {
        type: 'operation',
        text: `A trail: someone matching the Spyder's description was seen. Following it costs money and a little risk, and is worth ${clues} clue${clues === 1 ? '' : 's'}. ${days} days left.`,
        op: {
          kind: 'spyder_lead',
          type: 'operation',
          expires: today() + days,
          title: 'A trail to the Spyder',
          text: 'Your spies found a thread that leads toward whoever is working against you. It will go cold unless someone pulls it soon.',
          step: 'open',
          data: { cost: random(500, 1200), clues },
        },
      };
    },
  },
];

// ---------------------------------------------------------------- daily
function openCount() {
  return net().ops.length;
}

function addOp(target: core.Target, quality: number, d: Draft): FeedEntry {
  const n = net();
  const op: Op = { ...d.op!, id: n.nextId++, created: today(), target: target.id, quality };
  n.ops.push(op);
  return pushFeed({ target: target.id, type: d.type, quality, text: d.text, opId: op.id });
}

function newFind(target: core.Target, quality: number): boolean {
  const n = net();
  const ctx: Ctx = { target, quality, faction: target.faction ? factionByKey(target.faction) : undefined };
  const room = openCount() < core.PACE.maxOpen;
  // warnings and operations need a free slot; with none free the find becomes a rumour or tip
  const gens = GENS.filter((g) => g.applies(target) && (room || !(g.id.startsWith('warn-') || g.id.startsWith('op-'))));
  // No-repeat window: a rumour is keyed by its final text, anything else by generator + target.
  // A rumour that was issued recently is re-rolled a few times; other repeats are skipped for another generator.
  const seen = (n.seen ??= {});
  const day = today();
  for (const k of Object.keys(seen)) if (day - seen[k] >= core.PACE.noRepeatDays) delete seen[k];
  const recent = (k: string) => k in seen && day - seen[k] < core.PACE.noRepeatDays;
  let key = '';
  const picked = core.pickGenerator(gens, quality, Math.random, (g) => {
    if (g.id === 'rumour') {
      for (let i = 0; i < 8; i++) {
        const d = g.make(ctx);
        if (d && !recent((key = 'r:' + d.text))) return d;
      }
      return null;
    }
    key = g.id + ':' + target.id;
    return recent(key) ? null : g.make(ctx);
  });
  if (!picked) return false;
  seen[key] = day;
  const d = picked.result;
  if (d.op) {
    addOp(target, quality, d);
  } else {
    pushFeed({ target: target.id, type: d.type, quality, text: d.text });
    if (d.tip) {
      n.tips.push(d.tip);
      if (n.tips.length > 6) n.tips.shift();
    }
    d.after?.();
  }
  return true;
}

/** Resolve an open item whose deadline has passed (nothing was done about it). */
function expire(op: Op) {
  const n = net();
  let line = '';
  if (op.type === 'warning') {
    if (op.kind === 'theft') {
      const loss = Math.min(Number(s.cash) || 0, op.data.atRisk);
      s.cash -= loss;
      line = `Nobody stopped the skimming at ${op.data.name}: you lost ${money(loss)}.`;
    } else if (op.kind === 'squeeze') {
      addStanding(op.data.faction, -op.data.standingLoss);
      line = `You ignored ${the(op.data.label)}'s squeeze; they took offence (standing -${op.data.standingLoss}).`;
    } else if (op.kind === 'spyder_poach') {
      let hit = 0;
      for (const id of Object.keys(n.assign)
        .filter((k) => n.assign[k] > 0)
        .slice(0, 2)) {
        n.intel[id] = Math.max(0, (n.intel[id] ?? 0) - 15);
        hit++;
      }
      n.pressure = Math.min(10, (n.pressure ?? 0) + 1);
      line = `Your contacts were bought: surveillance fell on ${hit || 'a couple of'} target${hit === 1 ? '' : 's'}, and the pressure on your network grew.`;
    } else if (op.kind === 'spyder_trap') {
      const ids = Object.keys(n.assign).filter((k) => n.assign[k] > 0);
      if (ids.length) {
        const id = ids[random(0, ids.length - 1)];
        n.assign[id]--;
        n.burned++;
        n.caught++;
        n.lostFrom.push(id);
      }
      line = 'Your spies walked into the trap and an agent was caught.';
    } else if (op.kind === 'informant') {
      for (const id of Object.keys(n.intel)) n.intel[id] = Math.max(0, n.intel[id] - 20);
      line = 'The informant did their work: surveillance on every target fell by 20.';
    }
  } else if (op.step === 'combat') {
    line = `The ambush on ${the(op.data.ownerLabel)} cargo came to nothing; the trail went cold.`;
    n.intercepting = false;
  } else {
    line = `${op.title}: the chance passed.`;
  }
  pushFeed({ target: op.target, type: 'note', quality: op.quality, text: line });
  logResult(line);
}

/** Once per day, from spyDaily(). `active` = the network is running (a chief is able to work). */
export function reportsDaily(active: boolean) {
  const n = net();
  const day = today();

  // running tip effects
  let tipCash = 0;
  n.tips = n.tips.filter((t) => t.until >= day);
  for (const t of n.tips) tipCash += t.cash;
  if (tipCash > 0) s.cash += tipCash;

  // the Spyder's story (whispers, nuisance, the hunt)
  spyderDaily(active, activeFactions());

  // rival pressure eases off over time
  if (n.pressure && day % 5 === 0) n.pressure = Math.max(0, n.pressure - 1);

  // deadlines
  const keep: Op[] = [];
  for (const op of n.ops) {
    if (core.isExpired(op.expires, day)) expire(op);
    else keep.push(op);
  }
  n.ops = keep;

  if (!active) return;

  // new finds (sparse: capped per day)
  const st = status();
  const staffed = core.TARGETS.filter((t) => (n.assign[t.id] ?? 0) > 0).sort(() => Math.random() - 0.5);
  let finds = 0;
  for (const t of staffed) {
    if (finds >= core.PACE.maxFindsPerDay) break;
    if (Math.random() >= core.findChance(n.assign[t.id], n.intel[t.id] ?? 0)) continue;
    const roll = core.intelRollCore({
      rng: Math.random,
      infoBonus: st.infoBonus,
      spies: n.assign[t.id],
      statBonus: st.chief ? core.statBonus(t, st.chief) : 0,
      intel: n.intel[t.id] ?? 0,
      extra: t.id === 'tavern_own' ? 5 : 0,
    });
    if (roll.quality < 0) continue;
    if (newFind(t, roll.quality)) finds++;
  }
}

// ---------------------------------------------------------------- acting on open items
export interface OpAction {
  label: string;
  hint: string;
  run: () => string; // returns a message for the screen
  goto?: string; // passage to go to afterwards
}

/** One choice on an open item. Everything it gives or takes is an `Effect`, so adding a choice never needs new payoff code. */
interface Opt {
  label: string;
  cost?: number; // paid first (needs the cash)
  influence?: number; // Influence spent (needs that much); a way to settle things that is not money
  effects: Effect[];
  log: string; // result line for the feed
  note?: string; // hint override (otherwise generated from the effects)
  intercept?: boolean; // starts the ambush combat instead
  keep?: boolean; // does not close the item (waiting on a warning)
}

const afford = (cost: number) => (Number(s.cash) || 0) >= cost;

function closeOp(op: Op, line: string) {
  const n = net();
  n.ops = n.ops.filter((o) => o.id !== op.id);
  pushFeed({ target: op.target, type: 'note', quality: op.quality, text: line });
  logResult(line);
}

function optionsFor(op: Op): Opt[] {
  const d = op.data;
  const ignore: Opt = {
    label: 'Ignore it',
    effects: [],
    keep: op.type === 'warning',
    note: op.type === 'warning' ? 'Take the consequence when the time runs out.' : 'Let the chance pass.',
    log: `${op.title}: you let it pass.`,
  };
  const st = (faction: string, label: string, n: number): Effect => ({ t: 'standing', faction, label, n });
  // Settling a warning with a favour instead of cash: costs Influence, scaled to what the money fix would cost.
  const favourCost = (cash: number) => Math.max(1, Math.round(cash / 700));
  switch (op.kind) {
    case 'theft':
      return [
        { label: 'Have it watched and stopped', cost: d.counter, effects: [], log: `${op.title}: stopped.` },
        {
          label: 'Call in a favour to have it stopped',
          influence: favourCost(d.counter),
          effects: [],
          log: `${op.title}: stopped by a favour.`,
        },
        {
          label: 'Catch them in the act with your spies',
          effects: [{ t: 'surveillance', target: op.target, n: -15 }],
          log: `Your spies caught the skimmers at ${d.name}.`,
          note: 'No cost, but the stakeout stretches your network (surveillance here -15).',
        },
        ignore,
      ];
    case 'squeeze':
      return [
        { label: 'Pay the bribe', cost: d.counter, effects: [], log: `${op.title}: settled.` },
        {
          label: `Call in a favour with ${the(d.label)}`,
          influence: favourCost(d.counter),
          effects: [],
          log: `${op.title}: smoothed over with a favour.`,
        },
        {
          label: 'Stand firm and show strength',
          effects: [st(d.faction, d.label, -1), { t: 'pressure', n: 1 }],
          log: `You faced down ${the(d.label)}'s squeeze.`,
          note: 'No payment: they respect it less than they fear it. Standing only -1 instead of -3, rival pressure +1.',
        },
        ignore,
      ];
    case 'informant':
      return [
        { label: 'Sweep the household', cost: d.counter, effects: [], log: 'The informant was found and dealt with.' },
        {
          label: 'Feed them false information',
          effects: [{ t: 'surveillance', n: -10 }],
          log: 'You fed the informant false information; their rivals acted on it and the leak dried up.',
          note: 'No cost: your spies burn some of their cover to play it (surveillance -10 everywhere).',
        },
        {
          label: 'Have the household watched in person',
          influence: favourCost(d.counter),
          effects: [],
          log: 'The informant was found and dealt with by people you trust.',
        },
        ignore,
      ];
    case 'cargo':
      return op.step === 'combat'
        ? [
            {
              label: 'Spring the ambush again',
              effects: [],
              log: '',
              intercept: true,
              note: 'Their guards are still there.',
            },
          ]
        : [
            {
              label: `Set an ambush (their guards: tier ${d.tier})`,
              effects: [],
              log: '',
              intercept: true,
              note: `Fight their guards with your party. Win: ${d.cargoLabel}${d.slaves ? '' : ` worth about $${Number(d.value).toLocaleString()}`}; ${the(d.ownerLabel)} will not forgive you (standing -2).`,
            },
            {
              label: 'Sell the tip',
              effects: [{ t: 'cash', n: d.sell }],
              log: `You sold the tip about the ${d.ownerLabel} cargo.`,
            },
            ignore,
          ];
    case 'leverage': {
      const sc = SCANDALS.find((x) => x.id === d.scandal);
      const infl = Math.max(1, Math.round(d.worth / 1000));
      const opts: Opt[] = [
        {
          label: `Blackmail ${d.leader} for money`,
          effects: [{ t: 'cash', n: d.worth }, st(d.faction, d.label, -3)],
          log: `You squeezed ${d.leader}.`,
        },
        {
          label: `Blackmail ${d.leader} for favours`,
          effects: [{ t: 'influence', n: infl }, st(d.faction, d.label, -3)],
          log: `${d.leader} now owes you favours.`,
        },
        {
          label: 'Return it quietly for goodwill',
          effects: [st(d.faction, d.label, 4)],
          log: `You returned the secret to ${d.leader}.`,
        },
      ];
      if (sc && sc.expose.length)
        opts.push({
          label: 'Make it public',
          effects: [
            ...sc.expose,
            st(d.faction, d.label, -2),
            { t: 'power', faction: d.faction, label: d.label, n: -5 },
          ],
          log: `You made what you knew about ${d.leader} public.`,
        });
      opts.push({
        label: 'Sell it to their enemies',
        effects: [{ t: 'cash', n: Math.round(d.worth * 0.5) }],
        log: `You sold what you knew about ${d.leader}.`,
      });
      return [...opts, ignore];
    }
    case 'rival':
      return [
        {
          label: `Warn ${the(d.xLabel)}`,
          effects: [st(d.x, d.xLabel, 3), { t: 'cash', n: Math.round(d.worth * 0.25) }, { t: 'influence', n: 1 }],
          log: `You warned ${the(d.xLabel)}; they will remember it.`,
        },
        {
          label: `Sell it to ${the(d.buyerLabel)}`,
          effects: [{ t: 'cash', n: d.worth }, st(d.buyer, d.buyerLabel, 2), st(d.x, d.xLabel, -2)],
          log: `You sold what you knew about ${the(d.xLabel)} to ${the(d.buyerLabel)}.`,
        },
        ignore,
      ];
    case 'spyder_lead':
      return [
        {
          label: 'Follow the trail',
          cost: d.cost,
          effects: [{ t: 'clue', n: d.clues }],
          log: 'You followed the trail.',
        },
        ignore,
      ];
    case 'spyder_poach':
      return [
        { label: 'Pay your contacts to stay loyal', cost: d.counter, effects: [], log: 'Your contacts stayed loyal.' },
        {
          label: 'Vouch for them personally',
          influence: favourCost(d.counter),
          effects: [],
          log: 'Your contacts stayed loyal on your word.',
        },
        {
          label: 'Rotate your contacts',
          effects: [{ t: 'surveillance', n: -10 }],
          log: 'You rotated your contacts out of reach of whoever is buying them.',
          note: 'No cost: swapping your people costs time (surveillance -10 everywhere).',
        },
        ignore,
      ];
    case 'spyder_trap':
      return [
        { label: 'Check the tip first', cost: d.counter, effects: [], log: 'You checked the tip and avoided a trap.' },
        {
          label: 'Ask around through your own channels',
          influence: favourCost(d.counter),
          effects: [],
          log: 'You checked the tip through your own channels and avoided a trap.',
        },
        {
          label: 'Lie low and let the lead go cold',
          effects: [
            { t: 'surveillance', n: -5 },
            { t: 'pressure', n: 1 },
          ],
          log: 'You refused the bait and your spies kept their heads down.',
          note: 'No cost: but a quiet network sees less (surveillance -5 everywhere) and your rival grows bolder (pressure +1).',
        },
        ignore,
      ];
    case 'stacey_books':
      return [
        {
          label: 'Pay for access',
          cost: d.cost,
          effects: [{ t: 'research', n: d.gain }],
          log: 'Stacey got to read the book.',
        },
        ...(d.faction
          ? [
              {
                label: `Call in a favour from ${the(d.label)}`,
                effects: [{ t: 'research', n: d.gain + 4 } as Effect, st(d.faction, d.label, -2)],
                log: 'A favour opened the library door for Stacey.',
              },
            ]
          : []),
        ignore,
      ];
    case 'stacey_prof':
      return [
        {
          label: 'Pay him to be helpful',
          cost: d.cost,
          effects: [{ t: 'research', n: d.gain }],
          log: 'The professor helped Stacey for a fee.',
        },
        {
          label: 'Blackmail him into helping',
          effects: [{ t: 'research', n: d.gain + 5 }, st('his', 'Whitehaven Academy', -3)],
          log: 'The professor was pressured into helping Stacey.',
        },
        ignore,
      ];
  }
  return [ignore];
}

export function opActions(op: Op): OpAction[] {
  return optionsFor(op).map((o) => ({
    label: o.cost
      ? `${o.label} ($${o.cost.toLocaleString()})`
      : o.influence
        ? `${o.label} (${o.influence} Influence)`
        : o.label,
    hint:
      o.note ??
      describeEffects([
        ...(o.cost ? ([{ t: 'cash', n: -o.cost }] as Effect[]) : []),
        ...(o.influence ? ([{ t: 'influence', n: -o.influence }] as Effect[]) : []),
        ...o.effects,
      ]),
    goto: o.intercept ? 'CombatRoom' : undefined,
    run: () => {
      if (o.intercept) return startIntercept(op);
      if (o.cost && !afford(o.cost)) return `You need $${o.cost.toLocaleString()}.`;
      if (o.influence && (Number(s.credit) || 0) < o.influence) return `You need ${o.influence} Influence.`;
      const n = net();
      if (o.influence) s.credit -= o.influence;
      if (o.cost) {
        s.cash -= o.cost;
        n.spent += o.cost;
      }
      const got = applyEffects(o.effects, n);
      if (o.keep) return 'You decide to wait. It will resolve when the time runs out.';
      closeOp(
        op,
        `${o.log}${got.length ? ' (' + got.join(', ') + ')' : o.cost ? ` ($${o.cost.toLocaleString()})` : ''}`,
      );
      return got.length ? got.join(', ') + '.' : o.cost ? 'Done.' : o.log;
    },
  }));
}

/** Set up the existing travel-ambush combat (combat 43) as an ambush YOU spring on a rival's cargo. */
function startIntercept(op: Op): string {
  const n = net();
  const d = op.data;
  op.step = 'combat';
  n.intercepting = true;
  n.view = op.id;
  s.combat = 43;
  s.raanaAmbushActive = true;
  s.raanaAmbushStealthSuccess = false;
  delete s.amb; // you have the initiative
  s.raanaAmbushTier = d.tier;
  s.raanaAmbushDestination = 'SpyCargoOutcome';
  s.raanaAmbushDestinationWopos = s.wopos;
  s.raanaAmbushOrigin = 'SpyNetwork';
  s.raanaAmbushOriginWopos = s.wopos;
  delete s.raanaAmbushVictoryProcessed;
  delete s.raanaAmbushStealthGain;
  return '';
}

/** Reached after winning the ambush (destination of the combat). Pays out and closes the operation. */
export function finishIntercept(): { ok: boolean; text: string } {
  const n = net();
  const op = n.ops.find((o) => o.kind === 'cargo' && o.step === 'combat');
  n.intercepting = false;
  if (!op) return { ok: false, text: 'There is nothing left of the operation.' };
  const d = op.data;
  let gain = `${money(d.value)} worth of ${d.cargoLabel}`;
  const cargo = CARGO.find((c) => c.id === d.cargo);
  if (cargo?.var && d.qty > 0) {
    (s as any)[cargo.var] = (Number((s as any)[cargo.var]) || 0) + d.qty;
    gain = `${d.cargoLabel} (${d.qty.toLocaleString()} added to your stores, about ${money(d.value)})`;
  } else {
    s.cash += d.value; // no stockpile for it: the crew sells it on the spot
    gain = `${d.cargoLabel}, sold on at once for ${money(d.value)}`;
  }
  addStanding(d.owner, -2);
  closeOp(op, `You took ${the(d.ownerLabel)} cargo: ${gain}.`);
  return {
    ok: true,
    text: `Your ambush worked. You take ${gain}. ${cap(the(d.ownerLabel))} will remember this (standing -2).`,
  };
}

// ---------------------------------------------------------------- for screens
export const openOps = (): Op[] => [...net().ops].sort((a, b) => a.expires - b.expires);
export const findOp = (id: number | undefined): Op | undefined => net().ops.find((o) => o.id === id);
export const clearUnread = () => {
  net().unread = 0;
};
export const unreadCount = (): number => (s.spynet ? Number(s.spynet.unread) || 0 : 0);
/** Entries worth showing in the daily LOG: new in the last two days, plus open items. */
export const logEntries = (): FeedEntry[] => {
  if (!s.spynet?.feed) return [];
  const day = today();
  return (s.spynet.feed as FeedEntry[]).filter((e) => e.day >= day - 1 && e.type !== 'rumour').slice(0, 8);
};
export const daysLeftOf = (op: Op) => core.daysLeft(op.expires, today());

export const TYPE_LABEL: Record<core.ReportType, string> = {
  rumour: 'rumour',
  tip: 'tip',
  warning: 'warning',
  operation: 'operation',
  leverage: 'leverage',
  note: 'note',
};

// Dev handle: __mor.spyOps.openOps(), __mor.spyOps.opActions(op)
(window as any).__mor = Object.assign((window as any).__mor ?? {}, { spyOps: { openOps, opActions } });
