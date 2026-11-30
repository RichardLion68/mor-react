// Migrated from Twine passage "MasterMidnight" (tags: nobr).
import { include, s, t, text, values } from '../../api';

export const meta = { name: 'MasterMidnight', tags: ['nobr'] };

export default function p_MasterMidnight() {
  if (t.npc !== undefined) {
    t.npcholder = t.npc;
  }
  t.slavemercs = 0;
  s.bedgirls = 0;
  s.relats = [];
  t.paysal = s.cash;
  s.lastfood = 0;
  t.roommates = {};
  t.numnpcs = 0;
  t.prows = 0;
  t.prowler = false;
  for (t.i = 1; t.i < 10; t.i++) {
    text(' \t');
    t.roommates[10 + t.i] = [];
    text(' ');
  }
  text('  ');
  t.roommates[70] = [];
  text(' ');
  for (t.npc of values(s.npc)) {
    text(' \t');
    if (t.npc.dayblock === 703) {
      text('         ');
      t.roommates[70].push(t.npc);
      text('     ');
    } else if (t.npc.sleep in t.roommates) {
      text('     \t');
      t.roommates[t.npc.sleep].push(t.npc);
      text('        \t     ');
    }
    text('     ');
    if (t.npc.state >= 1 && t.npc.bondage <= 0 && t.npc.avatarunc !== true) {
      text(' \t\t');
      t.numnpcs += 1;
      text('     ');
    }
    text('     ');
    if (t.npc.girlid === 353 && t.npc.bondage <= 0 && t.npc.state === 1) {
      text(' \t\t');
      t.prowler = true;
      text(' \t\t');
      t.prows += 1;
      text(' \t');
    }
    text(' ');
  }
  text(' ');
  delete t.npc;
  text('  ');
  for (t.testnpc of values(s.npc)) {
    text('     ');
    if (t.testnpc.state >= 0 || t.testnpc.state === -2) {
      text('         ');
      t.npc = t.testnpc;
      text('         ');
      include('Mid');
      text('     ');
    }
    text(' ');
  }
  if (t.npcholder !== undefined) {
    t.npc = t.npcholder;
  }
}
