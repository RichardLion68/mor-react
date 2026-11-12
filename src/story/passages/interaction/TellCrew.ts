// Migrated from Twine passage "TellCrew".
import { s, t, text } from '../../api';

export const meta = { name: 'TellCrew', tags: [] };

export default function p_TellCrew() {
  s.crew = 0;
  text(' ');
  if (s.cslot1 >= 1) {
    s.crew += 1;
    if (s.cslot1 === 50) {
      t.wifey = true;
      text(' ');
    }
  }
  text(' ');
  if (s.cslot2 >= 1) {
    s.crew += 1;
    if (s.cslot2 === 50) {
      t.wifey = true;
    }
  }
  text(' ');
  if (s.cslot3 >= 1) {
    s.crew += 1;
    if (s.cslot3 === 50) {
      t.wifey = true;
    }
  }
  text(' ');
  if (s.cslot4 >= 1) {
    s.crew += 1;
    if (s.cslot4 === 50) {
      t.wifey = true;
    }
  }
  text(' ');
  if (s.crew === 1) {
    s.crewword = 'You and your partner';
  }
  text(' ');
  if (s.crew >= 2 || t.mercactive === true) {
    s.crewword = 'You and your crew';
  }
  text(' ');
  if (s.crew === 0) {
    s.crewword = 'You';
  }
}
