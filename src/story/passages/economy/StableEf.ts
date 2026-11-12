// Migrated from Twine passage "StableEf" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'StableEf', tags: ['nobr'] };

export default function p_StableEf() {
  if (t.ecoshow !== true) {
    text('  ');
    if (t.stable.level2 >= 1) {
      s.goodfester += 1;
      s.workfester += 1;
    }
    text(' ');
    if (t.stable.level2 >= 2) {
      s.workfester += 1;
    }
    text(' ');
    if (t.stable.level2 >= 3) {
      s.goodfester += 1;
      s.workfester += 1;
    }
    text(' ');
    s.repairfester += 1;
    text(' ');
  } else {
    text('  ');
    if (s.mch.yardslot1.type === 5) {
      text(' ');
      if (s.mch.yardslot1.level >= 1) {
        t.ownstableinf += 2;
        s.credtot += 2;
      }
      text(' ');
      if (s.mch.yardslot1.level >= 2) {
        t.ownstableinf += 4;
        s.credtot += 4;
      }
      text(' ');
      if (s.mch.yardslot1.level2 >= 1) {
        t.ownstableinf += 2;
        s.credtot += 2;
      }
      text(' ');
      if (s.mch.yardslot1.level2 >= 3) {
        t.ownstableinf += 4;
        s.credtot += 4;
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot2.type === 5) {
      text(' ');
      if (s.mch.yardslot2.level >= 1) {
        t.ownstableinf += 2;
        s.credtot += 2;
      }
      text(' ');
      if (s.mch.yardslot2.level >= 2) {
        t.ownstableinf += 4;
        s.credtot += 4;
      }
      text(' ');
      if (s.mch.yardslot2.level2 >= 1) {
        t.ownstableinf += 2;
        s.credtot += 2;
      }
      text(' ');
      if (s.mch.yardslot2.level2 >= 3) {
        t.ownstableinf += 4;
        s.credtot += 4;
      }
      text(' ');
    }
    text(' ');
  }
}
