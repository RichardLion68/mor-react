// Migrated from Twine passage "PassageReady".
import { audio, s, text } from '../../api';

export const meta = { name: 'PassageReady', tags: [] };

export default function p_PassageReady() {
  if (
    s.noclick !== true &&
    s.break !== true &&
    s.removebutt !== true &&
    s.effect === true &&
    s.wpchange !== true &&
    s.craftcommand === undefined
  ) {
    text(' ');
    audio('click', 'volume', 0.8, 'play');
    text(' ');
  }
  text(' ');
  if (s.noclick === true) {
    text(' ');
    delete s.noclick;
    text(' ');
  }
}
