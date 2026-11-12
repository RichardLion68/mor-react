// Migrated from Twine passage "FoodEf" (tags: nobr).
import { s, t, text, values } from '../../api';

export const meta = { name: 'FoodEf', tags: ['nobr'] };

export default function p_FoodEf() {
  if (t.food.level === 0) {
    text(' ');
    t.yardfood += 2;
    text(' ');
  }
  if (t.food.level === 1) {
    text(' ');
    t.yardfood += 4;
    text(' ');
  }
  if (t.food.level === 2) {
    text(' ');
    t.yardfood += 8;
    text(' ');
  }
  if (t.food.level2 === 1) {
    text(' ');
    t.yardfood += 4;
    text(' ');
  }
  if (t.food.level2 === 2) {
    text(' ');
    t.yardfood += 6;
    text(' ');
  }
  if (t.food.level2 === 3) {
    text(' ');
    t.yardfood += 8;
    text(' ');
  }
  for (t.mai of values(s.npc)) {
    text(' ');
    if (t.mai.dayblock === 12 && t.mai.girlid === 12) {
      t.maigard = true;
    }
    text(' ');
  }
  if (t.maigard === true) {
    t.yardfood += 2;
  }
}
