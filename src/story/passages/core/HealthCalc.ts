// Migrated from Twine passage "HealthCalc" (tags: nobr).
import { s, t, text, values } from '../../api';

export const meta = { name: 'HealthCalc', tags: ['nobr'] };

export default function p_HealthCalc() {
  for (t.testh of values(s.npc)) {
    text(' ');
    if (t.testh.state >= 0) {
      text(' ');
      if (t.testh.himp === undefined) {
        text(' ');
        t.testh.himp = 0;
        text(' ');
        if (t.testh.girlid === 29) {
          t.testh.himp = 1;
        }
        text(' ');
        t.chep = true;
        text(' ');
        t.idcom = t.testh.girlid;
        text(' ');
      }
      text(' ');
      t.testh.toughness = t.testh.maxstamina;
      text(' ');
      t.testh.toughness += t.testh.str;
      text(' ');
      if (t.testh.body <= 1) {
        t.bod = 0;
      }
      text(' ');
      if (t.testh.body === 2) {
        t.bod = 10;
      }
      text(' ');
      if (t.testh.body === 3) {
        t.bod = 35;
      }
      text(' ');
      if (t.testh.body === 4) {
        t.bod = 70;
      }
      text(' ');
      if (t.testh.body === 5) {
        t.bod = 100;
      }
      text(' ');
      if (t.testh.body === 6) {
        t.bod = 90;
      }
      text(' ');
      if (t.testh.body === 7) {
        t.bod = 110;
      }
      text(' ');
      if (t.testh.body === 8) {
        t.bod = 125;
      }
      text(' ');
      if (t.testh.body === 9) {
        t.bod = 150;
      }
      text(' ');
      t.testh.toughness += t.bod;
      text(' ');
      t.testh.toughness /= 2;
      text(' ');
      if (t.testh.girlid === 31) {
        t.testh.toughness *= 0.7;
      }
      text('   ');
      if (t.testh.himp >= 1) {
        t.testh.toughness += 25;
      }
      text(' ');
      if (t.testh.himp >= 2) {
        t.testh.toughness += 50;
      }
      text(' ');
      if (t.testh.himp >= 3) {
        t.testh.toughness += 50;
      }
      text(' ');
      if (t.testh.himp >= 4) {
        t.testh.toughness += 50;
      }
      text(' ');
      if (t.testh.himp >= 5) {
        t.testh.toughness += 50;
      }
      text('  ');
      if (t.testh.legimp === 2) {
        t.testh.toughness += 15;
      }
      text(' ');
      t.testh.toughness = Math.round(t.testh.toughness);
      text(' ');
      if (t.chep === true && t.idcom === t.testh.girlid) {
        text(' ');
        t.testh.health = t.testh.toughness;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
