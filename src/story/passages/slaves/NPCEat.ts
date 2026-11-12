// Migrated from Twine passage "NPCEat" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'NPCEat', tags: ['nobr'] };

export default function p_NPCEat() {
  if (t.npc.state >= 1) {
    text(' ');
    if (s.foodprice === undefined) {
      s.foodprice = 3;
    }
    text(' ');
    t.rations = 0;
    text(' ');
    if (s.onlyonce === undefined) {
      s.testprice = 0;
    }
    text('  ');
    if (t.npc.hunger >= 85 && t.lossroll <= 2) {
      text(' ');
      t.npc.aw += 1;
      text(' ');
    }
    text(' ');
    if (t.npc.aw >= 85 && t.lossroll === 1 && t.npc.dex >= 60 && t.npc.sex === 0) {
      text(' ');
      t.npc.dex -= 1;
      t.ow = t.npc.actnpc;
      text(' ');
    }
    text('  ');
    if (t.npc.hunger <= 10 && s.lossroll <= 3) {
      text('   ');
      if (t.lossroll <= 3 && t.npc.hunger <= 0) {
        t.npc.health -= 15;
      }
      text(' ');
      if (t.npc.hunger <= 0) {
        t.npc.health -= 8;
      }
      text(' ');
      if (t.npc.aw >= 40) {
        t.npc.aw -= 1;
      }
      text(' ');
      if (t.npc.aw >= 60 && s.lossroll === 1) {
        t.npc.aw -= 1;
      }
      text(' ');
      if (t.npc.happiness >= 41 && t.lossroll === 1) {
        t.npc.happiness -= 1;
      }
      text(' ');
    }
    text('   ');
    if (t.npc.hunger <= 25 && t.npc.hunger >= 11 && s.lossroll <= 1) {
      text(' ');
      if (t.npc.aw >= 45) {
        t.npc.aw -= 1;
      }
      text(' ');
      if (t.npc.aw >= 69 && t.lossroll === 1) {
        t.npc.aw -= 1;
      }
      text(' ');
    }
    text('   ');
    if (t.npc.hunger <= 0 && t.lossroll100 <= 10 && s.diff >= 3 && t.npc.girlid !== 49) {
      text(' ');
      if (t.npc.maxstamina >= 15) {
        t.npc.maxstamina -= 1;
      }
      text(' ');
    }
    text('  ');
    if (t.npc.body <= 2 && t.npc.aw >= 81 && t.lossroll <= 4) {
      t.npc.aw -= 1;
    }
    text('  ');
    if (t.npc.body >= 8 && t.npc.foods <= 2) {
      text(' ');
      if (t.npc.happiness >= 20) {
        t.npc.happiness -= 1;
      }
      text(' ');
      if (t.npc.masterlove >= 30) {
        t.npc.masterlove -= 1;
      }
      text(' ');
      if (t.npc.aw >= 80 && t.lossroll <= 1) {
        t.npc.aw -= 1;
      }
      text(' ');
    }
    text('  ');
    if (t.npc.body >= 2) {
      text(' ');
      t.npc.hunger -= 15;
      text(' ');
    } else if (t.npc.body >= 4) {
      text(' ');
      t.npc.hunger -= 17;
      text(' ');
    } else {
      text(' ');
      t.npc.hunger -= 13;
      text('  ');
    }
    text(' ');
    if (t.npc.hunger < 0) {
      t.npc.hunger = 0;
    }
    text(' ');
    if (s.foodget >= 1) {
      text('  ');
      if (t.npc.bondage <= 0 && t.npc.dayblock !== 25 && t.npc.dayblock !== 26) {
        text(' ');
        if (t.npc.foods === 1) {
          t.rations += 1;
        }
        text(' ');
        if (t.npc.foods === 2) {
          t.rations += 3;
        }
        text(' ');
        if (t.npc.foods === 3) {
          t.rations += 5;
        }
        text('  ');
      }
      text(' ');
      if (s.pantryskill >= 80 && t.rations >= 2) {
        t.rations -= 1;
      }
      text(' ');
      if (s.wrool >= 6 && s.wrooleat === undefined) {
        t.rations -= 3;
        s.wrooleat = true;
        if (s.foodlimit[0] >= 3) {
          s.foodlimit[0] -= 3;
        }
      }
      text(' ');
      t.foodcost = s.foodprice;
      text(' ');
      t.totalcost = t.foodcost * t.rations;
      text(' ');
      if (s.foodlimit[0] <= 0) {
        t.totalcost *= 2;
      }
      text(' ');
      s.lastfood += t.totalcost;
      text(' ');
      if (s.cash >= t.totalcost) {
        text(' ');
        t.feedall = true;
        text(' ');
        s.cash -= t.totalcost;
        text(' ');
        if (t.npc.foods === 1 && t.npc.bondage <= 0 && t.npc.avatarunc !== true) {
          if (t.npc.hunger <= 19) {
            t.npc.hunger = 20;
          }
          if (t.npc.happiness >= 50) {
            t.npc.happiness -= 1;
          }
          if (s.foodlimit[0] >= 1) {
            s.foodlimit[0] -= 1;
          }
        }
        text(' ');
        if (t.npc.foods === 2 && t.npc.bondage <= 0 && t.npc.avatarunc !== true) {
          t.npc.hunger = 50;
          if (s.foodlimit[0] >= 3) {
            s.foodlimit[0] -= 3;
          }
        }
        text(' ');
        if (t.npc.foods === 3 && t.npc.bondage <= 0 && t.npc.avatarunc !== true && t.npc.body >= 4) {
          t.npc.hunger = 85;
          if (s.foodlimit[0] >= 5) {
            s.foodlimit[0] -= 5;
          }
        }
        text(' ');
        if (t.npc.foods === 3 && t.npc.bondage <= 0 && t.npc.avatarunc !== true && t.npc.body === 3) {
          t.npc.hunger = 90;
          if (s.foodlimit[0] >= 5) {
            s.foodlimit[0] -= 5;
          }
        }
        text(' ');
        if (t.npc.foods === 3 && t.npc.bondage <= 0 && t.npc.avatarunc !== true && t.npc.body <= 2) {
          t.npc.hunger = 95;
          if (s.foodlimit[0] >= 5) {
            s.foodlimit[0] -= 5;
          }
        }
        text(' ');
        if (t.npc.body >= 8) {
          t.npc.hunger -= 17;
        }
        text(' ');
      }
      text(' ');
    } else {
      text('  ');
      if (s.wrool >= 6 && s.wrooleat === undefined) {
        s.foodstuff -= 3;
        s.wrooleat = true;
      }
      text(' ');
      if (
        t.npc.foods === 1 &&
        s.foodstuff >= 1 &&
        t.npc.dayblock !== 25 &&
        t.npc.dayblock !== 26 &&
        t.npc.bondage <= 0
      ) {
        t.npc.hunger = 20;
        s.foodstuff -= 1;
        if (t.npc.happiness >= 50) {
          t.npc.happiness -= 1;
        }
      }
      text(' ');
      if (
        t.npc.foods === 2 &&
        s.foodstuff >= 2 &&
        t.npc.dayblock !== 25 &&
        t.npc.dayblock !== 26 &&
        t.npc.bondage <= 0
      ) {
        t.npc.hunger = 50;
        s.foodstuff -= 3;
        if (s.pantryskill >= 80) {
          s.foodstuff += 1;
        }
      }
      text(' ');
      if (
        t.npc.foods === 3 &&
        s.foodstuff >= 4 &&
        t.npc.dayblock !== 25 &&
        t.npc.dayblock !== 26 &&
        t.npc.bondage <= 0 &&
        t.npc.body >= 4
      ) {
        t.npc.hunger = 85;
        s.foodstuff -= 5;
        if (s.pantryskill >= 80) {
          s.foodstuff += 1;
        }
      }
      text(' ');
      if (
        t.npc.foods === 3 &&
        s.foodstuff >= 4 &&
        t.npc.dayblock !== 25 &&
        t.npc.dayblock !== 26 &&
        t.npc.bondage <= 0 &&
        t.npc.body === 3
      ) {
        t.npc.hunger = 90;
        s.foodstuff -= 5;
        if (s.pantryskill >= 80) {
          s.foodstuff += 1;
        }
      }
      text(' ');
      if (
        t.npc.foods === 3 &&
        s.foodstuff >= 4 &&
        t.npc.dayblock !== 25 &&
        t.npc.dayblock !== 26 &&
        t.npc.bondage <= 0 &&
        t.npc.body <= 2
      ) {
        t.npc.hunger = 95;
        s.foodstuff -= 5;
        if (s.pantryskill >= 80) {
          s.foodstuff += 1;
        }
      }
      text(' ');
      if (t.npc.foods >= 1 && s.foodstuff <= 0) {
        s.foodlow = true;
      }
      text(' ');
      if (t.npc.body >= 8) {
        t.npc.hunger -= 17;
      }
      text(' ');
    }
    text('  ');
  }
}
