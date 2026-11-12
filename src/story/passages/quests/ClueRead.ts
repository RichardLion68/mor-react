// Migrated from Twine passage "ClueRead" (tags: gray no-transition menu).
import { action, audio, el, html, image, include, s, t } from '../../api';

export const meta = { name: 'ClueRead', tags: ['gray', 'no-transition', 'menu'] };

export default function p_ClueRead() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'wrapper' }, () => {
      html('<div class="headsign">Clues</div>');
      audio('booktrain', 'play');
      image(s.imgpath + 'Stuff/books/bookback.png');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'libleft' }, () => {
          t.side = 1;
          include('LibTexts');
        });
        el('div', { class: 'libright' }, () => {
          t.side = 2;
          include('LibTexts');
        });
      });
      el('div', { class: 'storybottom' }, () => {
        el('div', { class: 'ulvendor' }, () => {
          action(
            'Return',
            () => {
              delete s.noclick;
            },
            s.return,
          );
        });
      });
    });
  });
}
