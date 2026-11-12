// Groups passages into folders by area. Dry run by default (prints the plan); `--apply` moves the files.
//   npx tsx tools/group-passages.ts            # show plan
//   npx tsx tools/group-passages.ts --apply    # move files + fix imports
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const dir = path.join(root, 'src/story/passages');
const graph = JSON.parse(fs.readFileSync(path.join(root, 'docs/analysis/graph.json'), 'utf8')) as {
  nodes: { name: string; tags: string[]; size: number }[];
  edges: { from: string; to: string; kind: string }[];
};

// ---- seed rules (first match wins). Area name -> regex on the passage name.
// Hand-picked placements that the rules/graph get wrong.
const OVERRIDES: Record<string, string> = {
  Black: 'npcs', EveRes: 'npcs', Religion: 'locations', ThreeEngine: 'scenes', ThreeCh: 'scenes', GirlAboutSex: 'scenes', NewLoad: 'slaves',
  HisSoc: 'core', History: 'core', alt4: 'core', ExOpt: 'core', GenOp: 'core', NWCheck: 'core', FMEngine: 'core', GenCou: 'core', CouTexts: 'core',
  Drugs: 'inventory', CAuto: 'economy', Factions: 'factions',
};
const RULES: [string, RegExp][] = [
  ['factions', /^(Fac\w*|Faction\w*|FACTIONS|CityEn|PalaceEn)$/],
  ['inventory', /^(InvEngine2?|InvCo|SlaveInventory|Wearables|NewCloth|ClothCheck|ClothReset|MCClothes|Drugs)$/],
  ['npcs', /^(Juno|Lovisa|Rebecca|Piper|Amelia|Michelle|Nicole|Rachel|Sofia|Averil|Aria|Mai-Lynn|Emily|Caitlin|Eliana|Dakota|Haruki|Shun|Toshi|Kasey|Kelly|Kira|Loren|Mos|Myr|Raikan|Raven|Sera|Tori|Palin|Ayden|Aiko|Aisha|Ansel|Armand|Adrienne|Dexter|Doyle|Einar|Ellen|Enya|Eve|Evelyn|Felix|Fenrik|Gabriel|Iona|Laika|Loden|Lui|Clea|Rhea|Skye|Stacey|Valk|Peasant|Carozza|Bud|Abbey|Borsow|Talk_\w+)$/],
  ['locations', /^(Market|Whitehaven|Academy|Walton|Hamilton|West|Kymanto|Docks|Roos|Red|Reds|Marston|Stokke|Heights|Palace|Rpalace|Court|Court2|Church|ChurchTexts|Ikaanos|Orient|OrientTexts|Imperial|Virax|ViraxTexts|Golden|GoldenTexts|Velvet|VelvetTexts|Crows|Moes|MoeText|Nikas|NikaText|KymText|Furrys|TownHall|WarHall|Aig|Dockgrave|Oden|Ale|AleTexts|Aes|Oasis|MyTav|Gym|Transit|Space|Captives|Abbey|Orphan|Barrow|HisSoc|History|AcaTexts|Hunt|Watery|ThePlant|PlantText|Tavern|TavEff|PostEff)$/],
  ['slaves', /^(Slave(?!Hall|Market|Miss|Pics)\w*|SMenu2|Followers|LoadFollow|InjectFollow|IncludeSlave|ClearSlot|YardSlot|HouseSlot|FoSlots|NPC\w*|AvToNew|AvTraitsNew|AddNpc|Trait\w*|TitleTraits|Wearables|SlHolder2|SlaveValues\d?|Girl\w*|Boy|Captive\w*|Serf\w*|BabySlot|Groups|GrHolder|GrIni|Programs2|Addict|AcaSl\w*|AcaDo2|AcaSlots|Educator|EduSet|EduMaster\w*|Exam2|Lecture|NewTrain\w*|Actives|Che|Mcm|CheckAm|CheckIn|CheckOut|CheckFo|CapCheck|MelCheck|GenCheck|NicPol|OccultSkill|NewSkills|Social)$/],
  ['core', /^(Start|StoryInit|PassageReady|PassageDone|Intro|First|VeryFirst|AbsoFirst|Credits|Settings1?|Diff1?|Difftexts|Options\w*|Autosave2|Checker|FirstChecker|ResetAllValues|SmallReset|Time|Weather\w*|HealthSystem|StamSystem|HealthCalc|Mods|Debug2|Patcher|XXX|CSS MALL|QUESTS|ENGINES|WORLD|FACTIONS|Progress|ComSounds|NewSounds|Gset|LineMod\w*|PicCheck|CallPic|EnemyPic|SlavePics|SpankPics|BoostParam)$/],
  ['creation', /^(Creation\d|CreChoise1?|Phys1?|SexGood1?|AgeCho\w*|Review|StatsFrom\w+|Ntrait|ntraitlook|Attri|Social|Bio|Chini|skillres|TutHome|TutText|Tutor\w*|Chargain|MCTraits|MCClothes|MCPower)$/],
  ['combat', /^(Combat\w*|Enemy\d|EnemyInfo|EnemyPreBox|Loot\w*|Wp\dLoot|SpeLoot|AdLoot|Arena\w*|Merc\d|PostCombat|RandomHit|NewCombatSimulator|AutoTarget|Fail|Success|DiceRolls|SlaveSlot\d|PlayerSlot|MobEn|Armor\w*|NewWeapon|WpSlots|WpSel|DispWp|PirateEn|GenComb|Rifle|UnsetCom|FoPic|FoInfo|MainThreatEngine|Fury)$/],
  ['scenes', /^(Sextime|Fuckcount|Oral\w+|Anal\w+|Pussy\w+|Cum\w*|Finish\w+|Changeposition|Deepthroat|DeepThroat|DeepPlead|Bond\w+|BDSMpara|Virgin\w+|Seduc\w+|SedPos|SedRules|CommandSed|Makeout\w*|Washcock\w*|Whip\w*|Spank\w*|Swallow\w*|OraWhi|Great\w+Engine|Gen(Sex|Virgin)Desc|FinishDescs|IniDescs|PutinTexts|GirlAboutSex|Pout\w*|Tied\w*|VirginTied|PerText|SofaFinger|Furry\w*|Libido|FearEngine|Devious|DeviText|SexScene|SexDesc|CancelEngine|Pickup\w*|CumCat|Juices|JuiceText|WashcockThreat|ChgDirect|Suggest|CredEngine)$/],
  ['interaction', /^(Interact\w*|Talk\w*|Persuade\w*|Currentfeeling\w*|Ask\w*|Encour\w*|Explain\w*|Gift\w*|ReturnTexts|HorseRiding|HorseText|ClothCheck|ClothReset|CallCraft|SlaveSay|SerfSay|NewSay|CrewSay|TellCrew|GirlDoEngine|SerfDoEngine|CrawlDoEngine|ChDoEngine|GenDoEngine|PartySay)$/],
  ['quests', /^(Quest\w*|Dengi\w*|Mission\w*|Clues|ClueRead|Terminal\w*|KeyPad\w*|KeyTest|KeyComb|Procoms|SGPD|Kansas|Lost|MailTexts|Notes|Journal)$/],
  ['exploration', /^(M?\d?Scav\w*|Scaving|M\dScaving\w*|MScaving\w*|Hunt\w*|Barrow|Pond|Darkmere|Travel\w*|Maps|Swamp\w*|NRiver|Corazon|ScavOut|Arvannis|Fish\w*|Crystal|Watery|Camp\w*|Crows|Dockgrave|MS|MSz|MSmap)$/],
  ['home', /^(Home\w*|Bathroom|House\w*|Rooms|RoomGo2?|Nursery2?|BabySlot|Sleep|Library|Lib\w+|Crafting\w*|Craft\w*|Stations|Grid|Yard\w+|Master(Sleep|Midnight|Change)|Conclude|Todays|TodayAmmo|Overview2|Party\w*|Mid|MidRes|EndRes|EndExe|Dinner\w*|Joke\w*|Chill\w*)$/],
  ['economy', /^(Sell\w*|NewSell|AuSell|GenSell|GenBuy|Bidders|Jobs?\w*|Job\w*|Economy2|EcoList|Business\w*|SalScript|Vend\w*|Doctors|Prost\w*|Service\w*|Orphan|Stable\w*|Fac(Ef|Main|En|Over)|Res(Man|Null)|\w*Yield\w*|FoodEf|Procoms|SlaveMarket|SlaveHall|SlaveMiss|NewBusy|GenBusy|BusyEngine|SweatYield2?|HackEngine|TypeBr)$/],
  ['events', /^(Event\w*|Random\w*|Events66|Ran\w+|NewRan\w*|Roam\w*|UnsetRan|MobEn|Race|Demand|TakenSl)$/],
];

