// Migrated from Twine passage "Time".
import { el, s, text } from '../../api';
import { time12hr, time24hr } from '../../widgets';

export const meta = { name: 'Time', tags: [] };

export default function p_Time() {
  if (s.clock === 2) {
    text(' ');
    el('strong', {}, () => {
      time12hr();
    });
    text(' ');
  } else {
    text(' ');
    el('strong', {}, () => {
      time24hr();
    });
    text(' ');
  }
}
