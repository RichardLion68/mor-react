// Migrated from Twine passage "SweatYield" (tags: nobr).
import { include, s, t, text } from '../../api';

export const meta = { name: 'SweatYield', tags: ['nobr'] };

export default function p_SweatYield() {
  if (t.houseshow === true) {
    text(' ');
    t.income = t.active.other2 * 10;
    text(' ');
    if (t.active.other1 >= 100) {
      t.income *= 2;
    }
    text('  ');
    if (t.active.other4 >= 30) {
      t.income *= 1.05;
    }
    text(' ');
    if (t.active.other4 >= 60) {
      t.income *= 1.08;
    }
    text(' ');
    if (t.active.other4 >= 90) {
      t.income *= 1.1;
    }
    text(' ');
    if (t.active.other4 >= 120) {
      t.income *= 1.12;
    }
    text(' ');
    if (t.active.level === 1) {
      t.income *= 1.26;
    }
    text(' ');
    if (t.active.level >= 2) {
      t.income *= 1.56;
    }
    text(' ');
    if (t.active.level2 === 1) {
      t.income *= 1.56;
    }
    text(' ');
    if (t.active.level2 === 2) {
      t.income *= 2.36;
    }
    text(' ');
    if (t.active.level2 === 3) {
      t.income *= 3.9;
    }
    text(' ');
    t.dic = t.active.other5;
    text(' ');
    t.dic0 = t.active.other2;
    text(' ');
    t.dic /= t.dic0;
    text(' ');
    if (t.dic <= 39) {
      t.income *= 0.87;
    }
    text(' ');
    if (t.dic >= 60 && t.dic <= 79) {
      t.income *= 1.08;
    }
    text(' ');
    if (t.dic >= 80) {
      t.income *= 1.08;
    }
    text(' ');
    if (s.workfester >= 100) {
      t.income *= 1.05;
    }
    text(' ');
    if (s.repairfester >= 100 && s.repairfester <= 199) {
      t.income *= 0.95;
    }
    text(' ');
    if (s.repairfester >= 200) {
      t.income *= 0.85;
    }
    text(' ');
    t.income = Math.round(t.income);
    text(' ');
  }
  if (t.ecoshow === true) {
    text(' ');
    t.totsweat = 0;
    text(' ');
    t.income = 0;
    text(' ');
    if (s.mch.yardslot1.type === 3 && s.mch.yardslot1.task === 3) {
      text(' ');
      t.active = s.mch.yardslot1;
      text(' ');
      include('SweatYield2');
      text(' ');
      t.checker1 = t.totsweat;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot2.type === 3 && s.mch.yardslot2.task === 3) {
      text(' ');
      t.active = s.mch.yardslot2;
      text(' ');
      include('SweatYield2');
      text(' ');
      t.checker2 = t.totsweat;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot3.type === 3 && s.mch.yardslot3.task === 3) {
      text(' ');
      t.active = s.mch.yardslot3;
      text(' ');
      include('SweatYield2');
      text(' ');
      t.checker3 = t.totsweat;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot4.type === 3 && s.mch.yardslot4.task === 3) {
      text(' ');
      t.active = s.mch.yardslot4;
      text(' ');
      include('SweatYield2');
      text(' ');
      t.checker4 = t.totsweat;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot7.type === 3 && s.mch.yardslot7.task === 3) {
      text(' ');
      t.active = s.mch.yardslot7;
      text(' ');
      include('SweatYield2');
      text(' ');
      t.checker7 = t.totsweat;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot8.type === 3 && s.mch.yardslot8.task === 3) {
      text(' ');
      t.active = s.mch.yardslot8;
      text(' ');
      include('SweatYield2');
      text(' ');
      t.checker8 = t.totsweat;
      text(' ');
    }
    text(' ');
    t.totsweat = Math.round(t.totsweat);
    text(' ');
    if (t.totsweat >= 1) {
      s.cashtot += t.totsweat;
    }
    text('  ');
  }
}
