// Migrated from Twine passage "Libido" (tags: nobr).
import { el, hovertip, s, show, text } from '../../api';

export const meta = { name: 'Libido', tags: ['nobr'] };

export default function p_Libido() {
  el('div', { class: 'libplacer' }, () => {
    el('center', {}, () => {
      if (s.fuckcount <= 0) {
        s.fuckcount = 0;
      }
      hovertip(
        () => {
          text('Libido points (');
          show(s.fuckcount, '$fuckcount');
          text('/10)');
        },
        () => {
          el('progress', { class: 'wearmeter left', value: String(s.fuckcount), min: String(s.fuckcount), max: '10' });
        },
      );
    });
  });
}
