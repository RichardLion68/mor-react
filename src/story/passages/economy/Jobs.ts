// Migrated from Twine passage "Jobs" (tags: nobr).
import { StateApi, breakLoop, clone, either, include, loop, random, s, t, text, values } from '../../api';

export const meta = { name: 'Jobs', tags: ['nobr'] };

export default function p_Jobs() {
  if (s.gathererloot === undefined) {
    text(' ');
    s.gathererloot = {};
    text(' ');
  }
  if (t.npc.girlid === 3) {
    t.fara = true;
  }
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
  if (t.npc.dayblock === 3 && t.npc.busy !== 5) {
    text(' ');
    if (s.daysat_book === undefined) {
      s.daysat_book = 0;
    }
    text(' ');
    s.daysat_book += 1;
    text(' ');
    if (t.lossroll === 1) {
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
    if (t.lossroll === 4 && t.npc.likesadist <= 59) {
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
    if (t.maidroll <= 15 && t.npc.domestic <= 59 && t.npc.traitperf >= 25) {
      t.npc.domestic += 1;
    }
    text(' ');
    if (t.maidroll <= 15 && t.npc.discipline <= 59 && t.npc.traitperf >= 25) {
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
    if (s.lossroll === 1 && t.npc.discipline <= 69) {
      t.npc.discipline += 1;
    }
    text('  ');
    if (t.npc.age >= 27 && t.npc.beauty <= 79) {
      t.npc.dayblock = 0;
      s.workdevi = 0;
    }
    text(' ');
  }
  if (t.npc.dayblock === 9) {
    text(' ');
    if (t.npc.charisma <= 59 && t.lossroll === 4) {
      t.npc.charisma += 1;
    }
    text(' ');
  }
  if (t.npc.dayblock === 12 && t.npc.garden <= 79 && t.lossroll === 1) {
    t.npc.garden += 1;
  }
  if (t.npc.dayblock === 10) {
    text(' ');
    if (t.npc.per <= 89 && t.lossroll === 1) {
      t.npc.per += 1;
    }
    text(' ');
    if (t.npc.singing <= 79 && t.lossroll === 2) {
      t.npc.singing += 1;
    }
    text(' ');
    if (t.npc.dancing <= 89 && t.lossroll === 3) {
      t.npc.dancing += 1;
    }
    text(' ');
    if (t.npc.singing >= 80 && t.npc.singing <= 129 && t.npc.traitgstar >= 51 && t.lossroll >= 5) {
      t.npc.singing += 1;
    }
    text(' ');
    if (t.npc.per >= 90 && t.npc.per <= 129 && t.npc.traitgstar >= 51 && t.lossroll >= 5) {
      t.npc.per += 1;
    }
    text(' ');
    if (t.npc.charisma <= 79 && t.lossroll === 1 && t.npc.happiness >= 60) {
      t.npc.charisma += 1;
    }
    text(' ');
    if (t.npc.willpower <= 29 && t.lossroll === 2 && t.npc.happiness >= 30) {
      t.npc.willpower += 1;
    }
    text(' ');
    if (t.npc.per >= 80 && (t.npc.charisma >= 80 || t.npc.beauty >= 80) && t.lossroll === 1) {
      t.npc.prest += 1;
    }
    text(' ');
    if (t.npc.singing >= 90 && (t.npc.charisma >= 80 || t.npc.beauty >= 80) && t.lossroll >= 5) {
      t.npc.prest += 1;
    }
    text(' ');
  }
  t.npc.didring = 0;
  if (s.totswagin === undefined) {
    s.totswagin = 0;
    s.tendswag = 0;
    s.energyswag = 0;
    s.duraswag = 0;
  }
  if (s.art1swag === undefined) {
    s.art1swag = 0;
    s.art2swag = 0;
    s.art3swag = 0;
  }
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
    text(' ');
    if (t.totswag >= 1) {
      s.swag += t.totswag;
      s.totswagin += t.totswag;
    }
    text('  ');
    if (t.npc.survival <= 59 && t.swagroll <= 1) {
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
  if (s.totmeat === undefined) {
    s.totmeat = 0;
    s.totpelt = 0;
    s.totskin = 0;
    s.totfood = 0;
    s.totleather = 0;
  }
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
    if (t.npc.survival <= 99 && t.huntroll <= 1) {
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
  if (t.npc.dayblock === 15 && t.npc.int >= 60 && t.accoroll === 1 && t.npc.admin <= 129) {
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
      t.npc.oralwear += random(2, 18);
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
      }
      text(' ');
      t.npc.health -= 2;
      text(' ');
      if (t.npc.oralxp >= 60) {
        t.npc.oralwear -= 6;
      }
      text(' ');
    }
    text('   ');
    if (t.npc.prostscore <= 299 && t.lossroll <= 3) {
      t.npc.prostscore += 1;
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
      t.npc.oralwear += random(2, 16);
    }
    text(' ');
    if (t.npc.prostscore <= 599 && s.lossroll <= 3) {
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
        t.npc.pussywear += random(5, 15);
        t.npc.virgin = false;
        if (t.npc.pussyxp <= 99) {
          t.npc.pussyxp += 1;
        }
      }
      text(' ');
      if (t.npc.sex === 1) {
        t.npc.analwear += random(2, 12);
        if (t.npc.analvirgin === true) {
          t.npc.analvirgin = false;
          t.npc.analwear += random(2, 18);
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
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
      if (t.npc.pussyxp <= 119 && s.lossroll <= 2) {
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
    if (t.ran <= 3 && t.npc.melee <= 79) {
      t.npc.melee += 1;
    }
    text(' ');
    if (t.ran <= 2 && t.npc.ranged <= 59) {
      t.npc.ranged += 1;
    }
    text(' ');
    if (t.ran <= 2 && t.npc.discipline <= 99) {
      t.npc.discipline += 1;
    }
    text(' ');
    if (t.ran <= 3 && t.npc.str <= 64) {
      t.npc.str += 1;
    }
    text(' ');
    if (t.ran <= 3 && t.npc.dex <= 79) {
      t.npc.dex += 1;
    }
    text(' ');
    if (t.ran <= 3 && t.npc.maxstamina <= 89) {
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
    if (t.npc.discipline <= 99 && t.monaroll1 <= 10) {
      t.npc.discipline += 1;
    }
    text(' ');
    if (t.npc.int <= 59 && t.monaroll1 <= 10) {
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
    if (t.npc.aca <= 59 && t.monaroll3 <= 10) {
      t.npc.aca += 1;
    }
    text(' ');
    if (t.npc.garden <= 99 && t.monaroll3 <= 10) {
      t.npc.garden += 1;
    }
    text(' ');
    if (t.npc.domestic <= 89 && t.monaroll3 <= 10) {
      t.npc.domestic += 1;
    }
    text(' ');
    if (s.mona_herald >= 1 && t.npc.admin <= 99 && t.monaroll3 <= 10) {
      t.npc.admin += 1;
    }
    text('  ');
    if (t.npc.traitrel === 5 && t.monaroll4 >= 75 && t.npc.devotion <= 74) {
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
    if (t.lossroll100 <= 10 && t.npc.per <= 79) {
      t.npc.per += 1;
    }
    text(' ');
    if (t.lossroll100 <= 2 && t.npc.traitextro <= 99) {
      t.npc.traitextro += 1;
    }
    text(' ');
    if (t.lossroll100 <= 1 && t.npc.charisma <= 79) {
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
    if (t.npc.str <= 59 && t.lossroll === 2) {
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
    if (t.npc.garden <= 89 && t.lossroll === 2) {
      t.npc.garden += 1;
    }
    text(' ');
    if (t.npc.survival <= 59 && t.lossroll === 1) {
      t.npc.survival += 1;
    }
    text(' ');
    if (t.npc.admin <= 69 && t.lossroll === 4) {
      t.npc.admin += 1;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.dayblock === 610) {
    text(' ');
    if (t.npc.garden <= 89 && t.lossroll === 2) {
      t.npc.garden += 1;
    }
    text(' ');
    if (t.npc.survival <= 59 && t.lossroll === 1) {
      t.npc.survival += 1;
    }
    text(' ');
    if (t.npc.admin <= 69 && t.lossroll === 4) {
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
            if (t.chanceb >= 1 && t.guard.melee <= 79) {
              t.guard.melee += 1;
            }
            text(' ');
            if (t.chance2b >= 1 && t.guard.ranged <= 79) {
              t.guard.ranged += 1;
            }
            text(' ');
            if (t.chance3b >= 1 && t.guard.discipline <= 79) {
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
  text('   ');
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
    if (t.lossroll100 <= 25 && t.npc.willpower <= 89) {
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
      if (t.roll <= 20) {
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
      if (t.roll2 <= 12) {
        t.npc.aca += 1;
      }
      text(' ');
      if (t.npc.discipline >= 70) {
        t.roll3 += 4;
      }
      text(' ');
      if (t.roll3 <= 9 && t.npc.discipline <= 89) {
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
      if (t.roll4 <= 10) {
        t.npc.int += 1;
      }
      text(' ');
      if (t.roll5 <= 3 && t.npc.willpower <= 79) {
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
      if (t.roll2 <= 25) {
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
      if (t.roll <= 12) {
        t.npc.tech += 1;
      }
      text(' ');
      if (t.npc.discipline >= 70) {
        t.roll3 += 1;
      }
      text(' ');
      if (t.roll3 <= 8 && t.npc.discipline <= 89) {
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
      if (t.roll4 <= 9) {
        t.npc.int += 1;
      }
      text(' ');
      if (t.roll5 <= 3 && t.npc.willpower <= 79) {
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
      if (t.roll <= 16) {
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
      if (t.roll2 <= 19) {
        t.npc.domestic += 1;
      }
      text(' ');
      if (t.roll3 <= 9 && t.npc.admin <= 99 && t.npc.admin >= 70 && t.npc.int >= 50) {
        t.npc.admin += 1;
      }
      text(' ');
      if (t.roll3 <= 19 && t.npc.admin <= 69) {
        t.npc.admin += 1;
      }
      text(' ');
      if (t.npc.discipline >= 70) {
        t.roll3 += 1;
      }
      text(' ');
      if (t.roll3 <= 12 && t.npc.discipline <= 89) {
        t.npc.discipline += 1;
      }
      text('  ');
      if (t.npc.med >= 60) {
        t.roll6 += 5;
      }
      text(' ');
      if (t.roll6 <= 10 && t.npc.med <= 74) {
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
      if (t.roll <= 20) {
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
      if (t.roll2 <= 15) {
        t.npc.dancing += 1;
      }
      text(' ');
      if (t.npc.discipline >= 80) {
        t.roll3 += 4;
      }
      text(' ');
      if (t.roll3 <= 18 && t.npc.discipline <= 89) {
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
      if (t.roll4 <= 7) {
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
      if (t.roll5 <= 14) {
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
      if (t.roll7 <= 15) {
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
      if (t.roll6 <= 10) {
        t.npc.per += 1;
      }
      text(' ');
    }
    text('   ');
    if (t.npc.teacher === 1) {
      text(' ');
      if (t.roll <= 5 && t.npc.aca <= 89) {
        t.npc.aca += 1;
      }
      text(' ');
      if (t.roll <= 2 && t.npc.discipline <= 89) {
        t.npc.discipline += 1;
      }
      text(' ');
      if (t.roll2 <= 8 && t.npc.int <= 89) {
        t.npc.int += 1;
      }
      text(' ');
      if (t.roll3 <= 5 && t.npc.willpower <= 79) {
        t.npc.willpower += 1;
      }
      text(' ');
    }
    text('  ');
    if (t.npc.teacher === 2) {
      text(' ');
      if (t.roll <= 5 && t.npc.tech <= 99) {
        t.npc.tech += 1;
      }
      text(' ');
      if (t.roll <= 2 && t.npc.discipline <= 89) {
        t.npc.discipline += 1;
      }
      text(' ');
      if (t.roll2 <= 8 && t.npc.int <= 99) {
        t.npc.int += 1;
      }
      text(' ');
      if (t.roll3 <= 5 && t.npc.willpower <= 89) {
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
      if (t.roll <= 2 && t.npc.discipline <= 89) {
        t.npc.discipline += 1;
      }
      text(' ');
      if (t.roll2 <= 6 && t.npc.int <= 99) {
        t.npc.int += 1;
      }
      text(' ');
      if (t.roll2 === 5 && t.npc.aca <= 99) {
        t.npc.aca += 1;
      }
      text(' ');
      if (t.roll3 <= 10 && t.npc.willpower <= 79) {
        t.npc.willpower += 1;
      }
      text(' ');
      if (t.npc.aca >= 90 && t.lossroll === 1) {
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
      if (t.roll <= 3 && t.npc.discipline <= 99) {
        t.npc.discipline += 1;
      }
      text(' ');
      if (t.roll2 <= 6 && t.npc.int <= 109) {
        t.npc.int += 1;
      }
      text(' ');
      if (t.roll2 === 5 && t.npc.tech <= 99) {
        t.npc.tech += 1;
      }
      text(' ');
      if (t.roll3 <= 12 && t.npc.willpower <= 79) {
        t.npc.willpower += 1;
      }
      text(' ');
      if (t.npc.tech >= 90 && t.lossroll === 1) {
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
      s.mch.yardslot1.other4 = t.npc.int;
    }
    text(' ');
    if (t.npc.dayblock === 220 && s.mch.yardslot2.type === 3) {
      s.mch.yardslot2.other4 = t.npc.int;
    }
    text(' ');
    if (t.npc.dayblock === 230 && s.mch.yardslot3.type === 3) {
      s.mch.yardslot3.other4 = t.npc.int;
    }
    text(' ');
    if (t.npc.dayblock === 240 && s.mch.yardslot4.type === 3) {
      s.mch.yardslot4.other4 = t.npc.int;
    }
    text(' ');
    if (t.npc.dayblock === 270 && s.mch.yardslot7.type === 3) {
      s.mch.yardslot7.other4 = t.npc.int;
    }
    text(' ');
    if (t.npc.dayblock === 280 && s.mch.yardslot8.type === 3) {
      s.mch.yardslot8.other4 = t.npc.int;
    }
    text('  ');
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
      if (t.npc.traitrel === 9) {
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
}
