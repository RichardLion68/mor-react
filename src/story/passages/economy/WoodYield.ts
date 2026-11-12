// Migrated from Twine passage "WoodYield" (tags: nobr).
import { random, s, t, text } from '../../api';

export const meta = { name: 'WoodYield', tags: ['nobr'] };

export default function p_WoodYield() {
  if (t.fyield === 20) {
    t.mill = s.mch.yardslot20;
  }
  t.millmain = 4;
  t.woodyield = 2;
  if (t.mill.level >= 1) {
    t.millmain += 2;
  }
  if (t.mill.level >= 2) {
    t.millmain += 1;
    t.woodyield += 1;
  }
  if (t.mill.level >= 3) {
    t.millmain += 1;
    t.woodyield += 1;
  }
  if (t.mill.other1 >= 0) {
    t.woodyield += 1;
  }
  if (t.mill.other2 >= 0) {
    t.woodyield += 1;
  }
  if (t.mill.other3 >= 0) {
    t.woodyield += 1;
  }
  if (t.mill.other1 >= 1) {
    t.woodyield += t.mill.other1;
  }
  if (t.mill.other2 >= 1) {
    t.woodyield += t.mill.other2;
  }
  if (t.mill.other3 >= 1) {
    t.woodyield += t.mill.other3;
  }
  if (t.mill.other1 === 0) {
    t.woodyield *= 1.34;
  }
  if (t.mill.other2 === 0) {
    t.woodyield *= 1.34;
  }
  if (t.mill.other3 === 0) {
    t.woodyield *= 1.34;
  }
  if (t.mill.other1 === 1) {
    t.woodyield *= 1.47;
  }
  if (t.mill.other2 === 1) {
    t.woodyield *= 1.47;
  }
  if (t.mill.other3 === 1) {
    t.woodyield *= 1.47;
  }
  if (t.mill.other1 === 2) {
    t.woodyield *= 1.87;
  }
  if (t.mill.other2 === 2) {
    t.woodyield *= 1.87;
  }
  if (t.mill.other3 === 2) {
    t.woodyield *= 1.87;
  }
  if (t.mill.other1 >= 3) {
    t.woodyield *= 1.99;
  }
  if (t.mill.other2 >= 3) {
    t.woodyield *= 1.99;
  }
  if (t.mill.other3 >= 3) {
    t.woodyield *= 1.99;
  }
  t.workers = t.mill.other5;
  t.millguards = t.mill.other8;
  t.fored = t.mill.other7;
  t.fored = Math.round(t.fored);
  if (t.fored >= 15) {
    t.millmain -= 1;
  }
  if (t.fored >= 25) {
    t.millmain -= 1;
  }
  if (t.fored >= 50) {
    t.millmain -= 3;
  }
  t.fored2 = t.fored;
  t.fored2 *= 0.2;
  t.fored2 = Math.round(t.fored2);
  if (t.fored2 >= 1) {
    t.woodyield += t.fored2;
  }
  t.millmain *= t.workers;
  t.woodyield *= t.workers;
  t.millguards *= 15;
  if (t.millguards >= 1) {
    text(' ');
    t.millmain += t.millguards;
    text(' ');
  }
  t.woodyield *= 0.45;
  t.prod = t.woodyield;
  if (t.mill.level2 === 1) {
    t.prod /= 5;
  }
  if (t.mill.level2 >= 2) {
    t.prod /= 2;
  }
  t.prod2 = t.woodyield;
  t.prod3 = t.woodyield;
  t.millmain += 20;
  if (t.mill.level2 === 1) {
    t.millmain += 80;
    t.woodyield *= 0.8;
    t.prod2 *= 0.8;
  }
  if (t.mill.level2 >= 2) {
    t.millmain += 140;
    t.woodyield *= 0.6;
    t.prod2 *= 0.6;
  }
  t.prod = Math.round(t.prod);
  t.prod2 = Math.round(t.prod2);
  t.prod3 = Math.round(t.prod3);
  t.millmain = Math.round(t.millmain);
  t.woodyield = Math.round(t.woodyield);
  if (t.mill.lumberav <= 0) {
    t.woodyield = 0;
    t.prod = 0;
    t.prod2 = 0;
  }
  t.escchance = 8;
  t.escaroll = random(-4, 90);
  if (t.mill.level <= 0) {
    t.escaroll -= 2;
    t.escchance += 2;
  }
  if (t.mill.level >= 2) {
    t.escaroll += 2;
    t.escchance -= 2;
  }
  if (t.mill.other8 >= 5) {
    t.escaroll += 2;
    t.escchance -= 2;
  }
  if (t.mill.other8 >= 25) {
    t.escaroll += 2;
    t.escchance -= 2;
  }
  if (t.mill.setting1 === 1) {
    text(' ');
    t.woodyield = 0;
    text(' ');
    t.millmain = 0;
    text(' ');
    t.woodrecover = 2;
    text(' ');
    t.milldung = 0;
    text('  ');
    if (t.mill.other9 >= 1) {
      t.millmain += 1;
      t.woodrecover += 3;
    }
    text(' ');
    if (t.mill.other9 >= 2) {
      t.millmain += 1;
      t.woodrecover += 5;
    }
    text(' ');
    if (t.mill.other9 >= 3) {
      t.millmain += 2;
      t.woodrecover += 10;
    }
    text(' ');
    if (s.darkdung >= 1) {
      t.woodrecover += 1;
      t.milldung += 1;
    }
    text(' ');
    if (s.darkdung >= 10) {
      t.woodrecover += 2;
      t.milldung += 2;
    }
    text(' ');
    if (s.darkdung >= 20) {
      t.woodrecover += 3;
      t.milldung += 3;
    }
    text(' ');
    if (s.darkdung >= 30) {
      t.woodrecover += 2;
      t.milldung += 2;
    }
    text(' ');
    if (s.darkdung >= 40) {
      t.woodrecover += 3;
      t.milldung += 3;
    }
    text(' ');
    if (t.millmain >= 1) {
      text(' ');
      t.millmain *= t.workers;
      text(' ');
    }
    text(' ');
    if (t.millmain >= 1) {
      text(' ');
      t.millmain += 40;
      text('  ');
    }
    text(' ');
    t.fored3 = t.mill.other7;
    text('  ');
    t.fored3 /= 2;
    text(' ');
    t.fored3 = Math.round(t.fored3);
    text(' ');
    if (t.fored3 >= 1 && t.woodrecover >= 3) {
      t.woodrecover += t.fored3;
    }
    text(' ');
    if (t.woodrecover >= 3) {
      text(' ');
      t.woodrecover *= t.workers;
      text(' ');
    }
    text(' ');
    t.woodrecover *= 1.3;
    text('  ');
    t.woodrecover = Math.round(t.woodrecover);
    text(' ');
    t.milldung *= t.workers;
    text(' ');
    t.milldung *= 0.3;
    text('  ');
    t.milldung = Math.round(t.milldung);
    text(' ');
    if (t.millmain >= 1) {
      text(' ');
      if (t.millguards >= 1) {
        text(' ');
        t.millmain += t.millguards;
        text(' ');
      }
      text(' ');
      if (t.millmain >= 1) {
        text(' ');
        t.millmain *= 0.5;
        text(' ');
      }
      text(' ');
      if (t.millmain >= 1) {
        text(' ');
        if (t.fored >= 15) {
          t.millmain /= 1.5;
        }
        text(' ');
        if (t.fored >= 25) {
          t.millmain /= 2;
        }
        text(' ');
        if (t.fored >= 50) {
          t.millmain /= 3;
        }
        text(' ');
      }
      text(' ');
      if (t.millmain !== 0) {
        text(' ');
        t.millmain = Math.round(t.millmain);
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
}
