// Migrated from Twine passage "NewRanSetters" (tags: nobr).
import { either, html, random, s, t, text } from '../../api';

export const meta = { name: 'NewRanSetters', tags: ['nobr'] };

export default function p_NewRanSetters() {
  if (s.state === 0) {
    html(' <strong>ENGINE EXECUTED:</strong> NewRanSetters.<br>');
  }
  if (s.wopos === 93) {
    text(' ');
    s.aback = random(2, 41);
    text('   ');
  } else {
    text(' ');
    s.aback = random(-1, 26);
    text('   ');
  }
  s.aback4 = random(1, 42);
  s.newrandie = true;
  if (s.aback4 === 5) {
    text(' ');
    if (s.days >= 1000 && s.weatherroll <= 4) {
      s.aback4 = 6;
    }
    text(' ');
    if (s.days >= 3000) {
      s.aback4 = 6;
    }
    text(' ');
  }
  if (s.aback4 === 40 && s.quest_aria >= 26 && s.quest_aria <= 98) {
    text(' ');
    s.aback4 = either(38, 39, 41, 37);
    text(' ');
  }
  if (s.aunob >= 2) {
    text(' ');
    t.aunobroll = random(1, 80);
    text(' ');
    t.aunobroll -= s.aunob;
    text(' ');
    if (t.aunobroll <= 0 && (s.aback === 35 || s.aback === 36 || s.aback === 41)) {
      text(' ');
      s.aback = either(34, 29, 30, 38, 39, 37);
      text(' ');
    }
    text(' ');
  }
  if (s.aback4 === 41) {
    text('  ');
  }
  s.aage = either(
    18,
    18,
    19,
    19,
    19,
    20,
    20,
    21,
    21,
    21,
    22,
    22,
    23,
    24,
    25,
    26,
    26,
    27,
    27,
    27,
    27,
    28,
    28,
    29,
    29,
    30,
    31,
    32,
    33,
    34,
    35,
    36,
    37,
    38,
  );
  s.adisplay = random(100, 199);
  if (s.adisplay === 149 || s.adisplay === 150) {
    text(' ');
    s.adisplay = either(100, 101, 115, 116, 117, 118);
    text(' ');
  }
  if (s.adisplay === 138) {
    text(' ');
    s.adisplay = either(139, 140, 151);
    text(' ');
  }
  if (s.adisplay === 107) {
    text(' ');
    s.adisplay = either(101, 102, 139, 140, 151, 121);
    text(' ');
  }
  if (s.adisplay === 106 && s.averytwin === true && s.event <= 3) {
    text(' ');
    s.adisplay = either(100, 101);
    text(' ');
  }
  if (s.adisplay === 106 && s.averytwin !== true) {
    text(' ');
    s.aback = -21;
    text(' ');
    s.aback4 = -1;
    text(' ');
  }
  if (s.adisplay === 160) {
    text(' ');
    s.aback = -3;
    text(' ');
  }
  if (s.aback4 === 36 || s.aback4 === 41) {
    t.formermaster = true;
  }
  if (s.aback4 === 39) {
    t.formermistress = true;
  }
  if (s.aback4 === 42 && s.weatherroll <= 4) {
    text('  ');
    if (s.redtidewar >= 7 && s.redend >= 7) {
      text(' ');
      t.redtider = true;
      text(' ');
      s.aback = -20;
      text(' ');
    } else {
      text(' ');
      s.aback4 = either(41, 40, 39);
      text(' ');
    }
    text(' ');
  }
}
