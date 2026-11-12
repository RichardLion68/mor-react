// Migrated from Twine passage "NewLoad" (tags: nobr).
import { include, s, t, text } from '../../api';

export const meta = { name: 'NewLoad', tags: ['nobr'] };

export default function p_NewLoad() {
  if (s.ver >= 10830) {
    text('  ');
    include('IniTop');
    text(' ');
    t.stoppa = true;
    text(' ');
  }
}
