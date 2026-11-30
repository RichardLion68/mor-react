// Migrated from Twine passage "SlaveSlot2".
import { el, html, include, s, showMeter, t, text } from '../../api';

export const meta = { name: 'SlaveSlot2', tags: [] };

export default function p_SlaveSlot2() {
  if (s.cs2_state >= 1) {
    t.ko = false;
    html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
    el('div', { class: 'cpic' }, () => {
      t.cposi = 2;
      t.sloty = s.cslot2;
      t.girlid = s.cs2_girlid;
      t.age = s.cs2_age;
      t.sex = s.cs2_sex;
      t.show0 = s.cs2_name;
      t.show = s.cs2_rweapon;
      t.show1 = s.cs2_mweapon;
      t.show3 = s.cs2_armor;
      t.posi = s.cs2_pos;
      t.trans = s.cs2_transformed;
      t.curhp = s.cs2_health;
      include('FoInfo');
      text(' ');
      include('FoPic');
    });
  }
  text(' ');
  if (s.cs2_state === 0) {
    html('<div class="combattex"><br><br><br><br></div>');
    el('div', { class: 'cpic' }, () => {
      t.ko = true;
      t.cposi = 2;
      t.sloty = s.cslot2;
      t.girlid = s.cs2_girlid;
      t.age = s.cs2_age;
      t.sex = s.cs2_sex;
      t.show1 = s.cs2_mweapon;
      t.show3 = s.cs2_armor;
      t.trans = s.cs2_transformed;
      t.curhp = s.cs2_health;
      include('FoPic');
    });
  }
  text(' ');
  if (s.cs2_state >= 1) {
    el('div', { class: 'meterdef' }, () => {
      html('<div class="tex5px"> <br> </div>');
      showMeter('cs2bar', s.cs2_health / s.cs2_maxhealth);
    });
    html('<div class="cnamehold"> </div>');
  }
}
