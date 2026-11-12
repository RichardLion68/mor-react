// Migrated from Twine passage "RoomGo2" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'RoomGo2', tags: ['nobr'] };

export default function p_RoomGo2() {
  t.room = 1;
  s.action12 = true;
  s.sexscene = 1;
  if (
    s.girlid === 4 ||
    s.girlid === 15 ||
    s.girlid === 10 ||
    s.girlid === 18 ||
    s.girlid === 40 ||
    s.girlid === 41 ||
    s.girlid === 47 ||
    s.girlid === 126 ||
    s.girlid === 133 ||
    s.girlid === 129 ||
    s.girlid === 215
  ) {
    text(' ');
    t.room = 2;
    text(' ');
    s.sexscene = 2;
    text(' ');
    s.jumpup = 2;
    text(' ');
  }
  if (
    s.girlid === 7 ||
    s.girlid === 9 ||
    s.girlid === 17 ||
    s.girlid === 35 ||
    s.girlid === 43 ||
    s.girlid === 44 ||
    s.girlid === 45 ||
    s.girlid === 50 ||
    s.girlid === 105 ||
    s.girlid === 211 ||
    s.girlid === 212 ||
    s.girlid === 213
  ) {
    text(' ');
    t.room = 3;
    text(' ');
    s.sexscene = 5;
    text(' ');
    s.jumpup = 2;
    text(' ');
    s.goingtooff = true;
    text(' ');
  }
  if (s.girlid === 42) {
    text(' ');
    t.room = 4;
    text(' ');
    s.sexscene = 4;
    text(' ');
    s.action12 = true;
    text(' ');
    s.jumpup = 2;
    text(' ');
    s.goingtolib = true;
    text(' ');
  }
}
