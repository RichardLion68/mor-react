// Migrated from Twine passage "NewWeapon" (tags: nobr).
import { capture, el, hovertip, image, imageLink, include, s, t, text } from '../../api';

export const meta = { name: 'NewWeapon', tags: ['nobr'] };

export default function p_NewWeapon() {
  el('div', { class: 'wppadder' }, () => {
    el('div', { class: 'nwmelee' }, () => {
      if (s.activeweapon !== 'fists') {
        hovertip('unarmed combat', () => {
          imageLink(s.imgpath + 'Weapons/nwmelee.png', 'NewCombatSimulator', () => {
            s.activeweapon = 'fists';
            s.equipped = 'fists';
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Weapons/nwmelee.png');
        });
      }
    });
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder padd40left' }, () => {
        if (s.mcwpslot1 === 0) {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + 'Weapons/empty.png');
          });
        } else {
          text(' ');
          t.weapon = s.mcwpslot1;
          text(' ');
          capture(['weapon'], () => {
            text(' ');
            include('WpSel');
            text(' ');
          });
          text(' ');
        }
      });
      el('div', { class: 'resholder' }, () => {
        if (s.mcwpslot2 === 0) {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + 'Weapons/empty.png');
          });
        } else {
          text(' ');
          t.weapon = s.mcwpslot2;
          text(' ');
          capture(['weapon'], () => {
            text(' ');
            include('WpSel');
            text(' ');
          });
          text(' ');
        }
      });
    });
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder padd40left' }, () => {
        if (s.mcwpslot3 === 0) {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + 'Weapons/empty.png');
          });
        } else {
          text(' ');
          t.weapon = s.mcwpslot3;
          text(' ');
          capture(['weapon'], () => {
            text(' ');
            include('WpSel');
            text(' ');
          });
          text(' ');
        }
      });
      el('div', { class: 'resholder' }, () => {
        if (s.mcwpslot4 === 0) {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + 'Weapons/empty.png');
          });
        } else {
          text(' ');
          t.weapon = s.mcwpslot4;
          text(' ');
          capture(['weapon'], () => {
            text(' ');
            include('WpSel');
            text(' ');
          });
          text(' ');
        }
      });
    });
  });
}
