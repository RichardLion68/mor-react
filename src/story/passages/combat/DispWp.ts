// Migrated from Twine passage "DispWp" (tags: nobr).
import { action, el, html, popup, s, show, t, text } from '../../api';

export const meta = { name: 'DispWp', tags: ['nobr'] };

export default function p_DispWp() {
  delete t.damage;
  delete t.ap;
  delete t.name;
  if (t.slot === 'crossbow') {
    text(' ');
    t.damage = '11/15';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'Crossbow';
    text(' ');
  }
  if (t.slot === 'rifle') {
    text(' ');
    t.damage = '30/20';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = '.30-06 Rifle';
    text(' ');
  }
  if (t.slot === 'pistol') {
    text(' ');
    t.damage = '15/18';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = '9mm Pistol';
    text(' ');
  }
  if (t.slot === 'revolver') {
    text(' ');
    t.damage = '20/32';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = '.45 Revolver';
    text(' ');
  }
  if (t.slot === 'r55') {
    text(' ');
    t.damage = '35/45';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = 'R55 Revolver';
    text(' ');
  }
  if (t.slot === 'prifle') {
    text(' ');
    t.damage = '25/15';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = 'Pipe Gun';
    text(' ');
  }
  if (t.slot === 'shotgun') {
    text(' ');
    t.damage = '12/26';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'Shotgun';
    text(' ');
  }
  if (t.slot === 'automaticrifle') {
    text(' ');
    t.damage = '38';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = 'Automatic Rifle';
    text(' ');
  }
  if (t.slot === 'rifle50') {
    text(' ');
    t.damage = '45/30';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = '.50 cal Rifle';
    text(' ');
  }
  if (t.slot === 'coil') {
    text(' ');
    t.damage = '45';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = 'Coilgun';
    text(' ');
  }
  if (t.slot === 'plasma') {
    text(' ');
    t.damage = '60';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'Plasma Rifle';
    text(' ');
  }
  if (t.slot === 'gl') {
    text(' ');
    t.damage = '62*';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'G. Launcher';
    text(' ');
  }
  if (t.slot === 'minigun') {
    text(' ');
    t.damage = '85*';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = 'Minigun';
    text(' ');
  }
  if (t.slot === 'cybercannon') {
    text(' ');
    t.damage = '96';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = 'Cyber Cannon';
    text(' ');
  }
  if (t.slot === 'neme') {
    text(' ');
    t.damage = '63';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = 'Nemesis SR-C';
    text(' ');
  }
  if (t.slot === 'whipstick') {
    text(' ');
    t.damage = '5';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'Whipping Cane';
    text(' ');
  }
  if (t.slot === 'staff') {
    text(' ');
    t.damage = '9';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'Combat Staff';
    text(' ');
  }
  if (t.slot === 'ss') {
    text(' ');
    t.damage = '13';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'The Silver Sword';
    text(' ');
  }
  if (t.slot === 'knife') {
    text(' ');
    t.damage = '7';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'Combat Knife';
    text(' ');
  }
  if (t.slot === 'sword') {
    text(' ');
    t.damage = '13';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'Sword';
    text(' ');
  }
  if (t.slot === 'waki') {
    text(' ');
    t.damage = '12';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'Wakizashi';
    text(' ');
  }
  if (t.slot === 'spear') {
    text(' ');
    t.damage = '11';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'Spear';
    text(' ');
  }
  if (t.slot === 'sledge') {
    text(' ');
    t.damage = '15';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'Sledgehammer';
    text(' ');
  }
  if (t.slot === 'mal') {
    text(' ');
    if (s.mcrel.faith === 5 && s.mcrel.devotion >= 100) {
      t.damage = '50';
    } else {
      t.damage = '30';
    }
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'Sacred Mallet';
    text(' ');
  }
  if (t.slot === 'powerkatana') {
    text(' ');
    t.damage = '28';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = 'Power Katana';
    text(' ');
  }
  if (t.slot === 'dualpowerkatana') {
    text(' ');
    t.damage = '55';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = 'Dual Power Katana';
    text(' ');
  }
  if (t.slot === 'gsword') {
    text(' ');
    t.damage = '38';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = 'Great Sword';
    text(' ');
  }
  if (t.slot === 'gaxe') {
    text(' ');
    t.damage = '40';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'Great Axe';
    text(' ');
  }
  if (t.slot === 'azuk') {
    text(' ');
    t.damage = '50';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = 'Sword of Azuk';
    text(' ');
  }
  if (t.slot === 'iceblade') {
    text(' ');
    t.damage = '30';
    text(' ');
    t.ap = true;
    text(' ');
    t.name = 'Ice Dragon';
    text(' ');
  }
  if (t.slot === 'fists') {
    text(' ');
    t.damage = '0';
    text(' ');
    t.ap = false;
    text(' ');
    t.name = 'Fists';
    text(' ');
  }
  el('div', { class: 'row' }, () => {
    el('div', { class: 'wpboxname' }, () => {
      if (t.name !== undefined) {
        show(t.name, '_name');
      } else {
        html('<div class="opac"><em>Slot empty</em></div>');
      }
    });
    el('div', { class: 'wpboxnr' }, () => {
      if (t.damage !== undefined) {
        show(t.damage, '_damage');
      } else {
        text('-');
      }
    });
    el('div', { class: 'wpboxnr' }, () => {
      if (t.ap === true) {
        text('YES');
      } else {
        text('-');
      }
    });
    el('div', { class: 'removewp' }, () => {
      if (t.name !== undefined) {
        text(' ');
        action('X', () => {
          text(' ');
          if (t.pos === 1) {
            text(' ');
            t.addback = s.mcwpslot1;
            text(' ');
            s.mcwpslot1 = 0;
            text(' ');
          } else if (t.pos === 2) {
            text(' ');
            t.addback = s.mcwpslot2;
            text(' ');
            s.mcwpslot2 = 0;
            text(' ');
          } else if (t.pos === 3) {
            text(' ');
            t.addback = s.mcwpslot3;
            text(' ');
            s.mcwpslot3 = 0;
            text(' ');
          } else if (t.pos === 4) {
            text(' ');
            t.addback = s.mcwpslot4;
            text(' ');
            s.mcwpslot4 = 0;
            text(' ');
          }
          popup('ChrSheet');
        });
        text(' ');
      }
    });
  });
}
