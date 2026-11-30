// Migrated from Twine passage "AvTraitsNew" (tags: nobr).
import { s, setup, t, text } from '../../api';

export const meta = { name: 'AvTraitsNew', tags: ['nobr'] };

export default function p_AvTraitsNew() {
  if (t.npc.raanaVeraKestrel === true && t.npc.raanaEvilBitch === true) {
    text(' ');
    t.traitList.push({ name: 'Evil Bitch', tutorial: 16108 });
    text(' ');
  }
  if (setup.raanaLaraPendingV1699(t.npc)) {
    t.traitList.push({ name: '?', raanaLaraUnknownV1699: true });
  } else if (setup.raanaLaraMercV1699(t.npc)) {
    t.traitList.push({ name: 'Way of the Blade', tutorial: 16106 });
  }
  if (t.npc.traitaddict >= 1 && t.npc.traitaddictstr >= 1) {
    t.traitList.push({ name: 'Addiction', tutorial: 377 });
  }
  if (t.traitadvoc >= 1 && t.sex === 0) {
    t.traitList.push({ name: 'Advocate', tutorial: 60 });
  }
  if (t.traitammo >= 1) {
    t.traitList.push({ name: 'Ammo pack', tutorial: 98 });
  }
  if (t.npc.traitanal >= 51) {
    t.traitList.push({ name: 'Anal fixation', tutorial: 380 });
  }
  if (t.npc.traitartisan >= 51) {
    t.traitList.push({ name: 'Artisan', tutorial: 371 });
  }
  if (t.traitatt >= 5) {
    t.traitList.push({ name: 'Att. whore', tutorial: 100 });
  }
  if (t.traitber >= 1) {
    t.traitList.push({ name: 'Berserker', tutorial: 255 });
  }
  if (t.traitaggro <= 24) {
    t.traitList.push({ name: 'Pacifist', tutorial: 76 });
  }
  if (t.traitaggro >= 75) {
    t.traitList.push({ name: 'Bloodthirsty', tutorial: 61 });
  }
  if (t.npc.traitbrat >= 51) {
    t.traitList.push({ name: 'Bratty', tutorial: 337 });
  }
  if (t.traitbrawler >= 51) {
    t.traitList.push({ name: 'Brawler', tutorial: 62 });
  }
  if (t.npc.traitbroken >= 1) {
    t.traitList.push({ name: 'Broken', tutorial: 62 });
  }
  if (t.npc.traitcompany !== undefined && t.npc.traitcompany !== 0) {
    t.traitList.push({ name: '_npc.aback5', tutorial: 370 });
  }
  if (t.traitcrack >= 1) {
    t.traitList.push({ name: 'Crackshot', tutorial: 99 });
  }
  if (t.traitdaddy >= 1 && t.sex === 0) {
    t.traitList.push({ name: 'Daddy issues', tutorial: 63 });
  }
  if (t.traitdead >= 1) {
    t.traitList.push({ name: 'Deadly Enemy', tutorial: 258 });
  }
  if (t.traitdelicate >= 50 && t.sex === 0 && s.age >= 18) {
    t.traitList.push({ name: 'Delicate', tutorial: 64 });
  }
  if (t.girlid === 12 && t.traitsad >= 75) {
    t.traitList.push({ name: 'Depressed', tutorial: 95 });
  }
  if (t.traitemo >= 50) {
    t.traitList.push({ name: 'Detached', tutorial: 260 });
  }
  if (t.traitsub >= 51 && t.sex === 1) {
    t.traitList.push({ name: 'Docile', tutorial: 284 });
  }
  if (t.traitdom >= 51) {
    t.traitList.push({ name: 'Dominant', tutorial: 65 });
  }
  if (t.npc.traitold >= 1) {
    t.traitList.push({ name: 'Earth lineage', tutorial: 348 });
  }
  if (t.traitshame <= 24 && s.age >= 18) {
    t.traitList.push({ name: 'Exhibitionist', tutorial: 80 });
  }
  if (t.traitextro <= 24) {
    t.traitList.push({ name: 'Shy', tutorial: 81 });
  }
  if (t.traitextro >= 75) {
    t.traitList.push({ name: 'Extroverted', tutorial: 66 });
  }
  if (t.traitfem >= 1 && t.sex === 0) {
    t.traitList.push({ name: 'Feminist', tutorial: 67 });
  }
  if (t.traittough <= 24) {
    t.traitList.push({ name: 'Fragile', tutorial: 68 });
  }
  if (t.traitfrigid >= 50 && s.age >= 18) {
    t.traitList.push({ name: 'Frigid', tutorial: 69 });
  }
  if (t.girlid === 12) {
    t.traitList.push({ name: 'Green thumb', tutorial: 96 });
  }
  if (t.npc.sex === 1 && t.npc.traitrel === 9) {
    t.traitList.push({ name: 'Haiboku', tutorial: 105 });
  }
  if (t.npc.hate >= 2) {
    t.traitList.push({ name: 'Hate!', tutorial: 343 });
  }
  if (t.npc.traitin >= 1) {
    t.traitList.push({ name: 'Inbred', tutorial: 373 });
  }
  if (t.npc.traitiron >= 1 && t.npc.sex === 1) {
    t.traitList.push({ name: 'Iron Knight', tutorial: 360 });
  }
  if (t.npc.traitiron >= 1 && t.npc.sex === 0) {
    t.traitList.push({ name: 'Iron squire', tutorial: 360 });
  }
  if (t.traitjaded >= 50) {
    t.traitList.push({ name: 'Jaded', tutorial: 70 });
  }
  if (t.traitjag >= 50) {
    t.traitList.push({ name: 'Jaeger', tutorial: 102 });
  }
  if (t.npc.traitjester >= 51) {
    t.traitList.push({ name: 'Jester', tutorial: 341 });
  }
  if (t.girlid === 39) {
    t.traitList.push({ name: 'Liberated', tutorial: 252 });
  }
  if (t.npc.traitloyal >= 51) {
    t.traitList.push({ name: 'Loyalty', tutorial: 294 });
  }
  if (t.girlid === 352) {
    t.traitList.push({ name: 'Manager', tutorial: 108 });
  }
  if (t.npc.traitman >= 30) {
    t.traitList.push({ name: 'manhunter', tutorial: 387 });
  }
  if (t.traitmat >= 51) {
    t.traitList.push({ name: 'Materialistic', tutorial: 72 });
  }
  if (t.npc.traitmayor >= 50) {
    t.traitList.push({ name: 'mayor', tutorial: 354 });
  }
  if (t.machine === true) {
    t.traitList.push({ name: 'Mechanized unit', tutorial: 342 });
  }
  if (t.traitmental >= 50) {
    t.traitList.push({ name: 'Mentally challenged', tutorial: 101 });
  }
  if (t.npc.traitbreed >= 1) {
    t.traitList.push({ name: "Mother's call", tutorial: 352 });
  }
  if (t.traitacti >= 1) {
    t.traitList.push({ name: 'Nature-lover', tutorial: 282 });
  }
  if (t.traitnerd >= 75) {
    t.traitList.push({ name: 'Nerd', tutorial: 73 });
  }
  if (t.traitnobi >= 50 && t.traitnobi <= 99) {
    t.traitList.push({ name: 'Lower Nobility', tutorial: 256 });
  }
  if (t.traitnobi === 100) {
    t.traitList.push({ name: 'High Nobility', tutorial: 256 });
  }
  if (t.traitnymfo >= 51 && s.age >= 18) {
    t.traitList.push({ name: 'Nymphomaniac', tutorial: 74 });
  }
  if (t.traitoralfix >= 51 && t.sex === 0 && s.age >= 18) {
    t.traitList.push({ name: 'Oral fixation', tutorial: 75 });
  }
  if (t.npc.girlid === 27) {
    t.traitList.push({ name: 'Overcharge', tutorial: 104 });
  }
  if (t.npc.traitpain >= 75) {
    t.traitList.push({ name: 'Painbound', tutorial: 378 });
  }
  if (t.traitperf <= 24) {
    t.traitList.push({ name: 'Sloppy', tutorial: 336 });
  }
  if (t.traitperf >= 90) {
    t.traitList.push({ name: 'Perfectionist', tutorial: 77 });
  }
  if (t.traitperv >= 51 && s.age >= 18) {
    t.traitList.push({ name: 'Perverted', tutorial: 78 });
  }
  if (t.traitpure <= 24) {
    t.traitList.push({ name: 'Malevolent', tutorial: 71 });
  }
  if (t.traitpure >= 75) {
    t.traitList.push({ name: 'Pure', tutorial: 79 });
  }
  if (t.girlid === 353) {
    t.traitList.push({ name: 'Quelled', tutorial: 107 });
  }
  if (t.npc.traitrela >= 1) {
    t.traitList.push({ name: 'Relationship', tutorial: 285 });
  }
  if (t.traitscav >= 51) {
    t.traitList.push({ name: 'Scavenger', tutorial: 97 });
  }
  if (t.npc.traitsecret >= 1 && s.quest_interro <= 6) {
    t.traitList.push({ name: 'Secretive', tutorial: 288 });
  }
  if (t.npc.traitsky >= 1) {
    t.traitList.push({ name: 'SGPD Officer', tutorial: 345 });
  }
  if (t.traitstealth >= 90) {
    t.traitList.push({ name: 'Shadowborn', tutorial: 103 });
  }
  if (t.traitshame >= 75 && t.sex === 0 && s.age >= 18) {
    t.traitList.push({ name: 'Shamefast', tutorial: 80 });
  }
  if (t.traitsib >= 90) {
    t.traitList.push({ name: 'Sibling', tutorial: 281 });
  }
  if (t.npc.traitrhea >= 1) {
    t.traitList.push({ name: 'Sinbearer', tutorial: 366 });
  }
  if (t.npc.traitkali >= 100) {
    t.traitList.push({ name: "Siren's touch", tutorial: 379 });
  }
  if (t.traitsize >= 1 && t.sex === 0 && s.age >= 18) {
    t.traitList.push({ name: 'Size queen', tutorial: 82 });
  }
  if (t.girlid === 40) {
    t.traitList.push({ name: 'Space pilot', tutorial: 250 });
  }
  if (s.quest_space >= 5 && (t.npc.girlid === 46 || t.npc.girlid === 25)) {
    t.traitList.push({ name: 'Spartan', tutorial: 322 });
  }
  if (t.npc.traitgstar >= 51 && (t.npc.singing >= 80 || t.npc.per >= 80)) {
    t.traitList.push({ name: 'Stage prodigy', tutorial: 383 });
  }
  if (t.traitstarlet >= 51 && t.sex === 0) {
    t.traitList.push({ name: 'Starlet', tutorial: 84 });
  }
  if (t.traitstate >= 50) {
    t.traitList.push({ name: 'Statesman', tutorial: 257 });
  }
  if (t.girlid === 201) {
    t.traitList.push({ name: 'Stormchild', tutorial: 94 });
  }
  if (t.traitsub >= 50 && t.sex === 0 && s.age >= 18) {
    t.traitList.push({ name: 'Submissive', tutorial: 83 });
  }
  if (t.npc.traitsu >= 75) {
    t.traitList.push({ name: 'Superficial', tutorial: 321 });
  }
  if (t.npc.traitstima >= 100) {
    t.traitList.push({ name: 'stim allergy', tutorial: 386 });
  }
  if (t.npc.traitsmr >= 1) {
    t.traitList.push({ name: 'The swallow', tutorial: 351 });
  }
  if (t.traitsweet >= 75) {
    t.traitList.push({ name: 'Sweet Tooth', tutorial: 86 });
  }
  if (t.npc.traitswg >= 1) {
    t.traitList.push({ name: 'SWG Scientist', tutorial: 389 });
  }
  if (t.traittech >= 51) {
    t.traitList.push({ name: 'Techie', tutorial: 87 });
  }
  if (t.npc.traittrad >= 75) {
    t.traitList.push({ name: 'Traditionalist', tutorial: 316 });
  }
  if (t.traitun >= 75) {
    t.traitList.push({ name: 'Unbreakable', tutorial: 253 });
  }
  if (t.traitvanilla >= 1 && s.age >= 18) {
    t.traitList.push({ name: 'Vanilla', tutorial: 89 });
  }
  if (t.npc.traitvestal >= 1) {
    t.traitList.push({ name: 'Vestal complex', tutorial: 286 });
  }
  if (t.traitwarrior >= 50) {
    t.traitList.push({ name: 'Warrior', tutorial: 90 });
  }
  if (t.girlid === 11 && s.ariawarrior >= 1) {
    t.traitList.push({ name: 'Warrior of Ikaanos', tutorial: 261 });
  }
  if (t.npc.traitweapon === 1) {
    t.traitList.push({ name: 'Pistoleer', tutorial: 318 });
  }
  if (t.npc.traitweapon === 2) {
    t.traitList.push({ name: 'Rifleman', tutorial: 318 });
  }
  if (t.npc.traitweapon === 3) {
    t.traitList.push({ name: 'Tech gunner', tutorial: 318 });
  }
  if (t.npc.traitweapon === 4) {
    t.traitList.push({ name: 'Machine gunner', tutorial: 318 });
  }
  if (t.npc.traitweapon === 6) {
    t.traitList.push({ name: 'Swordsman', tutorial: 318 });
  }
  if (t.npc.traitweapon === 8) {
    t.traitList.push({ name: 'zweihander', tutorial: 318 });
  }
  if (t.npc.raanaNitojutsu >= 1) {
    t.traitList.push({ name: 'Nitōjutsu', tutorial: 992 });
  }
  if (t.npc.raanaTeenSurvivor === true) {
    t.traitList.push({ name: 'Teenager Survivor', tutorial: 993 });
  }
  if (t.npc.raanaChildMeleeSpec === 6 && t.npc.traitweapon !== 6) {
    t.traitList.push({ name: 'Swordsman', tutorial: 990 });
  }
  if (t.npc.raanaChildMeleeSpec === 8 && t.npc.traitweapon !== 8) {
    t.traitList.push({ name: 'zweihander', tutorial: 990 });
  }
  if (t.npc.raanaChildRangedSpec === 1 && t.npc.traitweapon !== 1) {
    t.traitList.push({ name: 'Pistoleer', tutorial: 991 });
  }
  if (t.npc.raanaChildRangedSpec === 2 && t.npc.traitweapon !== 2) {
    t.traitList.push({ name: 'Rifleman', tutorial: 991 });
  }
  if (t.npc.raanaChildRangedSpec === 3 && t.npc.traitweapon !== 3) {
    t.traitList.push({ name: 'Tech gunner', tutorial: 991 });
  }
  if (t.npc.raanaChildRangedSpec === 4 && t.npc.traitweapon !== 4) {
    t.traitList.push({ name: 'Machine gunner', tutorial: 991 });
  }
  if (t.traitwild >= 51) {
    t.traitList.push({ name: 'Wild-born', tutorial: 91 });
  }
  if (t.traitwork >= 75) {
    t.traitList.push({ name: 'Workaholic', tutorial: 92 });
  }
}
