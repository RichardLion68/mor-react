// Migrated from Twine passage "RanCheck" (tags: nobr).
import { include, s, t, text } from '../../api';

export const meta = { name: 'RanCheck', tags: ['nobr'] };

export default function p_RanCheck() {
  include('PicCheck');
  t.testres = t.respic;
  if (t.girlid >= 18 && t.girlid !== 42 && t.girlid !== 45 && t.girlid !== 52) {
    text(' ');
    if (
      t.girlid <= 113 ||
      t.girlid === 116 ||
      t.girlid === 117 ||
      t.girlid === 118 ||
      t.girlid === 119 ||
      t.girlid === 120 ||
      t.girlid === 126 ||
      t.girlid === 129 ||
      t.girlid === 133 ||
      t.girlid === 134 ||
      t.girlid === 136 ||
      t.girlid === 154 ||
      t.girlid === 124 ||
      t.girlid === 129 ||
      t.girlid === 133 ||
      t.girlid === 135 ||
      t.girlid === 138 ||
      t.girlid === 137 ||
      t.girlid === 140 ||
      t.girlid === 168 ||
      t.girlid === 170 ||
      t.girlid === 179 ||
      t.girlid === 180 ||
      t.girlid === 182 ||
      t.girlid === 184 ||
      t.girlid === 199 ||
      t.girlid === 201 ||
      t.girlid === 202 ||
      t.girlid >= 204 ||
      t.girlid === 300
    ) {
      text(' ');
      t.respic = 1;
      text(' ');
      t.whois = t.girlid;
      text('  ');
      if (s.state === 0) {
        text(' ');
        t.img = 'C:/Telsior/Pics/AvRan/Av' + s.girlid + '/';
        text(' ');
        if (s.sandman === 1 && t.npcok === true) {
          t.img = 'C:/Telsior/Mods/Sandman/Pics/AvRan/Av' + t.girlid + '/';
        }
        text(' ');
      } else {
        text(' ');
        t.img = 'Pics/AvRan/Av' + s.girlid + '/';
        text(' ');
        if (s.sandman === 1 && t.npcok === true) {
          t.img = 'Mods/Sandman/Pics/AvRan/Av' + t.girlid + '/';
        }
        text(' ');
      }
      text('   ');
      if (t.girlid <= 51 || t.girlid === 54 || t.girlid === 55) {
        text(' ');
        if (s.state === 0) {
          text(' ');
          t.img = 'C:/Telsior/Pics/Av' + s.girlid + '/';
          text(' ');
          if (s.sandman === 1 && t.npcok === true) {
            t.img = 'C:/Telsior/Mods/Sandman/Pics/Av' + t.girlid + '/';
          }
          text(' ');
        } else {
          text(' ');
          t.img = 'Pics/Av' + s.girlid + '/';
          text(' ');
          if (s.sandman === 1 && t.npcok === true) {
            t.img = 'Mods/Sandman/Pics/Av' + t.girlid + '/';
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    } else {
      text('  ');
      if (s.state === 0) {
        text(' ');
        t.img = 'C:/Telsior/Pics/AvRan/Body1/';
        text(' ');
      } else {
        text(' ');
        t.img = 'Pics/AvRan/Body1/';
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
}
