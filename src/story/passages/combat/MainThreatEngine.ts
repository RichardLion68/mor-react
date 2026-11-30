// Migrated from Twine passage "MainThreatEngine".
import { include, random, s, setup, t, text } from '../../api';

export const meta = { name: 'MainThreatEngine', tags: [] };

export default function p_MainThreatEngine() {
  s.skillroll = random(1, 100);
  text(' ');
  include('DiceRolls');
  text(' ');
  s.chance = s.manipulate;
  text(' ');
  s.chance -= s.skillroll;
  text(' ');
  if (s.willpower <= 0) {
    s.chance += 35;
  }
  text(' ');
  if (s.willpower <= 4) {
    s.chance += 15;
  }
  text(' ');
  if (s.willpower <= 9) {
    s.chance += 25;
  }
  text(' ');
  if (s.willpower >= 10) {
    s.chance -= 5;
  }
  text(' ');
  if (s.willpower >= 15) {
    s.chance -= 5;
  }
  text(' ');
  if (s.willpower >= 20) {
    s.chance -= 15;
  }
  text(' ');
  if (s.willpower >= 35) {
    s.chance -= 10;
  }
  text(' ');
  if (s.willpower >= 45) {
    s.chance -= 10;
  }
  text(' ');
  if (s.willpower >= 85) {
    s.chance -= 10;
  }
  text(' ');
  if (s.willpower >= 100) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove <= 9) {
    s.chance -= 20;
  }
  text(' ');
  if (s.masterlove <= 19) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterlove >= 25 && s.scarefactor <= 0 && s.willpower <= 39 && s.happiness >= 10) {
    s.chance += 15;
  }
  text(' ');
  if (s.willpower >= 30 && s.respect <= 3) {
    text(' ');
    if (s.masterlove <= 19) {
      s.chance -= 10;
    }
    text(' ');
  }
  text(' ');
  if (s.masterlove >= 60) {
    s.chance += 10;
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30) {
    s.chance += 25;
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
    s.chance += 65;
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 50) {
    s.chance += 65;
  }
  text(' ');
  if (s.kind >= 40) {
    s.chance += 10;
  }
  text(' ');
  if (s.kind >= 50) {
    s.chance += 10;
  }
  text(' ');
  if (s.ownstatue2 === true && s.wopos === 1) {
    s.chance += 2;
  }
  text(' ');
  if (s.ownstatue === true && s.wopos === 1) {
    s.chance += 10;
  }
  text(' ');
  if (s.incense >= 1 && s.wopos === 1) {
    s.chance += 1;
  }
  text(' ');
  s.chance += s.afraid;
  text(' ');
  if (s.afraid >= 10) {
    s.chance += 20;
  }
  text(' ');
  if (s.afraid >= 10 && s.willpower <= 19) {
    s.chance += 40;
  }
  text(' ');
  if (s.afraid >= 20) {
    s.chance += 20;
  }
  text(' ');
  if (s.afraid >= 30) {
    s.chance += 50;
  }
  text(' ');
  if (s.traitfem >= 90 && s.willpower >= 40) {
    s.chance -= 20;
  }
  text(' ');
  if (s.arenascore >= 15 && s.willpower <= 59) {
    s.chance += 10;
  }
  text(' ');
  if (s.arenascore >= 60) {
    s.chance += 10;
  }
  text(' ');
  if (s.aca_daria >= 7 && s.masterint >= 70 && s.masterint >= s.av_int + 15) {
    s.chance += 30;
  }
  text(' ');
  s.chance += s.respect;
  text(' ');
  if (s.respect >= 8) {
    s.chance += 15;
  }
  text(' ');
  if (t.npc.girlid === 214 && s.valperv === true) {
    text(' ');
    s.chance += 50;
    text(' ');
  }
  text('  ');
  if (t.npc !== undefined) {
    text(' ');
    if (
      t.npc.status === 5 &&
      t.npc.masterlove <= 74 &&
      t.npc.respect <= 49 &&
      t.npc.willpower >= 5 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 79
    ) {
      text(' ');
      s.chance -= 40;
      text(' ');
    }
    text(' ');
    if (t.npc.traitbrat >= 51) {
      s.chance -= 15;
    }
    text('  ');
    if (
      setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 24 &&
      (t.npc.masterlove <= 59 || t.npc.afraid >= 6)
    ) {
      text('  ');
      if (t.npc.daysabond >= 1) {
        s.chance += 20;
      }
      text(' ');
      if (t.npc.daysabond >= 3) {
        s.chance += 20;
      }
      text(' ');
      if (t.npc.daysabond >= 5) {
        s.chance += 20;
      }
      text(' ');
      if (t.npc.daysabond >= 8) {
        s.chance += 20;
      }
      text(' ');
    }
    text('  ');
    if (s.plimp[3] === 2) {
      text(' ');
      s.chance += 10;
      text(' ');
      if (t.npc.afraid >= 6) {
        s.chance += 20;
      }
      text(' ');
    }
    text('  ');
    if (s.mcsynth >= 40) {
      text(' ');
      s.chance += 10;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.masterstrength >= 75) {
    s.chance += 10;
  }
  text(' ');
  if (s.masterwill >= 60) {
    s.chance += 10;
  }
  text(' ');
  if (s.masterwill >= 80) {
    s.chance += 10;
  }
  text(' ');
  if (s.goodstart === true) {
    s.chance += 2;
  }
  text(' ');
  if (s.credit >= 10000) {
    s.chance += 10;
  }
  text(' ');
  if (t.inper === true) {
    text(' ');
    if (s.girlid === 214 && setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 39) {
      text(' ');
      if (s.npc.av1.state >= 1) {
        text(' ');
        if (
          s.npc.av1.bondage >= 1 ||
          s.npc.av1.pussywear >= 50 ||
          s.npc.av1.analwear >= 50 ||
          s.npc.av1.oralwear >= 50
        ) {
          text(' ');
          t.valchance = true;
          text(' ');
          s.chance += 200;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.npc.av42.state >= 1) {
        text(' ');
        if (
          s.npc.av42.bondage >= 1 ||
          s.npc.av42.pussywear >= 50 ||
          s.npc.av42.analwear >= 50 ||
          s.npc.av42.oralwear >= 50
        ) {
          text(' ');
          s.chance += 200;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.traitvestal && s.virgin === true && s.gotopussy !== true) {
      text(' ');
      s.chance += 75;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mcrel.faith === 8 && s.traitrel === 8 && s.willpower <= 39) {
    text(' ');
    if (s.mcrel.devotion >= 25) {
      s.chance += 25;
    }
    text(' ');
    if (s.mcrel.devotion >= 50) {
      s.chance += 50;
    }
    text(' ');
    if (s.mcrel.devotion >= 100 && s.willpower <= 19) {
      s.chance += 100;
    }
    text(' ');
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
