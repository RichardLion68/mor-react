// Migrated from Twine passage "FacMain" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'FacMain', tags: ['nobr'] };

export default function p_FacMain() {
  if (t.faccy.level >= 1) {
    text('  ');
    t.mainshow += 20;
    text(' ');
    s.cashtot -= 20;
    text(' ');
  }
  if (t.faccy.level >= 2) {
    text('  ');
    t.mainshow += 40;
    text(' ');
    s.cashtot -= 40;
    text(' ');
  }
  if (t.faccy.level2 >= 1) {
    text('  ');
    t.mainshow += 20;
    text(' ');
    s.cashtot -= 20;
    text(' ');
  }
  if (t.faccy.level2 >= 2) {
    text('  ');
    t.mainshow += 40;
    text(' ');
    s.cashtot -= 40;
    text(' ');
  }
  if (t.faccy.level2 >= 3) {
    text('  ');
    t.mainshow += 60;
    text(' ');
    s.cashtot -= 60;
    text(' ');
  }
  if (t.faccy.other2 >= 1) {
    text('  ');
    t.mainshow += 20;
    text(' ');
    s.cashtot -= 20;
    text(' ');
  }
  if (t.faccy.other2 >= 3) {
    text('  ');
    t.mainshow += 20;
    text(' ');
    s.cashtot -= 20;
    text(' ');
  }
  if (t.faccy.other2 >= 6) {
    text('  ');
    t.mainshow += 30;
    text(' ');
    s.cashtot -= 30;
    text(' ');
  }
  if (t.faccy.other2 >= 10) {
    text('  ');
    t.mainshow += 20;
    text(' ');
    s.cashtot -= 20;
    text(' ');
  }
  if (t.faccy.setting1 >= 1 && s.ownfusion === undefined) {
    text('  ');
    t.mainshow += 30;
    text(' ');
    s.cashtot -= 30;
    text(' ');
  }
  if (t.faccy.setting2 >= 1 && s.ownfusion === undefined) {
    text('  ');
    t.mainshow += 150;
    text(' ');
    s.cashtot -= 150;
    text(' ');
  }
}
