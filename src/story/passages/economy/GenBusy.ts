// Migrated from Twine passage "GenBusy" (tags: nobr).
import { breakLoop, loop, loopWhile, s, t, text, values } from '../../api';

export const meta = { name: 'GenBusy', tags: ['nobr'] };

export default function p_GenBusy() {
  loop(values(s.npc), (v) => {
    t.checkbusy = v;
    text('  ');
    if (s.checknpcbusy) {
      text(' \t');
      t.checkbusy = s.checknpcbusy;
      text(' ');
    }
    text(' ');
    if (
      (t.checkbusy.busy !== 55 &&
        t.checkbusy.busy !== 56 &&
        t.checkbusy.dayblock !== 25 &&
        t.checkbusy.dayblock !== 26 &&
        (t.checkbusy.dayblock <= 408 || t.checkbusy.dayblock === 705 || t.checkbusy.dayblock === 706)) ||
      t.checkbusy.dayblock === 999
    ) {
      text('  ');
      if (s.jobsettings !== undefined) {
        text(' \t \t');
        t.notbusy = [-1, 2, 3];
        text(' \t');
        t.jobentry = -1;
        text('     ');
        t.i = 0;
        loopWhile(
          () => t.i < s.jobsettings.length,
          () => {
            t.i++;
          },
          () => {
            text('     \t');
            if (s.jobsettings[t.i][3].includes(t.checkbusy.dayblock)) {
              text('         \t');
              t.jobentry = t.i;
              text('             ');
              breakLoop();
              text('         ');
            }
            text('     ');
          },
        );
        text(' \t');
        if (!t.notbusy.includes(t.jobentry)) {
          text('     \t');
          if (s.daycount >= s.jobsettings[t.jobentry][0] && s.daycount < s.jobsettings[t.jobentry][1]) {
            text('         \t');
            t.checkbusy.busy = 1;
            text('             ');
            s.busytime = (s.jobsettings[t.jobentry][1] / 10) % 24;
            text('         ');
          } else {
            text('         \t');
            t.checkbusy.busy = 0;
            text('        \t         ');
          }
          text('     ');
        } else {
          text('     \t');
          t.checkbusy.busy = 0;
          text('     ');
        }
        text(' ');
      }
      text('   ');
      if (s.daycount >= 180 && s.daycount <= 200 && t.checkbusy.activityblock >= 1) {
        text(' \t');
        t.checkbusy.busy = 2;
        text(' ');
      }
      text('  ');
      if (s.daycount >= 239 || s.daycount <= 64) {
        text(' ');
        t.checkbusy.busy = 4;
        text(' ');
      }
      text('  ');
      if (t.checkbusy.dayoff >= 1) {
        text(' ');
        t.checkbusy.busy = 5;
        text(' ');
      }
      text('  ');
      if (t.checkbusy.dayblock === 705) {
        text(' ');
        if (s.daycount >= 180 && s.daycount < 240) {
          t.checkbusy.busy = 1;
          s.busytime = 24;
        } else {
          t.checkbusy.busy = 0;
        }
        text(' ');
      }
      text('  ');
      if (t.checkbusy.bondage >= 1) {
        text(' ');
        t.checkbusy.busy = 10;
        text(' ');
      }
      text(' ');
    } else {
      text('  ');
      t.checkbusy.busy = 1;
      text('  ');
    }
    text(' ');
    if (s.checknpcbusy) {
      text(' \t');
      delete s.checknpcbusy;
      text('     ');
      breakLoop();
      text(' ');
    }
    text('  ');
  });
}
