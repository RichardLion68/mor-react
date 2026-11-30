// Migrated from Twine passage "SedRules".
import { include, s, setup, t, text } from '../../api';

export const meta = { name: 'SedRules', tags: [] };

export default function p_SedRules() {
  s.chance = s.mastercharm;
  text(' ');
  if (s.action1 === true || s.action2 === true) {
    text('  ');
    s.chance = s.kisskill;
    text(' ');
    if (s.traitoralfix >= 5) {
      s.chance += 15;
    }
    text(' ');
    if (s.afraid >= 3) {
      s.chance -= 15;
    }
    text(' ');
    if (s.mctraitat >= 75 && s.skillroll <= 20) {
      s.chance += 60;
      t.atcrit = true;
    }
    text(' ');
    if (t.npc.seximp === 2) {
      s.chance += 30;
    }
    text(' ');
  }
  text(' ');
  if (s.action3 === true) {
    text('  ');
    s.chance = s.bondskill;
    text(' ');
    if (s.traitperv >= 5) {
      s.chance += 10;
    }
    text(' ');
    if (s.traitdom >= 51 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      s.chance -= 20;
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 44) {
      s.chance -= 35;
    } else {
      s.chance += 30;
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 15) {
      s.chance += 20;
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 25) {
      s.chance += 10;
    }
    text(' ');
    if (s.arousal <= 0) {
      text(' ');
      s.chance -= 10;
      text(' ');
    }
    text(' ');
    if (s.action14b === true && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 44) {
      s.chance += 25;
    }
    text(' ');
    if (s.masterwill >= 60) {
      s.chance += 10;
    }
    text(' ');
  }
  text(' ');
  if (s.action6 === true) {
    text('  ');
    s.chance = s.manipulate;
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 45) {
      s.chance += 50;
    }
    text(' ');
    s.chance += setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist);
    text(' ');
    if (s.traitdom >= 51 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      s.chance -= 20;
    }
    text(' ');
    if (s.traitperv >= 5) {
      s.chance += 10;
    }
    text(' ');
    if (s.willpower >= 1) {
      s.chance -= 10;
    }
    text(' ');
    if (s.willpower >= 30) {
      s.chance -= 10;
    }
    text(' ');
    if (s.willpower >= 40) {
      s.chance -= 15;
    }
    text(' ');
    if (s.masterlove <= 9) {
      s.chance -= 15;
    }
    text(' ');
    if (s.masterlove >= 60) {
      s.chance += 10;
    }
    text(' ');
    if (s.event === 14 || s.event === 22) {
      text(' ');
      s.chance += 10;
      text(' ');
      if (s.masterstrength >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.credit >= 300) {
        s.chance += 10;
      }
      text(' ');
    }
    text(' ');
    if (s.masterwill >= 60) {
      s.chance += 10;
    }
    text(' ');
  }
  text(' ');
  if (s.action9 === true) {
    text('  ');
    s.chance = 0;
    text(' ');
    s.chance += s.kisskill;
    text(' ');
    s.chance += s.fuckskill;
    text(' ');
    s.chance /= 2;
    text(' ');
    if (s.afraid >= 3) {
      s.chance -= 15;
    }
    text(' ');
    if (s.traitdom >= 50 && s.masterlove >= 30) {
      s.chance += 25;
    }
    text(' ');
    if (s.masterage >= 46) {
      s.chance -= 5;
    }
    text(' ');
    if (s.masterlove <= 59) {
      s.chance -= 18;
    }
    text(' ');
    if (t.npc.seximp === 2) {
      s.chance += 30;
    }
    text(' ');
  }
  text(' ');
  if (s.action10 === true) {
    text('  ');
    if (s.afraid >= 3) {
      s.chance -= 20;
    }
    text(' ');
    if (s.masterlove >= 25 && s.scarefactor <= 0) {
      s.chance += 15;
    }
    text(' ');
    if (t.npc.seximp === 2) {
      s.chance += 30;
    }
    text(' ');
  }
  text(' ');
  t.te = s.skillroll;
  text(' ');
  t.te2 = s.chance;
  text(' ');
  s.chance -= s.skillroll;
  text('  ');
  if (s.action3 === true) {
    s.chance += setup.raanaNinaMCSlaveRollBonusV1642(t.npc, 'bondage');
  } else if (s.action6 === true) {
    s.chance += setup.raanaNinaMCSlaveRollBonusV1642(t.npc, 'dominance');
  }
  text(' ');
  t.te3 = s.chance;
  text(' ');
  include('MCClothes');
  text(' ');
  if (t.masterbeauty <= 10) {
    s.chance -= 15;
  }
  text(' ');
  if (t.masterbeauty <= 20) {
    s.chance -= 10;
  }
  text(' ');
  if (t.masterbeauty <= 40) {
    s.chance -= 10;
  }
  text(' ');
  if (t.masterbeauty >= 70) {
    s.chance += 5;
  }
  text(' ');
  if (t.masterbeauty >= 90) {
    s.chance += 15;
  }
  text(' ');
  if (t.masterbeauty >= 100) {
    s.chance += 15;
  }
  text(' ');
  if (t.masterbeauty >= 120) {
    s.chance += 25;
  }
  text(' ');
  if (t.npc.traitsu >= 75) {
    text(' ');
    if (t.masterbeauty <= 30) {
      s.chance -= 40;
    }
    text(' ');
    if (t.masterbeauty <= 50) {
      s.chance -= 10;
    }
    text(' ');
    if (t.masterbeauty >= 80) {
      s.chance += 20;
    }
    text(' ');
    if (t.masterbeauty >= 100) {
      s.chance += 40;
    }
    text(' ');
    if (s.mctraitugly >= 100) {
      s.chance -= 20;
    }
    text(' ');
  }
  text(' ');
  t.te4 = s.chance;
  text(' ');
  if (s.masterlove <= 0) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterlove <= 9) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterlove <= 24) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove <= 39) {
    s.chance -= 5;
  }
  text(' ');
  if (s.masterlove >= 50) {
    s.chance += 5;
  }
  text(' ');
  if (s.masterlove >= 75) {
    s.chance += 15;
  }
  text(' ');
  if (s.masterlove >= 90) {
    s.chance += 15;
  }
  text(' ');
  if (s.masterlove >= 110) {
    s.chance += 30;
  }
  text(' ');
  if (s.masterstrength >= 75) {
    s.chance += 5;
  }
  text(' ');
  if (s.credit >= 5000) {
    s.chance += 5;
  }
  text(' ');
  if (s.girlid === 7 && s.newsroom >= 1) {
    s.chance += 25;
  }
  text(' ');
  if (s.teeny >= 1 && s.age <= 19) {
    s.chance += 30;
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 44) {
    text(' ');
    if (s.masterfilth <= 4) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterfilth <= 24) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage >= 46 && s.age <= 19) {
      s.chance -= 6;
    }
    text(' ');
  }
  text(' ');
  if (s.willpower >= 80) {
    s.chance -= 6;
  }
  text(' ');
  if (s.willpower >= 60 && s.masterlove <= 59) {
    s.chance -= 8;
  }
  text(' ');
  if (s.happiness <= 0) {
    s.chance -= 20;
  }
  text(' ');
  if (s.happiness >= 1 && s.happiness <= 14) {
    s.chance -= 15;
  }
  text(' ');
  if (s.happiness >= 15 && s.happiness <= 29) {
    s.chance -= 5;
  }
  text(' ');
  if (s.happiness > 59) {
    s.chance += 5;
  }
  text(' ');
  if (s.happiness > 69) {
    s.chance += 5;
  }
  text(' ');
  if (s.happiness > 89) {
    s.chance += 10;
  }
  text(' ');
  if (s.arousal >= 1) {
    s.chance += 15;
  }
  text(' ');
  if (s.arousal >= 2) {
    s.chance += 20;
  }
  text(' ');
  if (s.arousal >= 3) {
    s.chance += 7;
  }
  text(' ');
  if (s.arousal >= 4) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 8) {
    s.chance += 25;
  }
  text(' ');
  if (s.scarefactor >= 1) {
    s.chance -= 20;
  }
  text(' ');
  if (s.scarefactor >= 2) {
    s.chance -= 5;
  }
  text(' ');
  if (s.scarefactor >= 3) {
    s.chance -= 15;
  }
  text(' ');
  if (s.scarefactor >= 5) {
    s.chance -= 25;
  }
  text(' ');
  if (s.scarefactor >= 10 && s.willpower >= 60) {
    s.chance -= 15;
  }
  text(' ');
  if (s.stress >= 1) {
    s.chance -= 3;
  }
  text(' ');
  if (s.stress >= 2) {
    s.chance -= 8;
  }
  text(' ');
  if (s.stress >= 4) {
    s.chance -= 5;
  }
  text(' ');
  if (s.stress >= 6) {
    s.chance -= 5;
  }
  text('  ');
  if (s.plimp[3] === 2) {
    text(' ');
    if (t.npc.traittrad >= 75) {
      s.chance -= 40;
    }
    text(' ');
    if (t.npc.traittech <= 49) {
      s.chance -= 20;
    }
    text(' ');
  }
  text('  ');
  if (s.mcsynth >= 20 && t.npc.traittech <= 50) {
    text(' ');
    s.chance -= Math.floor(s.mcsynth / 2);
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 10 && t.npc.program >= 1) {
    text(' ');
    s.chance += 30;
    text(' ');
  }
  text(' ');
  if (s.skillroll === 100) {
    s.chance -= 100;
    s.arousal -= 4;
  }
  text(' ');
  if (s.traitfrigid >= 50 && s.masterlove <= 59) {
    s.chance -= 20;
  }
  text(' ');
  if (s.traitperv >= 51) {
    s.chance += 20;
  }
  text(' ');
  if (s.traitdaddy >= 5 && s.masterage >= 40) {
    s.chance += 20;
  }
  text(' ');
  if (s.traitdaddy >= 5 && s.masterage >= 60) {
    s.chance += 10;
  }
  text(' ');
  if (s.traitdaddy >= 5 && s.masterage <= 24) {
    s.chance -= 20;
  }
  text(' ');
  if (s.traitnymfo >= 50) {
    s.chance += 30;
  }
  text(' ');
  if (s.girlid === 11 && s.quest_aria <= 3) {
    s.chance -= 50;
  }
  text(' ');
  if (s.mcrel.faith === 2) {
    text(' ');
    if (s.traitrel === 5 || s.traitrel === 6) {
      s.chance -= 20;
    }
    text(' ');
  }
  text(' ');
  if (s.mcrel.faith === 4) {
    text(' ');
    if (s.traitrel === 5) {
      s.chance -= 20;
    }
    text(' ');
  }
  text(' ');
  if (s.mcrel.faith === 5 || s.mcrel.faith === 6 || s.mcrel.faith === 8) {
    text(' ');
    if (s.traitrel === 2 || s.traitrel === 3) {
      s.chance -= 15;
    }
    text(' ');
  }
  text('  ');
  if (
    t.npc.traitrel === 12 &&
    (s.masterstrength <= 39 || s.masterdex <= 39 || s.masterstamina <= 39 || s.masterbeauty <= 39)
  ) {
    s.chance -= 20;
  }
  text(' ');
  if (
    t.npc.traitrel === 12 &&
    s.masterstrength >= 80 &&
    s.masterdex >= 80 &&
    s.masterstamina >= 80 &&
    s.masterbeauty >= 80
  ) {
    s.chance += 20;
  }
  text(' ');
  if (s.mcrel.faith === 8) {
    text(' ');
    if (s.traitrel === 0 || s.traitrel === 1 || s.traitrel === 6) {
      text(' ');
      s.chance -= 20;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mcrel.faith === 4 && s.traitrel === 4) {
    text(' ');
    if (s.mcrel.devotion >= 25) {
      s.chance += 5;
    }
    text(' ');
    if (s.mcrel.devotion >= 50) {
      s.chance += 5;
    }
    text(' ');
    if (s.mcrel.devotion >= 100) {
      s.chance += 15;
    }
    text(' ');
  }
  text(' ');
  if (s.mcrel.faith === 5 && s.traitrel === 5) {
    text(' ');
    if (s.mcrel.devotion >= 25) {
      s.chance += 5;
    }
    text(' ');
    if (s.mcrel.devotion >= 50) {
      s.chance += 5;
    }
    text(' ');
    if (s.mcrel.devotion >= 100) {
      s.chance += 15;
    }
    text(' ');
  }
  text(' ');
  if (s.mcrel.faith === 6 && s.traitrel === 6) {
    text(' ');
    if (s.mcrel.devotion >= 25) {
      s.chance += 5;
    }
    text(' ');
    if (s.mcrel.devotion >= 50) {
      s.chance += 5;
    }
    text(' ');
    if (s.mcrel.devotion >= 100) {
      s.chance += 15;
    }
    text(' ');
  }
  text(' ');
  if (s.mcrel.faith === 8 && s.traitrel === 8) {
    text(' ');
    if (s.mcrel.devotion >= 25) {
      s.chance += 15;
    }
    text(' ');
    if (s.mcrel.devotion >= 50) {
      s.chance += 20;
    }
    text(' ');
    if (s.mcrel.devotion >= 100 && s.willpower <= 19) {
      s.chance += 25;
    }
    text(' ');
  }
  text(' ');
  if (s.faction.ikaanos.corruption <= 9 && s.masterlove <= 74) {
    s.chance -= 25;
  }
  text(' ');
  if (s.faction.ikaanos.corruption <= 24 && s.masterlove <= 74) {
    s.chance -= 5;
  }
  text(' ');
  if (s.faction.ikaanos.corruption >= 75) {
    s.chance += 10;
  }
  text(' ');
  if (s.faction.ikaanos.corruption >= 90) {
    s.chance += 50;
  }
  text('  ');
  if (t.npc.traitrela >= 1) {
    s.chance -= 100;
  }
  text(' ');
  if (t.npc.lesbian >= 50) {
    s.chance -= 30;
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
