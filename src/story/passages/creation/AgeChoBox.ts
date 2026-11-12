// Migrated from Twine passage "AgeChoBox" (tags: nobr).
import { capture, el, html, image, link, s, t, text } from '../../api';

export const meta = { name: 'AgeChoBox', tags: ['nobr'] };

export default function p_AgeChoBox() {
  el('div', { class: 'agecho2' }, () => {
    el('div', { class: 'agechopic2' }, () => {
      image(s.imgpath + 'Player/char' + t.charid + '.jpg');
    });
    html('<div class="tex4px"><br></div>');
    el('div', { class: 'ulsmall' }, () => {
      capture(['charid'], () => {
        text(' ');
        if (t.charid === s.charpic) {
          html('<p class="ulsmallselect">Select</p>');
        } else {
          text(' ');
          if (t.newcre === true) {
            text(' ');
            link('Select', 'Ntrait', () => {
              s.charpic = t.charid;
            });
            text(' ');
          } else {
            text(' ');
            link('Select', 'AgeCho2', () => {
              s.charpic = t.charid;
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
    });
  });
}
