// The words and goods behind spy reports. Edit freely: the logic is in spy-reports.ts.
// {faction} (with its article, e.g. "the Caliphate"), {Faction} (capitalised), {leader} {power} {men} are replaced with real values from the game.
//
// This file contains: rumour patterns, goods lists, scandal definitions,
// cargo data, and helper functions for generating spy report content.
// Patterns use <slot> replacement with PARTS arrays; fill() substitutes values.
// Cargo defines stockpiled goods with var/unit values.
// Scandals describe leader secrets and their public exposure effects.
//
// Exported: pick(), fill(), GENERIC_RUMOURS, FACTION_RUMOURS, GOODS, Cargo interface,
//           SCANDALS, PARTS, PATTERNS, expand(), patternRumour()
// The words and goods behind spy reports. Edit freely: the logic is in spy-reports.ts.
// {faction} (with its article, e.g. "the Caliphate"), {Faction} (capitalised), {leader} {power} {men} are replaced with real values from the game.

import type { Effect } from './spy-effects';

export const pick = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];

export const fill = (text: string, v: Record<string, string | number>): string =>
  text.replace(/\{(\w+)\}/g, (_, k) => (v[k] !== undefined ? String(v[k]) : ''));

/** Rumours by target id (any other target uses `default`). */
export const GENERIC_RUMOURS: Record<string, string[]> = {
  tavern_own: [
    'A drunk mercenary swore that {leader} of {faction} is paying double for scouts this month.',
    "Two of your regulars argued over which of the city's powers really runs the Docks.",
    'A traveller bragged about work he was paid not to discuss, and was careful to say who by: nobody.',
  ],
  tavern_other: [
    'Two men at a corner table went quiet whenever the barkeep came near.',
    'A stranger has been buying rounds and asking about your household.',
    'Talk in the late crowd is that {faction} are recruiting again.',
  ],
  docks: [
    'A crate was unloaded at night with no manifest.',
    'Dockhands say a certain captain is paying for silence.',
    'Smuggler activity is up along the east pier.',
  ],
  market: [
    'A merchant is quietly buying up an entire shipment.',
    'A stall owner knows more about your affairs than she should.',
    'Prices are shifting and nobody will say why.',
  ],
  wealthy: [
    'A collector is selling off part of a private library through a middleman.',
    'A dinner party ended early after two guests were heard arguing about money.',
    'A noble house has been quietly paying off its servants.',
  ],
  academy: [
    'A junior researcher is suddenly very well funded.',
    'Two faculty members are feuding over credit for a paper.',
    'A restricted archive was accessed outside of hours.',
  ],
  palace: [
    'A senator cancelled three meetings and was seen leaving by a side gate.',
    'A clerk is selling copies of private correspondence.',
    'The court is divided over a proposal that has not been made public.',
  ],
  default: [
    'The city is quiet, which usually means someone is planning something.',
    'A courier crossed the city twice in one afternoon.',
    'Nobody was willing to say anything useful today.',
  ],
};

/** Rumours about a specific faction (each faction target). */
export const FACTION_RUMOURS: string[] = [
  'A courier for {faction} made an unscheduled trip across the city.',
  'Word is {leader} has {men} men under arms and wants more.',
  '{Faction} are recruiting among your former contacts.',
  'An informant says {leader} met someone no one recognised.',
  '{Faction} are said to command {power} Power and are not afraid to use it.',
  'Unrest is reported inside {faction}; {leader} is keeping it quiet.',
];

/** Goods named in price tips. */
export const GOODS = [
  'medical supplies',
  'wine',
  'tobacco',
  'leather',
  'cloth',
  'steel',
  'copper',
  'silver',
  'lumber',
  'grain',
  'ale',
  'spices',
];

/**
 * Cargo for the "rival cargo" operation. `var` is the stockpile variable the game keeps (so an intercepted cargo lands in your stores);
 * `unit` is a rough value per unit (tunable). Cargo without a `var` is sold on the spot for its value.
 */
export interface Cargo {
  id: string;
  label: string;
  var?: string;
  unit: number;
}
export const CARGO: Cargo[] = [
  { id: 'medicine', label: 'medical supplies', var: 'medicine', unit: 30 },
  { id: 'wine', label: 'casks of wine', var: 'wine', unit: 8 },
  { id: 'tobacco', label: 'bales of tobacco', var: 'tobacco', unit: 6 },
  { id: 'leather', label: 'bundles of leather', var: 'leather', unit: 5 },
  { id: 'cloth', label: 'bolts of cloth', var: 'cloth', unit: 4 },
  { id: 'steel', label: 'ingots of steel', var: 'steel', unit: 10 },
  { id: 'copper', label: 'ingots of copper', var: 'copper', unit: 8 },
  { id: 'silver', label: 'bars of silver', var: 'silver', unit: 15 },
  { id: 'gold', label: 'bars of gold', var: 'gold', unit: 40 },
  { id: 'wood', label: 'loads of timber', var: 'wood', unit: 2 },
  { id: 'emerald', label: 'a case of emeralds', var: 'emerald', unit: 150 },
  { id: 'diamond', label: 'a case of diamonds', var: 'diamond', unit: 300 },
  { id: 'weapons', label: 'crates of rifles', unit: 120 },
  { id: 'luxuries', label: 'a wagon of luxury goods', unit: 100 },
  { id: 'captives', label: 'a chained coffle of captives', unit: 150 },
];

/**
 * Scandals for the "something on <leader>" operation. `what` completes "<leader> ..."; `expose` is what making it PUBLIC does to the city
 * (the Republic's Control / Prosperity / Corruption / Liberty, labels as the game shows them). Tunable.
 */
