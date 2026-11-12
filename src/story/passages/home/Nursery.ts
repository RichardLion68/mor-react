// Migrated from Twine passage "Nursery" (tags: nobr).
import { either, s, t, text, values } from '../../api';

export const meta = { name: 'Nursery', tags: ['nobr'] };

export default function p_Nursery() {
  for (t.testnurse of values(s.nursery)) {
    text('     ');
    if (t.testnurse.state === 0) {
      text('         ');
      if (s.onechild === undefined) {
        text('                 ');
        t.testnurse.state = 1;
        text('         ');
        s.onechild = 1;
        text('    ');
        t.testnurse.mother = t.npc.girlname;
        text('       ');
        t.testnurse.sex = either(0, 1);
        text('    ');
        if (s.birthsex === 1) {
          text('       ');
          t.testnurse.sex = either(0, 0, 0, 1);
          text('       ');
        }
        text('                 ');
        if (s.birthsex === 3) {
          text('       ');
          t.testnurse.sex = either(0, 1, 1, 1);
          text('       ');
        }
        text('              ');
        t.testnurse.smart = t.npc.int;
        text('             ');
        t.testnurse.age = 0;
        text('                                      ');
        t.testnurse.name = 'CHILD';
        text('             ');
        t.testnurse.phys = t.npc.body;
        text('                         ');
        t.testnurse.smart = t.npc.int;
        text('                               ');
        t.testnurse.smart -= either(0, 0, 0, 5, 5);
        text(' ');
        if (s.masterint <= 39) {
          t.testnurse.smart -= 10;
        }
        text(' ');
        if (s.masterint >= 90) {
          t.testnurse.smart += 10;
        }
        text('       ');
        t.testnurse.beauty = t.npc.beauty;
        text('       ');
        t.testnurse.beauty += either(0, 0, 0, 5, 5);
        text('       ');
        t.testnurse.nimble = t.npc.dex;
        text('             ');
        t.testnurse.dis = 0;
        text('             ');
        if (t.npc.traitwork >= 90) {
          t.testnurse.dis += 5;
        }
        text('             ');
        if (t.npc.traitbreed >= 1) {
          t.npc.happiness += 15;
          t.npc.masterlove += 15;
        }
        text('       ');
        t.testnurse.nimble -= either(0, 0, 0, 5, 5);
        text('       ');
        t.testnurse.father = s.pcFirstName;
        text('       ');
        s.childevent2 = t.npc.girlname;
        text('             ');
        s.childevent2sex = t.testnurse.sex;
        text('     ');
      }
      text('     ');
    }
    text(' ');
  }
}
