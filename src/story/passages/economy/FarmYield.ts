// Migrated from Twine passage "FarmYield" (tags: nobr).
import { s, t } from '../../api';

export const meta = { name: 'FarmYield', tags: ['nobr'] };

export default function p_FarmYield() {
  if (t.fyield === 9) {
    t.farm = s.mch.yardslot9;
  }
  if (t.fyield === 21) {
    t.farm = s.mch.yardslot20;
  }
  t.farmfood = 2;
  t.farmmain = 3;
  if (t.farm.level >= 1) {
    t.farmfood += 1;
    t.farmmain += 3;
  }
  if (t.farm.level >= 2) {
    t.farmfood += 2;
    t.farmmain += 1;
  }
  if (t.farm.level >= 3) {
    t.farmfood += 2;
    t.farmmain += 2;
  }
  if (t.farm.other1 >= 0) {
    t.farmfood += 0.5;
  }
  if (t.farm.other2 >= 0) {
    t.farmfood += 0.5;
  }
  if (t.farm.other3 >= 0) {
    t.farmfood += 0.5;
  }
  if (t.farm.other4 >= 0) {
    t.farmfood += 0.5;
  }
  if (t.farm.other1 >= 1) {
    t.farmfood += t.farm.other1;
  }
  if (t.farm.other2 >= 1) {
    t.farmfood += t.farm.other2;
  }
  if (t.farm.other3 >= 1) {
    t.farmfood += t.farm.other3;
  }
  if (t.farm.other4 >= 1) {
    t.farmfood += t.farm.other4;
  }
  if (t.farm.other1 >= 1) {
    t.farmfood *= t.farm.other1;
  }
  if (t.farm.other2 >= 1) {
    t.farmfood *= t.farm.other2;
  }
  if (t.farm.other3 >= 1) {
    t.farmfood *= t.farm.other3;
  }
  if (t.farm.other4 >= 1) {
    t.farmfood *= t.farm.other4;
  }
  t.workers = t.farm.other5;
  t.fored = t.farm.other7;
  t.fored *= 0.5;
  t.fored = Math.round(t.fored);
  if (t.fored >= 15) {
    t.farmmain -= 1;
  }
  if (t.fored >= 25) {
    t.farmmain -= 1;
  }
  if (t.fored >= 50) {
    t.farmmain -= 3;
  }
  if (t.fored >= 1) {
    t.farmfood += t.fored;
  }
  t.farmfood *= t.workers;
  t.farmmain *= t.workers;
  t.farmfood *= 0.048;
  if (t.fyield === 21) {
    t.farmfood *= s.mch.yardslot20.farmterrain;
  }
  t.farmmain += 70;
  if (t.farm.setting1 === 1) {
    t.farmfood = 0;
    t.farmmain = 0;
  }
  t.farmmain = Math.round(t.farmmain);
  t.farmfood = Math.round(t.farmfood);
}