export interface Scandal {
  id: string;
  what: string;
  expose: Effect[];
}
export const SCANDALS: Scandal[] = [
  {
    id: 'bribes',
    what: 'has been taking bribes from smugglers',
    expose: [
      { t: 'city', stat: 'corruption', n: -3 },
      { t: 'city', stat: 'control', n: -1 },
    ],
  },
  {
    id: 'embezzle',
    what: 'has been embezzling public funds',
    expose: [
      { t: 'city', stat: 'prosp', n: -2 },
      { t: 'city', stat: 'corruption', n: -2 },
    ],
  },
  {
    id: 'raiders',
    what: 'has been paying raiders to look the other way',
    expose: [
      { t: 'city', stat: 'control', n: -3 },
      { t: 'city', stat: 'lib', n: 1 },
    ],
  },
  {
    id: 'reprisals',
    what: 'ordered brutal reprisals the public never heard about',
    expose: [
      { t: 'city', stat: 'lib', n: 3 },
      { t: 'city', stat: 'control', n: -2 },
    ],
  },
  { id: 'affair', what: 'is hiding an affair that would ruin a marriage and a career', expose: [] },
];

// ---------------------------------------------------------------- pattern rumours
// Rumours built from parts, so the same kind of rumour reads differently each time. A pattern is text with <slots>; each slot is
// replaced by a random entry of PARTS[slot] (parts may contain slots too). {faction}/{leader}/... are filled in later by the game.
// Add a part to a list, or a pattern to PATTERNS, to widen the variety. Patterns are keyed by target id; `any` is used everywhere.
export const PARTS: Record<string, string[]> = {
  who: [
    'a ship captain',
    'a dockside clerk',
    'a wine merchant',
    'a tax collector',
    'a minor noble',
    'a guard sergeant',
    'a courier',
    'a bathhouse owner',
    'a priest',
    'a surgeon',
    'a banker',
    'a caravan master',
    'a magistrate',
    'one of your own former informants',
  ],
  doing: [
    'has been paying for silence',
    'was seen meeting someone in secret',
    'has quietly changed sides',
    'is hiding something in plain sight',
    'is asking questions about your household',
    'is deep in debt to someone dangerous',
    'has come into money nobody can explain',
    'left town in a hurry',
    'has been buying favours',
    'is selling what they should not',
  ],
  thing: [
    'a sealed letter',
    'a locked chest',
    'a ledger with two sets of figures',
    'a list of names',
    'a map with markings on it',
    'a purse heavier than it should be',
    'a package nobody would claim',
  ],
  place: [
    'the east pier',
    'the old customs house',
    'a back room above a tavern',
    'the river gate',
    'a warehouse by the tannery',
    'the temple steps',
    'a villa on the hill',
    'the lower market',
  ],
  when: [
    'last night',
    'two nights ago',
    'at dawn',
    'this morning',
    'after curfew',
    'during the storm',
    'before the bells',
  ],
  good: GOODS as unknown as string[],
  how: [
    'quietly',
    'in a great hurry',
    'for twice the usual price',
    'without a word to anyone',
    'under another name',
    'at a loss',
  ],
  mood: [
    'Nobody would say who paid for it.',
    'Whoever told me looked over their shoulder first.',
    'It may be nothing.',
    'Several people have now repeated it.',
    'The source wanted to be paid before saying more.',
    'It fits something you already heard.',
  ],
};

export const PATTERNS: Record<string, string[]> = {
  any: [
    '<when>, <who> <doing>. <mood>',
    '<who> carried <thing> to <place> <when>. <mood>',
    'Word is <who> <doing>, and <who> is not the only one.',
    '<thing> changed hands at <place> <when>. <mood>',
  ],
  docks: ['<when>, <who> unloaded <good> <how>. <mood>', '<who> is moving <good> through <place> <how>. <mood>'],
  market: [
    '<who> is buying <good> <how>. <mood>',
    'Stalls near <place> are short of <good> and nobody will say why. <mood>',
  ],
  tavern_own: ['A customer says <who> <doing>. <mood>', '<who> drank here <when> and talked too much about <good>.'],
  tavern_other: ['<who> was overheard <when> saying <who> <doing>. <mood>'],
  wealthy: [
    '<who> is selling off <thing> through a middleman. <mood>',
    'At a private dinner <when>, <who> <doing>. <mood>',
  ],
  academy: ['<who> in the Academy district <doing>. <mood>', '<thing> went missing from the archives <when>. <mood>'],
  palace: ['<who> at court <doing>. <mood>', '<when>, <thing> was passed to <who> at <place>. <mood>'],
  faction: [
    '<who> working for {faction} <doing>. <mood>',
    '{Faction} sent <thing> to <place> <when>. <mood>',
    '{leader} is said to be using <who> to move <good> <how>.',
    'A man of {faction} was seen at <place> <when>. <mood>',
  ],
};

/** Fill every <slot> of a pattern with a random part (parts may nest). */
export const expand = (pattern: string, depth = 0): string =>
  pattern.replace(/<(\w+)>/g, (m, k) => {
    const list = PARTS[k];
    if (!list || depth > 3) return m;
    return expand(pick(list), depth + 1);
  });

/** A rumour built from a pattern for this target (`faction` true for faction targets). */
export function patternRumour(targetId: string, faction: boolean): string {
  const list = faction ? PATTERNS.faction : [...(PATTERNS[targetId] ?? []), ...PATTERNS.any];
  const t = expand(pick(list));
  return t.charAt(0).toUpperCase() + t.slice(1);
}
