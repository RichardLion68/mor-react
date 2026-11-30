// Migrated from Twine passage "NewSkills" (tags: nobr).
import { either, html, include, random, s, t, text } from '../../api';

export const meta = { name: 'NewSkills', tags: ['nobr'] };

export default function p_NewSkills() {
  if (s.state === 0) {
    html(' <strong>ENGINE EXECUTED:</strong> NewSkills.<br>');
  }
  text(' ');
  t.npc.girldo = -99;
  text(' ');
  t.npc.nipchain = 0;
  text(' ');
  t.npc.hygiene = 60;
  text(' ');
  t.npc.arenafame = 0;
  text(' ');
  t.npc.daysabond = 0;
  text(' ');
  t.npc.worldfame = 0;
  text(' ');
  t.npc.stargaze = false;
  text(' ');
  t.npc.traitstealth = 0;
  text(' ');
  t.npc.pregnant = 0;
  text(' ');
  t.npc.seload = 0;
  text(' ');
  t.npc.poutlearn = 0;
  text(' ');
  t.npc.prisdays = 0;
  text(' ');
  t.npc.battles = 0;
  text(' ');
  t.npc.killed = 0;
  text(' ');
  t.npc.necklace = 0;
  text(' ');
  t.npc.topir = 0;
  text(' ');
  t.npc.clitpir = 0;
  text('  ');
  if (t.npc.traitcrack !== 100) {
    t.npc.traitcrack = 0;
  }
  text(' ');
  if (t.npc.traitnobi >= 100) {
    t.npc.traitnobi = 0;
  }
  text(' ');
  if (t.npc.traitstate >= 100) {
    t.npc.traitstate = 0;
  }
  text(' ');
  if (t.npc.girlid >= 100) {
    text(' ');
    t.npc.traitemo = 0;
    text(' ');
    t.npc.traitdead = 0;
    text(' ');
  }
  text(' ');
  t.npc.traitrela = 0;
  text(' ');
  t.npc.traitloyal = 0;
  text(' ');
  t.npc.traitrela2 = 0;
  text(' ');
  t.npc.traitvestal = 0;
  text(' ');
  t.npc.traitbrat = 0;
  text(' ');
  t.npc.traitjester = 25;
  text(' ');
  if (t.npc.traitsecret !== undefined) {
    t.npc.traitsecret = 0;
  }
  text(' ');
  t.npc.traitmental = 0;
  text('  ');
  t.npc.salarynow = 0;
  text(' ');
  if (t.npc.salary >= 1) {
    t.npc.salarynow = t.npc.salary;
  }
  text('  ');
  if (t.npc.traitperf <= 24) {
    t.npc.traitperf = 50;
  }
  text('  ');
  if (t.npc.girlid === 17 || t.npc.girlid === 26 || t.npc.girlid === 28 || t.npc.girlid === 30) {
    t.npc.traitperf = 0;
  }
  text('  ');
  if (t.npc.girlid === 16 || t.npc.girlid === 17 || t.npc.girlid === 28 || t.npc.girlid === 34 || t.npc.girlid === 9) {
    t.npc.traitbrat = 100;
  }
  text('  ');
  if (t.npc.girlid === 30) {
    t.npc.traitjester = 100;
  }
  text('   ');
  if (t.npc.girlid <= 17 && t.npc.traitshame <= 24) {
    text('  ');
    t.npc.traitshame = 50;
    text(' ');
  }
  text(' ');
  t.npc.traitsu = 50;
  text('   ');
  if (t.npc.girlid === 6 || t.npc.girlid === 8 || t.npc.girlid === 9 || t.npc.girlid === 28 || t.npc.girlid === 47) {
    text(' ');
    t.npc.traitsu = 100;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 1) {
    text(' ');
    t.npc.traitbreed = 100;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 8) {
    t.npc.traitgstar = 100;
  }
  text('  ');
  if (t.npc.girlid === 51 || t.npc.girlid === 52) {
    t.npc.traitnobi = 100;
  }
  text(' ');
  if (t.npc.girlid === 17) {
    t.npc.traitnobi = 50;
  }
  text('  ');
  if (t.npc.sex === 0) {
    text(' ');
    t.npc.deepxp = t.npc.oralxp;
    text(' ');
    t.npc.deepxp += random(-15, 5);
    text(' ');
    if (t.npc.deepxp < 0 || t.npc.oralxp <= 4 || t.blocksex === true || t.npc.oralxp <= 2) {
      t.npc.deepxp = 0;
    }
    text(' ');
  }
  text(' ');
  if (t.npc.sex === 1) {
    t.npc.deepxp = 0;
  }
  text('  ');
  if (t.npc.girlid === 17) {
    t.npc.deepxp = 0;
  }
  text(' ');
  if (t.npc.girlid === 45) {
    t.npc.deepxp = 3;
  }
  text(' ');
  if (t.npc.girlid === 50) {
    t.npc.deepxp = 2;
  }
  text('  ');
  t.npc.cummouth = 0;
  text(' ');
  t.npc.cumass = 0;
  text(' ');
  t.npc.cumthroat = 0;
  text(' ');
  t.npc.cumpussy = 0;
  text(' ');
  t.npc.cumface = 0;
  text(' ');
  t.npc.taint = 0;
  text(' ');
  t.npc.sleep = 0;
  text(' ');
  t.npc.walk = 0;
  text(' ');
  t.npc.dinner = 0;
  text(' ');
  t.npc.dinnertime = 0;
  text(' ');
  t.npc.avatarunc = false;
  text(' ');
  t.npc.build = 0;
  text(' ');
  t.npc.per1 = 0;
  text(' ');
  t.npc.per2 = 0;
  text(' ');
  t.npc.assigned = -1;
  text(' ');
  t.npc.mychild = false;
  text(' ');
  t.npc.humiliation = 0;
  text(' ');
  t.npc.nopussyday = false;
  text(' ');
  t.npc.nooralday = false;
  text(' ');
  t.npc.noanalday = false;
  text('  ');
  t.npc.traitun = 0;
  text('  ');
  if (t.npc.girlid === 27 || t.npc.girlid === 11) {
    t.npc.traitun = 100;
  }
  text('   ');
  if (t.npc.traitber >= 70 && s.kidber !== true) {
    text(' ');
    t.npc.traitber = 0;
    text(' ');
  }
  text(' ');
  delete s.kidber;
  text('  ');
  if (t.npc.girlid >= 100 && t.npc.girlid <= 199) {
    text(' ');
    if (t.npc.lesbian === undefined) {
      t.npc.lesbian = 0;
    }
    text(' ');
    t.npc.lesbian += either(0, 0, 0, 0, 0, 0, 0, 5, 10, 15, 10);
    text(' ');
  }
  text('  ');
  if (t.npc.girlid >= 100) {
    text('  ');
  }
  text('  ');
  if (t.npc.warfame === undefined) {
    text(' ');
    t.npc.warfame = 0;
    text(' ');
    if (t.npc.girlid === 11) {
      t.npc.warfame = 350;
      t.npc.prest = 12;
    }
    text(' ');
    if (t.npc.girlid === 9) {
      t.npc.warfame = 10;
    }
    text(' ');
    if (t.npc.girlid === 8) {
      t.npc.warfame = 10;
      t.npc.prest = 10;
    }
    text(' ');
    if (t.npc.girlid === 2) {
      t.npc.warfame = 35;
    }
    text(' ');
    if (t.npc.girlid === 20) {
      t.npc.warfame = 10;
    }
    text(' ');
    if (t.npc.girlid === 21) {
      t.npc.warfame = 2;
      t.npc.prest = 40;
    }
    text(' ');
    if (t.npc.girlid === 22) {
      t.npc.warfame = 80;
    }
    text(' ');
    if (t.npc.girlid === 23) {
      t.npc.warfame = 550;
    }
    text(' ');
    if (t.npc.girlid === 25) {
      t.npc.warfame = 250;
    }
    text(' ');
    if (t.npc.girlid === 26) {
      t.npc.warfame = 5;
    }
    text(' ');
    if (t.npc.girlid === 27) {
      t.npc.warfame = 1200;
    }
    text(' ');
    if (t.npc.girlid === 29) {
      t.npc.warfame = 280;
    }
    text(' ');
    if (t.npc.girlid === 32) {
      t.npc.warfame = 30;
    }
    text(' ');
    if (t.npc.girlid === 33) {
      t.npc.warfame = 50;
    }
    text(' ');
    if (t.npc.girlid === 34) {
      t.npc.warfame = 800;
    }
    text(' ');
    if (t.npc.girlid === 17) {
      t.npc.warfame = 13;
    }
    text(' ');
    if (t.npc.girlid === 38) {
      t.npc.warfame = 450;
    }
    text(' ');
    if (t.npc.girlid === 40) {
      t.npc.warfame = 300;
    }
    text(' ');
    if (t.npc.girlid === 45) {
      t.npc.warfame = 126;
      t.npc.prest = 10;
    }
    text(' ');
    if (t.npc.girlid === 46) {
      t.npc.warfame = 700;
      t.npc.prest = 12;
    }
    text(' ');
    if (t.npc.girlid === 50) {
      t.npc.warfame = 22;
      t.npc.prest = 2;
    }
    text(' ');
    if (t.npc.girlid === 51) {
      t.npc.warfame = 570;
      t.npc.prest = 1565;
    }
    text(' ');
    if (t.npc.girlid === 53) {
      t.npc.warfame = 100;
      t.npc.prest = 15;
    }
    text(' ');
    if (t.npc.girlid === 54) {
      t.npc.warfame = 10;
      t.npc.prest = 5;
    }
    text(' ');
    if (t.npc.girlid === 55) {
      t.npc.warfame = 65;
    }
    text(' ');
    if (t.npc.girlid === 56) {
      t.npc.warfame = 5;
      t.npc.prest = 105;
      t.npc.taint = 7;
    }
    text(' ');
    if (t.npc.girlid === 207) {
      t.npc.warfame = 70;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 18 || t.npc.girlid === 19 || t.npc.girlid === 31) {
    text(' ');
    t.npc.traitscav = 100;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid <= 99 && (t.npc.admin === undefined || t.npc.admin <= 0)) {
    text(' ');
    t.npc.admin = either(5, 10, 0, 5, 5, 15);
    text(' ');
  }
  text(' ');
  if (t.npc.girlid === 3) {
    t.npc.admin = 40;
  }
  text(' ');
  if (t.npc.girlid === 11) {
    t.npc.prest = 450;
  }
  text(' ');
  if (t.npc.girlid === 8) {
    t.npc.devotion = 44;
  }
  text('  ');
  if (t.npc.girlid === 12) {
    text(' ');
    t.npc.traitaggro = 0;
    text(' ');
    t.npc.traitbrawler = 0;
    text(' ');
    t.npc.traitwarrior = 0;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 42 || t.npc.girlid === 4) {
    text('  ');
    t.npc.traitacti = 100;
    text(' ');
    t.npc.traitrel = 6;
    text(' ');
    t.npc.devotion = random(66, 105);
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 14) {
    text(' ');
    if (s.broway === 12) {
      text(' ');
      t.npc.traitloyal = 100;
      text(' ');
    }
    text('  ');
    if (s.broway === 13 || s.broway === 23 || s.broway === 33) {
      text(' ');
      t.npc.admin = random(15, 30);
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.girlid === 21) {
    t.npc.taint = 15;
  }
  text(' ');
  if (t.npc.girlid === 23) {
    t.npc.taint = 23;
  }
  text(' ');
  if (t.npc.girlid === 24) {
    t.npc.admin = 35;
    t.npc.taint = 5;
  }
  text(' ');
  if (s.mother === undefined && s.mychild !== true) {
    text(' ');
    include('RanGirl');
    text(' ');
    t.mother = t.name;
    text(' ');
    t.npc.mother = t.mother;
    text(' ');
  }
  text(' ');
  if (t.npc.traitrel === undefined) {
    text(' ');
    t.npc.traitrel = 1;
    text(' ');
  }
  text(' ');
  if (s.mychild === true) {
    t.npc.mychild = true;
    t.npc.mother = s.mother;
    t.npc.status = 9;
    s.status9 = true;
  }
  text(' ');
  if (t.npc.traitatt === undefined) {
    t.npc.traitatt = 0;
  }
  text(' ');
  if (t.npc.traitmental === undefined) {
    t.npc.traitmental = 0;
  }
  text(' ');
  if (t.npc.traitcrack === undefined) {
    t.npc.traitcrack = 0;
  }
  text(' ');
  if (t.npc.traitscav === undefined) {
    t.npc.traitscav = 0;
  }
  text(' ');
  if (t.npc.traitammo === undefined) {
    t.npc.traitammo = 0;
  }
  text(' ');
  if (t.npc.traittest === undefined) {
    t.npc.traittest = 0;
  }
  text(' ');
  if (t.npc.traitjag === undefined) {
    t.npc.traitjag = 0;
  }
  text('  ');
  if (t.npc.girlid === 205) {
    t.npc.status = 3;
  }
  text('  ');
  if (t.npc.girlid === 208) {
    t.npc.status = 2;
  }
  text('   ');
  if (s.takeslot >= 1 && t.npc.traitrel !== 9 && t.npc.girlid !== 353 && t.npc.girlid !== 350 && t.npc.girlid !== 357) {
    text(' ');
    if (s.ran_traitrel !== 9) {
      text(' ');
      if (s.diff === 2) {
        text(' ');
        t.npc.masterlove = random(10, 20);
        text(' ');
        t.npc.scarefactor += random(0, 2);
        text(' ');
      }
      text(' ');
      if (s.diff >= 3) {
        text(' ');
        t.npc.masterlove = random(0, 10);
        text(' ');
        t.npc.scarefactor += random(0, 5);
        text(' ');
      }
      text(' ');
    } else {
      text('  ');
      t.npc.masterlove = random(20, 25);
      text(' ');
      t.npc.scarefactor = 0;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (
    s.takeslot >= 1 &&
    s.quest_interro <= 6 &&
    t.cccp === undefined &&
    t.npc.girlid !== 350 &&
    s.secretblock === undefined &&
    t.npc.girlid >= 100 &&
    (t.npc.girlid <= 199 || t.npc.girlid >= 300)
  ) {
    text('  ');
    t.sec = random(1, 100);
    text(' ');
    if (t.sec <= 15 && t.npc.girlid !== 353) {
      text(' ');
      t.npc.traitsecret = 200;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  delete s.secretblock;
  text(' ');
  if (t.npc.girlid === 33 || t.npc.girlid === 31) {
    t.npc.traitcrack = 100;
  }
  text(' ');
  if (t.npc.girlid === 31) {
    t.npc.traitmental = 100;
  }
  text(' ');
  if (t.npc.girlid === 30) {
    t.npc.traitatt = 100;
  }
  text(' ');
  if (t.npc.girlid === 210) {
    t.npc.mother = 'Gabriela';
  }
  text(' ');
  if (t.npc.girlid === 1 || t.npc.girlid === 42) {
    t.npc.mother = 'Valeria';
  }
  text(' ');
  if (t.npc.girlid === 2) {
    t.npc.mother = 'A bitch';
  }
  text(' ');
  if (t.npc.girlid === 3) {
    t.npc.mother = 'Rose';
  }
  text(' ');
  if (t.npc.girlid === 5) {
    t.npc.mother = 'Fangia';
  }
  text(' ');
  if (t.npc.girlid === 16) {
    t.npc.mother = 'Eloise';
  }
  text(' ');
  if (t.npc.girlid === 18 || t.npc.girlid === 19) {
    t.npc.mother = 'Huskah';
  }
  text(' ');
  if (t.npc.girlid === 35) {
    t.npc.mother = 'Aisling';
    t.npc.traitrel = 5;
    t.npc.devotion = 60;
  }
  text(' ');
  if (t.npc.girlid === 178) {
    t.npc.mother = 'Wreta';
    t.npc.traitrel = 4;
    t.npc.devotion = 65;
  }
  text(' ');
  if (s.ran_devotion !== undefined && s.newrandie !== true) {
    text(' ');
    t.npc.devotion += s.ran_devotion;
    text(' ');
    delete s.ran_devotion;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 6 || t.npc.girlid === 17) {
    text(' ');
    t.npc.lesbian = random(25, 45);
    text(' ');
  }
  text(' ');
  if (t.npc.age <= 14) {
    text(' ');
    t.npc.pussywear = 0;
    text(' ');
    t.npc.analwear = 0;
    text(' ');
    t.npc.oralwear = 0;
    text(' ');
  }
  text(' ');
  if (t.npc.girlid >= 300) {
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.oralxp = 0;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
  }
  text(' ');
  if (t.npc.girlid >= 300 && s.mychild !== true) {
    text(' ');
    if (t.npc.body === 6) {
      t.npc.aw = random(69, 79);
      t.npc.ah = random(174, 180);
    }
    text(' ');
    if (t.npc.body === 7) {
      t.npc.aw = random(79, 89);
      t.npc.ah = random(176, 188);
    }
    text(' ');
    if (t.npc.body >= 8) {
      t.npc.aw = random(95, 112);
      t.npc.ah = random(182, 205);
    }
    text(' ');
  }
  text(' ');
  include('HealthCalc');
  text('    ');
  if (t.npc.girlid === 185 || t.npc.girlid === 186) {
    text(' ');
    t.npc.aw = random(50, 60);
    text(' ');
    t.npc.ah = random(162, 174);
    text(' ');
    t.npc.body = 3;
    text(' ');
  }
  text(' ');
  if (t.npc.girlid === 178) {
    text(' ');
    t.npc.aw = 55;
    text(' ');
    t.npc.ah = 172;
    text(' ');
    t.npc.body = 3;
    text(' ');
  }
  text(' ');
  if (t.npc.girlid === 181) {
    text(' ');
    t.npc.aw = 42;
    text(' ');
    t.npc.ah = 157;
    text(' ');
    if (t.npc.ranged >= 50) {
      text(' ');
      t.npc.traitcrack = 100;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.girlid === 182) {
    text(' ');
    t.npc.aw = 69;
    text(' ');
    t.npc.body = 4;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 202) {
    text(' ');
    t.npc.girlname = 'Talika';
    text(' ');
    t.npc.melee = either(85, 95);
    text(' ');
    t.npc.traitbrawler = 100;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.traitrel = 7;
    text(' ');
    t.npc.devotion = 102;
    text(' ');
    t.npc.mother = 'Airi';
    text(' ');
    t.npc.dex = random(75, 95);
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 204) {
    text(' ');
    t.npc.traitscav = 100;
    text(' ');
    t.npc.traitsub = 100;
    text(' ');
    t.npc.traitpure = 40;
    text(' ');
    t.npc.traitshame = 40;
    text(' ');
    t.npc.traitsize = 0;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.body = 1;
    text(' ');
    t.npc.orgbody = 1;
    text(' ');
    t.npc.ah = 160;
    text(' ');
    t.npc.aw = 40;
    text(' ');
    t.npc.str = 20;
    text(' ');
    t.npc.dex = 75;
    text(' ');
    t.npc.maxstamina = 60;
    text(' ');
    t.npc.int = 50;
    text(' ');
    t.npc.willpower = 25;
    text(' ');
    t.npc.likesadist = 15;
    text(' ');
    t.npc.aca = 5;
    text(' ');
    t.npc.tech = 15;
    text(' ');
    t.npc.admin = 0;
    text(' ');
    t.npc.acro = 40;
    text(' ');
    t.npc.dancing = 45;
    text(' ');
    t.npc.garden = 10;
    text(' ');
    t.npc.survival = 50;
    text(' ');
    t.urchvir = random(1, 3);
    text(' ');
    t.npc.kissingxp = 15;
    text(' ');
    if (t.urchvir === 1) {
      text(' ');
      t.npc.virgin = true;
      text(' ');
      t.npc.analvirgin = true;
      text(' ');
      t.npc.oralxp = 0;
      text(' ');
      t.npc.analxp = 0;
      text(' ');
      t.npc.pussyxp = 0;
      text(' ');
    } else {
      text(' ');
      t.npc.virgin = false;
      text(' ');
      t.npc.analvirgin = true;
      text(' ');
      t.npc.oralxp = 14;
      text(' ');
      t.npc.analxp = 0;
      text(' ');
      t.npc.pussyxp = 25;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 119) {
    text(' ');
    t.npc.ah = 158;
    text(' ');
    t.npc.aw = 48;
    text(' ');
    t.npc.body = 2;
    text(' ');
    t.npc.orgbody = 2;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 201) {
    text(' ');
    t.npc.mother = 'Daria';
    text(' ');
    t.npc.age = random(19, 24);
    text(' ');
    t.npc.agedays = 240;
    text(' ');
    t.npc.happiness = 35;
    text(' ');
    t.npc.ah = 171;
    text('  ');
    t.npc.aw = 54;
    text('  ');
    t.npc.status = 1;
    text(' ');
    t.npc.prest = 12;
    text(' ');
    t.npc.occult = 7;
    text(' ');
    t.npc.dex = either(65, 75, 80);
    text(' ');
    t.npc.maxstamina = either(65, 75, 80);
    text(' ');
    t.npc.str = either(55, 65, 60);
    text(' ');
    t.npc.int = either(85, 90, 95, 90);
    text('  ');
    t.npc.willpower = 60;
    text(' ');
    t.npc.discipline = 30;
    text('  ');
    t.npc.domestic = 15;
    text(' ');
    t.npc.survival = 10;
    text(' ');
    t.npc.admin = 5;
    text(' ');
    t.npc.aca = 5;
    text(' ');
    t.npc.tech = 20;
    text(' ');
    t.npc.ranged = 15;
    text(' ');
    t.npc.melee = 15;
    text(' ');
    t.npc.beauty = 70;
    text(' ');
    t.npc.kind = 40;
    text('    ');
    t.npc.body = 3;
    text(' ');
    t.npc.traitrel = 1;
    text('  ');
    t.npc.devotion = 60;
    text('  ');
    t.npc.masterlove = 40;
    text('  ');
    t.npc.scarefactor = 0;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 0;
    text(' ');
    t.npc.traitpure = 100;
    text(' ');
    t.npc.traitextro = 0;
    text('  ');
    t.npc.traitwork = either(0, 100);
    text(' ');
    t.npc.traitmat = 100;
    text('  ');
    t.npc.traitbrawler = 0;
    text(' ');
    t.npc.traittrad = either(0, 0, 100);
    text(' ');
    t.npc.traitnerd = either(0, 0, 100);
    text(' ');
    t.npc.traitjaded = either(0, 0, 100);
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.traittech = 0;
    text('  ');
    t.npc.traitsub = 0;
    text('  ');
    t.npc.traitsize = either(0, 0, 100);
    text('  ');
    t.npc.virgin = true;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
    t.npc.pussyxp = 0;
    text(' ');
    t.npc.oralxp = random(0, 15);
    text(' ');
    t.npc.deepxp = 0;
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.likepussy = 0;
    text(' ');
    t.npc.likeoral = 60;
    text(' ');
    t.npc.likeanal = 0;
    text(' ');
    t.npc.pussywear = 0;
    text(' ');
    t.npc.likesadist = random(4, 20);
    text(' ');
    t.npc.lesbian = 3;
    text(' ');
    t.npc.fertility = 90;
    text(' ');
    t.npc.taint = 12;
    text(' ');
    t.npc.warfame = 0;
    text(' ');
    if (s.weatherroll <= 1) {
      text(' ');
      t.npc.int += random(5, 25);
      text(' ');
      t.npc.dex += random(5, 25);
      text(' ');
      t.npc.str += random(5, 15);
      text(' ');
      t.npc.willpower += random(5, 25);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 206) {
    text(' ');
    t.npc.age = 23;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.legimp = 1;
    text(' ');
    t.npc.himp = 1;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 211) {
    text(' ');
    t.npc.traitstealth = 100;
    text(' ');
    t.npc.traitbrawler = 100;
    text(' ');
    t.npc.warfame = 32;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 212) {
    text('  ');
    if (s.back_slave >= 3) {
      text(' ');
      t.npc.daysa = 190;
      text(' ');
      t.npc.masterlove = 60;
      text(' ');
      t.npc.respect = 4;
      text(' ');
      t.npc.willpower = 4;
      text(' ');
      t.npc.happiness = 60;
      text(' ');
    }
    text(' ');
    t.npc.traitrel = 1;
    text(' ');
    t.npc.devotion = 15;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 107) {
    text(' ');
    t.npc.warfame = 5;
    text(' ');
    t.npc.traitsize = 0;
    text(' ');
    t.npc.traitscav = 100;
    text(' ');
    t.npc.masterlove = 60;
    text(' ');
    t.npc.traitmat = 100;
    text(' ');
    t.npc.dex = 76;
    text(' ');
    t.npc.acro = 72;
    text(' ');
    t.npc.analwear = 40;
    text(' ');
    t.npc.analxp = 50;
    text(' ');
    t.npc.pussyxp = 20;
    text(' ');
    t.npc.virgin = false;
    text(' ');
    t.npc.analvirgin = false;
    text(' ');
    t.npc.respect = 10;
    text(' ');
    t.npc.traitrel = 4;
    text(' ');
    t.npc.devotion = 75;
    text(' ');
    t.npc.status = 2;
    text(' ');
    t.npc.back = -107;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 138) {
    text(' ');
    t.npc.mother = 'Hope';
    text(' ');
    t.npc.girlname = 'Mae';
    text(' ');
    t.npc.girlnames = "Mae's";
    text(' ');
    t.npc.age = 18;
    text(' ');
    t.npc.agedays = 100;
    text(' ');
    t.npc.happiness = 20;
    text(' ');
    t.npc.ah = 152;
    text('  ');
    t.npc.aw = 45;
    text('   ');
    t.npc.ostatus = 3;
    text(' ');
    t.npc.status = 1;
    text(' ');
    t.npc.prest = 0;
    text(' ');
    t.npc.warfame = 0;
    text(' ');
    t.npc.traitshame = 0;
    text(' ');
    t.npc.aback1 = 2;
    text(' ');
    t.npc.dex = 75;
    text(' ');
    t.npc.int = 35;
    text('  ');
    t.npc.str = 20;
    text('  ');
    t.npc.willpower = 50;
    text(' ');
    t.npc.maxstamina = 70;
    text(' ');
    t.npc.discipline = 15;
    text('  ');
    t.npc.domestic = 1;
    text(' ');
    t.npc.survival = 50;
    text(' ');
    t.npc.admin = 1;
    text(' ');
    t.npc.aca = 1;
    text(' ');
    t.npc.tech = 4;
    text(' ');
    t.npc.ranged = 45;
    text(' ');
    t.npc.melee = 20;
    text(' ');
    t.npc.beauty = 80;
    text(' ');
    t.npc.charisma = 50;
    text(' ');
    t.npc.kind = 20;
    text(' ');
    t.npc.likesadist = 30;
    text('    ');
    t.npc.body = 2;
    text(' ');
    t.npc.traitrel = 1;
    text('  ');
    t.npc.devotion = 32;
    text('  ');
    t.npc.masterlove = 7;
    text('  ');
    t.npc.scarefactor = 4;
    text(' ');
    if (s.maecum === true) {
      text(' ');
      t.npc.cummouth += 1;
      text(' ');
      if (s.load === 3) {
        t.npc.semenswallowed = 40;
      } else {
        t.npc.semenswallowed = 3;
      }
      text(' ');
    }
    text(' ');
    t.npc.traitperf = 50;
    text(' ');
    t.npc.traittech = 0;
    text(' ');
    t.npc.traitoralfix = 0;
    text(' ');
    t.npc.traitdaddy = 100;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 0;
    text(' ');
    t.npc.traitaggro = 40;
    text(' ');
    t.npc.traitpure = 40;
    text(' ');
    t.npc.traitjaded = 95;
    text(' ');
    t.npc.traitextro = 30;
    text('  ');
    t.npc.traitwork = 0;
    text(' ');
    t.npc.traitscav = 100;
    text(' ');
    t.npc.traitmat = 0;
    text('  ');
    t.npc.traitbrawler = 0;
    text(' ');
    t.npc.traitwarrior = 0;
    text(' ');
    t.npc.traitsize = 0;
    text('  ');
    t.npc.traitsub = 0;
    text('  ');
    t.npc.virgin = false;
    text(' ');
    t.npc.analvirgin = false;
    text(' ');
    t.npc.pussyxp = 70;
    text(' ');
    t.npc.oralxp = 65;
    text(' ');
    t.npc.analxp = 26;
    text(' ');
    t.npc.likepussy = 60;
    text(' ');
    t.npc.likeoral = 65;
    text(' ');
    t.npc.likeanal = 20;
    text(' ');
    t.npc.lesbian = 1;
    text(' ');
    t.npc.fertility = 50;
    text(' ');
    t.npc.taint = 0;
    text(' ');
    s.maesay1 = 1;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 203) {
    text(' ');
    t.npc.warfame = 150;
    text(' ');
    t.npc.body = 3;
    text(' ');
    t.npc.aw = 50;
    text(' ');
    t.npc.ah = 170;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.occult = 18;
    text(' ');
    t.npc.discipline = 85;
    text(' ');
    t.npc.str = 68;
    text(' ');
    t.npc.dex = 95;
    text(' ');
    t.npc.melee = 85;
    text(' ');
    t.npc.maxstamina = 87;
    text(' ');
    t.npc.int = 69;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 207) {
    text(' ');
    t.npc.mother = 'Dainara';
    text(' ');
    t.npc.age = 27;
    text(' ');
    t.npc.agedays = 4;
    text(' ');
    t.npc.happiness = 25;
    text(' ');
    t.npc.ah = 178;
    text('  ');
    t.npc.aw = 76;
    text('   ');
    t.npc.ostatus = 2;
    text(' ');
    t.npc.status = 1;
    text(' ');
    t.npc.prest = 5;
    text(' ');
    t.npc.warfame = 75;
    text(' ');
    t.npc.traitman = 100;
    text(' ');
    t.npc.dex = 65;
    text(' ');
    t.npc.int = 40;
    text('  ');
    t.npc.str = 85;
    text('  ');
    t.npc.willpower = 90;
    text(' ');
    t.npc.maxstamina = 100;
    text(' ');
    t.npc.discipline = 75;
    text('  ');
    t.npc.domestic = 10;
    text(' ');
    t.npc.survival = 60;
    text(' ');
    t.npc.admin = 5;
    text(' ');
    t.npc.aca = 20;
    text(' ');
    t.npc.tech = 15;
    text(' ');
    t.npc.ranged = 85;
    text(' ');
    t.npc.melee = 80;
    text(' ');
    t.npc.beauty = 50;
    text(' ');
    t.npc.charisma = 40;
    text(' ');
    t.npc.kind = 30;
    text(' ');
    t.npc.likesadist = 30;
    text('    ');
    t.npc.body = 5;
    text(' ');
    t.npc.traitrel = 1;
    text('  ');
    t.npc.devotion = 40;
    text('  ');
    t.npc.masterlove = 10;
    text('  ');
    t.npc.scarefactor = 4;
    text(' ');
    t.npc.traitperf = 50;
    text(' ');
    t.npc.traittech = 0;
    text(' ');
    t.npc.traitoralfix = 0;
    text(' ');
    t.npc.traitdaddy = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 100;
    text(' ');
    t.npc.traitaggro = random(25, 90);
    text(' ');
    t.npc.traitpure = 50;
    text(' ');
    t.npc.traitjaded = 95;
    text(' ');
    t.npc.traitextro = 30;
    text('  ');
    t.npc.traitwork = 100;
    text(' ');
    t.npc.traitnerd = 0;
    text(' ');
    t.npc.traitmat = 0;
    text('  ');
    t.npc.traitbrawler = 100;
    text(' ');
    t.npc.traitwarrior = 100;
    text(' ');
    t.npc.traitshame = 50;
    text('  ');
    t.npc.traitsub = 0;
    text('  ');
    t.npc.virgin = false;
    text(' ');
    t.npc.analvirgin = false;
    text(' ');
    t.npc.pussyxp = 60;
    text(' ');
    t.npc.oralxp = 25;
    text(' ');
    t.npc.analxp = 20;
    text(' ');
    t.npc.likepussy = 60;
    text(' ');
    t.npc.likeoral = 25;
    text(' ');
    t.npc.likeanal = 27;
    text(' ');
    t.npc.lesbian = 2;
    text(' ');
    t.npc.fertility = 70;
    text(' ');
    t.npc.taint = 0;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 208) {
    text(' ');
    t.npc.prest = 15;
    text(' ');
    t.npc.mother = 'Sofia';
    text(' ');
    t.npc.traitshame = 1;
    text(' ');
    t.npc.occult = 2;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 209) {
    text(' ');
    t.npc.mother = 'Khadija';
    text(' ');
    t.npc.age = 18;
    text(' ');
    t.npc.agedays = 13;
    text(' ');
    t.npc.happiness = 40;
    text(' ');
    t.npc.ah = 160;
    text('  ');
    t.npc.aw = 46;
    text('   ');
    t.npc.ostatus = 3;
    text(' ');
    t.npc.status = 2;
    text(' ');
    t.npc.dex = 75;
    text(' ');
    t.npc.int = 60;
    text('  ');
    t.npc.str = 25;
    text('  ');
    t.npc.willpower = 25;
    text(' ');
    t.npc.maxstamina = 70;
    text(' ');
    t.npc.discipline = 60;
    text('  ');
    t.npc.domestic = 65;
    text(' ');
    t.npc.survival = 35;
    text(' ');
    t.npc.admin = 20;
    text(' ');
    t.npc.aca = 20;
    text(' ');
    t.npc.dancing = 90;
    text(' ');
    t.npc.acro = 60;
    text(' ');
    t.npc.survival = 40;
    text(' ');
    t.npc.garden = 20;
    text(' ');
    t.npc.per = 40;
    text(' ');
    t.npc.tech = 5;
    text(' ');
    t.npc.ranged = 15;
    text(' ');
    t.npc.melee = 15;
    text(' ');
    t.npc.beauty = 65;
    text(' ');
    t.npc.charisma = 45;
    text(' ');
    t.npc.kind = 60;
    text('    ');
    t.npc.body = 2;
    text(' ');
    t.npc.traitrel = 8;
    text('  ');
    t.npc.devotion = 5;
    text('  ');
    t.npc.masterlove = 20;
    text('  ');
    t.npc.scarefactor = 0;
    text(' ');
    t.npc.traitsu = 100;
    text(' ');
    t.npc.traitsweet = 100;
    text(' ');
    t.npc.traitdaddy = 0;
    text(' ');
    t.npc.traitvanilla = 100;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 0;
    text(' ');
    t.npc.traitpure = 50;
    text(' ');
    t.npc.traitextro = 0;
    text('  ');
    t.npc.traitwork = 100;
    text(' ');
    t.npc.traitnerd = 0;
    text(' ');
    t.npc.traitmat = 0;
    text('  ');
    t.npc.traitbrawler = 0;
    text(' ');
    t.npc.traitwarrior = 0;
    text(' ');
    t.npc.warfame = 0;
    text(' ');
    t.npc.prest = 4;
    text('  ');
    t.npc.traitsub = 100;
    text('  ');
    t.npc.traitsize = 0;
    text('  ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.likesadist = 20;
    text(' ');
    t.npc.lesbian = 25;
    text(' ');
    t.npc.virgin = true;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
    t.npc.pussyxp = 0;
    text(' ');
    t.npc.oralxp = 20;
    text(' ');
    t.npc.deepxp = 0;
    text(' ');
    t.npc.kissingxp = 50;
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.likepussy = 0;
    text(' ');
    t.npc.likeoral = 60;
    text(' ');
    t.npc.likeanal = 0;
    text(' ');
    t.npc.pussywear = 0;
    text(' ');
    t.npc.fertility = 85;
    text(' ');
    t.npc.taint = 0;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 213) {
    text(' ');
    t.npc.traitwarrior = 100;
    text(' ');
    t.npc.traitun = 100;
    text(' ');
    t.npc.traitdead = 100;
    text(' ');
    t.npc.traitnobi = 100;
    text(' ');
    t.npc.traitdead = 100;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.traitsub = 0;
    text(' ');
    t.npc.beauty = 70;
    text(' ');
    t.npc.charisma = 65;
    text(' ');
    t.npc.ranged = 75;
    text(' ');
    t.npc.melee = 50;
    text(' ');
    t.npc.dex = 65;
    text(' ');
    t.npc.int = 90;
    text(' ');
    t.npc.str = 65;
    text(' ');
    t.npc.survival = 50;
    text(' ');
    t.npc.domestic = 0;
    text(' ');
    t.npc.dancing = 30;
    text(' ');
    t.npc.per = 50;
    text(' ');
    t.npc.aca = 80;
    text(' ');
    t.npc.admin = 100;
    text(' ');
    t.npc.warfame = 2000;
    text(' ');
    t.npc.garden = 20;
    text(' ');
    t.npc.tech = 60;
    text(' ');
    t.npc.kind = 30;
    text(' ');
    t.npc.med = 20;
    text(' ');
    t.npc.kissingxp = 20;
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.pussyxp = 10;
    text(' ');
    t.npc.virgin = true;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
    t.npc.masterlove = -50;
    text(' ');
    t.npc.scarefactor = 20;
    text(' ');
    t.npc.body = 2;
    text(' ');
    t.npc.ah = 161;
    text(' ');
    t.npc.aw = 50;
    text(' ');
    t.npc.toughness = 70;
    text(' ');
    t.npc.traitrel = 1;
    t.npc.devotion = 100;
    text(' ');
    s.arizonafirst = 1;
    text(' ');
    t.npc.ostatus = 5;
    text(' ');
    t.npc.prest = 500;
    text(' ');
  }
  text('   ');
  if (t.npc.girlid === 134 && s.addfam === true) {
    text(' ');
    if (s.wifefocus === undefined) {
      s.wifefocus = 'domestic';
    }
    text(' ');
    t.npc.girlid = 134;
    text(' ');
    t.npc.body = 3;
    text(' ');
    t.npc.age = 35;
    text(' ');
    t.npc.ah = 167;
    text(' ');
    t.npc.aw = 52;
    text(' ');
    t.npc.ostatus = 3;
    text(' ');
    t.npc.status = 10;
    text(' ');
    t.npc.daysa = 6900;
    text(' ');
    t.npc.str = 40;
    text(' ');
    t.npc.dex = 40;
    text(' ');
    t.npc.int = 40;
    text(' ');
    t.npc.respect = 30;
    text(' ');
    t.npc.virgin = false;
    text(' ');
    t.npc.analvirgin = false;
    text(' ');
    t.npc.pussyxp = 40;
    text(' ');
    t.npc.analxp = 10;
    text(' ');
    t.npc.oralxp = 30;
    text(' ');
    t.npc.beauty = 30;
    text(' ');
    t.npc.charisma = 30;
    text(' ');
    t.npc.discipline = 30;
    text(' ');
    t.npc.masterlove = 100;
    text(' ');
    t.npc.maxstamina = random(50, 65);
    text(' ');
    t.npc.callname = 'Husband';
    text(' ');
    s.wives = 1;
    text(' ');
    t.npc.beauty += random(20, 40);
    text(' ');
    t.npc.charisma += random(20, 40);
    text(' ');
    t.npc.discipline += random(10, 30);
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    if (s.wifefocus === 'domestic') {
      text(' ');
      t.npc.willpower -= random(10, 20);
      text(' ');
      t.npc.domestic += 50;
      text(' ');
      t.npc.admin += random(20, 30);
      text(' ');
      t.npc.traitperf = 100;
      text(' ');
      t.npc.traitscav = 100;
      text(' ');
      t.npc.traitwarrior = 0;
      text(' ');
    }
    text(' ');
    if (s.wifefocus === 'combat') {
      text(' ');
      t.npc.willpower += random(10, 20);
      text(' ');
      t.npc.str += 20;
      text(' ');
      t.npc.dex += 30;
      text(' ');
      t.npc.warfame = 18;
      text(' ');
      t.npc.maxstamina += 30;
      text(' ');
      t.npc.dex += random(10, 20);
      text(' ');
      t.npc.melee += random(10, 20);
      text(' ');
      t.npc.ranged += random(20, 30);
      text(' ');
      t.npc.traitwarrior = 100;
      text(' ');
      t.npc.traitbrawler = either(0, 100);
      text(' ');
      t.npc.traitcrack = either(0, 100);
      text(' ');
    }
    text(' ');
    if (s.wifefocus === 'academic') {
      text(' ');
      t.npc.willpower += random(10, 20);
      text(' ');
      t.npc.aca += random(10, 20);
      text(' ');
      t.npc.tech += random(10, 20);
      text(' ');
      t.npc.admin += random(20, 30);
      text(' ');
      t.npc.int += random(20, 30);
      text(' ');
      t.npc.traitnerd = 100;
      text(' ');
      t.npc.traitwarrior = 0;
      text(' ');
      t.npc.traittech = either(0, 100);
      text(' ');
      t.npc.discipline += random(10, 20);
      text(' ');
      t.npc.prest = 2;
      text(' ');
      t.npc.occult = 8;
      text(' ');
    }
    text(' ');
    if (s.wifefocus === 'entertainment') {
      text(' ');
      t.npc.willpower -= random(10, 20);
      text(' ');
      t.npc.per += 20;
      text(' ');
      t.npc.dancing += 20;
      text(' ');
      t.npc.dex += 20;
      text(' ');
      t.npc.pussyxp += 25;
      text(' ');
      t.npc.oralxp += 25;
      text(' ');
      t.npc.kissingxp += 25;
      text(' ');
      t.npc.likesadist += 15;
      text(' ');
      t.npc.traitstarlet = 100;
      text(' ');
      t.npc.traitwarrior = 0;
      text(' ');
      t.npc.prest = 3;
      text(' ');
      t.npc.traitshame = 0;
      text(' ');
    }
    text(' ');
    t.npc.likepussy = 65;
    text(' ');
    t.npc.likeanal = 25;
    text(' ');
    t.npc.likeoral = 45;
    text(' ');
    t.npc.likesadist += 15;
    text(' ');
    t.npc.per += 5;
    text(' ');
    t.npc.pussyxp += 25;
    text(' ');
    t.npc.oralxp += 25;
    text(' ');
    t.npc.kissingxp += 25;
    text(' ');
    t.npc.dancing += 10;
    text(' ');
    t.npc.traitrel = 1;
    text(' ');
    if (s.mctraitgod >= 100) {
      t.npc.traitrel = 5;
    }
    text(' ');
    if (s.mctraitviking >= 100) {
      t.npc.traitrel = 4;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 1 && s.toricheck === undefined) {
    text(' ');
    if (s.npc.av42.state >= 0) {
      t.npc.agedays = s.npc.av42.agedays;
      t.npc.age = s.npc.av42.age;
    }
    text(' ');
    s.toricheck = true;
    text(' ');
  }
  text('  ');
  if (t.npc.traitrel === 9 && t.npc.girlid !== 203) {
    text(' ');
    t.npc.discipline += random(30, 60);
    text(' ');
    t.npc.willpower += random(30, 60);
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 311) {
    t.npc.ah = 167;
    t.npc.aw = 75;
    t.npc.body = 6;
  }
  text('  ');
  if (t.npc.girlid === 17) {
    text(' ');
    t.npc.masterlove = 0;
    text(' ');
    t.npc.scarefactor = 5;
    text(' ');
  }
  text(' ');
  if (t.npc.girlid === 209) {
    text(' ');
    t.npc.masterlove = 10;
    text(' ');
    t.npc.scarefactor = 1;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 39) {
    text(' ');
    t.npc.mother = 'Agata';
    text(' ');
    t.npc.warfame = 1000;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 55) {
    text(' ');
    t.npc.status = 2;
    text(' ');
    t.npc.ostatus = 4;
    text(' ');
    t.npc.mother = 'Njorun';
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 350) {
    text(' ');
    t.npc.mother = 'Ayame';
    text(' ');
    t.npc.traitbrawler = 100;
    text(' ');
    t.npc.traitjaded = 100;
    text(' ');
    t.npc.ranged = 15;
    text(' ');
    t.npc.melee = 105;
    text(' ');
    t.npc.dex = 95;
    text(' ');
    t.npc.int = 70;
    text(' ');
    t.npc.discipline = either(95, 105, 120);
    text(' ');
    t.npc.str = random(80, 100);
    text(' ');
    t.npc.maxstamina = random(110, 140);
    text(' ');
    t.npc.warfame = 152;
    text(' ');
    t.npc.survival = 70;
    text(' ');
    t.npc.traitrel = 9;
    text(' ');
    t.npc.devotion = 300;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.occult = 10;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 351) {
    text(' ');
    t.npc.mother = 'Asvoria';
    text(' ');
    t.npc.traitbrawler = 100;
    text(' ');
    t.npc.traitwarrior = 100;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.ranged = 80;
    text(' ');
    t.npc.melee = 85;
    text(' ');
    t.npc.dex = 35;
    text(' ');
    t.npc.int = 40;
    text(' ');
    t.npc.str += random(10, 30);
    text(' ');
    t.npc.warfame = 50;
    text(' ');
    t.npc.survival = 70;
    text(' ');
    t.npc.body = 8;
    text(' ');
    t.npc.maxstamina = 140;
    text(' ');
    t.npc.happiness = 20;
    text(' ');
    t.npc.traitrel = 4;
    text(' ');
    t.npc.foods = 3;
    text(' ');
    t.npc.ah = 193;
    text(' ');
    t.npc.aw = 102;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 352) {
    text(' ');
    t.npc.mother = 'Jolinda';
    text(' ');
    t.npc.traitextro = 100;
    text(' ');
    t.npc.ranged = 50;
    text(' ');
    t.npc.melee = 45;
    text(' ');
    t.npc.dex = 95;
    text(' ');
    t.npc.int = 70;
    text(' ');
    t.npc.str = 45;
    text(' ');
    t.npc.warfame = 20;
    text(' ');
    t.npc.dancing = 70;
    text(' ');
    t.npc.singing = 60;
    text(' ');
    t.npc.per = 105;
    text(' ');
    t.npc.charisma = 85;
    text(' ');
    t.npc.body = 6;
    text(' ');
    t.npc.maxstamina = 89;
    text(' ');
    t.npc.traitrel = 1;
    text(' ');
    t.npc.prest = 45;
    text(' ');
    t.npc.age = 37;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.body = 7;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 353) {
    t.npc.traitbrawler = 100;
    t.npc.ranged = 0;
    t.npc.melee = 85;
    t.npc.dex = 25;
    t.npc.int = 0;
    t.npc.str += random(10, 30);
    t.npc.survival = 10;
    t.npc.domestic = 0;
    t.npc.dancing = 0;
    t.npc.per = 0;
    t.npc.aca = 0;
    t.npc.admin = 0;
    t.npc.garden = 0;
    t.npc.tech = 10;
    t.npc.kind = 0;
    t.npc.med = 0;
    t.npc.kissingxp = 0;
    t.npc.masterlove = 25;
    t.npc.body = 6;
    t.npc.maxstamina = 140;
    t.npc.traitrel = 6;
    t.npc.devotion = 100;
    t.npc.traitshame = 50;
  }
  text('  ');
  if (t.npc.girlid === 354) {
    t.npc.mother = 'Curia';
    t.npc.traitbrawler = 100;
    t.npc.traitwarrior = 100;
    t.npc.traitjaded = 100;
    t.npc.traitcrack = 100;
    t.npc.happiness = 20;
    t.npc.ranged = 90;
    t.npc.melee = 85;
    t.npc.dex = 25;
    t.npc.int = 30;
    t.npc.str += random(50, 69);
    t.npc.warfame = 450;
    t.npc.willpower = 100;
    t.npc.survival = 40;
    t.npc.body = 8;
    t.npc.foods = 3;
    t.npc.maxstamina = 150;
    t.npc.traitrel = 6;
    t.npc.traitun = 100;
    t.npc.ah = 195;
    t.npc.aw = 110;
    t.npc.traitshame = 50;
    t.npc.traitman = 100;
  }
  text('  ');
  if (t.npc.girlid === 355) {
    t.npc.mother = 'Ronja';
    t.npc.traitwarrior = 100;
    t.npc.traitjaded = 100;
    t.npc.traittech = 100;
    t.npc.ranged = 98;
    t.npc.melee = 75;
    t.npc.happiness = 20;
    t.npc.dex = 65;
    t.npc.int = 60;
    t.npc.str = either(85, 95, 90);
    t.npc.warfame = 450;
    t.npc.willpower = 95;
    t.npc.survival = 50;
    t.npc.body = 7;
    t.npc.maxstamina = 155;
    t.npc.traitrel = 6;
    t.npc.kind = 5;
    t.npc.ah = 188;
    t.npc.aw = 94;
    t.npc.traitcompany = 'Urban Titans';
    t.npc.aback5 = 'Urban Titans';
    t.npc.traitshame = 50;
  }
  text('  ');
  if (t.npc.girlid === 356) {
    t.npc.mother = 'Hynda';
    t.npc.traitwarrior = 100;
    t.npc.traitjaded = 100;
    t.npc.traitun = 100;
    t.npc.traitwild = 100;
    t.npc.ranged = 20;
    t.npc.melee = 100;
    t.npc.happiness = 20;
    t.npc.dex = 65;
    t.npc.int = 60;
    t.npc.str = either(85, 95, 90);
    t.npc.warfame = 450;
    t.npc.willpower = 200;
    t.npc.survival = 70;
    t.npc.body = 7;
    t.npc.maxstamina = 120;
    t.npc.traitrel = 9;
    t.npc.devotion = 400;
    t.npc.kind = 5;
    t.npc.masterlove = 20;
    t.npc.scarefactor = 0;
    t.npc.traitbrawler = 100;
    t.npc.traitsecret = 0;
    t.npc.ah = 180;
    t.npc.aw = 79;
    t.npc.traitshame = 50;
    t.npc.occult = 12;
  }
  text('  ');
  if (t.npc.girlid === 357) {
    t.npc.mother = 'Borika';
    t.npc.traitwarrior = 100;
    t.npc.traitjaded = 100;
    t.npc.traitwild = 100;
    t.npc.traitscav = 100;
    t.npc.ranged = 80;
    t.npc.melee = 70;
    t.npc.happiness = 15;
    t.npc.dex = 65;
    t.npc.int = 60;
    t.npc.str = 60;
    t.npc.warfame = 50;
    t.npc.willpower = 100;
    t.npc.survival = 90;
    t.npc.body = 6;
    t.npc.maxstamina = 100;
    t.npc.traitrel = 6;
    t.npc.devotion = 40;
    t.npc.kind = 50;
    t.npc.masterlove = 0;
    t.npc.scarefactor = 20;
    t.npc.ah = 167;
    t.npc.aw = 67;
    t.npc.traitdead = 100;
    t.npc.age = 23;
    t.npc.traitshame = 50;
  }
  text('  ');
  if (t.npc.girlid === 358) {
    text(' ');
    t.npc.mother = 'Erica';
    text(' ');
    t.npc.warfame = 250;
    text(' ');
    t.npc.traitwarrior = 100;
    text(' ');
    t.npc.traitjaded = 100;
    text(' ');
    t.npc.traitscav = 100;
    text(' ');
    t.npc.traitber = 100;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.happiness = 35;
    text(' ');
    t.npc.ranged = 35;
    text(' ');
    t.npc.melee = 65;
    text(' ');
    t.npc.charisma = 50;
    text(' ');
    t.npc.beauty = 55;
    text(' ');
    t.npc.med = 25;
    text(' ');
    t.npc.singing = 25;
    text(' ');
    t.npc.dex = 35;
    text(' ');
    t.npc.int = 40;
    text(' ');
    t.npc.maxstamina = 100;
    text(' ');
    t.npc.str = 110;
    text(' ');
    t.npc.survival = 60;
    text(' ');
    t.npc.body = 8;
    text(' ');
    t.npc.traitrel = 1;
    text(' ');
    t.npc.kind = 60;
    text(' ');
    t.npc.masterlove = 30;
    text(' ');
    t.npc.ah = 192;
    text(' ');
    t.npc.aw = 110;
    text(' ');
    t.npc.foods = 3;
    text(' ');
    t.npc.pussyxp = 97;
    text(' ');
    if (s.quest_interro !== 7) {
      t.npc.traitsecret = 200;
    }
    text('  ');
  }
  text('  ');
  if (t.npc.girlid === 359) {
    text(' ');
    t.npc.mother = 'Yennifer';
    text(' ');
    t.npc.age = 68;
    text(' ');
    t.npc.traitstate = 100;
    text(' ');
    t.npc.traitnobi = 100;
    text(' ');
    t.npc.traitwork = 100;
    text(' ');
    t.npc.discipline = 80;
    text(' ');
    t.npc.traitjaded = 100;
    text(' ');
    t.npc.traitdead = 100;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.traitwild = 0;
    text(' ');
    t.npc.traitun = 100;
    text(' ');
    t.npc.happiness = 35;
    text(' ');
    t.npc.dex = 15;
    text(' ');
    t.npc.int = 100;
    text(' ');
    t.npc.str = 50;
    text(' ');
    t.npc.warfame = 1500;
    text(' ');
    t.npc.prest = 7500;
    text(' ');
    t.npc.survival = 10;
    text(' ');
    t.npc.body = 6;
    text(' ');
    t.npc.maxstamina = 70;
    text(' ');
    t.npc.traitrel = 2;
    text(' ');
    t.npc.devotion = 2;
    text(' ');
    t.npc.kind = 20;
    text(' ');
    t.npc.masterlove = -50;
    text(' ');
    t.npc.ah = 180;
    text(' ');
    t.npc.aw = 85;
    text(' ');
    t.npc.admin = 140;
    text(' ');
    t.npc.aca = 98;
    text(' ');
    t.npc.tech = 80;
    text(' ');
    s.lancfirst = 1;
    text(' ');
    t.npc.ostatus = 5;
    text(' ');
    t.npc.pussyxp = 30;
    text(' ');
    t.npc.occult = 7;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 360) {
    text(' ');
    t.npc.mother = 'Dakota';
    text(' ');
    t.npc.age = 40;
    text(' ');
    t.npc.traitstate = 100;
    text(' ');
    t.npc.traitnobi = 100;
    text(' ');
    t.npc.traitwork = 100;
    text(' ');
    t.npc.discipline = 80;
    text(' ');
    t.npc.traitjaded = 100;
    text(' ');
    t.npc.traitdead = 100;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.happiness = 35;
    text(' ');
    t.npc.dex = 35;
    text(' ');
    t.npc.int = 90;
    text(' ');
    t.npc.str = 100;
    text(' ');
    t.npc.warfame = 1200;
    text(' ');
    t.npc.survival = 30;
    text(' ');
    t.npc.body = 7;
    text(' ');
    t.npc.maxstamina = 90;
    text(' ');
    t.npc.traitrel = 2;
    text(' ');
    t.npc.devotion = 45;
    text(' ');
    t.npc.kind = 20;
    text(' ');
    t.npc.masterlove = -50;
    text(' ');
    t.npc.ah = 182;
    text(' ');
    t.npc.aw = 89;
    text(' ');
    t.npc.admin = 80;
    text(' ');
    t.npc.aca = 50;
    text(' ');
    t.npc.tech = 100;
    text(' ');
    t.npc.ostatus = 5;
    text(' ');
    t.npc.prest = 250;
    text(' ');
    t.npc.pussyxp = 130;
    text(' ');
    t.npc.occult = 10;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 361) {
    text(' ');
    t.npc.mother = 'Asenath';
    text(' ');
    t.npc.age = 40;
    text(' ');
    t.npc.pussyxp = 70;
    text(' ');
    t.npc.traitwork = 100;
    text(' ');
    t.npc.discipline = 90;
    text(' ');
    t.npc.traitjaded = 100;
    text(' ');
    t.npc.traitemo = 100;
    text(' ');
    t.npc.happiness = 35;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.dex = 85;
    text(' ');
    t.npc.int = 90;
    text(' ');
    t.npc.str = 100;
    text(' ');
    t.npc.survival = 40;
    text(' ');
    t.npc.body = 7;
    text(' ');
    t.npc.maxstamina = 90;
    text(' ');
    t.npc.traitrel = 11;
    text(' ');
    t.npc.devotion = 400;
    text(' ');
    t.npc.kind = 10;
    text(' ');
    t.npc.masterlove = -50;
    text(' ');
    t.npc.ah = 186;
    text(' ');
    t.npc.aw = 92;
    text(' ');
    t.npc.admin = 40;
    text(' ');
    t.npc.aca = 80;
    text(' ');
    t.npc.tech = 60;
    text(' ');
    t.npc.ostatus = 5;
    text(' ');
    t.npc.occult = 80;
    text(' ');
    t.npc.taint = 22;
    text(' ');
    t.npc.traitdead = 100;
    text(' ');
    t.npc.occult = 50;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 362) {
    text(' ');
    t.npc.mother = 'Jennie';
    text(' ');
    t.npc.age = 42;
    text(' ');
    t.npc.traitwork = 100;
    text(' ');
    t.npc.discipline = 70;
    text(' ');
    t.npc.traitsub = 100;
    text(' ');
    t.npc.traittech = 100;
    text(' ');
    t.npc.happiness = 35;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.dex = 25;
    text(' ');
    t.npc.int = 90;
    text(' ');
    t.npc.str = 40;
    text(' ');
    t.npc.survival = 40;
    text(' ');
    t.npc.body = 6;
    text(' ');
    t.npc.maxstamina = 30;
    text(' ');
    t.npc.traitrel = 2;
    text(' ');
    t.npc.devotion = 40;
    text(' ');
    t.npc.kind = 80;
    text(' ');
    t.npc.masterlove = 50;
    text(' ');
    t.npc.ah = 169;
    text(' ');
    t.npc.aw = 56;
    text(' ');
    t.npc.admin = 40;
    text(' ');
    t.npc.aca = 20;
    text(' ');
    t.npc.tech = 100;
    text(' ');
    t.npc.ostatus = 2;
    text(' ');
    t.npc.status = 2;
    text(' ');
    t.npc.traitvanilla = 100;
    text(' ');
    t.npc.traitnerd = 100;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 0;
    text(' ');
    t.npc.traitextro = 0;
    text(' ');
    t.npc.traitpure = 100;
    text(' ');
    t.npc.traitextro = 0;
    text(' ');
    t.npc.traitmat = 0;
    text(' ');
    t.npc.ranged = 10;
    text(' ');
    t.npc.melee = 15;
    text(' ');
    t.npc.scarefactor = 0;
    text(' ');
    t.npc.traitbrawler = 0;
    text(' ');
    t.npc.traitwarrior = 0;
    text(' ');
    t.npc.traitaggro = 50;
    text(' ');
    t.npc.traitrela = 214;
    text(' ');
    t.npc.willpower = 39;
    text(' ');
    delete s.helm1;
    text(' ');
    s.helm1say = true;
    text(' ');
    t.npc.virgin = false;
    text(' ');
    t.npc.pussyxp = 77;
    text(' ');
    t.npc.traitrela2 = 100;
    text(' ');
    t.npc.prest = 5;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 214) {
    t.npc.mother = 'Ajvada';
    t.npc.age = 40;
    t.npc.agedays = 240;
    t.npc.traitwork = 100;
    t.npc.discipline = 70;
    t.npc.traitsub = 0;
    t.npc.traitsize = 100;
    t.npc.happiness = 35;
    t.npc.dex = 35;
    t.npc.int = 40;
    t.npc.domestic = 75;
    t.npc.str = 35;
    t.npc.survival = 20;
    t.npc.body = 3;
    t.npc.maxstamina = 30;
    t.npc.traitrel = 2;
    t.npc.devotion = 20;
    t.npc.kind = 100;
    t.npc.masterlove = 50;
    t.npc.ah = 166;
    t.npc.aw = 54;
    t.npc.admin = 20;
    t.npc.aca = 12;
    t.npc.tech = 10;
    t.npc.ostatus = 2;
    t.npc.status = 2;
    t.npc.traitvanilla = 100;
    t.npc.traitperv = 0;
    t.npc.traitdom = 0;
    t.npc.traitpure = 100;
    t.npc.traitextro = 50;
    t.npc.traitmat = 0;
    t.npc.ranged = 5;
    t.npc.melee = 2;
    t.npc.beauty = 60;
    t.npc.scarefactor = 0;
    t.npc.traitbrawler = 0;
    t.npc.traitaggro = 50;
    t.npc.traittech = 0;
    t.npc.traitwarrior = 0;
    t.npc.traitrela = 362;
    t.npc.willpower = 60;
    delete s.helm2;
    s.helm2say = true;
    t.npc.virgin = false;
    t.npc.analvirgin = false;
    t.npc.pussyxp = 58;
    t.npc.fertility = 18;
    t.npc.oralxp = 40;
    t.npc.analxp = 15;
    text(' ');
    t.npc.traitrela2 = 100;
    t.npc.traitshame = 50;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 215) {
    text(' ');
    t.npc.mother = 'Irén';
    text(' ');
    t.npc.age = 23;
    text(' ');
    t.npc.agedays = 240;
    text(' ');
    t.npc.happiness = 35;
    text(' ');
    t.npc.ah = 169;
    text('  ');
    t.npc.aw = 54;
    text('   ');
    t.npc.ostatus = 2;
    text(' ');
    t.npc.status = 2;
    text(' ');
    t.npc.prest = 10;
    text(' ');
    t.npc.occult = 25;
    text(' ');
    t.npc.dancing = 35;
    text(' ');
    t.npc.dex = 35;
    text(' ');
    t.npc.int = 60;
    text('  ');
    t.npc.str = 35;
    text('  ');
    t.npc.willpower = 60;
    text(' ');
    t.npc.maxstamina = 30;
    text(' ');
    t.npc.discipline = 10;
    text('  ');
    t.npc.domestic = 10;
    text(' ');
    t.npc.survival = 10;
    text(' ');
    t.npc.admin = 25;
    text(' ');
    t.npc.aca = 70;
    text(' ');
    t.npc.tech = 20;
    text(' ');
    t.npc.ranged = 5;
    text(' ');
    t.npc.melee = 5;
    text(' ');
    t.npc.beauty = 80;
    text(' ');
    t.npc.kind = 40;
    text('    ');
    t.npc.body = 3;
    text(' ');
    t.npc.traitrel = 5;
    text('  ');
    t.npc.devotion = 20;
    text('  ');
    t.npc.masterlove = 50;
    text('  ');
    t.npc.scarefactor = 0;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 0;
    text(' ');
    t.npc.traitpure = 100;
    text(' ');
    t.npc.traitextro = 0;
    text('  ');
    t.npc.traitwork = 0;
    text(' ');
    t.npc.traitnerd = 100;
    text(' ');
    t.npc.traitmat = 100;
    text('  ');
    t.npc.traitbrawler = 0;
    text(' ');
    t.npc.traitwarrior = 0;
    text(' ');
    t.npc.traitvestal = 100;
    text(' ');
    t.npc.traitshame = 50;
    text('  ');
    t.npc.traitsub = 100;
    text('  ');
    t.npc.traitsize = 100;
    text('  ');
    t.npc.virgin = true;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
    t.npc.pussyxp = 0;
    text(' ');
    t.npc.oralxp = 0;
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.deepxp = 0;
    text(' ');
    t.npc.likepussy = 0;
    text(' ');
    t.npc.likeoral = 60;
    text(' ');
    t.npc.likeanal = 90;
    text(' ');
    t.npc.pussywear = 0;
    text(' ');
    t.npc.lesbian = 30;
    text(' ');
    t.npc.fertility = 88;
    text(' ');
    t.npc.taint = 21;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 217) {
    text(' ');
    t.npc.mother = 'Tanaria';
    text(' ');
    t.npc.age = 36;
    text(' ');
    t.npc.agedays = 123;
    text(' ');
    t.npc.happiness = 40;
    text(' ');
    t.npc.ah = 168;
    text('  ');
    t.npc.aw = 59;
    text('   ');
    t.npc.ostatus = 2;
    text(' ');
    t.npc.status = 2;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.dex = 45;
    text(' ');
    t.npc.int = 65;
    text('  ');
    t.npc.str = 45;
    text('  ');
    t.npc.willpower = 35;
    text(' ');
    t.npc.maxstamina = 60;
    text(' ');
    t.npc.discipline = 50;
    text('  ');
    t.npc.domestic = 85;
    text(' ');
    t.npc.survival = 25;
    text(' ');
    t.npc.admin = 25;
    text(' ');
    t.npc.aca = 25;
    text(' ');
    t.npc.tech = 30;
    text(' ');
    t.npc.ranged = 45;
    text(' ');
    t.npc.melee = 25;
    text(' ');
    t.npc.beauty = 65;
    text(' ');
    t.npc.charisma = 65;
    text(' ');
    t.npc.kind = 60;
    text('    ');
    t.npc.body = 4;
    text(' ');
    t.npc.traitrel = 2;
    text('  ');
    t.npc.devotion = 55;
    text('  ');
    t.npc.masterlove = 60;
    text('  ');
    t.npc.scarefactor = 0;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 0;
    text(' ');
    t.npc.traitpure = 50;
    text(' ');
    t.npc.traitextro = 0;
    text('  ');
    t.npc.traitwork = 100;
    text(' ');
    t.npc.traitnerd = 0;
    text(' ');
    t.npc.traitmat = 100;
    text('  ');
    t.npc.traitbrawler = 0;
    text(' ');
    t.npc.traitwarrior = 0;
    text('  ');
    t.npc.traitsub = 100;
    text('  ');
    t.npc.traitsize = 100;
    text('  ');
    t.npc.likesadist = 25;
    text(' ');
    t.npc.virgin = false;
    text(' ');
    t.npc.analvirgin = false;
    text(' ');
    t.npc.pussyxp = 50;
    text(' ');
    t.npc.oralxp = 40;
    text(' ');
    t.npc.analxp = 30;
    text(' ');
    t.npc.likepussy = 50;
    text(' ');
    t.npc.likeoral = 60;
    text(' ');
    t.npc.likeanal = 20;
    text(' ');
    t.npc.pussywear = 0;
    text(' ');
    t.npc.lesbian = 0;
    text(' ');
    t.npc.fertility = 35;
    text(' ');
    t.npc.taint = 0;
    text(' ');
    t.npc.traitrela = 23;
    text(' ');
    t.npc.traitrela2 = 100;
    text(' ');
    s.npc.av23.traitrela = 217;
    text(' ');
    s.npc.av23.traitrela2 = 100;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 219) {
    text(' ');
    t.npc.mother = 'Camara';
    text(' ');
    t.npc.age = 20;
    text(' ');
    t.npc.agedays = 24;
    text(' ');
    t.npc.happiness = 5;
    text(' ');
    t.npc.ah = 167;
    text('  ');
    t.npc.aw = 49;
    text('   ');
    t.npc.ostatus = 2;
    text(' ');
    t.npc.status = 1;
    text(' ');
    t.npc.prest = 0;
    text(' ');
    t.npc.dex = 75;
    text(' ');
    t.npc.int = 40;
    text('  ');
    t.npc.str = 35;
    text('  ');
    t.npc.willpower = -15;
    text(' ');
    t.npc.maxstamina = 90;
    text(' ');
    t.npc.discipline = 100;
    text('  ');
    t.npc.domestic = 50;
    text(' ');
    t.npc.survival = 20;
    text(' ');
    t.npc.admin = 5;
    text(' ');
    t.npc.aca = 20;
    text(' ');
    t.npc.tech = 10;
    text(' ');
    t.npc.ranged = 15;
    text(' ');
    t.npc.melee = 15;
    text(' ');
    t.npc.beauty = 68;
    text(' ');
    t.npc.kind = 40;
    text('    ');
    t.npc.body = 2;
    text(' ');
    t.npc.traitrel = 5;
    text('  ');
    t.npc.devotion = 40;
    text('  ');
    t.npc.masterlove = 20;
    text('  ');
    t.npc.scarefactor = 0;
    text(' ');
    t.npc.traittech = 0;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 0;
    text(' ');
    t.npc.traitaggro = 30;
    text(' ');
    t.npc.traitpure = 50;
    text(' ');
    t.npc.traitstarlet = 0;
    text(' ');
    t.npc.traitemo = 100;
    text(' ');
    t.npc.traitjaded = 75;
    text(' ');
    t.npc.traitextro = 0;
    text('  ');
    t.npc.traitwork = 100;
    text(' ');
    t.npc.traitnerd = 0;
    text(' ');
    t.npc.traitmat = 0;
    text('  ');
    t.npc.traitbrawler = 0;
    text(' ');
    t.npc.traitwarrior = 0;
    text(' ');
    t.npc.traitshame = 50;
    text('  ');
    t.npc.traitsub = 100;
    text('  ');
    t.npc.virgin = false;
    text(' ');
    t.npc.analvirgin = false;
    text(' ');
    t.npc.pussyxp = 120;
    text(' ');
    t.npc.oralxp = 96;
    text(' ');
    t.npc.analxp = 120;
    text(' ');
    t.npc.deepxp = 100;
    text(' ');
    t.npc.likepussy = 20;
    text(' ');
    t.npc.likeoral = 6;
    text(' ');
    t.npc.likeanal = 0;
    text(' ');
    t.npc.pussywear = 70;
    text(' ');
    s.rosenasay = 1;
    text(' ');
    t.npc.lesbian = 10;
    text(' ');
    t.npc.fertility = 80;
    text(' ');
    t.npc.taint = 0;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 331 && t.npc.girlname === 'Sven') {
    text(' ');
    t.npc.kind = 5;
    text(' ');
    t.npc.traitpure = 0;
    text(' ');
    t.npc.traitperv = 100;
    text(' ');
    t.npc.traitman = random(60, 100);
    text(' ');
    t.npc.hygiene = 0;
    text(' ');
    t.npc.traitjaded = 100;
    text(' ');
    t.npc.beauty = 10;
    text(' ');
    t.npc.charisma = 10;
    text(' ');
    t.npc.discipline = 15;
    text(' ');
    t.npc.traitbrawler = 100;
    text(' ');
    t.npc.traitscav = 100;
    text(' ');
    t.npc.ranged = 30;
    text(' ');
    t.npc.melee = 75;
    text(' ');
    t.npc.survival = 40;
    text(' ');
    t.npc.likesadist = 69;
    text(' ');
    t.npc.traitshame = 0;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 218) {
    text(' ');
    t.npc.mother = 'Erica';
    text(' ');
    t.npc.age = 18;
    text(' ');
    t.npc.agedays = 24;
    text(' ');
    t.npc.happiness = 35;
    text(' ');
    t.npc.ah = 165;
    text('  ');
    t.npc.aw = 49;
    text('   ');
    t.npc.ostatus = 2;
    text(' ');
    t.npc.status = 2;
    text(' ');
    t.npc.dex = 95;
    text(' ');
    t.npc.int = 60;
    text('  ');
    t.npc.str = 38;
    text('  ');
    t.npc.willpower = 40;
    text(' ');
    t.npc.maxstamina = 70;
    text(' ');
    t.npc.discipline = 50;
    text('  ');
    t.npc.domestic = 15;
    text(' ');
    t.npc.survival = 15;
    text(' ');
    t.npc.admin = 5;
    text(' ');
    t.npc.aca = 7;
    text(' ');
    t.npc.tech = 5;
    text(' ');
    t.npc.ranged = 15;
    text(' ');
    t.npc.melee = 15;
    text(' ');
    t.npc.beauty = 85;
    text(' ');
    t.npc.charisma = 45;
    text(' ');
    t.npc.kind = 40;
    text(' ');
    t.npc.acro = 100;
    text('    ');
    t.npc.body = 2;
    text(' ');
    t.npc.traitrel = 2;
    text('  ');
    t.npc.devotion = 25;
    text(' ');
    t.npc.masterlove = 50;
    text('  ');
    t.npc.scarefactor = 0;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 0;
    text(' ');
    t.npc.traitpure = 50;
    text(' ');
    t.npc.traitstarlet = 100;
    text(' ');
    t.npc.traitextro = 100;
    text('  ');
    t.npc.traitwork = 100;
    text(' ');
    t.npc.traitnerd = 0;
    text(' ');
    t.npc.traitmat = 100;
    text('  ');
    t.npc.traitbrawler = 0;
    text(' ');
    t.npc.traitwarrior = 0;
    text(' ');
    t.npc.traitshame = 50;
    text('  ');
    t.npc.traitsub = 0;
    text('  ');
    t.npc.traitsize = 100;
    text('  ');
    t.npc.prest = 5;
    text(' ');
    t.npc.likesadist = 5;
    text(' ');
    t.npc.virgin = true;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
    t.npc.pussyxp = 0;
    text(' ');
    t.npc.oralxp = 0;
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.likepussy = 0;
    text(' ');
    t.npc.likeoral = 60;
    text(' ');
    t.npc.likeanal = 0;
    text(' ');
    t.npc.pussywear = 0;
    text(' ');
    t.npc.deepxp = 0;
    text(' ');
    t.npc.lesbian = 10;
    text(' ');
    t.npc.fertility = 95;
    text(' ');
    t.npc.taint = 0;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 363) {
    text(' ');
    t.npc.mother = 'Balinda';
    text(' ');
    t.npc.age = 55;
    text(' ');
    t.npc.agedays = 20;
    text(' ');
    t.npc.happiness = 35;
    text(' ');
    t.npc.ah = 189;
    text('  ');
    t.npc.aw = 104;
    text('   ');
    t.npc.ostatus = 5;
    text(' ');
    t.npc.status = 1;
    text(' ');
    t.npc.dex = 35;
    text(' ');
    t.npc.int = 80;
    text('  ');
    t.npc.str = 105;
    text('  ');
    t.npc.willpower = 100;
    text(' ');
    t.npc.maxstamina = 100;
    text(' ');
    t.npc.discipline = 90;
    text('  ');
    t.npc.domestic = 10;
    text(' ');
    t.npc.survival = 100;
    text(' ');
    t.npc.admin = 75;
    text(' ');
    t.npc.aca = 70;
    text(' ');
    t.npc.tech = 40;
    text(' ');
    t.npc.ranged = 95;
    text(' ');
    t.npc.melee = 95;
    text(' ');
    t.npc.beauty = 20;
    text(' ');
    t.npc.kind = 10;
    text('  ');
    t.npc.occult = 2;
    text('  ');
    t.npc.body = 7;
    text(' ');
    t.npc.traitrel = 6;
    text('  ');
    t.npc.devotion = 20;
    text('  ');
    t.npc.masterlove = 0;
    text('  ');
    t.npc.scarefactor = 5;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 100;
    text(' ');
    t.npc.traitpure = 0;
    text(' ');
    t.npc.traitextro = 50;
    text(' ');
    t.npc.traitwork = 100;
    text(' ');
    t.npc.traitnerd = 100;
    text(' ');
    t.npc.traitmat = 100;
    text('  ');
    t.npc.traitbrawler = 0;
    text(' ');
    t.npc.traitwarrior = 100;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.virgin = false;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
    t.npc.pussyxp = 100;
    text(' ');
    t.npc.oralxp = 0;
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.fertility = 8;
    text(' ');
    t.npc.taint = 11;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 364) {
    text(' ');
    t.npc.mother = 'Cinti';
    text(' ');
    t.npc.age = 35;
    text(' ');
    t.npc.agedays = 40;
    text(' ');
    t.npc.happiness = 25;
    text(' ');
    t.npc.ah = 192;
    text('  ');
    t.npc.aw = 104;
    text('   ');
    t.npc.ostatus = 5;
    text(' ');
    t.npc.status = 1;
    text(' ');
    t.npc.foods = 3;
    text(' ');
    t.npc.dex = 65;
    text(' ');
    t.npc.int = 80;
    text('  ');
    t.npc.str = 115;
    text('  ');
    t.npc.willpower = 110;
    text(' ');
    t.npc.maxstamina = 110;
    text(' ');
    t.npc.discipline = 90;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.occult = 4;
    text('  ');
    t.npc.domestic = 1;
    text(' ');
    t.npc.survival = 76;
    text(' ');
    t.npc.admin = 55;
    text(' ');
    t.npc.aca = 20;
    text(' ');
    t.npc.tech = 75;
    text(' ');
    t.npc.ranged = 105;
    text(' ');
    t.npc.melee = 85;
    text(' ');
    t.npc.beauty = 40;
    text(' ');
    t.npc.kind = 10;
    text('    ');
    t.npc.body = 8;
    text(' ');
    t.npc.traitrel = 1;
    text('  ');
    t.npc.devotion = 80;
    text('  ');
    t.npc.masterlove = 0;
    text('  ');
    t.npc.scarefactor = 10;
    text(' ');
    t.npc.traitweapon = 3;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 100;
    text(' ');
    t.npc.traitpure = 0;
    text(' ');
    t.npc.traitextro = 50;
    text(' ');
    t.npc.traitwork = 100;
    text(' ');
    t.npc.traitnerd = 0;
    text(' ');
    t.npc.traitmat = 0;
    text('  ');
    t.npc.traitbrawler = 0;
    text(' ');
    t.npc.traitwarrior = 100;
    text(' ');
    t.npc.virgin = false;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
    t.npc.pussyxp = 160;
    text(' ');
    t.npc.oralxp = 0;
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.fertility = 18;
    text(' ');
    t.npc.taint = 10;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 365) {
    text(' ');
    t.npc.mother = 'A bitch';
    text(' ');
    t.npc.agedays = 40;
    text(' ');
    t.npc.happiness = 25;
    text(' ');
    t.npc.ah = 190;
    text('  ');
    t.npc.aw = 98;
    text('  ');
    t.npc.status = 1;
    text(' ');
    t.npc.foods = 2;
    text(' ');
    t.npc.dex = 65;
    text(' ');
    t.npc.int = 80;
    text('  ');
    t.npc.str = 100;
    text('  ');
    t.npc.willpower = 110;
    text(' ');
    t.npc.maxstamina = 110;
    text(' ');
    t.npc.discipline = 90;
    text(' ');
    t.npc.likesadist = 90;
    text('  ');
    t.npc.domestic = 10;
    text(' ');
    t.npc.survival = 75;
    text(' ');
    t.npc.admin = 55;
    text(' ');
    t.npc.aca = 40;
    text(' ');
    t.npc.tech = 80;
    text(' ');
    t.npc.ranged = 85;
    text(' ');
    t.npc.melee = 65;
    text(' ');
    t.npc.beauty = 30;
    text(' ');
    t.npc.kind = 5;
    text('    ');
    t.npc.body = 7;
    text(' ');
    t.npc.traitrel = 1;
    text('  ');
    t.npc.devotion = 110;
    text('  ');
    t.npc.masterlove = 0;
    text('  ');
    t.npc.scarefactor = 5;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 100;
    text(' ');
    t.npc.traitdom = 100;
    text(' ');
    t.npc.traitpure = 0;
    text(' ');
    t.npc.traitwarrior = 100;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.virgin = false;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
    t.npc.pussyxp = 125;
    text(' ');
    t.npc.oralxp = 0;
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.fertility = 60;
    text(' ');
    t.npc.taint = 16;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 366) {
    text(' ');
    t.npc.mother = 'Abigail';
    text(' ');
    t.npc.age = 59;
    text(' ');
    t.npc.agedays = 40;
    text(' ');
    t.npc.happiness = 25;
    text(' ');
    t.npc.ah = 188;
    text('  ');
    t.npc.aw = 88;
    text('  ');
    t.npc.status = 1;
    text(' ');
    t.npc.foods = 2;
    text(' ');
    t.npc.dex = 25;
    text(' ');
    t.npc.int = 50;
    text('  ');
    t.npc.str = 60;
    text('  ');
    t.npc.willpower = 90;
    text(' ');
    t.npc.maxstamina = 80;
    text(' ');
    t.npc.discipline = 60;
    text(' ');
    t.npc.likesadist = 10;
    text('  ');
    t.npc.domestic = 40;
    text('   ');
    t.npc.garden = 40;
    text(' ');
    t.npc.survival = 75;
    text(' ');
    t.npc.admin = 25;
    text(' ');
    t.npc.aca = 20;
    text(' ');
    t.npc.tech = 10;
    text(' ');
    t.npc.occult = 3;
    text(' ');
    t.npc.ranged = 65;
    text(' ');
    t.npc.melee = 45;
    text(' ');
    t.npc.beauty = 30;
    text(' ');
    t.npc.kind = 35;
    text('    ');
    t.npc.body = 7;
    text(' ');
    t.npc.traitrel = 2;
    text('  ');
    t.npc.devotion = random(0, 77);
    text('  ');
    t.npc.masterlove = 0;
    text('  ');
    t.npc.scarefactor = 5;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 100;
    text(' ');
    t.npc.traitpure = 40;
    text(' ');
    t.npc.traitwarrior = 0;
    text(' ');
    t.npc.traitwild = 100;
    text(' ');
    t.npc.traitcompany = 'The Walkers';
    text(' ');
    t.npc.aback5 = 'The Walkers';
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.virgin = false;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
    t.npc.pussyxp = 95;
    text(' ');
    t.npc.oralxp = 0;
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.fertility = 10;
    text(' ');
    t.npc.taint = 4;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 367) {
    text(' ');
    t.npc.mother = 'Rose';
    text(' ');
    t.npc.age = 29;
    text(' ');
    t.npc.agedays = 10;
    text(' ');
    t.npc.happiness = 45;
    text(' ');
    t.npc.ah = 180;
    text('  ');
    t.npc.aw = 75;
    text('  ');
    t.npc.status = 1;
    text(' ');
    t.npc.foods = 2;
    text(' ');
    t.npc.dex = 55;
    text(' ');
    t.npc.int = 40;
    text('  ');
    t.npc.str = 70;
    text('  ');
    t.npc.willpower = 50;
    text(' ');
    t.npc.maxstamina = 90;
    text(' ');
    t.npc.discipline = 50;
    text(' ');
    t.npc.likesadist = 16;
    text('  ');
    t.npc.domestic = 20;
    text('   ');
    t.npc.garden = 45;
    text(' ');
    t.npc.survival = 45;
    text(' ');
    t.npc.admin = 15;
    text(' ');
    t.npc.aca = 10;
    text(' ');
    t.npc.tech = 10;
    text(' ');
    t.npc.ranged = 75;
    text(' ');
    t.npc.melee = 65;
    text(' ');
    t.npc.beauty = 30;
    text(' ');
    t.npc.kind = 45;
    text('    ');
    t.npc.body = 7;
    text(' ');
    t.npc.traitrel = 2;
    text('  ');
    t.npc.devotion = random(0, 77);
    text('  ');
    t.npc.masterlove = 0;
    text('  ');
    t.npc.scarefactor = 5;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 0;
    text(' ');
    t.npc.traitpure = 0;
    text(' ');
    t.npc.traitwarrior = 0;
    text(' ');
    t.npc.traittrad = 100;
    text(' ');
    t.npc.traitcompany = 'The Walkers';
    text(' ');
    t.npc.aback5 = 'The Walkers';
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.virgin = false;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
    t.npc.pussyxp = 45;
    text(' ');
    t.npc.oralxp = 0;
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.fertility = 50;
    text(' ');
    t.npc.taint = 0;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 368) {
    text(' ');
    t.npc.mother = 'Rose';
    text(' ');
    t.npc.age = 27;
    text(' ');
    t.npc.agedays = 80;
    text(' ');
    t.npc.happiness = 45;
    text(' ');
    t.npc.ah = 182;
    text('  ');
    t.npc.aw = 80;
    text('  ');
    t.npc.status = 1;
    text(' ');
    t.npc.foods = 2;
    text(' ');
    t.npc.dex = 35;
    text(' ');
    t.npc.int = 60;
    text('  ');
    t.npc.str = 60;
    text('  ');
    t.npc.willpower = 40;
    text(' ');
    t.npc.maxstamina = 96;
    text(' ');
    t.npc.discipline = 40;
    text(' ');
    t.npc.likesadist = 25;
    text('  ');
    t.npc.domestic = 20;
    text('   ');
    t.npc.garden = 85;
    text(' ');
    t.npc.survival = 45;
    text(' ');
    t.npc.admin = 5;
    text(' ');
    t.npc.aca = 15;
    text(' ');
    t.npc.tech = 10;
    text(' ');
    t.npc.ranged = 75;
    text(' ');
    t.npc.melee = 60;
    text(' ');
    t.npc.beauty = 35;
    text(' ');
    t.npc.kind = 45;
    text('    ');
    t.npc.body = 7;
    text(' ');
    t.npc.traitrel = 2;
    text('  ');
    t.npc.devotion = random(0, 77);
    text('  ');
    t.npc.masterlove = 0;
    text('  ');
    t.npc.scarefactor = 3;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 0;
    text(' ');
    t.npc.traitpure = 40;
    text(' ');
    t.npc.traitwarrior = 0;
    text(' ');
    t.npc.traittrad = 100;
    text(' ');
    t.npc.traitcompany = 'The Walkers';
    text(' ');
    t.npc.aback5 = 'The Walkers';
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.virgin = false;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
    t.npc.pussyxp = 45;
    text(' ');
    t.npc.oralxp = 0;
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.fertility = 50;
    text(' ');
    t.npc.taint = 0;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 369) {
    text(' ');
    t.npc.mother = 'Rose';
    text(' ');
    t.npc.age = 12;
    text(' ');
    t.npc.agedays = 50;
    text(' ');
    t.npc.happiness = 55;
    text(' ');
    t.npc.ah = 145;
    text('  ');
    t.npc.aw = 40;
    text('  ');
    t.npc.status = 1;
    text(' ');
    t.npc.foods = 2;
    text(' ');
    t.npc.dex = 85;
    text(' ');
    t.npc.int = 40;
    text('  ');
    t.npc.str = 30;
    text('  ');
    t.npc.willpower = 40;
    text(' ');
    t.npc.maxstamina = 75;
    text(' ');
    t.npc.discipline = 60;
    text(' ');
    t.npc.likesadist = 5;
    text(' ');
    t.npc.occult = 4;
    text('  ');
    t.npc.domestic = 30;
    text('   ');
    t.npc.garden = 45;
    text(' ');
    t.npc.survival = 25;
    text(' ');
    t.npc.admin = 1;
    text(' ');
    t.npc.aca = 25;
    text(' ');
    t.npc.tech = 50;
    text(' ');
    t.npc.ranged = 55;
    text(' ');
    t.npc.melee = 40;
    text(' ');
    t.npc.beauty = 45;
    text(' ');
    t.npc.kind = 70;
    text('    ');
    t.npc.body = 6;
    text(' ');
    t.npc.traitrel = 2;
    text('  ');
    t.npc.devotion = random(0, 77);
    text('  ');
    t.npc.masterlove = 5;
    text('  ');
    t.npc.scarefactor = 0;
    text(' ');
    t.npc.traitvanilla = 100;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 0;
    text(' ');
    t.npc.traitpure = 40;
    text(' ');
    t.npc.traitwarrior = 0;
    text(' ');
    t.npc.traittrad = 0;
    text(' ');
    t.npc.traitnerd = 100;
    text(' ');
    t.npc.traittech = 100;
    text(' ');
    t.npc.traitcompany = 'The Walkers';
    text(' ');
    t.npc.aback5 = 'The Walkers';
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.virgin = true;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
    t.npc.pussyxp = 0;
    text(' ');
    t.npc.oralxp = 0;
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.fertility = 50;
    text(' ');
    t.npc.taint = 0;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 370) {
    text(' ');
    t.npc.mother = 'Satomi';
    text(' ');
    t.npc.agedays = 20;
    text(' ');
    t.npc.age = 42;
    text(' ');
    t.npc.happiness = 25;
    text(' ');
    t.npc.ah = 180;
    text('  ');
    t.npc.aw = 78;
    text('  ');
    t.npc.status = 1;
    text(' ');
    t.npc.foods = 2;
    text(' ');
    t.npc.dex = 110;
    text(' ');
    t.npc.int = 85;
    text('  ');
    t.npc.str = 90;
    text('  ');
    t.npc.willpower = 120;
    text(' ');
    t.npc.maxstamina = 120;
    text(' ');
    t.npc.discipline = 90;
    text(' ');
    t.npc.likesadist = 0;
    text('  ');
    t.npc.domestic = 20;
    text(' ');
    t.npc.survival = 80;
    text(' ');
    t.npc.admin = 45;
    text(' ');
    t.npc.aca = 80;
    text(' ');
    t.npc.tech = 20;
    text(' ');
    t.npc.occult = 8;
    text(' ');
    t.npc.ranged = 75;
    text(' ');
    t.npc.melee = 105;
    text(' ');
    t.npc.beauty = 40;
    text(' ');
    t.npc.kind = 70;
    text('  ');
    t.npc.garden = 85;
    text('    ');
    t.npc.body = 7;
    text(' ');
    t.npc.traitrel = 7;
    text('  ');
    t.npc.devotion = 200;
    text('  ');
    t.npc.masterlove = 10;
    text('  ');
    t.npc.scarefactor = 2;
    text(' ');
    t.npc.traitvanilla = 0;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitdom = 0;
    text(' ');
    t.npc.traitpure = 100;
    text(' ');
    t.npc.traitwarrior = 100;
    text(' ');
    t.npc.traittrad = 100;
    text(' ');
    t.npc.traitwild = 100;
    text(' ');
    t.npc.traittech = 0;
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
    t.npc.virgin = false;
    text(' ');
    t.npc.analvirgin = true;
    text(' ');
    t.npc.pussyxp = 67;
    text(' ');
    t.npc.oralxp = 0;
    text(' ');
    t.npc.analxp = 0;
    text(' ');
    t.npc.fertility = 60;
    text(' ');
    t.npc.taint = 2;
    text(' ');
    t.npc.warfame = 111;
    text(' ');
    t.npc.prest = 50;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 49) {
    text(' ');
    t.npc.mother = 'Republic';
    text(' ');
    t.npc.traitshame = 50;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 48) {
    text(' ');
    t.npc.traitnobi = 100;
    text(' ');
    t.npc.traitatt = 100;
    text(' ');
    t.npc.traitperv = 0;
    text(' ');
    t.npc.traitimperial = 100;
    text(' ');
    t.npc.himp = 3;
    text(' ');
    t.npc.warfame = 2100;
    text(' ');
    t.npc.prest = 430;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 52) {
    text(' ');
    t.npc.cummouth = 1;
    text(' ');
    t.npc.semenswallowed = 7;
    text(' ');
    t.npc.mother = 'Cassie';
    text(' ');
    t.npc.prest = 1250;
    text(' ');
    t.npc.warfame = 245;
    text(' ');
    t.npc.taint = 5;
    text(' ');
    if (s.load >= 3) {
      text(' ');
      t.npc.semenswallowed = 40;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 39) {
    t.npc.warfame = 1200;
  }
  text('  ');
  if (
    t.npc.traitaggro <= 24 &&
    (t.npc.traitbrawler >= 100 || t.npc.traitwarrior >= 100 || t.npc.ranged >= 60 || t.npc.melee >= 60)
  ) {
    text(' ');
    t.npc.traitaggro = 50;
    text(' ');
  }
  text(' ');
  if (t.npc.traitpure <= 24 && t.npc.traitaggro === 0) {
    t.npc.traitaggro = 50;
  }
  text(' ');
  if (t.npc.girlid >= 300) {
    text(' ');
    t.npc.traitsize = 0;
    text(' ');
    t.npc.traitfem = 0;
    text(' ');
    if (t.npc.body >= 8) {
      t.npc.foods = 3;
    }
    text(' ');
  }
  text(' ');
  t.testoral = s.ran_oralxp;
  text('  ');
  if (s.newrandie === true) {
    text(' ');
    t.npc.newrandie = true;
    text(' ');
    t.addingnewran = true;
    text(' ');
    t.npc.ah = s.ran_height;
    text(' ');
    t.npc.aw = s.ran_we;
    text(' ');
    t.npc.body = s.ran_body;
    text(' ');
    t.npc.orgbody = t.npc.body;
    text('  ');
    if (s.aback !== undefined) {
      t.npc.aback = s.aback;
    }
    text(' ');
    if (s.aback1 !== undefined) {
      t.npc.aback1 = s.aback1;
    }
    text(' ');
    if (s.aback2 !== undefined) {
      t.npc.aback2 = s.aback2;
    }
    text(' ');
    if (s.aback3 !== undefined) {
      t.npc.aback3 = s.aback3;
    }
    text(' ');
    if (s.aback4 !== undefined) {
      t.npc.aback4 = s.aback4;
    }
    text(' ');
    if (s.aback5 !== undefined) {
      t.npc.aback5 = s.aback5;
    }
    text(' ');
    if (s.aback6 !== undefined) {
      t.npc.aback6 = s.aback6;
    }
    text(' ');
    if (s.aback7 !== undefined) {
      t.npc.aback7 = s.aback7;
    }
    text(' ');
    if (s.aback8 !== undefined) {
      t.npc.aback8 = s.aback8;
    }
    text(' ');
    if (s.aback9 !== undefined) {
      t.npc.aback9 = s.aback9;
    }
    text(' ');
    if (s.aback10 !== undefined) {
      t.npc.aback10 = s.aback10;
    }
    text(' ');
    if (s.ran_admin >= 1) {
      t.npc.admin = s.ran_admin;
    } else {
      t.npc.admin = random(0, 10);
    }
    text(' ');
    if (s.ran_warfame >= 1) {
      t.npc.warfame = s.ran_warfame;
    } else {
      t.npc.warfame = 0;
    }
    text(' ');
    if (s.ran_prest >= 1) {
      t.npc.prest = s.ran_prest;
    } else {
      t.npc.prest = 0;
    }
    text(' ');
    if (s.ran_prostscore >= 1) {
      t.npc.prostscore = s.ran_prostscore;
    } else {
      t.npc.prostscore = 0;
    }
    text(' ');
    if (s.ran_lesbian >= 1) {
      t.npc.lesbian = s.ran_lesbian;
    } else {
      t.npc.lesbian = 0;
    }
    text(' ');
    if (s.ran_taint >= 1) {
      t.npc.taint = s.ran_taint;
    } else {
      t.npc.taint = 0;
    }
    text(' ');
    if (s.ran_himp >= 1) {
      t.npc.himp = s.ran_himp;
    } else {
      t.npc.himp = 0;
    }
    text(' ');
    if (s.ran_singing >= 1) {
      text(' ');
      t.npc.singing = s.ran_singing;
      text(' ');
    } else {
      text(' ');
      t.npc.singing = 0;
      text(' ');
    }
    text(' ');
    if (s.ran_occult >= 1) {
      text(' ');
      t.npc.occult = s.ran_occult;
      text(' ');
    } else {
      text(' ');
      t.npc.occult = 0;
      text(' ');
    }
    text(' ');
    t.testatt = s.ran_traitatt;
    text(' ');
    if (s.ran_traitcompany !== undefined) {
      t.npc.traitcompany = s.ran_traitcompany;
    } else {
      t.npc.traitcompany = 0;
    }
    text(' ');
    if (s.ran_traitweapon >= 1) {
      t.npc.traitweapon = s.ran_traitweapon;
    } else {
      t.npc.traitweapon = 0;
    }
    text(' ');
    if (s.ran_traitber >= 1) {
      t.npc.traitber = s.ran_traitber;
    }
    text(' ');
    if (s.ran_traitextro >= 0) {
      t.npc.traitextro = s.ran_traitextro;
    } else {
      t.npc.traitextro = 50;
    }
    text(' ');
    if (s.ran_traitscav >= 1) {
      t.npc.traitscav = s.ran_traitscav;
    } else {
      t.npc.traitscav = 0;
    }
    text(' ');
    if (s.ran_traitwild >= 1) {
      t.npc.traitwild = s.ran_traitwild;
    } else {
      t.npc.traitwild = 0;
    }
    text(' ');
    if (s.ran_traittech >= 1) {
      t.npc.traittech = s.ran_traittech;
    } else {
      t.npc.traittech = 0;
    }
    text(' ');
    if (s.ran_traitnerd >= 1) {
      t.npc.traitnerd = s.ran_traitnerd;
    } else {
      t.npc.traitnerd = 0;
    }
    text(' ');
    if (s.ran_traitjaded >= 1) {
      t.npc.traitjaded = s.ran_traitjaded;
    } else {
      t.npc.traitjaded = 0;
    }
    text(' ');
    if (s.ran_traitwarrior >= 1) {
      t.npc.traitwarrior = s.ran_traitwarrior;
    } else {
      t.npc.traitwarrior = 0;
    }
    text(' ');
    if (s.ran_traitcrack >= 1) {
      t.npc.traitcrack = s.ran_traitcrack;
    } else {
      t.npc.traitcrack = 0;
    }
    text(' ');
    if (s.ran_traitbrawler >= 1) {
      t.npc.traitbrawler = s.ran_traitbrawler;
    } else {
      t.npc.traitbrawler = 0;
    }
    text(' ');
    if (s.ran_traitfem >= 1) {
      t.npc.traitfem = s.ran_traitfem;
    } else {
      t.npc.traitfem = 0;
    }
    text(' ');
    if (s.ran_traitsweet >= 1) {
      t.npc.traitsweet = s.ran_traitsweet;
    } else {
      t.npc.traitsweet = 0;
    }
    text(' ');
    if (s.ran_traitstarlet >= 1) {
      t.npc.traitstarlet = s.ran_traitstarlet;
    } else {
      t.npc.traitstarlet = 0;
    }
    text(' ');
    if (s.ran_traitvanilla >= 1) {
      t.npc.traitvanilla = s.ran_traitvanilla;
    } else {
      t.npc.traitvanilla = 0;
    }
    text(' ');
    if (s.ran_traitshame >= 0) {
      t.npc.traitshame = s.ran_traitshame;
    } else {
      t.npc.traitshame = 50;
    }
    text(' ');
    if (s.ran_traitsize >= 1) {
      t.npc.traitsize = s.ran_traitsize;
    } else {
      t.npc.traitsize = 0;
    }
    text(' ');
    if (s.ran_traitbreed >= 1) {
      t.npc.traitbreed = s.ran_traitbreed;
    } else {
      t.npc.traitbreed = 0;
    }
    text(' ');
    if (s.ran_traitdaddy >= 1) {
      t.npc.traitdaddy = s.ran_traitdaddy;
    } else {
      t.npc.traitdaddy = 0;
    }
    text(' ');
    if (s.ran_traitartisan >= 1) {
      t.npc.traitartisan = s.ran_traitartisan;
    } else {
      t.npc.traitartisan = 0;
    }
    text(' ');
    if (s.ran_traitsport >= 1) {
      t.npc.traitsport = s.ran_traitsport;
    } else {
      t.npc.traitsport = 0;
    }
    text(' ');
    if (s.ran_traitdom >= 1) {
      t.npc.traitdom = s.ran_traitdom;
    } else {
      t.npc.traitdom = 0;
    }
    text(' ');
    if (s.ran_traitdead >= 1) {
      t.npc.traitdead = s.ran_traitdead;
    } else {
      t.npc.traitdead = 0;
    }
    text(' ');
    if (s.ran_traitsu >= 1) {
      t.npc.traitsu = s.ran_traitsu;
    } else {
      t.npc.traitsu = 0;
    }
    text(' ');
    if (s.ran_traitatt >= 1) {
      t.npc.traitatt = s.ran_traitatt;
    } else {
      t.npc.traitatt = 0;
    }
    text(' ');
    if (s.ran_traitmat >= 1) {
      t.npc.traitmat = s.ran_traitmat;
    } else {
      t.npc.traitmat = 0;
    }
    text(' ');
    if (s.ran_traitnobi >= 1) {
      t.npc.traitnobi = s.ran_traitnobi;
    } else {
      t.npc.traitnobi = 0;
    }
    text(' ');
    if (s.ran_traitadvoc >= 1) {
      t.npc.traitadvoc = s.ran_traitadvoc;
    } else {
      t.npc.traitadvoc = 0;
    }
    text(' ');
    if (s.ran_traitmusic >= 1) {
      t.npc.traitmusic = s.ran_traitmusic;
    } else {
      t.npc.traitmusic = 0;
    }
    text(' ');
    if (s.ran_traitoralfix >= 1) {
      t.npc.traitoralfix = s.ran_traitoralfix;
    } else {
      t.npc.traitoralfix = 0;
    }
    text(' ');
    if (s.ran_traitfrigid >= 1) {
      t.npc.traitfrigid = s.ran_traitfrigid;
    } else {
      t.npc.traitfrigid = 0;
    }
    text(' ');
    if (s.ran_traitun >= 1) {
      t.npc.traitun = s.ran_traitun;
    } else {
      t.npc.traitun = 0;
    }
    text(' ');
    if (s.ran_traittrad >= 1) {
      t.npc.traittrad = s.ran_traittrad;
    } else {
      t.npc.traittrad = 0;
    }
    text(' ');
    if (s.ran_traitbrat >= 1) {
      t.npc.traitbrat = s.ran_traitbrat;
    } else {
      t.npc.traitbrat = 0;
    }
    text(' ');
    if (s.ran_traitacti >= 1) {
      t.npc.traitacti = s.ran_traitacti;
    } else {
      t.npc.traitacti = 0;
    }
    text(' ');
    if (s.ran_traitstima >= 1) {
      t.npc.traitstima = s.ran_traitstima;
    }
    text(' ');
    if (s.ran_traitman >= 1) {
      t.npc.traitman = s.ran_traitman;
    }
    text(' ');
    if (s.ran_traitemo >= 1) {
      t.npc.traitemo = s.ran_traitemo;
    } else {
      t.npc.traitemo = 0;
    }
    text(' ');
    if (s.ran_traitmental >= 1) {
      t.npc.traitmental = s.ran_traitmental;
    } else {
      t.npc.traitmental = 0;
    }
    text(' ');
    if (s.ran_traitperv >= 1) {
      t.npc.traitperv = s.ran_traitperv;
    } else {
      t.npc.traitperv = 0;
    }
    text(' ');
    if (s.ran_traitsub >= 1) {
      t.npc.traitsub = s.ran_traitsub;
    } else {
      t.npc.traitsub = 0;
    }
    text(' ');
    if (s.ran_traitnymfo >= 1) {
      t.npc.traitnymfo = s.ran_traitnymfo;
    } else {
      t.npc.traitnymfo = 0;
    }
    text(' ');
    if (s.ran_traitwork >= 1) {
      t.npc.traitwork = s.ran_traitwork;
    } else {
      t.npc.traitwork = 0;
    }
    text(' ');
    if (s.ran_traitjester >= 1) {
      t.npc.traitjester = s.ran_traitjester;
    } else {
      t.npc.traitjester = 0;
    }
    text(' ');
    if (s.ran_traitdelicate >= 1) {
      t.npc.traitdelicate = s.ran_traitdelicate;
    } else {
      t.npc.traitdelicate = 0;
    }
    text(' ');
    if (s.ran_traitin >= 1) {
      t.npc.traitin = s.ran_traitin;
    } else {
      t.npc.traitin = 0;
    }
    text(' ');
    if (s.ran_traitaddict >= 1) {
      text(' ');
      t.npc.traitaddict = s.ran_traitaddict;
      text(' ');
      t.npc.traitaddictstr = random(5, 120);
      text('  ');
      t.npc.traitaddictgood = 0;
      text('  ');
    }
    text(' ');
    if (s.ran_traitpain >= 1) {
      t.npc.traitpain = s.ran_traitpain;
    }
    text(' ');
    if (s.ran_traitanal >= 1) {
      t.npc.traitanal = s.ran_traitanal;
    }
    text(' ');
    if (s.ran_traitperf >= 1) {
      t.npc.traitperf = s.ran_traitperf;
    } else {
      t.npc.traitperf = 0;
    }
    text(' ');
    if (s.ran_traitaggro >= 1) {
      t.npc.traitaggro = s.ran_traitaggro;
    } else {
      t.npc.traitaggro = 50;
    }
    text(' ');
    if (s.ran_traitpure >= -1000) {
      t.npc.traitpure = s.ran_traitpure;
    }
    text(' ');
    if (s.ran_traitgstar >= 1) {
      t.npc.traitgstar = s.ran_traitgstar;
    }
    text(' ');
    if (s.ran_traitrel >= 1) {
      t.npc.traitrel = s.ran_traitrel;
    }
    text(' ');
    if (s.ran_devotion >= 1) {
      t.npc.devotion = s.ran_devotion;
    }
    text(' ');
    if (s.ran_himp >= 1) {
      t.npc.himp = s.ran_himp;
    }
    text(' ');
    if (s.ran_headimp >= 1) {
      t.npc.headimp = s.ran_headimp;
    }
    text(' ');
    if (s.ran_healimp >= 1) {
      t.npc.healimp = s.ran_healimp;
    }
    text(' ');
    if (s.ran_legimp >= 1) {
      t.npc.legimp = s.ran_legimp;
    }
    text(' ');
    if (s.ran_armimp >= 1) {
      t.npc.armimp = s.ran_armimp;
    }
    text(' ');
    if (s.ran_seximp >= 1) {
      t.npc.seximp = s.ran_seximp;
    }
    text(' ');
    if (s.ran_eyeimp >= 1) {
      t.npc.eyeimp = s.ran_eyeimp;
    }
    text('  ');
    if (s.wopos === 93 || s.wopos === 63) {
      text(' ');
      if (s.myprice >= 1) {
        t.npc.buyprice = s.myprice;
      }
      text(' ');
    }
    text('  ');
    if (s.ran_analxp >= 1) {
      text(' ');
      t.npc.analxp = s.ran_analxp;
      text(' ');
      if (s.ran_likeanal >= 1) {
        t.npc.likeanal = s.ran_likeanal;
      } else {
        t.npc.likeanal = 0;
      }
      text(' ');
    } else {
      text('  ');
      t.npc.analxp = 0;
      text(' ');
      t.npc.analvirgin = true;
      text(' ');
      t.npc.likeanal = 0;
      text(' ');
    }
    text(' ');
    if (s.ran_pussyxp >= 1) {
      text(' ');
      t.npc.pussyxp = s.ran_pussyxp;
      text(' ');
      if (s.ran_likepussy >= 1) {
        t.npc.likepussy = s.ran_likepussy;
      } else {
        t.npc.likepussy = 0;
      }
      text(' ');
    } else {
      text('   ');
      t.npc.pussyxp = 0;
      text(' ');
      t.npc.virgin = true;
      text(' ');
      t.npc.likepussy = 0;
      text(' ');
    }
    text(' ');
    if (s.ran_oralxp >= 1) {
      text(' ');
      t.npc.oralxp = s.ran_oralxp;
      text(' ');
      if (s.ran_likeoral >= 1) {
        t.npc.likeoral = s.ran_likeoral;
      } else {
        t.npc.likeoral = 0;
      }
      text(' ');
    } else {
      text('   ');
      t.npc.oralxp = 0;
      text(' ');
      t.npc.likeoral = random(0, 15);
      text(' ');
    }
    text('  ');
    if (t.npc.oralxp >= 2 && t.npc.sex === 0) {
      text(' ');
      t.npc.deepxp = t.npc.oralxp * 0.5;
      text(' ');
      t.npc.deepxp = Math.round(t.npc.deepxp);
      text(' ');
    } else {
      text(' ');
      t.npc.deepxp = 0;
      text(' ');
    }
    text(' ');
    if (s.ran_deepxp >= 1) {
      text(' ');
      t.npc.deepxp += s.ran_deepxp;
      text(' ');
    }
    text('  ');
    if (s.ran_likesadist >= 1) {
      t.npc.likesadist = s.ran_likesadist;
    } else {
      t.npc.likesadist = random(0, 10);
    }
    text('    ');
    if (t.npc.aback === 14 || t.npc.aback === 15) {
      text('  ');
      t.npc.ostatus = 4;
      text('  ');
      if (t.npc.aback9 <= 7 && (t.npc.aback3 === 5 || t.npc.aback3 === 6)) {
        text(' ');
        t.npc.ostatus = 3;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.npc.aback === 41) {
      text(' ');
      t.npc.ostatus = 5;
      text(' ');
    }
    text('  ');
    if (t.npc.girlid === 100 || t.npc.girlid === 101) {
      text(' ');
      t.npc.body = 1;
      text(' ');
    }
    text(' ');
    if (t.npc.girlid === 106) {
      text(' ');
      t.npc.body = 1;
      text(' ');
      t.npc.traitmat = 100;
      text(' ');
      t.npc.traitperf = 100;
      text(' ');
    }
    text('    ');
    if (s.ran_traitrel === 9) {
      text(' ');
      t.npc.mother = either(
        'Yuki',
        'Akiko',
        'Keiko',
        'Yoko',
        'Naoko',
        'Sachiko',
        'Tomoko',
        'Haruka',
        'Ayaka',
        'Misaki',
        'Aoi',
        'Yui',
        'Miyu',
        'Rina',
        'Kana',
        'Nanami',
        'Emi',
        'Mika',
        'Asuka',
        'Chiharu',
        'Kaori',
        'Hitomi',
        'Reiko',
        'Megumi',
        'Noriko',
      );
      text(' ');
    }
    text('  ');
    include('UnsetRan');
    text('  ');
    if (t.npc.traitmental >= 100 && t.npc.int >= 30) {
      text(' ');
      t.npc.int = either(29, 27, 26);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  delete s.newrandie;
  text('  ');
  if (t.npc.traitartisan > 100) {
    t.npc.traitartisan = 100;
  }
  text(' ');
  if (t.npc.traitwork > 100) {
    t.npc.traitwork = 100;
  }
  text(' ');
  if (t.npc.traitmat > 100) {
    t.npc.traitmat = 100;
  }
  text(' ');
  if (t.npc.traitwarrior > 100) {
    t.npc.traitwarrior = 100;
  }
  text(' ');
  if (t.npc.traitbrawler > 100) {
    t.npc.traitbrawler = 100;
  }
  text(' ');
  if (t.npc.traitperv > 100) {
    t.npc.traitperv = 100;
  }
  text(' ');
  if (t.npc.traitnymfo > 100) {
    t.npc.traitnymfo = 100;
  }
  text(' ');
  if (t.npc.traitjaded > 100) {
    t.npc.traitjaded = 100;
  }
  text(' ');
  if (t.npc.traitaggro > 100) {
    t.npc.traitaggro = 100;
  }
  text(' ');
  if (t.npc.traitbrat > 100) {
    t.npc.traitbrat = 100;
  }
  text(' ');
  if (t.npc.traitstarlet > 100) {
    t.npc.traitstarlet = 100;
  }
  text(' ');
  if (t.npc.traitscav > 100) {
    t.npc.traitscav = 100;
  }
  text(' ');
  if (t.npc.traittech > 100) {
    t.npc.traittech = 100;
  }
  text(' ');
  if (t.npc.traitnerd > 100) {
    t.npc.traitnerd = 100;
  }
  text(' ');
  if (t.npc.traitpain > 100) {
    t.npc.traitpain = 100;
  }
  text(' ');
  if (t.npc.traitjester > 100) {
    t.npc.traitjester = 100;
  }
  text(' ');
  if (t.npc.traitextro > 100) {
    t.npc.traitextro = 100;
  }
  text(' ');
  if (t.npc.traitextro < 0) {
    t.npc.traitextro = 0;
  }
  text(' ');
  if (t.npc.traitperf > 100) {
    t.npc.traitperf = 100;
  }
  text(' ');
  if (t.npc.traitperf < 0) {
    t.npc.traitperf = 0;
  }
  text(' ');
  if (t.npc.kind < 1) {
    t.npc.kind = 1;
  }
  text(' ');
  if (t.npc.maxstamina > 130) {
    t.npc.maxstamina = 130;
  }
  text('  ');
  if (t.npc.traitsub >= 75) {
    text(' ');
    t.npc.traitdom = 0;
    text(' ');
  }
  text('  ');
  if (t.npc.sex === 0 && (t.npc.traitperv >= 75 || t.npc.likesadist >= 75)) {
    text(' ');
    if (t.npc.lesbian === undefined) {
      t.npc.lesbian = 0;
    }
    text(' ');
    t.npc.lesbian += either(0, 0, 0, 0, 5, 12, 6, 5, 8, 9, 15, 10, 5, 5);
    text(' ');
  }
  text('  ');
  include('TraitEffe');
  delete s.mother;
}
