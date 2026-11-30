// Migrated from Twine passage "GenComb" (tags: nobr).
import { s, setup, t, text, values } from '../../api';

export const meta = { name: 'GenComb', tags: ['nobr'] };

export default function p_GenComb() {
  t.nervewill = 5;
  if (s.diff >= 3) {
    t.nervewill = 25;
  }
  for (t.gencomb of values(s.npc)) {
    text(' ');
    if (t.gencomb.state >= 1 && t.gencomb.actnpc === t.actnpc) {
      text(' ');
      t.cch = 0;
      text('  ');
      t.cch_trad = 0;
      text('  ');
      t.cch_aff = 0;
      text('  ');
      t.cch_preg = 0;
      text('  ');
      t.cch_whip = 0;
      text('  ');
      t.cch_wear = 0;
      text('  ');
      t.cch_stamina = 0;
      text('  ');
      t.cch_wrongweapon = 0;
      text('  ');
      t.cch_convict = 0;
      text('  ');
      t.cch_crip = 0;
      text('  ');
      t.cch_nerve = 0;
      text('  ');
      t.cch_happiness = 0;
      text('  ');
      t.cch_iron = 0;
      text('  ');
      t.cch_traitcompany = 0;
      text('  ');
      t.cch_belt = 0;
      text('  ');
      t.cch_plug = 0;
      text('  ');
      t.cch_addict = 0;
      text('  ');
      t.cch_mis = 0;
      text('  ');
      t.inco = true;
      text('  ');
      if (t.gencomb.traitweapon >= 0) {
        t.traitweapon = t.gencomb.traitweapon;
      }
      text('  ');
      if (setup.raanaExpandedEnabledV1677('children')) {
        text(' ');
        t.raanaChildActiveSpec = setup.raanaChildSpecActiveForWeapon(t.gencomb, s.equipped);
        text(' ');
        if (t.raanaChildActiveSpec >= 1) {
          t.traitweapon = t.raanaChildActiveSpec;
        }
        text(' ');
        setup.raanaChildSpecCombatUse(t.gencomb, s.equipped);
        text(' ');
      }
      text('  ');
      delete t.raanaDualDexBonus;
      text(' ');
      if (setup.raanaExpandedEnabledV1677('katana') && s.equipped === 'dualpowerkatana') {
        text(' ');
        if (t.gencomb.dex < 100) {
          s.chance -= 25;
        }
        text(' ');
        if (t.gencomb.melee < 100) {
          s.chance -= 25;
        }
        text(' ');
        if (t.gencomb.dex >= 130) {
          t.raanaDualDexBonus = true;
        }
        text(' ');
      }
      text('  ');
      if (t.gencomb.traittrad >= 75 && (s.equipped === 'plasma' || s.equipped === 'cybercannon')) {
        s.chance -= 20;
        t.cch_trad -= 20;
      }
      text('  ');
      if (t.gencomb.pregnant >= 180) {
        text(' ');
        s.chance -= 25;
        t.cch_preg -= 25;
        text(' ');
      }
      text('  ');
      if (t.gencomb.whipmarks >= 45) {
        text(' ');
        s.chance -= 15;
        text(' ');
        t.cch_whip -= 15;
        text(' ');
      }
      text(' ');
      if (t.gencomb.whipmarks >= 100) {
        text(' ');
        s.chance -= 15;
        text(' ');
        t.cch_whip -= 15;
        text(' ');
      }
      text('  ');
      if (t.gencomb.belted >= 2) {
        text(' ');
        if (t.gencomb.pussyxp <= 119 || t.gencomb.analxp <= 199) {
          text(' ');
          s.chance -= 20;
          text(' ');
          t.cch_belt -= 20;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (t.gencomb.nightblock >= 2 && t.gencomb.analxp <= 79) {
        text(' ');
        s.chance -= 10;
        text(' ');
        t.cch_plug -= 10;
        text(' ');
      }
      text('  ');
      if (
        t.gencomb.sex === 1 &&
        t.gencomb.age >= 18 &&
        s.mctraitmis >= 100 &&
        t.gencomb.health >= t.gencomb.toughness
      ) {
        text(' ');
        s.chance -= 15;
        text(' ');
        t.cch_mis -= 15;
        text(' ');
      }
      text('  ');
      if (t.gencomb.traitman >= 30) {
        text('  ');
        t.manchance = t.gencomb.traitman / 10;
        text('   ');
        if (t.gencomb.traitman >= 100) {
          t.manchance += 5;
        }
        text('  ');
        if (t.gencomb.traitaggro <= 24 && t.gencomb.traitbrawler >= 51) {
          text(' ');
          t.manchance += 5;
          text(' ');
        }
        text('  ');
        if (t.gencomb.kind >= 75 && t.gencomb.traitbrawler >= 51) {
          text(' ');
          t.manchance += 3;
          text(' ');
        }
        text('  ');
        if (t.gencomb.traitaggro >= 75 && t.gencomb.melee <= 99) {
          text(' ');
          t.manchance -= 3;
          text(' ');
        }
        text('  ');
        if (t.gencomb.traitber >= 1) {
          text(' ');
          t.manchance -= 5;
          text(' ');
        }
        text('  ');
        if (t.gencomb.traitpure <= 24) {
          text(' ');
          t.manchance -= 3;
          text(' ');
        }
        text(' ');
        t.manchance = Math.round(t.manchance);
        text(' ');
        if (t.manchance < 0) {
          t.manchance = 0;
        }
        text(' ');
      }
      text('   ');
      if (
        t.gencomb.traitaddict >= 1 &&
        t.gencomb.traitaddictstr >= 1 &&
        t.gencomb.traitaddictgood <= 0 &&
        t.gencomb.traitaddict !== 4
      ) {
        text(' ');
        s.chance -= 35;
        text(' ');
        t.cch_addict -= 35;
        text(' ');
      }
      text('  ');
      if (
        t.gencomb.traitaddictstr >= 1 &&
        t.gencomb.traitaddictgood >= 1 &&
        (t.gencomb.traitaddict === 2 || t.gencomb.traitaddict === 3 || t.gencomb.traitaddict === 5)
      ) {
        text(' ');
        s.chance += 20;
        text(' ');
        t.cch_addict += 20;
        text(' ');
        if (t.gencomb.traitaddict === 5) {
          text('  ');
          s.chance += 10;
          text(' ');
          t.cch_addict += 10;
          text(' ');
        }
        text(' ');
      }
      text('   ');
      t.raanaWeaponDomain = setup.raanaWeaponDomain(s.equipped);
      text('  ');
      if (
        t.traitweapon === 1 &&
        t.raanaWeaponDomain === 'ranged' &&
        s.equipped !== 'revolver' &&
        s.equipped !== 'pistol' &&
        s.equipped !== 'r55'
      ) {
        text(' ');
        s.chance -= 25;
        text(' ');
        t.cch_wrongweapon -= 25;
        text(' ');
      }
      text('  ');
      if (
        t.traitweapon === 4 &&
        t.raanaWeaponDomain === 'ranged' &&
        s.equipped !== 'automaticrifle' &&
        s.equipped !== 'minigun'
      ) {
        text(' ');
        s.chance -= 25;
        text(' ');
        t.cch_wrongweapon -= 25;
        text(' ');
      }
      text('  ');
      if (
        t.traitweapon === 2 &&
        t.raanaWeaponDomain === 'ranged' &&
        s.equipped !== 'rifle' &&
        s.equipped !== 'rifle50' &&
        s.equipped !== 'prifle' &&
        s.equipped !== 'shotgun'
      ) {
        text(' ');
        s.chance -= 25;
        text(' ');
        t.cch_wrongweapon -= 25;
        text(' ');
      }
      text('  ');
      if (
        t.traitweapon === 3 &&
        t.raanaWeaponDomain === 'ranged' &&
        s.equipped !== 'coil' &&
        s.equipped !== 'plasma' &&
        s.equipped !== 'cybercannon' &&
        s.equipped !== 'neme'
      ) {
        text(' ');
        s.chance -= 25;
        text(' ');
        t.cch_wrongweapon -= 25;
        text(' ');
      }
      text('  ');
      if (
        t.traitweapon === 6 &&
        t.raanaWeaponDomain === 'melee' &&
        s.equipped !== 'sword' &&
        s.equipped !== 'waki' &&
        s.equipped !== 'powerkatana' &&
        s.equipped !== 'dualpowerkatana' &&
        s.equipped !== 'knife'
      ) {
        text(' ');
        s.chance -= 25;
        text(' ');
        t.cch_wrongweapon -= 25;
        text(' ');
      }
      text('  ');
      if (
        t.traitweapon === 8 &&
        t.raanaWeaponDomain === 'melee' &&
        s.equipped !== 'gsword' &&
        s.equipped !== 'gaxe' &&
        s.equipped !== 'azuk' &&
        s.equipped !== 'mal'
      ) {
        text(' ');
        s.chance -= 25;
        text(' ');
        t.cch_wrongweapon -= 25;
        text(' ');
      }
      text('  ');
      if (t.gencomb.happiness <= 14) {
        text(' ');
        s.chance -= 20;
        text(' ');
        t.cch_happiness -= 20;
        text(' ');
      }
      text('   ');
      for (t.compc of values(s.npc)) {
        text(' ');
        if (
          t.compc.actnpc !== t.gencomb.actnpc &&
          t.compc.dayblock === 999 &&
          t.compc.traitcompany === t.gencomb.traitcompany
        ) {
          text(' ');
          t.othercomp = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.gencomb.traitcompany !== undefined && t.gencomb.traitcompany !== 0 && t.othercomp === true) {
        text(' ');
        s.chance += 20;
        text(' ');
        t.cch_traitcompany += 20;
        text(' ');
      }
      text('  ');
      t.test22 = t.gencomb.traitiron;
      text(' ');
      if (t.gencomb.traitiron >= 1 && s.mcrel.devotion >= 100 && s.mcrel.faith === 5) {
        text(' ');
        s.chance += 10;
        text(' ');
        t.cch_iron += 10;
        text(' ');
      }
      text('  ');
      if (t.gencomb.tempstamina <= 5 && s.diff >= 3) {
        text(' ');
        t.cch_stamina -= 15;
        text(' ');
      }
      text(' ');
      if (t.gencomb.willpower <= t.nervewill && t.gencomb.ranged <= 79 && t.gencomb.melee <= 79) {
        t.cch_nerve -= 10;
      }
      text(' ');
      if (t.gencomb.masterlove >= 90) {
        t.cch_aff += 10;
      }
      text(' ');
      if (t.gencomb.status <= 1 && t.gencomb.masterlove <= 49 && t.gencomb.health >= 15) {
        t.cch_convict -= 10;
      }
      text(' ');
      if (t.gencomb.dex <= 9 || t.gencomb.str <= 9) {
        t.cch_crip -= 60;
      }
      text('  ');
      t.cch_wrongweapon = 0;
      text(' ');
      t.cch = 0;
      text('  ');
      t.cch += t.cch_trad;
      text('  ');
      t.cch += t.cch_preg;
      text(' ');
      t.cch += t.cch_aff;
      text(' ');
      t.cch += t.cch_whip;
      text(' ');
      t.cch += t.cch_wear;
      text(' ');
      t.cch += t.cch_stamina;
      text(' ');
      t.cch += t.cch_nerve;
      text(' ');
      t.cch += t.cch_wrongweapon;
      text(' ');
      t.cch += t.cch_convict;
      text(' ');
      t.cch += t.cch_crip;
      text(' ');
      t.cch += t.cch_happiness;
      text(' ');
      t.cch += t.cch_iron;
      text(' ');
      t.cch += t.cch_traitcompany;
      text(' ');
      t.cch += t.cch_belt;
      text(' ');
      t.cch += t.cch_plug;
      text(' ');
      t.cch += t.cch_addict;
      text(' ');
      t.cch += t.cch_mis;
      text(' ');
    }
    text(' ');
  }
}
