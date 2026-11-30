// Migrated from Twine passage "TitleTraits" (tags: nobr).
import { either, random, s, setup, t, text, values } from '../../api';

export const meta = { name: 'TitleTraits', tags: ['nobr'] };

export default function p_TitleTraits() {
  t.mroll = random(1, 100);
  t.slotran = random(1, 60);
  if (s.quest_aria >= 25 && s.firstwife === 10) {
    t.chancan = true;
  }
  if (t.npc.actnpc === s.firstwife && (t.npc.salarynow >= s.mcpower || t.npc.willpower <= 14)) {
    text(' ');
    s.firstwifeactive = true;
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'willpower',
        t.npc.willpower <= 79 && t.lossroll <= 2,
        true,
        t.npc.willpower,
        80,
      )
    ) {
      t.npc.willpower += 1;
    }
    text(' ');
    t.npc.masterlove += 1;
    text(' ');
    t.npc.happiness += 1;
    text(' ');
    t.prestcap = s.credit;
    text(' ');
    t.prestcap *= 0.01;
    text(' ');
    if (t.prestcap > 500) {
      t.prestcap = 500;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'prest',
        t.lossroll <= 2 && t.npc.prest < t.prestcap,
        t.npc.prest < t.prestcap,
        t.npc.prest,
        1000000,
      )
    ) {
      t.npc.prest += 1;
    }
    text(' ');
  } else {
    text(' ');
    delete s.firstwifeactive;
    text(' ');
  }
  if (t.npc.actnpc !== s.firstwife && s.firstwife >= 0 && t.npc.status === 10 && t.npc.respect <= 29) {
    text(' ');
    if (t.npc.masterlove >= 61) {
      t.npc.masterlove -= 1;
    }
    text(' ');
    if (t.npc.happiness >= 46) {
      t.npc.happiness -= 2;
    }
    text(' ');
  }
  delete t.blockbed;
  if (t.npc.willpower >= 20 && t.npc.actnpc === s.bedslave && (t.npc.masterlove <= 14 || t.npc.scarefactor >= 3)) {
    t.blockbed = true;
  }
  if (t.npc.dayblock === 25 || t.npc.dayblock === 26 || (t.npc.dayblock >= 409 && t.npc.dayblock <= 659)) {
    t.blockbed = true;
  }
  if (t.npc.bondage >= 1) {
    t.blockbed = true;
  }
  if (
    t.npc.actnpc === s.bedslave &&
    t.blockbed === undefined &&
    (t.npc.masterlove >= 90 ||
      t.npc.likesadist >= 70 ||
      t.npc.traitnymfo >= 51 ||
      t.npc.willpower <= 4 ||
      (t.npc.likesadist >= 60 && t.npc.masterlove >= 60))
  ) {
    text(' ');
    t.inbedslave = true;
    text(' ');
    s.cumbuild = 4;
    text('  ');
    if (t.npc.masterlove <= 19 && t.npc.likesadist <= 39) {
      text(' ');
      t.npc.arousal -= 2;
      text(' ');
      t.npc.happiness -= 1;
      text(' ');
      t.npc.masterlove -= 2;
      text(' ');
      if (t.npc.masterlove <= 9) {
        t.npc.happiness -= 3;
      }
      text(' ');
    }
    text('  ');
    if (
      t.npc.scarefactor <= 2 &&
      (t.npc.masterlove >= 75 || t.npc.likesadist >= 60 || t.npc.traitnymfo >= 51 || t.npc.traitperv >= 51)
    ) {
      text(' ');
      t.npc.happiness += 1;
      text(' ');
      if (t.npc.masterlove <= 74) {
        t.npc.masterlove += 1;
      }
      text(' ');
    }
    text('  ');
    if (
      t.npc.girlid === 217 &&
      s.npc.av23.bondage <= 0 &&
      s.npc.av23.state >= 1 &&
      s.npc.av23.health >= 5 &&
      s.npc.av23.traitrela === 217 &&
      s.npc.av23.dayblock !== 409 &&
      s.npc.av23.dayblock !== 413
    ) {
      text(' ');
      if (s.npc.av23.masterlove >= 5) {
        s.npc.av23.masterlove -= 5;
      }
      text(' ');
      if (s.npc.av23.scarefactor <= 8) {
        s.npc.av23.scarefactor += 2;
      }
      text(' ');
    }
    text(' ');
    t.bstype = 0;
    text(' ');
    if (s.bedslavef1 === 1 && s.bedslavef2 === 0 && s.bedslavef3 === 0) {
      text(' ');
      t.bstype = 1;
      text(' ');
    }
    text(' ');
    if (s.bedslavef1 === 0 && s.bedslavef2 === 1 && s.bedslavef3 === 0) {
      text(' ');
      t.bstype = 2;
      text(' ');
    }
    text(' ');
    if (s.bedslavef1 === 0 && s.bedslavef2 === 0 && s.bedslavef3 === 1) {
      text(' ');
      t.bstype = 3;
      text(' ');
    }
    text(' ');
    if (s.bedslavef1 === 1 && s.bedslavef2 === 1 && s.bedslavef3 === 0) {
      text(' ');
      t.bstype = either(1, 2);
      text(' ');
    }
    text(' ');
    if (s.bedslavef1 === 1 && s.bedslavef2 === 0 && s.bedslavef3 === 1) {
      text(' ');
      t.bstype = either(1, 3);
      text(' ');
    }
    text(' ');
    if (s.bedslavef1 === 0 && s.bedslavef2 === 1 && s.bedslavef3 === 1) {
      text(' ');
      t.bstype = either(2, 3);
      text(' ');
    }
    text(' ');
    if (s.bedslavef1 === 1 && s.bedslavef2 === 1 && s.bedslavef3 === 1) {
      text(' ');
      t.bstype = either(1, 2, 3);
      text(' ');
    }
    text('  ');
    if (t.bstype === 2) {
      text(' ');
      s.bedslavesex = 1;
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'oralxp',
          t.npc.oralxp <= 89 && t.lossroll <= 2,
          true,
          t.npc.oralxp,
          90,
        )
      ) {
        t.npc.oralxp += 1;
      }
      text(' ');
      t.npc.cummouth += 1;
      text(' ');
      t.npc.oralwear += random(5, 10);
      text(' ');
      if (s.hatemod === true) {
        if (t.npc.masterlove <= 9 && t.lossroll <= 2 && s.masterfilth <= 19 && t.npc.hate <= 29) {
          t.npc.hate += 1;
        }
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'likeoral',
          t.npc.likeoral <= 79 && t.lossroll100 <= 10 && t.npc.masterlove >= 60,
          t.npc.masterlove >= 60,
          t.npc.likeoral,
          80,
        )
      ) {
        t.npc.likeoral += 1;
      }
      text(' ');
      if (t.npc.oralxp >= 30) {
        text('  ');
        if (t.npc.traitaddict === 66 && t.npc.traitaddictstr >= 1 && s.ownjoyaddict >= 1 && s.joyaddict >= 1) {
          t.semensat = true;
          s.joyaddict -= 1;
        }
        text(' ');
        if (s.load === 3) {
          text(' ');
          t.npc.semenswallowed += 70;
          text(' ');
        } else {
          text(' ');
          t.npc.semenswallowed += 3;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    } else if (t.bstype === 1) {
      text('  ');
      s.bedslavesex = 2;
      text('  ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'pussyxp',
          t.npc.pussyxp <= 89 && t.lossroll <= 2,
          true,
          t.npc.pussyxp,
          90,
        )
      ) {
        t.npc.pussyxp += 1;
      }
      text(' ');
      t.npc.cumpussy += 1;
      text(' ');
      if (t.npc.virgin === true) {
        s.mctakevirgin += 1;
      }
      text(' ');
      t.npc.virgin = false;
      text(' ');
      t.npc.pussywear += random(5, 10);
      text(' ');
      if (s.cock >= 3) {
        t.npc.pussywear += 3;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'likepussy',
          t.npc.likepussy <= 79 && t.lossroll100 <= 10 && t.npc.masterlove >= 60,
          t.npc.masterlove >= 60,
          t.npc.likepussy,
          80,
        )
      ) {
        t.npc.likepussy += 1;
      }
      text(' ');
      t.npc.seload += 2;
      text('  ');
      if (t.npc.pregnant <= 0) {
        text(' ');
        t.npc.raanaPregnancyFatherRef = undefined;
        text(' ');
        t.npc.raanaPregnancyFatherName = undefined;
        text(' ');
        t.npc.raanaPregnancyFatherSnapshot = undefined;
        text(' ');
      }
      text(' ');
      t.npc.virgin = false;
      text(' ');
    } else if (t.bstype === 3) {
      text(' ');
      s.bedslavesex = 3;
      text('  ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'analxp',
          t.npc.analxp <= 89 && t.lossroll <= 2,
          true,
          t.npc.analxp,
          90,
        )
      ) {
        t.npc.analxp += 1;
      }
      text(' ');
      t.npc.cumass += 1;
      text(' ');
      t.npc.analwear += random(5, 13);
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'likeanal',
          t.npc.likeanal <= 79 && t.lossroll100 <= 10 && t.npc.masterlove >= 60,
          t.npc.masterlove >= 60,
          t.npc.likeanal,
          80,
        )
      ) {
        t.npc.likeanal += 1;
      }
      text(' ');
      if (t.npc.analvirgin === true) {
        s.mctakeanalvirgin += 1;
      }
      text(' ');
      t.npc.analvirgin = false;
      text(' ');
      if (s.cock >= 3) {
        t.npc.analwear += 3;
      }
      text(' ');
      t.npc.analvirgin = false;
      text(' ');
    }
    text('  ');
    if (s.bedslavetype === 1) {
      text(' ');
      if (t.bstype === 1) {
        t.npc.pussywear += random(1, 4);
      }
      text(' ');
      if (t.bstype === 2) {
        t.npc.oralwear += random(1, 4);
      }
      text(' ');
      if (t.bstype === 3) {
        t.npc.analwear += random(1, 4);
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'likesadist',
          t.npc.likesadist <= 49 && t.lossroll100 <= 10 && s.fuckskill >= 50 && s.fuckskill <= 99,
          s.fuckskill >= 50 && s.fuckskill <= 99,
          t.npc.likesadist,
          50,
        )
      ) {
        t.npc.likesadist += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'likesadist',
          t.npc.likesadist <= 49 && t.lossroll100 <= 30 && s.fuckskill >= 100,
          s.fuckskill >= 100,
          t.npc.likesadist,
          50,
        )
      ) {
        t.npc.likesadist += 1;
      }
      text(' ');
      if (t.npc.likesadist <= 39 && t.npc.masterlove <= 49) {
        t.npc.masterlove -= 2;
        t.npc.happiness -= 3;
      }
      text(' ');
      if (t.lossroll100 <= 49 && t.npc.likesadist <= 19) {
        t.npc.masterlove -= 2;
        t.npc.happiness -= 1;
      }
      text(' ');
      if (t.lossroll100 <= 39 && t.npc.likesadist <= 9) {
        t.npc.masterlove -= 1;
        t.npc.scarefactor += 1;
      }
      text(' ');
      if (t.npc.likesadist >= 75 && t.npc.masterlove <= 89 && t.lossroll100 <= 33) {
        t.npc.masterlove += 1;
      }
      text(' ');
      if (
        s.hatemod === true &&
        t.npc.masterlove <= 9 &&
        t.lossroll <= 2 &&
        t.npc.likesadist <= 49 &&
        t.npc.hate <= 29
      ) {
        t.npc.hate += 1;
      }
      text(' ');
    }
    text('  ');
  }
  if (t.npc.traitperv >= 51 && t.npc.traitpure <= 24 && t.npc.willpower >= 15 && t.npc.bondage <= 0) {
    text(' ');
    if (s.badfester <= 99) {
      s.badfester += 1;
    }
    text(' ');
    if (s.goodfester >= 6) {
      s.goodfester -= 1;
    }
    text(' ');
  }
  if (t.npc.happiness >= 80 && t.lossroll <= 2 && s.goodfester <= 79 && t.npc.bondage <= 0) {
    s.goodfester += 1;
  }
  if (t.npc.happiness >= 70 && t.lossroll >= 4 && t.npc.masterlove >= 75 && s.goodfester <= 79 && t.npc.bondage <= 0) {
    s.goodfester += 1;
  }
  if (t.npc.happiness < 70 && t.lossroll >= 2 && t.npc.masterlove <= 9 && s.goodfester >= 6) {
    s.goodfester -= 2;
  }
  if (t.npc.happiness < 70 && t.lossroll >= 2 && t.npc.masterlove <= 9 && t.npc.bondage >= 1 && s.goodfester >= 6) {
    s.goodfester -= 1;
  }
  if (t.npc.likesadist >= 75 && t.lossroll === 3 && s.purefester >= 29 && t.npc.bondage <= 0) {
    s.purefester -= 1;
  }
  if (t.npc.likesadist >= 90 && t.lossroll === 2 && s.purefester >= 1 && t.npc.bondage <= 0) {
    s.purefester -= 1;
  }
  if (t.npc.likesadist >= 75 && t.lossroll <= 1 && t.npc.bondage <= 0) {
    s.corfester += 1;
  }
  if (t.npc.traitperv >= 75 && t.lossroll >= 5 && t.npc.bondage <= 0) {
    s.corfester += 1;
  }
  if (t.npc.traitpure >= 75 && t.lossroll >= 4 && t.npc.bondage <= 0) {
    s.corfester -= 1;
  }
  if (t.npc.traitacti >= 70 && t.npc.willpower >= 15) {
    text('  ');
    if (s.bfactories >= 2) {
      text(' ');
      if (t.npc.happiness >= 32) {
        t.npc.happiness -= 2;
      }
      text(' ');
    }
    text('  ');
    if (s.byards >= 2) {
      text(' ');
      s.haaa = true;
      text(' ');
      if (t.npc.masterlove <= 59) {
        t.npc.masterlove += 1;
      }
      text(' ');
    }
    text('  ');
    if (s.mch.yardslot1.type === 1) {
      text(' ');
      if (t.npc.happiness <= 49) {
        t.npc.happiness += 1;
      }
      text(' ');
      if (t.npc.masterlove <= 59) {
        t.npc.masterlove += 1;
      }
      text(' ');
    }
    text('  ');
    if (s.mch.yardslot20.type === 17 && s.mch.yardslot20.setting1 === 0) {
      text(' ');
      if (t.npc.masterlove >= 32) {
        t.npc.masterlove -= 2;
      }
      text(' ');
    }
    text(' ');
  }
  if (
    t.npc.traitadvoc >= 5 &&
    t.npc.bondage <= 0 &&
    t.npc.avatarunc !== true &&
    t.npc.happiness >= 10 &&
    t.npc.sex === 0
  ) {
    text(' ');
    t.adran = random(1, 100);
    text(' ');
    t.chance = t.npc.discipline;
    text(' ');
    t.chance += t.npc.int;
    text(' ');
    t.chance -= t.adran;
    text(' ');
    if (t.npc.respect >= 10 || t.npc.afraid >= 5 || t.npc.masterlove >= 70) {
      t.chance -= 40;
    }
    text(' ');
    if (t.npc.respect >= 25) {
      t.chance -= 40;
    }
    text(' ');
    if (t.chance >= 1) {
      text(' ');
      if (t.npc.willpower <= 9) {
        text(' ');
        s.freedomfester -= 1;
        text(' ');
      }
      text(' ');
      if (t.npc.willpower >= 40) {
        text(' ');
        if (t.npc.traitpure <= 24 || t.npc.kind <= 29) {
          s.hardfester += 1;
        }
        text(' ');
        if (t.npc.traitpure >= 25 && t.npc.kind >= 60) {
          s.hardfester -= 1;
        }
        text(' ');
      }
      text(' ');
      if (t.npc.willpower >= 40 && t.npc.likesadist <= 59) {
        text(' ');
        s.freedomfester += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  if (t.npc.traitammo >= 100 && t.npc.girlid !== 30 && t.npc.girlid !== 39) {
    text(' ');
    if (t.npc.salarynow <= 99) {
      text('  ');
      t.npc.traitammo = -5;
      text('  ');
    }
    text(' ');
  }
  if (t.npc.traitammo === -5) {
    text(' ');
    if (t.npc.salarynow >= 100 || t.npc.girlid === 39) {
      text(' ');
      t.npc.traitammo = 100;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitatt >= 5) {
    text(' ');
    if (t.npc.traitatt <= 93) {
      text(' ');
      t.npc.happiness += 2;
      text(' ');
      if (t.npc.masterlove <= 99) {
        t.npc.masterlove += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.traitatt <= 95) {
      text(' ');
      t.npc.happiness += 2;
      text(' ');
      if (t.npc.masterlove <= 99) {
        t.npc.masterlove += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.traitatt >= 100) {
      text(' ');
      if (t.npc.masterlove >= 22) {
        t.npc.masterlove -= 2;
      }
      text(' ');
      if (t.npc.happiness >= 22) {
        t.npc.happiness -= 2;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.traitatt <= 99 && t.npc.title !== 1) {
      text(' ');
      t.npc.traitatt += 1;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitbrat >= 51) {
    text(' ');
    if (t.lossroll === 1 && t.npc.defcount <= 9) {
      t.npc.defcount += 1;
    }
    text(' ');
  }
  if (t.npc.traitdead >= 1) {
    text(' ');
    if (t.npc.masterlove >= 15) {
      t.npc.masterlove -= 5;
    }
    text(' ');
    if (t.npc.scarefactor >= 19) {
      t.npc.scarefactor += 1;
    }
    text(' ');
    if (t.npc.traitmental >= 1 || t.npc.willpower <= 4) {
      t.npc.traitdead -= 1;
    }
    text(' ');
    t.npc.traitdead -= 1;
    text(' ');
    if (t.npc.traitdead < 0) {
      t.npc.traitdead = 0;
    }
    text(' ');
  }
  if (t.npc.analxp >= 60 && t.npc.pussyxp >= 60 && t.npc.traitdelicate >= 1) {
    t.npc.traitdelicate -= 1;
  }
  if (t.npc.traitdelicate < 0) {
    t.npc.traitdelicate = 0;
  }
  if (t.npc.traitmind <= 24) {
    text(' ');
    if (t.npc.happiness >= 13) {
      t.npc.happiness -= 5;
    }
    text(' ');
    if (t.npc.masterlove >= 80) {
      t.npc.masterlove -= 5;
    }
    text(' ');
  }
  if (t.npc.girlid === 12 && t.npc.state === 1) {
    text(' ');
    if (s.quest_mai <= 8 || s.quest_mai === undefined) {
      text(' ');
      if (t.npc.happiness >= 13) {
        t.npc.happiness -= 5;
      }
      text(' ');
      if (t.npc.masterlove >= 80) {
        t.npc.masterlove -= 5;
      }
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitemo >= 50) {
    text(' ');
    if (t.npc.masterlove >= 65) {
      t.npc.masterlove -= 5;
    }
    text('  ');
    if (t.npc.happiness >= 80 && t.npc.masterlove >= 30) {
      text(' ');
      if (t.lossroll100 <= 3) {
        t.npc.traitemo -= 1;
      }
      text(' ');
    }
    text(' ');
  }
  delete t.libnpc;
  if (t.npc.girlid === 39) {
    t.libnpc = true;
  }
  if (t.libnpc === true && t.npc.willpower >= 1 && t.npc.likesadist <= 89) {
    text(' ');
    if (
      t.npc.traitdistrust >= 3 ||
      t.npc.willpower <= 24 ||
      t.npc.likesadist >= 70 ||
      s.quest_aria >= 99 ||
      t.slavemercs >= 4 ||
      s.vallaspris === true
    ) {
      text(' ');
      if (t.npc.masterlove >= 65) {
        t.npc.masterlove -= 5;
      }
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitdom >= 51) {
    text(' ');
    if (t.npc.willpower >= 20 && t.mroll >= 80 && t.npc.bondage <= 0 && (t.npc.traitpure <= 24 || t.npc.kind <= 29)) {
      s.hardfester += 1;
    }
    text('  ');
    if (t.lossroll <= 2 && t.npc.willpower <= 4) {
      t.npc.traitdom -= 1;
    }
    text(' ');
  }
  if (t.npc.traitpure <= 24 && t.lossroll === 1 && t.npc.traitdom <= 99 && t.npc.willpower >= 30) {
    t.npc.traitdom += 1;
  }
  if (t.npc.traitold >= 1) {
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'prest',
        t.lossroll100 <= 5 && t.npc.prest <= 1999,
        true,
        t.npc.prest,
        2000,
      )
    ) {
      t.npc.prest += 1;
    }
    text(' ');
    if (t.npc.taint >= 1) {
      t.npc.taint -= 1;
    }
    text(' ');
  }
  if (t.npc.traitshame <= 24) {
    text(' ');
    if (
      t.npc.wear === 'naked' ||
      t.npc.wear === 'harness' ||
      t.npc.wear === 'harness2' ||
      t.npc.wear === 'bikini' ||
      t.npc.wear === 'lace' ||
      t.npc.wear === 'hakusan'
    ) {
      text(' ');
      t.npc.arousal += 2;
      text(' ');
      t.npc.happiness += 1;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitjaded >= 50 && t.npc.happiness >= 21 && t.lossroll <= 2) {
    t.npc.happiness -= 1;
  }
  if (t.npc.traitjaded >= 50 && t.npc.scarefactor >= 1) {
    t.npc.scarefactor -= 1;
  }
  if (t.npc.traitjaded >= 50) {
    text(' ');
    if (t.npc.happiness >= 80 || t.npc.masterlove >= 80) {
      text(' ');
      t.npc.traitjaded -= 1;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitfem >= 1) {
    text(' ');
    if (t.npc.masterlove <= 69 && t.npc.masterlove >= 34) {
      t.npc.masterlove -= 2;
    }
    text(' ');
    if (t.npc.willpower >= 25 && t.npc.likesadist <= 39 && t.mroll <= 20) {
      s.freedomfester += 1;
    }
    text(' ');
    if (t.npc.willpower >= 25 && t.npc.likesadist >= 50 && t.mroll <= 20) {
      s.corfester += 1;
    }
    text(' ');
    if (t.npc.traitfem >= 1 && t.npc.likesadist >= 60) {
      t.npc.traitfem -= 1;
    }
    text(' ');
    if (t.npc.traitfem >= 1 && t.npc.likesadist <= 29 && t.npc.willpower >= 15 && t.npc.traitsub >= 50) {
      t.npc.traitsub -= 1;
    }
    text(' ');
  }
  if (t.npc.traitfrigid >= 50) {
    text(' ');
    if (t.npc.happiness >= 80 || t.npc.masterlove >= 80) {
      text(' ');
      t.npc.traitfrigid -= 1;
      text(' ');
    }
    text(' ');
  }
  if (s.hatemod === true) {
    text(' ');
    if (t.npc.hate === undefined) {
      t.npc.hate = 0;
    }
    text('  ');
    if (t.npc.days >= 3 && (t.npc.masterlove <= 9 || t.npc.scarefactor >= 10)) {
      text('  ');
      if (t.npc.likesadist <= 39 && (t.npc.pussywear >= 60 || t.npc.oralwear >= 60 || t.npc.analwear >= 60)) {
        text(' ');
        t.npc.hate += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (
      t.npc.bondage >= 1 &&
      t.npc.bondage <= 9 &&
      t.npc.arousal <= -6 &&
      t.npc.masterlove <= 19 &&
      t.npc.likesadist <= 29
    ) {
      text(' ');
      t.npc.hate += 1;
      text(' ');
      if (t.npc.likesadist <= 4) {
        t.npc.hate += 1;
      }
      text(' ');
      if (t.npc.likesadist <= 4 && t.npc.daysabond >= 2) {
        t.npc.hate += 1;
      }
      text(' ');
    }
    text('   ');
    if (t.npc.hate >= 2 && t.npc.scarefactor <= 8 && t.lossroll <= 3 && t.npc.willpower >= 1) {
      t.npc.scarefactor += 2;
    }
    text(' ');
    t.affdown = t.npc.hate * 0.5;
    text(' ');
    if (t.affdown > 30) {
      t.affdown = 30;
    }
    text(' ');
    if (t.npc.willpower <= 0) {
      t.affdown *= 0.5;
    }
    text(' ');
    t.affdown = Math.round(t.affdown);
    text(' ');
    if (t.affdown >= 1) {
      t.npc.masterlove -= t.affdown;
    }
    text('  ');
    if (t.npc.hate >= 2 && t.lossroll100 <= 5 && t.npc.traitsub <= 89 && t.npc.willpower >= 1) {
      text(' ');
      t.npc.hate -= 1;
      text(' ');
    }
    text(' ');
    if (t.npc.hate >= 2 && t.lossroll100 <= 10 && (t.npc.traitsub >= 90 || t.npc.willpower <= 0)) {
      text(' ');
      t.npc.hate -= 1;
      text(' ');
    }
    text('  ');
    if (t.npc.hate >= 6 && s.hardfester <= 99) {
      s.hardfester += 1;
    }
    text(' ');
    if (t.npc.hate >= 10 && s.hardfester <= 199) {
      s.hardfester += random(1, 2);
    }
    text(' ');
    if (t.npc.hate >= 2 && s.goodfester >= 30 && t.npc.bondage <= 0) {
      s.goodfester -= 1;
    }
    text(' ');
    if (t.npc.masterlove < -10) {
      t.npc.masterlove = -10;
    }
    text(' ');
  }
  if (t.npc.traitheal >= 1) {
    text(' ');
    if (t.npc.health < t.npc.toughness) {
      text(' ');
      t.npc.health += 15;
      text(' ');
    }
    text(' ');
    if (t.npc.health > t.npc.toughness) {
      t.npc.health = t.npc.toughness;
    }
    text(' ');
    if (t.npc.pussywear >= 8) {
      t.npc.pussywear -= 4;
    }
    text(' ');
    if (t.npc.oralwear >= 8) {
      t.npc.oralwear -= 4;
    }
    text(' ');
    if (t.npc.analwear >= 8) {
      t.npc.analwear -= 4;
    }
    text(' ');
  }
  if (t.npc.traitiron >= 1) {
    text(' ');
    if (s.mcrel.faith !== 5 && t.npc.sex === 1) {
      t.npc.masterlove -= 3;
      t.npc.scarefactor += 2;
    }
    text(' ');
    if (s.mcrel.faith !== 5 && t.npc.sex === 0) {
      t.npc.masterlove -= 1;
    }
    text(' ');
    if (s.mcrel.faith === 5 && t.npc.devotion <= 29) {
      t.npc.masterlove -= 1;
    }
    text(' ');
    t.faccor = s.faction.christian.depravity;
    text(' ');
    t.faccor *= 3;
    text(' ');
    if (s.corfester >= t.faccor && t.npc.likesadist <= 59) {
      text(' ');
      t.npc.masterlove -= 1;
      text(' ');
      if (t.npc.bondage <= 0) {
        s.corfester -= 1;
      }
      text(' ');
    }
    text('  ');
    if (s.corfester > t.faccor && t.npc.masterlove >= 20 && t.npc.likesadist <= 59) {
      text(' ');
      t.npc.masterlove -= 2;
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist > t.faccor && t.npc.likesadist <= 69) {
      t.npc.likesadist -= 2;
    }
    text(' ');
    if (t.npc.devotion <= 49) {
      t.npc.traitiron -= 1;
    }
    text(' ');
    if (t.npc.traitrel !== 5) {
      t.npc.traitiron = 0;
    }
    text('  ');
  }
  if (t.npc.traitjester >= 51) {
    text(' ');
    if (s.badfester >= 1 && t.npc.happiness >= 60 && t.npc.bondage <= 0 && t.lossroll <= 3) {
      s.badfester -= 1;
    }
    text(' ');
  }
  delete t.libnpc;
  if (t.npc.girlid === 39) {
    t.libnpc = true;
  }
  if (t.libnpc === true && t.npc.willpower >= 1 && t.npc.likesadist <= 89) {
    text(' ');
    if (t.npc.likesadist >= 51) {
      t.npc.likesadist -= random(1, 2);
    }
    text(' ');
    if (t.npc.happiness >= 60 && s.corfester >= 100) {
      t.npc.happiness = 60;
    }
    text(' ');
  }
  if (t.npc.traitloyal >= 51) {
    text(' ');
    if (t.npc.masterlove <= 74) {
      t.npc.masterlove += 1;
    }
    text(' ');
  }
  if (s.firstwifeactive === true) {
    text(' ');
    if (t.npc.traitloyal === undefined) {
      t.npc.traitloyal = 0;
    }
    text(' ');
    if (t.lossroll <= 3 && t.npc.traitloyal <= 99) {
      t.npc.traitloyal += 1;
    }
    text(' ');
  }
  if (t.npc.traitnobi >= 100) {
    text('  ');
    if (
      t.npc.status === 5 &&
      t.npc.dayblock >= 1 &&
      t.npc.dayblock !== 999 &&
      t.npc.dayblock !== 7 &&
      t.npc.dayblock !== 15 &&
      t.npc.dayblock !== 17 &&
      t.npc.dayblock !== 18 &&
      t.npc.dayblock !== 19 &&
      t.npc.masterlove >= 24
    ) {
      text(' ');
      t.npc.masterlove -= 3;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitpure <= 24) {
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'likesadist',
        t.lossroll === 1 && t.npc.happiness >= 40 && t.npc.likesadist <= 49,
        t.npc.happiness >= 40,
        t.npc.likesadist,
        50,
      )
    ) {
      t.npc.likesadist += 1;
    }
    text(' ');
    if (t.lossroll === 3 && t.npc.kind >= 30) {
      t.npc.kind -= 1;
    }
    text(' ');
    if (t.lossroll === 2 && t.npc.willpower >= 20 && t.npc.bondage <= 0) {
      s.badfester += 1;
    }
    text(' ');
    if (t.lossroll <= 2 && t.npc.willpower >= 20 && s.purefester >= 10 && t.npc.bondage <= 0) {
      s.purefester -= 1;
    }
    text(' ');
  }
  if (s.lossroll === 2 && t.npc.kind >= 60 && t.npc.traitpure <= 44) {
    t.npc.traitpure += 1;
  }
  if (t.npc.traitmat >= 75) {
    text(' ');
    if (s.lux === 2 && t.npc.happiness <= 69 && t.npc.lossroll <= 3 && t.npc.foods >= 2) {
      t.npc.happiness += 1;
    }
    text(' ');
    if (s.lux === 3 && t.npc.happiness <= 69 && t.npc.foods >= 2) {
      t.npc.happiness += 1;
    }
    text(' ');
    if (s.lux === 4 && t.npc.happiness <= 69 && t.npc.masterlove <= 69 && t.npc.foods >= 2) {
      t.npc.happiness += 1;
      t.npc.masterlove += 1;
    }
    text(' ');
    if (s.lux === 4 && t.npc.masterlove <= 59 && t.npc.foods >= 2) {
      t.npc.masterlove += 1;
    }
    text(' ');
    if (t.npc.wear === 'eden' && t.npc.happiness <= 79 && t.lossroll <= 4) {
      t.npc.happiness += 1;
    }
    text(' ');
  }
  if (t.npc.traitbreed >= 1) {
    text(' ');
    if (t.npc.lube === true && t.npc.happiness >= 42) {
      t.npc.happiness -= 2;
    }
    text(' ');
    if (t.npc.lube !== true && t.npc.seload >= 2) {
      t.npc.happiness += 1;
      if (t.npc.masterlove <= 89) {
        t.npc.masterlove += 1;
      }
    }
    text(' ');
    if (t.npc.pregnant >= 1) {
      t.npc.happiness += 2;
      t.npc.scarefactor -= 1;
      if (t.npc.masterlove <= 89) {
        t.npc.masterlove += 2;
      }
    }
    text(' ');
    if (t.npc.likeoral >= 41 && t.lossroll100 <= 15) {
      t.npc.likeoral -= 1;
    }
    text(' ');
    if (t.npc.likeanal >= 41 && t.lossroll100 >= 85) {
      t.npc.likeanal -= 1;
    }
    text(' ');
    if (t.npc.title === 4) {
      text(' ');
      for (t.kidz of values(s.nursery)) {
        text(' ');
        if (
          (t.npc.sex === 0 && t.kidz.mother === t.npc.girlname) ||
          (t.npc.sex === 1 && t.kidz.father === t.npc.girlname)
        ) {
          text(' ');
          t.npc.happiness += 1;
          text(' ');
          t.npc.masterlove += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.traitnerd >= 75 && t.npc.program >= 1 && t.lossroll === 1) {
    text(' ');
    if (t.npc.aca < 100) {
      t.npc.aca += 1;
    }
    text(' ');
    if (t.npc.tech < 100) {
      t.npc.tech += 1;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.traitnymfo >= 50 && t.npc.arousal >= 6 && t.npc.pussywear <= 25 && t.npc.happiness >= 40) {
    t.npc.happiness -= 1;
  }
  text('  ');
  if (
    setup.raanaTeenGrowthAttemptV1608(
      t.npc,
      'kind',
      t.npc.traitaggro <= 24 && t.npc.kind <= 79 && t.lossroll === 1,
      t.npc.traitaggro <= 24,
      t.npc.kind,
      80,
    )
  ) {
    t.npc.kind += 1;
  }
  text('  ');
  if (t.npc.traitperv >= 51) {
    text(' ');
    if (t.npc.arousal >= 8 && t.npc.happiness >= 40) {
      t.npc.happiness -= 1;
    }
    text(' ');
    if (t.lossroll >= 5 && t.npc.willpower >= 20 && s.purefester >= 10 && t.npc.bondage <= 0) {
      s.purefester -= 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'lesbian',
        t.npc.sex === 0 && t.npc.lesbian <= 12 && t.npc.likesadist >= 75 && t.lossroll100 <= 4,
        t.npc.sex === 0 && t.npc.likesadist >= 75,
        t.npc.lesbian,
        13,
      )
    ) {
      t.npc.lesbian += 1;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.traitperf >= 90 && t.mroll <= 7 && t.npc.bondage <= 0) {
    text(' ');
    t.ranperf = random(1, 5);
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'aca', t.ranperf === 1 && t.npc.aca < 120, true, t.npc.aca, 120)) {
      t.npc.aca += 1;
    }
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'tech', t.ranperf === 2 && t.npc.tech < 120, true, t.npc.tech, 120)) {
      t.npc.tech += 1;
    }
    text(' ');
    if (t.npc.traitwarrior >= 90 || t.npc.sex === 1) {
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(t.npc, 'melee', t.ranperf === 3 && t.npc.melee < 120, true, t.npc.melee, 120)
      ) {
        t.npc.melee += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'ranged',
          t.ranperf === 4 && t.npc.ranged < 120,
          true,
          t.npc.ranged,
          120,
        )
      ) {
        t.npc.ranged += 1;
      }
      text(' ');
    } else {
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'per', t.ranperf === 3 && t.npc.per < 100, true, t.npc.per, 100)) {
        t.npc.per += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'dancing',
          t.ranperf === 4 && t.npc.dancing < 100,
          true,
          t.npc.dancing,
          100,
        )
      ) {
        t.npc.dancing += 1;
      }
      text(' ');
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'survival',
        t.ranperf === 5 && t.npc.survival < 120,
        true,
        t.npc.survival,
        120,
      )
    ) {
      t.npc.survival += 1;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.traitpure >= 75 && t.npc.bondage <= 0 && t.npc.happiness >= 40) {
    s.purefester += 1;
  }
  text(' ');
  if (t.npc.traitpure >= 60 && t.npc.likesadist >= 10 && s.lossroll <= 2) {
    t.npc.likesadist -= either(1, 2);
  }
  text(' ');
  if (t.npc.traitpure >= 60 && t.npc.willpower >= 30 && s.lossroll <= 2) {
    s.badfester -= 1;
  }
  text('  ');
  if (t.npc.traitpure >= 50 && t.npc.likesadist >= 50 && t.lossroll >= 3) {
    t.npc.traitpure -= 1;
  }
  text('  ');
  if (t.npc.traitrela >= 1) {
    text('  ');
    if (t.npc.masterlove >= 75 && t.npc.sex === 0) {
      t.npc.traitrela2 -= 5;
    }
    text(' ');
    if (t.npc.masterlove <= 59 && t.npc.sex === 0 && t.npc.traitrela2 <= 99) {
      t.npc.traitrela2 += 1;
    }
    text(' ');
    if (t.npc.masterlove >= 57 && t.npc.sex === 0) {
      t.npc.masterlove -= 7;
    }
    text(' ');
    if (t.npc.masterlove >= 50 && t.npc.masterlove <= 56 && t.npc.sex === 0) {
      t.npc.masterlove = 50;
    }
    text(' ');
    for (t.relc of values(s.npc)) {
      text(' ');
      if (t.relc.traitrela === t.npc.girlid && t.relc.masterlove < 15 && t.npc.masterlove > 16) {
        t.npc.masterlove -= 3;
      }
      text(' ');
      if (
        t.npc.willpower > t.relc.willpower &&
        t.relc.state >= 1 &&
        t.relc.dayblock !== 25 &&
        t.relc.dayblock !== 26 &&
        t.relc.dayblock !== 409 &&
        t.relc.dayblock !== 413 &&
        t.relc.dayblock !== 414 &&
        s.lossroll === 1 &&
        t.relc.traitrela === t.npc.girlid
      ) {
        text(' ');
        if (t.npc.likesadist > t.relc.likesadist) {
          t.relc.likesadist += 1;
        }
        text(' ');
        if (t.npc.likesadist < t.relc.likesadist) {
          t.relc.likesadist -= 1;
        }
        text(' ');
        if (t.npc.discipline > t.relc.discipline) {
          t.relc.discipline += 1;
        }
        text(' ');
        if (t.npc.discipline < t.relc.discipline) {
          t.relc.discipline -= 1;
        }
        text('  ');
        if (t.npc.happiness > t.relc.happiness) {
          t.relc.happiness += 1;
        }
        text(' ');
        if (t.npc.happiness < t.relc.happiness) {
          t.relc.happiness -= 1;
        }
        text(' ');
      }
      text('  ');
      if (t.relc.traitrela === t.npc.girlid && t.relc.state === 0 && t.npc.happiness >= 12) {
        t.npc.happiness -= 3;
      }
      text('  ');
      if (t.relc.traitrela === t.npc.girlid && t.relc.state <= -1 && t.npc.happiness >= 12) {
        t.npc.happiness -= 3;
      }
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitsecret >= 1 && s.quest_interro <= 6) {
    text(' ');
    if (t.npc.masterlove >= 3) {
      t.npc.masterlove -= 3;
    }
    text(' ');
    if (t.npc.scarefactor <= 5) {
      t.npc.scarefactor += 2;
    }
    text(' ');
  }
  if (t.npc.traitshame >= 75 && t.npc.likesadist <= 39) {
    text(' ');
    if (
      t.npc.wear === 'naked' ||
      t.npc.wear === 'harness' ||
      t.npc.wear === 'harness2' ||
      t.npc.wear === 'bikini' ||
      t.npc.wear === 'lace' ||
      t.npc.wear === 'hakusan'
    ) {
      text(' ');
      t.npc.masterlove -= 1;
      text(' ');
      t.npc.humiliation += 1;
      text(' ');
      t.npc.happiness -= 1;
      text(' ');
      if (t.lossroll <= 2) {
        t.npc.willpower -= 1;
      }
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitextro <= 24) {
    text(' ');
    if (s.mch !== undefined) {
      if (s.mch.yardslot1.type === 1) {
        t.grove = true;
      }
    }
    text(' ');
    if (t.npcs >= 20 && s.purefester <= 74 && t.grove !== true) {
      text(' ');
      t.npc.happiness -= 1;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitrhea !== undefined) {
    text(' ');
    if (t.npc.traitrhea <= 99 && t.npc.likesadist >= 50) {
      text(' ');
      t.npc.traitrhea += 1;
      text(' ');
    }
    text(' ');
    if (t.npc.traitrhea <= 99) {
      text(' ');
      t.npc.traitrhea += 1;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitsky >= 1) {
    text('  ');
    if (t.npc.dayblock === 34) {
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(t.npc, 'ranged', t.lossroll <= 1 && t.npc.ranged < 90, true, t.npc.ranged, 90)
      ) {
        t.npc.ranged += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(t.npc, 'melee', t.lossroll === 2 && t.npc.melee < 90, true, t.npc.melee, 90)
      ) {
        t.npc.melee += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'maxstamina',
          t.lossroll === 3 && t.npc.maxstamina <= 89,
          true,
          t.npc.maxstamina,
          90,
        )
      ) {
        t.npc.maxstamina += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'prest',
          t.lossroll === 1 && s.weatherroll >= 7 && t.npc.prest <= 99,
          true,
          t.npc.prest,
          100,
        )
      ) {
        t.npc.prest += 1;
      }
      text('  ');
      if (t.npc.girlid === 50) {
        text(' ');
        if (t.npc.masterlove <= 89) {
          t.npc.masterlove += 1;
        }
        text(' ');
        if (t.npc.happiness <= 89) {
          t.npc.happiness += 1;
        }
        text(' ');
      }
      text('  ');
      if (t.npc.traitsky <= 99 && s.credit >= 15000 && t.lossroll <= 2) {
        text(' ');
        t.npc.traitsky += 1;
        text(' ');
      }
      text(' ');
      if (t.lossroll === 1) {
        text(' ');
        t.dam = random(-5, 26);
        text(' ');
        if (s.faction.ikaanos.control <= 4) {
          t.dam += 2;
        }
        text(' ');
        if (s.faction.ikaanos.control <= 19) {
          t.dam += 2;
        }
        text(' ');
        if (s.faction.ikaanos.control >= 75) {
          t.dam -= 5;
        }
        text(' ');
        if (s.faction.ikaanos.control >= 90) {
          t.dam -= 5;
        }
        text(' ');
        if (t.dam >= 1) {
          t.npc.health -= t.dam;
        }
        text(' ');
      }
      text(' ');
    } else {
      text('  ');
      if (t.npc.dayblock !== 999) {
        text(' ');
        t.npc.traitsky -= 1;
        text(' ');
      }
      text('  ');
      if (t.npc.traitsky <= 0 && s.quest_ellen >= 10 && t.npc.girlid === 50 && t.npc.traitsky !== -99) {
        text(' ');
        t.vadi = t.npc.girlname;
        text(' ');
        t.npc.traitsky = -99;
        text(' ');
        t.npc.happiness = 10;
        text(' ');
        t.npc.masterlove -= 10;
        text(' ');
        t.npc.scarefactor += 5;
        text(' ');
        t.npc.traitloyal = 0;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  if (t.npc.traitperf <= 24) {
    text('  ');
    if (t.npc.dayblock >= 1 && t.npc.dayblock !== 999 && t.npc.dayblock !== 12) {
      text(' ');
      t.npc.stress += 2;
      text(' ');
      t.npc.tempstamina -= 2;
      text(' ');
    }
    text(' ');
    if (t.lossroll === 1 && t.npc.discipline >= 51) {
      text(' ');
      t.npc.discipline -= 1;
      text(' ');
    }
    text('  ');
    if (
      t.npc.dayblock === 5 &&
      t.lossroll <= 2 &&
      (t.npc.masterlove >= 90 || t.npc.afraid >= 6 || t.npc.respect >= 25)
    ) {
      text(' ');
      t.npc.traitperf += 1;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitsub >= 51 && t.npc.sex === 1) {
    text(' ');
    if (t.npc.willpower > 60) {
      t.npc.willpower -= 1;
    }
    text(' ');
    if (t.npc.scarefactor > 0) {
      t.npc.scarefactor -= 1;
    }
    text(' ');
  }
  if (t.npc.traitsub >= 51 && t.npc.sex === 0) {
    text(' ');
    if (t.npc.traitfem >= 1 && t.npc.willpower <= 39) {
      t.npc.traitfem -= 1;
    }
    text(' ');
  }
  if (t.npc.traitsu >= 75) {
    text(' ');
    if (s.masterbeauty <= 49 && t.npc.masterlove >= 61) {
      t.npc.masterlove -= 1;
    }
    text(' ');
    if (s.masterbeauty <= 29 && t.npc.masterlove >= 49) {
      t.npc.masterlove -= 2;
    }
    text('  ');
    if (s.masterbeauty <= 29 && t.npc.happiness >= 60 && t.npc.status === 10) {
      text(' ');
      t.npc.happiness -= 1;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitstarlet >= 75) {
    text(' ');
    if (t.npc.dayblock === 10 && t.npc.bondage <= 0) {
      text(' ');
      t.npc.happiness += 1;
      text(' ');
      if (t.lossroll === 1) {
        t.npc.masterlove += 1;
      }
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitsweet >= 90 && t.lossroll === 1 && t.npc.aw <= 100 && t.npc.foods >= 2) {
    t.npc.aw += 1;
  }
  if (t.npc.traitsweet >= 50 && t.npc.discipline >= 50 && t.npc.dex >= 50 && t.lossroll <= 2) {
    t.npc.traitsweet -= 1;
  }
  if (t.npc.traitsmr >= 1) {
    text(' ');
    if (t.lossroll <= 2 && t.npc.willpower >= 6) {
      t.npc.willpower -= 1;
    }
    text(' ');
    if (s.corfester <= 198) {
      s.corfester += 2;
    }
    text(' ');
  }
  if (t.npc.traittech >= 90 && s.techmod === 2 && t.lossroll === 1 && t.npc.happiness <= 79 && t.npc.bondage <= 0) {
    t.npc.happiness += 1;
  }
  if (t.npc.traittech >= 90 && s.techmod >= 3 && t.lossroll <= 2 && t.npc.happiness <= 79 && t.npc.bondage <= 0) {
    t.npc.happiness += 1;
  }
  if (t.npc.traitkali >= 100) {
    text(' ');
    if (t.lossroll100 <= 50 && t.npc.taint >= 1) {
      t.npc.taint -= 1;
    }
    text(' ');
    if (s.state === 0) {
      t.lossroll100 = 1;
    }
    text(' ');
    if (
      t.npc.occult >= 15 &&
      t.npc.aca >= 75 &&
      t.npc.traitrel !== 55 &&
      t.npc.devotion <= 59 &&
      t.npc.bondage <= 0 &&
      t.npc.dayblock === 0 &&
      t.npc.likesadist >= 40
    ) {
      text(' ');
      if (t.lossroll100 <= 2) {
        text(' ');
        t.npc.traitrel = 55;
        text(' ');
        t.npc.devotion = random(100, 125);
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traittrad >= 75) {
    text(' ');
    t.npc.traittech = 0;
    text(' ');
    if (t.npc.tech >= 51) {
      t.npc.tech = 50;
    }
    text(' ');
    if (t.npc.happiness >= 31 && (s.faction.ikaanos.control <= 14 || s.faction.ikaanos.prosp <= 14)) {
      text(' ');
      t.npc.happiness -= 2;
      text(' ');
    }
    text(' ');
    if (t.npc.happiness <= 98 && s.faction.ikaanos.control >= 75 && s.faction.ikaanos.prosp >= 75) {
      text(' ');
      t.npc.happiness += 2;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitvanilla >= 1) {
    text(' ');
    if (t.npc.willpower >= 30 && t.mroll <= 10) {
      s.purefester += 1;
    }
    text(' ');
    if (t.npc.wear === 'harness' || t.npc.wear === 'harness2' || t.npc.wear === 'hakusan') {
      text(' ');
      t.npc.happiness -= 1;
      text(' ');
      t.npc.stress += 1;
      text(' ');
      t.npc.humiliation += 1;
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist >= 10) {
      t.npc.likesadist -= 1;
    }
    text(' ');
  }
  if (t.npc.likesadist >= 60 && t.npc.traitvanilla >= 1 && t.lossroll <= 5) {
    t.npc.traitvanilla -= 1;
  }
  if (t.npc.traitvestal >= 75) {
    text(' ');
    if (t.npc.happiness <= 72) {
      t.npc.happiness += 3;
    }
    text(' ');
    if (t.npc.virgin === false) {
      t.npc.traitvestal = 0;
    }
    text(' ');
  }
  if (t.npc.traitwarrior >= 75 && t.lossroll === 1 && t.npc.willpower <= 79) {
    text(' ');
    t.npc.willpower += 1;
    text(' ');
  }
  if (
    t.npc.traitwork >= 75 &&
    t.npc.happiness >= 20 &&
    t.npc.masterlove >= 25 &&
    t.npc.scarefactor <= 1 &&
    t.npc.discipline <= 99 &&
    t.lossroll === 1 &&
    t.npc.bondage <= 0
  ) {
    text(' ');
    t.npc.discipline += 1;
    text(' ');
  }
  if (s.kitchen >= 3 && s.liveroom >= 3 && s.bedroom >= 2 && t.npc.bondage <= 0) {
    text(' ');
    if (
      t.npc.traitwork <= 99 &&
      t.npc.maid === true &&
      t.npc.happiness >= 60 &&
      t.npc.masterlove >= 75 &&
      t.lossroll <= 2 &&
      t.npc.discipline >= 50
    ) {
      t.npc.traitwork += 1;
    }
    text(' ');
  }
  t.rannpcroll = random(1, t.numnpcs);
  if (t.numnpcs >= 5) {
    t.rannpcroll -= 2;
  }
  if (t.rannpcroll <= 0) {
    t.rannpcroll = 1;
  }
  if (t.isaway === undefined) {
    text('  ');
    if (s.corfester >= 5 && t.rannpcroll === 1) {
      text(' ');
      t.roll = random(1, 100);
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'likesadist',
          t.npc.likesadist <= 69 && t.roll <= s.corfester && t.npc.bondage <= 0,
          t.npc.bondage <= 0,
          t.npc.likesadist,
          70,
        )
      ) {
        t.npc.likesadist += 1;
        s.corfester -= 2;
      }
      text(' ');
      if (s.duckperv === true) {
        text(' ');
        if (t.npc.traitperv <= 99 && t.roll <= s.corfester && t.lossroll === 1 && t.npc.bondage <= 0) {
          t.npc.traitperv += 1;
          s.corfester -= 3;
        }
        text(' ');
        if (t.npc.traitnymfo <= 99 && t.roll <= s.corfester && t.lossroll === 1 && t.npc.bondage <= 0) {
          t.npc.traitnymfo += 1;
          s.corfester -= 3;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    delete t.badblock;
    text(' ');
    if (t.npc.traitbrat >= 51 || t.npc.traitjester >= 51) {
      t.badblock = true;
    }
    text('  ');
    if (s.badfester >= 5 && t.rannpcroll === 1 && t.badblock === undefined) {
      text(' ');
      t.badroll = random(1, 100);
      text(' ');
      if (t.npc.happiness >= 80 && t.badroll <= s.badfester && t.npc.traitpure >= 25 && t.npc.kind >= 30) {
        t.npc.happiness -= 1;
        s.badfester -= 1;
      }
      text(' ');
      if (t.npc.happiness >= 50 && t.badroll <= s.badfester && t.npc.traitpure >= 25 && t.npc.kind >= 30) {
        t.npc.happiness -= 1;
        s.badfester -= 1;
      }
      text(' ');
      if (t.npc.traitpure >= 50 && t.badroll <= s.badfester && t.npc.bondage <= 0) {
        t.npc.traitpure -= 1;
        s.badfester -= 1;
      }
      text(' ');
    }
    text(' ');
    if (s.freedomfester >= 5 && t.rannpcroll === 1) {
      text(' ');
      t.roll = random(1, 100);
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'willpower',
          t.npc.willpower <= 69 && t.roll <= s.freedomfester && t.npc.bondage <= 0,
          t.npc.bondage <= 0,
          t.npc.willpower,
          70,
        )
      ) {
        t.npc.willpower += 1;
        s.freedomfester -= 1;
      }
      text(' ');
    }
    text(' ');
    if (s.purefester >= 5 && t.rannpcroll === 1) {
      text(' ');
      t.roll = random(1, 100);
      text(' ');
      if (t.npc.happiness <= 69 && t.roll <= s.purefester && t.npc.bondage <= 0) {
        t.npc.happiness += 1;
        s.purefester -= 1;
      }
      text(' ');
      if (t.npc.likesadist >= 10 && t.roll <= s.purefester && t.npc.bondage <= 0) {
        t.npc.likesadist -= 1;
        s.purefester -= 1;
      }
      text(' ');
      if (t.npc.traitpure <= 24 && t.roll <= s.purefester && t.npc.bondage <= 0) {
        t.npc.traitpure += 1;
        s.purefester -= 1;
      }
      text(' ');
    }
    text(' ');
    if (s.workfester >= 5 && t.rannpcroll === 1) {
      text(' ');
      t.roll = random(1, 100);
      text(' ');
      if (t.npc.stress <= 4 && t.roll <= s.workfester && t.npc.bondage <= 0) {
        t.npc.stress += 4;
        s.workfester -= 2;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'discipline',
          t.npc.discipline <= 59 && t.roll <= s.workfester && t.npc.bondage <= 0,
          t.npc.bondage <= 0,
          t.npc.discipline,
          60,
        )
      ) {
        t.npc.discipline += 1;
        s.workfester -= 2;
      }
      text(' ');
    }
    text(' ');
    if (s.goodfester >= 5 && t.rannpcroll === 1) {
      text(' ');
      t.roll = random(1, 100);
      text(' ');
      if (t.npc.happiness <= 99 && t.roll <= s.goodfester && t.npc.bondage <= 0) {
        t.npc.happiness += 1;
        s.goodfester -= 1;
      }
      text(' ');
      if (t.npc.scarefactor >= 2 && t.roll <= s.goodfester && t.npc.bondage <= 0) {
        t.npc.scarefactor -= 1;
        s.goodfester -= 1;
      }
      text(' ');
    }
    text('  ');
    if (s.hardfester >= 5 && t.rannpcroll === 1 && t.npc.status <= 3) {
      text(' ');
      t.roll = random(1, 100);
      text(' ');
      if (t.npc.willpower >= 15 && t.roll <= s.hardfester) {
        t.npc.willpower -= 1;
        s.hardfester -= 1;
      }
      text(' ');
      if (t.npc.afraid <= 9 && t.roll <= s.hardfester) {
        t.npc.afraid += 1;
        s.hardfester -= 1;
      }
      text(' ');
    }
    text(' ');
    if (
      t.npc.willpower >= 20 &&
      t.npc.kind >= 40 &&
      t.npc.masterlove <= 74 &&
      s.hardfester >= 50 &&
      t.npc.masterlove <= 20
    ) {
      text(' ');
      t.npc.masterlove -= 2;
      text(' ');
      if (t.lossroll <= 2) {
        s.hardfester -= 1;
      }
      text(' ');
    }
    text(' ');
  }
  if (s.corfester >= 200) {
    s.corfester = 200;
  }
  if (s.purefester >= 200) {
    s.purefester = 200;
  }
  if (s.hardfester >= 200) {
    s.hardfester = 200;
  }
  if (s.workfester >= 200) {
    s.workfester = 200;
  }
  if (s.goodfester >= 200) {
    s.goodfester = 200;
  }
  if (s.badfester >= 200) {
    s.badfester = 200;
  }
  if (s.repairfester >= 500) {
    s.repairfester = 500;
  }
  if (s.freedomfester >= 200) {
    s.freedomfester = 200;
  }
  if (s.corfester < 0) {
    s.corfester = 0;
  }
  if (s.purefester < 0) {
    s.purefester = 0;
  }
  if (s.hardfester < 0) {
    s.hardfester = 0;
  }
  if (s.workfester < 0) {
    s.workfester = 0;
  }
  if (s.goodfester < 0) {
    s.goodfester = 0;
  }
  if (s.badfester < 0) {
    s.badfester = 0;
  }
  if (s.repairfester < 0) {
    s.repairfester = 0;
  }
  if (s.freedomfester < 0) {
    s.freedomfester = 0;
  }
}
