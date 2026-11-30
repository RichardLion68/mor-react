// Migrated from Twine passage "TavEff" (tags: nobr).
import { either, random, s, setup, t, text, values } from '../../api';

export const meta = { name: 'TavEff', tags: ['nobr'] };

export default function p_TavEff() {
  if (t.tav.other4 >= 1) {
    text(' ');
    delete s.pokeri;
    text(' ');
    t.taverns = 0;
    text(' ');
    if (s.mch.yardslot7.type === 14) {
      t.taverns += 1;
    }
    text(' ');
    if (s.mch.yardslot8.type === 14) {
      t.taverns += 1;
    }
    text(' ');
    if (t.slot7 === true) {
      t.tavday = 37;
      t.barkeepday = 370;
    }
    text(' ');
    if (t.slot8 === true) {
      t.tavday = 38;
      t.barkeepday = 380;
    }
    text(' ');
    t.chroll = random(1, 100);
    text(' ');
    t.spoolroll = random(1, 110);
    text(' ');
    t.spool = 0;
    text('  ');
    t.tavvies = 0;
    text('  ');
    t.taviprosti = 0;
    text('  ');
    t.taviscore = 0;
    text('  ');
    t.ch = 0;
    text('  ');
    t.bouncers = 0;
    text(' ');
    for (t.tavi of values(s.npc)) {
      text('  ');
      if (t.tavi.dayblock === t.tavday && t.tavi.health >= 1 && t.tavi.bondage <= 0 && t.tavi.health >= 1) {
        text(' ');
        t.tavvies += 1;
        text(' ');
        t.tavvieroll = random(1, 7);
        text(' ');
        t.taviroll = random(1, 6);
        text('      ');
        if (t.tavi.reserved1 === 1) {
          text(' ');
          t.bouncers += 1;
          text('     ');
          t.tavscore = t.tavi.str;
          text('   ');
          t.tavscore += t.tavi.melee;
          text('       ');
          t.tavscore /= 2;
          text('               ');
          if (t.tavi.discipline >= 80) {
            t.tavscore += 10;
          }
          text('                ');
          if (t.tavi.traitbrawler >= 51) {
            t.tavscore += 10;
          }
          text('       ');
          if (t.tavi.warfame >= 300) {
            t.tavscore += 20;
          }
          text('   ');
          if (t.tavi.discipline <= 24) {
            t.tavscore -= 20;
          }
          text('   ');
          if (t.tavscore >= 40) {
            t.ch -= 2;
          }
          text('     ');
          if (t.tavscore >= 60) {
            t.ch -= 3;
          }
          text(' ');
          if (t.tavscore >= 80) {
            t.ch -= 3;
          }
          text('     ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.tavi,
              'melee',
              t.taviroll === 1 && t.tavi.melee < 80,
              true,
              t.tavi.melee,
              80,
            )
          ) {
            t.tavi.melee += 1;
          }
          text('    ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.tavi,
              'discipline',
              t.taviroll === 2 && t.tavi.discipline <= 59,
              true,
              t.tavi.discipline,
              60,
            )
          ) {
            t.tavi.discipline += 1;
          }
          text('  ');
          t.hpdown = t.tavscore;
          text(' ');
          if (s.faction.ikaanos.control <= 4) {
            t.hpdown -= 25;
          }
          text(' ');
          if (s.faction.ikaanos.control <= 19) {
            t.hpdown -= 25;
          }
          text(' ');
          if (s.faction.ikaanos.control >= 75) {
            t.hpdown += 25;
          }
          text(' ');
          if (s.faction.ikaanos.control >= 90) {
            t.hpdown += 25;
          }
          text(' ');
          t.hpdown /= t.bouncers;
          text(' ');
          if (t.lossroll100 >= t.hpdown) {
            text(' ');
            t.tavi.health -= random(10, 40);
            text(' ');
            t.tavi.tempstamina -= 5;
            text(' ');
          }
          text(' ');
        }
        text('  ');
        if (t.tavi.reserved1 === 0) {
          text('   ');
          t.tavscore = t.tavi.charisma;
          text('   ');
          t.tavscore += t.tavi.domestic;
          text('       ');
          t.tavscore /= 2;
          text('   ');
          if (t.tavi.traitpure <= 24) {
            t.tavscore -= 20;
          }
          text('     ');
          if (t.tavi.discipline <= 19) {
            t.tavscore -= 20;
          }
          text('         ');
          if (t.tavi.discipline >= 80) {
            t.tavscore += 10;
          }
          text('     ');
          if (t.tavscore >= 40) {
            t.ch -= 2;
          }
          text('         ');
          if (t.tavi.willpower <= 0) {
            t.ch += 1;
          }
          text('         ');
          if (t.tavi.beauty >= 80 && t.tavi.sex === 0) {
            t.ch += 1;
            t.tavscore += 20;
          }
          text('                  ');
          if (
            t.tavi.wear === 'formal' ||
            t.tavi.wear === 'formal2' ||
            t.tavi.wear === 'eden' ||
            t.tavi.wear === 'templin'
          ) {
            t.tavscore += 5;
          }
          text('              ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.tavi,
              'domestic',
              t.taviroll === 1 && t.tavi.domestic < 80,
              true,
              t.tavi.domestic,
              80,
            )
          ) {
            t.tavi.domestic += 1;
          }
          text('    ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.tavi,
              'discipline',
              t.taviroll === 2 && t.tavi.discipline <= 59,
              true,
              t.tavi.discipline,
              60,
            )
          ) {
            t.tavi.discipline += 1;
          }
          text(' ');
          if (t.bouncers <= 0 && s.faction.ikaanos.control <= 29 && t.taviroll === 4) {
            text(' ');
            t.tavi.health -= random(1, 25);
            text(' ');
          }
          text(' ');
        }
        text('                     ');
        if (t.tavi.reserved1 === 2) {
          text('     ');
          t.tavscore = t.tavi.per;
          text('   ');
          t.tavscore += t.tavi.charisma;
          text('       ');
          t.tavscore /= 2;
          text(' ');
          t.ch += 5;
          text(' ');
          if (t.tavi.beauty >= 85) {
            t.tavscore += 25;
            t.ch += 10;
          }
          text(' ');
          if (t.tavi.beauty >= 95) {
            t.tavscore += 25;
            t.ch += 10;
          }
          text(' ');
          if (t.tavi.dancing >= 80 && t.tavi.sex === 0) {
            t.tavscore += 25;
            t.ch += 10;
          }
          text(' ');
          if (t.tavi.prest >= 75) {
            t.tavscore += 25;
            t.ch += 10;
          }
          text(' ');
          if (t.tavi.prest >= 95) {
            t.tavscore += 25;
            t.ch += 10;
          }
          text(' ');
          if (t.tavi.traitnobi >= 50) {
            t.tavscore += 15;
          }
          text(' ');
          if (t.tavi.traitnobi >= 100) {
            t.tavscore += 15;
          }
          text('  ');
          t.tavscore += setup.raanaTeenNewLifePerformanceBonusV1608(t.tavi);
          text('     ');
          if (t.taviroll === 2 && t.tavi.traitextro <= 99) {
            t.tavi.traitextro += 1;
          }
          text('     ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.tavi,
              'per',
              t.taviroll === 1 && t.tavi.per < 100,
              true,
              t.tavi.per,
              100,
            )
          ) {
            t.tavi.per += 1;
          }
          text('    ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.tavi,
              'prest',
              t.taviroll === 3 && t.tavi.prest <= 499 && t.tavi.per >= 75,
              t.tavi.per >= 75,
              t.tavi.prest,
              500,
            )
          ) {
            t.tavi.prest += 1;
          }
          text(' ');
          if (
            t.tavi.wear === 'formal' ||
            t.tavi.wear === 'formal2' ||
            t.tavi.wear === 'eden' ||
            t.tavi.wear === 'templin'
          ) {
            t.tavscore += 5;
          }
          text(' ');
        }
        text('                            ');
        t.tavscore = Math.round(t.tavscore);
        text('  ');
        t.spool += t.tavscore;
        text('   ');
      }
      text('   ');
      if (t.tavi.dayblock === t.barkeepday && t.tavi.health >= 1 && t.tavi.bondage <= 0) {
        text(' ');
        t.taviroll = random(1, 6);
        text(' ');
        t.spool += t.tavi.charisma;
        text(' ');
        t.spool += t.tavi.int;
        text(' ');
        t.spool += t.tavi.traitextro;
        text('  ');
        t.spool += setup.raanaTeenMerchantBarkeeperBonusV1608(t.tavi);
        text(' ');
        if (t.tavi.girlid === 29) {
          t.spool += 35;
        }
        text(' ');
        if (t.tavi.girlid === 26) {
          t.spool += 35;
          t.ch += 20;
        }
        text(' ');
        if (
          t.tavi.girlid === 39 &&
          t.tavi.masterlove >= 60 &&
          t.tavi.willpower >= 1 &&
          t.tavi.likesadist <= 89 &&
          (t.tavi.status === 5 || t.tavi.status === 10)
        ) {
          t.spool += 35;
          t.ch -= 10;
        }
        text(' ');
        if (t.tavi.age >= 30) {
          t.spool += 15;
        }
        text(' ');
        if (t.tavi.age >= 50) {
          t.spool += 15;
        }
        text(' ');
        if (t.tavi.discipline >= 80) {
          t.spool += 10;
        }
        text(' ');
        if (t.tavi.discipline <= 19) {
          t.spool -= 10;
        }
        text(' ');
        if (t.tavi.traitwork >= 75) {
          t.spool += 5;
        }
        text(' ');
        if (t.tavi.traitperf >= 90) {
          t.spool += 5;
        }
        text(' ');
        if (t.tavi.warfame >= 50) {
          t.spool += 5;
        }
        text(' ');
        if (t.tavi.warfame >= 150) {
          t.spool += 5;
        }
        text(' ');
        if (t.tavi.warfame >= 500) {
          t.spool += 15;
        }
        text('    ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.tavi,
            'discipline',
            t.taviroll === 2 && t.tavi.discipline <= 99,
            true,
            t.tavi.discipline,
            100,
          )
        ) {
          t.tavi.discipline += 1;
        }
        text('    ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.tavi,
            'charisma',
            t.taviroll === 1 && t.tavi.charisma <= 89,
            true,
            t.tavi.charisma,
            90,
          )
        ) {
          t.tavi.charisma += 1;
        }
        text('  ');
        if (t.taviroll === 3 && t.tavi.masterlove <= 59 && (t.tavi.kind <= 39 || t.tavi.traitmat >= 75)) {
          text(' ');
          t.spool -= 40;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    for (t.taviprost of values(s.npc)) {
      text(' ');
      if (t.taviprost.dayblock === 20 && t.taviprost.health >= 1 && t.taviprost.bondage <= 0) {
        text(' ');
        t.taviprosti += 1;
        text('  ');
        t.raanaTeenTavProstBefore = t.taviscore;
        text(' ');
        t.taviscore += t.taviprost.charisma;
        text(' ');
        t.taviscore += t.taviprost.beauty;
        text(' ');
        t.taviscore += t.taviprost.oralxp;
        text(' ');
        t.taviscore += t.taviprost.pussyxp;
        text(' ');
        if (t.taviprost.traitfem >= 60) {
          t.taviscore -= 20;
        }
        text(' ');
        if (t.taviprost.traitextro >= 60) {
          t.taviscore += 10;
        }
        text(' ');
        if (t.taviprost.beauty <= 29) {
          t.taviscore -= 5;
        }
        text(' ');
        if (t.taviprost.beauty <= 19) {
          t.taviscore -= 10;
        }
        text(' ');
        if (t.taviprost.beauty <= 9) {
          t.taviscore -= 5;
        }
        text(' ');
        if (t.taviprost.beauty >= 60) {
          t.taviscore += 5;
        }
        text(' ');
        if (t.taviprost.beauty >= 90) {
          t.taviscore += 10;
        }
        text(' ');
        if (t.taviprost.beauty >= 110) {
          t.taviscore += 10;
        }
        text(' ');
        if (t.taviprost.age <= 25) {
          t.taviscore += 10;
        }
        text(' ');
        if (t.taviprost.prostscore >= 50) {
          t.taviscore += 10;
        }
        text(' ');
        if (t.taviprost.prostscore >= 150) {
          t.taviscore += 10;
        }
        text(' ');
        if (t.taviprost.prostscore >= 500) {
          t.taviscore += 20;
        }
        text(' ');
        if (t.taviprost.traitnobi >= 50) {
          t.taviscore += 15;
        }
        text(' ');
        if (t.taviprost.traitnobi >= 100) {
          t.taviscore += 15;
        }
        text(' ');
        if (t.taviprost.girlid === 198 || t.taviprost.age >= 40) {
          t.taviscore -= 20;
        }
        text(' ');
        if (setup.raanaTeenSubmissiveIncomeMultiplierV1608(t.taviprost) === 2) {
          t.taviscore += t.taviscore - t.raanaTeenTavProstBefore;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.taviprosti >= 1) {
      text(' ');
      t.taviscore /= 4;
      text(' ');
    }
    text('  ');
    if (t.tav.setting1 >= 1) {
      t.ch += 12;
    }
    text(' ');
    if (t.tav.setting2 >= 1) {
      t.ch += 10;
    }
    text('  ');
    if (t.tav.level >= 1) {
      t.ch -= 2;
    }
    text(' ');
    if (t.tav.level >= 2) {
      t.ch -= 2;
    }
    text('  ');
    if (s.guardpool >= 20) {
      t.ch -= 1;
    }
    text(' ');
    if (s.guardpool >= 40) {
      t.ch -= 2;
    }
    text(' ');
    if (s.guardpool >= 60) {
      t.ch -= 3;
    }
    text('  ');
    if (t.tav.other6 >= 100 && t.tavvies <= 3) {
      text(' ');
      t.spool -= 20;
      text(' ');
      t.ch += 10;
      text(' ');
    }
    text(' ');
    if (t.tav.other6 >= 200 && t.tavvies <= 1) {
      text(' ');
      t.spool -= 20;
      text(' ');
      t.ch += 10;
      text(' ');
    }
    text(' ');
    if (t.tav.other6 >= 600 && t.tavvies <= 2) {
      text(' ');
      t.spool -= 30;
      text(' ');
      t.ch += 20;
      text(' ');
    }
    text(' ');
    if (t.tav.other6 >= 500 && t.tavvies <= 0) {
      text(' ');
      t.spool -= 40;
      text(' ');
      t.ch += 20;
      text(' ');
    }
    text('  ');
    if (t.tav.other6 < 100) {
      t.spool += 20;
    }
    text(' ');
    if (t.tav.other6 >= 800) {
      t.spool -= 25;
    }
    text(' ');
    if (t.tav.other6 >= 900) {
      t.spool -= 35;
    }
    text(' ');
    t.spool /= 2;
    text(' ');
    if (t.tavvies >= 2) {
      t.spool /= t.tavvies;
    }
    text(' ');
    t.spool += t.tavvies;
    text(' ');
    if (t.tavvies <= 0) {
      t.spool -= 15;
      t.ch += 10;
    }
    text(' ');
    if (t.tavvies <= 2) {
      t.spool -= 15;
      t.ch += 5;
    }
    text(' ');
    if (t.tavvies <= 3) {
      t.spool -= 15;
      t.ch += 5;
    }
    text(' ');
    if (t.tavvies >= 8) {
      t.spool += 5;
      t.ch -= 5;
    }
    text(' ');
    if (t.tavvies >= 10) {
      t.ch -= 5;
    }
    text(' ');
    if (t.taviprosti >= 1) {
      text(' ');
      t.taviscore /= t.taviprosti;
      text(' ');
      if (t.taverns >= 2) {
        t.taviscore /= 2;
      }
      text(' ');
      t.spool += t.taviscore;
      text('  ');
    }
    text('    ');
    if (s.diff >= 3 && s.notavpenalty === undefined) {
      text(' ');
      t.spool *= 0.85;
      text('    ');
    }
    text('  ');
    if (s.faction.ikaanos.prosp <= 4) {
      text(' ');
      t.spool *= 0.65;
      text(' ');
    } else if (s.faction.ikaanos.prosp <= 9) {
      text(' ');
      t.spool *= 0.75;
      text(' ');
    } else if (s.faction.ikaanos.prosp <= 14) {
      text(' ');
      t.spool *= 0.8;
      text(' ');
    } else if (s.faction.ikaanos.prosp <= 24) {
      text(' ');
      t.spool *= 0.9;
      text(' ');
    }
    text(' ');
    t.spool = Math.round(t.spool);
    text('  ');
    if (t.spool >= t.spoolroll) {
      text(' ');
      t.tav.other6 += either(10, 20, 5, 5, 5, 1, 5, 4, 3, 2, 12, 6, 9, 10, 2, 2, 30);
      text(' ');
    }
    text(' ');
    if (t.tav.other6 < 0) {
      t.tav.other6 = 0;
    }
    text(' ');
    if (t.tav.other6 > 1000) {
      t.tav.other6 = 1000;
    }
    text('  ');
    if (s.faction.ikaanos.control >= 75) {
      t.ch -= 5;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 90) {
      t.ch -= 10;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 19) {
      t.ch += 5;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 4) {
      t.ch += 15;
    }
    text(' ');
    if (s.mcpower >= 50) {
      text(' ');
      t.chb = s.mcpower;
      text(' ');
      t.chb *= 0.1;
      text(' ');
      t.ch -= t.chb;
      text(' ');
    }
    text(' ');
    if (t.ch >= t.chroll) {
      text(' ');
      t.tav.other6 -= either(10, 20, 5, 15, 5, 10, 5, 4, 3, 2, 12, 6, 9, 10, 2, 2, 6, 10);
      text(' ');
    }
    text('  ');
    t.tavcashs = either(-10, 20, 5, 5, 5, 1, 5, 4, 3, 2, 12, 6, 9, 10, 2, 2, 0, 0, 0, -60, 60, 50);
    text(' ');
    t.tavcashs += t.tav.other6;
    text('  ');
    t.tavcashs += t.spool;
    text(' ');
    if (t.tavvies >= 3) {
      text(' ');
      if (t.tav.other6 >= 500) {
        t.tavcashs += either(200, 250, 280, 220, 300, 300, 200);
      }
      text(' ');
      if (t.tav.other6 >= 900) {
        t.tavcashs += either(200, 250, 280, 220, 300, 300, 200);
      }
      text(' ');
    }
    text('  ');
    if (t.tav.setting1 >= 1 && t.taviprosti >= 1) {
      text(' ');
      t.baseprost = t.taviscore;
      text(' ');
      t.baseprost *= t.taviprosti;
      text(' ');
      t.tavcashs += t.baseprost;
      text(' ');
      if (s.faction.ikaanos.corruption <= 74) {
        text(' ');
        t.tavcashs -= 150;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.tav.setting2 >= 1 && t.tav.other4 >= 1) {
      t.tavcashs += either(
        10,
        20,
        5,
        5,
        5,
        1,
        5,
        4,
        3,
        2,
        12,
        6,
        9,
        10,
        2,
        2,
        50,
        50,
        60,
        -40,
        120,
        -100,
        50,
        40,
        20,
        10,
        -5,
        -15,
        200,
        -50,
        60,
      );
    }
    text('  ');
    t.tavcashs = Math.round(t.tavcashs);
    text(' ');
    t.tav.other7 = t.tavcashs;
    text('   ');
  }
  if (t.tav.other4 <= 0) {
    text(' ');
    t.tav.other7 = 0;
    text(' ');
  }
}
