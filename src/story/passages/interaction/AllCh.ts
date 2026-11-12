// Migrated from Twine passage "AllCh" (tags: nobr).
import { t, text } from '../../api';

export const meta = { name: 'AllCh', tags: ['nobr'] };

export default function p_AllCh() {
  if (t.npc.status === 9) {
    text(' ');
    t.bld = true;
    text(' ');
  }
}
