// The words and goods behind spy reports. Edit freely: the logic is in spy-reports.ts.
// {faction} (with its article, e.g. "the Caliphate"), {Faction} (capitalised), {leader} {power} {men} are replaced with real values from the game.
//
// This file contains: rumour patterns, goods lists, scandal definitions,
// cargo data, and helper functions for generating spy report content.
// Patterns use <slot> replacement with PARTS arrays; fill() substitutes values.
// Cargo defines stockpiled goods with var/unit values.
// Scandals describe leader secrets and their public exposure effects.
//
// Exported: pick(), fill(), GENERIC_RUMOURS, FACTION_RUMOURS, GOODS, CARGO interface,
//           FACTION_RUMOURS_BY (10 per faction), SCANDALS, PARTS, PATTERNS, expand(), patternRumour()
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
    'A merchant paid for his drinks in old-world coin and would not say where he found it.',
    'Someone has been carving a small mark into the underside of the back table.',
    'A woman asked the barmaid three questions about your household and tipped far too well.',
    'Two off-duty guards complained loudly that {faction} pays late.',
    'A fiddler played a song that made one stranger stand up and leave.',
    'A regular says someone has been counting how many people come and go each evening.',
    'A courier left a sealed letter on the bar and was gone before anyone could ask who it was for.',
  ],
  tavern_other: [
    'Two men at a corner table went quiet whenever the barkeep came near.',
    'A stranger has been buying rounds and asking about your household.',
    'Talk in the late crowd is that {faction} are recruiting again.',
    'The barkeep at a rival tavern is nervous and keeps glancing at the cellar door.',
    'A card game in the back room broke up when a man in a grey coat sat down.',
    'A rival owner has been paying the watch more than usual.',
    'Someone is offering a fortnight of free ale to anyone who will talk about your household.',
    'A fight outside was ended very quickly by people who were not the watch.',
    'A hired singer was overheard giving the same strange phrase to three different tables.',
    'The upstairs rooms of one tavern have been booked for a month by a guest nobody has seen.',
  ],
  docks: [
    'A crate was unloaded at night with no manifest.',
    'Dockhands say a certain captain is paying for silence.',
    'Smuggler activity is up along the east pier.',
    'A ship has been in port for two weeks and nobody has been seen boarding or leaving it.',
    'Porters say a captain refused a very generous fee to carry a single passenger.',
    'The customs seals on a warehouse were replaced overnight.',
    'A dockhand turned up with new boots and a story that did not add up.',
    'A cargo of lamp oil is heavier than its crates suggest.',
    "A smuggler's signal lamp was seen on the far breakwater again.",
    'A foreman says the night shift has been told to look away from the third berth.',
  ],
  market: [
    'A merchant is quietly buying up an entire shipment of goods. When asked, he claimed it was for a private client.',
    'A stall owner knows more about your affairs than she should.',
    'Prices are shifting and nobody will say why.',
    'A grain seller doubled his price at noon and was sold out by dusk.',
    'A tailor has been measuring guards for coats nobody ordered.',
    'Someone is paying street children to count the wagons that come in by the north gate.',
    'A spice merchant closed her stall and left town without selling her stock.',
    'Two rival stall owners were seen sharing a meal and a very long conversation.',
    'Word of a coming shortage is being spread by the same three voices.',
    'A pickpocket had his purse returned by a stranger who told him where to spend it.',
  ],
  wealthy: [
    'A collector is selling off part of a private library through a middleman.',
    'A dinner party ended early after two guests were heard arguing about money.',
    'A noble house has been quietly paying off its servants.',
    'A widow is hosting more dinners than she can afford and will not say who pays.',
    'A famous portrait was taken down from a hall and replaced with a blank canvas.',
    'A private physician was called to three houses in a single night.',
    'A young heir has sold his horses and will not explain why.',
    "One household's servants were given a holiday on a day nothing is celebrated.",
    'A locked carriage waited outside a villa for six hours and left empty.',
    'Someone is buying up the debts of three noble families through a single lawyer.',
  ],
  academy: [
    'A junior researcher is suddenly very well funded.',
    'Two faculty members are feuding over credit for a paper.',
    'A restricted archive was accessed outside of hours.',
    'A lecture was cancelled at the last minute and the room was put under guard.',
    'A student was seen copying a manuscript that is not supposed to leave the library.',
    'A professor has stopped publishing and started travelling.',
    'Two rival departments have suddenly agreed to share a budget.',
    'A laboratory was cleared out overnight and its logbook is missing.',
    'A scholar of old languages was asked to translate something and told to keep no notes.',
    "The registrar's office refuses to confirm who is enrolled in one advanced course.",
  ],
  palace: [
    'A senator cancelled three meetings and was seen leaving by a side gate.',
    'A clerk is selling copies of private correspondence.',
    'The court is divided over a proposal that has not been made public.',
    'An envoy waited three days for an audience and left without one.',
    'A guard captain was reassigned without notice and his deputy will not say why.',
    'Someone replaces the candles in a private hall every night, and nobody knows who orders it.',
    'A minor official was seen burning papers in a courtyard brazier at dawn.',
    'A vote that was expected this week has quietly been moved.',
    "A senator's carriage was followed across the city by two others.",
    'A servant overheard a heated argument about the price of a signature.',
  ],
  default: [
    'The city is quiet, which usually means someone is planning something.',
    'A courier crossed the city twice in one afternoon.',
    'Nobody was willing to say anything useful today.',
    'A message was passed hand to hand across half the city and nobody opened it.',
    'A bell rang at the wrong hour in the old quarter, and then nobody mentioned it.',
    'Someone has been chalking a small sign on doors along the main road.',
    'The watch doubled its patrols near the river and gave no reason.',
    'A stranger asked three different people the way to the same address.',
    'Three people left the city in a hurry this morning, each by a different gate.',
    'A rumour started in the east end and reached the Palace in a day.',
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

/** Rumours for each faction target (10 each, keyed by faction key; see core.FACTIONS). `FACTION_RUMOURS` above is the fallback. */
export const FACTION_RUMOURS_BY: Record<string, string[]> = {
  viking: [
    'A longship was seen riding low in the water, as if heavily loaded, before dawn.',
    '{Faction} held a moot and sent everyone away who was not sworn.',
    '{leader} has been giving out arm rings to men who were not warriors a month ago.',
    'A skald is travelling the city, and each song seems to name someone different.',
    'Word is {men} men of {faction} now answer to {leader} alone.',
    'A mead hall in the north quarter was emptied and its doors barred for three nights.',
    'Raiders returned with more than they will say, and with fewer men than they left with.',
    '{Faction} say they command {power} Power and the sagas will remember it.',
    'A rune-stone was raised overnight at a crossroads, and nobody admits to carving it.',
    "A young {faction} warrior has been asking questions about your household's weapons.",
  ],
  kymanto: [
    'A Syndicate collector visited three of your neighbours and did not raise his voice once.',
    'Word is {leader} has {men} men on the payroll and a ledger no one else may read.',
    '{Faction} are buying debts quietly, from anyone who will sell.',
    'A courier of {faction} pays in new coin and asks that nobody remembers his face.',
    'Someone has been lending money in the Market at rates that are far too kind.',
    'A shipment passed through the Docks with {faction} markings on the crates and none on the papers.',
    "One of {leader}'s accountants has not been seen since the end of the month.",
    'A rival crew was warned off a street, and the street has been very quiet since.',
    '{Faction} are said to command {power} Power, and rarely have to show it.',
    'A back room in the east end is where the Syndicate settles things that should not be settled in public.',
  ],
  cyker: [
    'A steward of {faction} has been buying grain well above the market price.',
    '{leader} is said to have {men} retainers drilling quietly at the estate.',
    'A marriage contract involving {faction} was drafted and then hurriedly withdrawn.',
    'Tenants of {faction} say the rents have gone up twice since the harvest.',
    'A cousin of {leader} has been seen at the Academy, asking about old land records.',
    '{Faction} are said to command {power} Power, and their banners have been dusted off.',
    'A cart of expensive furniture left the estate at night and did not return.',
    '{leader} has stopped receiving guests, and the house servants are not allowed to talk.',
    'A rival household is spreading a story about a debt {faction} would rather forget.',
    'An old retainer of {faction} was dismissed and is now drinking in the lower district.',
  ],
  bel: [
    'A courier in {faction} colours went through the north gate twice in a single afternoon.',
    '{leader} has been entertaining envoys late into the night and sending them off by back doors.',
    '{Faction} are said to have {men} men in service, many of them recently hired.',
    'An heir of {faction} lost a large sum at a gaming table and a friend quietly paid it.',
    'A bundle of letters belonging to {faction} is said to be on sale, for the right price.',
    '{Faction} refused an invitation to the Palace, and the refusal is being talked about.',
    'A tutor in the household of {faction} has been asking the servants unusual questions.',
    '{Faction} are said to command {power} Power and mean to prove it by the end of the season.',
    'Someone repainted the crest over the main gate in the dead of night.',
    'A steward of {faction} is selling wine from a cellar the household swears is empty.',
  ],
  ter: [
    'A caravan of {faction} was held at the customs house for three days without explanation.',
    '{leader} has summoned the household guard for an inspection nobody expected.',
    '{Faction} are rumoured to have {men} men under arms and to want more.',
    'A daughter of {faction} was seen leaving the city in a plain coach, without escort.',
    'The estate of {faction} has stopped buying from its usual suppliers.',
    'A clerk of {faction} was caught carrying papers that were not his to carry.',
    '{Faction} say they command {power} Power, and that is an old boast.',
    'A feud over a boundary stone is being quietly settled with money.',
    '{leader} is said to be unwell, though the house insists he is only busy.',
    'A feast was planned by {faction}, cancelled, then planned again with a very different guest list.',
  ],
  preacher: [
    'A preacher of {faction} drew a crowd of hundreds and then asked them to give up their names.',
    'The tithes collected by {faction} this season are said to be larger than ever, and no one knows where they go.',
    '{leader} has been seen with men who do not look like pilgrims.',
    '{Faction} are rumoured to have {men} followers ready to march on a word.',
    'A penitent confessed something in the Hall that was written down and carried off.',
    'A sermon about debts and the powerful emptied two taverns of their regulars.',
    '{Faction} are said to command {power} Power, mostly in the form of the faithful.',
    'A preacher was turned away from the Palace and promptly preached outside its gates.',
    'A relic of {faction} was shown to the crowd and then not shown again.',
    'Someone is paying the poor to attend services and sit near the front.',
  ],
  bandit: [
    'A merchant says the toll on the north road has gone up and is now collected by men who smile.',
    '{leader} has {men} men in the hills and would like more of them in the city.',
    'A hideout was abandoned in a hurry, and the fire was still warm.',
    'A wagon of wine arrived at the Market with a very small crew and a very good story.',
    '{Faction} have been seen buying quality blades from three different smiths.',
    'A guide who sold maps of the forest paths has stopped taking customers.',
    '{Faction} are said to command {power} Power and none of it on paper.',
    'A courier in the lower district is paid to watch the gates and say nothing about it.',
    'Someone has been leaving small coins at crossroads, and those who pick them up are not seen again.',
    "One of {leader}'s lieutenants has taken a very respectable job in the city.",
  ],
  ikaanos: [
    'A magistrate postponed three hearings and was seen at the Palace after dark.',
    '{leader} is said to have {men} watchmen on duty and is asking for more.',
    '{Faction} issued a decree that nobody can explain, and nobody has dared to ignore.',
    'A tax inspector asked pointed questions about a merchant who is not due to pay.',
    'A secretary of {faction} sold a copy of a council minute to a stranger.',
    '{Faction} are said to command {power} Power, and the council is divided on how to use it.',
    'The watch were told to ignore a certain warehouse for a night.',
    'An old senator has stopped attending the chamber and is receiving a great many visitors.',
    'A proposed census has been called a registration of enemies by those who stand to lose by it.',
    'A notary in the east end drafted a new set of documents for {faction} and wants them forgotten.',
  ],
  rebel: [
    'Leaflets calling for a strike appeared overnight on every door in the lower district.',
    '{leader} is said to have {men} sympathisers willing to take up arms.',
    'A safehouse was moved overnight, and the neighbours were paid to forget.',
    '{Faction} sent a message through three couriers, each carrying only a piece of it.',
    'A guard at the north gate has been seen wearing a small white ribbon.',
    '{Faction} are said to command {power} Power, mostly among those who have nothing to lose.',
    "A shipment of crates marked 'agricultural tools' was heavier than it should have been.",
    'A speaker was arrested at the Market and released by morning, with an apology.',
    'Someone is spreading the word that the next tax day will not go quietly.',
    'A teacher in the lower district has been reading banned pamphlets aloud to his students.',
  ],
  elder: [
    'An envoy of {faction} arrived with a modest escort and an immodest list of demands.',
    '{leader} is said to be assembling {men} men along the border roads.',
    '{Faction} are paying merchants in advance for goods that will not be delivered for a year.',
    'A royal courier was seen leaving the city before dawn with a sealed case.',
    '{Faction} say they command {power} Power and that their banners remember old grievances.',
    'A noble of {faction} was seen speaking privately with a senator, and both denied it.',
    'A ship flying the colours of {faction} has been in port for a week with all its hatches closed.',
    '{leader} has asked for the old trade agreements to be reread aloud before witnesses.',
    'A prince of {faction} is said to be travelling in disguise.',
    'A minor treaty was signed in secret, and everyone claims not to have been there.',
  ],
  moon: [
    'A procession of {faction} walked the old quarter at midnight and no one will say what they carried.',
    '{leader} has called a convocation and sent invitations by moonlit courier.',
    '{Faction} are rumoured to have {men} faithful sworn to an oath of silence.',
    'A pilgrim from the hills says the shrines are being visited by people who do not pray.',
    'A priest of {faction} predicted something for the next new moon and the Market has been very quiet since.',
    '{Faction} say they command {power} Power, whispered and not written.',
    'A silver token marked with a crescent is being passed to those who will be asked for a favour.',
    'A shrine was closed to the public for three nights and the priests said it was being cleaned.',
    'An acolyte left {faction} in the night and is hiding in the lower district.',
    'Candlelight at a house on the hill was seen burning from dusk until dawn, three nights in a row.',
  ],
  christian: [
    'A priest of {faction} has been visiting the sick, and the sick have been naming their heirs.',
    '{leader} is said to have {men} men ready to defend the faith and some ready to expand it.',
    '{Faction} are rumoured to have received a large donation from someone who asked to remain unnamed.',
    'A confessional was said to have been listened to by someone who was not a priest.',
    'A relic was shown at a feast day and then not seen again.',
    '{Faction} say they command {power} Power, though they would call it grace.',
    'A bishop of {faction} wrote three letters to the Palace in one week.',
    'A pilgrim from {faction} was turned back at the north gate and has been asking in the Market why.',
    'A parish priest was reassigned in the middle of the night and the congregation was not told.',
    'A charity hall of {faction} has been feeding more people than its stores should allow.',
  ],
  mob: [
    'A man who owed House Carozza a small sum was found at the Docks, still alive and very polite.',
    "{leader} has {men} men at the family's beck and call and a dozen more who do not wear its colours.",
    'A shopkeeper in the east end now pays two protections and says he is happy with both.',
    '{Faction} threw a feast, and every guest left a gift at the door.',
    'A courier in black has been seen at three different taverns in one night.',
    '{Faction} are said to command {power} Power, and that is a quiet figure.',
    'A rival crew had its warehouse emptied overnight and has not complained.',
    'A magistrate was invited to dinner by {faction} and has been very cautious since.',
    'Someone from the family has been asking about your tavern and your accounts.',
    "One of {leader}'s sons has been seen walking alone at night, which is not like him.",
  ],
  muslim: [
    'A caravan of {faction} arrived with fewer camels and more guards than it left with.',
    '{leader} is said to have {men} riders along the trade roads.',
    'An envoy of {faction} dined with three different merchants on the same night.',
    'A scholar of {faction} has been asking for a very particular, very old book.',
    '{Faction} are paying handsomely for fine steel and are not asking where it comes from.',
    '{Faction} say they command {power} Power, though they have always preferred trade to war.',
    'A merchant prince is said to have bought a dozen houses in the Market through a single agent.',
    'A courier from {faction} was held at the gate and released after a visit from someone important.',
    'A caravan master spoke of a new route over the mountains that nobody else has found.',
    'A diplomatic gift sent by {faction} was returned unopened, and the incident has not been mentioned since.',
  ],
  red: [
    "The Redhaven guild council met behind closed doors and sent for the baker's boy afterwards.",
    '{leader} has {men} locals ready to turn out the moment the bell is rung.',
    'A shop in the Redhaven District was boarded up overnight and its owner is said to be on a long holiday.',
    '{Faction} are collecting something and no one will tell the street what.',
    'A lamp-lighter says someone is watching the road into Redhaven from the rooftop opposite his post.',
    '{Faction} say they command {power} Power, mostly in loyalties and old favours.',
    'Neighbours say a household in Redhaven has more visitors than it has beds.',
    'An old family in the district sold its house to a buyer nobody has met.',
    'A watchman in Redhaven was seen taking coin from two different men on the same corner.',
    'A public meeting in Redhaven was moved at the last minute to a place with no windows.',
  ],
};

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
