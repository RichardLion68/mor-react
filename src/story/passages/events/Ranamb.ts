// Migrated from Twine passage "Ranamb" (tags: nobr).
import { random, s, t } from '../../api';

export const meta = { name: 'Ranamb', tags: ['nobr'] };

export default function p_Ranamb() {
  t.ranamb = random(1, 20);
  if (s.mcpower >= 15) {
    t.ranamb += 1;
  }
  if (s.mcpower >= 25) {
    t.ranamb += 1;
  }
  if (s.daycount >= 200 || s.daycount <= 40) {
    t.ranamb -= 1;
  }
  if (s.npc.av27.state >= 1) {
    if (s.npc.av27.dayblock === 999) {
      t.ranamb += 1;
    }
  }
  if (s.npc.av34.state >= 1) {
    if (s.npc.av34.dayblock === 999) {
      t.ranamb += 1;
    }
  }
  if (s.justgotamb === true) {
    t.ranamb += 99;
  }
  if (s.faction.bandit.standing >= 70) {
    t.ranamb += 2;
  }
}
