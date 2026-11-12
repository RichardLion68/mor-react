// Migrated from Twine passage "MineYield" (tags: nobr).
import { random, s, t, text } from '../../api';

export const meta = { name: 'MineYield', tags: ['nobr'] };

export default function p_MineYield() {
  if (t.fyield === 10) {
    t.mine = s.mch.yardslot10;
  }
  if (t.fyield === 11) {
    t.mine = s.mch.yardslot11;
  }
  if (t.fyield === 20) {
    t.mine = s.mch.yardslot20;
  }
  t.minemain = 4;
  t.mineyield = 0;
  if (t.mine.level >= 1) {
    t.minemain += 3;
  }
  if (t.mine.level >= 2) {
    t.minemain += 1;
    t.mineyield += 1;
  }
  if (t.mine.level >= 3) {
    t.minemain += 2;
    t.mineyield += 1;
  }
  if (t.mine.other1 >= 0) {
    t.mineyield += 1;
  }
  if (t.mine.other2 >= 0) {
    t.mineyield += 1;
  }
  if (t.mine.other3 >= 0) {
    t.mineyield += 1;
  }
  if (t.mine.other1 >= 1) {
    t.mineyield += t.mine.other1;
  }
  if (t.mine.other2 >= 1) {
    t.mineyield += t.mine.other2;
  }
  if (t.mine.other3 >= 1) {
    t.mineyield += t.mine.other3;
  }
  t.workers = t.mine.other5;
  t.mineguards = t.mine.other8;
  t.fored = t.mine.other7;
  t.fored /= 2;
  t.fored = Math.round(t.fored);
  if (t.fored >= 15) {
    t.minemain -= 1;
  }
  if (t.fored >= 25) {
    t.minemain -= 1;
  }
  if (t.fored >= 50) {
    t.minemain -= 3;
  }
  if (t.fored >= 1) {
    t.mineyield += t.fored;
  }
  t.minemain *= t.workers;
  t.mineyield *= t.workers;
  t.mineguards *= 15;
  if (t.mineguards >= 1) {
    text(' ');
    t.minemain += t.mineguards;
    text(' ');
  }
  t.mineyield *= 0.14;
  t.prod = t.mineyield;
  t.prod2 = t.mineyield;
  if (t.prod2 >= 1) {
    t.prod2 *= 10;
  }
  t.minemain += 80;
  if (t.mine.level2 >= 1) {
    t.minemain += 120;
    t.mineyield *= 0.85;
  }
  t.prod = Math.round(t.prod);
  t.prod2 = Math.round(t.prod2);
  t.minemain = Math.round(t.minemain);
  t.mineyield = Math.round(t.mineyield);
  t.emroll = random(1, 70);
  t.diroll = random(1, 180);
  t.embroll = random(1, 400);
  t.emyield = 0;
  t.diyield = 0;
  t.embyield = 0;
  if (t.emroll === 1) {
    t.emyield += random(1, 3);
  }
  if (t.diroll === 1) {
    t.diyield += random(1, 3);
  }
  if (t.embroll === 1) {
    t.embyield += random(1, 3);
  }
  t.escchance = 8;
  t.escaroll = random(-4, 90);
  if (t.mine.level <= 0) {
    t.escaroll -= 2;
    t.escchance += 2;
  }
  if (t.mine.level >= 2) {
    t.escaroll += 2;
    t.escchance -= 2;
  }
  if (t.mine.other8 >= 5) {
    t.escaroll += 2;
    t.escchance -= 2;
  }
  if (t.mine.other8 >= 25) {
    t.escaroll += 2;
    t.escchance -= 2;
  }
  if (t.mine.setting1 === 1) {
    text(' ');
    t.mineyield = 0;
    text(' ');
    t.minemain = 0;
    text(' ');
    t.emyield = 0;
    text(' ');
    t.diyield = 0;
    text(' ');
    t.embyield = 0;
    text(' ');
  }
}
