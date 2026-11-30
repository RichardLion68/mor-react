// Migrated from Twine passage "BondRules2" (tags: nobr).
import { either, random, s, setup, t, text } from '../../api';

export const meta = { name: 'BondRules2', tags: ['nobr'] };

export default function p_BondRules2() {
  t.bondroll = random(1, 6);
  t.bondroll2 = random(1, 100);
  if (t.npc.traitvanilla >= 25 && t.npc.likesadist <= 39) {
    t.npc.happiness -= 2;
  }
  if (t.bondroll === 1 && t.npc.likesadist <= 59 && t.npc.traitjaded <= 49) {
    s.willpower -= 1;
  }
  if (t.bondroll <= 3 && t.npc.likesadist <= 59) {
    t.npc.willpower -= 1;
  }
  if (t.bondroll <= 2 && s.bondpaint >= 1) {
    t.npc.willpower -= 1;
  }
  if (t.npc.age <= 19 || t.npc.traitpure >= 75) {
    t.purefall = true;
  }
  if (t.purefall === true && t.npc.happiness >= 10 && t.bondroll <= 3 && t.npc.likesadist <= 29) {
    t.npc.happiness -= 2;
    t.npc.masterlove -= 1;
  }
  if (t.purefall === true) {
    text(' ');
    if (t.npc.willpower >= 10) {
      t.npc.willpower -= 1;
    }
    text(' ');
  }
  t.npc.humiliation += 3;
  if (t.npc.oralgag === true || t.npc.gagged === true) {
    text(' ');
    t.npc.oralwear += 2;
    text(' ');
    t.npc.humiliation += 1;
    text(' ');
  }
  if (t.npc.bondage === 1) {
    text(' ');
    t.npc.daysabond += 1;
    text(' ');
    t.npc.health -= 2;
    text(' ');
    t.npc.tempstamina -= 2;
    text(' ');
    if (t.npc.daysabond >= 3) {
      t.npc.health -= 2;
    }
    text(' ');
    if (t.npc.daysabond >= 10) {
      t.npc.health -= 2;
    }
    text(' ');
    if (t.npc.daysabond >= 15) {
      t.npc.health -= 2;
    }
    text(' ');
    if (t.npc.daysabond >= 25 && s.lossroll <= 2) {
      t.npc.health -= 2;
    }
    text(' ');
    if (t.npc.likesadist <= 9) {
      text(' ');
      t.npc.humiliation += 2;
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist <= 19) {
      text(' ');
      t.npc.masterlove -= 1;
      text(' ');
      t.npc.happiness -= 2;
      text(' ');
      t.npc.scarefactor += 1;
      text(' ');
      t.npc.arousal -= 4;
      text(' ');
      t.npc.humiliation += 2;
      text(' ');
      if (t.npc.afraid <= 18) {
        t.npc.afraid += 2;
      }
      text(' ');
      if (t.npc.defcount >= 1) {
        t.npc.defcount -= 1;
      }
      text(' ');
      if (t.npc.analhook === true && t.npc.willpower >= 10 && t.bondroll2 <= 16) {
        t.npc.willpower -= 1;
      }
      text(' ');
      if (t.npc.daysabond >= 25 && s.lossroll <= 2 && t.bondroll2 >= 17 && t.npc.willpower >= 5) {
        t.npc.willpower -= 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist <= 39) {
      text(' ');
      t.npc.masterlove -= 1;
      text(' ');
      t.npc.happiness -= 1;
      text(' ');
      t.npc.arousal -= 1;
      text(' ');
      t.npc.humiliation += 1;
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist <= 44) {
      text(' ');
      if (t.npc.arousal <= -3) {
        text(' ');
        if (s.hardfester <= 49) {
          s.hardfester += 1;
        }
        text(' ');
        t.npc.masterlove -= 2;
        text(' ');
        t.npc.scarefactor += 2;
        text(' ');
      }
      text(' ');
      if (t.npc.arousal <= -15) {
        text(' ');
        if (s.hardfester <= 79) {
          s.hardfester += 1;
        }
        text(' ');
        t.npc.masterlove -= 2;
        text(' ');
        t.npc.scarefactor += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist >= 50 && t.bondroll >= 5) {
      text(' ');
      t.npc.masterlove += 1;
      text(' ');
      t.npc.happiness += 1;
      text(' ');
      t.npc.arousal += 2;
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist >= 60 && t.bondroll >= 3) {
      text(' ');
      t.npc.masterlove += 1;
      text(' ');
      t.npc.happiness += 1;
      text(' ');
    }
    text(' ');
    if (t.npc.analhook === true) {
      text(' ');
      t.npc.analwear += 4;
      text(' ');
      if (t.npc.defcount >= 1 && t.npc.likesadist <= 19) {
        t.npc.defcount -= 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.clamped === true) {
      text(' ');
      t.npc.nipplewear += 9;
      text(' ');
    }
    text('   ');
    if (t.npc.elstimmed === 1) {
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'likesadist',
          t.npc.likesadist <= 79 && t.bondroll2 <= 30,
          true,
          t.npc.likesadist,
          80,
        )
      ) {
        t.npc.likesadist += 1;
      }
      text(' ');
      if (t.npc.traitjaded >= 1 && t.bondroll2 <= 30) {
        text(' ');
        t.npc.traitjaded -= 1;
        text(' ');
      }
      text(' ');
      t.npc.arousal += 2;
      text(' ');
      t.npc.happiness += 4;
      text(' ');
    }
    text('  ');
    if (t.npc.elstimmed === 2) {
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(t.npc, 'taint', t.bondroll2 <= 10 && t.npc.taint <= 14, true, t.npc.taint, 15)
      ) {
        t.npc.taint += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'likesadist',
          t.npc.likesadist <= 79 && t.bondroll2 <= 50,
          true,
          t.npc.likesadist,
          80,
        )
      ) {
        t.npc.likesadist += 1;
      }
      text(' ');
      if (t.npc.hate >= 6) {
        t.npc.hate -= 1;
      }
      text(' ');
      t.npc.arousal += 3;
      text(' ');
      t.npc.happiness += 5;
      text(' ');
    }
    text('  ');
    if (t.npc.elstimmed === 3) {
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(t.npc, 'taint', t.bondroll2 <= 15 && t.npc.taint <= 19, true, t.npc.taint, 20)
      ) {
        t.npc.taint += 1;
      }
      text(' ');
      if (t.bondroll2 <= 25 && t.npc.int >= 39) {
        t.npc.int -= 1;
      }
      text(' ');
      if (t.bondroll2 <= 30 && t.npc.willpower >= 0) {
        t.npc.willpower -= 1;
      }
      text(' ');
      if (t.npc.likesadist <= 99 && t.bondroll2 <= 50) {
        t.npc.likesadist += random(1, 2);
      }
      text(' ');
      if (t.bondroll2 <= 50) {
        text(' ');
        if (t.npc.traitemo >= 2) {
          t.npc.traitemo -= 1;
        }
        text(' ');
        if (t.npc.hate >= 2) {
          t.npc.hate -= 1;
        }
        text(' ');
      }
      text(' ');
      if (t.npc.traitjaded >= 1 && t.npc.scarefactor <= 3) {
        text(' ');
        t.npc.traitjaded -= 1;
        text(' ');
      }
      text(' ');
      if (t.npc.scarefactor >= 1 && t.bondroll2 <= 40) {
        text(' ');
        t.npc.scarefactor -= 1;
        text(' ');
      }
      text(' ');
      t.npc.arousal += 3;
      text(' ');
      t.npc.happiness += 7;
      text(' ');
    }
    text('  ');
    if (t.npc.elstimmed === 4) {
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(t.npc, 'taint', t.bondroll2 <= 25 && t.npc.taint <= 39, true, t.npc.taint, 40)
      ) {
        t.npc.taint += 1;
      }
      text(' ');
      if (t.bondroll2 <= 45 && t.npc.int >= 39) {
        t.npc.int -= 1;
      }
      text(' ');
      if (t.bondroll2 <= 60 && t.npc.willpower >= 0) {
        t.npc.willpower -= 1;
      }
      text(' ');
      if (t.npc.likesadist <= 99) {
        t.npc.likesadist += random(1, 3);
      }
      text(' ');
      if (t.npc.scarefactor >= 1) {
        t.npc.scarefactor -= 1;
      }
      text(' ');
      if (t.npc.scarefactor >= 2) {
        t.npc.scarefactor -= 2;
      }
      text(' ');
      if (t.npc.traitemo >= 1) {
        t.npc.traitemo -= either(1, 2);
      }
      text(' ');
      if (t.npc.hate >= 2) {
        t.npc.hate -= 1;
      }
      text(' ');
      if (t.npc.hate >= 6) {
        t.npc.hate -= 2;
      }
      text(' ');
      t.npc.arousal += 5;
      text(' ');
      t.npc.happiness += 7;
      text(' ');
    }
    text(' ');
    if (t.npc.elstimmed >= 4) {
      text(' ');
      if (s.quest_safranek >= 2 && s.quest_safranek <= 19) {
        s.quest_safranek += 1;
      }
      text(' ');
    }
    text('  ');
  }
  if (t.npc.bondage === 3) {
    text(' ');
    t.npc.daysabond += 1;
    text(' ');
    t.npc.analwear += 8;
    text(' ');
    t.npc.pussywear += 8;
    text(' ');
    t.npc.humiliation += 3;
    text(' ');
    t.npc.health -= 2;
    text(' ');
    t.npc.tempstamina -= 6;
    text(' ');
    if (t.npc.likesadist <= 19) {
      text(' ');
      t.npc.masterlove -= 6;
      text(' ');
      t.npc.happiness -= 8;
      text(' ');
      t.npc.scarefactor += 2;
      text(' ');
      t.npc.arousal -= 4;
      text(' ');
      if (t.npc.defcount >= 1) {
        s.defcount -= 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist <= 39) {
      text(' ');
      t.npc.masterlove -= 4;
      text(' ');
      t.npc.happiness -= 5;
      text(' ');
      t.npc.arousal -= 2;
      text(' ');
      if (t.npc.defcount >= 1) {
        t.npc.defcount -= 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist <= 49) {
      text(' ');
      t.npc.masterlove -= 1;
      text(' ');
      t.npc.happiness -= 1;
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist >= 50 && t.bondroll >= 5) {
      text(' ');
      t.npc.masterlove += 2;
      text(' ');
      t.npc.happiness += 2;
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist >= 70 && t.bondroll >= 3) {
      text(' ');
      if (t.npc.masterlove <= 99) {
        t.npc.masterlove += 3;
      }
      text(' ');
      t.npc.happiness += 4;
      text(' ');
    }
    text(' ');
    if (t.bondroll <= 2 && t.npc.likesadist <= 49) {
      t.npc.willpower -= 1;
    }
    text('  ');
  }
  if (t.npc.bondage >= 1 && t.npc.bondage <= 9) {
    text('  ');
    t.corrchance = 0;
    text(' ');
    if (s.mch.bondroom.level2 >= 1) {
      t.corrchance += 2;
    }
    text(' ');
    if (s.mch.bondroom.level2 >= 2) {
      t.corrchance += 2;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'likesadist',
        t.corrchance >= t.bondroll2,
        true,
        t.npc.likesadist,
        1000000,
      )
    ) {
      t.npc.likesadist += 1;
    }
    text(' ');
  }
}
