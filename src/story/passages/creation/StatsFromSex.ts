// Migrated from Twine passage "StatsFromSex".
import { s, text } from '../../api';

export const meta = { name: 'StatsFromSex', tags: [] };

export default function p_StatsFromSex() {
  if (s.action1 === true) {
    text(' ');
    s.lickskill += 30;
    text(' ');
    s.fuckskill += 5;
    text(' ');
  }
  text(' ');
  if (s.action2 === true) {
    text(' ');
    s.lickskill += 15;
    text(' ');
    s.fuckskill += 20;
    text(' ');
  }
  text(' ');
  if (s.action3 === true) {
    text(' ');
    s.manipulate += 10;
    text(' ');
    s.mastercharm += 10;
    text(' ');
  }
  text(' ');
  if (s.action4 === true) {
    text(' ');
    s.kisskill += 20;
    text(' ');
    s.mastercharm += 5;
    text(' ');
  }
  text(' ');
  if (s.action5 === true) {
    text(' ');
    s.manipulate += 15;
    text(' ');
    s.masterwill += 3;
    text(' ');
  }
  text(' ');
  if (s.action6 === true) {
    text(' ');
    s.mastercharm += 30;
    text(' ');
    s.manipulate -= 10;
    text(' ');
  }
  text(' ');
  if (s.action7 === true) {
    text(' ');
    s.whipskill += 25;
    text(' ');
    s.bondskill += 5;
    text(' ');
  }
  text(' ');
  if (s.action8 === true) {
    text(' ');
    s.bondskill += 25;
    text(' ');
    s.whipskill += 5;
    text(' ');
  }
  text(' ');
  if (s.action9 === true) {
    text(' ');
    s.masterstamina += 7;
    text(' ');
    s.masterstrength += 5;
    text(' ');
  }
  text(' ');
  if (s.action13 === true) {
    text(' ');
    s.teeny = 1;
    text(' ');
  }
  text(' ');
  if (s.action14 === true) {
    text(' ');
    s.manipulate += 25;
    text(' ');
    s.mastercharm -= 10;
    text(' ');
  }
  text(' ');
  if (s.action15 === true) {
    text(' ');
    s.arouser = 1;
    text(' ');
  }
  text(' ');
  if (s.event1b === true) {
    text(' ');
    s.build = 2;
    text(' ');
  }
  text(' ');
  if (s.event2b === true) {
    text(' ');
    s.masterstrength -= 5;
    text(' ');
    s.masterdex += 5;
    text(' ');
    s.build = 1;
    text(' ');
  }
  text(' ');
  if (s.event3b === true) {
    text(' ');
    s.masterstrength += 5;
    text(' ');
    s.masterdex -= 5;
    text(' ');
    s.build = 3;
    text(' ');
  }
  text(' ');
  if (s.event1 === true) {
    text(' ');
    s.masterdex += 5;
    text(' ');
    s.masterint -= 3;
    text(' ');
    s.masterwill -= 3;
    text(' ');
    s.masterage = 22;
    text(' ');
  }
  text(' ');
  if (s.event2 === true) {
    text(' ');
    s.masterwill += 1;
    text(' ');
    s.masterint += 1;
    text(' ');
    s.masterdex -= 1;
    text(' ');
    s.masterage = 35;
    text(' ');
  }
  text(' ');
  if (s.event3 === true) {
    text(' ');
    if (s.ver >= 10830) {
      text(' ');
      if (s.masterage === 18) {
        s.masterint -= 3;
        s.aca -= 3;
        s.masterwill -= 3;
        s.masterdex += 5;
        s.masterstealth += 3;
      }
      text(' ');
      if (s.masterage >= 38) {
        s.masterint += 2;
        s.masterwill += 2;
        s.masterdex = -1;
      }
      text(' ');
      if (s.masterage >= 45) {
        s.masterdex -= 2;
        s.aca += 3;
      }
      text(' ');
      if (s.masterage >= 58) {
        s.masterdex -= 3;
        s.aca += 2;
        s.tech += 5;
      }
      text(' ');
    } else {
      text(' ');
      s.masterdex -= 5;
      text(' ');
      s.aca += 3;
      s.tech += 3;
      s.gambling += 3;
      s.survival += 3;
      s.medicine += 3;
      text(' ');
      s.masterage = 50;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.event4 === true) {
    text(' ');
    s.cock = 1;
    text(' ');
  }
  text(' ');
  if (s.event5 === true) {
    text(' ');
    s.cock = 2;
    text(' ');
  }
  text(' ');
  if (s.event6 === true) {
    text(' ');
    s.cock = 3;
    text(' ');
  }
  text(' ');
  if (s.event7 === true) {
    text(' ');
    s.load = 1;
    text(' ');
  }
  text(' ');
  if (s.event8 === true) {
    text(' ');
    s.load = 2;
    text(' ');
  }
  text(' ');
  if (s.event9 === true) {
    text(' ');
    s.load = 3;
    text(' ');
  }
  text(' ');
  s.action1 = false;
  text(' ');
  s.action2 = false;
  text(' ');
  s.action3 = false;
  text(' ');
  s.action4 = false;
  text(' ');
  s.action5 = false;
  text(' ');
  s.action6 = false;
  text(' ');
  s.action7 = false;
  text(' ');
  s.action8 = false;
  text(' ');
  s.action9 = false;
  text(' ');
  s.action10 = false;
  text(' ');
  s.action11 = false;
  text(' ');
  s.action12 = false;
  text(' ');
  s.action13 = false;
  text(' ');
  s.action14 = false;
  text(' ');
  s.action15 = false;
  text(' ');
  s.event1 = false;
  text(' ');
  s.event2 = false;
  text(' ');
  s.event3 = false;
  text(' ');
  s.event4 = false;
  text(' ');
  s.event5 = false;
  text(' ');
  s.event6 = false;
  text(' ');
  s.event7 = false;
  text(' ');
  s.event8 = false;
  text(' ');
  s.event9 = false;
}
