// Migrated from Twine passage "GenSlave" (tags: nobr).
import { either, html, include, random, s, setup, t, text } from '../../api';

export const meta = { name: 'GenSlave', tags: ['nobr'] };

export default function p_GenSlave() {
  if (s.state === 0) {
    html(' <strong>ENGINE EXECUTED:</strong> GenSlave.<br>');
  }
  text(' ');
  if (t.outadd >= 1) {
    text('  ');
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
    s.ran_maxstamina = 0;
    text(' ');
    s.ran_toughness = 0;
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
    text(' ');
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
    text('  ');
    s.adisplay = random(100, 200);
    text('   ');
    include('RanGirl');
    text('   ');
    s.aage = random(18, 35);
    text('  ');
    if (t.outadd === 201) {
      text(' ');
      s.aage = random(19, 24);
      text(' ');
      s.aback = 6;
      s.aback5 = 7;
      text(' ');
      s.adisplay = 201;
      text(' ');
      t.name = 'Aveline';
      text(' ');
      t.lastname = 'Thornevale';
      text(' ');
    }
    text(' ');
    if (t.outadd === 204) {
      text('  ');
      s.aage = 18;
      text(' ');
      s.ran_willpower += 20;
      text(' ');
      s.aback = -19;
      text(' ');
      s.aback1 = 5;
      text(' ');
      s.adisplay = 204;
      text(' ');
    }
    text(' ');
    if (t.outadd === 205) {
      text('  ');
      s.aage = 19;
      text(' ');
      s.ran_willpower += 20;
      text(' ');
      s.ran_str -= 10;
      text(' ');
      s.ran_dex -= 10;
      text(' ');
      s.ran_domestic -= 5;
      text(' ');
      s.ran_dancing -= 10;
      text(' ');
      s.ran_melee -= 10;
      text(' ');
      s.ran_ranged -= 10;
      text(' ');
      s.ran_per -= 5;
      text(' ');
      s.ran_beauty += 20;
      text(' ');
      s.ran_int += 70;
      text(' ');
      s.aback = -22;
      text(' ');
      s.aback1 = 6;
      text(' ');
      s.adisplay = 205;
      text(' ');
    }
    text(' ');
    if (t.outadd === 208) {
      text('  ');
      s.aage = 23;
      text(' ');
      s.ran_willpower -= 10;
      text(' ');
      s.ran_str -= 10;
      text(' ');
      s.ran_dex -= 10;
      text(' ');
      s.ran_domestic -= 5;
      text(' ');
      s.ran_melee -= 10;
      text(' ');
      s.ran_ranged -= 10;
      text(' ');
      s.ran_per -= 5;
      text(' ');
      s.ran_beauty += 40;
      text(' ');
      s.ran_charisma += 40;
      text(' ');
      s.ran_int += 10;
      text(' ');
      s.ran_aca += 25;
      text(' ');
      s.ran_tech += 10;
      text(' ');
      s.ran_kind += 15;
      text(' ');
      s.ran_likesadist += 75;
      text(' ');
      s.ran_dancing += 5;
      text(' ');
      s.avirgin = false;
      text(' ');
      s.aback = -25;
      text(' ');
      s.aback1 = 14;
      text(' ');
      s.adisplay = 208;
      text(' ');
      t.name = 'Leia';
      text(' ');
      t.lastname = 'Winton';
      text(' ');
    }
    text(' ');
    if (t.outadd === 209) {
      text('  ');
      s.aage = 18;
      text(' ');
      s.ran_willpower -= 10;
      text(' ');
      s.ran_str -= 10;
      text(' ');
      s.ran_dex -= 10;
      text(' ');
      s.ran_domestic += 45;
      text(' ');
      s.ran_melee -= 10;
      text(' ');
      s.ran_ranged -= 10;
      text(' ');
      s.ran_per += 55;
      text(' ');
      s.ran_beauty += 40;
      text(' ');
      s.ran_charisma += 45;
      text(' ');
      s.ran_int += 10;
      text(' ');
      s.ran_aca += 25;
      text(' ');
      s.ran_kind += 5;
      text('  ');
      s.ran_dancing += 70;
      text(' ');
      s.aback = -26;
      text(' ');
      s.aback1 = 14;
      text(' ');
      s.adisplay = 209;
      text(' ');
      t.name = 'Farah';
      text(' ');
      t.lastname = 'Samad';
      text(' ');
    }
    text(' ');
    if (t.outadd === 210) {
      text('  ');
      s.aage = 28;
      text(' ');
      s.ran_willpower += 20;
      text(' ');
      s.ran_str += 10;
      text(' ');
      s.ran_dex += 10;
      text(' ');
      s.ran_domestic += 35;
      text(' ');
      s.ran_melee += 10;
      text(' ');
      s.ran_per += 55;
      text(' ');
      s.ran_beauty += 30;
      text(' ');
      s.ran_charisma += 35;
      text(' ');
      s.ran_int += 10;
      text(' ');
      s.ran_kind -= 5;
      text(' ');
      s.ran_pussyxp += 75;
      text(' ');
      s.ran_oralxp += 85;
      text(' ');
      s.ran_analxp += 55;
      text(' ');
      s.ran_kissingxp += 60;
      text(' ');
      s.ran_dancing += 40;
      text(' ');
      s.avirgin = false;
      text(' ');
      s.aback = -27;
      text(' ');
      s.aback1 = 13;
      text(' ');
      s.adisplay = 210;
      text(' ');
      t.name = 'Rosita';
      text(' ');
      t.lastname = 'Ice';
      text(' ');
    }
    text(' ');
    if (t.outadd === 212) {
      text('  ');
      s.aage = 19;
      text(' ');
      s.ran_domestic += 25;
      text(' ');
      s.ran_melee += 10;
      text(' ');
      s.ran_beauty += 30;
      text(' ');
      s.ran_charisma += 15;
      text(' ');
      s.ran_pussyxp += 25;
      text(' ');
      s.ran_oralxp += 45;
      text(' ');
      s.ran_analxp += 25;
      text(' ');
      s.ran_kissingxp += 40;
      text(' ');
      s.aback = -29;
      text(' ');
      s.adisplay = 212;
      text(' ');
      t.name = 'Adora';
      text(' ');
      t.lastname = 'Sanor';
      text(' ');
      if (s.ownadora2 === undefined) {
        text(' ');
        s.adoraspec = true;
        text(' ');
      } else {
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.outadd === 215) {
      text('  ');
      s.aage = 24;
      text(' ');
      s.adisplay = 215;
      text(' ');
      t.name = 'Seve';
      text(' ');
      t.lastname = 'Pásztor';
      text(' ');
    }
    text(' ');
    if (t.outadd === 216) {
      text('  ');
      s.aage = 18;
      text(' ');
      s.ran_willpower -= 30;
      text(' ');
      s.ran_str -= 10;
      text(' ');
      s.ran_dex -= 10;
      text(' ');
      s.ran_domestic -= 5;
      text(' ');
      s.ran_melee -= 10;
      text(' ');
      s.ran_ranged += 10;
      text(' ');
      s.ran_per += 5;
      text(' ');
      s.ran_beauty += 40;
      text(' ');
      s.ran_charisma += 40;
      text(' ');
      s.ran_int += 10;
      text(' ');
      s.ran_aca += 5;
      text(' ');
      s.ran_tech += 10;
      text(' ');
      s.ran_med += 50;
      text(' ');
      s.ran_kind += 15;
      text(' ');
      s.ran_likesadist += 5;
      text(' ');
      s.ran_dancing += 35;
      text(' ');
      s.avirgin = false;
      text(' ');
      s.aback = -1;
      text(' ');
      s.aback1 = 3;
      text(' ');
      s.aback5 = 2;
      text(' ');
      s.aback6 = 3;
      text(' ');
      s.adisplay = 100;
      text(' ');
      t.name = 'Julie';
      text(' ');
      t.lastname = 'Wilson';
      text(' ');
    }
    text(' ');
    if (t.outadd === 217) {
      text('  ');
      s.aage = 35;
      text(' ');
      s.adisplay = 217;
      text(' ');
      t.name = 'Erica';
      text(' ');
      t.lastname = 'Sunderland';
      text(' ');
    }
    text(' ');
    if (t.outadd === 218) {
      text('  ');
      s.aage = 16;
      text(' ');
      s.adisplay = 218;
      text(' ');
      t.name = 'Celeste';
      text(' ');
      t.lastname = 'Sunderland';
      text(' ');
    }
    text(' ');
    if (t.outadd === 107) {
      text('  ');
      s.aage = 19;
      text(' ');
      s.ran_willpower -= 12;
      text(' ');
      s.ran_str -= 10;
      text(' ');
      s.ran_dex += 30;
      text(' ');
      s.ran_domestic -= 5;
      text(' ');
      s.ran_melee += 10;
      text(' ');
      s.ran_ranged += 20;
      text(' ');
      s.ran_per += 15;
      text(' ');
      s.ran_beauty += 45;
      text(' ');
      s.ran_charisma += 45;
      text(' ');
      s.ran_int += 10;
      text(' ');
      s.ran_aca += 5;
      text(' ');
      s.ran_tech += 10;
      text(' ');
      s.ran_med += 5;
      text(' ');
      s.ran_kind += 5;
      text(' ');
      s.ran_survival += 50;
      text(' ');
      s.ran_likesadist += 15;
      text(' ');
      s.ran_dancing += 65;
      text(' ');
      s.avirgin = false;
      text(' ');
      s.aback = -1;
      text(' ');
      s.aback1 = 4;
      text(' ');
      s.adisplay = 107;
      text(' ');
      t.name = 'Astrid';
      text(' ');
      t.lastname = 'Wredén';
      text(' ');
    }
    text(' ');
    if (t.outadd === 358) {
      text('  ');
      s.aage = 25;
      text(' ');
      s.ran_willpower += random(20, 70);
      text(' ');
      s.ran_str += 10;
      text(' ');
      s.ran_dex += random(10, 20);
      text(' ');
      s.ran_melee += random(10, 20);
      text(' ');
      s.ran_ranged += random(20, 30);
      text(' ');
      s.ran_per += 5;
      text(' ');
      s.ran_beauty += 30;
      text(' ');
      s.ran_charisma += 35;
      text(' ');
      s.ran_int += 20;
      text(' ');
      s.ran_tech += 30;
      text(' ');
      s.ran_pussyxp += 5;
      text(' ');
      s.ran_oralxp += 5;
      text(' ');
      s.ran_kissingxp += 6;
      text(' ');
      s.ran_dancing += 10;
      text(' ');
      s.avirgin = false;
      text(' ');
      s.aback1 = 12;
      text(' ');
      s.adisplay = 213;
      text(' ');
      t.name = 'Aaron';
      text(' ');
      t.lastname = 'Miloe';
      text(' ');
    }
    text(' ');
    if (t.outadd === 362) {
      text('  ');
      s.aage = 42;
      text(' ');
      s.adisplay = 362;
      text(' ');
      t.name = 'Gregory';
      text(' ');
      t.lastname = 'Helm';
      text(' ');
    }
    text('  ');
    if (s.addfam !== undefined) {
      text(' ');
      if (t.outadd === 134) {
        text('  ');
        s.adisplay = 134;
        text(' ');
        t.name = s.wifename;
        text(' ');
        t.lastname = s.pcLastName;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.outadd === 372 && s.raanaNinaRescueRole !== undefined) {
      text(' ');
      t.md = setup.raanaMerchantDaughterProfileV1608();
      text(' ');
      s.adisplay = t.md.girlid;
      s.aage = 14;
      text(' ');
      t.name = 'Nina';
      text(' ');
      if (s.raanaNinaRescueRole === 'adopt') {
        t.lastname = s.pcLastName;
        text(' ');
      } else if (s.raanaNinaRescueRole === 'servant') {
        t.lastname = 'Vestergaard';
        text(' ');
      } else {
        t.lastname = '';
      }
      text(' ');
      s.aback = -372;
      s.aback1 = -372;
      text(' ');
    }
    text('  ');
    s.aname = t.name;
    text(' ');
    s.alast = t.lastname;
    text(' ');
  }
  text(' ');
  s.back = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  text(' ');
  s.back[0] = s.aback;
  text(' ');
  s.back[1] = s.aback1;
  text(' ');
  s.back[2] = s.aback2;
  text(' ');
  s.back[3] = s.aback3;
  text(' ');
  s.back[4] = s.aback4;
  text(' ');
  s.back[5] = s.aback5;
  text(' ');
  s.back[6] = random(1, 10);
  text(' ');
  s.girlid = s.adisplay;
  text(' ');
  if (s.girlid >= 100 && s.girlid <= 120) {
    s.body = 1;
  }
  text(' ');
  if (s.girlid >= 121 && s.girlid <= 140) {
    s.body = 2;
  }
  text(' ');
  if (s.girlid >= 141 && s.girlid <= 160) {
    s.body = 3;
  }
  text(' ');
  if (s.girlid >= 161 && s.girlid <= 180) {
    s.body = 4;
  }
  text(' ');
  if (s.girlid >= 181 && s.girlid <= 200) {
    s.body = 5;
  }
  text(' ');
  if (s.girlid === 128) {
    s.body = 3;
  }
  text(' ');
  if (s.girlid === 178) {
    s.body = 3;
  }
  text(' ');
  if (s.girlid === 201) {
    s.body = 3;
  }
  text(' ');
  if (s.girlid === 202) {
    s.body = 2;
  }
  text(' ');
  if (s.girlid === 203) {
    s.body = 3;
  }
  text(' ');
  if (s.girlid === 204) {
    s.body = 2;
  }
  text(' ');
  if (s.girlid === 205) {
    s.body = 2;
  }
  text(' ');
  if (s.girlid === 206) {
    s.body = 3;
  }
  text(' ');
  if (s.girlid === 207) {
    s.body = 4;
  }
  text(' ');
  if (s.girlid === 208) {
    s.body = 2;
  }
  text(' ');
  if (s.girlid === 209) {
    s.body = 2;
  }
  text(' ');
  if (s.girlid === 210) {
    s.body = 4;
    s.masterlove = 60;
  }
  text(' ');
  if (s.girlid === 211) {
    s.body = 3;
  }
  text(' ');
  if (s.girlid === 212) {
    s.body = 3;
  }
  text('  ');
  s.girlname = s.aname;
  text(' ');
  s.girlnames = s.aname + "'s";
  text(' ');
  s.last = s.alast;
  text(' ');
  t.mastersetter = true;
  text(' ');
  s.daysa = 0;
  text(' ');
  s.agedays = random(1, 330);
  text(' ');
  s.willpower = 30;
  text(' ');
  s.kind = 30;
  text(' ');
  s.discipline = 25;
  text(' ');
  s.av_int = 30;
  text(' ');
  s.av_dex = 35;
  text(' ');
  s.av_str = 35;
  text(' ');
  s.av_aca = 10;
  text(' ');
  s.av_tech = 10;
  text(' ');
  s.av_med = 5;
  text(' ');
  s.av_melee = random(10, 20);
  text(' ');
  s.av_ranged = random(10, 20);
  text(' ');
  s.av_domestic = 5;
  text(' ');
  s.av_dancing = random(10, 12);
  text(' ');
  s.av_per = random(5, 10);
  text(' ');
  s.av_acro = random(7, 45);
  text(' ');
  s.av_garden = 5;
  text(' ');
  s.av_survival = random(7, 35);
  text(' ');
  s.admin = random(5, 10);
  text(' ');
  s.happiness = random(20, 45);
  text(' ');
  s.maxstamina = random(37, 65);
  text(' ');
  s.tempstamina = random(37, 45);
  text(' ');
  s.health = 50;
  text(' ');
  s.beauty = 35;
  text(' ');
  s.charisma = 35;
  text(' ');
  s.hygiene = 50;
  text(' ');
  s.hunger = 40;
  text(' ');
  s.stress = 0;
  text(' ');
  s.masterlove = 30;
  text(' ');
  t.testnew = s.newrandie;
  text(' ');
  t.testnew2 = s.ran_analxp;
  text(' ');
  t.testnew3 = s.ran_pussyxp;
  text(' ');
  if (s.newrandie !== true) {
    text('  ');
    if (s.avirgin !== true) {
      text(' ');
      s.likeanal = random(1, 50);
      text(' ');
      s.likepussy = random(1, 50);
      text(' ');
      s.likeoral = random(1, 50);
      text(' ');
      s.likesadist = random(1, 20);
      text(' ');
    } else {
      text(' ');
      s.likeanal = 0;
      text(' ');
      s.likepussy = 0;
      text(' ');
      s.likeoral = random(1, 5);
      text(' ');
      s.likesadist = random(0, 10);
      text(' ');
    }
    text(' ');
  }
  text(' ');
  s.age = s.aage;
  text(' ');
  if (s.body === 1) {
    text(' ');
    s.aw = random(30, 50);
    text(' ');
    s.ah = random(139, 155);
    text(' ');
  }
  text(' ');
  if (s.body === 2) {
    text(' ');
    s.aw = random(39, 60);
    text(' ');
    s.ah = random(159, 167);
    text(' ');
  }
  text(' ');
  if (s.body === 3) {
    text(' ');
    s.aw = random(48, 70);
    text(' ');
    s.ah = random(165, 175);
    text(' ');
  }
  text(' ');
  if (s.body === 4) {
    text(' ');
    s.aw = random(60, 80);
    text(' ');
    s.ah = random(165, 179);
    text(' ');
  }
  text(' ');
  if (s.body === 5) {
    text(' ');
    s.aw = random(60, 95);
    text(' ');
    s.ah = random(169, 182);
    text(' ');
  }
  text(' ');
  if (s.girlid === 108) {
    s.aw = 39;
  }
  text(' ');
  if (s.girlid === 198) {
    s.ah = 196;
  }
  text(' ');
  if (s.girlid === 204) {
    s.ah = 149;
    s.aw = 42;
    s.beauty = random(59, 89);
  }
  text(' ');
  s.analxp = 7;
  text(' ');
  s.pussyxp = random(7, 45);
  text(' ');
  s.oralxp = random(7, 35);
  text(' ');
  s.kissingxp = random(7, 45);
  text(' ');
  s.hastasted = 0;
  text(' ');
  s.analwear = 0;
  text(' ');
  s.pussywear = random(0, 26);
  text(' ');
  s.oralwear = 0;
  text(' ');
  s.nipplewear = 0;
  text(' ');
  s.pain = 0;
  text(' ');
  s.respect = 0;
  text(' ');
  s.nipir = 0;
  text(' ');
  s.bellpir = 0;
  text(' ');
  s.clitpir = 0;
  text(' ');
  s.collared = 0;
  text(' ');
  s.whipmarks = 0;
  text(' ');
  s.spankmarks = 0;
  text(' ');
  s.semenswallowed = 0;
  text(' ');
  s.specialsex = false;
  text(' ');
  s.noanalday = false;
  text(' ');
  s.nopussyday = false;
  text(' ');
  s.nooralday = false;
  text(' ');
  s.callname = 'Master';
  text(' ');
  s.shave = 2;
  text(' ');
  s.morningblow = false;
  text(' ');
  s.maid = false;
  text(' ');
  s.sleep = 2;
  text(' ');
  s.foods = 2;
  text(' ');
  s.avatarunc = false;
  text(' ');
  s.focus = 0;
  text(' ');
  s.sl_starving = false;
  text(' ');
  s.arousal = 0;
  text(' ');
  s.afraid = 0;
  text(' ');
  s.scarefactor = 0;
  text(' ');
  s.lube = true;
  text(' ');
  s.tied = false;
  text(' ');
  s.gagged = false;
  text(' ');
  s.ballgag = false;
  text(' ');
  s.oralgag = false;
  text(' ');
  s.analhook = false;
  text(' ');
  s.bonded = false;
  text(' ');
  s.clamped = false;
  text(' ');
  s.nipplerounds = 0;
  text(' ');
  s.tempsadist = false;
  text(' ');
  s.firstclean = true;
  text(' ');
  s.poutlearn = 0;
  text(' ');
  s.refusedanalvirgin = false;
  text(' ');
  s.refusedvirgin = false;
  text(' ');
  s.av_armorwear = 'none';
  text(' ');
  s.av_soak = 0;
  text(' ');
  s.av_weapon = 'none';
  text(' ');
  s.av_meleeweapon = 'fists';
  text(' ');
  s.focus = 0;
  text(' ');
  s.girldo = -99;
  text(' ');
  s.domass = false;
  text(' ');
  s.tendmaster = false;
  text(' ');
  s.bra = 1;
  text(' ');
  s.ubody = 1;
  text(' ');
  s.panties = 1;
  text(' ');
  s.pants = 1;
  text(' ');
  s.av_wear = 'casual';
  text(' ');
  s.av_per1 = 0;
  text(' ');
  s.av_per2 = 0;
  text(' ');
  s.busy = 0;
  text(' ');
  s.dayblock = 0;
  text(' ');
  s.activityblock = 0;
  text(' ');
  s.nightblock = 0;
  text(' ');
  s.stable = 0;
  text(' ');
  s.ownhorse = 0;
  text(' ');
  s.program = 0;
  text(' ');
  s.teacher = 0;
  text(' ');
  s.bondage = 0;
  text(' ');
  s.dildoin = 0;
  text(' ');
  s.adildoin = 0;
  text(' ');
  s.daysabond = 0;
  text(' ');
  s.title = 0;
  text(' ');
  s.defcount = 0;
  text(' ');
  s.allow = 0;
  text(' ');
  s.okanswer = false;
  text(' ');
  s.hopesanswer = false;
  text(' ');
  s.talkchores = false;
  text(' ');
  s.talksex = false;
  text(' ');
  s.compliment = 0;
  text(' ');
  s.encour = false;
  text(' ');
  s.prostloc = 0;
  text(' ');
  s.prostdays = 0;
  text(' ');
  s.prostscore = 0;
  text(' ');
  if (s.adisplay === 138) {
    s.ownmae = 1;
    s.ah = 150;
    s.aw = 42;
  }
  text(' ');
  if (s.adisplay === 100) {
    s.ah = 150;
    s.aw = 39;
  }
  text(' ');
  if (s.adisplay === 112) {
    s.ah = 147;
    s.aw = 40;
  }
  text(' ');
  if (s.adisplay === 206) {
    s.ah = 170;
    s.aw = 56;
    s.back[0] = -23;
    s.traitwarrior = 100;
  }
  text(' ');
  if (s.adisplay === 207) {
    s.ah = 172;
    s.aw = 76;
    s.back[0] = -24;
  }
  text(' ');
  if (s.adisplay === 208) {
    s.ah = 162;
    s.aw = 46;
    s.likepussy = 80;
    s.pussyxp = 90;
    s.likeanal = 70;
    s.analxp = 66;
    s.likeoral = 90;
    s.oralxp = 90;
  }
  text(' ');
  if (s.adisplay === 209) {
    s.ah = 160;
    s.aw = 46;
    s.traitrel = 8;
  }
  text(' ');
  if (s.adisplay === 212) {
    s.ah = 168;
    s.aw = 55;
    s.body = 3;
    s.traitrel = 2;
    s.willpower = 5;
    s.happiness = 20;
    s.likesadist = 10;
    s.age = 19;
    s.discipline = 30;
  }
  text(' ');
  s.willpower += s.ran_willpower;
  text(' ');
  s.kind += s.ran_kind;
  text(' ');
  s.discipline += s.ran_discipline;
  text(' ');
  s.av_int += s.ran_int;
  text(' ');
  s.av_dex += s.ran_dex;
  text(' ');
  s.av_aca += s.ran_aca;
  text(' ');
  s.av_tech += s.ran_tech;
  text(' ');
  s.av_med += s.ran_med;
  text(' ');
  s.av_melee += s.ran_melee;
  text(' ');
  s.av_ranged += s.ran_ranged;
  text(' ');
  s.av_domestic += s.ran_domestic;
  text(' ');
  s.av_dancing += s.ran_dancing;
  text(' ');
  s.av_per += s.ran_per;
  text(' ');
  s.av_acro += s.ran_acro;
  text(' ');
  s.av_garden += s.ran_garden;
  text(' ');
  s.av_survival += s.ran_survival;
  text(' ');
  s.maxstamina += s.ran_maxstamina;
  text(' ');
  s.av_str += s.ran_str;
  text(' ');
  s.beauty += s.ran_beauty;
  text(' ');
  s.charisma += s.ran_charisma;
  text(' ');
  s.masterlove += s.ran_masterlove;
  text(' ');
  s.scarefactor += s.ran_scarefactor;
  text(' ');
  s.analxp += s.ran_analxp;
  text(' ');
  s.pussyxp += s.ran_pussyxp;
  text(' ');
  s.oralxp += s.ran_oralxp;
  text(' ');
  s.kissingxp += s.ran_kissingxp;
  text(' ');
  s.likesadist += s.ran_likesadist;
  text(' ');
  s.aw += s.ran_aw;
  text(' ');
  if (s.av_aca <= 4) {
    s.av_aca = 5;
  }
  text(' ');
  if (s.av_tech <= 4) {
    s.av_tech = 5;
  }
  text(' ');
  if (s.av_med <= 4) {
    s.av_med = 5;
  }
  text(' ');
  s.analvirgin = false;
  text(' ');
  s.virgin = s.avirgin;
  text(' ');
  if (s.avirgin === true) {
    text(' ');
    s.analvirgin = true;
    text(' ');
    s.analxp = 0;
    text(' ');
    s.pussyxp = 0;
    text(' ');
    s.oralxp = 0;
    text(' ');
    s.kissingxp = 15;
    text(' ');
    s.hastasted = 0;
    text(' ');
    s.analwear = 0;
    text(' ');
    s.pussywear = 0;
    text(' ');
    s.likesadist = random(0, 5);
    text(' ');
  }
  text(' ');
  include('TraitEngine');
  text('  ');
  if (s.faction.ikaanos.corruption >= 80) {
    text(' ');
    if (s.traitpure <= 60) {
      text(' ');
      s.likesadist += 5;
      text(' ');
      if (s.faction.ikaanos.corruption >= 80) {
        text(' ');
        s.likesadist += 15;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.adisplay >= 300) {
    text(' ');
    if (s.abody >= 6) {
      s.body = s.abody;
    }
    text(' ');
  }
  text(' ');
  delete s.aname;
  text(' ');
  delete s.adisplay;
  text(' ');
  if (s.newrandie === undefined) {
    text(' ');
    delete s.aback;
    text(' ');
    delete s.aback2;
    text(' ');
  }
  text(' ');
  delete s.avirgin;
  text(' ');
  delete s.aage;
  text(' ');
  delete s.abody;
  text(' ');
  if (s.newrandie !== true) {
    text('  ');
    delete s.ran_willpower;
    text(' ');
    delete s.ran_kind;
    text(' ');
    delete s.ran_discipline;
    text(' ');
    delete s.ran_int;
    text(' ');
    delete s.ran_dex;
    text(' ');
    delete s.ran_aca;
    text(' ');
    delete s.ran_tech;
    text(' ');
    delete s.ran_med;
    text(' ');
    delete s.ran_melee;
    text(' ');
    delete s.ran_ranged;
    text(' ');
    delete s.ran_domestic;
    text(' ');
    delete s.ran_dancing;
    text(' ');
    delete s.ran_per;
    text(' ');
    delete s.ran_acro;
    text(' ');
    delete s.ran_garden;
    text(' ');
    delete s.ran_survival;
    text(' ');
    delete s.ran_weight;
    text(' ');
    delete s.ran_str;
    text(' ');
    delete s.ran_beauty;
    text(' ');
    delete s.ran_charisma;
    text(' ');
    delete s.ran_masterlove;
    text(' ');
    delete s.ran_scarefactor;
    text(' ');
    delete s.ran_analxp;
    text(' ');
    delete s.ran_pussyxp;
    text(' ');
    delete s.ran_oralxp;
    text(' ');
    delete s.ran_kissingxp;
    text(' ');
    delete s.ran_likesadist;
    text(' ');
    delete s.ran_maxstamina;
    text(' ');
    delete s.ran_toughness;
    text(' ');
    delete s.rantrait1;
    text(' ');
    delete s.rantrait2;
    text(' ');
    delete s.rantrait3;
    text(' ');
  }
  text('  ');
  if (s.addingchild === true) {
    text(' ');
    t.temp = s.nursery[s.childslot];
    text(' ');
    s.willpower = either(25, 45, 10, 5, 10);
    text(' ');
    s.kind = 30;
    text(' ');
    s.discipline = either(25, 45, 10, 5, 10);
    text(' ');
    s.av_int = t.temp.smart;
    text(' ');
    s.av_int += either(25, 45, 10, 5, 0, 0, 10, -10, -5);
    text(' ');
    s.av_dex = t.temp.nimble;
    text(' ');
    s.av_dex += either(25, 25, 10, 5, 0, 0, 10);
    text(' ');
    s.av_aca = t.temp.smart;
    text(' ');
    s.av_aca -= either(5, 5, 10, 5, 0, 0, 10);
    text(' ');
    s.av_tech = t.temp.smart;
    text(' ');
    s.av_tech -= either(5, 5, 10, 5, 0, 0, 10);
    text(' ');
    s.discipline = t.temp.dis;
    text(' ');
    s.discipline -= either(5, 5, 10, 5, 0, 0, 10);
    text(' ');
    s.av_med = 10;
    text(' ');
    s.av_melee = 10;
    text(' ');
    s.av_ranged = 10;
    text(' ');
    s.av_domestic = 10;
    text(' ');
    s.av_dancing = 20;
    text(' ');
    s.av_per = 15;
    text(' ');
    s.av_acro = 15;
    text(' ');
    s.av_garden = 15;
    text(' ');
    s.av_survival = 10;
    text(' ');
    s.happiness = 45;
    text(' ');
    s.masterlove = 30;
    text(' ');
    if (s.nursehappy >= 2) {
      s.happiness += 5;
      s.masterlove += 5;
    }
    text(' ');
    if (s.nursehappy >= 6) {
      s.happiness += 2;
      s.masterlove += 5;
    }
    text(' ');
    if (s.nursehappy >= 10) {
      s.happiness += 2;
      s.masterlove += 5;
    }
    text(' ');
    if (s.nursehappy >= 15) {
      s.happiness += 2;
      s.masterlove += 5;
    }
    text(' ');
    if (s.nursehappy >= 20) {
      s.happiness += 2;
      s.masterlove += 10;
    }
    text(' ');
    if (s.nursehappy >= 30) {
      s.happiness += 3;
      s.masterlove += 10;
    }
    text(' ');
    if (s.nursehappy >= 50) {
      s.happiness += 3;
      s.masterlove += 15;
    }
    text(' ');
    s.traitrel = s.mcrel.faith;
    text(' ');
    s.av_str = t.temp.phys;
    text(' ');
    s.av_str -= either(5, 5, 10, 5, 0, 0, 10);
    text(' ');
    s.motherwtf = t.temp.mother;
    text(' ');
    s.checkingmo = t.temp.mother;
    text(' ');
    s.maxstamina = 50;
    text(' ');
    s.tempstamina = 50;
    text(' ');
    s.health = 20;
    text(' ');
    s.beauty = t.temp.beauty;
    text(' ');
    s.beauty += either(5, 15, 10, 5, 0, 0, 10, 0, 0, 0, 40);
    text(' ');
    s.charisma = 30;
    text(' ');
    s.hygiene = 50;
    text(' ');
    s.hunger = 40;
    text(' ');
    s.stress = 0;
    text(' ');
    s.masterlove = 60;
    text(' ');
    s.virgin = true;
    text(' ');
    s.analvirgin = true;
    text(' ');
    s.sex = t.temp.sex;
    text(' ');
    s.age = 9;
    text(' ');
    s.agedays = random(4, 15);
    text(' ');
    s.aw = random(29, 40);
    text(' ');
    s.ah = random(129, 145);
    text(' ');
    s.traittough = 20;
    text(' ');
    s.analxp = 0;
    text(' ');
    s.pussyxp = 0;
    text(' ');
    s.oralxp = 0;
    text(' ');
    s.kissingxp = 0;
    text(' ');
    s.hastasted = 0;
    text(' ');
    s.callname = 'Father';
    text(' ');
    s.mother = t.temp.mother;
    text(' ');
    if (s.sex === 0) {
      text(' ');
      s.body = 1;
      text(' ');
    } else {
      text(' ');
      s.body = 2;
      text(' ');
    }
    text(' ');
    if (s.av_str <= 9) {
      s.av_str = 10;
    }
    text(' ');
    if (s.av_dex <= 9) {
      s.av_dex = 10;
    }
    text(' ');
    if (s.av_kind <= 9) {
      s.av_kind = 10;
    }
    text(' ');
    if (s.av_aca <= 0) {
      s.av_aca = 0;
    }
    text(' ');
    if (s.av_tech <= 0) {
      s.av_tech = 0;
    }
    text(' ');
    if (s.discipline <= 9) {
      s.discipline = 10;
    }
    text(' ');
    if (s.av_str >= 50) {
      s.av_str = 50;
    }
    text(' ');
    if (s.av_dex >= 90) {
      s.av_dex = 90;
    }
    text(' ');
    if (s.av_aca >= 70) {
      s.av_aca = 70;
    }
    text(' ');
    if (s.av_tech >= 70) {
      s.av_tech = 70;
    }
    text(' ');
    if (s.av_int >= 90) {
      s.av_int = 90;
    }
    text('  ');
    s.mychild = true;
    text(' ');
  }
  text(' ');
  if (s.ver >= 10830 && t.stoploop === undefined) {
    text(' ');
    t.ranstart = true;
    text(' ');
    include('NPCInjector');
    text(' ');
  }
}
