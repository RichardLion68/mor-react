// Migrated from Twine passage "CombatRoll".
// @ts-nocheck -- passage is too large for TypeScript control-flow analysis (TS2563); consider splitting it into smaller passages
import { either, el, html, image, include, random, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'CombatRoll', tags: [] };

export default function p_CombatRoll() {
  html('<br>');
  text(' ');
  t.willroll = random(1, 50);
  text(' ');
  t.nervewill = 5;
  text(' ');
  if (s.diff >= 3) {
    t.nervewill = 25;
  }
  text('   ');
  if (s.combat === 199 && (s.neen === 22 || s.neen === 36)) {
    text(' ');
    t.meleepen = true;
    text(' ');
  }
  text('  ');
  if (s.combat === 16) {
    text(' ');
    t.meleedragonfist = true;
    text(' ');
  }
  text(' ');
  if (s.round === 1) {
    text(' ');
    t.cs_se = s.mc_se;
    text(' ');
    if (s.masterhealth < s.mastermaxhealth) {
      t.healthlow = true;
    }
    text(' ');
    t.curstr = s.masterstrength;
    text(' ');
    t.curwill = s.masterwill;
    text(' ');
    t.actnpc = -99;
    text(' ');
    t.ironorder = s.mctraitiron;
    text(' ');
    t.rangedskill = s.ranged;
    text(' ');
    t.eyeimp = s.plimp[3];
    text(' ');
    t.armimp = s.s3;
    text(' ');
    t.health = s.masterhealth;
    text(' ');
  }
  text(' ');
  if (s.round === 2) {
    text(' ');
    t.cs_se = s.cs1_se;
    text(' ');
    if (s.cs1_health < s.cs1_maxh) {
      t.healthlow = true;
    }
    text(' ');
    t.combatid = s.cs1_girlid;
    text(' ');
    t.traitrel = s.cs1_rel;
    text(' ');
    t.curstr = s.cs1_str;
    text(' ');
    t.aff = s.cs1_aff;
    text(' ');
    t.curwill = s.cs1_will;
    text(' ');
    t.health = s.cs1_health;
    text(' ');
    t.combatprow = s.cs1_combatprow;
    text(' ');
    t.actnpc = s.cs1_actnpc;
    text(' ');
    t.happiness = s.cs1_happiness;
    text(' ');
    t.rangedw = s.cs1_rweapon;
    text(' ');
    t.ironorder = s.cs1_traitiron;
    text(' ');
    t.traitstima = s.cs1_traitstima;
    text(' ');
    t.rangedskill = s.cs1_ranged;
    text(' ');
    t.eyeimp = s.cs1_eyeimp;
    text(' ');
    t.armimp = s.cs1_armimp;
    text(' ');
  }
  text(' ');
  if (s.round === 3) {
    text(' ');
    t.cs_se = s.cs2_se;
    text(' ');
    if (s.cs2_health < s.cs2_maxh) {
      t.healthlow = true;
    }
    text(' ');
    t.combatid = s.cs2_girlid;
    text(' ');
    t.traitrel = s.cs2_rel;
    text(' ');
    t.curstr = s.cs2_str;
    text(' ');
    t.aff = s.cs2_aff;
    text(' ');
    t.curwill = s.cs2_will;
    text(' ');
    t.health = s.cs2_health;
    text(' ');
    t.combatprow = s.cs2_combatprow;
    text(' ');
    t.actnpc = s.cs2_actnpc;
    text(' ');
    t.happiness = s.cs2_happiness;
    text(' ');
    t.rangedw = s.cs2_rweapon;
    text(' ');
    t.ironorder = s.cs2_traitiron;
    text(' ');
    t.traitstima = s.cs2_traitstima;
    text(' ');
    t.rangedskill = s.cs2_ranged;
    text(' ');
    t.eyeimp = s.cs2_eyeimp;
    text(' ');
    t.armimp = s.cs2_armimp;
    text(' ');
  }
  text(' ');
  if (s.round === 4) {
    text(' ');
    t.cs_se = s.cs3_se;
    text(' ');
    if (s.cs3_health < s.cs3_maxh) {
      t.healthlow = true;
    }
    text(' ');
    t.combatid = s.cs3_girlid;
    text(' ');
    t.traitrel = s.cs3_rel;
    text(' ');
    t.curstr = s.cs3_str;
    text(' ');
    t.aff = s.cs3_aff;
    text(' ');
    t.curwill = s.cs3_will;
    text(' ');
    t.health = s.cs3_health;
    text(' ');
    t.combatprow = s.cs3_combatprow;
    text(' ');
    t.actnpc = s.cs3_actnpc;
    text(' ');
    t.happiness = s.cs3_happiness;
    text(' ');
    t.rangedw = s.cs3_rweapon;
    text(' ');
    t.ironorder = s.cs3_traitiron;
    text(' ');
    t.traitstima = s.cs3_traitstima;
    text(' ');
    t.rangedskill = s.cs3_ranged;
    text(' ');
    t.eyeimp = s.cs3_eyeimp;
    text(' ');
    t.armimp = s.cs3_armimp;
    text(' ');
  }
  text(' ');
  if (s.round === 5) {
    text(' ');
    t.cs_se = s.cs4_se;
    text(' ');
    if (s.cs4_health < s.cs4_maxh) {
      t.healthlow = true;
    }
    text(' ');
    t.combatid = s.cs4_girlid;
    text(' ');
    t.traitrel = s.cs4_rel;
    text(' ');
    t.curstr = s.cs4_str;
    text(' ');
    t.aff = s.cs4_aff;
    text(' ');
    t.curwill = s.cs4_will;
    text(' ');
    t.health = s.cs4_health;
    text(' ');
    t.combatprow = s.cs4_combatprow;
    text(' ');
    t.actnpc = s.cs4_actnpc;
    text(' ');
    t.happiness = s.cs4_happiness;
    text(' ');
    t.rangedw = s.cs4_rweapon;
    text(' ');
    t.ironorder = s.cs4_traitiron;
    text(' ');
    t.traitstima = s.cs4_traitstima;
    text(' ');
    t.rangedskill = s.cs4_ranged;
    text(' ');
    t.eyeimp = s.cs4_eyeimp;
    text(' ');
    t.armimp = s.cs4_armimp;
    text(' ');
  }
  text('  ');
  if (s.round === 7) {
    text(' ');
    t.traitnvis = s.enemy1_traitnvis;
    text(' ');
    t.eyeimp = s.enemy1_eyeimp;
    text(' ');
  }
  text(' ');
  if (s.round === 8) {
    text(' ');
    t.traitnvis = s.enemy2_traitnvis;
    text(' ');
    t.eyeimp = s.enemy2_eyeimp;
    text(' ');
  }
  text(' ');
  if (s.round === 9) {
    text(' ');
    t.traitnvis = s.enemy3_traitnvis;
    text(' ');
    t.eyeimp = s.enemy3_eyeimp;
    text(' ');
  }
  text(' ');
  if (s.round === 10) {
    text(' ');
    t.traitnvis = s.enemy4_traitnvis;
    text(' ');
    t.eyeimp = s.enemy4_eyeimp;
    text(' ');
  }
  text(' ');
  if (s.round === 11) {
    text(' ');
    t.traitnvis = s.enemy5_traitnvis;
    text(' ');
    t.eyeimp = s.enemy5_eyeimp;
    text(' ');
  }
  text('  ');
  if (s.round <= 5 && t.combatid === 30 && t.aff >= 60 && s.equipped !== 'cybercannon') {
    text(' ');
    delete t.noammopack;
    text(' ');
    s.budok = true;
    text(' ');
  }
  text(' ');
  if (s.tenduse === 1) {
    text(' ');
    t.usingtend = true;
    text(' ');
    t.usingtendround = s.round;
    text(' ');
    if (s.round === 2) {
      s.masterhealth += 20;
    }
    text(' ');
    if (s.round === 3) {
      s.cs1_health += 20;
    }
    text(' ');
    if (s.masterhealth > s.mastermaxhealth) {
      s.masterhealth = s.mastermaxhealth;
    }
    text(' ');
    if (s.cs1_health >= s.cs1_maxh) {
      s.cs1_health = s.cs1_maxh;
    }
    text(' ');
    delete s.tenduse;
    text(' ');
  }
  text(' ');
  if (s.action === 2) {
    text(' ');
    if (s.curpos === 2) {
      include('DiceRolls');
      text(' ');
      if (s.dice === 2 || s.dice === 3) {
        text(' ');
        t.roll1 = random(1, 50);
        text(' ');
        t.roll2 = random(1, 50);
        text(' ');
        t.roll1 += t.roll2;
        text(' ');
        s.skillroll = t.roll1;
        text(' ');
        if (s.skillroll === 69 || s.skillroll === 55) {
          s.skillroll = 1;
        }
        text(' ');
      }
      text(' ');
      if (s.dice === 1) {
        text(' ');
        s.skillroll = random(1, 100);
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.curpos === 3) {
      s.skillroll = random(1, 45);
    }
    text(' ');
    if (s.round >= 7) {
      s.skillroll = random(1, 100);
    }
    text(' ');
    if (s.mctraitpac >= 75 && s.round === 1) {
      t.paci = true;
    }
    text(' ');
    if (s.round === 1) {
      text(' ');
      if (s.plimp[0] >= 3 && s.masterhealth <= s.mastermaxhealth && s.gothit === true) {
        s.masterhealth += 5;
        delete s.gothit;
      }
      text(' ');
      t.cror = random(1, 100);
      text(' ');
      if (s.mybattles <= 49) {
        text(' ');
        t.cror -= 15;
        text(' ');
      } else if (s.mybattles <= 250) {
        text(' ');
        t.cror -= 20;
        text(' ');
      } else if (s.mybattles <= 499) {
        text(' ');
        t.cror -= 25;
        text(' ');
      } else {
        text(' ');
        t.cror -= 30;
        text(' ');
      }
      text(' ');
      if (t.cror <= 0) {
        text(' ');
        t.gocrit = true;
        text(' ');
      }
      text(' ');
      if (s.curpos === 2) {
        text(' ');
        s.chance = s.ranged;
        text(' ');
        s.rangedbonus = s.ranged;
        text('  ');
        if (s.mctraitcrack >= 75 && t.gocrit === true) {
          text(' ');
          t.critty = true;
          text(' ');
        }
        text(' ');
        if (s.mctraitsight >= 75) {
          s.chance -= 15;
        }
        text(' ');
        if (s.mctraitsex >= 100 && s.mctraitsexp >= 1) {
          s.chance -= s.mctraitsexp;
        }
        text(' ');
        if (s.mctraitwolf >= 100 && s.followers >= 2) {
          s.chance -= 20;
        }
        text(' ');
        if (s.mctraitwolf >= 100 && s.followers <= 0) {
          s.chance += 20;
        }
        text(' ');
        if (s.goodstart === true) {
          s.chance += 2;
        }
        text(' ');
        if (s.pray === 2) {
          s.chance += 10;
        }
        text(' ');
        if (s.offering === 99) {
          s.chance += 20;
        }
        text(' ');
        if (
          s.pistoleer >= 1 &&
          (s.activeweapon === 'pistol' || s.activeweapon === 'revolver' || s.activeweapon === 'r55')
        ) {
          s.chance += 25;
        }
        text('  ');
        t.stateok = true;
        text(' ');
        if (s.faction.ikaanos.control <= 9 || s.faction.ikaanos.money < 5000000) {
          delete t.stateok;
        }
        text(' ');
        if (s.mctraitrepublic === 1 && t.stateok === true) {
          text(' ');
          t.ammotrait = true;
          text(' ');
        }
        text(' ');
        if (t.ammotrait !== true) {
          text(' ');
          if (s.activeweapon === 'crossbow') {
            s.bolts -= 1;
          }
          text(' ');
          if (s.activeweapon === 'pistol') {
            s.a9mm -= 1;
          }
          text(' ');
          if (s.activeweapon === 'rifle') {
            s.a306 -= 1;
          }
          text(' ');
          if (s.activeweapon === 'automaticrifle') {
            s.a556 -= 3;
          }
          text(' ');
          if (s.activeweapon === 'shotgun') {
            s.a12g -= 1;
          }
          text(' ');
          if (s.activeweapon === 'revolver') {
            s.a45 -= 1;
          }
          text(' ');
          if (s.activeweapon === 'coil') {
            s.acoil -= 1;
          }
          text(' ');
          if (s.activeweapon === 'plasma') {
            s.aenergy -= 1;
          }
          text(' ');
          if (s.activeweapon === 'prifle') {
            s.a9mm -= 1;
          }
          text(' ');
          if (s.activeweapon === 'rifle50') {
            s.a50 -= 1;
          }
          text(' ');
          if (s.activeweapon === 'gl') {
            s.agl -= 1;
          }
          text(' ');
          if (s.activeweapon === 'minigun') {
            s.a556 -= 15;
          }
          text(' ');
          if (s.activeweapon === 'r55') {
            s.a50 -= 1;
          }
          text(' ');
        }
        text(' ');
        if (s.activeweapon === 'cybercannon') {
          s.awega -= 1;
        }
        text(' ');
        if (s.activeweapon === 'neme') {
          s.a5srr -= 1;
        }
        text(' ');
        if (s.a556 <= 0) {
          s.a556 = 0;
        }
        text(' ');
        if (s.a12g <= 0) {
          s.a12g = 0;
        }
        text(' ');
        if (s.pos === 3) {
          s.position = 'close';
        }
        text(' ');
        if (s.pos <= 2) {
          s.position = 'far';
        }
        text(' ');
      }
      text('   ');
      if (s.curpos === 3) {
        text(' ');
        s.chance = s.melee;
        text(' ');
        s.dmgbonus = s.masterstrength;
        text(' ');
        s.meleebonus = s.melee;
        text(' ');
        s.strength = s.masterstrength;
        text(' ');
        if (s.mctraitdead >= 75 && t.gocrit === true) {
          text(' ');
          t.critty = true;
          text(' ');
        }
        text(' ');
        if (s.mctraitsex >= 100 && s.mctraitsexp >= 1) {
          s.chance -= s.mctraitsexp;
        }
        text(' ');
        if (s.mctraitwolf >= 100 && s.followers >= 2) {
          s.chance -= 20;
        }
        text(' ');
        if (s.mctraitwolf >= 100 && s.followers <= 0) {
          s.chance += 20;
        }
        text(' ');
        if (s.goodstart === true) {
          s.chance += 2;
        }
        text(' ');
        if (s.masterint >= 80) {
          s.chance += 10;
        }
        text(' ');
      }
      text('   ');
      if (s.skillroll <= 4) {
        text(' ');
        s.chance += 100;
        text(' ');
        if (s.curpos === 2 && s.ranged <= 149) {
          s.ranged += 1;
          t.rangedup = true;
        }
        text(' ');
        if (s.curpos === 3 && s.melee <= 149) {
          s.melee += 1;
          t.meleeup = true;
        }
        text(' ');
      }
      text('  ');
      if (s.days <= 9 && s.diff <= 2) {
        s.chance += 15;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.drunk >= 4) {
        s.chance -= 15;
      }
      text(' ');
      if (s.drunk >= 8) {
        s.chance -= 15;
      }
      text('  ');
      if (s.diff >= 3) {
        text(' ');
        if (s.tired === true) {
          text(' ');
          s.chance -= 10;
          text(' ');
        }
        text(' ');
        if (s.stampoints <= 5) {
          text(' ');
          s.chance -= 15;
          text(' ');
        }
        text('  ');
        if (s.combat === 199 && s.neen === 2 && s.round === 1 && s.masterwill <= 79) {
          text(' ');
          s.chance -= 20;
          text(' ');
        }
        text(' ');
      }
      text('   ');
      t.willroll2 = random(1, 10);
      text(' ');
      if (s.masterwill <= t.nervewill && s.ranged <= 79 && s.melee <= 79 && t.willroll2 <= 2) {
        s.chance -= 50;
      }
      text(' ');
    }
    text('  ');
    if (s.round === 2) {
      text(' ');
      t.csnow = s.cs1_id;
      text(' ');
      if (s.curpos === 2) {
        text(' ');
        t.traitcrack = s.cs1_traitcrack;
        text(' ');
        s.chance = s.cs1_ranged;
        text(' ');
        s.rangedbonus = s.cs1_ranged;
        text(' ');
        if (s.cs1_status <= 1 && s.cs1_aff <= 40 && s.cs1_health >= 15) {
          s.chance -= 10;
        }
        text(' ');
        if (t.csnow === 14) {
          text(' ');
          if (s.equipped !== 'rifle' && s.equipped !== 'rifle50') {
            s.chance -= 50;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.curpos === 3) {
        text(' ');
        s.chance = s.cs1_melee;
        text(' ');
        s.dmgbonus = s.cs1_str;
        text(' ');
        s.meleebonus = s.cs1_melee;
        text(' ');
        s.strength = s.cs1_str;
        text(' ');
      }
      text(' ');
      if (s.cs1_pos === 3) {
        s.position = 'close';
      }
      text(' ');
      if (s.cs1_pos <= 2) {
        s.position = 'far';
      }
      text(' ');
      if (s.skillroll <= 4) {
        text(' ');
        s.chance += 100;
        text(' ');
        if (s.curpos === 2 && s.cs1_ranged < setup.raanaChildCombatCritCapV1564(s.cs1_actnpc, 'ranged')) {
          s.cs1_ranged += 1;
          t.rangedup = true;
        }
        text(' ');
        if (s.curpos === 3 && s.cs1_melee < setup.raanaChildCombatCritCapV1564(s.cs1_actnpc, 'melee')) {
          s.cs1_melee += 1;
          t.meleeup = true;
        }
        text(' ');
      }
      text(' ');
      if (s.cs1_aff >= 90) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_will <= t.nervewill && s.cs1_ranged <= 79 && s.cs1_melee <= 79 && t.willroll <= 5) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_tempstamina <= 5 && s.diff >= 3) {
        s.chance -= 15;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.cs1_dex <= 9 || s.cs1_str <= 9) {
        s.chance -= 60;
      }
      text(' ');
      if (
        s.cs1_traitammo <= 0 ||
        s.cs1_traitammo === undefined ||
        s.equipped === 'cybercannon' ||
        t.noammopack === true
      ) {
        text(' ');
        if (s.equipped === 'crossbow') {
          s.bolts -= 1;
        }
        text(' ');
        if (s.equipped === 'pistol') {
          s.a9mm -= 1;
        }
        text(' ');
        if (s.equipped === 'rifle') {
          s.a306 -= 1;
        }
        text(' ');
        if (s.equipped === 'automaticrifle') {
          s.a556 -= 3;
        }
        text(' ');
        if (s.equipped === 'shotgun') {
          s.a12g -= 1;
        }
        text(' ');
        if (s.equipped === 'revolver') {
          s.a45 -= 1;
        }
        text(' ');
        if (s.equipped === 'coil') {
          s.acoil -= 1;
        }
        text(' ');
        if (s.equipped === 'plasma') {
          s.aenergy -= 1;
        }
        text(' ');
        if (s.equipped === 'prifle') {
          s.a9mm -= 1;
        }
        text(' ');
        if (s.equipped === 'rifle50') {
          s.a50 -= 1;
        }
        text(' ');
        if (s.equipped === 'gl') {
          s.agl -= 1;
        }
        text(' ');
        if (s.equipped === 'cybercannon') {
          s.awega -= 1;
        }
        text(' ');
        if (s.equipped === 'minigun') {
          s.a556 -= 15;
        }
        text(' ');
        if (s.equipped === 'neme') {
          s.a50srr -= 1;
        }
        text(' ');
        if (s.equipped === 'r55') {
          s.a50 -= 1;
        }
        text(' ');
        if (s.a556 <= 0) {
          s.a556 = 0;
        }
        text(' ');
        if (s.a12g <= 0) {
          s.a12g = 0;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 3) {
      text(' ');
      t.csnow = s.cs2_id;
      text(' ');
      if (s.curpos === 2) {
        text(' ');
        t.traitcrack = s.cs2_traitcrack;
        text(' ');
        s.chance = s.cs2_ranged;
        text(' ');
        s.rangedbonus = s.cs2_ranged;
        text(' ');
        if (s.cs2_status <= 1 && s.cs2_aff <= 40 && s.cs2_health >= 15) {
          s.chance -= 10;
        }
        text(' ');
        if (t.csnow === 14) {
          text(' ');
          if (s.equipped !== 'rifle' && s.equipped !== 'rifle50') {
            s.chance -= 50;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.curpos === 3) {
        text(' ');
        s.chance = s.cs2_melee;
        text(' ');
        s.dmgbonus = s.cs2_str;
        text(' ');
        s.meleebonus = s.cs2_melee;
        text(' ');
        s.strength = s.cs2_str;
        text(' ');
      }
      text(' ');
      if (s.cs2_pos === 3) {
        s.position = 'close';
      }
      text(' ');
      if (s.cs2_pos <= 2) {
        s.position = 'far';
      }
      text(' ');
      if (s.skillroll <= 4) {
        text(' ');
        s.chance += 100;
        text(' ');
        if (s.curpos === 2 && s.cs2_ranged < setup.raanaChildCombatCritCapV1564(s.cs2_actnpc, 'ranged')) {
          s.cs2_ranged += 1;
          t.rangedup = true;
        }
        text(' ');
        if (s.curpos === 3 && s.cs2_melee < setup.raanaChildCombatCritCapV1564(s.cs2_actnpc, 'melee')) {
          s.cs2_melee += 1;
          t.meleeup = true;
        }
        text(' ');
      }
      text(' ');
      if (s.cs2_aff >= 90) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_will <= t.nervewill && s.cs2_ranged <= 79 && s.cs2_melee <= 79 && t.willroll <= 5) {
        s.chance -= 50;
      }
      text(' ');
      if (s.cs2_tempstamina <= 5 && s.diff >= 3) {
        s.chance -= 15;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.cs2_dex <= 9 || s.cs2_str <= 9) {
        s.chance -= 60;
      }
      text(' ');
      if (
        s.cs2_traitammo <= 0 ||
        s.cs2_traitammo === undefined ||
        s.equipped === 'cybercannon' ||
        t.noammopack === true
      ) {
        text(' ');
        if (s.equipped === 'crossbow') {
          s.bolts -= 1;
        }
        text(' ');
        if (s.equipped === 'pistol') {
          s.a9mm -= 1;
        }
        text(' ');
        if (s.equipped === 'rifle') {
          s.a306 -= 1;
        }
        text(' ');
        if (s.equipped === 'automaticrifle') {
          s.a556 -= 3;
        }
        text(' ');
        if (s.equipped === 'shotgun') {
          s.a12g -= 1;
        }
        text(' ');
        if (s.equipped === 'revolver') {
          s.a45 -= 1;
        }
        text(' ');
        if (s.equipped === 'coil') {
          s.acoil -= 1;
        }
        text(' ');
        if (s.equipped === 'plasma') {
          s.aenergy -= 1;
        }
        text(' ');
        if (s.equipped === 'prifle') {
          s.a9mm -= 1;
        }
        text(' ');
        if (s.equipped === 'rifle50') {
          s.a50 -= 1;
        }
        text(' ');
        if (s.equipped === 'gl') {
          s.agl -= 1;
        }
        text(' ');
        if (s.equipped === 'cybercannon') {
          s.awega -= 1;
        }
        text(' ');
        if (s.equipped === 'minigun') {
          s.a556 -= 15;
        }
        text(' ');
        if (s.equipped === 'neme') {
          s.a50srr -= 1;
        }
        text(' ');
        if (s.equipped === 'r55') {
          s.a50 -= 1;
        }
        text(' ');
        if (s.a556 <= 0) {
          s.a556 = 0;
        }
        text(' ');
        if (s.a12g <= 0) {
          s.a12g = 0;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 4) {
      text(' ');
      t.csnow = s.cs3_id;
      text(' ');
      if (s.curpos === 2) {
        text(' ');
        s.chance = s.cs3_ranged;
        text(' ');
        s.rangedbonus = s.cs3_ranged;
        text(' ');
        t.traitcrack = s.cs3_traitcrack;
        text(' ');
        if (s.cs3_status <= 1 && s.cs3_aff <= 40 && s.cs3_health >= 15) {
          s.chance -= 10;
        }
        text(' ');
        if (t.csnow === 14) {
          text(' ');
          if (s.equipped !== 'rifle' && s.equipped !== 'rifle50') {
            s.chance -= 50;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.curpos === 3) {
        text(' ');
        s.chance = s.cs3_melee;
        text(' ');
        s.dmgbonus = s.cs3_str;
        text(' ');
        s.meleebonus = s.cs3_melee;
        text(' ');
        s.strength = s.cs3_str;
        text(' ');
      }
      text(' ');
      if (s.cs3_pos === 3) {
        s.position = 'close';
      }
      text(' ');
      if (s.cs3_pos <= 2) {
        s.position = 'far';
      }
      text(' ');
      if (s.skillroll <= 4) {
        text(' ');
        s.chance += 100;
        text(' ');
        if (s.curpos === 2 && s.cs3_ranged < setup.raanaChildCombatCritCapV1564(s.cs3_actnpc, 'ranged')) {
          s.cs3_ranged += 1;
          t.rangedup = true;
        }
        text(' ');
        if (s.curpos === 3 && s.cs3_melee < setup.raanaChildCombatCritCapV1564(s.cs3_actnpc, 'melee')) {
          s.cs3_melee += 1;
          t.meleeup = true;
        }
        text(' ');
      }
      text(' ');
      if (s.cs3_aff >= 90) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_will <= t.nervewill && s.cs3_ranged <= 79 && s.cs3_melee <= 79 && t.willroll <= 5) {
        s.chance -= 50;
      }
      text(' ');
      if (s.cs3_tempstamina <= 5 && s.diff >= 3) {
        s.chance -= 15;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.cs3_dex <= 9 || s.cs3_str <= 9) {
        s.chance -= 60;
      }
      text(' ');
      if (s.cslot3 === 7 && s.famine >= 1) {
        s.chance += 5;
      }
      text(' ');
      if (
        s.cs3_traitammo <= 0 ||
        s.cs3_traitammo === undefined ||
        s.equipped === 'cybercannon' ||
        t.noammopack === true
      ) {
        text(' ');
        if (s.equipped === 'crossbow') {
          s.bolts -= 1;
        }
        text(' ');
        if (s.equipped === 'pistol') {
          s.a9mm -= 1;
        }
        text(' ');
        if (s.equipped === 'rifle') {
          s.a306 -= 1;
        }
        text(' ');
        if (s.equipped === 'automaticrifle') {
          s.a556 -= 3;
        }
        text(' ');
        if (s.equipped === 'shotgun') {
          s.a12g -= 1;
        }
        text(' ');
        if (s.equipped === 'revolver') {
          s.a45 -= 1;
        }
        text(' ');
        if (s.equipped === 'coil') {
          s.acoil -= 1;
        }
        text(' ');
        if (s.equipped === 'plasma') {
          s.aenergy -= 1;
        }
        text(' ');
        if (s.equipped === 'prifle') {
          s.a9mm -= 1;
        }
        text(' ');
        if (s.equipped === 'rifle50') {
          s.a50 -= 1;
        }
        text(' ');
        if (s.equipped === 'gl') {
          s.agl -= 1;
        }
        text(' ');
        if (s.equipped === 'cybercannon') {
          s.awega -= 1;
        }
        text(' ');
        if (s.equipped === 'minigun') {
          s.a556 -= 15;
        }
        text(' ');
        if (s.equipped === 'neme') {
          s.a50srr -= 1;
        }
        text(' ');
        if (s.equipped === 'r55') {
          s.a50 -= 1;
        }
        text(' ');
        if (s.a556 <= 0) {
          s.a556 = 0;
        }
        text(' ');
        if (s.a12g <= 0) {
          s.a12g = 0;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 5) {
      text(' ');
      t.csnow = s.cs4_id;
      text(' ');
      if (s.curpos === 2) {
        text(' ');
        s.chance = s.cs4_ranged;
        text(' ');
        s.rangedbonus = s.cs4_ranged;
        text(' ');
        t.traitcrack = s.cs4_traitcrack;
        text(' ');
        if (t.csnow === 14) {
          text(' ');
          if (s.equipped !== 'rifle' && s.equipped !== 'rifle50') {
            s.chance -= 50;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.curpos === 3) {
        text(' ');
        s.chance = s.cs4_melee;
        text(' ');
        s.dmgbonus = s.cs4_str;
        text(' ');
        s.meleebonus = s.cs4_melee;
        text(' ');
        s.strength = s.cs4_str;
        text(' ');
      }
      text(' ');
      if (s.cs4_pos === 3) {
        s.position = 'close';
      }
      text(' ');
      if (s.cs4_pos <= 2) {
        s.position = 'far';
      }
      text(' ');
      if (s.skillroll <= 4) {
        text(' ');
        s.chance += 100;
        text(' ');
        if (s.curpos === 2 && s.cs4_ranged < setup.raanaChildCombatCritCapV1564(s.cs4_actnpc, 'ranged')) {
          s.cs4_ranged += 1;
          t.rangedup = true;
        }
        text(' ');
        if (s.curpos === 3 && s.cs4_melee < setup.raanaChildCombatCritCapV1564(s.cs4_actnpc, 'melee')) {
          s.cs4_melee += 1;
          t.meleeup = true;
        }
        text(' ');
      }
      text(' ');
      if (s.cs4_aff >= 90) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_will <= t.nervewill && s.cs4_ranged <= 79 && s.cs4_melee <= 79 && t.willroll <= 5) {
        s.chance -= 50;
      }
      text(' ');
      if (s.cs4_tempstamina <= 5 && s.diff >= 3) {
        s.chance -= 15;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.cs4_dex <= 9 || s.cs4_str <= 9) {
        s.chance -= 50;
      }
      text(' ');
      if (s.cs4_status <= 1 && s.cs4_aff <= 40 && s.cs4_health >= 15) {
        s.chance -= 10;
      }
      text(' ');
      if (
        s.cs4_traitammo <= 0 ||
        s.cs4_traitammo === undefined ||
        s.equipped === 'cybercannon' ||
        t.noammopack === true
      ) {
        text(' ');
        if (s.equipped === 'crossbow') {
          s.bolts -= 1;
        }
        text(' ');
        if (s.equipped === 'pistol') {
          s.a9mm -= 1;
        }
        text(' ');
        if (s.equipped === 'rifle') {
          s.a306 -= 1;
        }
        text(' ');
        if (s.equipped === 'automaticrifle') {
          s.a556 -= 3;
        }
        text(' ');
        if (s.equipped === 'shotgun') {
          s.a12g -= 1;
        }
        text(' ');
        if (s.equipped === 'revolver') {
          s.a45 -= 1;
        }
        text(' ');
        if (s.equipped === 'coil') {
          s.acoil -= 1;
        }
        text(' ');
        if (s.equipped === 'plasma') {
          s.aenergy -= 1;
        }
        text(' ');
        if (s.equipped === 'prifle') {
          s.a9mm -= 1;
        }
        text(' ');
        if (s.equipped === 'rifle50') {
          s.a50 -= 1;
        }
        text(' ');
        if (s.equipped === 'gl') {
          s.agl -= 1;
        }
        text(' ');
        if (s.equipped === 'cybercannon') {
          s.awega -= 1;
        }
        text(' ');
        if (s.equipped === 'minigun') {
          s.a556 -= 15;
        }
        text(' ');
        if (s.equipped === 'neme') {
          s.a50srr -= 1;
        }
        text(' ');
        if (s.equipped === 'r55') {
          s.a50 -= 1;
        }
        text(' ');
        if (s.a556 <= 0) {
          s.a556 = 0;
        }
        text(' ');
        if (s.a12g <= 0) {
          s.a12g = 0;
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.round >= 2 && s.round <= 6) {
      text(' ');
      include('GenComb');
      text(' ');
    }
    text('   ');
    if (t.combatprow >= 1) {
      s.chance += 6666;
    }
    text(' ');
    if (s.round === 7) {
      text(' ');
      s.equipped = s.enemy1_weapon;
      text(' ');
      s.chance = s.enemy1_wpskill;
      text(' ');
      s.strength = s.enemy1_strength;
      text('  ');
      if (s.mctraittac >= 1 && s.enemy1_var === undefined) {
        text(' ');
        s.chance -= 75;
        text(' ');
        s.enemy1_var = 0;
        text(' ');
      }
      text(' ');
      if (s.enemy1_pos === 3) {
        s.enemypos = 3;
        s.meleebonus = s.enemy1_wpskill;
        s.dmgbonus = s.enemy1_strength;
      }
      text(' ');
      if (s.enemy1_pos === 2) {
        s.enemypos = 2;
      }
      text(' ');
    }
    text(' ');
    if (s.round === 8) {
      text(' ');
      s.equipped = s.enemy2_weapon;
      text(' ');
      s.chance = s.enemy2_wpskill;
      text(' ');
      s.strength = s.enemy2_strength;
      text('  ');
      if (s.mctraittac >= 1 && s.enemy2_var === undefined) {
        text(' ');
        s.chance -= 75;
        text(' ');
        s.enemy2_var = 0;
        text(' ');
      }
      text(' ');
      if (s.enemy2_pos === 3) {
        s.enemypos = 3;
        s.meleebonus = s.enemy2_wpskill;
        s.dmgbonus = s.enemy2_strength;
      }
      text(' ');
      if (s.enemy2_pos === 2) {
        s.enemypos = 2;
      }
      text(' ');
    }
    text(' ');
    if (s.round === 9) {
      text(' ');
      s.equipped = s.enemy3_weapon;
      text(' ');
      s.chance = s.enemy3_wpskill;
      text(' ');
      s.strength = s.enemy3_strength;
      text('  ');
      if (s.mctraittac >= 1 && s.enemy3_var === undefined) {
        text(' ');
        s.chance -= 75;
        text(' ');
        s.enemy3_var = 0;
        text(' ');
      }
      text(' ');
      if (s.enemy3_pos === 3) {
        s.enemypos = 3;
        s.meleebonus = s.enemy3_wpskill;
        s.dmgbonus = s.enemy3_strength;
      }
      text(' ');
      if (s.enemy3_pos === 2) {
        s.enemypos = 2;
      }
      text(' ');
    }
    text(' ');
    if (s.round === 10) {
      text(' ');
      s.equipped = s.enemy4_weapon;
      text(' ');
      s.chance = s.enemy4_wpskill;
      text(' ');
      s.strength = s.enemy4_strength;
      text('  ');
      if (s.mctraittac >= 1 && s.enemy4_var === undefined) {
        text(' ');
        s.chance -= 75;
        text(' ');
        s.enemy4_var = 0;
        text(' ');
      }
      text(' ');
      if (s.enemy4_pos === 3) {
        s.enemypos = 3;
        s.meleebonus = s.enemy4_wpskill;
        s.dmgbonus = s.enemy4_strength;
      }
      text(' ');
      if (s.enemy4_pos === 2) {
        s.enemypos = 2;
      }
      text(' ');
    }
    text(' ');
    if (s.round === 11) {
      text(' ');
      s.equipped = s.enemy5_weapon;
      text(' ');
      s.chance = s.enemy5_wpskill;
      text(' ');
      s.strength = s.enemy5_strength;
      text('  ');
      if (s.mctraittac >= 1 && s.enemy5_var === undefined) {
        text(' ');
        s.chance -= 75;
        text(' ');
        s.enemy5_var = 0;
        text(' ');
      }
      text(' ');
      if (s.enemy5_pos === 3) {
        s.enemypos = 3;
        s.meleebonus = s.enemy5_wpskill;
        s.dmgbonus = s.enemy5_strength;
      }
      text(' ');
      if (s.enemy5_pos === 2) {
        s.enemypos = 2;
      }
      text(' ');
    }
    text(' ');
    if (s.round >= 7 && s.round <= 11) {
      text(' ');
      include('RandomHit');
      text(' ');
      if (s.enemypos === 3) {
        s.chance += 5;
        s.skillroll = random(1, 40);
      }
      text(' ');
      if (s.enemypos === 2) {
        s.skillroll = random(1, 100);
      }
      text(' ');
      if (s.skillroll <= 4) {
        s.chance += 100;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (t.undead === true) {
        text(' ');
        s.chance -= 25;
        text(' ');
      }
      text(' ');
      if (s.event1 === true) {
        text(' ');
        if (s.enemypos === 3) {
          s.chance -= s.masterdex;
          s.chance += 10;
        }
        text(' ');
        if (s.armorwear === 'padded') {
          s.chance += 2;
        }
        text(' ');
        if (s.armorwear === 'leather') {
          s.chance += 10;
        }
        text(' ');
        if (s.armorwear === 'hleather') {
          s.chance += 15;
        }
        text(' ');
        if (s.armorwear === 'combat') {
          s.chance += 30;
        }
        text(' ');
        if (s.armorwear === 'duraplate') {
          s.chance += 36;
        }
        text(' ');
        if (s.armorwear === 'weave') {
          s.chance += 3;
        }
        text(' ');
        if (s.armorwear === 'hulc') {
          s.chance += 25;
        }
        text(' ');
        if (s.armorwear === 'wega') {
          s.chance += 20;
        }
        text(' ');
        if (s.drunk >= 8) {
          s.chance += 20;
        }
        text(' ');
      }
      text(' ');
      if (s.event2 === true) {
        text(' ');
        if (s.enemypos === 3) {
          s.chance -= s.cs1_dex;
          s.chance += 10;
        }
        text(' ');
        if (s.cs1_armor === 'padded') {
          s.chance += 2;
        }
        text(' ');
        if (s.cs1_armor === 'leather') {
          s.chance += 10;
        }
        text(' ');
        if (s.cs1_armor === 'hleather') {
          s.chance += 15;
        }
        text(' ');
        if (s.cs1_armor === 'combat') {
          s.chance += 30;
        }
        text(' ');
        if (s.cs1_armor === 'duraplate') {
          s.chance += 36;
        }
        text(' ');
        if (s.cs1_armor === 'weave') {
          s.chance += 3;
        }
        text(' ');
        if (s.cs1_armor === 'hulc') {
          s.chance += 25;
        }
        text(' ');
        if (s.cs1_armor === 'wega') {
          s.chance += 20;
        }
        text(' ');
        if (s.cs1_armor === 'aet') {
          s.chance -= 60;
        }
        text(' ');
      }
      text(' ');
      if (s.event3 === true) {
        text(' ');
        if (s.enemypos === 3) {
          s.chance -= s.cs2_dex;
          s.chance += 10;
        }
        text(' ');
        if (s.cs2_armor === 'padded') {
          s.chance += 2;
        }
        text(' ');
        if (s.cs2_armor === 'leather') {
          s.chance += 10;
        }
        text(' ');
        if (s.cs2_armor === 'hleather') {
          s.chance += 15;
        }
        text(' ');
        if (s.cs2_armor === 'combat') {
          s.chance += 30;
        }
        text(' ');
        if (s.cs2_armor === 'duraplate') {
          s.chance += 36;
        }
        text(' ');
        if (s.cs2_armor === 'weave') {
          s.chance += 3;
        }
        text(' ');
        if (s.cs2_armor === 'hulc') {
          s.chance += 25;
        }
        text(' ');
        if (s.cs2_armor === 'wega') {
          s.chance += 20;
        }
        text(' ');
        if (s.cs2_armor === 'aet') {
          s.chance -= 60;
        }
        text(' ');
      }
      text(' ');
      if (s.event4 === true) {
        text(' ');
        if (s.enemypos === 3) {
          s.chance -= s.cs3_dex;
          s.chance += 10;
        }
        text(' ');
        if (s.cs3_armor === 'padded') {
          s.chance += 2;
        }
        text(' ');
        if (s.cs3_armor === 'leather') {
          s.chance += 10;
        }
        text(' ');
        if (s.cs3_armor === 'hleather') {
          s.chance += 15;
        }
        text(' ');
        if (s.cs3_armor === 'combat') {
          s.chance += 30;
        }
        text(' ');
        if (s.cs3_armor === 'duraplate') {
          s.chance += 36;
        }
        text(' ');
        if (s.cs3_armor === 'weave') {
          s.chance += 3;
        }
        text(' ');
        if (s.cs3_armor === 'hulc') {
          s.chance += 25;
        }
        text(' ');
        if (s.cs3_armor === 'wega') {
          s.chance += 20;
        }
        text(' ');
        if (s.cs3_armor === 'aet') {
          s.chance -= 60;
        }
        text(' ');
      }
      text(' ');
      if (s.event5 === true) {
        text(' ');
        if (s.enemypos === 3) {
          s.chance -= s.cs4_dex;
          s.chance += 10;
        }
        text(' ');
        if (s.cs4_armor === 'padded') {
          s.chance += 2;
        }
        text(' ');
        if (s.cs4_armor === 'leather') {
          s.chance += 10;
        }
        text(' ');
        if (s.cs4_armor === 'hleather') {
          s.chance += 15;
        }
        text(' ');
        if (s.cs4_armor === 'combat') {
          s.chance += 30;
        }
        text(' ');
        if (s.cs4_armor === 'duraplate') {
          s.chance += 36;
        }
        text(' ');
        if (s.cs4_armor === 'weave') {
          s.chance += 3;
        }
        text(' ');
        if (s.cs4_armor === 'hulc') {
          s.chance += 25;
        }
        text(' ');
        if (s.cs4_armor === 'wega') {
          s.chance += 20;
        }
        text(' ');
        if (s.cs4_armor === 'aet') {
          s.chance -= 60;
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
    s.damage = random(1, 20);
    text(' ');
    if (
      s.equipped !== 'crossbow' &&
      s.equipped !== 'pistol' &&
      s.equipped !== 'revolver' &&
      s.equipped !== 'shotgun' &&
      s.equipped !== 'rifle' &&
      s.equipped !== 'automaticrifle' &&
      s.equipped !== 'coil' &&
      s.equipped !== 'plasma' &&
      s.equipped !== 'prifle' &&
      s.equipped !== 'rifle50' &&
      s.equipped !== 'gl' &&
      s.equipped !== 'cybercannon' &&
      s.equipped !== 'machine40' &&
      s.equipped !== 'tank100' &&
      s.equipped !== 'minigun' &&
      s.equipped !== 'psi' &&
      s.equipped !== 'neme' &&
      s.equipped !== 'r55'
    ) {
      t.inmelee = true;
    }
    text(' ');
    if (s.curpos === 3 && s.round <= 5 && t.inmelee === true) {
      text(' ');
      if (s.dmgbonus <= 39) {
        s.damage -= 1;
      }
      text(' ');
      if (s.dmgbonus >= 50) {
        text(' ');
        s.dmgbonus *= 0.07;
        text(' ');
        s.dmgbonus = Math.round(s.dmgbonus);
        text(' ');
        s.damage += s.dmgbonus;
        text(' ');
      }
      text(' ');
      if (s.meleebonus >= 50) {
        text(' ');
        s.meleebonus *= 0.04;
        text(' ');
        s.meleebonus = Math.round(s.meleebonus);
        text(' ');
        s.damage += s.meleebonus;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.enemypos === 3 && s.round >= 7 && t.inmelee === true) {
      text(' ');
      if (s.dmgbonus <= 39) {
        s.damage -= 1;
      }
      text(' ');
      if (s.dmgbonus >= 50) {
        text(' ');
        s.dmgbonus *= 0.08;
        text(' ');
        s.dmgbonus = Math.round(s.dmgbonus);
        text(' ');
        s.damage += s.dmgbonus;
        text(' ');
      }
      text(' ');
      if (s.meleebonus >= 50) {
        text(' ');
        s.meleebonus *= 0.04;
        text(' ');
        s.meleebonus = Math.round(s.meleebonus);
        text(' ');
        s.damage += s.meleebonus;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.round >= 2 && s.round <= 6 && s.mctraittac >= 1) {
      text(' ');
      s.damage += 3;
      text(' ');
      s.chance += 15;
      text(' ');
    }
    text('  ');
    if (t.traitcrack >= 90 && s.skillroll <= 25 && t.inmelee !== true) {
      text(' ');
      s.chance += 100;
      text(' ');
      t.critty = true;
      text(' ');
    }
    text('  ');
    if (s.round === 1 && s.mctraitmwar >= 1) {
      text(' ');
      s.damage += 20;
      text(' ');
    }
    text('  ');
    if (s.round === 1 && s.mctraitviking >= 100 && t.inmelee === true) {
      text(' ');
      s.damage += 3;
      text(' ');
    }
    text('  ');
    if (s.round === 1 && s.mctraitsniper >= 100 && t.inmelee !== true) {
      text(' ');
      s.damage += random(1, 20);
      text(' ');
    }
    text(' ');
    if (s.round === 1) {
      text(' ');
      if (s.mctraitwolf >= 100 && s.followers <= 0) {
        s.damage += 5;
      }
      text(' ');
    }
    text('   ');
    if (s.round >= 2 && s.round <= 6) {
      text(' ');
      for (t.exnpc of values(s.npc)) {
        text('  ');
        if (t.exnpc.traitloyal >= 51 && t.exnpc.girlid === t.combatid && s.masterhealth <= 49) {
          s.damage += 15;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.rangedbonus >= 50 && s.round <= 7 && t.inmelee !== true) {
      text(' ');
      s.rangedbonus *= 0.04;
      text(' ');
      s.rangedbonus = Math.round(s.rangedbonus);
      text(' ');
      s.damage += s.rangedbonus;
      text(' ');
    }
    text(' ');
    if (s.round === 1) {
      text(' ');
      if (s.drunk >= 4 && s.drunk <= 7) {
        s.damage += random(5, 12);
      }
      text(' ');
      if (s.mctraitserene >= 1) {
        s.damage -= 5;
      }
      text(' ');
      if (t.inmelee === true && s.stampoints >= 5 && s.diff >= 3) {
        s.stampoints -= 1;
      }
      text(' ');
      if (t.inmelee === true && s.stampoints >= 6 && s.equipped === 'azuk') {
        s.stampoints -= 5;
      }
      text(' ');
      if (s.mctraitgun >= 75) {
        text(' ');
        if (s.activeweapon === 'pistol' || s.activeweapon === 'revolver' || s.activeweapon === 'r55') {
          text(' ');
          s.damage += 12;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.mcrel.faith === 4) {
        text(' ');
        if (s.mcrel.devotion >= 25) {
          s.damage += 5;
        }
        text(' ');
        if (s.mcrel.devotion >= 50) {
          s.damage += 3;
        }
        text(' ');
        if (s.mcrel.devotion >= 100) {
          s.damage += 3;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 2) {
      text(' ');
      if (s.cs1_rel === 4 && s.cs1_devotion >= 60) {
        text(' ');
        s.damage += 3;
        text(' ');
      }
      text(' ');
      if (setup.raanaModuleEnabledV16146('npc_combat')) {
        text('  ');
        if (s.cs1_rel === 4 && s.cs1_devotion >= 100) {
          text(' ');
          s.damage += 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.inmelee === true && s.cs1_tempstamina >= 5 && s.diff >= 3) {
        s.cs1_tempstamina -= 1;
      }
      text(' ');
      if (t.inmelee === true && s.cs1_tempstamina >= 6 && s.equipped === 'azuk') {
        s.cs1_tempstamina -= 5;
      }
      text(' ');
    }
    text(' ');
    if (s.round === 3) {
      text(' ');
      if (s.cs2_rel === 4 && s.cs2_devotion >= 60) {
        text(' ');
        s.damage += 3;
        text(' ');
      }
      text(' ');
      if (setup.raanaModuleEnabledV16146('npc_combat')) {
        text('  ');
        if (s.cs2_rel === 4 && s.cs2_devotion >= 100) {
          text(' ');
          s.damage += 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.inmelee === true && s.cs2_tempstamina >= 5 && s.diff >= 3) {
        s.cs2_tempstamina -= 1;
      }
      text(' ');
      if (t.inmelee === true && s.cs2_tempstamina >= 6 && s.equipped === 'azuk') {
        s.cs2_tempstamina -= 5;
      }
      text(' ');
    }
    text(' ');
    if (s.round === 4) {
      text(' ');
      if (s.cs3_rel === 4 && s.cs3_devotion >= 60) {
        text(' ');
        s.damage += 3;
        text(' ');
      }
      text(' ');
      if (setup.raanaModuleEnabledV16146('npc_combat')) {
        text('  ');
        if (s.cs3_rel === 4 && s.cs3_devotion >= 100) {
          text(' ');
          s.damage += 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.inmelee === true && s.cs3_tempstamina >= 5 && s.diff >= 3) {
        s.cs3_tempstamina -= 1;
      }
      text(' ');
      if (t.inmelee === true && s.cs3_tempstamina >= 6 && s.equipped === 'azuk') {
        s.cs3_tempstamina -= 5;
      }
      text(' ');
    }
    text(' ');
    if (s.round === 5) {
      text(' ');
      if (s.cs4_rel === 4 && s.cs4_devotion >= 60) {
        text(' ');
        s.damage += 3;
        text(' ');
      }
      text(' ');
      if (setup.raanaModuleEnabledV16146('npc_combat')) {
        text('  ');
        if (s.cs4_rel === 4 && s.cs4_devotion >= 100) {
          text(' ');
          s.damage += 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.inmelee === true && s.cs4_tempstamina >= 5 && s.diff >= 3) {
        s.cs4_tempstamina -= 1;
      }
      text(' ');
      if (t.inmelee === true && s.cs4_tempstamina >= 6 && s.equipped === 'azuk') {
        s.cs4_tempstamina -= 5;
      }
      text(' ');
    }
    text('  ');
    if (s.quest_space >= 5) {
      text(' ');
      if (s.npc.av46.dayblock === 999 && s.npc.av25.dayblock === 999) {
        text(' ');
        if (t.combatid === 46 || t.combatid === 25) {
          s.damage += 10;
          t.spartan = true;
        }
        text(' ');
        if (t.combatid === 46) {
          text(' ');
          if (s.cs1_girlid === 25 && s.cs1_health <= 0) {
            text(' ');
            s.damage += 5;
            text(' ');
          }
          text(' ');
          if (s.cs2_girlid === 25 && s.cs2_health <= 0) {
            text(' ');
            s.damage += 5;
            text(' ');
          }
          text(' ');
          if (s.cs3_girlid === 25 && s.cs3_health <= 0) {
            text(' ');
            s.damage += 5;
            text(' ');
          }
          text(' ');
          if (s.cs4_girlid === 25 && s.cs4_health <= 0) {
            text(' ');
            s.damage += 5;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.combatid === 25) {
          text(' ');
          if (s.cs1_girlid === 46 && s.cs1_health <= 0) {
            text(' ');
            s.damage += 5;
            text(' ');
          }
          text(' ');
          if (s.cs2_girlid === 46 && s.cs2_health <= 0) {
            text(' ');
            s.damage += 5;
            text(' ');
          }
          text(' ');
          if (s.cs3_girlid === 46 && s.cs3_health <= 0) {
            text(' ');
            s.damage += 5;
            text(' ');
          }
          text(' ');
          if (s.cs4_girlid === 46 && s.cs4_health <= 0) {
            text(' ');
            s.damage += 5;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.equipped === 'crossbow') {
      text(' ');
      s.damage += 11;
      text(' ');
      if (s.position === 'close') {
        s.damage += 4;
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'pistol') {
      text(' ');
      s.damage += 15;
      text(' ');
      if (t.traitweapon === 1) {
        s.damage += random(1, 20);
      }
      text(' ');
      t.ap = true;
      text(' ');
      if (s.position === 'close') {
        s.damage += 3;
        s.chance += 5;
      }
      text(' ');
    }
    text('  ');
    if (s.equipped === 'coil') {
      text(' ');
      s.damage += 45;
      text(' ');
      t.ap = true;
      text(' ');
      if (t.traitweapon === 3) {
        s.damage += random(1, 20);
      }
      text(' ');
      t.biggun = 1;
      text(' ');
      if (s.round === 2 && s.cslot1 === 10 && s.ayshot === undefined) {
        s.damage += 50;
        s.ayshot = 1;
      }
      text(' ');
      if (s.round === 3 && s.cslot2 === 10 && s.ayshot === undefined) {
        s.damage += 50;
        s.ayshot = 1;
      }
      text(' ');
      if (s.round === 4 && s.cslot3 === 10 && s.ayshot === undefined) {
        s.damage += 50;
        s.ayshot = 1;
      }
      text(' ');
      if (s.round === 5 && s.cslot4 === 10 && s.ayshot === undefined) {
        s.damage += 50;
        s.ayshot = 1;
      }
      text(' ');
    }
    text('  ');
    if (s.equipped === 'neme') {
      text(' ');
      s.damage += 63;
      text(' ');
      t.ap = false;
      text(' ');
      t.biggun = 3;
      text(' ');
      if (
        s.npc.av39.willpower >= 1 &&
        s.npc.av39.likesadist <= 89 &&
        (s.npc.av39.status === 5 || s.npc.av39.status === 10)
      ) {
        text(' ');
        if (s.round === 2 && s.cs1_girlid === 39 && s.cleashot === undefined) {
          s.damage += 30;
          s.cleashot = 1;
        }
        text(' ');
        if (s.round === 3 && s.cs2_girlid === 39 && s.cleashot === undefined) {
          s.damage += 30;
          s.cleashot = 1;
        }
        text(' ');
        if (s.round === 4 && s.cs3_girlid === 39 && s.cleashot === undefined) {
          s.damage += 30;
          s.cleashot = 1;
        }
        text(' ');
        if (s.round === 5 && s.cs4_girlid === 39 && s.cleashot === undefined) {
          s.damage += 30;
          s.cleashot = 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'plasma') {
      text(' ');
      s.damage += 60;
      text(' ');
      if (t.traitweapon === 3) {
        s.damage += random(1, 20);
      }
      text(' ');
      t.ap = false;
      text(' ');
      t.biggun = 2;
      text(' ');
    }
    text(' ');
    if (s.equipped === 'rifle50') {
      text(' ');
      s.damage += 45;
      text(' ');
      if (t.traitweapon === 2) {
        s.damage += random(1, 20);
        t.rifleman = true;
      }
      text(' ');
      if (s.position === 'close') {
        s.damage -= 15;
        s.chance += 5;
      }
      text(' ');
      t.ap = true;
      text(' ');
      t.biggun = 1;
      text(' ');
    }
    text(' ');
    if (s.equipped === 'prifle') {
      text(' ');
      s.damage += 25;
      text(' ');
      if (t.traitweapon === 2) {
        s.damage += random(1, 20);
        t.rifleman = true;
      }
      text(' ');
      if (s.position === 'close') {
        s.damage -= 10;
        s.chance += 5;
      }
      text(' ');
      t.ap = false;
      text(' ');
    }
    text(' ');
    if (s.equipped === 'revolver') {
      text(' ');
      s.damage += 22;
      text(' ');
      t.ap = true;
      text(' ');
      if (t.traitweapon === 1) {
        s.damage += random(1, 20);
      }
      text(' ');
      if (s.position === 'close') {
        s.damage += 10;
        s.chance += 5;
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'r55') {
      text(' ');
      s.damage += 45;
      text(' ');
      t.ap = true;
      text(' ');
      if (t.traitweapon === 1) {
        s.damage += random(1, 20);
      }
      text(' ');
      if (s.position === 'close') {
        s.chance += 15;
      }
      text(' ');
      if (s.position === 'far') {
        s.damage -= 10;
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'rifle') {
      text(' ');
      s.damage += 20;
      text(' ');
      t.ap = true;
      text(' ');
      if (t.traitweapon === 2) {
        s.damage += random(1, 20);
        t.rifleman = true;
      }
      text(' ');
      if (s.position === 'far') {
        s.damage += 10;
        s.chance += 20;
      }
      text(' ');
      if (s.position === 'close') {
        s.chance -= 5;
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'automaticrifle') {
      text(' ');
      s.damage += 38;
      text(' ');
      t.ap = true;
      text(' ');
      t.biggun = 1;
      text(' ');
      if (t.traitweapon === 4) {
        s.damage += random(1, 20);
      }
      text(' ');
      if (s.position === 'close') {
        s.chance += 5;
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'shotgun') {
      text(' ');
      t.ap = false;
      text(' ');
      t.biggun = 1;
      text(' ');
      if (t.traitweapon === 2) {
        s.damage += random(1, 20);
        t.rifleman = true;
      }
      text(' ');
      s.damage += 12;
      text(' ');
      if (s.position === 'close') {
        s.damage += 14;
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'cybercannon') {
      text(' ');
      t.ap = true;
      text(' ');
      s.damage += 96;
      text(' ');
      if (t.traitweapon === 3) {
        s.damage += random(1, 20);
      }
      text(' ');
      t.biggun = 2;
      text(' ');
    }
    text('  ');
    if (s.equipped === 'nspit') {
      text(' ');
      s.damage += 90;
      text(' ');
    }
    text(' ');
    if (s.equipped === 'psi') {
      text(' ');
      t.noarmor = true;
      text(' ');
      s.damage = 125;
      text('   ');
      if (s.mctraitiron >= 1 && s.event1 === true) {
        text(' ');
        s.damage = 75;
        text('  ');
      }
      text(' ');
      if (s.cs1_traitiron >= 1 && s.event2 === true) {
        text(' ');
        s.damage = 75;
        text(' ');
      }
      text(' ');
      if (s.cs2_traitiron >= 1 && s.event3 === true) {
        text(' ');
        s.damage = 75;
        text(' ');
      }
      text(' ');
      if (s.cs3_traitiron >= 1 && s.event4 === true) {
        text(' ');
        s.damage = 75;
        text(' ');
      }
      text(' ');
      if (s.cs4_traitiron >= 1 && s.event5 === true) {
        text(' ');
        s.damage = 75;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'minigun') {
      text(' ');
      t.ap = true;
      text(' ');
      s.damage += 85;
      text(' ');
      t.biggun = 2;
      text(' ');
      s.chance += 20;
      text(' ');
      if (t.traitweapon === 4) {
        s.damage += random(1, 20);
      }
      text(' ');
      t.spray = 1;
      text(' ');
      if (t.curstr < 100 && s.round <= 6) {
        s.chance -= 50;
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'gl') {
      text(' ');
      t.ap = true;
      text(' ');
      s.damage += 40;
      text(' ');
      s.chance += 15;
      text(' ');
      t.spray = 2;
      text(' ');
    }
    text(' ');
    if (s.equipped === 'machine40') {
      text(' ');
      t.ap = true;
      text(' ');
      t.biggun = 2;
      text(' ');
      s.damage += either(110, 70, 130, 90, 70, 140, 90);
      text(' ');
    }
    text(' ');
    if (s.equipped === 'tank100') {
      text(' ');
      t.ap = true;
      text(' ');
      t.biggun = 3;
      text(' ');
      s.damage += either(210, 170, 230, 90, 70, 50, 200, 80, 80);
      text(' ');
    }
    text('   ');
    if (t.ironorder >= 100 && (s.combat === 190 || t.prowlerhere === true || t.zealothere === true)) {
      text(' ');
      s.damage += 25;
      text(' ');
    }
    text(' ');
    if (s.equipped === 'mal') {
      text(' ');
      s.damage += 30;
      text(' ');
      if (s.round === 1 && s.mcrel.devotion >= 100 && s.mcrel.faith === 5) {
        text(' ');
        s.damage += 20;
        text(' ');
      }
      text(' ');
      if (t.traitweapon === 8) {
        s.damage += random(1, 20);
      }
      text(' ');
      if (s.round >= 2 && t.traitrel === 5) {
        text(' ');
        s.damage += 20;
        text(' ');
      }
      text(' ');
      t.speed = 1;
      text(' ');
      if (t.curstr < 100) {
        s.chance -= 50;
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'fists') {
      s.damage += 2;
      if (s.skillroll <= 5) {
        s.damage += 3;
      }
      t.speed = 3;
    }
    text(' ');
    if (s.equipped === 'natural') {
      s.damage += 4;
      if (s.skillroll <= 5) {
        s.damage += 3;
      }
      t.speed = 3;
    }
    text(' ');
    if (s.equipped === 'whipstick') {
      s.damage += 5;
      t.speed = 3;
    }
    text(' ');
    if (s.equipped === 'knife') {
      text(' ');
      s.damage += 7;
      text(' ');
      t.speed = 3;
      text(' ');
      if (t.traitweapon === 6) {
        s.damage += random(1, 20);
        t.swordsman = true;
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'ss') {
      text(' ');
      s.damage += 13;
      text(' ');
      t.speed = 3;
      text(' ');
    }
    text(' ');
    if (s.equipped === 'staff') {
      text(' ');
      s.damage += 9;
      text(' ');
      t.speed = 2;
      text(' ');
    }
    text(' ');
    if (s.equipped === 'waki') {
      text(' ');
      s.damage += 12;
      text(' ');
      t.speed = 3;
      text(' ');
      if (t.traitweapon === 6) {
        s.damage += random(1, 20);
        t.swordsman = true;
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'sword') {
      text(' ');
      s.damage += 13;
      text(' ');
      t.speed = 2;
      text(' ');
      if (t.traitweapon === 6) {
        s.damage += random(1, 20);
        t.swordsman = true;
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'powerkatana') {
      text(' ');
      s.damage += 28;
      text(' ');
      t.ap = true;
      text(' ');
      t.speed = 2;
      text(' ');
      if (t.traitweapon === 6) {
        s.damage += random(1, 20);
        t.swordsman = true;
      }
      text(' ');
    }
    text('  ');
    if (s.equipped === 'dualpowerkatana') {
      text(' ');
      s.damage += 55;
      text(' ');
      t.ap = true;
      text(' ');
      t.speed = 2;
      text(' ');
      if (t.raanaDualDexBonus === true) {
        s.damage += 5;
      }
      text(' ');
      if (t.traitweapon === 6) {
        s.damage += random(1, 20);
        t.swordsman = true;
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'sledge') {
      text(' ');
      s.damage += 15;
      text(' ');
      s.chance -= 6;
      text(' ');
      t.speed = 1;
      text(' ');
    }
    text(' ');
    if (s.equipped === 'gsword') {
      text(' ');
      s.damage += 38;
      text(' ');
      if (s.strength <= 39) {
        s.damage -= 10;
      }
      text(' ');
      if (s.strength <= 74) {
        s.damage -= 14;
      }
      text(' ');
      t.speed = 1;
      t.ap = true;
      text(' ');
      if (s.strength >= 120) {
        t.biggun = 1;
      }
      text(' ');
      if (t.traitweapon === 8) {
        s.damage += random(1, 20);
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'gaxe') {
      text(' ');
      s.damage += 40;
      text(' ');
      if (s.strength <= 39) {
        s.damage -= 20;
      }
      text(' ');
      if (s.strength <= 74) {
        s.damage -= 5;
      }
      text(' ');
      if (s.strength <= 99) {
        s.damage -= 10;
      }
      text(' ');
      t.speed = 1;
      t.ap = false;
      text(' ');
      if (s.strength >= 120) {
        t.biggun = 1;
      }
      text(' ');
      if (t.traitweapon === 8) {
        s.damage += random(1, 20);
      }
      text(' ');
    }
    text(' ');
    if (s.equipped === 'spear') {
      s.damage += 11;
      t.ap = true;
      t.speed = 2;
    }
    text(' ');
    if (s.equipped === 'hal') {
      s.damage += 22;
      t.ap = true;
      t.speed = 2;
    }
    text(' ');
    if (s.equipped === 'iceblade') {
      s.damage += 30;
      t.ap = true;
      t.speed = 3;
    }
    text(' ');
    if (s.equipped === 'azuk') {
      text(' ');
      s.damage += 50;
      text(' ');
      if (s.strength <= 59) {
        s.damage -= 20;
      }
      text(' ');
      if (s.strength <= 99) {
        s.damage -= 15;
      }
      text(' ');
      if (s.strength <= 189) {
        s.damage -= 25;
      }
      text(' ');
      t.speed = 1;
      t.ap = true;
      text(' ');
      if (s.strength >= 190) {
        t.biggun = 1;
      }
      text(' ');
      if (t.traitweapon === 8) {
        s.damage += random(1, 20);
      }
      text(' ');
    }
    text('  ');
    if (s.equipped === 'rifle' || s.equipped === 'neme') {
      t.rec = 1;
    }
    text(' ');
    if (s.equipped === 'automaticrifle') {
      t.rec = 2;
    }
    text(' ');
    if (s.equipped === 'shotgun') {
      t.rec = 1;
    }
    text(' ');
    if (s.equipped === 'revolver') {
      t.rec = 1;
    }
    text(' ');
    if (s.equipped === 'coil') {
      t.rec = 2;
    }
    text(' ');
    if (s.equipped === 'rifle50') {
      t.rec = 2;
    }
    text('  ');
    if (s.equipped !== 'psi') {
      text(' ');
      if (s.chance >= 60) {
        s.damage += 2;
      }
      text(' ');
      if (s.chance >= 80) {
        s.damage += 2;
      }
      text(' ');
      if (s.chance >= 90) {
        s.damage += 2;
      }
      text(' ');
    }
    text('  ');
    if (s.round >= 2 && s.round <= 5 && t.inmelee === true) {
      s.damage += setup.raanaLaraMeleeBonusV1699(s.round - 1);
    }
    text(' ');
    if (s.round === 2 && s.cs1_brawler >= 51 && t.inmelee === true) {
      s.damage += 5;
    }
    text(' ');
    if (s.round === 3 && s.cs2_brawler >= 51 && t.inmelee === true) {
      s.damage += 5;
    }
    text(' ');
    if (s.round === 4 && s.cs3_brawler >= 51 && t.inmelee === true) {
      s.damage += 5;
    }
    text(' ');
    if (s.round === 5 && s.cs4_brawler >= 51 && t.inmelee === true) {
      s.damage += 5;
    }
    text(' ');
    if (s.round === 2 && s.cs1_pure <= 24) {
      s.damage += 5;
    }
    text(' ');
    if (s.round === 3 && s.cs2_pure <= 24) {
      s.damage += 5;
    }
    text(' ');
    if (s.round === 4 && s.cs3_pure <= 24) {
      s.damage += 5;
    }
    text(' ');
    if (s.round === 5 && s.cs4_pure <= 24) {
      s.damage += 5;
    }
    text(' ');
    if (s.round === 2 && s.cs1_warrior >= 50) {
      s.damage += 3;
    }
    text(' ');
    if (s.round === 3 && s.cs2_warrior >= 50) {
      s.damage += 3;
    }
    text(' ');
    if (s.round === 4 && s.cs3_warrior >= 50) {
      s.damage += 3;
    }
    text(' ');
    if (s.round === 5 && s.cs4_warrior >= 50) {
      s.damage += 3;
    }
    text('  ');
    if (s.combat === 199 && s.neen === 2 && s.round === 8) {
      text(' ');
      s.damage += random(15, 40);
      text(' ');
    }
    text(' ');
    if (s.equipped === 'shotgun') {
      text(' ');
      s.chance += 25;
      text(' ');
    }
    text('  ');
    if (s.round <= 6) {
      text(' ');
      if (t.meleepen === true && t.inmelee === true) {
        text(' ');
        s.damage *= 0.5;
        text(' ');
        s.damage = Math.round(s.damage);
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round >= 7 && t.meleedragonfist === true) {
      text(' ');
      s.damage += random(1, 20);
      text(' ');
    }
    text('  ');
    if (s.combat === 197) {
      text(' ');
      if (s.weatherroll <= 1) {
        s.chance -= 20;
      }
      text(' ');
      if (s.weatherroll <= 3) {
        s.chance -= 20;
      }
      text(' ');
    }
    text('  ');
    if (s.round <= 6 && s.enemy6_state >= 1 && s.calc !== 6) {
      text(' ');
      if (t.inmelee === true) {
        text(' ');
        s.chance = -200;
        text(' ');
      } else {
        text(' ');
        if (t.rifleman !== true) {
          text(' ');
          s.chance -= 70;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round <= 6 && s.enemy6_state >= 1 && s.calc === 6) {
      text(' ');
      if (s.mctraitfort >= 20 && s.mctraitfort <= 39 && s.round === 1) {
        s.damage *= 1.15;
      }
      text(' ');
      if (s.mctraitfort >= 40 && s.round === 1) {
        s.damage *= 1.3;
      }
      text(' ');
      if (s.mctraitfort >= 60 && s.round >= 2) {
        s.damage *= 1.15;
      }
      text('  ');
      if (
        t.inmelee === true &&
        s.equipped !== 'gaxe' &&
        s.equipped !== 'azuk' &&
        s.equipped !== 'sledge' &&
        s.equipped !== 'mal'
      ) {
        text(' ');
        s.damage *= 0.2;
        text(' ');
      }
      text('  ');
      if (t.inmelee !== true && (s.equipped === 'cybercannon' || s.equipped === 'machine40' || s.equipped === 'gl')) {
        text(' ');
        s.damage *= 2.5;
        text(' ');
      }
      text(' ');
      s.damage = Math.round(s.damage);
      text(' ');
    }
    text('  ');
    if (s.round === 7 && s.combat === 205) {
      text(' ');
      s.damage += 15;
      text(' ');
    }
    text(' ');
    if (s.round >= 7) {
      text(' ');
      if (s.equipped === 'fists') {
        s.chance += 3;
        t.enemymel = true;
      }
      text(' ');
      if (s.equipped === 'whipstick') {
        s.chance += 3;
        t.enemymel = true;
      }
      text(' ');
      if (s.equipped === 'knife') {
        s.chance += 5;
        t.enemymel = true;
      }
      text(' ');
      if (s.equipped === 'powerkatana') {
        s.chance += 3;
        t.enemymel = true;
      }
      text('  ');
      if (s.equipped === 'dualpowerkatana') {
        s.chance += 3;
        t.enemymel = true;
      }
      text(' ');
      if (s.equipped === 'sledge') {
        s.chance -= 5;
        t.enemymel = true;
      }
      text(' ');
      if (s.equipped === 'gsword') {
        s.chance -= 5;
        t.enemymel = true;
      }
      text(' ');
      if (s.equipped === 'gaxe') {
        s.chance -= 5;
        t.enemymel = true;
      }
      text(' ');
      if (s.equipped === 'azuk') {
        s.chance -= 5;
        t.enemymel = true;
      }
      text(' ');
      if (s.equipped === 'sword' || s.equipped === 'staff') {
        t.enemymel = true;
      }
      text(' ');
      if (s.equipped === 'waki') {
        t.enemymel = true;
        s.chance += 5;
      }
      text(' ');
      if (s.equipped === 'spear') {
        t.enemymel = true;
      }
      text(' ');
      if (s.equipped === 'mal') {
        t.enemymel = true;
      }
      text('  ');
      if (s.enemy1_type >= 62 && s.enemy1_type <= 78 && s.round === 7) {
        text(' ');
        if (s.enemy1_health <= 99) {
          s.damage += 5;
        }
        text(' ');
        if (s.enemy1_health <= 49) {
          s.damage += 20;
        }
        text(' ');
        if (s.enemy1_health <= 9) {
          s.damage += 25;
        }
        text(' ');
      }
      text(' ');
      if (s.enemy2_type >= 62 && s.enemy2_type <= 78 && s.round === 8) {
        text(' ');
        if (s.enemy2_health <= 99) {
          s.damage += 5;
        }
        text(' ');
        if (s.enemy2_health <= 49) {
          s.damage += 20;
        }
        text(' ');
        if (s.enemy2_health <= 9) {
          s.damage += 25;
        }
        text(' ');
      }
      text(' ');
      if (s.enemy3_type >= 62 && s.enemy3_type <= 78 && s.round === 9) {
        text(' ');
        if (s.enemy3_health <= 99) {
          s.damage += 5;
        }
        text(' ');
        if (s.enemy3_health <= 49) {
          s.damage += 20;
        }
        text(' ');
        if (s.enemy3_health <= 9) {
          s.damage += 25;
        }
        text(' ');
      }
      text(' ');
      if (s.enemy4_type >= 62 && s.enemy4_type <= 78 && s.round === 10) {
        text(' ');
        if (s.enemy4_health <= 99) {
          s.damage += 5;
        }
        text(' ');
        if (s.enemy4_health <= 49) {
          s.damage += 20;
        }
        text(' ');
        if (s.enemy4_health <= 9) {
          s.damage += 25;
        }
        text(' ');
      }
      text(' ');
      if (s.enemy5_type >= 62 && s.enemy5_type <= 78 && s.round === 11) {
        text(' ');
        if (s.enemy5_health <= 99) {
          s.damage += 5;
        }
        text(' ');
        if (s.enemy5_health <= 49) {
          s.damage += 20;
        }
        text(' ');
        if (s.enemy5_health <= 9) {
          s.damage += 25;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 1) {
      text(' ');
      if (t.rec === 1) {
        text(' ');
        if (s.ranged <= 39) {
          s.chance -= 3;
        }
        text(' ');
      }
      text(' ');
      if (t.rec === 2) {
        text(' ');
        if (s.ranged <= 69) {
          s.chance -= 6;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 2) {
      text(' ');
      if (t.rec === 1) {
        text(' ');
        if (s.cs1_ranged <= 39) {
          s.chance -= 3;
        }
        text(' ');
      }
      text(' ');
      if (t.rec === 2) {
        text(' ');
        if (s.cs1_ranged <= 69) {
          s.chance -= 6;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 3) {
      text(' ');
      if (t.rec === 1) {
        text(' ');
        if (s.cs2_ranged <= 39) {
          s.chance -= 3;
        }
        text(' ');
      }
      text(' ');
      if (t.rec === 2) {
        text(' ');
        if (s.cs2_ranged <= 69) {
          s.chance -= 6;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 4) {
      text(' ');
      if (t.rec === 1) {
        text(' ');
        if (s.cs3_ranged <= 39) {
          s.chance -= 3;
        }
        text(' ');
      }
      text(' ');
      if (t.rec === 2) {
        text(' ');
        if (s.cs3_ranged <= 69) {
          s.chance -= 6;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 5) {
      text(' ');
      if (t.rec === 1) {
        text(' ');
        if (s.cs4_ranged <= 39) {
          s.chance -= 3;
        }
        text(' ');
      }
      text(' ');
      if (t.rec === 2) {
        text(' ');
        if (s.cs4_ranged <= 69) {
          s.chance -= 6;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 7) {
      text(' ');
      if (t.rec === 1) {
        text(' ');
        if (s.enemy1_wpskill <= 39) {
          s.chance -= 3;
        }
        text(' ');
      }
      text(' ');
      if (t.rec === 2) {
        text(' ');
        if (s.enemy1_wpskill <= 69) {
          s.chance -= 6;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 8) {
      text(' ');
      if (t.rec === 1) {
        text(' ');
        if (s.enemy2_wpskill <= 39) {
          s.chance -= 3;
        }
        text(' ');
      }
      text(' ');
      if (t.rec === 2) {
        text(' ');
        if (s.enemy2_wpskill <= 69) {
          s.chance -= 6;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 9) {
      text(' ');
      if (t.rec === 1) {
        text(' ');
        if (s.enemy3_wpskill <= 39) {
          s.chance -= 3;
        }
        text(' ');
      }
      text(' ');
      if (t.rec === 2) {
        text(' ');
        if (s.enemy3_wpskill <= 69) {
          s.chance -= 6;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 10) {
      text(' ');
      if (t.rec === 1) {
        text(' ');
        if (s.enemy4_wpskill <= 39) {
          s.chance -= 3;
        }
        text(' ');
      }
      text(' ');
      if (t.rec === 2) {
        text(' ');
        if (s.enemy4_wpskill <= 69) {
          s.chance -= 6;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.round === 11) {
      text(' ');
      if (t.rec === 1) {
        text(' ');
        if (s.enemy5_wpskill <= 39) {
          s.chance -= 3;
        }
        text(' ');
      }
      text(' ');
      if (t.rec === 2) {
        text(' ');
        if (s.enemy5_wpskill <= 69) {
          s.chance -= 6;
        }
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (s.alphadamage >= 2) {
      s.damage *= s.alphadamage;
    }
    text('  ');
    if (t.enemymel === true) {
      text(' ');
      if (s.event1 === true && s.activeweapon === 'spear' && s.equipped !== 'spear') {
        s.chance -= 15;
        if (s.equipped === 'gsword' || s.equipped === 'gaxe' || s.equipped === 'azuk') {
          s.chance += 5;
        }
      }
      text(' ');
      if (s.event2 === true && s.cs1_mweapon === 'spear' && s.equipped !== 'spear') {
        s.chance -= 15;
        if (s.equipped === 'gsword' || s.equipped === 'gaxe' || s.equipped === 'azuk') {
          s.chance += 5;
        }
      }
      text(' ');
      if (s.event3 === true && s.cs2_mweapon === 'spear' && s.equipped !== 'spear') {
        s.chance -= 15;
        if (s.equipped === 'gsword' || s.equipped === 'gaxe' || s.equipped === 'azuk') {
          s.chance += 5;
        }
      }
      text(' ');
      if (s.event4 === true && s.cs3_mweapon === 'spear' && s.equipped !== 'spear') {
        s.chance -= 15;
        if (s.equipped === 'gsword' || s.equipped === 'gaxe' || s.equipped === 'azuk') {
          s.chance += 5;
        }
      }
      text(' ');
      if (s.event5 === true && s.cs4_mweapon === 'spear' && s.equipped !== 'spear') {
        s.chance -= 15;
        if (s.equipped === 'gsword' || s.equipped === 'gaxe' || s.equipped === 'azuk') {
          s.chance += 5;
        }
      }
      text(' ');
    }
    text('  ');
    if (t.enemymel !== true) {
      text(' ');
      if (s.event2 === true && s.cs1_body <= 2) {
        s.chance -= 10;
      }
      text(' ');
      if (s.event3 === true && s.cs2_body <= 2) {
        s.chance -= 10;
      }
      text(' ');
      if (s.event4 === true && s.cs3_body <= 2) {
        s.chance -= 10;
      }
      text(' ');
      if (s.event5 === true && s.cs4_body <= 2) {
        s.chance -= 10;
      }
      text(' ');
    }
    text('   ');
    if (s.combat !== 200 && (s.daycount >= 210 || s.daycount <= 49)) {
      text(' ');
      if (t.inmelee !== true && t.traitnvis === undefined && t.eyeimp !== 2) {
        s.chance -= 15;
      }
      text(' ');
    }
    text('  ');
    if (t.inmelee !== true && s.diff >= 3) {
      text(' ');
      if (s.weatherroll <= 2) {
        text(' ');
        s.chance -= 10;
        text(' ');
        if (s.equipped === 'plasma') {
          s.damage -= 10;
        }
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.eyeimp === 1) {
      s.chance += 75;
    }
    text('  ');
    if (t.eyeimp === 2) {
      text(' ');
      s.chance += 30;
      text(' ');
      t.predatorroll = random(1, 100);
      text('  ');
      if (t.predatorroll <= 15) {
        text(' ');
        t.critty = true;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.round >= 7 && s.equipped !== 'psi') {
      text(' ');
      if (s.event1 === true) {
        text(' ');
        if (s.masterstamina >= 40) {
          s.damage -= 1;
        }
        text(' ');
        if (s.masterstamina >= 50) {
          s.damage -= 1;
        }
        text(' ');
        if (s.masterstamina >= 60) {
          s.damage -= 1;
        }
        text(' ');
        if (s.masterstamina >= 70) {
          s.damage -= 1;
        }
        text(' ');
        if (s.masterstamina >= 80) {
          s.damage -= 1;
        }
        text(' ');
        if (s.masterstamina >= 90) {
          s.damage -= 1;
        }
        text(' ');
        if (s.mctraittough >= 75) {
          s.damage *= 0.92;
          s.damage = Math.round(s.damage);
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event2 === true) {
        text(' ');
        if (s.cs1_stamina >= 50) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs1_stamina >= 60) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs1_stamina >= 70) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs1_stamina >= 80) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs1_stamina >= 90) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs1_girlid === 201 && s.damage >= 5) {
          s.damage -= 4;
        }
        text(' ');
      }
      text(' ');
      if (s.event3 === true) {
        text(' ');
        if (s.cs2_stamina >= 50) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs2_stamina >= 60) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs2_stamina >= 70) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs2_stamina >= 80) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs2_stamina >= 90) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs2_girlid === 201 && s.damage >= 5) {
          s.damage -= 4;
        }
        text(' ');
      }
      text(' ');
      if (s.event4 === true) {
        text(' ');
        if (s.cs3_stamina >= 50) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs3_stamina >= 60) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs3_stamina >= 70) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs3_stamina >= 80) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs3_stamina >= 90) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs3_girlid === 201 && s.damage >= 5) {
          s.damage -= 4;
        }
        text(' ');
      }
      text(' ');
      if (s.event5 === true) {
        text(' ');
        if (s.cs4_stamina >= 50) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs4_stamina >= 60) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs4_stamina >= 70) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs4_stamina >= 80) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs4_stamina >= 90) {
          s.damage -= 1;
        }
        text(' ');
        if (s.cs4_girlid === 201 && s.damage >= 5) {
          s.damage -= 4;
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.damage <= 0) {
      s.damage = 0;
    }
    text('  ');
    if (s.round <= 5) {
      text('  ');
      if (t.cs_se.aim >= 1) {
        text(' ');
        s.chance += 20;
        text(' ');
        s.damage += random(5, 20);
        text('  ');
        if (s.equipped === 'rifle50' || s.equipped === 'gl' || s.equipped === 'neme') {
          s.damage += either(10, 10, 10, 15, 10, 45);
        }
        text('  ');
        t.cs_se.aim = 0;
        text(' ');
        t.headshot = random(1, 100);
        text(' ');
        t.headshot -= t.rangedskill / 2;
        text(' ');
      }
      text('  ');
      if (t.cs_se.pattack >= 1 && s.curpos === 3) {
        text(' ');
        s.chance -= 15;
        text(' ');
        s.damage += random(5, 18);
        text('  ');
        if (t.armimp === 1 && t.health >= 4) {
          text(' ');
          s.damage += 20;
          text(' ');
          if (s.round === 1) {
            s.masterhealth -= 3;
          }
          text(' ');
          if (s.round === 2) {
            s.cs1_health -= 3;
          }
          text(' ');
          if (s.round === 3) {
            s.cs2_health -= 3;
          }
          text(' ');
          if (s.round === 4) {
            s.cs3_health -= 3;
          }
          text(' ');
          if (s.round === 5) {
            s.cs4_health -= 3;
          }
          text(' ');
        }
        text(' ');
        if (s.equipped === 'gsword' || s.equipped === 'sledge') {
          text(' ');
          s.damage += 10;
          text(' ');
        }
        text(' ');
        if (s.equipped === 'gaxe' || s.equipped === 'azuk') {
          text(' ');
          s.damage += 15;
          text(' ');
        }
        text(' ');
        t.cs_se.pattack = 0;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.round <= 5 && s.curpos === 3) {
      text(' ');
      for (t.ber of values(s.npc)) {
        text(' ');
        if (t.ber.traitber >= 50 && t.combatid === t.ber.girlid) {
          text(' ');
          s.damage += random(-5, 20);
          text(' ');
          s.chance -= 25;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.skillroll <= 4 || t.critty === true) {
      text(' ');
      s.damage *= 2;
      text(' ');
      t.nomorec = true;
      text(' ');
      t.critdisplay = true;
      text(' ');
      s.chance += 300;
      text(' ');
    }
    text(' ');
    if (t.headshot <= 1 && t.inmelee !== true) {
      text(' ');
      t.headshotdisplay = true;
      text(' ');
    }
    text('  ');
    if (s.curpos === 3) {
      text(' ');
      if (s.equipped === 'whipstick') {
        s.chance += 3;
      }
      text(' ');
      if (s.equipped === 'knife') {
        s.chance += 3;
      }
      text(' ');
      if (s.equipped === 'powerkatana') {
        s.chance += 3;
      }
      text(' ');
      if (s.equipped === 'sledge') {
        s.chance -= 5;
      }
      text(' ');
      if (s.calc === 1) {
        text(' ');
        s.chance -= s.enemy1_dex;
        text(' ');
        s.chance += 25;
        text(' ');
        if (t.speed === 1) {
          s.chance -= 10;
        }
        text(' ');
        if (t.speed === 3) {
          s.chance += 15;
        }
        text(' ');
        t.enemyarmor = s.enemy1_armor;
        text(' ');
      }
      text(' ');
      if (s.calc === 2) {
        text(' ');
        s.chance -= s.enemy2_dex;
        text(' ');
        if (t.speed === 1) {
          s.chance -= 10;
        }
        text(' ');
        if (t.speed === 3) {
          s.chance += 15;
        }
        text(' ');
        s.chance += 25;
        text(' ');
        t.enemyarmor = s.enemy2_armor;
        text(' ');
      }
      text(' ');
      if (s.calc === 3) {
        text(' ');
        s.chance -= s.enemy3_dex;
        text(' ');
        if (t.speed === 1) {
          s.chance -= 10;
        }
        text(' ');
        if (t.speed === 3) {
          s.chance += 15;
        }
        text(' ');
        s.chance += 25;
        text(' ');
        t.enemyarmor = s.enemy3_armor;
        text(' ');
      }
      text(' ');
      if (s.calc === 4) {
        text(' ');
        s.chance -= s.enemy4_dex;
        text(' ');
        if (t.speed === 1) {
          s.chance -= 10;
        }
        text(' ');
        if (t.speed === 3) {
          s.chance += 15;
        }
        text(' ');
        s.chance += 25;
        text(' ');
        t.enemyarmor = s.enemy4_armor;
        text(' ');
      }
      text(' ');
      if (s.calc === 5) {
        text(' ');
        s.chance -= s.enemy5_dex;
        text(' ');
        if (t.speed === 1) {
          s.chance -= 10;
        }
        text(' ');
        if (t.speed === 3) {
          s.chance += 15;
        }
        text(' ');
        s.chance += 25;
        text(' ');
        t.enemyarmor = s.enemy5_armor;
        text(' ');
      }
      text('  ');
      if (s.calc === 6) {
        text(' ');
        s.chance -= 2;
        text(' ');
        t.enemyarmor = s.enemy6_armor;
        text(' ');
      }
      text('  ');
      if (t.enemyarmor === 'padded') {
        s.chance += 2;
      }
      text(' ');
      if (t.enemyarmor === 'leather') {
        s.chance += 10;
      }
      text(' ');
      if (t.enemyarmor === 'hleather') {
        s.chance += 15;
      }
      text(' ');
      if (t.enemyarmor === 'combat') {
        s.chance += 30;
      }
      text(' ');
      if (t.enemyarmor === 'duraplate') {
        s.chance += 36;
      }
      text(' ');
      if (t.enemyarmor === 'weave') {
        s.chance += 3;
      }
      text(' ');
      if (t.enemyarmor === 'hulc') {
        s.chance += 25;
      }
      text(' ');
      if (t.enemyarmor === 'wega') {
        s.chance += 20;
      }
      text('  ');
    }
    text(' ');
    s.damage = Math.round(s.damage);
    text(' ');
    if (s.move === false && s.round <= 5) {
      text(' ');
      if (s.chance >= 1) {
        text('  ');
        t.slavechance = random(1, 100);
        text(' ');
        if (s.equipped === 'whipstick') {
          t.slavechance += 89;
        }
        text(' ');
        if (s.equipped === 'knife') {
          t.slavechance += 20;
        }
        text(' ');
        if (s.equipped === 'sword') {
          t.slavechance += 15;
        }
        text(' ');
        if (s.equipped === 'staff' || s.equipped === 'iceblade' || s.equipped === 'ss') {
          t.slavechance += 70;
        }
        text(' ');
        if (s.equipped === 'fists') {
          t.slavechance += 85;
        }
        text(' ');
        if (s.equipped === 'sledge') {
          t.slavechance += 35;
        }
        text(' ');
        if (s.equipped === 'gsword' || s.equipped === 'gaxe') {
          t.slavechance += 15;
        }
        text(' ');
        if (s.round === 1 && s.mctraitman >= 75) {
          t.slavechance += 15;
        }
        text('  ');
        if (t.manchance >= -99) {
          t.slavechance += t.manchance;
        }
        text('  ');
        if (t.headshotdisplay === true) {
          t.slavechance -= 5;
        }
        text(' ');
        if (s.equipped === 'shotgun') {
          t.slavechance += 9;
        }
        text(' ');
        if (s.equipped === 'crossbow') {
          t.slavechance += 7;
        }
        text(' ');
        if (s.equipped === 'prifle' || s.equipped === 'pistol') {
          t.slavechance += 5;
        }
        text(' ');
        if (s.equipped === 'revolver' || s.equipped === 'r55') {
          t.slavechance -= 4;
        }
        text(' ');
        if (s.equipped === 'automaticrifle') {
          t.slavechance -= 5;
        }
        text(' ');
        if (s.equipped === 'plasma') {
          t.slavechance -= 8;
        }
        text(' ');
        if (s.equipped === 'coil') {
          t.slavechance -= 8;
        }
        text(' ');
        if (
          s.equipped === 'rifle50' ||
          s.equipped === 'neme' ||
          s.equipped === 'minigun' ||
          s.equipped === 'cybercannon'
        ) {
          t.slavechance -= 10;
        }
        text(' ');
        if (s.equipped === 'machine40') {
          t.slavechance -= 100;
        }
        text(' ');
        if (s.equipped === 'tank100') {
          t.slavechance -= 500;
        }
        text(' ');
        if (s.equipped === 'psi' && s.round === 1 && s.occult >= 75) {
          t.slavechance += 500;
        }
        text(' ');
        if (s.combat === 175) {
          text(' ');
          if (s.pallen === 6 || s.pallen === 10) {
            text(' ');
            t.slavechance -= 500;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 179) {
          text(' ');
          if (s.avefight === 3) {
            text(' ');
            t.slavechance -= 500;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.equipped === 'gl') {
          t.spray = 1;
        }
        text(' ');
        if (s.equipped === 'minigun') {
          t.spray = 2;
        }
        text('  ');
        if (s.round >= 2 && s.round <= 5) {
          text(' ');
          for (t.veraf of values(s.npc)) {
            text(' ');
            if (t.veraf.actnpc === t.actnpc && t.veraf.raanaVeraKestrel === true && t.veraf.raanaEvilBitch === true) {
              text(' ');
              t.slavechance = -999;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.dd === 1) {
          text(' ');
          s.malelimit = 5;
          text(' ');
          s.femalelimit = 5;
          text(' ');
          if (
            s.combat >= 200 ||
            s.combat === 121 ||
            s.combat === 124 ||
            s.combat === 126 ||
            s.combat === 2 ||
            s.combat === 60 ||
            s.combat === 61 ||
            s.combat === 78 ||
            s.combat === 112 ||
            s.combat === 119 ||
            s.combat === 115 ||
            s.combat === 120 ||
            s.combat === 145 ||
            s.combat === 55 ||
            s.combat === 57 ||
            s.combat === 148 ||
            s.combat === 149 ||
            s.combat === 150 ||
            s.combat === 151 ||
            s.combat === 152 ||
            s.combat === 153 ||
            s.combat === 155 ||
            s.combat === 157 ||
            s.combat === 156 ||
            s.combat === 159 ||
            s.combat === 158 ||
            s.combat === 176 ||
            s.combat === 177 ||
            s.combat === 178 ||
            s.combat === 181 ||
            s.combat === 182 ||
            s.combat === 183 ||
            s.combat === 184 ||
            s.combat === 187 ||
            s.combat === 190 ||
            t.noc === true
          ) {
            s.malelimit = 0;
            s.femalelimit = 0;
            t.nocaptives = true;
          }
          text(' ');
        } else {
          text('  ');
          if (
            s.combat >= 200 ||
            s.combat === 121 ||
            s.combat === 124 ||
            s.combat === 126 ||
            s.combat === 2 ||
            s.combat === 60 ||
            s.combat === 61 ||
            s.combat === 78 ||
            s.combat === 112 ||
            s.combat === 119 ||
            s.combat === 115 ||
            s.combat === 120 ||
            s.combat === 145 ||
            s.combat === 55 ||
            s.combat === 57 ||
            s.combat === 148 ||
            s.combat === 149 ||
            s.combat === 150 ||
            s.combat === 151 ||
            s.combat === 152 ||
            s.combat === 153 ||
            s.combat === 155 ||
            s.combat === 157 ||
            s.combat === 156 ||
            s.combat === 159 ||
            s.combat === 158 ||
            s.combat === 176 ||
            s.combat === 177 ||
            s.combat === 178 ||
            s.combat === 187 ||
            s.combat === 194
          ) {
            t.slavechance -= 999;
          }
          text(' ');
        }
        text(' ');
        if (s.calc === 1) {
          text(' ');
          t.okslave = false;
          text(' ');
          if (s.enemy1_health <= s.enemy1_htype * 0.25 && s.enemy1_health <= 150) {
            text(' ');
            if (
              t.combatid === 39 &&
              s.npc.av39.willpower >= 1 &&
              s.npc.av39.likesadist <= 89 &&
              (s.npc.av39.status === 5 || s.npc.av39.status === 10)
            ) {
              text(' ');
              s.damage += 100;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.dd === 1) {
            text(' ');
            if (s.nuslmale !== s.malelimit && s.enemy1_sex === 'him') {
              t.okslave = true;
            }
            text(' ');
            if (s.nuslgirl !== s.femalelimit && s.enemy1_sex === 'her') {
              t.okslave = true;
            }
            text(' ');
          } else {
            text(' ');
            if (s.nuslmale !== 1 && s.enemy1_sex === 'him') {
              t.okslave = true;
            }
            text(' ');
            if (s.nuslgirl !== 1 && s.enemy1_sex === 'her') {
              t.okslave = true;
            }
            text(' ');
          }
          text(' ');
          if (t.ap === true && s.enemy1_soak >= 9) {
            s.damage += 1;
          }
          text(' ');
          if (t.ap === true && s.enemy1_soak >= 14) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy1_soak >= 25) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy1_soak >= 34) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy1_soak >= 45) {
            s.damage += 2;
          }
          text(' ');
          if (t.biggun >= 1 && s.enemy1_soak >= 1) {
            t.soaked = t.biggun;
            s.enemy1_soak -= t.biggun;
            t.fo3b = t.soaked;
            text(' ');
          }
          text(' ');
          t.fo = s.enemy1;
          text(' ');
          t.fo2 = s.damage;
          text(' ');
          t.fo3 = s.enemy1_soak;
          text(' ');
          if (s.equipped === 'psi' && s.round === 1) {
            t.fo3 = 0;
          }
          text(' ');
          if (s.skillroll <= 4 || t.critty === true) {
            t.fo5 = true;
          }
          text(' ');
          if (t.headshotdisplay === true) {
            t.fo3 /= 2;
          }
          text(' ');
          t.testfo3 = t.fo3;
          text(' ');
          t.fo3 = Math.round(t.fo3);
          text(' ');
          s.damage -= t.fo3;
          text(' ');
          t.fo4 = s.damage;
          text(' ');
          if (s.damage >= s.enemy1_health) {
            text(' ');
            if (t.okslave === true && t.slavechance >= 90 && s.combat !== 133) {
              el('div', { class: 'green' }, () => {
                t.fo6 = true;
              });
              if (s.dd === 1) {
                text(' ');
                if (s.enemy1_sex === 'him') {
                  s.nuslmale += 1;
                  s.capnamemale.push(s.enemy1);
                  s.capmaleid.push(s.enemy1_id);
                  if ((s.combat >= 44 && s.combat <= 48 && s.combat !== 47) || (s.combat >= 92 && s.combat <= 94)) {
                    setup.raanaTitanRecordCaptureV1658(s.combat, 1, s.capmaleid.length - 1, true);
                  }
                } else {
                  s.nuslgirl += 1;
                  s.capnamefemale.push(s.enemy1);
                  s.capfemaleid.push(s.enemy1_id);
                  if (
                    s.combat === 44 ||
                    s.combat === 45 ||
                    s.combat === 46 ||
                    s.combat === 48 ||
                    s.combat === 92 ||
                    s.combat === 93 ||
                    s.combat === 94
                  ) {
                    setup.raanaTitanRecordFemaleCaptureV1669(s.combat, 1, s.capfemaleid.length - 1, true);
                  }
                }
                text(' ');
                s.enemy1_taken = 1;
                text(' ');
                if (s.enemy1_sex === 'him') {
                  s.descroll6 += 1;
                } else {
                  s.descroll5 += 1;
                }
                text(' ');
              } else {
                text(' ');
                if (s.enemy1_sex === 'him') {
                  s.nuslmale = 1;
                  s.capnamemale = s.enemy1;
                  s.capmaleid = s.enemy1_id;
                  if ((s.combat >= 44 && s.combat <= 48 && s.combat !== 47) || (s.combat >= 92 && s.combat <= 94)) {
                    setup.raanaTitanRecordCaptureV1658(s.combat, 1, 0, false);
                  }
                } else {
                  s.nuslgirl = 1;
                  s.capnamefemale = s.enemy1;
                  if (
                    s.combat === 44 ||
                    s.combat === 45 ||
                    s.combat === 46 ||
                    s.combat === 48 ||
                    s.combat === 92 ||
                    s.combat === 93 ||
                    s.combat === 94
                  ) {
                    setup.raanaTitanRecordFemaleCaptureV1669(s.combat, 1, 0, false);
                  }
                }
                text(' ');
                s.enemy1_taken = 1;
                text(' ');
                if (s.enemy1_sex === 'him') {
                  s.descroll6 = 1;
                } else {
                  s.descroll5 = 1;
                }
                text(' ');
              }
            } else {
              text(' ');
              t.fo7 = true;
              text('  ');
            }
            text(' ');
          }
          text(' ');
          if (s.damage >= 1) {
            s.enemy1_health -= s.damage;
          }
          text(' ');
          if (s.enemy1_health <= 10 && s.enemy1_health >= 1 && s.damage >= 1) {
            s.enemy1_state = 1;
          }
          text(' ');
          if (s.enemy1_health <= 0) {
            s.enemy1_state = 0;
            t.killeden = t.actnpc;
          }
          text(' ');
          if (s.enemy2_state >= 1 && s.enemy2_health >= 10 && t.spray >= 1 && s.enemy2_pos === s.enemy1_pos) {
            s.enemy2_health -= 5;
          }
          text(' ');
          if (s.enemy2_state >= 1 && t.spray >= 1 && s.enemy2_pos === s.enemy1_pos) {
            s.enemy2_health -= either(2, 5, 5, 12, 8, 6, 8, 9, 26, 30);
            if (s.enemy2_health <= 0) {
              s.enemy2_state = 0;
            }
          }
          text(' ');
        }
        text(' ');
        if (s.calc === 2) {
          text(' ');
          t.okslave = false;
          text(' ');
          if (s.enemy2_health <= s.enemy2_htype * 0.25 && s.enemy2_health <= 150) {
            text(' ');
            if (
              t.combatid === 39 &&
              s.npc.av39.willpower >= 1 &&
              s.npc.av39.likesadist <= 89 &&
              (s.npc.av39.status === 5 || s.npc.av39.status === 10)
            ) {
              text(' ');
              s.damage += 100;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.dd === 1) {
            text(' ');
            if (s.nuslmale !== s.malelimit && s.enemy2_sex === 'him') {
              t.okslave = true;
            }
            text(' ');
            if (s.nuslgirl !== s.femalelimit && s.enemy2_sex === 'her') {
              t.okslave = true;
            }
            text(' ');
          } else {
            text(' ');
            if (s.nuslmale !== 1 && s.enemy2_sex === 'him') {
              t.okslave = true;
            }
            text(' ');
            if (s.nuslgirl !== 1 && s.enemy2_sex === 'her') {
              t.okslave = true;
            }
            text(' ');
          }
          text(' ');
          if (t.ap === true && s.enemy2_soak >= 9) {
            s.damage += 1;
          }
          text(' ');
          if (t.ap === true && s.enemy2_soak >= 14) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy2_soak >= 24) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy2_soak >= 34) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy2_soak >= 45) {
            s.damage += 2;
          }
          text(' ');
          if (t.biggun >= 1 && s.enemy2_soak >= 1) {
            t.soaked = t.biggun;
            s.enemy2_soak -= t.biggun;
            text(' ');
            t.fo3b = t.soaked;
          }
          text('  ');
          if (s.enemy2_type === 156 && s.equipped === 'cybercannon' && s.enemy2_soak >= 10) {
            s.enemy2_soak -= 5;
            t.soaked = -5;
          }
          text(' ');
          t.fo = s.enemy2;
          text(' ');
          t.fo2 = s.damage;
          text(' ');
          t.fo3 = s.enemy2_soak;
          text(' ');
          if (s.equipped === 'psi' && s.round === 1) {
            t.fo3 = 0;
          }
          text(' ');
          if (s.skillroll <= 4 || t.critty === true) {
            t.fo5 = true;
          }
          text(' ');
          if (t.headshotdisplay === true) {
            t.fo3 /= 2;
          }
          text(' ');
          t.fo3 = Math.round(t.fo3);
          text(' ');
          s.damage -= t.fo3;
          text(' ');
          t.fo4 = s.damage;
          text('  ');
          if (s.damage >= s.enemy2_health) {
            text(' ');
            if (
              t.okslave === true &&
              (t.slavechance >= 90 || (s.combat === 47 && s.raanaLaraRoute === 'duel_second' && s.dd === 1))
            ) {
              text('  ');
              t.fo6 = true;
              text(' ');
              if (s.dd === 1) {
                text(' ');
                if (s.enemy2_sex === 'him') {
                  s.nuslmale += 1;
                  s.capnamemale.push(s.enemy2);
                  s.capmaleid.push(s.enemy2_id);
                  if ((s.combat >= 44 && s.combat <= 48 && s.combat !== 47) || (s.combat >= 92 && s.combat <= 94)) {
                    setup.raanaTitanRecordCaptureV1658(s.combat, 2, s.capmaleid.length - 1, true);
                  }
                } else {
                  s.nuslgirl += 1;
                  s.capnamefemale.push(s.enemy2);
                  s.capfemaleid.push(s.enemy2_id);
                  if (
                    s.combat === 44 ||
                    s.combat === 45 ||
                    s.combat === 46 ||
                    s.combat === 48 ||
                    s.combat === 92 ||
                    s.combat === 93 ||
                    s.combat === 94
                  ) {
                    setup.raanaTitanRecordFemaleCaptureV1669(s.combat, 2, s.capfemaleid.length - 1, true);
                  }
                }
                text(' ');
                s.enemy2_taken = 1;
                text(' ');
                if (s.enemy2_sex === 'him') {
                  s.descroll6 += 1;
                } else {
                  s.descroll5 += 1;
                }
                text(' ');
              } else {
                text(' ');
                if (s.enemy2_sex === 'him') {
                  s.nuslmale = 1;
                  s.capnamemale = s.enemy2;
                  s.capmaleid = s.enemy2_id;
                  if ((s.combat >= 44 && s.combat <= 48 && s.combat !== 47) || (s.combat >= 92 && s.combat <= 94)) {
                    setup.raanaTitanRecordCaptureV1658(s.combat, 2, 0, false);
                  }
                } else {
                  s.nuslgirl = 1;
                  s.capnamefemale = s.enemy2;
                  if (
                    s.combat === 44 ||
                    s.combat === 45 ||
                    s.combat === 46 ||
                    s.combat === 48 ||
                    s.combat === 92 ||
                    s.combat === 93 ||
                    s.combat === 94
                  ) {
                    setup.raanaTitanRecordFemaleCaptureV1669(s.combat, 2, 0, false);
                  }
                }
                text(' ');
                s.enemy2_taken = 1;
                text(' ');
                if (s.enemy2_sex === 'him') {
                  s.descroll6 = 1;
                } else {
                  s.descroll5 = 1;
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              t.fo7 = true;
              text(' ');
              if (t.combatid === 11 && s.combat === 175 && s.pallen === 10) {
                s.ariawarrior = 1;
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.damage >= 1) {
            s.enemy2_health -= s.damage;
          }
          text(' ');
          if (s.enemy2_health <= 10 && s.enemy2_health >= 1 && s.damage >= 1) {
            s.enemy2_state = 1;
          }
          text(' ');
          if (s.enemy2_health <= 0) {
            s.enemy2_state = 0;
            t.killeden = t.actnpc;
          }
          text(' ');
          if (s.enemy1_state >= 1 && s.enemy1_health >= 20 && t.spray >= 1 && s.enemy1_pos === s.enemy2_pos) {
            s.enemy1_health -= random(1, 10);
          }
          text(' ');
          if (s.enemy3_state >= 1 && s.enemy3_health >= 20 && t.spray >= 1 && s.enemy3_pos === s.enemy2_pos) {
            s.enemy3_health -= random(1, 10);
          }
          text(' ');
          if (s.enemy1_state >= 1 && s.enemy1_health >= 10 && t.spray >= 1 && s.enemy1_pos === s.enemy2_pos) {
            s.enemy1_health -= 9;
          }
          text(' ');
          if (s.enemy3_state >= 1 && s.enemy3_health >= 10 && t.spray >= 1 && s.enemy3_pos === s.enemy2_pos) {
            s.enemy3_health -= 9;
          }
          text(' ');
          if (s.enemy3_state >= 1 && t.spray >= 1 && s.enemy3_pos === s.enemy2_pos) {
            s.enemy3_health -= either(1, 5, 5, 12, 5, 6, 8, 9, 26, 30);
            if (s.enemy3_health <= 0) {
              s.enemy3_state = 0;
            }
          }
          text(' ');
        }
        text(' ');
        if (s.calc === 3) {
          text(' ');
          t.okslave = false;
          text(' ');
          if (s.enemy3_health <= s.enemy3_htype * 0.25 && s.enemy3_health <= 150) {
            text(' ');
            if (
              t.combatid === 39 &&
              s.npc.av39.willpower >= 1 &&
              s.npc.av39.likesadist <= 89 &&
              (s.npc.av39.status === 5 || s.npc.av39.status === 10)
            ) {
              text(' ');
              s.damage += 100;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.dd === 1) {
            text(' ');
            if (s.nuslmale !== s.malelimit && s.enemy3_sex === 'him') {
              t.okslave = true;
            }
            text(' ');
            if (s.nuslgirl !== s.femalelimit && s.enemy3_sex === 'her') {
              t.okslave = true;
            }
            text(' ');
          } else {
            text(' ');
            if (s.nuslmale !== 1 && s.enemy3_sex === 'him') {
              t.okslave = true;
            }
            text(' ');
            if (s.nuslgirl !== 1 && s.enemy3_sex === 'her') {
              t.okslave = true;
            }
            text(' ');
          }
          text(' ');
          if (t.ap === true && s.enemy3_soak >= 9) {
            s.damage += 1;
          }
          text(' ');
          if (t.ap === true && s.enemy3_soak >= 14) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy3_soak >= 24) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy3_soak >= 34) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy3_soak >= 45) {
            s.damage += 2;
          }
          text(' ');
          if (t.biggun >= 1 && s.enemy3_soak >= 1) {
            t.soaked = t.biggun;
            s.enemy3_soak -= t.biggun;
            t.fo3b = t.soaked;
          }
          text(' ');
          t.fo = s.enemy3;
          text(' ');
          t.fo2 = s.damage;
          text(' ');
          t.fo3 = s.enemy3_soak;
          text(' ');
          if (s.equipped === 'psi' && s.round === 1) {
            t.fo3 = 0;
          }
          text(' ');
          if (s.skillroll <= 4 || t.critty === true) {
            t.fo5 = true;
          }
          text(' ');
          if (t.headshotdisplay === true) {
            t.fo3 /= 2;
          }
          text(' ');
          t.fo3 = Math.round(t.fo3);
          text(' ');
          s.damage -= t.fo3;
          text(' ');
          t.fo4 = s.damage;
          text('  ');
          if (s.damage >= s.enemy3_health) {
            text(' ');
            if (
              t.okslave === true &&
              (t.slavechance >= 90 || (s.combat === 47 && s.raanaLaraRoute === 'duel_second' && s.dd === 1))
            ) {
              el('div', { class: 'green' }, () => {
                t.fo6 = true;
              });
              if (s.dd === 1) {
                text(' ');
                if (s.enemy3_sex === 'him') {
                  s.nuslmale += 1;
                  s.capnamemale.push(s.enemy3);
                  s.capmaleid.push(s.enemy3_id);
                  if ((s.combat >= 44 && s.combat <= 48 && s.combat !== 47) || (s.combat >= 92 && s.combat <= 94)) {
                    setup.raanaTitanRecordCaptureV1658(s.combat, 3, s.capmaleid.length - 1, true);
                  }
                } else {
                  s.nuslgirl += 1;
                  s.capnamefemale.push(s.enemy3);
                  s.capfemaleid.push(s.enemy3_id);
                  if (
                    s.combat === 44 ||
                    s.combat === 45 ||
                    s.combat === 46 ||
                    s.combat === 48 ||
                    s.combat === 92 ||
                    s.combat === 93 ||
                    s.combat === 94
                  ) {
                    setup.raanaTitanRecordFemaleCaptureV1669(s.combat, 3, s.capfemaleid.length - 1, true);
                  }
                }
                text(' ');
                s.enemy3_taken = 1;
                text(' ');
                if (s.enemy3_sex === 'him') {
                  s.descroll6 += 1;
                } else {
                  s.descroll5 += 1;
                }
                text(' ');
              } else {
                text(' ');
                if (s.enemy3_sex === 'him') {
                  s.nuslmale = 1;
                  s.capnamemale = s.enemy3;
                  s.capmaleid = s.enemy3_id;
                  if ((s.combat >= 44 && s.combat <= 48 && s.combat !== 47) || (s.combat >= 92 && s.combat <= 94)) {
                    setup.raanaTitanRecordCaptureV1658(s.combat, 3, 0, false);
                  }
                } else {
                  s.nuslgirl = 1;
                  s.capnamefemale = s.enemy3;
                  if (
                    s.combat === 44 ||
                    s.combat === 45 ||
                    s.combat === 46 ||
                    s.combat === 48 ||
                    s.combat === 92 ||
                    s.combat === 93 ||
                    s.combat === 94
                  ) {
                    setup.raanaTitanRecordFemaleCaptureV1669(s.combat, 3, 0, false);
                  }
                }
                text(' ');
                s.enemy3_taken = 1;
                text(' ');
                if (s.enemy3_sex === 'him') {
                  s.descroll6 = 1;
                } else {
                  s.descroll5 = 1;
                }
                text(' ');
              }
            } else {
              text(' ');
              t.fo7 = true;
              text('  ');
            }
            text(' ');
          }
          text(' ');
          if (s.damage >= 1) {
            s.enemy3_health -= s.damage;
          }
          text(' ');
          if (s.enemy3_health <= 10 && s.enemy3_health >= 1 && s.damage >= 1) {
            s.enemy3_state = 1;
          }
          text(' ');
          if (s.enemy3_health <= 0) {
            s.enemy3_state = 0;
            t.killeden = t.actnpc;
          }
          text(' ');
          if (s.enemy2_state >= 1 && s.enemy2_health >= 20 && t.spray >= 1 && s.enemy2_pos === s.enemy3_pos) {
            s.enemy2_health -= random(1, 10);
          }
          text(' ');
          if (s.enemy4_state >= 1 && s.enemy4_health >= 20 && t.spray >= 1 && s.enemy4_pos === s.enemy3_pos) {
            s.enemy4_health -= random(1, 10);
          }
          text(' ');
          if (s.enemy2_state >= 1 && s.enemy2_health >= 10 && t.spray >= 1 && s.enemy2_pos === s.enemy3_pos) {
            s.enemy2_health -= 9;
          }
          text(' ');
          if (s.enemy4_state >= 1 && s.enemy4_health >= 10 && t.spray >= 1 && s.enemy4_pos === s.enemy3_pos) {
            s.enemy4_health -= 9;
          }
          text(' ');
          if (s.enemy4_state >= 1 && t.spray >= 1 && s.enemy4_pos === s.enemy3_pos) {
            s.enemy4_health -= either(1, 5, 5, 12, 5, 6, 8, 9, 26, 30);
            if (s.enemy4_health <= 0) {
              s.enemy4_state = 0;
            }
          }
          text(' ');
        }
        text(' ');
        if (s.calc === 4) {
          text(' ');
          t.okslave = false;
          text(' ');
          if (s.enemy4_health <= s.enemy4_htype * 0.25 && s.enemy4_health <= 150) {
            text(' ');
            if (
              t.combatid === 39 &&
              s.npc.av39.willpower >= 1 &&
              s.npc.av39.likesadist <= 89 &&
              (s.npc.av39.status === 5 || s.npc.av39.status === 10)
            ) {
              text(' ');
              s.damage += 100;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.dd === 1) {
            text(' ');
            if (s.nuslmale !== s.malelimit && s.enemy4_sex === 'him') {
              t.okslave = true;
            }
            text(' ');
            if (s.nuslgirl !== s.femalelimit && s.enemy4_sex === 'her') {
              t.okslave = true;
            }
            text(' ');
          } else {
            text(' ');
            if (s.nuslmale !== 1 && s.enemy4_sex === 'him') {
              t.okslave = true;
            }
            text(' ');
            if (s.nuslgirl !== 1 && s.enemy4_sex === 'her') {
              t.okslave = true;
            }
            text(' ');
          }
          text(' ');
          if (t.ap === true && s.enemy4_soak >= 9) {
            s.damage += 1;
          }
          text(' ');
          if (t.ap === true && s.enemy4_soak >= 14) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy4_soak >= 24) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy4_soak >= 34) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy4_soak >= 45) {
            s.damage += 2;
          }
          text(' ');
          if (t.biggun >= 1 && s.enemy4_soak >= 1) {
            t.soaked = t.biggun;
            s.enemy4_soak -= t.biggun;
            text(' ');
            t.fo3b = t.soaked;
            text(' ');
          }
          text(' ');
          t.fo = s.enemy4;
          text(' ');
          t.fo2 = s.damage;
          text(' ');
          t.fo3 = s.enemy4_soak;
          text(' ');
          if (s.equipped === 'psi' && s.round === 1) {
            t.fo3 = 0;
          }
          text(' ');
          if (s.skillroll <= 4 || t.critty === true) {
            t.fo5 = true;
          }
          text(' ');
          if (t.headshotdisplay === true) {
            t.fo3 /= 2;
          }
          text(' ');
          t.fo3 = Math.round(t.fo3);
          text(' ');
          s.damage -= t.fo3;
          text(' ');
          t.fo4 = s.damage;
          text('  ');
          if (s.damage >= s.enemy4_health) {
            text(' ');
            if (
              t.okslave === true &&
              (t.slavechance >= 90 || (s.combat === 47 && s.raanaLaraRoute === 'duel_second' && s.dd === 1))
            ) {
              el('div', { class: 'green' }, () => {
                t.fo6 = true;
              });
              if (s.dd === 1) {
                text(' ');
                if (s.enemy4_sex === 'him') {
                  s.nuslmale += 1;
                  s.capnamemale.push(s.enemy4);
                  s.capmaleid.push(s.enemy4_id);
                  if ((s.combat >= 44 && s.combat <= 48 && s.combat !== 47) || (s.combat >= 92 && s.combat <= 94)) {
                    setup.raanaTitanRecordCaptureV1658(s.combat, 4, s.capmaleid.length - 1, true);
                  }
                } else {
                  s.nuslgirl += 1;
                  s.capnamefemale.push(s.enemy4);
                  s.capfemaleid.push(s.enemy4_id);
                  if (
                    s.combat === 44 ||
                    s.combat === 45 ||
                    s.combat === 46 ||
                    s.combat === 48 ||
                    s.combat === 92 ||
                    s.combat === 93 ||
                    s.combat === 94
                  ) {
                    setup.raanaTitanRecordFemaleCaptureV1669(s.combat, 4, s.capfemaleid.length - 1, true);
                  }
                }
                text(' ');
                s.enemy4_taken = 1;
                text(' ');
                if (s.enemy4_sex === 'him') {
                  s.descroll6 += 1;
                } else {
                  s.descroll5 += 1;
                }
                text(' ');
              } else {
                text(' ');
                if (s.enemy4_sex === 'him') {
                  s.nuslmale = 1;
                  s.capnamemale = s.enemy4;
                  s.capmaleid = s.enemy4_id;
                  if ((s.combat >= 44 && s.combat <= 48 && s.combat !== 47) || (s.combat >= 92 && s.combat <= 94)) {
                    setup.raanaTitanRecordCaptureV1658(s.combat, 4, 0, false);
                  }
                } else {
                  s.nuslgirl = 1;
                  s.capnamefemale = s.enemy4;
                  if (
                    s.combat === 44 ||
                    s.combat === 45 ||
                    s.combat === 46 ||
                    s.combat === 48 ||
                    s.combat === 92 ||
                    s.combat === 93 ||
                    s.combat === 94
                  ) {
                    setup.raanaTitanRecordFemaleCaptureV1669(s.combat, 4, 0, false);
                  }
                }
                text(' ');
                s.enemy4_taken = 1;
                text(' ');
                if (s.enemy4_sex === 'him') {
                  s.descroll6 = 1;
                } else {
                  s.descroll5 = 1;
                }
                text(' ');
              }
            } else {
              text(' ');
              t.fo7 = true;
              text('  ');
            }
            text(' ');
          }
          text(' ');
          if (s.damage >= 1) {
            s.enemy4_health -= s.damage;
          }
          text(' ');
          if (s.enemy4_health <= 10 && s.enemy4_health >= 1 && s.damage >= 1) {
            s.enemy4_state = 1;
          }
          text(' ');
          if (s.enemy4_health <= 0) {
            s.enemy4_state = 0;
            t.killeden = t.actnpc;
          }
          text(' ');
          if (s.enemy3_state >= 1 && s.enemy3_health >= 20 && t.spray >= 1 && s.enemy3_pos === s.enemy4_pos) {
            s.enemy3_health -= random(1, 10);
          }
          text(' ');
          if (s.enemy5_state >= 1 && s.enemy5_health >= 20 && t.spray >= 1 && s.enemy5_pos === s.enemy4_pos) {
            s.enemy5_health -= random(1, 10);
          }
          text(' ');
          if (s.enemy3_state >= 1 && s.enemy3_health >= 10 && t.spray >= 1 && s.enemy3_pos === s.enemy4_pos) {
            s.enemy3_health -= 9;
          }
          text(' ');
          if (s.enemy5_state >= 1 && s.enemy5_health >= 10 && t.spray >= 1 && s.enemy5_pos === s.enemy4_pos) {
            s.enemy4_health -= 9;
          }
          text(' ');
          if (s.enemy5_state >= 1 && t.spray >= 1 && s.enemy5_pos === s.enemy4_pos) {
            s.enemy5_health -= either(1, 5, 5, 12, 5, 6, 8, 9, 26, 30);
            if (s.enemy5_health <= 0) {
              s.enemy5_state = 0;
            }
          }
          text(' ');
        }
        text(' ');
        if (s.calc === 5) {
          text(' ');
          t.okslave = false;
          text(' ');
          if (s.enemy5_health <= s.enemy5_htype * 0.25 && s.enemy5_health <= 150) {
            text(' ');
            if (
              t.combatid === 39 &&
              s.npc.av39.willpower >= 1 &&
              s.npc.av39.likesadist <= 89 &&
              (s.npc.av39.status === 5 || s.npc.av39.status === 10)
            ) {
              text(' ');
              s.damage += 100;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.dd === 1) {
            text(' ');
            if (s.nuslmale !== s.malelimit && s.enemy5_sex === 'him') {
              t.okslave = true;
            }
            text(' ');
            if (s.nuslgirl !== s.femalelimit && s.enemy5_sex === 'her') {
              t.okslave = true;
            }
            text(' ');
          } else {
            text(' ');
            if (s.nuslmale !== 1 && s.enemy5_sex === 'him') {
              t.okslave = true;
            }
            text(' ');
            if (s.nuslgirl !== 1 && s.enemy5_sex === 'her') {
              t.okslave = true;
            }
            text(' ');
          }
          text(' ');
          if (t.ap === true && s.enemy5_soak >= 9) {
            s.damage += 1;
          }
          text(' ');
          if (t.ap === true && s.enemy5_soak >= 14) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy5_soak >= 24) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy5_soak >= 34) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.enemy5_soak >= 45) {
            s.damage += 2;
          }
          text(' ');
          if (t.biggun >= 1 && s.enemy5_soak >= 1) {
            t.soaked = t.biggun;
            s.enemy5_soak -= t.biggun;
            t.fo3b = t.soaked;
          }
          text(' ');
          t.fo = s.enemy5;
          text(' ');
          t.fo2 = s.damage;
          text(' ');
          t.fo3 = s.enemy5_soak;
          text(' ');
          if (s.equipped === 'psi' && s.round === 1) {
            t.fo3 = 0;
          }
          text(' ');
          if (s.skillroll <= 4 || t.critty === true) {
            t.fo5 = true;
          }
          text(' ');
          if (t.headshotdisplay === true) {
            t.fo3 /= 2;
          }
          text(' ');
          t.fo3 = Math.round(t.fo3);
          text(' ');
          s.damage -= t.fo3;
          text(' ');
          t.fo4 = s.damage;
          text('  ');
          if (s.damage >= s.enemy5_health) {
            text(' ');
            if (
              t.okslave === true &&
              (t.slavechance >= 90 || (s.combat === 47 && s.raanaLaraRoute === 'duel_second' && s.dd === 1))
            ) {
              text('  ');
              t.fo6 = true;
              text(' ');
              if (s.dd === 1) {
                text(' ');
                if (s.enemy5_sex === 'him') {
                  s.nuslmale += 1;
                  s.capnamemale.push(s.enemy5);
                  s.capmaleid.push(s.enemy5_id);
                  if ((s.combat >= 44 && s.combat <= 48 && s.combat !== 47) || (s.combat >= 92 && s.combat <= 94)) {
                    setup.raanaTitanRecordCaptureV1658(s.combat, 5, s.capmaleid.length - 1, true);
                  }
                } else {
                  s.nuslgirl += 1;
                  s.capnamefemale.push(s.enemy5);
                  s.capfemaleid.push(s.enemy5_id);
                  if (
                    s.combat === 44 ||
                    s.combat === 45 ||
                    s.combat === 46 ||
                    s.combat === 48 ||
                    s.combat === 92 ||
                    s.combat === 93 ||
                    s.combat === 94
                  ) {
                    setup.raanaTitanRecordFemaleCaptureV1669(s.combat, 5, s.capfemaleid.length - 1, true);
                  }
                }
                text(' ');
                s.enemy5_taken = 1;
                text(' ');
                if (s.enemy5_sex === 'him') {
                  s.descroll6 += 1;
                } else {
                  s.descroll5 += 1;
                }
                text(' ');
              } else {
                text(' ');
                if (s.enemy5_sex === 'him') {
                  s.nuslmale = 1;
                  s.capnamemale = s.enemy5;
                  s.capmaleid = s.enemy5_id;
                  if ((s.combat >= 44 && s.combat <= 48 && s.combat !== 47) || (s.combat >= 92 && s.combat <= 94)) {
                    setup.raanaTitanRecordCaptureV1658(s.combat, 5, 0, false);
                  }
                } else {
                  s.nuslgirl = 1;
                  s.capnamefemale = s.enemy5;
                  if (
                    s.combat === 44 ||
                    s.combat === 45 ||
                    s.combat === 46 ||
                    s.combat === 48 ||
                    s.combat === 92 ||
                    s.combat === 93 ||
                    s.combat === 94
                  ) {
                    setup.raanaTitanRecordFemaleCaptureV1669(s.combat, 5, 0, false);
                  }
                }
                text(' ');
                s.enemy5_taken = 1;
                text(' ');
                if (s.enemy5_sex === 'him') {
                  s.descroll6 = 1;
                } else {
                  s.descroll5 = 1;
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              t.fo7 = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.damage >= 1) {
            s.enemy5_health -= s.damage;
          }
          text(' ');
          if (s.enemy5_health <= 10 && s.enemy5_health >= 1 && s.damage >= 1) {
            s.enemy5_state = 1;
            html('<br>');
            show(s.enemy5, '$enemy5');
            text(' is mortally wounded by the attack!');
          }
          text(' ');
          if (s.enemy5_health <= 0) {
            s.enemy5_state = 0;
            t.killeden = t.actnpc;
          }
          text(' ');
          if (s.enemy4_state >= 1 && s.equipped === 'gl' && s.enemy4_pos === s.enemy5_pos && s.enemy4_health >= 20) {
            s.enemy4_health -= either(1, 5, 5, 12, 5, 6, 8);
          }
          text(' ');
        }
        text('  ');
        if (s.calc === 6) {
          text(' ');
          t.fo = s.enemy6;
          text(' ');
          t.fo2 = s.damage;
          text(' ');
          t.fo3 = s.enemy6_soak;
          text(' ');
          t.gatehealth = s.enemy6_health;
          text(' ');
          if (s.damage >= 1) {
            s.enemy6_health -= s.damage;
          }
          text(' ');
          if (t.gatehealth >= 1 && s.enemy6_health <= 0) {
            text(' ');
            s.crash = true;
            text(' ');
          }
          text(' ');
          if (s.enemy6_health <= 0) {
            s.enemy6_state = 0;
          }
          text(' ');
        }
        text(' ');
        if (s.skillroll <= 4) {
          html('<br>');
          t.roundy2 = s.curpos;
          if (s.curpos === 2) {
            text(' ');
            if (s.round === 1 && t.rangedup === true) {
              html('<br><br>Your RANGED SKILL has increased!');
            }
            text(' ');
            if (s.round === 2 && t.rangedup === true) {
              html('<br><br><br>');
              show(s.cs1_name, '$cs1_name');
              text("'s RANGED SKILL has increased!");
            }
            text(' ');
            t.roundy = s.round;
            text(' ');
            if (s.round === 3 && t.rangedup === true) {
              html('<br><br><br>');
              show(s.cs2_name, '$cs2_name');
              text("'s RANGED SKILL has increased!");
            }
            text(' ');
            if (s.round === 4 && t.rangedup === true) {
              html('<br><br><br>');
              show(s.cs3_name, '$cs3_name');
              text("'s RANGED SKILL has increased!");
            }
            text(' ');
            if (s.round === 5 && t.rangedup === true) {
              html('<br><br><br>');
              show(s.cs4_name, '$cs4_name');
              text("'s RANGED SKILL has increased!");
            }
            text(' ');
          }
          text(' ');
          if (s.curpos === 3) {
            text(' ');
            if (s.round === 1 && t.meleeup === true) {
              html('<br><br>Your MELEE SKILL has increased! ');
              if (s.masterstrength <= 69 && s.skillroll <= 1) {
                s.masterstrength += 1;
              }
            }
            text(' ');
            if (s.round === 2 && t.meleeup === true) {
              html('<br><br><br>');
              show(s.cs1_name, '$cs1_name');
              text("'s MELEE SKILL has increased!");
            }
            text(' ');
            if (s.round === 3 && t.meleeup === true) {
              html('<br><br><br>');
              show(s.cs2_name, '$cs2_name');
              text("'s MELEE SKILL has increased!");
            }
            text(' ');
            if (s.round === 4 && t.meleeup === true) {
              html('<br><br><br>');
              show(s.cs3_name, '$cs3_name');
              text("'s MELEE SKILL has increased!");
            }
            text(' ');
            if (s.round === 5 && t.meleeup === true) {
              html('<br><br><br>');
              show(s.cs4_name, '$cs4_name');
              text("'s MELEE SKILL has increased!");
            }
            text(' ');
          }
          html('<br>');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.curpos === 2) {
          text(' ');
          t.ran = random(1, 5);
          text(' ');
          if (s.chance >= -5) {
            t.ran += 1;
          }
          text(' ');
          if (s.chance <= -25) {
            t.ran -= 1;
          }
          text(' ');
          if (s.chance <= -35) {
            t.ran -= 1;
          }
          text('  ');
          if (s.round === 2) {
            s.cs1_misses += 1;
          }
          text(' ');
          if (s.round === 3) {
            s.cs2_misses += 1;
          }
          text(' ');
          if (s.round === 4) {
            s.cs3_misses += 1;
          }
          text(' ');
          if (s.round === 5) {
            s.cs4_misses += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.curpos === 3) {
          text(' ');
          if (s.round === 2) {
            s.cs1_misses += 1;
          }
          text(' ');
          if (s.round === 3) {
            s.cs2_misses += 1;
          }
          text(' ');
          if (s.round === 4) {
            s.cs3_misses += 1;
          }
          text(' ');
          if (s.round === 5) {
            s.cs4_misses += 1;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.round >= 7 && s.round <= 11) {
      text(' ');
      if (s.event1 === true) {
        text(' ');
        t.ene2 = 'you';
        text(' ');
      }
      text(' ');
      if (s.event2 === true) {
        text(' ');
        t.ene2 = s.cs1_name;
        text(' ');
      }
      text(' ');
      if (s.event3 === true) {
        text(' ');
        t.ene2 = s.cs2_name;
        text(' ');
      }
      text(' ');
      if (s.event4 === true) {
        text(' ');
        t.ene2 = s.cs3_name;
        text(' ');
      }
      text(' ');
      if (s.event5 === true) {
        text(' ');
        t.ene2 = s.cs4_name;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        if (s.diff === 1 && s.damage >= 19) {
          s.damage -= 7;
          if (s.damage <= 0) {
            s.damage = 1;
          }
        }
        text(' ');
        if (s.diff === 1 && s.damage >= 49) {
          s.damage -= 7;
          if (s.damage <= 0) {
            s.damage = 1;
          }
        }
        text(' ');
        if (s.skillroll <= 4 || t.critty === true) {
        }
        text('  ');
        if (s.round === 7) {
          t.ene = s.enemy1;
          text(' ');
        }
        text(' ');
        if (s.round === 8) {
          t.ene = s.enemy2;
        }
        text(' ');
        if (s.round === 9) {
          t.ene = s.enemy3;
        }
        text(' ');
        if (s.round === 10) {
          t.ene = s.enemy4;
        }
        text(' ');
        if (s.round === 11) {
          t.ene = s.enemy5;
        }
        text('       ');
        if (s.event1 === true) {
          text(' ');
          t.ene2 = 'you';
          text(' ');
          if (t.ap === true && s.armorsoak >= 9) {
            s.damage += 1;
          }
          text(' ');
          if (t.ap === true && s.armorsoak >= 14) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.armorsoak >= 24) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && s.armorsoak >= 34) {
            s.damage += 2;
          }
          text(' ');
          if (s.damage >= 1) {
            s.gothit = true;
          }
          text(' ');
        }
        text(' ');
        if (s.event2 === true) {
          text(' ');
          t.ene2 = s.cs1_name;
          text(' ');
        }
        text(' ');
        if (s.event3 === true) {
          text(' ');
          t.ene2 = s.cs2_name;
          text(' ');
        }
        text(' ');
        if (s.event4 === true) {
          text(' ');
          t.ene2 = s.cs3_name;
          text(' ');
        }
        text(' ');
        if (s.event5 === true) {
          text(' ');
          t.ene2 = s.cs4_name;
          text(' ');
        }
        text('     ');
        if (t.spray >= 1 && s.round >= 8) {
          text(' ');
          if (s.event1 === true) {
            text(' ');
            if (s.cs1_state >= 1 && s.cs1_health >= 11) {
              text(' ');
              s.cs1_health -= random(1, 10);
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.event2 === true) {
            text(' ');
            if (s.cs2_state >= 1 && s.cs2_health >= 11) {
              text(' ');
              s.cs2_health -= random(1, 10);
              text(' ');
            }
            text(' ');
            if (s.masterhealth >= 11) {
              text(' ');
              s.masterhealth -= random(1, 10);
              text(' ');
            }
            text(' ');
          }
          text('   ');
          if (s.event3 === true) {
            text(' ');
            if (s.cs1_state >= 1 && s.cs1_health >= 11) {
              text(' ');
              s.cs1_health -= random(1, 10);
              text(' ');
            }
            text(' ');
            if (s.cs3_state >= 1 && s.cs3_health >= 11) {
              text(' ');
              s.cs3_health -= random(1, 10);
              text(' ');
            }
            text(' ');
          }
          text('   ');
          if (s.event4 === true) {
            text(' ');
            if (s.cs2_state >= 1 && s.cs2_health >= 11) {
              text(' ');
              s.cs2_health -= random(1, 10);
              text(' ');
            }
            text(' ');
            if (s.cs4_state >= 1 && s.cs4_health >= 11) {
              text(' ');
              s.cs4_health -= random(1, 10);
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text(' ');
        if (s.event1 === true) {
          text(' ');
          t.ene3 = s.damage;
          text(' ');
          t.ene4 = s.armorsoak;
          text(' ');
          if (s.armorsoak === undefined || s.equipped === 'psi') {
            t.ene4 = 0;
          }
          text(' ');
          if (s.armorsoak >= 1 && s.equipped !== 'psi') {
            text(' ');
            s.damage -= s.armorsoak;
            text(' ');
            t.ene5 = s.damage;
            text(' ');
            if (s.damage >= 1) {
              text(' ');
              s.descroll3 = random(-4, 3);
              text(' ');
              if (s.armorwear === 'duraplate' || s.armorwear === 'combat') {
                s.descroll3 -= 1;
              }
              text(' ');
              if (s.armorwear === 'weave' || s.armorwear === 'hulc') {
                s.descroll3 -= 2;
              }
              text(' ');
              if (s.descroll3 >= 1) {
                s.armorsoak -= s.descroll3;
                text('  ');
                t.ene4b = s.descroll3;
                text(' ');
              }
              text(' ');
              if (s.descroll3 >= 1) {
                text(' ');
                if (s.armorwear === 'padded') {
                  s.paddedsoak -= s.descroll3;
                }
                text(' ');
                if (s.armorwear === 'leather') {
                  s.leathersoak -= s.descroll3;
                }
                text(' ');
                if (s.armorwear === 'hleather') {
                  s.hleathersoak -= s.descroll3;
                }
                text(' ');
                if (s.armorwear === 'combat') {
                  s.combatsoak -= s.descroll3;
                }
                text(' ');
                if (s.armorwear === 'duraplate') {
                  s.durasoak -= s.descroll3;
                }
                text(' ');
                if (s.armorwear === 'weave') {
                  s.weavesoak -= s.descroll3;
                }
                text(' ');
                if (s.armorwear === 'stealth') {
                  s.stealthsoak -= s.descroll3;
                }
                text(' ');
                if (s.armorwear === 'hulc') {
                  s.hulcsoak -= s.descroll3;
                }
                text(' ');
                if (s.armorwear === 'wega') {
                  s.wegasoak -= s.descroll3;
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.damage >= 1) {
            s.masterhealth -= s.damage;
          }
          text(' ');
          if (s.armorsoak <= 0 && s.armorwear !== 'none') {
            text(' ');
            if (s.armorwear === 'padded') {
              s.ownpadded = false;
              s.paddedsoak = 0;
            }
            text(' ');
            if (s.armorwear === 'leather') {
              s.ownleather = false;
              s.leathersoak = 0;
            }
            text(' ');
            if (s.armorwear === 'hleather') {
              s.ownhleather = false;
              s.hleathersoak = 0;
            }
            text(' ');
            if (s.armorwear === 'combat') {
              s.owncombat = false;
              s.combatsoak = 0;
            }
            text(' ');
            if (s.armorwear === 'duraplate') {
              s.ownduraplate = false;
              s.durasoak = 0;
            }
            text(' ');
            if (s.armorwear === 'weave') {
              s.ownweave = false;
              s.weavesoak = 0;
            }
            text(' ');
            if (s.armorwear === 'hulc') {
              s.ownhulc = false;
              s.hulcsoak = 0;
            }
            text(' ');
            if (s.armorwear === 'wega') {
              s.ownwega = false;
              s.wegasoak = 0;
            }
            text(' ');
            s.armorwear = 'none';
            text(' ');
            s.armorsoak = 0;
            text('  ');
          }
          text(' ');
          if (s.masterhealth >= 1 && s.masterhealth <= 15 && s.damage >= 1) {
          }
          text(' ');
          if (s.masterhealth <= 0) {
            t.ene3b = true;
          }
          text(' ');
        }
        text(' ');
        if (s.event2 === true) {
          text(' ');
          if (s.cs1_armor === 'padded') {
            t.soak = 5;
          }
          text(' ');
          if (s.cs1_armor === 'leather') {
            t.soak = 10;
          }
          text(' ');
          if (s.cs1_armor === 'hleather') {
            t.soak = 14;
          }
          text(' ');
          if (s.cs1_armor === 'combat') {
            t.soak = 21;
          }
          text(' ');
          if (s.cs1_armor === 'weave') {
            t.soak = 23;
          }
          text(' ');
          if (s.cs1_armor === 'duraplate') {
            t.soak = 35;
          }
          text(' ');
          if (s.cs1_armor === 'stealth') {
            t.soak = 17;
          }
          text(' ');
          if (s.cs1_armor === 'hulc') {
            t.soak = 50;
          }
          text(' ');
          if (s.cs1_armor === 'wega') {
            t.soak = 43;
          }
          text(' ');
          if (s.cs1_armor === 'natural') {
            t.soak = 2;
          }
          text(' ');
          if (s.cs1_armor === 'aet') {
            t.soak = 25;
          }
          text(' ');
          if (s.equipped === 'psi') {
            t.soak = 0;
          }
          text(' ');
          if (t.ap === true && t.soak >= 9) {
            s.damage += 1;
          }
          text(' ');
          if (t.ap === true && t.soak >= 14) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && t.soak >= 25) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && t.soak >= 35) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && t.soak >= 45) {
            s.damage += 3;
          }
          text(' ');
          t.ene3 = s.damage;
          text(' ');
          t.ene4 = t.soak;
          text(' ');
          if (t.soak === undefined) {
            t.ene4 = 0;
          }
          text(' ');
          if (t.soak >= 1) {
            text(' ');
            s.damage -= t.soak;
            text(' ');
            t.ene5 = s.damage;
            text(' ');
          }
          text(' ');
          if (s.damage >= 1) {
            s.cs1_health -= s.damage;
          }
          text(' ');
          if (s.cs1_health <= 0) {
            text(' ');
            s.cs1_state = 0;
            text(' ');
            t.ene3b = true;
            text(' ');
            if (s.round === 7) {
              s.cs1_killedby = s.enemy1;
            }
            text(' ');
            if (s.round === 8) {
              s.cs1_killedby = s.enemy2;
            }
            text(' ');
            if (s.round === 9) {
              s.cs1_killedby = s.enemy3;
            }
            text(' ');
            if (s.round === 10) {
              s.cs1_killedby = s.enemy4;
            }
            text(' ');
            if (s.round === 11) {
              s.cs1_killedby = s.enemy5;
            }
            text(' ');
            s.shewashit = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.event3 === true) {
          text(' ');
          if (s.cs2_armor === 'padded') {
            t.soak = 5;
          }
          text(' ');
          if (s.cs2_armor === 'leather') {
            t.soak = 10;
          }
          text(' ');
          if (s.cs2_armor === 'hleather') {
            t.soak = 14;
          }
          text(' ');
          if (s.cs2_armor === 'combat') {
            t.soak = 21;
          }
          text(' ');
          if (s.cs2_armor === 'weave') {
            t.soak = 23;
          }
          text(' ');
          if (s.cs2_armor === 'duraplate') {
            t.soak = 35;
          }
          text(' ');
          if (s.cs2_armor === 'stealth') {
            t.soak = 17;
          }
          text(' ');
          if (s.cs2_armor === 'hulc') {
            t.soak = 50;
          }
          text(' ');
          if (s.cs2_armor === 'wega') {
            t.soak = 43;
          }
          text(' ');
          if (s.cs2_armor === 'natural') {
            t.soak = 2;
          }
          text(' ');
          if (s.cs2_armor === 'aet') {
            t.soak = 25;
          }
          text(' ');
          if (t.ap === true && t.soak >= 9) {
            s.damage += 1;
          }
          text(' ');
          if (t.ap === true && t.soak >= 14) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && t.soak >= 25) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && t.soak >= 35) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && t.soak >= 45) {
            s.damage += 3;
          }
          text(' ');
          if (s.equipped === 'psi') {
            t.soak = 0;
          }
          text(' ');
          t.ene3 = s.damage;
          text(' ');
          t.ene4 = t.soak;
          text(' ');
          if (t.soak === undefined) {
            t.ene4 = 0;
          }
          text(' ');
          if (t.soak >= 1) {
            text(' ');
            s.damage -= t.soak;
            text(' ');
            t.ene5 = s.damage;
            text(' ');
            if (s.damage <= 0) {
            }
            text(' ');
            if (s.damage >= 1) {
            }
            text(' ');
          }
          text(' ');
          if (s.damage >= 1) {
            s.cs2_health -= s.damage;
          }
          text(' ');
          if (s.cs2_health <= 0) {
            text(' ');
            s.cs2_state = 0;
            text(' ');
            t.ene3b = true;
            text(' ');
            if (s.round === 7) {
              s.cs2_killedby = s.enemy1;
            }
            text(' ');
            if (s.round === 8) {
              s.cs2_killedby = s.enemy2;
            }
            text(' ');
            if (s.round === 9) {
              s.cs2_killedby = s.enemy3;
            }
            text(' ');
            if (s.round === 10) {
              s.cs2_killedby = s.enemy4;
            }
            text(' ');
            if (s.round === 11) {
              s.cs2_killedby = s.enemy5;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.event4 === true) {
          text(' ');
          if (s.cs3_armor === 'padded') {
            t.soak = 5;
          }
          text(' ');
          if (s.cs3_armor === 'leather') {
            t.soak = 10;
          }
          text(' ');
          if (s.cs3_armor === 'hleather') {
            t.soak = 14;
          }
          text(' ');
          if (s.cs3_armor === 'combat') {
            t.soak = 21;
          }
          text(' ');
          if (s.cs3_armor === 'weave') {
            t.soak = 23;
          }
          text(' ');
          if (s.cs3_armor === 'duraplate') {
            t.soak = 35;
          }
          text(' ');
          if (s.cs3_armor === 'stealth') {
            t.soak = 17;
          }
          text(' ');
          if (s.cs3_armor === 'hulc') {
            t.soak = 50;
          }
          text(' ');
          if (s.cs3_armor === 'wega') {
            t.soak = 43;
          }
          text(' ');
          if (s.cs3_armor === 'natural') {
            t.soak = 2;
          }
          text(' ');
          if (s.cs3_armor === 'aet') {
            t.soak = 25;
          }
          text(' ');
          if (s.equipped === 'psi') {
            t.soak = 0;
          }
          text(' ');
          if (t.ap === true && t.soak >= 9) {
            s.damage += 1;
          }
          text(' ');
          if (t.ap === true && t.soak >= 14) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && t.soak >= 25) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && t.soak >= 35) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && t.soak >= 45) {
            s.damage += 3;
          }
          text(' ');
          t.ene3 = s.damage;
          text(' ');
          t.ene4 = t.soak;
          text(' ');
          if (t.soak === undefined) {
            t.ene4 = 0;
          }
          text(' ');
          if (t.soak >= 1) {
            text(' ');
            s.damage -= t.soak;
            text(' ');
            t.ene5 = s.damage;
            text(' ');
          }
          text(' ');
          if (s.damage >= 1) {
            s.cs3_health -= s.damage;
          }
          text(' ');
          if (s.cs3_health <= 0) {
            text(' ');
            s.cs3_state = 0;
            text(' ');
            t.ene3b = true;
            text(' ');
            if (s.round === 7) {
              s.cs3_killedby = s.enemy1;
            }
            text(' ');
            if (s.round === 8) {
              s.cs3_killedby = s.enemy2;
            }
            text(' ');
            if (s.round === 9) {
              s.cs3_killedby = s.enemy3;
            }
            text(' ');
            if (s.round === 10) {
              s.cs3_killedby = s.enemy4;
            }
            text(' ');
            if (s.round === 11) {
              s.cs3_killedby = s.enemy5;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.event5 === true) {
          text(' ');
          if (s.cs4_armor === 'padded') {
            t.soak = 5;
          }
          text(' ');
          if (s.cs4_armor === 'leather') {
            t.soak = 10;
          }
          text(' ');
          if (s.cs4_armor === 'hleather') {
            t.soak = 14;
          }
          text(' ');
          if (s.cs4_armor === 'combat') {
            t.soak = 21;
          }
          text(' ');
          if (s.cs4_armor === 'weave') {
            t.soak = 23;
          }
          text(' ');
          if (s.cs4_armor === 'duraplate') {
            t.soak = 35;
          }
          text(' ');
          if (s.cs4_armor === 'stealth') {
            t.soak = 17;
          }
          text(' ');
          if (s.cs4_armor === 'hulc') {
            t.soak = 50;
          }
          text(' ');
          if (s.cs4_armor === 'wega') {
            t.soak = 43;
          }
          text(' ');
          if (s.cs4_armor === 'natural') {
            t.soak = 2;
          }
          text(' ');
          if (s.cs4_armor === 'aet') {
            t.soak = 25;
          }
          text(' ');
          if (s.equipped === 'psi') {
            t.soak = 0;
          }
          text(' ');
          if (t.ap === true && t.soak >= 9) {
            s.damage += 1;
          }
          text(' ');
          if (t.ap === true && t.soak >= 14) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && t.soak >= 25) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && t.soak >= 35) {
            s.damage += 2;
          }
          text(' ');
          if (t.ap === true && t.soak >= 45) {
            s.damage += 3;
          }
          text(' ');
          t.ene3 = s.damage;
          text(' ');
          t.ene4 = t.soak;
          text(' ');
          if (t.soak === undefined) {
            t.ene4 = 0;
          }
          text(' ');
          if (t.soak >= 1) {
            text(' ');
            s.damage -= t.soak;
            text(' ');
            t.ene5 = s.damage;
            text(' ');
          }
          text(' ');
          if (s.damage >= 1) {
            s.cs4_health -= s.damage;
          }
          text(' ');
          if (s.cs4_health <= 0) {
            text(' ');
            s.cs4_state = 0;
            text(' ');
            t.ene3b = true;
            text(' ');
            if (s.round === 7) {
              s.cs4_killedby = s.enemy1;
            }
            text(' ');
            if (s.round === 8) {
              s.cs4_killedby = s.enemy2;
            }
            text(' ');
            if (s.round === 9) {
              s.cs4_killedby = s.enemy3;
            }
            text(' ');
            if (s.round === 10) {
              s.cs4_killedby = s.enemy4;
            }
            text(' ');
            if (s.round === 11) {
              s.cs4_killedby = s.enemy5;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text('  ');
      }
      text(' ');
    }
    text(' ');
    if (
      s.enemy1_state <= 0 &&
      s.enemy2_state <= 0 &&
      s.enemy3_state <= 0 &&
      s.enemy4_state <= 0 &&
      s.enemy5_state <= 0
    ) {
      html('<br><br><br><div class="tex10px"><br></div>');
      el('div', { class: 'blink_me' }, () => {
        image(s.imgpath + 'Combat/vic.png');
      });
      s.action = 99;
    }
    text(' ');
    if (s.masterhealth <= 0 && s.cs1_state <= 0 && s.cs2_state <= 0 && s.cs3_state <= 0 && s.cs4_state <= 0) {
      html('<br><br><br><div class="tex10px"><br></div>');
      el('div', { class: 'blink_me' }, () => {
        image(s.imgpath + 'Combat/def.png');
      });
      s.action = 100;
    }
    text(' ');
  }
  text(' ');
  if (s.enemy1_soak < 0) {
    s.enemy1_soak = 0;
  }
  text(' ');
  if (s.enemy2_soak < 0) {
    s.enemy2_soak = 0;
  }
  text(' ');
  if (s.enemy3_soak < 0) {
    s.enemy3_soak = 0;
  }
  text(' ');
  if (s.enemy4_soak < 0) {
    s.enemy4_soak = 0;
  }
  text(' ');
  if (s.enemy5_soak < 0) {
    s.enemy5_soak = 0;
  }
  text(' ');
  if (s.round === 1) {
    t.fo1 = s.pcFirstName;
  }
  text(' ');
  if (s.round === 2) {
    t.fo1 = s.cs1_name;
  }
  text(' ');
  if (s.round === 3) {
    t.fo1 = s.cs2_name;
  }
  text(' ');
  if (s.round === 4) {
    t.fo1 = s.cs3_name;
  }
  text(' ');
  if (s.round === 5) {
    t.fo1 = s.cs4_name;
  }
  text(' ');
  t.fo1b = s.chance;
  text(' ');
  if (s.calc === 1) {
    t.fo = s.enemy1;
  }
  text(' ');
  if (s.calc === 2) {
    t.fo = s.enemy2;
  }
  text(' ');
  if (s.calc === 3) {
    t.fo = s.enemy3;
  }
  text(' ');
  if (s.calc === 4) {
    t.fo = s.enemy4;
  }
  text(' ');
  if (s.calc === 5) {
    t.fo = s.enemy5;
  }
  text(' ');
  if (s.calc === 6) {
    t.fo = s.enemy6;
  }
  text(' ');
  if (t.fo4 < 0) {
    t.fo4 = 0;
  }
  text(' ');
  if (t.fo === 'FORTIFICATION') {
    text(' ');
    t.gateoverride = true;
    text(' ');
  }
  text('  ');
  if (s.fo1 === undefined) {
    text(' ');
    s.fo1 = t.fo + ' is hit by ' + t.fo2 + ' damage ' + '(Armor Soaks ' + t.fo3 + ' points).';
    text('   ');
    if (t.fo3 >= 1) {
      text(' ');
      s.fo1 = s.fo1 + ' Final damage: ' + t.fo4 + '.';
      text(' ');
    }
    text('  ');
    if (t.fo3b >= 1) {
      s.fo1 = s.fo1 + ' (Armor condition: -' + t.fo3b + ').';
    }
    text('  ');
    if (t.gateoverride === true) {
      text(' ');
      s.fo1 = s.fo1 + ' (Remaining Durability: ' + s.enemy6_health + ').';
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      s.fo1 = t.fo1 + ' fails to hit ' + t.fo + ' (chance: ' + t.fo1b + ')!';
      text(' ');
    }
    text('  ');
    if (t.fo6 === true) {
      s.fo1inc = true;
    }
    text('  ');
    if (t.fo7 === true) {
      s.fo1dead = true;
    }
    text('   ');
  } else if (s.fo2 === undefined) {
    text(' ');
    s.fo2 = t.fo + ' is hit by ' + t.fo2 + ' damage ' + '(Armor Soaks ' + t.fo3 + ' points).';
    text('   ');
    if (t.fo3 >= 1) {
      text(' ');
      s.fo2 = s.fo2 + ' Final damage: ' + t.fo4 + '.';
      text(' ');
    }
    text('  ');
    if (t.fo3b >= 1) {
      s.fo2 = s.fo2 + ' (Armor condition: -' + t.fo3b + ').';
    }
    text('  ');
    if (t.gateoverride === true) {
      text(' ');
      s.fo2 = s.fo2 + ' (Remaining Durability: ' + s.enemy6_health + ').';
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      s.fo2 = t.fo1 + ' fails to hit ' + t.fo + ' (chance: ' + t.fo1b + ')!';
      text(' ');
    }
    text('  ');
    if (t.fo6 === true) {
      s.fo2inc = true;
    }
    text('  ');
    if (t.fo7 === true) {
      s.fo2dead = true;
    }
    text('   ');
  } else if (s.fo3 === undefined) {
    text(' ');
    s.fo3 = t.fo + ' is hit by ' + t.fo2 + ' damage ' + '(Armor Soaks ' + t.fo3 + ' points).';
    text('   ');
    if (t.fo3 >= 1) {
      text(' ');
      s.fo3 = s.fo3 + ' Final damage: ' + t.fo4 + '.';
      text(' ');
    }
    text('  ');
    if (t.fo3b >= 1) {
      s.fo3 = s.fo3 + ' (Armor condition: -' + t.fo3b + ').';
    }
    text('  ');
    if (t.gateoverride === true) {
      text(' ');
      s.fo3 = s.fo3 + ' (Remaining Durability: ' + s.enemy6_health + ').';
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      s.fo3 = t.fo1 + ' fails to hit ' + t.fo + ' (chance: ' + t.fo1b + ')!';
      text(' ');
    }
    text('  ');
    if (t.fo6 === true) {
      s.fo3inc = true;
    }
    text('  ');
    if (t.fo7 === true) {
      s.fo3dead = true;
    }
    text('   ');
  } else if (s.fo4 === undefined) {
    text(' ');
    s.fo4 = t.fo + ' is hit by ' + t.fo2 + ' damage ' + '(Armor Soaks ' + t.fo3 + ' points).';
    text('   ');
    if (t.fo3 >= 1) {
      text(' ');
      s.fo4 = s.fo4 + ' Final damage: ' + t.fo4 + '.';
      text(' ');
    }
    text('  ');
    if (t.fo3b >= 1) {
      s.fo4 = s.fo4 + ' (Armor condition: -' + t.fo3b + ').';
    }
    text('  ');
    if (t.gateoverride === true) {
      text(' ');
      s.fo4 = s.fo4 + ' (Remaining Durability: ' + s.enemy6_health + ').';
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      s.fo4 = t.fo1 + ' fails to hit ' + t.fo + ' (chance: ' + t.fo1b + ')!';
      text(' ');
    }
    text('  ');
    if (t.fo6 === true) {
      s.fo4inc = true;
    }
    text('  ');
    if (t.fo7 === true) {
      s.fo4dead = true;
    }
    text('   ');
  } else if (s.fo5 === undefined) {
    text(' ');
    s.fo5 = t.fo + ' is hit by ' + t.fo2 + ' damage ' + '(Armor Soaks ' + t.fo3 + ' points).';
    text('   ');
    if (t.fo3 >= 1) {
      text(' ');
      s.fo5 = s.fo5 + ' Final damage: ' + t.fo4 + '.';
      text(' ');
    }
    text('  ');
    if (t.fo3b >= 1) {
      s.fo5 = s.fo5 + ' (Armor condition: -' + t.fo3b + ').';
    }
    text('  ');
    if (t.gateoverride === true) {
      text(' ');
      s.fo5 = s.fo5 + ' (Remaining Durability: ' + s.enemy6_health + ').';
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      s.fo5 = t.fo1 + ' fails to hit ' + t.fo + ' (chance: ' + t.fo1b + ')!';
      text(' ');
    }
    text('  ');
    if (t.fo6 === true) {
      s.fo5inc = true;
    }
    text('  ');
    if (t.fo7 === true) {
      s.fo5dead = true;
    }
    text(' ');
  }
  text('    ');
  if (s.round === 7 && s.enemy1_health >= 1) {
    text(' ');
    s.ene1 = t.ene + ' hits ' + t.ene2 + ' with ' + t.ene3 + ' damage ' + '(Armor Soaks ' + t.ene4 + ' points).';
    text('   ');
    if (t.ene5 >= 1) {
      text(' ');
      s.ene1 = s.ene1 + ' Final damage: ' + t.ene5 + '.';
      text(' ');
    }
    text('  ');
    if (s.event1 === true && t.ene4b >= 1) {
      s.ene1 = s.ene1 + ' (Armor condition: -' + t.ene4b + ').';
    }
    text('  ');
    if (t.ene3b === true) {
      s.ene1inc = true;
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      s.ene1 = s.enemy1 + ' fails to hit ' + t.ene2 + '!';
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.round === 8 && s.enemy2_health >= 1) {
    text(' ');
    s.ene2 = t.ene + ' hits ' + t.ene2 + ' with ' + t.ene3 + ' damage ' + '(Armor Soaks ' + t.ene4 + ' points).';
    text('   ');
    if (t.ene5 >= 1) {
      text(' ');
      s.ene2 = s.ene2 + ' Final damage: ' + t.ene5 + '.';
      text(' ');
    }
    text('  ');
    if (s.event1 === true && t.ene4b >= 1) {
      s.ene2 = s.ene2 + ' (Armor condition: -' + t.ene4b + ').';
    }
    text('  ');
    if (t.ene3b === true) {
      s.ene2inc = true;
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      s.ene2 = s.enemy2 + ' fails to hit ' + t.ene2 + '!';
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.round === 9 && s.enemy3_health >= 1) {
    text(' ');
    s.ene3 = t.ene + ' hits ' + t.ene2 + ' with ' + t.ene3 + ' damage ' + '(Armor Soaks ' + t.ene4 + ' points).';
    text('   ');
    if (t.ene5 >= 1) {
      text(' ');
      s.ene3 = s.ene3 + ' Final damage: ' + t.ene5 + '.';
      text(' ');
    }
    text('  ');
    if (s.event1 === true && t.ene4b >= 1) {
      s.ene3 = s.ene3 + ' (Armor condition: -' + t.ene4b + ').';
    }
    text('  ');
    if (t.ene3b === true) {
      s.ene3inc = true;
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      s.ene3 = s.enemy3 + ' fails to hit ' + t.ene2 + '!';
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.round === 10 && s.enemy4_health >= 1) {
    text(' ');
    s.ene4 = t.ene + ' hits ' + t.ene2 + ' with ' + t.ene3 + ' damage ' + '(Armor Soaks ' + t.ene4 + ' points).';
    text('   ');
    if (t.ene5 >= 1) {
      text(' ');
      s.ene4 = s.ene4 + ' Final damage: ' + t.ene5 + '.';
      text(' ');
    }
    text('  ');
    if (s.event1 === true && t.ene4b >= 1) {
      s.ene4 = s.ene4 + ' (Armor condition: -' + t.ene4b + ').';
    }
    text('  ');
    if (t.ene3b === true) {
      s.ene4inc = true;
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      s.ene4 = s.enemy4 + ' fails to hit ' + t.ene2 + '!';
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.round === 11 && s.enemy5_health >= 1) {
    text(' ');
    s.ene5 = t.ene + ' hits ' + t.ene2 + ' with ' + t.ene3 + ' damage ' + '(Armor Soaks ' + t.ene4 + ' points).';
    text('   ');
    if (t.ene5 >= 1) {
      text(' ');
      s.ene5 = s.ene5 + ' Final damage: ' + t.ene5 + '.';
      text(' ');
    }
    text('  ');
    if (s.event1 === true && t.ene4b >= 1) {
      s.ene5 = s.ene5 + ' (Armor condition: -' + t.ene4b + ').';
    }
    text('  ');
    if (t.ene3b === true) {
      s.ene5inc = true;
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      s.ene5 = s.enemy5 + ' fails to hit ' + t.ene2 + '!';
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.fo6 === true) {
    text(' ');
    t.checkmanraise = true;
    text(' ');
    t.manraise = random(1, 10);
    text(' ');
    for (t.manr of values(s.npc)) {
      text(' ');
      if (t.actnpc === t.manr.actnpc && t.manraise <= 5) {
        text(' ');
        if (t.manr.traitman === undefined) {
          t.manr.traitman = 0;
        }
        text(' ');
        if (t.manr.traitman <= 99) {
          t.manr.traitman += 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.combat === 47 && s.raanaLaraRoute === 'duel_second' && s.dd === 1) {
    text(' ');
    setup.raanaLaraResolveCombatKO_V1671();
    text(' ');
  }
  text('  ');
  if (t.killeden >= 0) {
    text(' ');
    for (t.killed of values(s.npc)) {
      text(' ');
      if (t.killed.actnpc === t.killeden) {
        text(' ');
        t.killed.killed += 1;
        text('   ');
        if (t.killed.raanaVeraKestrel === true && t.killed.raanaEvilBitch === true) {
          text('     ');
          if (s.foslots.slot1 >= 0 && t.killeden === s.cs1_actnpc) {
            text('         ');
            s.cs1_aff += 1;
            s.cs1_happiness += 1;
            text('     ');
          } else if (s.foslots.slot2 >= 0 && t.killeden === s.cs2_actnpc) {
            text('         ');
            s.cs2_aff += 1;
            s.cs2_happiness += 1;
            text('     ');
          } else if (s.foslots.slot3 >= 0 && t.killeden === s.cs3_actnpc) {
            text('         ');
            s.cs3_aff += 1;
            s.cs3_happiness += 1;
            text('     ');
          } else if (s.foslots.slot4 >= 0 && t.killeden === s.cs4_actnpc) {
            text('         ');
            s.cs4_aff += 1;
            s.cs4_happiness += 1;
            text('     ');
          } else {
            text('         ');
            t.killed.masterlove += 1;
            t.killed.happiness += 1;
            text('     ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.inmelee === true) {
      text(' ');
      if (t.killeden === s.cs1_actnpc) {
        s.cs1_killedmelee += 1;
      }
      text(' ');
      if (t.killeden === s.cs2_actnpc) {
        s.cs2_killedmelee += 1;
      }
      text(' ');
      if (t.killeden === s.cs3_actnpc) {
        s.cs3_killedmelee += 1;
      }
      text(' ');
      if (t.killeden === s.cs4_actnpc) {
        s.cs4_killedmelee += 1;
      }
      text(' ');
    } else {
      text(' ');
      if (t.killeden === s.cs1_actnpc) {
        s.cs1_killed += 1;
      }
      text(' ');
      if (t.killeden === s.cs2_actnpc) {
        s.cs2_killed += 1;
      }
      text(' ');
      if (t.killeden === s.cs3_actnpc) {
        s.cs3_killed += 1;
      }
      text(' ');
      if (t.killeden === s.cs4_actnpc) {
        s.cs4_killed += 1;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.killeden === -99) {
    text(' ');
    s.mckilled += 1;
    text(' ');
    s.mckillednow += 1;
    text(' ');
    if (t.inmelee === true) {
      text(' ');
      s.mckilledmelee += 1;
      text(' ');
    } else {
      text(' ');
      s.mckilledranged += 1;
      text(' ');
    }
    text(' ');
  }
}
