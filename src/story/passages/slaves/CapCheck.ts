// Migrated from Twine passage "CapCheck" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'CapCheck', tags: ['nobr'] };

export default function p_CapCheck() {
  if (
    s.combat === 15 ||
    s.combat === 126 ||
    s.combat === 194 ||
    s.combat === 195 ||
    s.combat === 196 ||
    s.combat === 116 ||
    s.combat === 117 ||
    s.combat === 118 ||
    s.combat === 179
  ) {
    text(' ');
    t.noc = true;
    text(' ');
  }
  if (s.combat === 191 && s.newen === 2) {
    t.noc = true;
  }
  if (s.combat === 191 && s.newen === 3) {
    t.noc = true;
  }
  if (s.combat === 191 && (s.newen === 4 || s.newen === 5)) {
    t.noc = true;
  }
  if (s.combat === 191 && s.newen >= 14 && s.newen <= 20) {
    t.noc = true;
  }
  if (s.combat === 41 && s.quest_head >= 6) {
    t.noc = true;
  }
  if (s.combat === 199 && s.neen <= 12) {
    t.noc = true;
  }
  if (
    s.combat === 199 &&
    (s.neen === 15 ||
      s.neen === 16 ||
      s.neen === 17 ||
      s.neen === 21 ||
      s.neen === 22 ||
      s.neen === 23 ||
      s.neen === 24 ||
      s.neen === 25 ||
      s.neen === 26 ||
      s.neen === 27 ||
      s.neen === 28 ||
      s.neen === 29 ||
      s.neen === 54 ||
      s.neen === 55 ||
      s.neen === 56 ||
      s.neen === 57 ||
      s.neen === 58)
  ) {
    t.noc = true;
  }
  if (s.combat === 199 && s.neen >= 31 && s.neen <= 50) {
    t.noc = true;
  }
  if (s.combat === 199 && s.neen === 16) {
    delete t.noc;
  }
  if (
    s.combat >= 200 ||
    s.combat === 121 ||
    s.combat === 124 ||
    s.combat === 126 ||
    s.combat === 2 ||
    s.combat === 60 ||
    s.combat === 61 ||
    s.combat === 78 ||
    s.combat === 112 ||
    s.combat === 119 ||
    s.combat === 115 ||
    s.combat === 120 ||
    s.combat === 145 ||
    s.combat === 55 ||
    s.combat === 57 ||
    s.combat === 148 ||
    s.combat === 149 ||
    s.combat === 150 ||
    s.combat === 151 ||
    s.combat === 152 ||
    s.combat === 153 ||
    s.combat === 155 ||
    s.combat === 157 ||
    s.combat === 156 ||
    s.combat === 159 ||
    s.combat === 158 ||
    s.combat === 171 ||
    s.combat === 176 ||
    s.combat === 177 ||
    s.combat === 178 ||
    s.combat === 179 ||
    s.combat === 181 ||
    s.combat === 182 ||
    s.combat === 183 ||
    s.combat === 184 ||
    s.combat === 187 ||
    s.combat === 190 ||
    t.noc === true
  ) {
    t.nocaptives = true;
  }
  if (s.combat === 199 && (s.neen === 51 || s.neen === 52)) {
    text(' ');
    t.gatefight = true;
    text(' ');
  }
  if (s.combat === 58 || s.combat === 105 || s.combat === 113 || s.neen === 16 || s.state === 0) {
    text(' ');
    t.prowlerhere = true;
    text(' ');
  }
  if (s.combat === 138 && s.churchen >= 1) {
    t.zealothere = true;
  }
  if (
    s.combat === 199 &&
    (s.neen === 25 ||
      s.neen === 22 ||
      s.neen === 36 ||
      s.neen === 37 ||
      s.neen === 38 ||
      s.neen === 39 ||
      s.neen === 40)
  ) {
    text(' ');
    t.gencombm = true;
    text(' ');
  }
  if (
    t.gencombm === true ||
    s.combat === 115 ||
    s.combat === 120 ||
    s.combat === 121 ||
    s.combat === 124 ||
    s.combat === 150 ||
    s.combat === 151 ||
    s.combat === 181 ||
    (s.combat === 191 && s.newen === 19)
  ) {
    text(' ');
    t.monsterhere = true;
    text(' ');
    s.monsterhere = true;
    text('  ');
  }
}
