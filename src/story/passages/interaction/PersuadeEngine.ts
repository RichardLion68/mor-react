// Migrated from Twine passage "PersuadeEngine".
import { include, random, s, setup, t, text } from '../../api';

export const meta = { name: 'PersuadeEngine', tags: [] };

export default function p_PersuadeEngine() {
  include('DiceRolls');
  text(' ');
  if (s.normsuggest === false) {
    text(' ');
    include('MainThreatEngine');
    text(' ');
  } else {
    text(' ');
    include('MainAffectEngine');
    text(' ');
  }
  text(' ');
  s.chance -= s.skillroll;
  text(' ');
  s.chance += s.suggest_factor;
  text('  ');
  if (s.normsuggest === false) {
    s.chance += setup.raanaNinaMCSlaveRollBonusV1642(t.npc, 'submission');
  }
  text(' ');
  if (s.girlid === 15 && s.daysa <= 10) {
    s.chance += 30;
  }
  text(' ');
  if (s.girlid === 16 && s.happiness >= 10 && s.scarefactor <= 3 && s.masterlove >= 20) {
    s.chance += 50;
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
  if (s.afraid >= 5) {
    s.chance += 5;
  }
  text(' ');
  if (s.afraid >= 10) {
    s.chance += 15;
  }
  text(' ');
  if (s.afraid >= 30) {
    s.chance += 25;
  }
  text(' ');
  if (s.hastasted >= 1 && s.likeoral >= 5 && s.hunger <= 9 && s.load >= 3) {
    s.chance += 15;
  }
  text(' ');
  if (s.passionsex === true) {
    s.chance += 25;
  }
  text(' ');
  if (s.like === false && s.willpower >= 15) {
    s.chance -= 20;
  }
  text(' ');
  if (s.like === true) {
    s.chance += 35;
  }
  text(' ');
  if (s.skillroll <= 5) {
    s.chance += 50;
  }
  text(' ');
  if (s.gotooral === true && s.hunger <= 9) {
    s.chance += 25;
  }
  text(' ');
  if (s.gotooral === true && s.hunger <= 0) {
    s.chance += 10;
  }
  text(' ');
  if (s.normsuggest === true) {
    text(' ');
    if (s.willpower >= 19) {
      s.chance -= 5;
    }
    text(' ');
    if (s.willpower >= 39) {
      s.chance -= 5;
    }
    text(' ');
    if (s.willpower >= 69) {
      s.chance -= 5;
    }
    text(' ');
    if (s.willpower >= 80) {
      s.chance -= 5;
    }
    text(' ');
  }
  text(' ');
  if (s.action8a === true && s.action8b === true) {
    s.chance += 10;
  }
  text(' ');
  if (s.masterstrength >= 60) {
    s.chance += 5;
  }
  text(' ');
  if (s.masterstrength >= 75) {
    s.chance += 5;
  }
  text(' ');
  if (s.credit >= 500) {
    s.chance += 5;
  }
  text(' ');
  if (s.credit >= 2590) {
    s.chance += 5;
  }
  text(' ');
  if (s.like_factor <= 15) {
    s.chance -= 5;
  }
  text(' ');
  if (s.like_factor > 49) {
    s.chance += 5;
  }
  text(' ');
  if (s.like_factor > 74) {
    s.chance += 15;
  }
  text(' ');
  if (s.like_factor > 89) {
    s.chance += 15;
  }
  text(' ');
  if (s.like_factor > 99) {
    s.chance += 18;
  }
  text(' ');
  if (s.nooralday) {
    s.chance -= 5;
  }
  text(' ');
  if (s.noanalday) {
    s.chance -= 5;
  }
  text(' ');
  if (s.nopussyday) {
    s.chance -= 4;
  }
  text(' ');
  if (s.gotooral && s.promisedoral) {
    s.chance += 100;
  }
  text(' ');
  if (s.willpower >= 10) {
    text(' ');
    if (s.arousal <= -4) {
      s.chance -= 10;
    }
    text(' ');
  }
  text(' ');
  if (s.arousal >= 1) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 2) {
    s.chance += 8;
  }
  text(' ');
  if (s.arousal >= 5) {
    s.chance += 8;
  }
  text(' ');
  if (s.arousal >= 10) {
    s.chance += 8;
  }
  text(' ');
  if (s.arousal >= 13) {
    s.chance += 8;
  }
  text(' ');
  if (s.arousal >= 20) {
    s.chance += 20;
  }
  text(' ');
  if (s.health <= 4) {
    s.chance -= 10;
  }
  text(' ');
  if (s.health <= 9) {
    s.chance -= 10;
  }
  text(' ');
  if (s.health <= 14) {
    s.chance -= 10;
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
  text(' ');
  if (s.traitnymfo >= 50 && s.masterlove >= 25) {
    s.chance += 45;
  }
  text(' ');
  if (s.traitnymfo >= 50 && s.arousal >= 6 && s.masterlove >= 25) {
    s.chance += 85;
  }
  text(' ');
  if (s.traitperv >= 51 && s.masterlove >= 10) {
    s.chance += 25;
  }
  text(' ');
  if (s.traitfrigid >= 50 && s.masterlove <= 59) {
    s.chance -= 20;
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
  if (t.npc.traitsu >= 75) {
    text(' ');
    if (s.masterbeauty <= 39) {
      s.chance -= 20;
    }
    text(' ');
    if (s.mctraitugly >= 100) {
      s.chance -= 20;
    }
    text(' ');
  }
  text(' ');
  if (t.npc.seximp === 2) {
    s.chance += 30;
  }
  text(' ');
  if (s.girlid === 11 && s.quest_aria <= 3) {
    s.chance -= 50;
  }
  text(' ');
  if (s.masterlove >= 90 && s.mastercharm >= 50) {
    s.chance += 25;
  }
  text(' ');
  if (s.drunk >= 6 && (t.npc.traitpure >= 75 || setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 14)) {
    text(' ');
    s.chance -= 15;
    text(' ');
  }
  text(' ');
  if (t.npc.traitanal >= 51) {
    text(' ');
    if (s.gotoanal === true) {
      text(' ');
      s.chance += 30;
      text(' ');
    } else {
      text(' ');
      s.chance -= 30;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.traitaddict === 66 && t.npc.traitaddictstr >= 1 && s.gotooral === true) {
    text(' ');
    s.chance += 60;
    text(' ');
    if (t.npc.traitaddictgood <= 0) {
      s.chance += t.npc.traitaddictstr;
    }
    text(' ');
    t.cumaddict = true;
    text(' ');
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 10) {
    s.chance += 10;
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 50) {
    s.chance += 70;
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 75) {
    s.chance += 100;
  }
  text(' ');
  if (s.specialsex === true) {
    s.chance += 50;
  }
  text(' ');
  if (s.specialpussysex === true && s.gotopussy === true) {
    s.chance += 100;
  }
  text(' ');
  delete s.specialpussysex;
  text(' ');
  if (s.sexscene === 1) {
    text(' ');
    if (s.bedroom === 3) {
      s.chance += 5;
    }
    text(' ');
    if (s.bedroom === 4) {
      s.chance += 10;
    }
    text(' ');
  }
  text(' ');
  if (s.sexscene === 2) {
    text(' ');
    if (s.liveroom === 3) {
      s.chance += 5;
    }
    text(' ');
    if (s.liveroom === 4) {
      s.chance += 10;
    }
    text(' ');
  }
  text(' ');
  if (s.girlid === 11 && s.ariasex >= 1) {
    s.chance += 60;
  }
  text(' ');
  if (
    s.girlid === 13 &&
    setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 9 &&
    s.happiness >= 10 &&
    s.scarefactor <= 2 &&
    s.gotoanal !== true
  ) {
    if (s.sadisuggest !== true) {
      s.chance = random(55, 89);
    } else {
      s.chance += 100;
    }
    t.specialok = true;
  }
  text(' ');
  if (s.traitoralfix >= 1 && s.gotooral === true && s.masterlove >= 20) {
    s.chance += 20;
  }
  text(' ');
  if (s.skillroll === 100) {
    s.fumble = true;
  }
  text(' ');
  if (s.chance >= 1) {
    delete s.promisedoral;
    s.specialsex = false;
  }
}
