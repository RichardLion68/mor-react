// Migrated from Twine passage "House" (tags: no-transition gray nobr menu).
import {
  action,
  el,
  hovertip,
  html,
  image,
  imageLink,
  include,
  link,
  print,
  random,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'House', tags: ['no-transition', 'gray', 'nobr', 'menu'] };

export default function p_House() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      include('GirlCheck');
      text(' ');
      include('GuardPool');
      text(' ');
      t.npcs2 = 0;
      text(' ');
      for (t.testnpc of values(s.npc)) {
        text('     ');
        if (t.testnpc.state >= 1) {
          text('         ');
          t.npcs2 += 1;
          text('     ');
        }
        text(' ');
      }
      text(' ');
      if (s.upaction >= 0 && s.upaction <= 2) {
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        text(' ');
        if (s.upaction <= 2) {
          text(' ');
          s.upact -= 1;
          text(' ');
        }
        text(' ');
        delete s.upaction;
        text(' ');
      }
      text(' ');
      include('HouseIni');
      text(' ');
      if (s.bugfix2 !== true) {
        text(' ');
        s.delcom = 5;
        text(' ');
        s.bugfix2 = true;
        text(' ');
      }
      text(' ');
      s.comesfromyard = true;
      text(' ');
      if (s.delcom >= 1) {
        text(' ');
        if (s.delcom === 1) {
          text(' ');
          if (s.mch.yardslot1.type === 1) {
            s.wood += 145;
          }
          text(' ');
          s.mch.yardslot1.name = 'Empty';
          text(' ');
          s.mch.yardslot1.type = 0;
          text(' ');
          s.mch.yardslot1.level = 0;
          text(' ');
          s.mch.yardslot1.level2 = 0;
          text(' ');
          s.mch.yardslot1.task = 0;
          text(' ');
          s.mch.yardslot1.focus = 0;
          text(' ');
          s.mch.yardslot1.other1 = 0;
          text(' ');
          s.mch.yardslot1.other2 = 0;
          text(' ');
          s.mch.yardslot1.other3 = 0;
          text(' ');
          s.mch.yardslot1.other4 = 0;
          text(' ');
          s.mch.yardslot1.other5 = 0;
          text(' ');
          s.mch.yardslot1.other6 = 0;
          text(' ');
          s.mch.yardslot1.other7 = 0;
          text(' ');
          s.mch.yardslot1.setting1 = 0;
          text(' ');
          s.mch.yardslot1.setting2 = 0;
          text(' ');
          s.mch.yardslot1.setting3 = 0;
          text(' ');
        }
        text(' ');
        if (s.delcom === 2) {
          text(' ');
          s.mch.yardslot2.name = 'Empty';
          text(' ');
          s.mch.yardslot2.type = 0;
          text(' ');
          s.mch.yardslot2.level = 0;
          text(' ');
          s.mch.yardslot2.level2 = 0;
          text(' ');
          s.mch.yardslot2.task = 0;
          text(' ');
          s.mch.yardslot2.focus = 0;
          text(' ');
          s.mch.yardslot2.other1 = 0;
          text(' ');
          s.mch.yardslot2.other2 = 0;
          text(' ');
          s.mch.yardslot2.other3 = 0;
          text(' ');
          s.mch.yardslot2.other4 = 0;
          text(' ');
          s.mch.yardslot2.other5 = 0;
          text(' ');
          s.mch.yardslot2.other6 = 0;
          text(' ');
          s.mch.yardslot2.other7 = 0;
          text(' ');
          s.mch.yardslot2.setting1 = 0;
          text(' ');
          s.mch.yardslot2.setting2 = 0;
          text(' ');
          s.mch.yardslot2.setting3 = 0;
          text(' ');
        }
        text(' ');
        if (s.delcom === 3) {
          text(' ');
          s.mch.yardslot3.name = 'Empty';
          text(' ');
          s.mch.yardslot3.type = 0;
          text(' ');
          s.mch.yardslot3.level = 0;
          text(' ');
          s.mch.yardslot3.level2 = 0;
          text(' ');
          s.mch.yardslot3.task = 0;
          text(' ');
          s.mch.yardslot3.focus = 0;
          text(' ');
          s.mch.yardslot3.other1 = 0;
          text(' ');
          s.mch.yardslot3.other2 = 0;
          text(' ');
          s.mch.yardslot3.other3 = 0;
          text(' ');
          s.mch.yardslot3.other4 = 0;
          text(' ');
          s.mch.yardslot3.other5 = 0;
          text(' ');
          s.mch.yardslot3.other6 = 0;
          text(' ');
          s.mch.yardslot3.other7 = 0;
          text(' ');
          s.mch.yardslot3.setting1 = 0;
          text(' ');
          s.mch.yardslot3.setting2 = 0;
          text(' ');
          s.mch.yardslot3.setting3 = 0;
          text(' ');
        }
        text(' ');
        if (s.delcom === 4) {
          text(' ');
          s.mch.yardslot4.name = 'Empty';
          text(' ');
          s.mch.yardslot4.type = 0;
          text(' ');
          s.mch.yardslot4.level = 0;
          text(' ');
          s.mch.yardslot4.level2 = 0;
          text(' ');
          s.mch.yardslot4.task = 0;
          text(' ');
          s.mch.yardslot4.focus = 0;
          text(' ');
          s.mch.yardslot4.other1 = 0;
          text(' ');
          s.mch.yardslot4.other2 = 0;
          text(' ');
          s.mch.yardslot4.other3 = 0;
          text(' ');
          s.mch.yardslot4.other4 = 0;
          text(' ');
          s.mch.yardslot4.other5 = 0;
          text(' ');
          s.mch.yardslot4.other6 = 0;
          text(' ');
          s.mch.yardslot4.other7 = 0;
          text(' ');
          s.mch.yardslot4.setting1 = 0;
          text(' ');
          s.mch.yardslot4.setting2 = 0;
          text(' ');
          s.mch.yardslot4.setting3 = 0;
          text(' ');
        }
        text(' ');
        if (s.delcom === 5) {
          text(' ');
          s.mch.yardslot5.name = 'Podium';
          text(' ');
          s.mch.yardslot5.type = 0;
          text(' ');
          s.mch.yardslot5.level = 0;
          text(' ');
          s.mch.yardslot5.level2 = 0;
          text(' ');
          s.mch.yardslot5.task = 0;
          text(' ');
          s.mch.yardslot5.focus = 0;
          text(' ');
          s.mch.yardslot5.other1 = 0;
          text(' ');
          s.mch.yardslot5.other2 = 0;
          text(' ');
          s.mch.yardslot5.other3 = 0;
          text(' ');
          s.mch.yardslot5.other4 = 0;
          text(' ');
          s.mch.yardslot5.other5 = 0;
          text(' ');
          s.mch.yardslot5.other6 = 0;
          text(' ');
          s.mch.yardslot5.other7 = 0;
          text(' ');
          s.mch.yardslot5.setting1 = 0;
          text(' ');
          s.mch.yardslot5.setting2 = 0;
          text(' ');
          s.mch.yardslot5.setting3 = 0;
          text(' ');
        }
        text(' ');
        if (s.delcom === 7) {
          text(' ');
          s.mch.yardslot7.name = 'Empty';
          text(' ');
          s.mch.yardslot7.type = 0;
          text(' ');
          s.mch.yardslot7.level = 0;
          text(' ');
          s.mch.yardslot7.level2 = 0;
          text(' ');
          s.mch.yardslot7.task = 0;
          text(' ');
          s.mch.yardslot7.focus = 0;
          text(' ');
          s.mch.yardslot7.other1 = 0;
          text(' ');
          s.mch.yardslot7.other2 = 0;
          text(' ');
          s.mch.yardslot7.other3 = 0;
          text(' ');
          s.mch.yardslot7.other4 = 0;
          text(' ');
          s.mch.yardslot7.other5 = 0;
          text(' ');
          s.mch.yardslot7.other6 = 0;
          text(' ');
          s.mch.yardslot7.other7 = 0;
          text(' ');
          s.mch.yardslot7.setting1 = 0;
          text(' ');
          s.mch.yardslot7.setting2 = 0;
          text(' ');
          s.mch.yardslot7.setting3 = 0;
          text(' ');
          delete s.comesfrommytav;
          text('  ');
        }
        text(' ');
        if (s.delcom === 8) {
          text(' ');
          s.mch.yardslot8.name = 'Empty';
          text(' ');
          s.mch.yardslot8.type = 0;
          text(' ');
          s.mch.yardslot8.level = 0;
          text(' ');
          s.mch.yardslot8.level2 = 0;
          text(' ');
          s.mch.yardslot8.task = 0;
          text(' ');
          s.mch.yardslot8.focus = 0;
          text(' ');
          s.mch.yardslot8.other1 = 0;
          text(' ');
          s.mch.yardslot8.other2 = 0;
          text(' ');
          s.mch.yardslot8.other3 = 0;
          text(' ');
          s.mch.yardslot8.other4 = 0;
          text(' ');
          s.mch.yardslot8.other5 = 0;
          text(' ');
          s.mch.yardslot8.other6 = 0;
          text(' ');
          s.mch.yardslot8.other7 = 0;
          text(' ');
          s.mch.yardslot8.setting1 = 0;
          text(' ');
          s.mch.yardslot8.setting2 = 0;
          text(' ');
          s.mch.yardslot8.setting3 = 0;
          text(' ');
          delete s.comesfrommytav;
          text('  ');
        }
        text(' ');
        if (s.delcom === 10) {
          text(' ');
          s.mch.shrine.level2 = 0;
          text(' ');
        }
        text(' ');
        s.event = 0;
        text(' ');
        s.event2 = 0;
        text(' ');
        delete s.delcom;
        text(' ');
      }
      text(' ');
      if (s.action >= 1) {
        text(' ');
        if (s.activehslot === 1) {
          text(' ');
          t.active = s.mch.yardslot1;
          text(' ');
        }
        text(' ');
        if (s.activehslot === 2) {
          text(' ');
          t.active = s.mch.yardslot2;
          text(' ');
        }
        text(' ');
        if (s.activehslot === 3) {
          text(' ');
          t.active = s.mch.yardslot3;
          text(' ');
        }
        text(' ');
        if (s.activehslot === 4) {
          text(' ');
          t.active = s.mch.yardslot4;
          text(' ');
        }
        text(' ');
        if (s.activehslot === 5) {
          text(' ');
          t.active = s.mch.yardslot5;
          text(' ');
        }
        text(' ');
        if (s.activehslot === 6) {
          text(' ');
          t.active = s.mch.yardslot6;
          text(' ');
        }
        text(' ');
        if (s.activehslot === 7) {
          text(' ');
          t.active = s.mch.yardslot7;
          text(' ');
        }
        text(' ');
        if (s.activehslot === 8) {
          text(' ');
          t.active = s.mch.yardslot8;
          text(' ');
        }
        text(' ');
        if (s.activehslot === 9) {
          text(' ');
          t.active = s.mch.yardslot9;
          text(' ');
        }
        text(' ');
        if (s.activehslot === 10) {
          text(' ');
          t.active = s.mch.shrine;
          text(' ');
        }
        text(' ');
        if (s.activehslot === 11) {
          text(' ');
          t.active = s.mch.yardslot10;
          text(' ');
        }
        text(' ');
        if (s.activehslot === 12) {
          text(' ');
          t.active = s.mch.yardslot11;
          text(' ');
        }
        text('  ');
        if (s.activehslot === 20) {
          text(' ');
          t.active = s.mch.yardslot20;
          text(' ');
        }
        text('   ');
        if (s.upaction >= 3 && s.upaction <= 5 && t.active.type === 16) {
          text('  ');
          if (s.activehslot === 11) {
            text(' ');
            t.active.silveroreav += random(50000, 90000);
            text(' ');
            t.active.goldoreav += random(50000, 70000);
            text(' ');
          }
          text('  ');
          if (s.activehslot === 12) {
            text(' ');
            t.active.copperoreav += random(75000, 99000);
            text(' ');
            t.active.ironoreav += random(45000, 77000);
            text(' ');
          }
          text(' ');
          delete s.upaction;
          text(' ');
        }
        text('   ');
        if (t.active.type === 1) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 550;
          }
          text(' ');
          if (t.active.level === 2) {
            t.active.level = 1;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = -99;
          }
          text(' ');
          if (t.active.level2 === 0) {
            t.ucost2 = 300;
          }
          text(' ');
          if (t.active.level2 === 1) {
            t.ucost2 = 400;
          }
          text(' ');
          if (t.active.level2 === 2) {
            t.ucost2 = -99;
          }
          text(' ');
        }
        text('  ');
        if (t.active.type === 3) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 20000;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = 50000;
          }
          text(' ');
          if (t.active.level === 2) {
            t.ucost = -99;
          }
          text(' ');
          if (t.active.level2 === 0) {
            t.ucost2 = 25000;
          }
          text(' ');
          if (t.active.level2 === 1) {
            t.ucost2 = 150000;
          }
          text(' ');
          if (t.active.level2 === 2) {
            t.ucost2 = 300000;
          }
          text(' ');
          if (t.active.level2 === 3) {
            t.ucost2 = -99;
          }
          text(' ');
        }
        text('  ');
        if (t.active.type === 4) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 5000;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = 7500;
          }
          text(' ');
          if (t.active.level === 2) {
            t.ucost = -99;
          }
          text(' ');
          if (t.active.level2 === 0) {
            t.ucost2 = 300;
          }
          text(' ');
          if (t.active.level2 === 1) {
            t.ucost2 = 3000;
          }
          text(' ');
          if (t.active.level2 === 2) {
            t.ucost2 = 20000;
          }
          text(' ');
          if (t.active.level2 === 3) {
            t.ucost2 = -99;
          }
          text(' ');
        }
        text('  ');
        if (t.active.type === 5) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 10000;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = 25000;
          }
          text(' ');
          if (t.active.level === 2) {
            t.ucost = -99;
          }
          text(' ');
          if (t.active.level2 === 0) {
            t.ucost2 = 3000;
          }
          text(' ');
          if (t.active.level2 === 1) {
            t.ucost2 = 30000;
          }
          text(' ');
          if (t.active.level2 === 2) {
            t.ucost2 = 75000;
          }
          text(' ');
          if (t.active.level2 === 3) {
            t.ucost2 = -99;
          }
          text(' ');
        }
        text('  ');
        if (t.active.type === 6) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 7000;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = 20000;
          }
          text(' ');
          if (t.active.level === 2) {
            t.ucost = -99;
          }
          text(' ');
          if (t.active.level2 === 0) {
            t.ucost2 = 3000;
          }
          text(' ');
          if (t.active.level2 === 1) {
            t.ucost2 = 6000;
          }
          text(' ');
          if (t.active.level2 === 2) {
            t.ucost2 = 15000;
          }
          text(' ');
          if (t.active.level2 === 3) {
            t.ucost2 = -99;
          }
          text(' ');
        }
        text('  ');
        if (t.active.type === 8) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 7000;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = 20000;
          }
          text(' ');
          if (t.active.level === 2) {
            t.ucost = -99;
          }
          text(' ');
          if (t.active.level2 === 0) {
            t.ucost2 = 3000;
          }
          text(' ');
          if (t.active.level2 === 1) {
            t.ucost2 = 60000;
          }
          text(' ');
          if (t.active.level2 === 2) {
            t.ucost2 = 150000;
          }
          text(' ');
          if (t.active.level2 === 3) {
            t.ucost2 = -99;
          }
          text(' ');
        }
        text('  ');
        if (t.active.type === 10) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 1000;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = 7500;
          }
          text(' ');
          if (t.active.level === 2) {
            t.ucost = -99;
          }
          text(' ');
          if (t.active.level2 === 0) {
            t.ucost2 = 900;
          }
          text(' ');
          if (t.active.level2 === 1) {
            t.ucost2 = 7000;
          }
          text(' ');
          if (t.active.level2 === 2) {
            t.ucost2 = 25000;
          }
          text(' ');
          if (t.active.level2 === 3) {
            t.ucost2 = -99;
          }
          text(' ');
        }
        text('  ');
        if (t.active.type === 9) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 700;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = 1000;
          }
          text(' ');
          if (t.active.level === 2) {
            t.ucost = -99;
          }
          text(' ');
          if (t.active.level2 === 0) {
            t.ucost2 = 300;
          }
          text(' ');
          if (t.active.level2 === 1) {
            t.ucost2 = 600;
          }
          text(' ');
          if (t.active.level2 === 2) {
            t.ucost2 = 3500;
          }
          text(' ');
          if (t.active.level2 === 3) {
            t.ucost2 = -99;
          }
          text(' ');
        }
        text('  ');
        if (t.active.type === 11) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 5000;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = 25000;
          }
          text(' ');
          if (t.active.level === 2) {
            t.ucost = -99;
          }
          text(' ');
        }
        text('  ');
        if (t.active.type === 12) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 350;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = -99;
          }
          text(' ');
        }
        text('  ');
        if (t.active.type === 13) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 1200;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = 15000;
          }
          text(' ');
          if (t.active.level === 2) {
            t.ucost = -99;
          }
          text(' ');
          if (t.active.level2 === 0) {
            t.ucost2 = 300;
          }
          text(' ');
          if (t.active.level2 === 1) {
            t.ucost2 = 600;
          }
          text(' ');
          if (t.active.level2 === 2) {
            t.ucost2 = 3500;
          }
          text(' ');
          if (t.active.level2 === 3) {
            t.ucost2 = -99;
          }
          text(' ');
        }
        text('  ');
        if (t.active.type === 14) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 5000;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = 15000;
          }
          text(' ');
          if (t.active.level === 2) {
            t.ucost = -99;
          }
          text(' ');
          if (t.active.level2 === 0) {
            t.ucost2 = 5000;
          }
          text(' ');
          if (t.active.level2 === 1) {
            t.ucost2 = 15000;
          }
          text(' ');
          if (t.active.level2 === 2) {
            t.ucost2 = 35000;
          }
          text(' ');
          if (t.active.level2 === 3) {
            t.ucost2 = -99;
          }
          text(' ');
        }
        text('  ');
        if (t.active.type === 15) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 9000;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = 15000;
          }
          text(' ');
          if (t.active.level === 2) {
            t.ucost = 45000;
          }
          text(' ');
          if (t.active.level === 3) {
            t.ucost = -99;
          }
          text(' ');
          if (t.active.level2 === 0) {
            t.ucost2 = 150000;
          }
          text(' ');
          if (t.active.level2 === 1) {
            t.ucost2 = -99;
          }
          text(' ');
          if (t.active.other1 === 0) {
            t.ucost3 = 9000;
          }
          text(' ');
          if (t.active.other1 === 1) {
            t.ucost3 = 35000;
          }
          text(' ');
          if (t.active.other1 === 2) {
            t.ucost3 = 55000;
          }
          text(' ');
          if (t.active.other5 >= 5) {
            t.ucost3 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 15) {
            t.ucost3 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 45) {
            t.ucost3 *= 0.5;
          }
          text(' ');
          if (t.active.other1 === 3) {
            t.ucost3 = -99;
          }
          text(' ');
          if (t.active.other2 === 0) {
            t.ucost4 = 9000;
          }
          text(' ');
          if (t.active.other2 === 1) {
            t.ucost4 = 35000;
          }
          text(' ');
          if (t.active.other2 === 2) {
            t.ucost4 = 55000;
          }
          text(' ');
          if (t.active.other5 >= 5) {
            t.ucost4 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 15) {
            t.ucost4 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 45) {
            t.ucost4 *= 0.5;
          }
          text(' ');
          if (t.active.other2 === 3) {
            t.ucost4 = -99;
          }
          text(' ');
          if (t.active.other3 === 0) {
            t.ucost5 = 9000;
          }
          text(' ');
          if (t.active.other3 === 1) {
            t.ucost5 = 35000;
          }
          text(' ');
          if (t.active.other3 === 2) {
            t.ucost5 = 55000;
          }
          text(' ');
          if (t.active.other5 >= 5) {
            t.ucost5 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 15) {
            t.ucost5 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 45) {
            t.ucost5 *= 0.5;
          }
          text(' ');
          if (t.active.other3 === 3) {
            t.ucost5 = -99;
          }
          text(' ');
        }
        text('  ');
        if (t.active.type === 16) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 9000;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = 15000;
          }
          text(' ');
          if (t.active.level === 2) {
            t.ucost = 45000;
          }
          text(' ');
          if (t.active.level === 3) {
            t.ucost = -99;
          }
          text(' ');
          if (t.active.level2 === 0) {
            t.ucost2 = 150000;
          }
          text(' ');
          if (t.active.level2 === 1) {
            t.ucost2 = -99;
          }
          text(' ');
          if (t.active.other1 === 0) {
            t.ucost3 = 9000;
          }
          text(' ');
          if (t.active.other1 === 1) {
            t.ucost3 = 35000;
          }
          text(' ');
          if (t.active.other1 === 2) {
            t.ucost3 = 65000;
          }
          text(' ');
          if (t.active.other5 >= 5) {
            t.ucost3 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 15) {
            t.ucost3 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 45) {
            t.ucost3 *= 0.5;
          }
          text(' ');
          if (t.active.other1 === 3) {
            t.ucost3 = -99;
          }
          text(' ');
          if (t.active.other2 === 0) {
            t.ucost4 = 9000;
          }
          text(' ');
          if (t.active.other2 === 1) {
            t.ucost4 = 35000;
          }
          text(' ');
          if (t.active.other2 === 2) {
            t.ucost4 = 65000;
          }
          text(' ');
          if (t.active.other5 >= 5) {
            t.ucost4 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 15) {
            t.ucost4 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 45) {
            t.ucost4 *= 0.5;
          }
          text(' ');
          if (t.active.other2 === 3) {
            t.ucost4 = -99;
          }
          text(' ');
          if (t.active.other3 === 0) {
            t.ucost5 = 9000;
          }
          text(' ');
          if (t.active.other3 === 1) {
            t.ucost5 = 35000;
          }
          text(' ');
          if (t.active.other3 === 2) {
            t.ucost5 = 65000;
          }
          text(' ');
          if (t.active.other5 >= 5) {
            t.ucost5 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 15) {
            t.ucost5 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 45) {
            t.ucost5 *= 0.5;
          }
          text(' ');
          if (t.active.other3 === 3) {
            t.ucost5 = -99;
          }
          text('  ');
          if (t.active.other9 === 0) {
            t.ucost7 = 15000;
          }
          text(' ');
          if (t.active.other9 === 1) {
            t.ucost7 = 35000;
          }
          text(' ');
          if (t.active.other9 === 2) {
            t.ucost7 = 95000;
          }
          text(' ');
          if (t.active.other5 >= 5) {
            t.ucost7 *= 0.67;
          }
          text(' ');
          if (t.active.other5 >= 15) {
            t.ucost7 *= 0.67;
          }
          text(' ');
          if (t.active.other5 >= 45) {
            t.ucost7 *= 0.67;
          }
          text(' ');
          if (t.ucost7 >= 1) {
            t.ucost7 = Math.round(t.ucost7);
          }
          text(' ');
          if (t.active.other9 === 3) {
            t.ucost7 = -99;
          }
          text('  ');
        }
        text('   ');
        if (t.active.type === 17) {
          text(' ');
          if (t.active.level === 0) {
            t.ucost = 9000;
          }
          text(' ');
          if (t.active.level === 1) {
            t.ucost = 15000;
          }
          text(' ');
          if (t.active.level === 2) {
            t.ucost = 45000;
          }
          text(' ');
          if (t.active.level === 3) {
            t.ucost = -99;
          }
          text(' ');
          if (t.active.level2 === 0) {
            t.ucost2 = 150000;
          }
          text(' ');
          if (t.active.level2 === 1) {
            t.ucost2 = -99;
          }
          text(' ');
          if (t.active.other1 === 0) {
            t.ucost3 = 9000;
          }
          text(' ');
          if (t.active.other1 === 1) {
            t.ucost3 = 35000;
          }
          text(' ');
          if (t.active.other1 === 2) {
            t.ucost3 = 95000;
          }
          text(' ');
          if (t.active.other5 >= 5) {
            t.ucost3 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 15) {
            t.ucost3 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 45) {
            t.ucost3 *= 0.5;
          }
          text(' ');
          if (t.active.other1 === 3) {
            t.ucost3 = -99;
          }
          text(' ');
          if (t.active.other2 === 0) {
            t.ucost4 = 9000;
          }
          text(' ');
          if (t.active.other2 === 1) {
            t.ucost4 = 35000;
          }
          text(' ');
          if (t.active.other2 === 2) {
            t.ucost4 = 95000;
          }
          text(' ');
          if (t.active.other5 >= 5) {
            t.ucost4 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 15) {
            t.ucost4 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 45) {
            t.ucost4 *= 0.5;
          }
          text(' ');
          if (t.active.other2 === 3) {
            t.ucost4 = -99;
          }
          text(' ');
          if (t.active.other3 === 0) {
            t.ucost5 = 9000;
          }
          text(' ');
          if (t.active.other3 === 1) {
            t.ucost5 = 35000;
          }
          text(' ');
          if (t.active.other3 === 2) {
            t.ucost5 = 95000;
          }
          text(' ');
          if (t.active.other5 >= 5) {
            t.ucost5 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 15) {
            t.ucost5 *= 0.5;
          }
          text(' ');
          if (t.active.other5 >= 45) {
            t.ucost5 *= 0.5;
          }
          text(' ');
          if (t.active.other3 === 3) {
            t.ucost5 = -99;
          }
          text(' ');
          if (t.active.other9 === 0) {
            t.ucost7 = 15000;
          }
          text(' ');
          if (t.active.other9 === 1) {
            t.ucost7 = 35000;
          }
          text(' ');
          if (t.active.other9 === 2) {
            t.ucost7 = 95000;
          }
          text(' ');
          if (t.active.other5 >= 5) {
            t.ucost7 *= 0.67;
          }
          text(' ');
          if (t.active.other5 >= 15) {
            t.ucost7 *= 0.67;
          }
          text(' ');
          if (t.active.other5 >= 45) {
            t.ucost7 *= 0.67;
          }
          text(' ');
          if (t.ucost7 >= 1) {
            t.ucost7 = Math.round(t.ucost7);
          }
          text(' ');
          if (t.active.other9 === 3) {
            t.ucost7 = -99;
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.activehouse === 1 && s.action <= 0) {
        html('<div class="headsign">REDHAVEN STREET</div>');
        el('div', { class: 'yard' }, () => {
          image(s.imgpath + 'Home/yard1.jpg');
        });
        if (s.ownpot >= 1) {
          el('div', { class: 'pots' }, () => {
            image(s.imgpath + 'Home/pots.png');
          });
        }
        text(' ');
        if (s.npc.av49.state >= 1) {
          text(' ');
          if (s.npc.av49.dayblock === 16) {
            el('div', { class: 'bofors' }, () => {
              image(s.imgpath + 'Home/bofors.png');
            });
          }
          text(' ');
        }
        text(' ');
        if (s.chdo >= 3) {
          el('div', { class: 'hika' }, () => {
            image(s.imgpath + 'Home/hika.png');
          });
        }
        el('div', { class: 'cellardown' }, () => {
          hovertip('enter basement', () => {
            text(' ');
            imageLink(s.imgpath + 'Home/cellardown.png', 'House2', () => {
              s.floor = 0;
              s.stairs = true;
              s.activeroom = 0;
            });
            text(' ');
          });
        });
        el('div', { class: 'shrine' }, () => {
          hovertip(
            () => {
              show(s.mch.shrine.name, '$mch.shrine.name');
            },
            () => {
              text(' ');
              if (s.mch.shrine.level <= 1) {
                text(' ');
                imageLink(s.imgpath + 'Home/yardbutt.png', 'House', () => {
                  s.action = 1;
                  s.activehslot = 10;
                  s.adpos = 0;
                });
                text(' ');
              } else {
                text(' ');
                imageLink(s.imgpath + 'Home/bigshrine.png', 'House', () => {
                  s.action = 1;
                  s.activehslot = 10;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
            },
          );
        });
        el('div', { class: 'housebutt lighthover' }, () => {
          hovertip('enter house', () => {
            text(' ');
            imageLink(s.imgpath + 'Home/yardbutt.png', 'House2');
            text(' ');
          });
        });
        el('div', { class: 'butt2 lighthover' }, () => {
          hovertip(
            () => {
              show(s.mch.yardslot6.name, '$mch.yardslot6.name');
            },
            () => {
              text(' ');
              imageLink(s.imgpath + 'Home/gatehouse.png', 'House', () => {
                s.action = 1;
                s.activehslot = 6;
              });
              text(' ');
            },
          );
        });
        if (s.mch.yardslot1.level >= 1 && s.mch.yardslot1.type === 1) {
          el('div', { class: 'grovegarden' }, () => {
            image(s.imgpath + 'Home/grovegarden.png');
          });
        }
        text(' ');
        if (s.mch.yardslot1.type === 1) {
          el('div', { class: 'butt1' }, () => {
            hovertip(
              () => {
                show(s.mch.yardslot1.name, '$mch.yardslot1.name');
              },
              () => {
                text(' ');
                imageLink(s.imgpath + 'Home/yardbutt.png', 'House', () => {
                  s.action = 1;
                  s.activehslot = 1;
                });
                text(' ');
              },
            );
          });
        }
        text(' ');
        if (s.mch.yardslot1.type === 0) {
          el('div', { class: 'build1 lighthover' }, () => {
            imageLink(s.imgpath + 'Home/build_fill.png', 'House', () => {
              s.action = 2;
              s.action2 = 0;
              s.activehslot = 1;
            });
          });
        }
        el('div', { class: 'build1' }, () => {
          if (s.mch.yardslot1.type === 4) {
            text(' ');
            hovertip(
              () => {
                show(s.mch.yardslot1.name, '$mch.yardslot1.name');
              },
              () => {
                text(' ');
                if (s.mch.yardslot1.level <= 0) {
                  text(' ');
                  imageLink(s.imgpath + 'Home/dojo1.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 1;
                  });
                  text(' ');
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Home/dojo2.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 1;
                  });
                  text(' ');
                }
                text(' ');
              },
            );
            text(' ');
          }
          text(' ');
          if (s.mch.yardslot1.type === 3) {
            text(' ');
            hovertip(
              () => {
                show(s.mch.yardslot1.name, '$mch.yardslot1.name');
              },
              () => {
                text(' ');
                imageLink(s.imgpath + 'Home/factory1.png', 'House', () => {
                  s.action = 1;
                  s.activehslot = 1;
                });
                text(' ');
              },
            );
            text(' ');
          }
          text(' ');
          if (s.mch.yardslot1.type === 5) {
            text(' ');
            hovertip(
              () => {
                show(s.mch.yardslot1.name, '$mch.yardslot1.name');
              },
              () => {
                text(' ');
                imageLink(s.imgpath + 'Home/stables1.png', 'House', () => {
                  s.action = 1;
                  s.activehslot = 1;
                });
                text(' ');
              },
            );
            text(' ');
          }
          text(' ');
          if (s.mch.yardslot1.type === 6) {
            text(' ');
            hovertip(
              () => {
                show(s.mch.yardslot1.name, '$mch.yardslot1.name');
              },
              () => {
                text(' ');
                if (s.mch.yardslot1.level >= 1) {
                  text(' ');
                  imageLink(s.imgpath + 'Home/gazebo1b.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 1;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                  text(' ');
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Home/gazebo1.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 1;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                  text(' ');
                }
                text(' ');
              },
            );
            text(' ');
          }
          text(' ');
          if (s.mch.yardslot1.type === 8) {
            text(' ');
            hovertip(
              () => {
                show(s.mch.yardslot1.name, '$mch.yardslot1.name');
              },
              () => {
                text(' ');
                imageLink(s.imgpath + 'Home/annex1.png', 'House', () => {
                  s.action = 1;
                  s.activehslot = 1;
                });
                text(' ');
              },
            );
            text(' ');
          }
          text(' ');
          if (s.mch.yardslot1.type === 9) {
            text(' ');
            hovertip(
              () => {
                show(s.mch.yardslot1.name, '$mch.yardslot1.name');
              },
              () => {
                text(' ');
                if (s.mch.yardslot1.level >= 1) {
                  text(' ');
                  imageLink(s.imgpath + 'Home/bgarden1b.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 1;
                  });
                  text(' ');
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Home/bgarden1.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 1;
                  });
                  text(' ');
                }
                text(' ');
              },
            );
            text(' ');
          }
        });
        if (s.mch.yardslot1.level2 >= 1 && s.mch.yardslot1.type === 5) {
          el('div', { class: 'kira higher' }, () => {
            image(s.imgpath + 'Home/horses.png');
          });
        }
        text('  ');
        if (s.mch.yardslot2.type >= 1) {
          el('div', { class: 'build2' }, () => {
            if (s.mch.yardslot2.type === 3) {
              text(' ');
              hovertip(
                () => {
                  show(s.mch.yardslot2.name, '$mch.yardslot2.name');
                },
                () => {
                  text(' ');
                  imageLink(s.imgpath + 'Home/factory2.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 2;
                  });
                  text(' ');
                },
              );
              text(' ');
            }
            text(' ');
            if (s.mch.yardslot2.type === 4) {
              text(' ');
              hovertip(
                () => {
                  show(s.mch.yardslot2.name, '$mch.yardslot2.name');
                },
                () => {
                  text(' ');
                  if (s.mch.yardslot2.level <= 0) {
                    text(' ');
                    imageLink(s.imgpath + 'Home/dojo1.png', 'House', () => {
                      s.action = 1;
                      s.activehslot = 2;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    imageLink(s.imgpath + 'Home/dojo2.png', 'House', () => {
                      s.action = 1;
                      s.activehslot = 2;
                    });
                    text(' ');
                  }
                  text(' ');
                },
              );
              text(' ');
            }
            text(' ');
            if (s.mch.yardslot2.type === 5) {
              text(' ');
              hovertip(
                () => {
                  show(s.mch.yardslot2.name, '$mch.yardslot2.name');
                },
                () => {
                  text(' ');
                  imageLink(s.imgpath + 'Home/stables2.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 2;
                  });
                  text(' ');
                },
              );
              text(' ');
            }
            text(' ');
            if (s.mch.yardslot2.type === 6) {
              text(' ');
              hovertip(
                () => {
                  show(s.mch.yardslot2.name, '$mch.yardslot2.name');
                },
                () => {
                  text(' ');
                  if (s.mch.yardslot2.level >= 1) {
                    text(' ');
                    imageLink(s.imgpath + 'Home/gazebo2b.png', 'House', () => {
                      s.action = 1;
                      s.activehslot = 2;
                      s.adpos = 0;
                      s.adpos2 = 0;
                      s.adpos3 = 0;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    imageLink(s.imgpath + 'Home/gazebo2.png', 'House', () => {
                      s.action = 1;
                      s.activehslot = 2;
                      s.adpos = 0;
                      s.adpos2 = 0;
                      s.adpos3 = 0;
                    });
                    text(' ');
                  }
                  text(' ');
                },
              );
              text(' ');
            }
            text(' ');
            if (s.mch.yardslot2.type === 8) {
              text(' ');
              hovertip(
                () => {
                  show(s.mch.yardslot2.name, '$mch.yardslot2.name');
                },
                () => {
                  text(' ');
                  imageLink(s.imgpath + 'Home/annex3.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 2;
                  });
                  text(' ');
                },
              );
              text(' ');
            }
            text(' ');
            if (s.mch.yardslot2.type === 9) {
              text(' ');
              hovertip(
                () => {
                  show(s.mch.yardslot2.name, '$mch.yardslot2.name');
                },
                () => {
                  text(' ');
                  if (s.mch.yardslot2.level >= 1) {
                    text(' ');
                    imageLink(s.imgpath + 'Home/bgarden2b.png', 'House', () => {
                      s.action = 1;
                      s.activehslot = 2;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    imageLink(s.imgpath + 'Home/bgarden2.png', 'House', () => {
                      s.action = 1;
                      s.activehslot = 2;
                    });
                    text(' ');
                  }
                  text(' ');
                },
              );
              text(' ');
            }
          });
        } else {
          el('div', { class: 'build2 lighthover' }, () => {
            imageLink(s.imgpath + 'Home/build_fill.png', 'House', () => {
              s.action = 2;
              s.action2 = 0;
              s.activehslot = 2;
            });
          });
        }
        text('  ');
        if (s.mch.yardslot3.type <= 1) {
          el('div', { class: 'build3 lighthover' }, () => {
            imageLink(s.imgpath + 'Home/build_fill.png', 'House', () => {
              s.action = 2;
              s.action2 = 0;
              s.activehslot = 3;
            });
          });
        }
        text(' ');
        if (s.mch.yardslot3.type === 2) {
          el('div', { class: 'butt3' }, () => {
            hovertip('Scrap heap', () => {
              text(' ');
              imageLink(s.imgpath + 'Home/yardbutt.png', 'House', () => {
                s.action = 1;
                s.activehslot = 3;
              });
              text(' ');
            });
          });
        }
        text(' ');
        if (s.mch.yardslot3.type === 3) {
          el('div', { class: 'build3' }, () => {
            hovertip(
              () => {
                show(s.mch.yardslot3.name, '$mch.yardslot3.name');
              },
              () => {
                text(' ');
                imageLink(s.imgpath + 'Home/factory3.png', 'House', () => {
                  s.action = 1;
                  s.activehslot = 3;
                });
                text(' ');
              },
            );
          });
        }
        text(' ');
        if (s.mch.yardslot3.type === 4) {
          el('div', { class: 'build3' }, () => {
            hovertip(
              () => {
                show(s.mch.yardslot3.name, '$mch.yardslot3.name');
              },
              () => {
                text(' ');
                if (s.mch.yardslot3.level <= 0) {
                  text(' ');
                  imageLink(s.imgpath + 'Home/dojo1.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 3;
                  });
                  text(' ');
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Home/dojo3.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 3;
                  });
                  text(' ');
                }
                text(' ');
              },
            );
          });
        }
        text(' ');
        if (s.mch.yardslot3.type === 8) {
          el('div', { class: 'build3' }, () => {
            hovertip(
              () => {
                show(s.mch.yardslot3.name, '$mch.yardslot3.name');
              },
              () => {
                text(' ');
                imageLink(s.imgpath + 'Home/annex2.png', 'House', () => {
                  s.action = 1;
                  s.activehslot = 3;
                });
                text(' ');
              },
            );
          });
        }
        text(' ');
        if (s.mch.yardslot3.type === 9) {
          el('div', { class: 'build3' }, () => {
            hovertip(
              () => {
                show(s.mch.yardslot3.name, '$mch.yardslot3.name');
              },
              () => {
                text(' ');
                if (s.mch.yardslot3.level >= 1) {
                  text(' ');
                  imageLink(s.imgpath + 'Home/bgarden3b.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 3;
                  });
                  text(' ');
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Home/bgarden3.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 3;
                  });
                  text(' ');
                }
                text(' ');
              },
            );
          });
        }
        text('  ');
        if (s.mch.yardslot4.type === 0) {
          el('div', { class: 'build4 lighthover' }, () => {
            imageLink(s.imgpath + 'Home/build_fill.png', 'House', () => {
              s.action = 2;
              s.action2 = 0;
              s.activehslot = 4;
            });
          });
        }
        text(' ');
        if (s.mch.yardslot4.type === 4) {
          el('div', { class: 'build4' }, () => {
            hovertip(
              () => {
                show(s.mch.yardslot4.name, '$mch.yardslot4.name');
              },
              () => {
                text(' ');
                if (s.mch.yardslot4.level <= 0) {
                  text(' ');
                  imageLink(s.imgpath + 'Home/dojo1.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 4;
                  });
                  text(' ');
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Home/dojo4.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 4;
                  });
                  text(' ');
                }
                text(' ');
              },
            );
          });
        }
        text(' ');
        if (s.mch.yardslot4.type === 3) {
          el('div', { class: 'build4' }, () => {
            hovertip(
              () => {
                show(s.mch.yardslot4.name, '$mch.yardslot4.name');
              },
              () => {
                text(' ');
                imageLink(s.imgpath + 'Home/factory4.png', 'House', () => {
                  s.action = 1;
                  s.activehslot = 4;
                });
                text(' ');
              },
            );
          });
        }
        text(' ');
        if (s.mch.yardslot4.type === 8) {
          el('div', { class: 'build4' }, () => {
            hovertip(
              () => {
                show(s.mch.yardslot4.name, '$mch.yardslot4.name');
              },
              () => {
                text(' ');
                imageLink(s.imgpath + 'Home/annex4.png', 'House', () => {
                  s.action = 1;
                  s.activehslot = 4;
                });
                text(' ');
              },
            );
          });
        }
        text(' ');
        if (s.mch.yardslot4.type === 9) {
          el('div', { class: 'build4' }, () => {
            hovertip(
              () => {
                show(s.mch.yardslot4.name, '$mch.yardslot4.name');
              },
              () => {
                text(' ');
                if (s.mch.yardslot4.level >= 1) {
                  text(' ');
                  imageLink(s.imgpath + 'Home/bgarden4b.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 4;
                  });
                  text(' ');
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Home/bgarden4.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 4;
                  });
                  text(' ');
                }
                text(' ');
              },
            );
          });
        }
        text(' ');
        if (s.mch.yardslot4.type === 7) {
          el('div', { class: 'build4' }, () => {
            hovertip(
              () => {
                show(s.mch.yardslot4.name, '$mch.yardslot4.name');
              },
              () => {
                text(' ');
                imageLink(s.imgpath + 'Home/annex.png', 'House', () => {
                  s.action = 1;
                  s.activehslot = 4;
                });
                text(' ');
              },
            );
          });
        }
        text('  ');
        if (s.mch.yardslot5.type === 0) {
          el('div', { class: 'build5 lighthover' }, () => {
            imageLink(s.imgpath + 'Home/podium.png', 'House', () => {
              s.action = 2;
              s.action2 = 0;
              s.activehslot = 5;
            });
          });
        }
        text(' ');
        if (s.mch.yardslot5.type === 6) {
          el('div', { class: 'build5b' }, () => {
            hovertip(
              () => {
                show(s.mch.yardslot5.name, '$mch.yardslot5.name');
              },
              () => {
                text(' ');
                if (s.mch.yardslot5.level === 0) {
                  text(' ');
                  imageLink(s.imgpath + 'Home/gazebo5.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 5;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                  text(' ');
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Home/gazebo5b.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 5;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                  text(' ');
                }
                text(' ');
              },
            );
          });
        }
        text(' ');
        if (s.mch.yardslot5.type === 11) {
          el('div', { class: 'build5 lighthover' }, () => {
            hovertip(
              () => {
                show(s.mch.yardslot5.name, '$mch.yardslot5.name');
              },
              () => {
                text(' ');
                imageLink(s.imgpath + 'Home/statue1.png', 'House', () => {
                  s.action = 1;
                  s.activehslot = 5;
                });
                text(' ');
              },
            );
          });
        }
        text(' ');
        if (s.mch.yardslot5.type === 12) {
          el('div', { class: 'build5 lighthover' }, () => {
            hovertip(
              () => {
                show(s.mch.yardslot5.name, '$mch.yardslot5.name');
              },
              () => {
                text(' ');
                if (s.mch.yardslot5.level === 0) {
                  text(' ');
                  imageLink(s.imgpath + 'Home/garden1.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 5;
                  });
                  text(' ');
                }
                text(' ');
                if (s.mch.yardslot5.level === 1) {
                  text(' ');
                  imageLink(s.imgpath + 'Home/garden2.png', 'House', () => {
                    s.action = 1;
                    s.activehslot = 5;
                  });
                  text(' ');
                }
                text(' ');
              },
            );
          });
        }
        text('  ');
      }
      text(' ');
      if (s.clearcom === true) {
        text(' ');
        if (s.activehslot === 1) {
          text(' ');
          for (t.clear of values(s.npc)) {
            text(' ');
            if (t.clear.dayblock === 21 || t.clear.dayblock === 210) {
              t.clear.dayblock = 0;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.activehslot === 2) {
          text(' ');
          for (t.clear of values(s.npc)) {
            text(' ');
            if (t.clear.dayblock === 22 || t.clear.dayblock === 220) {
              t.clear.dayblock = 0;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.activehslot === 3) {
          text(' ');
          for (t.clear of values(s.npc)) {
            text(' ');
            if (t.clear.dayblock === 23 || t.clear.dayblock === 230) {
              t.clear.dayblock = 0;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.activehslot === 4) {
          text(' ');
          for (t.clear of values(s.npc)) {
            text(' ');
            if (t.clear.dayblock === 24 || t.clear.dayblock === 240) {
              t.clear.dayblock = 0;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.activehslot === 7) {
          text(' ');
          for (t.clear of values(s.npc)) {
            text(' ');
            if (t.active.type === 3) {
              text(' ');
              if (t.clear.dayblock === 27 || t.clear.dayblock === 270) {
                t.clear.dayblock = 0;
              }
              text(' ');
            }
            text(' ');
            if (t.active.type === 14) {
              text(' ');
              if (t.clear.dayblock === 37 || t.clear.dayblock === 370) {
                t.clear.dayblock = 0;
                t.clear.reserved1 = 0;
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.activehslot === 8) {
          text(' ');
          for (t.clear of values(s.npc)) {
            text(' ');
            if (t.active.type === 3) {
              text(' ');
              if (t.clear.dayblock === 28 || t.clear.dayblock === 280) {
                t.clear.dayblock = 0;
              }
              text(' ');
            }
            text(' ');
            if (t.active.type === 14) {
              text(' ');
              if (t.clear.dayblock === 38 || t.clear.dayblock === 380) {
                t.clear.dayblock = 0;
                t.clear.reserved1 = 0;
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        t.active.other2 = 0;
        text(' ');
        t.active.other3 = 0;
        text(' ');
        t.active.other4 = 0;
        text(' ');
        t.active.other5 = 0;
        text(' ');
        delete s.clearcom;
        text(' ');
      }
      text(' ');
      if (s.action >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'introleft' }, () => {
            el('div', { class: 'paddfuck' }, () => {
              el('div', { class: 'headsign' }, () => {
                show(t.active.name, '_active.name');
              });
            });
            t.texts = true;
            include('YardSlot');
            delete t.texts;
            el('div', { class: 'houseactions' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft ulsmall' }, () => {
                  html('<div class="signvendor">ACTIONS</div><br>');
                  if (
                    s.event === 0 &&
                    s.event2 === 0 &&
                    s.action === 1 &&
                    s.inputname !== true &&
                    s.event3 !== 1 &&
                    s.event4 !== 1 &&
                    s.event5 !== 1 &&
                    s.event6 !== 1 &&
                    s.event7 !== 1
                  ) {
                    text('  ');
                    if (t.active.type === 1) {
                      text(' ');
                      if (t.ucost !== -99) {
                        link('add garden', 'House', () => {
                          s.event = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.ucost2 !== -99) {
                        link('Shrine(+1)', 'House', () => {
                          s.event2 = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('  ');
                    if (t.active.type === 2) {
                      text(' ');
                      if (s.stampoints >= 11 && t.active.other1 >= 1 && s.daycount <= 200) {
                        text(' ');
                        link('Search!', 'House', () => {
                          s.event = 97;
                          s.take = 1;
                        });
                        text(' ');
                      }
                      text(' ');
                      if (s.stampoints <= 10 && t.active.other1 >= 1 && s.daycount <= 200) {
                        html('<p class="ulsmallused">EXHAUSTED!</p>');
                      }
                      text(' ');
                      if (s.daycount >= 201 && t.active.other1 >= 1) {
                        html('<p class="ulsmallused">Too dark!</p>');
                      }
                      text(' ');
                      if (t.active.other1 <= 0) {
                        html('<p class="ulsmallselect">Cleared!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('  ');
                    if (t.active.type === 3) {
                      text(' ');
                      if (t.ucost !== -99) {
                        link('Upgrade hall', 'House', () => {
                          s.event = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.ucost2 !== -99) {
                        link('Upgrade tools', 'House', () => {
                          s.event2 = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (s.showeth !== 1) {
                        link('Statistics', 'House', () => {
                          s.showeth = 1;
                        });
                      } else {
                        text(' ');
                        link('hide statistics', 'House', () => {
                          s.showeth = 0;
                        });
                      }
                      html('<div class="tex9px"><br></div>');
                      if (s.showeth !== 2) {
                        link('Resources', 'House', () => {
                          s.showeth = 2;
                        });
                      } else {
                        text(' ');
                        link('hide resources', 'House', () => {
                          s.showeth = 0;
                        });
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('  ');
                    if (t.active.type === 4) {
                      text(' ');
                      if (t.ucost !== -99) {
                        link('upgrade hall', 'House', () => {
                          s.event = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.ucost2 !== -99) {
                        link('upgrade arms', 'House', () => {
                          s.event2 = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('  ');
                    if (t.active.type === 5) {
                      text(' ');
                      if (t.ucost !== -99) {
                        link('upgrade wagon', 'House', () => {
                          s.event = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.ucost2 !== -99) {
                        link('upgrade horses', 'House', () => {
                          s.event2 = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('  ');
                    if (t.active.type === 6) {
                      text(' ');
                      if (t.ucost !== -99 && t.active.level === 0) {
                        link('add pool', 'House', () => {
                          s.event = 1;
                        });
                      }
                      text(' ');
                      if (t.active.level >= 1) {
                        text(' ');
                        if (t.ucost !== -99) {
                          link('upgrade pool', 'House', () => {
                            s.event = 1;
                          });
                        } else {
                          html('<p class="ulsmallselect">Max!</p>');
                        }
                        text(' ');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.ucost2 !== -99) {
                        link('upgrade', 'House', () => {
                          s.event2 = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('  ');
                    if (t.active.type === 8) {
                      text(' ');
                      if (t.ucost !== -99) {
                        link('upgrade rooms', 'House', () => {
                          s.event = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.ucost2 !== -99) {
                        link('add luxuries', 'House', () => {
                          s.event2 = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('  ');
                    if (t.active.type === 9) {
                      text(' ');
                      if (t.ucost !== -99) {
                        link('upgrade garden', 'House', () => {
                          s.event = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.ucost2 !== -99) {
                        link('upgrade tools', 'House', () => {
                          s.event2 = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('  ');
                    if (t.active.type === 10) {
                      text(' ');
                      if (t.ucost !== -99) {
                        link('upgrade rooms', 'House', () => {
                          s.event = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.ucost2 !== -99) {
                        link('add defense', 'House', () => {
                          s.event2 = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (s.npcpatrols !== 1) {
                        link('patrols (off)', 'House', () => {
                          s.npcpatrols = 1;
                        });
                      } else {
                        link('patrols (on)', 'House', () => {
                          s.npcpatrols = 0;
                        });
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('  ');
                    if (t.active.type === 12) {
                      text(' ');
                      if (t.ucost !== -99) {
                        link('Upgrade garden', 'House', () => {
                          s.event = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('  ');
                    if (t.active.type === 13) {
                      text(' ');
                      if (t.ucost !== -99) {
                        link('upgrade hall', 'House', () => {
                          s.event = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.ucost2 !== -99) {
                        link('add symbols', 'House', () => {
                          s.event2 = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.active.setting1 === 0) {
                        link('Lock shrine', 'House', () => {
                          t.active.setting1 = 1;
                          s.lock = true;
                        });
                      }
                      text(' ');
                      if (t.active.setting1 === 1) {
                        link('unlock shrine', 'House', () => {
                          t.active.setting1 = 0;
                          s.lock = true;
                        });
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('  ');
                    if (t.active.type === 14) {
                      text(' ');
                      if (t.ucost !== -99) {
                        link('upgrade hall', 'House', () => {
                          s.event = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.active.level2 === 0) {
                        link('Add rooms', 'House', () => {
                          s.event2 = 1;
                        });
                      }
                      text(' ');
                      if (t.active.level2 >= 1) {
                        text(' ');
                        if (t.ucost2 !== -99) {
                          link('upgrade attic', 'House', () => {
                            s.event2 = 1;
                          });
                        } else {
                          html('<p class="ulsmallselect">Max!</p>');
                        }
                        text(' ');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.active.other2 >= 1) {
                        text(' ');
                        link('Clear workers', 'House', () => {
                          s.clearcom = true;
                        });
                        html('<div class="tex9px"><br></div>');
                      }
                      text('  ');
                    }
                    text('  ');
                    if (t.active.type === 15) {
                      text(' ');
                      if (t.ucost !== -99) {
                        link('Upgrade rooms', 'House', () => {
                          s.event = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.ucost2 !== -99) {
                        link('Add transport', 'House', () => {
                          s.event2 = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Transport</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (t.active.other1 <= 2) {
                        link('Field I (+)', 'House', () => {
                          s.event3 = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      text(' ');
                      if (t.active.other2 <= 2) {
                        link('Field II (+)', 'House', () => {
                          s.event4 = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      text(' ');
                      if (t.active.other3 <= 2) {
                        link('Field III (+)', 'House', () => {
                          s.event5 = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">Max!</p>');
                      }
                      text(' ');
                      if (t.active.setting1 === 0) {
                        text(' ');
                        link('Pause', 'House', () => {
                          t.active.setting1 = 1;
                        });
                        text(' ');
                      } else {
                        text(' ');
                        link('Unpause', 'House', () => {
                          t.active.setting1 = 0;
                        });
                        text(' ');
                      }
                      text(' ');
                      if (s.state === 0) {
                        text(' ');
                        link('workers+', 'House', () => {
                          t.active.other5 += 1;
                        });
                        text(' ');
                        link('silo+', 'House', () => {
                          t.active.foodstore += 100;
                        });
                        text(' ');
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('   ');
                    if (t.active.type === 16) {
                      text(' ');
                      if (s.withdrawmine !== true) {
                        text(' ');
                        if (t.ucost !== -99) {
                          link('Upgrade rooms', 'House', () => {
                            s.event = 1;
                          });
                        } else {
                          html('<p class="ulsmallselect">Max!</p>');
                        }
                        html('<div class="tex9px"><br></div>');
                        if (t.ucost2 !== -99) {
                          link('Add smelter', 'House', () => {
                            s.event2 = 1;
                          });
                        } else {
                          html('<p class="ulsmallselect">smelter</p>');
                        }
                        html('<div class="tex9px"><br></div>');
                        if (setup.raanaExpandedEnabledV1677('mines')) {
                          text(' ');
                          if (t.active.reserved1 === 0) {
                            text(' ');
                            if (s.activehslot === 11) {
                              text(' ');
                              if (s.cash >= 500000) {
                                text(' ');
                                link('Add transport ($500,000)', 'House', () => {
                                  t.active.reserved1 = 1;
                                  s.cash -= 500000;
                                });
                                text(' ');
                              } else {
                                html('<p class="ulsmallused">Add transport ($500,000)</p>');
                              }
                              text(' ');
                            }
                            text(' ');
                            if (s.activehslot === 12) {
                              text(' ');
                              if (s.cash >= 250000) {
                                text(' ');
                                link('Add transport ($250,000)', 'House', () => {
                                  t.active.reserved1 = 1;
                                  s.cash -= 250000;
                                });
                                text(' ');
                              } else {
                                html('<p class="ulsmallused">Add transport ($250,000)</p>');
                              }
                              text(' ');
                            }
                            text(' ');
                          } else {
                            html('<p class="ulsmallselect">Transport</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                        }
                        text(' ');
                        if (t.active.other1 <= 2) {
                          link('Tunnel I (+)', 'House', () => {
                            s.event3 = 1;
                          });
                        } else {
                          html('<p class="ulsmallselect">Max!</p>');
                        }
                        text(' ');
                        if (t.active.other2 <= 2) {
                          link('Tunnel II (+)', 'House', () => {
                            s.event4 = 1;
                          });
                        } else {
                          html('<p class="ulsmallselect">Max!</p>');
                        }
                        text(' ');
                        if (t.active.other3 <= 2) {
                          link('Tunnel III (+)', 'House', () => {
                            s.event5 = 1;
                          });
                        } else {
                          html('<p class="ulsmallselect">Max!</p>');
                        }
                        text(' ');
                        if (setup.raanaExpandedEnabledV1677('mines')) {
                          text('  ');
                          if (s.activehslot === 11 && (t.active.goldoreav <= 0 || t.active.silveroreav <= 0)) {
                            text(' ');
                            link('Relocate mine', 'House', () => {
                              t.active.goldoreav = random(135000, 165000);
                              t.active.silveroreav = random(120000, 165000);
                              t.active.level = 0;
                              t.active.level2 = 0;
                              t.active.other1 = 0;
                              t.active.other2 = 0;
                              t.active.other3 = 0;
                              t.active.reserved1 = 0;
                              t.active.setting1 = 0;
                            });
                            html('<div class="tex9px"><br></div>');
                          }
                          text(' ');
                          if (s.activehslot === 12 && (t.active.ironoreav <= 0 || t.active.copperoreav <= 0)) {
                            text(' ');
                            link('Relocate mine', 'House', () => {
                              t.active.ironoreav = random(280000, 320000);
                              t.active.copperoreav = random(380000, 400000);
                              t.active.level = 0;
                              t.active.level2 = 0;
                              t.active.other1 = 0;
                              t.active.other2 = 0;
                              t.active.other3 = 0;
                              t.active.reserved1 = 0;
                              t.active.setting1 = 0;
                            });
                            html('<div class="tex9px"><br></div>');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.active.setting1 === 0) {
                          text(' ');
                          link('Pause', 'House', () => {
                            t.active.setting1 = 1;
                          });
                          text(' ');
                        } else {
                          text(' ');
                          link('Unpause', 'House', () => {
                            t.active.setting1 = 0;
                          });
                          text(' ');
                        }
                        text(' ');
                        link('withdraw', 'House', () => {
                          s.withdrawmine = true;
                        });
                        text(' ');
                        if (s.state === 0) {
                          text(' ');
                          link('workers+', 'House', () => {
                            t.active.other5 += 1;
                            t.active.other8 += 1;
                          });
                          text(' ');
                        }
                        text(' ');
                      } else {
                        text('  ');
                        if (t.active.level2 >= 1) {
                          text(' ');
                          if (s.activehslot === 11) {
                            text(' ');
                            if (t.active.gold >= 1) {
                              text(' ');
                              link('take gold', 'House', () => {
                                s.gold += t.active.gold;
                                t.active.gold = 0;
                              });
                              text(' ');
                            } else {
                              html('<p class="ulsmallused">take gold</p>');
                            }
                            text(' ');
                            el('strong', {}, () => {
                              text('(Mined: ');
                              print(setup.formatNumber(t.active.gold));
                              text(' units)');
                            });
                            html('<div class="tex4px"><br></div>');
                            if (t.active.silver >= 1) {
                              text(' ');
                              link('take silver', 'House', () => {
                                s.silver += t.active.silver;
                                t.active.silver = 0;
                              });
                              text(' ');
                            } else {
                              html('<p class="ulsmallused">take silver</p>');
                            }
                            text(' ');
                            el('strong', {}, () => {
                              text('(Mined: ');
                              print(setup.formatNumber(t.active.silver));
                              text(' units)');
                            });
                            html('<div class="tex4px"><br></div>');
                          }
                          text(' ');
                          if (s.activehslot === 12) {
                            text(' ');
                            if (t.active.copper >= 1) {
                              text(' ');
                              link('take copper', 'House', () => {
                                s.copper += t.active.copper;
                                t.active.copper = 0;
                              });
                              text(' ');
                            } else {
                              html('<p class="ulsmallused">take copper</p>');
                            }
                            text(' ');
                            el('strong', {}, () => {
                              text('(Mined: ');
                              print(setup.formatNumber(t.active.copper));
                              text(' units)');
                            });
                            html('<div class="tex4px"><br></div>');
                            if (t.active.iron >= 1) {
                              text(' ');
                              link('take steel', 'House', () => {
                                s.steel += t.active.iron;
                                t.active.iron = 0;
                              });
                              text(' ');
                            } else {
                              html('<p class="ulsmallused">take steel</p>');
                            }
                            text(' ');
                            el('strong', {}, () => {
                              text('(Mined: ');
                              print(setup.formatNumber(t.active.iron));
                              text(' units)');
                            });
                            text(' ');
                          }
                          text(' ');
                        } else {
                          text('  ');
                          if (s.activehslot === 11) {
                            text(' ');
                            if (t.active.goldore >= 1) {
                              text(' ');
                              link('take gold ore', 'House', () => {
                                s.goldore += t.active.goldore;
                                t.active.goldore = 0;
                              });
                              text(' ');
                            } else {
                              html('<p class="ulsmallused">take gold ore</p>');
                            }
                            text(' ');
                            el('strong', {}, () => {
                              text('(Mined: ');
                              print(setup.formatNumber(t.active.goldore));
                              text(' units)');
                            });
                            html('<div class="tex4px"><br></div>');
                            if (t.active.silverore >= 1) {
                              text(' ');
                              link('take silver ore', 'House', () => {
                                s.silverore += t.active.silverore;
                                t.active.silverore = 0;
                              });
                              text(' ');
                            } else {
                              html('<p class="ulsmallused">take silver ore</p>');
                            }
                            text(' ');
                            el('strong', {}, () => {
                              text('(Mined: ');
                              print(setup.formatNumber(t.active.silverore));
                              text(' units)');
                            });
                            html('<div class="tex4px"><br></div>');
                          }
                          text(' ');
                          if (s.activehslot === 12) {
                            text(' ');
                            if (t.active.copperore >= 1) {
                              text(' ');
                              link('take cop. ore', 'House', () => {
                                s.copperore += t.active.copperore;
                                t.active.copperore = 0;
                              });
                              text(' ');
                            } else {
                              html('<p class="ulsmallused">take cop. ore</p>');
                            }
                            text(' ');
                            el('strong', {}, () => {
                              text('(Mined: ');
                              print(setup.formatNumber(t.active.copperore));
                              text(' units)');
                            });
                            html('<div class="tex4px"><br></div>');
                            if (t.active.ironore >= 1) {
                              text(' ');
                              link('take iron ore', 'House', () => {
                                s.ironore += t.active.ironore;
                                t.active.ironore = 0;
                              });
                              text(' ');
                            } else {
                              html('<p class="ulsmallused">take iron ore</p>');
                            }
                            text(' ');
                            el('strong', {}, () => {
                              text('(Mined: ');
                              print(setup.formatNumber(t.active.ironore));
                              text(' units)');
                            });
                            text(' ');
                          }
                          text(' ');
                        }
                        text('  ');
                        if (t.active.emerald >= 1) {
                          text(' ');
                          link('+1 emerald', 'House', () => {
                            t.active.emerald -= 1;
                            s.emerald += 1;
                          });
                          text(' ');
                        } else {
                          html('<p class="ulsmallused">+1 emerald</p>');
                        }
                        text(' ');
                        el('strong', {}, () => {
                          text('(Mined: ');
                          print(setup.formatNumber(t.active.emerald));
                          text(' units)');
                        });
                        html('<div class="tex4px"><br></div>');
                        if (t.active.diamond >= 1) {
                          text(' ');
                          link('+1 diamond', 'House', () => {
                            t.active.diamond -= 1;
                            s.diamond += 1;
                          });
                          text(' ');
                        } else {
                          html('<p class="ulsmallused">+1 diamond</p>');
                        }
                        text(' ');
                        el('strong', {}, () => {
                          text('(Mined: ');
                          print(setup.formatNumber(t.active.diamond));
                          text(' units)');
                        });
                        html('<div class="tex4px"><br></div>');
                        if (t.active.embryl >= 1) {
                          text(' ');
                          link('+1 embryl', 'House', () => {
                            t.active.embryl -= 1;
                            s.embryl += 1;
                          });
                          text(' ');
                        } else {
                          html('<p class="ulsmallused">+1 embryl</p>');
                        }
                        text(' ');
                        el('strong', {}, () => {
                          text('(Mined: ');
                          print(setup.formatNumber(t.active.embryl));
                          text(' units)');
                        });
                        html('<div class="tex13px"><br></div>');
                        link('back', 'House', () => {
                          s.withdrawmine = false;
                        });
                        text(' ');
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('   ');
                    if (t.active.type === 17) {
                      text(' ');
                      if (s.withdrawmill !== true) {
                        text(' ');
                        if (t.active.setting1 === 0) {
                          text(' ');
                          if (t.ucost !== -99) {
                            link('Upgrade rooms', 'House', () => {
                              s.event = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          if (t.ucost2 !== -99) {
                            link('Add burner', 'House', () => {
                              s.event2 = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">burner</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          if (t.active.lumberav >= 200) {
                            text(' ');
                            if (t.active.other1 <= 2) {
                              link('Plot I (+)', 'House', () => {
                                s.event3 = 1;
                              });
                            } else {
                              html('<p class="ulsmallselect">Max!</p>');
                            }
                            text(' ');
                            if (t.active.other2 <= 2) {
                              link('Plot II (+)', 'House', () => {
                                s.event4 = 1;
                              });
                            } else {
                              html('<p class="ulsmallselect">Max!</p>');
                            }
                            text(' ');
                            if (t.active.other3 <= 2) {
                              link('Plot III (+)', 'House', () => {
                                s.event5 = 1;
                              });
                            } else {
                              html('<p class="ulsmallselect">Max!</p>');
                            }
                            text(' ');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.active.setting1 === 1) {
                          text(' ');
                          if (t.ucost7 !== -99) {
                            link('Upgrade Forestry', 'House', () => {
                              s.event7 = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Forestry</p>');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.active.setting1 === 0) {
                          text(' ');
                          link('Pause', 'House', () => {
                            t.active.setting1 = 1;
                          });
                          text(' ');
                        } else {
                          text(' ');
                          link('Unpause', 'House', () => {
                            t.active.setting1 = 0;
                          });
                          text(' ');
                        }
                        text(' ');
                        link('withdraw', 'House', () => {
                          s.withdrawmill = true;
                        });
                        text('  ');
                        if (s.withdrawmill !== true && t.active.type === 17 && t.active.lumberav < 200) {
                          text(' ');
                          link('Convert to Farmlands', 'House', () => {
                            s.action = 2;
                            s.action2 = 20;
                            s.activehslot = 20;
                          });
                          html('<br>');
                        }
                        text('   ');
                      } else {
                        text('  ');
                        if (t.active.level2 >= 1) {
                          text(' ');
                          if (s.activehslot === 20) {
                            text(' ');
                            if (t.active.wood >= 1) {
                              text(' ');
                              link('take wood', 'House', () => {
                                s.wood += t.active.wood;
                                t.active.wood = 0;
                              });
                              text(' ');
                            } else {
                              html('<p class="ulsmallused">take wood</p>');
                            }
                            text(' ');
                            el('strong', {}, () => {
                              text('(Stored: ');
                              print(setup.formatNumber(t.active.wood));
                              text(' units)');
                            });
                            html('<div class="tex4px"><br></div>');
                            if (t.active.gunpowder >= 1) {
                              text(' ');
                              link('take g. powder', 'House', () => {
                                s.gpow += t.active.gunpowder;
                                t.active.gunpowder = 0;
                              });
                              text(' ');
                            } else {
                              html('<p class="ulsmallused">take g. powder</p>');
                            }
                            text(' ');
                            el('strong', {}, () => {
                              text('(Stored: ');
                              print(setup.formatNumber(t.active.gunpowder));
                              text(' units)');
                            });
                            html('<div class="tex4px"><br></div>');
                          }
                          text(' ');
                        } else {
                          text('  ');
                          if (s.activehslot === 20) {
                            text(' ');
                            if (t.active.wood >= 1) {
                              text(' ');
                              link('take wood', 'House', () => {
                                s.wood += t.active.wood;
                                t.active.wood = 0;
                              });
                              text(' ');
                            } else {
                              html('<p class="ulsmallused">take wood</p>');
                            }
                            text(' ');
                            el('strong', {}, () => {
                              text('(Milled: ');
                              print(setup.formatNumber(t.active.wood));
                              text(' units)');
                            });
                            html('<div class="tex4px"><br></div>');
                          }
                          text(' ');
                        }
                        text('  ');
                        link('back', 'House', () => {
                          s.withdrawmill = false;
                        });
                        text(' ');
                      }
                      html('<div class="tex9px"><br></div>');
                    }
                    text('   ');
                    if (s.action === 1 && s.inputname !== true) {
                      text(' ');
                      if (t.active.type === 3) {
                        text(' ');
                        link('Clear workers', 'House', () => {
                          s.clearcom = true;
                        });
                        html('<div class="tex9px"><br></div>');
                        if (t.active.swag === undefined || t.active.swag === null) {
                          text(' ');
                          link('Reset workshop', 'House', () => {
                            t.active.swag = 0;
                            t.active.swag2 = 0;
                            t.active.scrap = 0;
                            t.active.scrap2 = 0;
                            t.active.cloth = 0;
                            t.active.cloth2 = 0;
                            t.active.connect = 0;
                            t.active.connect2 = 0;
                            t.active.steel = 0;
                            t.active.steel2 = 0;
                            t.active.gold = 0;
                            t.active.gold2 = 0;
                            t.active.cboards = 0;
                            t.active.cboards2 = 0;
                            t.active.dura = 0;
                            t.active.dura2 = 0;
                            t.active.other1 = 100;
                          });
                          html('<div class="tex9px"><br></div>');
                        }
                        text(' ');
                        if (t.active.other2 >= 1 || t.active.other3 !== 0) {
                          html('<p class="ulsmallused">Demolish</p>');
                        } else {
                          text(' ');
                          link('Demolish', 'House', () => {
                            s.event = 99;
                          });
                          text(' ');
                        }
                        html('<div class="tex9px"><br></div>');
                      }
                      text(' ');
                      if (t.active.type === 14) {
                        text(' ');
                        if (t.active.other2 >= 1 || t.active.other3 !== 0) {
                          html('<p class="ulsmallused">Demolish</p>');
                        } else {
                          text(' ');
                          link('Demolish', 'House', () => {
                            s.event = 99;
                          });
                          text(' ');
                        }
                        html('<div class="tex9px"><br></div>');
                      }
                      text(' ');
                      if (
                        t.active.type !== 10 &&
                        t.active.type !== 3 &&
                        t.active.type !== 14 &&
                        t.active.type !== 15 &&
                        t.active.type !== 16 &&
                        t.active.type !== 17 &&
                        t.active.type !== 8
                      ) {
                        text(' ');
                        link('Demolish', 'House', () => {
                          s.event = 99;
                        });
                        html('<div class="tex9px"><br></div>');
                      }
                      text(' ');
                      if (s.withdrawmine !== true && s.withdrawmill !== true) {
                        text(' ');
                        link('Rename', 'House', () => {
                          s.inputname = true;
                        });
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.action === 2) {
                    text(' ');
                    if (s.action2 <= 0) {
                      text('   ');
                      if (s.activehslot !== 5 && s.activehslot <= 6) {
                        text(' ');
                        link('Workshop', 'House', () => {
                          s.action2 = 1;
                        });
                        html('<div class="tex8px"><br></div>');
                        link('dojo', 'House', () => {
                          s.action2 = 2;
                        });
                        html('<div class="tex8px"><br></div>');
                        if (s.exhouse === true && s.bigdorms === true && s.ownannex2 !== true) {
                          text(' ');
                          link('annex', 'House', () => {
                            s.action2 = 8;
                          });
                          html('<div class="tex8px"><br></div>');
                        }
                        text(' ');
                        if (s.activehslot <= 2) {
                          text(' ');
                          link('stables', 'House', () => {
                            s.action2 = 3;
                          });
                          html('<div class="tex8px"><br></div>');
                        }
                        text(' ');
                        link('garden', 'House', () => {
                          s.action2 = 4;
                        });
                        html('<div class="tex8px"><br></div>');
                        if (s.activehslot !== 4 && s.activehslot !== 3) {
                          text(' ');
                          link('gazebo', 'House', () => {
                            s.action2 = 6;
                          });
                          html('<div class="tex8px"><br></div>');
                        }
                        text(' ');
                      }
                      text('  ');
                      if (s.activehslot === 20) {
                        text(' ');
                        link('Farmlands', 'House', () => {
                          s.action2 = 20;
                        });
                        html('<div class="tex8px"><br></div>');
                      }
                      text('  ');
                      if (s.activehslot === 5) {
                        text(' ');
                        link('Statue', 'House', () => {
                          s.action2 = 11;
                        });
                        html('<div class="tex8px"><br></div>');
                        link('Small garden', 'House', () => {
                          s.action2 = 12;
                        });
                        html('<div class="tex8px"><br></div>');
                        link('gazebo', 'House', () => {
                          s.action2 = 6;
                        });
                        html('<div class="tex8px"><br></div>');
                      }
                      text('  ');
                      if (s.activehslot >= 7 && s.activehslot !== 20) {
                        text(' ');
                        if (t.active.type === -1) {
                          text(' ');
                          if (s.credit >= 1000 && s.cash >= 40000) {
                            link('Purchase', 'House', () => {
                              s.action2 = 66;
                            });
                          } else {
                            html('<p class="ulsmallused">Insufficient funds!</p>');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          link('Workshop', 'House', () => {
                            s.action2 = 1;
                          });
                          html('<br>');
                          link('Tavern', 'House', () => {
                            s.action2 = 14;
                          });
                          text(' ');
                        }
                        text(' ');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (s.action2 === 1) {
                        t.ucost = 95000;
                        t.newname = 'Workshop';
                        t.type = 3;
                      }
                      text(' ');
                      if (s.action2 === 2) {
                        t.ucost = 1500;
                        t.newname = 'Training grounds';
                        t.type = 4;
                      }
                      text(' ');
                      if (s.action2 === 3) {
                        t.ucost = 5000;
                        t.newname = 'Stables';
                        t.type = 5;
                      }
                      text(' ');
                      if (s.action2 === 4) {
                        t.ucost = 1500;
                        t.newname = 'Big garden';
                        t.type = 9;
                      }
                      text(' ');
                      if (s.action2 === 6) {
                        t.ucost = 15000;
                        t.newname = 'Gazebo';
                        t.type = 6;
                      }
                      text(' ');
                      if (s.action2 === 8) {
                        t.ucost = 200000;
                        t.newname = 'The Annex';
                        t.type = 8;
                      }
                      text(' ');
                      if (s.action2 === 14) {
                        t.ucost = 32000;
                        t.newname = 'Tavern';
                        t.type = 14;
                      }
                      text(' ');
                      if (s.action2 === 20) {
                        t.ucost = 50000;
                        t.newname = 'Darkmere Farm';
                        t.type = 15;
                      }
                      text(' ');
                      if (s.action2 === 11) {
                        t.ucost = 5000;
                        t.newname = 'Statue';
                        t.type = 11;
                      }
                      text(' ');
                      if (s.action2 === 12) {
                        t.ucost = 150;
                        t.newname = 'Garden';
                        t.type = 12;
                      }
                      text(' ');
                      if (s.action2 === 66) {
                        t.ucost = 40000;
                        t.newname = 'Empty';
                        t.type = 0;
                        t.fthis = true;
                      }
                      text(' ');
                      if (s.upact >= 1) {
                        text(' ');
                        if (s.wopos === 3) {
                          text(' ');
                          t.fthis2 = true;
                          text(' ');
                        }
                        text(' ');
                        if (s.wopos === 110) {
                          text(' ');
                          t.millconvert = true;
                          text(' ');
                        }
                        text(' Are you sure you want to ');
                        if (t.type === 0) {
                          text('purchase');
                        } else {
                          text('build');
                        }
                        text('  ');
                        if (s.action2 === 1) {
                          html('<strong>a Workshop</strong>');
                        }
                        text(' ');
                        if (s.action2 === 2) {
                          html('<strong>Training grounds</strong>');
                        }
                        text(' ');
                        if (s.action2 === 3) {
                          html('<strong>a stable</strong>');
                        }
                        text(' ');
                        if (s.action2 === 4) {
                          html('<strong>a garden</strong>');
                        }
                        text(' ');
                        if (s.action2 === 6) {
                          html('<strong>a gazebo</strong>');
                        }
                        text(' ');
                        if (s.action2 === 8) {
                          html('<strong>an annex</strong>');
                          t.annexbuild = true;
                        }
                        text(' ');
                        if (s.action2 === 11) {
                          html('<strong>Statue</strong>');
                        }
                        text(' ');
                        if (s.action2 === 12) {
                          html('<strong>Small Garden</strong>');
                        }
                        text(' ');
                        if (s.action2 === 14) {
                          html('<strong>Tavern</strong>');
                        }
                        text(' ');
                        if (s.action2 === 20) {
                          html('<strong>Farmlands</strong>');
                        }
                        text(' ');
                        if (s.action2 === 66) {
                          text('this lot?');
                        }
                        text(' ');
                        if (t.type !== 0) {
                          text(' at this location? ');
                        }
                        html('<br><br><strong>Cost:</strong> $');
                        print(setup.formatNumber(t.ucost));
                        html('<br><br>');
                      } else {
                        html(' <strong>You cannot upgrade your <br> home anymore today!</strong> ');
                        t.nocon = true;
                        text(' ');
                      }
                      text(' ');
                      t.newcom = true;
                      text(' ');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.event >= 1 && s.event <= 98 && s.event !== 97) {
                    text(' ');
                    if (s.upact >= 1) {
                      text(' ');
                      el('strong', {}, () => {
                        html('Are you sure you want to <br>upgrade "');
                        show(t.active.name, '_active.name');
                        text('"?');
                      });
                      html('<br><br><strong>Cost:</strong> $');
                      print(setup.formatNumber(t.ucost));
                      text(' ');
                    } else {
                      html(' <strong>You cannot upgrade your <br> household anymore today!</strong> ');
                      t.nocon = true;
                      text(' ');
                    }
                    text(' ');
                    t.lvl1com = true;
                    text(' ');
                  }
                  text('   ');
                  if (s.event2 >= 1) {
                    text(' ');
                    if (s.upact >= 1) {
                      text(' ');
                      el('strong', {}, () => {
                        html('Are you sure you want to <br>upgrade "');
                        show(t.active.name, '_active.name');
                        text('"?');
                      });
                      html('<br><br><strong>Cost:</strong> $');
                      print(setup.formatNumber(t.ucost2));
                      text(' ');
                    } else {
                      html(' <strong>You cannot upgrade your <br> household anymore today!</strong> ');
                      t.nocon = true;
                      text(' ');
                    }
                    text(' ');
                    t.lvl2com = true;
                    text(' ');
                  }
                  text('   ');
                  if (s.event3 >= 1) {
                    text(' ');
                    if (s.upact >= 1) {
                      text(' ');
                      el('strong', {}, () => {
                        html('Are you sure you want to <br>upgrade "');
                        show(t.active.name, '_active.name');
                        text('"?');
                      });
                      html('<br><br><strong>Cost:</strong> $');
                      print(setup.formatNumber(t.ucost3));
                      text(' ');
                    } else {
                      html(' <strong>You cannot upgrade your <br> household anymore today!</strong> ');
                      t.nocon = true;
                      text(' ');
                    }
                    text(' ');
                    t.lvl3com = true;
                    text(' ');
                  }
                  text('   ');
                  if (s.event4 >= 1) {
                    text(' ');
                    if (s.upact >= 1) {
                      text(' ');
                      el('strong', {}, () => {
                        html('Are you sure you want to <br>upgrade "');
                        show(t.active.name, '_active.name');
                        text('"?');
                      });
                      html('<br><br><strong>Cost:</strong> $');
                      print(setup.formatNumber(t.ucost4));
                      text(' ');
                    } else {
                      html(' <strong>You cannot upgrade your <br> household anymore today!</strong> ');
                      t.nocon = true;
                      text(' ');
                    }
                    text(' ');
                    t.lvl4com = true;
                    text(' ');
                  }
                  text('   ');
                  if (s.event5 >= 1) {
                    text(' ');
                    if (s.upact >= 1) {
                      text(' ');
                      el('strong', {}, () => {
                        html('Are you sure you want to <br>upgrade "');
                        show(t.active.name, '_active.name');
                        text('"?');
                      });
                      html('<br><br><strong>Cost:</strong> $');
                      print(setup.formatNumber(t.ucost5));
                      text(' ');
                    } else {
                      html(' <strong>You cannot upgrade your <br> household anymore today!</strong> ');
                      t.nocon = true;
                      text(' ');
                    }
                    text(' ');
                    t.lvl5com = true;
                    text(' ');
                  }
                  text('   ');
                  if (s.event6 >= 1) {
                    text(' ');
                    if (s.upact >= 1) {
                      text(' ');
                      el('strong', {}, () => {
                        html('Are you sure you want to <br>upgrade "');
                        show(t.active.name, '_active.name');
                        text('"?');
                      });
                      html('<br><br><strong>Cost:</strong> $');
                      print(setup.formatNumber(t.ucost6));
                      text(' ');
                    } else {
                      html(' <strong>You cannot upgrade your <br> household anymore today!</strong> ');
                      t.nocon = true;
                      text(' ');
                    }
                    text(' ');
                    t.lvl6com = true;
                    text(' ');
                  }
                  text('   ');
                  if (s.event7 >= 1) {
                    text(' ');
                    if (s.upact >= 1) {
                      text(' ');
                      el('strong', {}, () => {
                        html('Are you sure you want to <br>upgrade "');
                        show(t.active.name, '_active.name');
                        text('"?');
                      });
                      html('<br><br><strong>Cost:</strong> $');
                      print(setup.formatNumber(t.ucost7));
                      text(' ');
                    } else {
                      html(' <strong>You cannot upgrade your <br> household anymore today!</strong> ');
                      t.nocon = true;
                      text(' ');
                    }
                    text(' ');
                    t.lvl7com = true;
                    text(' ');
                  }
                  text('   ');
                  if (s.event === 99) {
                    text(' ');
                    el('strong', {}, () => {
                      html('Are you sure you want to <br>demolish "');
                      show(t.active.name, '_active.name');
                      text('"?');
                    });
                    html('<br><br>');
                    if (t.active.type === 13) {
                      html(
                        '<strong>NOTE!</strong><br> This action will only<br>reset religions symbols! Hall upgrades<br>' +
                          ' remain untouched.',
                      );
                    }
                    text(' ');
                    if (t.active.type === 1) {
                      html('<strong>Yield:</strong> +145 Wood');
                    }
                    text(' ');
                    t.demcom = true;
                    text(' ');
                  }
                });
                el('div', { class: 'vendorleft' }, () => {
                  html('<div class="signvendor">ACTIONS &amp; EFFECTS</div>');
                  if (t.active.type === 3 && s.inputname !== true) {
                    html(' <strong>FOCUS</strong>');
                    el('div', { class: 'ulsmall' }, () => {
                      if (t.active.task !== 1) {
                        link('Processing', 'House', () => {
                          t.active.task = 1;
                        });
                      } else {
                        html('<p class="ulsmallselect">processing</p>');
                      }
                    });
                    el('div', { class: 'ulsmall' }, () => {
                      if (t.active.task !== 2) {
                        link('Manufacturing', 'House', () => {
                          t.active.task = 2;
                        });
                      } else {
                        html('<p class="ulsmallselect">Manufacturing</p>');
                      }
                      text(' ');
                      if (t.active.task !== 3) {
                        link('Sweatshop', 'House', () => {
                          t.active.task = 3;
                        });
                      } else {
                        html('<p class="ulsmallselect">Sweatshop</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                    });
                    if (t.active.task === 1) {
                      html('<div class="tex9px"><br></div>');
                      if (s.swag >= 500) {
                        el('div', { class: 'ulsmall' }, () => {
                          link('Add 500M', 'House', () => {
                            s.swag -= 500;
                            t.active.other1 += 500;
                          });
                        });
                      } else {
                        html('<p class="ulsmallused">Add 500M</p>');
                      }
                      html('<br><div class="tex10px"><strong>MERCHANDISE</strong></div>');
                      print(setup.formatNumber(t.active.other1));
                      html('<div class="tex9px"><br></div>');
                      if (t.active.setting1 === undefined) {
                        text(' ');
                        t.active.setting1 = 0;
                        text(' ');
                        t.active.setting2 = 0;
                        text(' ');
                      }
                      if (t.active.level >= 1 && t.active.level2 >= 2) {
                        html(' <strong>PROCESS SCRAP IRON</strong><br>');
                        el('div', { class: 'row ulexsmall padd50left padd50right' }, () => {
                          if (t.active.setting1 === 0) {
                            link('On', 'House', () => {
                              t.active.setting1 = 1;
                            });
                          } else {
                            html('<p class="ulexsmallselect">On</p>');
                          }
                          if (t.active.setting1 === 1) {
                            link('Off', 'House', () => {
                              t.active.setting1 = 0;
                            });
                          } else {
                            html('<p class="ulexsmallselect">Off</p>');
                          }
                        });
                        html('<div class="tex9px"><br></div><strong>PROCESS C-BOARDS</strong><br>');
                        el('div', { class: 'row ulexsmall padd50left padd50right' }, () => {
                          if (t.active.setting2 === 0) {
                            link('On', 'House', () => {
                              t.active.setting2 = 1;
                            });
                          } else {
                            html('<p class="ulexsmallselect">On</p>');
                          }
                          if (t.active.setting2 === 1) {
                            link('Off', 'House', () => {
                              t.active.setting2 = 0;
                            });
                          } else {
                            html('<p class="ulexsmallselect">Off</p>');
                          }
                        });
                      } else {
                        text(' ');
                      }
                      text(' ');
                    }
                    text('  ');
                    if (t.active.task === 2) {
                      html('<div class="tex9px"><br></div>');
                      el('div', { class: 'ulsmall' }, () => {
                        link('Process', 'House', () => {
                          s.withdraw = true;
                        });
                      });
                      html('<br><div class="tex10px"><strong>PRODUCTION POINTS</strong></div>');
                      print(setup.formatNumber(t.active.other6));
                      text(' ');
                      image(s.imgpath + 'Stuff/Materials/prod_s.png');
                      html('<br><div class="tex7px"><br></div><div class="tex10px"><strong>TECH POINTS</strong></div>');
                      print(setup.formatNumber(t.active.other7));
                      text(' ');
                      image(s.imgpath + 'Stuff/Materials/aprod_s.png');
                      text(' ');
                    }
                    text('  ');
                    if (t.active.task === 3) {
                      html('<div class="tex9px"><br></div>');
                      if (s.swag >= 300) {
                        el('div', { class: 'ulsmall' }, () => {
                          link('Add 300M', 'House', () => {
                            s.swag -= 300;
                            t.active.other1 += 300;
                          });
                        });
                      } else {
                        html('<p class="ulsmallused">Add 300M</p>');
                      }
                      html('<br><div class="tex10px"><strong>MERCHANDISE</strong></div>');
                      print(setup.formatNumber(t.active.other1));
                      html('<div class="tex13px"><br></div>');
                      t.houseshow = true;
                      include('SweatYield');
                      html('<div class="tex10px"><strong>PROJECTED INCOME</strong></div>  $');
                      print(setup.formatNumber(t.income));
                      html('/day <br><br>');
                    }
                    text(' ');
                  }
                  el('div', { class: 'left padd30left' }, () => {
                    if (t.active.type === 1) {
                      html('<br>');
                      t.cont = s.mch.yardslot1.level;
                      if (s.mch.yardslot1.level >= 1) {
                        t.cont += 2;
                        t.lfood = 3;
                      }
                      if (t.lfood >= 1) {
                        html(' <strong>Food:</strong> +3R/day<br>');
                      }
                      html(' <strong>Contentment:</strong> +');
                      show(t.cont, '_cont');
                      html('/day<br><strong>Elder Devotion (MC):</strong> +');
                      show(s.mch.yardslot1.level2, '$mch.yardslot1.level2');
                      html('/day<br>');
                    }
                  });
                  if (t.active.type === 4) {
                    html('<br>');
                    el('div', { class: 'ulsmall' }, () => {
                      link('Start session!', 'NewTrain', () => {
                        s.adpos = 0;
                        s.adpos2 = 0;
                        s.adpos3 = 0;
                        s.adpos4 = 0;
                        s.adpos5 = 0;
                      });
                    });
                    html('<br><br>');
                    include('MelCheck');
                    el('div', { class: 'left padd50left' }, () => {
                      html('<strong>Melee bonus:</strong> ');
                      if (s.melboost >= 0) {
                        text('+');
                      }
                      show(s.melboost, '$melboost');
                      html('<br><strong>Training bonus:</strong> ');
                      if (s.trainboost >= 0) {
                        text('+');
                      }
                      show(s.trainboost, '$trainboost');
                      html('<br>');
                    });
                    html('<br><br>');
                  }
                  text('  ');
                  if (t.active.type === 5) {
                    el('div', { class: 'left padd50left' }, () => {
                      t.workfester = 0;
                      t.goodfester = 0;
                      t.ownstableinf = 0;
                      if (t.active.level2 >= 1) {
                        t.goodfester += 1;
                        t.workfester += 1;
                      }
                      if (t.active.level2 >= 2) {
                        t.workfester += 1;
                      }
                      if (t.active.level >= 1) {
                        t.ownstableinf += 2;
                      }
                      if (t.active.level2 >= 3) {
                        t.goodfester += 3;
                        t.workfester += 1;
                        t.ownstableinf += 4;
                      }
                      if (t.active.level >= 1) {
                        t.ownstableinf += 2;
                      }
                      if (t.active.level >= 2) {
                        t.ownstableinf += 4;
                      }
                      html('<strong>Influence:</strong> +');
                      show(t.ownstableinf, '_ownstableinf');
                      html('/day<br><strong>Efficiency:</strong> +');
                      show(t.workfester, '_workfester');
                      html('/day<br><strong>Contentment:</strong> +');
                      show(t.goodfester, '_goodfester');
                      html('/day<br><strong>Disrepair:</strong> +1/day<br><strong>Fast travel bonus:</strong> ');
                      el('em', {}, () => {
                        if (t.active.level2 >= 2) {
                          html('<div class="green">On</div>');
                        } else {
                          html('<div class="red">Off</div>');
                        }
                      });
                    });
                    html('<br><br>');
                  }
                  text('  ');
                  if (t.active.type === 6) {
                    text(' ');
                    t.goodfester = 1;
                    text(' ');
                    t.costall = 0;
                    text(' ');
                    t.costfo = 0;
                    text(' ');
                    for (t.cost of values(s.npc)) {
                      text(' ');
                      if (t.cost.state >= 1) {
                        text(' ');
                        if (t.cost.dayblock === 999) {
                          t.costfo += 10;
                        }
                        text(' ');
                        if (t.cost.bondage <= 0 && t.cost.health >= 1 && t.cost.busy === 0) {
                          t.costall += 10;
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    t.goodfester += t.active.level;
                    t.goodfester += t.active.level2;
                    el('div', { class: 'ulsmall' }, () => {
                      if (s.aslkdjsadlksajdlksajd === undefined) {
                        text(' ');
                        el('strong', {}, () => {
                          text(' ');
                          if (s.daycount >= 70 && s.daycount <= 220) {
                            text(' ARRANGE ');
                            if (s.adpos4 !== 1) {
                              if (s.adpos === 1) {
                                text('PARTY FOR');
                              }
                              if (s.adpos === 2) {
                                text('LECTURE ');
                                if (s.adpos2 >= 3) {
                                  text('FOR');
                                }
                              }
                            }
                            text(' ');
                          } else {
                            text(' TOO LATE! ');
                          }
                          text(' ');
                        });
                        text(' ');
                        if (s.adpos === 0 || s.adpos4 === 1) {
                          text(' ');
                          if (
                            t.active.level >= 1 &&
                            s.arranged === undefined &&
                            s.daycount >= 70 &&
                            s.daycount <= 220
                          ) {
                            link('pool party', 'House', () => {
                              s.adpos = 1;
                              s.adpos4 = 0;
                            });
                          } else {
                            html('<p class="ulsmallused">pool party</p>');
                          }
                          text(' ');
                          if (s.arrangedlec === undefined && s.daycount >= 70 && s.daycount <= 220) {
                            link('lecture', 'House', () => {
                              s.adpos = 2;
                              s.adpos4 = 0;
                            });
                          } else {
                            html('<p class="ulsmallused">lecture</p>');
                          }
                          html('<br><div class="tex4px"><br></div>');
                        }
                        text(' ');
                        if (s.adpos === 1 && s.adpos4 !== 1) {
                          text(' ');
                          if (s.followers >= 1 && s.cash >= t.costfo) {
                            link('followers', 'House', () => {
                              s.adpos2 = 1;
                              s.arranged = true;
                              s.showtext = 1;
                              s.adpos4 = 1;
                              s.cash -= t.costfo;
                            });
                          } else {
                            html('<p class="ulsmallused">followers</p>');
                          }
                          el('div', { class: 'ulsmall' }, () => {
                            if (s.cash >= t.costall) {
                              link('all', 'House', () => {
                                s.adpos2 = 2;
                                s.arranged = true;
                                s.showtext = 1;
                                s.adpos4 = 1;
                                s.cash -= t.costall;
                              });
                            } else {
                              html('<p class="ulsmallused">all</p>');
                            }
                          });
                        }
                        text(' ');
                        if (s.adpos === 2 && s.adpos3 === 0 && s.adpos4 !== 1) {
                          text(' ');
                          link('academics', 'House', () => {
                            s.adpos2 = 3;
                            s.adpos3 = 1;
                          });
                          text(' ');
                          link('Science', 'House', () => {
                            s.adpos2 = 3;
                            s.adpos3 = 2;
                          });
                          text(' ');
                        }
                        text(' ');
                        if (s.adpos2 >= 3 && s.adpos4 !== 1) {
                          text(' ');
                          if (s.followers >= 1) {
                            link('followers', 'House', () => {
                              s.adpos2 = 1;
                              s.arrangedlec = true;
                              s.showtext = 1;
                              s.adpos4 = 1;
                            });
                          } else {
                            html('<p class="ulsmallused">followers</p>');
                          }
                          html('<p class="ulsmallused">all (disabled)</p>');
                        }
                        text(' ');
                        if (s.adpos >= 1 && s.adpos4 !== 1) {
                          text(' ');
                          link('cancel', 'House', () => {
                            s.adpos2 = 0;
                            s.adpos3 = 0;
                            s.adpos = 0;
                            s.adpos4 = 0;
                          });
                          text(' ');
                        }
                        text(' ');
                      } else {
                        html(
                          "<br><em><strong>You've already arranged<br>an event at <br>this location!</strong></em><br><br>",
                        );
                      }
                    });
                    html('<br>');
                    el('div', { class: 'left padd50left' }, () => {
                      html('<strong>Contentment:</strong> +');
                      show(t.goodfester, '_goodfester');
                      html('/day<br><strong>Party cost (followers):</strong> $');
                      show(t.costfo, '_costfo');
                      html('<br><strong>Party cost (all):</strong> $');
                      print(setup.formatNumber(t.costall));
                      html('<br>');
                    });
                    if (t.active.level2 >= 1) {
                      html('<br><strong>ACTIVE INSTALLATIONS</strong><br>');
                      el('div', { class: 'left padd50left' }, () => {
                        if (t.active.level2 >= 1) {
                          html('<li>Electric lights.</li>');
                        }
                        text(' ');
                        if (t.active.level2 >= 2) {
                          html('<li>Full bar (cooled).</li>');
                        }
                        text(' ');
                        if (t.active.level2 >= 3) {
                          html('<li>Sound system.</li>');
                        }
                        html('<br>');
                      });
                    }
                    html('<br>');
                  }
                  text('  ');
                  if (t.active.type === 8) {
                    t.hap = 0;
                    t.aff = 0;
                    if (t.active.level >= 1) {
                      t.hap += 1;
                    }
                    if (t.active.level >= 2) {
                      t.hap += 1;
                      t.aff += 1;
                    }
                    if (t.active.level2 >= 1) {
                      t.hap += 1;
                    }
                    if (t.active.level2 >= 3) {
                      t.hap += 1;
                      t.aff += 1;
                    }
                    html('<center><strong>ACCOMMODATIONS</strong></center><div class="tex8px"><br></div>');
                    el('div', { class: 'left padd50left' }, () => {
                      html('<strong>Happiness:</strong> +');
                      show(t.hap, '_hap');
                      html('/day.<br><strong>Affection:</strong> +');
                      show(t.aff, '_aff');
                      html('/day.<br>');
                    });
                  }
                  text('  ');
                  if (t.active.type === 9) {
                    text(' ');
                    t.goodfester = 0;
                    text(' ');
                    t.yardfood = 0;
                    text(' ');
                    if (t.active.level >= 2) {
                      t.goodfester += 1;
                    }
                    text(' ');
                    t.food = t.active;
                    text(' ');
                    include('FoodEf');
                    html('<br>');
                    el('div', { class: 'left padd50left' }, () => {
                      t.showe = t.yardfood + 'R';
                      html('<strong>Base output:</strong> +');
                      show(t.showe, '_showe');
                      html('/day<br><strong>Contentment:</strong> +');
                      show(t.goodfester, '_goodfester');
                      html('/day<br>');
                    });
                  }
                  text('  ');
                  if (t.active.type === 10) {
                    html("<br><strong>CAPTAIN'S ROOM</strong><br>");
                    if (t.active.level === 0) {
                      text('Dilapidated');
                    }
                    if (t.active.level === 1) {
                      text('Adequate');
                    }
                    if (t.active.level === 2) {
                      text('Imperial');
                    }
                    html('<br><br><strong>YARD DEFENSES</strong><br>');
                    el('div', { class: 'left padd50left' }, () => {
                      if (t.active.level2 >= 1) {
                        html('<strong>-</strong> Reinforced parapet (+5).<br>');
                      }
                      text(' ');
                      if (t.active.level2 >= 2) {
                        html('<strong>-</strong> Gothic wall spikes (+10).<br>');
                      }
                      text(' ');
                      if (t.active.level2 >= 3) {
                        html('<strong>-</strong> Covered parapet (+10).<br>');
                      }
                      html('<br>');
                    });
                    if (s.npcpatrols === 1) {
                      text(' ');
                      t.guardcheck = s.guardpool;
                      text(' ');
                      t.guardcheck /= 10;
                      text(' ');
                      t.guardcheck = Math.round(t.guardcheck);
                      html(
                        ' Your assigned guards are currently patrolling the Redhaven neighborhood. <br><br><strong>' +
                          'EFFECTS</strong><br>',
                      );
                      el('div', { class: 'left padd40left' }, () => {
                        html('<strong>-</strong> City Control increase ');
                        hovertip(
                          () => {
                            text('Chance: ');
                            show(t.guardcheck, '_guardcheck');
                            html('%.<br> City Control Cap: 50.');
                          },
                          () => {
                            html('<div class="red">chance</div>.');
                          },
                        );
                        html('<br><strong>-</strong> Guard pool strength: -25%.<br>');
                      });
                    } else {
                      html(
                        ' Your assigned guards are currently <strong>not</strong> patrolling the Redhaven neighborhood. ',
                      );
                    }
                    text(' ');
                  }
                  text('  ');
                  if (t.active.type === 11) {
                    html(
                      '<br><div class="left padd50left"> <li><strong>Demoralization:</strong> +1/day.</li> <li><strong>' +
                        'Efficiency:</strong> +2/day.</li> <li><strong>Influence:</strong> +5/day.</li> </div>',
                    );
                  }
                  text('  ');
                  if (t.active.type === 13) {
                    html('<br>');
                    t.dev = 0;
                    t.dev += t.active.level2;
                    t.dev += t.active.level2;
                    t.dev += t.active.level;
                    if (t.active.setting1 === 1) {
                      t.dev = 0;
                    }
                    el('div', { class: 'ulsmall' }, () => {
                      if (s.adpos === 0) {
                        text(' ');
                        if (s.mcrel.faith >= 2) {
                          text(' ');
                          if (s.prayers <= 4) {
                            link('Pray', 'House', () => {
                              s.prayin = 1;
                            });
                          } else {
                            html('<p class="ulsmallused">Pray</p>');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          if (s.prayers <= 4) {
                            link('Meditate', 'House', () => {
                              s.prayin = 1;
                            });
                          } else {
                            html('<p class="ulsmallused">Meditate</p>');
                          }
                          text(' ');
                        }
                        text(' ');
                      }
                      text(' ');
                      if (s.lectures >= 1) {
                        text(' ');
                        if (s.adpos === 0) {
                          text(' ');
                          if (s.daycount <= 200) {
                            text(' ');
                            link('lecture', 'House', () => {
                              s.adpos = 1;
                            });
                            text(' ');
                          } else {
                            html('<p class="ulsmallused">too late!</p>');
                          }
                          text(' ');
                        } else {
                          html('<p class="ulsmallused">lecture for</p>');
                        }
                        text(' ');
                        if (s.adpos >= 1) {
                          text(' ');
                          if (s.followers >= 1) {
                            link('followers', 'Lecture', () => {
                              s.adpos = 0;
                              s.adpos2 = 0;
                              s.adpos3 = 0;
                              s.adpos4 = 0;
                              s.adpos5 = 0;
                              s.classe = 1;
                            });
                          } else {
                            html('<p class="ulsmallused">followers</p>');
                          }
                          text(' ');
                          if (t.npcs2 >= 1 && t.active.level >= 2) {
                            link('all', 'Lecture', () => {
                              s.adpos = 0;
                              s.adpos2 = 0;
                              s.adpos3 = 0;
                              s.adpos4 = 0;
                              s.adpos5 = 0;
                              s.classe = 2;
                            });
                          } else {
                            html('<p class="ulsmallused">all</p>');
                          }
                          text(' ');
                          link('cancel', 'House', () => {
                            s.adpos = 0;
                          });
                          text(' ');
                        }
                        text(' ');
                      } else {
                        html('<p class="ulsmallused">lecture</p>');
                      }
                    });
                    html('<br>');
                    el('center', {}, () => {
                      html('<strong>ACTIVE RELIGION</strong><br>');
                      if (s.mcrel.faith <= 1) {
                        text('Atheism');
                      }
                      text(' ');
                      if (s.mcrel.faith === 2) {
                        text('The Two Moons');
                      }
                      text(' ');
                      if (s.mcrel.faith === 3) {
                        text('The Two Moons');
                      }
                      text(' ');
                      if (s.mcrel.faith === 4) {
                        text('Aesir');
                      }
                      text(' ');
                      if (s.mcrel.faith === 5) {
                        text('Christianity');
                      }
                      text(' ');
                      if (s.mcrel.faith === 6) {
                        text('The Elder Cult');
                      }
                      text(' ');
                      if (s.mcrel.faith === 8) {
                        text('Islam');
                      }
                      html('<br><div class="tex9px"><br></div><strong>MY DEVOTION</strong><br>');
                      show(s.mcrel.devotion, '$mcrel.devotion');
                      html('/130 <br><div class="tex9px"><br></div><strong>PRAYER ACTIONS</strong><br>');
                      show(s.prayers, '$prayers');
                      text('/5 ');
                    });
                    html('<div class="tex9px"><br></div>');
                    if (s.adpos === 0) {
                      html(' <strong>EFFECTS</strong><br>');
                      el('div', { class: 'left padd50left' }, () => {
                        hovertip(
                          () => {
                            html(
                              'The chance for any NPC to <br> score a +1 bonus to their religion Devotion if they belong to the<br>' +
                                ' active religion above.',
                            );
                          },
                          () => {
                            html('<strong>Devotion chance:</strong>');
                          },
                        );
                        text(' +');
                        show(t.dev, '_dev');
                        text('%/day ');
                      });
                    }
                    text(' ');
                  }
                  text('  ');
                  if (t.active.type === 14) {
                    text(' ');
                    t.ch = 0;
                    text(' ');
                    if (t.active.setting1 >= 1) {
                      t.ch += 12;
                    }
                    text(' ');
                    if (t.active.setting2 >= 1) {
                      t.ch += 10;
                    }
                    text(' ');
                    if (t.active.level >= 1) {
                      t.ch -= 2;
                    }
                    text(' ');
                    if (t.active.level >= 2) {
                      t.ch -= 2;
                    }
                    text(' ');
                    if (t.active.other2 <= 0) {
                      t.ch += 10;
                    }
                    text(' ');
                    if (t.active.other2 <= 2) {
                      t.ch += 5;
                    }
                    text(' ');
                    if (t.active.other2 >= 8) {
                      t.ch -= 5;
                    }
                    text(' ');
                    if (t.active.other2 >= 10) {
                      t.ch -= 5;
                    }
                    text(' ');
                    if (s.faction.ikaanos.control >= 75) {
                      t.ch -= 5;
                    }
                    text(' ');
                    if (s.faction.ikaanos.control >= 90) {
                      t.ch -= 10;
                    }
                    text(' ');
                    if (s.faction.ikaanos.control <= 19) {
                      t.ch += 5;
                    }
                    text(' ');
                    if (s.faction.ikaanos.control <= 4) {
                      t.ch += 15;
                    }
                    text(' ');
                    if (s.guardpool >= 20) {
                      t.ch -= 1;
                    }
                    text(' ');
                    if (s.guardpool >= 40) {
                      t.ch -= 2;
                    }
                    text(' ');
                    if (s.guardpool >= 60) {
                      t.ch -= 3;
                    }
                    text(' ');
                    if (s.mcpower >= 10) {
                      text(' ');
                      t.chb = s.mcpower;
                      text(' ');
                      t.chb *= 0.1;
                      text(' ');
                      t.ch -= t.chb;
                      text(' ');
                    }
                    text(' ');
                    t.ch = Math.round(t.ch);
                    text(' ');
                    if (t.ch < 0) {
                      t.ch = 0;
                    }
                    html(' <strong>WHORING</strong><br>');
                    el('div', { class: 'row ulexsmall padd50left padd50right' }, () => {
                      if (t.active.setting1 === 0) {
                        link('On', 'House', () => {
                          t.active.setting1 = 1;
                        });
                      } else {
                        html('<p class="ulexsmallselect">On</p>');
                      }
                      if (t.active.setting1 === 1) {
                        link('Off', 'House', () => {
                          t.active.setting1 = 0;
                        });
                      } else {
                        html('<p class="ulexsmallselect">Off</p>');
                      }
                    });
                    html('<div class="tex9px"><br></div><strong>GAMBLING</strong><br>');
                    el('div', { class: 'row ulexsmall padd50left padd50right' }, () => {
                      if (t.active.setting2 === 0) {
                        link('On', 'House', () => {
                          t.active.setting2 = 1;
                        });
                      } else {
                        html('<p class="ulexsmallselect">On</p>');
                      }
                      if (t.active.setting2 === 1) {
                        link('Off', 'House', () => {
                          t.active.setting2 = 0;
                        });
                      } else {
                        html('<p class="ulexsmallselect">Off</p>');
                      }
                    });
                    html('<br><br>');
                    el('center', {}, () => {
                      html("<strong>YESTERDAY'S INCOME</strong><br> +$");
                      print(setup.formatNumber(t.active.other7));
                      text('/day ');
                      if (s.faction.ikaanos.corruption <= 74 && t.active.setting1 === 1) {
                        html('  <em>(Bribes: -$150)</em>  ');
                      }
                      html('<br><br><strong>BASE CHAOS CHANCE</strong><br>');
                      show(t.ch, '_ch');
                      text('% ');
                    });
                  }
                  text('  ');
                  if (t.active.type === 15) {
                    text(' ');
                    if (s.activehslot === 9) {
                      text(' ');
                      t.fyield = 9;
                      text(' ');
                      include('FarmYield');
                      html(' <strong>ACCOMMODATIONS</strong><br>');
                      if (t.active.level === 0) {
                        text('Bad');
                      } else if (t.active.level === 1) {
                        text('Poor');
                      } else if (t.active.level === 2) {
                        text('Average');
                      } else {
                        text('Good');
                      }
                      html('<br>');
                      el('div', { class: 'left padd50left' }, () => {
                        html('<div class="tex8px"><br></div>');
                        el('li', {}, () => {
                          html('<strong>Level (Field I):</strong> ');
                          show(t.active.other1, '_active.other1');
                        });
                        el('li', {}, () => {
                          html('<strong>Level (Field II):</strong> ');
                          show(t.active.other2, '_active.other2');
                        });
                        el('li', {}, () => {
                          html('<strong>Level (Field III):</strong> ');
                          show(t.active.other3, '_active.other3');
                        });
                        html('<div class="tex8px"><br></div><strong>Transport:</strong> ');
                        if (t.active.level2 === 0) {
                          text('No');
                        } else {
                          hovertip('Food is automatically transferred to your inventory.', () => {
                            html('<div class="green">Yes</div>');
                          });
                        }
                        html('<br><strong>Workers:</strong> ');
                        show(t.active.other5, '_active.other5');
                        html('/50<br><strong>RM bonus:</strong> +');
                        show(t.fored, '_fored');
                        html('<br><strong>Stability:</strong> ');
                        show(t.active.other6, '_active.other6');
                        html('<br><strong>Maintenance:</strong> -$');
                        show(t.farmmain, '_farmmain');
                        html('<br>');
                        if (setup.raanaModuleEnabledV16146('zapin')) {
                          html('  <strong>Guards:</strong> ');
                          show(t.active.other8, '_active.other8');
                          html('<br>');
                        }
                        html('<strong>Area effect:</strong> x0.9<br>');
                        t.ffoo = t.farmfood + 'R';
                        html('<strong>Daily yield:</strong> +');
                        print(setup.formatNumber(t.farmfood));
                        html('R<br><strong>Silo:</strong> ');
                        hovertip('Max. capacity: 20,000R', () => {
                          if (t.active.foodstore <= 19999) {
                            el('div', { class: 'green' }, () => {
                              print(setup.formatNumber(t.active.foodstore));
                              text('R');
                            });
                          } else {
                            el('div', { class: 'red' }, () => {
                              print(setup.formatNumber(t.active.foodstore));
                              text('R');
                            });
                          }
                        });
                        html('<br>');
                      });
                      html('<div class="tex12px"><br></div>');
                      if (t.active.foodstore >= 300) {
                        el('div', { class: 'ulsmall padd20right' }, () => {
                          link('Harvest 300R', 'House', () => {
                            s.foodstuff += 300;
                            t.active.foodstore -= 300;
                          });
                        });
                      } else {
                        html('<p class="ulsmallused"> Harvest 300R </p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.activehslot === 20) {
                      text(' ');
                      t.fyield = 21;
                      text(' ');
                      include('FarmYield');
                      text('  ');
                      if (t.active.firstcheck === true) {
                        text(' ');
                        if (t.active.level === 0) {
                          t.active.other6 = 0;
                        }
                        text(' ');
                        if (t.active.level === 1) {
                          t.active.other6 = t.active.other5;
                          t.active.other6 /= 2;
                        }
                        text(' ');
                        if (t.active.level === 2) {
                          t.active.other6 = t.active.other5;
                        }
                        text(' ');
                        if (t.active.level === 3) {
                          t.active.other6 = t.active.other5;
                          t.active.other6 *= 1.5;
                        }
                        text(' ');
                        s.faction.warlord1.men += t.active.other8;
                        text(' ');
                        t.active.other8 *= 2;
                        text(' ');
                        t.active.other6 += t.active.other8;
                        text(' ');
                        t.active.other8 = 0;
                        text(' ');
                        t.active.level -= 1;
                        text(' ');
                        for (t.clear of values(s.npc)) {
                          text(' ');
                          if (t.clear.dayblock === 600) {
                            t.clear.dayblock = 0;
                          }
                          text(' ');
                          if (t.active.level < 0) {
                            t.active.level = 0;
                          }
                          text(' ');
                          if (t.active.other1 < 0) {
                            t.active.other1 = 0;
                          }
                          text(' ');
                          if (t.active.other2 < 0) {
                            t.active.other2 = 0;
                          }
                          text(' ');
                          if (t.active.other3 < 0) {
                            t.active.other3 = 0;
                          }
                          text(' ');
                        }
                        text(' ');
                        t.active.firstcheck = false;
                        text(' ');
                      }
                      html('  <strong>ACCOMMODATIONS</strong><br>');
                      if (t.active.level === 0) {
                        text('Bad');
                      } else if (t.active.level === 1) {
                        text('Poor');
                      } else if (t.active.level === 2) {
                        text('Average');
                      } else {
                        text('Good');
                      }
                      html('<br>');
                      el('div', { class: 'left padd50left' }, () => {
                        html('<div class="tex8px"><br></div>');
                        el('li', {}, () => {
                          html('<strong>Level (Field I):</strong> ');
                          show(t.active.other1, '_active.other1');
                        });
                        el('li', {}, () => {
                          html('<strong>Level (Field II):</strong> ');
                          show(t.active.other2, '_active.other2');
                        });
                        el('li', {}, () => {
                          html('<strong>Level (Field III):</strong> ');
                          show(t.active.other3, '_active.other3');
                        });
                        html('<div class="tex8px"><br></div><strong>Transport:</strong> ');
                        if (t.active.level2 === 0) {
                          text('No');
                        } else {
                          hovertip('Food is automatically transferred to your inventory.', () => {
                            html('<div class="green">Yes</div>');
                          });
                        }
                        html('<br><strong>Workers:</strong> ');
                        show(t.active.other5, '_active.other5');
                        html('/50<br><strong>RM bonus:</strong> +');
                        show(t.fored, '_fored');
                        html('<br><strong>Stability:</strong> ');
                        show(t.active.other6, '_active.other6');
                        html('<br><strong>Maintenance:</strong> -$');
                        show(t.farmmain, '_farmmain');
                        html('<br><strong>Area effect:</strong> ');
                        show(t.active.farmterrain, '_active.farmterrain');
                        html('<br>');
                        t.ffoo = t.farmfood + 'R';
                        html('<strong>Daily yield:</strong> +');
                        print(setup.formatNumber(t.farmfood));
                        html('R<br><strong>Silo:</strong> ');
                        hovertip('Max. capacity: 20,000R', () => {
                          if (t.active.foodstore <= 19999) {
                            el('div', { class: 'green' }, () => {
                              print(setup.formatNumber(t.active.foodstore));
                              text('R');
                            });
                          } else {
                            el('div', { class: 'red' }, () => {
                              print(setup.formatNumber(t.active.foodstore));
                              text('R');
                            });
                          }
                        });
                        html('<br>');
                      });
                      html('<div class="tex12px"><br></div>');
                      if (t.active.foodstore >= 300) {
                        el('div', { class: 'ulsmall padd20right' }, () => {
                          link('Harvest 300R', 'House', () => {
                            s.foodstuff += 300;
                            t.active.foodstore -= 300;
                          });
                        });
                      } else {
                        html('<p class="ulsmallused"> Harvest 100R </p>');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (t.active.type === 16) {
                    text(' ');
                    if (s.activehslot === 11) {
                      text(' ');
                      t.fyield = 10;
                      text(' ');
                    }
                    text(' ');
                    if (s.activehslot === 12) {
                      text(' ');
                      t.fyield = 11;
                      text(' ');
                    }
                    text(' ');
                    include('MineYield');
                    html(' <strong>ACCOMMODATIONS</strong><br>');
                    if (t.active.level === 0) {
                      text('Bad');
                    } else if (t.active.level === 1) {
                      text('Poor');
                    } else if (t.active.level === 2) {
                      text('Average');
                    } else {
                      text('Good');
                    }
                    html('<br>');
                    el('div', { class: 'left padd50left' }, () => {
                      html('<div class="tex5px"><br></div>');
                      el('li', {}, () => {
                        html('<strong>Tunnel I:</strong> ');
                        if (t.active.other1 === 0) {
                          text('Shallow');
                        } else if (t.active.other1 === 1) {
                          text('Medium');
                        } else if (t.active.other1 === 2) {
                          text('Deep');
                        } else {
                          text('Core');
                        }
                      });
                      el('li', {}, () => {
                        html('<strong>Tunnel II:</strong> ');
                        if (t.active.other2 === 0) {
                          text('Shallow');
                        } else if (t.active.other2 === 1) {
                          text('Medium');
                        } else if (t.active.other2 === 2) {
                          text('Deep');
                        } else {
                          text('Core');
                        }
                      });
                      el('li', {}, () => {
                        html('<strong>Tunnel III:</strong> ');
                        if (t.active.other3 === 0) {
                          text('Shallow');
                        } else if (t.active.other3 === 1) {
                          text('Medium');
                        } else if (t.active.other3 === 2) {
                          text('Deep');
                        } else {
                          text('Core');
                        }
                      });
                      html('<div class="tex8px"><br></div><strong>Smelter:</strong> ');
                      if (t.active.level2 === 0) {
                        text('No');
                      } else {
                        hovertip('Automatic ore refinement.', () => {
                          html('<div class="green">Yes</div>');
                        });
                      }
                      html('<br><strong>Workers:</strong> ');
                      show(t.active.other5, '_active.other5');
                      html('/75<br><strong>Foreman bonus:</strong> +');
                      show(t.fored, '_fored');
                      html('<br><strong>Guards:</strong> ');
                      show(t.active.other8, '_active.other8');
                      html('<br><strong>Maintenance:</strong> -$');
                      print(setup.formatNumber(t.minemain));
                      html('<br><strong>Production:</strong> ');
                      show(t.mineyield, '_mineyield');
                      html('<br><div class="tex8px"><br></div>');
                      if (s.activehslot === 11) {
                        html(' <strong>GOLD ORE</strong><br>');
                        el('progress', { value: String(t.active.goldoreav), max: '250000' });
                        html('<br><strong>SILVER ORE</strong><br>');
                        el('progress', { value: String(t.active.silveroreav), max: '250000' });
                      }
                      text('  ');
                      if (s.activehslot === 12) {
                        html(' <strong>COPPER ORE</strong><br>');
                        el('progress', { value: String(t.active.copperoreav), max: '250000' });
                        html('<br><strong>IRON ORE</strong><br>');
                        el('progress', { value: String(t.active.ironoreav), max: '250000' });
                      }
                    });
                  }
                  text('  ');
                  if (t.active.type === 17) {
                    text(' ');
                    if (s.activehslot === 20) {
                      text(' ');
                      t.fyield = 20;
                      text(' ');
                    }
                    text(' ');
                    include('WoodYield');
                    html(' <strong>ACCOMMODATIONS</strong><br>');
                    if (t.active.level === 0) {
                      text('Bad');
                    } else if (t.active.level === 1) {
                      text('Poor');
                    } else if (t.active.level === 2) {
                      text('Average');
                    } else {
                      text('Good');
                    }
                    html('<br>');
                    if (t.active.setting1 === 1) {
                      html(' <strong>FORESTRY PROGRAM</strong><br>');
                      if (t.active.other9 === 1) {
                        text('Ordered');
                      } else if (t.active.other9 === 2) {
                        text('Expansive');
                      } else if (t.active.other9 === 3) {
                        text('Dekka Enhanced');
                      } else {
                        text('Minimal');
                      }
                      text(' (+');
                      show(t.woodrecover, '_woodrecover');
                      html(') <div class="tex3px"><br></div>');
                    }
                    el('div', { class: 'left padd50left' }, () => {
                      html('<div class="tex5px"><br></div>');
                      if (t.active.setting1 === 0) {
                        el('li', {}, () => {
                          html('<strong>Plot I:</strong> ');
                          if (t.active.other1 === 0) {
                            text('Small');
                          } else if (t.active.other1 === 1) {
                            text('Medium');
                          } else if (t.active.other1 === 2) {
                            text('Expansive');
                          } else {
                            text('Dekka Enhanced');
                          }
                        });
                        el('li', {}, () => {
                          html('<strong>Plot II:</strong> ');
                          if (t.active.other2 === 0) {
                            text('Small');
                          } else if (t.active.other2 === 1) {
                            text('Medium');
                          } else if (t.active.other2 === 2) {
                            text('Expansive');
                          } else {
                            text('Dekka Enhanced');
                          }
                        });
                        el('li', {}, () => {
                          html('<strong>Plot III:</strong> ');
                          if (t.active.other3 === 0) {
                            text('Small');
                          } else if (t.active.other3 === 1) {
                            text('Medium');
                          } else if (t.active.other3 === 2) {
                            text('Expansive');
                          } else {
                            text('Dekka Enhanced');
                          }
                        });
                        html('<div class="tex8px"><br></div><strong>Burner:</strong> ');
                        if (t.active.level2 === 0) {
                          text('No');
                        } else {
                          hovertip('Automatic gunpowder refinement.', () => {
                            html('<div class="green">Yes</div>');
                          });
                        }
                        html('<br>');
                      }
                      html(' <strong>Workers:</strong> ');
                      show(t.active.other5, '_active.other5');
                      html('/75<br><strong>Foreman bonus:</strong> +');
                      show(t.fored, '_fored');
                      html('<br><strong>Guards:</strong> ');
                      show(t.active.other8, '_active.other8');
                      html('<br><strong>Maintenance:</strong> -$');
                      print(setup.formatNumber(t.millmain));
                      html('<br>');
                      if (t.active.setting1 === 0) {
                        html(' <strong>Production:</strong> ');
                        show(t.woodyield, '_woodyield');
                        html('<br>');
                      } else if (t.active.setting1 === 1) {
                        text(' ');
                        if (s.darkdung === undefined) {
                          s.darkdung = 0;
                        }
                        html(' <strong>Dung reserves:</strong> ');
                        show(s.darkdung, '$darkdung');
                        text(' (+');
                        show(t.milldung, '_milldung');
                        html(')<br><br>');
                        el('div', { class: 'ulsmall' }, () => {
                          el('div', { class: 'nudge40right' }, () => {
                            if (s.ownbanedung >= 10) {
                              link('Drop dung (x10)', 'House', () => {
                                s.darkdung += 10;
                                s.ownbanedung -= 10;
                              });
                            } else {
                              html('<p class="ulsmallused">Drop dung (x10)</p>');
                            }
                          });
                        });
                      }
                      html('<div class="tex12px"><br></div>');
                      if (s.activehslot === 20) {
                        text(' ');
                        el('strong', {}, () => {
                          text('LUMBER (');
                          print(setup.formatNumber(t.active.lumberav));
                          text(' units)');
                        });
                        html('<br>');
                        el('progress', { value: String(t.active.lumberav), max: '800000' });
                        html('<br>');
                      }
                    });
                  }
                });
              });
            });
            if (t.newcom === true) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (t.nocon !== true) {
                  text(' ');
                  if (s.cash >= t.ucost) {
                    text(' ');
                    if (t.fthis === true) {
                      text(' ');
                      link('Confirm!', 'House', () => {
                        t.active.type = t.type;
                        t.active.name = t.newname;
                        s.cash -= t.ucost;
                        s.event = 0;
                        s.action2 = 0;
                        s.event2 = 0;
                        s.action = 2;
                        s.build = true;
                        s.upaction = 0;
                      });
                      text(' ');
                    } else if (t.fthis2 === true) {
                      text(' ');
                      link('Confirm!', 'House', () => {
                        t.active.type = t.type;
                        t.active.name = t.newname;
                        s.cash -= t.ucost;
                        s.event = 0;
                        s.action2 = 0;
                        s.event2 = 0;
                        s.action = 1;
                        s.build = true;
                        s.upaction = 0;
                      });
                      text(' ');
                    } else if (t.annexbuild === true) {
                      text(' ');
                      link('Confirm!', 'House', () => {
                        t.active.type = t.type;
                        t.active.name = t.newname;
                        s.cash -= t.ucost;
                        s.event = 0;
                        s.action2 = 0;
                        s.event2 = 0;
                        s.action = 1;
                        s.build = true;
                        s.upaction = 0;
                        s.ownannex2 = true;
                      });
                      text('  ');
                    } else if (t.millconvert === true) {
                      text(' ');
                      link('Confirm!', 'House', () => {
                        t.active.type = t.type;
                        t.active.name = t.newname;
                        t.active.other1 -= 1;
                        t.active.other2 -= 1;
                        t.active.other3 -= 1;
                        t.active.other7 = 0;
                        t.active.other9 = 0;
                        t.active.foodstore = 0;
                        t.active.farmterrain = 0.5;
                        s.cash -= t.ucost;
                        s.event = 0;
                        s.action2 = 0;
                        s.event2 = 0;
                        s.action = 1;
                        s.build = true;
                        s.upaction = 0;
                        t.active.firstcheck = true;
                      });
                      text(' ');
                      s.action = 1;
                      text('  ');
                    } else {
                      text(' ');
                      link('Confirm!', 'House', () => {
                        t.active.type = t.type;
                        t.active.name = t.newname;
                        s.cash -= t.ucost;
                        s.event = 0;
                        s.action2 = 0;
                        s.event2 = 0;
                        s.action = 0;
                        s.build = true;
                        s.upaction = 0;
                      });
                      text(' ');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">No cash!</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Confirm</p>');
                }
                text(' ');
                link('Cancel', 'House', () => {
                  s.action2 = 0;
                });
              });
            }
            text(' ');
            if (t.lvl1com === true) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (t.nocon !== true) {
                  text(' ');
                  if (s.cash >= t.ucost) {
                    link('Confirm', 'House', () => {
                      t.active.level += 1;
                      s.cash -= t.ucost;
                      s.event = 0;
                      s.upaction = 1;
                    });
                  } else {
                    html('<p class="ulsmallused">No cash!</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Confirm</p>');
                }
                text(' ');
                link('Cancel', 'House', () => {
                  s.event = 0;
                });
              });
            }
            text(' ');
            if (t.lvl2com === true) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (t.nocon !== true) {
                  text(' ');
                  if (s.cash >= t.ucost2) {
                    link('Confirm', 'House', () => {
                      t.active.level2 += 1;
                      s.cash -= t.ucost2;
                      s.event2 = 0;
                      s.upaction = 2;
                    });
                  } else {
                    html('<p class="ulsmallused">No cash!</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Confirm</p>');
                }
                text(' ');
                link('Cancel', 'House', () => {
                  s.event2 = 0;
                });
              });
            }
            text(' ');
            if (t.lvl3com === true) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (t.nocon !== true) {
                  text(' ');
                  if (s.cash >= t.ucost3) {
                    link('Confirm', 'House', () => {
                      t.active.other1 += 1;
                      s.cash -= t.ucost3;
                      s.event3 = 0;
                      s.upaction = 3;
                    });
                  } else {
                    html('<p class="ulsmallused">No cash!</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Confirm</p>');
                }
                text(' ');
                link('Cancel', 'House', () => {
                  s.event3 = 0;
                });
              });
            }
            text(' ');
            if (t.lvl4com === true) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (t.nocon !== true) {
                  text(' ');
                  if (s.cash >= t.ucost4) {
                    link('Confirm', 'House', () => {
                      t.active.other2 += 1;
                      s.cash -= t.ucost4;
                      s.event4 = 0;
                      s.upaction = 4;
                    });
                  } else {
                    html('<p class="ulsmallused">No cash!</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Confirm</p>');
                }
                text(' ');
                link('Cancel', 'House', () => {
                  s.event4 = 0;
                });
              });
            }
            text(' ');
            if (t.lvl5com === true) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (t.nocon !== true) {
                  text(' ');
                  if (s.cash >= t.ucost5) {
                    link('Confirm', 'House', () => {
                      t.active.other3 += 1;
                      s.cash -= t.ucost5;
                      s.event5 = 0;
                      s.upaction = 5;
                    });
                  } else {
                    html('<p class="ulsmallused">No cash!</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Confirm</p>');
                }
                text(' ');
                link('Cancel', 'House', () => {
                  s.event5 = 0;
                });
              });
            }
            text(' ');
            if (t.lvl6com === true) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (t.nocon !== true) {
                  text(' ');
                  if (s.cash >= t.ucost6) {
                    link('Confirm', 'House', () => {
                      t.active.other4 += 1;
                      s.cash -= t.ucost6;
                      s.event6 = 0;
                      s.upaction = 6;
                    });
                  } else {
                    html('<p class="ulsmallused">No cash!</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Confirm</p>');
                }
                text(' ');
                link('Cancel', 'House', () => {
                  s.event6 = 0;
                });
              });
            }
            text(' ');
            if (t.lvl7com === true) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (t.nocon !== true) {
                  text(' ');
                  if (s.cash >= t.ucost7) {
                    link('Confirm', 'House', () => {
                      t.active.other9 += 1;
                      s.cash -= t.ucost7;
                      s.event7 = 0;
                      s.upaction = 7;
                    });
                  } else {
                    html('<p class="ulsmallused">No cash!</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Confirm</p>');
                }
                text(' ');
                link('Cancel', 'House', () => {
                  s.event7 = 0;
                });
              });
            }
            text(' ');
            if (t.demcom === true) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (s.wopos <= 1) {
                  text(' ');
                  link('Confirm', 'House', () => {
                    s.action = 0;
                    s.delcom = s.activehslot;
                    s.demolish = true;
                    s.upaction = 3;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Confirm', 'House', () => {
                    s.action = 2;
                    s.delcom = s.activehslot;
                    s.demolish = true;
                    s.upaction = 3;
                  });
                  text(' ');
                }
                text(' ');
                link('Cancel', 'House', () => {
                  s.event = 0;
                });
              });
            }
            text(' ');
            if (
              s.event <= 0 &&
              s.event2 <= 0 &&
              s.action2 <= 0 &&
              s.inputname !== true &&
              s.event3 !== 1 &&
              s.event4 !== 1 &&
              s.event5 !== 1 &&
              s.event6 !== 1 &&
              s.event7 !== 1
            ) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (s.wopos === 1) {
                  text(' ');
                  link('Exit', 'House', () => {
                    s.action = 0;
                    s.event = 0;
                    s.event2 = 0;
                  });
                  text(' ');
                } else if (s.wopos >= 3 && s.wopos <= 99) {
                  text(' ');
                  if (s.comesfrommytav === true) {
                    text(' ');
                    link('Exit', 'MyTav', () => {
                      s.action = 0;
                      s.event = 0;
                      s.event2 = 0;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Exit', 'Red', () => {
                      s.action = 0;
                      s.event = 0;
                      s.event2 = 0;
                    });
                    text(' ');
                  }
                  text(' ');
                } else if (s.wopos === 145 || s.wopos === 130 || s.wopos === 135) {
                  text(' ');
                  if (s.withdrawmine !== true) {
                    text(' ');
                    link('Exit', 'Maps', () => {
                      s.action = 0;
                      s.event = 0;
                      s.event2 = 0;
                    });
                    text(' ');
                  }
                  text('  ');
                } else if (s.wopos === 110) {
                  text(' ');
                  if (s.withdrawmine !== true) {
                    text(' ');
                    link('Exit', 'Darkmere', () => {
                      s.action = 0;
                      s.event = 0;
                      s.event2 = 0;
                    });
                    text(' ');
                  }
                  text('  ');
                } else {
                  text(' ');
                }
              });
            }
          });
          el('div', { class: 'introleft' }, () => {
            if (s.withdraw === true) {
              if (s.withdrawpage === undefined) {
                s.withdrawpage = 1;
              }
              el('center', {}, () => {
                el('div', { class: 'storytop' }, () => {
                  html('<br>');
                  el('div', { class: 'row' }, () => {
                    html('<div class="resholder"></div>');
                    el('div', { class: 'resholder right' }, () => {
                      html('<div class="tex5px"><br></div>');
                      if (s.withdrawpage >= 2) {
                        el('div', { class: 'lighthover' }, () => {
                          imageLink(s.imgpath + 'Butt/carrowleft.png', 'House', () => {
                            s.withdrawpage -= 1;
                            s.withdraw = true;
                          });
                        });
                      } else {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + 'Butt/carrowleft.png');
                        });
                      }
                    });
                    html(
                      '<div class="resholderbig"></div><div class="resholderbig"></div><div class="resholderbig"></div>',
                    );
                    el('div', { class: 'resholder left' }, () => {
                      html('<div class="tex5px"><br></div>');
                      if (s.withdrawpage <= 2) {
                        el('div', { class: 'lighthover' }, () => {
                          imageLink(s.imgpath + 'Butt/carrowright.png', 'House', () => {
                            s.withdrawpage += 1;
                            s.withdraw = true;
                          });
                        });
                      } else {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + 'Butt/carrowright.png');
                        });
                      }
                    });
                    html('<div class="resholder"></div>');
                  });
                });
              });
              html('<div class="headsign">process</div>');
              if (s.withdrawpage === 1) {
                el('div', { class: 'row ulsmall' }, () => {
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/knifebutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.steel = 200;
                    text(' ');
                    t.wood = 100;
                    text(' ');
                    t.prod = 1000;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (s.wood >= 100 && s.steel >= 200 && t.active.other6 >= 1000) {
                      link('x100 knives', 'House', () => {
                        t.active.other6 -= 1000;
                        s.ownknife += 100;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.steel -= 200;
                        s.wood -= 100;
                      });
                    } else {
                      html('<p class="ulsmallused">x100 knives</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/swordbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.steel = 500;
                    text(' ');
                    t.wood = 100;
                    text(' ');
                    t.prod = 3500;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 3500 && s.steel >= 500 && s.wood >= 100) {
                      link('x100 swords', 'House', () => {
                        t.active.other6 -= 3500;
                        s.ownsword += 100;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.steel -= 500;
                        s.wood -= 100;
                      });
                    } else {
                      html('<p class="ulsmallused">x100 swords</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/crossbowbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 200;
                    text(' ');
                    t.steel = 300;
                    text(' ');
                    t.wood = 200;
                    text(' ');
                    t.prod = 5000;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 5000 && s.steel >= 300 && s.wood >= 100 && s.connect >= 200) {
                      link('x100 c-bows', 'House', () => {
                        t.active.other6 -= 5000;
                        s.owncrossbow += 100;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.steel -= 300;
                        s.wood -= 200;
                        s.connect -= 200;
                      });
                    } else {
                      html('<p class="ulsmallused">x100 c-bows</p>');
                    }
                  });
                });
                html('<br><br><br><br><br><br>');
                el('div', { class: 'row ulsmall' }, () => {
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/pistolbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 500;
                    text(' ');
                    t.steel = 400;
                    text(' ');
                    t.wood = 0;
                    text(' ');
                    t.prod = 7000;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 7000 && s.steel >= 400 && s.connect >= 500) {
                      link('x100 pistols', 'House', () => {
                        t.active.other6 -= 7000;
                        s.ownpistol += 100;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.steel -= 400;
                        s.connect -= 500;
                      });
                    } else {
                      html('<p class="ulsmallused">x100 pistols</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/riflebutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 300;
                    text(' ');
                    t.steel = 300;
                    text(' ');
                    t.wood = 100;
                    text(' ');
                    t.prod = 4500;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 4500 && s.steel >= 300 && s.wood >= 100 && s.connect >= 300) {
                      link('x50 rifles', 'House', () => {
                        t.active.other6 -= 4500;
                        s.ownrifle += 50;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.steel -= 300;
                        s.connect -= 300;
                        s.wood -= 100;
                      });
                    } else {
                      html('<p class="ulsmallused">x50 rifles</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/autobutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 150;
                    text(' ');
                    t.steel = 150;
                    text(' ');
                    t.durasteel = 25;
                    text(' ');
                    t.prod = 5000;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    t.stopwood = true;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    t.stopwood = false;
                    text(' ');
                    if (t.active.other6 >= 5000 && s.steel >= 150 && s.durasteel >= 25 && s.connect >= 150) {
                      link('x25 a. rifle', 'House', () => {
                        t.active.other6 -= 5000;
                        s.ownautorifle += 25;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.steel -= 150;
                        s.connect -= 150;
                        s.durasteel -= 25;
                      });
                    } else {
                      html('<p class="ulsmallused">x25 a. rifle</p>');
                    }
                  });
                });
                html('<br><br><br><br><br><br>');
                el('div', { class: 'row ulsmall' }, () => {
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/shotgunbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 50;
                    text(' ');
                    t.steel = 50;
                    text(' ');
                    t.wood = 20;
                    text(' ');
                    t.prod = 850;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 850 && s.steel >= 50 && s.connect >= 50 && s.wood >= 20) {
                      link('x10 shotguns', 'House', () => {
                        t.active.other6 -= 850;
                        s.ownshotgun += 10;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.steel -= 50;
                        s.connect -= 50;
                        s.wood -= 20;
                      });
                    } else {
                      html('<p class="ulsmallused">x10 shotguns</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/priflebutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 90;
                    text(' ');
                    t.steel = 50;
                    text(' ');
                    t.wood = 10;
                    text(' ');
                    t.prod = 300;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 300 && s.steel >= 50 && s.wood >= 10 && s.connect >= 90) {
                      link('x10 pipeguns', 'House', () => {
                        t.active.other6 -= 300;
                        s.ownprifle += 10;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.steel -= 50;
                        s.connect -= 90;
                        s.wood -= 10;
                      });
                    } else {
                      html('<p class="ulsmallused">x10 pipeguns</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/spearbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.wood = 300;
                    text(' ');
                    t.steel = 100;
                    text(' ');
                    t.prod = 1000;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 1000 && s.steel >= 100 && s.wood >= 300) {
                      link('x100 spears', 'House', () => {
                        t.active.other6 -= 1000;
                        s.ownspear += 100;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.steel -= 100;
                        s.wood -= 300;
                      });
                    } else {
                      html('<p class="ulsmallused">x100 spears</p>');
                    }
                  });
                });
              }
              text(' ');
              if (s.withdrawpage === 2) {
                el('div', { class: 'row ulsmall' }, () => {
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/9mmbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 250;
                    text(' ');
                    t.gpow = 250;
                    text(' ');
                    t.prod = 150;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 150 && s.gpow >= 250 && s.connect >= 250) {
                      link('x250 9mm', 'House', () => {
                        t.active.other6 -= 150;
                        s.a9mm += 250;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.gpow -= 250;
                        s.connect -= 250;
                      });
                    } else {
                      html('<p class="ulsmallused">x250 9mm</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/306butt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 250;
                    text(' ');
                    t.gpow = 250;
                    text(' ');
                    t.prod = 250;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 250 && s.gpow >= 250 && s.connect >= 250) {
                      link('x250 30-06', 'House', () => {
                        t.active.other6 -= 150;
                        s.a306 += 250;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.gpow -= 250;
                        s.connect -= 250;
                      });
                    } else {
                      html('<p class="ulsmallused">x250 30-06</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/762butt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 250;
                    text(' ');
                    t.gpow = 250;
                    text(' ');
                    t.prod = 290;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 290 && s.gpow >= 250 && s.connect >= 250) {
                      link('x250 7.62', 'House', () => {
                        t.active.other6 -= 290;
                        s.a556 += 250;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.gpow -= 250;
                        s.connect -= 250;
                      });
                    } else {
                      html('<p class="ulsmallused">x250 7.62</p>');
                    }
                  });
                });
                html('<br><br><br><br><br><br>');
                el('div', { class: 'row ulsmall' }, () => {
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/boltbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 250;
                    text(' ');
                    t.wood = 250;
                    text(' ');
                    t.prod = 80;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 80 && s.connect >= 250 && s.wood >= 250) {
                      link('x250 bolts', 'House', () => {
                        t.active.other6 -= 80;
                        s.bolts += 250;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.wood -= 250;
                        s.connect -= 250;
                      });
                    } else {
                      html('<p class="ulsmallused">x250 bolts</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/shellsbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 250;
                    text(' ');
                    t.gpow = 500;
                    text(' ');
                    t.prod = 200;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    t.stopwood = true;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 200 && s.connect >= 250 && s.gpow >= 500) {
                      link('x250 shells', 'House', () => {
                        t.active.other6 -= 200;
                        s.a12g += 250;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.connect -= 250;
                        s.gpow -= 500;
                      });
                    } else {
                      html('<p class="ulsmallused">x250 shells</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/grenadesbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.steel = 100;
                    text(' ');
                    t.connect = 100;
                    text(' ');
                    t.gpow = 400;
                    text(' ');
                    t.prod = 500;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    t.stopwood = true;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 500 && s.gpow >= 400 && s.connect >= 100 && s.steel >= 100) {
                      link('x100 grenades', 'House', () => {
                        t.active.other6 -= 500;
                        s.agl += 100;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.steel -= 100;
                        s.connect -= 100;
                        s.gpow -= 400;
                      });
                    } else {
                      html('<p class="ulsmallused">x100 grenades</p>');
                    }
                  });
                });
                html('<br><br><br><br><br><br>');
                el('div', { class: 'row ulsmall' }, () => {
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/45butt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 250;
                    text(' ');
                    t.gpow = 320;
                    text(' ');
                    t.prod = 400;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 400 && s.gpow >= 320 && s.connect >= 250) {
                      link('x250 .45 cal', 'House', () => {
                        t.active.other6 -= 400;
                        s.a45 += 250;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.gpow -= 320;
                        s.connect -= 250;
                      });
                    } else {
                      html('<p class="ulsmallused">x250 .45 cal</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/50butt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 350;
                    text(' ');
                    t.gpow = 450;
                    text(' ');
                    t.prod = 500;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 290 && s.gpow >= 450 && s.connect >= 350) {
                      link('x200 .50 cal', 'House', () => {
                        t.active.other6 -= 500;
                        s.a50 += 200;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.gpow -= 450;
                        s.connect -= 350;
                      });
                    } else {
                      html('<p class="ulsmallused">x200 .50 cal</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/magbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 50;
                    text(' ');
                    t.durasteel = 5;
                    text(' ');
                    t.prod = 500;
                    text(' ');
                    t.aprod = 50;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 500 && s.connect >= 50 && s.durasteel >= 5 && t.active.other7 >= 50) {
                      link('x100 MAG', 'House', () => {
                        t.active.other6 -= 500;
                        s.acoil += 100;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.connect -= 50;
                        s.durasteel -= 5;
                        t.active.other7 -= 50;
                      });
                    } else {
                      html('<p class="ulsmallused">x100 MAG</p>');
                    }
                  });
                });
              }
              text(' ');
              if (s.withdrawpage === 3) {
                el('div', { class: 'row ulsmall' }, () => {
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Stuff/injectorbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 500;
                    text(' ');
                    t.scrap = 1000;
                    text(' ');
                    t.prod = 500;
                    text(' ');
                    t.aprod = 0;
                    text(' ');
                    t.stopwood = true;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (t.active.other6 >= 500 && s.connect >= 500 && s.scrap >= 1000) {
                      link('x500 injectors', 'House', () => {
                        t.active.other6 -= 500;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.injectors += 500;
                        s.scrap -= 1000;
                        s.connect -= 500;
                      });
                    } else {
                      html('<p class="ulsmallused">x500 injectors</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Stuff/tendstimbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 100;
                    text(' ');
                    t.nanites = 100;
                    text(' ');
                    t.injectors = 100;
                    text(' ');
                    t.prod = 500;
                    text(' ');
                    t.aprod = 75;
                    text(' ');
                    t.stopwood = true;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (
                      t.active.other6 >= 500 &&
                      t.active.other7 >= 75 &&
                      s.connect >= 100 &&
                      s.nanites >= 100 &&
                      s.injectors >= 100
                    ) {
                      link('x100 tendstims', 'House', () => {
                        t.active.other6 -= 500;
                        t.active.other7 -= 75;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.ownstimb += 100;
                        s.nanites -= 100;
                        s.injectors -= 100;
                        s.connect -= 100;
                      });
                    } else {
                      html('<p class="ulsmallused">x100 tendstims</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Stuff/doctorsbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.connect = 300;
                    text(' ');
                    t.nanites = 200;
                    text(' ');
                    t.steel = 200;
                    text(' ');
                    t.tendstims = 200;
                    text(' ');
                    t.prod = 1000;
                    text(' ');
                    t.aprod = 250;
                    text(' ');
                    t.stopwood = true;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (
                      t.active.other6 >= 1000 &&
                      t.active.other7 >= 250 &&
                      s.connect >= 300 &&
                      s.nanites >= 200 &&
                      s.ownstimb >= 200 &&
                      s.steel >= 200
                    ) {
                      link('x100 d. kits', 'House', () => {
                        t.active.other6 -= 1000;
                        t.active.other7 -= 250;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.ownstimb -= 200;
                        s.nanites -= 200;
                        s.steel -= 200;
                        s.connect -= 300;
                        s.owndoctor += 100;
                      });
                    } else {
                      html('<p class="ulsmallused">x100 d. kits</p>');
                    }
                  });
                });
                html('<br><br><br><br><br><br>');
                el('div', { class: 'row ulsmall' }, () => {
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/coilbutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.pcores = 10;
                    t.connect = 80;
                    t.durasteel = 40;
                    t.steel = 90;
                    t.prod = 5000;
                    t.aprod = 500;
                    text(' ');
                    t.stopwood = true;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (
                      t.active.other6 >= 5000 &&
                      t.active.other7 >= 500 &&
                      s.pcores >= 10 &&
                      s.connect >= 80 &&
                      s.durasteel >= 40 &&
                      s.steel >= 90
                    ) {
                      link('x10 coilguns', 'House', () => {
                        t.active.other6 -= 5000;
                        t.active.other7 -= 500;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.owncoil += 10;
                        s.durasteel -= 40;
                        s.steel -= 90;
                        s.connect -= 80;
                        s.pcores -= 10;
                      });
                    } else {
                      html('<p class="ulsmallused">x10 coilguns</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/plasmabutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.pcores = 10;
                    t.connect = 80;
                    t.durasteel = 50;
                    t.steel = 60;
                    t.prod = 6000;
                    t.aprod = 900;
                    text(' ');
                    t.stopwood = true;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (
                      t.active.other6 >= 6000 &&
                      t.active.other7 >= 900 &&
                      s.durasteel >= 50 &&
                      s.steel >= 60 &&
                      s.pcores >= 10 &&
                      s.connect >= 80
                    ) {
                      link('x10 plasmas', 'House', () => {
                        t.active.other6 -= 6000;
                        t.active.other7 -= 900;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.ownplasma += 10;
                        s.durasteel -= 50;
                        s.steel -= 60;
                        s.connect -= 80;
                        s.pcores -= 10;
                      });
                    } else {
                      html('<p class="ulsmallused">x10 plasmas</p>');
                    }
                  });
                  el('div', { class: 'resholderbig center' }, () => {
                    image(s.imgpath + 'Weapons/katanabutt.png');
                    text(' ');
                    include('ResNull');
                    text(' ');
                    t.aenergy = 10;
                    t.connect = 20;
                    t.durasteel = 20;
                    t.steel = 20;
                    t.prod = 2000;
                    t.aprod = 500;
                    text(' ');
                    t.stopwood = true;
                    text(' ');
                    include('ResMan');
                    text(' ');
                    if (
                      t.active.other6 >= 2000 &&
                      t.active.other7 >= 500 &&
                      s.aenergy >= 10 &&
                      s.connect >= 20 &&
                      s.durasteel >= 20 &&
                      s.steel >= 20
                    ) {
                      link('x10 p. katanas', 'House', () => {
                        t.active.other6 -= 2000;
                        t.active.other7 -= 500;
                        s.take = 1;
                        s.noclick = true;
                        s.withdraw = true;
                        s.ownpowerkatana += 10;
                        s.steel -= 20;
                        s.durasteel -= 20;
                        s.connect -= 20;
                        s.aenergy -= 10;
                      });
                    } else {
                      html('<p class="ulsmallused">x10 p. katanas</p>');
                    }
                  });
                });
              }
              text('  ');
            }
            text(' ');
            if (s.showeth === 1 && t.active.type === 3 && s.withdraw === undefined) {
              html('<div class="paddstory2"> <div class="headsign">HISTORICAL STATISTICS</div> </div>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  html('<div class="signvendor">Processed (24h)</div><br><strong>MERCHANDISE</strong><br>');
                  print(setup.formatNumber(t.active.swag));
                  html('<br><br><strong>SCRAP METAL</strong><br>');
                  print(setup.formatNumber(t.active.scrap));
                  html('<br><br><strong>CLOTH</strong><br>');
                  print(setup.formatNumber(t.active.cloth));
                  html('<br><br><strong>FASTENERS</strong><br>');
                  print(setup.formatNumber(t.active.connect));
                  html('<br><br><strong>STEEL</strong><br>');
                  print(setup.formatNumber(t.active.steel));
                  html('<br><br><strong>GOLD</strong><br>');
                  if (t.active.gold <= 0) {
                    t.active.gold = 0;
                  }
                  print(setup.formatNumber(t.active.gold));
                  html('<br><br><strong>C-BOARDS</strong><br>');
                  print(setup.formatNumber(t.active.cboards));
                  html('<br><br><strong>DURASTEEL</strong><br>');
                  print(setup.formatNumber(t.active.dura));
                });
                el('div', { class: 'vendorleft' }, () => {
                  html('<div class="signvendor">Processed (all)</div><br><strong>MERCHANDISE</strong><br>');
                  print(setup.formatNumber(t.active.swag2));
                  html('<br><br><strong>SCRAP METAL</strong><br>');
                  print(setup.formatNumber(t.active.scrap2));
                  html('<br><br><strong>CLOTH</strong><br>');
                  print(setup.formatNumber(t.active.cloth2));
                  html('<br><br><strong>FASTENERS</strong><br>');
                  print(setup.formatNumber(t.active.connect2));
                  html('<br><br><strong>STEEL</strong><br>');
                  print(setup.formatNumber(t.active.steel2));
                  html('<br><br><strong>GOLD</strong><br>');
                  print(setup.formatNumber(t.active.gold2));
                  html('<br><br><strong>C-BOARDS</strong><br>');
                  print(setup.formatNumber(t.active.cboards2));
                  html('<br><br><strong>DURASTEEL</strong><br>');
                  print(setup.formatNumber(t.active.dura2));
                });
              });
              t.showother = true;
            }
            text(' ');
            if (s.showeth === 2 && t.active.type === 3 && s.withdraw === undefined) {
              text(' ');
              s.crafta = 1;
              text(' ');
              t.expandres = true;
              t.nostam = true;
              text(' ');
              include('Res');
              text(' ');
              delete s.crafta;
              text(' ');
              t.showother = true;
              text(' ');
            }
            if (t.active.type !== 3) {
              delete t.showother;
            }
            html('<br><div class="tex6px"><br></div>');
            if (s.withdraw === undefined && t.showother !== true) {
              el('div', { class: 'typepic' }, () => {
                if (t.active.type === 1) {
                  text(' ');
                  image(s.imgpath + 'Home/type1.jpg');
                  text(' ');
                }
                text(' ');
                if (t.active.type === 0) {
                  text(' ');
                  image(s.imgpath + 'Home/type0.jpg');
                  text(' ');
                }
                text(' ');
                if (t.active.type === -1) {
                  text(' ');
                  if (s.slot7 === true) {
                    text(' ');
                    image(s.imgpath + 'Home/bakers.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (s.slot8 === true) {
                    text(' ');
                    image(s.imgpath + 'Home/speakers.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 2) {
                  text(' ');
                  image(s.imgpath + 'Home/type_scrap.jpg');
                  text(' ');
                }
                text(' ');
                if (t.active.type === 3 && s.withdraw === undefined) {
                  text(' ');
                  if (t.active.level === 0) {
                    text(' ');
                    image(s.imgpath + 'Home/type3a.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level === 1) {
                    text(' ');
                    image(s.imgpath + 'Home/type3b.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level === 2) {
                    text(' ');
                    image(s.imgpath + 'Home/type3c.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 4) {
                  text(' ');
                  if (t.active.level === 0) {
                    text(' ');
                    image(s.imgpath + 'Home/type4a.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level >= 1) {
                    text(' ');
                    image(s.imgpath + 'Home/type4.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 5) {
                  text(' ');
                  if (t.active.level <= 1) {
                    text(' ');
                    image(s.imgpath + 'Home/type5.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level >= 2) {
                    text(' ');
                    for (t.lov of values(s.npc)) {
                      text(' ');
                      if (t.lov.girlid === 1 && t.lov.state >= 1) {
                        t.lovishere = true;
                      }
                      text(' ');
                      if (t.lov.girlid === 16 && t.lov.state >= 1) {
                        t.lovishere = true;
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.lovishere === true) {
                      text(' ');
                      image(s.imgpath + 'Home/type5c.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'Home/type5b.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 6) {
                  text(' ');
                  if (t.active.level === 0) {
                    text(' ');
                    if (t.lect === true) {
                      text(' ');
                      image(s.imgpath + 'Home/type6_lec.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'Home/type6.jpg');
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.partyon === true && s.nsfw === undefined) {
                      text(' ');
                      if (t.av === 1) {
                        text(' ');
                        image(s.imgpath + 'Home/type6p_1.jpg');
                        text(' ');
                      } else if (t.av === 13) {
                        text(' ');
                        image(s.imgpath + 'Home/type6p_13.jpg');
                        text(' ');
                      } else if (t.av === 16) {
                        text(' ');
                        image(s.imgpath + 'Home/type6p_16.jpg');
                        text(' ');
                      } else if (t.av === 18 && s.npc.av18.age >= 18) {
                        text(' ');
                        image(s.imgpath + 'Home/type6p_18.jpg');
                        text(' ');
                      } else if (t.av === 999) {
                        text(' ');
                        image(s.imgpath + 'Home/type6p_adrimich.jpg');
                        text(' ');
                      } else {
                        text(' ');
                        image(s.imgpath + 'Home/type6p_gen.jpg');
                        text(' ');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (t.lect === true) {
                        text(' ');
                        image(s.imgpath + 'Home/type6_lec.jpg');
                        text(' ');
                      } else {
                        text(' ');
                        image(s.imgpath + 'Home/type6b.jpg');
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 8) {
                  text(' ');
                  image(s.imgpath + 'Home/type8.jpg');
                  text(' ');
                }
                text(' ');
                if (t.active.type === 9) {
                  text(' ');
                  image(s.imgpath + 'Home/type9.jpg');
                  text(' ');
                }
                text(' ');
                if (t.active.type === 10) {
                  text(' ');
                  image(s.imgpath + 'Home/type10.jpg');
                  text(' ');
                }
                text(' ');
                if (t.active.type === 11) {
                  text(' ');
                  image(s.imgpath + 'Home/type11.jpg');
                  text(' ');
                }
                text(' ');
                if (t.active.type === 12) {
                  text(' ');
                  image(s.imgpath + 'Home/type12.jpg');
                  text(' ');
                }
                text(' ');
                if (t.active.type === 13) {
                  text(' ');
                  if (s.mcrel.faith <= 1 || s.mcrel.faith === 4) {
                    text(' ');
                    image(s.imgpath + 'Home/type13_1.jpg');
                    text('  ');
                  } else if (s.mcrel.faith === 2) {
                    text(' ');
                    image(s.imgpath + 'Home/type13_2.jpg');
                    text('  ');
                  } else if (s.mcrel.faith === 5) {
                    text(' ');
                    image(s.imgpath + 'Home/type13_5.jpg');
                    text('  ');
                  } else if (s.mcrel.faith === 6) {
                    text(' ');
                    image(s.imgpath + 'Home/type13_6.jpg');
                    text('  ');
                  } else if (s.mcrel.faith === 8) {
                    text(' ');
                    image(s.imgpath + 'Home/type13_8.jpg');
                    text('  ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Home/type13_1.jpg');
                    text('  ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 14) {
                  text(' ');
                  if (t.active.other3 === 'Doyle') {
                    text(' ');
                    image(s.imgpath + 'Home/type14.jpg');
                    text(' ');
                  } else if (t.active.other3 === 'Ansel') {
                    text(' ');
                    image(s.imgpath + 'Home/type14_ansel.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Home/type14.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 15) {
                  text(' ');
                  if (s.wopos === 145) {
                    text(' ');
                    image(s.imgpath + 'Home/type15_zapin.jpg');
                    text(' ');
                  }
                  text('  ');
                  if (s.wopos === 110) {
                    text(' ');
                    image(s.imgpath + 'Home/type15_dark.jpg');
                    text(' ');
                  }
                  text('  ');
                }
                text(' ');
                if (t.active.type === 16) {
                  text(' ');
                  if (s.activehslot === 11) {
                    text(' ');
                    if (t.active.level2 === 0) {
                      text(' ');
                      image(s.imgpath + 'Home/type16_kah.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'Home/type16b_kah.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.activehslot === 12) {
                    text(' ');
                    if (t.active.level2 === 0) {
                      text(' ');
                      image(s.imgpath + 'Home/type16_silf.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'Home/type16b_silf.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text('  ');
                if (t.active.type === 17) {
                  text(' ');
                  if (s.activehslot === 20) {
                    text(' ');
                    if (t.active.setting1 !== 1) {
                      text(' ');
                      if (t.active.level2 === 0) {
                        text(' ');
                        image(s.imgpath + 'Home/type17_dark.jpg');
                        text(' ');
                      } else {
                        text(' ');
                        image(s.imgpath + 'Home/type17b_dark.jpg');
                        text(' ');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'Home/type17c_dark.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
              });
            }
          });
        });
      }
      el('div', { class: 'storybottomlow ulsmall padd80left padd80right' }, () => {
        el('div', { class: 'row' }, () => {
          if (s.action <= 0) {
            el('div', { class: 'resholderbig' }, () => {
              if (setup.raanaGarrisonRenovatedV1643() === true) {
                html('<br>');
                link('Garrison', 'RaanaGarrison', () => {
                  s.raanaGarrisonReturn = 'House';
                });
                text(' ');
              }
            });
            el('div', { class: 'resholderbig' }, () => {
              html('<br>');
              link('NPC Menu', 'SMenu2');
            });
            el('div', { class: 'resholderbig' }, () => {
              html('<br>');
              action(
                'Return',
                () => {
                  s.action2 = false;
                },
                s.return,
              );
            });
            el('div', { class: 'resholderbig' }, () => {
              html('<br>');
              link('leave house', 'Red', () => {
                s.noclick = true;
                s.dooropen1 = true;
                s.comesfromhouse = true;
                s.comesfromhouse2 = true;
              });
            });
            html('<div class="resholderbig"> </div>');
          }
        });
      });
      delete s.withdraw;
      include('NewSounds');
    });
  });
}
