// Migrated from Twine passage "Mods" (tags: nobr).
import { either, s, t, text } from '../../api';

export const meta = { name: 'Mods', tags: ['nobr'] };

export default function p_Mods() {
  if (s.hatemod === true) {
    text(' ');
    t.hatehere = s.arousal;
    text(' ');
    if (t.npc.hate >= 2 && s.arousal >= 2) {
      s.arousal -= either(0, 1, 1, 2, 3);
    }
    text(' ');
    t.hatehere2 = s.arousal;
    text(' ');
    s.arousal = Math.round(s.arousal);
    text(' ');
  }
}
