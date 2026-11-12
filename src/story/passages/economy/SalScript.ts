// Migrated from Twine passage "SalScript" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'SalScript', tags: ['nobr'] };

export default function p_SalScript() {
  t.happgain = 0;
  t.affgain = 0;
  t.angergain = 0;
  t.paysal2 = s.cash;
  if (t.npc.salarynow <= 0 && t.npc.status >= 3 && t.npc.salary >= 100) {
    text(' ');
    t.affgain -= 4;
    text(' ');
    t.angergain += 2;
    text(' ');
    if (t.npc.traitmat >= 51) {
      t.affgain -= 3;
    }
    text(' ');
  }
  if (t.npc.salarynow <= 0 && t.npc.status >= 3 && t.npc.salary >= 25) {
    text(' ');
    t.affgain -= 2;
    text(' ');
    t.angergain += 1;
    text(' ');
    if (t.npc.traitmat >= 51) {
      t.affgain -= 3;
    }
    text(' ');
  }
  if (t.npc.salarynow < t.npc.salary * 0.3 && t.npc.salary >= 25) {
    text(' ');
    t.affgain -= 2;
    text(' ');
    t.angergain += 1;
    text(' ');
    if (t.npc.traitmat >= 51) {
      t.affgain -= 2;
    }
    text(' ');
  }
  if (t.npc.salarynow < t.npc.salary * 0.5) {
    text(' ');
    t.happgain -= 1;
    text(' ');
    if (t.npc.status >= 3) {
      t.affgain -= 2;
    } else {
      t.affgain -= 1;
    }
    text(' ');
  }
  if (t.npc.salarynow < t.npc.salary * 0.75 && t.npc.status >= 3) {
    text(' ');
    t.affgain -= 2;
    text(' ');
    t.angergain += 1;
    text(' ');
  }
  if (t.npc.salarynow < t.npc.salary * 0.7 && t.npc.salary >= 25 && t.npc.status >= 3) {
    text(' ');
    t.affgain -= 2;
    text(' ');
  }
  if (t.npc.salarynow < t.npc.salary * 0.8 && t.npc.salary >= 25) {
    text(' ');
    if (t.npc.status >= 3) {
      t.happgain -= 1;
    }
    text(' ');
    t.affgain -= 1;
    text(' ');
    t.angergain += 1;
    text(' ');
  }
  if (t.npc.salarynow < t.npc.salary) {
    text(' ');
    t.happgain -= 1;
    text(' ');
    t.affgain -= 1;
    text(' ');
  }
  if (t.npc.salarynow > t.npc.salary * 1.15 && t.paysal2 >= t.npc.salarynow) {
    text(' ');
    t.happgain += 1;
    text(' ');
    t.affgain += 1;
    text(' ');
    if (t.npc.traitmat >= 51) {
      t.happgain += 1;
      t.affgain += 1;
    }
    text(' ');
  }
  if (t.npc.salarynow > t.npc.salary * 1.55 && t.npc.salarynow >= 15 && t.paysal2 >= t.npc.salarynow) {
    text(' ');
    t.happgain += 1;
    text(' ');
    t.affgain += 1;
    text(' ');
    if (t.npc.traitmat >= 51) {
      t.happgain += 1;
      t.affgain += 1;
    }
    text(' ');
  }
  if (t.npc.salarynow > t.npc.salary * 2 && t.npc.salarynow >= 35 && t.paysal2 >= t.npc.salarynow) {
    text('  ');
    if (t.npc.traitmat >= 51) {
      t.happgain += 1;
      t.affgain += 1;
    }
    text(' ');
  }
  if (t.npc.salarynow > t.npc.salary * 5 && t.npc.salarynow >= 100 && t.paysal2 >= t.npc.salarynow) {
    text(' ');
    t.happgain += 1;
    text(' ');
    t.affgain += 1;
    text(' ');
    t.angergain -= 1;
    text(' ');
    if (t.npc.traitmat >= 51) {
      t.happgain += 1;
      t.affgain += 1;
    }
    text(' ');
  }
  if (t.npc.salarynow > t.npc.salary * 3.5 && t.npc.salarynow >= 300 && t.paysal2 >= t.npc.salarynow) {
    text(' ');
    t.happgain += 1;
    text(' ');
    t.affgain += 1;
    text(' ');
    t.angergain -= 1;
    text(' ');
    if (t.npc.traitmat >= 51) {
      t.happgain += 1;
      t.affgain += 1;
    }
    text(' ');
  }
  if (t.npc.salarynow < t.npc.salary && t.npc.traitloyal >= 100) {
    text(' ');
    t.happgain = 0;
    text(' ');
    t.angergain = 0;
    text(' ');
    if (t.affgain < -2) {
      t.affgain = -2;
    }
    text(' ');
  }
  if (t.npc.status === 10 && t.npc.actnpc === s.firstwife) {
    text(' ');
    if (t.happgain < 0) {
      t.happgain = 0;
    }
    text(' ');
    if (t.angergain > 1) {
      t.angergain = 0;
    }
    text(' ');
    if (t.affgain < 0) {
      t.affgain = 0;
    }
    text(' ');
  }
  if (t.npc.girlid === 54 && t.npc.traitiron >= 1) {
    text(' ');
    t.happgain = 0;
    text(' ');
    t.angergain = 0;
    text(' ');
    t.affgain = 0;
    text(' ');
  }
  if (t.npc.traitrel === 9 && t.npc.devotion >= 60) {
    text(' ');
    t.happgain = 0;
    text(' ');
    t.angergain = 0;
    text(' ');
    t.affgain = 0;
    text(' ');
  }
  if (t.salcheck === true) {
    text(' ');
    if (t.npc.girlid === 27) {
      t.testtti = t.affgain;
    }
    text(' ');
    if (t.npc.happiness >= 32 && t.happgain < 0) {
      t.npc.happiness += t.happgain;
    }
    text(' ');
    if (t.npc.happiness <= 79 && t.happgain > 0) {
      t.npc.happiness += t.happgain;
    }
    text(' ');
    if (t.affgain >= 1 && t.npc.masterlove <= 74) {
      t.npc.masterlove += t.affgain;
    }
    text(' ');
    if (t.affgain < 0 && t.npc.masterlove >= 9) {
      t.npc.masterlove += t.affgain;
    }
    text(' ');
    if (t.npc.scarefactor <= 9) {
      t.npc.scarefactor += t.angergain;
    }
    text(' ');
    if (t.npc.salary >= 5 || t.npc.notpaid >= 1) {
      text(' ');
      t.npc.notpaid = 0;
      text(' ');
    }
    text('  ');
    if (t.npc.traitmental <= 0 && t.npc.traitloyal <= 50 && t.npc.traitrel !== 9 && t.npc.actnpc !== s.firstwife) {
      text(' ');
      if (t.paysal < t.npc.salary && t.npc.willpower >= 15 && t.npc.salary >= 5) {
        text(' ');
        if (t.affgain >= -2) {
          t.npc.masterlove -= 2;
        }
        text(' ');
        if (t.angergain <= 1) {
          t.npc.scarefactor += 2;
        }
        text(' ');
        t.npc.notpaid = 1;
        text(' ');
      }
      text(' ');
      if (t.paysal < t.npc.salary && t.npc.willpower >= 15 && t.npc.salary >= 50 && t.npc.status <= 8) {
        text(' ');
        if (t.affgain >= -5) {
          t.npc.masterlove -= 3;
        }
        text(' ');
        if (t.angergain <= 1) {
          t.npc.scarefactor += 1;
        }
        text(' ');
        t.npc.notpaid = 1;
        text(' ');
      }
      text(' ');
      if (t.paysal < t.npc.salary && t.npc.willpower >= 15 && t.npc.salary >= 350 && t.npc.status <= 8) {
        text(' ');
        if (t.affgain >= -5) {
          t.npc.masterlove -= 2;
        }
        text(' ');
        t.npc.notpaid = 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    t.paysal -= t.npc.salarynow;
    text(' ');
  }
}
