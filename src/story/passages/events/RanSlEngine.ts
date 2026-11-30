// Migrated from Twine passage "RanSlEngine".
import { either, html, include, random, s, setup, t, text } from '../../api';

export const meta = { name: 'RanSlEngine', tags: [] };

export default function p_RanSlEngine() {
  if (s.state === 0) {
    html('  <strong>ENGINE EXECUTED:</strong> Old Slave Engine.<br>');
  }
  text('  ');
  s.event1b = false;
  text(' ');
  s.event2b = false;
  text(' ');
  s.event3b = false;
  text(' ');
  s.ran_willpower = 0;
  text(' ');
  s.ran_kind = 0;
  text(' ');
  s.ran_discipline = 0;
  text(' ');
  s.ran_int = 0;
  text(' ');
  s.ran_dex = 0;
  text(' ');
  s.ran_aca = 0;
  text(' ');
  s.ran_tech = 0;
  text(' ');
  s.ran_med = 0;
  text(' ');
  s.ran_melee = 0;
  text(' ');
  s.ran_ranged = 0;
  text(' ');
  s.ran_domestic = 0;
  text(' ');
  s.ran_dancing = 0;
  text(' ');
  s.ran_per = 0;
  text(' ');
  s.ran_acro = 0;
  text(' ');
  s.ran_garden = 0;
  text(' ');
  s.ran_survival = 0;
  text(' ');
  s.ran_aw = 0;
  text(' ');
  s.ran_str = 0;
  text(' ');
  s.ran_beauty = 0;
  text(' ');
  s.ran_charisma = 0;
  text(' ');
  s.ran_masterlove = 0;
  text(' ');
  s.ran_scarefactor = 0;
  text(' ');
  s.ran_maxstamina = 0;
  text(' ');
  s.ran_toughness = 0;
  text(' ');
  s.ran_analxp = 0;
  text(' ');
  s.ran_pussyxp = 0;
  text(' ');
  s.ran_oralxp = 0;
  text(' ');
  s.ran_kissingxp = 0;
  text(' ');
  s.ran_likesadist = 0;
  text(' ');
  s.rantrait1 = 0;
  text(' ');
  s.rantrait2 = 0;
  text(' ');
  s.rantrait3 = 0;
  text('  ');
  t.rand = random(1, 16);
  text(' ');
  t.rand2 = random(1, 10);
  text(' ');
  s.aback = random(2, 34);
  text('  ');
  s.aback1 = random(1, 15);
  text('  ');
  s.aback2 = random(1, 15);
  text('  ');
  s.aback3 = random(1, 10);
  text('  ');
  s.aback4 = random(1, 33);
  text('  ');
  s.aback5 = random(1, 11);
  text('   ');
  s.adisplay = 155;
  text('  ');
  include('RanGirl');
  text('   ');
  s.aage = random(18, 35);
  text('  ');
  delete t.raanaTakenCompany;
  text('  ');
  t.raanaTakenAddictionV1658 = null;
  text(' ');
  if (s.takeslot === 1) {
    text(' ');
    t.name = s.taken.slot1.name;
    text(' ');
    s.aage = s.taken.slot1.age;
    text(' ');
    s.ran_willpower += s.taken.slot1.will;
    text(' ');
    s.ran_ranged += s.taken.slot1.comb;
    text(' ');
    s.ran_melee += s.taken.slot1.comb;
    text(' ');
    s.ran_pussywear += s.taken.slot1.wear;
    text(' ');
    s.ran_oralwear += s.taken.slot1.wear;
    text(' ');
    t.takenid = s.taken.slot1.id;
    text(' ');
    t.body2 = s.taken.slot1.body;
    text(' ');
    t.raanaTakenCompany = s.taken.slot1.raanaCompany;
    text(' ');
    t.raanaTakenAddictionV1658 = s.taken.slot1.raanaTitanAddictionV1658;
    text(' ');
  }
  text(' ');
  if (s.takeslot === 2) {
    text(' ');
    t.name = s.taken.slot2.name;
    text(' ');
    s.aage = s.taken.slot2.age;
    text(' ');
    s.ran_willpower += s.taken.slot2.will;
    text(' ');
    s.ran_ranged += s.taken.slot2.comb;
    text(' ');
    s.ran_melee += s.taken.slot2.comb;
    text(' ');
    s.ran_pussywear += s.taken.slot2.wear;
    text(' ');
    s.ran_oralwear += s.taken.slot2.wear;
    text(' ');
    t.takenid = s.taken.slot2.id;
    text(' ');
    t.body2 = s.taken.slot2.body;
    text(' ');
    t.raanaTakenCompany = s.taken.slot2.raanaCompany;
    text(' ');
    t.raanaTakenAddictionV1658 = s.taken.slot2.raanaTitanAddictionV1658;
    text(' ');
  }
  text(' ');
  if (s.takeslot === 3) {
    text(' ');
    t.name = s.taken.slot3.name;
    text(' ');
    s.aage = s.taken.slot3.age;
    text(' ');
    s.ran_willpower += s.taken.slot3.will;
    text(' ');
    s.ran_ranged += s.taken.slot3.comb;
    text(' ');
    s.ran_melee += s.taken.slot3.comb;
    text(' ');
    s.ran_pussywear += s.taken.slot3.wear;
    text(' ');
    s.ran_oralwear += s.taken.slot3.wear;
    text(' ');
    t.takenid = s.taken.slot3.id;
    text(' ');
    t.body2 = s.taken.slot3.body;
    text(' ');
    t.raanaTakenCompany = s.taken.slot3.raanaCompany;
    text(' ');
    t.raanaTakenAddictionV1658 = s.taken.slot3.raanaTitanAddictionV1658;
    text(' ');
  }
  text(' ');
  if (s.takeslot === 4) {
    text(' ');
    t.name = s.taken.slot4.name;
    text(' ');
    s.aage = s.taken.slot4.age;
    text(' ');
    s.ran_willpower += s.taken.slot4.will;
    text(' ');
    s.ran_ranged += s.taken.slot4.comb;
    text(' ');
    s.ran_melee += s.taken.slot4.comb;
    text(' ');
    s.ran_pussywear += s.taken.slot4.wear;
    text(' ');
    s.ran_oralwear += s.taken.slot4.wear;
    text(' ');
    t.takenid = s.taken.slot4.id;
    text(' ');
    t.body2 = s.taken.slot4.body;
    text(' ');
    t.raanaTakenCompany = s.taken.slot4.raanaCompany;
    text(' ');
    t.raanaTakenAddictionV1658 = s.taken.slot4.raanaTitanAddictionV1658;
    text(' ');
  }
  text(' ');
  if (s.takeslot === 5) {
    text(' ');
    t.name = s.taken.slot5.name;
    text(' ');
    s.aage = s.taken.slot5.age;
    text(' ');
    s.ran_willpower += s.taken.slot5.will;
    text(' ');
    s.ran_ranged += s.taken.slot5.comb;
    text(' ');
    s.ran_melee += s.taken.slot5.comb;
    text(' ');
    s.ran_pussywear += s.taken.slot5.wear;
    text(' ');
    s.ran_oralwear += s.taken.slot5.wear;
    text(' ');
    t.takenid = s.taken.slot5.id;
    text(' ');
    t.body2 = s.taken.slot5.body;
    text(' ');
    t.raanaTakenCompany = s.taken.slot5.raanaCompany;
    text(' ');
    t.raanaTakenAddictionV1658 = s.taken.slot5.raanaTitanAddictionV1658;
    text(' ');
  }
  text(' ');
  if (s.takeslot === 6) {
    text(' ');
    t.name = s.taken.slot6.name;
    text(' ');
    s.aage = s.taken.slot6.age;
    text(' ');
    s.ran_willpower += s.taken.slot6.will;
    text(' ');
    s.ran_ranged += s.taken.slot6.comb;
    text(' ');
    s.ran_melee += s.taken.slot6.comb;
    text(' ');
    s.ran_pussywear += s.taken.slot6.wear;
    text(' ');
    s.ran_oralwear += s.taken.slot6.wear;
    text(' ');
    t.takenid = s.taken.slot6.id;
    text(' ');
    t.body2 = s.taken.slot6.body;
    text(' ');
    t.raanaTakenCompany = s.taken.slot6.raanaCompany;
    text(' ');
    t.raanaTakenAddictionV1658 = s.taken.slot6.raanaTitanAddictionV1658;
    text(' ');
  }
  text('   ');
  if (t.takenid === 376) {
    text(' ');
    t.vera = setup.raanaVeraKestrelV1617();
    include('RanGirl');
    text(' ');
    s.aage = t.vera.age;
    s.adisplay = t.vera.girlid;
    t.body2 = t.vera.body;
    text(' ');
  }
  text('  ');
  if (t.takenid === 371) {
    text(' ');
    t.ft = setup.raanaNeighborFirstTitanV1606();
    text(' ');
    include('RanGirl');
    text(' ');
    s.aage = t.ft.age;
    text(' ');
    s.adisplay = t.ft.girlid;
    text(' ');
    t.body2 = 2;
    text(' ');
  }
  text('  ');
  if (t.takenid === 372) {
    text(' ');
    t.md = setup.raanaMerchantDaughterProfileV1608();
    text(' ');
    include('RanGirl');
    text(' ');
    s.aage = 14;
    text(' ');
    s.adisplay = t.md.girlid;
    text(' ');
    t.body2 = t.md.body;
    text(' ');
  }
  text('  ');
  if (s.takeslot >= 1) {
    text(' ');
    if (t.takenid >= 1 && t.takenid <= 16) {
      text(' ');
      s.avalue = t.takenid;
      text(' ');
    } else {
      text(' ');
      s.avalue = random(5, 12);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.takeslot >= 1) {
    text(' ');
    if (t.takenid === 138) {
      s.adisplay = 138;
      s.aage = 18;
      s.ran_melee = random(20, 30);
      s.ran_beauty = random(10, 30);
    }
    text(' ');
    if (t.takenid === 202) {
      s.adisplay = 202;
      s.aage = 18;
      s.ran_melee = random(24, 60);
      s.ran_beauty = random(10, 30);
    }
    text(' ');
    if (t.takenid === 203) {
      s.adisplay = 203;
      s.aage = 25;
      s.ran_melee = random(40, 80);
      s.ran_ranged = random(24, 30);
      s.ran_beauty = random(10, 30);
    }
    text(' ');
    if (t.takenid === 207) {
      s.adisplay = 207;
      s.aage = 27;
      s.ran_melee = random(34, 80);
      s.ran_str = random(34, 80);
      s.ran_dex = random(14, 30);
      s.ran_beauty = random(10, 30);
      s.ran_ranged = random(40, 50);
    }
    text(' ');
  }
  text('   ');
  if (s.takeslot >= 1) {
    t.nocapt = true;
  }
  text('  ');
  if (s.takeslot >= 1) {
    text(' ');
    s.aback = random(-10, -15);
    text(' ');
    if (t.takebody >= 6) {
      s.aage = t.takenage;
    }
    text('  ');
    if (t.takenid === 138) {
      s.aback = 8;
      s.aback3 = 3;
      s.avirgin = false;
    }
    text(' ');
    if (t.takenid === 160) {
      s.aage = random(55, 70);
    }
    text(' ');
    if (t.takenid === 202) {
      s.aback = -18;
      s.ran_masterlove = -10;
      s.ran_scarefactor = 4;
    }
    text(' ');
    if (t.takenid === 203) {
      t.name = 'Akari';
      t.lastname = 'Ito';
      s.aback = -17;
      s.adisplay = 203;
    }
    text(' ');
    if (t.takenid === 206) {
      t.name = 'Zenobia';
      s.adisplay = 206;
      s.ran_masterlove = -10;
      s.ran_scarefactor = 5;
      s.aback = -23;
    }
    text(' ');
    if (t.takenid === 211) {
      text('  ');
      t.name = 'Kate';
      text(' ');
      s.adisplay = 211;
      text(' ');
      s.ran_masterlove = -15;
      text(' ');
      s.ran_scarefactor = 5;
      text(' ');
      s.avirgin = false;
      text(' ');
      s.aage = 21;
      text(' ');
      s.ran_str += 10;
      text(' ');
      s.ran_dex += 10;
      text(' ');
      s.ran_beauty += 20;
      text(' ');
      s.ran_charisma += 35;
      text(' ');
      s.ran_int += 10;
      text(' ');
      s.ran_dancing += 40;
      text(' ');
      s.aback = -28;
      text(' ');
      s.aback1 = 4;
      text(' ');
      t.name = 'Kate';
      text(' ');
      t.lastname = 'Veeron';
      text(' ');
    }
    text(' ');
    if (t.takenid === 213) {
      text('  ');
      s.adisplay = 213;
      text(' ');
      s.avirgin = false;
      text(' ');
      s.aage = 21;
      text(' ');
      t.unknown = true;
      text(' ');
      s.avalue = 50;
      text(' ');
      t.name = 'Arizona';
      text(' ');
      t.lastname = 'Adler';
      text(' ');
    }
    text(' ');
    if (t.takenid === 219) {
      text('  ');
      s.aname = 'Crystal';
      text(' ');
      s.alast = 'Matte';
      text(' ');
      s.adisplay = 219;
      text(' ');
      s.avirgin = false;
      text(' ');
      s.aage = 20;
      text(' ');
      t.unknown = true;
      text(' ');
      s.avalue = 10;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.adisplay === 160) {
    text(' ');
    s.aage = random(53, 70);
    text(' ');
    s.aback = -3;
    text(' ');
  }
  text('  ');
  if (s.ran_beauty >= 100) {
    s.ran_beauty = 100;
  }
  text(' ');
  s.myprice = 0;
  text(' ');
  s.curprice = 0;
  text(' ');
  delete s.tookbody;
  text('   ');
  if (s.addingchild !== undefined) {
    text(' ');
    t.temp = s.nursery[s.childslot];
    text(' ');
    t.nomenu = true;
    text(' ');
    t.name = t.temp.name;
    text(' ');
    t.lastname = s.pcLastName;
    text(' ');
    s.aage = 9;
    text(' ');
    s.avalue = 999;
    text(' ');
    if (t.temp.sex === 0) {
      text(' ');
      s.adisplay = either(102, 110, 132, 136, 137, 166);
      text(' ');
    } else {
      text(' ');
      s.adisplay = random(300, 309);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.capttype >= 1) {
    text('  ');
    if (s.capttype === 1) {
      text(' ');
      t.takenid = 358;
      text(' ');
      t.body2 = 6;
      t.takebody = 6;
      text('  ');
    }
    text('  ');
    if (s.capttype === 2) {
      text(' ');
      t.takenid = 362;
      text(' ');
      t.body2 = 6;
      t.takebody = 6;
      text('  ');
      t.vafan = t.takenid;
      text(' ');
    }
    text('  ');
    if (s.capttype === 3) {
      text(' ');
      t.takenid = 214;
      text(' ');
      t.body2 = 3;
      t.takebody = 3;
      text('  ');
      s.adisplay = 214;
      text(' ');
      s.aage = 40;
      text(' ');
      t.name = 'Valeria';
      text(' ');
      t.lastname = 'Helm';
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknown = true;
      text(' ');
    }
    text('  ');
    if (s.capttype === 99) {
      text(' ');
      t.takenid = random(316, 319);
      text(' ');
      t.name = either(
        'Hakan',
        'Karl',
        'Fredrik',
        'Carl-Johan',
        'Anders',
        'Malte',
        'August',
        'Frodo',
        'Lasse',
        'Kalle',
        'Ronny',
      );
      text(' ');
      t.lastname = either('Lindqvist', 'Tenell', 'Tham', 'Labansson', 'Karlsson', 'of Jonsson');
      text(' ');
      t.body2 = 6;
      t.takebody = 6;
      text('  ');
    }
    text(' ');
    delete s.capttype;
    text(' ');
  }
  text('  ');
  if (t.takenid === 138) {
    text(' ');
    t.unknownmod = true;
    text(' ');
    s.avirgin = false;
    text(' ');
    s.ran_pussyxp = 50;
    text(' ');
  }
  text(' ');
  if (t.takenid === 207) {
    text(' ');
    t.unknown = true;
    text(' ');
  }
  text('  ');
  if (t.body2 >= 6 && s.addingchild === undefined) {
    text(' ');
    delete s.addi;
    text(' ');
    s.abody = t.body2;
    text('  ');
    s.ran_masterlove = -20;
    text(' ');
    s.ran_scarefactor = 8;
    text('   ');
    s.adisplay = random(300, 326);
    text('  ');
    if (t.takenid === 350) {
      text(' ');
      s.adisplay = 350;
      text(' ');
    }
    text('  ');
    if (t.takenid === 331) {
      text(' ');
      s.adisplay = 331;
      text(' ');
      t.name = 'Sven';
      text(' ');
      t.lastname = 'Johansson';
      text(' ');
      s.ran_melee = 0;
      text(' ');
      s.ran_ranged = 0;
      text(' ');
      s.ran_beauty = -35;
      text(' ');
      s.ran_charisma = -30;
      text(' ');
      s.ran_per = 5;
      text(' ');
      s.ran_likesadist = 66;
      text(' ');
      s.ran_str = 40;
      text(' ');
      s.ran_discipline = -15;
      text(' ');
      s.ran_dancing = 30;
      text(' ');
      s.ran_willpower = 30;
      text(' ');
      s.ran_med = 10;
      text(' ');
      s.ran_maxstamina = 70;
      text(' ');
      s.ran_survival = 25;
      text(' ');
      t.blockname = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 351) {
      text(' ');
      s.adisplay = 351;
      text(' ');
      t.name = 'Truls';
      text(' ');
      t.lastname = 'Baardson';
      text(' ');
      s.ran_melee = 70;
      text(' ');
      s.ran_ranged = 60;
      text(' ');
      s.ran_str = 40;
      text(' ');
      s.ran_discipline = 30;
      text(' ');
      s.ran_dancing = 30;
      text(' ');
      s.ran_willpower = 30;
      text(' ');
      s.ran_beauty = 10;
      text(' ');
      s.ran_med = 30;
      text(' ');
      s.ran_maxstamina = 50;
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknown = true;
      text(' ');
      s.avalue = 10;
      text(' ');
    }
    text('  ');
    if (t.takenid === 352) {
      text(' ');
      s.adisplay = 352;
      text(' ');
      s.aage = 37;
      text(' ');
      t.newage = true;
      text(' ');
      s.ran_singing = 60;
      text(' ');
      t.name = 'Tuner';
      text(' ');
      t.lastname = 'Jackson';
      text(' ');
      s.ran_melee = 10;
      text(' ');
      s.ran_dex = 70;
      text(' ');
      s.ran_ranged = 20;
      text(' ');
      s.ran_discipline = 25;
      text(' ');
      s.ran_willpower = 40;
      text(' ');
      s.ran_int = 20;
      text(' ');
      s.ran_beauty = 5;
      text(' ');
      s.ran_per = 80;
      text(' ');
      s.ran_maxstamina = 25;
      text(' ');
      t.blockname = true;
      text(' ');
      s.ran_body = 7;
      text(' ');
      t.unknown = true;
      text(' ');
      s.avalue = 10;
      text(' ');
    }
    text('  ');
    if (t.takenid === 354) {
      text(' ');
      s.adisplay = 354;
      text(' ');
      s.aage = 40;
      text(' ');
      t.name = 'Cassius';
      text(' ');
      t.lastname = 'Bauer';
      text(' ');
      s.ran_melee = 40;
      text(' ');
      s.ran_ranged = 60;
      text(' ');
      s.ran_str = 60;
      text(' ');
      s.ran_discipline = 35;
      text(' ');
      s.ran_willpower = 40;
      text(' ');
      s.ran_int = -20;
      text(' ');
      s.ran_beauty = -5;
      text(' ');
      s.ran_med = 35;
      text(' ');
      s.ran_maxstamina = 55;
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknown = true;
      text(' ');
      s.avalue = 10;
      text(' ');
    }
    text('  ');
    if (t.takenid === 355) {
      text(' ');
      s.adisplay = 355;
      text(' ');
      s.aage = 37;
      text(' ');
      t.name = 'Helo';
      text(' ');
      t.lastname = 'Gray';
      text(' ');
      s.ran_melee = random(20, 60);
      text(' ');
      s.ran_ranged = 60;
      text(' ');
      s.ran_str = 20;
      text(' ');
      s.ran_discipline = 35;
      text(' ');
      s.ran_willpower = 45;
      text(' ');
      s.ran_int = -20;
      text(' ');
      s.ran_beauty = 5;
      text(' ');
      s.ran_maxstamina = 45;
      text(' ');
      t.unknown = true;
      text(' ');
      t.blockname = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 356) {
      text(' ');
      s.adisplay = 356;
      text(' ');
      s.aage = 40;
      text(' ');
      t.name = 'Kuro';
      text(' ');
      t.lastname = 'Sasori';
      text(' ');
      s.ran_melee = random(40, 60);
      text(' ');
      s.ran_ranged = 10;
      text(' ');
      s.ran_str = 20;
      text(' ');
      s.ran_discipline = 35;
      text(' ');
      s.ran_willpower = 85;
      text(' ');
      s.ran_int = 20;
      text(' ');
      s.ran_maxstamina = 45;
      text(' ');
      s.avalue = 15;
      text(' ');
      t.unknown = true;
      text(' ');
      t.blockname = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 357) {
      text(' ');
      s.adisplay = 357;
      text(' ');
      s.aage = 23;
      text(' ');
      t.name = 'Ezra';
      text(' ');
      t.lastname = 'Waylen';
      text(' ');
      s.ran_melee = 20;
      text(' ');
      s.ran_ranged = 50;
      text(' ');
      s.ran_willpower = 60;
      text(' ');
      t.unknown = true;
      text(' ');
      s.avalue = 2;
      text(' ');
      t.blockname = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 358) {
      text(' ');
      s.adisplay = 358;
      text(' ');
      s.aage = 32;
      text(' ');
      s.avalue = 5;
      text(' ');
      t.name = 'Aaron';
      text(' ');
      t.lastname = 'Kreuger';
      text(' ');
      s.ran_melee = 60;
      text(' ');
      s.ran_ranged = 15;
      text(' ');
      s.ran_charisma = 10;
      text(' ');
      s.ran_beauty = 15;
      text(' ');
      s.ran_med = 10;
      text(' ');
      s.ran_singing = 10;
      text(' ');
      s.ran_maxstamina = 65;
      text(' ');
      s.ran_str = 80;
      text(' ');
      s.ran_dex = -5;
      text(' ');
      s.ran_body = 8;
      text(' ');
      s.ran_kind = 30;
      text(' ');
      s.ran_survival = 40;
      text(' ');
      s.ran_ranged = random(-10, 10);
      text(' ');
      s.ran_willpower = random(40, 80);
      text(' ');
      t.blockname = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 359) {
      text(' ');
      s.adisplay = 359;
      text(' ');
      s.aage = 68;
      text(' ');
      s.avalue = 250;
      text(' ');
      t.name = 'Philip';
      text(' ');
      t.lastname = 'Lancour';
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknown = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 360) {
      text(' ');
      s.adisplay = 360;
      text(' ');
      s.aage = 40;
      text(' ');
      s.avalue = 230;
      text(' ');
      t.name = 'Ohio';
      text(' ');
      t.lastname = 'Adler';
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknown = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 361) {
      text(' ');
      s.adisplay = 361;
      text(' ');
      s.aage = 40;
      text(' ');
      s.avalue = 10;
      text(' ');
      t.name = 'Albert';
      text(' ');
      t.lastname = 'Stockgraine';
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknown = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 362) {
      text(' ');
      s.adisplay = 362;
      text(' ');
      s.aage = 42;
      text(' ');
      s.avalue = 2;
      text(' ');
      t.name = 'Gregory';
      text(' ');
      t.lastname = 'Helm';
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknown = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 363) {
      text(' ');
      s.adisplay = 363;
      text(' ');
      s.aage = 55;
      text(' ');
      s.avalue = 5;
      text(' ');
      t.name = 'Dolcaar';
      text(' ');
      t.lastname = 'Vesren';
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknown = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 364) {
      text(' ');
      s.adisplay = 364;
      text(' ');
      s.aage = 35;
      text(' ');
      s.avalue = 12;
      text(' ');
      t.name = 'Bart';
      text(' ');
      t.lastname = 'Masters';
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknown = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 365) {
      text(' ');
      s.adisplay = 365;
      text(' ');
      s.aage = 37;
      text(' ');
      s.avalue = 7;
      text(' ');
      t.name = 'Erich';
      text(' ');
      t.lastname = 'Bormann';
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknown = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 366) {
      text(' ');
      s.adisplay = 366;
      text(' ');
      s.avalue = 3;
      text(' ');
      t.name = 'Bore';
      text(' ');
      t.lastname = 'Walker';
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknownmod = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 367) {
      text(' ');
      s.adisplay = 367;
      text(' ');
      s.avalue = 10;
      text(' ');
      t.name = 'Calcott';
      text(' ');
      t.lastname = 'Walker';
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknownmod = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 368) {
      text(' ');
      s.adisplay = 368;
      text(' ');
      t.name = 'Seth';
      text(' ');
      s.avalue = 10;
      text(' ');
      t.lastname = 'Walker';
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknownmod = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 369) {
      text(' ');
      s.adisplay = 369;
      text(' ');
      s.aage = 12;
      text(' ');
      s.avalue = 13;
      text(' ');
      t.blockname = true;
      text(' ');
      t.name = 'Cooney';
      text(' ');
      t.lastname = 'Walker';
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknownmod = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 370) {
      text(' ');
      s.adisplay = 370;
      text(' ');
      s.aage = 42;
      text(' ');
      t.blockname = true;
      text(' ');
      t.name = 'Haruto';
      text(' ');
      t.lastname = 'Pai';
      text(' ');
      t.blockname = true;
      text(' ');
      t.unknownmod = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 456) {
      text(' ');
      s.aage = 41;
      text(' ');
      t.name = 'Maldor';
      text(' ');
      t.lastname = 'Hemmel';
      text(' ');
      s.ran_melee = 45;
      text(' ');
      s.ran_ranged = 60;
      text(' ');
      s.ran_str = 60;
      text(' ');
      s.ran_discipline = 35;
      text(' ');
      s.ran_willpower = 80;
      text(' ');
      s.ran_int = -10;
      text(' ');
      s.ran_beauty = -5;
      text(' ');
      s.ran_med = 35;
      text(' ');
      s.ran_maxstamina = 55;
      text(' ');
      t.blockname = true;
      text(' ');
    }
    text('   ');
    if (t.takenid === 356 || t.takenid === 350) {
      text(' ');
      s.ran_masterlove = 5;
      text(' ');
      s.ran_scarefactor = 0;
      text(' ');
      s.ran_ranged = 0;
      text(' ');
      s.ran_devotion = random(80, 110);
      text(' ');
      s.ran_traitrel = 9;
      text(' ');
      s.ran_maxstamina += random(45, 75);
      text(' ');
      s.ran_beauty = 10;
      text(' ');
      t.name = either(
        'Harukai',
        'Kai',
        'Emoso',
        'Digaro',
        'Hairau',
        'Manaio',
        'Arika',
        'Shimon',
        'Dai',
        'Genkei',
        'Akira',
      );
      text(' ');
      t.lastname = either(
        'of The Web',
        'of The Storm',
        'of The Meadow',
        'from The Hill',
        'of The Sea',
        'of The Forest',
      );
      text(' ');
      t.blockname = true;
      text(' ');
    }
    text('  ');
    if (t.takenid === 353) {
      text(' ');
      s.ran_masterlove = 20;
      text(' ');
      s.ran_scarefactor = 0;
      text(' ');
      s.ran_devotion = 0;
      text(' ');
      s.ran_traitrel = 1;
      text(' ');
      s.ran_str = 100;
      text(' ');
      s.ran_int = -60;
      text(' ');
      s.ran_aca = -60;
      text(' ');
      s.ran_tech = -60;
      text(' ');
      s.ran_beauty = -60;
      text(' ');
      s.ran_charisma = -60;
      text(' ');
      s.ran_ranged = -60;
      text(' ');
      s.ran_melee = 60;
      text(' ');
      s.ran_willpower = -50;
      text(' ');
      s.ran_maxstamina = 100;
      text(' ');
      s.ran_dancing = -60;
      text(' ');
      s.adisplay = 353;
      text(' ');
      t.name = 'Prowler';
      text(' ');
      t.lastname = '(Docile)';
      text(' ');
      s.ran_maxstamina = 500;
      text(' ');
      t.blockname = true;
      text(' ');
    }
    text(' ');
    t.carryname = t.name;
    text(' ');
    if (t.blockname !== true && t.takenid !== 17) {
      text(' ');
      include('RanMale');
      text(' ');
      t.lastname = t.surname;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.body2 >= 6 || s.takeslot >= 1) {
    text(' ');
    include('Captive');
    text(' ');
  }
  text(' ');
  if (t.newaname === undefined) {
    text(' ');
    s.aname = t.name;
    text(' ');
    s.alast = t.lastname;
    text(' ');
  }
  text('  ');
  if (t.takenid === 371) {
    s.aname = 'Lara';
    s.alast = 'Veyr';
  }
  text(' ');
  if (t.takenid === 373) {
    s.aname = 'Darius';
    s.alast = 'Kroll';
  }
  text(' ');
  if (t.takenid === 374) {
    s.aname = 'Magnus';
    s.alast = 'Voss';
  }
  text(' ');
  if (t.takenid === 375) {
    s.aname = 'Ronan';
    s.alast = 'Harker';
  }
  text(' ');
  if (t.takenid === 376) {
    s.aname = 'Vera';
    s.alast = 'Kestrel';
  }
}
