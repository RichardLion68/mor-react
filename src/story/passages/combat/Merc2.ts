// Migrated from Twine passage "Merc2".
import { el, html, include, s, showMeter, t, text } from '../../api';

export const meta = { name: 'Merc2', tags: [] };

export default function p_Merc2() {
  if (s.cs4_state >= 1) {
    t.ko = false;
    html('<div class="combattex"><div class="tex2px"><br></div><br><br><br><br></div>');
    el('div', { class: 'cpic' }, () => {
      t.cposi = 4;
      t.sloty = s.cslot4;
      t.girlid = s.cs4_girlid;
      t.age = s.cs4_age;
      t.sex = s.cs4_sex;
      t.show0 = s.cs4_name;
      t.show = s.cs4_rweapon;
      t.show1 = s.cs4_mweapon;
      t.show3 = s.cs4_armor;
      t.posi = s.cs4_pos;
      t.trans = s.cs4_transformed;
      t.curhp = s.cs4_health;
      include('FoInfo');
      text(' ');
      include('FoPic');
    });
  }
  text(' ');
  if (s.cs4_state === 0) {
    html('<div class="combattex"><br><br><br><br></div>');
    el('div', { class: 'cpic' }, () => {
      t.ko = true;
      t.cposi = 4;
      t.sloty = s.cslot4;
      t.girlid = s.cs4_girlid;
      t.age = s.cs4_age;
      t.sex = s.cs4_sex;
      t.show1 = s.cs4_mweapon;
      t.show3 = s.cs4_armor;
      t.trans = s.cs4_transformed;
      t.curhp = s.cs4_health;
      include('FoPic');
    });
  }
  text(' ');
  if (s.cs4_state >= 1) {
    el('div', { class: 'meterdef' }, () => {
      html('<div class="tex5px"> <br> </div>');
      showMeter('cs4bar', s.cs4_health / s.cs4_maxhealth);
    });
    html('<div class="cnamehold"> <div class="tex5px"><br></div> </div>');
  }
}
