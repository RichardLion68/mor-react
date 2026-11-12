// Migrated from Twine passage "Todays".
import { random, s, t, text } from '../../api';

export const meta = { name: 'Todays', tags: [] };

export default function p_Todays() {
  text(' ');
  s.foodprice = random(3, 4);
  text(' ');
  t.skillroll = random(200, 300);
  text(' ');
  t.skillroll2 = random(4, 100);
  text(' ');
  t.skillroll3 = random(-100, 300);
  text(' ');
  if (s.marsband1 >= 1 || s.marsband2 >= 1 || s.marsband3 >= 1) {
    text(' ');
    t.marseffect = true;
    text(' ');
    s.foodprice += 3;
    text(' ');
  }
  text(' ');
  if (s.foodlimit[0] >= 5001) {
    text(' ');
    s.foodprice -= 1;
    text(' ');
  }
  text(' ');
  if (s.foodlimit[0] <= 2499) {
    text(' ');
    s.foodprice += 1;
    text(' ');
  }
  text(' ');
  if (s.foodlimit[0] <= 0) {
    text(' ');
    s.foodprice += 1;
    text(' ');
  }
  text(' ');
  if (s.faction !== undefined) {
    text(' ');
    if (s.faction.ikaanos.prosp <= 0) {
      s.foodprice += 5;
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 4) {
      s.foodprice += 7;
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 24) {
      s.foodprice += 3;
    }
    text(' ');
    if (s.faction.ikaanos.prosp >= 80) {
      s.foodprice -= 1;
    }
    text(' ');
    if (s.faction.ikaanos.lib >= 90) {
      s.foodprice += 1;
    }
    text(' ');
    if (s.faction.ikaanos.lib <= 4) {
      s.foodprice -= 1;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 4) {
      s.foodprice += 3;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 4 && s.faction.ikaanos.prosp <= 4) {
      s.foodprice += 3;
    }
    text(' ');
    if (s.worldstart === 2) {
      s.foodprice += 1;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 90) {
      s.foodprice -= 1;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 90 && s.faction.ikaanos.prosp >= 70) {
      s.foodprice -= 1;
    }
    text(' ');
  }
  text('  ');
  if (s.remfusion <= 2) {
    s.foodprice *= 2;
  }
  text(' ');
  if (s.foodprice <= 0) {
    s.foodprice = 1;
  }
  text('  ');
  if (s.faction !== undefined) {
    text(' ');
    if (s.faction.ikaanos.prosp >= 10) {
      text(' ');
      if (s.foodlimit[0] >= 5001) {
        text(' ');
        s.foodlimit[0] -= t.skillroll;
        text(' ');
      }
      text(' ');
      if (s.foodlimit[0] >= 801 && s.foodlimit[0] <= 2400) {
        text(' ');
        s.foodlimit[0] += t.skillroll3;
        text(' ');
      }
      text(' ');
      if (s.foodlimit[0] >= 801 && s.foodlimit[0] <= 5000) {
        text(' ');
        s.foodlimit[0] += t.skillroll3;
        text(' ');
      }
      text(' ');
      if (s.foodlimit[0] <= 800) {
        text(' ');
        s.foodlimit[0] += t.skillroll2;
        text(' ');
      }
      text(' ');
      if (s.foodlimit[0] <= 2499) {
        text(' ');
        s.foodlimit[0] += t.skillroll2;
        text(' ');
      }
      text(' ');
      if (t.marseffect === true) {
        s.foodlimit[0] -= 50;
      }
      text(' ');
      if (s.worldstart === 2) {
        s.foodlimit[0] -= 50;
      }
      text(' ');
      if (s.faction.ikaanos.prosp >= 75) {
        s.foodlimit[0] += 50;
      }
      text(' ');
      if (s.faction.ikaanos.prosp >= 95) {
        s.foodlimit[0] += 90;
      }
      text(' ');
    } else {
      text('  ');
      s.foodlimit[0] -= 130;
      text(' ');
      s.foodlimit[0] -= t.skillroll2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.foodlimit[0] <= 0) {
    s.foodlimit[0] = 0;
  }
  text('  ');
  if (s.foodstuff >= 2000 && s.ownsilo === undefined) {
    s.foodstuff *= 0.95;
  }
  text(' ');
  if (s.foodstuff >= 20000 && s.ownsilo >= 1) {
    s.foodstuff *= 0.95;
  }
  text(' ');
  s.foodstuff = Math.round(s.foodstuff);
  text(' ');
  if (s.meat >= 1) {
    s.meat -= 1;
  }
  text(' ');
  if (s.meat >= 2) {
    s.meat -= 2;
  }
  text(' ');
  if (s.meat >= 200) {
    s.meat -= 2;
  }
  text(' ');
  if (s.meat >= 400) {
    s.meat -= 4;
  }
  text('  ');
  if (s.stimcontrol !== undefined) {
    text(' ');
    if (s.diff !== 3) {
      s.stimcontrol[0] += random(-2, 7);
    }
    text(' ');
    if (s.diff === 1) {
      s.stimcontrol[0] += 1;
    }
    text(' ');
    if (s.diff === 3 && s.stimcontrol[0] >= 50) {
      s.stimcontrol[0] += random(-2, 2);
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 9) {
      s.stimcontrol[0] -= 1;
    }
    text(' ');
    if (t.marseffect === true && s.days >= 6) {
      s.stimcontrol[0] -= 1;
    }
    text(' ');
    if (s.stimcontrol[0] >= 400) {
      s.stimcontrol[0] = 400;
    }
    text(' ');
    if (s.stimcontrol[0] <= 0) {
      s.stimcontrol[0] = 0;
    }
    text(' ');
  }
  text(' ');
}
