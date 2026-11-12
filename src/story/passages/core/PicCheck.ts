// Migrated from Twine passage "PicCheck" (tags: nobr).
import { t, text } from '../../api';

export const meta = { name: 'PicCheck', tags: ['nobr'] };

export default function p_PicCheck() {
  delete t.npcok;
  if (t.sex === 0) {
    text(' ');
    t.npcok = true;
    text(' ');
  }
}