const names = graph.nodes.map((n) => n.name).filter((n) => !graph.nodes.find((x) => x.name === n)!.tags.includes('widget'));
const nameSet = new Set(names);
const area = new Map<string, string>();
for (const n of names) for (const [a, re] of RULES) if (re.test(n)) { area.set(n, a); break; }
for (const [n, a] of Object.entries(OVERRIDES)) if (nameSet.has(n)) area.set(n, a);

// ---- propagate: an unlabeled passage joins the area its neighbours (links / includes in either direction) belong to most.
// Very widely-used helper passages are ignored as evidence so one hub does not drag everything into its area.
const deg = new Map<string, number>();
graph.edges.forEach((e) => { deg.set(e.to, (deg.get(e.to) ?? 0) + 1); deg.set(e.from, (deg.get(e.from) ?? 0) + 1); });
const nbr = new Map<string, Map<string, number>>();
const add = (a: string, b: string, w: number) => { if (!nbr.has(a)) nbr.set(a, new Map()); nbr.get(a)!.set(b, (nbr.get(a)!.get(b) ?? 0) + w); };
for (const e of graph.edges) {
  if (!nameSet.has(e.from) || !nameSet.has(e.to) || e.from === e.to) continue;
  const w = e.kind === 'include' ? 1.5 : 1;
  add(e.from, e.to, w / Math.sqrt(deg.get(e.to) ?? 1));   // outgoing: what do I use
  add(e.to, e.from, w / Math.sqrt(deg.get(e.from) ?? 1)); // incoming: who uses me
}
for (let round = 0; round < 8; round++) {
  let changed = 0;
  const next = new Map(area);
  for (const n of names) {
    if (area.has(n)) continue;
    const score = new Map<string, number>();
    for (const [m, w] of nbr.get(n) ?? []) { const a = area.get(m); if (a) score.set(a, (score.get(a) ?? 0) + w); }
    const best = [...score.entries()].sort((a, b) => b[1] - a[1])[0];
    if (best && best[1] >= 0.15) { next.set(n, best[0]); changed++; }
  }
  next.forEach((v, k) => area.set(k, v));
  if (!changed) break;
}
for (const n of names) if (!area.has(n)) area.set(n, 'misc');

