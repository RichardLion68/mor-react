// Migrated from Twine passage "FacEf" (tags: nobr).
import { either, s, t, text } from '../../api';

export const meta = { name: 'FacEf', tags: ['nobr'] };

export default function p_FacEf() {
  if (t.fact.type === 3 && t.fact.task === 1) {
    text(' ');
    t.fact.gold = 0;
    text(' ');
    t.fact.dura = 0;
    text(' ');
    t.fact.scrap = 0;
    text(' ');
    t.fact.cboards = 0;
    text(' ');
    t.fact.cloth = 0;
    text(' ');
    t.fact.connect = 0;
    text(' ');
    t.fact.swag = 0;
    text(' ');
    t.fact.steel = 0;
    text(' ');
    if (t.fact.other1 >= 100) {
      text(' ');
      t.steel = 0;
      text('  ');
      t.workload = t.fact.other2;
      text(' ');
      t.dics = t.fact.other5;
      text(' ');
      if (t.dics >= 1) {
        t.dics /= t.fact.other2;
      }
      text(' ');
      t.workload *= t.dics;
      text(' ');
      if (t.fact.other4 >= 50) {
        t.workload *= 1.1;
      }
      text(' ');
      if (t.fact.level >= 2) {
        t.workload *= 1.05;
      }
      text(' ');
      if (t.fact.level2 >= 2) {
        t.workload *= 1.05;
      }
      text('  ');
      if (t.workload >= t.fact.other1) {
        t.workload = t.fact.other1;
      }
      text(' ');
      t.dura = t.workload;
      text(' ');
      t.dura *= 0.03;
      text(' ');
      if (t.dura >= 1) {
        t.dura += either(-1, -2, 2, 3, 1, -1, 0, 0);
      }
      text(' ');
      t.connect = t.workload;
      text(' ');
      t.connect *= 0.6;
      text(' ');
      if (t.connect >= 1) {
        t.connect += either(-1, -8, 5, 10, -10, 0, 0, -10, -4);
      }
      text(' ');
      t.scrap = t.workload;
      text(' ');
      t.scrap *= 1.05;
      text(' ');
      if (t.scrap >= 1) {
        t.scrap += either(-1, -10, 20, 5, 10, -10, 0, 0, 30, 20);
      }
      text(' ');
      t.gold = t.workload;
      text(' ');
      t.gold *= 0.01;
      text(' ');
      if (t.gold >= 1) {
        t.gold += either(-1, -1, 5, 5, 0, 0, -2, -2, -2);
      }
      text(' ');
      t.cboards = t.workload;
      text(' ');
      t.cboards *= 0.1;
      text(' ');
      if (t.cboards >= 1) {
        t.cboards += either(-1, -10, 5, 10, -10, 0, 0, -10, -10);
      }
      text(' ');
      t.cloth = t.workload;
      text(' ');
      t.cloth *= 0.5;
      text(' ');
      if (t.cloth >= 1) {
        t.cloth += either(-1, -10, 5, 6, -10, 0, 0, -3, -4);
      }
      text('  ');
      if (t.fact.other4 >= 60 && t.fact.other4 <= 89) {
        text(' ');
        t.gold *= 1.005;
        text(' ');
        t.dura *= 1.008;
        text(' ');
        t.scrap *= 1.08;
        text(' ');
        t.connect *= 1.04;
        text(' ');
        t.cloth *= 1.05;
        text(' ');
        t.cboards *= 1.02;
        text(' ');
      }
      text(' ');
      if (t.fact.other4 >= 90 && t.fact.other4 <= 119) {
        text(' ');
        t.gold *= 1.015;
        text(' ');
        t.dura *= 1.015;
        text(' ');
        t.scrap *= 1.12;
        text(' ');
        t.connect *= 1.14;
        text(' ');
        t.cloth *= 1.1;
        text(' ');
        t.cboards *= 1.05;
        text(' ');
      }
      text(' ');
      if (t.fact.other4 >= 120) {
        text(' ');
        t.gold *= 1.02;
        text(' ');
        t.dura *= 1.02;
        text(' ');
        t.scrap *= 1.2;
        text(' ');
        t.connect *= 1.2;
        text(' ');
        t.cloth *= 1.15;
        text(' ');
        t.cboards *= 1.1;
        text(' ');
      }
      text(' ');
      t.dura = Math.round(t.dura);
      text(' ');
      t.connect = Math.round(t.connect);
      text(' ');
      t.scrap = Math.round(t.scrap);
      text(' ');
      t.gold = Math.round(t.gold);
      text(' ');
      t.cboards = Math.round(t.cboards);
      text(' ');
      t.cloth = Math.round(t.cloth);
      text(' ');
      t.workload = Math.round(t.workload);
      text('  ');
      if (t.fact.setting1 === 1 && t.scrap >= 5) {
        text(' ');
        t.steel = t.scrap;
        text(' ');
        t.steel *= 0.25;
        text(' ');
        s.repairfester += 2;
        text(' ');
        t.steel = Math.round(t.steel);
        text(' ');
        t.scrap = 0;
        text(' ');
      }
      text('  ');
      if (t.fact.setting2 === 1 && t.cboards >= 10) {
        text(' ');
        t.cboards *= 0.1;
        text(' ');
        t.gold += t.cboards;
        text(' ');
        s.repairfester += 2;
        text(' ');
        t.gold = Math.round(t.gold);
        text(' ');
        t.cboards = 0;
        text(' ');
      }
      text(' ');
      if (t.steel < 0) {
        t.steel = 0;
      }
      text(' ');
      if (t.connect < 0) {
        t.connect = 0;
      }
      text(' ');
      if (t.dura < 0) {
        t.dura = 0;
      }
      text(' ');
      if (t.scrap < 0) {
        t.scrap = 0;
      }
      text(' ');
      if (t.gold < 0) {
        t.gold = 0;
      }
      text(' ');
      if (t.cboards < 0) {
        t.cboards = 0;
      }
      text(' ');
      if (t.cloth < 0) {
        t.cloth = 0;
      }
      text(' ');
      if (t.steel >= 0) {
        s.steel += t.steel;
      }
      text(' ');
      if (t.dura >= 0) {
        s.durasteel += t.dura;
      }
      text(' ');
      if (t.connect >= 0) {
        s.connect += t.connect;
      }
      text(' ');
      if (t.scrap >= 0) {
        s.scrap += t.scrap;
      }
      text(' ');
      if (t.gold >= 0) {
        s.gold += t.gold;
      }
      text(' ');
      if (t.cboards >= 0) {
        s.cboards += t.cboards;
      }
      text(' ');
      if (t.cloth >= 0) {
        s.cloth += t.cloth;
      }
      text('  ');
      t.fact.other1 -= t.workload;
      text('  ');
    }
    text(' ');
    if (t.workload >= 0) {
      text(' ');
      t.fact.gold = t.gold;
      text(' ');
      t.fact.dura = t.dura;
      text(' ');
      t.fact.scrap = t.scrap;
      text(' ');
      t.fact.cboards = t.cboards;
      text(' ');
      t.fact.cloth = t.cloth;
      text(' ');
      t.fact.connect = t.connect;
      text(' ');
      t.fact.swag = t.workload;
      text(' ');
      t.fact.steel = t.steel;
      text(' ');
      t.fact.gold2 += t.gold;
      text(' ');
      t.fact.dura2 += t.dura;
      text(' ');
      t.fact.scrap2 += t.scrap;
      text(' ');
      t.fact.cboards2 += t.cboards;
      text(' ');
      t.fact.cloth2 += t.cloth;
      text(' ');
      t.fact.connect2 += t.connect;
      text(' ');
      t.fact.swag2 += t.workload;
      text(' ');
      t.fact.steel2 += t.steel;
      text(' ');
    }
    text('  ');
    if (t.fact.other1 < 0) {
      t.fact.other1 = 0;
    }
    text(' ');
  }
  if (t.fact.type === 3 && t.fact.task === 2) {
    text('  ');
    if (t.fact.focus === 0) {
      text(' ');
      t.finalass = t.fact.other2;
      text(' ');
      t.finalass += t.fact.other2;
      text(' ');
      t.dic = t.fact.other5;
      text(' ');
      t.dicver = t.fact.other2;
      text(' ');
      t.dictest1 = t.dic;
      text(' ');
      if (t.dic >= 1 && t.dicver >= 1) {
        text(' ');
        t.dic /= t.dicver;
        text(' ');
      }
      text(' ');
      t.finalass *= t.dic;
      text('  ');
      if (t.fact.level === 1) {
        t.finalass *= 1.46;
      }
      text(' ');
      if (t.fact.level === 2) {
        t.finalass *= 2.06;
      }
      text(' ');
      if (t.fact.level === 3) {
        t.finalass *= 2.66;
      }
      text('  ');
      if (t.fact.level2 === 1) {
        t.finalass *= 1.16;
      }
      text(' ');
      if (t.fact.level2 === 2) {
        t.finalass *= 1.5;
      }
      text(' ');
      if (t.fact.level2 === 3) {
        t.finalass *= 2.46;
      }
      text('  ');
      if (t.fact.other4 <= 19) {
        t.finalass *= 0.85;
      }
      text(' ');
      if (t.fact.other4 >= 30) {
        t.finalass += t.fact.other2;
      }
      text(' ');
      if (t.fact.other4 >= 60) {
        t.finalass *= 1.05;
      }
      text(' ');
      if (t.fact.other4 >= 90) {
        t.finalass *= 1.06;
      }
      text(' ');
      if (t.fact.other4 >= 120) {
        t.finalass *= 1.07;
      }
      text('  ');
      if (s.ownfusion >= 1 && t.finalass >= 100) {
        text(' ');
        t.finalass *= 1.15;
        text(' ');
      }
      text('  ');
      if (s.back_bus >= 3 && t.finalass >= 100) {
        text(' ');
        t.finalass *= 1.1;
        text(' ');
      }
      text(' ');
      if (s.workfester >= 100) {
        t.finalass *= 1.05;
      }
      text(' ');
      if (s.repairfester >= 100 && s.repairfester <= 199) {
        t.finalass *= 0.95;
      }
      text(' ');
      if (s.repairfester >= 200) {
        t.finalass *= 0.85;
      }
      text(' ');
      t.finalass = Math.round(t.finalass);
      text(' ');
      if (t.finalass < 0) {
        t.finalass = 0;
      }
      text('  ');
      t.fact.other6 += t.finalass;
      text('  ');
      if (t.fact.other4 >= 50 && t.fact.level2 >= 2) {
        text(' ');
        t.finalad = t.finalass;
        text(' ');
        t.finalad /= 10;
        text(' ');
        if (t.fact.level2 >= 3) {
          t.finalad += 5;
        }
        text(' ');
        if (t.fact.other4 >= 80) {
          t.finalad *= 1.02;
        }
        text('  ');
        t.finalad = Math.round(t.finalad);
        text('  ');
        t.fact.other7 += t.finalad;
        text(' ');
      }
      text('  ');
      if (t.fact.other1 < 0) {
        t.fact.other1 = 0;
      }
      text(' ');
    }
    text('  ');
  }
  if (t.fact.type === 3 && t.fact.task === 3) {
    text('  ');
    t.income2 = t.fact.other2 * 10;
    text(' ');
    if (t.fact.other1 >= 1) {
      t.income2 *= 3;
    }
    text(' ');
    if (t.fact.other3 >= 1) {
      t.income2 *= 3;
    }
    text(' ');
    if (t.fact.other4 >= 50) {
      t.income2 *= 2;
    }
    text(' ');
    if (t.fact.level === 1) {
      t.income2 *= 1.56;
    }
    text(' ');
    if (t.fact.level >= 2) {
      t.income2 *= 2.56;
    }
    text(' ');
    if (t.fact.level2 === 1) {
      t.income2 *= 1.56;
    }
    text(' ');
    if (t.fact.level2 === 2) {
      t.income2 *= 2.56;
    }
    text(' ');
    if (t.fact.level2 === 3) {
      t.income2 *= 3.9;
    }
    text(' ');
    if (t.fact.level2 >= 4) {
      t.income2 *= 6.95;
    }
    text('  ');
    if (t.fact.other1 >= 1 && t.fact.other2 >= 1) {
      t.fact.other1 -= either(20, 25, 25, 25, 11, 14, 20, 5, 10, 5, 5, 40, 12, 2, 2, 5, 1, 5, 20, 25, 25, 25, 70);
    }
    text(' ');
    if (t.income2 >= 50) {
      text(' ');
      t.income2 *= 0.05;
      text(' ');
      t.fact.other1 -= t.income2;
      text(' ');
    }
    text('  ');
    if (t.fact.other1 < 0) {
      t.fact.other1 = 0;
    }
    text(' ');
    t.fact.other1 = Math.round(t.fact.other1);
    text('  ');
  }
}
