// Migrated from Twine passage "MainBondEngine".
import { include, random, s, setup, t, text } from '../../api';

export const meta = { name: 'MainBondEngine', tags: [] };

export default function p_MainBondEngine() {
  s.skillroll = random(1, 100);
  text('  ');
  include('DiceRolls');
  text(' ');
  if (t.bondtype === 1) {
    text(' ');
    s.chance = s.bondskill;
    text(' ');
  }
  text(' ');
  if (t.bondtype === 2) {
    text(' ');
    s.chance = s.whipskill;
    text(' ');
  }
  text(' ');
  s.chance -= s.skillroll;
  text(' ');
  s.chance += setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist);
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 3) {
    s.chance -= 20;
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 35) {
    s.chance -= 10;
  }
  text(' ');
  if (s.willpower >= 80) {
    s.chance -= 10;
  }
  text(' ');
  if (s.willpower >= 60) {
    s.chance -= 10;
  }
  text(' ');
  if (s.willpower >= 40) {
    s.chance -= 10;
  }
  text(' ');
  if (s.arousal <= -2) {
    s.chance -= 10;
  }
  text(' ');
  if (s.arousal <= 0) {
    s.chance -= 10;
  }
  text(' ');
  if (s.arousal >= 1) {
    s.chance += 10;
  }
  text(' ');
  if (s.arousal >= 3) {
    s.chance += 10;
  }
  text(' ');
  if (s.arousal >= 6) {
    s.chance += 10;
  }
  text(' ');
  if (s.arousal >= 9) {
    s.chance += 10;
  }
  text(' ');
  if (s.happiness >= 60) {
    s.chance += 10;
  }
  text(' ');
  if (s.happiness >= 80) {
    s.chance += 10;
  }
  text(' ');
  if (s.masterlove >= 60) {
    s.chance += 10;
  }
  text(' ');
  if (s.stress <= 0) {
    s.chance += 10;
  }
  text(' ');
  if (s.traitdaddy >= 40 && s.masterage >= 40) {
    s.chance += 15;
  }
  text(' ');
  if (s.traitvanilla >= 1) {
    s.chance -= 10;
  }
  text(' ');
  if (s.traitvanilla >= 51) {
    s.chance -= 15;
  }
  text(' ');
  if (t.npc.traitpure >= 75) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove <= 49 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 9) {
    s.chance -= 12;
  }
  text(' ');
  s.chance += s.respect;
  text('  ');
  if (t.npc !== undefined && t.npc.raanaEvilBitch === true) {
    text(' ');
    if (s.masterwill < t.npc.willpower) {
      text(' ');
      s.chance -= 100;
      text(' ');
    } else if (s.masterwill < t.npc.willpower + 40) {
      text(' ');
      s.chance -= 30;
      text(' ');
    }
    text(' ');
  }
}
