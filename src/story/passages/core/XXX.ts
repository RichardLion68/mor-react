// Migrated from Twine passage "XXX".
import { include, s, t, text } from '../../api';

export const meta = { name: 'XXX', tags: [] };

export default function p_XXX() {
  if (t.call === 1) {
    include('Lovisa');
  }
  text(' ');
  if (t.call === 2) {
    include('Rebecca');
  }
  text(' ');
  if (t.call === 3) {
    include('Amelia');
  }
  text(' ');
  if (t.call === 4) {
    include('Juno');
  }
  text(' ');
  if (t.call === 5) {
    include('Piper');
  }
  text(' ');
  if (t.call === 6) {
    include('Michelle');
  }
  text(' ');
  if (t.call === 7) {
    include('Nicole');
  }
  text(' ');
  if (t.call === 8) {
    include('Rachel');
  }
  text(' ');
  if (t.call === 9) {
    include('Sofia');
  }
  text(' ');
  if (t.call === 10) {
    include('Averil');
  }
  text(' ');
  if (t.call === 11) {
    include('Aria');
    s.quest_aria = 2;
    t.jor = true;
  }
  text(' ');
  if (t.call === 12) {
    include('Mai-Lynn');
  }
  text(' ');
  if (t.call === 13) {
    include('Caitlin');
  }
  text(' ');
  if (t.call === 14) {
    include('Emily');
    s.quest_bro = 6;
    t.jor = true;
  }
  text(' ');
  if (t.call === 15) {
    include('Eliana');
  }
  text(' ');
  if (t.call === 16) {
    include('Dakota');
  }
  text(' ');
  if (t.call === 17) {
    include('Aisha');
  }
  text(' ');
  if (t.call === 18) {
    include('Tori');
  }
  text(' ');
  if (t.call === 71) {
    include('Apart7Return');
  }
  text(' ');
  if (t.call === 72) {
    include('Apart8Return');
  }
  text(' ');
  if (t.call === 73) {
    include('Apart9Return');
  }
  text(' ');
  if (t.call === 74) {
    include('Apart10Return');
  }
  text(' ');
  if (t.call === 75) {
    include('Apart11Return');
  }
  text(' ');
  if (t.call === 76) {
    include('Apart12Return');
  }
  text(' ');
  if (t.call === 77) {
    include('Apart13Return');
  }
  text(' ');
  if (t.call === 78) {
    include('Apart14Return');
  }
  text(' ');
  if (t.call === 79) {
    include('Apart15Return');
  }
  text(' ');
  if (t.call === 99) {
    include('Wife');
  }
  text(' ');
  if (t.call === 98) {
    include('ArenaReturn');
  }
  text(' ');
  if (t.call >= 100) {
    include('GenSlave');
  }
  text(' ');
  t.girlname = s.girlname;
  text(' ');
  t.last = s.last;
}
