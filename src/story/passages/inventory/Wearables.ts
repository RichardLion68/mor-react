// Migrated from Twine passage "Wearables" (tags: nobr).
import { either, random, s, setup, t, text } from '../../api';

export const meta = { name: 'Wearables', tags: ['nobr'] };

export default function p_Wearables() {
  if (t.npc.belted === 1) {
    text(' ');
    if (t.npc.likesadist >= 40 && t.npc.arousal <= 9) {
      t.npc.arousal += 1;
    }
    text(' ');
    if (t.npc.likesadist <= 9) {
      text(' ');
      t.npc.humilation += 1;
      text(' ');
      if (t.npc.masterlove >= 15) {
        t.npc.masterlove -= random(1, 3);
      }
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist <= 19) {
      text(' ');
      t.npc.humilation += 1;
      text(' ');
      if (t.npc.masterlove <= 29 && s.hatemod === true && t.npc.hate <= 49 && t.lossroll === 1) {
        t.npc.hate += 1;
      }
      text(' ');
    }
    text(' ');
  }
  if (t.npc.belted === 2) {
    text(' ');
    if (t.npc.likesadist <= 9) {
      text(' ');
      t.npc.humilation += 1;
      text('  ');
      if (t.npc.traitjaded <= 99 && t.lossroll <= 2 && t.npc.masterlove <= 74) {
        t.npc.traitjaded += 1;
      }
      text(' ');
      t.npc.masterlove -= random(1, 4);
      text(' ');
      if (t.npc.scarefactor <= 14 && t.npc.willpower >= 1) {
        t.npc.scarefactor += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist <= 19) {
      text(' ');
      t.npc.humilation += 1;
      text('  ');
      if (t.npc.masterlove <= 74 && s.hatemod === true && t.npc.hate <= 49 && t.lossroll <= 3) {
        t.npc.hate += 1;
      }
      text(' ');
      t.npc.masterlove -= random(1, 2);
      text(' ');
      if (t.npc.scarefactor <= 14 && t.npc.willpower >= 1) {
        t.npc.scarefactor += random(1, 2);
      }
      text(' ');
      if (t.lossroll === 3) {
        t.npc.willpower -= 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist <= 39) {
      text(' ');
      t.npc.humilation += 1;
      text(' ');
      if (t.lossroll <= 1) {
        t.npc.willpower -= 1;
      }
      text(' ');
      t.npc.masterlove -= 2;
      text(' ');
      if (t.npc.scarefactor <= 14 && t.npc.willpower >= 1) {
        t.npc.scarefactor += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist >= 40 && t.npc.arousal <= 14 && t.lossroll <= 3) {
      text(' ');
      t.npc.arousal += random(1, 2);
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist >= 60 && t.npc.arousal <= 24 && t.lossroll >= 4) {
      text(' ');
      t.npc.arousal += random(1, 2);
      text(' ');
      if (t.npc.masterlove <= 99 && t.lossroll <= 3) {
        text(' ');
        t.npc.masterlove += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.pussywear <= 89) {
      text(' ');
      t.npc.pussywear += random(1, 4);
      text(' ');
      if (t.npc.pussyxp <= 99) {
        t.npc.pussywear += random(2, 4);
      }
      text(' ');
    }
    text(' ');
    if (t.npc.analwear <= 89) {
      text(' ');
      t.npc.analwear += random(1, 4);
      text(' ');
      if (t.npc.analxp <= 99) {
        t.npc.analwear += random(2, 4);
      }
      text(' ');
    }
    text(' ');
    if (t.npc.analxp <= 39) {
      t.npc.analwear += 1;
    }
    text('  ');
    if (t.npc.dayblock >= 1 && t.npc.dayblock !== 999) {
      text(' ');
      t.npc.pussywear += random(2, 4);
      text(' ');
      t.npc.analwear += random(2, 5);
      text('  ');
      if (t.npc.likesadist <= 39 && t.npc.health >= 5 && (t.npc.pussywear >= 75 || t.npc.analwear >= 75)) {
        text(' ');
        t.npc.health -= either(0, 0, 1, 2, 3);
        text(' ');
      }
      text('  ');
      if (t.npc.tempstamina >= 16) {
        text(' ');
        t.npc.tempstamina -= random(8, 15);
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (
      t.npc.arousal >= 15 &&
      t.npc.likesadist >= 10 &&
      t.npc.happiness >= 40 &&
      t.npc.traitnymfo <= 99 &&
      t.lossroll <= 2
    ) {
      text(' ');
      t.npc.traitnymfo += 1;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.per1 >= 1) {
    t.npc.per1 -= 1;
  }
  if (t.npc.per2 >= 1) {
    t.npc.per2 -= 1;
  }
  if (t.npc.per1 >= 1) {
    text(' ');
    if (s.lossroll <= 1) {
      t.npc.happiness += 1;
    }
    text(' ');
  }
  if (t.npc.per2 >= 1 && t.npc.happiness <= 60) {
    text(' ');
    if (s.lossroll <= 2) {
      t.npc.happiness += 1;
    }
    text(' ');
  }
  if (t.npc.collared >= 1) {
    text(' ');
    if (t.lossroll === 1) {
      t.npc.willpower -= 1;
    }
    text(' ');
    if (t.lossroll === 2 && t.npc.masterlove <= 50 && t.npc.traitsub <= 99) {
      t.npc.traitsub += 1;
    }
    text(' ');
  }
  if (t.npc.necklace >= 4 && t.npc.traitmat >= 51 && t.npc.happiness <= 69) {
    t.npc.happiness += 1;
  }
  if (
    setup.raanaTeenGrowthAttemptV1608(
      t.npc,
      'willpower',
      t.npc.necklace >= 5 && t.npc.willpower < 20 && t.lossroll <= 1,
      t.npc.necklace >= 5,
      t.npc.willpower,
      20,
    )
  ) {
    t.npc.willpower += 1;
  }
  if (t.npc.necklace >= 3 && t.npc.traitmat >= 51 && t.npc.masterlove <= 59 && t.npc.scarefactor <= 0) {
    t.npc.masterlove += 1;
  }
  if (
    t.npc.necklace >= 3 &&
    t.npc.traitmat <= 50 &&
    t.npc.masterlove <= 59 &&
    t.lossroll <= 2 &&
    t.npc.scarefactor <= 0 &&
    t.npc.traitjaded <= 0
  ) {
    t.npc.masterlove += 1;
  }
  if (
    setup.raanaTeenGrowthAttemptV1608(
      t.npc,
      'willpower',
      t.npc.necklace >= 3 && t.npc.willpower < 9 && t.lossroll === 1,
      t.npc.necklace >= 3,
      t.npc.willpower,
      9,
    )
  ) {
    t.npc.willpower += 1;
  }
  if (
    setup.raanaTeenGrowthAttemptV1608(
      t.npc,
      'willpower',
      t.npc.necklace >= 3 && t.npc.willpower < 9 && t.npc.masterlove >= 75 && t.lossroll === 1,
      t.npc.necklace >= 3 && t.npc.masterlove >= 75,
      t.npc.willpower,
      9,
    )
  ) {
    t.npc.willpower += 1;
  }
  if (t.npc.necklace === 5 && t.npc.taint >= 1 && t.lossroll <= 2 && t.npc.girlid !== 353) {
    t.npc.taint -= 1;
  }
  t.clitran = random(1, 20);
  if (t.npc.clitpir >= 1) {
    text(' ');
    if (t.npc.traitvanilla >= 1 && t.clitran === 7) {
      t.npc.traitvanilla -= 1;
    }
    text(' ');
    if (t.npc.likesadist >= 30) {
      t.clitran += 5;
    }
    text(' ');
    if (t.npc.likesadist >= 50) {
      t.clitran += 5;
    }
    text(' ');
    if (t.npc.likesadist >= 70) {
      t.clitran += 5;
    }
    text(' ');
    if (t.clitran >= 15) {
      t.npc.arousal += 4;
    }
    text(' ');
    if (t.clitran === 1) {
      t.npc.likesadist += 1;
    }
    text(' ');
    if (t.clitran <= 5) {
      text(' ');
      if (t.npc.traitvanilla >= 1 || t.npc.traitpure >= 75) {
        t.npc.happiness -= 1;
      }
      text(' ');
    }
    text(' ');
  }
  if (t.npc.nipchain >= 1 && t.npc.clamped !== true) {
    text(' ');
    if (t.npc.nipplewear <= 5) {
      t.npc.nipplewear += 8;
    }
    text(' ');
    if (t.npc.pain <= 4) {
      t.npc.pain += 1;
    }
    text(' ');
    if (t.npc.likesadist <= 39) {
      text(' ');
      t.npc.humiliation += 1;
      text(' ');
      t.npc.happiness -= 1;
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist >= 40) {
      text(' ');
      t.npc.arousal += 3;
      text(' ');
      t.npc.happiness += 1;
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist >= 70) {
      text(' ');
      t.npc.arousal += 3;
      text(' ');
      t.npc.happiness += 2;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.likesadist <= 29 && t.npc.traitperv <= 50) {
    text(' ');
    if (t.npc.wear === 'naked' || t.npc.wear === 'harness' || t.npc.wear === 'harness2' || t.npc.wear === 'hakusan') {
      text(' ');
      t.npc.humiliation += 2;
      text(' ');
      t.npc.happiness -= 1;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.wear === 'hakusan') {
    text(' ');
    t.npc.pussywear += random(2, 5);
    text(' ');
    if (t.npc.dayblock >= 1 && t.npc.dayblock !== 999 && t.npc.pussywear <= 55) {
      text(' ');
      t.npc.pussywear += random(2, 5);
      text(' ');
    }
    text(' ');
  }
  if (t.npc.nightblock >= 1) {
    text(' ');
    t.ranp = random(1, 10);
    text(' ');
    if (t.npc.nightblock === 1) {
      text('  ');
      if (t.npc.analxp <= 9) {
        t.npc.analwear += 2;
      }
      text(' ');
      if (t.npc.analxp <= 19 && t.npc.analwear <= 59) {
        t.npc.analwear += 2;
      }
      text(' ');
      if (t.npc.analxp <= 79 && t.npc.analwear <= 59) {
        t.npc.analwear += 1;
        if (t.npc.dayblock >= 1) {
          t.npc.analwear += 1;
        }
      }
      text(' ');
      if (t.npc.analxp <= 49 && t.npc.pain <= 5) {
        t.npc.pain += 1;
      }
      text(' ');
      if (t.npc.likesadist <= 29) {
        t.npc.humiliation += 1;
      }
      text(' ');
      if (t.ranp >= 2) {
        t.ranp -= 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.nightblock === 2 || t.npc.nightblock === 4) {
      text('  ');
      if (t.npc.analxp <= 12) {
        t.npc.analwear += 1;
      }
      text(' ');
      if (t.npc.analxp <= 19) {
        t.npc.analwear += 1;
      }
      text(' ');
      if (t.npc.analxp <= 39 && t.npc.analwear <= 69) {
        t.npc.analwear += 1;
      }
      text(' ');
      if (t.npc.analxp <= 59 && t.npc.analwear <= 69) {
        t.npc.analwear += 2;
        if (t.npc.dayblock >= 1) {
          t.npc.analwear += 1;
        }
      }
      text(' ');
      if (t.npc.analxp <= 59 && t.npc.pain <= 6) {
        t.npc.pain += 1;
      }
      text(' ');
      if (t.npc.nightblock === 4) {
        text(' ');
        if (t.npc.likesadist <= 29) {
          t.npc.humiliation += 1;
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.likesadist <= 29) {
          t.npc.humiliation += 2;
        }
        text(' ');
      }
      text(' ');
      t.ranp += 1;
      text(' ');
      if (t.npc.traitdelicate >= 50 && t.npc.analxp <= 99) {
        t.ranp += 3;
        t.npc.pain += 1;
        t.npc.health -= 2;
        t.npc.analwear += 2;
      }
      text(' ');
      if (t.npc.analxp <= 79 && t.npc.analwear <= 12) {
        t.npc.analwear += 4;
      }
      text('  ');
      if (t.npc.nightblock === 4 && t.npc.taint >= 1 && t.npc.girlid !== 353) {
        t.npc.taint -= 1;
      }
      text('  ');
      if (t.npc.traitanal >= 51) {
        text(' ');
        t.npc.happiness += 1;
        text(' ');
        t.npc.arousal += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.nightblock === 3) {
      text('  ');
      if (t.npc.analxp <= 19) {
        t.npc.analwear += 3;
      }
      text(' ');
      if (t.npc.analxp <= 39) {
        t.npc.analwear += 2;
        if (t.npc.health >= 10) {
          t.npc.health -= 1;
        }
      }
      text(' ');
      if (t.npc.analxp <= 99 && t.npc.analwear <= 59) {
        t.npc.analwear += 2;
      }
      text(' ');
      if (t.npc.analxp <= 99 && t.npc.analwear <= 89) {
        t.npc.analwear += 4;
        if (t.npc.dayblock >= 1) {
          t.npc.analwear += 2;
        }
      }
      text(' ');
      if (t.npc.analxp <= 99 && t.npc.pain <= 7) {
        t.npc.pain += 1;
      }
      text(' ');
      if (t.npc.likesadist <= 29) {
        t.npc.humiliation += 3;
      }
      text(' ');
      t.ranp += 3;
      text(' ');
      if (t.npc.traitdelicate >= 50 && t.npc.analxp <= 119) {
        t.ranp += 4;
        t.npc.pain += 2;
        t.npc.health -= 2;
        t.npc.analwear += 4;
      }
      text(' ');
      if (t.npc.traitdelicate >= 50 && t.npc.analxp <= 39) {
        t.npc.pain += 2;
        t.npc.health -= 4;
        t.ranp += 3;
        t.npc.analwear += 3;
      }
      text(' ');
      if (t.npc.analxp <= 99 && t.npc.analwear <= 96) {
        t.npc.analwear += 4;
      }
      text('  ');
      if (t.npc.traitanal >= 51 && t.npc.analxp >= 80) {
        text(' ');
        t.npc.happiness += 1;
        text(' ');
        t.npc.arousal += 2;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.analxp <= 89 && t.npc.likesadist <= 39 && t.ranp >= 10 && t.lossroll <= 2) {
      text(' ');
      if (t.npc.nightblock === 4) {
        text(' ');
        t.npc.willpower -= random(0, 1);
        text(' ');
      } else {
        text(' ');
        t.npc.willpower -= 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.ranp >= 12) {
      t.npc.pain += 1;
      t.npc.analwear += 2;
    }
    text('  ');
    if (
      t.ranp >= 11 &&
      t.npc.traitsub <= 99 &&
      t.npc.likesadist >= 20 &&
      t.npc.masterlove >= 40 &&
      t.lossroll <= 1 &&
      t.npc.scarefactor <= 0
    ) {
      t.npc.traitsub += 1;
    }
    text(' ');
    if (t.ranp >= 10) {
      text(' ');
      if (t.npc.likesadist >= 30 || t.npc.traitperv >= 51) {
        text(' ');
        t.npc.arousal += 3;
        text(' ');
        if (t.npc.nightblock === 4) {
          text(' ');
          if (t.npc.masterlove <= 79 && t.npc.likesadist >= 40) {
            t.npc.masterlove += 1;
            t.npc.arousal += random(1, 2);
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.masterlove <= 59 && t.npc.likesadist >= 60) {
            t.npc.masterlove += 1;
            t.npc.arousal += 1;
          }
          text(' ');
        }
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.npc,
            'likesadist',
            t.npc.likesadist <= 69 && t.lossroll <= 2,
            true,
            t.npc.likesadist,
            70,
          )
        ) {
          t.npc.likesadist += 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'likesadist',
        t.ranp === 6 &&
          t.npc.happiness >= 40 &&
          t.npc.masterlove >= 40 &&
          t.npc.likesadist <= 79 &&
          t.npc.traitvanilla <= 0,
        t.npc.happiness >= 40 && t.npc.masterlove >= 40 && t.npc.traitvanilla <= 0,
        t.npc.likesadist,
        80,
      )
    ) {
      t.npc.likesadist += 1;
    }
    text(' ');
    if (t.npc.traitanal >= 51) {
      t.npc.happiness += 1;
      if (t.npc.masterlove <= 59) {
        t.npc.masterlove += 1;
      }
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'likesadist',
        t.ranp >= 5 && t.npc.happiness >= 60 && t.npc.masterlove >= 60 && t.npc.likesadist <= 49,
        t.npc.happiness >= 60 && t.npc.masterlove >= 60,
        t.npc.likesadist,
        50,
      )
    ) {
      t.npc.likesadist += 1;
    }
    text(' ');
    if (t.npc.dayblock >= 1 && t.ranp >= 6) {
      t.npc.analwear += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'analxp',
        t.npc.dayblock >= 1 && t.ranp >= 8 && t.npc.analxp <= 29,
        t.npc.dayblock >= 1,
        t.npc.analxp,
        30,
      )
    ) {
      t.npc.analxp += 1;
    }
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'analxp', t.npc.analxp <= 19 && t.ranp >= 3, true, t.npc.analxp, 20)) {
      t.npc.analxp += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(t.npc, 'analxp', t.npc.analxp <= 49 && t.ranp >= 11, true, t.npc.analxp, 50)
    ) {
      t.npc.analxp += 1;
    }
    text('  ');
    if (
      t.npc.nightblock === 1 &&
      t.ranp >= 9 &&
      t.npc.willpower >= 20 &&
      t.npc.likesadist <= 14 &&
      t.npc.belted !== 1 &&
      t.npc.belted !== 2
    ) {
      t.npc.nightblock = 0;
      s.ownaplug1 += 1;
      t.npc.defcount += 1;
    }
    text(' ');
    if (
      t.ranp >= 7 &&
      t.npc.willpower >= 20 &&
      t.npc.likesadist <= 19 &&
      t.npc.nightblock === 2 &&
      t.npc.belted !== 1 &&
      t.npc.belted !== 2
    ) {
      t.npc.nightblock = 0;
      s.ownaplug2 += 1;
      t.npc.defcount += 1;
    }
    text(' ');
    if (
      t.npc.nightblock === 3 &&
      t.ranp >= 6 &&
      t.npc.willpower >= 1 &&
      t.npc.likesadist <= 29 &&
      t.npc.belted !== 1 &&
      t.npc.belted !== 2
    ) {
      t.npc.nightblock = 0;
      s.ownaplug3 += 1;
      t.npc.defcount += 1;
    }
    text(' ');
    if (
      t.npc.nightblock === 3 &&
      t.ranp >= 6 &&
      t.npc.willpower <= 0 &&
      t.npc.likesadist <= 29 &&
      t.npc.pain >= 20 &&
      t.npc.belted !== 1 &&
      t.npc.belted !== 2
    ) {
      t.npc.nightblock = 0;
      s.ownaplug3 += 1;
      t.npc.defcount += 1;
    }
    text('  ');
    if (
      t.ranp >= 9 &&
      t.npc.willpower >= 20 &&
      t.npc.likesadist <= 19 &&
      t.npc.nightblock === 4 &&
      t.npc.belted !== 1 &&
      t.npc.belted !== 2
    ) {
      t.npc.nightblock = 0;
      s.ownaplug4 += 1;
      t.npc.defcount += 1;
    }
    text('  ');
  }
}
