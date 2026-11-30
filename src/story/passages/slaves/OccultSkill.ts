// Migrated from Twine passage "OccultSkill" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'OccultSkill', tags: ['nobr'] };

export default function p_OccultSkill() {
  if (t.mind === true) {
    text(' ');
    if (s.occult <= 29) {
      t.cost = 3;
      t.eff = 5;
    }
    text(' ');
    if (s.occult >= 30 && s.occult <= 74) {
      t.cost = 1;
      t.eff = 5;
    }
    text(' ');
    if (s.occult >= 75) {
      t.cost = 1;
      t.eff = 6;
    }
    text(' ');
    if (s.mcsynth >= 70) {
      t.cost *= 3;
    } else if (s.mcsynth >= 40) {
      t.cost *= 2;
    }
    text(' ');
  }
  if (t.aff === true) {
    text(' ');
    if (s.occult <= 29) {
      t.cost2 = 3;
      t.eff2 = 20;
    }
    text(' ');
    if (s.occult >= 30 && s.occult <= 74) {
      t.cost2 = 2;
      t.eff2 = 25;
    }
    text(' ');
    if (s.occult >= 75) {
      t.cost2 = 1;
      t.eff2 = 25;
    }
    text(' ');
    if (s.mcsynth >= 70) {
      t.cost2 *= 3;
    } else if (s.mcsynth >= 40) {
      t.cost2 *= 2;
    }
    text(' ');
  }
  if (t.combaty === true) {
    text(' ');
    if (s.occult <= 29) {
      t.hpcost = 3;
      t.mchp = 75;
    }
    text(' ');
    if (s.occult >= 30 && s.occult <= 74) {
      t.hpcost = 2;
      t.mchp = 100;
    }
    text(' ');
    if (s.occult >= 75) {
      t.hpcost = 1;
      t.mchp = 125;
    }
    text(' ');
    if (s.mcsynth >= 70) {
      t.hpcost *= 3;
    } else if (s.mcsynth >= 40) {
      t.hpcost *= 2;
    }
    text(' ');
  }
}
