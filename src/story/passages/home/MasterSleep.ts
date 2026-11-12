// Migrated from Twine passage "MasterSleep".
import { random, s, t, text } from '../../api';

export const meta = { name: 'MasterSleep', tags: [] };

export default function p_MasterSleep() {
  text(' ');
  if (s.marno >= 1) {
    s.marno -= 1;
  }
  text(' ');
  if (s.marno === 0) {
    delete s.marno;
  }
  text(' ');
  t.mcroll = random(1, 100);
  text(' ');
  if (s.masterstamina <= 19) {
    s.stampoints += 10;
  }
  text(' ');
  if (s.masterstamina >= 20) {
    s.stampoints += 12;
  }
  text(' ');
  if (s.masterstamina >= 30) {
    s.stampoints += 10;
  }
  text(' ');
  if (s.masterstamina >= 40) {
    s.stampoints += 5;
  }
  text(' ');
  if (s.masterstamina >= 65) {
    s.stampoints += 5;
  }
  text(' ');
  if (s.masterstamina >= 79) {
    s.stampoints += 20;
  }
  text(' ');
  if (s.masterstamina >= 90) {
    s.stampoints += 20;
  }
  text(' ');
  if (s.masterstamina >= 100) {
    s.stampoints += 10;
  }
  text(' ');
  if (s.mctraitz >= 75) {
    s.stampoints += 5;
  }
  text(' ');
  if (s.mch !== undefined) {
    text(' ');
    t.stam = -2;
    text(' ');
    if (s.mch.bedroom.level >= 1) {
      t.stam += 2;
    }
    text(' ');
    if (s.mch.bedroom.level >= 2) {
      t.stam += 1;
    }
    text(' ');
    if (s.mch.bedroom.level2 >= 1) {
      t.stam += 1;
    }
    text(' ');
    if (s.mch.bedroom.level2 >= 2) {
      t.stam += 2;
    }
    text(' ');
    if (t.stam >= -10) {
      s.stampoints += t.stam;
    }
    text(' ');
  }
  text(' ');
  if (s.plimp[0] >= 1) {
    s.stampoints += 5;
  }
  text(' ');
  if (s.plimp[0] >= 2) {
    s.stampoints += 5;
  }
  text(' ');
  if (s.mcrel.faith === 5) {
    text(' ');
    if (s.mcrel.devotion >= 25) {
      s.stampoints += 3;
    }
    text(' ');
    if (s.mcrel.devotion >= 50) {
      s.stampoints += 2;
    }
    text(' ');
    if (s.mcrel.devotion >= 100) {
      s.stampoints += 3;
    }
    text(' ');
  }
  text(' ');
  if (s.stampoints >= s.masterstamina) {
    s.stampoints = s.masterstamina;
  }
  text(' ');
  if (s.masterhealth <= s.mastermaxhealth) {
    text(' ');
    s.masterhealth += 10;
  }
  text(' ');
  if (s.medicine >= 40) {
    s.masterhealth += 5;
  }
  text(' ');
  if (s.medicine >= 80) {
    s.masterhealth += 5;
  }
  text(' ');
  if (s.medicine >= 130) {
    s.masterhealth += 10;
  }
  text(' ');
  if (s.mctraitz >= 75) {
    s.masterhealth += 5;
  }
  text(' ');
  if (s.ver >= 10810) {
    text(' ');
    if (s.plimp[0] >= 1) {
      s.masterhealth += 12;
    }
    text(' ');
    if (s.plimp[0] >= 2) {
      s.masterhealth += 12;
    }
    text(' ');
    if (s.plimp[0] >= 3) {
      s.masterhealth += 12;
    }
    text(' ');
  }
  text(' ');
  if (s.masterhealth > s.mastermaxhealth) {
    s.masterhealth = s.mastermaxhealth;
  }
  text(' ');
  s.tired = false;
  text(' ');
}
