// Migrated from Twine passage "Mid" (tags: nobr).
import { either, include, random, s, setup, t, text, values } from '../../api';

export const meta = { name: 'Mid', tags: ['nobr'] };

export default function p_Mid() {
  if (t.npc.raanaFirstTitan === true) {
    setup.raanaLaraQuestDailyV1696(t.npc);
  }
  t.lossroll = random(1, 6);
  t.lossroll100 = random(1, 100);
  if (
    t.npc.raanaVeraKestrel === true &&
    t.npc.raanaEvilBitch === true &&
    t.npc.status === 10 &&
    t.npc.masterlove >= 110
  ) {
    text('     ');
    t.npc.raanaEvilBitch = false;
    text(' ');
  }
  if (
    t.npc.raanaVeraKestrel === true &&
    t.npc.raanaEvilBitch === true &&
    t.npc.state >= 1 &&
    t.npc.age >= 18 &&
    t.npc.sleep >= 11 &&
    t.npc.sleep <= 19 &&
    t.npc.sleep in t.roommates
  ) {
    text('     ');
    if (t.npc.raanaVeraRoomTickDay !== s.days) {
      text('         ');
      t.npc.raanaVeraRoomTickDay = s.days;
      text('         ');
      t.raanaVeraRoomEligible = false;
      text('         ');
      for (t.other of values(t.roommates[t.npc.sleep])) {
        text('             ');
        if (t.other !== t.npc && t.other.state >= 1 && t.other.age >= 18 && t.other.willpower < t.npc.willpower) {
          text('                 ');
          t.raanaVeraRoomEligible = true;
          text('                 ');
          if (t.other.likesadist <= 50 && random(1, 100) <= 20) {
            text('                     ');
            t.other.willpower = Math.max(-15, t.other.willpower - 1);
            text('                 ');
          }
          text('             ');
        }
        text('         ');
      }
      text('         ');
      if (t.raanaVeraRoomEligible === true) {
        text('             ');
        t.npc.masterlove += 1;
        text('                          ');
        t.npc.happiness += 1;
        text('         ');
      }
      text('     ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.state >= 1 || (t.npc.state === -3 && t.npc.girlid !== 49)) {
    text(' ');
    include('GenCheck');
    text('   ');
    t.npc.arousal += random(0, 4);
    text(' ');
    if (t.npc.traitnymfo >= 75) {
      t.npc.arousal += random(3, 6);
    }
    text(' ');
    if (t.npc.traitperv >= 75) {
      t.npc.arousal += either(0, 0, 0, 0, 1, 2, 3, 4, 5);
    }
    text(' ');
    if (t.npc.tempstamina < 10) {
      t.npc.arousal -= 5;
    }
    text('  ');
    if (t.npc.health <= t.npc.toughness / 3) {
      t.npc.arousal -= 5;
    }
    text('  ');
    if (t.npc.seximp === 2) {
      t.npc.arousal += random(3, 8);
    }
    text(' ');
    if (t.npc.happiness <= 9) {
      t.npc.arousal -= 5;
    }
    text(' ');
    if (t.npc.happiness <= 25) {
      t.npc.arousal -= 2;
    }
    text(' ');
    if (t.npc.likesadist <= 9) {
      t.npc.arousal -= 2;
    }
    text(' ');
    if (t.npc.likesadist <= 29) {
      t.npc.arousal -= 2;
    }
    text(' ');
    if (t.npc.likesadist >= 40) {
      t.npc.arousal += 2;
    }
    text(' ');
    if (t.npc.likesadist >= 60) {
      t.npc.arousal += 2;
    }
    text(' ');
    if (t.npc.likesadist >= 80) {
      t.npc.arousal += 2;
    }
    text(' ');
    if (t.npc.age >= 45) {
      t.npc.arousal -= 1;
    }
    text(' ');
    if (t.npc.age >= 65) {
      t.npc.arousal -= 1;
    }
    text(' ');
    if (t.npc.age >= 65 && t.npc.sex === 0) {
      t.npc.arousal -= 1;
    }
    text(' ');
    if (t.npc.stress >= 3) {
      t.npc.arousal -= 3;
    }
    text(' ');
    if (t.npc.stable >= 1) {
      t.npc.arousal += 1;
    }
    text(' ');
    if (t.npc.dayblock === 2 || t.npc.dayblock === 11 || t.npc.dayblock === 20) {
      t.npc.arousal -= 5;
    }
    text(' ');
    if (t.npc.scarefactor >= 2) {
      t.npc.arousal -= 5;
    }
    text(' ');
    if (t.npc.pain >= 3) {
      t.npc.arousal -= 4;
    }
    text(' ');
    if (t.npc.analwear >= 25) {
      t.npc.arousal -= 2;
    }
    text(' ');
    if (t.npc.pussywear >= 25) {
      t.npc.arousal -= 2;
    }
    text(' ');
    if (t.npc.relonce === true && t.npc.belted !== 1 && t.npc.belted !== 2) {
      t.npc.arousal -= 15;
    }
    text(' ');
    if (t.npc.traitvanilla >= 1) {
      t.npc.arousal -= 1;
    }
    text(' ');
    if (t.npc.traitvanilla >= 50) {
      t.npc.arousal -= 1;
    }
    text(' ');
    if (t.npc.traitpure >= 75) {
      t.npc.arousal -= 1;
    }
    text(' ');
    if (t.npc.actnpc === 132) {
      t.testar = t.npc.arousal;
    }
    text(' ');
    if (t.npc.wear === 'hakusan') {
      text(' ');
      if (t.npc.likesadist >= 60 || t.npc.traitperv >= 51) {
        text(' ');
        t.npc.arousal += random(1, 3);
        text(' ');
      } else {
        text(' ');
        if (t.lossroll100 <= 30) {
          text(' ');
          t.npc.arousal -= 1;
          text(' ');
        } else if (t.lossroll100 <= 70) {
          text(' ');
        } else {
          text(' ');
          t.npc.arousal += 1;
          text(' ');
          if (t.lossroll <= 3 && t.npc.likesadist <= 49) {
            text(' ');
            t.hakusaninc = true;
            text(' ');
            t.npc.likesadist += 1;
            text(' ');
          }
          text(' ');
        }
        text('  ');
      }
      text('  ');
    }
    text('    ');
    if (t.npc.arousal > 9 && t.lossroll <= 2 && t.npc.belted !== 1 && t.npc.belted !== 2) {
      t.npc.arousal -= 12;
    }
    text('  ');
    if (t.npc.arousal > 15 && t.npc.likesadist <= 39) {
      t.npc.arousal = 12;
    }
    text(' ');
    if (t.npc.arousal > 20 && t.npc.likesadist <= 74) {
      t.npc.arousal = 15;
    }
    text(' ');
    if (t.npc.arousal > 20) {
      t.npc.arousal = 20;
    }
    text(' ');
    if (t.npc.age < 18) {
      t.npc.arousal = 0;
    }
    text('  ');
    if (t.npc.arousal < -3 && t.npc.likesadist <= 39) {
      t.npc.arousal = -3;
    }
    text(' ');
    if (t.npc.arousal < 0 && t.npc.likesadist >= 40) {
      t.npc.arousal = 0;
    }
    text('   ');
    if (t.npc.orgtoday >= 1) {
      t.npc.orgtoday = 0;
    }
    text('  ');
    if (t.npc.sex === 0) {
      t.npc.didring = 0;
    }
    text('   ');
    if (t.npc.headimp === 1) {
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(t.npc, 'int', t.lossroll100 <= 10 && t.npc.int <= 139, true, t.npc.int, 140)
      ) {
        t.npc.int += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(t.npc, 'tech', t.lossroll100 <= 8 && t.npc.tech <= 129, true, t.npc.tech, 130)
      ) {
        t.npc.tech += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(t.npc, 'aca', t.lossroll100 >= 95 && t.npc.aca <= 99, true, t.npc.aca, 100)
      ) {
        t.npc.aca += 1;
      }
      text(' ');
    }
    text('  ');
    if (
      t.npc.girlid === 56 &&
      t.npc.dayblock === 999 &&
      s.wopos >= 5 &&
      s.followers <= 2 &&
      s.dayend === true &&
      (s.cs1_girlid === 45 || s.cs2_girlid === 45 || s.cs3_girlid === 45 || s.cs4_girlid === 45)
    ) {
      text(' ');
      t.kathapp = true;
      text(' ');
      t.npc.happiness += 3;
      text(' ');
    }
    text('  ');
    if (s.mctraitmis >= 100 && t.npc.state >= 1 && t.npc.sex === 1 && t.npc.age >= 18) {
      text(' ');
      if (t.npc.masterlove >= 20) {
        text(' ');
        t.npc.masterlove -= 2;
        text(' ');
      }
      text(' ');
      if (t.lossroll100 <= 35 && t.npc.scarefactor <= 3) {
        text(' ');
        t.npc.scarefactor += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.dayblock !== 25 && t.npc.dayblock !== 26 && t.npc.dayblock !== 409) {
      text(' ');
      include('TitleTraits');
      text('  ');
    }
    text(' ');
    if (t.npc.traitaddict >= 1) {
      text(' ');
      include('Addict');
      text(' ');
    }
    text(' ');
    t.salcheck = true;
    text(' ');
    if (setup.raanaLaraMercV1699(t.npc)) {
      t.npc.salary = 150;
    }
    text(' ');
    include('SalScript');
    text(' ');
    delete t.salcheck;
    text(' ');
    if (
      t.npc.dayblock !== 25 &&
      t.npc.dayblock !== 26 &&
      t.npc.dayblock !== 409 &&
      (t.npc.bondage <= 0 || t.npc.bondage >= 10)
    ) {
      text(' ');
      include('Rooms');
      text(' ');
    }
    text('  ');
    if (t.npc.relonce === true) {
      t.npc.relonce = false;
    }
    text(' ');
  }
  text('    ');
  if (t.npc.bondage <= 0) {
    t.npc.daysabond = 0;
  }
  text(' ');
  if (t.npc.bondage >= 1 && t.npc.bondage <= 9) {
    include('BondRules2');
  }
  text('  ');
  if (t.npc.health < t.npc.toughness) {
    t.npc.health += 5;
  }
  text('  ');
  if (t.npc.traitrel === 55) {
    t.npc.health += 5;
  }
  text('  ');
  if (t.npc.healimp === 1) {
    t.npc.health += 5;
  }
  text(' ');
  if (t.npc.healimp === 2) {
    t.npc.health += 10;
  }
  text(' ');
  if (t.npc.healimp === 3) {
    t.npc.health += 15;
  }
  text(' ');
  if (t.npc.health > t.npc.toughness) {
    t.npc.health = t.npc.toughness;
  }
  text(' ');
  if (t.npc.bondage !== 3 && t.npc.bondage !== 1) {
    text(' ');
    if (t.npc.tempstamina < t.npc.maxstamina) {
      text(' ');
      t.npc.tempstamina += 10;
      text(' ');
      if (t.npc.healimp >= 1) {
        t.npc.tempstamina += 5;
      }
      text(' ');
      if (t.badaddiction === undefined) {
        t.npc.tempstamina += t.npc.maxstamina / 3;
      }
      text(' ');
      t.npc.tempstamina = Math.round(t.npc.tempstamina);
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.bondage === 3 || t.npc.bondage === 1) {
    text(' ');
    if (t.npc.tempstamina < t.npc.maxstamina) {
      t.npc.tempstamina += 10;
    }
    text(' ');
  }
  text(' ');
  if (t.badaddiction >= 1) {
    text(' ');
    if (t.npc.tempstamina > t.badaddiction) {
      t.npc.tempstamina -= t.badaddiction;
    }
    text(' ');
  }
  text(' ');
  if (t.npc.tempstamina > t.npc.maxstamina) {
    t.npc.tempstamina = t.npc.maxstamina;
  }
  text(' ');
  if (t.npc.spankmarks >= 1) {
    t.npc.spankmarks -= 3;
  }
  text(' ');
  if (t.npc.whipmarks >= 1) {
    t.npc.whipmarks -= 3;
  }
  text(' ');
  if (t.npc.spankmarks < 0) {
    t.npc.spankmarks = 0;
  }
  text(' ');
  if (t.npc.whipmarks < 0) {
    t.npc.whipmarks = 0;
  }
  text(' ');
  if (t.npc.oralgag !== true) {
    t.npc.oralwear -= 7;
  }
  text(' ');
  if (t.npc.bondage !== 3) {
    text('  ');
    if (t.npc.pussywear <= 12) {
      t.npc.pussywear -= 2;
    }
    text(' ');
    if (t.npc.pussywear <= 25) {
      t.npc.pussywear -= 3;
    }
    text(' ');
    if (t.npc.pussywear >= 75) {
      t.npc.pussywear += 3;
    }
    text(' ');
    if (t.npc.analwear <= 25) {
      t.npc.analwear -= 3;
    }
    text(' ');
    if (t.npc.analwear >= 75 && t.npc.analhook !== true) {
      t.npc.analwear += 3;
    }
    text(' ');
    t.npc.pussywear -= 7;
    text(' ');
    if (t.npc.analhook !== true) {
      t.npc.analwear -= 6;
    }
    text('  ');
    if (t.npc.traitkali >= 100) {
      text(' ');
      if (t.npc.pussywear >= 12) {
        t.npc.pussywear -= 3;
      }
      text(' ');
      if (t.npc.analwear >= 12) {
        t.npc.analwear -= 3;
      }
      text(' ');
      if (t.npc.nipplewear >= 12) {
        t.npc.nipplewear -= 3;
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.npc.clamped === false) {
    text(' ');
    t.npc.nipplewear -= 4;
    text(' ');
  }
  text(' ');
  if (t.npc.pussywear >= 150) {
    t.npc.pussywear = 150;
  }
  text(' ');
  if (t.npc.analwear >= 150) {
    t.npc.analwear = 150;
  }
  text(' ');
  if (t.npc.oralwear >= 150) {
    t.npc.oralwear = 150;
  }
  text(' ');
  if (t.npc.nipplewear >= 150) {
    t.npc.nipplewear = 150;
  }
  text(' ');
  if (t.npc.pussywear < 0) {
    t.npc.pussywear = 0;
  }
  text(' ');
  if (t.npc.analwear < 0) {
    t.npc.analwear = 0;
  }
  text(' ');
  if (t.npc.oralwear < 0) {
    t.npc.oralwear = 0;
  }
  text(' ');
  if (t.npc.nipplewear < 0) {
    t.npc.nipplewear = 0;
  }
  text(' ');
  if (t.npc.bondage <= 0) {
    t.npc.hygiene = 60;
  }
  text('  ');
  if (t.npc.pain >= 10 && t.lossroll <= 2 && t.npc.willpower >= 10 && t.npc.humiliation >= 15) {
    t.npc.willpower -= 1;
  }
  text(' ');
  if (t.npc.humiliation >= 15) {
    t.npc.willpower -= 1;
    t.npc.humiliation = 8;
  }
  text(' ');
  if (
    setup.raanaTeenGrowthAttemptV1608(
      t.npc,
      'discipline',
      t.npc.afraid >= 3 && t.lossroll === 1 && t.npc.discipline <= 79,
      t.npc.afraid >= 3,
      t.npc.discipline,
      80,
    )
  ) {
    t.npc.discipline += 1;
  }
  text(' ');
  if (
    setup.raanaTeenGrowthAttemptV1608(
      t.npc,
      'discipline',
      t.npc.afraid >= 10 && t.lossroll === 5 && t.npc.discipline <= 79,
      t.npc.afraid >= 10,
      t.npc.discipline,
      80,
    )
  ) {
    t.npc.discipline += 1;
  }
  text(' ');
  if (t.npc.afraid >= 1) {
    t.npc.masterlove -= 1;
  }
  text(' ');
  if (t.npc.afraid >= 8) {
    t.npc.masterlove -= 1;
  }
  text(' ');
  if (t.npc.defcount >= 1 && t.lossroll <= 2) {
    t.npc.defcount -= 1;
  }
  text(' ');
  if (t.npc.defcount >= 10) {
    t.npc.defcount -= 1;
  }
  text(' ');
  if (t.npc.defcount >= 20 && t.lossroll <= 3) {
    t.npc.defcount -= 1;
  }
  text(' ');
  if (
    setup.raanaTeenGrowthAttemptV1608(
      t.npc,
      'willpower',
      t.npc.defcount >= 15 && t.lossroll === 1,
      t.npc.defcount >= 15,
      t.npc.willpower,
      1000000,
    )
  ) {
    t.npc.willpower += 1;
  }
  text(' ');
  if (t.npc.happiness <= 4 && t.lossroll === 3) {
    t.npc.charisma -= 1;
  }
  text(' ');
  if (t.npc.charisma <= 6) {
    t.npc.charisma = 6;
  }
  text(' ');
  t.npc.give = 0;
  text('  ');
  if (t.npc.bondage >= 1 && t.npc.masterlove <= 74 && t.npc.likesadist <= 39 && t.npc.afraid <= 9) {
    t.npc.afraid += 1;
  }
  text(' ');
  if (
    t.npc.masterlove <= 49 &&
    t.npc.likesadist <= 29 &&
    t.npc.afraid <= 14 &&
    s.masterbeauty <= 29 &&
    (t.npc.pussywear >= 40 || t.npc.analwear >= 40 || t.npc.oralwear >= 40)
  ) {
    t.npc.afraid += 1;
  }
  text('   ');
  if (t.prowler === true) {
    text(' ');
    if (t.npc.happiness >= 52 && t.npc.willpower <= 39) {
      t.npc.happiness -= t.prows * 2;
    }
    text(' ');
    if (t.npc.fear <= 9 && t.npc.willpower <= 79) {
      t.npc.fear += 1;
    }
    text(' ');
    if (t.npc.fear <= 9 && t.prows >= 4) {
      t.npc.fear += 1;
    }
    text(' ');
    if (t.npc.fear <= 9 && t.prows >= 8) {
      t.npc.fear += 1;
    }
    text(' ');
  }
  text(' ');
  t.taintroll = random(1, 100);
  text(' ');
  t.taintroll -= t.prows;
  text(' ');
  if (t.prowler === true && t.taintroll <= 2 && t.npc.taint <= 9 && t.npc.state >= 1) {
    text(' ');
    if (t.npc.title === 5 || t.npc.traitextro >= 75 || t.npc.dayblock === 5) {
      text(' ');
      t.npc.taint += 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (
    t.npc.necklace !== 5 &&
    t.npc.nightblock !== 4 &&
    (t.npc.taint === 24 || t.npc.taint === 34 || t.npc.taint === 54)
  ) {
    text(' ');
    t.npc.kind -= 5;
    text(' ');
    t.npc.aca -= 5;
    text(' ');
    t.npc.tech -= 5;
    text(' ');
    t.npc.int -= 5;
    text(' ');
    t.npc.beauty -= 5;
    text(' ');
    t.npc.charisma -= 5;
    text(' ');
    if (t.npc.str <= 125) {
      t.npc.str += 5;
    }
    text(' ');
    if (t.npc.melee <= 128) {
      t.npc.melee += 2;
    }
    text(' ');
    t.npc.taint += 1;
    text(' ');
  }
  text(' ');
  if (t.npc.taint >= 100 && t.npc.transformed === undefined && t.npc.state === 1) {
    text(' ');
    t.npc.willpower = -25;
    text(' ');
    t.npc.transformed = 1;
    text(' ');
    t.justclear = true;
    text(' ');
    include('ClearSlot');
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 54 && t.npc.taint >= 1) {
    text(' ');
    t.npc.taint -= 1;
    text(' ');
  }
  text('  ');
  if (
    setup.raanaTeenGrowthAttemptV1608(
      t.npc,
      'charisma',
      t.npc.willpower >= 30 && t.npc.happiness >= 75 && t.lossroll === 1 && t.npc.charisma <= 59,
      t.npc.willpower >= 30 && t.npc.happiness >= 75,
      t.npc.charisma,
      60,
    )
  ) {
    t.npc.charisma += 1;
  }
  text('  ');
  if (t.npc.girlid === 10 && t.npc.state === 0) {
    text(' ');
    if (t.npc.willpower <= 4 || t.npc.likesadist >= 60) {
      text(' ');
      t.npc.analwear = 70;
      text(' ');
      t.npc.oralwear = 70;
      text(' ');
      t.npc.pussywear = 70;
      text(' ');
      if (t.npc.oralxp <= 119) {
        t.npc.oralxp += 1;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          t.npc,
          'pussyxp',
          t.npc.pussyxp <= 119 && s.lossroll <= 2,
          true,
          t.npc.pussyxp,
          120,
        )
      ) {
        t.npc.pussyxp += 1;
      }
      text(' ');
      if (t.npc.analxp <= 119) {
        t.npc.analxp += 1;
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.traitrel === 12 && t.npc.willpower >= 15) {
    text(' ');
    t.hellroll = random(1, 100);
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'devotion',
        t.hellroll >= 95 && t.npc.devotion <= 79,
        true,
        t.npc.devotion,
        80,
      )
    ) {
      t.npc.devotion += 1;
    }
    text(' ');
    if (t.hellroll <= 2 && t.npc.charisma <= 99 && t.npc.devotion >= 60) {
      text(' ');
      t.npc.charisma += 1;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.traitrel === 66) {
    text(' ');
    if (t.lossroll <= 2 && t.npc.traitpure >= 1) {
      text(' ');
      t.npc.traitpure -= 1;
      text(' ');
    }
    text(' ');
    if (t.lossroll === 6 && t.npc.kind >= 30) {
      text(' ');
      t.npc.kind -= 1;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.traitrel === 55) {
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'taint',
        t.npc.taint <= 99 && t.lossroll100 <= 75,
        true,
        t.npc.taint,
        100,
      )
    ) {
      t.npc.taint += 1;
    }
    text(' ');
    if (t.npc.willpower <= 19) {
      t.npc.willpower += 1;
    }
    text(' ');
    if (t.npc.likesadist <= 99) {
      t.npc.likesadist += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'maxstamina',
        t.npc.maxstamina <= 109 && t.lossroll100 <= 25,
        true,
        t.npc.maxstamina,
        110,
      )
    ) {
      t.npc.maxstamina += 1;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.traitrel === 5 || t.npc.traitrel === 8) {
    text(' ');
    t.faccor = 25;
    text('  ');
    if (t.npc.traitrel === 5) {
      text(' ');
      t.faccor = s.faction.christian.depravity;
      t.faccor *= 3;
      text(' ');
    }
    text(' ');
    if (
      t.lossroll === 1 &&
      t.npc.likesadist >= t.faccor &&
      t.npc.traitnymfo <= 50 &&
      t.npc.traitperv <= 50 &&
      t.npc.devotion >= 30
    ) {
      t.npc.likesadist -= 1;
    }
    text(' ');
  }
  text('  ');
  if (t.lossroll === 1 && t.npc.willpower <= 4 && t.npc.devotion >= 15 && t.npc.girlid !== 54) {
    t.npc.devotion -= 1;
  }
  text('  ');
  t.npc.devotion += random(-2, 2);
  text(' ');
  if (t.npc.willpower <= 4 && t.npc.devotion >= 10 && s.lossroll <= 2) {
    t.npc.devotion -= 1;
  }
  text(' ');
  if (
    setup.raanaTeenGrowthAttemptV1608(
      t.npc,
      'devotion',
      t.npc.willpower >= 20 &&
        t.npc.traitrel === 5 &&
        s.lossroll <= 2 &&
        s.faction.ikaanos.corruption >= 75 &&
        t.npc.likesadist <= 29,
      t.npc.willpower >= 20 && t.npc.traitrel === 5 && s.faction.ikaanos.corruption >= 75 && t.npc.likesadist <= 29,
      t.npc.devotion,
      1000000,
    )
  ) {
    t.npc.devotion += 1;
  }
  text(' ');
  if (t.npc.devotion < 0) {
    t.npc.devotion = 0;
  }
  text('   ');
  if (t.npc.girlid === 18) {
    text('  ');
    if (s.npc.av19.state >= 1 && t.npc.happiness >= 10 && t.npc.happiness <= 67 && s.npc.av19.bondage <= 0) {
      t.npc.happiness += 3;
    }
    text('  ');
    if (s.npc.av19.state <= -1 && t.npc.happiness >= 17) {
      t.npc.happiness -= 5;
    }
    text(' ');
    if (s.npc.av19.state >= 1) {
      text('  ');
      if (s.npc.av19.scarefactor >= 5 && t.npc.scarefactor <= 4) {
        t.npc.scarefactor += 1;
      }
      text('  ');
      if (s.npc.av19.happiness <= 9 && t.npc.happiness >= 24) {
        t.npc.happiness -= 2;
      }
      text('  ');
      if (s.npc.av19.masterlove <= 14 && t.npc.masterlove >= 12) {
        t.npc.masterlove -= 2;
      }
      text('  ');
      if (s.npc.av19.masterlove >= 75 && t.npc.masterlove <= 59) {
        t.npc.masterlove += 1;
      }
      text('  ');
      if (s.npc.av19.bondage >= 10 && t.npc.masterlove >= 17) {
        t.npc.masterlove -= 2;
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (t.npc.girlid === 19) {
    text('  ');
    if (s.npc.av18.state >= 1 && t.npc.happiness >= 10 && t.npc.happiness <= 67 && s.npc.av18.bondage <= 0) {
      t.npc.happiness += 3;
    }
    text('  ');
    if (s.npc.av18.state <= -1 && t.npc.happiness >= 17) {
      t.npc.happiness -= 5;
    }
    text(' ');
    if (s.npc.av18.state >= 1) {
      text('  ');
      if (s.npc.av18.scarefactor >= 5 && t.npc.scarefactor <= 4) {
        t.npc.scarefactor += 1;
      }
      text('  ');
      if (s.npc.av18.happiness <= 9 && t.npc.happiness >= 24) {
        t.npc.happiness -= 2;
      }
      text('  ');
      if (s.npc.av18.masterlove <= 14 && t.npc.masterlove >= 12) {
        t.npc.masterlove -= 2;
      }
      text('  ');
      if (s.npc.av18.masterlove >= 75 && t.npc.masterlove <= 59) {
        t.npc.masterlove += 1;
      }
      text('  ');
      if (s.npc.av18.bondage >= 10 && t.npc.masterlove >= 17) {
        t.npc.masterlove -= 2;
      }
      text('  ');
      if (s.npc.av18.bondage >= 1 && s.npc.av18.bondage <= 9 && t.npc.likesadist <= 29) {
        t.npc.masterlove -= 2;
        t.npc.scarefactor += 1;
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (t.npc.girlid === 1 && s.quest_tori >= 1) {
    text('  ');
    if (s.npc.av42.state >= 1 && t.npc.happiness >= 10 && t.npc.happiness <= 67 && s.npc.av42.bondage <= 0) {
      t.npc.happiness += 3;
    }
    text('  ');
    if (s.npc.av42.state <= -1 && t.npc.happiness >= 17) {
      t.npc.happiness -= 5;
    }
    text(' ');
    if (s.npc.av42.state >= 1) {
      text('  ');
      if (s.npc.av42.scarefactor >= 5 && t.npc.scarefactor <= 4) {
        t.npc.scarefactor += 1;
      }
      text('  ');
      if (s.npc.av42.happiness <= 9 && t.npc.happiness >= 24) {
        t.npc.happiness -= 2;
      }
      text('  ');
      if (s.npc.av42.masterlove <= 14 && t.npc.masterlove >= 12) {
        t.npc.masterlove -= 2;
      }
      text('  ');
      if (s.npc.av42.masterlove >= 75 && t.npc.masterlove <= 59) {
        t.npc.masterlove += 1;
      }
      text('  ');
      if (s.npc.av42.bondage >= 10 && t.npc.masterlove >= 17) {
        t.npc.masterlove -= 2;
      }
      text('  ');
      if (s.npc.av42.bondage >= 1 && s.npc.av42.bondage <= 9 && t.npc.likesadist <= 29) {
        t.npc.masterlove -= 2;
        t.npc.scarefactor += 1;
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (t.npc.girlid === 42 && s.quest_tori >= 1) {
    text('  ');
    if (s.npc.av1.state >= 1 && t.npc.happiness >= 10 && t.npc.happiness <= 67 && s.npc.av1.bondage <= 0) {
      t.npc.happiness += 3;
    }
    text('  ');
    if (s.npc.av1.state <= -1 && t.npc.happiness >= 17 && s.ownlov >= 1) {
      t.npc.happiness -= 5;
    }
    text(' ');
    if (s.npc.av1.state >= 1) {
      text('  ');
      if (s.npc.av1.scarefactor >= 5 && t.npc.scarefactor <= 4) {
        t.npc.scarefactor += 2;
      }
      text('  ');
      if (s.npc.av1.happiness <= 9 && t.npc.happiness >= 24) {
        t.npc.happiness -= 2;
      }
      text('  ');
      if (s.npc.av1.masterlove <= 14 && t.npc.masterlove >= 12) {
        t.npc.masterlove -= 2;
      }
      text('  ');
      if (s.npc.av1.masterlove >= 75 && t.npc.masterlove <= 59) {
        t.npc.masterlove += 1;
      }
      text('  ');
      if (s.npc.av1.bondage >= 10 && t.npc.masterlove >= 17) {
        t.npc.masterlove -= 2;
      }
      text('  ');
      if (s.npc.av1.bondage >= 1 && s.npc.av1.bondage <= 9 && t.npc.likesadist <= 29) {
        t.npc.masterlove -= 2;
        t.npc.scarefactor += 1;
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.faction.ikaanos.corruption <= 9 && s.lossroll <= 3) {
    text(' ');
    if (t.npc.likesadist >= 19) {
      t.npc.likesadist -= 1;
    }
    text(' ');
  }
  text(' ');
  if (s.faction.ikaanos.corruption <= 24 && s.lossroll <= 2) {
    text(' ');
    if (t.npc.likesadist >= 19) {
      t.npc.likesadist -= 1;
    }
    text(' ');
  }
  text(' ');
  if (s.faction.ikaanos.corruption >= 90) {
    text(' ');
    if (t.npc.likesadist <= 24) {
      t.npc.likesadist += 1;
    }
    text(' ');
  }
  text(' ');
  t.npc.walk = 0;
  text(' ');
  t.npc.dinner = 0;
  text(' ');
  t.npc.dinnertime = 0;
  text('  ');
  t.npc.humiliation -= 3;
  text(' ');
  if (t.npc.humiliation < 0) {
    t.npc.humiliation = 0;
  }
  text(' ');
  t.npc.pain -= 3;
  text(' ');
  if (t.npc.pain < 0) {
    t.npc.pain = 0;
  }
  text(' ');
  t.npc.stress -= 3;
  text(' ');
  if (t.npc.stress < 0) {
    t.npc.stress = 0;
  }
  text(' ');
  if (t.npc.willpower < -15) {
    t.npc.willpower = -15;
  }
  text(' ');
  if (
    setup.raanaTeenGrowthAttemptV1608(
      t.npc,
      'willpower',
      t.npc.willpower < -10 && t.lossroll === 1,
      true,
      t.npc.willpower,
      -10,
    )
  ) {
    t.npc.willpower += 1;
  }
  text(' ');
  if (t.npc.happiness >= 61 && t.npc.happiness <= 90) {
    t.npc.happiness -= 1;
  }
  text(' ');
  if (t.npc.happiness >= 91) {
    t.npc.happiness -= 1;
  }
  text(' ');
  if (t.npc.happiness >= 93 && t.npc.age <= 19) {
    t.npc.happiness -= 1;
  }
  text(' ');
  if (t.npc.happiness >= 100) {
    t.npc.happiness = 100;
  }
  text(' ');
  if (t.npc.happiness <= -16) {
    t.npc.happiness = -15;
  }
  text(' ');
  if (t.npc.masterlove <= -16) {
    t.npc.masterlove = -15;
  }
  text('  ');
  if (t.npc.aback2 === 23 && t.npc.happiness > 60 && t.npc.newrandie === true) {
    text(' ');
    t.npc.happiness = 60;
    text(' ');
  }
  text('  ');
  delete t.grat;
  text(' ');
  if (t.npc.salarynow > t.npc.salary * 1.5 || (t.npc.girlid === 11 && s.quest_aria >= 20 && s.ariareploot <= 99)) {
    t.grat = true;
  }
  text(' ');
  if (t.npc.scarefactor >= 2 && t.lossroll <= 4 && t.npc.masterlove >= 20) {
    t.npc.masterlove -= 1;
  }
  text(' ');
  if (t.npc.scarefactor >= 6 && t.npc.masterlove >= 25) {
    t.npc.masterlove -= 2;
  }
  text(' ');
  if (t.npc.traitmat >= 60) {
    t.allo = 100;
  } else {
    t.allo = 400;
  }
  text('  ');
  if (t.npc.masterlove >= 61 && t.lossroll <= 2 && t.npc.masterlove <= 109 && t.grat !== true) {
    t.npc.masterlove -= 1;
  }
  text('  ');
  if (
    t.npc.masterlove >= 41 &&
    t.lossroll === 5 &&
    t.npc.masterlove <= 109 &&
    t.grat !== true &&
    t.npc.age <= 19 &&
    t.npc.age >= 13 &&
    t.npc.mychild !== true
  ) {
    t.npc.masterlove -= 1;
  }
  text(' ');
  t.undy = random(1, 100);
  text(' ');
  if (s.diff >= 3) {
    t.undy -= 10;
  }
  text(' ');
  if (t.npc.masterlove >= 120 && t.undy <= 5) {
    t.npc.masterlove -= 1;
  }
  text(' ');
  if (t.npc.masterlove >= 130) {
    t.npc.masterlove = 130;
  }
  text('  ');
  t.ange = 1;
  text(' ');
  if (t.npc.traitbrat >= 51) {
    t.ange -= either(0, 1);
  }
  text(' ');
  if (t.ange === 1) {
    t.npc.scarefactor -= 1;
  }
  text(' ');
  if (t.npc.scarefactor < 0) {
    t.npc.scarefactor = 0;
  }
  text('  ');
  if (t.npc.likesadist >= 80) {
    text(' ');
    t.sexcap = 60;
    text(' ');
  } else if (t.npc.likesadist >= 60) {
    text(' ');
    t.sexcap = 30;
    text(' ');
  }
  text(' ');
  if (t.npc.pussyxp >= 10 && t.npc.likepussy < t.sexcap && t.lossroll <= 2) {
    text(' ');
    t.npc.likepussy += 1;
    text(' ');
  }
  text(' ');
  if (t.npc.analxp >= 10 && t.npc.likeanal < t.sexcap && t.lossroll >= 4) {
    text(' ');
    t.npc.likeanal += 1;
    text(' ');
  }
  text(' ');
  if (t.npc.oralxp >= 10 && t.npc.likeoral < t.sexcap && (t.lossroll === 3 || t.lossroll === 6)) {
    text(' ');
    t.npc.likeoral += 1;
    text(' ');
  }
  text('  ');
  if (t.npc.bondage === 0) {
    t.npc.afraid -= 1;
  }
  text(' ');
  if (t.npc.bondage === 0 && t.npc.traitjaded >= 90) {
    t.npc.afraid -= 1;
  }
  text(' ');
  if (t.npc.willpower >= 70) {
    t.npc.afraid -= 1;
  }
  text(' ');
  if (t.npc.afraid < 0) {
    t.npc.afraid = 0;
  }
  text('  ');
  delete t.blocklike;
  text('  ');
  if (t.npc.girlid === 11 && t.npc.traitsmr >= 1) {
    text(' ');
    if (t.npc.likesadist > 150) {
      t.npc.likesadist = 150;
    }
    text(' ');
    t.blocklike = true;
    text(' ');
  }
  text('  ');
  if (t.npc.traitkali >= 100 && t.blocklike !== true) {
    text(' ');
    if (t.npc.likesadist > 130) {
      t.npc.likesadist = 130;
    }
    text(' ');
    t.blocklike = true;
    text(' ');
  }
  text(' ');
  if (t.npc.likesadist > 100 && t.blocklike === undefined) {
    text(' ');
    t.npc.likesadist = 100;
    text(' ');
  }
  text(' ');
  if (t.npc.likesadist < 0) {
    t.npc.likesadist = 0;
  }
  text('  ');
  if (s.palcred >= 2000 || s.cash >= 10000000 || s.credit >= 100000) {
    text(' ');
    if (t.npc.girlid === 17 && t.npc.masterlove >= 60 && t.npc.happiness <= 99 && t.npc.state >= 1) {
      t.npc.happiness += 2;
    }
    text(' ');
  }
  text(' ');
  t.npc.cancelmakeout = false;
  text(' ');
  if (t.npc.hopessaidno === undefined) {
    t.npc.hopessaidno = -1;
  }
  text(' ');
  t.npc.hopessaidno -= 1;
  text(' ');
  t.npc.specialpussysex = false;
  text(' ');
  t.npc.refuseshower = false;
  text(' ');
  t.npc.refuseclass = false;
  text(' ');
  t.npc.nooralday = false;
  text(' ');
  t.npc.nopussyday = false;
  text(' ');
  t.npc.noanalday = false;
  text(' ');
  t.npc.refusedanalvirgin = false;
  text(' ');
  t.npc.refusedvirgin = false;
  text(' ');
  t.npc.promisedoral = false;
  text(' ');
  t.npc.specialsex = false;
  text(' ');
  t.npc.improve = false;
  text(' ');
  t.npc.enslave = false;
  text(' ');
  t.npc.giftsgiven = 0;
  text(' ');
  t.npc.okanswer = false;
  text(' ');
  t.npc.hopesanswer = false;
  text(' ');
  t.npc.talkchores = false;
  text(' ');
  t.npc.talksex = false;
  text(' ');
  t.npc.compliment = 0;
  text(' ');
  t.npc.encour = false;
  text(' ');
  t.npc.arencour = false;
  text('  ');
  t.npc.spokensex = 0;
  text('    ');
  t.npc.walk = 0;
  text('    ');
  t.npc.stargaze = 0;
  text('    ');
  t.npc.dinnertime = 0;
  text('  ');
  if (t.npc.maxstamina >= 131 && t.npc.girlid !== 49 && t.npc.girlid !== 353 && t.npc.traitsmr !== 100) {
    t.npc.maxstamina -= 1;
  }
  text(' ');
  if (t.npc.maxstamina >= 151 && t.npc.traitsmr >= 100) {
    t.npc.maxstamina -= 1;
  }
  text('  ');
  if (t.npc.revitaluses >= 1) {
    text(' ');
    t.npc.revitaluses -= 1;
    text(' ');
  } else {
    text(' ');
    t.npc.agedays += 1;
    text(' ');
  }
  text('  ');
  if (t.npc.realagedays >= 0) {
    text(' ');
    t.npc.realagedays += 1;
    text(' ');
    if (t.npc.realagedays >= 365) {
      text(' ');
      t.npc.realage += 1;
      text(' ');
      t.npc.realagedays = 0;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.speedkids === 1 && t.npc.age <= 17) {
    t.npc.agedays += 9;
    text(' ');
  } else if (s.speedkids === 2 && t.npc.age <= 17) {
    t.npc.agedays += 29;
    text(' ');
  } else if (s.speedkids === 3 && t.npc.age <= 17) {
    t.npc.agedays += 99;
  }
  text('  ');
  setup.raanaTeenSurvivorCheckV1608(t.npc);
  text('  ');
  if (setup.raanaExpandedEnabledV1677('children')) {
    setup.raanaChildSpecCheckContinuity(t.npc);
  }
  text('  ');
  if (setup.raanaExpandedEnabledV1677('children') && setup.raanaExpandedEnabledV1677('katana')) {
    setup.raanaNitoDailyCheck(t.npc);
  }
  text(' ');
  if (t.npc.agedays >= 365) {
    text(' ');
    t.npc.age += 1;
    text(' ');
    t.npc.agedays = 0;
    text(' ');
    setup.raanaTeenSurvivorCheckV1608(t.npc);
    text(' ');
    if (setup.raanaExpandedEnabledV1677('children')) {
      setup.raanaChildSpecNaturalBirthday(t.npc);
    }
    text('  ');
    if (setup.raanaExpandedEnabledV1677('children')) {
      setup.raanaChildStageProdigyBirthdayV1564(t.npc);
    }
    text('  ');
    if (setup.raanaExpandedEnabledV1677('children') && setup.raanaExpandedEnabledV1677('katana')) {
      setup.raanaNitoBirthday(t.npc);
    }
    text(' ');
  }
  text('   ');
  if (t.npc.age === 13 && t.npc.agedays === 0) {
    text('  ');
    if (t.npc.sex === 1) {
      text(' ');
      t.npc.aw += 10;
      text(' ');
      t.npc.ah += 25;
      text(' ');
      if (t.npc.str <= 39) {
        t.npc.str += 1;
      }
      text(' ');
      if (t.npc.ah >= 175) {
        t.npc.ah = 175;
      }
      text(' ');
    }
    text('  ');
    if (t.npc.sex === 0) {
      text(' ');
      t.npc.aw += 6;
      text(' ');
      t.npc.ah += 15;
      text(' ');
      if (t.npc.str <= 34) {
        t.npc.str += 1;
      }
      text(' ');
      if (t.npc.ah >= 165) {
        t.npc.ah = 165;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.age === 15 && t.npc.agedays === 0) {
    text('  ');
    t.npc.body = t.npc.orgbody;
    text(' ');
    if (t.npc.body >= 8) {
      t.npc.foods = 3;
    }
    text('  ');
    if (t.npc.sex === 1) {
      text(' ');
      t.npc.aw += 10;
      text(' ');
      t.npc.ah += 20;
      text(' ');
      t.npc.str += 5;
      text(' ');
    }
    text('  ');
    if (t.npc.sex === 0) {
      text(' ');
      t.npc.aw += 8;
      text(' ');
      t.npc.ah += 15;
      text(' ');
      t.npc.str += 2;
      text(' ');
    }
    text('  ');
    if (t.npc.sex === 1 && t.npc.mychild === true && s.mctraitmountain >= 100) {
      t.npc.aw += 10;
      t.npc.ah += random(10, 15);
      t.npc.str += 5;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.age === 16 && t.npc.agedays === 0) {
    text(' ');
    if (t.npc.sex === 1) {
      t.npc.aw += 10;
      t.npc.ah += random(10, 25);
    }
    text('  ');
    if (t.npc.sex === 1 && t.npc.mychild === true && s.mctraitmountain >= 100) {
      t.npc.aw += 15;
      t.npc.ah += random(10, 25);
      t.npc.str += 5;
    }
    text(' ');
    if (t.npc.sex === 0) {
      t.npc.aw += 5;
      t.npc.ah += 5;
    }
    text(' ');
  }
  text('   ');
  if (t.npc.state >= 1) {
    t.npc.daysa += 1;
  }
  text('   ');
  t.agedays = t.npc.agedays;
  text('  ');
  if (t.npc.revitaluses >= 1) {
    t.agedays = 0;
  }
  text(' ');
  if (t.npc.age >= 50) {
    text(' ');
    if (t.agedays === 55) {
      text(' ');
      t.npc.dex -= 1;
      text(' ');
      t.npc.str -= 1;
      text(' ');
    }
    text(' ');
    if (t.agedays === 155) {
      text(' ');
      t.npc.dex -= 1;
      text(' ');
      t.npc.str -= 1;
      text(' ');
      t.npc.maxstamina -= 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.age >= 57) {
    text(' ');
    if (t.agedays === 45) {
      text(' ');
      t.npc.dex -= 1;
      text(' ');
      t.npc.str -= 1;
      text(' ');
    }
    text(' ');
    if (t.agedays === 165) {
      text(' ');
      t.npc.dex -= 1;
      text(' ');
      t.npc.str -= 1;
      text(' ');
      t.npc.maxstamina -= 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.age >= 65) {
    text(' ');
    if (t.agedays === 66) {
      text(' ');
      t.npc.dex -= 1;
      text(' ');
      t.npc.str -= 2;
      text(' ');
    }
    text(' ');
    if (t.agedays === 166) {
      text(' ');
      t.npc.dex -= 2;
      text(' ');
      t.npc.str -= 1;
      text(' ');
      t.npc.maxstamina -= 2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mastage === undefined) {
    s.mastage = 1;
  }
  text(' ');
  if (s.onlyonce === undefined) {
    text(' ');
    if (s.stopage === undefined) {
      text(' ');
      s.mastage += 1;
      text(' ');
      if (s.mastage === 365) {
        s.mastage = 1;
        s.masterage += 1;
      }
      text(' ');
      if (s.masterage >= 40) {
        text(' ');
        if (s.mastage === 38) {
          s.masterdex -= 1;
          s.masterstrength -= 1;
        }
        text(' ');
        if (s.mastage === 300) {
          s.masterdex -= 1;
          s.masterstrength -= 1;
        }
        text(' ');
      }
      text(' ');
      if (s.masterage >= 65) {
        text(' ');
        if (s.mastage === 30) {
          s.masterdex -= 1;
          s.masterstrength -= 1;
        }
        text(' ');
        if (s.mastage === 200) {
          s.masterdex -= 1;
          s.masterstrength -= 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.respect <= 49 && t.lossroll100 <= 15 && s.mctraitdefender >= 1) {
    text(' ');
    t.npc.respect += 1;
    text(' ');
  }
  text('  ');
  if (
    s.lossroll <= 2 &&
    t.npc.status === 5 &&
    t.npc.willpower <= 79 &&
    t.npc.likesadist <= 79 &&
    t.npc.happiness >= 20
  ) {
    text(' ');
    t.npc.willpower += 1;
    text(' ');
  }
  text(' ');
  if (t.npcfoods <= 1 && t.npc.status === 5 && t.npc.willpower >= 25 && t.npc.masterlove >= 40) {
    text(' ');
    t.npc.masterlove -= 1;
    text(' ');
  }
  text('  ');
  include('Wearables');
  text('  ');
  t.luxeroll = random(1, 10);
  text(' ');
  if (t.npc.foods <= 1) {
    t.luxeroll += 99;
  }
  text(' ');
  if (t.npc.traitmat >= 75 || s.faction.ikaanos.prosp <= 9) {
    t.luxeroll = 1;
  }
  text('  ');
  if (s.lux === 1) {
    text(' ');
    if (t.npc.masterlove <= 49 && t.luxeroll <= 3) {
      t.npc.masterlove += 1;
    }
    text(' ');
    if (t.npc.happiness <= 59) {
      t.npc.happiness += 1;
    }
    text(' ');
  }
  text('  ');
  if (s.lux === 2) {
    text(' ');
    if (t.npc.masterlove <= 59 && t.luxeroll <= 3) {
      t.npc.masterlove += 1;
    }
    text(' ');
    if (t.npc.happiness <= 79) {
      t.npc.happiness += 1;
    }
    text(' ');
  }
  text('  ');
  if (s.lux === 3) {
    text(' ');
    if (t.npc.masterlove <= 59 && t.luxeroll <= 3) {
      t.npc.masterlove += 2;
    }
    text(' ');
    if (t.npc.happiness <= 99) {
      t.npc.happiness += 2;
    }
    text(' ');
    if (t.npc.masterlove >= 60 && t.npc.masterlove <= 74 && t.npc.traitmat >= 75) {
      t.npc.masterlove += 1;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.stable >= 1) {
    text(' ');
    if (t.npc.ownhorse === 1) {
      text(' ');
      t.stablehappy = 10;
      text(' ');
    }
    text(' ');
    if (t.npc.ownhorse === 2) {
      text(' ');
      t.stablehappy = 20;
      text(' ');
    }
    text(' ');
    if (t.npc.ownhorse === 3) {
      text(' ');
      t.stablehappy = 45;
      text(' ');
    }
    text(' ');
    if (t.npc.ownhorse === 4) {
      text(' ');
      t.stablehappy = 8;
      text(' ');
    }
    text(' ');
    if (t.npc.ownhorse === 5) {
      text(' ');
      t.stablehappy = 25;
      text(' ');
    }
    text(' ');
    if (t.npc.stable >= 1 && t.npc.stable <= 9) {
      text(' ');
      t.stablehappy += 10;
      text(' ');
      if (t.npc.stable === 6) {
        text(' ');
        t.stablehappy += 5;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.stable >= 10) {
      text(' ');
      t.stablehappy += 10;
      text(' ');
      if (t.npc.stable >= 12) {
        text(' ');
        t.stablehappy += 5;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.skillroll = random(1, 100);
    text(' ');
    if (s.skillroll <= 4 && t.npc.scarefactor >= 3) {
      t.npc.scarefactor -= 1;
    }
    text(' ');
    if (s.skillroll <= t.stablehappy && t.npc.happiness <= 69) {
      t.npc.happiness += 1;
    }
    text(' ');
    if (t.npc.ownhorse >= 2) {
      s.skillroll -= 5;
    }
    text(' ');
    if (t.npc.ownhorse >= 4) {
      s.skillroll -= 5;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'discipline',
        s.skillroll <= 5 && t.npc.discipline <= 69,
        true,
        t.npc.discipline,
        70,
      )
    ) {
      t.npc.discipline += 1;
    }
    text(' ');
    if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'dex', s.skillroll <= 3 && t.npc.dex <= 59, true, t.npc.dex, 60)) {
      t.npc.dex += 1;
    }
    text('  ');
  }
  text('  ');
  if (s.holidays >= 1) {
    text(' ');
    if (s.holiday === 1) {
      text(' ');
      t.npc.happiness += 1;
      text(' ');
    }
    text(' ');
    if (s.holiday === 2) {
      text(' ');
      t.npc.likesadist += 1;
      text(' ');
    }
    text(' ');
    if (s.holiday === 3) {
      text(' ');
      t.npc.masterlove += 1;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.quest_aria >= 25 && s.quest_aria <= 98 && t.npc.girlid === 11) {
    text(' ');
    t.npc.prest += 1;
    text(' ');
    if (t.npc.willpower >= 60 && t.npc.admin >= 80) {
      t.prest += 1;
    }
    text(' ');
  }
  text('  ');
  if (s.ariabook === true && t.npc.girlid === 11) {
    text(' ');
    if (t.npc.likesadist <= 59 && (s.quest_book === 4 || s.quest_book === 5)) {
      text(' ');
      if (t.npc.masterlove >= 26) {
        t.npc.masterlove -= 2;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 47) {
    text(' ');
    if (t.npc.willpower >= 60 && t.npc.masterlove >= 50) {
      text(' ');
      t.npc.traitloyal = 100;
      text(' ');
    } else {
      text(' ');
      t.npc.traitloyal = 0;
      text(' ');
    }
    text('  ');
    if (s.quest_head <= 5) {
      text(' ');
      if (t.npc.health >= 20) {
        t.npc.health -= random(1, 20);
      }
      text(' ');
      if (t.npc.tempstamina >= 20) {
        t.npc.tempstamina -= random(1, 20);
      }
      text(' ');
      if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'oralxp', s.lossroll <= 2, true, t.npc.oralxp, 1000000)) {
        t.npc.pussywear += random(1, 20);
        t.npc.oralwear += random(1, 20);
        if (t.npc.oralxp <= 79) {
          t.npc.oralxp += 1;
        }
        if (t.npc.pussyxp <= 79) {
          t.npc.pussyxp += 1;
        }
        t.npc.tempstamina -= 5;
      }
      text('  ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 201 && t.lossroll <= 1) {
    text(' ');
    if (t.npc.masterlove >= 50) {
      t.npc.masterlove -= 1;
    }
    text(' ');
    if (t.npc.willpower <= 79) {
      t.npc.willpower += 1;
    }
    text(' ');
  }
  text('  ');
  if (
    t.npc.status <= 2 &&
    t.npc.girlid <= 99 &&
    t.npc.girlid !== 55 &&
    t.npc.girlid !== 45 &&
    (t.npc.ostatus === 4 || t.npc.ostatus === 5)
  ) {
    text(' ');
    t.slavemercs += 1;
    text(' ');
  }
  text('  ');
  if (t.npc.traitun >= 75 && t.lossroll100 <= 80 && t.npc.willpower <= 59) {
    text(' ');
    t.npc.willpower += random(2, 4);
    text(' ');
  }
  text(' ');
  if (t.npc.traitun >= 75 && t.npc.willpower <= 24) {
    text(' ');
    t.npc.traitun -= 1;
    text(' ');
  }
  text('  ');
  if (t.npc.charisma < 5) {
    t.npc.charisma = 5;
  }
  text('  ');
  if (
    s.quest_tori >= 11 &&
    t.npc.dayblock !== 25 &&
    t.npc.dayblock !== 26 &&
    t.npc.dayblock !== 409 &&
    t.npc.dayblock !== 413 &&
    t.npc.dayblock !== 414
  ) {
    text('  ');
    if (t.npc.girlid === 214 || t.npc.girlid === 362) {
      text(' ');
      if (
        s.npc.av1.happiness <= 9 ||
        s.npc.av42.happiness <= 9 ||
        s.npc.av1.masterlove <= 14 ||
        s.npc.av42.masterlove <= 14
      ) {
        text(' ');
        t.npc.masterlove -= 3;
        text(' ');
        t.npc.scarefactor += 1;
        text(' ');
      }
      text('  ');
      if (t.npc.likesadist <= 39) {
        text(' ');
        if (
          s.npc.av1.likesadist >= 70 ||
          s.npc.av42.likesadist >= 70 ||
          s.npc.av1.bondage >= 1 ||
          s.npc.av42.bondage >= 1
        ) {
          text(' ');
          if (t.npc.masterlove >= 30) {
            text(' ');
            t.npc.masterlove -= 3;
            text(' ');
            t.npc.scarefactor += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text('   ');
  if (s.mch !== undefined) {
    text(' ');
    if (s.mch.liveroom.furn14 >= 1 || s.mch.office.furn14 >= 1) {
      text(' ');
      if (t.npc.girlid === 1 && t.npc.likesadist <= 29) {
        t.npc.humiliation += 3;
      }
      text(' ');
      if (t.npc.girlid === 42 && t.npc.likesadist <= 29) {
        t.npc.humiliation += 3;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.quest_black >= 6 && t.npc.girlid === 218) {
    text('  ');
    if (t.npc.masterlove <= 14 || t.npc.happiness <= 9) {
      text(' ');
      if (s.npc.av23.state >= 1 && (s.npc.av23.dayblock <= 420 || s.npc.av23.dayblock >= 999)) {
        s.npc.av23.masterlove -= 3;
      }
      text(' ');
    }
    text('  ');
    if (t.npc.status === 10 && t.npc.age <= 21 && s.masterage >= 35 && s.npc.av23.likesadist <= 69) {
      text(' ');
      s.npc.av23.masterlove -= 3;
      text(' ');
    }
    text('  ');
    if (s.npc.av23.likesadist <= 69 && (t.npc.bondage >= 1 || t.npc.dayblock === 11 || t.npc.dayblock === 20)) {
      text(' ');
      s.npc.av23.masterlove -= 2;
      text(' ');
    }
    text('  ');
    if (
      t.npc.wear === 'templin' &&
      s.npc.av23.likesadist <= 69 &&
      s.npc.av23.masterlove >= 61 &&
      (s.npc.av23.dayblock <= 408 || s.npc.av23.dayblock === 999)
    ) {
      text(' ');
      s.npc.av23.masterlove -= 1;
      text(' ');
    }
    text(' ');
    if (t.npc.wear === 'templin' && t.npc.masterlove <= 59) {
      text(' ');
      t.npc.masterlove += 1;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  t.npc.girldo = random(0, 5);
  text(' ');
  if (t.npc.willpower <= 0) {
    t.npc.girldo += 1;
  }
  text(' ');
  if (t.npc.willpower <= 9) {
    t.npc.girldo += 1;
  }
  text(' ');
  if (t.npc.willpower <= 19) {
    t.npc.girldo += 1;
  }
  text(' ');
  if (t.npc.masterlove <= 9) {
    t.npc.girldo -= 1;
  }
  text(' ');
  if (t.npc.maid === true) {
    t.npc.girldo += 1;
  }
  text(' ');
  if (t.npc.maid === false && t.npc.status <= 2) {
    t.npc.girldo -= 1;
  }
  text(' ');
  if (t.npc.afraid >= 3) {
    t.npc.girldo += 1;
  }
  text(' ');
  if (t.npc.afraid >= 10) {
    t.npc.girldo += 1;
  }
  text(' ');
  if (t.npc.afraid >= 15) {
    t.npc.girldo += 1;
  }
  text(' ');
  if (t.npc.girlid === 16) {
    t.npc.girldo -= 1;
  }
  text(' ');
  if (t.npc.nightblock >= 2 && t.npc.analxp <= 39) {
    t.npc.girldo -= 1;
  }
  text(' ');
  if (t.npc.nightblock >= 3 && t.npc.analxp <= 79) {
    t.npc.girldo -= 1;
  }
  text(' ');
  if (
    t.npc.masterlove >= 90 &&
    t.npc.scarefactor <= 0 &&
    t.npc.afraid <= 0 &&
    t.npc.happiness >= 40 &&
    t.npc.discipline <= 59
  ) {
    t.npc.girldo -= 1;
  }
  text(' ');
  if (t.npc.aw >= 80 && t.npc.sex === 0) {
    t.npc.girldo -= 1;
  }
  text(' ');
  if (t.npc.health <= 10) {
    t.npc.girldo -= 1;
  }
  text(' ');
  if (t.npc.discipline <= 20) {
    t.npc.girldo -= 1;
  }
  text(' ');
  if (t.npc.discipline >= 50) {
    t.npc.girldo += 1;
  }
  text(' ');
  if (t.npc.domestic >= 40) {
    t.npc.girldo += 1;
  }
  text('  ');
  include('NPCEat');
  text(' ');
  if (t.npc.orgbody === undefined) {
    t.npc.orgbody = t.npc.body;
  }
  text('  ');
  if (t.npc.orgbody >= 1 && t.npc.aw >= 60 && t.npc.body === 1) {
    t.npc.body = 2;
  }
  text(' ');
  if (t.npc.orgbody >= 2 && t.npc.aw >= 68 && t.npc.body === 2) {
    t.npc.body = 3;
  }
  text(' ');
  if (t.npc.orgbody >= 3 && t.npc.aw >= 75 && t.npc.body === 3) {
    t.npc.body = 4;
  }
  text(' ');
  if (t.npc.orgbody >= 4 && t.npc.aw >= 85 && t.npc.body === 4) {
    t.npc.body = 5;
  }
  text('  ');
  if (t.npc.orgbody === 1 && t.npc.aw <= 40 && t.npc.body === 2) {
    t.npc.body = 1;
  }
  text(' ');
  if (t.npc.orgbody <= 2 && t.npc.aw <= 48 && t.npc.body === 2) {
    t.npc.body = 1;
  }
  text(' ');
  if (t.npc.orgbody <= 3 && t.npc.aw <= 48 && t.npc.body === 3) {
    t.npc.body = 2;
  }
  text(' ');
  if (t.npc.orgbody <= 4 && t.npc.aw <= 55 && t.npc.body === 4) {
    t.npc.body = 3;
  }
  text(' ');
  if (t.npc.orgbody <= 5 && t.npc.aw <= 59 && t.npc.body === 5) {
    t.npc.body = 4;
  }
  text('  ');
  if (t.npc.body === 1 && t.npc.str >= 60 && t.npc.aw < 59 && s.lossroll === 1) {
    t.npc.aw += 1;
  }
  text(' ');
  if (t.npc.body === 2 && t.npc.str >= 70 && t.npc.aw < 64 && s.lossroll === 2) {
    t.npc.aw += 1;
  }
  text(' ');
  if (t.npc.body === 3 && t.npc.str >= 74 && t.npc.aw < 69 && s.lossroll === 2) {
    t.npc.aw += 1;
  }
  text(' ');
  if (t.npc.state === 0) {
    t.npc.hunger = 50;
  }
  text('  ');
  if (t.npc.state >= 1 && (t.npc.dayblock === 25 || t.npc.dayblock === 26)) {
    t.npc.hunger = 50;
  }
  text('  ');
  if (s.foodstuff < 0) {
    s.foodstuff = 0;
  }
  text('  ');
  delete t.noc;
  text(' ');
  if (t.npc.seload >= 1 && t.npc.lube !== true && t.npc.pregnant <= 0) {
    text(' ');
    t.rolle = random(1, 150);
    text(' ');
    t.chance = t.npc.fertility;
    text(' ');
    if (t.npc.seload >= 3) {
      t.chance += 10;
    }
    text(' ');
    if (t.npc.seload >= 6) {
      t.chance += 10;
    }
    text(' ');
    if (t.npc.seload >= 9) {
      t.chance += 10;
    }
    text(' ');
    t.chance -= t.rolle;
    text('  ');
    if (t.chance >= 1) {
      text(' ');
      t.npc.pregnant = 1;
      text(' ');
      if (t.npc.raanaPregnancyFatherRef !== undefined && t.npc.raanaPregnancyFatherRef !== null) {
        text(' ');
        t.npc.raanaPregnancyFatherLockedRef = t.npc.raanaPregnancyFatherRef;
        text(' ');
        t.npc.raanaPregnancyFatherLockedName = t.npc.raanaPregnancyFatherName;
        text(' ');
        t.npc.raanaPregnancyFatherLockedSnapshot = t.npc.raanaPregnancyFatherSnapshot;
        text(' ');
      } else {
        text(' ');
        t.npc.raanaPregnancyFatherLockedRef = 'MC';
        text(' ');
        t.npc.raanaPregnancyFatherLockedName = s.pcFirstName;
        text(' ');
        t.npc.raanaPregnancyFatherLockedSnapshot = undefined;
        text(' ');
      }
      text(' ');
      t.noc = true;
      text(' ');
      s.childevent = t.npc.girlname;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.raanaNpcConceptionDayV16141 !== undefined && t.npc.raanaNpcConceptionDayV16141 !== s.days) {
    text(' ');
    delete t.npc.raanaNpcConceptionDayV16141;
    text(' ');
  }
  text(' ');
  if (t.npc.pregnant >= 1 && t.noc !== true && t.npc.raanaNpcConceptionDayV16141 !== s.days) {
    text(' ');
    t.npc.pregnant += 1;
    text(' ');
    if (s.pregage === 2) {
      t.npc.pregnant += 1;
    }
    text(' ');
    if (s.pregage === 10) {
      t.npc.pregnant += 10;
    }
    text(' ');
    if (s.pregage === 100) {
      t.npc.pregnant += 99;
    }
    text('  ');
    if (t.npc.pregnant >= 200 && t.npc.dex >= 60 && s.lossroll === 1) {
      t.npc.dex -= 1;
    }
    text('  ');
    if (t.npc.pregnant >= 280 && s.onechild === undefined) {
      t.npc.dex -= 1;
      t.npc.health -= 12;
      t.npc.tempstamina = 4;
      t.npc.pussywear += 25;
      if (t.npc.state >= 1) {
        include('Nursery');
      }
      t.npc.pregnant = 0;
    }
    text(' ');
  }
  text(' ');
  if (t.npc.seload >= 1) {
    t.npc.seload -= 1;
  }
  text('  ');
  if (t.npc.status === 10) {
    text(' ');
    if (t.npc.marrieddays === undefined) {
      t.npc.marrieddays = 0;
    }
    text(' ');
    t.npc.marrieddays += 1;
    text(' ');
  }
  text(' ');
  if (t.npc.status !== 10 && t.npc.marrieddays >= 1) {
    text(' ');
    t.npc.marrieddays = 0;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 54 && t.npc.traitrel === 5) {
    text(' ');
    if (t.npc.dayblock >= 1 && t.npc.dayblock !== 36 && t.npc.dayblock !== 999 && t.npc.happiness >= 32) {
      text(' ');
      t.npc.happiness -= 2;
      text(' ');
    }
    text(' ');
    if (t.npc.happiness <= 99 && t.npc.dayblock === 36) {
      text(' ');
      t.npc.happiness += 1;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 352) {
    t.checktuner = t.npc.salarynow;
  }
  text(' ');
  if (
    t.npc.girlid === 352 &&
    t.npc.state === 1 &&
    t.npc.bondage === 0 &&
    t.npc.dayblock === 0 &&
    t.npc.salarynow >= 50 &&
    t.npc.masterlove >= 40
  ) {
    text(' ');
    for (t.mana of values(s.npc)) {
      text(' ');
      t.ranman = random(1, 100);
      text(' ');
      if (
        t.mana.traitextro >= 25 &&
        t.mana.bondage <= 0 &&
        t.mana.state === 1 &&
        t.mana.willpower >= 10 &&
        t.mana.sex === 0 &&
        t.mana.dayblock !== 25 &&
        t.mana.dayblock !== 26
      ) {
        text(' ');
        if (t.npc.salarynow >= 50) {
          t.ranman -= 5;
        }
        text(' ');
        if (t.npc.salarynow >= 300) {
          t.ranman -= 10;
        }
        text(' ');
        if (t.npc.salarynow >= 500) {
          t.ranman -= 5;
        }
        text(' ');
        if (t.npc.salarynow >= 1000) {
          t.ranman -= 10;
        }
        text(' ');
        if (t.mana.traitextro >= 51) {
          t.ranman -= 10;
        }
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.mana,
            'per',
            t.ranman <= 0 && t.mana.per < t.npc.per,
            t.mana.per < t.npc.per,
            t.mana.per,
            1000000,
          )
        ) {
          t.mana.per += 1;
        }
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.mana,
            'dancing',
            t.ranman <= 0 && t.lossroll <= 3 && t.mana.dancing < 75,
            true,
            t.mana.dancing,
            75,
          )
        ) {
          t.mana.dancing += 1;
        }
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.mana,
            'singing',
            t.ranman <= 0 && t.lossroll >= 4 && t.mana.singing < 75,
            true,
            t.mana.singing,
            75,
          )
        ) {
          t.mana.singing += 1;
        }
        text('  ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.mana,
            'singing',
            t.ranman <= 0 && t.lossroll >= 5 && t.mana.singing >= 75 && t.mana.singing < 130 && t.mana.traitgstar >= 51,
            t.mana.singing >= 75 && t.mana.traitgstar >= 51,
            t.mana.singing,
            130,
          )
        ) {
          t.mana.singing += 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.npc.title === 3 && t.npc.state >= 1) {
    text(' ');
    s.qtech = t.npc.tech;
    text(' ');
  }
  text(' ');
  if (t.npc.title === 2 && t.npc.state >= 1) {
    text(' ');
    s.pantryskill = t.npc.domestic;
    text(' ');
  }
  text('  ');
  if (t.npc.status === 10) {
    text(' ');
    if (t.npc.mardays === undefined) {
      t.npc.mardays = 0;
    }
    text(' ');
    t.npc.mardays += 1;
    text(' ');
  }
  text('  ');
  if (s.repairfester >= 80) {
    text(' ');
    if (t.npc.happiness >= 40) {
      t.npc.happiness -= 1;
    }
    text(' ');
    if (t.npc.traitmat >= 80 && t.npc.happiness >= 15) {
      t.npc.happiness -= 1;
    }
    text(' ');
    if (t.npc.status === 10 && t.npc.masterlove >= 61 && s.lossroll <= 2) {
      t.npc.masterlove -= 1;
    }
    text(' ');
  }
  text('  ');
  if (
    t.npc.bondage <= 0 &&
    t.npc.avatarunc !== true &&
    s.escapeevent === undefined &&
    t.npc.state >= 1 &&
    s.wopos <= 2
  ) {
    text(' ');
    t.esc1roll = random(1, 50);
    text(' ');
    include('EscCalc');
    text(' ');
    if (t.esc1roll <= t.esc1) {
      s.escapeevent = t.npc.actnpc;
      s.eventroll66 = 0;
      t.event66 = 0;
    }
    text('  ');
  }
  if (t.npc.dex <= 0 || t.npc.str <= 0 || t.npc.maxstamina <= 0) {
    text(' ');
    t.npc.health = -30;
    text(' ');
  }
  if (
    t.npc.health <= -30 &&
    t.npc.state >= 1 &&
    t.npc.bondage !== 1 &&
    t.npc.dayblock !== 25 &&
    t.npc.dayblock !== 26 &&
    (t.npc.dayblock <= 400 || t.npc.dayblock === 999)
  ) {
    text(' ');
    s.deathevent = t.npc.actnpc;
    text(' ');
    s.eventroll66 = -1;
    t.event66 = -1;
    text(' ');
  }
  if (t.npc.bondage === 1 && t.npc.health < -30) {
    text(' ');
    t.npc.health = -30;
    text(' ');
  }
  if (t.npc.dayoff >= 1) {
    text(' ');
    t.npc.happiness += 5;
    text(' ');
    if (t.npc.masterlove <= 59 && t.npc.status <= 3) {
      t.npc.masterlove += 2;
    }
    text(' ');
    if (t.npc.traitperf <= 24) {
      text('  ');
      t.npc.happiness += 3;
      text(' ');
      if (t.npc.masterlove <= 59) {
        t.npc.masterlove += 2;
      }
      text(' ');
    }
    text(' ');
    t.npc.scarefactor -= 1;
    text(' ');
    t.npc.stress -= 4;
    text(' ');
    if (t.npc.health < t.npc.toughness) {
      t.npc.health += 1;
    }
    text(' ');
    t.npc.busy = 0;
    text(' ');
    t.npc.dayoff = 0;
    text(' ');
  }
  if (t.npc.happiness > 100) {
    t.npc.happiness = 100;
  }
  if (t.npc.scarefactor < 0) {
    t.npc.scarefactor = 0;
  }
  s.onlyonce = true;
  delete t.badaddiction;
  if (t.npc.dayblock === 32) {
    text('   ');
    if (s.quest_stacey === undefined || s.quest_stacey <= 0) {
      text(' ');
      t.nr1 = either(
        'The sacred',
        'The golden',
        'The unholy',
        'The ancient',
        'The silver-crested',
        'The gold-crested',
        'The diamond-encrusted',
        'The embryl-crested',
        'The copper',
        'The silver',
        'The pre-Severance',
        'The Great',
        'The',
        'The',
        'The brass',
        'The ivory',
        'The Cerulean',
        'The red',
        'The black',
        'The black',
        'The burning',
        'The defiling',
        'The Marvellous',
        'The Nightmare',
        'The Cursed',
      );
      text(' ');
      t.nr2 = either(
        'dildo',
        'collar',
        'oral gag',
        'book',
        'staff',
        'sword',
        'book',
        'statue',
        'dagger',
        'skull',
        'fragment',
        'helmet',
        'obelisk',
        'rifle',
        'carpet',
        'chalice',
        'vase',
        'trinket',
        'bracelet',
        'necklace',
        'ring',
        'trumpet',
        'chalice',
        'scepter',
        'figurine',
        'idol',
        'tiara',
        'carving',
        'Great Sword',
        'manuscript',
        'crown',
        'blade',
        'mace',
        'Diadem',
        'Pentastar',
        'Hexagram',
        'Pentacle',
      );
      text(' ');
      t.nr3 = either(
        'of Lesano',
        'of Darhassi',
        'of Ikaanos',
        'of Prometheus',
        'of Malice',
        'of Molly Paine',
        'of Virax',
        'of Virtue',
        'of Westside',
        'of Adem',
        'of Cydikar',
        'of Haalu',
        'of Kalmar',
        'of Pennsylvania',
        'of Adem',
        'of Esterházy',
        'of Grimvale',
        'of Rostok',
        'of Akron',
        'of Vetlanda',
        'of Euphoria',
        'of Moorhart',
        'of Carrowdore',
        'of Defiance',
        'of Najara',
        'of Darkmere',
        'of the Dengi King',
        'of the High Chancellor',
        'of Danmore',
        'of Velkor-Haz',
      );
      text('  ');
      s.quest_stacey2 = 0;
      text('  ');
      if (t.nr2 === 'dildo' || t.nr3 === 'of Molly Paine' || t.nr2 === 'oral gag') {
        s.quest_stacey2 = 1;
      }
      text('  ');
      if (t.nr2 === 'sword' || t.nr2 === 'rifle' || t.nr2 === 'Great Sword' || t.nr2 === 'blade' || t.nr2 === 'mace') {
        s.quest_stacey2 = 2;
      }
      text('  ');
      if (t.nr3 === 'of Adem' || t.nr3 === 'of Cydikar' || t.nr3 === 'of Haalu' || t.nr2 === 'Pentacle') {
        s.quest_stacey2 = 3;
      }
      text(' ');
      s.quest_staceyname = t.nr1 + ' ' + t.nr2 + ' ' + t.nr3;
      text(' ');
      s.quest_stacey = 1;
      text(' ');
    }
    text('  ');
    t.prog = t.npc.discipline;
    text(' ');
    t.prog += t.npc.int;
    text(' ');
    t.prog += t.npc.aca;
    text(' ');
    t.prog /= 3;
    text(' ');
    t.prog = Math.round(t.prog);
    text(' ');
    if (t.npc.likesadist >= 70) {
      t.prog -= 15;
    }
    text(' ');
    if (t.npc.likesadist >= 90) {
      t.prog -= 15;
    }
    text(' ');
    if (t.npc.happiness <= 19) {
      t.prog -= 25;
    }
    text(' ');
    if (t.npc.happiness <= 9) {
      t.prog -= 100;
    }
    text(' ');
    if (t.npc.willpower <= 9) {
      t.prog -= 20;
    }
    text(' ');
    if (t.npc.warfame >= 500) {
      t.prog += 10;
    }
    text(' ');
    if (s.faction.his.standing >= 10) {
      t.prog += 15;
    }
    text(' ');
    if (t.npc.masterlove <= 9) {
      t.prog -= 75;
    }
    text(' ');
    if (t.npc.salarynow <= 0) {
      t.prog -= 75;
    }
    text(' ');
    if (t.npc.salarynow >= 100) {
      t.prog += 5;
    }
    text(' ');
    if (t.npc.salarynow >= 200) {
      t.prog += 5;
    }
    text(' ');
    if (t.npc.salarynow >= 300) {
      t.prog += 5;
    }
    text(' ');
    if (t.npc.salarynow >= 400) {
      t.prog += 5;
    }
    text(' ');
    if (t.npc.salarynow >= 500) {
      t.prog += 5;
    }
    text(' ');
    if (t.npc.salarynow >= 600) {
      t.prog += 5;
    }
    text(' ');
    if (t.npc.status >= 3) {
      t.prog += 10;
    }
    text(' ');
    if (t.npc.status <= 2) {
      t.prog -= 10;
    }
    text(' ');
    if (s.liblevel === undefined) {
      text(' ');
      t.prog -= 50;
      text(' ');
    }
    text(' ');
    if (s.liblevel >= 1) {
      text(' ');
      t.prog += 5 * s.liblevel;
      text(' ');
    }
    text('  ');
    if (t.prog >= 10 && s.quest_stacey >= 1 && s.quest_stacey <= 99 && t.npc.bondage <= 0) {
      s.quest_stacey += t.prog / 10;
    }
    text(' ');
    s.quest_stacey = Math.round(s.quest_stacey);
    text('  ');
    if (s.quest_stacey >= 100 && s.quest_stacey <= 199) {
      text(' ');
      s.quest_staceyloc = either(20, 25, 29, 30, 40, 45, 58, 65, 80, 100, 105, 110, 111, 120, 135);
      text(' ');
      s.quest_stacey = 199;
      text('  ');
      if (s.quest_staceyloc === 111 && (s.quest_aria >= 99 || s.quest_aria <= 10 || s.quest_aria === undefined)) {
        s.quest_staceyloc = 110;
      }
      text(' ');
    }
    text(' ');
  }
  if (s.demandsal === true && t.npc.girlid !== 48 && t.npc.girlid !== 39) {
    text(' ');
    t.reqsal = 0;
    text(' ');
    t.maxsal = 120;
    text('  ');
    delete t.fixedsal;
    text(' ');
    if (t.npc.girlid === 18 || t.npc.girlid === 19) {
      t.reqsal = 5;
    }
    text(' ');
    if (t.npc.girlid === 20) {
      t.reqsal = 25;
    }
    text(' ');
    if (t.npc.girlid === 21) {
      t.reqsal = 60;
    }
    text(' ');
    if (t.npc.girlid === 22) {
      t.reqsal = 45;
    }
    text(' ');
    if (t.npc.girlid === 23) {
      t.reqsal = 330;
    }
    text(' ');
    if (t.npc.girlid === 24) {
      t.reqsal = 22;
    }
    text(' ');
    if (t.npc.girlid === 25) {
      t.reqsal = 290;
    }
    text(' ');
    if (t.npc.girlid === 26) {
      t.reqsal = 15;
    }
    text(' ');
    if (t.npc.girlid === 27) {
      t.reqsal = 430;
    }
    text(' ');
    if (t.npc.girlid === 28) {
      t.reqsal = 10;
    }
    text(' ');
    if (t.npc.girlid === 29) {
      t.reqsal = 25;
    }
    text(' ');
    if (t.npc.girlid === 30) {
      t.reqsal = 20;
    }
    text(' ');
    if (t.npc.girlid === 31) {
      t.reqsal = 5;
    }
    text(' ');
    if (t.npc.girlid === 32) {
      t.reqsal = 40;
    }
    text(' ');
    if (t.npc.girlid === 33) {
      t.reqsal = 140;
    }
    text(' ');
    if (t.npc.girlid === 34) {
      t.reqsal = 350;
    }
    text(' ');
    if (t.npc.girlid === 35 && t.npc.status === 4) {
      t.reqsal = 45;
    }
    text('  ');
    if (t.npc.girlid === 38) {
      t.reqsal = 395;
    }
    text('  ');
    if (t.npc.girlid === 39) {
      text(' ');
      t.reqsal = 480;
      text(' ');
    }
    text(' ');
    if (t.npc.girlid === 40) {
      t.reqsal = 350;
    }
    text('  ');
    if (t.npc.girlid === 46) {
      t.reqsal = 200;
    }
    text(' ');
    if (t.npc.girlid === 49) {
      t.reqsal = 1250;
    }
    text(' ');
    if (t.npc.girlid === 50) {
      t.reqsal = 45;
    }
    text('  ');
    if (t.npc.girlid === 51) {
      t.reqsal = 170;
    }
    text(' ');
    if (t.npc.girlid === 52) {
      t.reqsal = 300;
    }
    text(' ');
    if (t.npc.girlid === 53) {
      t.reqsal = 25;
    }
    text('  ');
    if (t.npc.girlid === 54) {
      t.reqsal = 0;
    }
    text(' ');
    if (t.npc.girlid === 56) {
      t.reqsal = 30;
    }
    text('  ');
    if (t.npc.girlid >= 18 && t.npc.girlid <= 99) {
      text(' ');
      t.fixedsal = true;
      text('  ');
      if (t.npc.status <= 2) {
        t.reqsal *= 0.3;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.willpower >= 15 || t.fixedsal === true) {
      text(' ');
      if (t.npc.status <= 1) {
        t.reqsal -= 15;
      }
      text(' ');
      if (t.npc.status <= 2) {
        t.reqsal -= 15;
      }
      text(' ');
      if (t.npc.status <= 3 && t.npc.dayblock >= 1 && t.npc.dayblock <= 998 && t.fixedsal === undefined) {
        text(' ');
        if (t.npc.willpower >= 60) {
          t.reqsal += 5;
        }
        text(' ');
        if (t.npc.willpower >= 80) {
          t.reqsal += 5;
        }
        text(' ');
        if (t.npc.willpower >= 100) {
          t.reqsal += 5;
        }
        text(' ');
      }
      text(' ');
      if (t.npc.warfame >= 50) {
        t.reqsal += 10;
      }
      text(' ');
      if (t.npc.warfame >= 150) {
        t.reqsal += 10;
      }
      text(' ');
      if (t.npc.warfame >= 500) {
        t.reqsal += 10;
      }
      text('  ');
      if (t.npc.girlid === 29) {
        t.reqsal = 25;
      }
      text('  ');
      if (t.npc.girlid === 22 && t.npc.warfame <= 149 && t.npc.status >= 3) {
        t.reqsal = 45;
      }
      text(' ');
      if (t.npc.battles >= 35) {
        t.reqsal += 5;
      }
      text(' ');
      if (t.npc.battles >= 75) {
        t.reqsal += 5;
      }
      text(' ');
      if (t.npc.battles >= 150) {
        t.reqsal += 5;
      }
      text(' ');
      if (t.npc.battles >= 500) {
        t.reqsal += 5;
      }
      text(' ');
      if (t.npc.battles >= 150 && t.npc.willpower >= 80) {
        t.reqsal += 10;
      }
      text(' ');
      if (t.npc.killed >= 25) {
        t.reqsal += 5;
      }
      text(' ');
      if (t.npc.killed >= 50) {
        t.reqsal += 5;
      }
      text(' ');
      if (t.npc.killed >= 150) {
        t.reqsal += 5;
      }
      text(' ');
      if (t.npc.killed >= 500) {
        t.reqsal += 10;
      }
      text(' ');
      if (t.npc.killed >= 1000 && t.npc.willpower >= 80) {
        t.reqsal += 15;
      }
      text(' ');
      if (t.npc.killed >= 2000 && t.npc.willpower >= 80) {
        t.reqsal += 15;
      }
      text(' ');
      if (t.npc.prest >= 50) {
        t.reqsal += 5;
      }
      text(' ');
      if (t.npc.prest >= 150) {
        t.reqsal += 5;
      }
      text(' ');
      if (t.npc.prest >= 500) {
        t.reqsal += 5;
      }
      text(' ');
      if (t.npc.dayblock === 7 && t.npc.teacher >= 3 && t.reqsal <= 60) {
        text(' ');
        t.reqsal += 5;
        text(' ');
        if (t.npc.aca >= 90 || t.npc.tech >= 90) {
          t.reqsal += 5;
        }
        text(' ');
        if (t.npc.prest >= 50) {
          t.reqsal += 5;
        }
        text(' ');
      }
      text('  ');
      if (t.npc.status <= 2 && t.fixedsal !== true) {
        text(' ');
        if (t.npc.daysa <= 15) {
          t.reqsal -= 15;
        }
        text(' ');
        if (t.npc.daysa <= 25) {
          t.reqsal -= 15;
        }
        text(' ');
        if (t.npc.daysa >= 150 && t.reqsal >= 20) {
          t.reqsal += 5;
        }
        text(' ');
      }
      text(' ');
      if (t.fixedsal !== true) {
        text(' ');
        if (t.npc.respect >= 25) {
          t.reqsal -= 5;
        }
        text(' ');
        if (t.npc.dayblock === 0) {
          t.reqsal -= 15;
        }
        text(' ');
      }
      text('  ');
      if (t.npc.teacher >= 3 && t.reqsal <= 59) {
        text(' ');
        if (t.npc.prest >= 10) {
          t.reqsal += 5;
        }
        text(' ');
        if (t.npc.prest >= 100) {
          t.reqsal += 5;
        }
        text(' ');
        if (t.npc.status >= 3 && t.npc.status <= 8 && t.npc.salarynow < 40) {
          text(' ');
          t.reqsal += 5;
          text(' ');
          if (t.npc.aca >= 85 && t.npc.teacher === 3) {
            t.reqsal += 5;
          }
          text(' ');
          if (t.npc.tech >= 85 && t.npc.teacher === 4) {
            t.reqsal += 5;
          }
          text(' ');
        }
        text(' ');
        if (t.npc.prest >= 10 && t.npc.age >= 40) {
          t.reqsal += 5;
        }
        text(' ');
      }
      text('  ');
      if (t.npc.dayblock === 17 && t.reqsal <= 74) {
        text(' ');
        t.reqsal += 5;
        text(' ');
        if (t.npc.battles >= 100) {
          t.reqsal += 5;
        }
        text('  ');
        if (s.captainskill >= 70) {
          t.reqsal += 5;
        }
        text(' ');
        t.maxsal += 30;
        text(' ');
      }
      text('  ');
      if (t.npc.dayblock === 19 && t.npc.days >= 30) {
        text(' ');
        t.reqsal += 5;
        text(' ');
        if (t.npc.prest >= 100) {
          t.reqsal += 15;
        }
        text(' ');
      }
      text('  ');
      if (t.npc.dayblock === 18 && t.reqsal <= 59) {
        text(' ');
        t.reqsal += 5;
        text(' ');
        if (s.heraldskill >= 70) {
          t.reqsal += 5;
        }
        text(' ');
        t.maxsal += 30;
        text(' ');
      }
      text('  ');
      if (t.npc.dayblock === 15 && t.npc.daysa >= 100 && s.accountskill >= 70) {
        text(' ');
        t.reqsal += 10;
        text(' ');
        if (s.accountskill >= 90) {
          t.reqsal += 5;
        }
        text(' ');
        if (s.accountskill >= 110) {
          t.reqsal += 15;
        }
        text(' ');
        if (s.cash >= 1000000) {
          t.reqsal += 5;
        }
        text(' ');
      }
      text('  ');
      if (t.npc.traitstate >= 50) {
        t.reqsal += 10;
      }
      text('  ');
      if (t.npc.traitnobi >= 75) {
        text(' ');
        t.reqsal += 10;
        text(' ');
        if (t.npc.traitnobi >= 100) {
          t.reqsal += 10;
        }
        text(' ');
      }
      text('  ');
      if (t.npc.masterlove >= 90 && t.npc.masterlove <= 109) {
        t.reqsal *= 0.9;
      }
      text(' ');
      if (t.npc.masterlove >= 110) {
        t.reqsal *= 0.75;
      }
      text('  ');
      if (t.npc.traitmat >= 51 && t.reqsal >= 30) {
        t.maxsal += 20;
      }
      text('  ');
      if (t.npc.girlid === 30 || t.npc.girlid === 31 || t.npc.girlid === 29) {
        t.npc.reqsal = 0;
      }
      text(' ');
      if (t.npc.age <= 16) {
        t.reqsal = 0;
      }
      text('  ');
      if (t.npc.mychild === true && t.npc.traitmat <= 50) {
        t.reqsal = 0;
      }
      text('  ');
      if (t.npc.status === 10 && t.npc.traitmat <= 50) {
        t.reqsal *= 0.25;
      }
      text('  ');
      if (t.npc.traitrel === 9 && t.npc.devotion >= 60) {
        t.reqsal = 0;
      }
      text(' ');
      t.reqsal = Math.round(t.reqsal);
      text('  ');
      if (t.fixedsal === undefined && t.reqsal >= 150) {
        text(' ');
        t.reqsal = 150;
        text(' ');
      }
      text('  ');
      if (t.reqsal >= 1 && t.npc.salary <= t.maxsal) {
        text(' ');
        t.npc.salary = t.reqsal;
        text(' ');
      }
      text(' ');
      if (t.reqsal >= 1 && t.npc.salary >= t.reqsal) {
        text(' ');
        t.npc.salary = t.reqsal;
        text(' ');
      }
      text('  ');
      if (t.reqsal <= 0 && t.npc.salary >= 1) {
        text(' ');
        t.npc.salary = 0;
        text(' ');
      }
      text(' ');
      if (t.npc.girlid === 21) {
        t.reqar = t.reqsal;
      }
      text(' ');
    }
    text('  ');
  }
  if (t.npc.dayblock === 34 && t.npc.girlid === 50) {
    text(' ');
    t.npc.salary = 0;
    text(' ');
  }
  if (t.npc.girlid === 40 && s.quest_aria >= 20 && s.quest_aria <= 98 && s.skyecash >= 1 && t.npc.willpower >= 15) {
    text(' ');
    t.npc.salary = 1000;
    text('  ');
    if (t.npc.status === 10) {
      t.npc.salary = 500;
    }
    text(' ');
  }
  if (t.npc.girlid === 40 && s.quest_skye >= 6 && s.quest_skye <= 98) {
    text(' ');
    t.npc.salary = 200;
    text(' ');
  }
  if (t.npc.girlid === 40 && t.npc.willpower <= 0) {
    text(' ');
    t.npc.salary = 0;
    text(' ');
  }
  if (t.npc.girlid === 11) {
    text(' ');
    t.npc.salary = 0;
    text(' ');
  }
  if (t.npc.girlid === 38 && s.back_sold >= 3) {
    text(' ');
    t.npc.salary = 80;
    text(' ');
  }
  if (t.npc.girlid === 53 && t.npc.likesadist <= 59) {
    text(' ');
    t.npc.salary = 25;
    text(' ');
  }
  if (t.npc.girlid === 54 && t.npc.traitiron >= 1) {
    text(' ');
    t.npc.salary = 0;
    text(' ');
  }
  if (s.firstwife === t.npc.actnpc && t.npc.girlid !== 39) {
    text(' ');
    if (t.npc.willpower >= 15) {
      text(' ');
      t.npc.salary = s.mcpower;
      text(' ');
    } else {
      text(' ');
      t.npc.salary = 0;
      text(' ');
    }
    text(' ');
  }
  if (s.setsalary === true && t.npc.salarynow <= t.npc.salary) {
    text(' ');
    t.npc.salarynow = t.npc.salary;
    text(' ');
  }
  setup.raanaLaraDailyEffectsV1699(t.npc);
}
