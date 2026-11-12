// Migrated from Twine passage "BHC".
import { html, include, random, s, t, text } from '../../api';

export const meta = { name: 'BHC', tags: [] };

export default function p_BHC() {
  t.level = s.bh1[3];
  text(' ');
  t.crew = s.bh1[2];
  text(' ');
  if (s.prowlerbh === true) {
    t.crew = 0;
  }
  html(' You engage your bounty! <br><br>');
  t.bhsays = true;
  include('RanTexts');
  text(' ');
  if (s.bhrand === undefined) {
    s.bhrand = random(1, 5);
  }
  text(' ');
  s.enemy1_pos = 1;
  text(' ');
  s.enemy1_state = 2;
  text(' ');
  s.enemy1 = '$bh1[0]';
  text(' ');
  s.enemy1_poswant = 2;
  text(' ');
  if (t.level === 1) {
    text(' ');
    s.enemy1_weapon = 'pistol';
    text(' ');
    s.enemy1_type = 11;
    text(' ');
    s.enemy1_poswant = 3;
    text(' ');
  }
  text(' ');
  if (t.level === 2) {
    text(' ');
    s.enemy1_weapon = 'rifle';
    text(' ');
    s.enemy1_type = 39;
    text(' ');
  }
  text(' ');
  if (t.level === 3) {
    text(' ');
    s.enemy1_weapon = 'rifle';
    text(' ');
    s.enemy1_type = 39;
    text(' ');
  }
  text(' ');
  if (t.level === 4) {
    text(' ');
    s.enemy1_weapon = 'automaticrifle';
    text(' ');
    s.enemy1_type = 34;
    text(' ');
  }
  text(' ');
  if (t.level === 5) {
    text(' ');
    if (s.days <= 350) {
      text(' ');
      s.enemy1_weapon = 'plasma';
      text(' ');
    } else {
      text(' ');
      s.enemy1_weapon = 'coil';
      text(' ');
    }
    text(' ');
    s.enemy1_type = 23;
    text(' ');
  }
  text(' ');
  if (t.level === 6) {
    text(' ');
    s.enemy1_weapon = 'plasma';
    text(' ');
    s.enemy1_type = 41;
    text(' ');
  }
  text(' ');
  if (t.level === 7) {
    text(' ');
    s.enemy1_weapon = 'plasma';
    text(' ');
    s.enemy1_type = 23;
    text(' ');
  }
  text(' ');
  if (t.level === 1) {
    text(' ');
    s.enemy1_health = 50;
    text(' ');
    s.enemy1_htype = 50;
    text(' ');
  }
  text(' ');
  if (t.level === 2) {
    text(' ');
    s.enemy1_health = 75;
    text(' ');
    s.enemy1_htype = 75;
    text(' ');
  }
  text(' ');
  if (t.level === 3) {
    text(' ');
    s.enemy1_health = 100;
    text(' ');
    s.enemy1_htype = 100;
    text(' ');
  }
  text(' ');
  if (t.level >= 4) {
    text(' ');
    s.enemy1_health = 150;
    text(' ');
    s.enemy1_htype = 150;
    text(' ');
  }
  text(' ');
  if (t.level >= 6) {
    text(' ');
    s.enemy1_health = 200;
    text(' ');
    s.enemy1_htype = 200;
    text(' ');
  }
  text(' ');
  if (t.level >= 7) {
    text(' ');
    s.enemy1_health = 400;
    text(' ');
    s.enemy1_htype = 400;
    text(' ');
  }
  text(' ');
  if (t.level === 1) {
    text(' ');
    s.enemy1_wpskill = 45;
    text(' ');
  }
  text(' ');
  if (t.level === 2) {
    text(' ');
    s.enemy1_wpskill = 65;
    text(' ');
  }
  text(' ');
  if (t.level >= 3) {
    text(' ');
    s.enemy1_wpskill = 95;
    text(' ');
  }
  text(' ');
  if (t.level >= 6) {
    text(' ');
    s.enemy1_wpskill = 115;
    text(' ');
  }
  text(' ');
  s.enemy1_dex = 50;
  text(' ');
  if (t.level === 1) {
    text(' ');
    s.enemy1_armor = 'padded';
    text(' ');
    s.enemy1_soak = 3;
    text(' ');
  }
  text(' ');
  if (t.level === 2) {
    text(' ');
    s.enemy1_armor = 'leather';
    text(' ');
    s.enemy1_soak = 9;
    text(' ');
  }
  text(' ');
  if (t.level === 3) {
    text(' ');
    s.enemy1_armor = 'hleather';
    text(' ');
    s.enemy1_soak = 14;
    text(' ');
  }
  text(' ');
  if (t.level === 4) {
    text(' ');
    s.enemy1_armor = 'combat';
    text(' ');
    s.enemy1_soak = 21;
    text(' ');
  }
  text(' ');
  if (t.level === 5) {
    text(' ');
    s.enemy1_armor = 'duraplate';
    text(' ');
    s.enemy1_soak = 34;
    text(' ');
  }
  text(' ');
  if (t.level === 6) {
    text(' ');
    s.enemy1_armor = 'duraplate';
    text(' ');
    s.enemy1_soak = 42;
    text(' ');
  }
  text(' ');
  if (t.level === 7) {
    text(' ');
    s.enemy1_armor = 'duraplate';
    text(' ');
    s.enemy1_soak = 49;
    text(' ');
  }
  text(' ');
  s.enemy1_sex = 'him';
  text(' ');
  if (s.prowlerbh === true) {
    text(' ');
    s.enemy1_type = 20;
    text(' ');
    s.enemy1_pos = 3;
    text(' ');
    s.enemy1_state = 2;
    text(' ');
    s.enemy1_poswant = 3;
    text(' ');
    s.enemy1 = 'ABOMINATION';
    text(' ');
    s.enemy1_weapon = 'fists';
    text(' ');
    s.enemy1_health = 200;
    text(' ');
    s.enemy1_htype = 200;
    text(' ');
    s.enemy1_wpskill = 95;
    text(' ');
    s.enemy1_dex = 20;
    text(' ');
    s.enemy1_armor = 'none';
    text(' ');
    s.enemy1_soak = 0;
    text(' ');
    s.enemy1_sex = 'him';
    text(' ');
    s.enemy1_strength = '500';
    text(' ');
  }
  text(' ');
  if (t.crew >= 1) {
    text(' ');
    if (s.eng !== true) {
      include('RanMale');
    }
    text(' ');
    if (t.name !== undefined) {
      s.enemy2 = t.name;
    }
    text(' ');
    if (t.level <= 3) {
      text(' ');
      if (s.bhrand === 1) {
        text(' ');
        s.enemy2_type = 6;
        text(' ');
        s.enemy2_pos = 1;
        text(' ');
        s.enemy2_state = 2;
        text(' ');
        s.enemy2_poswant = 3;
        text(' ');
        s.enemy2_weapon = 'sword';
        text(' ');
        s.enemy2_health = 100;
        text(' ');
        s.enemy2_htype = 100;
        text(' ');
        s.enemy2_wpskill = 40;
        text(' ');
        s.enemy2_dex = 20;
        text(' ');
        s.enemy2_armor = 'padded';
        text(' ');
        s.enemy2_soak = 2;
        text(' ');
        s.enemy2_sex = 'him';
        text(' ');
      }
      text(' ');
      if (s.bhrand === 2) {
        text(' ');
        s.enemy2_type = 1;
        text(' ');
        s.enemy2_pos = 1;
        text(' ');
        s.enemy2_state = 2;
        text(' ');
        s.enemy2_poswant = 3;
        text(' ');
        s.enemy2_weapon = 'sword';
        text(' ');
        s.enemy2_health = 75;
        text(' ');
        s.enemy2_htype = 75;
        text(' ');
        s.enemy2_wpskill = 50;
        text(' ');
        s.enemy2_dex = 20;
        text(' ');
        s.enemy2_armor = 'padded';
        text(' ');
        s.enemy2_soak = 2;
        text(' ');
        s.enemy2_sex = 'him';
        text(' ');
      }
      text(' ');
      if (s.bhrand === 3) {
        text(' ');
        s.enemy2_type = 10;
        text(' ');
        s.enemy2_pos = 1;
        text(' ');
        s.enemy2_state = 2;
        text(' ');
        s.enemy2_poswant = 2;
        text(' ');
        s.enemy2_weapon = 'crossbow';
        text(' ');
        s.enemy2_health = 75;
        text(' ');
        s.enemy2_htype = 75;
        text(' ');
        s.enemy2_wpskill = 40;
        text(' ');
        s.enemy2_dex = 20;
        text(' ');
        s.enemy2_armor = 'padded';
        text(' ');
        s.enemy2_soak = 2;
        text(' ');
        s.enemy2_sex = 'him';
        text(' ');
      }
      text(' ');
      if (s.bhrand === 4) {
        text(' ');
        s.enemy2_type = 28;
        text(' ');
        s.enemy2_pos = 1;
        text(' ');
        s.enemy2_state = 2;
        text(' ');
        s.enemy2_poswant = 3;
        text(' ');
        s.enemy2_weapon = 'fists';
        text(' ');
        s.enemy2_health = 100;
        text(' ');
        s.enemy2_htype = 100;
        text(' ');
        s.enemy2_wpskill = 70;
        text(' ');
        s.enemy2_dex = 20;
        text(' ');
        s.enemy2_armor = 'padded';
        text(' ');
        s.enemy2_soak = 2;
        text(' ');
        s.enemy2_sex = 'him';
        text(' ');
      }
      text(' ');
      if (s.bhrand === 5) {
        text(' ');
        s.enemy2_type = 12;
        text(' ');
        s.enemy2_pos = 1;
        text(' ');
        s.enemy2_state = 2;
        text(' ');
        s.enemy2_poswant = 2;
        text(' ');
        s.enemy2_weapon = 'rifle';
        text(' ');
        s.enemy2_health = 75;
        text(' ');
        s.enemy2_htype = 75;
        text(' ');
        s.enemy2_wpskill = 60;
        text(' ');
        s.enemy2_dex = 20;
        text(' ');
        s.enemy2_armor = 'padded';
        text(' ');
        s.enemy2_soak = 2;
        text(' ');
        s.enemy2_sex = 'him';
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (s.bhrand === 1) {
        text(' ');
        s.enemy2_type = 40;
        text(' ');
        s.enemy2_pos = 1;
        text(' ');
        s.enemy2_state = 2;
        text(' ');
        s.enemy2_poswant = 2;
        text(' ');
        s.enemy2_weapon = 'rifle';
        text(' ');
        s.enemy2_health = 100;
        text(' ');
        s.enemy2_htype = 100;
        text(' ');
        s.enemy2_wpskill = 80;
        text(' ');
        s.enemy2_dex = 20;
        text(' ');
        s.enemy2_armor = 'combat';
        text(' ');
        s.enemy2_soak = 20;
        text(' ');
        s.enemy2_sex = 'him';
        text(' ');
      }
      text(' ');
      if (s.bhrand === 2) {
        text(' ');
        s.enemy2_type = 6;
        text(' ');
        s.enemy2_pos = 1;
        text(' ');
        s.enemy2_state = 2;
        text(' ');
        s.enemy2_poswant = 3;
        text(' ');
        s.enemy2_weapon = 'sword';
        text(' ');
        s.enemy2_health = 150;
        text(' ');
        s.enemy2_htype = 150;
        text(' ');
        s.enemy2_wpskill = 90;
        text(' ');
        s.enemy2_dex = 20;
        text(' ');
        s.enemy2_armor = 'leather';
        text(' ');
        s.enemy2_soak = 8;
        text(' ');
        s.enemy2_sex = 'him';
        text(' ');
      }
      text(' ');
      if (s.bhrand === 3) {
        text(' ');
        s.enemy2_type = 14;
        text(' ');
        s.enemy2_pos = 1;
        text(' ');
        s.enemy2_state = 2;
        text(' ');
        s.enemy2_poswant = 2;
        text(' ');
        s.enemy2_weapon = 'rifle';
        text(' ');
        s.enemy2_health = 100;
        text(' ');
        s.enemy2_htype = 100;
        text(' ');
        s.enemy2_wpskill = 80;
        text(' ');
        s.enemy2_dex = 20;
        text(' ');
        s.enemy2_armor = 'leather';
        text(' ');
        s.enemy2_soak = 9;
        text(' ');
        s.enemy2_sex = 'him';
        text(' ');
      }
      text(' ');
      if (s.bhrand === 4) {
        text(' ');
        s.enemy2_type = 15;
        text(' ');
        s.enemy2_pos = 1;
        text(' ');
        s.enemy2_state = 2;
        text(' ');
        s.enemy2_poswant = 2;
        text(' ');
        s.enemy2_weapon = 'automaticrifle';
        text(' ');
        s.enemy2_health = 100;
        text(' ');
        s.enemy2_htype = 100;
        text(' ');
        s.enemy2_wpskill = 70;
        text(' ');
        s.enemy2_dex = 20;
        text(' ');
        s.enemy2_armor = 'leather';
        text(' ');
        s.enemy2_soak = 9;
        text(' ');
        s.enemy2_sex = 'him';
        text(' ');
      }
      text(' ');
      if (s.bhrand === 5) {
        text(' ');
        s.enemy2_type = 15;
        text(' ');
        s.enemy2_pos = 1;
        text(' ');
        s.enemy2_state = 2;
        text(' ');
        s.enemy2_poswant = 2;
        text(' ');
        s.enemy2_weapon = 'automaticrifle';
        text(' ');
        s.enemy2_health = 100;
        text(' ');
        s.enemy2_htype = 100;
        text(' ');
        s.enemy2_wpskill = 72;
        text(' ');
        s.enemy2_dex = 20;
        text(' ');
        s.enemy2_armor = 'combat';
        text(' ');
        s.enemy2_soak = 19;
        text(' ');
        s.enemy2_sex = 'him';
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.crew >= 2) {
    text(' ');
    if (t.level <= 2) {
      text(' ');
      s.enemy3_type = 7;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 3;
      text(' ');
      s.enemy3 = 'PUNK';
      text(' ');
      s.enemy3_weapon = 'sledge';
      text(' ');
      s.enemy3_health = 50;
      text(' ');
      s.enemy3_htype = 50;
      text(' ');
      s.enemy3_wpskill = 40;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'padded';
      text(' ');
      s.enemy3_soak = 3;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
    }
    text(' ');
    if (t.level >= 3 && t.level <= 4) {
      text(' ');
      if (s.eng !== true) {
        include('RanMale');
      }
      text(' ');
      if (t.name !== undefined) {
        s.enemy3 = t.name;
      }
      text(' ');
      s.enemy3_type = 15;
      text(' ');
      s.enemy3_pos = 1;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 2;
      text(' ');
      s.enemy3_weapon = 'rifle';
      text(' ');
      s.enemy3_health = 75;
      text(' ');
      s.enemy3_htype = 75;
      text(' ');
      s.enemy3_wpskill = 80;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'leather';
      text(' ');
      s.enemy3_soak = 9;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
    }
    text(' ');
    if (t.level >= 5) {
      text(' ');
      s.enemy3_type = 17;
      text(' ');
      s.enemy3_pos = 3;
      text(' ');
      s.enemy3_state = 2;
      text(' ');
      s.enemy3_poswant = 3;
      text(' ');
      s.enemy3 = 'CYBER PUNK';
      text(' ');
      s.enemy3_weapon = 'pistol';
      text(' ');
      s.enemy3_health = 150;
      text(' ');
      s.enemy3_htype = 150;
      text(' ');
      s.enemy3_wpskill = 100;
      text(' ');
      s.enemy3_dex = 60;
      text(' ');
      s.enemy3_armor = 'combat';
      text(' ');
      s.enemy3_soak = 23;
      text(' ');
      s.enemy3_sex = 'him';
      text(' ');
    }
    text(' ');
    if (t.level >= 6) {
      text(' ');
      if (s.bhrand <= 3) {
        text(' ');
        s.enemy3_type = 18;
        text(' ');
        s.enemy3_pos = 1;
        text(' ');
        s.enemy3_state = 2;
        text(' ');
        s.enemy3_poswant = 2;
        text(' ');
        s.enemy3 = 'INJURED HULK';
        text(' ');
        s.enemy3_weapon = 'plasma';
        text(' ');
        s.enemy3_health = 178;
        text(' ');
        s.enemy3_htype = 200;
        text(' ');
        s.enemy3_wpskill = 120;
        text(' ');
        s.enemy3_dex = 60;
        text(' ');
        if (s.loothulc >= 1) {
          text(' ');
          s.enemy3_armor = 'hulc';
          text(' ');
          s.enemy3_soak = 50;
          text(' ');
        } else {
          text(' ');
          s.enemy3_armor = 'duraplate';
          text(' ');
          s.enemy3_soak = 40;
          text(' ');
        }
        text(' ');
        s.enemy3_sex = 'him';
        text(' ');
      } else {
        text(' ');
        s.enemy3_type = 23;
        text(' ');
        s.enemy3_pos = 1;
        text(' ');
        s.enemy3_state = 2;
        text(' ');
        s.enemy3_poswant = 2;
        text(' ');
        s.enemy3 = 'BLACK GUNNER';
        text(' ');
        s.enemy3_weapon = 'plasma';
        text(' ');
        s.enemy3_health = 150;
        text(' ');
        s.enemy3_htype = 150;
        text(' ');
        s.enemy3_wpskill = 100;
        text(' ');
        s.enemy3_dex = 60;
        text(' ');
        s.enemy3_armor = 'duraplate';
        text(' ');
        s.enemy3_soak = 38;
        text(' ');
        s.enemy3_sex = 'him';
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.crew >= 2 && t.level >= 4) {
    text(' ');
    if (s.eng !== true) {
      include('RanMale');
    }
    text(' ');
    if (t.name !== undefined) {
      s.enemy4 = t.name;
    }
    text(' ');
    if (t.level === 4) {
      text(' ');
      s.enemy4_type = 19;
      text(' ');
      s.enemy4_pos = 3;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 3;
      text(' ');
      s.enemy4_weapon = 'pistol';
      text(' ');
      s.enemy4_health = 100;
      text(' ');
      s.enemy4_htype = 100;
      text(' ');
      s.enemy4_wpskill = 85;
      text(' ');
      s.enemy4_dex = 70;
      text(' ');
      s.enemy4_armor = 'combat';
      text(' ');
      s.enemy4_soak = 23;
      text(' ');
      s.enemy4_sex = 'him';
      text(' ');
    }
    text(' ');
    if (t.level === 5) {
      text(' ');
      s.enemy4_type = 31;
      text(' ');
      s.enemy4_pos = 1;
      text(' ');
      s.enemy4_state = 2;
      text(' ');
      s.enemy4_poswant = 2;
      text(' ');
      s.enemy4 = 'ELITE SOLDIER';
      text(' ');
      s.enemy4_weapon = 'automaticrifle';
      text(' ');
      s.enemy4_health = 150;
      text(' ');
      s.enemy4_htype = 150;
      text(' ');
      s.enemy4_wpskill = 85;
      text(' ');
      s.enemy4_dex = 70;
      text(' ');
      s.enemy4_armor = 'duraplate';
      text(' ');
      s.enemy4_soak = 33;
      text(' ');
      s.enemy4_sex = 'him';
      text(' ');
    }
    text(' ');
    if (t.level >= 6) {
      text(' ');
      if (s.bhrand === 1) {
        text(' ');
        s.enemy4_type = 32;
        text(' ');
        s.enemy4_pos = 1;
        text(' ');
        s.enemy4_state = 2;
        text(' ');
        s.enemy4_poswant = 2;
        text(' ');
        s.enemy4 = 'ELITE SOLDIER';
        text(' ');
        s.enemy4_weapon = 'coil';
        text(' ');
        s.enemy4_health = 150;
        text(' ');
        s.enemy4_htype = 150;
        text(' ');
        s.enemy4_wpskill = 85;
        text(' ');
        s.enemy4_dex = 70;
        text(' ');
        s.enemy4_armor = 'duraplate';
        text(' ');
        s.enemy4_soak = 35;
        text(' ');
        s.enemy4_sex = 'him';
        text(' ');
      }
      text(' ');
      if (s.bhrand === 2) {
        text(' ');
        s.enemy4_type = 40;
        text(' ');
        s.enemy4_pos = 1;
        text(' ');
        s.enemy4_state = 2;
        text(' ');
        s.enemy4_poswant = 2;
        text(' ');
        s.enemy4 = 'RAIDER KING';
        text(' ');
        s.enemy4_weapon = 'coil';
        text(' ');
        s.enemy4_health = 150;
        text(' ');
        s.enemy4_htype = 150;
        text(' ');
        s.enemy4_wpskill = 95;
        text(' ');
        s.enemy4_dex = 70;
        text(' ');
        s.enemy4_armor = 'duraplate';
        text(' ');
        s.enemy4_soak = 35;
        text(' ');
        s.enemy4_sex = 'him';
        text(' ');
      }
      text(' ');
      if (s.bhrand === 3) {
        text(' ');
        s.enemy4_type = 27;
        text(' ');
        s.enemy4_pos = 3;
        text(' ');
        s.enemy4_state = 2;
        text(' ');
        s.enemy4_poswant = 3;
        text(' ');
        s.enemy4 = 'HANSHI';
        text(' ');
        s.enemy4_weapon = 'fists';
        text(' ');
        s.enemy4_health = 150;
        text(' ');
        s.enemy4_htype = 150;
        text(' ');
        s.enemy4_wpskill = 135;
        text(' ');
        s.enemy4_dex = 120;
        text(' ');
        s.enemy4_armor = 'leather';
        text(' ');
        s.enemy4_soak = 11;
        text(' ');
        s.enemy4_sex = 'him';
        text(' ');
        s.enemy4_strength = 140;
        text(' ');
      }
      text(' ');
      if (s.bhrand === 4) {
        text(' ');
        s.enemy4_type = 26;
        text(' ');
        s.enemy4_pos = 3;
        text(' ');
        s.enemy4_state = 2;
        text(' ');
        s.enemy4_poswant = 3;
        text(' ');
        s.enemy4 = 'GRANDMASTER';
        text(' ');
        s.enemy4_weapon = 'fists';
        text(' ');
        s.enemy4_health = 150;
        text(' ');
        s.enemy4_htype = 150;
        text(' ');
        s.enemy4_wpskill = 115;
        text(' ');
        s.enemy4_dex = 100;
        text(' ');
        s.enemy4_armor = 'leather';
        text(' ');
        s.enemy4_soak = 11;
        text(' ');
        s.enemy4_sex = 'him';
        text(' ');
        s.enemy4_strength = 120;
        text(' ');
      }
      text(' ');
      if (s.bhrand === 5) {
        text(' ');
        s.enemy4_type = 3;
        text(' ');
        s.enemy4_pos = 3;
        text(' ');
        s.enemy4_state = 2;
        text(' ');
        s.enemy4_poswant = 3;
        text(' ');
        s.enemy4 = 'SWASHBUCKLER';
        text(' ');
        s.enemy4_weapon = 'sword';
        text(' ');
        s.enemy4_health = 150;
        text(' ');
        s.enemy4_htype = 150;
        text(' ');
        s.enemy4_wpskill = 115;
        text(' ');
        s.enemy4_dex = 100;
        text(' ');
        s.enemy4_armor = 'hleather';
        text(' ');
        s.enemy4_soak = 15;
        text(' ');
        s.enemy4_sex = 'him';
        text(' ');
        s.enemy4_strength = 140;
        text(' ');
      }
      text(' ');
      if (t.level === 7 && t.crew >= 1) {
        text(' ');
        s.enemy4_type = 18;
        text(' ');
        s.enemy4_pos = 1;
        text(' ');
        s.enemy4_state = 2;
        text(' ');
        s.enemy4_poswant = 2;
        text(' ');
        s.enemy4 = 'HULK';
        text(' ');
        s.enemy4_weapon = 'plasma';
        text(' ');
        s.enemy4_health = 250;
        text(' ');
        s.enemy4_htype = 250;
        text(' ');
        s.enemy4_wpskill = 85;
        text(' ');
        s.enemy4_dex = 70;
        text(' ');
        if (s.loothulc >= 1) {
          text(' ');
          s.enemy4_armor = 'hulc';
          text(' ');
          s.enemy4_soak = 50;
          text(' ');
        } else {
          text(' ');
          s.enemy4_armor = 'duraplate';
          text(' ');
          s.enemy4_soak = 40;
          text(' ');
        }
        text(' ');
        s.enemy4_sex = 'him';
        text(' ');
      }
      text(' ');
      if (t.level === 7 && s.bhrand >= 4) {
        text(' ');
        s.enemy4_type = 23;
        text(' ');
        s.enemy4_pos = 1;
        text(' ');
        s.enemy4_state = 2;
        text(' ');
        s.enemy4_poswant = 2;
        text(' ');
        s.enemy4 = 'CYBER LORD';
        text(' ');
        s.enemy4_weapon = 'cybercannon';
        text(' ');
        s.enemy4_health = 350;
        text(' ');
        s.enemy4_htype = 350;
        text(' ');
        s.enemy4_wpskill = 95;
        text(' ');
        s.enemy4_dex = 80;
        text(' ');
        if (s.loothulc >= 1) {
          text(' ');
          s.enemy4_armor = 'hulc';
          text(' ');
          s.enemy4_soak = 50;
          text(' ');
        } else {
          text(' ');
          s.enemy4_armor = 'duraplate';
          text(' ');
          s.enemy4_soak = 40;
          text(' ');
        }
        text(' ');
        s.enemy4_sex = 'him';
        text(' ');
      }
      text(' ');
      if (s.bhrand === 4) {
        text(' ');
        s.enemy5_type = 14;
        text(' ');
        s.enemy5_pos = 1;
        text(' ');
        s.enemy5_state = 2;
        text(' ');
        s.enemy5_poswant = 2;
        text(' ');
        s.enemy5 = 'VETERAN';
        text(' ');
        s.enemy5_weapon = 'coil';
        text(' ');
        s.enemy5_health = 150;
        text(' ');
        s.enemy5_htype = 150;
        text(' ');
        s.enemy5_wpskill = 85;
        text(' ');
        s.enemy5_dex = 70;
        text(' ');
        s.enemy5_armor = 'combat';
        text(' ');
        s.enemy5_soak = 29;
        text(' ');
        s.enemy5_sex = 'him';
        text(' ');
      } else {
        text(' ');
        s.enemy5_type = 17;
        text(' ');
        s.enemy5_pos = 3;
        text(' ');
        s.enemy5_state = 2;
        text(' ');
        s.enemy5_poswant = 3;
        text(' ');
        s.enemy5 = 'DESPERADO';
        text(' ');
        s.enemy5_weapon = 'revolver';
        text(' ');
        s.enemy5_health = 150;
        text(' ');
        s.enemy5_htype = 150;
        text(' ');
        s.enemy5_wpskill = 95;
        text(' ');
        s.enemy5_dex = 70;
        text(' ');
        s.enemy5_armor = 'duraplate';
        text(' ');
        s.enemy5_soak = 35;
        text(' ');
        s.enemy5_sex = 'him';
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.level === 7 && t.crew >= 1) {
    text(' ');
    if (s.bhrand === 4) {
      text(' ');
      s.enemy5_type = 18;
      text(' ');
      s.enemy5_pos = 1;
      text(' ');
      s.enemy5_state = 2;
      text(' ');
      s.enemy5_poswant = 2;
      text(' ');
      s.enemy5 = 'ULTRA HULK';
      text(' ');
      s.enemy5_weapon = 'cybercannon';
      text(' ');
      s.enemy5_health = 400;
      text(' ');
      s.enemy5_htype = 400;
      text(' ');
      s.enemy5_wpskill = 115;
      text(' ');
      s.enemy5_dex = 70;
      text(' ');
      s.enemy5_armor = 'hulc';
      text(' ');
      s.enemy5_soak = 50;
      text(' ');
      s.enemy5_sex = 'him';
      text(' ');
    } else {
      text(' ');
      s.enemy5_type = 18;
      text(' ');
      s.enemy5_pos = 1;
      text(' ');
      s.enemy5_state = 2;
      text(' ');
      s.enemy5_poswant = 2;
      text(' ');
      s.enemy5 = 'HULK';
      text(' ');
      if (s.weatherroll <= 6) {
        text(' ');
        s.enemy5_weapon = 'plasma';
        text(' ');
      } else {
        text(' ');
        s.enemy5_weapon = 'cybercannon';
        text(' ');
      }
      text(' ');
      s.enemy5_health = 250;
      text(' ');
      s.enemy5_htype = 250;
      text(' ');
      s.enemy5_wpskill = 85;
      text(' ');
      s.enemy5_dex = 70;
      text(' ');
      if (s.loothulc >= 1) {
        text(' ');
        s.enemy5_armor = 'hulc';
        text(' ');
        s.enemy5_soak = 50;
        text(' ');
      } else {
        text(' ');
        s.enemy5_armor = 'duraplate';
        text(' ');
        s.enemy5_soak = 40;
        text(' ');
      }
      text(' ');
      s.enemy5_sex = 'him';
      text(' ');
    }
    text(' ');
  }
  text(' ');
  t.pausemusic = true;
  text(' ');
  if (t.level === 1) {
    s.loot = 50;
  }
  text(' ');
  if (t.level === 2) {
    s.loot = 150;
  }
  text(' ');
  if (t.level === 3) {
    s.loot = 250;
  }
  text(' ');
  if (t.level === 4) {
    s.loot = 350;
  }
  text(' ');
  if (t.level === 5) {
    s.loot = 450;
  }
  text(' ');
  if (t.level === 6) {
    s.loot = 450;
  }
  text(' ');
  if (t.level === 7) {
    s.loot = 750;
  }
  text(' ');
  if (t.level === 5) {
    text(' ');
    s.enemy1_id = 10;
    text(' ');
    s.enemy2_id = 10;
    text(' ');
    s.enemy3_id = 10;
    text(' ');
    s.enemy4_id = 10;
    text(' ');
    s.enemy5_id = 10;
    text(' ');
  }
  text(' ');
  if (t.level >= 6) {
    text(' ');
    s.enemy1_id = 15;
    text(' ');
    s.enemy2_id = 15;
    text(' ');
    s.enemy3_id = 15;
    text(' ');
    s.enemy4_id = 15;
    text(' ');
    s.enemy5_id = 15;
    text(' ');
  }
  text(' ');
  if (t.crew >= 2) {
    s.loot += 250;
  }
}
