// Migrated from Twine passage "NPCInjector" (tags: nobr).
import { capture, html, include, s, t, text, values } from '../../api';

export const meta = { name: 'NPCInjector', tags: ['nobr'] };

export default function p_NPCInjector() {
  if (s.state === 0) {
    html(' <strong>ENGINE EXECUTED:</strong> NPCInjector.<br>');
  }
  text(' ');
  if (t.outadd >= 100) {
    t.ranstart = true;
  }
  text(' ');
  if (t.ranstart === true) {
    text(' ');
    if (t.outadd >= 100) {
      t.stoploop = true;
      include('GenSlave');
    }
    text('  ');
    for (t.testnpc of values(s.npc)) {
      text('     ');
      if (t.testnpc.state <= -1 && t.testnpc.actnpc >= 99 && s.done !== 1 && s.done !== 2) {
        text(' ');
        t.testnpc.state = 1;
        text(' ');
        t.testnpc.status = 2;
        text(' ');
        t.testnpc.ostatus = 2;
        text('  ');
        if (s.takeslot >= 1) {
          text(' ');
          t.testnpc.status = 1;
          text(' ');
          t.testnpc.ostatus = 1;
          text(' ');
        }
        text(' ');
        t.npc = t.testnpc;
        text(' ');
        include('AvToNew');
        text(' ');
        capture(['testnpc.actnpc'], () => {
          text(' ');
          t.addid = t.testnpc.actnpc;
          text(' ');
          t.addid += 1;
          text(' ');
        });
        text(' ');
        s.done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  } else {
    text(' ');
    s.done = 1;
    text('  ');
    if (t.call === 1) {
      text(' ');
      include('Lovisa');
      text(' ');
      t.npc = s.npc.av1;
      text(' ');
      s.npc.av1.state = 1;
      text(' ');
    }
    text(' ');
    if (t.call === 2) {
      text(' ');
      include('Rebecca');
      text(' ');
      t.npc = s.npc.av2;
      text(' ');
      s.npc.av2.state = 1;
      text(' ');
    }
    text(' ');
    if (t.call === 3) {
      text(' ');
      include('Amelia');
      text(' ');
      t.npc = s.npc.av3;
      text(' ');
      s.npc.av3.state = 1;
      text(' ');
    }
    text(' ');
    if (t.call === 4) {
      text(' ');
      include('Juno');
      text(' ');
      t.npc = s.npc.av4;
      text(' ');
      s.npc.av4.state = 1;
      text(' ');
    }
    text(' ');
    if (t.call === 5) {
      text(' ');
      include('Piper');
      text(' ');
      t.npc = s.npc.av5;
      text(' ');
      s.npc.av5.state = 1;
      text(' ');
    }
    text(' ');
    if (t.call === 6) {
      text(' ');
      include('Michelle');
      text(' ');
      t.npc = s.npc.av6;
      text(' ');
      s.npc.av6.state = 1;
      text(' ');
      t.noadd = true;
      text(' ');
    }
    text(' ');
    if (t.call === 7) {
      text(' ');
      include('Nicole');
      text(' ');
      t.npc = s.npc.av7;
      text(' ');
      s.npc.av7.state = 1;
      text(' ');
    }
    text(' ');
    if (t.call === 8) {
      text(' ');
      include('Rachel');
      text(' ');
      t.npc = s.npc.av8;
      text(' ');
      s.npc.av8.state = 1;
      text(' ');
    }
    text(' ');
    if (t.call === 9) {
      text(' ');
      include('Sofia');
      text(' ');
      t.npc = s.npc.av9;
      text(' ');
      s.npc.av9.state = 1;
      text(' ');
    }
    text(' ');
    if (t.call === 10) {
      text(' ');
      include('Averil');
      text(' ');
      t.npc = s.npc.av10;
      text(' ');
      s.npc.av10.state = 1;
      text(' ');
    }
    text(' ');
    if (t.call === 11) {
      text(' ');
      include('Aria');
      text(' ');
      t.npc = s.npc.av11;
      text(' ');
      s.npc.av11.state = 1;
      text(' ');
      if (s.quest_aria === 1) {
        text(' ');
        s.quest_aria = 2;
        text(' ');
        t.jor = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.call === 12) {
      text(' ');
      include('Mai-Lynn');
      text(' ');
      t.npc = s.npc.av12;
      text(' ');
      s.npc.av12.state = 1;
      text(' ');
    }
    text(' ');
    if (t.call === 13) {
      text(' ');
      include('Caitlin');
      text(' ');
      t.npc = s.npc.av13;
      text(' ');
      s.npc.av13.state = 1;
      text(' ');
    }
    text(' ');
    if (t.call === 14) {
      text(' ');
      include('Emily');
      text(' ');
      t.npc = s.npc.av14;
      text(' ');
      s.npc.av14.state = 1;
      text(' ');
      if (s.quest_bro <= 5) {
        text(' ');
        s.quest_bro = 6;
        text(' ');
        t.jor = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.call === 15) {
      text(' ');
      include('Eliana');
      text(' ');
      t.npc = s.npc.av15;
      text(' ');
      s.npc.av15.state = 1;
      text(' ');
    }
    text(' ');
    if (t.call === 16) {
      text(' ');
      include('Dakota');
      text(' ');
      t.npc = s.npc.av16;
      text(' ');
      s.npc.av16.state = 1;
      text(' ');
    }
    text(' ');
    if (t.call === 17) {
      text(' ');
      include('Aisha');
      text(' ');
      t.npc = s.npc.av17;
      text(' ');
      s.npc.av17.state = 1;
      text(' ');
    }
    text(' ');
    t.addid = t.npc.actnpc;
    text(' ');
    t.addid += 1;
    text(' ');
    include('AvToNew');
    text(' ');
  }
  text(' ');
  if (s.done === 1 && t.noadd !== true) {
    text(' ');
    s.addnpc = t.addid;
    text(' ');
    include('AddNpc');
    text(' ');
    s.done = 2;
    text(' ');
  }
  delete s.done;
}
