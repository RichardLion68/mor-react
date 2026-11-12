// Migrated from Twine passage "GuardPool" (tags: nobr).
import { s, t, text, values } from '../../api';

export const meta = { name: 'GuardPool', tags: ['nobr'] };

export default function p_GuardPool() {
  s.guardpool = 0;
  if (s.wrool >= 6) {
    s.guardpool += 5;
  }
  for (t.gunpc of values(s.npc)) {
    text(' ');
    if (t.gunpc.health >= 1 && (t.gunpc.dayblock === 16 || t.gunpc.dayblock === 17 || t.gunpc.dayblock === 34)) {
      text(' ');
      s.guardpool += 1;
      text(' ');
      if (t.gunpc.ranged >= 80 && t.gunpc.traitaggro >= 25) {
        s.guardpool += 1;
      }
      text(' ');
      if (t.gunpc.melee >= 80 && t.gunpc.traitaggro >= 25) {
        s.guardpool += 1;
      }
      text(' ');
      if (t.gunpc.body >= 8) {
        s.guardpool += 1;
      }
      text(' ');
      if (t.gunpc.body >= 9) {
        s.guardpool += 2;
      }
      text(' ');
      if (t.gunpc.meleepower >= 1) {
        s.guardpool += t.gunpc.meleepower;
      }
      text(' ');
      if (t.gunpc.rangedpower >= 1) {
        s.guardpool += t.gunpc.rangedpower;
      }
      text(' ');
      if (t.gunpc.armorpower >= 1) {
        s.guardpool += t.gunpc.armorpower;
      }
      text(' ');
      if (t.gunpc.rangedpower >= 1) {
        text(' ');
        if (t.gunpc.ranged >= 100) {
          s.guardpool += 1;
        }
        text(' ');
      }
      text(' ');
      if (t.gunpc.meleepower >= 1) {
        text(' ');
        if (t.gunpc.melee >= 100) {
          s.guardpool += 1;
        }
        text(' ');
      }
      text(' ');
      if (t.gunpc.rangedpower >= 1) {
        text(' ');
        if (t.gunpc.ranged >= 130) {
          s.guardpool += 1;
        }
        text(' ');
      }
      text(' ');
      if (t.gunpc.meleepower >= 1) {
        text(' ');
        if (t.gunpc.melee >= 130) {
          s.guardpool += 1;
        }
        text(' ');
      }
      text(' ');
      if (t.gunpc.meleeweapon === 'spear' && t.gunpc.melee >= 40) {
        s.guardpool += 2;
      }
      text(' ');
      if (t.gunpc.meleepower <= 0 && t.gunpc.rangedpower <= 0) {
        s.guardpool -= 1;
      }
      text(' ');
      if (t.gunpc.kind <= 39) {
        s.guardpool += 1;
      }
      text(' ');
      if (t.gunpc.masterlove <= 9 && s.guardpool >= 2) {
        s.guardpool -= 1;
      }
      text(' ');
      if (t.gunpc.discipline >= 60) {
        s.guardpool += 1;
      }
      text(' ');
      if (t.gunpc.traitwarrior >= 80) {
        s.guardpool += 1;
      }
      text(' ');
      if (t.gunpc.traitbrawler >= 80) {
        s.guardpool += 1;
      }
      text(' ');
      if (t.gunpc.traitpure <= 24) {
        s.guardpool += 2;
      }
      text(' ');
      if (t.gunpc.age <= 15) {
        s.guardpool -= 1;
      }
      text(' ');
      if (
        t.gunpc.girlid === 23 ||
        t.gunpc.girlid === 25 ||
        t.gunpc.girlid === 27 ||
        t.gunpc.girlid === 29 ||
        t.gunpc.girlid === 34
      ) {
        s.guardpool += 4;
      }
      text(' ');
      if (t.gunpc.health <= 19 && t.gunpc.age >= 17 && s.guardpool >= 2) {
        text(' ');
        s.guardpool -= 2;
        text(' ');
      }
      text(' ');
      if (t.gunpc.dex <= 14 && s.guardpool >= 1) {
        s.guardpool -= 1;
      }
      text(' ');
      if (t.gunpc.traitperf <= 24 && s.guardpool >= 1) {
        text(' ');
        s.guardpool -= 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  if (s.npcpatrols >= 1) {
    s.guardpool *= 0.75;
  }
  s.guardpool = Math.round(s.guardpool);
  if (t.npcguard === true) {
    text(' ');
    t.myguard = 1;
    text(' ');
    if (t.npc.ranged >= 80 && t.npc.traitaggro >= 25) {
      t.myguard += 1;
    }
    text(' ');
    if (t.npc.melee >= 80 && t.npc.traitaggro >= 25) {
      t.myguard += 1;
    }
    text(' ');
    if (t.gunpc.body >= 8) {
      t.myguard += 1;
    }
    text(' ');
    if (t.gunpc.body >= 9) {
      t.myguard += 2;
    }
    text(' ');
    if (t.npc.meleepower >= 1) {
      t.myguard += t.npc.meleepower;
    }
    text(' ');
    if (t.npc.rangedpower >= 1) {
      t.myguard += t.npc.rangedpower;
    }
    text(' ');
    if (t.npc.rangedpower >= 1) {
      text(' ');
      if (t.npc.ranged >= 100) {
        t.myguard += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.meleepower >= 1) {
      text(' ');
      if (t.npc.melee >= 100) {
        t.myguard += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.rangedpower >= 1) {
      text(' ');
      if (t.npc.ranged >= 130) {
        t.myguard += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.meleepower >= 1) {
      text(' ');
      if (t.npc.melee >= 130) {
        t.myguard += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.meleeweapon === 'spear' && t.npc.melee >= 40) {
      t.myguard += 2;
    }
    text(' ');
    if (t.npc.meleepower <= 0 && t.npc.rangedpower <= 0) {
      t.myguard -= 1;
    }
    text(' ');
    if (t.npc.armorpower >= 1) {
      t.myguard += t.npc.armorpower;
    }
    text(' ');
    if (t.npc.kind <= 39) {
      t.myguard += 1;
    }
    text(' ');
    if (t.npc.discipline >= 60) {
      t.myguard += 1;
    }
    text(' ');
    if (t.npc.masterlove <= 9 && t.myguard >= 2) {
      t.myguard -= 1;
    }
    text(' ');
    if (t.npc.traitwarrior >= 80) {
      t.myguard += 1;
    }
    text(' ');
    if (t.npc.traitbrawler >= 80) {
      t.myguard += 1;
    }
    text(' ');
    if (t.npc.traitpure <= 24) {
      t.myguard += 2;
    }
    text(' ');
    if (t.npc.age <= 15) {
      t.myguard -= 1;
    }
    text(' ');
    if (
      t.npc.girlid === 23 ||
      t.npc.girlid === 25 ||
      t.npc.girlid === 27 ||
      t.npc.girlid === 29 ||
      t.npc.girlid === 34
    ) {
      t.myguard += 4;
    }
    text(' ');
    if (t.npc.health <= 19 && t.npc.age >= 17 && t.myguard >= 2) {
      text(' ');
      t.myguard -= 2;
      text(' ');
    }
    text(' ');
    if (t.npc.dex <= 14 && t.myguard >= 1) {
      t.myguard -= 1;
    }
    text(' ');
    if (t.npc.traitperf <= 24 && t.myguard >= 1) {
      text(' ');
      t.myguard -= 1;
      text(' ');
    }
    text(' ');
    if (s.npcpatrols >= 1) {
      t.myguard *= 0.75;
    }
    text(' ');
    t.myguard = Math.round(t.myguard);
    text(' ');
  }
}
