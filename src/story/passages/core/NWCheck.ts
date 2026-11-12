// Migrated from Twine passage "NWCheck" (tags: nobr).
import { include, s, t, text } from '../../api';

export const meta = { name: 'NWCheck', tags: ['nobr'] };

export default function p_NWCheck() {
  if (s.newweapons === true) {
    text(' OBSOLETE! DELETE WHEN NEW SYSTEM WORKS  ');
    if (s.ownwhipstick <= 0) {
      t.call = 'whipstick';
    }
    text(' ');
    include('NWCheck2');
    text(' ');
    if (s.ownknife <= 0) {
      t.call = 'knife';
    }
    text(' ');
    include('NWCheck2');
    text(' ');
    if (s.ownpistol <= 0) {
      t.call = 'pistol';
    }
    text(' ');
    include('NWCheck2');
    text(' ');
    if (s.own50c <= 0) {
      t.call = 'rifle50';
    }
    text(' ');
    include('NWCheck2');
    text(' ');
  }
}
