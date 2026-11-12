// Migrated from Twine passage "GenCheck" (tags: nobr).
import { t } from '../../api';

export const meta = { name: 'GenCheck', tags: ['nobr'] };

export default function p_GenCheck() {
  delete t.isaway;
  if (t.npc.dayblock === 25 || t.npc.dayblock === 26 || (t.npc.dayblock >= 409 && t.npc.dayblock <= 650)) {
    t.isaway = true;
  }
}
