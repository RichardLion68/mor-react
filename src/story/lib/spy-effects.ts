// The things a spy report can give or take, as data. Operations, tips and (later) arcs describe their payoffs with these, so a new
// operation never needs new payoff code: add it to `Effect` here only if it is a new KIND of payoff.
// Covers: money, Influence, faction standing, city stats, stockpiled goods, Stacey's research, surveillance, rival pressure, knowledge flags.
import { s } from '../api';

export type CityStat = 'control' | 'prosp' | 'corruption' | 'lib';
/** Labels as the game shows them on the Republic screen. */
export const CITY_LABEL: Record<CityStat, string> = {
  control: 'Control',
  prosp: 'Prosperity',
  corruption: 'Corruption',
  lib: 'Liberty',
};

export type Effect =
  | { t: 'cash'; n: number }
  | { t: 'influence'; n: number } // s.credit, shown as "Influence"
  | { t: 'standing'; faction: string; label: string; n: number }
  | { t: 'power'; faction: string; label: string; n: number } // a faction's Power, in percent (negative hurts them)
  | { t: 'clue'; n: number } // clues toward finding the Spyder
  | { t: 'city'; stat: CityStat; n: number } // the Republic's Control / Prosperity / Corruption / Liberty
  | { t: 'stock'; var: string; label: string; n: number } // stockpiled goods (s.wine, s.steel, ...)
  | { t: 'research'; n: number } // Stacey's investigation progress
  | { t: 'surveillance'; target?: string; n: number } // one target, or all when omitted
  | { t: 'pressure'; n: number } // rival pressure (the Spyder and others), see spy-reports `pressure()`
  | { t: 'slaves'; n: number } // captives taken (intake not wired yet, see docs/design/spy-reports.md)
  | { t: 'knowledge'; key: string; label: string }; // a permanent fact learned (s.spynet.knowledge)

const money = (n: number) => '$' + Math.round(Math.abs(n)).toLocaleString();
const sign = (n: number) => (n >= 0 ? '+' : '-');

/** Short text for an option's hint, e.g. "+$5,800, Caliphate standing -3". */
export function describeEffect(e: Effect): string {
  switch (e.t) {
    case 'cash':
      return `${sign(e.n)}${money(e.n)}`;
    case 'influence':
      return `${sign(e.n)}${Math.abs(e.n)} Influence`;
    case 'standing':
      return `${e.label} standing ${sign(e.n)}${Math.abs(e.n)}`;
    case 'power':
      return `${e.label} Power ${sign(e.n)}${Math.abs(e.n)}%`;
    case 'clue':
      return `${e.n} clue${e.n === 1 ? '' : 's'} toward the Spyder`;
    case 'city':
      return `${CITY_LABEL[e.stat]} ${sign(e.n)}${Math.abs(e.n)}`;
    case 'stock':
      return `${sign(e.n)}${Math.abs(e.n).toLocaleString()} ${e.label}`;
    case 'research':
      return `Stacey's research +${e.n}`;
    case 'surveillance':
      return `surveillance ${sign(e.n)}${Math.abs(e.n)}${e.target ? '' : ' everywhere'}`;
    case 'pressure':
      return `rival pressure ${sign(e.n)}${Math.abs(e.n)}`;
    case 'slaves':
      return `${e.n} captive${e.n === 1 ? '' : 's'}`;
    case 'knowledge':
      return e.label;
  }
}
export const describeEffects = (list: Effect[]): string => list.map(describeEffect).join(', ');

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Stacey is investigating something right now (the base game's 1..99 progress range; 98 is the cap its own "Help Stacey" respects). */
export const staceyResearching = (): boolean => Number(s.quest_stacey) >= 1 && Number(s.quest_stacey) <= 96;

/** Apply effects to the game. Returns one sentence per effect for the result line (what actually changed). */
export function applyEffects(list: Effect[], net: any): string[] {
  const out: string[] = [];
  for (const e of list) {
    switch (e.t) {
      case 'cash':
        s.cash = Math.max(0, (Number(s.cash) || 0) + e.n);
        out.push(describeEffect(e));
        break;
      case 'influence':
        s.credit = Math.max(0, (Number(s.credit) || 0) + e.n);
        out.push(describeEffect(e));
        break;
      case 'standing': {
        const f = (s.faction as any)?.[e.faction];
        if (f && typeof f.standing === 'number') {
          f.standing = clamp(f.standing + e.n, 0, 150);
          out.push(describeEffect(e));
        }
        break;
      }
      case 'power': {
        const f = (s.faction as any)?.[e.faction];
        if (f && typeof f.power === 'number') {
          f.power = Math.max(1, Math.round(f.power * (1 + e.n / 100)));
          out.push(describeEffect(e));
        }
        break;
      }
      case 'clue': {
        const a = net.arcs?.spyder;
        if (a) {
          a.clues += e.n;
          out.push(describeEffect(e));
        }
        break;
      }
      case 'city': {
        const c = (s.faction as any)?.ikaanos;
        if (c && typeof c[e.stat] === 'number') {
          c[e.stat] = e.stat === 'lib' ? clamp(c[e.stat] + e.n, -100, 100) : clamp(c[e.stat] + e.n, 0, 100);
          out.push(describeEffect(e));
        }
        break;
      }
      case 'stock':
        (s as any)[e.var] = Math.max(0, (Number((s as any)[e.var]) || 0) + e.n);
        out.push(describeEffect(e));
        break;
      case 'research':
        if (staceyResearching()) {
          s.quest_stacey = Math.min(96, Number(s.quest_stacey) + e.n);
          out.push(describeEffect(e));
        } else out.push('Stacey is not researching anything right now, so it came to nothing');
        break;
      case 'surveillance':
        for (const id of e.target ? [e.target] : Object.keys(net.intel))
          net.intel[id] = clamp((net.intel[id] ?? 0) + e.n, 0, 100);
        out.push(describeEffect(e));
        break;
      case 'pressure':
        net.pressure = clamp((net.pressure ?? 0) + e.n, 0, 10);
        out.push(describeEffect(e));
        break;
      case 'slaves':
        net.captives = (net.captives ?? 0) + e.n; // held until the captive-intake flow exists
        out.push(describeEffect(e));
        break;
      case 'knowledge':
        net.knowledge = net.knowledge ?? {};
        net.knowledge[e.key] = true;
        out.push(describeEffect(e));
        break;
    }
  }
  return out;
}
