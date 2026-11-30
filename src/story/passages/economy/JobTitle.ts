// Migrated from Twine passage "JobTitle" (tags: nobr).
import { random, s, setup, t, text, values } from '../../api';

export const meta = { name: 'JobTitle', tags: ['nobr'] };

export default function p_JobTitle() {
  t.roommates = {};
  t.crawlers = 0;
  t.crawlerusers = [];
  t.patients = [];
  t.oldnpc = t.npc;
  for (t.npc of values(s.npc)) {
    text('     ');
    if (t.npc.title === 5) {
      text('     \t');
      t.crawlers += 1;
      text('     ');
    }
    text('     ');
    if (t.npc.state >= 1 && t.npc.usecrawl === 1 && t.npc.age >= 18 && t.npc.girlid !== 353) {
      text('     \t');
      t.crawlerusers.push(t.npc);
      text('     ');
    }
    text('     ');
    if (t.npc.toughness > t.npc.health || t.npc.pussywear >= 20 || t.npc.analwear >= 20 || t.npc.oralwear >= 20) {
      text(' \t\t');
      t.patients.push(t.npc);
      text('     ');
    }
    text(' ');
  }
  text(' ');
  for (t.npc of values(s.npc)) {
    text(' \t\t     ');
    t.lossroll = random(1, 6);
    text(' \t \t     ');
    if (t.npc.title === 1) {
      text(' \t\t');
      if (t.npc.sex === 0) {
        text('        \t\t          \t \t\t\t');
        if (t.npc.traitpure <= 24 && t.npc.bondage <= 0) {
          text(' \t\t\t\t');
          s.badfester += 1;
          text(' \t\t\t');
        }
        text(' \t\t\t \t\t\t');
        if (t.npc.discipline >= 60 && t.npc.bondage <= 0) {
          text(' \t\t\t\t');
          s.workfester += 1;
          text(' \t\t\t');
        }
        text('          \t            \t');
        if (
          t.npc.discipline >= 50 &&
          t.npc.happiness >= 50 &&
          t.npc.willpower >= 25 &&
          t.lossroll <= 3 &&
          t.npc.traitperf <= 99
        ) {
          text('             \t');
          t.npc.traitperf += 1;
          text('             ');
        }
        text('                          ');
        s.headwill = t.npc.willpower;
        text('             ');
        s.headdis = t.npc.discipline;
        text('             ');
        s.headpure = t.npc.traitpure;
        text('             ');
        s.headkind = t.npc.kind;
        text('      \t     \t');
      } else {
        text('         \t         \t           ');
        if (t.npc.traitpure <= 24 && t.npc.bondage <= 0) {
          text('           \t');
          s.badfester += 1;
          text('           ');
        }
        text('                      ');
        if (t.npc.masterlove >= 60 && t.npc.bondage <= 0 && t.npc.int >= 60) {
          text('           \t');
          s.goodstart = true;
          text('           ');
        }
        text('                      ');
        if (t.npc.discipline >= 60 && t.npc.bondage <= 0) {
          text('           \t');
          s.workfester += 1;
          text('           ');
        }
        text('                      ');
        if (
          t.npc.discipline >= 50 &&
          t.npc.happiness >= 50 &&
          t.npc.willpower >= 25 &&
          t.lossroll <= 3 &&
          t.npc.traitperf <= 99
        ) {
          text('           \t');
          t.npc.traitperf += 1;
          text('           ');
        }
        text('         ');
      }
      text('      \t');
    } else {
      text('     \t     \t');
      if (
        s.headmaid >= 1 &&
        s.headwill >= 0 &&
        t.npc.dayblock !== 25 &&
        t.npc.dayblock !== 26 &&
        t.npc.sex === 0 &&
        (t.npc.status <= 2 || t.npc.maid === true)
      ) {
        text('   \t\t  \t');
        if (t.npc.willpower < s.headwill && t.lossroll <= 1 && t.npc.happiness >= 15 && s.headpure <= 24) {
          text('             \t');
          t.npc.happiness -= 1;
          text('             ');
        }
        text('   \t\t\t');
        if (
          t.npc.willpower < s.headwill &&
          t.lossroll <= 1 &&
          t.npc.dayblock === 5 &&
          (s.headpure >= 75 || s.headkind >= 60)
        ) {
          text('             \t');
          t.npc.willpower += 1;
          text('             ');
        }
        text('   \t\t\t');
        if (
          t.npc.willpower <= s.headwill &&
          t.lossroll <= 1 &&
          t.npc.willpower >= 1 &&
          t.npc.dayblock === 5 &&
          (s.headpure <= 24 || s.headkind <= 24)
        ) {
          text('             \t');
          t.npc.willpower -= 1;
          text('             ');
        }
        text(' \t\t    ');
        if (t.npc.discipline < s.headdis && t.lossroll === 4 && t.npc.dayblock === 5) {
          text('             \t');
          t.npc.discipline += 1;
          text('         \t');
        }
        text(' \t\t');
      }
      text('                                                ');
      if (
        s.butler >= 1 &&
        s.butlerwill >= 0 &&
        t.npc.dayblock !== 25 &&
        t.npc.dayblock !== 26 &&
        t.npc.sex === 1 &&
        (t.npc.status <= 2 || t.npc.maid === true)
      ) {
        text('           ');
        if (t.npc.willpower < s.butlerwill && t.lossroll <= 1 && t.npc.happiness >= 15 && s.headpure <= 24) {
          text('           \t');
          t.npc.happiness -= 1;
          text('           ');
        }
        text('           ');
        if (
          t.npc.willpower < s.butlerwill &&
          t.lossroll <= 1 &&
          t.npc.dayblock === 5 &&
          (s.butlerpure >= 75 || s.butlerkind >= 60)
        ) {
          text('           \t');
          t.npc.willpower += 1;
          text('           ');
        }
        text('           ');
        if (
          t.npc.willpower <= s.butlerwill &&
          t.lossroll <= 1 &&
          t.npc.willpower >= 1 &&
          t.npc.dayblock === 5 &&
          (s.butlerpure <= 24 || s.butlerkind <= 24)
        ) {
          text('           \t');
          t.npc.willpower -= 1;
          text('           ');
        }
        text('           ');
        if (t.npc.discipline < s.butlerdis && t.lossroll === 4 && t.npc.dayblock === 5) {
          text('           \t');
          t.npc.discipline += 1;
          text('           ');
        }
        text('         ');
      }
      text('     ');
    }
    text('           \t \t');
    if (
      t.npc.title === 2 &&
      t.npc.discipline >= 50 &&
      t.npc.happiness >= 50 &&
      t.npc.willpower >= 25 &&
      t.lossroll <= 3 &&
      t.npc.traitperf <= 99
    ) {
      text('     \t');
      t.npc.traitperf += 1;
      text('     ');
    }
    text('   \t     ');
    if (t.npc.title === 3) {
      text('   \t\t         ');
      if (
        t.npc.med >= 40 &&
        t.npc.bondage <= 0 &&
        t.npc.masterlove >= 30 &&
        t.npc.health >= 1 &&
        s.masterhealth < s.mastermaxhealth
      ) {
        text('   \t\t\t');
        s.masterhealth += 5;
        text('   \t\t');
      }
      text(' \t\t \t\t');
      if (
        t.npc.discipline >= 50 &&
        t.npc.happiness >= 50 &&
        t.npc.willpower >= 25 &&
        t.lossroll <= 1 &&
        t.npc.traitperf <= 99
      ) {
        text('         \t');
        t.npc.traitperf += 1;
        text('         ');
      }
      text(' \t\t \t\t');
      t.npc.qtech = t.npc.tech;
      text('     ');
    }
    text(' \t \t \t');
    if (t.npc.title === 4 && s.nurkids >= 1) {
      text(' \t\t');
      t.job = random(1, 6);
      text(' \t\t \t\t');
      if (t.npc.dayblock === 0 || t.npc.dayblock === 999) {
        text('         \t');
        t.job -= 6;
        text('         ');
      }
      text('                  ');
      if (s.nurq.war <= 99 && t.job <= 3 && (t.npc.ranged >= 60 || t.npc.melee >= 60)) {
        text('         \t');
        s.nurq.war += 3;
        text('         ');
      }
      text('         ');
      if (s.nurq.war <= 99 && t.job <= 3 && (t.npc.ranged >= 90 || t.npc.melee >= 90)) {
        text('         \t');
        s.nurq.war += 2;
        text('         ');
      }
      text(' \t\t');
      if (s.nurq.war >= 1 && t.job <= 3 && (t.npc.ranged <= 24 || t.npc.melee <= 24)) {
        text('         \t');
        s.nurq.war -= 1;
        text('         ');
      }
      text('              ');
      if (s.nurq.phys <= 99 && t.job <= 3 && (t.npc.dex >= 60 || t.npc.str >= 60)) {
        text('       \t');
        s.nurq.phys += 3;
        text('       ');
      }
      text('       ');
      if (s.nurq.phys <= 99 && t.job <= 3 && (t.npc.dex >= 90 || t.npc.str >= 90)) {
        text('       \t');
        s.nurq.phys += 2;
        text('       ');
      }
      text('       ');
      if (s.nurq.phys >= 1 && t.job <= 3 && (t.npc.str <= 24 || t.npc.dex <= 24)) {
        text('       \t');
        s.nurq.phys -= 1;
        text('       ');
      }
      text('              ');
      if (s.nurq.cor <= 99 && t.job <= 3 && t.npc.likesadist >= 60) {
        text('       \t');
        s.nurq.cor += 3;
        text('       ');
      }
      text('       ');
      if (s.nurq.cor >= 1 && t.job <= 3 && (t.npc.likesadist <= 14 || t.npc.traitpure >= 75)) {
        text('       \t');
        s.nurq.cor -= 1;
        text('       ');
      }
      text('              ');
      if (s.nurq.will <= 99 && t.job <= 3 && t.npc.willpower >= 60) {
        text('       \t');
        s.nurq.will += 3;
        text('       ');
      }
      text('       ');
      if (s.nurq.will >= 1 && t.job <= 3 && (t.npc.willpower <= 14 || t.npc.traitsub >= 75)) {
        text('       \t');
        s.nurq.will -= 1;
        text('       ');
      }
      text('              ');
      if (s.nurq.dis <= 99 && t.job <= 3 && t.npc.discipline >= 60) {
        text('       \t');
        s.nurq.dis += 3;
        text('       ');
      }
      text('       ');
      if (s.nurq.dis >= 1 && t.job <= 3 && t.npc.discipline <= 24) {
        text('       \t');
        s.nurq.dis -= 1;
        text('       ');
      }
      text('              ');
      if (s.nurq.int <= 99 && t.job <= 3 && t.npc.int >= 60) {
        text('       \t');
        s.nurq.int += 3;
        text('       ');
      }
      text('       ');
      if (s.nurq.int <= 99 && t.job <= 3 && t.npc.int >= 90) {
        text('       \t');
        s.nurq.int += 2;
        text('       ');
      }
      text('       ');
      if (s.nurq.int >= 1 && t.job <= 3 && t.npc.int <= 24) {
        text('       \t');
        s.nurq.int -= 1;
        text('       ');
      }
      text('              ');
      if (s.nurq.edu <= 99 && t.job <= 3 && (t.npc.aca >= 60 || t.npc.tech >= 60)) {
        text('      \t ');
        s.nurq.edu += 3;
        text('       ');
      }
      text('       ');
      if (s.nurq.edu <= 99 && t.job <= 3 && (t.npc.aca >= 90 || t.npc.tech >= 90)) {
        text('       \t');
        s.nurq.edu += 2;
        text('       ');
      }
      text('       ');
      if (s.nurq.edu >= 1 && t.job <= 3 && (t.npc.aca <= 24 || t.npc.tech <= 24)) {
        text('       \t');
        s.nurq.edu -= 1;
        text('       ');
      }
      text('              ');
      if (s.nurq.sur <= 99 && t.job <= 3 && t.npc.survival >= 60) {
        text('       \t');
        s.nurq.sur += 3;
        text('       ');
      }
      text('       ');
      if (s.nurq.sur <= 99 && t.job <= 3 && t.npc.survival >= 90) {
        text('       \t');
        s.nurq.sur += 2;
        text('       ');
      }
      text('       ');
      if (s.nurq.sur >= 1 && t.job <= 3 && t.npc.survival <= 24) {
        text('       \t');
        s.nurq.sur -= 1;
        text('       ');
      }
      text('     ');
    }
    text(' \t    ');
    if (t.npc.title === 5 && t.npc.bondage <= 0) {
      text('       ');
      t.crawlload = 0;
      text('       ');
      t.puwear = 0;
      text('       ');
      t.owear = 0;
      text('       ');
      t.awear = 0;
      text('       ');
      t.menuse = 0;
      text('       ');
      t.femuse = 0;
      text('              ');
      for (t.testnpc of values(t.crawlerusers)) {
        text('           ');
        if (t.testnpc.state >= 1 && t.testnpc.usecrawl === 1 && t.testnpc.age >= 18 && t.testnpc.girlid !== 353) {
          text('               ');
          if (
            t.testnpc.likesadist >= 50 ||
            t.testnpc.traitperv >= 51 ||
            t.testnpc.traitnymfo >= 70 ||
            (t.testnpc.sex === 1 && t.testnpc.likesadist >= 25)
          ) {
            text('                   ');
            t.crawlload += 3;
            text('                                      ');
            if (t.testnpc.sex === 1) {
              text('                       ');
              if (t.lossroll === 1 || t.testnpc.likesadist >= 70) {
                text('                           ');
                t.puwear += 2;
                text('                       ');
              }
              text('                       ');
              if (t.testnpc.body >= 8) {
                text('                           ');
                t.puwear += 2;
                text('                       ');
              }
              text('                          ');
              if (t.testnpc.seximp === 1) {
                text('                            ');
                t.puwear += 2;
                text('                           ');
                if (t.testnpc.likesadist >= 80) {
                  t.puwear += 3;
                }
                text('                       ');
              }
              text('                       ');
              t.menuse += 1;
              text('                       ');
              t.crawlload += 1;
              text('                       ');
              if (t.lossroll === 2) {
                text('                           ');
                t.awear += 1;
                text('                       ');
              }
              text('                       ');
              t.puwear += 3;
              text('                       ');
              t.owear += 2;
              text('                       ');
              if (t.testnpc.masterlove <= 19) {
                text('                           ');
                t.testnpc.masterlove += 2;
                text('                       ');
              }
              text('                       ');
              if (t.testnpc.masterlove <= 59) {
                text('                           ');
                t.testnpc.masterlove += 1;
                text('                       ');
              }
              text('                       ');
              if (t.testnpc.masterlove <= 59 && t.testnpc.likesadist >= 60) {
                text('                           ');
                t.testnpc.masterlove += 1;
                text('                       ');
              }
              text('                       ');
              t.testnpc.happiness += 1;
              text('                       ');
              if (t.npc.warfame >= 300 || t.npc.prostscore >= 100 || t.npc.prest >= 50) {
                text('                       ');
                t.testnpc.happiness += 1;
                text('                         ');
                if (t.testnpc.masterlove <= 59) {
                  text('                           ');
                  t.testnpc.masterlove += 1;
                  text('                         ');
                }
                text('                       ');
              }
              text('                       ');
              t.testnpc.arousal = 2;
              text('                   ');
            } else {
              text('                                              ');
              t.femuse += 1;
              text('                       ');
              if (t.lossroll === 1) {
                text('                           ');
                t.puwear += 1;
                text('                       ');
              }
              text('                       ');
              t.owear += 3;
              text('                       ');
              if (t.testnpc.masterlove <= 19) {
                text('                           ');
                t.testnpc.masterlove += 2;
                text('                       ');
              }
              text('                       ');
              if (t.testnpc.masterlove <= 59) {
                text('                           ');
                t.testnpc.masterlove += 1;
                text('                       ');
              }
              text('                       ');
              if (t.testnpc.masterlove <= 59 && t.testnpc.likesadist >= 60) {
                text('                           ');
                t.testnpc.masterlove += 1;
                text('                       ');
              }
              text('                       ');
              t.testnpc.happiness += 1;
              text('                       ');
              t.testnpc.arousal = 2;
              text('                       ');
              if (t.npc.warfame >= 300 || t.npc.prest >= 50) {
                text('                         ');
                t.testnpc.happiness += 2;
                text('                         ');
                if (t.testnpc.masterlove <= 59) {
                  text('                           ');
                  t.testnpc.masterlove += 1;
                  text('                         ');
                }
                text('                       ');
              }
              text('                   ');
            }
            text('               ');
          }
          text('           ');
        }
        text('       ');
      }
      text('       ');
      if (t.crawlers >= 2) {
        text('         ');
        t.crawlload /= t.crawlers;
        text('         ');
        t.owear /= t.crawlers;
        text('         ');
        t.puwear /= t.crawlers;
        text('        ');
      }
      text('       ');
      if (t.npc.likesadist <= 19) {
        text('           ');
        t.npc.happiness -= 2;
        text('       ');
      }
      text('       ');
      if (t.npc.likesadist <= 39) {
        text('           ');
        t.npc.happiness -= 2;
        text('       ');
      }
      text('       ');
      if (t.npc.likesadist <= 29) {
        text('           ');
        t.npc.masterlove -= 1;
        text('       ');
      }
      text('       ');
      if (t.npc.willpower >= 10 && t.npc.likesadist <= 29) {
        text('           ');
        t.npc.scarefactor += 1;
        text('           ');
        t.npc.masterlove -= 1;
        text('       ');
      }
      text('       ');
      if (t.npc.likesadist >= 70) {
        text('           ');
        t.npc.happiness += 2;
        text('       ');
      }
      text('       ');
      t.owear = Math.round(t.owear);
      text('       ');
      t.puwear = Math.round(t.puwear);
      text('       ');
      t.awear = Math.round(t.awear);
      text('       ');
      t.crawlload = Math.round(t.crawlload);
      text('                     ');
      if (t.npc.belted >= 1) {
        text('       ');
        t.puwear = 0;
        text('       ');
        t.awear = 0;
        text('       ');
      }
      text('       ');
      if (t.owear >= 1) {
        text('       \t');
        t.npc.oralwear += t.owear;
        text('       ');
      }
      text('       ');
      if (t.puwear >= 1) {
        text('       \t');
        t.npc.pussywear += t.puwear;
        text('       ');
      }
      text('       ');
      if (t.awear >= 1) {
        text('       \t');
        t.npc.analwear += t.awear;
        text('       ');
      }
      text('       ');
      if (t.npc.hunger <= 40) {
        text('       \t');
        t.npc.hunger += t.menuse;
        text('       ');
      }
      text('       ');
      t.npc.humiliation += 2;
      text('       ');
      if (t.crawlload >= 7) {
        text('         ');
        t.npc.health -= 2;
        text('         ');
        t.npc.oralwear += 1;
        text('         ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.npc,
            'maxstamina',
            t.lossroll100 <= 20 && t.crawlload >= 10 && t.npc.maxstamina <= 99,
            t.crawlload >= 10,
            t.npc.maxstamina,
            100,
          )
        ) {
          text('\t\t\t');
          t.npc.maxstamina += 1;
        }
        text('       ');
      }
      text('       ');
      if (t.npc.pussywear >= 90 && t.crawlload >= 5 && t.npc.health >= 10) {
        text('       \t');
        t.npc.health -= 7;
        text('       ');
      }
      text('       ');
      t.npc.defcount -= 1;
      text('       ');
      if (t.npc.masterlove <= 59 && t.npc.likesadist <= 79 && t.npc.afraid <= 9) {
        text('       \t');
        t.npc.afraid += 1;
        text('       ');
      }
      text('              ');
      if (t.npc.analvirgin === true && t.awear >= 1) {
        t.npc.analvirgin = false;
      }
      text('       ');
      if (t.npc.virgin === true && t.puwear >= 1) {
        t.npc.virgin = false;
      }
      text('       ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'oralxp',
          t.owear >= 3 && t.npc.oralxp <= 99 && t.lossroll <= 3,
          t.owear >= 3,
          t.npc.oralxp,
          100,
        )
      ) {
        t.npc.oralxp += 1;
      }
      text('        ');
      if (t.owear >= 4 && t.npc.deepxp <= 79) {
        t.npc.deepxp += 1;
      }
      text('        ');
      if (t.awear >= 3 && t.npc.analxp <= 99) {
        t.npc.analxp += 1;
      }
      text('        ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'pussyxp',
          t.puwear >= 3 && t.npc.pussyxp <= 99 && t.lossroll <= 2,
          t.puwear >= 3,
          t.npc.pussyxp,
          100,
        )
      ) {
        t.npc.pussyxp += 1;
      }
      text('               ');
      if (
        t.npc.likesadist <= 29 &&
        t.npc.traitperv <= 50 &&
        t.lossroll <= 3 &&
        t.npc.traitjaded <= 99 &&
        (t.owear >= 2 || t.pwear >= 2 || t.awear >= 1)
      ) {
        text('       ');
        t.npc.traitjaded += 1;
        text('       ');
      }
      text('       ');
      if (
        t.npc.likesadist <= 29 &&
        t.npc.traitperv <= 50 &&
        t.lossroll <= 3 &&
        t.npc.hate <= 15 &&
        t.npc.masterlove <= 74 &&
        t.npc.hate >= 0 &&
        (t.owear >= 1 || t.pwear >= 1 || t.awear >= 1)
      ) {
        text('       ');
        t.npc.hate += 1;
        text('       ');
      }
      text('                     ');
      if (s.npc.av23.state >= 1 && s.npc.av23.likesadist <= 79 && (t.npc.girlid === 217 || t.npc.girlid === 218)) {
        text('       ');
        s.npc.av23.masterlove -= 2;
        text('       ');
      }
      text('              ');
      t.tstam = t.crawlload;
      text('       ');
      t.tstam *= 1.3;
      text('       ');
      t.tstam = Math.round(t.tstam);
      text('       ');
      if (t.tstam >= 1 && t.npc.tempstamina >= 5) {
        text('       \t');
        t.npc.tempstamina -= t.tstam;
        text('       \t');
        if (t.npc.tempstamina <= 2) {
          text('       \t\t');
          t.npc.tempstamina = 3;
          text('       \t');
        }
        text('       ');
      }
      text('     ');
    }
    text('      \t   ');
    if (
      t.npc.title === 7 &&
      t.npc.bondage <= 0 &&
      t.npc.happiness >= 10 &&
      t.npc.dayblock !== 25 &&
      t.npc.dayblock !== 26 &&
      t.npc.health >= 1
    ) {
      text('     ');
      t.happgain = 0;
      text('     ');
      t.flair = 0;
      text('     ');
      if (s.headchef <= 19) {
        text('     \t');
        t.happgain -= 1;
        text('     ');
      }
      text('     ');
      if (s.headchef >= 50) {
        text('     \t');
        t.happgain += 1;
        text('     \t');
        t.flair += 1;
        text('     ');
      }
      text('     ');
      if (s.headchef >= 75) {
        text('     \t');
        t.happgain += 1;
        text('     \t');
        t.flair += 1;
        text('     ');
      }
      text('     ');
      if (s.headchef >= 110) {
        text('     \t');
        t.happgain += 2;
        text('     \t');
        t.flair += 2;
        text('     ');
      }
      text('     ');
      if (s.pantryskill >= 60) {
        text('     \t');
        t.flair += 1;
        text('     ');
      }
      text('     ');
      if (s.pantryskill >= 90) {
        text('     \t');
        t.flair += 1;
        text('     ');
      }
      text('     ');
      if (s.pantryskill >= 120) {
        text('     \t');
        t.flair += 1;
        text('     ');
      }
      text('     ');
      if (s.lux === 0 && t.flair >= 1) {
        text('     \t');
        t.flair -= 1;
        text('     ');
      }
      text('     ');
      if (s.lux === 1) {
        text('     \t');
        t.happgain += 1;
        text('     ');
      }
      text('     ');
      if (s.lux === 2) {
        text('     \t');
        t.happgain += 1;
        text('     \t');
        t.flair += 1;
        text('     ');
      }
      text('     ');
      if (s.lux === 3) {
        text('     \t');
        t.happgain += 1;
        text('     \t');
        t.flair += 2;
        text('     ');
      }
      text('     ');
      t.maidch = t.maidz;
      text('     ');
      t.maidch *= 10;
      text('     ');
      t.maidch -= t.npceats;
      text('     ');
      if (t.maidch < 0) {
        text('     \t');
        t.maidpen = true;
        text('     \t');
        t.happgain -= 1;
        text('     \t');
        t.flair -= 1;
        text('     ');
      }
      text('          ');
      if (t.npc.dayblock >= 1 && t.npc.dayblock !== 999) {
        text('     \t');
        t.happgain *= 0.5;
        text('     ');
      }
      text('           \t');
      if (
        t.npc.discipline >= 50 &&
        t.npc.happiness >= 50 &&
        t.npc.willpower >= 25 &&
        t.lossroll === 4 &&
        t.npc.traitperf <= 99
      ) {
        text('     \t');
        t.npc.traitperf += 1;
        text('     ');
      }
      text('     ');
      t.happgain = Math.round(t.happgain);
      text('     ');
      for (t.eat of values(s.npc)) {
        text('     \t');
        if (t.eat.foods >= 2 && t.eat.state === 1 && t.eat.bondage === 0 && t.eat.health >= 1) {
          text('     \t\t');
          t.eat.happiness += t.happgain;
          text('     \t');
        }
        text('     ');
      }
      text('   ');
    }
    text('      ');
    if (t.npc.title === 3) {
      text(' ');
      if (t.npc.med >= 40 && t.npc.masterlove >= 25 && t.npc.health >= 1) {
        s.masterhealth += 5;
      }
      text(' ');
      if (s.qtech >= 50 && s.ownsmith >= 1) {
        text(' ');
        if (s.ownpadded === true && s.paddedsoak <= 2) {
          s.paddedsoak += 1;
        }
        text(' ');
        if (s.ownleather === true && s.leathersoak <= 9) {
          s.leathersoak += 1;
        }
        text(' ');
        if (s.ownhleather === true && s.hleathersoak <= 13) {
          s.hleathersoak += 1;
        }
        text(' ');
        if (s.owncombat === true && s.combatsoak <= 20) {
          s.combatsoak += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.qtech >= 80) {
        text(' ');
        if (s.ownsmith >= 1) {
          text(' ');
          if (s.ownduraplate === true && s.durasoak <= 34 && s.cash >= 80) {
            s.durasoak += 1;
            s.cash -= 80;
          }
          text(' ');
          if (s.ownweave === true && s.weavesoak <= 22 && s.cash >= 60) {
            s.weavesoak += 1;
            s.cash -= 60;
          }
          text(' ');
          if (s.ownstealth === true && s.stealthsoak <= 18 && s.cash >= 80) {
            s.stealthsoak += 1;
            s.cash -= 80;
          }
          text(' ');
        }
        text(' ');
        if (s.ownwega === true && s.wegasoak <= 39 && s.nanites >= 300 && s.durasteel >= 2 && s.ownlab >= 1) {
          text(' ');
          s.wegasoak = 43;
          text(' ');
          s.nanites -= 300;
          text(' ');
          s.durasteel -= 2;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('       ');
    if (
      t.npc.title === 8 &&
      t.npc.bondage <= 0 &&
      t.npc.happiness >= 10 &&
      t.npc.dayblock !== 25 &&
      t.npc.dayblock !== 26 &&
      t.npc.health >= 1 &&
      t.npc.med >= 25
    ) {
      text('   ');
      t.nursepoints = t.npc.discipline;
      text('   ');
      t.nursepoints /= 10;
      text('   ');
      if (t.npc.dayblock >= 1 && t.npc.dayblock !== 999) {
        text('   \t');
        t.nursepoints /= 2;
        text('   ');
      }
      text('   ');
      t.nursepoints = Math.round(t.nursepoints);
      text('   ');
      t.h = t.npc.med;
      text('   ');
      t.h /= 8;
      text('   ');
      t.h = Math.round(t.h);
      text('   ');
      t.tests = t.nursepoints;
      text('   ');
      if (s.masterhealth < s.mastermaxhealth && s.cash >= 5) {
        text('   ');
        s.masterhealth += t.h;
        text('   ');
        t.nursepoints -= 1;
        text('   ');
        s.cash -= 5;
        text('   ');
      }
      text('        ');
      if (
        t.npc.discipline >= 50 &&
        t.npc.happiness >= 50 &&
        t.npc.willpower >= 25 &&
        t.lossroll === 4 &&
        t.npc.traitperf <= 99
      ) {
        text('  \t');
        t.npc.traitperf += 1;
        text('  ');
      }
      text('  ');
      for (t.heal of values(t.patients)) {
        text('  \t');
        if (
          t.heal.toughness > t.heal.health ||
          t.heal.pussywear >= 20 ||
          t.heal.analwear >= 20 ||
          t.heal.oralwear >= 20
        ) {
          text('     \t');
          if (t.nursepoints >= 1 && t.heal.state >= 1 && s.cash >= 5) {
            text('         \t');
            if (t.heal.toughness > t.heal.health) {
              text('           \t\t');
              t.heal.health += t.h;
              text('           \t');
            }
            text('            ');
            t.nursepoints -= 1;
            text('           \t');
            s.cash -= 5;
            text('           \t');
            if (t.heal.pussywear >= 20 && s.ownointment >= 1) {
              text('             \t');
              t.heal.pussywear -= 20;
              text('             \t');
              s.ownointment -= 1;
              text('           \t');
            }
            text('           \t');
            if (t.heal.oralwear >= 20 && s.ownointment >= 1) {
              text('             \t');
              t.heal.oralwear -= 20;
              text('             \t');
              s.ownointment -= 1;
              text('           \t');
            }
            text('           \t');
            if (t.heal.analwear >= 20 && s.ownointment >= 1) {
              text('             \t');
              t.heal.analwear -= 20;
              text('             \t');
              s.ownointment -= 1;
              text('           \t');
            }
            text('         ');
          }
          text('       ');
        }
        text('     ');
      }
      text('   ');
    }
    text('       ');
  }
  t.npc = t.oldnpc;
}
