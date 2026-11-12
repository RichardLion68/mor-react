// Migrated from Twine passage "EnemyInfo" (tags: nobr).
import { el, html, s, show, t, text } from '../../api';

export const meta = { name: 'EnemyInfo', tags: ['nobr'] };

export default function p_EnemyInfo() {
  if (t.enemy1pic === true) {
    text(' ');
    t.down = 0;
    text(' ');
    t.show0 = s.enemy1;
    text(' ');
    t.show = s.enemy1_weapon;
    text(' ');
    t.show3 = s.enemy1_armor;
    text(' ');
    t.posi = s.enemy1_pos;
    text(' ');
    if (s.enemy1_taken === 1) {
      t.down = 1;
    }
    text(' ');
  }
  if (t.enemy2pic === true) {
    text(' ');
    t.down = 0;
    text(' ');
    t.show0 = s.enemy2;
    text(' ');
    t.show = s.enemy2_weapon;
    text(' ');
    t.show3 = s.enemy2_armor;
    text(' ');
    t.posi = s.enemy2_pos;
    text(' ');
    if (s.enemy2_taken === 1) {
      t.down = 1;
    }
    text(' ');
  }
  if (t.enemy3pic === true) {
    text(' ');
    t.down = 0;
    text(' ');
    t.show0 = s.enemy3;
    text(' ');
    t.show = s.enemy3_weapon;
    text(' ');
    t.show3 = s.enemy3_armor;
    text(' ');
    t.posi = s.enemy3_pos;
    text(' ');
    if (s.enemy3_taken === 1) {
      t.down = 1;
    }
    text(' ');
  }
  if (t.enemy4pic === true) {
    text(' ');
    t.down = 0;
    text(' ');
    t.show0 = s.enemy4;
    text(' ');
    t.show = s.enemy4_weapon;
    text(' ');
    t.show3 = s.enemy4_armor;
    text(' ');
    t.posi = s.enemy4_pos;
    text(' ');
    if (s.enemy4_taken === 1) {
      t.down = 1;
    }
    text(' ');
  }
  if (t.enemy5pic === true) {
    text(' ');
    t.down = 0;
    text(' ');
    t.show0 = s.enemy5;
    text(' ');
    t.show = s.enemy5_weapon;
    text(' ');
    t.show3 = s.enemy5_armor;
    text(' ');
    t.posi = s.enemy5_pos;
    text(' ');
    if (s.enemy5_taken === 1) {
      t.down = 1;
    }
    text(' ');
  }
  if (t.show === 'none') {
    t.fshow = 'None';
  }
  if (t.show === 'crossbow') {
    t.fshow = 'Crossbow';
  }
  if (t.show === 'rifle') {
    t.fshow = 'Rifle';
  }
  if (t.show === 'pistol') {
    t.fshow = 'Pistol';
  }
  if (t.show === 'shotgun') {
    t.fshow = 'Shotgun';
  }
  if (t.show === 'automaticrifle') {
    t.fshow = 'Assault rifle';
  }
  if (t.show === 'fists') {
    t.fshow = 'Fists';
  }
  if (t.show === 'revolver') {
    t.fshow = 'Revolver';
  }
  if (t.show === 'natural') {
    t.fshow = 'Natural';
  }
  if (t.show === 'knife') {
    t.fshow = 'Knife';
  }
  if (t.show === 'sword') {
    t.fshow = 'Sword';
  }
  if (t.show === 'staff') {
    t.fshow = 'Staff';
  }
  if (t.show === 'waki') {
    t.fshow = 'Wakizashi';
  }
  if (t.show === 'sledge') {
    t.fshow = 'Sledge';
  }
  if (t.show === 'coil') {
    t.fshow = 'Coilgun';
  }
  if (t.show === 'plasma') {
    t.fshow = 'Plasma rifle';
  }
  if (t.show === 'powerkatana') {
    t.fshow = 'Katana';
  }
  if (t.show === 'hal') {
    t.fshow = 'Halberd';
  }
  if (t.show === 'prifle') {
    t.fshow = 'Pipe gun';
  }
  if (t.show === 'gsword') {
    t.fshow = 'Great sword';
  }
  if (t.show === 'rifle50') {
    t.fshow = '.50 cal Rifle';
  }
  if (t.show === 'gl') {
    t.fshow = 'G. Launcher';
  }
  if (t.show === 'cybercannon') {
    t.fshow = 'Cyber Cannon';
  }
  if (t.show === 'machine40') {
    t.fshow = 'Bofors 40mm';
  }
  if (t.show === 'tank100') {
    t.fshow = 'ZEIG 100mm';
  }
  if (t.show === 'minigun') {
    t.fshow = 'Minigun';
  }
  if (t.show === 'mal') {
    t.fshow = 'Sacred Mallet';
  }
  if (t.show === 'psi') {
    t.fshow = 'Unknown';
  }
  if (t.show === 'gaxe') {
    t.fshow = 'Great Axe';
  }
  if (t.show === 'azuk') {
    t.fshow = 'Sword of Azuk';
  }
  if (t.show === 'r55') {
    t.fshow = 'R-55 Revolver';
  }
  if (t.show === 'nspit') {
    t.fshow = 'Acid';
  }
  if (t.show3 === 'none') {
    t.ashow = 'None';
  }
  if (t.show3 === 'padded') {
    t.ashow = 'Padded';
  }
  if (t.show3 === 'leather') {
    t.ashow = 'Leather';
  }
  if (t.show3 === 'hleather') {
    t.ashow = 'H. Leather';
  }
  if (t.show3 === 'combat') {
    t.ashow = 'Combat';
  }
  if (t.show3 === 'duraplate') {
    t.ashow = 'DuraPlate';
  }
  if (t.show3 === 'weave') {
    t.ashow = 'Weave';
  }
  if (t.show3 === 'hulc') {
    t.ashow = 'H.U.L.C.';
  }
  if (t.show3 === 'wega') {
    t.ashow = 'W.E.G.A.';
  }
  if (t.show3 === 'natural') {
    t.ashow = 'Natural';
  }
  if (t.posi !== 3) {
    el('div', { class: 'targetholder3' }, () => {
      el('div', { class: 'thbox3' }, () => {
        el('div', { class: 'tex13px' }, () => {
          el('strong', {}, () => {
            text('- ');
            show(t.show0, '_show0');
            text(' -');
          });
          html('<div class="tex4px padd5side"><hr></div>');
        });
        if (t.down === 1) {
          html('<div class="tex14px padd5top"> <strong>Incapacitated!</strong> </div>');
        } else {
          el('div', { class: 'left padd10left tex11px' }, () => {
            html('<strong>Weapon:</strong> ');
            show(t.fshow, '_fshow');
            html('<br><strong>Armor:</strong> ');
            show(t.ashow, '_ashow');
          });
        }
      });
    });
  } else {
    el('div', { class: 'targetholder3' }, () => {
      el('div', { class: 'holder3cor' }, () => {
        el('div', { class: 'thbox3' }, () => {
          el('div', { class: 'tex13px' }, () => {
            el('strong', {}, () => {
              text('- ');
              show(t.show0, '_show0');
              text(' -');
            });
            html('<div class="tex4px padd5side"><hr></div>');
          });
          el('div', { class: 'left padd10left tex11px' }, () => {
            html('<strong>Weapon:</strong> ');
            show(t.fshow, '_fshow');
            html('<br><strong>Armor:</strong> ');
            show(t.ashow, '_ashow');
          });
        });
      });
    });
  }
}
