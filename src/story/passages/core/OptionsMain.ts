// Migrated from Twine passage "OptionsMain".
import { el, html, image, s } from '../../api';

export const meta = { name: 'OptionsMain', tags: [] };

export default function p_OptionsMain() {
  html('<div class="tex4px"><br></div>');
  if (s.diff === 3) {
    el('div', { class: 'diff3' }, () => {
      image(s.imgpath + 'ch/diff3.png');
    });
  }
}
