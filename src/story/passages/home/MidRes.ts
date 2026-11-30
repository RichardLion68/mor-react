// Migrated from Twine passage "MidRes" (tags: nobr).
import { either, include, random, s, t, text, values } from '../../api';

export const meta = { name: 'MidRes', tags: ['nobr'] };

export default function p_MidRes() {
  t.ran100 = random(1, 100);
  delete s.cs1_combatprow;
  delete s.cs2_combatprow;
  delete s.cs3_combatprow;
  delete s.cs4_combatprow;
  delete s.procbirth;
  delete s.cinebirth;
  delete s.procbondbirth;
  delete s.failedbirth;
  delete s.bondboost;
  delete s.spendlibtime;
  delete s.seddown;
  delete s.wrooleat;
  delete s.regest;
  s.hascummed = false;
  delete s.oasiscash;
  delete s.oasisday;
  if (s.quest_smr >= 63) {
    delete s.mayorsex;
    delete s.mayorint;
  }
  include('HouseIni');
  text('    ');
  if (s.grittermsold === 2) {
    text(' ');
    delete s.gritterm;
    text(' ');
    delete s.gritteramount;
    text(' ');
    delete s.grittermsold;
    text(' ');
  }
  text(' ');
  if (s.grittermdur >= 1) {
    text(' ');
    s.grittermdur += 1;
    text(' ');
  }
  text('  ');
  if (s.grittermdur >= 7) {
    text(' ');
    delete s.gritterm;
    text(' ');
    delete s.gritteramount;
    text(' ');
    delete s.grittermsold;
    text(' ');
    delete s.grittermdur;
    text(' ');
  }
  text('  ');
  if (s.quest_docscav >= 55) {
    text(' ');
    s.quest_docscav += 1;
    text(' ');
    if (s.quest_docscav >= 100) {
      delete s.quest_docscav;
    }
    text(' ');
  }
  text('  ');
  if (s.plimp !== undefined) {
    text('  ');
    if (s.plimp[7] === 1) {
      text(' ');
      t.cebran1 = random(1, 100);
      text(' ');
      t.cebran2 = random(1, 100);
      text('  ');
      if (t.cebran1 <= 10 && s.masterint <= 139) {
        s.masterint += 1;
      }
      text(' ');
      if (t.cebran2 <= 8 && s.tech <= 129) {
        s.tech += 1;
      }
      text(' ');
      if (t.cebran2 >= 95 && s.aca <= 99) {
        s.aca += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.mcsynth >= 60) {
      text(' ');
      if (s.mastercharm >= 71) {
        s.mastercharm -= 1;
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.doccash !== undefined) {
    text(' ');
    s.doccash += random(-10000, 50500);
    text(' ');
    if (s.faction.ikaanos.prosp >= 75) {
      s.doccash += 15000;
    }
    text(' ');
    if (s.faction.ikaanos.prosp >= 60) {
      s.doccash += 5500;
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 9) {
      s.doccash -= 10000;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 9) {
      s.doccash -= 2500;
    }
    text(' ');
    if (s.doccash < 25000) {
      s.doccassh = 25000;
    }
    text(' ');
  }
  text(' ');
  if (s.faction !== undefined) {
    text('  ');
    if (s.faction.viking.state >= 1) {
      text('   ');
      if (s.quest_aes2 === 1) {
        text(' ');
        s.quest_aes2 = 2;
        text(' ');
      }
      text('  ');
      if (s.quest_aes2 >= 4 && s.quest_aes2 <= 19) {
        text(' ');
        s.quest_aes2 += 1;
        text(' ');
      }
      text('  ');
      if (s.quest_bro >= 30 && s.quest_bro < 37) {
        text(' ');
        s.quest_bro += 1;
        text(' ');
      }
      text('  ');
      if (s.marspro >= 1 && (s.cash < s.marspro || s.marsband3 === undefined)) {
        text(' ');
        delete s.marspro;
        text(' ');
      }
      text('   ');
      if (s.quest_aes2 >= 20) {
        text(' ');
        s.faction.viking.money += random(1000, 4000);
        text(' ');
      }
      text('   ');
      if (s.faction.viking.money <= 600000 && s.lossroll === 2) {
        text(' ');
        s.faction.viking.money += either(0, 0, 0, 500, 2450, 2200, 1200);
        text(' ');
      }
      text('  ');
      if (s.quest_aes8 >= 3 && s.lossroll === 5) {
        text(' ');
        s.faction.viking.money += either(500, 1000, 200, 100);
        text(' ');
      }
      text('  ');
      if (s.quest_aes9 >= 3 && s.lossroll === 4) {
        text(' ');
        s.faction.viking.money += either(1500, 1000, 1200, 500);
        text(' ');
      }
      text('  ');
      if (s.quest_aes10 >= 2 && s.lossroll === 1) {
        text(' ');
        s.faction.viking.money += either(1500, 1000, 200, 500);
        text(' ');
      }
      text('  ');
      if (s.faction.viking.money >= 150000 && s.lossroll === 1 && s.faction.viking.power <= 1999) {
        text(' ');
        s.faction.viking.money -= either(5000, 2450, 6200, 8200);
        text(' ');
        s.faction.viking.power += 1;
        text(' ');
      }
      text('  ');
      if (s.faction.viking.money >= 150000 && s.lossroll >= 3) {
        text(' ');
        s.faction.viking.money -= either(4500, 2450, 2600, 1800);
        text(' ');
      }
      text('  ');
      if (s.quest_aes3 === 4 && s.quest_valk <= 6) {
        text(' ');
        s.quest_valk += 1;
        text(' ');
      }
      text('  ');
      if (s.aeschall >= 1) {
        text(' ');
        s.aeschall -= 1;
        text(' ');
        if (s.aeschall === 0) {
          delete s.aeschall;
        }
        text('  ');
      }
      text('  ');
      if (s.aesfeastdone === undefined) {
        s.aesfeastdone = 0;
      }
      text(' ');
      if (s.aesfeastdone === 0) {
        text(' ');
        s.aesfeastdone = 3;
        text(' ');
      }
      text(' ');
      if (s.aesfeastdone >= 1) {
        text(' ');
        s.aesfeastdone -= 1;
        text(' ');
      }
      text('  ');
      if (s.quest_aes4 === 1) {
        text(' ');
        if (s.quest_aes4timer >= 1) {
          text(' ');
          s.quest_aes4timer -= 1;
          text(' ');
        }
        text('  ');
        if (s.quest_aes4timer === 0) {
          text(' ');
          s.quest_aes4 = 1;
          text(' ');
          delete s.quest_aes4timer;
          text(' ');
          delete s.quest_aes4task1;
          text(' ');
          delete s.quest_aes4loc;
          text(' ');
          delete s.quest_aes4quest;
          text(' ');
        }
        text(' ');
      }
      text('   ');
      if (s.quest_aes4quest >= 1) {
        text(' ');
        s.quest_aes4quest -= 1;
        text(' ');
        if (s.quest_aes4quest <= 0) {
          delete s.quest_aes4quest;
        }
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (s.quest_aes10 >= 2) {
      text(' ');
      t.valgardroll = random(1, 1000);
      text(' ');
      if (s.state === 0) {
        t.valgardroll = 69;
      }
      text(' ');
      if (t.valgardroll === 69) {
        s.quest_aes10 = 99;
      }
      text(' ');
    }
    text('  ');
    if (s.faction.christian.state >= 1) {
      text('   ');
      if (s.quest_catho7 >= 1 && s.quest_catho7 <= 6) {
        text(' ');
        s.quest_catho7 += 1;
        text(' ');
      }
      text('  ');
      if (s.quest_catho8 >= 1 && s.quest_catho8 <= 13) {
        text(' ');
        s.quest_catho8 += 1;
        text(' ');
      }
      text(' ');
      if (s.quest_catho8 >= 14) {
        text(' ');
        s.wine += 10;
        text(' ');
      }
      text('  ');
      if (s.quest_catho9 >= 2 && s.lossroll <= 2) {
        text(' ');
        s.faction.christian.power += either(0, 0, 0, 0, 1, 2, 6);
        text(' ');
        s.faction.christian.money += random(0, 545);
        text(' ');
      }
      text('  ');
      if (s.faction.christian.power >= 65) {
        text(' ');
        s.faction.christian.power += either(0, 0, 0, 0, 0, 0, 2, 1, 1, -2, -1, -1);
        text(' ');
      }
      text(' ');
      s.faction.christian.money += random(-250, 250);
      text('  ');
      if (s.faction.christian.money >= 650000 && s.faction.christian.power <= 999) {
        text(' ');
        if (s.lossroll === 1) {
          s.faction.christian.money -= 25000;
          s.faction.christian.power += random(0, 10);
        }
        text('  ');
        if (s.quest_catho4 >= 6 && s.lossroll >= 5) {
          s.faction.christian.power += random(0, 6);
        }
        text(' ');
      }
      text('   ');
      if (s.faction.christian.tradeven >= 1) {
        text(' ');
        s.faction.christian.money += s.faction.christian.tradeven * s.faction.ikaanos.prosp;
        text(' ');
      }
      text('  ');
      if (s.faction.christian.money >= 500000) {
        text(' ');
        if (s.lossroll === 2 && s.weatherroll >= 6) {
          s.faction.christian.money -= random(25000, 35000);
          s.faction.christian.influence = Math.round((s.faction.christian.influence + 0.02) * 100) / 100;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.faction.christian.money >= 600000 && s.faction.christian.men <= 250 && s.quest_catho4 >= 6) {
        text(' ');
        if (s.lossroll === 3) {
          s.faction.christian.money -= random(2500, 3500);
          s.faction.christian.men += 1;
        }
        text('  ');
        if (s.quest_catho4 >= 6 && s.lossroll >= 5) {
          s.faction.christian.men += random(0, 2);
          s.faction.christian.money -= random(1200, 2500);
        }
        text(' ');
      }
      text('   ');
      t.ironroll = random(1, 10);
      text(' ');
      if (s.quest_catho6 >= 2 && s.faction.christian.ironmen >= 0 && s.faction.christian.ironmen <= 79) {
        text(' ');
        if (t.ironroll <= 1) {
          s.faction.christian.ironmen += 1;
          s.faction.christian.power += 30;
        }
        text(' ');
      }
      text(' ');
      if (s.state === 0) {
        t.ironroll = 1;
      }
      text('  ');
      if (s.quest_catho6 >= 9 && s.faction.moon.power >= 500) {
        text(' ');
        if (s.irontask1 === 1 && t.ironroll <= 1 && s.faction.christian.ironmen >= 5) {
          text(' ');
          s.irontask1 = 2;
          text(' ');
          s.ironsilf1 = 1;
          text(' ');
          s.ironsilf2 = 1;
          text(' ');
          s.ironsilf3 = 1;
          text('  ');
        }
        text(' ');
      }
      text('  ');
      if (
        s.faction.christian.depravity <= 14 &&
        s.faction.ikaanos.corruption >= 90 &&
        s.lossroll === 1 &&
        s.weatherroll <= 2
      ) {
        text(' ');
        s.faction.christian.depravity += 1;
        text(' ');
      }
      text(' ');
      if (
        s.faction.christian.depravity >= 5 &&
        s.faction.ikaanos.corruption <= 19 &&
        s.lossroll === 1 &&
        s.weatherroll <= 2
      ) {
        text(' ');
        s.faction.christian.depravity -= 1;
        text(' ');
      }
      text('  ');
      if (s.faction.moon.power >= 1500) {
        text(' ');
        if (s.faction.christian.influence > 10) {
          s.faction.christian.influence = 10;
        }
        text(' ');
        if (s.faction.christian.power > 750) {
          s.faction.christian.power = 750;
        }
        text(' ');
      }
      text(' ');
      if (s.faction.christian.money < 10000) {
        s.faction.christian.money = random(10000, 11000);
      }
      text(' ');
      delete s.cathtrained;
      text('   ');
      if (s.quest_catho6 >= 3 && s.quest_catho6 <= 6) {
        text(' ');
        s.quest_catho6 += 1;
        text(' ');
      }
      text('  ');
      if (s.ironcrusades >= 5 && s.mcrel.faith === 5 && s.mcrel.devotion <= 128) {
        s.mcrel.devotion += 2;
      }
      text('  ');
      if (s.quest_catho10 === undefined) {
        s.quest_catho10 = 0;
      }
      text(' ');
      if (s.quest_catho5 >= 6 && s.quest_catho10 <= 1) {
        s.quest_catho10 += 1;
      }
      text('   ');
      if (s.rheadance >= 1) {
        text(' ');
        if (s.weatherroll <= 1 && s.lossroll <= 1 && s.faction.christian.depravity <= 14) {
          s.faction.christian.depravity += 1;
        }
        text(' ');
      }
      text('  ');
      if (s.sirenbook >= 2) {
        text(' ');
        if (s.weatherroll === 2 && s.lossroll === 3 && s.faction.christian.depravity <= 19) {
          text(' ');
          if (s.faction.christian.influence >= 4) {
            s.faction.christian.depravity += 1;
          }
        }
        text(' ');
      }
      text('  ');
      if (s.quest_catho10 >= 6) {
        text(' ');
        if (s.quest_catho11 <= 1) {
          s.quest_catho11 += 1;
        }
        text(' ');
        if (s.quest_catho11 === undefined) {
          s.quest_catho11 = 0;
        }
        text(' ');
      }
      text('  ');
      if (s.quest_catho11 >= 3 && s.quest_catho11 <= 5) {
        text(' ');
        s.quest_catho11 += 1;
        text(' ');
      }
      text(' ');
      if (s.quest_catho11 === 6) {
        s.quest_catho11 = 99;
      }
      text('  ');
      if (s.quest_catho11 === 8 && s.rheatype >= 3) {
        text(' ');
        s.quest_catho11 = 9;
        text(' ');
      }
      text('  ');
      if (s.apodays === undefined) {
        s.apodays = 7;
      }
      text(' ');
      if (s.apodays === 0) {
        s.apodays = 7;
      }
      text(' ');
      if (s.apodays >= 1) {
        s.apodays -= 1;
      }
      text(' ');
    }
    text('  ');
  }
  text('   ');
  s.kah_captain = random(1, 6);
  text('   ');
  if (s.gym1 === 0) {
    s.gym1 = 25;
  }
  text(' ');
  if (s.gym1 >= 1) {
    s.gym1 -= 1;
  }
  text(' ');
  if (s.gym2 === 0) {
    s.gym2 = 50;
  }
  text(' ');
  if (s.gym2 >= 1) {
    s.gym2 -= 1;
  }
  text('  ');
  s.issidact = 4;
  text(' ');
  if (s.masterwill >= 100) {
    s.issidact += 1;
  }
  text('  ');
  if (s.courtday === 0) {
    s.courtday = 3;
  }
  text(' ');
  if (s.courtday >= 1) {
    s.courtday -= 1;
  }
  text('  ');
  s.workroll = random(1, 6);
  text(' ');
  if (s.kaseyen7 >= 1) {
    s.kasey7roll -= 1;
  }
  text('  ');
  t.huntroll = random(1, 5);
  text(' ');
  t.huntroll2 = random(1, 5);
  text(' ');
  t.huntroll3 = random(1, 5);
  text(' ');
  if (s.diff >= 3) {
    t.huntroll -= 1;
    t.huntroll2 -= 1;
    t.huntroll3 -= 1;
  }
  text(' ');
  if (s.faction !== undefined) {
    if (s.faction.ikaanos.prosp <= 14) {
      t.huntroll -= 1;
      t.huntroll2 -= 1;
      t.huntroll3 -= 1;
    }
  }
  text(' ');
  if (s.hunt_imogen <= 8 && t.huntroll >= 1) {
    s.hunt_imogen += 1;
  }
  text(' ');
  if (s.hunt_black <= 8 && t.huntroll2 >= 1) {
    s.hunt_black += 1;
  }
  text(' ');
  if (s.hunt_wet <= 6 && t.huntroll3 >= 1) {
    s.hunt_wet += 1;
  }
  text(' ');
  if (s.back_hunt >= 3 && t.huntroll2 >= 1) {
    if (s.hunt_dark <= 8) {
      s.hunt_dark += 1;
    }
  }
  text(' ');
  if (s.hunt_avon <= 4 && t.huntroll3 >= 1) {
    s.hunt_avon += 1;
  }
  text(' ');
  if (s.hunt_cora <= 6 && t.huntroll >= 1) {
    s.hunt_cora += 1;
  }
  text('  ');
  if (s.wateryen3 === 2) {
    text(' ');
    if (s.falthday >= 1) {
      s.falthday -= either(0, 1, 2);
    }
    text(' ');
  }
  text(' ');
  if (s.scrapdeal === 2) {
    s.swag += 2;
  }
  text(' ');
  if (s.hamfire >= 1 && s.hamfire <= 89) {
    s.hamfire += 1;
  }
  text(' ');
  if (s.blackchar >= 1) {
    s.blackchar -= 1;
  }
  text(' ');
  if (s.blackchar2 >= 1) {
    s.blackchar2 -= 1;
  }
  text(' ');
  if (s.blackchar === 0) {
    delete s.blackchar;
  }
  text(' ');
  if (s.blackchar2 === 0) {
    delete s.blackchar2;
  }
  text(' ');
  s.shiftend = false;
  text(' ');
  if (s.assthief >= 1) {
    s.assthief -= 1;
  }
  text(' ');
  if (s.flooded >= 1) {
    s.flooded -= 1;
  }
  text(' ');
  s.tavactions = 3;
  text(' ');
  if (s.torimeat >= 250) {
    s.torimeat -= 250;
  }
  text(' ');
  if (s.wolfm > 0) {
    s.wolfm -= 1;
  }
  text(' ');
  if (s.wroolbus >= 1) {
    t.randrop = random(1, 10);
    if (t.randrop === 1) {
      s.faction.ikaanos.control -= 1;
    }
  }
  text(' ');
  if (s.banditgirl >= 0 && s.lossroll === 1) {
    s.banditgirl -= 1;
  }
  text(' ');
  if (s.boosterdays >= 1) {
    include('BoostParam');
  }
  text('  ');
  if (s.quest_clea === 2) {
    s.quest_clea = 3;
  }
  text('  ');
  if (s.quest_smr >= 23 && s.quest_smr <= 24) {
    text(' ');
    s.quest_smr += 1;
    text(' ');
  }
  text('  ');
  if (s.quest_smr >= 42 && s.quest_smr <= 47) {
    text(' ');
    s.quest_smr += 1;
    text(' ');
  }
  text('  ');
  if (s.quest_smr === 49) {
    text(' ');
    s.quest_smr = 50;
    text(' ');
  }
  text('  ');
  if (s.quest_smr === 30) {
    text(' ');
    s.quest_smr = 31;
    text(' ');
  }
  text('  ');
  if (s.quest_smr === 38 || s.quest_smr === 39) {
    text(' ');
    s.quest_smr += 1;
    text(' ');
  }
  text('  ');
  if (s.quest_smr >= 57 && s.quest_smr <= 61) {
    text(' ');
    s.quest_smr += 1;
    text(' ');
  }
  text('  ');
  if (s.geroinvest >= 1 && s.faction.ikaanos.control >= 15) {
    text(' ');
    t.gero = random(1, 100);
    text(' ');
    if (s.worldstart >= 1) {
      t.gero -= 2;
    }
    text(' ');
    if (t.gero <= 1) {
      delete s.kaseyen9;
      delete s.geroinvest;
    }
    text(' ');
  }
  text(' ');
  if (s.npc.av44.state === 0) {
    text(' ');
    if (s.ionafirst >= 4 && s.ionafirst <= 24) {
      s.ionafirst += 1;
    }
    text(' ');
  }
  text(' ');
  s.nicran = random(5, 125);
  text(' ');
  if (s.lossroll === 1) {
    s.nicran -= 25;
  }
  text(' ');
  if (s.healpart === 98) {
    delete s.healpart;
  }
  text(' ');
  if (s.healpart === 99) {
    s.healpart = 98;
  }
  text(' ');
  if (s.riteday > 0) {
    s.riteday -= 1;
  }
  text(' ');
  if (s.inve !== undefined) {
    text(' ');
    if (s.inve.bura.yield >= 1) {
      text(' ');
      s.inve.bura.storage += s.inve.bura.yield;
      text(' ');
      if (s.inve.bura.storage >= 100000) {
        s.inve.bura.storage = 100000;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  delete s.wcafe;
  text(' ');
  delete s.wrest;
  text(' ');
  delete s.tancwor;
  text('  ');
  if (s.quest_smr <= 5) {
    text(' ');
    s.quest_smr += 1;
    text(' ');
  }
  text(' ');
  if (s.quest_smr === 8) {
    text(' ');
    s.quest_smrlate = true;
    text(' ');
  }
  text(' ');
  if (s.quest_smr === 7) {
    text(' ');
    s.quest_smr = 8;
    text(' ');
  }
  text('   ');
  if (s.quest_bro >= 15 && s.quest_bro <= 19) {
    text(' ');
    s.quest_bro += 1;
    text(' ');
  }
  text(' ');
  if (s.palcred > 10000) {
    s.palcred = 10000;
  }
  text('   ');
  if (s.quest_reds >= 6 && s.quest_reds <= 7) {
    text(' ');
    s.quest_reds += 1;
    text(' ');
  }
  text('  ');
  if (s.quest_guard >= 5) {
    text(' ');
    t.solch = s.guardsera_men;
    text(' ');
    t.solch /= 10;
    text(' ');
    if (t.solch >= 40) {
      t.solch = 40;
    }
    text(' ');
    if (s.guardsera_capt === 1) {
      text(' ');
      t.mainsera = 50;
      text(' ');
      t.esca = 15;
      text(' ');
    } else if (s.guardsera_capt === 2) {
      text(' ');
      t.mainsera = 20;
      text(' ');
      t.esca = 20;
      text(' ');
    } else if (s.guardsera_capt === 3) {
      text(' ');
      t.mainsera = 100;
      text(' ');
      t.esca = 10;
      text(' ');
    }
    text(' ');
    if (s.guardsera_cont === 1) {
      t.esca += 5;
    }
    text('  ');
    if (
      s.faction.ikaanos.control <= 59 &&
      t.ran100 <= t.solch &&
      s.guardsera_cont === 1 &&
      s.guardsera_men >= 10 &&
      s.faction.warlord1.money >= 150
    ) {
      text(' ');
      s.faction.ikaanos.control += 1;
      text(' ');
    }
    text('  ');
    if (s.faction.warlord1.money >= 150 && t.mainsera >= 1) {
      text(' ');
      s.faction.warlord1.money -= t.mainsera;
      text(' ');
    }
    text('  ');
    if (s.faction.warlord1.money >= 150) {
      text(' ');
      s.faction.warlord1.money -= 100;
      text(' ');
    }
    text('  ');
    if (t.ran100 < t.esca && s.faction.ikaanos.control < 40 && s.guardsera_men >= 1) {
      text(' ');
      s.guardsera_men -= 1;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.sats !== undefined) {
    text('  ');
    s.sats.male += random(-2, 2);
    text(' ');
    s.sats.fem += random(-1, 1);
    text(' ');
    s.sats.watery += random(-1, 1);
    text(' ');
    s.sats.crystal += random(-1, 1);
    text('  ');
    if (s.faction.ikaanos.lib <= 74) {
      text(' ');
      if (s.sats.male <= 29) {
        s.sats.male += random(0, 1);
      }
      text(' ');
      if (s.sats.fem <= 29) {
        s.sats.fem += random(0, 1);
      }
      text(' ');
      if (s.sats.watery <= 29) {
        s.sats.watery += random(0, 1);
      }
      text(' ');
      if (s.sats.crystal <= 29) {
        s.sats.crystal += random(0, 1);
      }
      text(' ');
    }
    text('  ');
    if (s.faction.ikaanos.corruption >= 60 && s.faction.ikaanos.lib <= 59) {
      text(' ');
      if (s.sats.male >= 60) {
        s.sats.male -= random(0, 2);
      }
      text(' ');
      if (s.sats.fem >= 60) {
        s.sats.fem -= random(0, 2);
      }
      text(' ');
      if (s.sats.watery >= 60) {
        s.sats.watery -= random(0, 2);
      }
      text(' ');
      if (s.sats.crystal >= 60) {
        s.sats.crystal -= random(0, 2);
      }
      text(' ');
    }
    text('  ');
    if (s.faction.ikaanos.lib <= 59) {
      text(' ');
      if (s.sats.male >= 90) {
        s.sats.male -= random(0, 2);
      }
      text(' ');
      if (s.sats.fem >= 90) {
        s.sats.fem -= random(0, 2);
      }
      text(' ');
      if (s.sats.watery >= 90) {
        s.sats.watery -= random(0, 2);
      }
      text(' ');
      if (s.sats.crystal >= 90) {
        s.sats.crystal -= random(0, 2);
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.faction !== undefined) {
    text(' ');
    t.tax = random(450, 600);
    text(' ');
    if (s.faction.ikaanos.prosp <= 4) {
      t.tax -= 200;
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 9) {
      t.tax -= 100;
    }
    text(' ');
    if (s.faction.ikaanos.prosp >= 75) {
      t.tax += 25;
    }
    text(' ');
    if (s.faction.ikaanos.prosp >= 90) {
      t.tax += 200;
    }
    text(' ');
    if (s.faction.ikaanos.lib <= 19) {
      t.tax += 50;
    }
    text(' ');
    if (s.faction.ikaanos.lib >= 90) {
      t.tax -= 50;
    }
    text(' ');
    if (s.faction.ikaanos.state === 2) {
      text('  ');
      t.agov = -5;
      text(' ');
      if (s.npc.av11.state >= 0) {
        text('  ');
        if (s.npc.av11.admin <= 9) {
          t.agov -= 50;
        }
        text(' ');
        if (s.npc.av11.admin <= 19) {
          t.agov -= 50;
        }
        text(' ');
        if (s.npc.av11.willpower <= 14) {
          t.agov -= 10;
        }
        text(' ');
        if (s.npc.av11.discipline <= 24) {
          t.agov -= 10;
        }
        text(' ');
        if (s.npc.av11.likesadist >= 90) {
          t.agov -= 10;
        }
        text(' ');
        if (s.npc.av11.state === 1) {
          t.agov -= 30;
        }
        text('  ');
        if (s.npc.av11.admin >= 80) {
          t.agov += 50;
        }
        text(' ');
        if (s.npc.av11.admin >= 100) {
          t.agov += 50;
        }
        text(' ');
        if (s.npc.av11.willpower >= 80) {
          t.agov += 10;
        }
        text(' ');
        if (s.npc.av11.int >= 60) {
          t.agov += 10;
        }
        text(' ');
        if (s.npc.av11.int >= 90) {
          t.agov += 10;
        }
        text(' ');
        if (s.npc.av11.traitwork >= 80) {
          t.agov += 10;
        }
        text(' ');
        if (s.npc.av11.traitperf >= 90) {
          t.agov += 10;
        }
        text(' ');
        if (s.npc.av11.discipline >= 60) {
          t.agov += 5;
        }
        text(' ');
        if (s.npc.av11.discipline >= 90) {
          t.agov += 10;
        }
        text(' ');
        if (s.npc.av11.aca >= 90) {
          t.agov += 10;
        }
        text(' ');
        if (s.npc.av11.tech >= 90) {
          t.agov += 10;
        }
        text(' ');
        if (s.ariarule <= 250) {
          t.agov += 100;
        }
        text(' ');
        if (s.quest_aria >= 20 && s.ariawarrior >= 1) {
          t.agov *= 1.05;
        }
        text(' ');
        if (s.npc.av11.traitrel === 2 && s.npc.av11.devotion >= 80 && s.faction.moon.power >= 5000) {
          t.agov += either(-20, -50, -70, 50, 20, 80);
        }
        text(' ');
      }
      text(' ');
      t.tax += t.agov;
      text(' ');
      t.tax *= s.faction.ikaanos.control;
      text(' ');
    }
    text(' ');
    t.tax = Math.round(t.tax);
    text(' ');
    if (t.tax >= 1) {
      s.faction.ikaanos.money += t.tax;
    }
    text(' ');
  }
  text('  ');
  if (s.mctraitrepublic === 1) {
    text(' ');
    if (s.faction.ikaanos.money >= 5000000 && s.faction.ikaanos.control >= 10) {
      text(' ');
      s.faction.ikaanos.money -= random(1, 2000);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.quest_tori >= 5 && s.quest_tori <= 10) {
    text(' ');
    s.quest_tori += 1;
    text(' ');
  }
  text('  ');
  if (s.ariarule === undefined && s.quest_aria >= 20) {
    text(' ');
    s.ariarule = 0;
    text(' ');
    s.faction.rebel.state = -1;
    text(' ');
    if (s.rebcashy === undefined) {
      text(' ');
      s.faction.rebel.money *= 0.75;
      text(' ');
      if (s.faction.rebel.money >= 1) {
        t.cashey += s.faction.rebel.money;
      }
      text(' ');
      s.rebcashy = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.ariarule >= 0) {
    s.ariarule += 1;
  }
  text('   ');
  if (s.anta1 !== undefined) {
    text(' ');
    if (s.anta1.state === 0 && s.days >= 30) {
      s.anta1.state = 1;
    }
    text(' ');
    if (s.anta1.state >= 1) {
      text(' ');
      s.anta1.loc = either(3, 99, 25, 40, 99);
      text(' ');
      s.anta1.gold += either(4, 5, 10, -10, -9, 1, 1, 0, 0, 0, 0, 0);
      text(' ');
      if (s.anta1.gold < 1) {
        s.anta1.gold = 1;
      }
      text(' ');
      if (s.lossroll === 1 && s.faction.ikaanos.control >= 20) {
        s.faction.ikaanos.control -= 1;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.quest_dengi >= 4 && s.quest_dengi <= 7) {
    text(' ');
    t.dengiroll = random(1, 100);
    text(' ');
    t.dkilled = random(20, 35);
    text(' ');
    t.skilled = random(20, 65);
    text('  ');
    if (s.dengi_men <= 500) {
      t.skilled -= 5;
    }
    text(' ');
    if (s.dengi_men <= 1000) {
      t.skilled -= 5;
    }
    text(' ');
    if (s.dengi_men >= 2000) {
      t.skilled += 25;
    }
    text(' ');
    if (s.dengi_men >= 3000) {
      t.skilled += 25;
    }
    text(' ');
    if (s.dengi_men >= 4000) {
      t.skilled += 25;
    }
    text(' ');
    if (s.dengi_men >= 5000) {
      t.skilled += 100;
    }
    text(' ');
    if (s.faction.ikaanos.men <= 3000) {
      t.dkilled -= 5;
    }
    text(' ');
    if (s.faction.ikaanos.men >= 6000) {
      t.dkilled += 5;
    }
    text(' ');
    if (s.faction.ikaanos.men >= 8000) {
      t.dkilled += 15;
    }
    text(' ');
    if (s.faction.ikaanos.men >= 10000) {
      t.dkilled += 25;
    }
    text(' ');
    if (s.faction.ikaanos.men >= 15000) {
      t.dkilled += 25;
    }
    text(' ');
    if (s.faction.ikaanos.men >= 20000) {
      t.dkilled += 25;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 19) {
      t.dkilled -= 2;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 90) {
      t.dkilled += 20;
    }
    text(' ');
    if (s.battleship >= 2) {
      t.dkilled += 15;
    }
    text(' ');
    if (s.faction.moon.power >= 12000) {
      t.dkilled += 20;
    }
    text(' ');
    if (s.faction.viking.power >= 100) {
      t.dkilled += 3;
      if (s.faction.viking.men >= 100) {
        s.faction.viking.men -= 1;
      }
    }
    text(' ');
    if (s.faction.viking.power >= 1000) {
      t.dkilled += 10;
      if (s.faction.viking.men >= 100) {
        s.faction.viking.men -= 2;
      }
    }
    text(' ');
    if (s.faction.cyker.power >= 900) {
      t.dkilled += 5;
      if (s.faction.cyker.men >= 200) {
        s.faction.cyker.men -= 3;
      }
    }
    text(' ');
    s.faction.ikaanos.men -= t.skilled;
    text(' ');
    s.dengi_men -= t.dkilled;
    text('  ');
    if (t.dengiroll <= 20) {
      s.faction.ikaanos.control -= 1;
    }
    text(' ');
    if (t.dengiroll <= 25) {
      s.faction.ikaanos.prosp -= 1;
    }
    text(' ');
    if (t.dengiroll >= 80 && s.faction.ikaanos.power >= 900) {
      s.faction.ikaanos.power -= 100;
    }
    text(' ');
    if (t.dengiroll <= 50 && s.hunt_imogen >= 1) {
      s.hunt_imogen -= 2;
    }
    text(' ');
    if (s.hunt_imogen < 0) {
      s.hunt_imogen = 0;
    }
    text('  ');
    if (s.dengi2en1 === undefined && t.dengiroll <= 85) {
      s.dengi2en1 = 1;
    }
    text(' ');
    if (s.dengi2en2 === undefined && t.dengiroll >= 65) {
      s.dengi2en2 = 1;
    }
    text(' ');
    if (s.dengi2en3 === undefined && t.dengiroll >= 70) {
      s.dengi2en3 = 1;
    }
    text(' ');
    if (s.dengi2en4 === undefined && t.dengiroll <= 40) {
      s.dengi2en4 = 1;
    }
    text(' ');
    if (s.dengi2en5 === undefined && t.dengiroll >= 41) {
      s.dengi2en5 = 1;
    }
    text(' ');
    if (s.dengi2en6 === undefined && t.dengiroll <= 20) {
      s.dengi2en6 = 1;
    }
    text(' ');
    if (s.dengi2en9 === undefined && t.dengiroll >= 75) {
      s.dengi2en9 = 1;
    }
    text(' ');
    if (s.dengi2en10 === undefined && t.dengiroll >= 55) {
      s.dengi2en10 = 1;
    }
    text(' ');
    if (s.dengi2en11 === undefined && t.dengiroll >= 40 && t.dengiroll <= 67) {
      s.dengi2en11 = 1;
    }
    text(' ');
    if (s.dengi2en12 === undefined && t.dengiroll >= 15 && t.dengiroll <= 50) {
      s.dengi2en12 = 1;
    }
    text(' ');
    if (s.dengi2en13 === undefined && t.dengiroll >= 78) {
      s.dengi2en13 = 1;
    }
    text('   ');
    if (s.dengi_men <= 50 && s.quest_dengi !== 10) {
      text(' ');
      s.quest_dengi = 99;
      text(' ');
      delete s.dengi_men;
      text(' ');
      delete s.dengi2en1;
      text(' ');
      delete s.dengi2en2;
      text(' ');
      delete s.dengi2en3;
      text(' ');
      delete s.dengi2en4;
      text(' ');
      delete s.dengi2en5;
      text(' ');
      delete s.dengi2en6;
      text(' ');
      delete s.dengi2en7;
      text(' ');
      delete s.dengi2en8;
      text(' ');
      delete s.dengi2en9;
      text(' ');
      delete s.dengi2en10;
      text(' ');
      delete s.dengi2en11;
      text(' ');
      delete s.dengi2en12;
      text(' ');
      delete s.dengi2en13;
      text(' ');
      delete s.dengi2en14;
      text(' ');
      delete s.dengi2en15;
      text(' ');
      delete s.dengi2en16;
      text(' ');
      delete s.dengi2en17;
      text(' ');
      delete s.dengi2en18;
      text(' ');
      delete s.dengi2en19;
      text(' ');
      delete s.dengi2en20;
      text(' ');
      delete s.dengi2en99;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  s.relwinds = either(-5, -15, -15, -7, -10, 0, 0, 5, 6, 14, 15, 5, 5, 20, 30, 15, 10, 0, 0, 5, 6, 10, -5);
  text('  ');
  if (s.quest_dengi >= 99 && s.dengi2en99 >= 1) {
    text(' ');
    delete s.dengi2en99;
    text(' ');
  }
  text('  ');
  if (s.duracap <= 5000) {
    s.duracap += random(45, 50);
  }
  text(' ');
  if (s.pcorescap <= 5000) {
    s.pcorescap += random(45, 24);
  }
  text(' ');
  if (s.steelcap >= -200) {
    s.steelcap += either(-5, -50, 40, -150, 140, 100, -45, 50);
  }
  text(' ');
  if (s.woodcap >= -200) {
    s.woodcap += either(-5, -50, 40, -150, 140, 100, -45, 50);
  }
  text(' ');
  if (s.connectcap >= -200) {
    s.connectcap += either(-5, -50, 40, -200, 140, 100, -45, 50);
  }
  text(' ');
  if (s.steelcap <= 1200) {
    s.steelcap += either(5, 50, 40, 150, 140, 100, 45);
  }
  text(' ');
  if (s.woodcap <= 1200) {
    s.woodcap += either(5, 5, 40, 15, 140, 100, 45);
  }
  text(' ');
  if (s.connectcap <= 1200) {
    s.connectcap += either(5, 50, 40, 20, 140, 10, 45);
  }
  text(' ');
  if (s.skincap >= 0) {
    s.skincap += random(1, 4);
  }
  text(' ');
  if (s.skincap <= 260) {
    s.skincap += random(1, 25);
  }
  text(' ');
  if (s.skincap >= 1000) {
    s.skincap -= random(1, 50);
  }
  text(' ');
  if (s.swagcap >= -100) {
    s.swagcap += random(1, 8);
  }
  text(' ');
  if (s.swagcap <= 499) {
    s.swagcap += random(1, 25);
  }
  text(' ');
  if (s.swagcap >= 2500) {
    s.swagcap -= random(-25, 15);
  }
  text(' ');
  if (s.swagcap >= 5000) {
    s.swagcap -= random(-20, 112);
  }
  text(' ');
  if (s.swagcap >= 15000) {
    s.swagcap -= random(-25, 300);
  }
  text(' ');
  if (s.connectcap === undefined) {
    text(' ');
    s.connectcap = 5544312;
    text(' ');
    s.woodcap = 10950094;
    text(' ');
    s.steelcap = 9580011;
    text(' ');
  }
  text(' ');
  if (s.diff <= 2) {
    text(' ');
    if (s.woodcap <= 500000) {
      s.woodcap += 150;
    }
    text(' ');
    if (s.steelcap <= 500000) {
      s.steelcap += 150;
    }
    text(' ');
    if (s.faction !== undefined) {
      text(' ');
      if (s.faction.ikaanos.prosp >= 75) {
        s.woodcap += 50;
        s.steelcap += 50;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.faction !== undefined) {
    text(' ');
    if (s.faction.ikaanos.prosp <= 19) {
      s.woodcap -= 50;
      s.steelcap -= 50;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 9) {
      s.woodcap -= 50;
      s.steelcap -= 50;
    }
    text(' ');
    if (s.faction.ikaanos.state === 1 && s.faction.ikaanos.men < 200) {
      s.faction.ikaanos.men = 200;
    }
    text(' ');
    if (s.faction.ikaanos.state === 2 && s.faction.ikaanos.men < 150) {
      s.faction.ikaanos.men = 150;
    }
    text(' ');
  }
  text(' ');
  if (s.woodcap < 0) {
    s.woodcap = 0;
  }
  text(' ');
  if (s.steelcap < 0) {
    s.steelcap = 0;
  }
  text(' ');
  if (s.connectcap < 0) {
    s.connectcap = 0;
  }
  text(' ');
  if (s.knifecap >= 3000) {
    s.knifecap -= random(60, 200);
  }
  text(' ');
  if (s.swordcap >= 3000) {
    s.swordcap -= random(10, 200);
  }
  text(' ');
  if (s.wakicap >= 5000) {
    s.wakicap -= random(10, 100);
  }
  text(' ');
  if (s.katanacap >= 5000) {
    s.katanacap -= random(10, 100);
  }
  text(' ');
  if (s.gswordcap >= 5000) {
    s.gswordcap -= random(10, 100);
  }
  text(' ');
  if (s.spearcap >= 5000) {
    s.spearcap -= random(100, 200);
  }
  text(' ');
  if (s.crossbowcap >= 2000) {
    s.crossbowcap -= random(20, 170);
  }
  text(' ');
  if (s.pistolcap >= 2000) {
    s.pistolcap -= random(10, 130);
  }
  text(' ');
  if (s.riflecap >= 2000) {
    s.riflecap -= random(10, 130);
  }
  text(' ');
  if (s.shotguncap >= 2000) {
    s.shotguncap -= random(10, 160);
  }
  text(' ');
  if (s.priflecap >= 3000) {
    s.priflecap -= random(10, 200);
  }
  text(' ');
  if (s.autoriflecap >= 5000) {
    s.autoriflecap -= random(10, 70);
  }
  text(' ');
  if (s.rifle50cap >= 5000) {
    s.rifle50cap -= random(10, 100);
  }
  text(' ');
  if (s.glcap >= 5000) {
    s.glcap -= random(10, 30);
  }
  text(' ');
  if (s.plasmacap >= 5000) {
    s.plasmacap -= random(5, 25);
  }
  text(' ');
  if (s.coilcap >= 5000) {
    s.coilcap -= random(10, 50);
  }
  text(' ');
  if (s.faction !== undefined) {
    text(' ');
    if (s.faction.ikaanos.control <= 9) {
      text(' ');
      if (s.knifecap >= 300) {
        s.knifecap -= random(10, 100);
      }
      text(' ');
      if (s.swordcap >= 300) {
        s.swordcap -= random(10, 100);
      }
      text(' ');
      if (s.wakicap >= 500) {
        s.wakicap -= random(10, 100);
      }
      text(' ');
      if (s.katanacap >= 500) {
        s.katanacap -= random(10, 100);
      }
      text(' ');
      if (s.gswordcap >= 500) {
        s.gswordcap -= random(10, 100);
      }
      text(' ');
      if (s.spearcap >= 500) {
        s.spearcap -= random(10, 100);
      }
      text(' ');
      if (s.crossbowcap >= 500) {
        s.crossbowcap -= random(10, 100);
      }
      text(' ');
      if (s.pistolcap >= 500) {
        s.pistolcap -= random(10, 100);
      }
      text(' ');
      if (s.riflecap >= 500) {
        s.riflecap -= random(10, 100);
      }
      text(' ');
      if (s.shotguncap >= 500) {
        s.shotguncap -= random(10, 100);
      }
      text(' ');
      if (s.priflecap >= 500) {
        s.priflecap -= random(10, 100);
      }
      text(' ');
      if (s.autoriflecap >= 500) {
        s.autoriflecap -= random(10, 100);
      }
      text(' ');
      if (s.rifle50cap >= 500) {
        s.rifle50cap -= random(10, 100);
      }
      text(' ');
      if (s.glcap >= 2000) {
        s.glcap -= random(1, 10);
      }
      text(' ');
      if (s.plasmacap >= 2000) {
        s.plasmacap -= random(10, 20);
      }
      text(' ');
      if (s.coilcap >= 2000) {
        s.coilcap -= random(10, 20);
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.worldstart >= 1) {
    text(' ');
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      text(' ');
      s.promod = random(10, 15);
      text(' ');
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 4 && s.faction.ikaanos.prosp >= 1) {
      text(' ');
      s.promod = random(20, 30);
      text(' ');
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 0) {
      text(' ');
      s.promod = random(35, 60);
      text(' ');
    }
    text(' ');
    s.promod *= 0.01;
    text(' ');
  }
  text('  ');
  if (s.faction !== undefined) {
    text(' ');
    if (s.faction.christian.men <= 0 || s.faction.christian.power <= 0) {
      text(' ');
      s.faction.christian.state = -1;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.loan >= 1) {
    text(' ');
    s.loan -= 1;
    text(' ');
    if (s.loan <= 0) {
      delete s.loan;
    }
    text(' ');
  }
  text(' ');
  if (s.mctraitdebt >= 25) {
    s.mctraitdebt -= 25;
  }
  text(' ');
  if (s.mctraitdebt <= 24) {
    delete s.mctraitdebt;
  }
  text(' ');
  if (s.marsband1 >= 1 || s.marsband2 >= 1 || s.marsband3 >= 1) {
    text(' ');
    t.marseffect = true;
    text(' ');
    t.bandit = 0;
    text(' ');
  }
  text(' ');
  if (s.hamcap !== undefined) {
    text(' ');
    if (s.hamcap[0] <= 790) {
      s.hamcap[0] += 10;
    }
    text(' ');
    if (s.hamcap[1] <= 395) {
      s.hamcap[1] += 5;
    }
    text(' ');
  }
  text(' ');
  t.stamdown = random(1, 20);
  text(' ');
  if (s.mctraitglut >= 75 && t.stamdown === 1 && s.masterstamina >= 50) {
    s.masterstamina -= 1;
  }
  text(' ');
  delete s.nogamble;
  text(' ');
  if (s.dakbirth !== undefined) {
    text(' ');
    if (s.dakbirth >= 1) {
      s.dakbirth -= 1;
    }
    text(' ');
  }
  text(' ');
  if (s.amirdays >= 1) {
    s.amirdays -= 1;
  }
  text(' ');
  if (s.amirdays === 0) {
    delete s.amirdays;
  }
  text(' ');
  if (s.quest_bro === 12 || s.quest_bro === 13) {
    s.quest_bro += 1;
  }
  text(' ');
  if (s.invdays >= 1) {
    s.invdays -= 1;
  }
  text(' ');
  s.toshitea = 5;
  text(' ');
  s.nipplerounds = 0;
  text(' ');
  if (s.quest_mai >= 10) {
    text(' ');
    if (s.todung >= 1 && s.lossroll <= 3) {
      s.todung -= 1;
    }
    text(' ');
    if (s.impflowers_toshi === undefined) {
      text(' ');
      s.impflowers_toshi = 0;
      text(' ');
      s.gale_toshi = 0;
      text(' ');
    }
    text(' ');
    if (s.inve.harg.three >= 2 && s.lossroll <= 3) {
      s.impflowers_toshi += 1;
    }
    text(' ');
    if (s.inve.harg.three >= 3 && s.lossroll <= 3) {
      s.gale_toshi += 1;
    }
    text(' ');
  }
  text('  ');
  if (s.holidays >= 1) {
    text(' ');
    s.holidays -= 1;
    text(' ');
    s.faction.ikaanos.prosp += 1;
    text(' ');
    if (s.holiday === 2) {
      s.faction.ikaanos.corruption += 1;
    }
    text(' ');
    if (s.holiday === 4) {
      s.faction.ikaanos.control += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.holidays === 0) {
    delete s.holidays;
  }
  text(' ');
  if (s.ticket >= 1) {
    s.cash -= s.ticket;
  }
  text(' ');
  if (s.aca_work >= 1) {
    text(' ');
    delete s.aca_count;
    text(' ');
    delete s.aca_days;
    text(' ');
    delete s.aca_lost;
    text(' ');
  }
  text(' ');
  if (
    s.quest_sera === 6 &&
    s.serafight1 === undefined &&
    s.serafight2 === undefined &&
    s.serafight3 === undefined &&
    s.serawait >= 1
  ) {
    s.serawait -= 1;
  }
  text(' ');
  if (s.quest_sera === 6) {
    text(' ');
    if (s.serafight1 === 1 || s.serafight2 === 1 || s.serafight3 === 1) {
      text(' ');
      if (s.faction.warlord1.power >= 10) {
        s.faction.warlord1.power -= 1;
      }
      text(' ');
      if (s.faction.warlord1.men >= 20) {
        s.faction.warlord1.men -= 3;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.aimstore !== undefined) {
    text(' ');
    s.aimstore[6] += 1;
    text(' ');
    s.aimstore[9] += 1;
    text(' ');
    s.aimstore[10] += 1;
    text(' ');
  }
  text(' ');
  if (s.plstock !== undefined) {
    text(' ');
    if (s.plstock <= 0 && s.diff === 3) {
      s.plstock -= 3;
    }
    text(' ');
    s.plstock -= 15;
    text(' ');
    s.plstock += random(10, 25);
    text(' ');
    if (s.diff === 3) {
      s.plstock -= 3;
    }
    text(' ');
    if (s.plstock <= 0) {
      s.plstock = 0;
    }
    text(' ');
  }
  text(' ');
  if (s.magstock !== undefined) {
    text(' ');
    if (s.magstock <= 0 && s.diff === 3) {
      s.magstock -= 3;
    }
    text(' ');
    s.magstock -= 15;
    text(' ');
    s.magstock += random(12, 35);
    text(' ');
    if (s.diff === 3) {
      s.magstock -= 3;
    }
    text(' ');
    if (s.magstock <= 0) {
      s.magstock = 0;
    }
    text(' ');
  }
  text('  ');
  if (s.quest_aria >= 20 && s.ariawarrior >= 1) {
    text(' ');
    if (s.npc.av11.traitrel === 2 && s.npc.av11.devotion >= 60) {
      t.ariactm = true;
    }
    text(' ');
    if (s.lossroll <= 2) {
      s.faction.ikaanos.men += 1;
      s.faction.ikaanos.power += 3;
    }
    text(' ');
    if (s.lossroll === 1 && s.faction.moon.power >= 7500 && t.ariactm !== true) {
      s.faction.ikaanos.power -= 10;
    }
    text(' ');
  }
  text(' ');
  if (s.quest_amel >= 8 && s.bandits >= 10000) {
    text(' ');
    if (s.lossroll <= 3) {
      text(' ');
      s.ashraid1 = random(1, 3);
      text(' ');
      s.ashraid2 = random(1, 3);
      text(' ');
      s.ashraid3 = random(1, 3);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.ownnanite >= 1) {
    text(' ');
    t.ra = random(2, 15);
    text('  ');
    if (s.npc.av56.dayblock === 14 && s.npc.av56.state >= 1 && s.npc.av56.bondage <= 0 && s.npc.av56.health >= 5) {
      text(' ');
      t.ra *= 3;
      text(' ');
    }
    text(' ');
    s.nanites += t.ra;
    text(' ');
  }
  text(' ');
  s.phase1spec1 = false;
  text(' ');
  s.phase1spec2 = false;
  text(' ');
  s.phase1spec3 = false;
  text(' ');
  s.phase2spec1 = false;
  text(' ');
  s.phase2spec2 = false;
  text(' ');
  s.phase3spec1 = false;
  text(' ');
  s.phase3spec2 = false;
  text(' ');
  s.girlphase = 1;
  text(' ');
  s.girlroll = random(1, 5);
  text(' ');
  s.girlroll2 = random(1, 4);
  text(' ');
  s.endevent = 0;
  text(' ');
  if (s.tired === true) {
    text(' ');
    s.stampoints -= 3;
    text(' ');
    s.masterhealth -= 4;
    text(' ');
  }
  text(' ');
  s.cumbuild += 2;
  text(' ');
  s.masterfilth -= 8;
  text(' ');
  s.showered = false;
  text(' ');
  s.cancelmakeout = false;
  text(' ');
  s.oraltimetotal = 0;
  text(' ');
  s.pussytimetotal = 0;
  text(' ');
  s.analtimetotal = 0;
  text(' ');
  if (s.prefuck >= 1 && s.lossroll === 2) {
    s.prefuck -= 1;
  }
  text(' ');
  if (s.prefuck === 0) {
    delete s.prefuck;
  }
  text('  ');
  if (s.artcorrupt >= 1 && s.corfester <= 150) {
    s.corfester += s.artcorrupt;
  }
  text('  ');
  t.ranrel = random(1, 100);
  text(' ');
  if (s.mcrel.faith <= 1) {
    text('  ');
    if (s.masterwill <= 99 && s.mcrel.devotion >= 100 && t.ranrel <= 10) {
      text(' ');
      s.masterwill += 1;
      text(' ');
    }
    text(' ');
    if (s.tech >= 80 && t.ranrel >= 90 && s.mcrel.devotion <= 89) {
      s.mcrel.devotion += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.mcrel.faith >= 2) {
    text('  ');
    if (s.mctraitpreach >= 75) {
      s.mcrel.devotion += 2;
    }
    text(' ');
  }
  text('  ');
  if (s.faction !== undefined) {
    text(' ');
    t.cityroll = random(1, 20);
    text(' ');
    if (s.aimstore !== undefined) {
      text(' ');
      if (s.aimstore[4] >= 4 && s.faction.ikaanos.prosp <= 69 && t.cityroll === 1) {
        s.faction.ikaanos.prosp += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.kaseytrade >= 3 && s.faction.ikaanos.prosp <= 69 && t.cityroll === 2) {
      s.faction.ikaanos.prosp += 1;
    }
    text(' ');
    if (s.stralsund >= 1 && s.faction.ikaanos.prosp <= 64 && t.cityroll === 3) {
      s.faction.ikaanos.prosp += 1;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 80 && s.faction.ikaanos.prosp <= 64 && t.cityroll === 4) {
      s.faction.ikaanos.prosp += 1;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 9 && s.faction.ikaanos.prosp >= 10 && t.cityroll <= 2) {
      s.faction.ikaanos.prosp -= 1;
    }
    text('  ');
    if (s.faction.ikaanos.control <= 49 && s.npcpatrols >= 1) {
      text(' ');
      t.guardcheck = s.guardpool;
      text(' ');
      t.guardcheck /= 10;
      text('  ');
      t.guardroll = random(1, 100);
      text(' ');
      if (t.guardroll < t.guardcheck) {
        text(' ');
        s.faction.ikaanos.control += 1;
        text(' ');
        t.incst = random(1, 100);
        text(' ');
        if (s.mctraitlaw >= 100) {
          t.incst -= 4;
        }
        text(' ');
        if (t.incst <= 2 && s.faction.ikaanos.standing <= 9) {
          s.faction.ikaanos.standing += 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.faction.ikaanos.control <= 89) {
      text(' ');
      if (s.lossroll === 1) {
        s.faction.bandit.men += 5;
      }
      text(' ');
    }
    text(' ');
    if (s.faction.ikaanos.control <= 49) {
      text(' ');
      if (s.lossroll === 1) {
        s.faction.bandit.men += 5;
      }
      text(' ');
    }
    text(' ');
    if (s.faction.ikaanos.control <= 9 || s.faction.ikaanos.prosp <= 19) {
      text(' ');
      if (s.lossroll <= 3 && s.faction.bandit.men <= 22000) {
        s.faction.bandit.men += 15;
      }
      text(' ');
    }
    text('  ');
    if (s.faction.ikaanos.men <= 9999) {
      text(' ');
      if (s.faction.ikaanos.money >= 100000 && s.lossroll <= 2) {
        text(' ');
        s.faction.ikaanos.men += either(25, 45, 100);
        text(' ');
        s.faction.ikaanos.money -= either(6000, 4500, 10000);
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.corfester >= 150) {
      text(' ');
      t.corroll = random(1, 100);
      text(' ');
      if (s.credit >= 10000) {
        t.corroll -= 3;
      }
      text(' ');
      if (s.credit >= 15000) {
        t.corroll -= 2;
      }
      text(' ');
      if (s.credit >= 25000) {
        t.corroll -= 5;
      }
      text(' ');
      if (s.credit >= 35000) {
        t.corroll -= 5;
      }
      text(' ');
      if (s.credit >= 50000) {
        t.corroll -= 5;
      }
      text(' ');
      if (s.credit >= 100000) {
        t.corroll -= 15;
      }
      text(' ');
      if (s.credit >= 250000) {
        t.corroll -= 35;
      }
      text(' ');
      if (s.faction.ikaanos.corruption <= 49 && t.corroll <= 1 && s.credit <= 34999) {
        text(' ');
        s.faction.ikaanos.corruption += 1;
        s.corfester -= 2;
        text(' ');
      }
      text(' ');
      if (s.faction.ikaanos.corruption <= 59 && t.corroll <= 1 && s.credit <= 99999 && s.credit >= 35000) {
        text(' ');
        s.faction.ikaanos.corruption += 1;
        s.corfester -= 2;
        text(' ');
      }
      text(' ');
      if (s.faction.ikaanos.corruption <= 74 && t.corroll <= 1 && s.credit >= 250000) {
        text(' ');
        s.faction.ikaanos.corruption += 1;
        s.corfester -= 2;
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.facen.e8 >= 1 || s.facen.e7 >= 1) {
      text(' ');
      if (s.lossroll <= 3 && s.weatherroll <= 3 && s.faction.christian.power >= 121) {
        s.faction.christian.power -= 1;
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.quest_aria >= 9 && s.quest_aria <= 11) {
    text(' ');
    if (s.npc.av11.state === 0 && s.faction.rebel.state >= 1) {
      text(' ');
      if (s.faction.rebel.power <= 2997) {
        s.faction.rebel.power += 3;
      }
      text(' ');
      if (s.faction.rebel.men <= 1998) {
        s.faction.rebel.men += 2;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.quest_book === 4 || s.quest_book === 5) {
    text(' ');
    if (s.lesanogive === undefined) {
      s.lesanogive = 1;
    }
    text(' ');
    s.lesanogive += 1;
    text(' ');
    if (s.lesanogive >= 50) {
      s.ownlesano += 1;
      s.lesanogive = 1;
    }
    text(' ');
  }
  text('  ');
  if (s.mch !== undefined) {
    text(' ');
    if (s.mch.yardslot20.type === 17 && s.mch.yardslot20.setting1 === 1) {
      text(' ');
      if (s.darkdung >= 1) {
        s.darkdung -= 1;
      }
      text(' ');
      if (s.darkdung < 0) {
        s.darkdung = 0;
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot20.type === 15) {
      text(' ');
      if (s.mch.yardslot20.other9 <= 360) {
        s.mch.yardslot20.other9 += 1;
      }
      text(' ');
      if (s.mch.yardslot20.other9 === 60) {
        s.mch.yardslot20.farmterrain = 0.55;
      }
      text(' ');
      if (s.mch.yardslot20.other9 === 120) {
        s.mch.yardslot20.farmterrain = 0.6;
      }
      text(' ');
      if (s.mch.yardslot20.other9 === 180) {
        s.mch.yardslot20.farmterrain = 0.65;
      }
      text(' ');
      if (s.mch.yardslot20.other9 === 240) {
        s.mch.yardslot20.farmterrain = 0.7;
      }
      text(' ');
      if (s.mch.yardslot20.other9 === 300) {
        s.mch.yardslot20.farmterrain = 0.75;
      }
      text(' ');
      if (s.mch.yardslot20.other9 === 360) {
        s.mch.yardslot20.farmterrain = 0.8;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mch !== undefined) {
    text('  ');
    if (s.mch.yardslot1.type === 1 && s.mcrel.devotion <= 89) {
      text(' ');
      if (s.mcrel.faith === 6) {
        s.mcrel.devotion += s.mch.yardslot1.level2;
      }
      text(' ');
    }
    text('  ');
    if (s.mch.yardslot9.type === 15 && s.quest_ave >= 3) {
      text(' ');
      t.fesc = random(1, 100);
      text(' ');
      if (s.mch.yardslot9.other6 <= 4) {
        t.fesc -= 15;
      }
      text(' ');
      if (s.mch.yardslot9.other6 <= 9) {
        t.fesc -= 5;
      }
      text(' ');
      if (t.fesc <= 0 && s.mch.yardslot9.other5 >= 3) {
        s.mch.yardslot9.other5 -= 1;
      }
      text(' ');
      if (s.mch.yardslot9.other5 < 0) {
        s.mch.yardslot9.other5 = 0;
      }
      text(' ');
    }
    text('  ');
    if (s.mch.yardslot20.type === 15) {
      text(' ');
      t.fesc = random(1, 100);
      text(' ');
      if (s.mch.yardslot20.other6 <= 4) {
        t.fesc -= 15;
      }
      text(' ');
      if (s.mch.yardslot20.other6 <= 9) {
        t.fesc -= 5;
      }
      text(' ');
      if (t.fesc <= 0 && s.mch.yardslot20.other5 >= 3) {
        s.mch.yardslot20.other5 -= 1;
      }
      text(' ');
      if (s.mch.yardslot20.other5 < 0) {
        s.mch.yardslot20.other5 = 0;
      }
      text(' ');
    }
    text('  ');
    if (s.mch.yardslot5.type === 11) {
      text(' ');
      if (s.hardfester <= 89) {
        s.hardfester += 1;
      }
      text(' ');
      if (s.workfester <= 89) {
        s.workfester += 1;
      }
      text('  ');
    }
    text('  ');
    if (s.days >= 50) {
      text(' ');
      if (t.ran100 <= 5 && s.repairfester <= 99) {
        s.repairfester += 1;
      }
      text(' ');
    }
    text('  ');
    if (s.mch.yardslot1.type === 6) {
      text(' ');
      s.goodfester += 1;
      text(' ');
      if (s.mch.yardslot1.level >= 1) {
        text(' ');
        s.goodfester += 1;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot1.level >= 2) {
        text(' ');
        s.goodfester += 1;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot1.level2 >= 1) {
        text(' ');
        s.goodfester += s.mch.yardslot1.level2;
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.mch.yardslot2.type === 6) {
      text(' ');
      s.goodfester += 1;
      text(' ');
      if (s.mch.yardslot2.level >= 1) {
        text(' ');
        s.goodfester += 1;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot2.level >= 2) {
        text(' ');
        s.goodfester += 1;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot2.level2 >= 1) {
        text(' ');
        s.goodfester += s.mch.yardslot2.level2;
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.mch.yardslot5.type === 6) {
      text(' ');
      s.goodfester += 1;
      text(' ');
      if (s.mch.yardslot5.level >= 1) {
        text(' ');
        s.goodfester += 1;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot5.level >= 2) {
        text(' ');
        s.goodfester += 1;
        text(' ');
      }
      text(' ');
      if (s.mch.yardslot5.level2 >= 1) {
        text(' ');
        s.goodfester += s.mch.yardslot5.level2;
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.mch.liveroom.level >= 1) {
      s.goodfester += 1;
    }
    text(' ');
    if (s.mch.liveroom.level >= 2) {
      s.goodfester += 1;
    }
    text(' ');
    if (s.mch.kitchen.level === 0) {
      t.influ -= 1;
    }
    text(' ');
    if (s.mch.kitchen.level >= 1) {
      s.goodfester += 1;
    }
    text(' ');
    if (s.mch.kitchen.level >= 2) {
      s.goodfester += 1;
    }
    text(' ');
    if (s.mch.kitchen.level2 >= 2) {
      s.goodfester += 1;
    }
    text(' ');
    if (s.mch.bathroom.level === 0 && s.badfester <= 19) {
      s.badfester += 1;
    }
    text(' ');
    if (s.mch.bathroom.level >= 2) {
      s.goodfester += 1;
    }
    text(' ');
    if (s.mch.bathroom.level2 >= 2) {
      s.goodfester += 1;
    }
    text(' ');
    if (s.mch.bathroom.level2 >= 3) {
      s.goodfester += 1;
    }
    text(' ');
    t.actcont = 0;
    text(' ');
    if (s.incense === 1) {
      s.goodfester += 1;
    }
    text('  ');
    if (s.mch.stats.wood >= 2 && s.ownfusion === undefined) {
      s.goodfester += 1;
    }
    text(' ');
    if (s.ownfusion === undefined && s.mch.stats.wood >= 1) {
      text(' ');
      s.mch.stats.wood -= 4;
      text(' ');
    }
    text(' ');
    if (s.mch.stats.wood < 0) {
      s.mch.stats.wood = 0;
    }
    text('   ');
  }
  text('   ');
  s.nurkids = 0;
  text('  ');
  for (t.kiddy of values(s.nursery)) {
    text(' ');
    if (t.kiddy.state >= 1) {
      text(' ');
      t.kiddy.age += 1;
      text(' ');
      s.nurq.war -= 1;
      text(' ');
      s.nurq.phys -= 1;
      text(' ');
      s.nurq.cor -= 1;
      text(' ');
      s.nurq.will -= 1;
      text(' ');
      s.nurq.dis -= 1;
      text(' ');
      s.nurq.int -= 1;
      text(' ');
      s.nurq.edu -= 1;
      text(' ');
      s.nurq.sur -= 1;
      text(' ');
      s.nurkids += 1;
      text(' ');
      if (s.nurseage === 10) {
        t.kiddy.age += 10;
      }
      text(' ');
      if (s.nurseage === 100) {
        t.kiddy.age += 100;
      }
      text(' ');
    }
    text(' ');
  }
  if (s.nurkids === 0 && s.nurq !== undefined) {
    text(' ');
    if (s.nurq.war >= 1) {
      s.nurq.war -= 1;
    }
    text(' ');
    if (s.nurq.phys >= 1) {
      s.nurq.phys -= 1;
    }
    text(' ');
    if (s.nurq.cor >= 1) {
      s.nurq.cor -= 1;
    }
    text(' ');
    if (s.nurq.will >= 1) {
      s.nurq.will -= 1;
    }
    text(' ');
    if (s.nurq.dis >= 1) {
      s.nurq.dis -= 1;
    }
    text(' ');
    if (s.nurq.int >= 1) {
      s.nurq.int -= 1;
    }
    text(' ');
    if (s.nurq.edu >= 1) {
      s.nurq.edu -= 1;
    }
    text(' ');
    if (s.nurq.sur >= 1) {
      s.nurq.sur -= 1;
    }
    text(' ');
  }
  if (s.nurq !== undefined) {
    text(' ');
    if (s.nurq.war < 0) {
      s.nurq.war = 0;
    }
    text(' ');
    if (s.nurq.phys < 0) {
      s.nurq.phys = 0;
    }
    text(' ');
    if (s.nurq.cor < 0) {
      s.nurq.cor = 0;
    }
    text(' ');
    if (s.nurq.will < 0) {
      s.nurq.will = 0;
    }
    text(' ');
    if (s.nurq.dis < 0) {
      s.nurq.dis = 0;
    }
    text(' ');
    if (s.nurq.int < 0) {
      s.nurq.int = 0;
    }
    text(' ');
    if (s.nurq.edu < 0) {
      s.nurq.edu = 0;
    }
    text(' ');
    if (s.nurq.sur < 0) {
      s.nurq.sur = 0;
    }
    text(' ');
  }
}
