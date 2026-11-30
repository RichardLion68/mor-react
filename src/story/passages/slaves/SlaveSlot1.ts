// Migrated from Twine passage "SlaveSlot1".
import { el, html, include, s, showMeter, t, text } from '../../api';

export const meta = { name: 'SlaveSlot1', tags: [] };

export default function p_SlaveSlot1() {
  if (s.cs1_state >= 1) {
    t.ko = false;
    html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
    el('div', { class: 'cpic' }, () => {
      t.cposi = 1;
      t.sloty = s.cslot1;
      t.girlid = s.cs1_girlid;
      t.age = s.cs1_age;
      t.sex = s.cs1_sex;
      t.show0 = s.cs1_name;
      t.show = s.cs1_rweapon;
      t.show1 = s.cs1_mweapon;
      t.show3 = s.cs1_armor;
      t.posi = s.cs1_pos;
      t.trans = s.cs1_transformed;
      t.curhp = s.cs1_health;
      include('FoInfo');
      text(' ');
      include('FoPic');
    });
  }
  text(' ');
  if (s.cs1_state === 0) {
    html('<div class="combattex"><br><br><br><br></div>');
    el('div', { class: 'cpic' }, () => {
      t.ko = true;
      t.cposi = 1;
      t.sloty = s.cslot1;
      t.girlid = s.cs1_girlid;
      t.age = s.cs1_age;
      t.sex = s.cs1_sex;
      t.show1 = s.cs1_mweapon;
      t.show3 = s.cs1_armor;
      t.trans = s.cs1_transformed;
      t.curhp = s.cs1_health;
      include('FoPic');
    });
  }
  text(' ');
  if (s.cs1_state >= 1) {
    el('div', { class: 'meterdef' }, () => {
      html('<div class="tex5px"> <br> </div>');
      showMeter('cs1bar', s.cs1_health / s.cs1_maxhealth);
    });
    html('<div class="cnamehold"> <div class="tex5px"><br></div> </div>');
  }
}
