// Migrated from Twine passage "Addict" (tags: nobr).
import { either, random, s, t, text } from '../../api';

export const meta = { name: 'Addict', tags: ['nobr'] };

export default function p_Addict() {
  if (t.npc.traitaddict >= 1 && t.npc.traitaddictstr >= 1) {
    text('  ');
    delete t.addictgood;
    text('  ');
    if (t.npc.salarynow >= 25 && (t.npc.traitaddict === 1 || t.npc.traitaddict === 2)) {
      text('  ');
      t.npc.traitaddictgood = 1;
      text(' ');
      t.addictgood = true;
      text(' ');
      t.npc.traitaddictstr += random(1, 4);
      text(' ');
      if (t.npc.happiness <= 78) {
        t.npc.happiness += 2;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.salarynow >= 35 && t.npc.traitaddict === 3) {
      text('  ');
      t.npc.traitaddictgood = 1;
      text(' ');
      t.addictgood = true;
      text(' ');
      t.npc.traitaddictstr += random(1, 2);
      text(' ');
      if (t.npc.happiness <= 78) {
        t.npc.happiness += 2;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.salarynow >= 5 && t.npc.traitaddict === 4) {
      text('  ');
      t.npc.traitaddictgood = 1;
      text(' ');
      t.addictgood = true;
      text(' ');
      t.npc.traitaddictstr += either(0, 0, 1);
      text(' ');
      if (t.npc.happiness <= 29) {
        t.npc.happiness += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.salarynow >= 50 && t.npc.traitaddict === 5) {
      text('  ');
      t.npc.traitaddictgood = 1;
      text(' ');
      t.addictgood = true;
      text(' ');
      t.npc.traitaddictstr += either(0, 0, 1);
      text(' ');
      if (t.npc.happiness <= 29) {
        t.npc.happiness += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.salarynow >= 10 && t.npc.traitaddict === 6) {
      text('  ');
      t.npc.traitaddictgood = 1;
      text(' ');
      t.addictgood = true;
      text(' ');
      t.npc.traitaddictstr += either(0, 0, 1);
      text(' ');
      if (t.npc.happiness <= 29) {
        t.npc.happiness += 1;
      }
      text(' ');
    }
    text(' ');
    t.testsemen = t.semensat;
    text(' ');
    if (t.semensat === true) {
      text('  ');
      t.npc.traitaddictgood = 1;
      text(' ');
      t.addictgood = true;
      text(' ');
      t.npc.traitaddictstr += either(0, 0, 1);
      text(' ');
      if (t.npc.happiness <= 29) {
        t.npc.happiness += 1;
      }
      text(' ');
    }
    text('  ');
    if (
      t.addictgood === undefined &&
      t.npc.willpower >= 10 &&
      t.npc.respect < 20 &&
      t.npc.traitaddictgood === 0 &&
      t.npc.traitaddict <= 55 &&
      t.npc.dayblock !== 25 &&
      t.npc.dayblock !== 26 &&
      t.npc.bondage <= 0 &&
      t.npc.health >= 5
    ) {
      text(' ');
      t.stealchance = t.npc.int;
      text(' ');
      t.stealchance -= s.guardpool;
      text(' ');
      t.stealchance += random(-25, 25);
      text(' ');
      if (t.stealchance >= 1) {
        text(' ');
        t.stealtest = true;
        text(' ');
        if (t.npc.traitaddict <= 2) {
          s.cash -= 25;
        }
        text(' ');
        if (t.npc.traitaddict === 3) {
          s.cash -= 35;
        }
        text(' ');
        if (t.npc.traitaddict === 4) {
          s.cash -= 5;
        }
        text(' ');
        if (t.npc.traitaddict === 5) {
          s.cash -= 50;
        }
        text(' ');
        if (t.npc.traitaddict === 6) {
          s.cash -= 10;
        }
        text(' ');
        t.addictgood = true;
        text(' ');
        t.npc.traitaddictgood = 1;
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (t.npc.traitaddictgood === 0) {
      text('   ');
      if (t.npc.traitaddict === 1) {
        text(' ');
        if (t.npc.str >= 50) {
          t.npc.str -= random(0, 1);
        }
        text(' ');
        if (t.npc.int >= 60) {
          t.npc.int -= random(0, 1);
        }
        text(' ');
        if (t.npc.willpower >= 16) {
          t.npc.willpower -= random(0, 1);
        }
        text(' ');
        if (t.npc.maxstamina >= 50) {
          t.npc.maxstamina -= random(0, 1);
        }
        text(' ');
        if (t.npc.happiness >= 10) {
          t.npc.happiness -= random(8, 10);
        }
        text(' ');
        t.badaddiction = 12;
        text(' ');
      }
      text('  ');
      if (t.npc.traitaddict === 2) {
        text(' ');
        if (t.npc.str >= 50) {
          t.npc.str -= random(0, 1);
        }
        text(' ');
        if (t.npc.int >= 70) {
          t.npc.int -= random(0, 1);
        }
        text(' ');
        if (t.npc.willpower >= 16) {
          t.npc.willpower -= random(0, 1);
        }
        text(' ');
        if (t.npc.maxstamina >= 40) {
          t.npc.maxstamina -= random(0, 1);
        }
        text(' ');
        if (t.npc.happiness >= 10) {
          t.npc.happiness -= random(7, 10);
        }
        text(' ');
        t.badaddiction = 9;
        text(' ');
      }
      text('  ');
      if (t.npc.traitaddict === 3) {
        text(' ');
        if (t.npc.int >= 70) {
          t.npc.int -= either(0, 0, 0, 1);
        }
        text(' ');
        if (t.npc.maxstamina >= 80) {
          t.npc.maxstamina -= random(0, 1);
        }
        text(' ');
        t.npc.happiness -= random(5, 8);
        text(' ');
        t.badaddiction = 7;
        text(' ');
      }
      text('  ');
      if (t.npc.traitaddict === 4) {
        text(' ');
        if (t.npc.maxstamina >= 80) {
          t.npc.maxstamina -= random(0, 1);
        }
        text(' ');
        t.npc.happiness -= random(2, 5);
        text(' ');
        t.npc.traitaddictstr -= random(1, 2);
        text(' ');
        t.badaddiction = 4;
        text(' ');
      }
      text('  ');
      if (t.npc.traitaddict === 5) {
        text(' ');
        if (t.npc.maxstamina >= 30) {
          t.npc.maxstamina -= random(1, 2);
        }
        text(' ');
        if (t.npc.willpower >= 16) {
          t.npc.willpower -= random(0, 1);
        }
        text(' ');
        t.npc.happiness -= random(10, 15);
        text(' ');
        t.npc.traitaddictstr -= random(1, 2);
        text(' ');
        t.badaddiction = 15;
        text(' ');
      }
      text('  ');
      if (t.npc.traitaddict === 6) {
        text(' ');
        if (t.npc.maxstamina >= 70) {
          t.npc.maxstamina -= random(0, 1);
        }
        text(' ');
        t.npc.happiness -= random(5, 7);
        text(' ');
        if (t.npc.tempstamina >= 10) {
          t.npc.tempstamina -= 7;
        }
        text(' ');
        t.npc.traitaddictstr -= random(1, 2);
        text(' ');
        t.badaddiction = 7;
        text(' ');
      }
      text('  ');
      if (t.npc.traitaddict === 66) {
        text(' ');
        if (t.npc.int >= 60 && t.lossroll100 <= 20) {
          t.npc.int -= 1;
        }
        text(' ');
        if (t.npc.willpower >= 20 && t.lossroll100 <= 25) {
          t.npc.willpower -= 1;
        }
        text(' ');
        if (t.npc.maxstamina >= 40 && t.lossroll <= 30) {
          t.npc.maxstamina -= 1;
        }
        text(' ');
        t.npc.happiness -= random(2, 10);
        text(' ');
        t.badaddiction = 6;
        text(' ');
      }
      text(' ');
      t.npc.traitaddictstr -= random(1, 3);
      text('  ');
    }
    text('   ');
    if (t.addictgood === true) {
      text(' ');
      t.npc.traitaddictgood = 1;
      text(' ');
    } else {
      text(' ');
      t.npc.traitaddictgood = 0;
      text(' ');
    }
    text('  ');
    if (t.npc.traitaddictgood >= 1 && t.npc.traitaddictstr >= 60) {
      text(' ');
      t.npc.traitaddictstr -= either(0, 0, 0, 0, 3, 5);
      text(' ');
    }
    text('  ');
    if (t.npc.traitaddictstr <= 0) {
      text(' ');
      t.npc.traitaddictstr = 0;
      text(' ');
    }
    text('  ');
    if (t.npc.traitaddictstr > 120) {
      text(' ');
      t.npc.traitaddictstr = 120;
      text(' ');
    }
    text(' ');
  }
  delete t.semensat;
}
