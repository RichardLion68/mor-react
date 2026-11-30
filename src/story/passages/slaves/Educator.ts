// Migrated from Twine passage "Educator" (tags: nobr).
import { either, random, s, setup, t, text, values } from '../../api';

export const meta = { name: 'Educator', tags: ['nobr'] };

export default function p_Educator() {
  t.slaveroll = random(1, 100);
  t.slaveroll2 = random(1, 100);
  t.templates = 0;
  t.pstress = 0;
  t.pstam = 0;
  if (t.npc.template1 === true) {
    t.templates += 1;
  }
  if (t.npc.template2 === true) {
    t.templates += 1;
  }
  if (t.npc.template3 === true) {
    t.templates += 1;
  }
  if (t.npc.template4 === true) {
    t.templates += 1;
  }
  if (t.npc.template5 === true) {
    t.templates += 1;
  }
  if (t.npc.template6 === true) {
    t.templates += 1;
  }
  if (t.npc.template7 === true) {
    t.templates += 1;
  }
  if (t.npc.template8 === true) {
    t.templates += 1;
  }
  if (t.npc.template9 === true) {
    t.templates += 1;
  }
  if (t.npc.template10 === true) {
    t.templates += 1;
  }
  if (t.npc.template11 === true) {
    t.templates += 1;
  }
  t.pstam += t.templates;
  t.pstam += t.templates;
  if (t.npc.traitpure <= 24) {
    t.pstress += 2;
    t.pstam += 2;
  }
  if (t.npc.edudom === true) {
    t.pstress += 1;
    t.pstam += 2;
  }
  if (t.npc.edusex === true) {
    t.pstress += 1;
    t.pstam += 2;
  }
  if (t.templates >= 5) {
    t.pstress += 1;
  }
  if (t.templates >= 6) {
    t.pstress += 1;
  }
  if (t.templates >= 7) {
    t.pstress += 1;
  }
  if (t.templates >= 8) {
    t.pstress += 1;
  }
  if (t.npc.traitwork >= 75) {
    t.pstam += 3;
  }
  if (t.npc.template1 === true) {
    t.pstam += 5;
  }
  if (t.npc.template2 === true) {
    t.pstam += 5;
  }
  if (t.npc.template7 === true) {
    t.pstam += 2;
  }
  if (t.npc.template9 === true) {
    t.pstam += 2;
  }
  t.skill = t.npc.int;
  t.skill += t.npc.discipline;
  t.skill /= 2;
  if (t.npc.traitwork >= 80) {
    t.skill += 10;
  }
  if (t.npc.traitdom >= 55) {
    t.skill += 10;
  }
  if (t.npc.warfame >= 50) {
    t.skill += 1;
  }
  if (t.npc.warfame >= 150) {
    t.skill += 5;
  }
  if (t.npc.warfame >= 500) {
    t.skill += 4;
  }
  if (t.npc.warfame >= 1000) {
    t.skill += 10;
  }
  if (t.npc.age >= 35) {
    t.skill += 10;
  }
  if (t.npc.age <= 20) {
    t.skill -= 5;
  }
  if (t.npc.masterlove >= 90) {
    t.skill += 5;
  } else if (t.npc.masterlove <= 39) {
    t.skill -= 5;
  } else if (t.npc.masterlove <= 19) {
    t.skill -= 25;
  }
  t.skill -= t.slaveroll;
  t.assigned = -6;
  t.npc.tempstamina -= t.templates * 2;
  for (t.slave of values(s.npc)) {
    text('  ');
    if (
      t.slave.assigned === t.npc.actnpc &&
      t.slave.bondage <= 0 &&
      t.slave.health >= 1 &&
      t.slave.dayblock !== 25 &&
      t.slave.dayblock !== 26 &&
      t.slave.state >= 1 &&
      t.slave.girlid !== 353 &&
      t.slave.busy !== 5
    ) {
      text('  ');
      if (
        setup.raanaModuleEnabledV16146('child_development') &&
        setup.raanaExpandedEnabledV1677('katana') &&
        t.npc.traitrel === 9 &&
        t.slave.mychild === true
      ) {
        text(' ');
        setup.raanaNitoEducation(t.npc, t.slave);
        text(' ');
      }
      text(' ');
      t.assigned += 2;
      text(' ');
      t.away = 0;
      text(' ');
      delete t.kinblock;
      text(' ');
      delete t.edusexblock;
      text(' ');
      t.slaveroll = random(1, 100);
      text(' ');
      t.slaveroll2 = random(1, 100);
      text('  ');
      if (t.npc.girlid === 214 || t.npc.girlid === 362 || t.npc.girlid === 1 || t.npc.girlid === 42) {
        text(' ');
        if (t.slave.girlid === 1 || t.slave.girlid === 42 || t.slave.girlid === 362 || t.slave.girlid === 214) {
          t.kinblock = true;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (t.npc.girlid === 217 || t.npc.girlid === 218 || t.npc.girlid === 23) {
        text(' ');
        if (t.slave.girlid === 217 || t.slave.girlid === 23 || t.slave.girlid === 218) {
          t.kinblock = true;
        }
        text(' ');
      }
      text('  ');
      if ((t.slave.girlid === 18 && t.npc.girlid === 19) || (t.npc.girlid === 18 && t.slave.girlid === 19)) {
        t.kinblock = true;
      }
      text('  ');
      if (t.slave.status >= 3 && t.slave.willpower >= 5 && t.slave.likesadist <= 39) {
        t.edusexblock = true;
        text(' ');
      }
      text('  ');
      if (
        t.slave.status >= 3 &&
        t.slave.sex === 1 &&
        t.slave.traitrela !== 100 &&
        t.npc.sex === 0 &&
        t.npc.beauty >= 40
      ) {
        text(' ');
        delete t.edusexblock;
        text(' ');
      }
      text('  ');
      if (
        t.slave.status >= 3 &&
        t.slave.sex === 0 &&
        t.slave.traitrela !== 100 &&
        t.npc.sex === 0 &&
        t.npc.beauty >= 40 &&
        t.slave.lesbian >= 40
      ) {
        text(' ');
        delete t.edusexblock;
        text(' ');
      }
      text('  ');
      if (t.slave.sex === 0 && t.npc.sex === 0 && t.npc.likesadist <= 79 && t.npc.lesbian <= 39) {
        text(' ');
        t.edusexblock = true;
        text(' ');
      }
      text('  ');
      if (t.slave.age <= 17) {
        text(' ');
        t.kinblock = true;
        text(' ');
      }
      text('  ');
      if (t.slave.sex === 1 && t.npc.sex === 1) {
        text(' ');
        t.edusexblock = true;
        text(' ');
      }
      text('  ');
      if (t.slave.dayblock >= 1 && t.slave.dayblock !== 999) {
        text(' ');
        t.away = 20;
        text(' ');
      }
      text(' ');
      if (t.slave.dayblock === 25 || t.slave.dayblock === 26 || (t.slave.dayblock >= 390 && t.slave.dayblock <= 650)) {
        text(' ');
        t.away = 999;
        text(' ');
        t.edusexblock = true;
        text(' ');
      }
      text('  ');
      t.ransex = random(1, 6);
      text(' ');
      if (t.npc.likesadist >= 80) {
        t.ransex -= 1;
      }
      text(' ');
      if (t.slave.beauty <= 9) {
        t.ransex += 1;
      }
      text(' ');
      if (t.slave.beauty <= 19) {
        t.ransex += 1;
      }
      text(' ');
      if (t.slave.beauty <= 29) {
        t.ransex += 1;
      }
      text(' ');
      if (t.slave.beauty >= 65) {
        t.ransex -= 1;
      }
      text(' ');
      if (t.slave.beauty >= 75) {
        t.ransex -= 1;
      }
      text(' ');
      if (t.slave.beauty >= 100) {
        t.ransex -= 1;
      }
      text('  ');
      if (t.kinblock !== true && t.npc.edusex === true && t.edusexblock !== true && t.ransex <= 3) {
        text('  ');
        if (t.npc.sex === 1 && t.slave.sex === 0) {
          text(' ');
          if (t.slave.oralxp <= 99) {
            t.slave.oralxp += 1;
          }
          text(' ');
          t.slave.oralwear += either(5, 15, 2, 6);
          text(' ');
          if (t.slave.beauty >= 100) {
            t.slave.oralwear += 3;
          }
          text(' ');
        }
        text('  ');
        if (t.npc.sex === 1 && t.slave.sex === 0 && (t.slave.belted <= 0 || t.slave.belted === undefined)) {
          text(' ');
          if (t.slave.pussyxp <= 99) {
            t.slave.pussyxp += 1;
            text(' ');
            if (t.npc.seximp === 1) {
              t.slave.pussyxp += 1;
              t.slave.pussywear += 5;
            }
          }
          text(' ');
          t.slave.virgin = false;
          t.slave.pussywear += either(15, 20, 9, 5, 5, 6);
          if (t.slave.beauty >= 100) {
            t.slave.pussywear += 5;
          }
          text(' ');
        }
        text('  ');
        if (
          t.npc.sex === 1 &&
          t.slave.sex === 0 &&
          t.npc.likesadist >= 90 &&
          t.lossroll <= 4 &&
          (t.slave.belted <= 0 || t.slave.belted === undefined)
        ) {
          text(' ');
          if (t.slave.analxp <= 99) {
            t.slave.analxp += 1;
            if (t.npc.seximp === 1) {
              t.slave.analxp += 1;
              t.slave.analwear += 5;
            }
          }
          text(' ');
          t.slave.analvirgin = false;
          text(' ');
          t.slave.analwear += either(15, 25, 9, 5, 5, 6);
          text(' ');
        }
        text('  ');
        if (t.npc.sex === 0 && t.slave.sex === 0) {
          text(' ');
          if (t.slave.oralxp <= 99) {
            t.slave.oralxp += 1;
          }
          text(' ');
          t.slave.oralwear += either(15, 20, 9, 5, 5, 6);
          text(' ');
        }
        text('  ');
        if (t.npc.sex === 0 && t.slave.sex === 0 && (t.ransex === 3 || t.ransex === 0)) {
          text(' ');
          if (t.slave.pussyxp <= 69) {
            t.slave.pussyxp += 1;
          }
          text(' ');
          t.slave.pussywear += either(5, 10, 9, 5, 5, 6);
          text(' ');
        }
        text('  ');
        if (t.slave.sex === 0 && t.slave.kissingxp <= 99 && t.lossroll <= 2) {
          text(' ');
          t.slave.kissingxp += 1;
          text(' ');
        }
        text('  ');
        if (t.slave.likesadist <= 39 && t.slave.sex === 0) {
          text(' ');
          if (t.slave.happiness >= 10) {
            t.slave.happiness -= 2;
          }
          text(' ');
          if (t.slave.scarefactor <= 9) {
            t.slave.scarefactor += 1;
          }
          text(' ');
          if (t.slave.masterlove >= 10) {
            t.slave.masterlove -= 1;
          }
          text(' ');
          t.slave.humiliation += 3;
          text(' ');
          if (t.slave.traitvanilla >= 1) {
            t.slave.happiness -= 2;
            t.slave.masterlove -= 1;
          }
          text(' ');
          if (t.slave.traitshame >= 75) {
            t.slave.happiness -= 2;
            t.slave.masterlove -= 1;
          }
          text(' ');
        }
        text('  ');
        if (t.slave.likesadist >= 10 && t.slave.sex === 1 && t.npc.sex === 0 && t.npc.beauty >= 40) {
          if (t.slave.pussyxp <= 89) {
            t.slave.pussyxp += 1;
          }
          if (t.slave.happiness < 80) {
            t.slave.happiness += 1;
          }
        }
        text('  ');
        if (t.slave.sex === 0 && t.slave.beauty >= 60 && t.npc.sex === 1 && t.npc.traitatt >= 96) {
          text(' ');
          t.npc.traitatt -= 1;
          text(' ');
        }
        text('  ');
        if (t.slave.likesadist <= 59 && t.lossroll <= 2 && t.npc.likesadist >= 70) {
          text(' ');
          t.slave.likesadist += 1;
          text(' ');
        }
        text('  ');
        if (t.slave.traitvanilla >= 1 && t.lossroll <= 2 && t.npc.traitvanilla <= 0 && t.npc.likesadist >= 60) {
          text(' ');
          t.slave.traitvanilla -= 1;
          text(' ');
        }
        text('  ');
        if (t.npc.happiness <= 79) {
          t.npc.happiness += 1;
        }
        text(' ');
        if (t.npc.masterlove <= 59) {
          t.npc.masterlove += 1;
        }
        text(' ');
        if (t.npc.masterlove <= 69 && t.npc.likesadist >= 40) {
          t.npc.masterlove += 1;
        }
        text(' ');
      }
      text('   ');
      if (t.assigned >= 4) {
        text(' ');
        t.testeduskill = t.skill;
        text(' ');
        t.skill -= t.assigned;
        text(' ');
        t.testeduskill2 = t.skill;
        text(' ');
      }
      text('  ');
      if (t.npc.edudom === true) {
        text(' ');
        if (t.slave.status >= 4) {
          t.slaveroll += 7;
        }
        text(' ');
        if (t.slave.willpower >= 80) {
          t.slaveroll += 3;
        }
        text(' ');
        if (t.slave.willpower <= 14) {
          t.slaveroll -= 3;
        }
        text(' ');
        if (t.npc.traitbrat >= 51 && t.npc.willpower > t.slave.willpower) {
          t.slaveroll -= 3;
        }
        text(' ');
        if (t.slave.traitun >= 75) {
          t.slaveroll += t.slave.traitun;
        }
        text(' ');
        if (t.npc.willpower > t.slave.willpower && t.slaveroll <= 13) {
          text(' ');
          t.slave.willpower -= 1;
          text(' ');
          if (t.slaveroll <= 5 && t.slave.traitsub <= 99) {
            t.slave.traitsub += 1;
          }
        }
        text(' ');
        if (t.slaveroll <= 6 && t.slave.traitpure >= 51) {
          t.slave.traitpure -= 1;
        }
        text(' ');
        if (
          t.slaveroll2 <= 25 &&
          t.slave.happiness >= 21 &&
          t.npc.willpower > t.slave.willpower &&
          (t.slave.traitpure >= 75 || t.npc.kind <= 39 || t.slave.likesadist <= 39)
        ) {
          t.slave.happiness -= 2;
        }
        text(' ');
      }
      text('    ');
      if (t.slave.discipline < t.npc.discipline && t.slave.discipline < 100) {
        text(' ');
        t.di = t.npc.discipline;
        text(' ');
        t.di -= t.slave.discipline;
        text(' ');
        t.di -= t.slaveroll2;
        text('  ');
        if (t.npc.traitsky >= -1000 || t.npc.girlid === 50) {
          t.di += 5;
        }
        text(' ');
        if (t.di >= 1) {
          t.slave.discipline += 1;
        }
        text(' ');
      }
      text('   ');
      if (t.npc.traitpure >= 75 && t.slave.willpower < t.npc.willpower && t.lossroll === 3 && t.slave.likesadist >= 1) {
        text(' ');
        t.slave.likesadist -= 1;
        text(' ');
      }
      text('   ');
      t.slave.stress += t.pstress;
      text(' ');
      if (t.slave.girlid === 10) {
        t.averilstam1 = t.slave.tempstamina;
      }
      text('  ');
      t.slave.tempstamina -= t.pstam;
      text(' ');
      if (t.slave.girlid === 10) {
        t.averilstam2 = t.slave.tempstamina;
      }
      text('  ');
      t.skill2 = t.skill;
      text('  ');
      if (t.templates <= 1) {
        t.skill2 += 10;
      }
      text(' ');
      if (t.templates >= 3) {
        t.skill2 -= 10;
      }
      text(' ');
      if (t.templates >= 4) {
        t.skill2 -= 15;
      }
      text(' ');
      if (t.templates >= 5) {
        t.skill2 -= 15;
      }
      text(' ');
      if (t.templates >= 6) {
        t.skill2 -= 15;
      }
      text(' ');
      if (t.templates >= 7) {
        t.skill2 -= 15;
      }
      text(' ');
      if (t.templates >= 8) {
        t.skill2 -= 15;
      }
      text(' ');
      if (t.templates >= 9) {
        t.skill2 -= 15;
      }
      text(' ');
      if (t.templates >= 10) {
        t.skill2 -= 15;
      }
      text('  ');
      if (t.slave.tempstamina <= 9) {
        t.skill2 -= 20;
      }
      text(' ');
      if (t.slave.tempstamina <= 4) {
        t.skill2 -= 20;
      }
      text(' ');
      if (t.npc.tempstamina <= 9) {
        t.skill2 -= 20;
      }
      text(' ');
      if (t.npc.tempstamina <= 4) {
        t.skill2 -= 20;
      }
      text('  ');
      if (t.slave.stress >= 5) {
        t.skill2 -= 20;
      }
      text(' ');
      if (t.slave.stress >= 8) {
        t.skill2 -= 20;
      }
      text(' ');
      delete t.charok;
      text('  ');
      if (t.away >= 1) {
        text(' ');
        t.skill2 -= t.away;
        text(' ');
      }
      text('  ');
      if (t.slave.bondage >= 1 || t.slave.health <= 0 || t.slave.tempstamina <= 0) {
        text(' ');
        t.skill2 -= 1000;
        text(' ');
      }
      text('  ');
      if (t.skill2 >= 1) {
        text('   ');
        if (t.npc.template1 === true) {
          text(' ');
          t.rangedroll = random(1, 130);
          text(' ');
          t.meleeroll = random(1, 130);
          text(' ');
          t.rangedroll -= t.slave.ranged;
          text(' ');
          t.meleeroll -= t.slave.melee;
          text(' ');
          if (t.npc.traitaggro <= 24) {
            t.rangedroll -= 20;
            t.meleeroll -= 20;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'melee',
              t.slave.melee < t.npc.melee && t.meleeroll >= 1 && t.slave.melee <= 129,
              t.slave.melee < t.npc.melee,
              t.slave.melee,
              130,
            )
          ) {
            t.slave.melee += 1;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'ranged',
              t.slave.ranged < t.npc.ranged && t.rangedroll >= 1 && t.slave.ranged <= 129,
              t.slave.ranged < t.npc.ranged,
              t.slave.ranged,
              130,
            )
          ) {
            t.slave.ranged += 1;
          }
          text(' ');
        }
        text('  ');
        if (t.npc.template2 === true) {
          text(' ');
          t.strroll = random(1, 100);
          text(' ');
          t.dexroll = random(1, 100);
          text(' ');
          t.stamroll = random(1, 130);
          text(' ');
          t.acroroll = random(1, 130);
          text(' ');
          t.strroll -= t.slave.str;
          text(' ');
          t.dexroll -= t.slave.dex;
          text(' ');
          t.stamroll -= t.slave.maxstamina;
          text(' ');
          t.acroroll -= t.slave.acro;
          text('  ');
          if (t.npc.traitsky >= -1000 || t.npc.girlid === 50) {
            text(' ');
            if (t.slave.str <= 99) {
              t.strroll += 5;
            }
            text(' ');
            if (t.slave.maxstamina <= 99) {
              t.stamroll += 5;
            }
            text(' ');
          }
          text('  ');
          if (t.slave.str >= 90 && t.slave.body <= 3) {
            t.strroll -= 20;
          }
          text(' ');
          if (t.slave.str >= 90 && t.slave.body <= 2) {
            t.strroll -= 20;
          }
          text(' ');
          if (t.slave.body <= 2) {
            t.strroll -= 20;
          }
          text(' ');
          if (t.slave.body <= 4) {
            t.strroll -= 10;
          }
          text(' ');
          if (t.slave.body >= 7) {
            t.strroll += 10;
          }
          text(' ');
          if (t.slave.body >= 8) {
            t.strroll += 20;
          }
          text('  ');
          if (t.slave.dex >= 90 && t.slave.body >= 4) {
            t.dexroll -= 20;
            t.acroroll -= 20;
          }
          text(' ');
          if (t.slave.body <= 2) {
            t.dexroll += 20;
          }
          text(' ');
          if (t.slave.body >= 4) {
            t.dexroll -= 10;
          }
          text(' ');
          if (t.slave.body >= 7) {
            t.dexroll -= 15;
          }
          text(' ');
          if (t.slave.body >= 8) {
            t.dexroll -= 30;
            t.acroroll -= 30;
          }
          text('  ');
          t.raanaStrAttemptV1564 = setup.raanaInheritedTrainingAttemptV1564(
            t.slave,
            'str',
            t.slave.str,
            130,
            t.slave.str < 130 && t.strroll >= 1,
            'educator',
          );
          text(' ');
          if (t.raanaStrAttemptV1564.success === true) {
            t.slave.str += 1;
            t.slave.str = setup.raanaInheritedClampV1564(t.slave, 'str', t.slave.str, 130);
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'dex',
              t.slave.dex < 130 && t.dexroll >= 1,
              true,
              t.slave.dex,
              130,
            )
          ) {
            t.slave.dex += 1;
          }
          text(' ');
          t.raanaStmAttemptV1564 = setup.raanaInheritedTrainingAttemptV1564(
            t.slave,
            'maxstamina',
            t.slave.maxstamina,
            120,
            t.slave.maxstamina < 120 && t.stamroll >= 1,
            'educator',
          );
          text(' ');
          if (t.raanaStmAttemptV1564.success === true) {
            t.slave.maxstamina += 1;
            t.slave.maxstamina = setup.raanaInheritedClampV1564(t.slave, 'maxstamina', t.slave.maxstamina, 120);
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'acro',
              t.slave.acro < t.npc.acro && t.acroroll >= 1,
              t.slave.acro < t.npc.acro,
              t.slave.acro,
              1000000,
            )
          ) {
            t.slave.acro += 1;
          }
          text('  ');
          if (t.npc.template1 === true) {
            text(' ');
            if (
              t.npc.traitbrawler >= 100 &&
              t.slave.traitbrawler <= 99 &&
              t.lossroll <= 2 &&
              t.slave.traitaggro >= 25
            ) {
              t.slave.traitbrawler += 1;
            }
            text(' ');
          }
          text('  ');
          if (t.npc.template1 === true) {
            text(' ');
            if (
              t.npc.traitwarrior >= 100 &&
              t.slave.traitwarrior <= 99 &&
              t.lossroll <= 1 &&
              t.slave.traitaggro >= 25
            ) {
              t.slave.traitwarrior += 1;
            }
            text(' ');
          }
          text(' ');
        }
        text('   ');
        if (t.npc.template3 === true) {
          text(' ');
          t.willroll = random(1, 130);
          text(' ');
          t.willroll -= t.slave.willpower;
          text('  ');
          t.willroll += setup.raanaNinaRoleBonusV1638(t.slave, 'willpower');
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'willpower',
              t.slave.willpower < t.npc.willpower && t.willroll >= 1,
              t.slave.willpower < t.npc.willpower,
              t.slave.willpower,
              1000000,
            )
          ) {
            t.slave.willpower += 1;
          }
          text('  ');
          if (t.slave.traitextro <= 99 && t.lossroll === 2 && t.slave.traitextro >= 25 && t.npc.traitextro >= 75) {
            t.slave.traitextro += 1;
          }
          text('  ');
          if (t.npc.traitpure >= 75 && t.lossroll === 1 && t.slave.traitpure >= 25 && t.slave.traitpure <= 99) {
            t.slave.traitpure += 1;
          }
          text(' ');
        }
        text('  ');
        if (t.npc.template4 === true) {
          text(' ');
          t.introll = random(1, 130);
          text(' ');
          t.introll -= t.slave.int;
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'int',
              t.slave.int < t.npc.int && t.introll >= 1 && t.slave.int <= 99,
              t.slave.int < t.npc.int,
              t.slave.int,
              100,
            )
          ) {
            t.slave.int += 1;
          }
          text(' ');
        }
        text('  ');
        if (t.npc.template5 === true) {
          text(' ');
          t.acaroll = random(1, 130);
          text(' ');
          t.techroll = random(1, 130);
          text(' ');
          t.adminroll = random(1, 130);
          text(' ');
          t.acaroll -= t.slave.aca;
          text(' ');
          t.techroll -= t.slave.tech;
          text(' ');
          t.adminroll -= t.slave.admin;
          text('  ');
          t.adminroll += setup.raanaNinaRoleBonusV1638(t.slave, 'admin');
          text(' ');
          if (t.npc.traitold >= 1) {
            t.acaroll += 25;
          }
          text('  ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'aca',
              t.slave.aca < t.npc.aca && t.acaroll >= 1 && t.slave.aca <= 129,
              t.slave.aca < t.npc.aca,
              t.slave.aca,
              130,
            )
          ) {
            t.slave.aca += 1;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'tech',
              t.slave.tech < t.npc.tech && t.techroll >= 1 && t.slave.tech <= 129,
              t.slave.tech < t.npc.tech,
              t.slave.tech,
              130,
            )
          ) {
            t.slave.tech += 1;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'admin',
              t.slave.admin < t.npc.admin && t.adminroll >= 1 && t.slave.admin <= 99,
              t.slave.admin < t.npc.admin,
              t.slave.admin,
              100,
            )
          ) {
            t.slave.admin += 1;
          }
          text('  ');
          if (
            t.npc.traitnerd >= 100 &&
            t.slave.traitnerd <= 99 &&
            t.slave.aca >= 80 &&
            t.slave.tech >= 80 &&
            t.lossroll <= 2 &&
            t.skill2 >= 30
          ) {
            t.slave.traitnerd += 1;
          }
          text(' ');
        }
        text('  ');
        if (t.npc.template6 === true) {
          text(' ');
          t.medroll = random(1, 130);
          text(' ');
          t.medroll -= t.slave.med;
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'med',
              t.slave.med < t.npc.med && t.medroll >= 1 && t.slave.med <= 129,
              t.slave.med < t.npc.med,
              t.slave.med,
              130,
            )
          ) {
            t.slave.med += 1;
          }
          text(' ');
        }
        text('  ');
        if (t.npc.template7 === true) {
          text(' ');
          t.singingcap = 80;
          text(' ');
          t.singingroll = random(1, 130);
          text(' ');
          if (t.slave.traitgstar >= 51) {
            text(' ');
            t.singingcap = 130;
            text(' ');
            t.singingroll += 25;
            text(' ');
          }
          text(' ');
          t.perroll = random(1, 130);
          text(' ');
          t.dancingroll = random(1, 130);
          text(' ');
          t.charroll = random(1, 130);
          text(' ');
          t.perroll -= t.slave.per;
          text(' ');
          t.dancingroll -= t.slave.dancing;
          text(' ');
          t.charroll -= t.slave.charisma;
          text(' ');
          if (t.slave.singing >= 0) {
            t.singingroll -= t.slave.singing;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'per',
              t.slave.per < t.npc.per && t.perroll >= 1 && t.slave.per <= 99,
              t.slave.per < t.npc.per,
              t.slave.per,
              100,
            )
          ) {
            t.slave.per += 1;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'dancing',
              t.slave.dancing < t.npc.dancing && t.dancingroll >= 1,
              t.slave.dancing < t.npc.dancing,
              t.slave.dancing,
              1000000,
            )
          ) {
            t.slave.dancing += 1;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'singing',
              t.slave.singing < t.singingcap && t.singingroll >= 1,
              t.slave.singing < t.singingcap,
              t.slave.singing,
              1000000,
            )
          ) {
            t.slave.singing += 1;
          }
          text('  ');
          if (t.npc.traitextro >= 75 && t.slave.happiness >= 60 && t.npc.template3 === true) {
            t.charok = true;
          }
          text(' ');
          if (t.npc.girlid === 352) {
            t.charok = true;
          }
          text('  ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'charisma',
              t.slave.charisma < t.npc.charisma && t.charroll >= 1 && t.slave.charisma <= 99 && t.charok === true,
              t.slave.charisma < t.npc.charisma && t.charok === true,
              t.slave.charisma,
              100,
            )
          ) {
            t.slave.charisma += 1;
          }
          text('  ');
          if (
            t.npc.traitextro >= 75 &&
            t.npc.traitstarlet >= 100 &&
            t.lossroll <= 1 &&
            t.slave.traitextro >= 75 &&
            t.npc.girlid !== 352 &&
            t.slave.traitstarlet <= 99
          ) {
            t.slave.traitstarlet += 1;
          }
          text(' ');
          if (t.npc.girlid === 352 && t.lossroll <= 1 && t.slave.traitstarlet <= 99) {
            t.slave.traitstarlet += 1;
          }
          text('  ');
        }
        text('  ');
        if (t.npc.template8 === true) {
          text(' ');
          t.relroll = random(1, 130);
          text(' ');
          t.devroll = random(1, 130);
          text(' ');
          t.relroll -= t.slave.devotion;
          text(' ');
          t.relroll -= t.slave.willpower;
          text(' ');
          t.relroll += t.npc.devotion;
          text(' ');
          t.devroll -= t.slave.devotion;
          text('  ');
          if (t.npc.traitrel === 9) {
            text(' ');
            t.relroll -= random(5, 25);
            text(' ');
            if (s.redtidewar >= 2 && s.redtidewar <= 6) {
              text(' ');
              t.relroll -= 25;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.slave.traitiron >= 1 && t.npc.traitrel !== 5) {
            text(' ');
            t.relroll -= 25;
            text(' ');
          }
          text('  ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'kind',
              t.slave.kind <= 79 && t.lossroll <= 1 && (t.npc.traitpure >= 75 || t.npc.kind >= 80),
              t.npc.traitpure >= 75 || t.npc.kind >= 80,
              t.slave.kind,
              80,
            )
          ) {
            t.slave.kind += 1;
          }
          text('  ');
          if (
            t.slave.traitrel !== t.npc.traitrel &&
            t.relroll >= 1 &&
            t.slave.devotion >= 15 &&
            t.npc.traitrel !== 12
          ) {
            t.slave.devotion -= 1;
          }
          text('  ');
          if (
            t.slave.traitrel !== t.npc.traitrel &&
            t.relroll >= 10 &&
            t.slave.devotion <= 14 &&
            t.npc.traitrel !== 12
          ) {
            t.slave.traitrel = t.npc.traitrel;
          }
          text('  ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'devotion',
              t.slave.traitrel === t.npc.traitrel && t.devroll >= 1 && t.slave.devotion < t.npc.devotion,
              t.slave.traitrel === t.npc.traitrel && t.slave.devotion < t.npc.devotion,
              t.slave.devotion,
              1000000,
            )
          ) {
            t.slave.devotion += 1;
          }
          text(' ');
        }
        text('  ');
        if (t.npc.template9 === true) {
          text(' ');
          t.surroll = random(1, 130);
          text(' ');
          t.surroll -= t.slave.survival;
          text(' ');
          t.swaggy = either(3, 4, 1, 1, 2, 4, 3, 0, 0);
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'survival',
              t.slave.survival < t.npc.survival && t.surroll >= 1 && t.slave.survival <= 99,
              t.slave.survival < t.npc.survival,
              t.slave.survival,
              100,
            )
          ) {
            t.slave.survival += 1;
          }
          text('  ');
          if (t.npc.traitscav >= 51 && t.slave.traitscav <= 99 && t.lossroll <= 1 && t.slave.survival >= 60) {
            t.slave.traitscav += 1;
          }
          text('  ');
          if (t.swaggy >= 1) {
            s.swag += t.swaggy;
            s.totswagin += t.swaggy;
          }
          text(' ');
        }
        text('  ');
        if (t.npc.template10 === true) {
          text(' ');
          t.domroll = random(1, 130);
          text(' ');
          t.gardenroll = random(1, 130);
          text(' ');
          t.domroll -= t.slave.domestic;
          text('  ');
          t.domroll += setup.raanaNinaRoleBonusV1638(t.slave, 'domestic');
          text(' ');
          t.gardenroll -= t.slave.garden;
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'domestic',
              t.slave.domestic < t.npc.domestic && t.domroll >= 1 && t.slave.domestic <= 129,
              t.slave.domestic < t.npc.domestic,
              t.slave.domestic,
              130,
            )
          ) {
            t.slave.domestic += 1;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.slave,
              'garden',
              t.slave.garden < t.npc.garden && t.gardenroll >= 1 && t.slave.garden <= 129,
              t.slave.garden < t.npc.garden,
              t.slave.garden,
              130,
            )
          ) {
            t.slave.garden += 1;
          }
          text(' ');
          if (
            t.npc.template4 === true &&
            t.npc.traitperf >= 90 &&
            t.slave.discipline >= 80 &&
            t.slave.traitperf <= 99 &&
            t.lossroll <= 2
          ) {
            t.slave.traitperf += 1;
          }
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
}
