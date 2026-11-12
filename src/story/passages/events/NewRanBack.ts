// Migrated from Twine passage "NewRanBack" (tags: nobr).
import { either, include, random, s, t, text } from '../../api';

export const meta = { name: 'NewRanBack', tags: ['nobr'] };

export default function p_NewRanBack() {
  t.sexroll = random(1, 100);
  if (s.aage <= 21) {
    text(' ');
    t.sexroll -= 2;
    text(' ');
  } else if (s.aage <= 26) {
    text(' ');
    t.sexroll -= 1;
    text(' ');
  } else if (s.aage >= 32) {
    text(' ');
    t.sexroll += 2;
    text(' ');
  } else if (s.aage >= 36) {
    text(' ');
    t.sexroll += 2;
    text(' ');
  } else if (s.aage >= 38) {
    text(' ');
    t.sexroll += 2;
    text(' ');
  }
  if (s.aback <= 2) {
    t.sexroll += 1;
  }
  if (s.aback >= 15 && s.aback <= 18) {
    t.sexroll += 1;
  }
  if (s.aback >= 35 && s.aback <= 36) {
    t.sexroll -= 2;
  }
  if (t.sexroll <= 6) {
    text('  ');
    s.ran_pussyxp = 0;
    text(' ');
    s.ran_analxp = 0;
    text(' ');
    s.ran_oralxp = 0;
    text(' ');
    s.ran_kissingxp = either(0, 0, 5);
    text(' ');
  } else if (t.sexroll <= 7) {
    text('  ');
    s.ran_pussyxp = 0;
    text(' ');
    s.ran_analxp = random(5, 25);
    text(' ');
    s.ran_oralxp = 0;
    text(' ');
    s.ran_kissingxp = random(0, 5);
    text(' ');
  } else if (t.sexroll <= 9) {
    text('  ');
    s.ran_pussyxp = 0;
    text(' ');
    s.ran_analxp = 0;
    text(' ');
    s.ran_oralxp = random(5, 25);
    text(' ');
    s.ran_kissingxp = random(0, 25);
    text(' ');
  } else if (t.sexroll <= 11) {
    text('  ');
    s.ran_pussyxp = random(5, 35);
    text(' ');
    s.ran_analxp = 0;
    text(' ');
    s.ran_oralxp = 0;
    text(' ');
    s.ran_kissingxp = random(0, 25);
    text(' ');
  } else {
    text('  ');
    s.ran_pussyxp = random(5, 35);
    text(' ');
    s.ran_oralxp = random(5, 35);
    text(' ');
    s.ran_analxp = random(5, 35);
    text(' ');
    s.ran_kissingxp = random(0, 45);
    text(' ');
  }
  if (s.asex === 1) {
    t.male = true;
  } else {
    t.female = true;
  }
  if (s.aback === -3) {
    text(' ');
    s.aage = random(57, 69);
    text(' ');
    s.ran_str -= random(5, 15);
    text(' ');
    s.ran_dex -= random(5, 15);
    text(' ');
    s.ran_maxstamina -= random(5, 15);
    text(' ');
    s.ran_int += random(5, 15);
    text(' ');
    s.ran_aca += random(5, 15);
    text(' ');
    s.ran_tech += random(5, 15);
    text(' ');
    s.ran_survival += random(5, 15);
    text(' ');
    s.ran_admin += random(5, 15);
    text(' ');
    s.ran_acro -= random(5, 15);
    text(' ');
    s.ran_beauty -= random(5, 15);
    text(' ');
    s.ran_traitperf += random(25, 100);
    text(' ');
    s.avalue -= 2;
    text(' ');
  }
  if (s.aback === -2 || s.aback === -1 || s.aback === 0) {
    text(' ');
    s.ran_domestic -= random(1, 10);
    text(' ');
    s.ran_aca -= random(1, 6);
    text(' ');
    s.ran_int -= random(1, 6);
    text('  ');
    t.allowedpic = 1;
    text('   ');
    if (s.asex === 0) {
      text(' ');
      s.aage = random(18, 26);
      text(' ');
    }
    text(' ');
    s.ran_survival += random(15, 25);
    text(' ');
    s.ran_traitscav += random(1, 6);
    text(' ');
    s.ran_traitwild += random(1, 6);
    text(' ');
    s.ran_maxstamina += random(1, 6);
    text(' ');
    s.ran_dex += random(5, 15);
    text(' ');
    s.ran_willpower += random(5, 15);
    text(' ');
    s.ran_likesadist += random(5, 10);
    text(' ');
    if (s.aback3 === 1) {
      text('  ');
      s.ran_survival += random(5, 15);
      text(' ');
      s.ran_maxstamina += random(5, 15);
      text(' ');
      if (t.female === true) {
        text(' ');
        t.sexback = true;
        text(' ');
        s.ran_prostscore += random(10, 60);
        text(' ');
        s.ran_pussyxp += random(25, 45);
        text(' ');
        s.ran_oralxp += random(15, 45);
        text(' ');
        s.ran_analxp += random(5, 25);
        text(' ');
      }
      text(' ');
      s.ran_traitjaded += 10;
      text(' ');
      s.ran_willpower -= random(5, 15);
      text(' ');
      t.gangname2 = true;
      text(' ');
    }
    text(' ');
    if (s.aback3 >= 2 && s.aback3 <= 4) {
      text('  ');
      s.ran_survival += random(5, 15);
      text(' ');
      s.ran_tech += random(5, 15);
      text(' ');
      s.ran_aca += random(1, 5);
      text(' ');
      s.ran_traittech += random(1, 4);
      text(' ');
      s.ran_traitscav += random(15, 25);
      text(' ');
    }
    text(' ');
    if (s.aback3 === 5) {
      text('  ');
      s.ran_beauty -= random(2, 5);
      text(' ');
      s.ran_maxstamina += random(5, 25);
      text(' ');
      s.ran_str += random(4, 10);
      text(' ');
      s.ran_tech += random(1, 5);
      text(' ');
      s.ran_traittech += random(1, 10);
      text(' ');
    }
    text(' ');
    if (s.aback3 === 6) {
      text('  ');
      s.ran_kind -= random(6, 16);
      text(' ');
      s.ran_str += random(4, 10);
      text(' ');
      s.ran_dex += random(4, 9);
      text(' ');
      s.ran_maxstamina += random(5, 25);
      text(' ');
      s.ran_melee += random(10, 15);
      text(' ');
      s.ran_warfame += random(5, 25);
      text(' ');
      s.ran_traitbrawler += random(10, 20);
      text(' ');
      s.ran_traitaggro += random(10, 20);
      text(' ');
      s.ran_traitpure -= random(5, 30);
      text(' ');
      s.ran_traitjaded += 5;
      text(' ');
      s.ran_survival += random(5, 15);
      text(' ');
      s.ran_willpower += random(5, 15);
      text(' ');
      t.gangname2 = true;
      text(' ');
    }
    text(' ');
    if (s.aback3 === 7) {
      text('  ');
      s.ran_str += random(4, 6);
      text(' ');
      s.ran_dex += random(4, 8);
      text(' ');
      s.ran_maxstamina += random(5, 15);
      text(' ');
      s.ran_melee += random(1, 5);
      text(' ');
      s.ran_traitpure -= random(5, 10);
      text(' ');
      s.ran_traitscav += random(1, 15);
      text(' ');
      s.ran_survival += random(5, 15);
      text(' ');
      s.ran_willpower += random(5, 10);
      text(' ');
      t.gangname = true;
      text(' ');
    }
    text(' ');
    if (s.aback3 === 8) {
      text('  ');
      s.ran_survival += random(5, 15);
      text(' ');
      s.ran_str += random(4, 8);
      text(' ');
      s.ran_melee += random(5, 18);
      text(' ');
      s.ran_traitpure -= random(5, 17);
      text(' ');
      s.ran_traitscav += random(1, 15);
      text(' ');
      s.ran_traitjaded += 5;
      text(' ');
      s.ran_ranged += random(4, 10);
      text(' ');
      s.ran_willpower += random(10, 15);
      text(' ');
      t.gangname = true;
      text(' ');
    }
    text(' ');
    if (s.aback3 === 9) {
      text('  ');
      s.ran_survival += random(1, 15);
      text(' ');
      s.ran_str += random(2, 8);
      text(' ');
      s.ran_traitpure += random(5, 10);
      text(' ');
      s.ran_willpower += random(10, 15);
      text(' ');
      t.gangname = true;
      text(' ');
    }
    text(' ');
    if (s.aback3 === 10) {
      text('  ');
      s.ran_survival += random(1, 15);
      text(' ');
      s.ran_dex += random(2, 8);
      text(' ');
      s.ran_charisma += random(5, 15);
      text(' ');
      s.ran_traitpure += random(5, 10);
      text(' ');
      s.ran_traitscav += random(1, 10);
      text(' ');
      s.ran_per += random(1, 20);
      text(' ');
      s.ran_traitextro += random(1, 20);
      text(' ');
      s.ran_traitstarlet += either(0, 0, 50, 20, 100);
      text(' ');
      s.ran_dancing += random(1, 20);
      text(' ');
      s.ran_traitjester += random(0, 15);
      text(' ');
      s.ran_willpower += random(5, 15);
      text(' ');
      s.ran_singing += random(5, 35);
      text(' ');
      t.gangname3 = true;
      text(' ');
    }
    text(' ');
    if (s.aback3 === 11) {
      text('  ');
      s.ran_survival += random(20, 45);
      text(' ');
      s.ran_str += random(2, 8);
      text(' ');
      s.ran_traitscav += random(25, 50);
      text(' ');
      s.ran_traitwild += random(20, 40);
      text(' ');
      s.ran_traitextro -= random(2, 10);
      text(' ');
    }
    text('  ');
  }
  if (s.aback === 1 || s.aback === 2) {
    text(' ');
    s.ran_domestic -= random(1, 8);
    text(' ');
    s.ran_aca -= random(1, 6);
    text(' ');
    s.ran_int -= random(1, 6);
    text('  ');
    t.allowedpic = 1;
    text('   ');
    s.aage = random(18, 28);
    text(' ');
    s.ran_survival += random(5, 15);
    text(' ');
    s.ran_traitscav += random(1, 2);
    text(' ');
    s.ran_maxstamina += random(5, 10);
    text(' ');
    s.ran_dex += random(5, 10);
    text(' ');
    s.ran_willpower += random(5, 15);
    text(' ');
    s.ran_likesadist += random(5, 10);
    text(' ');
    s.ran_willpower += random(1, 6);
    text(' ');
    if (s.aback3 === 1) {
      text('  ');
      s.ran_survival += random(5, 15);
      text(' ');
      s.ran_domestic += random(5, 15);
      text(' ');
      s.ran_tech += random(1, 5);
      text(' ');
    }
    text(' ');
    if (s.aback3 === 2 || s.aback3 === 3) {
      text('  ');
      s.ran_kind -= random(1, 6);
      text(' ');
      s.ran_str += random(1, 6);
      text(' ');
      s.ran_dex += random(1, 6);
      text(' ');
      s.ran_maxstamina += random(5, 15);
      text(' ');
      s.ran_melee += random(1, 6);
      text(' ');
      s.ran_traitscav += random(5, 30);
      text(' ');
      s.ran_willpower += random(5, 15);
      text(' ');
      t.what = either(
        'durasteel',
        'steel',
        'old buildings',
        'vechicles',
        'factory waste',
        'horse manure',
        'baneclaw dung',
        'concrete',
        'plastics',
        'high-tech scrap',
        'steel waste',
        'old books',
        'farm waste',
      );
      text('  ');
      s.aback5 = t.what;
      text(' ');
    }
    text(' ');
    if (s.aback3 === 4) {
      text('  ');
      s.ran_str += random(1, 6);
      text(' ');
      s.ran_dex += random(1, 6);
      text(' ');
      s.ran_maxstamina += random(15, 25);
      text(' ');
      s.ran_melee += random(1, 6);
      text(' ');
      s.ran_traitscav += random(5, 30);
      text(' ');
      s.ran_willpower += random(15, 25);
      text(' ');
      s.ran_survival += random(15, 45);
      text(' ');
      s.ran_traitwild += random(15, 35);
      text(' ');
      s.ran_aca += random(1, 15);
      text(' ');
      s.ran_occult += random(0, 3);
      text(' ');
      t.what = either(
        'The Rusted Vanguard',
        'The Scrapbound Seekers',
        'The Old Road Marauders',
        'The Steelstride Company',
        'The Concrete Wardens',
        'The Irontrail Collective',
        'The Twilight Scrappers',
        'The High-Tech Howlers',
        'The Wastelore Drifters',
        'The Dustcarved Fellowship',
        'The Hakusan Hunters',
        'The Steelwaste Nomads',
        'The Wolves',
        'The Old Brotherhood',
        'The Pilgrims',
        'The Baneclaw Rangers',
        'The Manure Marshals',
        'The Durasteel Blades',
        'The Stokke Vagrants',
        'The Marston Expedition',
        'The Greybricks',
        'The Scraplight Brigade',
        'The Broken-Wall Wanderers',
        'The Rustgrip Expeditionaries',
        'The Twilight Pack',
        'The Concrete Foxes',
        'The Guttersteel Gang',
        'The High-Scrap Harriers',
        'The Outriders',
        'The Wastewind Nomads',
        'The Gear-Split Guild',
        'The Factory Ash Fellowship',
        'The Tarnished Helm Company',
        'The Metalshard Drifters',
        'The Ruintrail Pack',
        'The Plasticforge Pioneers',
        'The Dirt-Road Legion',
        'The Baneclaw Striders',
        'The Iron-Root Assembly',
        'The Rust-Crest Circle',
      );
      text('  ');
      s.aback5 = t.what;
      text(' ');
    }
    text(' ');
    if (s.aback3 === 5) {
      text('  ');
      s.ran_str += random(1, 6);
      text(' ');
      s.ran_dex += random(5, 10);
      text(' ');
      s.ran_maxstamina += random(15, 25);
      text(' ');
      s.ran_melee += random(1, 6);
      text(' ');
      s.ran_traitscav += random(5, 30);
      text(' ');
      s.ran_willpower += random(15, 25);
      text(' ');
      s.ran_traitwild += random(15, 25);
      text(' ');
      s.ran_kind -= random(1, 6);
      text(' ');
      t.what = either(
        'Westside',
        'Darkmere',
        'Corazon',
        'Ashmill Forest',
        'Laka Maar',
        "Preacher's Pond",
        'Hamah Bay',
        'Windmill Estate',
        'Harrow Island',
        'Retford',
        'Bellemme estate',
        'Ashbury',
        'Kingsport',
        "Antler's Head",
        'Elidor',
        'New Paris',
      );
      text('  ');
      s.aback5 = t.what;
      text(' ');
    }
    text(' ');
    if (s.aback3 === 6) {
      text('  ');
      s.ran_str += random(1, 6);
      text(' ');
      s.ran_maxstamina += random(15, 25);
      text(' ');
      s.ran_traitscav += random(5, 10);
      text(' ');
      s.ran_willpower += random(5, 15);
      text(' ');
      s.ran_traitsweet += random(15, 85);
      text(' ');
      s.ran_we += random(3, 12);
      text(' ');
      s.ran_admin += random(1, 6);
      text(' ');
    }
    text(' ');
    if (s.aback3 >= 7) {
      text('  ');
      s.ran_str += random(4, 6);
      text(' ');
      s.ran_dex += random(4, 8);
      text(' ');
      s.ran_maxstamina += random(5, 15);
      text(' ');
      s.ran_melee += random(1, 5);
      text(' ');
      s.ran_traitpure -= random(5, 10);
      text(' ');
      s.ran_traitscav += random(1, 15);
      text(' ');
      s.ran_survival += random(5, 15);
      text(' ');
      s.ran_willpower += random(5, 10);
      text(' ');
      s.ran_occult += random(0, 3);
      text(' ');
      s.aback5 = either(
        'Arvannis',
        'Eate',
        'New Kalmar',
        'Ashbury',
        'Dovaria',
        'Virax Landing',
        'Retford',
        'Twelve Houses',
        'Sandhem',
        'Barrenholm',
        'Wardblight',
      );
      text(' ');
    }
    text(' ');
  }
  if (s.aback === 3 || s.aback === 4) {
    text(' ');
    s.ran_str += random(1, 6);
    text(' ');
    s.ran_maxstamina += random(15, 25);
    text(' ');
    s.ran_dex += random(15, 25);
    text(' ');
    s.ran_traitscav += random(5, 10);
    text(' ');
    s.ran_willpower += random(5, 15);
    text(' ');
    s.ran_traitwild += random(15, 100);
    text(' ');
    s.ran_ranged += random(5, 25);
    text(' ');
    s.ran_discipline += random(5, 25);
    text(' ');
    s.ran_survival += random(15, 35);
    text(' ');
    s.ran_ranged += random(1, 10);
    text(' ');
    s.ran_melee += random(1, 6);
    text(' ');
    t.where = either(
      'Lakka Mar Hotel',
      'Darkmere',
      "Preacher's Pond",
      "Imogen's Barrow",
      'Hamah Bay',
      'Kahill Outpost',
      'New Kalmar Woods',
      'Eate Plains',
      'South Corazon',
      'Embler Woods',
      'Marston Swamps',
      'The West Woods',
      'Ishir Valley',
      'South Red River Woods',
      'South Darkmere',
      "Imogen's Barrow",
      'Tracker Woods',
    );
    text(' ');
    s.aback5 = t.where;
    text('  ');
    if (s.aback3 >= 1 && s.aback3 <= 4) {
      text(' ');
      s.ran_str += random(1, 10);
      text(' ');
      s.ran_occult += random(0, 2);
      text(' ');
    }
    text('  ');
    if (s.aback3 >= 5 && s.aback3 <= 7) {
      text(' ');
      s.ran_dex += random(1, 10);
      text(' ');
    }
    text('  ');
    if (s.aback3 >= 8 && s.aback3 <= 9) {
      text(' ');
      s.ran_dex += random(1, 10);
      text(' ');
      s.ran_str += random(1, 10);
      text(' ');
      s.ran_traitwarrior += random(5, 50);
      text(' ');
      s.ran_ranged += random(1, 10);
      text(' ');
      s.ran_occult += random(0, 3);
      text(' ');
    }
    text('  ');
    if (s.aback3 >= 10) {
      text(' ');
      s.ran_str += random(1, 6);
      text(' ');
      s.ran_dex += random(1, 6);
      text(' ');
    }
    text(' ');
  }
  if (s.aback === 5 || s.aback === 6) {
    text('  ');
    t.allowedpic = 1;
    text('   ');
    s.aage = random(18, 28);
    text(' ');
    s.ran_survival += random(5, 15);
    text(' ');
    s.ran_traitscav += random(1, 2);
    text(' ');
    s.ran_maxstamina += random(1, 6);
    text(' ');
    s.ran_dex += random(5, 10);
    text(' ');
    s.ran_willpower += random(5, 15);
    text(' ');
    s.ran_likesadist += random(5, 10);
    text(' ');
    s.ran_willpower += random(1, 6);
    text(' ');
    if (s.aback3 === 1) {
      text('  ');
      s.ran_survival += random(5, 15);
      text(' ');
      s.ran_domestic += random(5, 15);
      text(' ');
      s.ran_tech += random(1, 5);
      text(' ');
    }
    text(' ');
    if (s.aback3 >= 2 && s.aback3 <= 3) {
      text('  ');
      s.ran_survival += random(5, 15);
      text(' ');
      s.ran_tech += random(1, 5);
      text(' ');
      s.ran_aca += random(1, 5);
      text(' ');
      s.ran_traitrel = either(5, 5, 5, 1, 1);
      text(' ');
      s.ran_maxstamina += random(1, 6);
      text(' ');
    }
    text(' ');
    if (s.aback3 === 4) {
      text('  ');
      s.ran_maxstamina += random(15, 25);
      text(' ');
      s.ran_str += random(4, 10);
      text(' ');
      s.ran_kind += random(4, 16);
      text(' ');
      s.ran_willpower += random(4, 16);
      text(' ');
      s.ran_traitjaded -= random(1, 20);
      text(' ');
      s.ran_garden += random(4, 16);
      text(' ');
      s.ran_survival += random(4, 16);
      text(' ');
      include('RanMale');
      text(' ');
      t.char = either(
        'a respected healer',
        'a Border Wars veteran',
        'a famous writer',
        'a philanthropist',
        'a cunning merchant',
        'a famous duelist',
        'a revered scholar',
        'a legendary explorer',
        'a celebrated artist',
        'a master musician',
        'a well-known alchemist',
        'a devout priest',
        'a seasoned diplomat',
        'a powerful benefactor',
        'a retired general',
        'a famed architect',
        'a wealthy industrialist',
        'a political reformer',
        'a mysterious recluse',
        'a renowned historian',
        'a master hunter',
        'a skilled artisan',
        'a famous bard',
        'a celebrated inventor',
        'a veteran ship captain',
        'a seasoned bounty hunter',
        'a respected judge',
        'an ex-warlord',
        'a legendary gladiator',
        'a brilliant strategist',
      );
      text(' ');
      s.aback5 = 'Sir ' + t.surname + ' (' + t.char + ')';
      text(' ');
    }
    text(' ');
    if (s.aback3 === 5) {
      text('  ');
      s.ran_maxstamina += random(15, 45);
      text(' ');
      s.ran_str += random(4, 16);
      text(' ');
      s.ran_garden += random(4, 16);
      text(' ');
      s.ran_survival += random(4, 16);
      text(' ');
      s.ran_kind -= random(4, 16);
      text(' ');
      s.ran_traitjaded += random(1, 20);
      text(' ');
      if (s.aback9 === 6) {
        text(' ');
        s.ran_pussyxp += 10;
        text(' ');
        s.ran_likepussy -= 10;
        text(' ');
        s.ran_traitjaded += 50;
        text(' ');
      }
      text(' ');
      include('RanMale');
      text(' ');
      t.char = either(
        'renown rapist',
        'The Butcher',
        'The Mauler',
        'The Whipmaster',
        'The Terror',
        'The Defiler',
        'The Rapist',
        'The Dengi',
        'The Black Knight',
        'The Dark Horse',
        'The Ox',
        'The Destroyer',
        'The Wife Snatcher',
        'The Womanizer',
        'The Black Sword',
        'The Red Terror',
        'The Black Terror',
        'The Grabber',
        'The Child Snatcher',
        'The Noxipede',
        'The Ape',
        'The Cultist',
        'The Dark Wizard',
        'The Black Wizard',
        'The Witcher',
        'The Sorcerer',
      );
      text('  ');
      s.aback5 = 'Sir ' + t.surname + ' (' + t.char + ')';
      text(' ');
    }
    text(' ');
    if (s.aback3 >= 6) {
      text('  ');
      s.ran_str += random(4, 6);
      text(' ');
      s.ran_dex += random(4, 8);
      text(' ');
      s.ran_maxstamina += random(5, 15);
      text(' ');
      s.ran_melee += random(1, 5);
      text(' ');
      s.ran_traitpure -= random(5, 10);
      text(' ');
      s.ran_traitscav += random(1, 15);
      text(' ');
      s.ran_survival += random(5, 15);
      text(' ');
      s.ran_willpower += random(5, 10);
      text(' ');
      s.aback5 = either(
        'Rimforsa',
        'Falerum',
        'Ferem',
        'Altar',
        'Ulrika',
        'Vangerberg',
        'Aneby',
        'Libanus',
        'Wickmar',
        'Chelmsford',
        'New Wroxham',
        'Vimmerby',
        'Huskvarna',
        'Shelter Cove',
        'Vetlanda',
        'New Kalmar',
        'Ashbury',
        'Rotte',
        'Retford',
        'Eate',
        'Wilford',
        "Warlord's Bend",
        'Humboldt',
        'Dovaria',
        'Fieldbrook',
        'Eureka',
        'Ferndale',
        'Antlerhead',
        'Larkan',
        'Cradoc',
        'New Paris outskirts',
        "Virax' Landing",
        'Odeshog',
        'Fort Krishna',
        'Motala',
        "Hogan's Town",
        'New Pocatello',
        'New Tregaron',
        'Linghem',
        'Brokind',
        'Mantorp',
        'Hammerhead',
        'Meldorza',
        'Godeld',
        'Goldman Sachs outpost',
        'Waldport',
        'Vargafall',
      );
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback >= 7 && s.aback <= 9) {
    text('  ');
    s.ran_survival += random(1, 6);
    text(' ');
    s.ran_traitscav += random(1, 25);
    text(' ');
    s.ran_maxstamina += random(1, 6);
    text(' ');
    s.ran_dex += random(1, 6);
    text(' ');
    s.ran_willpower += random(1, 10);
    text(' ');
    s.ran_likesadist += random(5, 10);
    text(' ');
    s.ran_willpower += random(1, 6);
    text(' ');
    s.ran_traitwork += random(5, 10);
    text('  ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_int += random(1, 25);
      text(' ');
      s.ran_tech += random(1, 25);
      text(' ');
      s.ran_traitwork += random(5, 40);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 3) {
      text(' ');
      s.ran_tech += random(5, 20);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 4) {
      text(' ');
      s.ran_tech += random(5, 10);
      text(' ');
      s.ran_dex += random(1, 6);
      text(' ');
      s.ran_traitwork += random(1, 10);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 5) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_survival += random(5, 15);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 6) {
      text(' ');
      s.ran_melee += random(5, 10);
      text(' ');
      s.ran_str += random(5, 10);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 7) {
      text(' ');
      s.ran_domestic += random(5, 10);
      text(' ');
      s.ran_admin += random(0, 5);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 8) {
      text(' ');
      s.ran_dex += random(5, 10);
      text(' ');
      s.ran_per += random(5, 25);
      text(' ');
      s.ran_singing += random(5, 10);
      text(' ');
      s.aback5 = either(
        'Comedians',
        'Singers and dancers',
        'Theatre',
        'Puppet shows',
        'Played music in taverns',
        'Played music on the streets',
        'Music tutors',
      );
      text(' ');
      if (
        s.aback5 === 'Singers and dancers' ||
        s.aback5 === 'Played music in taverns' ||
        s.aback5 === 'Played music on the streets'
      ) {
        text(' ');
        s.ran_singing += random(5, 40);
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 >= 9) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback === 10 || s.aback === 11) {
    text('  ');
    s.ran_survival += random(1, 6);
    text(' ');
    s.ran_maxstamina += random(10, 15);
    text(' ');
    s.ran_willpower += random(1, 6);
    text(' ');
    s.ran_garden += random(10, 25);
    text(' ');
    s.ran_traitwork += random(5, 30);
    text('  ');
    s.aback5 = either(
      'Rimforsa',
      'New Decemar',
      'New Ada',
      'Huckleberry',
      'Vamoosa',
      'Calvin',
      'Libanus',
      'Wickmar',
      'New Detroit',
      'Grängesberg',
      'Eagle Grove',
      'Holdenwille',
      'Kiova',
      'Haywood',
      'Ashland',
      'New Kalmar',
      'Ashbury',
      'Rotte',
      'Retford',
      'Eate',
      'Wilford',
      'Dowetown',
      'Antlerhead',
      'Larkan',
      'Harewille',
      "Virax' Landing",
      'Strideham',
      'Fort Krishna',
      'Motala',
      'Linghem',
      'Lindormshem',
      'Weber Falls',
      'Mantorp',
      'New Panama',
      'Meldorza',
      'New Tulsa',
      'Vargafall',
    );
    text('  ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_survival += random(1, 10);
      text(' ');
      s.ran_traitwild += either(0, 0, 10, 75, 100);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.ran_traitscav += either(0, 0, 15, 100);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 3) {
      text(' ');
      s.ran_willpower += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 15);
      text(' ');
      s.ran_domestic += random(1, 15);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_charisma += random(1, 15);
      text(' ');
      s.ran_prest += random(0, 5);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 4) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_traitwork += random(1, 55);
      text(' ');
      s.ran_traitjaded += random(1, 15);
      text(' ');
      if (s.aback9 >= 12) {
        s.ran_ranged += random(5, 15);
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 === 5) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_survival += random(5, 20);
      text(' ');
      s.ran_ranged += random(1, 15);
      text(' ');
      s.ran_str += random(1, 15);
      text(' ');
      s.ran_maxstamina += random(1, 15);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 6) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_tech += random(1, 15);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 7) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_garden += random(1, 15);
      text(' ');
    }
    text('  ');
    if (s.aback3 >= 8) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 5);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback === 12 || s.aback === 13) {
    text('  ');
    s.ran_survival += random(1, 6);
    text(' ');
    s.ran_maxstamina += random(20, 25);
    text(' ');
    s.ran_willpower += random(1, 10);
    text(' ');
    s.ran_str += random(1, 10);
    text(' ');
    s.ran_willpower += random(1, 6);
    text(' ');
    s.ran_traitwork += random(5, 10);
    text('  ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_str += random(1, 10);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_maxstamina += random(20, 25);
      text(' ');
      s.aback5 = either(
        'Grimrock Mine',
        'Shadowvein Quarry',
        'Bloodstone Pit',
        'Obsidian Hollow',
        'Nightfall Shaft',
        'Bonecliff Mines',
        'Silfren Shadows',
        'The Reich',
        'Darkspire Cavern',
        'Ravendeep Quarry',
        'Crimson Hollow',
        'Baneclaw Hollow',
        'Stonewraith Mine',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 3) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_str += random(1, 5);
      text(' ');
      s.ran_maxstamina += random(10, 15);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.ran_occult += random(0, 3);
      text(' ');
      s.aback5 = 'Obsidian Reach';
      text(' ');
    }
    text('  ');
    if (s.aback3 === 4) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_traitwork += random(1, 30);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.ran_str += random(1, 10);
      text(' ');
      s.ran_maxstamina += random(10, 25);
      text(' ');
      s.aback5 = either(
        'Ironpeak Mine',
        'Redforge Quarry',
        'Steelvein Mine',
        'Rivermark Ironworks',
        'Stoneforge Shaft',
        'Highcliff Mine',
        'Ferrohold Quarry',
        'Rustrock Mines',
        'Grainstone Ironworks',
        'Oakridge Mine',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 5) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_str += random(1, 5);
      text(' ');
      s.ran_maxstamina += random(10, 25);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_dex += random(1, 6);
      text(' ');
      s.aback5 = either(
        'Blackrock Mine',
        'Deep Run Coalworks',
        'Redstone Shaft',
        'Valley Forge Mine',
        'Liberty Hill Colliery',
        'Shenandoah Mine',
        'Cresson Coalworks',
        'Blue Mountain Shaft',
        'Hancock Hollow Mine',
        'Allegheny Vein',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 6) {
      text(' ');
      s.ran_discipline += random(5, 25);
      text(' ');
      s.ran_admin += random(1, 15);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.ran_maxstamina += random(10, 15);
      text(' ');
      s.aback5 = either(
        'Golden Vein Mine',
        'Sunpeak Goldworks',
        'Aurora Shaft',
        'Highland Gold Mine',
        'Darkmere Hollows',
        'Fortune’s Reach',
        'Goldspire Quarry',
        'Lakka Mar Gold Mine',
        'Sunstone Vein',
        'Rich Hollow Mine',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 7) {
      text(' ');
      s.ran_discipline += random(5, 10);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_str += random(1, 10);
      text(' ');
      s.ran_maxstamina += random(10, 20);
      text(' ');
      s.aback5 = either(
        'Redvein Copper Mine',
        'Coppercliff Quarry',
        'Celior Shaft',
        'Stonevein Copperworks',
        'Bellemme Copper Mine',
        'Highforge Quarry',
        'Sunrock Copper Mine',
        'Grainstone Shaft',
        'Oakridge Copperworks',
        'Rustfield Mine',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 >= 8) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_str += random(5, 10);
      text(' ');
      s.ran_maxstamina += random(10, 25);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_dex += random(1, 10);
      text(' ');
      s.aback5 = either(
        'Stonehill Mine',
        'Ridgeview Shaft',
        'Deeprock Quarry',
        'Highland Vein',
        'Riverbend Mine',
        'Elidir Hollow',
        'Summit Shaft',
        'Woodcrest Mine',
        'Shadowridge Quarry',
        'Falconrock Mine',
      );
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback === 14 || s.aback === 15) {
    text('  ');
    s.ran_survival += random(1, 6);
    text(' ');
    s.ran_traitman += either(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100);
    text(' ');
    if (s.asex === 1) {
      text(' ');
      s.ran_str += random(15, 50);
      text(' ');
    } else {
      text(' ');
      s.ran_str += random(15, 20);
      text(' ');
    }
    text(' ');
    s.ran_maxstamina += random(20, 40);
    text(' ');
    s.ran_willpower += random(15, 20);
    text(' ');
    s.ran_ranged += random(15, 45);
    text(' ');
    s.ran_melee += random(15, 50);
    text(' ');
    if (s.aback3 !== 7) {
      text(' ');
      s.ran_traitwarrior += either(0, 0, 100, 75, 15);
      text(' ');
      s.ran_traitbrawler += either(0, 0, 100, 75, 25);
      text(' ');
      s.ran_traitweapon = either(0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 1, 1, 2, 4, 4, 8);
      text(' ');
      s.ran_warfame += either(0, 0, 5, 10, 5, 15, 12);
      text(' ');
    }
    text(' ');
    s.ran_traitjaded += either(0, 0, 100, 0, 25);
    text(' ');
    s.ran_traitcrack += either(0, 0, 0, 0, 100, 0, 25);
    text(' ');
    s.ran_discipline += random(5, 15);
    text(' ');
    s.ran_dex += random(10, 25);
    text(' ');
    s.ran_acro += random(0, 5);
    text(' ');
    s.ran_med += random(0, 10);
    text('  ');
    t.allowedpic = 2;
    text('  ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 25);
      text(' ');
      s.ran_traitwork += random(1, 85);
      text(' ');
      s.aback5 = either(
        'Iron Vow Company',
        'Lycan Brotherhood',
        'The Sea Reavers',
        'Black Fang Mercenaries',
        'Silver Wolf Brigade',
        'Westside Army',
        'Marston Corps',
        'Crimson Banner Corps',
        'Stoneheart Crew',
        'Shadowbrand Company',
        'Ravenclaw Cohort',
        'Obsidian Blades',
        'Stormforge Corps',
        'Bloodmark Company',
      );
      text(' ');
      s.ran_traitcompany = s.aback5;
      text(' ');
    }
    text('  ');
    if (s.aback3 === 3) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_warfame += random(5, 15);
      text(' ');
      include('RanMale');
      text(' ');
      s.aback5 = t.name;
      text(' ');
    }
    text('  ');
    if (s.aback3 === 4) {
      text(' ');
      s.ran_discipline += random(5, 10);
      text(' ');
      if (s.aback9 === 7 || s.aback9 === 12) {
        s.ran_tech += random(10, 25);
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 === 5) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(5, 10);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_aca += random(1, 15);
      text(' ');
      s.ran_survival += random(1, 15);
      text(' ');
      s.ran_med += random(1, 15);
      text('  ');
      if (s.aback9 >= 8) {
        text(' ');
        s.ran_ranged += 15;
        text(' ');
        s.ran_melee += 15;
        text(' ');
        s.ran_traitwarrior += 15;
        text(' ');
        s.ran_traitman += either(0, 0, 0, 100);
        text(' ');
      }
      text(' ');
      include('RanMale2');
      text(' ');
      t.what = either(
        'The Enforcer',
        'The Terminator',
        'The Tracker',
        'Judge Dredd',
        'The Celior Tracker',
        'The Darkmere Hunter',
        'The Bloodhound',
        'The Collector',
        'The Whisperer in the Dark',
        'The Silent Hand',
        'The Black Hound',
        'The Iron Hunter',
        'The Shadow Stalker',
        'The Debtbringer',
        'The Chainbreaker',
        'The Nightblade',
        'The Grim Pursuer',
        'Grimdark',
        'The Warden',
        'The Steel Fang',
        'The Oathkeeper',
        'The Relentless',
        'The Ghost',
        'The Mountain',
        'Grimtooth',
        'The Dreadmark',
        'The Huntsman',
        'The Lawbringer',
        'The Cold Eye',
        'The Raven',
        'The Pitiless',
        'The Fang',
        'The Lyonesse Enforcer',
        'The Iron Shadow',
        'The Marksman',
        'The Watcher',
        'The Reclaimer',
        'The Last Call',
      );
      text(' ');
      s.aback5 = t.name + ' (known as: ' + t.what + ')';
      text(' ');
    }
    text('  ');
    if (s.aback3 === 6) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 5);
      text(' ');
      s.ran_aca += random(1, 10);
      text('  ');
      if (s.aback9 >= 8) {
        text(' ');
        s.ran_melee += 15;
        text(' ');
        s.ran_willpower += 10;
        text(' ');
        s.ran_warfame += random(5, 25);
        text(' ');
        s.ran_traitwarrior += random(5, 65);
        text(' ');
        s.ran_traitbrawler += random(5, 45);
        text(' ');
      }
      text('  ');
      include('RanMale2');
      text(' ');
      t.what = either(
        'The Destroyer',
        'The Head Hauler',
        'The Bonebreaker',
        'The Iron Fist',
        'The Skullcrusher',
        'The Spine Splitter',
        'The Wrecking Hand',
        'The Mauler',
        'The Thunderstrike',
        'The Pit King',
        'The Juggernaut',
        'The Crusher',
        'The Blood Reaper',
        'The Savage',
        'The Rampager',
        'The Iron Jaw',
        'The Beast of Crystal Hills',
        'The Deathdealer',
        'The Arena King',
        'The Fist of Fury',
        'The Hammer of Chaos',
        'The Mangler',
        'The Warbringer',
        'The Gorehand',
        'The Bladestorm',
        'The Steel Tempest',
        'The Doomclaw',
        'The Ravager',
        'The Ironstorm',
        'The Bloodfang',
      );
      text(' ');
      s.aback5 = t.name2 + ' (known as: ' + t.what + ')';
      text(' ');
    }
    text('  ');
    if (s.aback3 === 7) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_traitwork += random(5, 15);
      text(' ');
      s.ran_aca += random(1, 15);
      text(' ');
      s.ran_domestic += random(1, 10);
      text(' ');
      s.ran_melee -= 10;
      text(' ');
      s.ran_ranged -= 10;
      text(' ');
      s.ran_str -= 10;
      text(' ');
      s.ran_maxstamina -= 10;
      text(' ');
    }
    text('  ');
    if (s.aback3 === 8) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_traitwork += random(5, 15);
      text(' ');
      s.ran_ranged += random(1, 15);
      text(' ');
      s.ran_med += random(1, 15);
      text(' ');
      s.ran_melee += 5;
      text(' ');
      s.ran_str += 10;
      text(' ');
      s.ran_maxstamina += 10;
      text(' ');
    }
    text('  ');
    if (s.aback3 === 7 || s.aback3 === 8) {
      text(' ');
      include('RanMale2');
      text(' ');
      t.what = either(
        'Private',
        'Private Second Class',
        'Private First Class',
        'Specialist',
        'Corporal',
        'Corporal',
        'Sergeant',
        'Sergeant',
        'Sergeant',
        'Sergeant',
        'Staff Sergeant',
        'Sergeant First Class',
        'Master Sergeant',
        'First Sergeant',
        'Sergeant Major',
        'Second Lieutenant',
        'First Lieutenant',
        'Captain',
        'Major',
        'Lieutenant Colonel',
        'Colonel',
        'General',
      );
      text(' ');
      s.aback5 = t.name2 + ' ' + s.alast + ' (rank: ' + t.what + ')';
      text(' ');
      if (t.what === 'Major' || t.what === 'Captain') {
        text(' ');
        s.ran_prest += random(5, 25);
        text(' ');
      }
      text(' ');
      if (t.what === 'Colonel') {
        text(' ');
        s.ran_prest += random(15, 35);
        text(' ');
      }
      text(' ');
      if (t.what === 'General') {
        text(' ');
        s.ran_prest += random(25, 225);
        text(' ');
        s.ran_aca += 5;
        text(' ');
        s.ran_int += 5;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 >= 9) {
      text(' ');
      s.ran_discipline += random(5, 25);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_domestic += random(1, 10);
      text(' ');
      s.aback5 = either(
        'Guns for hire',
        'House Teresto (militia)',
        'House Kymanto (militia)',
        'House Bellemme (militia)',
        'House Cyker (militia)',
        'Skyguard aux. forces',
        'Caravan guards',
        'Caravan guards',
        'Military guides (wilderness)',
        'Guards (local houselord)',
        'Guards (Redhaven Lord)',
        'Guards (Emerald City Lord)',
        'Guards (Whitehaven Lord)',
        'Guards (Crystal Heights Lord)',
        "Guards (Crow's End Lord)",
      );
      text('  ');
      if (s.aback9 >= 8) {
        text(' ');
        s.ran_ranged += random(1, 20);
        text(' ');
        s.ran_melee += random(1, 20);
        text(' ');
        s.ran_str += random(1, 10);
        text(' ');
        s.ran_maxstamina += random(1, 10);
        text(' ');
      } else {
        text(' ');
        s.ran_admin += random(1, 10);
        text(' ');
        s.ran_aca += random(1, 10);
        text(' ');
        s.ran_int += random(1, 10);
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text('   ');
  if (s.aback === 16 || s.aback === 17) {
    text('  ');
    s.ran_traitman += either(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100);
    text(' ');
    s.ran_survival += random(1, 10);
    text(' ');
    s.ran_maxstamina += random(5, 15);
    text(' ');
    s.ran_willpower += random(1, 10);
    text(' ');
    s.ran_melee += random(5, 10);
    text(' ');
    s.ran_ranged += random(5, 10);
    text(' ');
    s.ran_str += random(1, 10);
    text(' ');
    s.ran_dex += random(1, 10);
    text(' ');
    s.ran_traitwork += random(5, 10);
    text(' ');
    s.ran_traitjaded += random(5, 20);
    text('  ');
    t.allowedpic = 2;
    text('  ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_traitman += either(0, 0, 0, 100);
      text(' ');
      s.ran_traitjaded += random(5, 25);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_traitpure -= random(1, 25);
      text(' ');
      s.ran_str += random(1, 5);
      text(' ');
      s.ran_dex += random(1, 25);
      text(' ');
      s.ran_kind -= random(1, 15);
      text(' ');
      s.ran_survival += random(1, 25);
      text(' ');
      s.aback5 = either(
        "Didn't name themselves",
        "Didn't name themselves",
        "Didn't name themselves",
        'The Snatchers',
        'The Haulers',
        'The Chain Dogs',
        'The Iron Collars',
        'The Shacklers',
        'The Lashmen',
        'The Black Chains',
        'The Stockrunners',
        'The Cagekeepers',
        'The Draggers',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 3) {
      text(' ');
      s.ran_kind -= random(1, 15);
      text(' ');
      s.ran_ranged += random(5, 15);
      text(' ');
      s.ran_melee += random(1, 10);
      text(' ');
      s.ran_traitscav += random(1, 35);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.aback5 = either(
        "Didn't name themselves",
        "Didn't name themselves",
        "Didn't name themselves",
        'The Blood Raiders',
        'The Skulltakers',
        'The Bonebreakers',
        'The Ravagers',
        'The Warhounds',
        'The Iron Reavers',
        'The Storm Marauders',
        'The Red Fangs',
        'The Black Reavers',
        'The Doomriders',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 4) {
      text(' ');
      s.ran_traitscav += random(25, 85);
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_tech += random(1, 15);
      text(' ');
      s.ran_traittech += either(0, 0, 10, 0, 0, 35, 100);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_aca += random(5, 15);
      text(' ');
      s.ran_occult += random(0, 6);
      text(' ');
      s.aback5 = either(
        "Didn't name themselves",
        "Didn't name themselves",
        "Didn't name themselves",
        'The Relic Hunters',
        'The Tomb Reavers',
        'The Dust Seekers',
        'The Vaultbreakers',
        'The Rune Scavengers',
        'The Crypt Raiders',
        'The Ash Collectors',
        'The Shard Seekers',
        'The Forgotten Hands',
        'The Echo Diggers',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 5) {
      text(' ');
      s.ran_traitman += either(0, 0, 0, 0, 100);
      text(' ');
      s.ran_kind -= random(1, 15);
      text(' ');
      s.ran_traitpure -= random(1, 15);
      text(' ');
      s.ran_traitaggro += random(1, 15);
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_dex += random(5, 15);
      text(' ');
      s.aback5 = either(
        "Didn't name themselves (specialty: young noblewomen)",
        "Didn't name themselves (specialty: noble children)",
        "Didn't name themselves (specialty: young, upper-class women)",
        "Didn't name themselves (specialty: estranged emkids)",
        "Didn't name themselves (specialty: noble class)",
        "Didn't name themselves (specialty: upper class)",
        "Didn't name themselves (specialty: valuable slaves)",
        'The Night Snatchers (specialty: nobles)',
        'The Chain Runners (specialty: upper class)',
        'The Shadow Haulers (specialty: emkids)',
        'The Westside Booters (specialty: upper-class men)',
        'The Silent Hooks (specialty: beautiful women)',
        'The Black Sackers (specialty: drunken middle-class men)',
        'The Dragnet (specialty: performers and dancers)',
        'The Gaggers (specialty: high-value sex slaves)',
        'The Dusk Takers (specialty: adolescent girls)',
        'The Whisper Chains (specialty: teenage girls)',
        'The Vanishers (specialty: high-nobility children)',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 6) {
      text(' ');
      s.ran_discipline += random(5, 25);
      text(' ');
      s.ran_admin += random(10, 30);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_dex += random(10, 25);
      text(' ');
      s.ran_survival += random(10, 15);
      text(' ');
      s.aback5 = either(
        "Didn't name themselves (specialty: escaped slaves)",
        "Didn't name themselves (specialty: wine)",
        "Didn't name themselves (specialty: emeralds)",
        "Didn't name themselves (specialty: gemstones)",
        "Didn't name themselves (specialty: weaponry)",
        "Didn't name themselves (specialty: Maiden Islands)",
        "Didn't name themselves (specialty: booze)",
        'The Night Couriers (specialty: drugs)',
        'The Black Marketeers (specialty: none)',
        'The Silent Traders (specialty: booze, alcohol)',
        'The Veil Runners (specialty: fine wines)',
        'The Hidden Route (specialty: building materials)',
        'The Shadow Carriers (specialty: rebel correspondence)',
        'The Whisper Merchants (specialty: fine textiles)',
        'The Dust Couriers (specialty: prison camp correspondence)',
        'The Backdoor Syndicate (specialty: expensive butt plugs)',
        'The Cloak Runners (specialty: fine textiles)',
        'The Quiet Exchange (specialty: gold)',
        'The Underhand (specialty: The Underworld)',
        'The Masked Haul (specialty: bootleg alcohol)',
        'The False Ledgers (specialty: documents)',
        'The Grey Passage (specialty: freed/escaped slaves)',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 7) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_dex += random(10, 15);
      text(' ');
      s.ran_tech += random(10, 25);
      text(' ');
      s.aback5 = either(
        "Didn't name themselves",
        "Didn't name themselves",
        "Didn't name themselves",
        "Didn't name themselves",
        "Didn't name themselves",
        'The Black Sparks',
        'The Wirecutters',
        'The Silent Sabers',
        'The Ashmakers',
        'The Breakers',
        'The Night Cutters',
        'The Iron Saboteurs',
        'The Fusehands',
        'The Shadow Burners',
        'The Split Gears',
        'The Faultline',
        'The Dark Tinkers',
        'The Wrecksmiths',
        'The Quiet Ruin',
        'The Ember Knives',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 8) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 6);
      text(' ');
      s.ran_ranged += random(1, 10);
      text(' ');
      s.ran_domestic += random(1, 25);
      text(' ');
      s.ran_dex += random(10, 15);
      text(' ');
      s.aback5 = either(
        'Kemper Haas (Darkmere)',
        'Garnassius Khan (Lakka Mar Estate)',
        "Goolan Darnassi (Preacher's Pond tribesmen)",
        'Marrek Thorne (Darkmere)',
        'Selrat Voss (Kahill)',
        'Thorin Ashby (Silfren Woods)',
        "Morgan Ravek (Kasey's Park)",
        "Kael Storm (Imogen's Barrow)",
        'Ravik Crenshaw (Arvannis region)',
        'Fendrel Corvin (Piroi Forest)',
        'Obryn Darric (Marston Swamps)',
        'Jack Black (Telrike Plateau)',
        'Zahir Al-Rashid (Bellemme area)',
        'Lorvik Draven (Coastal region)',
        'Sylra Venn (South Prometheus)',
        'Varok Shadow (Darkmere)',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 >= 9) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_ranged += random(1, 10);
      text(' ');
      s.ran_melee += random(1, 10);
      text(' ');
      s.ran_str += random(1, 10);
      text(' ');
      s.ran_traitwarrior += random(1, 20);
      text(' ');
      s.ran_traitcrack += either(0, 0, 0, 0, 100);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.aback5 = either(
        "Didn't name themselves",
        "Didn't name themselves",
        "Didn't name themselves",
        'The Iron Company',
        'The Darkmere Veterans',
        'The Legion',
        'New Wyoming Republic',
        'The Black Blades',
        'The Silver Contracts',
        'The Warforged',
        'The Steel Syndicate',
        'The Goldbound',
        'The Ivardin Crew',
        'The Westside Ramblers',
        'The Whisperers of Westside',
        'The Red Contracts',
        'The Blade Collective',
        'The Free Lances',
        'The Goldbound',
        'The Broken Shields',
        'The Paid Steel',
        'The Contract Killers',
        'The Iron Oath',
        'The Sellswords',
      );
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback === 18) {
    text('  ');
    s.ran_traitman += either(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100);
    text(' ');
    s.ran_dex += random(1, 6);
    text(' ');
    s.ran_maxstamina += random(1, 6);
    text(' ');
    s.ran_willpower += random(1, 10);
    text(' ');
    s.ran_survival += random(1, 6);
    text(' ');
    s.ran_melee += random(5, 15);
    text(' ');
    s.ran_ranged += random(5, 15);
    text(' ');
    s.ran_traitwork += random(5, 10);
    text('  ');
    t.allowedpic = 2;
    text('  ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_domestic += random(5, 10);
      text(' ');
      s.ran_aca += random(5, 10);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.aback5 = either(
        'Rare books',
        'Money and gold',
        'Burglary',
        'Pick-pocketing',
        'Gemstones',
        'Slave documents',
        'pre-Severance relics',
        'Machinery',
        'Vechicles',
        'Ammunition',
        'Weaponry',
        'Valuable clothes',
      );
      text(' ');
      if (s.aback5 === 'Machinery' || s.aback5 === 'Vechicles') {
        text(' ');
        s.ran_tech += random(5, 25);
        text(' ');
        s.ran_traittech += either(0, 0, 0, 100, 65);
        text(' ');
      }
      text(' ');
      if (s.aback5 === 'Rare books') {
        text(' ');
        s.ran_aca += random(5, 25);
        text(' ');
        s.ran_traitnerd += either(0, 0, 0, 100, 0, 75);
        text(' ');
        s.ran_occult += random(0, 4);
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 === 3) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.ran_str += random(1, 15);
      text(' ');
      s.ran_maxstamina += random(1, 15);
      text(' ');
      s.ran_survival += random(15, 25);
      text(' ');
      s.ran_traitwild += either(0, 0, 100);
      text(' ');
      s.aback5 = either(
        'Pick-pocketing',
        'Money and gold',
        'Burglary',
        'Pick-pocketing',
        'Assembly scrap',
        'Scrap metal',
        'Hides and cloth',
        'Taking goods from markets',
        'Illicit gambling',
        'Con-artists',
        'Durasteel',
        'Valuable clothes',
      );
      text(' ');
      if (s.aback5 === 'Pick-pocketing') {
        text(' ');
        s.ran_dex += random(5, 25);
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 === 4) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_traitwork += random(10, 25);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.ran_tech += random(1, 15);
      text(' ');
      s.ran_survival -= random(1, 6);
      text(' ');
      s.ran_traittech += either(0, 0, 0, 0, 0, 80);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 5) {
      text(' ');
      s.ran_survival += random(5, 15);
      text(' ');
      s.ran_ranged += random(10, 35);
      text(' ');
      s.ran_melee += random(5, 20);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.ran_willpower += random(15, 25);
      text(' ');
      if (s.aback9 !== 3 && s.aback9 !== 12) {
        text(' ');
        s.ran_survival += random(10, 25);
        text(' ');
        s.ran_traitwild += either(0, 0, 0, 100);
        text(' ');
      } else {
        text(' ');
        s.ran_traitscav += either(0, 0, 0, 100);
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 === 6) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_dex += random(1, 15);
      text('  ');
      if (s.aback9 >= 8) {
        text(' ');
        s.ran_dex += 10;
        text(' ');
      } else {
        text(' ');
        s.ran_aca += 5;
        text(' ');
        s.ran_tech += 5;
        text(' ');
        s.ran_domestic += 5;
        text(' ');
      }
      text(' ');
      s.aback5 = either(
        "Didn't name themselves (specialty: pickpocketing)",
        "Didn't name themselves (specialty: burglary)",
        'The Westside Rats (specialty: robbery)',
        'The Everbrook Guild (specialty: pickpocketing)',
        'The Guild of the Silent Hand (specialty: homes of the nobility)',
        'The Gutter Runners (specialty: foodstuffs)',
        'The Travelling Merchants (specialty: everything)',
        'The Shadow Legion (specialty: fencing stolen goods)',
        'The Ishir Guild (specialty: pelts and rare animal resources)',
        "Watery Eyes' Children (specialty: pickpocketing)",
        'The Westside Runners (specialty: scrap, valuable metals)',
        'Emerald City (specialty: smuggling contraband)',
        'The White Guild (specialty: none)',
        'The Govinda Guild (specialty: religious paraphernalia)',
        'The Guild of The Two Moons (specialty: blackmail and information brokering)',
        'The Runners (specialty: burglary of noble estates)',
        'The Black Hawks (specialty: art and relic theft)',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 7) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_survival += random(1, 10);
      text(' ');
      s.ran_traitperf += either(0, 0, 0, 100);
      text(' ');
      s.ran_dex += random(10, 35);
      text(' ');
      s.ran_per += random(1, 35);
      text(' ');
      s.ran_charisma += random(5, 15);
      text(' ');
    }
    text('  ');
    if (s.aback3 >= 8) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_melee += random(1, 10);
      text(' ');
      s.ran_str += random(1, 10);
      text(' ');
      s.ran_maxstamina += random(5, 15);
      text(' ');
      s.ran_willpower += random(15, 25);
      text(' ');
      s.ran_dex += random(1, 25);
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback >= 19 && s.aback <= 21) {
    text(' ');
    s.ran_int += random(1, 6);
    text(' ');
    s.ran_str -= random(0, 6);
    text(' ');
    s.ran_admin += random(5, 10);
    text(' ');
    s.ran_willpower += random(15, 25);
    text(' ');
    s.ran_traitmat += either(0, 0, 15, 65, 70, 2, 5, 25);
    text(' ');
    s.ran_aca += random(1, 15);
    text(' ');
    s.ran_domestic += random(1, 15);
    text('  ');
    t.allowedpic = 3;
    text('  ');
    if (s.aback3 === 1) {
      text(' ');
      s.ran_admin += random(1, 6);
      text(' ');
      s.ran_traitperf += random(1, 45);
      text(' ');
      s.ran_traitwork += random(1, 95);
      text(' ');
      s.ran_int += random(1, 10);
      text(' ');
      s.ran_aca += random(1, 10);
      text(' ');
      s.ran_domestic += random(10, 15);
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_charisma += random(5, 15);
      text(' ');
      s.ran_per += random(5, 15);
      text(' ');
      t.what = either(
        "Monk's Cafe",
        'The Red Herring',
        'The Red Cup',
        'Coppa-Joe',
        'The Husky Cafe',
        "Elm's Coffee Shop",
        "Wander's Coffee",
        'The Steam & Bean',
        'Grinder’s Nook',
        'Old Lantern Brew',
        'The Rusty Mug',
        'Bark & Brew',
        'Harborline Coffee',
        'The Cozy Sparrow',
        'Morning Ember',
        'The Black Walnut',
        'Cinderbean Roastery',
        'Northlong Café',
        'Cafe Faquer',
        'The Whispering Cup',
        'Second Hearth Café',
        'Bleak Street Brew',
        'The Brewed Anvil',
        'Stonebridge Coffee',
        'Last Ember Café',
        'The Copper Fox',
        'Pilgrim’s Roast',
        'Parlor & Press',
        'The Slow Drip',
        'The Timber Cup',
        'Old Owl Coffeehouse',
        'Crimson Mug',
        'Clocktower Coffee',
        'The Hearthstone Café',
        'Blue Willow Brew',
        'Nightjar Coffee Co.',
        'The Broadleaf Café',
        'Three Lanterns Coffee',
        'Brew & Burrow',
        'Willowbrook Roasters',
        'The Quiet Forge Café',
      );
      text(' ');
      t.year = random(2479, 2489);
      text('  ');
      s.aback5 = t.what + ' (was shut down: ' + t.year + ')';
      text(' ');
    }
    text('  ');
    if (s.aback3 === 2) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(5, 15);
      text(' ');
      s.ran_traitwork += random(10, 25);
      text(' ');
      s.ran_aca += random(1, 15);
      text(' ');
      s.ran_tech += random(1, 15);
      text(' ');
      s.ran_survival -= random(1, 6);
      text(' ');
      s.ran_traittech += either(0, 0, 0, 0, 0, 80);
      text(' ');
      t.what = either(
        'Spices Galore',
        'The Ivardin Stew',
        'Prometheus Finest',
        'Amber Spice House',
        'The Saffron Shop',
        'Golden Mortar & Pestle',
        'Westside Spices',
        'The Redhaven Pinch',
        'Ikaanos Pepper Trading Co.',
        'The Whitehaven Clove',
        'Maiden Isles Spice Market',
        'Sunfire Seasonings',
        'The Merchant’s Blend',
        'Haalu Sand Aromatics',
        'Old Port Spice & Co.',
        'Cinnamon Docks',
        'Marrow & Mustard',
        'Silk Road Spicers',
        'The Salted Crown',
        'Bloom & Brine Spices',
      );
      text(' ');
      t.year = random(2479, 2489);
      text(' ');
      s.aback5 = t.what + ' (shut down: ' + t.year + ')';
      text(' ');
    }
    text('  ');
    if (s.aback3 === 3) {
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 5);
      text(' ');
      s.ran_traitwork += random(10, 25);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.ran_str += random(1, 15);
      text(' ');
      s.ran_survival += random(1, 10);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 4) {
      text(' ');
      s.ran_traitartisan += either(0, 0, 0, 100);
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_traitwork += random(10, 35);
      text(' ');
      s.ran_dex += random(1, 6);
      text(' ');
      s.ran_str += random(1, 6);
      text(' ');
      s.ran_ranged += random(5, 15);
      text(' ');
      s.ran_tech += random(5, 15);
      text(' ');
      s.ran_survival -= random(1, 6);
      text(' ');
      s.ran_traittech += either(0, 0, 0, 0, 0, 80);
      text(' ');
      t.what = either(
        'Iron & Ember Armory',
        'The Tempered Blade',
        'Westside Weaponsmiths',
        'Blacksteel Foundry',
        'Rook’s Armaments',
        'The Gilded Edge',
        'Westside Arsenal',
        'Kingsport Weapons Co.',
        'Barrowforge Arms',
        'The Rusted Forge',
        "Virax' Armory",
        'Dockside Cutlery',
        'The Silent Trigger',
        'Vanguard Weaponstore',
        'Old Town Bladehouse',
        'Marston Smithy',
        'The Iron Bastion Armory',
        'Gravepoint Arms',
        'Northwatch Forge',
        'The Severed Head',
      );
      text(' ');
      t.year = random(2479, 2489);
      text(' ');
      s.aback5 = t.what + ' (shut down: ' + t.year + ')';
      text(' ');
    }
    text('  ');
    if (s.aback3 === 5) {
      text(' ');
      s.ran_discipline += random(5, 10);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_traitwork += random(10, 25);
      text(' ');
      s.ran_tech += random(5, 15);
      text(' ');
      s.ran_traittech += either(0, 0, 0, 100);
      text(' ');
      s.ran_traitscav += either(0, 0, 0, 100);
      text('  ');
      s.aback5 = either(125000, 250000, 100000, 350000, 400000, 500000, 750000, 1000000);
      text(' ');
      if (s.aback5 >= 750000) {
        text(' ');
        s.ran_admin += 5;
        text(' ');
        s.ran_tech += 5;
        text(' ');
        s.ran_willpower += 5;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 === 6) {
      text(' ');
      s.ran_traitartisan += either(0, 0, 100);
      text(' ');
      s.ran_discipline += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_traitwork += random(10, 25);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.ran_tech += random(1, 15);
      text(' ');
      s.ran_aca += random(1, 15);
      text(' ');
      s.ran_traittech += either(0, 0, 0, 0, 0, 80);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 7) {
      text(' ');
      s.ran_discipline += random(15, 25);
      text(' ');
      s.ran_admin += random(1, 20);
      text(' ');
      s.ran_traitwork += random(10, 25);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.ran_aca += random(1, 15);
      text(' ');
      s.ran_per += random(1, 25);
      text(' ');
      s.ran_dancing += random(1, 25);
      text(' ');
      s.ran_charisma += random(1, 25);
      text(' ');
      s.ran_survival -= random(1, 6);
      text(' ');
      s.ran_traitstarlet += either(0, 0, 0, 0, 0, 100);
      text(' ');
      t.what = either(
        'The Drunken Drake (location: Westside, shut down in 2479)',
        'Red Lantern Tavern (location: Westside, shut down in 2486)',
        'The Broken Mug (location: Myrdalen, shut down in 2480)',
        "Chancellor's Rest (location: Hamilton Square, shut down in 2485)",
        'The Sleeping Traveller (location: Westside Heights, shut down in 2486)',
        "Emperor's Tavern (location: Redhaven, shut down in 2484)",
        "The Fisherman's Keg (location: South Redhaven, shut down in 2482)",
        'The Old Barrel (location: Marston Avenue, shut down in 2480)',
        "Crow's Rest (location: Crow's End, shut down in 2488)",
        'Redhaven Ale House (location: Redhaven, taken over by Mr. Furry in 2472)',
        'The Singing Siren (location: Upper Whitehaven, still operational)',
        'Westgate Alehouse (location: Westside, still operational)',
        'The Rusty Anchor (location: The Docks, shut down in 2483)',
        'Tancred Bar (location: Hamilton Square, shut down in 2487)',
        'The Howling Wolf Inn (location: outskirts, destroyed in 2485)',
        'Bellemme Tavern (location: country side, destroyed in 2486)',
        'The Crooked Crown Inn (location: Retford, still operational)',
        'Dockside Drunkard (location: The Docks, still operational)',
        'The Velvet Barrel (location: Eate, still operational)',
        'The Last Hearth Inn (location: New Paris country side, still operational)',
      );
      text(' ');
      s.aback5 = t.what;
      text(' ');
      if (s.aback5 === 'Redhaven Ale House (location: Redhaven, taken over by Mr. Furry in 2472)') {
        s.aage = random(27, 32);
        s.alast = 'Jefferson';
        t.newalast = 'Jefferson';
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 === 8) {
      text(' ');
      s.ran_discipline += random(1, 6);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_int += random(5, 15);
      text(' ');
      s.ran_traitwork += random(1, 25);
      text(' ');
      s.ran_aca += random(15, 35);
      text(' ');
      s.ran_tech += random(1, 10);
      text(' ');
      s.ran_survival -= random(1, 6);
      text(' ');
      s.ran_traitnerd += either(0, 0, 0, 0, 0, 100);
      text(' ');
      s.ran_traittrad += either(0, 0, 0, 0, 0, 100);
      text(' ');
      s.ran_traittech += either(0, 0, 0, 0, 0, 100);
      text(' ');
      s.ran_occult += random(0, 10);
      text(' ');
      s.aback5 = either(
        'The Inkbound Archive (location: Westside)',
        'Westside Book & Quill (location: Whitehaven)',
        'The Sable Page (location: Whitehaven)',
        'Marson Books (location: Whitehaven)',
        'Simple Books (location: Westside)',
        'Whitehaven Archives (location: Whitehaven)',
        'The Holler Library (location: Westside)',
        'Moonlit Manuscripts (location: Whitehaven)',
        'The Dust & Ink Bookshop (location: Redhaven)',
        'Blackwood Stacks (location: Emerald City)',
        'The Gilded Codex (location: Crystal Heights)',
        'Whitehaven Scholarium (location: The Docks)',
        'The Hidden Shelf (location: Redhaven)',
        'Paper & Paradox Books (location: South Redhaven)',
        'The Bound Word (location: Hamilton Square)',
        'Ember Bookstore (location: Amber Mall)',
        'The Reading (location: Marston Avenue)',
        "Seventh Verse Books (location: Crow's End)",
        "The Archivist’s Rest (location: Crown's End)",
        'Quill & Candle Books (location: Hamilton Square)',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 9) {
      text(' ');
      s.ran_traitartisan += either(0, 0, 0, 100);
      text(' ');
      s.ran_discipline += random(5, 25);
      text(' ');
      s.ran_admin += random(1, 15);
      text(' ');
      s.ran_traitwork += either(0, 0, 25, 0, 100);
      text(' ');
      s.ran_str += random(1, 6);
      text(' ');
      s.ran_tech += random(10, 25);
      text(' ');
      s.ran_survival -= random(1, 6);
      text(' ');
      s.ran_traittech += either(0, 0, 0, 0, 0, 100);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 10) {
      text(' ');
      s.ran_discipline += random(5, 10);
      text(' ');
      s.ran_admin += random(1, 15);
      text(' ');
      s.ran_traitwork += random(20, 65);
      text(' ');
      s.ran_domestic += random(10, 35);
      text(' ');
      s.ran_tech += random(1, 15);
      text(' ');
      s.ran_survival -= random(1, 6);
      text(' ');
      s.ran_maxstamina += random(5, 15);
      text(' ');
      s.aback5 = either(
        'Golden Crust Bakery (location: Westside)',
        'The Rising Loaf (location: Redhaven)',
        'Sweet Westside Bakery (location: Westside)',
        'Westside Oven & Hearth (location: Westside)',
        'The Flour & Fig (location: South Redhaven)',
        'Morning Brioche House (location: Hamilton Square)',
        'Centralbageriet (location: Myrdalen)',
        'Sunrise Pastry Co. (location: Crystal Hills)',
        'Whitehaven Bakery (location: Whitehaven)',
        'Old Town Bakehouse (location: South Redhaven)',
        'The Sugar Wheel (location: Redhaven)',
        'Westside Bakery (location: Westside)',
        "The Crusty King (location: Crow's End)",
        'The Buns of Redhaven (location: Redhaven)',
        'Dough house (location: Docks)',
        'Dust & Dough Bakery (location: Westside)',
        'The Velvet Bun (location: Crystal Hills)',
        'Westgate Breadworks (location: Westside)',
        'Anderson Bakery (location: Westside)',
        'Sunlit Oven Bakery (location: Hamilton Square)',
      );
      text(' ');
      if (s.aback5 === 'Centralbageriet (location: Myrdalen)') {
        s.alast = 'Johansson';
        t.newalast = 'Johansson';
      }
      text(' ');
      if (s.aback5 === 'Anderson Bakery (location: Westside)') {
        s.alast = 'Anderson';
        t.newalast = 'Anderson';
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 === 11) {
      text(' ');
      s.ran_traitartisan += either(0, 0, 100);
      text(' ');
      s.ran_discipline += random(5, 10);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_charisma += random(10, 25);
      text(' ');
      s.ran_aca += random(1, 6);
      text(' ');
      s.ran_tech += random(1, 6);
      text(' ');
      s.ran_survival -= random(1, 6);
      text(' ');
      s.ran_traitextro += random(0, 100);
      text(' ');
      s.aback5 = either(
        'Thread & Needle (location: Westside)',
        'Westside Tailoring House (location: Westside)',
        "The Velvet Stitch (location: Crow's End)",
        'Ironloom Apparel (location: Hamilton Square)',
        'The Draped Crown (location: Hamilton Square)',
        'Silk & Stone Outfitters (location: Westside)',
        'Old Town Clothiers (location: South Redhaven)',
        'The Indigo Wardrobe (location: Hamilton Square)',
        'Emberthread Garments (location: Hamilton Square)',
        'The Fine Seam (location: Amber Mall)',
        'Westside Attire Co. (location: Westside)',
        'The Elegance (location: Crystal Hills)',
        'Blackneedle (location: Redhaven)',
        'The Golden Hem (location: Amber Mall)',
        'Rook & Ribbon Clothing (location: Westside)',
        'The Common Thread (location: Marston Avenue)',
        'Stitch & Steel Apparel (location: The Docks)',
        'Moonweave Tailors (location: Redhaven)',
        'Ralph Lauren (location: Crystal Heights)',
        'Azure Fashion House (location: Amber Mall)',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 >= 2) {
      text(' ');
      if (s.aback9 >= 7) {
        text(' ');
        if (s.aback3 === 8) {
          text('  ');
          s.ran_occult += random(0, 5);
          text(' ');
        }
        text(' ');
        s.ran_admin += 5;
        text(' ');
        s.ran_traitwork += 15;
        text(' ');
        s.ran_traitperf += either(0, 0, 100, 75, 0, 50);
        text(' ');
        s.ran_int += 2;
        text(' ');
      } else {
        text(' ');
        s.ran_ranged += either(0, 0, 5, 15, 10, 2);
        text(' ');
        s.ran_melee += either(0, 0, 5, 15, 10, 2);
        text(' ');
        s.ran_aca += either(0, 0, 5, 15, 10, 2);
        text(' ');
        s.ran_survival += either(0, 0, 5, 15, 10, 2);
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text('   ');
  if (s.aback === 22) {
    text('  ');
    t.allowedpic = 3;
    text(' ');
    s.ran_discipline += random(5, 15);
    text(' ');
    s.ran_charisma += random(5, 15);
    text(' ');
    s.ran_int += random(1, 10);
    text(' ');
    s.ran_admin += random(15, 25);
    text(' ');
    s.ran_willpower += random(15, 25);
    text(' ');
    s.ran_aca += random(1, 20);
    text(' ');
    s.ran_domestic += random(1, 10);
    text(' ');
    s.ran_med += random(1, 20);
    text(' ');
    s.ran_traitwork += either(0, 0, 100);
    text(' ');
    s.ran_traitperf += either(0, 6, 10, 0, 20, 100);
    text(' ');
    s.ran_traitmat += either(0, 0, 0, 0, 0, 70, 100);
    text('  ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_int += random(1, 10);
      text(' ');
      s.ran_garden += random(5, 20);
      text(' ');
      s.ran_admin += random(5, 10);
      text(' ');
      s.ran_aca += random(15, 25);
      text(' ');
      s.ran_survival += random(1, 10);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 3) {
      text(' ');
      s.ran_int += random(1, 10);
      text(' ');
      s.ran_aca += random(15, 40);
      text(' ');
      s.ran_willpower += random(15, 25);
      text(' ');
      s.ran_traitnerd += random(45, 95);
      text(' ');
      s.ran_traittrad += either(0, 100, 90, 0);
      text(' ');
      s.ran_occult += random(0, 3);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 4) {
      text(' ');
      s.ran_traitartisan += either(0, 0, 100);
      text(' ');
      s.ran_int += random(1, 10);
      text(' ');
      s.ran_admin += random(5, 10);
      text(' ');
      s.ran_willpower += random(15, 25);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 5) {
      text(' ');
      s.ran_traitartisan += either(0, 0, 100);
      text(' ');
      s.ran_int += random(1, 10);
      text(' ');
      s.ran_admin += random(5, 10);
      text(' ');
      s.ran_willpower += random(15, 25);
      text(' ');
      s.aback5 = either(
        'Slave apparel',
        'Exotic slave harnesses',
        'Boots and other footwear',
        'Clothing details',
        'Headgear',
        'Gloves',
        'Armbands',
        'Leather clothes',
        'Leather crafts',
        'Leather wall hangings',
        'Luxury boots',
      );
      text(' ');
      if (s.aback5 === 'Slave apparel' || s.aback5 === 'Exotic slave harnesses') {
        text(' ');
        s.ran_likesadist += random(5, 15);
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 === 6) {
      text(' ');
      s.ran_int += random(1, 10);
      text(' ');
      s.ran_survival += random(5, 10);
      text(' ');
      s.ran_willpower += random(15, 25);
      text(' ');
      s.aback5 = either(
        'Charuk eggs',
        'Insects',
        'Medium-sized animals',
        'Beryll apes',
        'Noxipedes',
        'Wrool cats',
        'Large insects',
        'Wrool cat cubs',
        'Young baneclaws',
        'Chanoga wasps',
        'Sea creatures',
      );
      text('  ');
      if (s.aback9 >= 8) {
        text(' ');
        s.ran_str += 6;
        text(' ');
        s.ran_survival += 10;
        text(' ');
        s.ran_traitwild += either(100, 0, 0);
        text(' ');
      } else {
        text(' ');
        s.ran_traitacti += either(0, 0, 0, 0, 100);
        text(' ');
        // @ts-ignore -- original content bug: Left side of comma operator is unused and has no side effects.
        s.ran_aca += (5, 10);
        text(' ');
        // @ts-ignore -- original content bug: Left side of comma operator is unused and has no side effects.
        s.ran_tech += (5, 10);
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 === 7) {
      text(' ');
      s.ran_int += random(5, 15);
      text(' ');
      s.ran_tech += random(5, 20);
      text(' ');
      s.ran_med += random(20, 40);
      text(' ');
      s.ran_kind += random(5, 20);
      text(' ');
      s.ran_charisma += random(1, 10);
      text(' ');
      s.ran_admin += random(5, 20);
      text(' ');
      s.ran_willpower += random(5, 25);
      text(' ');
      s.ran_prest += s.aback9;
      text(' ');
      s.ran_traittech += either(0, 0, 0, 0, 80, 100);
      text('  ');
      if (s.aback9 >= 9) {
        text(' ');
        s.ran_prest += 5;
        text(' ');
        s.ran_med += 5;
        text(' ');
        s.ran_willpower += 7;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 >= 8) {
      text(' ');
      s.ran_charisma += random(1, 10);
      text(' ');
      s.ran_aca += random(1, 10);
      text(' ');
      s.ran_tech += random(1, 10);
      text(' ');
      s.ran_med += random(1, 10);
      text(' ');
      s.ran_per += random(1, 10);
      text(' ');
      s.ran_garden += random(1, 10);
      text(' ');
      s.ran_int += random(1, 10);
      text(' ');
      s.ran_admin += random(5, 40);
      text(' ');
      s.ran_willpower += random(15, 25);
      text('  ');
      s.aback5 = either(
        "Dunner's General Store (Lake City)",
        'Lake Wholesales (Lake City)',
        'Dowager General Store (Lake City)',
        'Harper’s Goods & Supply (New Paris)',
        'Old Wharf General Store (Lake City)',
        'Marlin Tradehouse (Lake City)',
        'Northbank Provisions (Between Ivardin and LC)',
        'Common Goods Exchange (Lake City)',
        'Riverside Supply Co. (Lake City)',
        'Bell & Barrel General Store (Ivardin)',
        'Eastgate Traders (Dakon)',
        'Grey Market Goods (Ivardin)',
        'Anchorpoint Supplies (Lake City)',
        'The Daily Stockpile (Timber Cove)',
        'Bridgeway General Goods (Lake City)',
        'Hakusan Provisions (Lake City)',
        'Ivardin Supply House (Ivardin)',
        'Dockhand’s General Store (New Paris)',
        'Timber Cove Trades',
      );
      text(' ');
      if (
        s.aback5 === 'Bell & Barrel General Store (Ivardin)' ||
        s.aback5 === 'Ivardin Supply House (Ivardin)' ||
        s.aback5 === 'Grey Market Goods (Ivardin)'
      ) {
        text(' ');
        s.ran_traitjaded += random(5, 15);
        text(' ');
        s.ran_dex += random(5, 15);
        text(' ');
        s.ran_melee += random(5, 15);
        text(' ');
        s.ran_willpower += random(5, 15);
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback >= 23 && s.aback <= 25) {
    text(' ');
    s.ran_domestic += random(10, 25);
    text(' ');
    s.ran_admin += random(10, 25);
    text(' ');
    s.ran_maxstamina += random(5, 25);
    text(' ');
    s.ran_traitmat += either(90, 100, 0, 0, 0);
    text(' ');
    s.ran_traitdom += either(90, 100, 0, 0, 0, 0);
    text(' ');
    s.ran_aca += random(5, 15);
    text(' ');
    s.ran_tech += random(5, 10);
    text(' ');
    s.ran_str += random(1, 10);
    text(' ');
    s.ran_med += random(0, 6);
    text(' ');
    s.ran_willpower += random(5, 25);
    text(' ');
    s.ran_prest += either(0, 0, 5, 10, 15);
    text(' ');
    s.ran_charisma += random(1, 10);
    text(' ');
    s.ran_garden += random(5, 10);
    text(' ');
    s.ran_discipline += random(5, 10);
    text('  ');
    if (s.aback3 <= 3) {
      text(' ');
      s.ran_survival += random(5, 15);
      text(' ');
      s.ran_str += random(5, 20);
      text(' ');
      s.ran_med += random(1, 10);
      text(' ');
      s.ran_kind += random(1, 6);
      text(' ');
      s.ran_melee += random(1, 6);
      text(' ');
      s.ran_maxstamina += random(5, 20);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 4) {
      text(' ');
      s.ran_discipline += random(5, 10);
      text(' ');
      s.ran_survival += random(5, 10);
      text(' ');
      s.ran_str += random(5, 10);
      text(' ');
      s.ran_med += random(1, 6);
      text(' ');
      s.ran_traitwork += random(5, 95);
      text(' ');
      s.ran_garden += random(5, 25);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 5 || s.aback3 === 6 || s.aback3 === 7) {
      text(' ');
      s.ran_discipline += random(1, 10);
      text(' ');
      s.ran_survival += random(1, 10);
      text(' ');
      s.ran_dex += random(5, 10);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_traitwork += random(5, 95);
      text(' ');
      s.ran_garden += random(5, 15);
      text(' ');
    }
    text('  ');
    if (s.aback3 >= 8) {
      text(' ');
      s.ran_maxstamina += random(5, 15);
      text(' ');
      s.ran_discipline += random(5, 10);
      text(' ');
      s.ran_admin += random(5, 10);
      text(' ');
      s.ran_str += random(5, 10);
      text(' ');
      s.ran_dex += random(1, 6);
      text(' ');
      s.ran_traitwork += random(5, 95);
      text(' ');
      s.ran_garden += random(5, 20);
      text(' ');
    }
    text('  ');
    if (s.aback9 >= 9) {
      text(' ');
      s.ran_prest += 5;
      text(' ');
      s.ran_admin += 5;
      text(' ');
      s.ran_willpower += 5;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback >= 26 && s.aback <= 29) {
    text('  ');
    t.allowedpic = 3;
    text(' ');
    s.ran_acro += random(5, 10);
    text(' ');
    s.ran_dancing += random(5, 10);
    text(' ');
    s.ran_per += random(5, 10);
    text(' ');
    s.ran_discipline += random(5, 10);
    text(' ');
    s.ran_admin += random(10, 25);
    text(' ');
    s.ran_prest += random(5, 25);
    text(' ');
    s.ran_int += random(5, 25);
    text(' ');
    s.ran_aca += random(5, 25);
    text(' ');
    s.ran_charisma += random(5, 15);
    text(' ');
    s.ran_beauty += random(1, 6);
    text(' ');
    s.ran_willpower += random(5, 25);
    text(' ');
    s.ran_traitmat += either(0, 0, 0, 100);
    text(' ');
    s.ran_traitwork += either(0, 0, 0, 100);
    text(' ');
    s.ran_traitperf += either(0, 0, 0, 100);
    text(' ');
    s.ran_traitjaded -= either(0, 0, 0, 10, 25);
    text(' ');
    s.ran_traitbrat += either(0, 0, 0, 100);
    text(' ');
    s.ran_traitsu = either(0, 0, 0, 0, 0, 0, 0, 75, 100);
    text(' ');
    s.ran_traitdom += either(0, 0, 0, 0, 10, 75, 100);
    text(' ');
    s.ran_traitadvoc += either(0, 0, 0, 100, 70);
    text(' ');
    if (s.aback9 >= 10) {
      s.ran_traitnobi = either(0, 50, 75);
    }
    text('  ');
    if (s.aback3 === 1) {
      text(' ');
      s.ran_kind -= random(0, 6);
      text(' ');
      s.ran_likesadist += random(1, 25);
      text(' ');
      if (s.asex === 1) {
        s.ran_pussyxp += random(5, 20);
      }
      text(' ');
      s.ran_str += random(5, 10);
      text(' ');
      s.ran_med += random(1, 10);
      text(' ');
      s.ran_traitmanhunter += either(0, 0, 0, 75, 100);
      text(' ');
      s.ran_traitdom += either(10, 0, 0, 25, 100);
      text(' ');
      s.ran_traitadvoc += either(0, 0, 0, 25, 100);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 2) {
      text(' ');
      s.ran_traitartisan += either(0, 0, 0, 100);
      text(' ');
      s.ran_traittech += either(0, 0, 0, 100);
      text(' ');
      s.ran_tech += random(5, 15);
      text(' ');
      s.ran_dex += random(1, 10);
      text(' ');
      s.ran_charisma += random(1, 6);
      text('  ');
      s.aback5 = either(
        'The Golden Vault',
        'The Gilded Anvil',
        'Aurum Atelier',
        'Crown & Carat',
        'The Sunforge House',
        'Vault of Emerald City',
        'The Radiant Crest',
        'New Paris Foundry',
        'The Whitehaven Smithy',
        'House of Puregold',
        'The Lustrous Forge',
        'The Auric Gallery',
        'The Chancellor’s Alloy',
        'The Gleaming House',
        'Redhaven Gold',
        'Sunfire Jewelworks',
        'The Regal Workshop',
        'Aurum & Ember',
        'The Gilded House',
        'The Precious Ring',
        'The Noble House',
        'The Velvet Goldsmith',
        'The Crownworks',
        'The Shining',
        'The Auric Chamber',
        'The Golden Sigil',
        'The Imperial Forge',
        'The Republic Mint',
        'The Aurum Exchange',
        'The Crowned Ember',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 3) {
      text(' ');
      s.ran_tech = random(0, 6);
      text(' ');
      s.ran_aca += random(5, 20);
      text(' ');
      s.ran_med += random(1, 10);
      text(' ');
      s.ran_traittrad += either(0, 0, 0, 0, 0, 0, 100);
      text(' ');
      s.ran_occult += random(0, 4);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 4) {
      text(' ');
      s.ran_traitartisan += either(0, 0, 0, 100);
      text(' ');
      s.ran_tech += random(5, 25);
      text(' ');
      s.ran_str += random(1, 10);
      text(' ');
      s.ran_dex += random(1, 10);
      text(' ');
      s.ran_traittech += either(0, 0, 0, 0, 75, 100);
      text(' ');
      s.aback5 = either(
        'IMS Ulthar (heavy battlecruiser, 4/4) (parts of)',
        'IMS Venator (corvette, 2/4, sank in 2487)',
        'IMS Dreadspire (gunboat, 1/4, sank in 2487)',
        'IMS Sovereign Tide (corvette, 2/4, sank in 2488)',
        'IMS Krishna (destroyer, 3/4, sank in 2486)',
        'IMS Stormbreaker (corvette, 2/4, still operational)',
        'IMS Dominion (heavy cruiser, 3/4, sank in 2487)',
        'IMS Virax (corvette, 2/4, sank in 2480)',
        'IMS Iron Tempest (gunboat, 1/4, still operational)',
        'The Parisian (gunboat, 1/4, still operational)',
        'Lovisa (merchant vessel, 3/4, still operational)',
        'Linnea (merchant vessel, 2/4, still operational)',
        'The Trident (private yacht, 1/4, sank in 2478)',
        'The Virgin Fang (private yacht, 2/4, still operational)',
        'The Hole (private yacht, 1/4, still operational)',
        'Ladaria (private yacht, 2/4, still operational)',
        'Emberea (private yacht, 1/4, sank in 2482)',
      );
      text(' ');
    }
    text('  ');
    if (s.aback3 === 5) {
      text(' ');
      s.ran_charisma += random(1, 6);
      text(' ');
      s.ran_dex += random(5, 10);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      s.ran_traitmat += either(0, 0, 0, 75, 100);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 6) {
      text(' ');
      s.ran_traitartisan += either(0, 0, 0, 100);
      text(' ');
      s.ran_traitwork += random(5, 35);
      text(' ');
      s.ran_charisma += random(5, 10);
      text(' ');
      s.ran_dex += random(5, 10);
      text(' ');
      s.ran_tech += random(1, 10);
      text(' ');
      s.ran_traitmat += either(0, 0, 0, 75, 100);
      text('  ');
      s.aback5 = either(250000, 500000, 750000, 1000000, 1200000, 1500000, 1750000, 2000000, 3000000, 4000000, 7500000);
      text(' ');
      if (s.aback5 >= 1200000) {
        s.aback9 = random(7, 12);
      }
      text(' ');
      if (s.aback5 >= 4000000) {
        s.aback9 = random(9, 12);
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 === 7) {
      text(' ');
      s.ran_aca += random(15, 45);
      text(' ');
      s.ran_tech += random(5, 15);
      text(' ');
      s.ran_traitnerd += either(0, 0, 0, 0, 75, 100);
      text(' ');
      s.ran_traitscav += either(0, 0, 0, 0, 75, 100);
      text(' ');
      s.ran_occult += random(5, 15);
      text('  ');
      t.nr1 = either(
        'The sacred',
        'The golden',
        'The unholy',
        'The ancient',
        'The silver-crested',
        'The gold-crested',
        'The diamond-encrusted',
        'The embryl-crested',
        'The copper',
        'The silver',
        'The pre-Severance',
        'The Great',
        'The',
        'The',
        'The brass',
        'The ivory',
        'The Cerulean',
        'The red',
        'The black',
        'The black',
        'The burning',
        'The defiling',
        'The Marvellous',
        'The Nightmare',
        'The Cursed',
      );
      text(' ');
      t.nr2 = either(
        'dildo',
        'collar',
        'oral gag',
        'book',
        'staff',
        'sword',
        'book',
        'statue',
        'dagger',
        'skull',
        'fragment',
        'helmet',
        'obelisk',
        'rifle',
        'carpet',
        'chalice',
        'vase',
        'trinket',
        'bracelet',
        'necklace',
        'ring',
        'trumpet',
        'chalice',
        'scepter',
        'figurine',
        'idol',
        'tiara',
        'carving',
        'Great Sword',
        'manuscript',
        'crown',
        'blade',
        'mace',
        'Diadem',
        'Pentastar',
        'Hexagram',
        'Pentacle',
      );
      text(' ');
      t.nr3 = either(
        'of Lesano',
        'of Darhassi',
        'of Ikaanos',
        'of Prometheus',
        'of Malice',
        'of Molly Paine',
        'of Virax',
        'of Virtue',
        'of Westside',
        'of Adem',
        'of Cydikar',
        'of Haalu',
        'of Kalmar',
        'of Pennsylvania',
        'of Adem',
        'of Esterházy',
        'of Grimvale',
        'of Rostok',
        'of Akron',
        'of Vetlanda',
        'of Euphoria',
        'of Moorhart',
        'of Carrowdore',
        'of Defiance',
        'of Najara',
        'of Darkmere',
        'of the Dengi King',
        'of the High Chancellor',
        'of Danmore',
        'of Velkor-Haz',
      );
      text(' ');
      s.aback5 = t.nr1 + ' ' + t.nr2 + ' ' + t.nr3;
      text(' ');
    }
    text('  ');
    if (s.aback3 === 8) {
      text(' ');
      s.ran_charisma += random(1, 15);
      text(' ');
      s.ran_beauty += random(1, 10);
      text(' ');
      s.ran_tech += random(1, 10);
      text(' ');
      s.ran_traitmat += either(0, 0, 0, 75, 100);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 9) {
      text(' ');
      s.ran_traitartisan += either(0, 0, 0, 100);
      text(' ');
      s.ran_maxstamina += random(0, 6);
      text(' ');
      s.ran_str += random(1, 10);
      text(' ');
      s.ran_dex += random(1, 10);
      text('  ');
      t.nr1 = either(
        'The stone',
        'The golden',
        'The large',
        'The silver-crested',
        'The gold-crested',
        'The stone',
        'The embryl-crested',
        'The Great',
        'The',
        'The stone',
        'The brass',
        'The ivory',
        'The Golden',
        'The red',
        'The black',
        'The white',
        'The purple',
        'The great',
        'The Marvellous',
        'The tall',
        'The ebony',
      );
      text(' ');
      t.nr2 = either(
        'dildo',
        'statue',
        'mantle piece',
        'statue',
        'ornament',
        'door',
        'garden',
        'statue',
        'rings',
        'pillars',
        'bridge',
        'obelisk',
        'obelisk',
        'statue',
      );
      text(' ');
      t.nr3 = either(
        'of Lesano',
        'of Whitehaven',
        'of Ikaanos',
        'of Prometheus',
        'of Westside',
        'of Bellemme',
        'of Virax',
        'of Redhaven',
        'of Westside',
        'of Adem',
        'of Crystal Heights',
        'of Crystal Hills',
        'of the Palace District',
        "of Crow's End",
        'of Adem',
        "of Crow's End",
        'of Hamilton Square',
        'of Rostok',
        'of Akron',
        'of Vetlanda',
        'of Euphoria',
        'of Moorhart',
        'of Retford',
        'of Defiance',
        'of Myrdalen',
        'of Marston Avenue',
        'of the lost Dengi King',
        'of the High Chancellor',
        'of Elidir',
        'of Harrow Island',
      );
      text(' ');
      s.aback5 = t.nr1 + ' ' + t.nr2 + ' ' + t.nr3;
      text(' ');
    }
    text('  ');
    if (s.aback3 === 10) {
      text(' ');
      s.ran_kind -= random(0, 6);
      text(' ');
      s.ran_int += random(5, 10);
      text(' ');
      s.ran_admin += random(1, 30);
      text(' ');
      s.ran_traitmat += either(0, 0, 0, 75, 100);
      text(' ');
      if (s.ran_traitnobi <= 0) {
        s.ran_traitnobi = either(0, 0, 0, 50);
      }
      text(' ');
    }
    text('  ');
    if (s.aback3 === 11) {
      text(' ');
      s.ran_aca += random(5, 25);
      text(' ');
      s.ran_tech += random(5, 10);
      text(' ');
      s.ran_str += random(5, 10);
      text(' ');
      s.ran_maxstamina += random(1, 10);
      text(' ');
      s.ran_traitmat += either(0, 0, 100);
      text(' ');
      s.aback5 = either(
        'House Cyker',
        'House Farlin',
        "The Merchant's Cove",
        'Ivardin Enterprises',
        'IC Hakusan Shipping',
        'Maiden Island Shipping',
        'Ikaanos Shipping',
        'Ikaanos Trade',
        'House Velstren',
        'House Morrowind',
        'Northbay Consortium',
        'Auric Tide Trading',
        'Vantrell & Sons Exchange',
        'The Seabound Company',
        'Ikaanian Meridian Guild',
        'House Jasper',
        'Redwake Commercial',
        'Harborlight Merchants',
        'Bluecurrent Trading House',
        'Ikaanos Freight & Co.',
        'House Kessarin',
        'Goldspire Maritime Union',
        'Everport Goods & Exchange',
        'Silverwake Importers',
        'Thalric Shipping Collective',
      );
      text(' ');
      if (s.aback5 === 'House Farlin') {
        text(' ');
        s.alast = 'Farlin';
        text(' ');
        t.newalast = 'Farlin';
        text(' ');
        s.ran_traitnobi = 50;
        text(' ');
      }
      text(' ');
      if (s.aback5 === 'House Velstren') {
        text(' ');
        s.alast = 'Velstren';
        text(' ');
        t.newalast = 'Velstren';
        text(' ');
      }
      text(' ');
      if (s.aback5 === 'House Kessarin') {
        text(' ');
        s.alast = 'Kessarin';
        text(' ');
        t.newalast = 'Kessarin';
        text(' ');
        s.ran_traitnobi = 50;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aback9 >= 8) {
      s.ran_prest += 5;
      s.ran_willpower += 5;
    }
    text(' ');
    if (s.aback9 >= 10) {
      s.ran_prest += 25;
    }
    text(' ');
    if (s.ran_traitnobi >= 51) {
      s.ran_prest += 25;
    }
    text(' ');
  }
  text('   ');
  if (s.aback === 30) {
    text(' ');
    s.ran_med += random(10, 20);
    text(' ');
    s.ran_aca += random(10, 20);
    text(' ');
    s.ran_tech += random(10, 20);
    text(' ');
    s.ran_int += random(10, 20);
    text(' ');
    s.ran_kind += random(5, 10);
    text(' ');
    s.ran_discipline += random(15, 20);
    text(' ');
    s.ran_prest += random(5, 15);
    text(' ');
    s.ran_willpower += random(10, 20);
    text('  ');
    t.allowedpic = 3;
    text('  ');
    if (s.aback9 <= 5) {
      text(' ');
      s.ran_med += random(25, 40);
      text(' ');
      s.ran_aca += random(5, 10);
      text(' ');
      s.ran_tech += random(10, 20);
      text(' ');
      s.ran_int += random(5, 20);
      text(' ');
      s.ran_kind += random(10, 15);
      text(' ');
      s.ran_occult += random(0, 3);
      text('  ');
    } else if (s.aback9 <= 6) {
      text(' ');
      s.ran_ranged += random(10, 20);
      text(' ');
      s.ran_melee += random(10, 20);
      text(' ');
      s.ran_traitwarrior += either(0, 0, 0, 100);
      text(' ');
      s.ran_traitbrawler += either(0, 0, 0, 100);
      text(' ');
      s.ran_traitcrack += either(0, 0, 0, 100);
      text(' ');
      s.ran_traitweapon = either(0, 0, 0, 1, 4, 2);
      text(' ');
      s.aback5 = either(
        'Skyguard militia',
        'Private army',
        'House Cyker militia',
        'Great House militia',
        'Bounty Hunter',
        'Mercenary',
        'Caravan guard',
        'Black Guard',
      );
      text(' ');
      if (s.aback5 === 'Black Guard') {
        text(' ');
        s.ran_ranged += 20;
        text(' ');
        s.ran_melee += 20;
        text(' ');
      }
      text('  ');
    } else if (s.aback9 <= 8) {
      text(' ');
      s.ran_aca += random(15, 30);
      text(' ');
      s.ran_tech += random(10, 30);
      text(' ');
      s.ran_traitnerd += either(0, 0, 0, 100);
      text(' ');
      s.ran_traittech += either(0, 0, 0, 100);
      text('  ');
    } else if (s.aback9 <= 10) {
      text(' ');
      s.ran_ranged += random(10, 20);
      text(' ');
      s.ran_melee += random(10, 20);
      text(' ');
      s.ran_traitwild += either(0, 0, 100);
      text(' ');
      s.ran_survival += random(25, 60);
      text(' ');
      s.ran_traitacti += either(0, 0, 0, 100);
      text(' ');
      s.aback5 = either(
        'Glorified pelt hunter',
        'Monster tracker',
        'Specimen collector',
        'Cartographer',
        'Expedition Leader',
        'Frontier Marshal',
        'Survey Corps Officer',
        'Pathfinder Captain',
        'Outrider Captain',
        'Warden of the Wilds',
      );
      text(' ');
      if (s.aback5 === 'Warden of the Wilds') {
        text(' ');
        s.ran_traitacti = 100;
        text(' ');
      }
      text('  ');
    } else {
      text(' ');
      s.ran_ranged += random(10, 20);
      text(' ');
      s.ran_melee += random(10, 20);
      text(' ');
      s.ran_survival += random(10, 20);
      text(' ');
      s.ran_willpower += random(10, 20);
      text(' ');
      s.ran_traitperf = either(0, 40, 50);
      text(' ');
      s.ran_traitcrack += either(0, 0, 0, 0, 100);
      text(' ');
      s.ran_str += random(10, 20);
      text(' ');
      s.ran_maxstamina += random(10, 20);
      text(' ');
      s.ran_dex += random(10, 20);
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback === 31) {
    text(' ');
    s.ran_aca += random(5, 10);
    text(' ');
    s.ran_tech += random(20, 25);
    text(' ');
    s.ran_int += random(10, 25);
    text(' ');
    s.ran_discipline += random(15, 20);
    text(' ');
    s.ran_prest += random(5, 15);
    text(' ');
    s.ran_willpower += random(10, 20);
    text(' ');
    s.ran_occult += random(0, 3);
    text('  ');
    t.allowedpic = 3;
    text(' ');
    s.aback10 = either(
      'Repaired space ships',
      'USS Seneca (maintenance)',
      'Fusion reactor maintenance',
      'Computer hardware',
      'Computer software',
      'Industrial tech',
      'Education (high science)',
      'Astrophysics research',
      'Quantum mechanics',
      'General physics',
      'Bioengineering',
      'Genetic research',
      'Pharmaceutical development',
      'Cybernetics',
      'High tech weapons',
      'Plasma rifle development',
      'AI maintenance',
      'High engineering',
      'Nanotechnology',
      'Materials science',
      'Energy systems design',
      'Atmospheric studies',
      'Planetary geology',
      'Xenobiology',
      'Medical research',
      'Neural interface tech',
      'Advanced diagnostics',
    );
    text(' ');
    if (s.aback10 === 'Medical research') {
      text(' ');
      s.ran_med += random(1, 12);
      text(' ');
    }
    text('  ');
    if (s.aback9 <= 6) {
      text(' ');
      if (s.aback10 === 'Xenobiology' || s.aback10 === 'Quantum mechanics') {
        text(' ');
        s.ran_occult += random(1, 10);
        text(' ');
      }
      text(' ');
      if (s.aback10 === 'Medical research') {
        text(' ');
        s.ran_med += random(10, 25);
        text(' ');
      }
      text(' ');
      if (s.aback10 === 'Plasma rifle development' || s.aback5 === 'High tech weapons') {
        text(' ');
        s.ran_ranged += random(10, 25);
        text(' ');
      }
      text(' ');
      s.ran_discipline += random(15, 20);
      text(' ');
      s.ran_aca += random(5, 10);
      text(' ');
      s.ran_tech += random(20, 45);
      text(' ');
      s.ran_int += random(5, 20);
      text(' ');
      s.ran_traitwork += random(10, 85);
      text(' ');
      s.ran_traitperf += random(10, 85);
      text(' ');
      s.ran_traitnerd += either(0, 0, 0, 100);
      text(' ');
      s.ran_traittech += either(0, 0, 100);
      text('  ');
    } else if (s.aback9 <= 7) {
      text(' ');
      s.ran_per += random(20, 40);
      text(' ');
      s.ran_dancing += random(10, 20);
      text(' ');
      s.ran_traitstarlet += either(0, 0, 100);
      text(' ');
      s.ran_traitextro += either(50, 50, 100);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.ran_kind += random(1, 15);
      text(' ');
      s.aback5 = either(
        'Erotic dancer',
        'Dancer',
        'Musician',
        'Musician',
        'Stand-up comedian',
        'Actor',
        'Travelling performer',
      );
      text(' ');
      if (s.aback5 === 'Stand-up comedian') {
        text(' ');
        s.ran_traitjester += either(0, 0, 100);
        text(' ');
        s.ran_kind += 10;
        text(' ');
      }
      text(' ');
      if (s.aback5 === 'Erotic dancer') {
        text(' ');
        s.ran_traitperv += either(0, 0, 100);
        text(' ');
        s.ran_likesadist += random(10, 25);
        text(' ');
      }
      text(' ');
      if (s.aback5 === 'Musician') {
        text(' ');
        s.ran_traitmusic = either(0, 0, 1, 2, 3, 4);
        text(' ');
        s.ran_per += 10;
        text(' ');
      }
      text('  ');
    } else if (s.aback9 <= 8) {
      text(' ');
      s.ran_aca += random(15, 40);
      text(' ');
      s.ran_traitnerd += either(0, 0, 0, 100);
      text(' ');
      s.aback5 = either(
        "Earth's history",
        'Raanic history',
        'Geography',
        'Nature science',
        'General history',
        'Medieval history',
        'pre-Severance history',
      );
      text('  ');
    } else if (s.aback9 <= 10) {
      text(' ');
      s.ran_tech += random(10, 20);
      text(' ');
      s.ran_traitperf += random(10, 20);
      text(' ');
      s.ran_int += 5;
      text(' ');
      s.ran_discipline += random(15, 20);
      text(' ');
      s.ran_traitartisan += either(0, 0, 100);
      text(' ');
      s.ran_willpower += random(10, 20);
      text(' ');
      s.aback5 = either(
        'Carpenter',
        'Sculptor',
        'Blacksmith',
        'Goldsmith',
        'Tailor',
        'Weaponcraft',
        'Carpenter',
        'Leatherworker',
      );
      text(' ');
      if (s.aback5 === 'Goldsmith') {
        text(' ');
        s.ran_prest += 5;
        text(' ');
      }
      text('  ');
    } else {
      text(' ');
      s.ran_ranged += random(15, 20);
      text(' ');
      s.ran_melee += random(15, 20);
      text(' ');
      s.ran_str += random(10, 20);
      text(' ');
      s.ran_maxstamina += random(10, 20);
      text(' ');
      s.ran_dex += random(10, 20);
      text(' ');
      s.ran_survival += random(10, 20);
      text(' ');
      s.ran_willpower += random(10, 20);
      text(' ');
      s.ran_traitcrack += either(0, 0, 0, 0, 100);
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback === 32) {
    text(' ');
    s.ran_aca += random(14, 25);
    text(' ');
    s.ran_tech += random(5, 10);
    text(' ');
    s.ran_int += random(10, 25);
    text(' ');
    s.ran_discipline += random(10, 20);
    text(' ');
    s.ran_prest += random(5, 10);
    text(' ');
    s.ran_willpower += random(10, 20);
    text(' ');
    s.ran_occult += random(0, 3);
    text('  ');
    t.allowedpic = 3;
    text(' ');
    s.aback10 = either(
      'History',
      'Geography',
      'Political science',
      'Economics',
      'Philosophy',
      'Sociology',
      'Occult studies',
      'Anthropology',
      'Raanic history',
      'Raanic literature',
      'Cultural studies',
      'Archaeology',
      'Theology',
      "Earth's history",
      'post-Severance history',
      'Psychology',
      'Classical studies',
      'Urban studies',
      'Medieval history',
      'World War history',
      'Art history',
      'Historiography',
      'Regional studies',
      'Diplomatic studies',
      'Raanic, pre-historic cultures',
      'Archival research',
      'Comparative cultures',
    );
    text(' ');
    if (s.aback10 === 'Psychology') {
      text(' ');
      s.ran_willpower += random(5, 15);
      text(' ');
    }
    text('  ');
    if (s.aback9 <= 6) {
      text(' ');
      if (s.aback10 === 'Psychology') {
        text(' ');
        s.ran_willpower += random(10, 25);
        text(' ');
      }
      text(' ');
      if (s.aback10 === 'Occult studies') {
        text(' ');
        s.ran_occult += random(5, 20);
        text(' ');
      }
      text(' ');
      s.ran_discipline += random(5, 20);
      text(' ');
      s.ran_aca += random(25, 40);
      text(' ');
      s.ran_tech += random(1, 15);
      text(' ');
      s.ran_int += random(5, 20);
      text(' ');
      s.ran_traitperf += random(10, 85);
      text(' ');
      s.ran_traitnerd += either(0, 0, 0, 100);
      text('  ');
    } else if (s.aback9 <= 7) {
      text(' ');
      s.ran_per += random(20, 40);
      text(' ');
      s.ran_dancing += random(10, 20);
      text(' ');
      s.ran_traitstarlet += either(0, 0, 100);
      text(' ');
      s.ran_traitextro += either(50, 50, 100);
      text(' ');
      s.ran_dex += random(1, 15);
      text(' ');
      s.ran_kind += random(1, 15);
      text(' ');
      s.aback5 = either(
        'Erotic dancer',
        'Dancer',
        'Musician',
        'Musician',
        'Stand-up comedian',
        'Actor',
        'Travelling performer',
      );
      text(' ');
      if (s.aback5 === 'Stand-up comedian') {
        text(' ');
        s.ran_traitjester += either(0, 0, 100);
        text(' ');
        s.ran_kind += 10;
        text(' ');
      }
      text(' ');
      if (s.aback5 === 'Erotic dancer') {
        text(' ');
        s.ran_traitperv += either(0, 0, 100);
        text(' ');
        s.ran_likesadist += random(10, 25);
        text(' ');
      }
      text(' ');
      if (s.aback5 === 'Musician') {
        text(' ');
        s.ran_traitmusic = either(0, 0, 1, 2, 3, 4);
        text(' ');
        s.ran_per += 10;
        text(' ');
      }
      text('  ');
    } else if (s.aback9 <= 8) {
      text(' ');
      s.ran_tech += random(15, 40);
      text(' ');
      s.ran_traitnerd += either(0, 0, 0, 100);
      text(' ');
      s.ran_traittech += either(0, 0, 100);
      text(' ');
      s.aback5 = either(
        'Computer hardware',
        'Computer software',
        'Fusion engineering',
        'Industrial maintenance',
        'Industrial development',
        'Mathematics',
        'Nanotechnology',
      );
      text('  ');
    } else if (s.aback9 <= 10) {
      text(' ');
      s.ran_ranged += random(10, 20);
      text(' ');
      s.ran_melee += random(10, 20);
      text(' ');
      s.ran_traitwild += either(0, 0, 100);
      text(' ');
      s.ran_survival += random(25, 60);
      text(' ');
      s.ran_traitacti += either(0, 0, 0, 100);
      text(' ');
      s.aback5 = either(
        'Glorified pelt hunter',
        'Monster tracker',
        'Specimen collector',
        'Cartographer',
        'Expedition Leader',
        'Frontier Marshal',
        'Survey Corps Officer',
        'Pathfinder Captain',
        'Outrider Captain',
        'Warden of the Wilds',
      );
      text(' ');
      if (s.aback5 === 'Warden of the Wilds') {
        text(' ');
        s.ran_traitacti = 100;
        text(' ');
      }
      text('  ');
    } else {
      text(' ');
      s.ran_ranged += random(15, 20);
      text(' ');
      s.ran_melee += random(15, 20);
      text(' ');
      s.ran_str += random(10, 20);
      text(' ');
      s.ran_maxstamina += random(10, 20);
      text(' ');
      s.ran_dex += random(10, 20);
      text(' ');
      s.ran_survival += random(10, 20);
      text(' ');
      s.ran_willpower += random(10, 20);
      text(' ');
      s.ran_traitcrack += either(0, 0, 0, 0, 100);
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback === 33) {
    text(' ');
    s.ran_aca += random(15, 45);
    text(' ');
    s.ran_tech += random(5, 10);
    text(' ');
    s.ran_int += random(10, 35);
    text(' ');
    s.ran_discipline += random(10, 20);
    text(' ');
    s.ran_prest += random(5, 10);
    text(' ');
    s.ran_willpower += random(0, 10);
    text(' ');
    s.ran_traitjaded += random(5, 100);
    text(' ');
    s.ran_traitnerd += either(0, 0, 100);
    text(' ');
    s.ran_traitmat += either(0, 0, 0, 100);
    text(' ');
    s.ran_occult += random(0, 3);
    text('  ');
    t.allowedpic = 3;
    text(' ');
    s.aback10 = either(
      'History',
      'Geography',
      'Political science',
      'Economics',
      'Philosophy',
      'Sociology',
      'Anthropology',
      'Raanic history',
      'Raanic literature',
      'Cultural studies',
      'Archaeology',
      'Theology',
      "Earth's history",
      'post-Severance history',
      'Psychology',
      'Classical studies',
      'Urban studies',
      'Medieval history',
      'Occult studies',
      'World War history',
      'Art history',
      'Historiography',
      'Regional studies',
      'Diplomatic studies',
      'Raanic, pre-historic cultures',
      'Archival research',
      'Comparative cultures',
    );
    text(' ');
    if (s.aback10 === 'Psychology') {
      text(' ');
      s.ran_willpower += random(5, 15);
      text(' ');
    }
    text(' ');
    if (s.aback10 === 'Occult studies') {
      text(' ');
      s.ran_occult += random(5, 10);
      text(' ');
    }
    text('  ');
    s.aback4 = 43;
    text(' ');
    t.blockenslave = true;
    text(' ');
    s.aback7 = either(
      'Involvement with insurgents',
      'Dabbling in forbidden books',
      'Siding with rebels',
      'New Eden spies',
      'Funding New Eden during Borderwars',
      'Debt',
      'Father involved in cult (Red Tide)',
      'Father involved in cult (The Golden Dawn)',
      'Mother involved in cult (The Yellow Queen)',
      'Father involved in cult (The Blue Star)',
    );
    text(' ');
    if (s.aback7 === 'Mother involved in cult (The Yellow Queen)' && s.asex === 0) {
      text(' ');
      if (s.aback9 >= 8) {
        text(' ');
        s.ran_traitperv += either(0, 0, 0, 100);
        text(' ');
        s.ran_traitnymfo = 100;
        text(' ');
        s.ran_likesadist += random(0, 50);
        text(' ');
        s.ran_traitrel = 66;
        text(' ');
        s.ran_devotion += random(5, 26);
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback === 34) {
    text(' ');
    s.ran_ranged += random(25, 45);
    text(' ');
    s.ran_melee += random(25, 45);
    text(' ');
    s.ran_traitwarrior += either(0, 0, 0, 0, 5, 10, 15, 45, 100);
    text(' ');
    if (s.asex === 1) {
      text(' ');
      s.ran_str += random(15, 45);
      text(' ');
    } else {
      text(' ');
      s.ran_str += random(5, 25);
      text(' ');
    }
    text(' ');
    s.ran_tech += random(5, 10);
    text(' ');
    s.ran_maxstamina += random(10, 35);
    text(' ');
    s.ran_discipline += random(10, 20);
    text(' ');
    s.ran_prest += random(5, 25);
    text(' ');
    s.ran_warfame += random(5, 25);
    text(' ');
    s.ran_willpower += random(10, 40);
    text(' ');
    s.ran_traitjaded += either(0, 0, 10, 100);
    text('  ');
    t.allowedpic = 3;
    text(' ');
    include('RanMale2');
    text(' ');
    t.what = either(
      'Master Sergeant',
      'First Sergeant',
      'Sergeant Major',
      'First Lieutenant',
      'Captain',
      'Major',
      'Major',
      'Major',
      'Lieutenant Colonel',
      'Colonel',
      'Colonel',
      'Colonel',
      'Second Admiral',
      'General',
    );
    text(' ');
    s.aback5 = t.name2 + ' ' + s.alast + ' (' + t.what + ')';
    text('  ');
    s.aback10 = either(
      'Deserted',
      'Dishonorable discharge',
      'Killed in the Border Wars',
      'Fell in battle',
      'Declared missing in action',
      'Captured and never returned',
      'Executed for treason',
      'Forced into early retirement',
      'Discharged after political scandal',
      'Relieved of command',
      'Still active (shunned child)',
      'Still active (shunned child)',
      'Still active (shunned child)',
      'Promoted beyond competence and sidelined',
      'Assigned to a dead-end post',
      'Assassinated',
      'Died under mysterious circumstances',
      'Wounded and invalided out',
      'Resigned under pressure',
      'Exiled from service',
      'Blacklisted by the high command',
      'Turned raider-mercenary',
      'Defected to a rival power',
    );
    text(' ');
    if (t.what === 'General' || t.what === 'Second Admiral') {
      text(' ');
      s.ran_willpower += random(5, 15);
      text(' ');
      s.ran_prest += random(15, 45);
      text(' ');
    }
    text(' ');
    if (s.aback9 >= 9) {
      text(' ');
      s.ran_ranged -= 20;
      text(' ');
      s.ran_melee -= 20;
      text(' ');
    }
    text('  ');
    if (s.aback9 === 9) {
      text(' ');
      s.ran_kind += random(5, 15);
      text(' ');
      s.ran_per += random(10, 40);
      text(' ');
      s.ran_traitstarlet += random(10, 100);
      text(' ');
      s.ran_traitextro += random(10, 100);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 10) {
      text(' ');
      s.ran_kind += random(5, 15);
      text(' ');
      s.ran_aca += random(10, 40);
      text(' ');
      s.ran_traitnerd += random(10, 100);
      text(' ');
      s.ran_tech += random(10, 15);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 11) {
      text(' ');
      s.ran_kind += random(5, 10);
      text(' ');
      s.ran_survival += random(10, 40);
      text(' ');
      s.ran_garden += random(10, 20);
      text(' ');
      s.ran_traitwild += either(0, 0, 100);
      text(' ');
      s.ran_ranged += random(10, 15);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 12) {
      text(' ');
      s.ran_kind += random(5, 15);
      text(' ');
      s.ran_tech += random(10, 40);
      text(' ');
      s.ran_traitnerd += random(10, 100);
      text(' ');
      s.ran_traittech += either(0, 0, 100);
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback === 35 || s.aback === 36) {
    text(' ');
    s.ran_dancing += random(15, 35);
    text(' ');
    s.ran_acro += random(5, 35);
    text(' ');
    s.ran_aca += random(5, 35);
    text(' ');
    s.ran_willpower += random(15, 45);
    text(' ');
    s.ran_charisma += random(15, 35);
    text(' ');
    s.ran_beauty += random(15, 35);
    text(' ');
    s.ran_prest += random(15, 65);
    text(' ');
    s.ran_traitnobi = 50;
    text(' ');
    s.ran_traitmat += either(0, 100);
    text(' ');
    s.ran_traitextro += either(0, 100);
    text(' ');
    s.ran_traitsu += either(0, 100);
    text(' ');
    s.ran_traitbrat += either(0, 100);
    text(' ');
    s.ran_traitjaded += either(0, 0, 0, 20, 100);
    text(' ');
    if (s.aback9 <= 4) {
      text('  ');
      s.ran_traitperf = either(0, 0, 10);
      text(' ');
    }
    text('  ');
    t.allowedpic = 3;
    text(' ');
    t.who = either(
      'Kessarin',
      'Mali',
      'Aurelion',
      'Vaeltris',
      'Corvannis',
      'Iskandar',
      'Velkaris',
      'Thessarin',
      'Morvayne',
      'Calderis',
      'Orveth',
      'Selvarion',
      'Drakaris',
      'Valcoryn',
      'Embereth',
      'Nyvaris',
      'Caelthor',
      'Virexian',
      'Haldrith',
      'Montreval',
      'Decrion',
      'Silvaron',
      'Orynthas',
      'Barosyn',
      'Valkyros',
      'Nyxaris',
    );
    text(' ');
    s.alast = t.who;
    text(' ');
    t.newalast = t.who;
    text('  ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_kind -= 5;
      text(' ');
      s.ran_traitpure -= either(0, 0, 0, 20, 40);
      text(' ');
      s.ran_willpower += 5;
      text(' ');
      s.ran_discipline += 5;
      text(' ');
    }
    text('  ');
    if (s.aback3 === 3) {
      text(' ');
      s.ran_tech += random(1, 25);
      text(' ');
      s.ran_traitwork += random(0, 40);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 4) {
      text(' ');
      s.ran_charisma += random(1, 25);
      text(' ');
      s.ran_traitperf += random(0, 40);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 5) {
      text(' ');
      s.ran_tech += random(1, 25);
      text(' ');
      s.ran_traitperf += random(0, 70);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 6) {
      text(' ');
      s.ran_aca += random(1, 25);
      text(' ');
      s.ran_survival += random(1, 10);
      text(' ');
      s.ran_traitperf += random(0, 40);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 7) {
      text(' ');
      s.ran_tech += random(1, 25);
      text(' ');
      s.ran_survival += random(1, 15);
      text(' ');
      s.ran_garden += random(1, 25);
      text(' ');
      s.ran_traitperf += random(0, 40);
      text(' ');
      s.ran_traitwork += either(0, 0, 0, 100);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 8) {
      text(' ');
      s.ran_ranged += random(1, 55);
      text(' ');
      s.ran_melee += random(1, 10);
      text(' ');
      s.ran_kind += random(0, 6);
      text(' ');
      s.ran_traitwarrior += either(0, 0, 0, 100);
      text(' ');
    }
    text('  ');
    if (s.aback3 === 9) {
      text(' ');
      s.ran_charisma += random(1, 25);
      text(' ');
      s.ran_traitextro += random(0, 0, 80);
      text(' ');
      s.ran_traitperf += random(0, 80);
      text(' ');
    }
    text('  ');
    if (s.aback3 >= 10) {
      text(' ');
      s.ran_traitextro += random(0, 0, 100);
      text(' ');
      s.ran_charisma += random(1, 35);
      text(' ');
      s.ran_prest += random(1, 35);
      text(' ');
      s.ran_traitperf += random(0, 40);
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback === 37) {
    text(' ');
    s.aage = random(18, 26);
    text(' ');
    s.ran_willpower -= random(15, 25);
    text(' ');
    s.ran_discipline += random(5, 35);
    text(' ');
    s.ran_charisma += random(5, 35);
    text(' ');
    s.ran_med += random(5, 35);
    text(' ');
    s.ran_tech += random(5, 15);
    text(' ');
    s.ran_traitsub += either(0, 100);
    text(' ');
    s.ran_domestic += random(15, 35);
    text(' ');
    s.ran_traitwork += random(15, 95);
    text(' ');
    s.ran_traitjaded += random(15, 95);
    text(' ');
    s.ran_traitemo += either(0, 0, 100);
    text(' ');
    s.ran_pussyxp += either(0, 0, 35);
    text(' ');
    s.ran_oralxp += random(5, 65);
    text(' ');
    s.ran_int += random(5, 25);
    text(' ');
    s.ran_admin += random(5, 25);
    text(' ');
    s.ran_aca += random(5, 25);
    text(' ');
    s.ran_acro += random(15, 35);
    text(' ');
    s.ran_dancing += random(15, 35);
    text(' ');
    s.ran_per += random(5, 35);
    text(' ');
    s.ran_dex += random(15, 35);
    text(' ');
    s.ran_maxstamina += random(15, 35);
    text(' ');
    s.ran_garden += random(5, 15);
    text(' ');
    s.avalue += 8;
    text(' ');
    s.ran_prest += random(15, 35);
    text(' ');
    s.ran_likesadist += random(0, 25);
    text(' ');
    if (s.ran_likesadist >= 24) {
      s.ran_traitpain = 90;
    }
    text('  ');
    t.allowedpic = 3;
    text('   ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_aca += random(5, 35);
      text(' ');
      s.ran_int += random(5, 35);
      text('  ');
    } else if (s.aback3 === 3) {
      text(' ');
      s.ran_ranged += random(5, 35);
      text(' ');
      s.ran_maxstamina += random(5, 35);
      text('  ');
    } else if (s.aback3 === 4) {
      text(' ');
      s.ran_aca += random(5, 15);
      text(' ');
      s.ran_int += random(5, 35);
      text('  ');
    } else if (s.aback3 === 5) {
      text(' ');
      s.ran_traitartisan += either(0, 0, 100, 0);
      text(' ');
      s.ran_int += random(5, 15);
      text(' ');
      s.ran_admin += random(5, 15);
      text('  ');
    } else if (s.aback3 === 6) {
      text(' ');
      s.ran_willpower -= random(5, 35);
      text(' ');
      s.ran_kind -= random(5, 10);
      text('  ');
    } else if (s.aback3 === 7) {
      text(' ');
      s.ran_tech += random(5, 35);
      text(' ');
      s.ran_int += random(5, 35);
      text('  ');
    } else if (s.aback3 === 8) {
      text(' ');
      s.ran_med += random(5, 35);
      text(' ');
      s.ran_int += random(5, 35);
      text('  ');
    } else if (s.aback3 === 9) {
      text(' ');
      s.ran_pussyxp += random(5, 35);
      text(' ');
      s.ran_analxp += random(5, 35);
      text(' ');
      s.ran_oralxp += random(5, 35);
      text(' ');
      s.ran_likesadist += random(0, 25);
      text(' ');
      s.ran_traitpain += either(0, 0, 0, 0, 100);
      text(' ');
      s.ran_traitperv += either(0, 0, 0, 0, 100);
      text(' ');
      s.ran_traitsub += random(15, 95);
      text('  ');
    } else if (s.aback3 >= 10) {
      text(' ');
      s.ran_survival += random(5, 15);
      text(' ');
      s.ran_garden += random(5, 15);
      text(' ');
      s.ran_aca += random(5, 15);
      text(' ');
      s.ran_int += random(5, 15);
      text(' ');
    }
    text(' ');
    include('RanMale2');
    text(' ');
    s.aback5 = t.name2 + ' ' + t.surname2;
    text('  ');
    s.aback4 = 44;
    text(' ');
    t.blockenslave = true;
    text(' ');
  }
  if (s.aback === 38) {
    text(' ');
    s.ran_per += random(15, 25);
    text(' ');
    s.ran_dancing += random(15, 25);
    text(' ');
    s.ran_int += random(15, 25);
    text(' ');
    s.ran_tech += random(15, 25);
    text(' ');
    s.ran_discipline += random(15, 25);
    text('  ');
    t.allowedpic = 3;
    text('  ');
    if (s.gamblerdau === true) {
      text(' ');
      s.aback4 = 45;
      text(' ');
      t.blockenslave = true;
      text(' ');
      delete s.gamblerdau;
      text(' ');
    }
    text(' ');
    s.aback5 = random(500, 4000000);
    text(' ');
    s.aback10 = either(
      'Tobacco-Joe',
      'Malcom Hariwar',
      'Chimera',
      'Wantem',
      'Tabascus',
      'Bobby one-hand',
      'Loffe',
      'Tabernac',
      'St. James',
      'Eleven',
      'Fornighast',
      'Mildew James',
      'Red Jack',
      'Three-Fingers Cal',
      'Lucky Varro',
      'Silkhand Ren',
      'Grin Marlow',
      'Deadeye Vance',
      'Copper Ned',
      'Black Dice Rowan',
      'Half-Coin Jerek',
      'Whisper Finn',
      'Old Sixes',
      'Knucklebone Aris',
      'High Roll Harkin',
      'Silver Tellis',
      'Broken Deck Darius',
    );
    text('   ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_tech += random(5, 35);
      text(' ');
      s.ran_int += random(5, 35);
      text('  ');
    } else if (s.aback3 === 3) {
      text(' ');
      s.ran_ranged += random(5, 35);
      text(' ');
      s.ran_maxstamina += random(5, 25);
      text('  ');
    } else if (s.aback3 === 4) {
      text(' ');
      s.ran_aca += random(5, 15);
      text(' ');
      s.ran_int += random(5, 35);
      text(' ');
      s.ran_prest += random(5, 35);
      text('  ');
    } else if (s.aback3 === 5) {
      text(' ');
      s.ran_traitextro += random(5, 95);
      text(' ');
      s.ran_per += random(5, 15);
      text('  ');
    } else if (s.aback3 === 6) {
      text(' ');
      s.ran_ranged += random(5, 35);
      text(' ');
      s.ran_survival += random(5, 10);
      text(' ');
      s.ran_occult += random(0, 4);
      text('  ');
    } else if (s.aback3 === 7) {
      text(' ');
      s.ran_tech += random(5, 35);
      text(' ');
      s.ran_int += random(5, 35);
      text('  ');
    } else if (s.aback3 >= 8) {
      text(' ');
      s.ran_med += either(0, 25, 35);
      text(' ');
      s.ran_int += random(1, 35);
      text(' ');
      s.ran_discipline += random(1, 35);
      text(' ');
      s.ran_per += random(1, 30);
      text(' ');
      s.ran_acro += random(1, 30);
      text(' ');
    }
    text(' ');
  }
  if (s.aback === 39) {
    text(' ');
    s.ran_willpower += random(1, 25);
    text(' ');
    s.ran_admin += random(5, 45);
    text(' ');
    s.ran_int += random(5, 45);
    text(' ');
    s.ran_aca += random(5, 45);
    text(' ');
    s.ran_tech += random(5, 45);
    text(' ');
    s.ran_traitwork += either(0, 0, 100);
    text(' ');
    s.ran_traitperf += either(0, 0, 100);
    text(' ');
    s.ran_traitjaded += either(0, 0, 100);
    text(' ');
    s.ran_prest += random(1, 45);
    text(' ');
    s.aback4 = 46;
    text('  ');
    t.blockenslave = true;
    text('  ');
    t.allowedpic = 3;
    text('  ');
    if (s.aback9 <= 6) {
      text(' ');
      s.aage = random(18, 25);
      text('  ');
    } else {
      text(' ');
      s.ran_prest += 15;
      text(' ');
    }
    text('   ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_garden += random(5, 35);
      text('  ');
    } else if (s.aback3 === 3) {
      text(' ');
      s.ran_tech += random(5, 35);
      text('  ');
    } else if (s.aback3 === 4) {
      text(' ');
      s.ran_kind -= random(5, 15);
      text(' ');
      s.ran_likesadist += random(5, 35);
      text('  ');
    } else if (s.aback3 === 5) {
      text(' ');
      s.ran_discipline += random(5, 25);
      text(' ');
      s.ran_aca += random(5, 15);
      text('  ');
    } else if (s.aback3 === 6) {
      text(' ');
      s.ran_tech += random(5, 35);
      text('  ');
    } else if (s.aback3 === 7) {
      text(' ');
      s.ran_per += random(5, 35);
      text(' ');
      s.ran_dancing += random(5, 35);
      text(' ');
      s.ran_traitextro += either(0, 0, 50, 100);
      text('  ');
    } else if (s.aback3 >= 8) {
      text(' ');
      s.ran_med += either(0, 25, 35);
      text(' ');
      s.ran_int += random(1, 35);
      text(' ');
      s.ran_discipline += random(1, 35);
      text(' ');
      s.ran_aca += random(1, 30);
      text(' ');
      s.ran_maxstamina += random(1, 20);
      text(' ');
    }
    text(' ');
  }
  if (s.aback === 40) {
    text(' ');
    s.ran_traitmat += either(0, 0, 0, 0, 100);
    text(' ');
    s.ran_traitbrat += either(0, 0, 0, 0, 0, 100);
    text(' ');
    s.ran_willpower += random(1, 25);
    text(' ');
    s.ran_admin += random(5, 45);
    text(' ');
    s.ran_int += random(5, 25);
    text(' ');
    s.ran_aca += random(5, 35);
    text(' ');
    s.ran_tech += random(5, 15);
    text(' ');
    s.ran_traitwork += either(0, 0, 100);
    text(' ');
    s.ran_traitperf += either(0, 0, 100);
    text(' ');
    s.ran_traitjaded += either(0, 0, 100);
    text(' ');
    s.ran_prest += random(1, 25);
    text(' ');
    s.aback4 = 47;
    text('  ');
    t.blockenslave = true;
    text('  ');
    t.allowedpic = 3;
    text('  ');
    if (s.aback9 <= 6) {
      text(' ');
      s.aage = random(18, 25);
      text('  ');
    } else {
      text(' ');
      s.ran_prest += 15;
      text(' ');
    }
    text('   ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_garden += random(5, 35);
      text(' ');
      s.ran_traitwork += random(5, 35);
      text('  ');
    } else if (s.aback3 === 3) {
      text(' ');
      s.ran_tech += random(5, 35);
      text('  ');
    } else if (s.aback3 === 4) {
      text(' ');
      s.ran_aca += random(15, 35);
      text(' ');
      s.ran_int += random(15, 35);
      text(' ');
      s.ran_occult += random(0, 2);
      text('  ');
    } else if (s.aback3 === 5) {
      text(' ');
      s.ran_discipline += random(5, 25);
      text(' ');
      s.ran_aca += random(5, 15);
      text('  ');
    } else if (s.aback3 === 6) {
      text(' ');
      s.ran_tech += random(5, 35);
      text(' ');
      s.ran_traittech += either(0, 100);
      text('  ');
    } else if (s.aback3 === 7) {
      text(' ');
      s.ran_traitmat += either(0, 0, 100);
      text(' ');
      s.ran_per += random(5, 35);
      text(' ');
      s.ran_dancing += random(5, 35);
      text(' ');
      s.ran_traitextro += either(0, 0, 50, 100);
      text(' ');
      s.ran_prest += either(10, 20, 50, 100);
      text(' ');
      s.ran_traitjester += either(0, 0, 0, 0, 100);
      text('  ');
    } else if (s.aback3 >= 8) {
      text(' ');
      s.ran_prest += either(10, 25, 35, 125);
      text(' ');
      s.ran_traitperf -= either(0, 25, 35);
      text(' ');
      s.ran_int += random(1, 35);
      text(' ');
      s.ran_traitbrat += either(0, 0, 100);
      text(' ');
      s.ran_traitmat += either(0, 0, 100);
      text(' ');
      s.ran_willpower += random(10, 55);
      text(' ');
      s.ran_discipline -= random(1, 6);
      text(' ');
      s.ran_aca += random(1, 20);
      text(' ');
      s.ran_maxstamina -= random(1, 6);
      text(' ');
    }
    text(' ');
  }
  if (s.aback === 41) {
    text(' ');
    s.ran_willpower += random(10, 25);
    text(' ');
    s.ran_traitextro = either(0, 100, 100, 50, 100);
    text(' ');
    s.ran_traitmat += either(0, 100);
    text(' ');
    s.ran_traitbrat += either(0, 0, 0, 0, 100);
    text(' ');
    s.ran_traitnobi = 100;
    text(' ');
    s.ran_admin += random(5, 25);
    text(' ');
    s.ran_beauty += random(15, 25);
    text(' ');
    if (s.ran_traitextro >= 50) {
      text(' ');
      s.ran_charisma += random(5, 45);
      text(' ');
    }
    text(' ');
    s.ran_int += random(5, 35);
    text(' ');
    s.ran_aca += random(5, 45);
    text(' ');
    s.ran_tech += random(5, 15);
    text(' ');
    s.ran_traitperf += either(0, 0, 0, 0, 100);
    text(' ');
    s.ran_traitjaded += either(0, 0, 100);
    text(' ');
    s.ran_prest += random(200, 1000);
    text('  ');
    t.who = either(
      'Cyker',
      'Bellemme',
      'Lancour',
      'Fellborn',
      'Valemont',
      'Dravenhart',
      'Arkwell',
      'Thornfield',
      'Blackmere',
      'Virelli',
      'Caerwyn',
      'Stormeaux',
      'Velstrade',
      'Morcant',
      'Ashbourne',
      'Ravencroft',
      'Elmsworth',
      'Vanderholt',
      'Lucentis',
      'Kessleran',
      'Gravesmere',
      'Kalidar',
      'Montclair',
      'Devereaux',
      'Silvershade',
      'Orenthiel',
      'Barrowind',
      'Valkhurst',
      'Nightmere',
    );
    text('  ');
    s.aback2 = either(1, 5, 6, 6, 8, 9, 9, 10, 13, 14, 18, 21, 25);
    text('  ');
    if (s.aback9 <= 4) {
      text(' ');
      s.avirgin = true;
      text(' ');
      s.ran_pussyxp = 0;
      text(' ');
      s.ran_analxp = 0;
      text(' ');
      s.aback2 = either(1, 5, 6, 21, 25);
      text(' ');
      if (s.aback9 <= 2) {
        s.ran_oralxp = 0;
      }
      text(' ');
      s.avalue += 20;
      text(' ');
    }
    text('  ');
    t.allowedpic = 4;
    text('  ');
    if (t.who === 'Kalidar') {
      text(' ');
      s.aback3 = 4;
      text(' ');
    }
    text('   ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_aca += random(5, 15);
      text('  ');
    } else if (s.aback3 === 3) {
      text(' ');
      s.ran_tech += random(5, 35);
      text('  ');
    } else if (s.aback3 === 4) {
      text(' ');
      s.ran_aca += random(15, 35);
      text(' ');
      s.ran_int += random(15, 35);
      text('  ');
    } else if (s.aback3 === 5) {
      text(' ');
      s.ran_discipline += random(5, 25);
      text(' ');
      s.ran_aca += random(5, 15);
      text('  ');
    } else if (s.aback3 === 6) {
      text(' ');
      s.ran_aca += random(5, 35);
      text(' ');
      s.ran_traitnerd += either(0, 0, 100);
      text(' ');
      s.ran_occult += random(0, 10);
      text('  ');
    } else if (s.aback3 === 7) {
      text(' ');
      s.ran_traitmat += either(0, 0, 100);
      text(' ');
      s.ran_per += random(5, 35);
      text(' ');
      s.ran_dancing += random(5, 35);
      text(' ');
      s.ran_traitextro += either(0, 0, 50, 100);
      text(' ');
      s.ran_prest += either(10, 20, 50, 100);
      text(' ');
      s.ran_traitjester += either(0, 0, 0, 0, 100);
      text('  ');
    } else if (s.aback3 >= 8) {
      text(' ');
      s.ran_prest += either(100, 250, 350, 1250);
      text(' ');
      s.ran_traitperf -= either(0, 0, 25, 35);
      text(' ');
      s.ran_int += random(1, 35);
      text(' ');
      s.ran_traitbrat += either(0, 0, 100);
      text(' ');
      s.ran_traitmat += either(0, 0, 100);
      text(' ');
      s.ran_willpower += random(10, 55);
      text(' ');
      s.ran_discipline -= random(1, 6);
      text(' ');
      s.ran_aca += random(1, 20);
      text(' ');
      s.ran_maxstamina -= random(1, 6);
      text(' ');
    }
    text(' ');
    s.alast = t.who;
    text(' ');
    t.newalast = t.who;
    text(' ');
  }
}
