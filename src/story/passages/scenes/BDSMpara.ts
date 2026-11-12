// Migrated from Twine passage "BDSMpara".
import { include, random, s, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'BDSMpara', tags: [] };

export default function p_BDSMpara() {
  if (s.bondrounds2 === undefined) {
    s.bondrounds2 = 0;
  }
  text(' ');
  include('Checker');
  text(' ');
  if (s.slapping !== true) {
    text(' ');
    s.bondrounds += 1;
    text(' ');
    s.bondrounds2 += 1;
    text(' ');
    if (s.bondrounds2 >= 5) {
      s.bondrounds2 = 0;
    }
    text(' ');
  }
  text(' ');
  if (s.endwhip !== true) {
    s.descroll3 = random(1, 10);
  }
  text(' ');
  if (s.descroll3 !== 10 && s.bondrounds >= 4) {
    s.tempsadist = false;
  }
  text(' ');
  if (s.health <= 0 || s.tempstamina <= 0 || s.stampoints <= 0 || s.masterhealth <= 0) {
    text(' ');
    s.event7 = true;
    text(' ');
  }
  text(' ');
  if (s.bondrounds2 === 4 && s.justprocced !== true) {
    text(' ');
    s.daycount += 2;
    text(' ');
    addmins(12);
    text(' ');
    s.stampoints -= 1;
    text(' ');
    if (s.bondage === 3) {
      text(' ');
      s.analwear += 2;
      text(' ');
      s.pussywear += 2;
      text(' ');
    }
    text(' ');
    if (s.gagged === true) {
      text(' ');
      s.oralwear += 1;
      text(' ');
    }
    text(' ');
    if (s.clamped === true) {
      text(' ');
      s.nipplewear += 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.justprocced === true) {
    text(' ');
    delete s.justprocced;
    text(' ');
  }
}
