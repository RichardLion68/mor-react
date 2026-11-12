// Migrated from Twine passage "AutoTarget".
import { s, t, text } from '../../api';

export const meta = { name: 'AutoTarget', tags: [] };

export default function p_AutoTarget() {
  t.enemies = 0;
  text(' ');
  if (s.enemy1_state >= 1) {
    t.enemies += 1;
  }
  text(' ');
  if (s.enemy2_state >= 1) {
    t.enemies += 1;
  }
  text(' ');
  if (s.enemy3_state >= 1) {
    t.enemies += 1;
  }
  text(' ');
  if (s.enemy4_state >= 1) {
    t.enemies += 1;
  }
  text(' ');
  if (s.enemy5_state >= 1) {
    t.enemies += 1;
  }
  text(' ');
  if (s.enemy6_state >= 1) {
    t.enemies += 1;
  }
  text(' ');
  if (s.action === 1 && t.enemies <= 1) {
    text(' ');
    if (s.enemy1_state >= 1) {
      text(' ');
      s.calc = 1;
      text('  ');
      s.action = 2;
      text('  ');
      s.action1 = false;
      text(' ');
      s.hits = true;
      text(' ');
    }
    text(' ');
    if (s.enemy2_state >= 1) {
      text(' ');
      s.calc = 2;
      text('  ');
      s.action = 2;
      text('  ');
      s.action1 = false;
      text(' ');
      s.hits = true;
      text(' ');
    }
    text(' ');
    if (s.enemy3_state >= 1) {
      text(' ');
      s.calc = 3;
      text('  ');
      s.action = 2;
      text('  ');
      s.action1 = false;
      text(' ');
      s.hits = true;
      text(' ');
    }
    text(' ');
    if (s.enemy4_state >= 1) {
      text(' ');
      s.calc = 4;
      text('  ');
      s.action = 2;
      text('  ');
      s.action1 = false;
      text(' ');
      s.hits = true;
      text(' ');
    }
    text(' ');
    if (s.enemy5_state >= 1) {
      text(' ');
      s.calc = 5;
      text('  ');
      s.action = 2;
      text('  ');
      s.action1 = false;
      text(' ');
      s.hits = true;
      text(' ');
    }
    text(' ');
  }
}
