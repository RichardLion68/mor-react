// Migrated from Twine passage "CheckOut".
import { include, s, t, text } from '../../api';

export const meta = { name: 'CheckOut', tags: [] };

export default function p_CheckOut() {
  text(' ');
  if (s.ver >= 10830) {
    text(' ');
    include('InjectFollow');
    text(' ');
    if (s.cs1_dead === true || s.cs2_dead === true || s.cs3_dead === true || s.cs4_dead === true) {
      text(' ');
      include('LoadFollow');
      text(' ');
      delete s.cs1_dead;
      text(' ');
      delete s.cs2_dead;
      text(' ');
      delete s.cs3_dead;
      text(' ');
      delete s.cs4_dead;
      text(' ');
    }
    text('  ');
  } else {
    text(' ');
    if (s.cslot1 !== undefined) {
      text(' ');
      t.temphealth = s.cs1_health;
      text(' ');
      t.tempranged = s.cs1_ranged;
      text(' ');
      t.tempmelee = s.cs1_melee;
      text(' ');
      t.tempstr = s.cs1_str;
      text(' ');
      t.tempdex = s.cs1_dex;
      text(' ');
      t.tempwill = s.cs1_will;
      text(' ');
      t.tempaff = s.cs1_aff;
      text(' ');
      t.tempid = s.cslot1;
      text(' ');
      include('Capply');
      text(' ');
    }
    text(' ');
    if (s.cslot2 !== undefined) {
      text(' ');
      t.temphealth = s.cs2_health;
      text(' ');
      t.tempranged = s.cs2_ranged;
      text(' ');
      t.tempmelee = s.cs2_melee;
      text(' ');
      t.tempstr = s.cs2_str;
      text(' ');
      t.tempdex = s.cs2_dex;
      text(' ');
      t.tempwill = s.cs2_will;
      text(' ');
      t.tempaff = s.cs2_aff;
      text(' ');
      t.tempid = s.cslot2;
      text(' ');
      include('Capply');
      text(' ');
    }
    text(' ');
    if (s.cslot3 !== undefined) {
      text(' ');
      t.temphealth = s.cs3_health;
      text(' ');
      t.tempranged = s.cs3_ranged;
      text(' ');
      t.tempmelee = s.cs3_melee;
      text(' ');
      t.tempstr = s.cs3_str;
      text(' ');
      t.tempdex = s.cs3_dex;
      text(' ');
      t.tempwill = s.cs3_will;
      text(' ');
      t.tempaff = s.cs3_aff;
      text(' ');
      t.tempid = s.cslot3;
      text(' ');
      include('Capply');
      text(' ');
    }
    text(' ');
    if (s.cslot4 !== undefined) {
      text(' ');
      t.temphealth = s.cs4_health;
      text(' ');
      t.tempranged = s.cs4_ranged;
      text(' ');
      t.tempmelee = s.cs4_melee;
      text(' ');
      t.tempstr = s.cs4_str;
      text(' ');
      t.tempdex = s.cs4_dex;
      text(' ');
      t.tempwill = s.cs4_will;
      text(' ');
      t.tempaff = s.cs4_aff;
      text(' ');
      t.tempid = s.cslot4;
      text(' ');
      include('Capply');
      text(' ');
    }
    text(' ');
  }
}
