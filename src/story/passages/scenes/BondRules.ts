// Migrated from Twine passage "BondRules".
import { include, random, s, setup, t, text } from '../../api';

export const meta = { name: 'BondRules', tags: [] };

export default function p_BondRules() {
  if (s.endwhip !== true) {
    text(' ');
    s.skillroll = random(1, 100);
    text(' ');
    include('DiceRolls');
    text(' ');
  }
  text(' ');
  t.bond = true;
  text(' ');
  s.chance = s.bondskill;
  text('  ');
  if (t.npc.traitrhea >= 5 && t.npc.scarefactor <= 1) {
    text(' ');
    t.rheaspec = true;
    text(' ');
  }
  text(' ');
  if (s.casualv === true || s.enoughdildo === true) {
    text(' ');
    s.chance = s.manipulate;
    text(' ');
    t.mani = true;
    text(' ');
    delete s.casualv;
    text(' ');
  }
  text(' ');
  if (s.skillroll <= 4 || s.skillroll === 69) {
    t.raise = true;
  }
  text(' ');
  s.chance -= s.skillroll;
  text('  ');
  s.chance += setup.raanaNinaMCSlaveRollBonusV1642(t.npc, 'bondage');
  text(' ');
  if (s.bondboost === true) {
    s.chance += 30;
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 && s.plimp[5] >= 1) {
    s.chance += 40;
  }
  text(' ');
  if (t.npc.traitrela >= 1) {
    s.chance -= 100;
  }
  text(' ');
  if (s.willpower >= 1) {
    s.chance -= 5;
  }
  text(' ');
  if (t.rheaspec === undefined) {
    text(' ');
    if (s.willpower >= 19) {
      s.chance -= 10;
    }
    text(' ');
    if (s.willpower >= 40) {
      s.chance -= 10;
    }
    text(' ');
    if (s.willpower >= 76) {
      s.chance -= 12;
    }
    text(' ');
  }
  text(' ');
  if (s.masterlove <= 0) {
    s.chance -= 25;
  }
  text(' ');
  if (s.masterlove <= 34) {
    s.chance -= 25;
  }
  text(' ');
  if (s.masterlove <= 74) {
    s.chance += 4;
  }
  text(' ');
  if (s.masterlove >= 75) {
    s.chance += 15;
  }
  text(' ');
  if (s.masterlove >= 90) {
    s.chance += 35;
  }
  text(' ');
  if (s.masterlove >= 110) {
    s.chance += 30;
  }
  text(' ');
  if (t.npc.status <= 2 && s.traitvanilla <= 50 && s.traitfem <= 50) {
    s.chance += 30;
  }
  text(' ');
  if (t.npc.status <= 2 && s.faction.ikaanos.corruption >= 75 && s.traitvanilla <= 50 && s.traitfem <= 50) {
    s.chance += 20;
  }
  text(' ');
  if (s.masterfilth <= 24) {
    s.chance -= 5;
  }
  text(' ');
  if (s.arousal >= 1) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 2) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 3) {
    s.chance += 2;
  }
  text(' ');
  if (s.arousal >= 4) {
    s.chance += 2;
  }
  text(' ');
  if (s.arousal >= 10) {
    s.chance += 8;
  }
  text(' ');
  if (s.arousal >= 15) {
    s.chance += 8;
  }
  text(' ');
  if (t.rheaspec === undefined) {
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 0) {
      s.chance -= 15;
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 3) {
      s.chance -= 10;
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 5) {
      s.chance -= 5;
    }
    text(' ');
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 15) {
    s.chance += 5;
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 25) {
    s.chance += 5;
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 35) {
    s.chance += 8;
  }
  text(' ');
  if (t.npc.traitpain >= 75) {
    text(' ');
    s.chance += 20;
    text(' ');
  } else {
    text(' ');
    if (s.pain >= 7) {
      s.chance -= 5;
    }
    text(' ');
    if (s.pain >= 10) {
      s.chance -= 10;
    }
    text(' ');
  }
  text(' ');
  if (t.npc.traitpure >= 75) {
    s.chance -= 15;
  }
  text(' ');
  if (s.traitvanilla >= 5) {
    s.chance -= 15;
  }
  text(' ');
  if (s.traitvanilla >= 50) {
    s.chance -= 15;
  }
  text(' ');
  if (s.traitfem >= 1 && s.willpower >= 25 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
    s.chance -= 25;
  }
  text(' ');
  if (s.traitsub >= 5) {
    s.chance += 15;
  }
  text(' ');
  if (s.traitsub >= 65) {
    s.chance += 10;
  }
  text(' ');
  if (s.aw <= 42) {
    s.chance -= 10;
  }
  text('  ');
  if (s.pussywear >= 50) {
    s.chance -= 10;
  }
  text(' ');
  if (s.pussywear >= 50) {
    s.chance -= 10;
  }
  text(' ');
  if (s.analwear >= 50) {
    s.chance -= 15;
  }
  text(' ');
  if (s.analwear >= 99) {
    s.chance -= 25;
  }
  text(' ');
  if (s.pussywear >= 80) {
    s.chance -= 20;
  }
  text(' ');
  if (s.traitperv >= 51 && s.masterlove >= 40) {
    s.chance += 25;
  }
  text(' ');
  if (s.skillroll === 1 || s.skillroll === 69) {
    s.chance += 60;
  }
  text(' ');
  if (
    s.chance >= 1 &&
    setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 15 &&
    s.arouser >= 1 &&
    s.arousal <= 7
  ) {
    s.arousal += 1;
  }
  text(' ');
  if (s.chance >= 1 && s.arousal <= 7 && s.mctraitrope >= 100) {
    text(' ');
    s.arousal += 1;
    text(' ');
  }
  text(' ');
  t.roll = random(1, 20);
  text(' ');
  if (
    s.chance <= 0 &&
    setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
    t.roll === 1 &&
    s.afraid <= 15
  ) {
    s.afraid += 1;
  }
  text(' ');
  if (s.aw <= 42 && s.skillroll <= 15 && s.health >= 5) {
    s.health -= 1;
  }
  text(' ');
  if (t.npc.devotion >= 40 && s.traitrel === 5) {
    s.chance -= t.npc.devotion;
  }
  text(' ');
  if (
    s.girlid === 13 &&
    s.masterlove <= 74 &&
    s.likesadist <= 39 &&
    s.likesadist >= 8 &&
    s.chance <= 0 &&
    t.roll <= 5
  ) {
    s.likesadist -= 1;
  }
  text(' ');
  if (s.girlid === 13 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
    s.chance -= 20;
  }
  text(' ');
  if (t.libdis === true) {
    s.chance -= 50;
  }
  text(' ');
  if (s.faction.ikaanos.corruption <= 9) {
    s.chance -= 20;
  }
  text(' ');
  if (s.faction.ikaanos.corruption >= 75) {
    s.chance += 10;
  }
  text(' ');
  if (s.faction.ikaanos.corruption >= 90) {
    s.chance += 15;
  }
  text(' ');
  if (t.npc.lesbian >= 70) {
    s.chance -= 50;
  }
  text('  ');
  if (s.mch.bondroom.level >= 1) {
    s.chance += 6;
  }
  text(' ');
  if (s.mch.bondroom.level2 >= 1) {
    s.chance += 1;
  }
  text(' ');
  if (s.mch.bondroom.level2 >= 3) {
    s.chance += 1;
  }
  text('  ');
  if (t.npc !== undefined && t.npc.raanaVeraKestrel === true && t.npc.raanaEvilBitch === true) {
    text(' ');
    if (s.masterwill < t.npc.willpower) {
      text(' ');
      s.chance -= 100;
      text(' ');
    } else if (s.masterwill < t.npc.willpower + 40) {
      text(' ');
      s.chance -= 30;
      text(' ');
    }
    text(' ');
  }
}
