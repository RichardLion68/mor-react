// Migrated from Twine passage "VeryFirst" (tags: nebu).
import { el, goto, html, s, text, timed } from '../../api';

export const meta = { name: 'VeryFirst', tags: ['nebu'] };

export default function p_VeryFirst() {
  s.delivery2 = 0;
  s.noclick = true;
  el('div', { id: 'firstwrapper' }, () => {
    el('div', { class: 'studio' }, () => {
      html('<br><br><br>');
      el('div', { class: 'fade-in' }, () => {
        el('center', {}, () => {
          if (s.state === 0) {
            html('<img src="Pics/Butt/presenter.png">');
          }
          text(' ');
          if (s.state === 1) {
            html('<img src="Pics/Butt/presenter.png">');
          }
        });
      });
    });
    timed('3s', () => {
      goto('First');
    });
  });
}
