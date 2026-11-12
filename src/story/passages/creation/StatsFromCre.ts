// Migrated from Twine passage "StatsFromCre".
import { s, text } from '../../api';

export const meta = { name: 'StatsFromCre', tags: [] };

export default function p_StatsFromCre() {
  if (s.action1 === true) {
    text(' ');
    s.masterstrength += 15;
    text(' ');
    s.melee += 5;
    text(' ');
  }
  text(' ');
  if (s.action2 === true) {
    text(' ');
    s.mastercharm += 20;
    text(' ');
    s.manipulate += 5;
    text(' ');
  }
  text(' ');
  if (s.action3 === true) {
    text(' ');
    s.blacksmith += 15;
    text(' ');
    s.artisan += 15;
    text(' ');
  }
  text(' ');
  if (s.action4 === true) {
    text(' ');
    s.cash += 2000;
    text(' ');
    s.retainer = 1;
    text(' ');
  }
  text(' ');
  if (s.action5 === true) {
    text(' ');
    s.masterdex += 10;
    text(' ');
    s.melee += 18;
    text(' ');
  }
  text(' ');
  if (s.action6 === true) {
    text(' ');
    s.masterint += 12;
    text(' ');
    s.masterwill += 7;
    text(' ');
  }
  text(' ');
  if (s.action7 === true) {
    text(' ');
    s.ownrifle = 1;
    text(' ');
    s.ranged += 15;
    text(' ');
    s.a306 = 15;
    text(' ');
  }
  text(' ');
  if (s.action8 === true) {
    text(' ');
    s.gambling += 20;
    text(' ');
    s.masterint += 5;
    text(' ');
  }
  text(' ');
  if (s.action9 === true) {
    text(' ');
    s.tech += 20;
    text(' ');
    s.aca += 20;
    text(' ');
  }
  text(' ');
  if (s.action10 === true) {
    text(' ');
    s.survival += 15;
    text(' ');
    s.masterdex += 3;
    text(' ');
  }
  text(' ');
  if (s.action11 === true) {
    text(' ');
    s.pistoleer = 1;
    text(' ');
  }
  text(' ');
  if (s.action12 === true) {
    text(' ');
    s.plimp[0] = 1;
    text(' ');
  }
  text(' ');
  if (s.event === 11) {
    text(' ');
    s.masterstealth += 7;
    s.melee += 7;
    s.survival += 8;
    s.masterstealth += 12;
    s.manipulate += 7;
    s.melee += 7;
    text(' ');
    s.disp_under = 10;
    text(' ');
    s.background = 11;
    text(' ');
  }
  text(' ');
  if (s.event === 12) {
    text(' ');
    s.masterstealth += 7;
    s.melee += 7;
    s.survival += 8;
    text(' ');
    s.masterwill += 5;
    s.manipulate += 5;
    s.tech += 3;
    s.masterstealth += 3;
    s.masterint += 5;
    text(' ');
    s.background = 12;
    text(' ');
  }
  text(' ');
  if (s.event === 21) {
    text(' ');
    s.melee += 7;
    s.ranged += 10;
    s.masterstrength += 5;
    text(' ');
    s.ranged += 7;
    s.melee += 7;
    s.survival += 5;
    s.manipulate += 5;
    text(' ');
    s.skyguard_disp = 10;
    text(' ');
    s.background = 21;
    text(' ');
  }
  text(' ');
  if (s.event === 22) {
    text(' ');
    s.melee += 7;
    s.ranged += 10;
    s.masterstrength += 5;
    text(' ');
    s.aca += 7;
    s.tech += 5;
    s.melee += 3;
    s.masterint += 5;
    s.ranged += 3;
    text(' ');
    s.background = 22;
    text(' ');
  }
  text(' ');
  if (s.event === 31) {
    text(' ');
    s.aca += 10;
    text(' ');
    s.tech += 7;
    text(' ');
    s.credit += 50;
    text(' ');
    s.masterint += 5;
    text(' ');
    s.aca += 15;
    s.credit += 250;
    s.tech += 10;
    s.masterint += 7;
    text(' ');
    s.background = 31;
    text(' ');
  }
  text(' ');
  if (s.event === 32) {
    text(' ');
    s.aca += 10;
    text(' ');
    s.tech += 7;
    text(' ');
    s.credit += 50;
    text(' ');
    s.masterint += 5;
    text(' ');
    s.aca += 3;
    s.tech += 3;
    s.ranged += 7;
    s.melee += 7;
    text(' ');
    s.background = 32;
    text(' ');
  }
  text(' ');
  if (s.event === 41) {
    text(' ');
    s.survival += 10;
    s.masterdex += 7;
    s.masterstrength += 5;
    text(' ');
    s.survival += 15;
    s.ranged += 7;
    s.melee += 3;
    s.masterstealth += 5;
    text(' ');
    s.background = 41;
    text(' ');
  }
  text(' ');
  if (s.event === 42) {
    text(' ');
    s.survival += 10;
    s.masterdex += 7;
    s.masterstrength += 5;
    text(' ');
    s.manipulate += 3;
    s.survival += 5;
    s.melee += 3;
    s.ranged += 3;
    s.tech += 5;
    text(' ');
    s.background = 42;
    text(' ');
  }
  text(' ');
  if (s.event === 51) {
    text(' ');
    s.medicine += 10;
    s.tech += 5;
    s.credit += 500;
    text(' ');
    s.masterint += 5;
    text(' ');
    s.medicine += 15;
    s.tech += 5;
    s.aca += 5;
    s.credit += 200;
    text(' ');
    s.background = 51;
    text(' ');
  }
  text(' ');
  if (s.event === 52) {
    text(' ');
    s.medicine += 10;
    s.tech += 5;
    s.credit += 500;
    text(' ');
    s.survival += 5;
    s.ranged += 10;
    s.melee += 5;
    s.manipulate += 5;
    text(' ');
    s.background = 52;
    text(' ');
  }
  text(' ');
  if (s.cre === 1) {
    text(' ');
    s.masterstrength += 3;
    text(' ');
    s.masterstamina += 5;
    text(' ');
    s.credit -= 50;
    text(' ');
    s.disp_under = 10;
    text('  ');
  }
  text(' ');
  if (s.cre === 2) {
    text(' ');
    s.ranged += 5;
    text(' ');
    s.masterdex -= 5;
    text(' ');
    s.survival += 15;
    text(' ');
    s.walthire = 0;
    text(' ');
  }
  text(' ');
  if (s.background === 22) {
    s.walthire = 0;
  }
  text(' ');
  if (s.cre === 3) {
    text(' ');
    s.credit -= 50;
    text(' ');
    s.tech += 5;
    text(' ');
  }
  text(' ');
  if (s.cre === 4) {
    text(' ');
    s.survival += 10;
    text(' ');
    s.masterdex -= 5;
    text(' ');
    s.quest_mstones = 1;
    text('  ');
  }
  text(' ');
  if (s.cre === 5) {
    text(' ');
    s.manipulate += 10;
    text(' ');
    s.credit -= 50;
    text('  ');
    s.masterwill -= 3;
    text(' ');
  }
  text(' ');
  if (s.cre === 6) {
    text(' ');
    s.melee += 10;
    text(' ');
    s.masterstrength += 3;
    text('  ');
    s.gambling += 15;
    text(' ');
  }
  text(' ');
  if (s.enstart === 1) {
    text(' ');
    s.masterint += 12;
    text(' ');
    s.charm += 15;
    text(' ');
    s.fuckskill += 15;
    text(' ');
    s.bondskill += 15;
    text(' ');
    s.whipskill += 15;
    text(' ');
    s.medicine += 15;
    text(' ');
    s.ranged += 15;
    text(' ');
    s.tech += 15;
    text(' ');
    s.aca += 15;
    text(' ');
    s.survival += 15;
    text(' ');
    s.manipulate += 15;
    text(' ');
    s.melee += 15;
    text(' ');
    s.gambling += 15;
    text(' ');
  }
  text(' ');
  s.action1 = false;
  text(' ');
  s.action2 = false;
  text(' ');
  s.action3 = false;
  text(' ');
  s.action4 = false;
  text(' ');
  s.action5 = false;
  text(' ');
  s.action6 = false;
  text(' ');
  s.action7 = false;
  text(' ');
  s.action8 = false;
  text(' ');
  s.action9 = false;
  text(' ');
  s.action10 = false;
  text(' ');
  s.action11 = false;
  text(' ');
  s.action12 = false;
  text(' ');
  s.action13 = false;
  text(' ');
  s.action14 = false;
  text(' ');
  s.action15 = false;
  text(' ');
  delete s.event;
}
