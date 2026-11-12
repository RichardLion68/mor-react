// Migrated from Twine passage "CrewSay".
import { el, s, show, t, text } from '../../api';

export const meta = { name: 'CrewSay', tags: [] };

export default function p_CrewSay() {
  if (t.say === 1) {
    text(' ');
    if (s.slave1state >= 1 && s.slave2state <= 0) {
      t.teller = s.girlname;
      t.end = true;
      t.ok = 1;
    }
    text(' ');
    if (t.end !== true) {
      text(' ');
      if (s.slave1state <= 0 && s.slave2state >= 1) {
        text(' ');
        t.teller = s.avIn_girlname;
        t.end = true;
        t.ok = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.ok === 1) {
      text(' ');
      el('strong', {}, () => {
        show(t.teller, '_teller');
        text(': ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.say === 2) {
    text(' ');
    if (s.merc1state >= 1) {
      t.teller2 = s.merc1;
      t.end = true;
      t.ok = 2;
    }
    text(' ');
    if (s.merc2state >= 1 && t.end !== true) {
      t.teller2 = s.merc2;
      t.end = true;
      t.ok = 2;
    }
    text(' ');
    if (t.ok === 2) {
      text(' ');
      el('strong', {}, () => {
        show(t.teller2, '_teller2');
        text(': ');
      });
      text(' ');
    }
    text(' ');
  }
}
