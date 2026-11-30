// Migrated from Twine passage "MCPower".
import { s, setup, t, text, values } from '../../api';

export const meta = { name: 'MCPower', tags: [] };

export default function p_MCPower() {
  s.mcpower = 0;
  text(' ');
  t.sold = 0;
  text(' ');
  t.civ = 0;
  text(' ');
  t.frommc = 0;
  text(' ');
  t.fromnpc = 0;
  text(' ');
  t.fromnpcwarfame = 0;
  text(' ');
  t.fromadlers = 0;
  text(' ');
  t.fromcredit = 0;
  text(' ');
  t.fromcash = 0;
  text(' ');
  t.fromquest = 0;
  text(' ');
  t.fromeq = 0;
  text(' ');
  t.fromtitles = 0;
  text(' ');
  t.fromtrade = 0;
  text(' ');
  t.fromviking = 0;
  text(' ');
  t.fromcath = 0;
  text(' ');
  t.fromsera = 0;
  text(' ');
  t.fromreg = 0;
  text(' ');
  t.fromfac = 0;
  text(' ');
  t.fromms = 0;
  text('  ');
  if (s.ranged >= 50 || s.melee >= 50) {
    t.sold += 1;
    s.mcpower += 1;
    t.frommc += 1;
  } else {
    t.civ += 1;
  }
  text(' ');
  if (s.ranged >= 100 || s.melee >= 100) {
    t.frommc += 1;
    s.mcpower += 1;
  }
  text(' ');
  for (t.mcp of values(s.npc)) {
    text(' ');
    if (t.mcp.state >= 1) {
      text(' ');
      if (t.mcp.ranged >= 40 || t.mcp.melee >= 40) {
        t.sold += 1;
      } else {
        t.civ += 1;
      }
      text(' ');
      if (t.mcp.warfame >= 250) {
        s.mcpower += 1;
        t.fromnpcwarfame += 1;
      }
      text(' ');
      if (t.mcp.warfame >= 500) {
        s.mcpower += 1;
        t.fromnpcwarfame += 1;
      }
      text(' ');
      if (t.mcp.warfame >= 750 && t.mcp.status >= 3) {
        s.mcpower += 1;
        t.fromnpcwarfame += 1;
      }
      text(' ');
      if (t.mcp.warfame >= 1000 && t.mcp.status >= 4) {
        s.mcpower += 2;
        t.fromnpcwarfame += 2;
      }
      text(' ');
      if (t.mcp.warfame >= 2000 && t.mcp.status >= 4) {
        s.mcpower += 2;
        t.fromnpcwarfame += 2;
      }
      text(' ');
      if (t.mcp.warfame >= 3000 && t.mcp.status >= 4) {
        s.mcpower += 2;
        t.fromnpcwarfame += 2;
      }
      text(' ');
      if (t.mcp.warfame >= 5000 && t.mcp.status >= 4) {
        s.mcpower += 2;
        t.fromnpcwarfame += 2;
      }
      text(' ');
      if (t.mcp.armorwear === 'hulc') {
        s.mcpower += 2;
        t.fromnpc += 2;
        text(' ');
      }
      text(' ');
      if (t.mcp.girlid === 48 || t.mcp.girlid === 52 || t.mcp.girlid === 360) {
        s.mcpower += 3;
        t.fromadlers += 3;
        text(' ');
      }
      text('  ');
      if (t.mcp.girlid === 359) {
        s.mcpower += 3;
        t.fromnpc += 3;
      }
      text('  ');
      if (t.mcp.girlid === 49) {
        s.mcpower += 15;
        t.fromnpc += 15;
      }
      text('  ');
    }
    text(' ');
  }
  text(' ');
  if (s.repairfester <= 5) {
    s.mcpower += 2;
    t.fromeq += 2;
  }
  text(' ');
  if (s.credit >= 600) {
    s.mcpower += 1;
    t.fromcredit += 1;
  }
  text(' ');
  if (s.credit >= 1500) {
    s.mcpower += 1;
    t.fromcredit += 1;
  }
  text(' ');
  if (s.credit >= 2500) {
    s.mcpower += 1;
    t.fromcredit += 1;
  }
  text(' ');
  if (s.credit >= 5000) {
    s.mcpower += 1;
    t.fromcredit += 1;
  }
  text(' ');
  if (s.credit >= 10000) {
    s.mcpower += 1;
    t.fromcredit += 1;
  }
  text(' ');
  if (s.credit >= 25000) {
    s.mcpower += 1;
    t.fromcredit += 1;
  }
  text(' ');
  if (s.credit >= 50000) {
    s.mcpower += 1;
    t.fromcredit += 1;
  }
  text(' ');
  if (s.credit >= 75000) {
    s.mcpower += 1;
    t.fromcredit += 1;
  }
  text(' ');
  if (s.credit >= 100000) {
    s.mcpower += 2;
    t.fromcredit += 2;
  }
  text(' ');
  if (s.credit >= 150000) {
    s.mcpower += 2;
    t.fromcredit += 2;
  }
  text(' ');
  if (s.credit >= 200000) {
    s.mcpower += 2;
    t.fromcredit += 2;
  }
  text(' ');
  if (s.credit >= 500000) {
    s.mcpower += 3;
    t.fromcredit += 3;
  }
  text(' ');
  if (s.credit >= 1000000) {
    s.mcpower += 3;
    t.fromcredit += 3;
  }
  text(' ');
  if (s.disp_kym >= 15) {
    s.mcpower += 1;
    t.fromquest += 1;
    text(' ');
  }
  text(' ');
  if (s.disp_walton >= 40) {
    s.mcpower += 1;
    t.fromquest += 1;
  }
  text(' ');
  if (s.quest_armand === 16) {
    s.mcpower += 5;
    t.fromquest += 5;
  }
  text(' ');
  if (t.sold >= 5) {
    s.mcpower += 1;
    t.fromnpc += 1;
  }
  text(' ');
  if (t.sold >= 10) {
    s.mcpower += 1;
    t.fromnpc += 1;
  }
  text(' ');
  if (t.sold >= 15) {
    s.mcpower += 1;
    t.fromnpc += 1;
  }
  text(' ');
  if (t.sold >= 25) {
    s.mcpower += 2;
    t.fromnpc += 2;
  }
  text(' ');
  if (t.sold >= 50) {
    s.mcpower += 3;
    t.fromnpc += 3;
  }
  text(' ');
  if (t.sold >= 75) {
    s.mcpower += 4;
    t.fromnpc += 4;
  }
  text(' ');
  if (s.cash >= 40000) {
    s.mcpower += 1;
    t.fromcash += 1;
  }
  text(' ');
  if (s.cash >= 70000) {
    s.mcpower += 1;
    t.fromcash += 1;
  }
  text(' ');
  if (s.cash >= 120000) {
    s.mcpower += 1;
    t.fromcash += 1;
  }
  text(' ');
  if (s.cash >= 500000) {
    s.mcpower += 1;
    t.fromcash += 1;
  }
  text(' ');
  if (s.cash >= 1000000) {
    s.mcpower += 1;
    t.fromcash += 1;
  }
  text(' ');
  if (s.cash >= 10000000) {
    s.mcpower += 1;
    t.fromcash += 1;
  }
  text(' ');
  if (s.cash >= 100000000) {
    s.mcpower += 2;
    t.fromcash += 2;
  }
  text(' ');
  if (s.ownhulc === true) {
    s.mcpower += 1;
    t.fromeq += 1;
  }
  text(' ');
  if (s.ownslhulc >= 1) {
    s.mcpower += s.ownslhulc;
    t.fromeq += s.ownslhulc;
  }
  text(' ');
  if (s.armorwear === 'hulc' || s.armorwear === 'wega') {
    s.mcpower += 2;
    t.fromeq += 2;
  }
  text('  ');
  if (s.mcms >= 5) {
    t.fromms += 1;
    s.mcpower += 1;
  }
  text(' ');
  if (s.mcms >= 15) {
    t.fromms += 2;
    s.mcpower += 2;
  }
  text(' ');
  if (s.mcms >= 25) {
    t.fromms += 4;
    s.mcpower += 4;
  }
  text(' ');
  if (s.mcms >= 100) {
    t.fromms += 8;
    s.mcpower += 8;
  }
  text('  ');
  if (s.courtlevel >= 3) {
    s.mcpower += 2;
    t.fromtitles += 2;
  }
  text(' ');
  if (s.courtlevel >= 4) {
    s.mcpower += 10;
    t.fromtitles += 10;
  }
  text(' ');
  if (s.courtlevel >= 5) {
    s.mcpower += 20;
    t.fromtitles += 20;
  }
  text('    ');
  if (s.mctraitsavior >= 75) {
    s.mcpower += 25;
    t.fromtitles += 25;
  }
  text('  ');
  t.buspow = 0;
  text(' ');
  if (s.roobus >= 1) {
    t.buspow += 2;
  }
  text(' ');
  if (s.waltbus >= 1) {
    t.buspow += 6;
  }
  text(' ');
  if (s.beltask4 >= 2) {
    t.buspow += 2;
  }
  text(' ');
  if (s.stralsund >= 1) {
    t.buspow += 2;
  }
  text(' ');
  if (s.aimstore !== undefined) {
    text(' ');
    if (s.aimstore[4] >= 2) {
      t.buspow += 2;
    }
    text(' ');
    if (s.aimstore[4] >= 4) {
      t.buspow += 2;
    }
    text(' ');
    if (s.aimstore[5] >= 2) {
      t.buspow += 2;
    }
    text(' ');
    if (s.aimstore[5] >= 3) {
      t.buspow += 2;
    }
    text(' ');
  }
  text(' ');
  if (t.buspow >= 10) {
    s.mcpower += 1;
    t.fromtrade += 1;
  }
  text(' ');
  if (t.buspow >= 20) {
    s.mcpower += 1;
    t.fromtrade += 1;
  }
  text(' ');
  if (s.mch !== undefined) {
    text(' ');
    if (s.mch.yardslot7.type >= 1) {
      s.mcpower += 2;
      t.fromtrade += 2;
    }
    text(' ');
    if (s.mch.yardslot8.type >= 1) {
      s.mcpower += 2;
      t.fromtrade += 2;
    }
    text(' ');
  }
  text('  ');
  if (s.soldreg_1 >= 1) {
    text(' ');
    s.mcpower += s.soldreg_1 * 2;
    text(' ');
    t.fromreg += s.soldreg_1 * 2;
    text(' ');
  }
  text(' ');
  if (s.soldreg_2 >= 1) {
    text(' ');
    s.mcpower += s.soldreg_2 * 6;
    text(' ');
    t.fromreg += s.soldreg_2 * 6;
    text(' ');
  }
  text(' ');
  if (s.soldreg_3 >= 1) {
    text(' ');
    s.mcpower += s.soldreg_3 * 12;
    text(' ');
    t.fromreg += s.soldreg_3 * 12;
    text(' ');
  }
  text(' ');
  if (s.soldreg_4 >= 1) {
    text(' ');
    s.mcpower += s.soldreg_4 * 25;
    text(' ');
    t.fromreg += s.soldreg_4 * 25;
    text(' ');
  }
  text(' ');
  t.mcpower2 = s.mcpower;
  text('    ');
  if (s.courtlevel >= 5) {
    text(' ');
    s.mcpower *= 1.5;
    text(' ');
    t.highsenator = true;
    text(' ');
  }
  text('  ');
  if (s.quest_smr >= 63 && s.hawaii !== 3) {
    text(' ');
    s.mcpower *= 1.25;
    text(' ');
    t.vice = true;
    text(' ');
  }
  text(' ');
  s.mcpower = Math.round(s.mcpower);
  text('    ');
  setup.raanaEnsureMaster();
  text(' ');
  if (s.faction !== undefined) {
    text(' ');
    t.facpower = 0;
    text('  ');
    if (s.faction.viking.state >= 1 && setup.raanaMasterOwned('aesir') === false) {
      text(' ');
      if (s.quest_aeslevel === 1) {
        text(' ');
        s.mcpower += 5;
        text(' ');
        t.fromviking += 5;
        text(' ');
        if (s.faction.viking.power >= 750) {
          s.mcpower += 10;
          t.fromviking += 10;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.quest_aeslevel === 2) {
        text(' ');
        s.mcpower += 15;
        text(' ');
        t.fromviking += 15;
        text(' ');
        if (s.faction.viking.power >= 750) {
          s.mcpower += 15;
          t.fromviking += 15;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.quest_aeslevel === 3) {
        text(' ');
        s.mcpower += 25;
        text(' ');
        t.fromviking += 25;
        text(' ');
        if (s.faction.viking.power >= 750) {
          s.mcpower += 25;
          t.fromviking += 25;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.quest_aeslevel === 4) {
        text(' ');
        s.mcpower += 50;
        text(' ');
        t.fromviking += 50;
        text(' ');
        if (s.faction.viking.power >= 750) {
          s.mcpower += 50;
          t.fromviking += 50;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.quest_aes4score >= 900) {
      s.mcpower += 1;
      t.fromviking += 1;
      text(' ');
    }
    text(' ');
    if (s.quest_aes4score >= 1300) {
      s.mcpower += 2;
      t.fromviking += 2;
      text(' ');
    }
    text(' ');
    if (s.quest_aes4score >= 2000) {
      s.mcpower += 3;
      t.fromviking += 3;
      text(' ');
    }
    text('  ');
    if (s.quest_sera >= 7) {
      text(' ');
      if (s.faction.warlord1.standing >= 100) {
        s.mcpower += s.faction.warlord1.power;
        t.fromsera += s.faction.warlord1.power;
      }
      text(' ');
    }
    text('  ');
    if (
      s.faction.christian.standing >= 25 &&
      s.mcrel.faith === 5 &&
      s.faction.christian.power >= 25 &&
      setup.raanaMasterOwned('catholic') === false
    ) {
      text(' ');
      t.tempadder = s.faction.christian.power * 0.05;
      text(' ');
      t.tempadder = Math.round(t.tempadder);
      text(' ');
      t.fromcath += t.tempadder;
      text(' ');
    }
    text('  ');
    if (s.quest_catho7 >= 1) {
      text(' ');
      t.fromcath += 2;
      text(' ');
    }
    text(' ');
    if (s.quest_catho8 >= 1) {
      text(' ');
      t.fromcath += 1;
      text(' ');
    }
    text(' ');
    if (s.quest_catho9 >= 1) {
      text(' ');
      t.fromcath += 1;
      text(' ');
    }
    text('  ');
    s.mcpower += t.fromcath;
    text('  ');
    if (s.faction.muslim.standing >= 100 && s.mcrel.faith === 8 && setup.raanaMasterOwned('caliphate') === false) {
      t.facpower += s.faction.muslim.power;
    }
    text(' ');
    if (s.faction.preacher.standing >= 100 && setup.raanaMasterOwned('preacher') === false) {
      t.facpower += s.faction.preacher.power;
    }
    text(' ');
    if (s.faction.kymanto.standing >= 100 && setup.raanaMasterOwned('kymanto') === false) {
      t.facpower += s.faction.kymanto.power;
    }
    text(' ');
    if (
      s.faction.bandit.standing >= 100 &&
      s.faction.ikaanos.control <= 89 &&
      setup.raanaMasterOwned('underworld') === false
    ) {
      t.facpower += s.faction.bandit.power;
    }
    text(' ');
    if (t.facpower >= 2) {
      t.facpower /= 3;
    }
    text(' ');
    t.facpower = Math.round(t.facpower);
    text(' ');
    s.mcpower += t.facpower;
    text('  ');
    t.fromfac += t.fromviking;
    text(' ');
    t.fromfac += t.fromcath;
    text(' ');
    t.fromfac += t.fromsera;
    text(' ');
    t.fromfac += t.facpower;
    text('  ');
    t.raanaWarMCDamage = setup.raanaWarMCPowerDamage();
    text(' ');
    s.mcpower -= t.raanaWarMCDamage;
    text(' ');
    if (s.mcpower < 0) {
      s.mcpower = 0;
    }
    text('  ');
    t.raanaOwnedPower = setup.raanaMasterOwnedPower();
    text(' ');
    s.mcpower += t.raanaOwnedPower;
    text(' ');
    t.fromfac += t.raanaOwnedPower;
    text('  ');
    s.faction.mc.power = s.mcpower;
    text(' ');
    s.faction.mc.men = t.sold;
    text(' ');
    s.faction.mc.civil = t.civ;
    text(' ');
    s.faction.mc.money = s.cash;
    text(' ');
    s.faction.mc.businf = t.buspow;
    text(' ');
  }
  text(' ');
}
