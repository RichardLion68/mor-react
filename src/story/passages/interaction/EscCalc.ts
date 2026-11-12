// Migrated from Twine passage "EscCalc" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'EscCalc', tags: ['nobr'] };

export default function p_EscCalc() {
  t.esc1 = t.npc.scarefactor;
  t.esc1 -= t.npc.afraid;
  if (t.npc.status <= 2 || t.npc.willpower <= 4) {
    text(' ');
    if (s.guardpool >= 5) {
      t.esc1 -= 1;
    }
    text(' ');
    if (s.guardpool >= 15) {
      t.esc1 -= 2;
    }
    text(' ');
    if (s.guardpool >= 25) {
      t.esc1 -= 3;
    }
    text(' ');
    if (s.guardpool >= 50) {
      t.esc1 -= 4;
    }
    text(' ');
    if (s.captainskill >= 20) {
      t.esc1 -= 1;
    }
    text(' ');
    if (s.captainskill >= 40) {
      t.esc1 -= 1;
    }
    text(' ');
    if (s.captainskill >= 60) {
      t.esc1 -= 1;
    }
    text(' ');
    if (s.captainskill >= 80) {
      t.esc1 -= 1;
    }
    text(' ');
  }
  if (t.npc.scarefactor >= 6) {
    t.esc1 += 6;
  }
  if (t.npc.scarefactor <= 0 && t.npc.masterlove >= 20) {
    t.esc1 -= 1;
  }
  if (t.npc.masterlove <= 19) {
    t.esc1 += 1;
  }
  if (t.npc.salarynow >= t.npc.salary + 50) {
    t.esc1 -= 1;
  }
  if (t.npc.salarynow >= t.npc.salary + 200) {
    t.esc1 -= 3;
  }
  if (t.npc.salarynow >= t.npc.salary + 1000) {
    t.esc1 -= 2;
  }
  if (t.npc.traitloyal >= 51) {
    t.esc1 -= 25;
  }
  if (t.npc.masterlove <= 9) {
    text(' ');
    t.esc1 += 2;
    text(' ');
    if (t.npc.willpower >= 40) {
      t.esc1 += 2;
    }
    text(' ');
    if (t.npc.willpower >= 60) {
      t.esc1 += 6;
    }
    text(' ');
    if (t.npc.willpower >= 80) {
      t.esc1 += 6;
    }
    text(' ');
    if (t.npc.ranged >= 100 || t.npc.melee >= 100) {
      t.esc1 += 3;
    }
    text(' ');
    if (t.npc.prest >= 50 || t.npc.warfame >= 100) {
      t.esc1 += 3;
    }
    text(' ');
    if (t.npc.sex === 1) {
      t.esc1 += 3;
    }
    text(' ');
  }
  t.esctest = t.esc1;
  if (t.npc.status >= 3 && t.npc.hunger <= 0 && t.npc.foods <= 1) {
    t.esc1 += 4;
  }
  if (t.npc.masterlove <= 65 && t.npc.hunger <= 0) {
    t.esc1 += 2;
  }
  if (t.npc.traitiron >= 1 && t.npc.sex === 1) {
    text(' ');
    if (s.mcrel.faith !== 5) {
      t.esc1 += 10;
    }
    text(' ');
  }
  if (t.npc.masterlove <= 0) {
    t.esc1 += 2;
  }
  if (t.npc.happiness <= 19) {
    t.esc1 += 1;
  }
  if (t.npc.happiness <= 9) {
    t.esc1 += 1;
  }
  if (t.npc.pain >= 5 && t.npc.likesadist <= 19) {
    t.esc1 += 1;
  }
  if (t.npc.humiliation >= 5 && t.npc.likesadist <= 19) {
    t.esc1 += 1;
  }
  if (t.npc.traitnobi >= 100 && t.npc.status === 5 && t.npc.masterlove <= 20) {
    text(' ');
    t.esc1 += 5;
    text(' ');
  }
  if (s.days >= 200) {
    text(' ');
    t.fallenef = s.fallen;
    text(' ');
    t.fallenef -= s.days * 0.04;
    text(' ');
    if (t.fallenef >= 1 && t.npc.status >= 3 && t.npc.status <= 8) {
      text(' ');
      t.esc1 += 3;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.traitsub >= 75 && t.npc.sex === 1) {
    text(' ');
    t.esc1 -= 10;
    text(' ');
  }
  if (t.npc.belted === 2) {
    text(' ');
    t.esc1 -= 15;
    text(' ');
  }
  if (t.npc.collared >= 1) {
    t.esc1 -= 2;
  }
  if (s.plimp[3] >= 1 && t.npc.willpower <= 39 && t.npc.status <= 2) {
    t.esc1 -= 3;
  }
  if (t.npc.masterlove >= 50) {
    t.esc1 -= 4;
  }
  if (t.npc.masterlove >= 90) {
    t.esc1 -= 4;
  }
  if (t.npc.masterlove >= 120) {
    t.esc1 -= 4;
  }
  if (t.npc.willpower <= 9) {
    t.esc1 -= 3;
  }
  if (t.npc.willpower <= 4) {
    t.esc1 -= 3;
  }
  if (t.npc.willpower <= 0) {
    t.esc1 -= 10;
  }
  if (t.npc.willpower <= -5) {
    t.esc1 -= 6;
  }
  if (t.npc.willpower <= -10) {
    t.esc1 -= 10;
  }
  if (t.npc.willpower <= -15) {
    t.esc1 -= 10;
  }
  if (t.npc.kind >= 50) {
    t.esc1 -= 1;
  }
  if (t.npc.happiness >= 60) {
    t.esc1 -= 1;
  }
  if (t.npc.happiness >= 90) {
    t.esc1 -= 1;
  }
  if (t.npc.likesadist >= 30) {
    t.esc1 -= 1;
  }
  if (t.npc.likesadist >= 50) {
    t.esc1 -= 1;
  }
  if (t.npc.traitmental >= 50) {
    t.esc1 -= 15;
  }
  if (t.npc.bondage >= 1) {
    t.esc1 -= 1000;
  }
  if (t.npc.health <= 10 || t.npc.tempstamina <= 4) {
    t.esc1 -= 100;
  }
  if (t.npc.sex === 1 && t.npc.traitrel === 9) {
    text(' ');
    t.esc1 -= 1000;
    text(' ');
  }
  if (s.faction.ikaanos.prosp <= 4) {
    t.esc1 -= 2;
  }
  if (s.faction.ikaanos.prosp <= 14) {
    t.esc1 -= 3;
  }
  if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 4) {
    text(' ');
    if (s.faction.ikaanos.prosp >= 75) {
      t.esc1 += 5;
    }
    text(' ');
    if (s.faction.ikaanos.prosp >= 90) {
      t.esc1 += 3;
    }
    text(' ');
  }
  if (t.npc.status <= 2) {
    text(' ');
    if (s.faction.ikaanos.lib >= 75) {
      t.esc1 += 5;
    }
    text(' ');
    if (s.faction.ikaanos.lib >= 90) {
      t.esc1 += 5;
    }
    text(' ');
  }
  if (t.esc1 >= 10 && t.npc.status === 5) {
    t.esc1 += 5;
  }
  if (t.npc.age <= 16) {
    t.esc1 -= 1;
  }
  if (t.npc.age >= 55) {
    t.esc1 -= 2;
  }
  if (t.npc.age >= 65) {
    t.esc1 -= 2;
  }
  if (t.npc.status <= 1 && t.npc.willpower <= 39) {
    text(' ');
    t.esc1 -= 5;
    text(' ');
  }
  if (t.npc.traitsib >= 100) {
    text(' ');
    if (t.npc.girlid === 42 && s.npc.av1.bondage >= 1) {
      t.esc1 -= 20;
    }
    text(' ');
    if (t.npc.girlid === 1 && s.npc.av42.bondage >= 1) {
      t.esc1 -= 20;
    }
    text(' ');
    if (t.npc.girlid === 18 && s.npc.av19.bondage >= 1) {
      t.esc1 -= 20;
    }
    text(' ');
    if (t.npc.girlid === 19 && s.npc.av18.bondage >= 1) {
      t.esc1 -= 20;
    }
    text(' ');
  }
  if (t.npc.girlid === 214 || t.npc.girlid === 362) {
    text(' ');
    if (s.npc.av1.state >= 1) {
      t.esc1 -= 100;
    }
    text(' ');
    if (s.npc.av42.state >= 1) {
      t.esc1 -= 100;
    }
    text(' ');
  }
  if (t.npc.dayblock === 25 || t.npc.dayblock === 26) {
    text(' ');
    t.esc1 -= 1000000;
    text(' ');
  }
  if (t.npc.dayblock >= 409 && t.npc.dayblock <= 700) {
    text(' ');
    t.esc1 -= 1000000;
    text(' ');
  }
  if (s.wopos >= 10) {
    text(' ');
    t.esc1 -= 1000000;
    text(' ');
  }
  if (t.esc1 <= 0) {
    t.esc1 = 0;
  }
}
