// Migrated from Twine passage "Terminal".
import { html, s, text } from '../../api';

export const meta = { name: 'Terminal', tags: [] };

export default function p_Terminal() {
  if (s.string1 === -1 && s.key >= 0 && s.key <= 9) {
    text(' ');
    s.string1 = s.key;
    text(' ');
    s.key = -1;
    text(' ');
  }
  text(' ');
  if (s.string2 === -1 && s.key >= 0 && s.key <= 9) {
    text(' ');
    s.string2 = s.key;
    text(' ');
    s.key = -1;
    text(' ');
  }
  text(' ');
  if (s.string3 === -1 && s.key >= 0 && s.key <= 9) {
    text(' ');
    s.string3 = s.key;
    text(' ');
    s.key = -1;
    text(' ');
  }
  text(' ');
  if (s.string4 === -1 && s.key >= 0 && s.key <= 9) {
    text(' ');
    s.string4 = s.key;
    text(' ');
    s.key = -1;
    text(' ');
  }
  text(' ');
  if (s.key === -2) {
    text(' ');
    s.string1 = -1;
    text(' ');
    s.string2 = -1;
    text(' ');
    s.string3 = -1;
    text(' ');
    s.string4 = -1;
    text(' ');
  }
  text(' ');
  if (s.key === 99) {
    text(' ');
    s.execute = true;
    text(' ');
  }
  html('<br>');
}
