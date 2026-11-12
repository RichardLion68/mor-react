// Migrated from Twine passage "SweatYield2" (tags: nobr).
import { t } from '../../api';

export const meta = { name: 'SweatYield2', tags: ['nobr'] };

export default function p_SweatYield2() {
  t.income = t.active.other2 * 10;
  if (t.active.other1 >= 100) {
    t.income *= 2;
  }
  if (t.active.other4 >= 30) {
    t.income *= 1.05;
  }
  if (t.active.other4 >= 60) {
    t.income *= 1.08;
  }
  if (t.active.other4 >= 90) {
    t.income *= 1.1;
  }
  if (t.active.other4 >= 120) {
    t.income *= 1.12;
  }
  if (t.active.level === 1) {
    t.income *= 1.26;
  }
  if (t.active.level >= 2) {
    t.income *= 1.56;
  }
  if (t.active.level2 === 1) {
    t.income *= 1.56;
  }
  if (t.active.level2 === 2) {
    t.income *= 2.36;
  }
  if (t.active.level2 === 3) {
    t.income *= 3.9;
  }
  t.dic = t.active.other5;
  t.dic0 = t.active.other2;
  t.dic /= t.dic0;
  if (t.dic <= 39) {
    t.income *= 0.87;
  }
  if (t.dic >= 60 && t.dic <= 79) {
    t.income *= 1.08;
  }
  if (t.dic >= 80) {
    t.income *= 1.08;
  }
  t.totsweat += t.income;
  t.income = 0;
}
