// Migrated from Twine passage "FoInfo" (tags: nobr).
import { el, html, show, t, text } from '../../api';

export const meta = { name: 'FoInfo', tags: ['nobr'] };

export default function p_FoInfo() {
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
  if (t.show === 'sledge') {
    t.fshow = 'Sledgehammer';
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
  if (t.show === 'rifle50') {
    t.fshow = '.50 cal rifle';
  }
  if (t.show === 'prifle') {
    t.fshow = 'Pipe gun';
  }
  if (t.show === 'gl') {
    t.fshow = 'G. Launcher';
  }
  if (t.show === 'machine40') {
    t.fshow = 'Bofors 40mm';
  }
  if (t.show === 'neme') {
    t.fshow = 'Nemesis SR-C';
  }
  if (t.show === 'r55') {
    t.fshow = 'R-55 Revolver';
  }
  if (t.show === 'cybercannon') {
    t.fshow = 'Cyber cannon';
  }
  if (t.show1 === 'fists') {
    t.show11 = 'Fists';
  }
  if (t.show1 === 'sledge') {
    t.show11 = 'Sledgehammer';
  }
  if (t.show1 === 'staff') {
    t.show11 = 'Staff';
  }
  if (t.show1 === 'knife') {
    t.show11 = 'Knife';
  }
  if (t.show1 === 'sword') {
    t.show11 = 'Sword';
  }
  if (t.show1 === 'whipstick') {
    t.show11 = 'Whipping cane';
  }
  if (t.show1 === 'powerkatana') {
    t.show11 = 'Power Katana';
  }
  if (t.show1 === 'dualpowerkatana') {
    t.show11 = 'Dual Power Katana';
  }
  if (t.show1 === 'gsword') {
    t.show11 = 'Great sword';
  }
  if (t.show1 === 'waki') {
    t.show11 = 'Wakizashi';
  }
  if (t.show1 === 'spear') {
    t.show11 = 'Spear';
  }
  if (t.show1 === 'iceblade') {
    t.show11 = 'Ice Dragon';
  }
  if (t.show1 === 'gaxe') {
    t.show11 = 'Great Axe';
  }
  if (t.show1 === 'azuk') {
    t.show11 = 'Sword of Azuk';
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
  if (t.show3 === 'stealth') {
    t.ashow = 'Stealth';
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
  if (t.show3 === 'aet') {
    t.ashow = 'Aetheria';
  }
  if (t.posi !== 3) {
    el('div', { class: 'targetholder4' }, () => {
      el('div', { class: 'thbox4' }, () => {
        el('div', { class: 'tex13px' }, () => {
          el('strong', {}, () => {
            text('- ');
            show(t.show0, '_show0');
            text(' -');
          });
          html('<div class="tex4px padd5side"><hr></div>');
        });
        el('div', { class: 'left padd10left tex11px' }, () => {
          html('<strong>Firearm:</strong> ');
          show(t.fshow, '_fshow');
          html('<br><strong>Melee:</strong> ');
          show(t.show11, '_show11');
          html('<br><strong>Armor:</strong> ');
          show(t.ashow, '_ashow');
        });
      });
    });
  } else {
    el('div', { class: 'targetholder4' }, () => {
      el('div', { class: 'holder4cor' }, () => {
        el('div', { class: 'thbox4' }, () => {
          el('div', { class: 'tex13px' }, () => {
            el('strong', {}, () => {
              text('- ');
              show(t.show0, '_show0');
              text(' -');
            });
            html('<div class="tex4px padd5side"><hr></div>');
          });
          el('div', { class: 'left padd10left tex11px' }, () => {
            html('<strong>Firearm:</strong> ');
            show(t.fshow, '_fshow');
            html('<br><strong>Melee:</strong> ');
            show(t.show11, '_show11');
            html('<br><strong>Armor:</strong> ');
            show(t.ashow, '_ashow');
          });
        });
      });
    });
  }
}
