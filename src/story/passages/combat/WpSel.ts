// Migrated from Twine passage "WpSel" (tags: nobr).
import { el, image, imageLink, s, t, text } from '../../api';

export const meta = { name: 'WpSel', tags: ['nobr'] };

export default function p_WpSel() {
  el('div', { class: 'scale50' }, () => {
    if (s.activeweapon === t.weapon) {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + 'Weapons/' + t.weapon + '.png');
      });
    } else {
      text(' ');
      imageLink(s.imgpath + 'Weapons/' + t.weapon + '.png', 'NewCombatSimulator', () => {
        s.activeweapon = t.weapon;
        s.equipped = t.weapon;
      });
      text(' ');
    }
  });
  if (s.round === 1) {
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
      s.meleeequip = true;
      s.rangedequip = false;
    } else {
      s.rangedequip = true;
      s.meleeequip = false;
    }
    text(' ');
  }
}
