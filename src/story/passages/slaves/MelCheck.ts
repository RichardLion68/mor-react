// Migrated from Twine passage "MelCheck" (tags: nobr).
import { s, text } from '../../api';

export const meta = { name: 'MelCheck', tags: ['nobr'] };

export default function p_MelCheck() {
  s.melboost = -5;
  s.trainboost = -5;
  if (s.mch !== undefined) {
    text(' ');
    if (s.mch.yardslot1.type === 4) {
      text(' ');
      if (s.mch.yardslot1.level >= 0) {
        text(' ');
        s.trainboost += 5;
        text(' ');
        s.melboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot1.level >= 1) {
        text(' ');
        s.trainboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot1.level >= 2) {
        text(' ');
        s.trainboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot1.level2 >= 1) {
        text(' ');
        s.melboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot1.level2 >= 3) {
        text(' ');
        s.melboost += 5;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot2.type === 4) {
      text(' ');
      if (s.mch.yardslot2.level >= 0) {
        text(' ');
        s.trainboost += 5;
        text(' ');
        s.melboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot2.level >= 1) {
        text(' ');
        s.trainboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot2.level >= 2) {
        text(' ');
        s.trainboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot2.level2 >= 1) {
        text(' ');
        s.melboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot2.level2 >= 3) {
        text(' ');
        s.melboost += 5;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot3.type === 4) {
      text(' ');
      if (s.mch.yardslot3.level >= 0) {
        text(' ');
        s.trainboost += 5;
        text(' ');
        s.melboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot3.level >= 1) {
        text(' ');
        s.trainboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot3.level >= 2) {
        text(' ');
        s.trainboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot3.level2 >= 1) {
        text(' ');
        s.melboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot3.level2 >= 3) {
        text(' ');
        s.melboost += 5;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot4.type === 4) {
      text(' ');
      if (s.mch.yardslot4.level >= 0) {
        text(' ');
        s.trainboost += 5;
        text(' ');
        s.melboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot4.level >= 1) {
        text(' ');
        s.trainboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot4.level >= 2) {
        text(' ');
        s.trainboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot4.level2 >= 1) {
        text(' ');
        s.melboost += 5;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot4.level2 >= 3) {
        text(' ');
        s.melboost += 5;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.melboost >= 10) {
      s.melboost = 10;
    }
    text(' ');
    if (s.trainboost >= 10) {
      s.trainboost = 10;
    }
    text(' ');
    if (s.chdo >= 3) {
      s.melboost += 5;
    }
    text(' ');
  }
}
