// Migrated from Twine passage "FoSlots" (tags: nobr).
import { include, s, t } from '../../api';

export const meta = { name: 'FoSlots', tags: ['nobr'] };

export default function p_FoSlots() {
  if (s.foslots.slot1 === -1) {
    s.foslots.slot1 = t.addfoslot;
    t.stop = true;
  }
  if (s.foslots.slot2 === -1 && t.stop !== true) {
    s.foslots.slot2 = t.addfoslot;
    t.stop = true;
  }
  if (s.foslots.slot3 === -1 && t.stop !== true) {
    s.foslots.slot3 = t.addfoslot;
    t.stop = true;
  }
  if (s.foslots.slot4 === -1 && t.stop !== true) {
    s.foslots.slot4 = t.addfoslot;
    t.stop = true;
  }
  include('LoadFollow');
}