// ---- report
const byArea = new Map<string, string[]>();
names.forEach((n) => byArea.set(area.get(n)!, [...(byArea.get(area.get(n)!) ?? []), n]));
if (!process.argv.includes('--apply')) {
  for (const [a, list] of [...byArea].sort((x, y) => y[1].length - x[1].length)) console.log(`\n## ${a} (${list.length})\n${list.sort().join(' ')}`);
  process.exit(0);
}
fs.writeFileSync(path.join(root, 'docs/analysis/passage-areas.json'), JSON.stringify(Object.fromEntries(names.map((n) => [n, area.get(n)])), null, 1));

// ---- move files (found by the `meta.name` inside them) and fix relative imports
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.ts'));
let moved = 0;
for (const f of files) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  const name = /export const meta = \{ name: ('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/.exec(src)?.[1];
  if (!name) throw new Error(`no meta.name in ${f}`);
  const real = name.slice(1, -1).replace(/\\'/g, "'");
  const a = area.get(real);
  if (!a) throw new Error(`no area for passage "${real}" (${f})`);
  fs.mkdirSync(path.join(dir, a), { recursive: true });
  fs.writeFileSync(path.join(dir, a, f), src.replace(/from '\.\.\/(api|widgets)'/g, "from '../../$1'"));
  fs.rmSync(path.join(dir, f));
  moved++;
}
console.log(`moved ${moved} passage files into ${byArea.size} folders`);
