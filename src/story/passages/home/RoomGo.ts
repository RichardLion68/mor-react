// Migrated from Twine passage "RoomGo" (tags: nobr).
import { include, link, s, t, text } from '../../api';

export const meta = { name: 'RoomGo', tags: ['nobr'] };

export default function p_RoomGo() {
  t.room = 1;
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
  }
  if (
    s.girlid === 7 ||
    s.girlid === 9 ||
    s.girlid === 17 ||
    s.girlid === 35 ||
    s.girlid === 43 ||
    s.girlid === 44 ||
    s.girlid === 105 ||
    s.girlid === 211 ||
    s.girlid === 212 ||
    s.girlid === 213
  ) {
    text(' ');
    t.room = 3;
    text(' ');
  }
  if (s.girlid === 42) {
    text(' ');
    t.room = 4;
    text(' ');
  }
  if (s.ignorethis === undefined) {
    text(' ');
    include('RoomGo2');
    text(' ');
  } else {
    text(' ');
    if (t.oralgo === true) {
      text(' ');
      if (t.room === 1) {
        link('The bedroom', 'Oralmaster', () => {
          s.sexscene = 1;
          s.action12 = true;
        });
        text(' ');
      }
      text(' ');
      if (t.room === 2) {
        link('The living room', 'Oralmaster', () => {
          s.sexscene = 2;
          s.action12 = true;
          s.jumpup = 2;
        });
      }
      text(' ');
      if (t.room === 3) {
        link('The office', 'Oralmaster', () => {
          s.sexscene = 5;
          s.action12 = true;
          s.jumpup = 2;
          s.goingtooff = true;
        });
      }
      text(' ');
      if (t.room === 4) {
        link('The library', 'Oralmaster', () => {
          s.sexscene = 4;
          s.action12 = true;
          s.jumpup = 2;
          s.goingtolib = true;
        });
      }
      text(' ');
    } else if (t.analgo === true) {
      text(' ');
      if (t.room === 1) {
        text(' ');
        link('The bedroom', 'Analini', () => {
          s.sexscene = 1;
          s.action12 = true;
        });
        text(' ');
      }
      text(' ');
      if (t.room === 2) {
        text(' ');
        link('The livingroom', 'Analini', () => {
          s.sexscene = 2;
          s.action12 = true;
        });
        text(' ');
      }
      text(' ');
      if (t.room === 3) {
        text(' ');
        link('The office', 'Analini', () => {
          s.sexscene = 5;
          s.action12 = true;
          s.goingtooff = true;
        });
        text(' ');
      }
      text(' ');
      if (t.room === 4) {
        link('The library', 'Analini', () => {
          s.sexscene = 4;
          s.action12 = true;
          s.jumpup = 2;
          s.goingtolib = true;
        });
      }
      text(' ');
    } else {
      text(' ');
      if (t.room === 1) {
        text(' ');
        link('The bedroom', 'Pussymaster', () => {
          s.sexscene = 1;
          s.action12 = true;
        });
        text(' ');
      }
      text(' ');
      if (t.room === 2) {
        text(' ');
        link('The livingroom', 'Pussymaster', () => {
          s.sexscene = 2;
          s.action12 = true;
        });
        text(' ');
      }
      text(' ');
      if (t.room === 3) {
        text(' ');
        link('The office', 'Pussymaster', () => {
          s.sexscene = 5;
          s.action12 = true;
          s.goingtooff = true;
        });
        text(' ');
      }
      text(' ');
      if (t.room === 4) {
        link('The library', 'Pussymaster', () => {
          s.sexscene = 4;
          s.action12 = true;
          s.jumpup = 2;
          s.goingtolib = true;
        });
      }
      text(' ');
    }
    text(' ');
  }
}
