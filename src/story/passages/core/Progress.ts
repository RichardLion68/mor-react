// Migrated from Twine passage "Progress".
import { el, html, s, text } from '../../api';

export const meta = { name: 'Progress', tags: [] };

export default function p_Progress() {
  if (s.action >= 1) {
    if (s.action === 1 && s.event === 7) {
      s.val = s.acabook1;
    }
    if (s.action === 2 && s.event === 7) {
      s.val = s.acabook2;
    }
    if (s.action === 3 && s.event === 7) {
      s.val = s.acabook3;
    }
    if (s.action === 4 && s.event === 7) {
      s.val = s.acabook4;
    }
    if (s.action === 5 && s.event === 7) {
      s.val = s.acabook5;
    }
    if (s.action === 1 && s.event === 8) {
      s.val = s.chembook1;
    }
    if (s.action === 2 && s.event === 8) {
      s.val = s.chembook2;
    }
    if (s.action === 3 && s.event === 8) {
      s.val = s.chembook3;
    }
    if (s.action === 4 && s.event === 8) {
      s.val = s.chembook4;
    }
    if (s.action === 5 && s.event === 8) {
      s.val = s.chembook5;
    }
    if (s.action === 1 && s.event === 9) {
      s.val = s.techbook1;
    }
    if (s.action === 2 && s.event === 9) {
      s.val = s.techbook2;
    }
    if (s.action === 3 && s.event === 9) {
      s.val = s.techbook3;
    }
    if (s.action === 4 && s.event === 9) {
      s.val = s.techbook4;
    }
    if (s.action === 5 && s.event === 9) {
      s.val = s.techbook5;
    }
    if (s.action === 1 && s.event === 10) {
      s.val = s.manibook1;
    }
    if (s.action === 2 && s.event === 10) {
      s.val = s.manibook2;
    }
    if (s.action === 3 && s.event === 10) {
      s.val = s.manibook3;
    }
    if (s.action === 4 && s.event === 10) {
      s.val = s.manibook4;
    }
    if (s.action === 5 && s.event === 10) {
      s.val = s.manibook5;
    }
    if (s.action === 1 && s.event === 11) {
      s.val = s.bondbook1;
    }
    if (s.action === 2 && s.event === 11) {
      s.val = s.bondbook2;
    }
    if (s.action === 3 && s.event === 11) {
      s.val = s.bondbook3;
    }
    if (s.action === 4 && s.event === 11) {
      s.val = s.bondbook4;
    }
    if (s.action === 5 && s.event === 11) {
      s.val = s.bondbook5;
    }
    if (s.action === 1 && s.event === 12) {
      s.val = s.craftbook1;
    }
    if (s.action === 2 && s.event === 12) {
      s.val = s.craftbook2;
    }
    if (s.action === 3 && s.event === 12) {
      s.val = s.craftbook3;
    }
    if (s.action === 4 && s.event === 12) {
      s.val = s.craftbook4;
    }
    if (s.action === 5 && s.event === 12) {
      s.val = s.craftbook5;
    }
    if (s.action === 1 && s.event === 13) {
      s.val = s.ownkessian;
    }
    if (s.action === 2 && s.event === 13) {
      s.val = s.occult2;
    }
    if (s.action === 3 && s.event === 13) {
      s.val = s.occult3;
    }
    if (s.action === 4 && s.event === 13) {
      s.val = s.occult4;
    }
    if (s.action === 5 && s.event === 13) {
      s.val = s.occult5;
    }
    if (s.action === 6 && s.event === 13) {
      s.val = s.occult6;
    }
    el('div', { class: 'row' }, () => {
      html('<div class="prog"> <b>Progress:</b> </div>');
      el('div', { class: 'prog2' }, () => {
        el('progress', { value: String(s.val), max: '100' });
      });
    });
  }
  text(' ');
  delete s.val;
}
