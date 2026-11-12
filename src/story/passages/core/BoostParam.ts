// Migrated from Twine passage "BoostParam".
import { s, t, text } from '../../api';

export const meta = { name: 'BoostParam', tags: [] };

export default function p_BoostParam() {
  if (s.boosting === true) {
    text(' ');
    s.masterstrength += 20;
    text(' ');
    s.masterdex += 20;
    text(' ');
    s.masterstamina += 20;
    text(' ');
    s.mastercharm += 20;
    text(' ');
    s.manipulate += 20;
    text(' ');
    s.masterstealth += 20;
    text(' ');
    s.melee += 20;
    text(' ');
    s.stimmed = true;
    text(' ');
    if (s.masterstrength >= 130 && s.mctraitmountain === undefined) {
      s.masterstrength = 130;
    }
    text(' ');
    if (s.masterstrength >= 200 && s.mctraitmountain >= 100) {
      s.masterstrength = 200;
    }
    text(' ');
    if (s.masterdex >= 130) {
      s.masterdex = 130;
    }
    text(' ');
    if (s.masterstamina >= 130) {
      s.masterstamina = 130;
    }
    text(' ');
    if (s.mastercharm >= 130) {
      s.mastercharm = 130;
    }
    text(' ');
    if (s.manipulate >= 130) {
      s.manipulate = 130;
    }
    text(' ');
    if (s.masterstealth >= 130) {
      s.masterstealth = 130;
    }
    text(' ');
    if (s.melee >= 150) {
      s.melee = 150;
    }
    text(' ');
    t.showboosterpic = true;
    text(' ');
    s.booster = 4;
    text(' ');
    s.boosterdays = 50;
    text(' ');
    delete s.boosting;
    text(' ');
    t.nosupply = true;
    text(' ');
    s.ownbooster -= 1;
    text(' ');
  }
  text(' ');
  if (s.lossroll <= 2 && t.nosupply !== true) {
    s.boosters += 1;
  }
  text(' ');
  if (s.booster >= 4 && t.nosupply !== true) {
    text(' ');
    if (s.boosterdays >= 1) {
      text(' ');
      if (s.masterstrength >= 27) {
        s.masterstrength -= 2;
      }
      text(' ');
      if (s.masterdex >= 27) {
        s.masterdex -= 2;
      }
      text(' ');
      if (s.masterstamina >= 27) {
        s.masterstamina -= 2;
      }
      text(' ');
      if (s.mastercharm >= 27) {
        s.mastercharm -= 2;
      }
      text(' ');
      if (s.manipulate >= 27) {
        s.manipulate -= 2;
      }
      text(' ');
      if (s.masterstealth >= 27) {
        s.masterstealth -= 2;
      }
      text(' ');
      if (s.melee >= 27) {
        s.melee -= 2;
      }
      text(' ');
    }
    text(' ');
    s.boosterdays -= 1;
    text(' ');
  }
}
