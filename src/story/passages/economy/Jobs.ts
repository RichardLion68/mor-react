// Migrated from Twine passage "Jobs" (tags: nobr).
import { StateApi, breakLoop, clone, either, include, loop, random, s, setup, t, text, values } from '../../api';

export const meta = { name: 'Jobs', tags: ['nobr'] };

export default function p_Jobs() {
  if (s.gathererloot === undefined) {
    text(' ');
    s.gathererloot = {};
    text(' ');
  }
  if (setup.raanaModuleEnabledV16146('street_criminal') && t.npc.dayblock === 706) {
    text(' ');
    if (s.raanaStreetWorkDay !== s.days) {
      text(' ');
      s.raanaStreetWorkDay = s.days;
      text(' ');
      s.raanaStreetReportDay = s.days + 1;
      text(' ');
      s.raanaStreetCaught = [];
      text(' ');
      s.raanaStreetControlPending = 0;
      text(' ');
    }
    text('  ');
    t.streetSurvivalBase = Math.min(130, Math.max(0, Math.round(Number(t.npc.survival))));
    text(' ');
    t.streetIncomeRoll = random(50, 150);
    text(' ');
    t.streetProsperity = Math.min(100, Math.max(0, Number(s.faction.ikaanos.prosp)));
    text(' ');
    t.streetProsperityMultiplier = 0.75 + t.streetProsperity / 200;
    text(' ');
    t.streetIncome = Math.max(
      0,
      Math.round(t.streetSurvivalBase * (t.streetIncomeRoll / 100) * t.streetProsperityMultiplier),
    );
    text(' ');
    t.npc.raanaStreetIncome = t.streetIncome;
    text(' ');
    t.streetControl = Math.min(100, Math.max(0, Number(s.faction.ikaanos.control)));
    text(' ');
    t.streetEscapeChance = Math.min(99, Math.max(0, (Number(t.npc.dex) * 99) / 130 + (50 - t.streetControl) / 5));
    text(' ');
    t.streetEscapeTarget = Math.floor(t.streetEscapeChance * 100);
    text(' ');
    t.streetEscapeRoll = random(1, 10000);
    text(' ');
    if (t.streetEscapeRoll > t.streetEscapeTarget) {
      text(' ');
      t.npc.dex = Math.max(0, Number(t.npc.dex) - 1);
      text(' ');
      t.npc.maxstamina = Math.max(0, Number(t.npc.maxstamina) - 1);
      text(' ');
      t.npc.str = Math.max(0, Number(t.npc.str) - 1);
      text(' ');
      t.npc.status = 1;
      text(' ');
      s.credit -= 500;
      text(' ');
      s.cash -= 2500;
      text(' ');
      s.raanaStreetCaught.push({ actnpc: t.npc.actnpc, name: t.npc.girlname, income: t.streetIncome });
      text(' ');
    }
    text(' ');
    t.streetTrainingRoll = random(1, 100);
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'survival',
        t.streetTrainingRoll <= 5 && t.npc.survival < 130,
        true,
        t.npc.survival,
        130,
      )
    ) {
      t.npc.survival += 1;
    }
    text('  ');
    t.streetDamage = 0;
    text(' ');
    if (t.streetControl <= 29) {
      text(' ');
      t.streetDamage = 5;
      text(' ');
      if (t.streetControl <= 19) {
        t.streetDamage += 5;
      }
      text(' ');
      if (t.streetControl <= 9) {
        t.streetDamage += random(1, 5);
      }
      text(' ');
      if (t.streetControl <= 0) {
        t.streetDamage += random(1, 20);
      }
      text(' ');
      if (t.npc.survival >= 60) {
        t.streetDamage -= 5;
      }
      text(' ');
      if (s.diff >= 3) {
        t.streetDamage += random(1, 12);
      }
      text(' ');
      if (s.diff <= 2) {
        t.streetDamage -= 15;
      }
      text(' ');
      if (s.diff <= 1) {
        t.streetDamage = 0;
      }
      text(' ');
      t.streetDamage = Math.max(0, t.streetDamage);
      text(' ');
      if (t.streetDamage >= 1) {
        t.npc.health -= t.streetDamage;
      }
      text(' ');
      if (s.ironman !== 1 && t.npc.health <= -15 && t.streetDamage >= 1) {
        t.npc.health = -15;
      }
      text(' ');
    }
    text('  ');
    if (s.raanaStreetControlRolledDay !== s.days) {
      text(' ');
      s.raanaStreetControlRolledDay = s.days;
      text(' ');
      t.streetWorkerCount = 0;
      text(' ');
      for (t.streetWorker of values(s.npc)) {
        if (t.streetWorker.dayblock === 706) {
          t.streetWorkerCount += 1;
        }
      }
      text(' ');
      t.streetControlTwoChance = Math.min(5, t.streetWorkerCount * 2);
      text(' ');
      t.streetControlOneChance = Math.min(50, t.streetWorkerCount * 15);
      text(' ');
      t.streetControlRoll = random(1, 100);
      text(' ');
      if (t.streetControlRoll <= t.streetControlTwoChance) {
        text(' ');
        s.raanaStreetControlPending -= 2;
        text(' ');
        for (t.streetWorker of values(s.npc)) {
          if (t.streetWorker.dayblock === 706) {
            if (t.streetWorker.warfame === undefined) {
              t.streetWorker.warfame = 0;
            }
            t.streetWorker.warfame += 1;
          }
        }
        text(' ');
      } else if (t.streetControlRoll <= t.streetControlTwoChance + t.streetControlOneChance) {
        text(' ');
        s.raanaStreetControlPending -= 1;
        text(' ');
        for (t.streetWorker of values(s.npc)) {
          if (t.streetWorker.dayblock === 706) {
            if (t.streetWorker.warfame === undefined) {
              t.streetWorker.warfame = 0;
            }
            t.streetWorker.warfame += 1;
          }
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.dayblock === 1) {
    text(' ');
    t.rooll = random(1, 20);
    text(' ');
    if (t.npc.discipline <= 49 && t.rooll === 1) {
      t.npc.discipline += 1;
    }
    text(' ');
    if (t.npc.health >= 10 && t.rooll === 2) {
      t.npc.health -= 1;
      t.npc.spankmarks += 8;
    }
    text('  ');
    if (t.npc.girlid === 47) {
      text(' ');
      if (t.npc.happiness >= 22) {
        t.npc.happiness -= 2;
      }
      text(' ');
      if (t.npc.masterlove >= 31) {
        t.npc.masterlove -= 1;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.dayblock === 3 && t.npc.busy !== 5) {
    text(' ');
    if (s.daysat_book === undefined) {
      s.daysat_book = 0;
    }
    text(' ');
    s.daysat_book += 1;
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'willpower', t.lossroll === 1, true, t.npc.willpower, 1000000)) {
      t.npc.willpower += 1;
    }
    text(' ');
    if (t.lossroll === 2) {
      t.npc.happiness += 1;
    }
    text(' ');
    if (t.lossroll === 3 && t.npc.traitfem <= 99) {
      t.npc.traitfem += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'likesadist',
        t.lossroll === 4 && t.npc.likesadist <= 59,
        true,
        t.npc.likesadist,
        60,
      )
    ) {
      t.npc.likesadist += 1;
    }
    text('  ');
    if (s.bookinvest <= 99) {
      text(' ');
      if (t.npc.girlid === 4 || (t.npc.masterlove >= 60 && t.npc.int >= 50)) {
        text(' ');
        s.bookinvest += either(5, 10, 2, 1, 6, 7);
        text(' ');
        if (t.npc.int >= 60) {
          s.bookinvest += 2;
        }
        text(' ');
        if (t.npc.int >= 60 && t.npc.girlid === 4) {
          s.bookinvest += 2;
        }
        text(' ');
        if (s.bookinvest >= 2 && s.bookclue1 === undefined) {
          text(' ');
          s.bookclue1 = {
            likesadist: t.npc.likesadist,
            willpower: t.npc.willpower,
            int: t.npc.int,
            girlname: t.npc.girlname,
          };
          text(' ');
        }
        text(' ');
        if (s.bookinvest >= 35 && s.bookclue2 === undefined) {
          text(' ');
          s.bookclue2 = {
            likesadist: t.npc.likesadist,
            willpower: t.npc.willpower,
            girlname: t.npc.girlname,
            aca: t.npc.aca,
          };
          text(' ');
        }
        text(' ');
        if (s.bookinvest >= 75 && s.bookclue3 === undefined) {
          text(' ');
          s.bookclue3 = {
            likesadist: t.npc.likesadist,
            kind: t.npc.kind,
            traitpure: t.npc.traitpure,
            willpower: t.npc.willpower,
            girlid: t.npc.girlid,
            girlname: t.npc.girlname,
          };
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.bookinvest >= 100) {
      s.bookinvest = 100;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.dayblock === 5 && t.npc.busy !== 5 && t.npc.maid === true) {
    text('  ');
    t.maidroll = random(1, 100);
    text(' ');
    if (t.npc.wear === 'maid') {
      t.maidroll /= 2;
    }
    text(' ');
    t.npc.stress += 1;
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'domestic',
        setup.raanaNinaRollLTEV1641(t.npc, 'domestic', t.maidroll, 15) && t.npc.domestic < 60 && t.npc.traitperf >= 25,
        t.npc.traitperf >= 25,
        t.npc.domestic,
        60,
      )
    ) {
      t.npc.domestic += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'discipline',
        t.maidroll <= 15 && t.npc.discipline <= 59 && t.npc.traitperf >= 25,
        t.npc.traitperf >= 25,
        t.npc.discipline,
        60,
      )
    ) {
      t.npc.discipline += 1;
    }
    text('  ');
    if (
      t.npc.status === 9 &&
      t.npc.willpower >= 40 &&
      t.lossroll === 1 &&
      t.npc.masterlove >= 61 &&
      t.npc.masterlove <= 109
    ) {
      text(' ');
      t.npc.masterlove -= 1;
      text(' ');
      t.npc.happiness -= 1;
      text(' ');
      if (t.npc.traitmat >= 80) {
        t.npc.happiness -= 1;
        t.npc.masterlove -= 1;
      }
      text(' ');
    }
    text('  ');
    if (
      t.npc.status === 10 &&
      t.npc.willpower >= 40 &&
      t.lossroll <= 2 &&
      t.npc.masterlove >= 61 &&
      t.npc.masterlove <= 109
    ) {
      text(' ');
      t.npc.masterlove -= 1;
      text(' ');
      t.npc.happiness -= 1;
      text(' ');
      if (t.npc.traitmat >= 80) {
        t.npc.happiness -= 2;
        t.npc.masterlove -= 2;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.status >= 9 && t.npc.willpower >= 21 && t.npc.masterlove <= 89 && t.lossroll === 3) {
      text(' ');
      t.npc.willpower -= 1;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.dayblock === 2 && t.npc.busy !== 5) {
    text(' ');
    if (s.lossroll === 2) {
      t.npc.willpower -= 2;
    }
    text(' ');
    if (s.lossroll === 3 && t.npc.likesadist <= 39) {
      t.npc.happiness -= 2;
    }
    text(' ');
    t.npc.analwear += random(1, 8);
    text(' ');
    t.npc.pussywear += random(1, 10);
    text(' ');
    t.npc.oralwear += random(1, 10);
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'discipline',
        s.lossroll === 1 && t.npc.discipline <= 69,
        true,
        t.npc.discipline,
        70,
      )
    ) {
      t.npc.discipline += 1;
    }
    text('  ');
    if (t.npc.age >= 27 && t.npc.beauty <= 79) {
      t.npc.dayblock = 0;
      s.workdevi = 0;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.dayblock === 9) {
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'charisma',
        t.npc.charisma <= 59 && t.lossroll === 4,
        true,
        t.npc.charisma,
        60,
      )
    ) {
      t.npc.charisma += 1;
    }
    text(' ');
  }
  text('  ');
  if (
    setup.raanaTeenGrowthAttemptV1608(
      t.npc,
      'garden',
      t.npc.dayblock === 12 && t.npc.garden < 80 && t.lossroll === 1,
      t.npc.dayblock === 12,
      t.npc.garden,
      80,
    )
  ) {
    t.npc.garden += 1;
  }
  text('  ');
  if (t.npc.dayblock === 10) {
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'per', t.npc.per < 90 && t.lossroll === 1, true, t.npc.per, 90)) {
      t.npc.per += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'singing',
        t.npc.singing < 80 && t.lossroll === 2,
        true,
        t.npc.singing,
        80,
      )
    ) {
      t.npc.singing += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'dancing',
        t.npc.dancing < 90 && t.lossroll === 3,
        true,
        t.npc.dancing,
        90,
      )
    ) {
      t.npc.dancing += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'singing',
        t.npc.singing >= 80 && t.npc.singing < 130 && t.npc.traitgstar >= 51 && t.lossroll >= 5,
        t.npc.singing >= 80 && t.npc.traitgstar >= 51,
        t.npc.singing,
        130,
      )
    ) {
      t.npc.singing += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'per',
        t.npc.per >= 90 && t.npc.per < 130 && t.npc.traitgstar >= 51 && t.lossroll >= 5,
        t.npc.per >= 90 && t.npc.traitgstar >= 51,
        t.npc.per,
        130,
      )
    ) {
      t.npc.per += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'charisma',
        t.npc.charisma <= 79 && t.lossroll === 1 && t.npc.happiness >= 60,
        t.npc.happiness >= 60,
        t.npc.charisma,
        80,
      )
    ) {
      t.npc.charisma += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'willpower',
        t.npc.willpower <= 29 && t.lossroll === 2 && t.npc.happiness >= 30,
        t.npc.happiness >= 30,
        t.npc.willpower,
        30,
      )
    ) {
      t.npc.willpower += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'prest',
        t.npc.per >= 80 && (t.npc.charisma >= 80 || t.npc.beauty >= 80) && t.lossroll === 1,
        t.npc.per >= 80 && (t.npc.charisma >= 80 || t.npc.beauty >= 80),
        t.npc.prest,
        1000000,
      )
    ) {
      t.npc.prest += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'prest',
        t.npc.singing >= 90 && (t.npc.charisma >= 80 || t.npc.beauty >= 80) && t.lossroll >= 5,
        t.npc.singing >= 90 && (t.npc.charisma >= 80 || t.npc.beauty >= 80),
        t.npc.prest,
        1000000,
      )
    ) {
      t.npc.prest += 1;
    }
    text(' ');
  }
  text('   ');
  if (s.totswagin === undefined) {
    s.totswagin = 0;
    s.tendswag = 0;
    s.energyswag = 0;
    s.duraswag = 0;
  }
  text(' ');
  if (s.art1swag === undefined) {
    s.art1swag = 0;
    s.art2swag = 0;
    s.art3swag = 0;
  }
  text(' ');
  if (t.npc.dayblock === 13 && t.npc.health >= 1) {
    text(' ');
    if (t.npc.traitscav >= 90) {
      t.npc.happiness += 1;
    }
    text(' ');
    t.swagroll = random(1, 15);
    text(' ');
    t.totswag = 0;
    text(' ');
    delete t.team;
    text(' ');
    t.totswag += either(1, 2, 1, 2, 2, 0, 1);
    text(' ');
    if (t.npc.health <= 9) {
      t.totswag -= 5;
    }
    text(' ');
    if (t.npc.int >= 60) {
      t.totswag += either(1, 2, 1, 2, 3, 1, 1);
    }
    text(' ');
    if (t.npc.survival >= 60 && t.npc.traitperf >= 25) {
      t.totswag += either(1, 2, 1, 2, 3, 1, 1);
    }
    text(' ');
    if (t.npc.survival >= 90) {
      t.totswag += either(1, 2, 1, 2, 3, 1, 1);
    }
    text(' ');
    if (t.npc.traitrel === 6 && t.npc.devotion >= 60) {
      t.totswag += either(1, 2, 1, 2, 3, 1, 2);
    }
    text(' ');
    if (t.npc.survival <= 19) {
      t.totswag += either(-1, -2, -1, -2, -2, -1, 0);
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 4) {
      t.totswag += either(-1, -2, -1, -2, -2, -1, 0);
    }
    text(' ');
    if (s.faction.ikaanos.prosp >= 75) {
      t.totswag += either(1, 2, 1, 2, 3, 2, 1);
    }
    text(' ');
    if (t.npc.masterlove >= 60) {
      t.totswag += 1;
    }
    text(' ');
    if (t.npc.status >= 5) {
      t.totswag -= 1;
    }
    text(' ');
    if (t.npc.status <= 2 && t.npc.masterlove <= 29) {
      t.totswag -= 2;
    }
    text('  ');
    if (
      s.npc.av18.dayblock === 13 &&
      s.npc.av19.dayblock === 13 &&
      s.npc.av18.bondage <= 0 &&
      s.npc.av19.bondage <= 0 &&
      t.npc.girlid === 18
    ) {
      text(' ');
      t.totswag += either(5, 3, 4, 2, 1, 2, 3, 3, 4, 6, 2, 2);
      text(' ');
      if (t.swagroll === 1) {
        s.tendswag += 1;
        s.ownstimb += 1;
      }
      text(' ');
      t.team = true;
      text(' ');
    }
    text('  ');
    if (t.npc.traittech >= 51 && t.npc.survival >= 60) {
      text(' ');
      if (t.swagroll <= 2) {
        s.tendswag += 1;
        s.ownstimb += 1;
      }
      text(' ');
      if (t.swagroll >= 14) {
        s.energyswag += 1;
        s.aenergy += 1;
      }
      text(' ');
    }
    text('  ');
    if (t.npc.traitnerd >= 51 && t.npc.survival >= 60) {
      text(' ');
      if (t.swagroll <= 2) {
        s.art1swag += 1;
        s.ownartifact += 1;
      }
      text(' ');
      if (t.swagroll >= 15) {
        s.art2swag += 1;
        s.ownartifact2 += 1;
      }
      text(' ');
      if (t.swagroll === 14 && t.npc.aca >= 80) {
        s.art3swag += 1;
        s.ownartifact3 += 1;
      }
      text(' ');
    }
    text('  ');
    if (t.npc.traitscav >= 51) {
      text(' ');
      t.totswag += 3;
      text(' ');
      if (t.swagroll === 1) {
        s.tendswag += 1;
        s.ownstimb += 1;
      }
      text(' ');
      if (t.swagroll === 2) {
        s.energyswag += 1;
        s.aenergy += 1;
      }
      text(' ');
      if (t.swagroll === 3) {
        s.duraswag += 1;
        s.durasteel += 1;
      }
      text(' ');
    }
    text('  ');
    if (setup.raanaModuleEnabledV16146('scavenger') && t.totswag >= 1) {
      text(' ');
      t.raanaScavDexMultiplier = Math.max(1, Math.floor((t.npc.dex || 0) / 13));
      text(' ');
      t.totswag *= t.raanaScavDexMultiplier;
      text(' ');
    }
    text(' ');
    if (t.totswag >= 1) {
      s.swag += t.totswag;
      s.totswagin += t.totswag;
    }
    text('  ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'survival',
        t.npc.survival < 60 && t.swagroll <= 1,
        true,
        t.npc.survival,
        60,
      )
    ) {
      t.npc.survival += 1;
    }
    text('  ');
    if (s.faction.ikaanos.control <= 29) {
      text(' ');
      t.dmg = 5;
      text(' ');
      if (s.faction.ikaanos.control <= 19) {
        t.dmg += 5;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 9) {
        t.dmg += random(1, 5);
      }
      text(' ');
      if (s.faction.ikaanos.control <= 0) {
        t.dmg += random(1, 20);
      }
      text(' ');
      if (t.npc.melee >= 50) {
        t.dmg -= 2;
      }
      text(' ');
      if (t.npc.melee >= 40 && t.npc.meleepower >= 1) {
        text(' ');
        t.dmg -= t.npc.meleepower;
        text(' ');
      }
      text(' ');
      if (t.npc.ranged >= 40 && t.npc.rangedpower >= 1) {
        text(' ');
        t.dmg -= t.npc.rangedpower;
        text(' ');
      }
      text('  ');
      if (t.npc.rangedpower === undefined) {
        t.dmg -= 10;
      }
      text(' ');
      if (t.npc.armorwear === 'leather' || t.npc.armorwear === 'hleather' || t.npc.armorwear === 'padded') {
        t.dmg -= 3;
      }
      text(' ');
      if (t.npc.armorwear === 'combat' || t.npc.armorwear === 'duraplate' || t.npc.armorwear === 'weave') {
        t.dmg -= 5;
      }
      text(' ');
      if (
        t.npc.armorwear === 'wega' ||
        t.npc.armorwear === 'hulc' ||
        t.npc.armorwear === 'stealth' ||
        t.npc.armorwear === 'aet'
      ) {
        t.dmg -= 15;
      }
      text(' ');
      if (t.npc.survival >= 60) {
        t.dmg -= 5;
      }
      text(' ');
      if (t.team === true) {
        t.dmg -= 5;
      }
      text(' ');
      if (s.diff >= 3) {
        t.dmg += random(1, 12);
      }
      text(' ');
      if (s.diff <= 2) {
        t.dmg -= 15;
      }
      text(' ');
      if (s.diff <= 1) {
        t.dmg = 0;
      }
      text(' ');
      if (t.dmg <= 0) {
        t.dmg = 0;
      }
      text('  ');
      if (t.dmg >= 1) {
        t.npc.health -= t.dmg;
      }
      text('  ');
      if (s.diff >= 3 && t.npc.health <= -5 && t.dmg >= 5) {
        text(' ');
        if (t.swagroll <= 3 && t.npc.str >= 15) {
          t.npc.str -= 2;
        }
        text(' ');
        if (t.swagroll >= 4 && t.swagroll <= 7 && t.npc.dex >= 15) {
          t.npc.dex -= 2;
        }
        text(' ');
        if (t.swagroll >= 8 && t.swagroll <= 11 && t.npc.maxstamina >= 15) {
          t.npc.maxstamina -= 2;
        }
        text(' ');
        if (t.swagroll >= 13 && t.npc.beauty >= 45) {
          t.npc.beauty -= 1;
        }
        text(' ');
      }
      text('  ');
      if (s.ironman !== 1 && t.npc.health <= -15 && t.dmg >= 1) {
        t.npc.health = -15;
      }
      text(' ');
    }
    text('   ');
    t.scavloot = [];
    text(' ');
    t.scavloot.push(s.totswagin);
    text(' ');
    t.scavloot.push(s.tendswag);
    text(' ');
    t.scavloot.push(s.energyswag);
    text(' ');
    t.scavloot.push(s.duraswag);
    text(' ');
    t.scavloot.push(s.art1swag);
    text(' ');
    t.scavloot.push(s.art2swag);
    text(' ');
    t.scavloot.push(s.art3swag);
    text(' ');
    t.uid = String(t.npc.girlid) + String(t.npc.actnpc);
    text(' ');
    s.gathererloot[t.uid] = [2, clone(t.scavloot)];
    text('  ');
    delete s.totswagin;
    text(' ');
    delete s.art1swag;
    text(' ');
  }
  text('   ');
  if (s.totmeat === undefined) {
    s.totmeat = 0;
    s.totpelt = 0;
    s.totskin = 0;
    s.totfood = 0;
    s.totleather = 0;
  }
  text(' ');
  if (s.nathen === true) {
    text('     ');
    if ((s.huntday === undefined || s.huntday !== s.days) && s.hunterweapon && s.huntinggrounds) {
      text('     ');
      t.hunterreset = true;
      text('     ');
      s.huntday = s.days;
      text(' ');
    }
    text('      ');
  }
  text('  ');
  if (t.npc.dayblock === 31 && t.npc.health >= 1) {
    text(' ');
    t.huntroll = random(1, 10);
    text(' ');
    t.totmeat = 0;
    text(' ');
    t.yield = 0;
    text(' ');
    t.rangede = 0;
    text(' ');
    t.yieldmodifier = 0;
    text('  ');
    t.surv = 0;
    text(' ');
    t.traits = 0;
    text(' ');
    if (t.npc.survival <= 9) {
      t.yield -= 10;
      text(' ');
      t.surv -= 10;
      text(' ');
    }
    text(' ');
    if (t.npc.survival <= 19) {
      t.yield -= 10;
      t.surv -= 10;
      text(' ');
    }
    text(' ');
    if (t.npc.survival >= 40) {
      t.yield += 5;
      t.surv += 5;
      text(' ');
    }
    text(' ');
    if (t.npc.survival >= 60) {
      t.yield += 15;
      t.surv += 15;
      text(' ');
    }
    text(' ');
    if (t.npc.survival >= 80) {
      t.yield += 25;
      t.surv += 25;
      text(' ');
    }
    text(' ');
    if (t.npc.survival >= 110) {
      t.yield += 15;
      t.surv += 15;
      text(' ');
    }
    text(' ');
    if (t.npc.traitwild >= 51) {
      t.yield += 15;
      t.traits += 15;
      text(' ');
    }
    text(' ');
    if (t.npc.traitjag >= 1) {
      t.yield += 15;
      t.traits += 15;
      text(' ');
    }
    text(' ');
    if (t.npc.traitrel === 6 && t.npc.devotion >= 60) {
      t.yield += 10;
    }
    text(' ');
    if (t.npc.meleeweapon === 'knife') {
      t.yield += 5;
    }
    text(' ');
    if (t.npc.meleeweapon !== 'knife') {
      t.yield -= 10;
    }
    text(' ');
    if (t.npc.weapon === 'none') {
      t.yield -= 65;
      t.rangede = -1;
    }
    text(' ');
    if (s.nathen === true) {
      text('  ');
      if (s.hunterweapon === undefined) {
        text(' \t \t \t \t');
        s.hunterweapon = [
          ['crossbow', 'bolts', 5, 1, 3, 10, 0, 'bolts'],
          ['rifle', 'a306', 10, 2, 3, 10, 0, '30.06 ammunition'],
          ['rifle50', 'a50', 15, 3, 3, 10, 0, 3],
          ['r55', 'a50', -40, 0, 3, 10, 0, '.50 ammunition'],
          ['shotgun', 'a12g', 10, 2, 3, 10, 0, 'shotgun shells'],
          ['coil', 'acoil', -40, 0, 3, 10, 0, 'coilgun ammunition'],
          ['revolver', 'a45', -40, 0, 3, 10, 0, '.45 ammunition'],
          ['automaticrifle', 'a556', -40, 0, 3, 10, 0, 8],
          ['minigun', 'a556', -40, 0, 6, 20, 0, '7.62 ammunition'],
          ['gl', 'agl', -40, 0, 1, 2, 0, 'grenades'],
          ['plasma', 'aenergy', -40, 0, 1, 4, 0, 'energy cells'],
          ['cybercannon', 'awega', -40, 0, 1, 2, 0, 'WEGA cannisters'],
        ];
        text('  ');
      } else if (t.hunterreset === true) {
        text('  \t');
        for (t.weapon of values(s.hunterweapon)) {
          text('     \t');
          t.weapon[6] = 0;
          text('     ');
        }
        text('  ');
      }
      text('   ');
      loop(values(s.hunterweapon), (v) => {
        t.weapon = v;
        text(' \t');
        if (t.npc.weapon === t.weapon[0]) {
          text('       ');
          t.yield += t.weapon[2];
          text('       ');
          t.rangede = t.weapon[3];
          text('                     ');
          if (t.npc.traitammo <= 0) {
            text('       \t');
            if (StateApi.variables[t.weapon[1]] > 0) {
              text('       \t\t');
              t.ammo = random(t.weapon[4], t.weapon[5]);
              text('       \t\t');
              StateApi.variables[t.weapon[1]] -= t.ammo;
              text('                          ');
              if (StateApi.variables[t.weapon[1]] < 0) {
                text(' ');
                t.yieldmodifier = (t.ammo - Math.abs(StateApi.variables[t.weapon[1]])) / t.ammo;
                text(' ');
                t.weapon[6] += t.ammo - Math.abs(StateApi.variables[t.weapon[1]]);
                text(' ');
                StateApi.variables[t.weapon[1]] = 0;
                text(' ');
              } else {
                text(' ');
                t.weapon[6] += t.ammo;
                text(' ');
              }
              text('              \t  \t');
            } else {
              text('        \t\t');
              t.yield -= 100;
              text('       \t');
            }
            text('       \t');
            breakLoop();
            text('       ');
          }
          text(' \t');
        }
        text(' ');
      });
      text('  ');
      for (t.weapon of values(s.hunterweapon)) {
        text(' \t');
        if (t.weapon[6] !== 0 && Number.isInteger(t.weapon[7])) {
          text('     \t');
          s.hunterweapon[t.weapon[7]][6] += t.weapon[6];
          text('          ');
          t.weapon[6] = 0;
          text('      ');
        }
        text(' ');
      }
      text(' ');
    } else {
      text('  ');
      if (t.npc.meleeweapon === 'knife') {
        t.yield += 5;
      }
      text(' ');
      if (t.npc.meleeweapon !== 'knife') {
        t.yield -= 10;
      }
      text(' ');
      if (t.npc.weapon === 'none') {
        t.yield -= 65;
        t.rangede = -1;
      }
      text(' ');
      if (t.npc.weapon === 'crossbow') {
        t.yield += 5;
        t.rangede = 1;
        text(' ');
      }
      text(' ');
      if (t.npc.weapon === 'rifle') {
        t.yield += 10;
        t.rangede = 2;
        text(' ');
      }
      text(' ');
      if (t.npc.weapon === 'rifle50') {
        t.yield += 14;
        t.rangede = 2;
        text(' ');
      }
      text(' ');
      if (t.npc.weapon === 'shotgun') {
        t.yield += 10;
        t.rangede = 3;
        text(' ');
      }
      text(' ');
      if (
        t.npc.weapon === 'plasma' ||
        t.npc.weapon === 'pistol' ||
        t.npc.weapon === 'r55' ||
        t.npc.weapon === 'gl' ||
        t.npc.weapon === 'cybercannon' ||
        t.npc.weapon === 'revolver' ||
        t.npc.weapon === 'automaticrifle'
      ) {
        t.yield -= 40;
      }
      text(' ');
    }
    text('  ');
    t.yield += either(1, 7, 1, 5, -5, -7, 6);
    text(' ');
    if (t.npc.health <= 9) {
      t.yield -= 15;
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 4) {
      t.yield += either(-1, -2, -1, -2, -2, -1, 0);
    }
    text(' ');
    if (t.npc.masterlove <= 29) {
      t.yield -= 3;
    }
    text(' ');
    if (t.npc.masterlove <= 49) {
      t.yield -= 3;
    }
    text(' ');
    if (t.npc.masterlove >= 60) {
      t.yield += 1;
    }
    text(' ');
    if (s.hunt_imogen <= 0) {
      t.yield -= random(5, 25);
    }
    text(' ');
    if (s.hunt_wet <= 0) {
      t.yield -= random(5, 25);
    }
    text(' ');
    if (s.hunt_imogen <= 1) {
      t.yield -= random(2, 15);
    }
    text(' ');
    if (s.hunt_wet <= 1) {
      t.yield -= random(2, 15);
    }
    text(' ');
    if (s.hunt_imogen <= 4) {
      t.yield -= random(2, 15);
    }
    text(' ');
    if (s.hunt_wet <= 3) {
      t.yield -= random(2, 15);
    }
    text(' ');
    if (t.npc.traitammo <= 0) {
      text(' ');
      if (t.npc.weapon === 'crossbow' && s.bolts <= 2) {
        t.yield -= 100;
      }
      text(' ');
      if (t.npc.weapon === 'rifle' && s.a306 <= 2) {
        t.yield -= 100;
      }
      text(' ');
      if (t.npc.weapon === 'rifle50' && s.a50 <= 2) {
        t.yield -= 100;
      }
      text(' ');
      if (t.npc.weapon === 'shotgun' && s.a12g <= 2) {
        t.yield -= 100;
      }
      text(' ');
      if (t.npc.weapon === 'coil' && s.acoil <= 2) {
        t.yield -= 100;
      }
      text(' ');
      if (t.npc.weapon === 'minigun' && s.a556 <= 2) {
        t.yield -= 100;
      }
      text(' ');
      if (t.npc.weapon === 'automaticrifle' && s.a556 <= 2) {
        t.yield -= 100;
      }
      text(' ');
      if (t.npc.weapon === 'revolver' && s.a45 <= 2) {
        t.yield -= 100;
      }
      text(' ');
      if (t.npc.weapon === 'plasma' && s.aenergy <= 1) {
        t.yield -= 100;
      }
      text(' ');
      if (t.npc.weapon === 'cybercannon' && s.awega <= 1) {
        t.yield -= 100;
      }
      text(' ');
      if (t.npc.weapon === 'r55' && s.a50 <= 2) {
        t.yield -= 100;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.girlid === 4) {
      t.junoh = t.yield;
    }
    text('  ');
    if (t.yield >= 1) {
      text('  ');
      if (s.nathen === true) {
        text(' ');
        if (t.yieldmodifier !== 0) {
          text(' \t');
          t.yield = t.yield *= t.yieldmodifier;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      t.outcome = t.yield * 0.45;
      text('  ');
      t.outcome2 = t.yield * 0.3;
      text('  ');
      t.outcome3 = t.yield * 0.08;
      text('  ');
      t.outcome = Math.round(t.outcome);
      text(' ');
      t.outcome2 = Math.round(t.outcome2);
      text(' ');
      t.outcome3 = Math.round(t.outcome3);
      text(' ');
      if (t.npc.survival >= 75 && s.nomeatco === undefined) {
        s.totfood += t.outcome;
        s.foodstuff += t.outcome;
        text(' ');
      }
      text(' ');
      if (t.npc.survival >= 75 && s.nomeatco === true) {
        s.totmeat += t.outcome;
        text(' ');
        s.meat += t.outcome;
      }
      text(' ');
      if (s.nathen === true) {
        text(' ');
        if (t.npc.survival >= 75 && s.noskinco === undefined) {
          s.totleather += t.outcome2;
          s.leather += t.outcome2;
          text(' ');
        }
        text(' ');
        if (t.npc.survival >= 75 && s.noskinco === true) {
          s.totskin += t.outcome2;
          text(' ');
          s.skins += t.outcome2;
        }
        text(' ');
      } else {
        text(' ');
        if (t.npc.survival >= 75) {
          s.totleather += t.outcome2;
          s.leather += t.outcome2;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (t.npc.survival <= 74) {
        s.totmeat += t.outcome;
        s.totskin += t.outcome2;
        s.meat += t.outcome;
        s.skins += t.outcome2;
        text(' ');
      }
      text(' ');
      if (t.lossroll <= 2 && t.outcome3 >= 1) {
        s.totpelt += t.outcome3;
        s.pelts += t.outcome3;
      }
      text('  ');
      if (s.nathen === true) {
        text(' ');
        if (s.huntinggrounds === undefined) {
          text(' \t');
          s.huntinggrounds = [
            ["Imogen's Barrow", 'hunt_imogen', 0],
            ['Wetlands', 'hunt_wet', 0],
          ];
          text('  ');
        } else if (t.hunterreset === true) {
          text('  \t');
          for (t.huntingground of values(s.huntinggrounds)) {
            text('     \t');
            t.huntingground[2] = 0;
            text('     ');
          }
          text('     ');
          t.hunterreset = false;
          text('  ');
        }
        text(' ');
        if (t.lossroll <= 4 && s.hunt_imogen >= 1) {
          t.hunt = either(1, 2);
          s.hunt_imogen -= t.hunt;
          s.huntinggrounds[0][2] += t.hunt;
        }
        text(' ');
        if (t.lossroll >= 5 && s.hunt_wet >= 1) {
          t.hunt = either(1, 2);
          s.hunt_wet -= t.hunt;
          s.huntinggrounds[1][2] += t.hunt;
        }
        text(' ');
      } else {
        text(' ');
        if (t.lossroll <= 4 && s.hunt_imogen >= 1) {
          s.hunt_imogen -= either(1, 2);
        }
        text(' ');
        if (t.lossroll >= 5 && s.hunt_wet >= 1) {
          s.hunt_wet -= either(1, 2);
        }
        text(' ');
      }
      text('  ');
    }
    text('   ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'survival',
        t.npc.survival < 100 && t.huntroll <= 1,
        true,
        t.npc.survival,
        100,
      )
    ) {
      t.npc.survival += 1;
    }
    text('  ');
    if (s.nathen !== true) {
      text(' ');
      if (t.npc.traitammo <= 0) {
        text(' ');
        if (t.npc.weapon === 'crossbow') {
          s.bolts -= random(3, 10);
        }
        text(' ');
        if (t.npc.weapon === 'rifle') {
          s.a306 -= random(3, 10);
        }
        text(' ');
        if (t.npc.weapon === 'rifle50' || t.npc.weapon === 'r55') {
          s.a50 -= random(3, 10);
        }
        text(' ');
        if (t.npc.weapon === 'shotgun') {
          s.a12g -= random(3, 10);
        }
        text(' ');
        if (t.npc.weapon === 'coil') {
          s.acoil -= random(3, 10);
        }
        text(' ');
        if (t.npc.weapon === 'revolver') {
          s.a45 -= random(3, 10);
        }
        text(' ');
        if (t.npc.weapon === 'automaticrifle') {
          s.a556 -= random(3, 10);
        }
        text(' ');
        if (t.npc.weapon === 'minigun') {
          s.a556 -= random(6, 20);
        }
        text(' ');
        if (t.npc.weapon === 'plasma') {
          s.aenergy -= random(1, 4);
        }
        text(' ');
      }
      text(' ');
      if (s.bolts < 0) {
        s.bolts = 0;
      }
      text(' ');
      if (s.a306 < 0) {
        s.a306 = 0;
      }
      text(' ');
      if (s.a50 < 0) {
        s.a50 = 0;
      }
      text(' ');
      if (s.a12g < 0) {
        s.a12g = 0;
      }
      text(' ');
      if (s.acoil < 0) {
        s.acoil = 0;
      }
      text(' ');
      if (s.a556 < 0) {
        s.a556 = 0;
      }
      text(' ');
      if (s.a45 < 0) {
        s.a45 = 0;
      }
      text(' ');
      if (s.aenergy < 0) {
        s.aenergy = 0;
      }
      text(' ');
    }
    text('   ');
    t.dmg = 5;
    text(' ');
    if (s.faction.ikaanos.control <= 19) {
      t.dmg += 5;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 9) {
      t.dmg += random(1, 5);
    }
    text(' ');
    if (s.faction.ikaanos.control <= 0) {
      t.dmg += random(1, 20);
    }
    text(' ');
    if (t.npc.survival <= 9) {
      t.dmg += 5;
    }
    text(' ');
    if (t.npc.survival <= 29) {
      t.dmg += 3;
    }
    text(' ');
    if (t.npc.survival <= 39) {
      t.dmg += 3;
    }
    text(' ');
    if (t.npc.survival >= 60) {
      t.dmg -= 5;
    }
    text(' ');
    if (t.npc.melee >= 50) {
      t.dmg -= 2;
    }
    text(' ');
    if (t.npc.melee >= 40 && t.npc.meleepower >= 1) {
      text(' ');
      t.dmg -= t.npc.meleepower;
      text(' ');
    }
    text(' ');
    if (t.npc.ranged >= 40 && t.npc.rangedpower >= 1) {
      text(' ');
      t.dmg -= t.npc.rangedpower;
      text(' ');
    }
    text(' ');
    if (t.npc.armorwear === 'leather' || t.npc.armorwear === 'hleather' || t.npc.armorwear === 'padded') {
      t.dmg -= 3;
    }
    text(' ');
    if (t.npc.armorwear === 'combat' || t.npc.armorwear === 'duraplate' || t.npc.armorwear === 'weave') {
      t.dmg -= 5;
    }
    text(' ');
    if (
      t.npc.armorwear === 'wega' ||
      t.npc.armorwear === 'hulc' ||
      t.npc.armorwear === 'stealth' ||
      t.npc.armorwear === 'aet'
    ) {
      t.dmg -= 15;
    }
    text(' ');
    if (s.diff >= 3) {
      t.dmg += random(1, 12);
    }
    text(' ');
    if (s.diff <= 2) {
      t.dmg -= 15;
    }
    text(' ');
    if (s.diff <= 1) {
      t.dmg = 0;
    }
    text(' ');
    if (t.dmg <= 0) {
      t.dmg = 0;
    }
    text(' ');
    if (t.npc.girlid === 1) {
      t.testi = t.dmg;
    }
    text('  ');
    if (t.dmg >= 1) {
      t.npc.health -= t.dmg;
    }
    text('  ');
    if (s.diff >= 3 && t.npc.health <= -5 && t.dmg >= 5) {
      text(' ');
      if (t.huntroll <= 3 && t.npc.str >= 15) {
        t.npc.str -= 2;
      }
      text(' ');
      if (t.huntroll >= 4 && t.huntroll <= 7 && t.npc.dex >= 15) {
        t.npc.dex -= 2;
      }
      text(' ');
      if (t.huntroll >= 8 && t.huntroll <= 11 && t.npc.maxstamina >= 15) {
        t.npc.maxstamina -= 2;
      }
      text(' ');
      if (t.huntroll >= 13 && t.npc.beauty >= 45) {
        t.npc.beauty -= 1;
      }
      text(' ');
    }
    text('  ');
    if (s.ironman !== 1 && t.npc.health <= -15 && t.dmg >= 1) {
      t.npc.health = -15;
    }
    text('  ');
    t.huntloot = [];
    text(' ');
    t.huntloot.push(s.totfood);
    text(' ');
    t.huntloot.push(s.totmeat);
    text(' ');
    t.huntloot.push(s.totleather);
    text(' ');
    t.huntloot.push(s.totskin);
    text(' ');
    t.huntloot.push(s.totpelt);
    text(' ');
    t.uid = String(t.npc.girlid) + String(t.npc.actnpc);
    text(' ');
    s.gathererloot[t.uid] = [3, clone(t.huntloot)];
    text(' ');
    delete s.totmeat;
    text('  ');
  }
  text('    ');
  t.accoroll = random(1, 200);
  text(' ');
  if (
    setup.raanaTeenGrowthAttemptV1608(
      t.npc,
      'admin',
      t.npc.dayblock === 15 && t.npc.int >= 60 && t.accoroll === 1 && t.npc.admin < 130,
      t.npc.dayblock === 15 && t.npc.int >= 60,
      t.npc.admin,
      130,
    )
  ) {
    t.npc.admin += 1;
  }
  text('  ');
  if (t.npc.dayblock === 14) {
    text(' ');
    if (s.repairfester >= 1) {
      s.repairfester -= 1;
    }
    text(' ');
    if (s.repairfester >= 1 && t.npc.discipline >= 40 && t.npc.masterlove >= 20) {
      s.repairfester -= 1;
    }
    text(' ');
    if (s.repairfester >= 1 && t.npc.discipline >= 60 && t.npc.masterlove >= 20) {
      s.repairfester -= 1;
    }
    text(' ');
    if (s.repairfester >= 2 && t.npc.traitartisan >= 51 && t.npc.masterlove >= 20) {
      s.repairfester -= 2;
    }
    text(' ');
    if (s.repairfester >= 1 && t.npc.aback8 === 3 && t.npc.masterlove >= 20) {
      s.repairfester -= 1;
    }
    text('  ');
    if (t.npc.status <= 2 && t.npc.willpower >= 60 && t.npc.kind <= 59) {
      text(' ');
      if (t.npc.scarefactor >= 3 || t.npc.masterlove <= 19) {
        s.repairfester += 1;
      }
      text(' ');
      if (t.npc.scarefactor >= 5 || t.npc.masterlove <= 9) {
        s.repairfester += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.traitwork <= 99 && t.npc.discipline >= 60 && t.npc.bondage <= 0 && s.lossroll === 1) {
      t.npc.traitwork += 1;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.willpower >= 10 && t.npc.likesadist <= 49) {
    text(' ');
    if (t.npc.dayblock === 2) {
      t.npc.dayblock = 0;
      s.workdevi = 0;
    }
    text(' ');
    if (t.npc.daybef === 2) {
      t.npc.daybef = 0;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.dayblock === 11 && t.npc.prostloc >= 1) {
    text('  ');
    if (t.npc.prostloc === 1) {
      t.npc.oralwear += random(5, 18);
    }
    text('   ');
    if (t.npc.prostloc >= 2) {
      text(' ');
      t.npc.oralwear += random(5, 15);
      text('  ');
      if (t.npc.sex === 0 && (t.npc.belted <= 0 || t.npc.belted === undefined)) {
        text(' ');
        t.npc.pussywear += random(6, 20);
        text(' ');
        t.npc.virgin = false;
        text(' ');
        if (t.npc.pussyxp >= 60) {
          t.npc.pussywear -= 6;
        }
        text(' ');
        if (t.npc.pussyxp <= 99) {
          t.npc.pussyxp += 1;
        }
        text(' ');
      }
      text(' ');
      if (t.npc.sex === 0 && t.lossroll <= 2 && (t.npc.belted <= 0 || t.npc.belted === undefined)) {
        text(' ');
        t.npc.analwear += random(6, 20);
        text(' ');
        t.npc.analvirgin = false;
        text(' ');
        if (t.npc.analxp >= 60) {
          t.npc.analwear -= 6;
        }
        text(' ');
        if (t.npc.analxp <= 99) {
          t.npc.analxp += 1;
        }
        text(' ');
      }
      text('  ');
      if (t.npc.sex === 1) {
        t.npc.analwear += random(2, 18);
        if (t.npc.analvirgin === true) {
          t.npc.analvirgin = false;
          t.npc.analwear += random(2, 18);
        }
        if (t.npc.analxp >= 60) {
          t.npc.analwear -= 6;
        }
        if (t.npc.analxp <= 59) {
          t.npc.analxp += 1;
        }
      }
      text(' ');
      t.npc.health -= 2;
      text(' ');
    }
    text('   ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'prostscore',
        t.npc.prostscore <= 299 && t.lossroll <= 3,
        true,
        t.npc.prostscore,
        300,
      )
    ) {
      t.npc.prostscore += 1;
    }
    text(' ');
    if (t.npc.oralxp >= 60 && t.npc.oralwear >= 10) {
      text(' ');
      t.npc.oralwear -= 5;
      text(' ');
    }
    text(' ');
    if (t.npc.oralxp <= 99) {
      t.npc.oralxp += 1;
    }
    text(' ');
  }
  text('   ');
  if (t.npc.dayblock === 20 && t.npc.prostloc >= 1) {
    text(' ');
    if (t.npc.prostloc === 1) {
      t.npc.oralwear += random(5, 16);
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'prostscore',
        t.npc.prostscore <= 599 && s.lossroll <= 3,
        true,
        t.npc.prostscore,
        600,
      )
    ) {
      t.npc.prostscore += 1;
    }
    text(' ');
    if (t.npc.oralxp <= 99) {
      t.npc.oralxp += 1;
    }
    text(' ');
    if (t.npc.prostloc >= 2) {
      text(' ');
      t.npc.oralwear += random(5, 12);
      text(' ');
      if (t.npc.sex === 0) {
        text(' ');
        t.npc.pussywear += random(5, 15);
        text(' ');
        t.npc.virgin = false;
        text(' ');
        if (t.npc.pussyxp <= 99) {
          t.npc.pussyxp += 1;
        }
        text(' ');
        if (t.npc.pussyxp >= 60) {
          t.npc.pussywear -= 5;
        }
        text(' ');
      }
      text(' ');
      if (t.npc.sex === 1) {
        text(' ');
        t.npc.analwear += random(0, 12);
        text(' ');
        if (t.npc.analvirgin === true) {
          text(' ');
          t.npc.analvirgin = false;
          text(' ');
          t.npc.analwear += random(2, 18);
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.npc.oralxp >= 60) {
      t.npc.oralwear -= 5;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.dayblock === 25) {
    text(' ');
    t.ran = random(1, 19);
    text(' ');
    t.npc.justfight = 99;
    text(' ');
    if (t.npc.health >= 15) {
      t.npc.health -= either(10, 12, 13, 6, 15, 5, 0, 0, 0);
    }
    text(' ');
    if (t.npc.tempstamina >= 15) {
      t.npc.tempstamina -= either(10, 12, 13, 6, 15, 5, 0, 0, 0);
    }
    text(' ');
    if (t.npc.traitbrat >= 51 && t.ran <= 2) {
      t.npc.traitbrat -= 1;
    }
    text(' ');
    if (t.npc.happiness >= 70 || t.npc.masterlove >= 70) {
      t.ran -= 1;
    }
    text(' ');
    if (t.npc.health <= 19) {
      t.ran += 1;
    }
    text(' ');
    if (t.npc.girlid === 2) {
      t.ran -= 1;
    }
    text(' ');
    if (t.npc.str <= 34) {
      t.ran += 1;
    }
    text(' ');
    if (t.npc.discipline >= 60) {
      t.ran -= 1;
    }
    text(' ');
    if (t.npc.girlid === 11 && t.npc.willpower >= 60) {
      t.ran -= 1;
    }
    text(' ');
    if (t.npc.traitaggro >= 90) {
      t.ran -= 1;
    }
    text(' ');
    if (t.ran <= 2 && t.npc.likesadist <= 39 && t.npc.masterlove <= 84 && t.npc.willpower <= 79) {
      text(' ');
      t.npc.willpower += 1;
      text(' ');
    }
    text(' ');
    if (t.ran === 4 && t.npc.masterlove >= 70) {
      text(' ');
      t.npc.masterlove -= 1;
      text(' ');
    }
    text(' ');
    if (t.ran === 13 && t.npc.happiness >= 20) {
      text(' ');
      t.npc.happiness -= 1;
      text(' ');
    }
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'melee', t.ran <= 3 && t.npc.melee < 80, true, t.npc.melee, 80)) {
      t.npc.melee += 1;
    }
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'ranged', t.ran <= 2 && t.npc.ranged < 60, true, t.npc.ranged, 60)) {
      t.npc.ranged += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'discipline',
        t.ran <= 2 && t.npc.discipline <= 99,
        true,
        t.npc.discipline,
        100,
      )
    ) {
      t.npc.discipline += 1;
    }
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'str', t.ran <= 3 && t.npc.str <= 64, true, t.npc.str, 65)) {
      t.npc.str += 1;
    }
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'dex', t.ran <= 3 && t.npc.dex <= 79, true, t.npc.dex, 80)) {
      t.npc.dex += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'maxstamina',
        t.ran <= 3 && t.npc.maxstamina <= 89,
        true,
        t.npc.maxstamina,
        90,
      )
    ) {
      t.npc.maxstamina += 1;
    }
    text(' ');
    if (t.ran <= 5 && t.npc.health >= 8) {
      t.npc.health -= 5;
    }
    text(' ');
    if (t.ran <= 12 && t.npc.tempstamina >= 10) {
      t.npc.tempstamina -= 9;
    }
    text(' ');
    if (t.ran <= 3 && t.npc.kind >= 15) {
      t.npc.kind -= 1;
    }
    text(' ');
    if (t.ran <= 4 && t.npc.aw >= 55 && t.npc.body >= 3) {
      t.npc.aw -= 1;
    }
    text(' ');
    if (t.ran <= 3 && t.npc.aw >= 45 && t.npc.body <= 2) {
      t.npc.aw -= 1;
    }
    text(' ');
    if (t.npc.traitaggro >= 75 && t.npc.happiness <= 79) {
      t.npc.happiness += 1;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.dayblock === 26) {
    text(' ');
    t.monaroll1 = random(1, 100);
    text(' ');
    t.monaroll2 = random(1, 100);
    text(' ');
    t.monaroll3 = random(1, 100);
    text(' ');
    t.monaroll4 = random(1, 100);
    text('   ');
    if (t.npc.discipline >= 60) {
      t.monaroll3 *= 0.75;
    }
    text(' ');
    if (t.npc.traitrel === 5 && t.npc.devotion >= 60) {
      t.monaroll1 *= 0.75;
      t.monaroll3 *= 0.75;
    }
    text(' ');
    if (t.npc.traitrel !== 5) {
      t.monaroll1 *= 1.1;
      t.monaroll3 *= 1.1;
    }
    text(' ');
    if (t.npc.traitrel !== 5 && t.npc.devotion >= 60) {
      t.monaroll1 *= 1.25;
      t.monaroll3 *= 1.25;
    }
    text(' ');
    if (t.npc.traitrel !== 5 && t.npc.devotion >= 100) {
      t.monaroll1 *= 1.5;
      t.monaroll3 *= 1.5;
    }
    text('  ');
    if (s.faction.christian.standing >= 30 && s.faction.christian.standing <= 59) {
      t.monaroll1 *= 0.75;
      t.monaroll3 *= 0.75;
    }
    text('  ');
    if (s.faction.christian.standing >= 60) {
      t.monaroll1 *= 0.5;
      t.monaroll3 *= 0.5;
    }
    text('  ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'discipline',
        t.npc.discipline <= 99 && t.monaroll1 <= 10,
        true,
        t.npc.discipline,
        100,
      )
    ) {
      t.npc.discipline += 1;
    }
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'int', t.npc.int <= 59 && t.monaroll1 <= 10, true, t.npc.int, 60)) {
      t.npc.int += 1;
    }
    text(' ');
    if (t.npc.willpower >= 21 && t.monaroll2 <= 5) {
      t.npc.willpower -= 1;
    }
    text(' ');
    if (t.npc.likesadist >= 1 && t.monaroll1 <= 15) {
      t.npc.likesadist -= 1;
    }
    text('  ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'aca', t.npc.aca < 60 && t.monaroll3 <= 10, true, t.npc.aca, 60)) {
      t.npc.aca += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'garden',
        t.npc.garden < 100 && t.monaroll3 <= 10,
        true,
        t.npc.garden,
        100,
      )
    ) {
      t.npc.garden += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'domestic',
        t.npc.domestic < 90 && setup.raanaNinaRollLTEV1641(t.npc, 'domestic', t.monaroll3, 10),
        true,
        t.npc.domestic,
        90,
      )
    ) {
      t.npc.domestic += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'admin',
        s.mona_herald >= 1 && t.npc.admin < 100 && setup.raanaNinaRollLTEV1641(t.npc, 'admin', t.monaroll3, 10),
        s.mona_herald >= 1,
        t.npc.admin,
        100,
      )
    ) {
      t.npc.admin += 1;
    }
    text('  ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'devotion',
        t.npc.traitrel === 5 && t.monaroll4 >= 75 && t.npc.devotion <= 74,
        t.npc.traitrel === 5,
        t.npc.devotion,
        75,
      )
    ) {
      t.npc.devotion += 1;
    }
    text(' ');
    if (t.npc.traitrel !== 5 && t.monaroll3 >= 95 && t.npc.devotion >= 1) {
      t.npc.devotion -= 1;
    }
    text(' ');
    if (t.npc.traitrel !== 5 && t.monaroll4 <= 5 && t.npc.devotion <= 14) {
      t.npc.traitrel = 5;
    }
    text('  ');
    if (s.mona_herald >= 1 && t.npc.traitrel !== 5 && t.monaroll3 <= 15 && t.npc.devotion >= 1) {
      t.npc.devotion -= 1;
    }
    text(' ');
    if (s.mona_herald >= 1 && t.npc.traitrel !== 5 && t.monaroll3 <= 15 && t.npc.devotion <= 9) {
      t.npc.devotion = 5;
      t.npc.traitrel = 5;
    }
    text('   ');
    if (t.npc.traitwork <= 99 && t.monaroll2 <= 2) {
      t.npc.traitwork += 1;
    }
    text(' ');
    if (t.npc.traitmat >= 50 && t.monaroll4 <= 5) {
      t.npc.traitmat -= 1;
    }
    text(' ');
    if (t.npc.traitpure <= 99 && t.monaroll4 <= 3 && s.faction.ikaanos.corruption <= 39) {
      t.npc.traitpure += 1;
    }
    text(' ');
    if (t.npc.traitvanilla <= 99 && t.monaroll4 <= 3 && s.faction.ikaanos.corruption <= 19) {
      t.npc.traitvanilla += 1;
    }
    text(' ');
    if (t.npc.traitbrat >= 51 && t.monaroll1 <= 10) {
      t.npc.traitbrat -= 1;
    }
    text('  ');
    if (t.npc.traitvanilla <= 99 && t.monaroll4 <= 25 && s.mona_cross >= 1) {
      t.npc.traitvanilla += 1;
    }
    text(' ');
    if (t.npc.traitpure <= 99 && t.monaroll4 <= 25 && s.mona_cross >= 1) {
      t.npc.traitpure += 1;
    }
    text('  ');
    if (t.npc.traitmat >= 51) {
      if (t.npc.happiness >= 21) {
        t.npc.happiness -= 2;
      }
      if (t.npc.masterlove >= 32) {
        t.npc.masterlove -= 2;
      }
    }
    text(' ');
    if (t.npc.traitrel !== 5 && t.npc.willpower >= 60) {
      if (t.npc.happiness >= 31) {
        t.npc.happiness -= 1;
      }
      if (t.npc.masterlove >= 61) {
        t.npc.masterlove -= 1;
      }
    }
    text(' ');
    if (t.npc.traitrel === 5 && t.npc.devotion >= 60 && t.npc.happiness <= 99) {
      t.npc.happiness += 1;
    }
    text(' ');
    if (t.npc.discipline <= 29 && t.npc.happiness >= 31) {
      t.npc.stress += 1;
      t.npc.happiness -= 1;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.dayblock === 36) {
    text(' ');
    t.prepen = 50;
    text('  ');
    t.pre = t.npc.charisma;
    text(' ');
    t.pre += t.npc.per;
    text(' ');
    t.pre += t.npc.devotion;
    text(' ');
    t.pre /= 3;
    text(' ');
    t.pre -= t.lossroll100;
    text(' ');
    if (t.npc.traitadvoc >= 1) {
      t.pre += 10;
    }
    text('  ');
    if (t.npc.wear === 'naked' && t.npc.armorwear === 'none' && t.npc.sex === 0) {
      text(' ');
      if (t.npc.likesadist <= 59) {
        text(' ');
        t.npc.humiliation += 1;
        text(' ');
      }
      text(' ');
      if (t.npc.likesadist <= 39 && t.npc.traitshame >= 25) {
        text(' ');
        t.npc.humiliation += 1;
        text(' ');
        t.npc.happiness -= 1;
        text(' ');
      }
      text(' ');
      if (t.npc.likesadist <= 39 && t.npc.traitshame >= 75) {
        text(' ');
        t.npc.humiliation += 1;
        text(' ');
        t.npc.happiness -= 1;
        text(' ');
        t.npc.masterlove -= 2;
        text(' ');
      }
      text('  ');
      if (t.npc.likesadist >= 75 && t.npc.traitshame <= 24) {
        text(' ');
        t.npc.arousal += 2;
        text(' ');
        t.npc.happiness += 1;
        text(' ');
      }
      text(' ');
      if (s.faction.ikaanos.corruption <= 19) {
        t.prepen -= 20;
        text(' ');
      } else if (s.faction.ikaanos.corruption <= 39) {
        t.prepen -= 10;
        text(' ');
      } else if (s.faction.ikaanos.corruption <= 69) {
        text(' ');
      } else {
        text(' ');
        t.prepen += 15;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.traitrel === 5) {
      text(' ');
      t.prepen -= s.faction.christian.influence;
      text(' ');
      if (s.faction.christian.power >= 400) {
        t.prepen -= 5;
      }
      text(' ');
      if (s.faction.christian.power >= 700) {
        t.prepen -= 5;
      }
      text(' ');
      if (s.faction.christian.power >= 1200) {
        t.prepen -= 5;
      }
      text(' ');
    }
    text('  ');
    if (t.npc.traitrel === 2 || t.npc.traitrel === 3) {
      t.prepen -= 70;
    }
    text(' ');
    if (t.npc.traitrel === 4) {
      t.prepen -= 15;
    }
    text(' ');
    if (t.npc.traitrel === 6) {
      t.prepen -= 30;
    }
    text(' ');
    if (t.npc.traitrel === 8) {
      t.prepen -= 10;
    }
    text('  ');
    t.pre -= t.prepen;
    text('  ');
    if (t.npc.traitrel === 4) {
      text(' ');
      if (s.faction.viking.influence >= 5) {
        t.pre -= 35;
      }
      text(' ');
      if (s.faction.viking.influence >= 15) {
        t.pre -= 35;
      }
      text(' ');
      if (s.faction.viking.influence >= 20) {
        t.pre -= 45;
      }
      text('  ');
      if (s.faction.viking.influence >= 25) {
        t.pre -= 500;
      }
      text(' ');
      if (t.pre >= 1) {
        text(' ');
        t.eff = 0.001;
        text('  ');
        s.faction.viking.influence = Math.round((s.faction.viking.influence + t.eff) * 1000) / 1000;
        text(' ');
      }
      text('  ');
    }
    text('   ');
    if (t.npc.traitrel === 5) {
      text(' ');
      t.faccor = s.faction.christian.depravity;
      t.faccor *= 3;
      text(' ');
      if (s.faction.christian.influence >= 25) {
        t.pre -= 35;
      }
      text(' ');
      if (s.faction.christian.influence >= 30) {
        t.pre -= 45;
      }
      text('  ');
      if (s.faction.christian.influence >= 35) {
        t.pre -= 500;
      }
      text(' ');
      if (t.pre >= 1) {
        text(' ');
        t.eff = 0.001;
        text('  ');
        s.faction.christian.influence = Math.round((s.faction.christian.influence + t.eff) * 1000) / 1000;
        text(' ');
        if (s.reducecor >= 1) {
          text(' ');
          t.cortest = s.corfester;
          text(' ');
          if (s.corfester > t.faccor) {
            text(' ');
            s.corfester -= random(1, 3);
            text(' ');
            if (s.corfester < t.faccor) {
              s.corfester = t.faccor;
            }
            text(' ');
          }
          text(' ');
          if (s.corfester < t.faccor) {
            text(' ');
            s.corfester += random(1, 3);
            text(' ');
            if (s.corfester > t.faccor) {
              s.corfester = t.faccor;
            }
            text(' ');
          }
          text(' ');
          t.cortest2 = s.corfester;
          text(' ');
        }
        text('  ');
      }
      text('  ');
    }
    text('   ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'per', t.lossroll100 <= 10 && t.npc.per < 80, true, t.npc.per, 80)) {
      t.npc.per += 1;
    }
    text(' ');
    if (t.lossroll100 <= 2 && t.npc.traitextro <= 99) {
      t.npc.traitextro += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'charisma',
        t.lossroll100 <= 1 && t.npc.charisma <= 79,
        true,
        t.npc.charisma,
        80,
      )
    ) {
      t.npc.charisma += 1;
    }
    text('  ');
    t.dmg = 0;
    text(' ');
    if (s.faction.ikaanos.control <= 39) {
      text(' ');
      t.dmg = 5;
      text(' ');
      if (s.faction.ikaanos.control <= 19) {
        t.dmg += 5;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 9) {
        t.dmg += 5;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 0) {
        t.dmg += 20;
      }
      text(' ');
      if (t.npc.melee >= 50) {
        t.dmg -= 2;
      }
      text(' ');
      if (t.npc.melee >= 40 && t.npc.meleepower >= 1) {
        text(' ');
        t.dmg -= t.npc.meleepower;
        text(' ');
      }
      text(' ');
      if (t.npc.ranged >= 40 && t.npc.rangedpower >= 1) {
        text(' ');
        t.dmg -= t.npc.rangedpower;
        text(' ');
      }
      text(' ');
      if (t.npc.survival >= 60) {
        t.dmg -= 5;
      }
      text(' ');
      if (t.npc.wear === 'none') {
        t.dmg += 3;
      }
      text(' ');
      if (t.npc.armorwear === 'leather' || t.npc.armorwear === 'hleather' || t.npc.armorwear === 'padded') {
        t.dmg -= 3;
      }
      text(' ');
      if (t.npc.armorwear === 'combat' || t.npc.armorwear === 'duraplate' || t.npc.armorwear === 'weave') {
        t.dmg -= 5;
      }
      text(' ');
      if (
        t.npc.armorwear === 'wega' ||
        t.npc.armorwear === 'hulc' ||
        t.npc.armorwear === 'stealth' ||
        t.npc.armorwear === 'aet'
      ) {
        t.dmg -= 15;
      }
      text(' ');
      if (s.diff >= 3) {
        t.dmg += 8;
      }
      text(' ');
      if (s.diff <= 2) {
        t.dmg = -15;
      }
      text(' ');
      if (s.diff <= 1) {
        t.dmg = 0;
      }
      text(' ');
      if (s.guardpool >= 100) {
        t.dmg -= 5;
      }
      text(' ');
      if (s.guardpool >= 200) {
        t.dmg -= 5;
      }
      text(' ');
      if (t.dmg <= 0) {
        t.dmg = 0;
      }
      text('  ');
      if (s.faction.moon.power >= 800 && (t.npc.traitrel === 5 || t.npc.traitrel === 6)) {
        t.dmg += 10;
      }
      text(' ');
      if (s.faction.moon.power >= 1000 && (t.npc.traitrel === 5 || t.npc.traitrel === 6)) {
        t.dmg += 10;
      }
      text(' ');
    }
    text('  ');
    if (t.dmg >= 1) {
      t.npc.health -= t.dmg;
    }
    text(' ');
  }
  text('   ');
  if (t.npc.dayblock === 30) {
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'str', t.npc.str <= 59 && t.lossroll === 2, true, t.npc.str, 60)) {
      t.npc.str += 1;
    }
    text(' ');
    if (t.npc.health >= 20 && t.lossroll === 1) {
      t.npc.health -= 10;
    }
    text(' ');
  }
  text('   ');
  if (t.npc.dayblock === 409 && t.npc.dayblock <= 412) {
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(t.npc, 'garden', t.npc.garden < 90 && t.lossroll === 2, true, t.npc.garden, 90)
    ) {
      t.npc.garden += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'survival',
        t.npc.survival < 60 && t.lossroll === 1,
        true,
        t.npc.survival,
        60,
      )
    ) {
      t.npc.survival += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(t.npc, 'admin', t.npc.admin < 70 && t.lossroll === 4, true, t.npc.admin, 70)
    ) {
      t.npc.admin += 1;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.dayblock === 610) {
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(t.npc, 'garden', t.npc.garden < 90 && t.lossroll === 2, true, t.npc.garden, 90)
    ) {
      t.npc.garden += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'survival',
        t.npc.survival < 60 && t.lossroll === 1,
        true,
        t.npc.survival,
        60,
      )
    ) {
      t.npc.survival += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(t.npc, 'admin', t.npc.admin < 70 && t.lossroll === 4, true, t.npc.admin, 70)
    ) {
      t.npc.admin += 1;
    }
    text(' ');
  }
  text('  ');
  if (
    t.npc.dayblock === 18 &&
    t.npc.state >= 1 &&
    t.npc.bondage <= 0 &&
    t.npc.health >= 1 &&
    t.npc.masterlove >= 30 &&
    t.npc.scarefactor <= 0
  ) {
    text(' ');
    t.totp = s.heraldskill;
    text(' ');
    t.totp /= 4;
    text(' ');
    t.totp = Math.round(t.totp);
    text('  ');
    if (t.totp >= 0) {
      s.credtot += t.totp;
      t.heraldinf += t.totp;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.dayblock === 19) {
    text(' ');
    include('Educator');
    text(' ');
  }
  text('  ');
  if (s.mch !== undefined) {
    text(' ');
    if (s.mch.yardslot6 !== undefined) {
      text(' ');
      if (t.npc.dayblock === 17) {
        text('  ');
        if (s.mch.yardslot6.level >= 2) {
          t.npc.happiness += 3;
        }
        text('  ');
        t.croll = random(1, 130);
        text(' ');
        t.croll2 = random(1, 130);
        text(' ');
        t.croll3 = random(1, 160);
        text(' ');
        t.guards = 0;
        text(' ');
        t.chance = s.captainskill;
        text(' ');
        t.chance2 = s.captainskill;
        text(' ');
        t.chance3 = s.captainskill;
        text('  ');
        if (t.npc.traitperf <= 24) {
          t.chance -= 10;
          t.chance2 -= 10;
          t.chance3 -= 10;
        }
        text(' ');
        if (t.npc.age >= 35) {
          t.chance += 10;
          t.chance2 += 10;
          t.chance3 += 10;
        }
        text(' ');
        if (t.npc.warfame <= 14) {
          t.chance -= 15;
          t.chance2 -= 15;
          t.chance3 -= 15;
        }
        text(' ');
        if (t.npc.warfame >= 150) {
          t.chance += 10;
          t.chance2 += 10;
          t.chance3 += 10;
        }
        text(' ');
        if (t.npc.warfame >= 600) {
          t.chance += 10;
          t.chance2 += 10;
          t.chance3 += 10;
        }
        text('  ');
        if (t.npc.salarynow < t.npc.salary) {
          t.chance -= 10;
          t.chance2 -= 10;
          t.chance3 -= 10;
        }
        text(' ');
        if (t.npc.salarynow >= t.npc.salary * 1.25) {
          t.chance += 10;
          t.chance2 += 10;
          t.chance3 += 10;
        }
        text(' ');
        for (t.guard of values(s.npc)) {
          text(' ');
          if (t.guard.dayblock === 16 && t.guard.bondage === 0) {
            text(' ');
            t.chanceb = t.chance;
            text(' ');
            t.chance2b = t.chance2;
            text(' ');
            t.chance3b = t.chance3;
            text(' ');
            t.chanceb -= t.croll;
            text(' ');
            t.chance2b -= t.croll2;
            text(' ');
            t.chance3b -= t.croll3;
            text(' ');
            t.guards += 1;
            text(' ');
            if (t.guard.melee >= 50) {
              t.chanceb -= 20;
            }
            text(' ');
            if (t.guard.ranged >= 50) {
              t.chance2b -= 20;
            }
            text(' ');
            if (t.guard.discipline >= 50) {
              t.chance3b -= 20;
            }
            text(' ');
            if (t.guard.traitaggro <= 24) {
              t.chanceb -= 20;
              t.chance2b -= 20;
            }
            text(' ');
            if (t.guards >= 1) {
              t.chanceb -= t.guards;
              t.chance2b -= t.guards;
              t.chance3b -= t.guards;
            }
            text(' ');
            if (
              setup.raanaTeenGrowthAttemptV1608(
                t.guard,
                'melee',
                t.chanceb >= 1 && t.guard.melee < 80,
                true,
                t.guard.melee,
                80,
              )
            ) {
              t.guard.melee += 1;
            }
            text(' ');
            if (
              setup.raanaTeenGrowthAttemptV1608(
                t.guard,
                'ranged',
                t.chance2b >= 1 && t.guard.ranged < 80,
                true,
                t.guard.ranged,
                80,
              )
            ) {
              t.guard.ranged += 1;
            }
            text(' ');
            if (
              setup.raanaTeenGrowthAttemptV1608(
                t.guard,
                'discipline',
                t.chance3b >= 1 && t.guard.discipline <= 79,
                true,
                t.guard.discipline,
                80,
              )
            ) {
              t.guard.discipline += 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 45 && t.npc.dayblock !== 32 && t.npc.happiness >= 31) {
    text(' ');
    t.npc.happiness -= 2;
    text(' ');
  }
  text('  ');
  if (t.npc.dayblock === 35) {
    text(' ');
    t.libroll = random(1, 100);
    text(' ');
    t.otherroll = random(1, 100);
    text(' ');
    t.cor = s.faction.ikaanos.control;
    text(' ');
    t.cor /= 10;
    text(' ');
    t.cor += 4;
    text(' ');
    t.cor = Math.round(t.cor);
    text(' ');
    if (s.npc.av52.analwear >= 50) {
      t.cor -= 2;
      t.wear += 2;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.pussywear >= 50) {
      t.cor -= 2;
      t.wear += 2;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.oralwear >= 50) {
      t.cor -= 2;
      t.wear += 2;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.analwear >= 70) {
      t.cor -= 2;
      t.wear += 2;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.pussywear >= 70) {
      t.cor -= 2;
      t.wear += 2;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.oralwear >= 70) {
      t.cor -= 2;
      t.wear += 2;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.whipmarks >= 15) {
      t.cor -= 2;
      t.wear += 2;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.whipmarks >= 35) {
      t.cor -= 2;
      t.wear += 2;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.whipmarks >= 75) {
      t.cor -= 2;
      t.wear += 2;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.whipmarks >= 100) {
      t.cor -= 2;
      t.wear += 2;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.health <= 15) {
      t.cor -= 4;
      t.he += 4;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.health <= 25) {
      t.cor -= 2;
      t.he += 2;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.happiness >= 100) {
      t.cor += 2;
      t.hap += 2;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.happiness <= 39) {
      t.cor -= 2;
      t.hap -= 2;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.happiness <= 39) {
      t.cor -= 4;
      t.hap -= 4;
      text(' ');
    }
    text(' ');
    if (s.npc.av52.willpower <= 14) {
      t.cor -= 5;
    }
    text(' ');
    if (t.cor < 0) {
      t.cor = 0;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'willpower',
        setup.raanaNinaRollLTEV1641(t.npc, 'willpower', t.lossroll100, 25) && t.npc.willpower <= 89,
        true,
        t.npc.willpower,
        90,
      )
    ) {
      t.npc.willpower += 1;
    }
    text(' ');
    t.npc.prest += 1;
    text(' ');
    if (s.faction.ikaanos.lib >= 16 && t.libroll <= t.cor && (t.npc.traitdom >= 75 || t.npc.kind <= 29)) {
      s.faction.ikaanos.lib -= 1;
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 74 && t.libroll <= t.cor) {
      s.faction.ikaanos.prosp += 1;
    }
    text(' ');
    if (t.npc.likesadist >= 80 && s.faction.ikaanos.corruption <= 74 && t.libroll <= t.cor) {
      s.faction.ikaanos.corruption += 1;
    }
    text(' ');
    if (t.otherroll <= t.cor) {
      s.faction.ikaanos.power += random(5, 25);
    }
    text(' ');
  }
  text('  ');
  t.roll = random(1, 100);
  text(' ');
  t.roll2 = random(1, 100);
  text(' ');
  t.roll3 = random(1, 100);
  text(' ');
  t.roll4 = random(1, 100);
  text(' ');
  t.roll5 = random(1, 100);
  text(' ');
  t.roll6 = random(1, 100);
  text(' ');
  t.roll7 = random(1, 100);
  text(' ');
  t.traitroll = random(1, 100);
  text(' ');
  if (t.npc.respect >= 25) {
    t.roll3 -= 1;
    t.roll4 -= 1;
    t.roll5 -= 1;
  }
  text('  ');
  if (t.npc.girlid === 3 && t.npc.masterlove >= 60 && t.npc.happiness >= 25 && t.npc.willpower >= 20) {
    t.roll3 -= 1;
    t.roll4 -= 1;
    t.roll5 -= 1;
  }
  text(' ');
  if (t.npc.traitmental >= 80) {
    text(' ');
    t.roll += 16;
    text(' ');
    t.roll2 += 16;
    text(' ');
    t.roll3 += 13;
    text(' ');
    t.roll4 += 14;
    text(' ');
    t.roll5 += 11;
    text(' ');
  }
  text(' ');
  if (t.npc.dayoff !== 1 && t.npc.dayoff !== 2) {
    text('    ');
    if (t.npc.program === 1) {
      text(' ');
      if (t.npc.tech <= 39) {
        t.roll -= 2;
      }
      text(' ');
      if (t.npc.tech >= 70) {
        t.roll += 3;
      }
      text(' ');
      if (t.npc.tech >= 120) {
        t.roll += 99;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'tech', t.roll <= 20, true, t.npc.tech, 1000000)) {
        t.npc.tech += 1;
      }
      text('  ');
      if (t.traitroll <= 5 && t.npc.int >= 60 && t.npc.traittech <= 99 && t.npc.traittrad !== 100) {
        text(' ');
        t.npc.traittech += 1;
        text(' ');
      }
      text(' ');
      if (t.npc.aca >= 85) {
        t.roll2 += 4;
      }
      text(' ');
      if (t.npc.aca >= 120) {
        t.roll2 += 99;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'aca', t.roll2 <= 12, true, t.npc.aca, 1000000)) {
        t.npc.aca += 1;
      }
      text(' ');
      if (t.npc.discipline >= 70) {
        t.roll3 += 4;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'discipline',
          t.roll3 <= 9 && t.npc.discipline <= 89,
          true,
          t.npc.discipline,
          90,
        )
      ) {
        t.npc.discipline += 1;
      }
      text(' ');
      if (t.npc.int <= 39) {
        t.roll4 -= 1;
      }
      text(' ');
      if (t.npc.int >= 80) {
        t.roll4 += 3;
      }
      text(' ');
      if (t.npc.int >= 120) {
        t.roll4 += 99;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'int', t.roll4 <= 10, true, t.npc.int, 1000000)) {
        t.npc.int += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'willpower',
          setup.raanaNinaRollLTEV1641(t.npc, 'willpower', t.roll5, 3) && t.npc.willpower <= 79,
          true,
          t.npc.willpower,
          80,
        )
      ) {
        t.npc.willpower += 1;
      }
      text(' ');
    }
    text('  ');
    if (t.npc.program === 2) {
      text(' ');
      if (t.npc.aca <= 39) {
        t.roll2 -= 2;
      }
      text(' ');
      if (t.npc.aca >= 90) {
        t.roll2 += 3;
      }
      text(' ');
      if (t.npc.aca >= 120) {
        t.roll2 += 99;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'aca', t.roll2 <= 25, true, t.npc.aca, 1000000)) {
        t.npc.aca += 1;
      }
      text(' ');
      if (t.npc.tech <= 39) {
        t.roll -= 2;
      }
      text(' ');
      if (t.npc.tech >= 90) {
        t.roll += 3;
      }
      text(' ');
      if (t.npc.tech >= 120) {
        t.roll += 99;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'tech', t.roll <= 12, true, t.npc.tech, 1000000)) {
        t.npc.tech += 1;
      }
      text(' ');
      if (t.npc.discipline >= 70) {
        t.roll3 += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'discipline',
          t.roll3 <= 8 && t.npc.discipline <= 89,
          true,
          t.npc.discipline,
          90,
        )
      ) {
        t.npc.discipline += 1;
      }
      text(' ');
      if (t.npc.int <= 39) {
        t.roll4 -= 1;
      }
      text(' ');
      if (t.npc.int >= 80) {
        t.roll4 += 1;
      }
      text(' ');
      if (t.npc.int >= 90) {
        t.roll4 += 3;
      }
      text(' ');
      if (t.npc.int >= 120) {
        t.roll4 += 99;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'int', t.roll4 <= 9, true, t.npc.int, 1000000)) {
        t.npc.int += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'willpower',
          setup.raanaNinaRollLTEV1641(t.npc, 'willpower', t.roll5, 3) && t.npc.willpower <= 79,
          true,
          t.npc.willpower,
          80,
        )
      ) {
        t.npc.willpower += 1;
      }
      text(' ');
    }
    text('  ');
    if (t.npc.program === 3) {
      text(' ');
      if (t.npc.garden >= 65) {
        t.roll += 3;
      }
      text(' ');
      if (t.npc.garden >= 120) {
        t.roll += 3;
      }
      text(' ');
      if (t.npc.garden >= 130) {
        t.roll += 11;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'garden', t.roll <= 16, true, t.npc.garden, 1000000)) {
        t.npc.garden += 1;
      }
      text(' ');
      if (t.npc.domestic >= 85) {
        t.roll2 += 3;
      }
      text(' ');
      if (t.npc.domestic >= 120) {
        t.roll2 += 17;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'domestic',
          setup.raanaNinaRollLTEV1641(t.npc, 'domestic', t.roll2, 19),
          true,
          t.npc.domestic,
          1000000,
        )
      ) {
        t.npc.domestic += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'admin',
          setup.raanaNinaRollLTEV1641(t.npc, 'admin', t.roll3, 9) &&
            t.npc.admin < 100 &&
            t.npc.admin >= 70 &&
            t.npc.int >= 50,
          t.npc.admin >= 70 && t.npc.int >= 50,
          t.npc.admin,
          100,
        )
      ) {
        t.npc.admin += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'admin',
          setup.raanaNinaRollLTEV1641(t.npc, 'admin', t.roll3, 19) && t.npc.admin < 70,
          true,
          t.npc.admin,
          70,
        )
      ) {
        t.npc.admin += 1;
      }
      text(' ');
      if (t.npc.discipline >= 70) {
        t.roll3 += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'discipline',
          t.roll3 <= 12 && t.npc.discipline <= 89,
          true,
          t.npc.discipline,
          90,
        )
      ) {
        t.npc.discipline += 1;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'med', t.roll6 <= 10 && t.npc.med < 40, true, t.npc.med, 40)) {
        t.npc.med += 1;
      }
      text(' ');
    }
    text('  ');
    if (t.npc.program === 4) {
      text('  ');
      if (t.npc.body >= 7) {
        t.roll += 3;
      }
      text(' ');
      if (t.npc.body >= 8) {
        text(' ');
        t.roll += 4;
        t.roll5 += 4;
        text(' ');
        if (t.npc.dex >= 80) {
          t.roll += 15;
          t.roll5 += 15;
        }
        text(' ');
      }
      text(' ');
      if (t.npc.acro <= 30) {
        t.roll -= 1;
      }
      text(' ');
      if (t.npc.acro >= 75) {
        t.roll += 4;
      }
      text(' ');
      if (t.npc.acro >= 100) {
        t.roll += 5;
      }
      text(' ');
      if (t.npc.acro >= 120) {
        t.roll += 17;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'acro', t.roll <= 20, true, t.npc.acro, 1000000)) {
        t.npc.acro += 1;
      }
      text(' ');
      if (t.npc.dancing <= 30) {
        t.roll2 -= 2;
      }
      text(' ');
      if (t.npc.dancing >= 85) {
        t.roll2 += 4;
      }
      text(' ');
      if (t.npc.dancing >= 120) {
        t.roll2 += 12;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'dancing', t.roll2 <= 15, true, t.npc.dancing, 1000000)) {
        t.npc.dancing += 1;
      }
      text(' ');
      if (t.npc.discipline >= 80) {
        t.roll3 += 4;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'discipline',
          t.roll3 <= 18 && t.npc.discipline <= 89,
          true,
          t.npc.discipline,
          90,
        )
      ) {
        t.npc.discipline += 1;
      }
      text('  ');
      if (t.npc.body <= 2) {
        t.roll4 += 2;
      }
      text(' ');
      if (t.npc.str >= 60) {
        t.roll4 += 1;
      }
      text(' ');
      if (t.npc.str >= 90) {
        t.roll4 += 7;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'str', t.roll4 <= 7, true, t.npc.str, 1000000)) {
        t.npc.str += 1;
      }
      text(' ');
      if (t.npc.dex >= 80) {
        t.roll5 += 1;
      }
      text(' ');
      if (t.npc.dex >= 100) {
        t.roll5 += 4;
      }
      text(' ');
      if (t.npc.dex >= 120) {
        t.roll5 += 10;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'dex', t.roll5 <= 14, true, t.npc.dex, 1000000)) {
        t.npc.dex += 1;
      }
      text(' ');
      if (t.npc.maxstamina <= 30) {
        t.roll7 -= 1;
      }
      text(' ');
      if (t.npc.maxstamina >= 75) {
        t.roll7 += 4;
      }
      text(' ');
      if (t.npc.maxstamina >= 100) {
        t.roll7 += 5;
      }
      text(' ');
      if (t.npc.maxstamina >= 120) {
        t.roll7 += 15;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'maxstamina', t.roll7 <= 15, true, t.npc.maxstamina, 1000000)) {
        t.npc.maxstamina += 1;
      }
      text(' ');
      if (t.roll6 <= 5) {
        t.npc.health -= 5;
      }
      text(' ');
      if (t.npc.health <= 5) {
        t.npc.health = 5;
      }
      text(' ');
      if (t.roll7 === 2) {
        t.npc.oralwear += 20;
      }
      text(' ');
      if (t.npc.per <= 30) {
        t.roll6 -= 2;
      }
      text(' ');
      if (t.npc.per >= 85) {
        t.roll6 += 4;
      }
      text(' ');
      if (t.npc.per >= 120) {
        t.roll6 += 7;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'per', t.roll6 <= 10, true, t.npc.per, 1000000)) {
        t.npc.per += 1;
      }
      text(' ');
    }
    text('   ');
    if (t.npc.teacher === 1) {
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'aca', t.roll <= 5 && t.npc.aca < 90, true, t.npc.aca, 90)) {
        t.npc.aca += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'discipline',
          t.roll <= 2 && t.npc.discipline <= 89,
          true,
          t.npc.discipline,
          90,
        )
      ) {
        t.npc.discipline += 1;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'int', t.roll2 <= 8 && t.npc.int <= 89, true, t.npc.int, 90)) {
        t.npc.int += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'willpower',
          setup.raanaNinaRollLTEV1641(t.npc, 'willpower', t.roll3, 5) && t.npc.willpower <= 79,
          true,
          t.npc.willpower,
          80,
        )
      ) {
        t.npc.willpower += 1;
      }
      text(' ');
    }
    text('  ');
    if (t.npc.teacher === 2) {
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'tech', t.roll <= 5 && t.npc.tech < 100, true, t.npc.tech, 100)) {
        t.npc.tech += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'discipline',
          t.roll <= 2 && t.npc.discipline <= 89,
          true,
          t.npc.discipline,
          90,
        )
      ) {
        t.npc.discipline += 1;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'int', t.roll2 <= 8 && t.npc.int <= 99, true, t.npc.int, 100)) {
        t.npc.int += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'willpower',
          setup.raanaNinaRollLTEV1641(t.npc, 'willpower', t.roll3, 5) && t.npc.willpower <= 89,
          true,
          t.npc.willpower,
          90,
        )
      ) {
        t.npc.willpower += 1;
      }
      text('  ');
      if (t.traitroll <= 5 && t.npc.int >= 60 && t.npc.traittech <= 99 && t.npc.traittrad !== 100) {
        text(' ');
        t.npc.traittech += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.teacher === 3) {
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'discipline',
          t.roll <= 2 && t.npc.discipline <= 89,
          true,
          t.npc.discipline,
          90,
        )
      ) {
        t.npc.discipline += 1;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'int', t.roll2 <= 6 && t.npc.int <= 99, true, t.npc.int, 100)) {
        t.npc.int += 1;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'aca', t.roll2 === 5 && t.npc.aca < 100, true, t.npc.aca, 100)) {
        t.npc.aca += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'willpower',
          setup.raanaNinaRollLTEV1641(t.npc, 'willpower', t.roll3, 10) && t.npc.willpower <= 79,
          true,
          t.npc.willpower,
          80,
        )
      ) {
        t.npc.willpower += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'prest',
          t.npc.aca >= 90 && t.lossroll === 1,
          t.npc.aca >= 90,
          t.npc.prest,
          1000000,
        )
      ) {
        t.npc.prest += 1;
        if (t.npc.traittrad >= 75) {
          t.npc.prest += 1;
        }
      }
      text(' ');
    }
    text('  ');
    if (t.npc.teacher === 4) {
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'discipline',
          t.roll <= 3 && t.npc.discipline <= 99,
          true,
          t.npc.discipline,
          100,
        )
      ) {
        t.npc.discipline += 1;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'int', t.roll2 <= 6 && t.npc.int <= 109, true, t.npc.int, 110)) {
        t.npc.int += 1;
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'tech', t.roll2 === 5 && t.npc.tech < 100, true, t.npc.tech, 100)) {
        t.npc.tech += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'willpower',
          setup.raanaNinaRollLTEV1641(t.npc, 'willpower', t.roll3, 12) && t.npc.willpower <= 79,
          true,
          t.npc.willpower,
          80,
        )
      ) {
        t.npc.willpower += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'prest',
          t.npc.tech >= 90 && t.lossroll === 1,
          t.npc.tech >= 90,
          t.npc.prest,
          1000000,
        )
      ) {
        t.npc.prest += 1;
      }
      text('  ');
      if (t.traitroll <= 5 && t.npc.int >= 60 && t.npc.traittech <= 99 && t.npc.traittrad !== 100) {
        text(' ');
        t.npc.traittech += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.girlid === 10 && t.npc.program >= 1 && t.npc.happiness <= 99) {
    text(' ');
    t.npc.happiness += 1;
    text(' ');
  }
  text('   ');
  if (t.npc.dayblock === 12 && t.npc.state >= 1) {
    text(' ');
    s.gardenskill = t.npc.garden;
    text(' ');
  }
  text(' ');
  if (t.npc.dayblock === 15) {
    text(' ');
    s.accountskill = 0;
    text(' ');
    s.accountskill += t.npc.int;
    text(' ');
    s.accountskill += t.npc.discipline;
    text(' ');
    s.accountskill += t.npc.admin;
    text(' ');
    s.accountskill += t.npc.traitwork;
    text(' ');
    s.accountskill /= 4;
    text(' ');
    if (t.npc.status <= 2) {
      s.accountskill -= 5;
    }
    text(' ');
    if (t.npc.traitrel === 8 && t.npc.devotion >= 60) {
      s.accountskill += 10;
    }
    text(' ');
    s.accountskill = Math.round(s.accountskill);
    text(' ');
    s.accountid = t.npc.girlid;
    text(' ');
  }
  text(' ');
  if (t.npc.dayblock === 18) {
    text(' ');
    s.heraldskill = 0;
    text(' ');
    s.heraldskill += t.npc.int;
    text(' ');
    s.heraldskill += t.npc.charisma;
    text(' ');
    s.heraldskill += t.npc.beauty;
    text(' ');
    s.heraldskill += t.npc.per;
    text(' ');
    s.heraldskill /= 4;
    text(' ');
    if (t.npc.warfame >= 200) {
      s.heraldskill += 10;
    }
    text(' ');
    if (t.npc.warfame >= 600) {
      s.heraldskill += 10;
    }
    text(' ');
    if (t.npc.prest >= 100) {
      s.heraldskill += 10;
    }
    text(' ');
    if (t.npc.prest >= 300) {
      s.heraldskill += 10;
    }
    text(' ');
    if (t.npc.actnpc === s.firstwife && s.credit >= 10000 && t.npc.int >= 50) {
      s.heraldskill += 20;
    }
    text(' ');
    if (t.npc.age <= 16) {
      s.heraldskill -= 15;
    }
    text(' ');
    if (t.npc.status <= 2) {
      s.heraldskill -= 15;
    }
    text(' ');
    if (t.npc.traitstarlet >= 70) {
      s.heraldskill += 15;
    }
    text(' ');
    s.heraldskill = Math.round(s.heraldskill);
    text(' ');
  }
  text('   ');
  if (s.mch !== undefined) {
    text(' ');
    if (s.mch.yardslot1.type === 3) {
      text(' ');
      s.mch.yardslot1.other5 = 0;
      text(' ');
      for (t.work1 of values(s.npc)) {
        text(' ');
        if (t.work1.dayblock === 21) {
          s.mch.yardslot1.other5 += t.work1.discipline;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot2.type === 3) {
      text(' ');
      s.mch.yardslot2.other5 = 0;
      text(' ');
      for (t.work2 of values(s.npc)) {
        text(' ');
        if (t.work2.dayblock === 22) {
          s.mch.yardslot2.other5 += t.work2.discipline;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot3.type === 3) {
      text(' ');
      s.mch.yardslot3.other5 = 0;
      text(' ');
      for (t.work3 of values(s.npc)) {
        text(' ');
        if (t.work3.dayblock === 23) {
          s.mch.yardslot3.other5 += t.work3.discipline;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot4.type === 3) {
      text(' ');
      s.mch.yardslot4.other5 = 0;
      text(' ');
      for (t.work4 of values(s.npc)) {
        text(' ');
        if (t.work4.dayblock === 24) {
          s.mch.yardslot4.other5 += t.work4.discipline;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot7.type === 3) {
      text(' ');
      s.mch.yardslot7.other5 = 0;
      text(' ');
      for (t.work7 of values(s.npc)) {
        text(' ');
        if (t.work7.dayblock === 27) {
          s.mch.yardslot7.other5 += t.work7.discipline;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot8.type === 3) {
      text(' ');
      s.mch.yardslot8.other5 = 0;
      text(' ');
      for (t.work8 of values(s.npc)) {
        text(' ');
        if (t.work8.dayblock === 28) {
          s.mch.yardslot8.other5 += t.work8.discipline;
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.dayblock === 210 && s.mch.yardslot1.type === 3) {
      s.mch.yardslot1.other4 = setup.raanaTeenForemanSkillV1608(t.npc);
    }
    text(' ');
    if (t.npc.dayblock === 220 && s.mch.yardslot2.type === 3) {
      s.mch.yardslot2.other4 = setup.raanaTeenForemanSkillV1608(t.npc);
    }
    text(' ');
    if (t.npc.dayblock === 230 && s.mch.yardslot3.type === 3) {
      s.mch.yardslot3.other4 = setup.raanaTeenForemanSkillV1608(t.npc);
    }
    text(' ');
    if (t.npc.dayblock === 240 && s.mch.yardslot4.type === 3) {
      s.mch.yardslot4.other4 = setup.raanaTeenForemanSkillV1608(t.npc);
    }
    text(' ');
    if (t.npc.dayblock === 270 && s.mch.yardslot7.type === 3) {
      s.mch.yardslot7.other4 = setup.raanaTeenForemanSkillV1608(t.npc);
    }
    text(' ');
    if (t.npc.dayblock === 280 && s.mch.yardslot8.type === 3) {
      s.mch.yardslot8.other4 = setup.raanaTeenForemanSkillV1608(t.npc);
    }
    text('  ');
  }
  if (t.npc.dayblock === 29) {
    text(' ');
    t.npc.tempstamina -= 15;
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'med', t.npc.med < 80 && t.lossroll100 <= 10, true, t.npc.med, 80)) {
      t.npc.med += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'discipline',
        t.npc.discipline <= 89 && t.lossroll100 >= 90,
        true,
        t.npc.discipline,
        90,
      )
    ) {
      t.npc.discipline += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'int',
        t.npc.int <= 89 && (t.lossroll100 === 55 || t.lossroll100 === 69),
        true,
        t.npc.int,
        90,
      )
    ) {
      t.npc.int += 1;
    }
    text(' ');
  }
  if (t.npc.dayblock === 33) {
    text(' ');
    t.npc.tempstamina -= 10;
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(t.npc, 'tech', t.npc.tech < 100 && t.lossroll100 <= 5, true, t.npc.tech, 100)
    ) {
      t.npc.tech += 1;
    }
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'med', t.npc.med < 130 && t.lossroll100 <= 10, true, t.npc.med, 130)) {
      t.npc.med += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'discipline',
        t.npc.discipline <= 89 && t.lossroll100 >= 95,
        true,
        t.npc.discipline,
        90,
      )
    ) {
      t.npc.discipline += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'int',
        t.npc.int <= 109 &&
          (t.lossroll100 === 55 || t.lossroll100 === 69 || t.lossroll100 === 66 || t.lossroll100 >= 97),
        true,
        t.npc.int,
        110,
      )
    ) {
      t.npc.int += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'prest',
        t.npc.prest <= 999 && t.lossroll100 <= 6,
        true,
        t.npc.prest,
        1000,
      )
    ) {
      t.npc.prest += 1;
    }
    text(' ');
  }
}
