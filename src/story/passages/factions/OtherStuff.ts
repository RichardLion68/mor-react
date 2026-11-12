// Migrated from Twine passage "OtherStuff" (tags: nobr).
import { include, s, t, text, values } from '../../api';

export const meta = { name: 'OtherStuff', tags: ['nobr'] };

export default function p_OtherStuff() {
  if (s.mch !== undefined) {
    text(' ');
    s.bfactories = 0;
    text(' ');
    s.totfact = 0;
    text(' ');
    if (s.mch.yardslot1.type === 3) {
      text(' ');
      t.fact = s.mch.yardslot1;
      text(' ');
      include('FacEf');
      text(' ');
      s.bfactories += 1;
      text(' ');
      s.totfact += 1;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot2.type === 3) {
      text(' ');
      t.fact = s.mch.yardslot2;
      text(' ');
      include('FacEf');
      text(' ');
      s.bfactories += 1;
      text(' ');
      s.totfact += 1;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot3.type === 3) {
      text(' ');
      t.fact = s.mch.yardslot3;
      text(' ');
      include('FacEf');
      text(' ');
      s.bfactories += 1;
      text(' ');
      s.totfact += 1;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot4.type === 3) {
      text(' ');
      t.fact = s.mch.yardslot4;
      text(' ');
      include('FacEf');
      text(' ');
      s.bfactories += 1;
      text(' ');
      s.totfact += 1;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot7.type === 3) {
      text(' ');
      t.fact = s.mch.yardslot7;
      text(' ');
      include('FacEf');
      text(' ');
      s.totfact += 1;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot8.type === 3) {
      text(' ');
      t.fact = s.mch.yardslot8;
      text(' ');
      include('FacEf');
      text(' ');
      s.totfact += 1;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot1.type === 5) {
      text(' ');
      t.stable = s.mch.yardslot1;
      text(' ');
      include('StableEf');
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot2.type === 5) {
      text(' ');
      t.stable = s.mch.yardslot2;
      text(' ');
      include('StableEf');
      text(' ');
    }
    text('   ');
    if (s.mch.liveroom.level >= 0) {
      text(' ');
      s.goodfester += s.mch.liveroom.level;
      text(' ');
    }
    text(' ');
    if (s.mch.liveroom.furn10 >= 3) {
      text(' ');
      s.goodfester += 1;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.foodget >= 1) {
    text('  ');
    t.rations = 0;
    text(' ');
    if (s.onlyonce === undefined) {
      text('  ');
      if (s.foodm === 1) {
        t.rations += 1;
      }
      text(' ');
      if (s.foodm === 2) {
        t.rations += 3;
      }
      text(' ');
      if (s.foodm === 3) {
        t.rations += 6;
      }
      text(' ');
      if (s.mctraitglut >= 75 && s.foodm >= 1) {
        t.rations += 2;
      }
      text(' ');
      if (s.mctraitmountain >= 51 && s.foodm >= 1) {
        t.rations += 3;
      }
      text(' ');
    }
    text(' ');
    t.foodcost = s.foodprice;
    text(' ');
    t.totalcost = t.foodcost * t.rations;
    text(' ');
    if (s.cash >= t.totalcost) {
      text(' ');
      s.cash -= t.totalcost;
      text(' ');
      if (s.foodm === 1) {
        s.masterhunger = 20;
      }
      text(' ');
      if (s.foodm === 2) {
        s.masterhunger = 50;
      }
      text(' ');
      if (s.foodm === 3) {
        s.masterhunger = 80;
      }
      text(' ');
    }
    text(' ');
  } else {
    text(' ');
    if (s.foodm === 1 && s.foodstuff >= 1) {
      s.masterhunger = 20;
      s.foodstuff -= 1;
    }
    text(' ');
    if (s.foodm === 2 && s.foodstuff >= 2) {
      s.foodstuff -= 3;
      s.masterhunger = 50;
      if (s.pantryskill >= 80) {
        s.foodstuff += 1;
      }
    }
    text(' ');
    if (s.foodm === 3 && s.foodstuff >= 4) {
      s.foodstuff -= 6;
      s.masterhunger = 80;
      if (s.pantryskill >= 80) {
        s.foodstuff += 1;
      }
    }
    text(' ');
    if (s.mctraitglut >= 75 && s.foodm >= 1 && s.foodstuff >= 1) {
      s.foodstuff -= 2;
    }
    text(' ');
    if (s.mctraitmountain >= 51 && s.foodm >= 1 && s.foodstuff >= 1) {
      s.foodstuff -= 3;
    }
    text(' ');
    if (s.foodstuff < 0) {
      s.foodstuff = 0;
    }
    text(' ');
  }
  text(' ');
  if (s.nursery === undefined && s.ver >= 10830) {
    text(' ');
    s.nursery = {
      slot1: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot2: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot3: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot4: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot5: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot6: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot7: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot8: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot9: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot10: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot11: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot12: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot13: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot14: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot15: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot16: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot17: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot18: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        age: 0,
        mother: 'Girl',
        father: 'Someone',
      },
    };
    text(' ');
  }
  text('  ');
  t.nursefood = 0;
  text(' ');
  for (t.nurseat of values(s.nursery)) {
    text(' ');
    if (t.nurseat.state >= 1) {
      text(' ');
      t.nursefood += 1;
      text(' ');
    }
    text(' ');
  }
  if (s.foodget >= 1) {
    text(' ');
    t.foodcost = s.foodprice;
    text(' ');
    t.totalcost = t.foodcost * t.nursefood;
    text(' ');
    if (s.cash >= t.totalcost) {
      text(' ');
      s.cash -= t.totalcost;
      text(' ');
    }
    text(' ');
  } else {
    text('  ');
    if (t.nursefood >= 1 && s.foodstuff >= 1) {
      text(' ');
      s.foodstuff -= t.nursefood;
      text(' ');
    }
    text(' ');
  }
  if (s.mch !== undefined) {
    text(' ');
    if (s.mch.yardslot1.type === 1 && s.goodfester <= 79) {
      s.goodfester += 1;
    }
    text(' ');
    if (s.mch.yardslot1.type === 1 && s.mch.yardslot1.level >= 2 && s.goodfester <= 79) {
      s.goodfester += 3;
    }
    text(' ');
  }
}
