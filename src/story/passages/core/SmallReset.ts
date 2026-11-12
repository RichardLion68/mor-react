// Migrated from Twine passage "SmallReset" (tags: nobr).
import { random, s, t, text, values } from '../../api';

export const meta = { name: 'SmallReset', tags: ['nobr'] };

export default function p_SmallReset() {
  delete s.checkingstats;
  delete s.comesfromdream;
  delete s.showstudy;
  delete s.showteach;
  t.huran = random(1, 10);
  for (t.gra of values(s.npc)) {
    text(' ');
    if (t.gra.dayblock === 999 && t.gra.likesadist <= 39 && t.gra.humiliation <= 14 && t.gra.armorwear === 'none') {
      text(' ');
      if (t.gra.wear === 'naked' || t.gra.wear === 'harness' || t.gra.wear === 'harness') {
        text(' ');
        if (t.huran <= 2) {
          t.gra.humiliation += 1;
        }
        text(' ');
        if (t.gra.masterlove >= 20 && t.huran <= 6) {
          t.gra.masterlove -= 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.gra.dayblock === 999 && t.gra.likesadist <= 9 && t.gra.humiliation <= 14 && t.gra.armorwear === 'none') {
      text(' ');
      if (t.gra.wear === 'naked' || t.gra.wear === 'harness' || t.gra.wear === 'harness' || t.gra.wear === 'string') {
        text(' ');
        if (t.huran <= 5) {
          t.gra.humiliation += 1;
        }
        text(' ');
        if (t.gra.masterlove >= 20) {
          t.gra.masterlove -= 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
