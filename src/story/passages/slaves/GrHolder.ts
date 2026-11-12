// Migrated from Twine passage "GrHolder" (tags: nobr).
import { el, show, t } from '../../api';

export const meta = { name: 'GrHolder', tags: ['nobr'] };

export default function p_GrHolder() {
  el('div', { class: 'tellbox3' }, () => {
    el('li', {}, () => {
      show(t.name1, '_name1');
    });
    el('li', {}, () => {
      show(t.name2, '_name2');
    });
    el('li', {}, () => {
      show(t.name3, '_name3');
    });
    el('li', {}, () => {
      show(t.name4, '_name4');
    });
  });
}
