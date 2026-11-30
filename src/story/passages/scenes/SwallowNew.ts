// Migrated from Twine passage "SwallowNew" (tags: nobr).
import { el, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'SwallowNew', tags: ['nobr'] };

export default function p_SwallowNew() {
  t.isinswallow = true;
  if (s.load === 1) {
    text(' ');
    if (t.onlyhalf !== true) {
      text(' ');
      t.npc.semenswallowed += 3;
      text(' ');
      if (s.cumbuild >= 19) {
        t.npc.semenswallowed += 1;
      }
      text(' ');
      t.npc.hunger += 1;
      text(' ');
      if (s.plimp[4] >= 1 && t.npc.happiness <= 89) {
        t.npc.happiness += 2;
      }
      text(' ');
      if (s.plimp[4] >= 1 && t.npc.traitoralfix <= 99 && t.fixran === 1) {
        t.npc.traitoralfix += 1;
      }
      text(' ');
      if (s.plimp[4] >= 1 && s.joyaddict >= 1) {
        text(' ');
        t.checkadd = true;
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      t.npc.semenswallowed += 1;
      text(' ');
    }
    text(' ');
  }
  if (s.load === 2) {
    text(' ');
    if (t.onlyhalf !== true) {
      text(' ');
      t.npc.semenswallowed += 15;
      text(' ');
      if (s.cumbuild >= 19) {
        t.npc.semenswallowed += 3;
      }
      text(' ');
      t.npc.hunger += 3;
      text(' ');
      if (s.plimp[4] >= 1 && t.npc.happiness <= 89) {
        t.npc.happiness += 2;
      }
      text(' ');
      if (s.plimp[4] >= 1 && t.npc.traitoralfix <= 99 && t.fixran === 1) {
        t.npc.traitoralfix += 1;
      }
      text(' ');
      if (s.plimp[4] >= 1 && s.joyaddict >= 1) {
        text(' ');
        t.checkadd = true;
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      t.npc.semenswallowed += 7;
      text(' ');
      if (s.cumbuild >= 19) {
        t.npc.semenswallowed += 1;
      }
      text(' ');
      t.npc.hunger += 1;
      text(' ');
    }
    text(' ');
  }
  if (s.load === 3) {
    text(' ');
    if (t.onlyhalf !== true) {
      text(' ');
      t.npc.semenswallowed += 70;
      text(' ');
      if (s.cumbuild >= 19) {
        t.npc.semenswallowed += 15;
      }
      text(' ');
      t.npc.hunger += 10;
      text(' ');
      if (s.plimp[4] >= 1 && t.npc.happiness <= 89) {
        t.npc.happiness += 2;
      }
      text(' ');
      if (s.plimp[4] >= 1 && t.npc.traitoralfix <= 99 && t.fixran === 1) {
        t.npc.traitoralfix += 1;
      }
      text(' ');
      if (s.plimp[4] >= 1 && s.joyaddict >= 1) {
        text(' ');
        t.checkadd = true;
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      t.npc.semenswallowed += 30;
      text(' ');
      if (s.cumbuild >= 19) {
        t.npc.semenswallowed += 6;
      }
      text(' ');
      t.npc.hunger += 4;
      text(' ');
    }
    text(' ');
  }
  if (t.checkadd === true && s.ownjoyaddict >= 1 && s.joyaddict >= 1) {
    text(' ');
    t.addroll = random(1, 10);
    text(' ');
    t.addroll -= s.load;
    text(' ');
    if (t.npc.traitaddict === 66) {
      text('  ');
      s.missiontake = true;
      text(' ');
      t.npc.traitaddictstr += random(2, 12);
      text(' ');
      t.npc.traitaddictgood = 1;
      text('  ');
    }
    text('  ');
    if (t.addroll <= 1 && t.npc.traitaddict !== 66) {
      t.npc.traitaddictstr = random(2, 10);
      t.npc.traitaddict = 66;
      t.npc.traitaddictgood = 1;
      html('<br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(' has gained an Addiction (Semen)!');
      });
      text(' ');
      s.missiontake = true;
      text(' ');
    }
    text('  ');
    if (t.npc.traitaddictstr >= 120) {
      t.npc.traitaddictstr = 120;
    }
    text(' ');
    s.joyaddict -= s.load;
    text(' ');
    if (s.joyaddict < 0) {
      s.joyaddict = 0;
    }
    text(' ');
  }
}
