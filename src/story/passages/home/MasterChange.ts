// Migrated from Twine passage "MasterChange" (tags: nobr).
import { audio, include, s, t, text, values } from '../../api';

export const meta = { name: 'MasterChange', tags: ['nobr'] };

export default function p_MasterChange() {
  if (s.followcommand !== undefined) {
    text(' ');
    t.followcommand2 = s.npc[s.followcommand];
    text(' ');
    if (s.effect === true) {
      audio('hire', 'play');
    }
    text(' ');
    t.followcommand2.daybef = t.followcommand2.dayblock;
    text(' ');
    if (t.followcommand2.actnpc === 25 && s.quest_tut === 3 && s.wopos >= 3) {
      s.quest_tut = 4;
      t.anselhead = true;
    }
    text(' ');
    if (t.followcommand2.dayblock === 1) {
      s.workroo = 0;
    }
    text(' ');
    if (t.followcommand2.dayblock === 2) {
      s.workdevi = 0;
    }
    text(' ');
    if (t.followcommand2.dayblock === 3) {
      s.workbook = 0;
    }
    text(' ');
    if (t.followcommand2.dayblock === 4) {
      s.workwalton = 0;
    }
    text(' ');
    if (t.followcommand2.dayblock === 7) {
      s.maxpro += 1;
    }
    text(' ');
    if (t.followcommand2.dayblock === 9) {
      s.worknika = 0;
    }
    text(' ');
    if (t.followcommand2.dayblock === 10) {
      s.workgolden = 0;
    }
    text(' ');
    if (t.followcommand2.dayblock === 12) {
      delete s.gardenskill;
    }
    text(' ');
    if (t.followcommand2.dayblock === 15) {
      delete s.accountskill;
    }
    text(' ');
    if (t.followcommand2.dayblock === 17) {
      delete s.captainskill;
      delete s.captainname;
    }
    text(' ');
    if (t.followcommand2.dayblock === 18) {
      delete s.heraldskill;
    }
    text(' ');
    if (t.followcommand2.dayblock === 19) {
      s.maxmasters -= 1;
    }
    text(' ');
    if (t.followcommand2.dayblock === 30) {
      s.workcarp = 0;
    }
    text('  ');
    t.followcommand2.maid = false;
    text(' ');
    if (t.followcommand2.dayblock === 21) {
      s.mch.yardslot1.other5 -= t.followcommand2.discipline;
      s.mch.yardslot1.other2 -= 1;
    }
    text(' ');
    if (t.followcommand2.dayblock === 210) {
      s.mch.yardslot1.other3 = 0;
      s.mch.yardslot1.other4 = 0;
    }
    text(' ');
    if (t.followcommand2.dayblock === 22) {
      s.mch.yardslot2.other5 -= t.followcommand2.discipline;
      s.mch.yardslot2.other2 -= 1;
    }
    text(' ');
    if (t.followcommand2.dayblock === 220) {
      s.mch.yardslot2.other3 = 0;
      s.mch.yardslot2.other4 = 0;
    }
    text(' ');
    if (t.followcommand2.dayblock === 23) {
      s.mch.yardslot3.other5 -= t.followcommand2.discipline;
      s.mch.yardslot3.other2 -= 1;
    }
    text(' ');
    if (t.followcommand2.dayblock === 230) {
      s.mch.yardslot3.other3 = 0;
      s.mch.yardslot3.other4 = 0;
    }
    text(' ');
    if (t.followcommand2.dayblock === 24) {
      s.mch.yardslot4.other5 -= t.followcommand2.discipline;
      s.mch.yardslot4.other2 -= 1;
    }
    text(' ');
    if (t.followcommand2.dayblock === 240) {
      s.mch.yardslot4.other3 = 0;
      s.mch.yardslot4.other4 = 0;
    }
    text(' ');
    if (t.followcommand2.dayblock === 27) {
      s.mch.yardslot7.other5 -= t.followcommand2.discipline;
      s.mch.yardslot7.other2 -= 1;
    }
    text(' ');
    if (t.followcommand2.dayblock === 270) {
      s.mch.yardslot7.other3 = 0;
      s.mch.yardslot7.other4 = 0;
    }
    text(' ');
    if (t.followcommand2.dayblock === 28) {
      s.mch.yardslot8.other5 -= t.followcommand2.discipline;
      s.mch.yardslot8.other2 -= 1;
    }
    text(' ');
    if (t.followcommand2.dayblock === 280) {
      s.mch.yardslot8.other3 = 0;
      s.mch.yardslot8.other4 = 0;
    }
    text(' ');
    if (t.followcommand2.dayblock === 37) {
      s.mch.yardslot7.other5 -= t.followcommand2.int;
      s.mch.yardslot7.other2 -= 1;
    }
    text(' ');
    if (t.followcommand2.dayblock === 370) {
      s.mch.yardslot7.other3 = 0;
      s.mch.yardslot7.other4 = 0;
    }
    text(' ');
    if (t.followcommand2.dayblock === 38) {
      s.mch.yardslot8.other5 -= t.followcommand2.int;
      s.mch.yardslot8.other2 -= 1;
    }
    text(' ');
    if (t.followcommand2.dayblock === 380) {
      s.mch.yardslot8.other3 = 0;
      s.mch.yardslot8.other4 = 0;
    }
    text(' ');
    t.followcommand2.dayblock = 0;
    text(' ');
    t.addfoslot = t.followcommand2.actnpc;
    text(' ');
    include('FoSlots');
    text(' ');
    t.followcommand2.dayblock = 999;
    text(' ');
  }
  text('  ');
  if (s.delfollowcommand !== undefined) {
    text(' ');
    t.delfollowcommand2 = s.npc[s.delfollowcommand];
    text(' ');
    t.vaaaasd = t.delfollowcommand2.daybef;
    text(' ');
    if (s.foslots.slot1 === t.delfollowcommand2.actnpc) {
      s.foslots.slot1 = -1;
    }
    text(' ');
    if (s.foslots.slot2 === t.delfollowcommand2.actnpc) {
      s.foslots.slot2 = -1;
    }
    text(' ');
    if (s.foslots.slot3 === t.delfollowcommand2.actnpc) {
      s.foslots.slot3 = -1;
    }
    text(' ');
    if (s.foslots.slot4 === t.delfollowcommand2.actnpc) {
      s.foslots.slot4 = -1;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 1 && s.workroo === 0) {
      s.workroo = 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 2 && s.workdevi === 0) {
      s.workdevi = 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 3 && s.workbook === 0) {
      s.workbook = 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 4 && s.workwalton === 0) {
      s.workwalton = 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 5) {
      t.delfollowcommand2.maid = true;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 6) {
      t.ok = true;
    }
    text(' ');
    delete t.teachd;
    text('  ');
    if (t.delfollowcommand2.daybef === 7 && s.maxpro >= 1) {
      t.ok = true;
      t.teachd = 1;
      s.maxpro -= 1;
    }
    text('  ');
    if (t.delfollowcommand2.daybef === 7 && s.maxpro <= 0 && t.teachd === undefined) {
      t.delfollowcommand2.teacher = 0;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 8 && t.delfollowcommand2.girlid === 7) {
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 9 && s.worknika === 0) {
      s.worknika = 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 10 && s.workgolden === 0) {
      s.workgolden = 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 11) {
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 12 && s.gardenskill === undefined) {
      s.gardenskill = t.delfollowcommand2.garden;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 13 || t.delfollowcommand2.daybef === 14 || t.delfollowcommand2.daybef === 16) {
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 15 && s.accountskill === undefined) {
      text(' ');
      s.accountskill = 0;
      text(' ');
      s.accountskill += t.delfollowcommand2.int;
      text(' ');
      s.accountskill += t.delfollowcommand2.discipline;
      text(' ');
      s.accountskill += t.delfollowcommand2.admin;
      text(' ');
      s.accountskill += t.delfollowcommand2.traitwork;
      text(' ');
      s.accountskill /= 4;
      text(' ');
      if (t.delfollowcommand2.status <= 2) {
        s.accountskill -= 5;
      }
      text(' ');
      if (t.delfollowcommand2.traitrel === 8 && t.delfollowcommand2.devotion >= 60) {
        s.accountskill += 10;
      }
      text(' ');
      s.accountskill = Math.round(s.accountskill);
      text(' ');
      t.ok = true;
      text(' ');
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 17 && s.captainskill === undefined) {
      text(' ');
      s.captainskill = 0;
      text(' ');
      s.captainskill += t.delfollowcommand2.ranged;
      text(' ');
      s.captainskill += t.delfollowcommand2.melee;
      text(' ');
      s.captainskill += t.delfollowcommand2.discipline;
      text(' ');
      s.captainskill += t.delfollowcommand2.traitwarrior;
      text(' ');
      s.captainname = t.delfollowcommand2.girlname;
      text(' ');
      s.captainskill /= 4;
      text(' ');
      if (t.delfollowcommand2.willpower <= 29) {
        s.captainskill -= 15;
      }
      text(' ');
      if (t.delfollowcommand2.age <= 16) {
        s.captainskill -= 15;
      }
      text(' ');
      if (t.delfollowcommand2.body <= 2) {
        s.captainskill -= 10;
      }
      text(' ');
      if (t.delfollowcommand2.traitwarrior >= 70) {
        s.captainskill += 15;
      }
      text(' ');
      s.captainskill = Math.round(s.captainskill);
      text(' ');
      t.delfollowcommand2.sleep = 10;
      text(' ');
      t.ok = true;
      text(' ');
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 18 && s.heraldskill === undefined) {
      text(' ');
      s.heraldskill = 0;
      text(' ');
      s.heraldskill += t.delfollowcommand2.int;
      text(' ');
      s.heraldskill += t.delfollowcommand2.charisma;
      text(' ');
      s.heraldskill += t.delfollowcommand2.beauty;
      text(' ');
      s.heraldskill += t.delfollowcommand2.per;
      text(' ');
      s.heraldskill /= 4;
      text(' ');
      if (t.delfollowcommand2.age <= 16) {
        s.heraldskill -= 15;
      }
      text(' ');
      if (t.delfollowcommand2.status <= 2) {
        s.heraldskill -= 15;
      }
      text(' ');
      if (t.delfollowcommand2.traitstarlet >= 70) {
        s.heraldskill += 15;
      }
      text(' ');
      if (t.delfollowcommand2.warfame >= 200) {
        s.heraldskill += 10;
      }
      text(' ');
      if (t.delfollowcommand2.warfame >= 600) {
        s.heraldskill += 10;
      }
      text(' ');
      if (t.delfollowcommand2.prest >= 100) {
        s.heraldskill += 10;
      }
      text(' ');
      if (t.delfollowcommand2.prest >= 300) {
        s.heraldskill += 10;
      }
      text(' ');
      if (t.delfollowcommand2.actnpc === s.firstwife && s.credit >= 10000 && t.delfollowcommand2.int >= 50) {
        s.heraldskill += 20;
      }
      text(' ');
      s.heraldskill = Math.round(s.heraldskill);
      text(' ');
      t.ok = true;
      text(' ');
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 19 && s.maxmasters <= 3) {
      s.maxmasters += 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 20) {
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 21 && s.mch.yardslot1.other2 <= 6 && s.mch.yardslot1.type === 3) {
      s.mch.yardslot1.other5 += t.delfollowcommand2.discipline;
      s.mch.yardslot1.other2 += 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 210 && s.mch.yardslot1.other3 === 0 && s.mch.yardslot1.type === 3) {
      s.mch.yardslot1.other4 = t.delfollowcommand2.int;
      s.mch.yardslot1.other3 = t.delfollowcommand2.girlname;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 22 && s.mch.yardslot2.other2 <= 6 && s.mch.yardslot2.type === 3) {
      text(' ');
      s.mch.yardslot2.other5 += t.delfollowcommand2.discipline;
      text(' ');
      s.mch.yardslot2.other2 += 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 220 && s.mch.yardslot2.other3 === 0 && s.mch.yardslot2.type === 3) {
      s.mch.yardslot2.other4 = t.delfollowcommand2.int;
      s.mch.yardslot2.other3 = t.delfollowcommand2.girlname;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 23 && s.mch.yardslot3.other2 <= 6 && s.mch.yardslot3.type === 3) {
      s.mch.yardslot3.other5 += t.delfollowcommand2.discipline;
      s.mch.yardslot3.other2 += 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 230 && s.mch.yardslot3.other3 === 0 && s.mch.yardslot3.type === 3) {
      s.mch.yardslot3.other4 = t.delfollowcommand2.int;
      s.mch.yardslot3.other3 = t.delfollowcommand2.girlname;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 24 && s.mch.yardslot4.other2 <= 6 && s.mch.yardslot4.type === 3) {
      s.mch.yardslot4.other5 += t.delfollowcommand2.discipline;
      s.mch.yardslot4.other2 += 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 240 && s.mch.yardslot4.other3 === 0 && s.mch.yardslot4.type === 3) {
      s.mch.yardslot4.other4 = t.delfollowcommand2.int;
      s.mch.yardslot4.other3 = t.delfollowcommand2.girlname;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 27 && s.mch.yardslot7.other2 <= 6 && s.mch.yardslot7.type === 3) {
      s.mch.yardslot7.other5 += t.delfollowcommand2.discipline;
      s.mch.yardslot7.other2 += 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 270 && s.mch.yardslot7.other3 === 0 && s.mch.yardslot7.type === 3) {
      s.mch.yardslot7.other4 = t.delfollowcommand2.int;
      s.mch.yardslot7.other3 = t.delfollowcommand2.girlname;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 28 && s.mch.yardslot8.other2 <= 6 && s.mch.yardslot8.type === 3) {
      s.mch.yardslot8.other5 += t.delfollowcommand2.discipline;
      s.mch.yardslot8.other2 += 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 280 && s.mch.yardslot8.other3 === 0 && s.mch.yardslot8.type === 3) {
      s.mch.yardslot8.other4 = t.delfollowcommand2.int;
      s.mch.yardslot8.other3 = t.delfollowcommand2.girlname;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 30 && s.workcarp === 0) {
      s.workcarp = 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 31 || t.delfollowcommand2.daybef === 32) {
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 34 || t.delfollowcommand2.traitsky >= 1) {
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 35) {
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 36) {
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 37 && s.mch.yardslot7.other2 <= 6 && s.mch.yardslot7.type === 14) {
      s.mch.yardslot7.other5 += t.delfollowcommand2.int;
      s.mch.yardslot7.other2 += 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 370 && s.mch.yardslot7.other3 === 0 && s.mch.yardslot7.type === 14) {
      s.mch.yardslot7.other4 = t.delfollowcommand2.int;
      s.mch.yardslot7.other3 = t.delfollowcommand2.girlname;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 38 && s.mch.yardslot8.other2 <= 6 && s.mch.yardslot8.type === 14) {
      s.mch.yardslot8.other5 += t.delfollowcommand2.int;
      s.mch.yardslot8.other2 += 1;
      t.ok = true;
    }
    text(' ');
    if (t.delfollowcommand2.daybef === 380 && s.mch.yardslot8.other3 === 0 && s.mch.yardslot8.type === 14) {
      s.mch.yardslot8.other4 = t.delfollowcommand2.int;
      s.mch.yardslot8.other3 = t.delfollowcommand2.girlname;
      t.ok = true;
    }
    text(' ');
    if (t.ok === true) {
      text(' ');
      t.delfollowcommand2.dayblock = t.delfollowcommand2.daybef;
      text(' ');
    } else {
      text(' ');
      t.delfollowcommand2.dayblock = 0;
      text(' ');
    }
    text(' ');
    t.delfollowcommand2.daybef = 0;
    text(' ');
  }
  text(' ');
  delete s.followcommand;
  text(' ');
  delete s.delfollowcommand;
  text(' ');
  t.npc = s.npc;
  text(' ');
  t.skeys = Object.keys(t.npc);
  text(' ');
  s.c_npc = t.skeys[s.activenpc];
  text(' ');
  t.npc = s.npc[s.c_npc];
  text(' ');
  if (s.titlechange >= 1) {
    text(' ');
    t.npc.title = s.titlechange;
    text(' ');
    if (s.titlechange === 1 && t.npc.sex === 0) {
      s.headmaid = t.npc.girlid;
      s.headwill = t.npc.willpower;
      s.headdis = t.npc.discipline;
      s.headpure = t.npc.traitpure;
      s.headkind = t.npc.kind;
    }
    text(' ');
    if (s.titlechange === 1 && t.npc.sex === 1) {
      s.butler = t.npc.girlid;
      s.butlerwill = t.npc.willpower;
      s.butlerdis = t.npc.discipline;
      s.butlerpure = t.npc.traitpure;
      s.butlerkind = t.npc.kind;
    }
    text(' ');
    if (s.titlechange === 2) {
      s.pantryskill = t.npc.domestic;
      s.pantry = t.npc.girlid;
    }
    text(' ');
    if (s.titlechange === 3) {
      s.qtech = t.npc.tech;
      s.quarter = t.npc.girlid;
    }
    if (s.titlechange === 14) {
      s.spychief = t.npc.girlid;
    }
    text(' ');
    if (s.titlechange === 4) {
    }
    text(' ');
    if (s.titlechange === 5) {
    }
    text(' ');
    if (s.titlechange === 7) {
      text(' ');
      s.headchef = t.npc.domestic;
      text(' ');
      s.headchef += t.npc.domestic;
      text(' ');
      s.headchef += t.npc.discipline;
      text(' ');
      s.headchef += t.npc.int;
      text(' ');
      s.headchef /= 4;
      text(' ');
      if (t.npc.domestic <= 29) {
        s.headchef -= 15;
      }
      text(' ');
      if (t.npc.girlid === 24 || t.npc.girlid === 212) {
        s.headchef += 15;
      }
      text(' ');
      if (t.npc.girlid === 19 && t.npc.age >= 18) {
        s.headchef += 15;
      }
      text(' ');
      if (t.npc.age >= 40) {
        s.headchef += 5;
      }
      text(' ');
      s.headchef = Math.round(s.headchef);
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.titlechange === 0) {
    text(' ');
    if (t.npc.title === 1 && t.npc.sex === 0) {
      s.headmaid = 0;
      delete s.headwill;
      delete s.headdis;
      delete s.headpure;
      delete s.headkind;
    }
    text(' ');
    if (t.npc.title === 1 && t.npc.sex === 1) {
      s.butler = 0;
      delete s.butlerwill;
      delete s.butlerdis;
      delete s.butlerpure;
      delete s.butlerkind;
    }
    text(' ');
    if (t.npc.title === 2) {
      s.pantry = 0;
      delete s.pantryskill;
    }
    text(' ');
    if (t.npc.title === 3) {
      s.quarter = 0;
      delete s.qtech;
    }
    if (t.npc.title === 14) {
      s.spychief = 0;
    }
    text(' ');
    if (t.npc.title === 4) {
    }
    text(' ');
    if (t.npc.title === 5) {
    }
    text(' ');
    if (t.npc.title === 7) {
      delete s.headchef;
    }
    text(' ');
    t.npc.title = 0;
    text(' ');
  }
  text(' ');
  if (s.workchange >= 1 && s.workchange !== 99 && s.workchange !== 999) {
    text(' ');
    t.npc.dayblock = s.workchange;
    text(' ');
    if (s.workchange === 1) {
      s.workroo = 1;
    }
    text(' ');
    if (s.workchange === 2) {
      s.workdevi = 1;
    }
    text(' ');
    if (s.workchange === 3) {
      s.workbook = 1;
    }
    text(' ');
    if (s.workchange === 4) {
      s.workwalton = 1;
    }
    text(' ');
    if (s.workchange === 5) {
      t.npc.maid = true;
    }
    text(' ');
    if (s.workchange === 9) {
      s.worknika = 1;
    }
    text(' ');
    if (s.workchange === 10) {
      s.workgolden = 1;
    }
    text(' ');
    if (s.workchange === 12) {
      s.gardenskill = t.npc.garden;
    }
    text('  ');
    if (s.workchange === 15) {
      text(' ');
      s.accountskill = 0;
      text(' ');
      s.accountskill += t.npc.int;
      text(' ');
      s.accountskill += t.npc.discipline;
      text(' ');
      s.accountskill += t.npc.admin;
      text(' ');
      s.accountskill += t.npc.traitwork;
      text(' ');
      s.accountskill /= 4;
      text(' ');
      s.accountskill = Math.round(s.accountskill);
      text(' ');
      if (t.npc.status <= 2) {
        s.accountskill -= 5;
      }
      text(' ');
      if (t.npc.traitrel === 8 && t.npc.devotion >= 60) {
        s.accountskill += 10;
      }
      text(' ');
      s.accountid = t.npc.girlid;
      text(' ');
    }
    text(' ');
    if (s.workchange === 17) {
      text(' ');
      s.captainskill = 0;
      text(' ');
      s.captainskill += t.npc.ranged;
      text(' ');
      s.captainskill += t.npc.melee;
      text(' ');
      s.captainskill += t.npc.discipline;
      text(' ');
      s.captainskill += t.npc.traitwarrior;
      text(' ');
      s.captainname = t.npc.girlname;
      text(' ');
      s.captainskill /= 4;
      text(' ');
      if (t.npc.age <= 16) {
        s.captainskill -= 15;
      }
      text(' ');
      if (t.npc.willpower <= 29) {
        s.captainskill -= 15;
      }
      text(' ');
      if (t.npc.body <= 2) {
        s.captainskill -= 10;
      }
      text(' ');
      if (t.npc.traitwarrior >= 70) {
        s.captainskill += 15;
      }
      text(' ');
      s.captainskill = Math.round(s.captainskill);
      text(' ');
    }
    text(' ');
    if (s.workchange === 18) {
      text(' ');
      s.heraldskill = 0;
      text(' ');
      s.heraldskill += t.npc.int;
      text(' ');
      s.heraldskill += t.npc.charisma;
      text(' ');
      s.heraldskill += t.npc.beauty;
      text(' ');
      s.heraldskill += t.npc.per;
      text(' ');
      s.heraldskill /= 4;
      text(' ');
      if (t.npc.warfame >= 200) {
        s.heraldskill += 10;
      }
      text(' ');
      if (t.npc.warfame >= 600) {
        s.heraldskill += 10;
      }
      text(' ');
      if (t.npc.prest >= 100) {
        s.heraldskill += 10;
      }
      text(' ');
      if (t.npc.prest >= 300) {
        s.heraldskill += 10;
      }
      text(' ');
      if (t.npc.age <= 16) {
        s.heraldskill -= 15;
      }
      text(' ');
      if (t.npc.status <= 2) {
        s.heraldskill -= 15;
      }
      text(' ');
      if (t.npc.traitstarlet >= 70) {
        s.heraldskill += 15;
      }
      text(' ');
      if (t.npc.actnpc === s.firstwife && s.credit >= 10000 && t.npc.int >= 50) {
        s.heraldskill += 20;
      }
      text(' ');
      s.heraldskill = Math.round(s.heraldskill);
      text(' ');
    }
    text(' ');
    if (s.workchange === 19) {
      text(' ');
      s.maxmasters += 1;
      text(' ');
    }
    text(' ');
    if (s.workchange === 25) {
      text(' ');
      if (s.av_meleeweapon === 'whipstick') {
        s.ownwhipstick += 1;
        t.npc.meleeweapon = 'fists';
      }
      text(' ');
      if (s.av_meleeweapon === 'spear') {
        s.ownspear += 1;
        t.npc.meleeweapon = 'fists';
      }
      text(' ');
      if (s.av_meleeweapon === 'gsword') {
        s.owngsword += 1;
        t.npc.meleeweapon = 'fists';
      }
      text(' ');
      if (s.av_meleeweapon === 'waki') {
        s.ownwaki += 1;
        t.npc.meleeweapon = 'fists';
      }
      text(' ');
      if (s.av_meleeweapon === 'gaxe') {
        s.owngaxe += 1;
        t.npc.meleeweapon = 'fists';
      }
      text(' ');
      if (s.av_meleeweapon === 'azuk') {
        s.ownazuk += 1;
        t.npc.meleeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.workchange === 21) {
      text(' ');
      s.mch.yardslot1.other5 += t.npc.discipline;
      text(' ');
      s.mch.yardslot1.other2 += 1;
      text(' ');
    }
    text(' ');
    if (s.workchange === 210) {
      text(' ');
      s.mch.yardslot1.other3 = t.npc.girlname;
      text(' ');
      s.mch.yardslot1.other4 = t.npc.int;
      text(' ');
    }
    text(' ');
    if (s.workchange === 22) {
      text(' ');
      s.mch.yardslot2.other5 += t.npc.discipline;
      text(' ');
      s.mch.yardslot2.other2 += 1;
      text(' ');
    }
    text(' ');
    if (s.workchange === 220) {
      text(' ');
      s.mch.yardslot2.other3 = t.npc.girlname;
      text(' ');
      s.mch.yardslot2.other4 = t.npc.int;
      text(' ');
    }
    text(' ');
    if (s.workchange === 23) {
      text(' ');
      s.mch.yardslot3.other5 += t.npc.discipline;
      text(' ');
      s.mch.yardslot3.other2 += 1;
      text(' ');
    }
    text(' ');
    if (s.workchange === 230) {
      text(' ');
      s.mch.yardslot3.other3 = t.npc.girlname;
      text(' ');
      s.mch.yardslot3.other4 = t.npc.int;
      text(' ');
    }
    text(' ');
    if (s.workchange === 24) {
      text(' ');
      s.mch.yardslot4.other5 += t.npc.discipline;
      text(' ');
      s.mch.yardslot4.other2 += 1;
      text(' ');
    }
    text(' ');
    if (s.workchange === 240) {
      text(' ');
      s.mch.yardslot4.other3 = t.npc.girlname;
      text(' ');
      s.mch.yardslot4.other4 = t.npc.int;
      text(' ');
    }
    text(' ');
    if (s.workchange === 27) {
      text(' ');
      s.mch.yardslot7.other5 += t.npc.discipline;
      text(' ');
      s.mch.yardslot7.other2 += 1;
      text(' ');
    }
    text(' ');
    if (s.workchange === 270) {
      text(' ');
      s.mch.yardslot7.other3 = t.npc.girlname;
      text(' ');
      s.mch.yardslot7.other4 = t.npc.int;
      text(' ');
    }
    text(' ');
    if (s.workchange === 28) {
      text(' ');
      s.mch.yardslot8.other5 += t.npc.discipline;
      text(' ');
      s.mch.yardslot8.other2 += 1;
      text(' ');
    }
    text(' ');
    if (s.workchange === 280) {
      text(' ');
      s.mch.yardslot8.other3 = t.npc.girlname;
      text(' ');
      s.mch.yardslot8.other4 = t.npc.int;
      text(' ');
    }
    text(' ');
    if (s.workchange === 30) {
      s.workcarp = 1;
    }
    text(' ');
    if (s.workchange === 37) {
      text(' ');
      s.mch.yardslot7.other5 += t.npc.int;
      text(' ');
      s.mch.yardslot7.other2 += 1;
      text(' ');
    }
    text(' ');
    if (s.workchange === 370) {
      text(' ');
      s.mch.yardslot7.other3 = t.npc.girlname;
      text(' ');
      s.mch.yardslot7.other4 = t.npc.int;
      text(' ');
    }
    text(' ');
    if (s.workchange === 38) {
      text(' ');
      s.mch.yardslot8.other5 += t.npc.int;
      text(' ');
      s.mch.yardslot8.other2 += 1;
      text(' ');
    }
    text(' ');
    if (s.workchange === 380) {
      text(' ');
      s.mch.yardslot8.other3 = t.npc.girlname;
      text(' ');
      s.mch.yardslot8.other4 = t.npc.int;
      text(' ');
    }
    text('  ');
    if (s.workchange === 409) {
      text(' ');
      s.mch.yardslot9.other7 = t.npc.discipline;
      text(' ');
      s.mch.yardslot9.other7 += t.npc.garden;
      text(' ');
      s.mch.yardslot9.other7 += t.npc.admin;
      text(' ');
      s.mch.yardslot9.other7 /= 3;
      text(' ');
      s.mch.yardslot9.other7 = Math.round(s.mch.yardslot9.other7);
      text(' ');
    }
    text('  ');
    if (s.workchange === 413) {
      text(' ');
      s.mch.yardslot10.other7 = t.npc.discipline;
      text(' ');
      s.mch.yardslot10.other7 += t.npc.tech;
      text(' ');
      s.mch.yardslot10.other7 += t.npc.admin;
      text(' ');
      s.mch.yardslot10.other7 /= 3;
      text(' ');
      s.mch.yardslot10.other7 = Math.round(s.mch.yardslot10.other7);
      text(' ');
    }
    text('  ');
    if (s.workchange === 414) {
      text(' ');
      s.mch.yardslot11.other7 = t.npc.discipline;
      text(' ');
      s.mch.yardslot11.other7 += t.npc.tech;
      text(' ');
      s.mch.yardslot11.other7 += t.npc.admin;
      text(' ');
      s.mch.yardslot11.other7 /= 3;
      text(' ');
      s.mch.yardslot11.other7 = Math.round(s.mch.yardslot11.other7);
      text(' ');
    }
    text('  ');
    if (s.workchange === 600) {
      text(' ');
      s.mch.yardslot20.other7 = t.npc.discipline;
      text(' ');
      s.mch.yardslot20.other7 += t.npc.tech;
      text(' ');
      s.mch.yardslot20.other7 += t.npc.admin;
      text(' ');
      s.mch.yardslot20.other7 /= 3;
      text(' ');
      s.mch.yardslot20.other7 = Math.round(s.mch.yardslot20.other7);
      text(' ');
    }
    text('  ');
    if (s.workchange === 610) {
      text(' ');
      s.mch.yardslot20.other7 = t.npc.discipline;
      text(' ');
      s.mch.yardslot20.other7 += t.npc.garden;
      text(' ');
      s.mch.yardslot20.other7 += t.npc.admin;
      text(' ');
      s.mch.yardslot20.other7 /= 3;
      text(' ');
      s.mch.yardslot20.other7 = Math.round(s.mch.yardslot20.other7);
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.workchange === 99 || s.workchange === 999) {
    text(' ');
    if (s.workchange === 999) {
      t.npc_daybef = t.npc.dayblock;
    }
    text(' ');
    if (s.workchange === 99 && t.npc.dayblock === 999) {
      s.followers -= 1;
    }
    text(' ');
    if (s.workchange === 99) {
      text(' ');
      if (s.foslots.slot1 === t.npc.actnpc) {
        s.foslots.slot1 = -1;
      }
      text(' ');
      if (s.foslots.slot2 === t.npc.actnpc) {
        s.foslots.slot2 = -1;
      }
      text(' ');
      if (s.foslots.slot3 === t.npc.actnpc) {
        s.foslots.slot3 = -1;
      }
      text(' ');
      if (s.foslots.slot4 === t.npc.actnpc) {
        s.foslots.slot4 = -1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.dayblock === 1) {
      s.workroo = 0;
    }
    text(' ');
    if (t.npc.dayblock === 2) {
      s.workdevi = 0;
    }
    text(' ');
    if (t.npc.dayblock === 3) {
      s.workbook = 0;
    }
    text(' ');
    if (t.npc.dayblock === 4) {
      s.workwalton = 0;
    }
    text(' ');
    if (t.npc.dayblock === 7) {
      s.maxpro += 1;
    }
    text(' ');
    if (t.npc.dayblock === 9) {
      s.worknika = 0;
    }
    text(' ');
    if (t.npc.dayblock === 10) {
      s.workgolden = 0;
    }
    text(' ');
    if (t.npc.dayblock === 12) {
      delete s.gardenskill;
    }
    text(' ');
    if (t.npc.dayblock === 15) {
      delete s.accountskill;
      delete s.accountid;
    }
    text(' ');
    t.test2 = t.npc.dayblock;
    text(' ');
    if (t.npc.dayblock === 17) {
      delete s.captainskill;
      delete s.captainname;
      t.npc.sleep = 0;
      t.testcap = s.captainskill;
    }
    text(' ');
    if (t.npc.dayblock === 18) {
      delete s.heraldskill;
    }
    text(' ');
    if (t.npc.dayblock === 19) {
      s.maxmasters -= 1;
    }
    text(' ');
    if (t.npc.dayblock === 21) {
      s.mch.yardslot1.other5 -= t.npc.discipline;
      s.mch.yardslot1.other2 -= 1;
    }
    text(' ');
    if (t.npc.dayblock === 22) {
      s.mch.yardslot2.other5 -= t.npc.discipline;
      s.mch.yardslot2.other2 -= 1;
    }
    text(' ');
    if (t.npc.dayblock === 23) {
      s.mch.yardslot3.other5 -= t.npc.discipline;
      s.mch.yardslot3.other2 -= 1;
    }
    text(' ');
    if (t.npc.dayblock === 24) {
      s.mch.yardslot4.other5 -= t.npc.discipline;
      s.mch.yardslot4.other2 -= 1;
    }
    text(' ');
    if (t.npc.dayblock === 27) {
      s.mch.yardslot7.other5 -= t.npc.discipline;
      s.mch.yardslot7.other2 -= 1;
    }
    text(' ');
    if (t.npc.dayblock === 28) {
      s.mch.yardslot8.other5 -= t.npc.discipline;
      s.mch.yardslot8.other2 -= 1;
    }
    text(' ');
    if (t.npc.dayblock === 37) {
      s.mch.yardslot7.other5 -= t.npc.int;
      s.mch.yardslot7.other2 -= 1;
    }
    text(' ');
    if (t.npc.dayblock === 38) {
      s.mch.yardslot8.other5 -= t.npc.int;
      s.mch.yardslot8.other2 -= 1;
    }
    text(' ');
    if (t.npc.dayblock === 210) {
      text(' ');
      s.mch.yardslot1.other3 = 0;
      text(' ');
      s.mch.yardslot1.other4 = 0;
      text(' ');
    }
    text(' ');
    if (t.npc.dayblock === 220) {
      text(' ');
      s.mch.yardslot2.other3 = 0;
      text(' ');
      s.mch.yardslot2.other4 = 0;
      text(' ');
    }
    text(' ');
    if (t.npc.dayblock === 230) {
      text(' ');
      s.mch.yardslot3.other3 = 0;
      text(' ');
      s.mch.yardslot3.other4 = 0;
      text(' ');
    }
    text(' ');
    if (t.npc.dayblock === 240) {
      text(' ');
      s.mch.yardslot4.other3 = 0;
      text(' ');
      s.mch.yardslot4.other4 = 0;
      text(' ');
    }
    text(' ');
    if (t.npc.dayblock === 270) {
      text(' ');
      s.mch.yardslot7.other3 = 0;
      text(' ');
      s.mch.yardslot7.other4 = 0;
      text(' ');
    }
    text(' ');
    if (t.npc.dayblock === 280) {
      text(' ');
      s.mch.yardslot8.other3 = 0;
      text(' ');
      s.mch.yardslot8.other4 = 0;
      text(' ');
    }
    text(' ');
    if (t.npc.dayblock === 370) {
      text(' ');
      s.mch.yardslot7.other3 = 0;
      text(' ');
      s.mch.yardslot7.other4 = 0;
      text(' ');
    }
    text(' ');
    if (t.npc.dayblock === 380) {
      text(' ');
      s.mch.yardslot8.other3 = 0;
      text(' ');
      s.mch.yardslot8.other4 = 0;
      text(' ');
    }
    text('  ');
    if (t.npc.dayblock === 409) {
      text(' ');
      s.mch.yardslot9.other7 = 0;
      text(' ');
    }
    text('  ');
    if (t.npc.dayblock === 413) {
      text(' ');
      s.mch.yardslot10.other7 = 0;
      text(' ');
    }
    text('  ');
    if (t.npc.dayblock === 414) {
      text(' ');
      s.mch.yardslot11.other7 = 0;
      text(' ');
    }
    text('  ');
    if (t.npc.dayblock === 600) {
      text(' ');
      s.mch.yardslot20.other7 = 0;
      text(' ');
    }
    text('  ');
    if (t.npc.dayblock === 610) {
      text(' ');
      s.mch.yardslot20.other7 = 0;
      text(' ');
    }
    text(' ');
    if (t.npc.dayblock === 25) {
      text(' ');
      s.arenanpcs -= 1;
      text(' ');
    }
    text(' ');
    if (t.npc.dayblock === 30) {
      s.workcarp = 0;
    }
    text(' ');
    t.npc.dayblock = 0;
    text(' ');
    if (s.workchange === 99) {
      text(' ');
      t.npc.program = 0;
      text(' ');
      t.npc.teacher = 0;
      text(' ');
    }
    text(' ');
    t.npc.maid = false;
    text(' ');
    if (s.workchange === 999) {
      t.npc.dayblock = 999;
    }
    text(' ');
  }
  text(' ');
  if (s.checkbef === 1) {
    text(' ');
    if (t.npc.daybef === 1 && s.workroo === 0) {
      t.npc.dayblock = 1;
      s.workroo = 1;
    }
    text(' ');
    if (t.npc.daybef === 2 && s.workdevi === 0) {
      t.npc.dayblock = 2;
      s.workdevi = 1;
    }
    text(' ');
    if (t.npc.daybef === 3 && s.workbook === 0) {
      t.npc.dayblock = 3;
      s.workbook = 1;
    }
    text(' ');
    if (t.npc.daybef === 4 && s.workwalton === 0) {
      t.npc.dayblock = 4;
      s.workwalton = 1;
    }
    text(' ');
    if (t.npc.daybef === 5) {
      t.npc.dayblock = 5;
      t.npc.maid = true;
    }
    text(' ');
    if (t.npc.daybef === 6) {
      t.npc.dayblock = 6;
    }
    text(' ');
    if (t.npc.daybef === 7) {
      if (s.maxpro >= 1) {
        t.npc.dayblock = 7;
        s.maxpro -= 1;
      } else {
        t.npc.teacher = 0;
        t.npc.dayblock = 0;
      }
    }
    text('  ');
    if (t.npc.daybef === 9 && s.worknika === 0) {
      t.npc.dayblock = 9;
      s.worknika = 1;
    }
    text(' ');
    if (t.npc.daybef === 6 || t.npc.program >= 1) {
      t.npc.dayblock = 6;
    }
    text(' ');
    if (t.npc.daybef === 7 || t.npc.teacher >= 1) {
      t.npc.dayblock = 7;
    }
    text(' ');
    if (t.npc.daybef === 10 && s.workgolden === 0) {
      t.npc.dayblock = 10;
      s.workgolden = 1;
    }
    text(' ');
    if (t.npc.daybef === 12 && s.gardenskill === undefined) {
      t.npc.dayblock = 12;
      s.gardenskill = t.npc.garden;
    }
    text(' ');
    if (t.npc.daybef === 15 && s.accountskill === undefined) {
      text(' ');
      s.accountskill = 0;
      text(' ');
      s.accountskill += t.npc.int;
      text(' ');
      s.accountskill += t.npc.discipline;
      text(' ');
      s.accountskill += t.npc.admin;
      text(' ');
      s.accountskill += t.npc.traitwork;
      text(' ');
      s.accountskill /= 4;
      text(' ');
      if (t.npc.status <= 2) {
        s.accountskill -= 5;
      }
      text(' ');
      if (t.npc.traitrel === 8 && t.npc.devotion >= 60) {
        s.accountskill += 10;
      }
      text(' ');
      s.accountskill = Math.round(s.accountskill);
      text(' ');
      s.accountid = t.npc.girlid;
      text(' ');
    }
    text(' ');
    if (t.npc.daybef === 17 && s.captainskill === undefined) {
      text(' ');
      s.captainskill = 0;
      text(' ');
      s.captainskill += t.npc.ranged;
      text(' ');
      s.captainskill += t.npc.melee;
      text(' ');
      s.captainskill += t.npc.discipline;
      text(' ');
      s.captainskill += t.npc.traitwarrior;
      text(' ');
      s.captainname = t.npc.girlname;
      text(' ');
      s.captainskill /= 4;
      text(' ');
      if (t.npc.age <= 16) {
        s.captainskill -= 15;
      }
      text(' ');
      if (t.npc.willpower <= 29) {
        s.captainskill -= 15;
      }
      text(' ');
      if (t.npc.body <= 2) {
        s.captainskill -= 10;
      }
      text(' ');
      if (t.npc.traitwarrior >= 70) {
        s.captainskill += 15;
      }
      text(' ');
      s.captainskill = Math.round(s.captainskill);
      text(' ');
    }
    text(' ');
    if (t.npc.daybef === 18 && s.heraldskill === undefined) {
      text(' ');
      s.heraldskill = 0;
      text(' ');
      s.heraldskill += t.npc.int;
      text(' ');
      s.heraldskill += t.npc.charisma;
      text(' ');
      s.heraldskill += t.npc.beauty;
      text(' ');
      s.heraldskill += t.npc.per;
      text(' ');
      s.heraldskill /= 4;
      text(' ');
      if (t.npc.warfame >= 200) {
        s.heraldskill += 10;
      }
      text(' ');
      if (t.npc.warfame >= 600) {
        s.heraldskill += 10;
      }
      text(' ');
      if (t.npc.prest >= 100) {
        s.heraldskill += 10;
      }
      text(' ');
      if (t.npc.prest >= 300) {
        s.heraldskill += 10;
      }
      text(' ');
      if (t.npc.age <= 16) {
        s.heraldskill -= 15;
      }
      text(' ');
      if (t.npc.status <= 2) {
        s.heraldskill -= 15;
      }
      text(' ');
      if (t.npc.traitstarlet >= 70) {
        s.heraldskill += 15;
      }
      text(' ');
      if (t.npc.actnpc === s.firstwife && s.credit >= 10000 && t.npc.int >= 50) {
        s.heraldskill += 20;
      }
      text(' ');
      s.heraldskill = Math.round(s.heraldskill);
      text(' ');
    }
    text(' ');
    if (t.npc.daybef === 30 && s.workcarp === 0) {
      t.npc.dayblock = 30;
      s.workcarp = 1;
    }
    text(' ');
    if (t.npc.daybef === 31) {
      t.npc.dayblock = 31;
    }
    text('  ');
    if (t.npc.daybef === 409 && s.mch.yardslot9.other7 === 0) {
      text(' ');
      s.mch.yardslot9.other7 = t.npc.discipline;
      text(' ');
      s.mch.yardslot9.other7 += t.npc.garden;
      text(' ');
      s.mch.yardslot9.other7 /= 2;
      text(' ');
      s.mch.yardslot9.other7 = Math.round(s.mch.yardslot9.other7);
      text(' ');
    }
    text('  ');
    if (t.npc.daybef === 610 && s.mch.yardslot20.other7 === 0) {
      text(' ');
      s.mch.yardslot20.other7 = t.npc.discipline;
      text(' ');
      s.mch.yardslot20.other7 += t.npc.garden;
      text(' ');
      s.mch.yardslot20.other7 += t.npc.admin;
      text(' ');
      s.mch.yardslot20.other7 /= 3;
      text(' ');
      s.mch.yardslot20.other7 = Math.round(s.mch.yardslot20.other7);
      text(' ');
    }
    text(' ');
    t.npc.daybef = 0;
    text(' ');
  }
  text('  ');
  t.crawlers = 0;
  text(' ');
  for (t.crawl of values(s.npc)) {
    text(' ');
    if (t.crawl.title === 5) {
      t.crawlers += 1;
    }
    text('   ');
    if (t.crawl1 === undefined) {
      t.crawl1 = t.crawl.girlname;
      t.stope = true;
    }
    text('    ');
    if (t.crawl2 === undefined && t.stope !== true) {
      t.crawl2 = t.crawl.girlname;
      t.stope = true;
    }
    text('    ');
    if (t.crawl3 === undefined && t.stope !== true) {
      t.crawl3 = t.crawl.girlname;
      t.stope = true;
    }
    text(' ');
  }
  text(' ');
  delete t.npc;
  text(' ');
  delete s.c_npc;
  text('  ');
  delete s.titlechange;
  text(' ');
  delete s.workchange;
  text(' ');
  delete s.checkbef;
  text(' ');
  include('GuardPool');
}
