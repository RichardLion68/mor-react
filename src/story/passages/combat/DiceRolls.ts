// Migrated from Twine passage "DiceRolls".
import { random, s, t, text } from '../../api';

export const meta = { name: 'DiceRolls', tags: [] };

export default function p_DiceRolls() {
  if (s.dice === 1 || s.dice === undefined) {
    text(' ');
    s.skillroll = random(1, 100);
    text(' ');
  }
  text(' ');
  if (s.dice === 2) {
    text(' ');
    t.roll1 = random(1, 50);
    text(' ');
    t.roll2 = random(1, 50);
    text(' ');
    t.roll1 += t.roll2;
    text(' ');
    s.skillroll = t.roll1;
    text(' ');
    if (s.skillroll === 69 || s.skillroll === 55) {
      s.skillroll = 1;
    }
    text(' ');
  }
  text(' ');
  if (s.dice === 3) {
    text(' ');
    t.roll1 = random(1, 20);
    text(' ');
    t.roll2 = random(1, 20);
    text(' ');
    t.roll3 = random(1, 20);
    text(' ');
    t.roll4 = random(1, 20);
    text(' ');
    t.roll5 = random(1, 20);
    text(' ');
    t.roll1 += t.roll2;
    text(' ');
    t.roll1 += t.roll3;
    text(' ');
    t.roll1 += t.roll4;
    text(' ');
    t.roll1 += t.roll5;
    text(' ');
    s.skillroll = t.roll1;
    text(' ');
    if (s.skillroll === 69 || s.skillroll === 55) {
      s.skillroll = 1;
    }
    text(' ');
  }
  text(' ');
  if (s.diff === 1) {
    s.skillroll -= 15;
    if (s.skillroll <= 0) {
      s.skillroll = 1;
    }
  }
}
