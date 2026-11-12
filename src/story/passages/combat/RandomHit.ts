// Migrated from Twine passage "RandomHit".
import { random, s, t, text } from '../../api';

export const meta = { name: 'RandomHit', tags: [] };

export default function p_RandomHit() {
  text(' ');
  t.badass0 = 0;
  text(' ');
  t.badass1 = 0;
  text(' ');
  t.badass2 = 0;
  text(' ');
  t.badass3 = 0;
  text(' ');
  t.badass4 = 0;
  text(' ');
  if (s.masterhealth >= 1) {
    text(' ');
    if (s.mastermaxhealth <= 150) {
      t.badass0 = s.mastermaxhealth;
    } else {
      t.badass0 = 150;
    }
    text(' ');
    t.badass0 += s.ranged;
    text(' ');
    t.badass0 += s.melee;
    text(' ');
    t.badass0arm = s.armorwear;
    text(' ');
    t.badass0wep = s.activeweapon;
    text(' ');
    if (s.activeweapon === 'none') {
      t.badass0 -= 50;
    }
    text(' ');
    if (s.activeweapon === 'knife') {
      t.badass0 -= 25;
    }
    text(' ');
    if (s.activeweapon === 'pistol') {
      t.badass0 -= 10;
    }
    text(' ');
    if (s.activeweapon === 'automaticrifle') {
      t.badass0 += 50;
    }
    text(' ');
    if (s.activeweapon === 'coil') {
      t.badass0 += 70;
    }
    text(' ');
    if (s.activeweapon === 'plasma' || s.activeweapon === 'minigun') {
      t.badass0 += 100;
    }
    text(' ');
    if (s.activeweapon === 'rifle50') {
      t.badass0 += 50;
    }
    text(' ');
    if (s.activeweapon === 'gsword' || s.activeweapon === 'gaxe') {
      t.badass0 += 50;
    }
    text(' ');
    if (s.activeweapon === 'gl') {
      t.badass0 += 50;
    }
    text(' ');
    if (s.activeweapon === 'cybercannon') {
      t.badass0 += 180;
    }
    text(' ');
    if (t.badass0arm !== 'hulc' && t.badass0arm !== 'duraplate' && t.badass0arm !== 'wega') {
      text(' ');
      if (t.badass0 >= 200) {
        t.badass0 += 100;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.cslot1 >= 1 && s.cs1_health >= 1) {
    text(' ');
    t.badass1 = s.cs1_maxhealth;
    text(' ');
    t.badass1 += s.cs1_ranged;
    text(' ');
    t.badass1 += s.cs1_melee;
    text(' ');
    t.badass1arm = s.cs1_armor;
    text(' ');
    t.badass1wep = s.cs1_rweapon;
    text(' ');
    t.tempwp = s.cs1_rweapon;
    text(' ');
    if (s.cs1_traitstealth >= 90) {
      t.badass1 -= 300;
    }
    text(' ');
    if (s.cs1_rweapon === 'crossbow') {
      t.badass1 -= 30;
    }
    text(' ');
    if (s.cs1_rweapon === 'pistol') {
      t.badass1 -= 10;
    }
    text(' ');
    if (s.cs1_rweapon === 'automaticrifle') {
      t.badass1 += 50;
    }
    text(' ');
    if (s.cs1_rweapon === 'coil') {
      t.badass1 += 70;
    }
    text(' ');
    if (s.cs1_rweapon === 'plasma' || s.cs1_rweapon === 'minigun') {
      t.badass1 += 100;
    }
    text(' ');
    if (s.cs1_rweapon === 'rifle50') {
      t.badass1 += 50;
    }
    text(' ');
    if (s.cs1_rweapon === 'gl') {
      t.badass1 += 50;
    }
    text(' ');
    if (s.cs1_rweapon === 'cybercannon') {
      t.badass1 += 180;
    }
    text(' ');
    if (s.cs1_mweapon === 'gsword' || s.cs1_mweapon === 'gaxe') {
      t.badass1 += 50;
    }
    text(' ');
    if (t.badass1arm !== 'hulc' && t.badass1arm !== 'duraplate' && t.badass1arm !== 'wega') {
      text(' ');
      if (t.badass1 >= 200) {
        t.badass1 += 100;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.cslot2 >= 1 && s.cs2_health >= 1) {
    text(' ');
    t.badass2 = s.cs2_maxhealth;
    text(' ');
    t.badass2 += s.cs2_ranged;
    text(' ');
    t.badass2 += s.cs2_melee;
    text(' ');
    t.badass2arm = s.cs2_armor;
    text(' ');
    t.badass2wep = s.cs2_rweapon;
    text(' ');
    t.tempwp = s.cs2_rweapon;
    text(' ');
    if (s.cs2_traitstealth >= 90) {
      t.badass2 -= 300;
    }
    text(' ');
    if (s.cs2_rweapon === 'crossbow') {
      t.badass2 -= 30;
    }
    text(' ');
    if (s.cs2_rweapon === 'pistol') {
      t.badass2 -= 10;
    }
    text(' ');
    if (s.cs2_rweapon === 'automaticrifle') {
      t.badass2 += 50;
    }
    text(' ');
    if (s.cs2_rweapon === 'coil') {
      t.badass2 += 70;
    }
    text(' ');
    if (s.cs2_rweapon === 'plasma' || s.cs2_rweapon === 'minigun') {
      t.badass2 += 100;
    }
    text(' ');
    if (s.cs2_rweapon === 'rifle50') {
      t.badass2 += 50;
    }
    text(' ');
    if (s.cs2_rweapon === 'gl') {
      t.badass2 += 50;
    }
    text(' ');
    if (s.cs2_rweapon === 'cybercannon') {
      t.badass2 += 180;
    }
    text(' ');
    if (s.cs2_mweapon === 'gsword' || s.cs2_mweapon === 'gaxe') {
      t.badass2 += 50;
    }
    text(' ');
    if (t.badass2arm !== 'hulc' && t.badass2arm !== 'duraplate' && t.badass2arm !== 'wega') {
      text(' ');
      if (t.badass2 >= 200) {
        t.badass2 += 100;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.cslot3 >= 1 && s.cs3_health >= 1) {
    text(' ');
    t.badass3 = s.cs3_maxhealth;
    text(' ');
    t.badass3 += s.cs3_ranged;
    text(' ');
    t.badass3 += s.cs3_melee;
    text(' ');
    t.badass3arm = s.cs3_armor;
    text(' ');
    t.badass3wep = s.cs3_rweapon;
    text(' ');
    t.tempwp = s.cs3_rweapon;
    text(' ');
    if (s.cs3_traitstealth >= 90) {
      t.badass3 -= 300;
    }
    text(' ');
    if (s.cs3_rweapon === 'crossbow') {
      t.badass3 -= 30;
    }
    text(' ');
    if (s.cs3_rweapon === 'pistol') {
      t.badass3 -= 10;
    }
    text(' ');
    if (s.cs3_rweapon === 'automaticrifle') {
      t.badass3 += 50;
    }
    text(' ');
    if (s.cs3_rweapon === 'coil') {
      t.badass3 += 70;
    }
    text(' ');
    if (s.cs3_rweapon === 'plasma' || s.cs3_rweapon === 'minigun') {
      t.badass3 += 100;
    }
    text(' ');
    if (s.cs3_rweapon === 'gl') {
      t.badass3 += 90;
    }
    text(' ');
    if (s.cs3_rweapon === 'rifle50') {
      t.badass3 += 50;
    }
    text(' ');
    if (s.cs3_rweapon === 'cybercannon') {
      t.badass3 += 180;
    }
    text(' ');
    if (s.cs3_mweapon === 'gsword' || s.cs3_mweapon === 'gaxe') {
      t.badass3 += 50;
    }
    text(' ');
    if (t.badass3arm !== 'hulc' && t.badass3arm !== 'duraplate' && t.badass3arm !== 'wega') {
      text(' ');
      if (t.badass3 >= 200) {
        t.badass3 += 100;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.cslot4 >= 1 && s.cs4_health >= 1) {
    text(' ');
    t.badass4 = s.cs4_maxhealth;
    text(' ');
    t.badass4 += s.cs4_ranged;
    text(' ');
    t.badass4 += s.cs4_melee;
    text(' ');
    t.badass4arm = s.cs4_armor;
    text(' ');
    t.badass4wep = s.cs4_rweapon;
    text(' ');
    t.tempwp = s.cs4_rweapon;
    text(' ');
    if (s.cs4_traitstealth >= 90) {
      t.badass4 -= 300;
    }
    text(' ');
    if (s.cs4_rweapon === 'crossbow') {
      t.badass4 -= 30;
    }
    text(' ');
    if (s.cs4_rweapon === 'pistol') {
      t.badass4 -= 10;
    }
    text(' ');
    if (s.cs4_rweapon === 'automaticrifle') {
      t.badass4 += 50;
    }
    text(' ');
    if (s.cs4_rweapon === 'coil') {
      t.badass4 += 70;
    }
    text(' ');
    if (s.cs4_rweapon === 'plasma' || s.cs4_rweapon === 'minigun') {
      t.badass4 += 100;
    }
    text(' ');
    if (s.cs4_rweapon === 'gl') {
      t.badass4 += 90;
    }
    text(' ');
    if (s.cs4_rweapon === 'cybercannon') {
      t.badass4 += 180;
    }
    text(' ');
    if (s.cs4_rweapon === 'rifle50') {
      t.badass4 += 50;
    }
    text(' ');
    if (s.cs4_mweapon === 'gsword' || s.cs4_mweapon === 'gaxe') {
      t.badass4 += 50;
    }
    text(' ');
    if (t.badass4arm !== 'hulc' && t.badass4arm !== 'duraplate' && t.badass4arm !== 'wega') {
      text(' ');
      if (t.badass4 >= 200) {
        t.badass4 += 100;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  s.randomroll = random(1, 5);
  text(' ');
  s.event1 = false;
  text(' ');
  s.event2 = false;
  text(' ');
  s.event3 = false;
  text(' ');
  s.event4 = false;
  text(' ');
  s.event5 = false;
  text(' ');
  if (s.round >= 6) {
    s.enemyhits = true;
  }
  text(' ');
  if (s.combat === 145 && s.mobfight >= 6) {
    t.advfight = true;
  }
  text(' ');
  if (s.combat === 199 && (s.neen === 19 || s.neen === 20)) {
    t.advfight = true;
  }
  text(' ');
  if (s.combat === 175) {
    text(' ');
    if (s.pallen === 4 || s.pallen === 7) {
      text(' ');
      t.advfight = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (
    s.combat === 114 ||
    s.combat === 14 ||
    s.combat >= 200 ||
    s.invhold >= 50 ||
    s.combat === 133 ||
    t.advfight === true ||
    s.combat === 146 ||
    s.combat === 165
  ) {
    text(' ');
    if (
      t.badass0 >= 1 &&
      t.badass0 > t.badass1 &&
      t.badass0 > t.badass2 &&
      t.badass0 > t.badass3 &&
      t.badass0 > t.badass4
    ) {
      s.event1 = true;
      t.stop = true;
    }
    text(' ');
    if (
      t.badass1 >= 1 &&
      t.badass1 > t.badass2 &&
      t.badass1 > t.badass3 &&
      t.badass1 > t.badass4 &&
      t.badass1 > t.badass0
    ) {
      s.event2 = true;
      t.stop = true;
    }
    text(' ');
    if (
      t.badass2 >= 1 &&
      t.badass2 > t.badass1 &&
      t.badass2 > t.badass3 &&
      t.badass2 > t.badass4 &&
      t.badass2 > t.badass0
    ) {
      s.event3 = true;
      t.stop = true;
    }
    text(' ');
    if (
      t.badass3 >= 1 &&
      t.badass3 > t.badass1 &&
      t.badass3 > t.badass2 &&
      t.badass3 > t.badass4 &&
      t.badass3 > t.badass0
    ) {
      s.event4 = true;
      t.stop = true;
    }
    text(' ');
    if (
      t.badass4 >= 1 &&
      t.badass4 > t.badass1 &&
      t.badass4 > t.badass2 &&
      t.badass4 > t.badass3 &&
      t.badass4 > t.badass0
    ) {
      s.event5 = true;
      t.stop = true;
    }
    text(' ');
    if (s.equipped === 'knife' || s.equipped === 'sword' || s.equipped === 'fists') {
      text(' ');
      delete t.stop;
      text(' ');
      s.event1 = false;
      text(' ');
      s.event2 = false;
      text(' ');
      s.event3 = false;
      text(' ');
      s.event4 = false;
      text(' ');
      s.event5 = false;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.stop !== true) {
    text(' ');
    if (s.randomroll === 1) {
      s.event1 = true;
    }
    text(' ');
    if (s.randomroll === 2) {
      s.event2 = true;
    }
    text(' ');
    if (s.randomroll === 3) {
      s.event3 = true;
    }
    text(' ');
    if (s.randomroll === 4) {
      s.event4 = true;
    }
    text(' ');
    if (s.randomroll === 5) {
      s.event5 = true;
    }
    text(' ');
  }
  text(' ');
  if (s.event1 === true && s.masterhealth <= 0) {
    text(' ');
    s.event1 = false;
    text(' ');
    s.event2 = true;
    text(' ');
  }
  text(' ');
  if (s.event1 === true && s.masterhealth >= 1 && s.armorwear === 'stealth') {
    text(' ');
    s.event1 = false;
    text(' ');
    s.event2 = true;
    text(' ');
  }
  text(' ');
  if (s.event2 === true && s.cs1_state <= 0) {
    text(' ');
    s.event2 = false;
    text(' ');
    s.event3 = true;
    text(' ');
  }
  text(' ');
  if (s.event2 === true && s.cs1_state >= 1 && (s.cs1_armor === 'stealth' || s.cs1_armor === 'aet')) {
    text(' ');
    s.event2 = false;
    text(' ');
    s.event3 = true;
    text(' ');
  }
  text(' ');
  if (s.event2 === true && s.cs1_state >= 1 && s.cs1_traitstealth >= 90) {
    text(' ');
    s.event2 = false;
    text(' ');
    s.event3 = true;
    text(' ');
  }
  text(' ');
  if (s.event3 === true && s.cs2_state <= 0) {
    text(' ');
    s.event3 = false;
    text(' ');
    s.event4 = true;
    text(' ');
  }
  text(' ');
  if (s.event3 === true && s.cs2_state >= 1 && (s.cs2_armor === 'stealth' || s.cs2_armor === 'aet')) {
    text(' ');
    s.event3 = false;
    text(' ');
    s.event4 = true;
    text(' ');
  }
  text(' ');
  if (s.event3 === true && s.cs2_state >= 1 && s.cs2_traitstealth >= 90) {
    text(' ');
    s.event3 = false;
    text(' ');
    s.event4 = true;
    text(' ');
  }
  text(' ');
  if (s.event4 === true && s.cs3_state <= 0) {
    text(' ');
    s.event4 = false;
    text(' ');
    s.event5 = true;
    text(' ');
  }
  text(' ');
  if (s.event4 === true && s.cs3_state >= 1 && (s.cs3_armor === 'stealth' || s.cs3_armor === 'aet')) {
    text(' ');
    s.event4 = false;
    text(' ');
    s.event5 = true;
    text(' ');
  }
  text(' ');
  if (s.event4 === true && s.cs3_state >= 1 && s.cs3_traitstealth >= 90) {
    text(' ');
    s.event4 = false;
    text(' ');
    s.event5 = true;
    text(' ');
  }
  text(' ');
  if (s.event5 === true && s.cs4_state <= 0) {
    text(' ');
    s.event5 = false;
    text(' ');
    s.event1 = true;
    text(' ');
  }
  text(' ');
  if (s.event5 === true && s.cs4_state >= 1 && (s.cs4_armor === 'stealth' || s.cs4_armor === 'aet')) {
    text(' ');
    s.event5 = false;
    text(' ');
    s.event1 = true;
    text(' ');
  }
  text(' ');
  if (s.event5 === true && s.cs4_state >= 1 && s.cs4_traitstealth >= 90) {
    text(' ');
    s.event5 = false;
    text(' ');
    s.event1 = true;
    text(' ');
  }
  text(' ');
  if (s.event1 === true && s.masterhealth <= 0) {
    text(' ');
    s.event1 = false;
    text(' ');
    s.event2 = true;
    text(' ');
  }
  text(' ');
  if (s.event2 === true && s.cs1_state <= 0) {
    text(' ');
    s.event2 = false;
    text(' ');
    s.event3 = true;
    text(' ');
  }
  text(' ');
  if (s.event3 === true && s.cs2_state <= 0) {
    text(' ');
    s.event3 = false;
    text(' ');
    s.event4 = true;
    text(' ');
  }
  text(' ');
  if (s.event4 === true && s.cs3_state <= 0) {
    text(' ');
    s.event4 = false;
    text(' ');
    s.event5 = true;
    text(' ');
  }
  text(' ');
  if (s.event5 === true && s.cs4_state <= 0) {
    text(' ');
    s.event5 = false;
    text(' ');
    s.event1 = true;
    text(' ');
  }
}
