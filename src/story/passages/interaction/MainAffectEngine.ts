// Migrated from Twine passage "MainAffectEngine".
import { include, random, s, setup, t, text } from '../../api';

export const meta = { name: 'MainAffectEngine', tags: [] };

export default function p_MainAffectEngine() {
  s.skillroll = random(1, 100);
  text(' ');
  include('DiceRolls');
  text('  ');
  s.chance = s.mastercharm;
  text(' ');
  s.chance -= s.skillroll;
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
  if (s.manipulate >= 50) {
    s.chance += 5;
  }
  text(' ');
  if (s.manipulate >= 65) {
    s.chance += 10;
  }
  text(' ');
  if (s.manipulate >= 80) {
    s.chance += 10;
  }
  text(' ');
  if (s.scarefactor >= 1) {
    s.chance -= 15;
  }
  text(' ');
  if (s.scarefactor >= 2) {
    s.chance -= 15;
  }
  text(' ');
  if (s.scarefactor >= 3) {
    s.chance -= 15;
  }
  text(' ');
  if (s.scarefactor >= 6) {
    s.chance -= 15;
  }
  text(' ');
  if (s.scarefactor >= 10) {
    s.chance -= 10;
  }
  text(' ');
  if (s.scarefactor >= 10 && s.willpower >= 60) {
    s.chance -= 15;
  }
  text(' ');
  if (s.afraid >= 5 && s.willpower >= 20) {
    s.chance -= 15;
  }
  text(' ');
  if (s.afraid >= 50 && s.willpower >= 20) {
    s.chance -= 25;
  }
  text(' ');
  if (s.afraid >= 50 && s.willpower <= 9) {
    s.chance += 25;
  }
  text(' ');
  t.traitatroll = random(1, 100);
  text(' ');
  if (s.mctraitat >= 75 && t.traitatroll <= 20) {
    s.chance += 60;
    t.atcrit = true;
  }
  text(' ');
  if (s.masterlove <= 9) {
    s.chance -= 20;
  }
  text(' ');
  if (s.masterlove <= 19) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove <= 29) {
    s.chance -= 5;
  }
  text(' ');
  if (s.masterlove <= 39) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterlove <= 49) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterlove >= 50) {
    s.chance += 5;
  }
  text(' ');
  if (s.masterlove >= 60) {
    s.chance += 10;
  }
  text(' ');
  if (s.masterlove >= 70) {
    s.chance += 10;
  }
  text(' ');
  if (s.masterlove >= 75) {
    s.chance += 25;
  }
  text(' ');
  if (s.masterlove >= 90) {
    s.chance += 15;
  }
  text(' ');
  if (s.masterlove >= 110) {
    s.chance += 30;
  }
  text('  ');
  if (t.npc !== undefined) {
    text(' ');
    if (t.npc.status === 5 && t.npc.masterlove <= 74 && t.npc.respect <= 49) {
      text(' ');
      s.chance -= 30;
      text(' ');
    }
    text('  ');
    if (t.npc.traitrela >= 1) {
      s.chance -= 100;
    }
    text('  ');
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
    text('  ');
    if (t.npc.hate >= 5) {
      s.chance -= 10;
    }
    text(' ');
    if (t.npc.hate >= 15) {
      s.chance -= 10;
    }
    text(' ');
    if (t.npc.hate >= 50) {
      s.chance -= 10;
    }
    text('  ');
    if (t.npc.girlid === 10 && t.npc.program >= 1) {
      text(' ');
      s.chance += 30;
      text(' ');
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
    text(' ');
  }
  text('  ');
  if (s.masterstrength >= 80) {
    s.chance += 10;
  }
  text(' ');
  if (s.masterlove >= 25 && s.scarefactor <= 0 && s.willpower <= 39 && s.happiness >= 10) {
    s.chance += 15;
  }
  text(' ');
  if (s.willpower >= 60 && s.masterlove <= 49) {
    s.chance -= 15;
  }
  text(' ');
  if (s.teeny >= 1 && s.age <= 19) {
    s.chance += 30;
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 60 && s.pain >= 1) {
    s.chance += 15;
  }
  text(' ');
  if (s.happiness <= 29) {
    s.chance -= 10;
  }
  text(' ');
  if (s.happiness >= 80) {
    s.chance += 10;
  }
  text(' ');
  if (s.happiness >= 100) {
    s.chance += 10;
  }
  text(' ');
  if (s.kind >= 50) {
    s.chance += 5;
  }
  text(' ');
  if (s.stress >= 8) {
    s.chance -= 20;
  }
  text(' ');
  if (s.masterage <= 24) {
    s.chance += 5;
  }
  text(' ');
  if (s.masterage >= 46 && s.age <= 19) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterage >= 46) {
    s.chance -= 5;
  }
  text(' ');
  if (s.masterfilth <= 19) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterfilth <= 9) {
    s.chance -= 15;
  }
  text(' ');
  if (s.ownstatue === true && s.wopos === 1) {
    s.chance += 10;
  }
  text(' ');
  if (s.incense >= 1 && s.wopos === 1) {
    s.chance += 2;
  }
  text(' ');
  if (s.aca_daria >= 7 && s.masterint >= 70 && s.masterint >= s.av_int + 15) {
    s.chance += 30;
  }
  text(' ');
  if (t.npc !== undefined) {
    text(' ');
    if (t.npc.status !== 5 && t.npc.ostatus !== 5) {
      text(' ');
      s.chance += s.respect;
      text(' ');
    } else {
      text(' ');
      if (s.respect >= 30) {
        s.chance += 10;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  s.chance += s.afraid;
  text(' ');
  if (s.afraid >= 20) {
    s.chance += 10;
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
  if (s.respect >= 8) {
    s.chance += 6;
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
  if (s.traitdaddy >= 51 && s.masterage >= 40) {
    s.chance += 20;
  }
  text(' ');
  if (s.traitdaddy >= 51 && s.masterage >= 60) {
    s.chance += 10;
  }
  text(' ');
  if (s.traitdaddy >= 51 && s.masterage <= 24) {
    s.chance -= 20;
  }
  text(' ');
  if (s.traitdom >= 75 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
    s.chance -= 20;
  }
  text(' ');
  if (s.girlid === 11 && s.quest_aria <= 3) {
    s.chance -= 50;
  }
  text(' ');
  if (s.girlid === 210) {
    s.chance += 55;
  }
  text(' ');
  if (s.girlid === 7 && s.newsroom >= 1) {
    s.chance += 25;
  }
  text('  ');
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
  text('   ');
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
  if (t.npc !== undefined && t.npc.raanaEvilBitch === true) {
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
