// Migrated from Twine passage "alt4" (tags: nobr).
import { el, include, print, s, setup, t, text } from '../../api';

export const meta = { name: 'alt4', tags: ['nobr'] };

export default function p_alt4() {
  el('strong', {}, () => {
    text('$');
    print(setup.formatNumber(s.cash));
  });
  text(' ');
  include('NewSounds');
  text(' ');
  if (t.checkstats === true) {
    text(' ');
    include('EndExe');
    text(' ');
  }
}
