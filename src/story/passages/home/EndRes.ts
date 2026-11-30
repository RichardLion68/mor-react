// Migrated from Twine passage "EndRes".
import { either, include, random, s, t, text, values } from '../../api';

export const meta = { name: 'EndRes', tags: [] };

export default function p_EndRes() {
  text(' ');
  if (s.incense >= 1) {
    s.goodfester += 1;
  }
  text(' ');
  s.upgrade2 = false;
  text(' ');
  s.furryday = random(1, 5);
  text(' ');
  if (s.quest_valerie <= 1 && s.furryday !== 5 && s.weatherroll >= 4) {
    s.furryday = 5;
  }
  text(' ');
  s.furry_round = 0;
  text(' ');
  delete s.furry1;
  text(' ');
  delete s.furry2;
  text(' ');
  delete s.furry3;
  text(' ');
  delete s.furryrumor;
  text(' ');
  s.moeday = random(1, 5);
  text(' ');
  delete s.mogive;
  text(' ');
  delete s.dadev;
  text(' ');
  s.hisactions = 0;
  text(' ');
  delete s.shundrink;
  text(' ');
  delete s.arranged;
  text(' ');
  delete s.arrangedlec;
  text(' ');
  s.bdone = 0;
  text(' ');
  delete s.didskye;
  text(' ');
  delete s.sentipray;
  text(' ');
  delete s.helpstacey;
  text(' ');
  delete s.bratevent;
  text(' ');
  delete s.harempart;
  text(' ');
  delete s.haremaria;
  text(' ');
  delete s.dengihome;
  text(' ');
  delete s.skyevent;
  text(' ');
  delete s.gavewrix;
  text(' ');
  delete s.alefeast;
  text(' ');
  delete s.daugtherspec;
  text(' ');
  delete s.repairevent;
  text(' ');
  delete s.creditevent;
  text(' ');
  if (s.mctraitserene >= 100) {
    text(' ');
    delete s.mctraitserene;
    text(' ');
  }
  text(' ');
  s.lectures = 3;
  text(' ');
  s.upact = 2;
  text(' ');
  if (s.masterstamina >= 90) {
    s.upact += 1;
  }
  text(' ');
  if (s.mctraiten >= 75) {
    s.upact += 2;
  }
  text(' ');
  if (s.borsowmush === true) {
    text(' ');
    if (s.weatherroll <= 2) {
      text(' ');
      delete s.borsowmush;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.duck2 === 1) {
    s.upact += 4;
    if (s.mctraiten >= 75) {
      s.upact += 4;
    }
    text(' ');
  }
  text(' ');
  if (s.quest_aria >= 20 && s.quest_aria <= 38) {
    s.quest_aria += 1;
  }
  text('  ');
  if (s.quest_bro === 38) {
    s.quest_bro = 39;
  }
  text('  ');
  if (s.quest_bro === 40) {
    s.quest_bro = 41;
  }
  text('  ');
  if (s.quest_bro === 43) {
    s.quest_bro = 44;
  }
  text('  ');
  if (s.quest_bro === 50) {
    s.quest_bro = 51;
  }
  text('  ');
  if (s.quest_bro >= 46 && s.quest_bro <= 48) {
    s.quest_bro += 1;
  }
  text('  ');
  if (s.quest_bro >= 46) {
    text(' ');
    if (s.quest_bro2 === undefined) {
      s.quest_bro2 = 0;
    }
    text(' ');
    if (s.quest_bro2 <= 4) {
      s.quest_bro2 += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.nursehappy >= 1 && s.lossroll === 1) {
    s.nursehappy -= 1;
  }
  text(' ');
  if (s.dockstuff === undefined) {
    s.dockstuff = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  }
  text(' ');
  s.dockstuff[1] = 1;
  text(' ');
  s.dockstuff[7] = 0;
  text('  ');
  s.gritterm2 = random(1, 10);
  text(' ');
  s.gritterm2amount = either(50, 150, 200, 225, 250, 300);
  text(' ');
  s.gritterm3 = random(1, 10);
  text(' ');
  s.gritterm3amount = either(80, 160, 210, 225, 250, 280);
  text(' ');
  if (s.dung1 === 0 && s.lossroll <= 2) {
    s.dung1 = 1;
  }
  text(' ');
  if (s.dung2 === 0 && s.lossroll >= 3) {
    s.dung2 = 1;
  }
  text(' ');
  if (s.dung3 === 0 && s.lossroll >= 4) {
    s.dung3 = 1;
  }
  text(' ');
  if (s.dung4 === 0 && s.lossroll <= 5) {
    s.dung4 = 1;
  }
  text(' ');
  if (s.dung5 === 0 && s.lossroll === 2) {
    s.dung5 = 1;
  }
  text(' ');
  if (s.dung6 === 0 && s.lossroll === 5) {
    s.dung6 = 1;
  }
  text('  ');
  if (s.boosters <= 1 && s.lossroll <= 2) {
    text(' ');
    s.boosters += 1;
    text(' ');
  }
  text(' ');
  if (s.quest_dung <= -1 && s.lossroll <= 2) {
    s.quest_dung = 0;
  }
  text(' ');
  if (s.wroolpack1 === 0 && s.lossroll === 1) {
    s.wroolpack1 = 1;
  }
  text(' ');
  if (s.wroolpack2 === 0 && s.lossroll === 2) {
    s.wroolpack2 = 1;
  }
  text('  ');
  if (s.quest_aria === 17) {
    s.quest_aria = 18;
    s.orbitevent = 1;
  }
  text('  ');
  if (s.quest_ellen === 9) {
    s.quest_ellen = 10;
  }
  text('  ');
  if (s.oldone4 <= 3) {
    s.oldone4 += 1;
  }
  text('  ');
  if (s.marstonwall <= 900 && s.marsband4 >= 1 && s.marsband3 >= 1) {
    text(' ');
    s.marstonwall += random(100, 300);
    text(' ');
    if (s.marstonwall > 1000 && s.days <= 399 && s.diff <= 2) {
      s.marstonwall = 1000;
    }
    text(' ');
    if (s.marstonwall > 1300 && (s.days >= 400 || s.diff >= 3)) {
      s.marstonwall = 1300;
    }
    text(' ');
  }
  text(' ');
  if (s.stokkewall <= 600 && s.stokkeband5 >= 1 && s.stokkeband4 >= 1) {
    text(' ');
    s.stokkewall += random(100, 300);
    text(' ');
    if (s.stokkewall > 700) {
      s.stokkewall = 1000;
    }
    text(' ');
  }
  text('  ');
  if (s.faction !== undefined) {
    text(' ');
    if (s.faction.ikaanos.control <= 39 || s.quest_dengi === 4 || (s.lakewar >= 2 && s.lakewar <= 7)) {
      text(' ');
      t.spawn = random(1, 60);
      text(' ');
      if (s.faction.ikaanos.control <= 9) {
        text(' ');
        t.spawn -= 20;
        text(' ');
      }
      text(' ');
      if (s.faction.ikaanos.control >= 45) {
        text(' ');
        t.spawn += random(1, 15);
        text(' ');
      }
      text('  ');
      if (t.spawn <= 6 && s.pirate1 === undefined) {
        s.pirate1 = 1;
      }
      text('  ');
      if (t.spawn <= 9 && s.pirate2 === undefined) {
        s.pirate2 = 1;
      }
      text('  ');
      if (t.spawn <= 5 && s.pirate3 === undefined) {
        s.pirate3 = 1;
      }
      text('  ');
      if (t.spawn <= 10 && s.pirate4 === undefined) {
        s.pirate4 = 1;
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.pirate1 >= 1) {
    text(' ');
    t.piratedown = random(1, 25);
    text(' ');
    if (s.faction.ikaanos.control >= 25) {
      t.piratedown += 1;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 40) {
      t.piratedown += 1;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 60) {
      t.piratedown += 1;
    }
    text(' ');
    if (t.piratedown >= 23) {
      delete s.pirate1;
    }
    text(' ');
  }
  text(' ');
  if (s.pirate2 >= 1) {
    text(' ');
    t.piratedown = random(1, 25);
    text(' ');
    if (s.faction.ikaanos.control >= 25) {
      t.piratedown += 1;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 40) {
      t.piratedown += 1;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 60) {
      t.piratedown += 1;
    }
    text(' ');
    if (t.piratedown >= 23) {
      delete s.pirate2;
    }
    text(' ');
  }
  text(' ');
  if (s.pirate3 >= 1) {
    text(' ');
    t.piratedown = random(1, 25);
    text(' ');
    if (s.faction.ikaanos.control >= 25) {
      t.piratedown += 1;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 40) {
      t.piratedown += 1;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 60) {
      t.piratedown += 1;
    }
    text(' ');
    if (t.piratedown >= 25) {
      delete s.pirate3;
    }
    text(' ');
  }
  text(' ');
  if (s.pirate4 >= 1) {
    text(' ');
    t.piratedown = random(1, 25);
    text(' ');
    if (s.faction.ikaanos.control >= 25) {
      t.piratedown += 1;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 40) {
      t.piratedown += 1;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 60) {
      t.piratedown += 1;
    }
    text(' ');
    if (t.piratedown >= 25) {
      delete s.pirate4;
    }
    text(' ');
  }
  text('  ');
  t.roa = random(1, 30);
  text(' ');
  if (s.diff === 3) {
    t.roa = random(1, 60);
  }
  text(' ');
  if (s.faction !== undefined) {
    text(' ');
    if (s.faction.ikaanos.control >= 75) {
      t.roa -= 5;
    }
    text(' ');
  }
  text('  ');
  if (s.terrormonster === 1 && t.roa <= 1) {
    s.terrormonster = 3;
    s.terrorkilledsg = true;
    text(' ');
  }
  text('  ');
  if (s.courtxp >= 40 && s.weatherroll >= 8) {
    text(' ');
    if (s.mcsenateask === undefined) {
      text(' ');
      s.mcsenateask = random(1, 6);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mcsenateask3 === 0) {
    text(' ');
    delete s.mcsenateask;
    text(' ');
    delete s.mcsenateask2;
    text(' ');
    delete s.mcsenateask3;
    text(' ');
  }
  text(' ');
  if (s.mcsenateask3 >= 1) {
    text(' ');
    s.mcsenateask3 -= 1;
    text(' ');
  }
  text('  ');
  s.augirls = random(3, 5);
  text(' ');
  s.fish_round = 0;
  text(' ');
  s.drunk = 0;
  text(' ');
  delete s.ambinc;
  text(' ');
  s.daikgames = 2;
  text(' ');
  delete s.hadodinner;
  text(' ');
  s.trained = 0;
  text(' ');
  s.lessons = 0;
  text(' ');
  if (s.masterwill >= 80) {
    s.lessons -= 1;
  }
  text(' ');
  if (s.masterint >= 80) {
    s.lessons -= 1;
  }
  text(' ');
  if (s.mctraitmentor >= 60) {
    s.trained -= 1;
    s.lessons -= 1;
  }
  text('  ');
  if (s.cobloot === 1) {
    delete s.cobloot;
  }
  text('  ');
  if (s.mctraitrepublic <= -1) {
    s.mctraitrepublic += 1;
  }
  text(' ');
  if (s.onbh !== 1 && s.onbh !== 2) {
    delete s.bh1;
    delete s.bh2;
    delete s.onbh;
  }
  text(' ');
  if (s.aimstore !== undefined) {
    text(' ');
    if (s.quest_aim === 1) {
      s.quest_aim = 2;
    }
    text(' ');
    if (s.aimstore[4] >= 2 && s.quest_aim === undefined) {
      s.quest_aim = 1;
    }
    text(' ');
  }
  text(' ');
  s.fearpoints = 5;
  text(' ');
  delete s.passa;
  text(' ');
  delete s.prosted;
  text(' ');
  s.showered = false;
  text(' ');
  delete s.dakwait;
  text(' ');
  s.incense = 0;
  text(' ');
  s.talkedslave = false;
  text(' ');
  s.fish_catch = 0;
  text(' ');
  s.furry_cred = 0;
  text(' ');
  s.furry_cash = 0;
  text(' ');
  if (s.redtigerroll !== undefined) {
    s.redtigerroll -= 1;
  }
  text(' ');
  delete s.startnight;
  text(' ');
  s.wf = 0;
  text(' ');
  delete s.rebspec;
  text(' ');
  delete s.sawpond;
  text(' ');
  delete s.golden;
  text(' ');
  delete s.slavefought;
  text(' ');
  if (s.arenafights !== undefined) {
    s.arenafights = 0;
  }
  text(' ');
  delete s.bondboost;
  text(' ');
  delete s.hadparty;
  text(' ');
  delete s.pray;
  text(' ');
  delete s.offering;
  text(' ');
  delete s.ariatrain;
  text(' ');
  delete s.rebspecial;
  text(' ');
  delete s.michspecial;
  text(' ');
  delete s.sofiaspecial;
  text(' ');
  delete s.defevent;
  text(' ');
  if (s.ariasex !== undefined) {
    s.ariasex -= 1;
  }
  text(' ');
  if (s.ariasex === 0) {
    delete s.ariasex;
  }
  text(' ');
  if (s.darkhigh <= 1) {
    s.darkhigh += 1;
  }
  text(' ');
  if (s.diff === 1) {
    s.masterfilth = 60;
  }
  text('  ');
  if (s.manout !== undefined && s.manout.built === 1) {
    text(' ');
    s.stokkeen6 -= 0.8;
    text(' ');
  } else {
    text(' ');
    s.stokkeen6 -= 1;
    text(' ');
  }
  text(' ');
  s.wateryen4 -= 1;
  text(' ');
  if (s.dockpunks >= 1) {
    s.docksen2 -= 1;
  }
  text(' ');
  if (s.happiness >= 120) {
    s.happiness = 120;
  }
  text(' ');
  if (s.avIn_happiness >= 120) {
    s.avIn_happiness = 120;
  }
  text(' ');
  delete s.talkedslave;
  text(' ');
  delete s.saidbondlady;
  text(' ');
  if (s.wait_kym === true) {
    delete s.wait_kym;
  }
  text(' ');
  if (s.w_title !== 12) {
    delete s.winvest;
  }
  text('  ');
  if (s.velve !== undefined) {
    text(' ');
    s.velve[1] = 0;
    text(' ');
    s.velve[3] = 0;
    text(' ');
    s.velve[5] = 0;
    text(' ');
    s.velve[7] = 0;
    text(' ');
    s.velve[9] = 0;
    text(' ');
    if (s.velve[2] >= 70) {
      s.velve[2] -= 1;
    }
    text(' ');
    if (s.velve[4] >= 70) {
      s.velve[4] -= 1;
    }
    text(' ');
    if (s.velve[6] >= 70) {
      s.velve[6] -= 1;
    }
    text(' ');
    if (s.velve[8] >= 70) {
      s.velve[8] -= 1;
    }
    text(' ');
  }
  text('  ');
  if (s.inve !== undefined) {
    text(' ');
    if (s.inve.bura.soldiers <= 0) {
      s.inve.bura.soldiers = 0;
    }
    text(' ');
    if (s.inve.bura.storage >= 100 && s.lossroll === 1) {
      s.inve.bura.storage -= 5;
    }
    text(' ');
    if (s.inve.bura.storage >= 300 && s.lossroll === 2 && s.inve.bura.soldiers <= 1) {
      s.inve.bura.storage -= 15;
    }
    text(' ');
    if (s.inve.bura.storage >= 500 && s.lossroll === 3 && s.inve.bura.soldiers <= 1) {
      s.inve.bura.storage -= 35;
    }
    text(' ');
    if (s.inve.bura.storage >= 100 && s.lossroll === 3 && s.inve.bura.soldiers <= 3 && s.faction.ikaanos.control <= 9) {
      s.inve.bura.storage -= 35;
    }
    text(' ');
    if (s.lossroll === 4 && s.inve.bura.soldiers <= 1 && s.faction.ikaanos.control <= 9 && s.inve.bura.standing >= 5) {
      s.inve.bura.storage -= 5;
    }
    text(' ');
    if (s.lossroll === 4 && s.inve.bura.standing >= 5 && s.inve.bura.storage <= -1 && s.inve.bura.yield >= 5) {
      s.inve.bura.standing -= 1;
      s.inve.bura.yield -= 1;
    }
    text(' ');
  }
  text('  ');
  if (s.facen !== undefined) {
    text(' ');
    if (s.faction.ikaanos.control <= 9) {
      text(' ');
      if (s.facen.e1 !== 1 && s.lossroll <= 2) {
        s.facen.e1 = 1;
      }
      text(' ');
      if (s.facen.e2 !== 1 && s.lossroll <= 3) {
        s.facen.e2 = 1;
      }
      text(' ');
      if (s.facen.e3 !== 1 && s.lossroll === 3) {
        s.facen.e3 = 1;
      }
      text(' ');
      if (s.facen.e4 !== 1 && s.lossroll <= 4) {
        s.facen.e4 = 1;
      }
      text(' ');
      if (s.facen.e5 !== 1 && s.lossroll >= 4) {
        s.facen.e5 = 1;
      }
      text('   ');
      t.zespawn = random(1, 10);
      text(' ');
      if (s.quest_catho4 >= 6) {
        t.zespawn -= 2;
      }
      text('  ');
      if (s.faction.christian.power >= 350) {
        t.zespawn -= 2;
      }
      text(' ');
      if (s.faction.christian.men >= 120) {
        t.zespawn -= 2;
      }
      text(' ');
      if (s.faction.christian.power >= 500) {
        t.zespawn -= 2;
      }
      text(' ');
      if (s.faction.christian.ironmen >= 50 && s.weatherroll <= 4) {
        t.zespawn -= 2;
      }
      text(' ');
      if (s.facen.e7 !== 1 && t.zespawn >= 7) {
        text(' ');
        s.facen.e7 = 1;
        text(' ');
        if (s.faction.christian.power >= 50) {
          s.faction.christian.power -= 5;
        }
        text(' ');
        if (s.faction.christian.men >= 10) {
          s.faction.christian.men -= random(1, 3);
        }
        text(' ');
        if (s.faction.christian.ironmen >= 20) {
          s.faction.christian.ironmen -= 1;
        }
        text(' ');
      }
      text(' ');
      if (s.facen.e8 !== 1 && t.zespawn >= 8) {
        text(' ');
        s.facen.e8 = 1;
        text(' ');
        if (s.faction.christian.power >= 50) {
          s.faction.christian.power -= 5;
        }
        text(' ');
        if (s.faction.christian.men >= 10) {
          s.faction.christian.men -= random(1, 3);
        }
        text(' ');
        if (s.faction.christian.ironmen >= 20) {
          s.faction.christian.ironmen -= 1;
        }
        text(' ');
      }
      text('  ');
      if (s.facen.e7 === 1 && t.zespawn <= -2 && (s.quest_catho4 >= 6 || s.faction.christian.power >= 350)) {
        text(' ');
        s.facen.e7 = 0;
        text(' ');
        if (s.faction.christian.men >= 10) {
          s.faction.christian.men -= random(0, 3);
        }
        text(' ');
      }
      text(' ');
      if (s.facen.e8 === 1 && t.zespawn <= -2 && (s.quest_catho4 >= 6 || s.faction.christian.power >= 350)) {
        text(' ');
        s.facen.e8 = 0;
        text(' ');
        if (s.faction.christian.men >= 10) {
          s.faction.christian.men -= random(0, 3);
        }
        text(' ');
      }
      text(' ');
      if (s.facen.e9 !== 1 && s.lossroll >= 4) {
        text(' ');
        s.facen.e9 = 1;
        text('  ');
        if (s.faction.ikaanos.control <= 19 && s.worknika >= 1) {
          text(' ');
          for (t.nik of values(s.npc)) {
            text(' ');
            if (t.nik.dayblock === 9) {
              t.nik.dayblock = 0;
            }
            text(' ');
          }
          text(' ');
          s.worknika = 0;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.facen.e10 !== 1 && s.lossroll >= 4) {
        s.facen.e10 = 1;
      }
      text(' ');
    }
    text(' ');
    if (s.faction.ikaanos.control <= 29) {
      text('  ');
      if (s.facen.e11 !== 1 && s.lossroll >= 4 && s.firstmob !== 2) {
        s.facen.e11 = 1;
      }
      text(' ');
      if (s.facen.e12 !== 1 && s.lossroll >= 4) {
        s.facen.e12 = 1;
      }
      text(' ');
    }
    text(' ');
    if (s.faction.ikaanos.control <= 29) {
      text('  ');
      if (s.facen.e13 !== 1 && s.lossroll >= 4) {
        s.facen.e13 = 1;
      }
      text(' ');
      if (s.facen.e14 !== 1 && s.lossroll <= 2) {
        s.facen.e14 = 1;
      }
      text(' ');
      if (s.facen.e15 !== 1 && s.lossroll >= 4) {
        s.facen.e15 = 1;
      }
      text(' ');
    }
    text(' ');
    if (s.faction.ikaanos.control >= 19) {
      text(' ');
      s.facen.e1 = 0;
      text(' ');
      s.facen.e2 = 0;
      text(' ');
      s.facen.e3 = 0;
      text(' ');
      s.facen.e4 = 0;
      text(' ');
      s.facen.e5 = 0;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.faction !== undefined) {
    text(' ');
    if (s.faction.ikaanos.lib < 0) {
      s.faction.ikaanos.lib = 0;
    }
    text(' ');
    if (s.faction.bandit.men <= 100) {
      s.faction.bandit.men = 100;
    }
    text(' ');
    if (s.faction.christian.men <= 10) {
      s.faction.christian.men = 10;
    }
    text(' ');
    if (s.faction.viking.men <= 10) {
      s.faction.viking.men = 10;
    }
    text(' ');
  }
  text('  ');
  if (s.mcrel.faith === 8 && s.prayers <= 4 && s.mcrel.devotion >= 75) {
    s.mcrel.devotion -= 5;
  }
  text(' ');
  s.prayers = 0;
  text('  ');
  if (s.mctraitmare >= 50) {
    text(' ');
    s.marepoints = 0;
    text(' ');
    s.marepoints += s.mastercharm;
    text(' ');
    s.marepoints += s.manipulate;
    text(' ');
    s.marepoints /= 2;
    text(' ');
    s.marepoints /= 10;
    text(' ');
  }
  text('  ');
  if (s.mctraitordi >= 100) {
    text(' ');
    if (s.masterstrength > 85) {
      s.masterstrength -= 1;
    }
    text(' ');
    if (s.masterstamina > 85) {
      s.masterstamina -= 1;
    }
    text(' ');
    if (s.masterdex > 85) {
      s.masterdex -= 1;
    }
    text(' ');
    if (s.masterint > 85) {
      s.masterint -= 1;
    }
    text(' ');
    if (s.masterwill > 85) {
      s.masterwill -= 1;
    }
    text(' ');
    if (s.masterbeauty > 85) {
      s.masterbeauty -= 1;
    }
    text(' ');
    if (s.mastercharm > 85) {
      s.mastercharm -= 1;
    }
    text(' ');
    if (s.ranged > 85) {
      s.ranged -= 1;
    }
    text(' ');
    if (s.melee > 85) {
      s.melee -= 1;
    }
    text(' ');
    if (s.aca > 85) {
      s.aca -= 1;
    }
    text(' ');
    if (s.tech > 85) {
      s.tech -= 1;
    }
    text(' ');
    if (s.occult > 85) {
      s.occult -= 1;
    }
    text(' ');
    if (s.medicine > 85) {
      s.medicine -= 1;
    }
    text(' ');
    if (s.masterstealth > 85) {
      s.masterstealth -= 1;
    }
    text(' ');
    if (s.survival > 85) {
      s.survival -= 1;
    }
    text(' ');
    if (s.gambling > 85) {
      s.gambling -= 1;
    }
    text(' ');
    if (s.artisan > 85) {
      s.artisan -= 1;
    }
    text(' ');
    if (s.blacksmith > 85) {
      s.blacksmith -= 1;
    }
    text(' ');
    if (s.manipulate > 85) {
      s.manipulate -= 1;
    }
    text(' ');
    if (s.performance > 85) {
      s.performance -= 1;
    }
    text(' ');
    if (s.garden > 85) {
      s.garden -= 1;
    }
    text(' ');
    if (s.bondskill > 85) {
      s.bondskill -= 1;
    }
    text(' ');
    if (s.fuckskill > 85) {
      s.fuckskill -= 1;
    }
    text(' ');
    if (s.whipskill > 85) {
      s.whipskill -= 1;
    }
    text(' ');
    if (s.kisskill > 85) {
      s.kisskill -= 1;
    }
    text(' ');
  }
  text('  ');
  if (s.npc.av21.state === 1) {
    text(' ');
    if (s.quest_armand === undefined) {
      s.quest_armand = 0;
    }
    text(' ');
    if (s.quest_armand <= 5) {
      s.quest_armand += 1;
    }
    text(' ');
  }
  text('  ');
  if (s.npc.av7.state >= 1) {
    text(' ');
    if (s.npc.av7.dayblock === 8) {
      t.oknews = true;
    }
    text(' ');
    if (s.nicpower >= -100 && s.npc.av7.dayblock === 999) {
      t.oknews = true;
    }
    text(' ');
    if (t.oknews === true) {
      text(' ');
      if (s.nicpower === undefined) {
        s.nicpower = 0;
      }
      text(' ');
      t.power = s.nicpower;
      text(' ');
      if (s.nicup === 1) {
        t.power += 5;
      }
      text(' ');
      if (s.nicup === 2) {
        t.power += 15;
      }
      text(' ');
      if (s.nicup === 3) {
        t.power += 50;
      }
      text(' ');
      if (s.nicup === 4) {
        t.power += 500;
      }
      text('  ');
      t.powerroll = random(1, 1000);
      text(' ');
      t.pochance = s.npc.av7.discipline;
      text(' ');
      t.pochance += s.npc.av7.int;
      text(' ');
      t.pochance += s.npc.av7.aca;
      text(' ');
      t.pochance += s.npc.av7.tech;
      text(' ');
      t.pochance += s.npc.av7.traitwork;
      text(' ');
      t.pochance += s.npc.av7.willpower;
      text(' ');
      if (s.npc.av7.warfame >= 100) {
        t.pochance += 50;
      }
      text(' ');
      if (s.npc.av7.warfame >= 1000) {
        t.pochance += 50;
      }
      text(' ');
      if (s.mcpower >= 50) {
        t.pochance += 50;
      }
      text(' ');
      if (s.mcpower >= 150) {
        t.pochance += 70;
      }
      text(' ');
      if (s.credit >= 25000) {
        t.pochance += 50;
      }
      text(' ');
      if (s.credit >= 150000) {
        t.pochance += 150;
      }
      text(' ');
      if (s.nicup >= 1) {
        t.pochance += 25;
      }
      text(' ');
      if (s.nicup >= 2) {
        t.pochance += 25;
      }
      text(' ');
      if (s.nicup >= 3) {
        t.pochance += 25;
      }
      text(' ');
      if (s.nicup >= 4) {
        t.pochance += 100;
      }
      text(' ');
      if (s.nicpower <= 100) {
        text(' ');
        t.pochance += either(25, 150, 250, 250, 400, 15, 14, 55, 67, 67, 80);
        text(' ');
      }
      text(' ');
      if (s.nicpower >= 1000) {
        text(' ');
        t.popen = s.nicpower;
        text(' ');
        t.popen *= 0.2;
        text(' ');
      }
      text(' ');
      if (t.popen >= 1) {
        t.pochance -= t.popen;
      }
      text(' ');
      t.pochance -= t.powerroll;
      text(' ');
      if (t.pochance >= 1) {
        text(' ');
        s.nicpower += either(5, 3, 1, 2, 6, 15, 5, 4, 5, 6, 0, 0, 16, 4, 7, 8, 6);
        text('  ');
      }
      text(' ');
      if (t.powerroll >= 950) {
        text(' ');
        s.nicpower -= either(5, 3, 1, 2, 6, 15, 5, 4, 0, 0, 0, 0, 16, 4, 7, 8, 6);
        text('  ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.npc.av7.state >= 1) {
    text(' ');
    if (s.npc.av7.dayblock === 8) {
      t.oknews = true;
    }
    text(' ');
    if (s.nicpower >= -100 && s.npc.av7.dayblock === 999) {
      t.oknews = true;
    }
    text(' ');
  }
  text(' ');
  if (s.nicpower >= -200 && s.npc.av7.state >= 1 && t.oknews === true) {
    text(' ');
    t.endday = true;
    text(' ');
    include('NicPol');
    text(' ');
  }
  text('  ');
  if (s.chdo === 5 && s.npc.av11.state === 1) {
    s.faction.ikaanos.corruption += 2;
    s.tcc = 1;
  }
  text(' ');
  if (s.chdo === 5 && s.npc.av11.state <= 0) {
    s.faction.ikaanos.corruption -= 2;
  }
  text(' ');
  if (s.chdo >= 7 && s.cstims >= 2 && s.npc.av11.masterlove >= 60) {
    s.cstims -= 1;
  }
  text(' ');
  if (s.chdo === 1 || s.chdo === 3 || s.chdo === 5 || s.chdo === 7 || s.chdo === 9 || s.chdo === 11) {
    s.chdo += 1;
  }
  text(' ');
  if (s.faction !== undefined) {
    text(' ');
    if (s.faction.ikaanos.money <= 10) {
      s.faction.ikaanos.money = 100;
    }
    text(' ');
  }
  text(' ');
  t.clothi = true;
  text(' ');
  include('ClothCheck');
}
