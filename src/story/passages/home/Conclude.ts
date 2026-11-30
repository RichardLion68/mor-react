// Migrated from Twine passage "Conclude" (tags: nobr).
import { action, either, goto, include, random, s, t, text } from '../../api';

export const meta = { name: 'Conclude', tags: ['nobr'] };

export default function p_Conclude() {
  action('Conclude day', () => {
    text(' ');
    goto('Autosave2');
    text(' ');
    s.goweather = 1;
    text(' ');
    s.eventroll0 = random(1, 100);
    text(' ');
    s.eventroll1 = random(1, 100);
    text(' ');
    s.eventroll2 = random(1, 100);
    text(' ');
    s.eventroll3 = random(1, 100);
    text(' ');
    if (t.mssleepy === true && s.mspricesl >= 1) {
      text(' ');
      s.cash -= s.mspricesl;
      text(' ');
      t.testyy = s.mspricesl;
      text(' ');
      delete s.mspricesl;
      text(' ');
      s.comesfromms = true;
      text(' ');
    }
    text(' ');
    s.eventroll66 = random(1, 11);
    text('  ');
    t.vempo = random(1, 3);
    text(' ');
    if (t.vempo <= 2) {
      s.rannpc = random(0, 40);
    }
    text(' ');
    if (t.vempo >= 3) {
      s.rannpc = random(100, 212);
    }
    text(' ');
    if (s.state === 0) {
      s.rannpc = 0;
      s.eventroll66 = 11;
    }
    text(' ');
    s.pollroll = random(1, 120);
    text(' ');
    s.randesc = random(1, 4);
    text(' ');
    s.descroll = random(1, 4);
    text(' ');
    s.descroll3 = 0;
    text(' ');
    s.dayend = true;
    text(' ');
    s.action8b = false;
    text(' ');
    s.tired = false;
    text(' ');
    s.action = 1;
    text(' ');
    s.endtunnel = true;
    text(' ');
    delete s.action2;
    text(' ');
    delete s.onlyonce;
    text(' ');
    delete s.escapeevent;
    text(' ');
    delete s.deathevent;
    text(' ');
    delete s.foodlow;
    text(' ');
    s.totswagin = 0;
    text(' ');
    s.tendswag = 0;
    text(' ');
    s.energyswag = 0;
    text(' ');
    s.duraswag = 0;
    text(' ');
    s.art1swag = 0;
    text(' ');
    s.art2swag = 0;
    text(' ');
    s.art3swag = 0;
    text(' ');
    if (s.nathen !== true) {
      text(' ');
      delete s.npc2;
      text(' ');
      s.npc2 = s.npc;
      text(' ');
    }
    text(' ');
    delete s.nicsu;
    text(' ');
    delete s.nicsu2;
    text(' ');
    delete s.comesfromdream;
    text(' ');
    delete s.cname;
    text(' ');
    delete s.cname2;
    text(' ');
    delete s.raiderwon;
    text(' ');
    delete s.christianp;
    text(' ');
    delete s.raiderattack;
    text(' ');
    delete s.raidloot;
    text(' ');
    delete s.raidchance;
    text(' ');
    delete s.checkraid;
    text(' ');
    delete s.raidedgold;
    text(' ');
    delete s.raidedsilver;
    text(' ');
    delete s.raidedfood;
    text(' ');
    delete s.raidedswag;
    text(' ');
    delete s.bedslavesex;
    text(' ');
    delete s.raidrepair;
    text(' ');
    delete s.pollapp;
    text(' ');
    delete s.spinningran;
    text('  ');
    delete s.stokkeen4holder;
    text(' ');
    if (s.dissa === 1 && s.wopos === 1) {
      text(' ');
      include('DelAll');
      text(' ');
    }
    text(' ');
    if (s.respro === 3) {
      text(' ');
      delete s.respro;
      text(' ');
      delete s.respro2;
      text(' ');
    }
    text(' ');
    if (t.campchecker === true) {
      s.comesfromcamp = true;
      s.eventroll0 = either(99, 99, 99, 99, 99, 99, 99, 99, 17, 14, 11, 99, 99);
      s.eventroll1 = 99;
      s.eventroll2 = 99;
      s.eventroll3 = 99;
      s.eventroll66 = 99;
    }
    text(' ');
    if (s.tavernroom >= 1 || s.msroom >= 1) {
      s.eventroll0 = either(99, 99, 99, 99, 99, 99, 99, 99, 99, 99);
      s.eventroll1 = 99;
      s.eventroll2 = 99;
      s.eventroll3 = 99;
      s.eventroll66 = 99;
    }
    text(' ');
    if (s.tavernroom === 4) {
      text(' ');
      s.sultansleep = true;
      text(' ');
      s.action = 1;
      text(' ');
    }
    text(' ');
  });
}
