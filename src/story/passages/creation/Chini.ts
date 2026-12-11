// Migrated from Twine passage "Chini" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'Chini', tags: ['nobr'] };

export default function p_Chini() {
  if (s.postcre === 1) {
    s.crepoints = 100;
    s.postcre = 2;
  }
  t.enhanced = s.enhanced;
  if (s.traits === undefined) {
    text(' ');
    if (s.crepoints === undefined && s.postcre === undefined) {
      s.crepoints = 280;
    }
    text(' ');
    s.mastertitle = 0;
    text(' ');
    if (s.postcre === undefined) {
      text(' ');
      s.masterage = 30;
      text(' ');
      s.cash = 300;
      text(' ');
      s.credit = 100;
      text(' ');
    }
    text(' ');
    s.back_doc = 0;
    text(' ');
    s.back_aca = 0;
    text(' ');
    s.back_hunt = 0;
    text(' ');
    s.back_sold = 0;
    text(' ');
    s.back_jack = 0;
    text(' ');
    s.back_slave = 0;
    text(' ');
    s.back_bus = 0;
    text(' ');
    s.back_spy = 0;
    text('  ');
    s.masterstrength_at = 0;
    text(' ');
    s.masterdex_at = 0;
    text(' ');
    s.manipulate_at = 0;
    text(' ');
    s.masterstamina_at = 0;
    text(' ');
    s.masterwill_at = 0;
    text(' ');
    s.masterhealth_at = 0;
    text(' ');
    s.mastermaxhealth_at = 0;
    text(' ');
    s.mastercharm_at = 0;
    text(' ');
    s.masterint_at = 0;
    text(' ');
    s.masterage_at = 0;
    text(' ');
    s.aca_at = 0;
    text(' ');
    s.tech_at = 0;
    text(' ');
    s.melee_at = 0;
    text(' ');
    s.ranged_at = 0;
    text(' ');
    s.survival_at = 0;
    text(' ');
    s.medicine_at = 0;
    text(' ');
    s.performance_at = 0;
    text(' ');
    s.masterstealth_at = 0;
    text(' ');
    s.occult_at = 0;
    text(' ');
    s.gambling_at = 0;
    text(' ');
    s.fuckskill_at = 0;
    text(' ');
    s.kisskill_at = 0;
    text(' ');
    s.lickskill_at = 0;
    text(' ');
    s.bondskill_at = 0;
    text(' ');
    s.whipskill_at = 0;
    text(' ');
    s.blacksmith_at = 0;
    text(' ');
    s.artisan_at = 0;
    text(' ');
    s.occult_at = 0;
    text(' ');
    s.masterbeauty_at = 0;
    text(' ');
    s.traits = {
      t1: { state: 0 },
      t2: { state: 0 },
      t3: { state: 0 },
      t4: { state: 0 },
      t5: { state: 0 },
      t6: { state: 0 },
      t7: { state: 0 },
      t8: { state: 0 },
      t9: { state: 0 },
      t10: { state: 0 },
      t11: { state: 0 },
      t12: { state: 0 },
      t13: { state: 0 },
      t14: { state: 0 },
      t15: { state: 0 },
      t16: { state: 0 },
      t17: { state: 0 },
      t18: { state: 0 },
      t19: { state: 0 },
      t20: { state: 0 },
      t21: { state: 0 },
      t22: { state: 0 },
      t23: { state: 0 },
      t24: { state: 0 },
      t25: { state: 0 },
      t26: { state: 0 },
      t27: { state: 0 },
      t28: { state: 0 },
      t29: { state: 0 },
      t30: { state: 0 },
      t31: { state: 0 },
      t32: { state: 0 },
      t33: { state: 0 },
      t34: { state: 0 },
      t35: { state: 0 },
      t36: { state: 0 },
      t37: { state: 0 },
      t38: { state: 0 },
      t39: { state: 0 },
      t40: { state: 0 },
      t41: { state: 0 },
      t42: { state: 0 },
      t43: { state: 0 },
      t44: { state: 0 },
      t45: { state: 0 },
      t46: { state: 0 },
      t47: { state: 0 },
      t48: { state: 0 },
      t49: { state: 0 },
      t50: { state: 0 },
      t51: { state: 0 },
      t52: { state: 0 },
      t53: { state: 0 },
      t54: { state: 0 },
      t55: { state: 0 },
      t56: { state: 0 },
      t57: { state: 0 },
      t58: { state: 0 },
      t59: { state: 0 },
      t60: { state: 0 },
      t61: { state: 0 },
      t62: { state: 0 },
      t63: { state: 0 },
      t64: { state: 0 },
      t65: { state: 0 },
      t66: { state: 0 },
      t100: { state: 0 },
      t101: { state: 0 },
      t102: { state: 0 },
      t103: { state: 0 },
      t104: { state: 0 },
      t105: { state: 0 },
      t106: { state: 0 },
      t107: { state: 0 },
      t108: { state: 0 },
    };
    text(' ');
  }
  if (s.creastart === 1) {
    text(' ');
    s.back_sold = 3;
    text(' ');
    s.traits.t3.state = 1;
    text(' ');
    s.masterdex_at = 10;
    text(' ');
    s.manipulate_at = 10;
    text(' ');
    s.masterwill_at = 10;
    text(' ');
  }
  if (s.creastart === 2) {
    text(' ');
    s.back_sold = 2;
    text(' ');
    s.back_hunt = 2;
    text(' ');
    s.traits.t12.state = 1;
    text(' ');
    s.manipulate_at = 20;
    text(' ');
    s.masterint_at = 15;
    text(' ');
    s.masterwill_at = 10;
    text(' ');
  }
  if (s.creastart === 3) {
    text(' ');
    s.back_sold = 1;
    text(' ');
    s.back_hunt = 1;
    text(' ');
    s.back_aca = 2;
    text(' ');
    s.traits.t7.state = 1;
    text(' ');
    s.traits.t14.state = 1;
    text(' ');
    s.traits.t17.state = 1;
    text(' ');
    s.masterstrength_at = 10;
    text(' ');
    s.masterstamina_at = 15;
    text(' ');
    s.masterdex_at = 5;
    text(' ');
    s.manipulate_at = 20;
    text(' ');
    s.mastercharm_at = 25;
    text(' ');
    s.masterint_at = 20;
    text(' ');
    s.masterwill_at = 20;
    text(' ');
  }
  if (s.creastart === 4) {
    text(' ');
    s.back_doc = 1;
    text(' ');
    s.back_aca = 3;
    text(' ');
    s.traits.t2.state = 1;
    text(' ');
    s.traits.t14.state = 1;
    text(' ');
    s.masterint_at = 20;
    text(' ');
    s.masterwill_at = 5;
    text(' ');
    s.manipulate_at = 5;
    text(' ');
  }
  if (s.creastart === 5) {
    text(' ');
    s.back_bus = 3;
    text(' ');
    s.traits.t7.state = 1;
    text(' ');
    s.traits.t3.state = 1;
    text(' ');
    s.traits.t17.state = 1;
    text(' ');
    s.traits.t24.state = 1;
    text(' ');
    s.masterint_at = 20;
    text(' ');
    s.manipulate_at = 15;
    text(' ');
    s.gambling_at = 10;
    text(' ');
    s.mastercharm_at = 10;
    text(' ');
  }
  if (s.creastart === 6) {
    text(' ');
    s.back_slave = 3;
    text(' ');
    s.back_sold = 1;
    text(' ');
    s.traits.t16.state = 1;
    text(' ');
    s.traits.t9.state = 1;
    text(' ');
    s.traits.t10.state = 1;
    text(' ');
    s.traits.t15.state = 1;
    text(' ');
    s.masterwill_at = 15;
    text(' ');
    s.masterint_at = 5;
    text(' ');
  }
  if (s.creastart >= 1) {
    text(' ');
    s.crepage = 4;
    text(' ');
    s.changename = true;
    text(' ');
    delete s.creastart;
    text(' ');
    s.crepoints = 0;
    text(' ');
  }
  if (s.cheatt === true && s.state === 0) {
    text(' ');
    s.crepoints = 2000;
    text(' ');
    delete s.cheatt;
    text(' ');
  }
  t.lvl1 = 0;
  t.lvl2 = 0;
  t.lvl3 = 0;
  if (s.back_doc === 1) {
    t.lvl1 += 20;
  }
  if (s.back_aca === 1) {
    t.lvl1 += 20;
  }
  if (s.back_hunt === 1) {
    t.lvl1 += 20;
  }
  if (s.back_sold === 1) {
    t.lvl1 += 20;
  }
  if (s.back_jack === 1) {
    t.lvl1 += 20;
  }
  if (s.back_slave === 1) {
    t.lvl1 += 20;
  }
  if (s.back_bus === 1) {
    t.lvl1 += 20;
  }
  if (s.back_spy === 1) {
    t.lvl1 += 20;
  }
  if (s.back_doc === 2) {
    t.lvl2 += 80;
  }
  if (s.back_aca === 2) {
    t.lvl2 += 80;
  }
  if (s.back_hunt === 2) {
    t.lvl2 += 80;
  }
  if (s.back_sold === 2) {
    t.lvl2 += 80;
  }
  if (s.back_jack === 2) {
    t.lvl2 += 80;
  }
  if (s.back_slave === 2) {
    t.lvl2 += 80;
  }
  if (s.back_bus === 2) {
    t.lvl2 += 80;
  }
  if (s.back_spy === 2) {
    t.lvl2 += 80;
  }
  if (s.back_doc === 3) {
    t.lvl3 += 200;
  }
  if (s.back_aca === 3) {
    t.lvl3 += 200;
  }
  if (s.back_hunt === 3) {
    t.lvl3 += 200;
  }
  if (s.back_sold === 3) {
    t.lvl3 += 200;
  }
  if (s.back_jack === 3) {
    t.lvl3 += 200;
  }
  if (s.back_slave === 3) {
    t.lvl3 += 200;
  }
  if (s.back_bus === 3) {
    t.lvl3 += 200;
  }
  if (s.back_spy === 3) {
    t.lvl3 += 200;
  }
  if (s.clearallclass === true) {
    text(' ');
    s.crepoints += t.lvl1;
    text(' ');
    s.crepoints += t.lvl2;
    text(' ');
    s.crepoints += t.lvl3;
    text(' ');
    s.cash_cr = 0;
    text(' ');
    s.credit_cr = 0;
    text(' ');
    s.mastertitle = 0;
    text(' ');
    s.back_doc = 0;
    text(' ');
    s.back_aca = 0;
    text(' ');
    s.back_hunt = 0;
    text(' ');
    s.back_sold = 0;
    text(' ');
    s.back_jack = 0;
    text(' ');
    s.back_slave = 0;
    text(' ');
    s.back_bus = 0;
    text(' ');
    s.back_spy = 0;
    text(' ');
    delete s.clearallclass;
    text(' ');
  }
  delete s.backsold;
  delete s.backdoc;
  delete s.backslave;
  if (s.masterbeauty === undefined) {
    s.masterbeauty = 35;
  }
  if (s.postcre === undefined) {
    text(' ');
    s.cash = 300;
    text(' ');
    s.credit = 100;
    text(' ');
    s.aca_work = 0;
    text(' ');
    s.aca_disp = 0;
    text(' ');
    s.masterstrength = 25;
    text(' ');
    s.masterdex = 25;
    text(' ');
    s.manipulate = 15;
    text(' ');
    s.masterstamina = 25;
    text(' ');
    s.masterwill = 25;
    text(' ');
    s.masterhealth = 100;
    text(' ');
    s.mastermaxhealth = 100;
    text(' ');
    s.mastercharm = 25;
    text(' ');
    s.masterint = 25;
    text(' ');
    s.masterbeauty = 35;
    text(' ');
    s.masterbeautycap = 90;
    text(' ');
    s.aca = 10;
    text(' ');
    s.tech = 10;
    text(' ');
    s.melee = 10;
    text(' ');
    s.ranged = 25;
    text(' ');
    s.survival = 10;
    text(' ');
    s.medicine = 10;
    text(' ');
    s.performance = 10;
    text(' ');
    s.masterstealth = 10;
    text(' ');
    s.gambling = 10;
    text(' ');
    s.fuckskill = 20;
    text(' ');
    s.kisskill = 10;
    text(' ');
    s.lickskill = 10;
    text(' ');
    s.bondskill = 10;
    text(' ');
    s.whipskill = 10;
    text(' ');
    s.blacksmith = 10;
    text(' ');
    s.artisan = 10;
    text(' ');
    s.stealth = 10;
    text(' ');
    s.occult = 0;
    text(' ');
  }
  s.ownrifle_cr = 0;
  s.a306_cr = 0;
  s.a556_cr = 0;
  s.ownautorifle_cr = 0;
  s.owncombat_cr = false;
  s.ownslcombat_cr = 0;
  s.ownstimb_cr = 0;
  s.owndoctor_cr = 0;
  s.masterstamina_cr = 0;
  s.masterbeauty_cr = 0;
  s.masterstrength_cr = 0;
  s.masterdex_cr = 0;
  s.masterint_cr = 0;
  s.masterwill_cr = 0;
  s.aca_cr = 0;
  s.medicine_cr = 0;
  s.tech_cr = 0;
  s.occult_cr = 0;
  s.melee_cr = 0;
  s.ranged_cr = 0;
  s.masterstealth_cr = 0;
  s.survival_cr = 0;
  s.gambling_cr = 0;
  s.performance_cr = 0;
  s.artisan_cr = 0;
  s.blacksmith_cr = 0;
  s.manipulate_cr = 0;
  s.mastercharm_cr = 0;
  s.fuckskill_cr = 0;
  s.kisskill_cr = 0;
  s.lickskill_cr = 0;
  s.bondskill_cr = 0;
  s.whipskill_cr = 0;
  s.credit_cr = 0;
  s.cash_cr = 0;
  s.masterstamina_cr += s.masterstamina_at;
  s.masterstrength_cr += s.masterstrength_at;
  s.masterdex_cr += s.masterdex_at;
  s.masterint_cr += s.masterint_at;
  s.masterwill_cr += s.masterwill_at;
  s.masterbeauty_cr += s.masterbeauty_at;
  s.aca_cr += s.aca_at;
  s.medicine_cr += s.medicine_at;
  s.tech_cr += s.tech_at;
  s.occult_cr += s.occult_at;
  s.melee_cr += s.melee_at;
  s.ranged_cr += s.ranged_at;
  s.masterstealth_cr += s.masterstealth_at;
  s.survival_cr += s.survival_at;
  s.gambling_cr += s.gambling_at;
  s.performance_cr += s.performance_at;
  s.artisan_cr += s.artisan_at;
  s.blacksmith_cr += s.blacksmith_at;
  s.manipulate_cr += s.manipulate_at;
  s.mastercharm_cr += s.mastercharm_at;
  s.fuckskill_cr += s.fuckskill_at;
  s.kisskill_cr += s.kisskill_at;
  s.lickskill_cr += s.lickskill_at;
  s.bondskill_cr += s.bondskill_at;
  s.whipskill_cr += s.whipskill_at;
  t.traitat = 0;
  if (s.traits.t1.state >= 1) {
    s.mctraitat = 100;
    s.masterbeautycap = 120;
  } else {
    delete s.mctraitat;
    s.masterbeautycap = 90;
  }
  if (s.traits.t2.state >= 1) {
    s.masterint_cr += 10;
    s.mctraitbrain = 100;
    t.traitat += 1;
    t.traitint = true;
  } else {
    delete s.mctraitbrain;
  }
  if (s.traits.t3.state >= 1) {
    s.mctraitcrack = 100;
    t.traitat += 1;
    t.traitranged += 1;
  } else {
    delete s.mctraitcrack;
  }
  if (s.traits.t4.state >= 1) {
    s.mctraitcraft = 99;
    s.blacksmith_cr += 10;
    s.artisan_cr += 10;
  } else {
    delete s.mctraitcraft;
  }
  if (s.traits.t5.state >= 1) {
    s.mctraitdead = 100;
    t.traitat += 1;
    t.traitmelee = true;
  } else {
    delete s.mctraitdead;
  }
  if (s.traits.t6.state >= 1) {
    s.mctraitdis = 100;
  } else {
    delete s.mctraitdis;
  }
  if (s.traits.t7.state >= 1) {
    s.mctraiten = 100;
    s.upact = 4;
    text(' ');
  } else {
    delete s.mctraiten;
  }
  if (s.traits.t8.state >= 1) {
    s.mctraitgun = 100;
  } else {
    delete s.mctraitgun;
  }
  if (s.traits.t9.state >= 1) {
    s.cock = 3;
  } else {
    s.cock = 1;
  }
  if (s.traits.t10.state >= 1) {
    s.load = 3;
  } else {
    s.load = 1;
  }
  if (s.traits.t11.state >= 1) {
    s.mctraittech = 100;
    s.ownhandcomp2 = 1;
    t.traitat += 1;
  } else {
    delete s.mctraittech;
    s.ownhandcomp2 = 0;
  }
  if (s.traits.t12.state >= 1) {
    s.mctraittough = 100;
  } else {
    delete s.mctraittough;
  }
  if (s.traits.t13.state >= 1) {
    s.mctraitpreach = 100;
  } else {
    delete s.mctraitpreach;
  }
  if (s.traits.t14.state >= 1) {
    s.ranged_cr += 10;
    s.ownrifle_cr = 1;
    s.a306_cr = 50;
  }
  if (s.traits.t15.state >= 1) {
    s.mctraitman = 100;
  } else {
    delete s.mctraitman;
  }
  if (s.traits.t16.state >= 1) {
    s.teeny = 1;
  } else {
    delete s.teeny;
  }
  if (s.traits.t17.state >= 1) {
    s.retainer = 1;
    s.cash_cr += 5000;
  } else {
    s.retainer = 0;
  }
  if (s.traits.t18.state >= 1) {
    s.mctraitwild = 100;
  } else {
    delete s.mctraitwild;
  }
  if (s.traits.t19.state >= 1) {
    s.mctraitparty = 100;
    s.kisskill_cr += 15;
  } else {
    delete s.mctraitparty;
  }
  if (s.traits.t20.state >= 1) {
    s.masterstamina_cr += 10;
    s.masterstrength_cr += 5;
    s.masterdex_cr += 5;
    s.melee_cr += 5;
    s.mctraitz = 100;
  } else {
    delete s.mctraitz;
  }
  if (s.traits.t21.state >= 1) {
    s.mctraitfilth = 100;
  } else {
    delete s.mctraitfilth;
  }
  if (s.traits.t22.state >= 1) {
    s.mctraitsight = 100;
  } else {
    delete s.mctraitsight;
  }
  if (s.traits.t23.state >= 1) {
    s.mctraitdebt = 25000;
  } else {
    delete s.mctraitdebt;
  }
  if (s.traits.t24.state >= 1) {
    s.mctraitglut = 100;
  } else {
    delete s.mctraitglut;
  }
  if (s.traits.t25.state >= 1) {
    s.mctraitlimp = 100;
    s.masterdex_cr -= 5;
  } else {
    delete s.mctraitlimp;
  }
  if (s.traits.t26.state >= 1) {
    s.mctraitpac = 100;
  } else {
    delete s.mctraitpac;
  }
  if (s.traits.t27.state >= 1) {
    s.mctraitstiff = 100;
  } else {
    delete s.mctraitstiff;
  }
  if (s.traits.t28.state >= 1) {
    s.mctraitjinx = 100;
  } else {
    delete s.mctraitjinx;
  }
  if (s.traits.t29.state >= 1) {
    s.mctraitwb = 100;
  } else {
    delete s.mctraitwb;
  }
  if (s.traits.t30.state >= 1) {
    s.mctraitww = 100;
  } else {
    delete s.mctraitww;
  }
  if (s.traits.t31.state >= 1) {
    s.masterstamina_cr += 30;
    s.masterstrength_cr += 30;
    s.masterdex_cr += 30;
    s.melee_cr += 15;
  }
  if (s.traits.t32.state >= 1) {
    s.masterstamina_cr += 10;
    s.masterstrength_cr += 10;
    s.masterdex_cr += 10;
    s.melee_cr += 10;
    s.ranged_cr += 10;
    s.masterint_cr += 10;
    s.masterwill_cr += 10;
    s.melee_cr += 10;
    s.manipulate_cr += 10;
    s.gambling_cr += 10;
    s.aca_cr += 10;
    s.medicine_cr += 10;
    s.tech_cr += 10;
    s.mastercharm_cr += 10;
  }
  if (s.traits.t33.state >= 1) {
    s.s3 = 1;
  } else {
    delete s.s3;
  }
  if (s.traits.t34.state >= 1) {
    s.enstart = 2;
  } else {
    delete s.enstart;
  }
  if (s.traits.t35.state >= 1) {
    s.cash_cr += 750000;
  }
  if (s.traits.t36.state >= 1) {
    s.owcoil = 1;
  } else {
    delete s.owcoil;
  }
  if (s.traits.t37.state >= 1) {
    s.owgs = 1;
  } else {
    delete s.owgs;
  }
  if (s.traits.t38.state >= 1) {
    s.owbooks = 1;
  } else {
    delete s.owbooks;
  }
  if (s.traits.t39.state >= 1) {
    s.owdur = 1;
  } else {
    delete s.owdur;
  }
  if (s.traits.t40.state >= 1) {
    s.credit_cr += 25000;
  }
  if (s.traits.t41.state >= 1) {
    s.backslave = 1;
  } else {
    delete s.backslave;
  }
  if (s.traits.t42.state >= 1) {
    s.mctraitmountain = 100;
  } else {
    delete s.mctraitmountain;
  }
  if (s.traits.t43.state >= 1) {
    s.owntav = 100;
  } else {
    delete s.owntav;
  }
  if (s.traits.t44.state >= 1) {
    s.mctraitmentor = 100;
  } else {
    delete s.mctraitmentor;
  }
  if (s.traits.t45.state >= 1) {
    s.occult_cr += 10;
  }
  if (s.traits.t46.state >= 1) {
    s.mctraittask = 100;
  } else {
    delete s.mctraittask;
  }
  if (s.traits.t47.state >= 1) {
    s.mctraitpin = 100;
    s.kingpin = true;
  } else {
    delete s.mctraitpin;
    delete s.kingpin;
  }
  if (s.traits.t48.state >= 1) {
    s.ownchems = 100;
    s.medicine_cr += 10;
  } else {
    delete s.ownchems;
  }
  if (s.traits.t49.state >= 1) {
    s.mctraitgod = 99;
  } else {
    delete s.mctraitgod;
  }
  if (s.traits.t50.state >= 1) {
    s.mctraitviking = 99;
  } else {
    delete s.mctraitviking;
  }
  if (s.traits.t51.state >= 1) {
    s.mctraitordi = 100;
  } else {
    delete s.mctraitordi;
  }
  if (s.traits.t52.state >= 1) {
    s.mctraitugly = 100;
    s.masterbeauty_cr -= 10;
  } else {
    delete s.mctraitugly;
  }
  if (s.traits.t53.state >= 1) {
    s.mctraitmis = 100;
  } else {
    delete s.mctraitmis;
  }
  if (s.traits.t55.state >= 1) {
    s.mcfam = 100;
  } else {
    delete s.mcfam;
  }
  if (s.traits.t56.state >= 1) {
    s.ownold = 100;
  } else {
    delete s.ownold;
  }
  if (s.traits.t57.state >= 1) {
    s.mctraitsniper = 100;
  } else {
    delete s.mctraitsniper;
  }
  if (s.traits.t58.state >= 1) {
    s.hulco = 100;
  } else {
    delete s.hulco;
  }
  if (s.traits.t59.state >= 1) {
    s.cash_cr += 5000000;
  } else {
    delete s.ownfive;
  }
  if (s.traits.t60.state >= 1) {
    s.mctraitlaw = 100;
  } else {
    delete s.mctraitlaw;
  }
  if (s.traits.t61.state >= 1) {
    s.mctraitstima = 100;
  } else {
    delete s.mctraitstima;
  }
  if (s.traits.t62.state >= 1) {
    s.mctraitsex = 100;
  } else {
    delete s.mctraitsex;
  }
  if (s.traits.t63.state >= 1) {
    s.masterwill_cr -= 10;
    s.mctraithaunt = 100;
  } else {
    delete s.mctraithaunt;
  }
  if (s.traits.t64.state >= 1) {
    s.mctraitwolf = 100;
  } else {
    delete s.mctraitwolf;
  }
  if (s.back_sold >= 3) {
    s.starep = true;
  } else {
    delete s.starep;
  }
  if (s.postcre === undefined) {
    text(' ');
    if (s.masterage <= 19) {
      s.aca_cr -= 3;
      s.tech_cr -= 3;
      s.masterdex_cr += 3;
      s.masterbeauty_cr += 3;
      s.masterwill_cr -= 1;
      s.masterint_cr -= 1;
    }
    text(' ');
    if (s.masterage <= 21) {
      s.aca_cr -= 1;
      s.tech_cr -= 1;
      s.masterdex_cr += 2;
      s.masterbeauty_cr += 2;
      s.masterstrength_cr += 1;
    }
    text(' ');
    if (s.masterage <= 24) {
      s.aca_cr -= 1;
      s.tech_cr -= 1;
      s.masterdex_cr += 1;
      s.masterstrength_cr += 1;
      s.masterbeauty_cr += 1;
    }
    text(' ');
    if (s.masterage >= 38) {
      s.aca_cr += 1;
      s.tech_cr += 1;
      s.masterdex_cr -= 1;
      s.masterstrength_cr -= 1;
      s.masterbeauty_cr -= 1;
      s.fuckskill_cr += 5;
    }
    text(' ');
    if (s.masterage >= 45) {
      s.aca_cr += 2;
      s.tech_cr += 2;
      s.masterdex_cr -= 2;
      s.masterint_cr += 1;
      s.masterwill_cr += 2;
      s.masterstrength_cr -= 2;
      s.masterbeauty_cr -= 1;
      s.fuckskill_cr += 5;
    }
    text(' ');
    if (s.masterage >= 55) {
      s.aca_cr += 3;
      s.tech_cr += 3;
      s.masterint_cr += 3;
      s.masterdex_cr -= 2;
      s.masterstrength_cr -= 2;
      s.masterbeauty_cr -= 5;
      s.masterwill_cr += 3;
    }
    text(' ');
    if (s.masterage >= 65) {
      s.aca_cr += 4;
      s.tech_cr += 4;
      s.masterint_cr += 2;
      s.masterdex_cr -= 5;
      s.masterstrength_cr -= 5;
      s.masterbeauty_cr -= 5;
      s.masterwill_cr += 3;
    }
    text(' ');
  }
  if (s.back_doc >= 1) {
    s.medicine_cr += 20;
    s.credit_cr += 200;
    s.cash_cr += 500;
    s.tech_cr += 3;
  }
  if (s.back_doc >= 2) {
    s.medicine_cr += 20;
    s.tech_cr += 5;
    s.aca_cr += 5;
    s.masterint_cr += 10;
    s.masterwill_cr += 5;
    s.cash_cr += 1500;
    s.credit_cr += 400;
  }
  if (s.back_doc >= 3) {
    s.medicine_cr += 20;
    s.aca_cr += 10;
    s.bondskill_cr += 15;
    s.masterint_cr += 10;
    s.bondage_cr += 3;
    s.manipulate_cr += 10;
    s.tech_cr += 20;
    s.credit_cr += 1000;
    s.cash_cr += 2000;
    s.backdoc = 1;
  }
  if (s.back_sold >= 1) {
    s.ranged_cr += 10;
    s.melee_cr += 15;
    s.masterstrength_cr += 10;
    s.cash_cr += 500;
  }
  if (s.back_sold >= 2) {
    s.gambling_cr += 15;
    s.kisskill_cr += 5;
    s.medicine_cr += 5;
    s.ranged_cr += 15;
    s.melee_cr += 15;
    s.survival_cr += 10;
    s.masterstrength_cr += 10;
    s.masterdex_cr += 10;
    s.masterstamina_cr += 5;
    s.cash_cr += 1000;
  }
  if (s.back_sold >= 3) {
    s.ranged_cr += 20;
    s.medicine_cr += 5;
    s.credit_cr += 60;
    s.melee_cr += 20;
    s.masterstrength_cr += 10;
    s.masterstamina_cr += 15;
    s.cash_cr += 1000;
    s.backsold = 1;
  }
  if (s.back_aca >= 1) {
    s.aca_cr += 10;
    s.tech_cr += 15;
    s.cash_cr += 500;
  }
  if (s.back_aca >= 2) {
    s.aca_cr += 15;
    s.tech_cr += 5;
    s.masterint_cr += 5;
    s.credit_cr += 500;
    s.manipulate_cr += 5;
    s.masterwill_cr += 5;
    s.cash_cr += 1000;
  }
  if (s.back_aca >= 3) {
    s.aca_cr += 45;
    s.credit_cr += 1000;
    s.tech_cr += 10;
    s.masterint_cr += 20;
    s.cash_cr += 1500;
    s.manipulate_cr += 25;
    s.mastercharm_cr += 15;
    s.masterwill_cr += 15;
    s.aca_work = 1;
    text(' ');
    s.aca_disp = 800;
  }
  if (s.back_hunt >= 1) {
    s.survival_cr += 15;
    s.masterstealth_cr += 5;
    text(' ');
    s.masterdex_cr += 10;
  }
  if (s.back_hunt >= 2) {
    s.ranged_cr += 15;
    s.melee_cr += 5;
    s.survival_cr += 20;
    s.masterstrength_cr += 5;
    s.masterdex_cr += 5;
    s.masterstamina_cr += 15;
  }
  if (s.back_hunt >= 3) {
    s.ranged_cr += 20;
    s.credit_cr += 60;
    s.melee_cr += 10;
    s.masterstrength_cr += 10;
    s.masterstamina_cr += 15;
    s.survival_cr += 25;
    s.cash_cr += 1000;
    s.masterstealth_cr += 15;
  }
  if (s.back_bus >= 1) {
    s.blacksmith_cr += 10;
    s.artisan_cr += 15;
    s.cash_cr += 1000;
  }
  if (s.back_bus >= 2) {
    s.blacksmith_cr += 15;
    s.artisan_cr += 15;
    s.tech_cr += 5;
    s.masterint_cr += 5;
    s.credit_cr += 800;
    s.cash_cr += 1500;
  }
  if (s.back_bus >= 3) {
    s.blacksmith_cr += 30;
    s.manipulate_cr += 25;
    s.artisan_cr += 15;
    s.tech_cr += 15;
    s.masterint_cr += 15;
    s.gambling_cr += 15;
    s.credit_cr += 1000;
    s.cash_cr += 2500;
  }
  if (s.back_spy >= 1) {
    s.masterstealth_cr += 10;
    s.manipulate_cr += 10;
    s.mastercharm_cr += 5;
    s.cash_cr += 500;
  }
  if (s.back_spy >= 2) {
    s.masterstealth_cr += 10;
    s.manipulate_cr += 10;
    s.mastercharm_cr += 5;
    s.masterint_cr += 5;
    s.masterwill_cr += 5;
    s.credit_cr += 400;
    s.cash_cr += 1000;
  }
  if (s.back_spy >= 3) {
    s.masterstealth_cr += 15;
    s.manipulate_cr += 20;
    s.mastercharm_cr += 10;
    s.masterint_cr += 10;
    s.masterwill_cr += 10;
    s.credit_cr += 800;
    s.cash_cr += 1500;
  }
  if (s.back_slave >= 1) {
    s.kisskill_cr += 5;
    s.bondskill_cr += 10;
    s.manipulate_cr += 10;
  }
  if (s.back_slave >= 2) {
    s.manipulate_cr += 15;
    s.mastercharm_cr += 15;
    s.masterint_cr += 5;
    s.bondskill_cr += 15;
    s.whipskill_cr += 15;
    s.fuckskill_cr += 5;
    s.credit_cr += 500;
    s.cash_cr += 1000;
  }
  if (s.back_slave >= 3) {
    s.manipulate_cr += 25;
    s.mastercharm_cr += 10;
    s.masterint_cr += 10;
    s.masterwill_cr += 10;
    s.bondskill_cr += 25;
    s.whipskill_cr += 15;
    s.fuckskill_cr += 15;
    s.credit_cr += 900;
    s.backslave = 1;
    s.kisskill_cr += 5;
    s.cash_cr += 1500;
  }
  if (s.back_slave >= 1) {
    s.backslave2 = s.back_slave;
  } else {
    delete s.backslave2;
  }
  if (s.diff === 1) {
    s.cash_cr += 10000;
  }
  if (s.postcre === undefined) {
    text(' ');
    s.cash += s.cash_cr;
    text(' ');
    s.credit += s.credit_cr;
    text(' ');
    s.masterstamina += s.masterstamina_cr;
    text(' ');
    s.masterstrength += s.masterstrength_cr;
    text(' ');
    s.masterdex += s.masterdex_cr;
    text(' ');
    s.masterint += s.masterint_cr;
    text(' ');
    s.masterwill += s.masterwill_cr;
    text(' ');
    s.masterbeauty += s.masterbeauty_cr;
    text(' ');
    s.aca += s.aca_cr;
    text(' ');
    s.occult += s.occult_cr;
    text(' ');
    s.medicine += s.medicine_cr;
    text(' ');
    s.tech += s.tech_cr;
    text(' ');
    s.melee += s.melee_cr;
    text(' ');
    s.ranged += s.ranged_cr;
    text(' ');
    s.masterstealth += s.masterstealth_cr;
    text(' ');
    s.survival += s.survival_cr;
    text(' ');
    s.gambling += s.gambling_cr;
    text(' ');
    s.performance += s.performance_cr;
    text(' ');
    s.artisan += s.artisan_cr;
    text(' ');
    s.blacksmith += s.blacksmith_cr;
    text(' ');
    s.manipulate += s.manipulate_cr;
    text(' ');
    s.mastercharm += s.mastercharm_cr;
    text(' ');
    s.fuckskill += s.fuckskill_cr;
    text(' ');
    s.lickskill += s.lickskill_cr;
    text(' ');
    s.kisskill += s.kisskill_cr;
    text(' ');
    s.whipskill += s.whipskill_cr;
    text(' ');
    s.bondskill += s.bondskill_cr;
    text(' ');
    s.ownrifle = s.ownrifle_cr;
    text(' ');
    s.ownslcombat = s.ownslcombat_cr;
    text(' ');
    s.owncombat = s.owncombat_cr;
    text(' ');
    s.combatsoak = s.combatsoak_cr;
    text(' ');
    s.a306 = s.a306_cr;
    text(' ');
    s.a556 = s.a556_cr;
    text(' ');
    s.ownstimb = s.ownstimb_cr;
    text(' ');
    s.owndoctor = s.owndoctor_cr;
    text(' ');
  } else {
    text('  ');
  }
  if (s.enhanced !== true && s.postcre === undefined) {
    text(' ');
    t.atricap = 90;
    text(' ');
    t.atricap2 = 85;
    text(' ');
    t.atricapdex = 90;
    text(' ');
    t.atricap2dex = 85;
    text(' ');
    if (s.mctraitmountain >= 100) {
      text(' ');
      t.atricapdex = 60;
      text(' ');
      t.atricap2dex = 55;
      text(' ');
    }
    text(' ');
    if (s.masterstrength > 90) {
      s.masterstrength = 90;
    }
    text(' ');
    if (s.masterdex > 90) {
      s.masterdex = 90;
    }
    text(' ');
    if (s.masterint > 90) {
      s.masterint = 90;
    }
    text(' ');
    if (s.masterwill > 90) {
      s.masterwill = 90;
    }
    text(' ');
    if (s.masterstamina > 90) {
      s.masterstamina = 90;
    }
    text(' ');
    if (s.gambling > 90) {
      s.gambling = 90;
    }
    text(' ');
    if (s.mastercharm > 90) {
      s.mastercharm = 90;
    }
    text(' ');
    if (s.manipulate > 90) {
      s.manipulate = 90;
    }
    text(' ');
    if (s.fuckskill > 90) {
      s.fuckskill = 90;
    }
    text(' ');
    if (s.lickskill > 90) {
      s.lickskill = 90;
    }
    text(' ');
    if (s.kisskill > 90) {
      s.kisskill = 90;
    }
    text(' ');
    if (s.masterdex > 60 && s.mctraitmountain >= 100) {
      s.masterdex = 60;
    }
    text(' ');
  } else {
    text(' ');
    t.atricap = 130;
    text(' ');
    t.atricap2 = 125;
    text(' ');
    t.atricapdex = 130;
    text(' ');
    t.atricap2dex = 125;
    text(' ');
  }
}
