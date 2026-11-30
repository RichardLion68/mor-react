// Migrated from Twine passage "Economy2" (tags: nobr).
import { include, random, s, setup, t, text, values } from '../../api';
import { spyWagesPerDay } from '../../lib/spy';

export const meta = { name: 'Economy2', tags: ['nobr'] };

export default function p_Economy2() {
  include('MCPower');
  text('  ');
  setup.raanaEnsureLoyalty();
  text(' ');
  if (s.marsband1 >= 1 || s.marsband2 >= 1 || s.marsband3 >= 1) {
    text(' ');
    t.marseffect = true;
    text(' ');
    t.bandit = 0;
    text(' ');
  }
  text(' ');
  s.credtot = 0;
  text(' ');
  s.cashtot = 0;
  text('  ');
  s.palcredtot = 0;
  text(' ');
  s.foodstuffadd = 0;
  text(' ');
  t.laborshow = 0;
  text(' ');
  t.pettyshow = 0;
  text(' ');
  t.acashow = 0;
  text(' ');
  t.foodshow = 0;
  text(' ');
  t.corshow = 0;
  text(' ');
  t.pureshow = 0;
  text(' ');
  t.yardfood = 0;
  text(' ');
  t.maidshow = 0;
  text(' ');
  t.actshow = 0;
  text(' ');
  t.houseshow = 0;
  text(' ');
  t.luxshow = 0;
  text(' ');
  t.slfoodshow = 0;
  text(' ');
  t.slothershow = 0;
  text('  ');
  t.gardenshow = 0;
  text(' ');
  t.othershow = 0;
  text(' ');
  t.prostshow = 0;
  text(' ');
  t.mercshow = 0;
  text(' ');
  t.busshow = 0;
  text(' ');
  t.busshow2 = 0;
  text(' ');
  t.mainshow = 0;
  text(' ');
  t.drainshow = 0;
  text(' ');
  t.mercinfshow = 0;
  text(' ');
  t.acainfshow = 0;
  text(' ');
  t.titleinfshow = 0;
  text(' ');
  t.laborinfshow = 0;
  text(' ');
  t.businfshow = 0;
  text(' ');
  t.slacainfshow = 0;
  text(' ');
  t.crimeinfshow = 0;
  text(' ');
  t.sloppinf = 0;
  text(' ');
  t.wifefoodshow = 0;
  text(' ');
  t.infexfood = 0;
  text(' ');
  t.otherincshow = 0;
  text('  ');
  t.raanaInfirmaryIncome = setup.raanaGarrisonInfirmaryIncomeV1648();
  text(' ');
  s.cashtot += t.raanaInfirmaryIncome;
  t.otherincshow += t.raanaInfirmaryIncome;
  text('  ');
  if (
    s.raanaNeighbor !== undefined &&
    s.raanaNeighbor.ninaChoice === 'skyguard' &&
    s.raanaNeighbor.ninaSkyguardVisitDone === true
  ) {
    text(' ');
    s.cashtot += 200;
    t.otherincshow += 200;
    text(' ');
  }
  text(' ');
  t.issidpay = 0;
  text(' ');
  t.issidfood = 0;
  text(' ');
  t.issidcasheff = 0;
  text(' ');
  t.acceff = 0;
  text('  ');
  t.shownew = 0;
  text(' ');
  t.loanshow = 0;
  text(' ');
  t.totinfl = 0;
  text(' ');
  t.wfood = 0;
  text(' ');
  t.wmoney = 0;
  text(' ');
  t.wstudy = 0;
  text(' ');
  t.wtotinc = 0;
  text(' ');
  t.wtotcost = 0;
  text(' ');
  t.wothercosts = 0;
  text(' ');
  t.retcost = 0;
  text(' ');
  t.ariainf = 0;
  text(' ');
  t.relinf = 0;
  text(' ');
  t.dockshow = 0;
  text(' ');
  t.islambus = 0;
  text(' ');
  t.catbus = 0;
  text(' ');
  t.retabus = 0;
  text(' ');
  t.exbus = 0;
  text(' ');
  t.feltbus = 0;
  text(' ');
  t.falthbus = 0;
  text(' ');
  t.carbus = 0;
  text(' ');
  t.gerobus = 0;
  text(' ');
  t.stralbus = 0;
  text(' ');
  t.waltbus = 0;
  text(' ');
  t.wroolbus = 0;
  text(' ');
  t.roobus = 0;
  text(' ');
  t.belbus = 0;
  text(' ');
  t.aimbus = 0;
  text(' ');
  t.orphbus = 0;
  text(' ');
  t.toshibus = 0;
  text(' ');
  t.carozzabus = 0;
  text(' ');
  t.standbus = 0;
  text(' ');
  t.burafood = 0;
  text(' ');
  t.acceff = 0;
  text(' ');
  t.luxshow2 = 0;
  text(' ');
  t.npcothershow = 0;
  text(' ');
  t.whoreshow = 0;
  text(' ');
  t.cathfac = 0;
  text(' ');
  t.islamfac = 0;
  text(' ');
  t.aesirfac = 0;
  text(' ');
  t.raanaAesirFac = 0;
  text(' ');
  t.raanaCykerFac = 0;
  text(' ');
  t.raanaRepublicFac = 0;
  text(' ');
  t.raanaCatholicBase = 0;
  text(' ');
  t.kymfac = 0;
  text(' ');
  t.prefac = 0;
  text(' ');
  t.hisfac = 0;
  text(' ');
  t.war1fac = 0;
  text(' ');
  t.banditfac = 0;
  text(' ');
  t.controlbus = 0;
  text(' ');
  t.caitlinbus = 0;
  text(' ');
  t.wifepen = 0;
  text(' ');
  t.npcother = 0;
  text(' ');
  t.npcarena = 0;
  text(' ');
  t.kirabus = 0;
  text(' ');
  t.heraldinf = 0;
  text(' ');
  t.offinf = 0;
  text(' ');
  t.ownstableinf = 0;
  text(' ');
  t.newsincome = 0;
  text(' ');
  t.tavcash = 0;
  text(' ');
  t.luxd = 0;
  text(' ');
  t.facinf = 0;
  text(' ');
  t.zapin = 0;
  text(' ');
  t.seratoll = 0;
  text(' ');
  t.dfarm = 0;
  text(' ');
  t.nomaids = 0;
  text(' ');
  t.statpal = 0;
  text(' ');
  t.prestpal = 0;
  text(' ');
  t.marpal = 0;
  text(' ');
  t.republicpal = 0;
  text(' ');
  t.questpal = 0;
  text(' ');
  t.infpal = 0;
  text(' ');
  t.powerpal = 0;
  text(' ');
  t.prospinf = 0;
  text(' ');
  t.captivesfood = 0;
  text(' ');
  t.reptax = 0;
  text(' ');
  t.valgardinc = 0;
  text(' ');
  t.docshow = 0;
  text('  ');
  t.taxshow = 10;
  text(' ');
  s.cashtot -= 10;
  text(' ');
  t.drainshow += 10;
  text(' ');
  if (s.extratax === undefined) {
    s.extratax = 0;
  }
  text(' ');
  if (s.extratax !== undefined) {
    text(' ');
    t.taxshow += s.extratax;
    text(' ');
    s.cashtot -= s.extratax;
    text(' ');
    t.drainshow += s.extratax;
    text(' ');
  }
  text(' ');
  if (s.diff === 1) {
    s.cashtot += 150;
    t.busshow += 150;
    t.retabus += 150;
  }
  text(' ');
  if (s.diff === 3) {
    s.cashtot -= 15;
    t.taxshow += 15;
    t.drainshow += 15;
  }
  text(' ');
  if (s.loan >= 1) {
    s.cashtot -= 138;
    t.loanshow += 138;
  }
  text(' ');
  if (s.mctraitdebt >= 1) {
    s.cashtot -= 25;
    t.loanshow += 25;
  }
  text(' ');
  if (s.mch !== undefined) {
    text('  ');
    if (s.mch.yardslot1.type === 3) {
      text(' ');
      t.businfshow += 2;
      s.credtot += 2;
      text(' ');
      if (s.mch.yardslot1.level === 0) {
        t.taxshow += 30;
        s.cashtot -= 30;
        t.drainshow += 30;
      }
      text(' ');
      if (s.mch.yardslot1.level === 1) {
        t.taxshow += 60;
        s.cashtot -= 60;
        t.drainshow += 60;
      }
      text(' ');
      if (s.mch.yardslot1.level >= 2) {
        t.taxshow += 90;
        s.cashtot -= 90;
        t.drainshow += 90;
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot2.type === 3) {
      text(' ');
      t.businfshow += 2;
      s.credtot += 2;
      text(' ');
      if (s.mch.yardslot2.level === 0) {
        t.taxshow += 30;
        s.cashtot -= 30;
        t.drainshow += 30;
      }
      text(' ');
      if (s.mch.yardslot2.level === 1) {
        t.taxshow += 60;
        s.cashtot -= 60;
        t.drainshow += 60;
      }
      text(' ');
      if (s.mch.yardslot2.level >= 2) {
        t.taxshow += 90;
        s.cashtot -= 90;
        t.drainshow += 90;
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot3.type === 3) {
      text(' ');
      t.businfshow += 2;
      s.credtot += 2;
      text(' ');
      if (s.mch.yardslot3.level === 0) {
        t.taxshow += 30;
        s.cashtot -= 30;
        t.drainshow += 30;
      }
      text(' ');
      if (s.mch.yardslot3.level === 1) {
        t.taxshow += 60;
        s.cashtot -= 60;
        t.drainshow += 60;
      }
      text(' ');
      if (s.mch.yardslot3.level >= 2) {
        t.taxshow += 90;
        s.cashtot -= 90;
        t.drainshow += 90;
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot4.type === 3) {
      text(' ');
      t.businfshow += 2;
      s.credtot += 2;
      text(' ');
      if (s.mch.yardslot4.level === 0) {
        t.taxshow += 30;
        s.cashtot -= 30;
        t.drainshow += 30;
      }
      text(' ');
      if (s.mch.yardslot4.level === 1) {
        t.taxshow += 60;
        s.cashtot -= 60;
        t.drainshow += 60;
      }
      text(' ');
      if (s.mch.yardslot4.level >= 2) {
        t.taxshow += 90;
        s.cashtot -= 90;
        t.drainshow += 90;
      }
      text(' ');
    }
    text('  ');
    if (s.mch.yardslot7.type >= 0) {
      text(' ');
      t.businfshow += 2;
      s.credtot += 2;
      text(' ');
      if (s.mch.yardslot7.level === 0) {
        t.taxshow += 30;
        s.cashtot -= 30;
        t.drainshow += 30;
      }
      text(' ');
      if (s.mch.yardslot7.level === 1) {
        t.taxshow += 60;
        s.cashtot -= 60;
        t.drainshow += 60;
      }
      text(' ');
      if (s.mch.yardslot7.level === 2) {
        t.taxshow += 90;
        s.cashtot -= 90;
        t.drainshow += 90;
      }
      text(' ');
      if (s.mch.yardslot7.level === 3) {
        t.taxshow += 120;
        s.cashtot -= 120;
        t.drainshow += 120;
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot8.type >= 0) {
      text(' ');
      t.businfshow += 2;
      s.credtot += 2;
      text(' ');
      if (s.mch.yardslot8.level === 0) {
        t.taxshow += 30;
        s.cashtot -= 30;
        t.drainshow += 30;
      }
      text(' ');
      if (s.mch.yardslot8.level === 1) {
        t.taxshow += 60;
        s.cashtot -= 60;
        t.drainshow += 60;
      }
      text(' ');
      if (s.mch.yardslot8.level === 2) {
        t.taxshow += 90;
        s.cashtot -= 90;
        t.drainshow += 90;
      }
      text(' ');
      if (s.mch.yardslot8.level === 3) {
        t.taxshow += 120;
        s.cashtot -= 120;
        t.drainshow += 120;
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.mcrel.faith === 2 || s.mcrel.faith === 3) {
    text('  ');
    if (s.mcrel.devotion >= 25) {
      s.credtot += 2;
      t.relinf += 2;
    }
    text(' ');
    if (s.mcrel.devotion >= 50) {
      s.credtot += 3;
      t.relinf += 3;
      t.taxshow -= 5;
      s.cashtot += 5;
      t.drainshow -= 5;
    }
    text(' ');
    if (s.mcrel.devotion >= 100) {
      s.credtot += 10;
      t.relinf += 10;
      t.taxshow -= 5;
      s.cashtot += 5;
      t.drainshow -= 5;
    }
    text(' ');
  } else {
    text(' ');
    if (s.taxrate >= 1) {
      text(' ');
      t.rateinc = s.taxrate * 10;
      text(' ');
      if (t.rateinc >= 1) {
        text(' ');
        t.taxshow += t.rateinc;
        text(' ');
        s.cashtot -= t.rateinc;
        text(' ');
        t.drainshow += t.rateinc;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mcrel.faith === 4) {
    text('  ');
    if (s.credit >= 600) {
      text(' ');
      if (s.mcrel.devotion >= 25) {
        s.credtot -= 2;
        t.relinf -= 2;
      }
      text(' ');
      if (s.mcrel.devotion >= 50) {
        s.credtot -= 3;
        t.relinf -= 3;
      }
      text(' ');
      if (s.mcrel.devotion >= 100) {
        s.credtot -= 10;
        t.relinf -= 10;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mctraitrepublic === 3) {
    text(' ');
    s.cashtot += t.taxshow;
    text(' ');
    t.taxshow = 0;
    text(' ');
  }
  text('  ');
  if (s.mch !== undefined && t.activeblock !== true) {
    text(' ');
    include('YardFood');
    text(' ');
  }
  text(' ');
  if (t.chgard === true) {
    s.foodstuff += s.foodstuffadd;
  }
  text('  ');
  t.pnpcs = 1;
  text(' ');
  t.slavery = 0;
  text(' ');
  t.npcnumber = 0;
  text(' ');
  t.monacash = 0;
  text(' ');
  for (t.testnpc of values(s.npc)) {
    text('  ');
    if (
      t.testnpc.state >= 1 &&
      t.testnpc.traitgstar >= 51 &&
      t.testnpc.per >= 100 &&
      t.testnpc.singing >= 100 &&
      s.faction.ikaanos.prosp >= 25
    ) {
      text(' ');
      t.actshow += 200;
      text(' ');
      s.credtot += 200;
      text(' ');
    }
    text('  ');
    if (t.testnpc.state >= 1 && t.testnpc.traitnobi >= 75) {
      text(' ');
      s.palcredtot += 3;
      text(' ');
      t.statpal += 3;
      text(' ');
    }
    text(' ');
    if (t.testnpc.state >= 1 && t.testnpc.prest >= 250) {
      text(' ');
      s.palcredtot += 1;
      text(' ');
      t.prestpal += 1;
      text(' ');
    }
    text(' ');
    if (t.testnpc.state >= 1 && t.testnpc.warfame >= 1500) {
      text(' ');
      s.palcredtot += 1;
      text(' ');
      t.prestpal += 1;
      text(' ');
    }
    text('           ');
    if (t.testnpc.dayblock === 26 && t.testnpc.state >= 1) {
      text(' ');
      if (s.faction.christian.standing >= 50 || (s.mcrel.faith === 5 && s.mcrel.devotion >= 100)) {
        text(' ');
        t.monacash += 50;
        text(' ');
      } else {
        text(' ');
        t.monacash += 95;
        text(' ');
      }
      text(' ');
    }
    text('     ');
    if (t.testnpc.state >= 1 && t.testnpc.dayblock !== 25 && t.testnpc.dayblock !== 26) {
      text('                   ');
      if (t.testnpc.dayblock === 15 && t.testnpc.traitstate >= 50 && t.testnpc.masterlove >= 30) {
        t.statesmanac = true;
      }
      text('                   ');
      if (t.testnpc.state >= 1) {
        t.npcnumber += 1;
      }
      text('                ');
      if (t.testnpc.state >= 1 && t.testnpc.status === 2) {
        t.slavery += 1;
      }
      text('                   ');
      if (t.testnpc.foods === 1) {
        s.foodstuffadd -= 1;
        t.slfoodshow += 1;
      }
      text('         ');
      if (t.testnpc.foods === 2) {
        s.foodstuffadd -= 3;
        t.slfoodshow += 3;
        if (s.pantryskill >= 80) {
          s.foodstuffadd += 1;
          t.slfoodshow -= 1;
        }
        text('    ');
        t.pnpcs += 1;
      }
      text('         ');
      if (t.testnpc.foods === 3) {
        s.foodstuffadd -= 5;
        t.slfoodshow += 5;
        t.foodshow += 1;
        if (s.pantryskill >= 80) {
          s.foodstuffadd += 1;
          t.slfoodshow -= 1;
        }
        text('    ');
        t.pnpcs += 1;
      }
      text('     ');
    }
    text(' ');
  }
  text(' ');
  if (s.wrool >= 6) {
    s.foodstuffadd -= 3;
    t.slfoodshow += 3;
  }
  text(' ');
  if (s.foodm === 1) {
    s.foodstuffadd -= 1;
  }
  text(' ');
  if (s.foodm === 2) {
    s.foodstuffadd -= 3;
    if (s.pantryskill >= 80) {
      s.foodstuffadd += 1;
    }
    text('    ');
    t.pnpcs += 1;
  }
  text(' ');
  if (s.foodm === 3) {
    s.foodstuffadd -= 6;
    t.foodshow += 1;
    if (s.pantryskill >= 80) {
      s.foodstuffadd += 1;
    }
    text(' ');
    t.pnpcs += 1;
  }
  text(' ');
  if (s.foodm >= 1 && s.mctraitmountain >= 51) {
    s.foodstuffadd -= 3;
    text(' ');
    t.foodshow += 3;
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
  text(' ');
  if (t.nursefood >= 1) {
    text(' ');
    s.foodstuffadd -= t.nursefood;
    text(' ');
    t.slfoodshow += t.nursefood;
    text(' ');
  }
  text('  ');
  t.luxds1 = t.pnpcs;
  text(' ');
  t.luxds2 = t.pnpcs;
  text(' ');
  t.luxds3 = t.pnpcs;
  text(' ');
  t.luxds1 *= 5;
  text(' ');
  t.luxds2 *= 25;
  text(' ');
  t.luxds3 *= 50;
  text(' ');
  if (s.lux >= 1) {
    text(' ');
    t.luxd = t.pncps;
    text(' ');
    t.luxd4 = t.pnpcs;
    text(' ');
    if (s.lux === 1) {
      t.luxd4 *= 5;
    }
    text(' ');
    if (s.lux === 2) {
      t.luxd4 *= 25;
    }
    text(' ');
    if (s.lux === 3) {
      t.luxd4 *= 50;
    }
    text(' ');
  }
  text('  ');
  if (s.pantryskill >= 60 && s.lux >= 1) {
    text('  ');
    t.luxds1 *= 0.75;
    text(' ');
    t.luxds2 *= 0.75;
    text(' ');
    t.luxds3 *= 0.75;
    text('  ');
    t.luxd4 *= 0.75;
    text(' ');
    t.luxds1 = Math.round(t.luxds1);
    text(' ');
    t.luxds2 = Math.round(t.luxds2);
    text(' ');
    t.luxds3 = Math.round(t.luxds3);
    text(' ');
    t.luxd4 = Math.round(t.luxd4);
    text(' ');
  }
  text('  ');
  if (s.lux >= 1 && t.luxd4 >= 1) {
    text(' ');
    t.luxd4 = Math.round(t.luxd4);
    text(' ');
    t.menva = t.luxd4;
    text(' ');
    s.cashtot -= t.luxd4;
    text(' ');
    t.drainshow += t.luxd4;
    text(' ');
    t.luxshow += t.luxd4;
    text('  ');
    t.luxd4 *= 0.05;
    text('  ');
    t.luxd4 = Math.round(t.luxd4);
    text(' ');
    s.credtot += t.luxd4;
    text(' ');
    t.luxshow2 += t.luxd4;
    text(' ');
  }
  text('  ');
  if (s.takensl >= 1) {
    text(' ');
    s.foodstuffadd -= s.takensl;
    text(' ');
    t.captivesfood += s.takensl;
    text(' ');
    t.mainshow += s.takensl;
    text(' ');
    s.cashtot -= s.takensl;
    text(' ');
  }
  text('  ');
  if (t.monacash >= 1) {
    text(' ');
    s.cashtot -= t.monacash;
    text(' ');
    t.drainshow += t.monacash;
    text(' ');
  }
  text('  ');
  t.mainshow += 10;
  text(' ');
  s.cashtot -= 10;
  text(' ');
  for (t.mainnpc of values(s.npc)) {
    text('      ');
    if (t.mainnpc.state >= 1) {
      text('     ');
      t.mainshow += 5;
      s.cashtot -= 5;
      text('     ');
    }
    text('      ');
    if (t.mainnpc.state >= 1 && t.mainnpc.title === 1 && t.mainnpc.sex === 0) {
      text('     ');
      if (t.mainnpc.domestic >= 90) {
        t.mainshow -= 2;
        s.cashtot += 2;
      }
      text('     ');
      if (t.mainnpc.domestic >= 60) {
        t.mainshow -= 3;
        s.cashtot += 3;
      }
      text('     ');
      if (t.mainnpc.domestic <= 19 || t.mainnpc.int <= 29) {
        t.mainshow += 5;
        s.cashtot -= 5;
      }
      text(' ');
    }
    text('      ');
    if (t.mainnpc.state >= 1 && t.mainnpc.title === 1 && t.mainnpc.sex === 1) {
      text('     ');
      if (t.mainnpc.admin >= 90) {
        t.mainshow -= 2;
        s.cashtot += 2;
      }
      text('     ');
      if (t.mainnpc.admin >= 60) {
        t.mainshow -= 3;
        s.cashtot += 3;
      }
      text('     ');
      if (t.mainnpc.admin <= 19 || t.mainnpc.int <= 29) {
        t.mainshow += 10;
        s.cashtot -= 10;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.days >= 100) {
    t.mainshow += 6;
    s.cashtot -= 6;
  }
  text(' ');
  if (s.days >= 200) {
    t.mainshow += 3;
    s.cashtot -= 3;
  }
  text(' ');
  if (s.days >= 300) {
    t.mainshow += 3;
    s.cashtot -= 3;
  }
  text(' ');
  if (s.days >= 500) {
    t.mainshow += 5;
    s.cashtot -= 5;
  }
  text(' ');
  if (s.days >= 200 && s.diff >= 3) {
    t.mainshow += 8;
    s.cashtot -= 8;
  }
  text(' ');
  if (s.ownsilo >= 1) {
    t.mainshow += 10;
    s.cashtot -= 10;
  }
  text(' ');
  if (s.camp >= 2) {
    t.mainshow += 3;
    s.cashtot -= 3;
  }
  text(' ');
  if (s.ownannex2 === true) {
    t.mainshow += 150;
    s.cashtot -= 150;
  }
  text(' ');
  if (t.nursefood >= 1) {
    t.mainshow += 2 * t.nursefood;
    s.cashtot -= 2 * t.nursefood;
  }
  text('  ');
  if (s.mch !== undefined && t.activeblock !== true) {
    text(' ');
    if (s.mch.yardslot1.type === 3) {
      text(' ');
      t.faccy = s.mch.yardslot1;
      text(' ');
      include('FacMain');
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot2.type === 3) {
      text(' ');
      t.faccy = s.mch.yardslot2;
      text(' ');
      include('FacMain');
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot3.type === 3) {
      text(' ');
      t.faccy = s.mch.yardslot3;
      text(' ');
      include('FacMain');
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot4.type === 3) {
      text(' ');
      t.faccy = s.mch.yardslot4;
      text(' ');
      include('FacMain');
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot7.type === 3) {
      text(' ');
      t.faccy = s.mch.yardslot7;
      text(' ');
      include('FacMain');
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot8.type === 3) {
      text(' ');
      t.faccy = s.mch.yardslot8;
      text(' ');
      include('FacMain');
      text(' ');
    }
    text('  ');
    if (s.manout !== undefined && s.manout.built === 1) {
      text(' ');
      t.mainshow += 20;
      s.cashtot -= 20;
      text(' ');
      if (s.manout.dorm >= 1) {
        t.mainshow += 20;
        s.cashtot -= 20;
      }
      text(' ');
      if (s.manout.walls >= 0) {
        t.mainshow += 20;
        s.cashtot -= 20;
      }
      text(' ');
      if (s.manout.walls >= 1) {
        t.mainshow += 20;
        s.cashtot -= 20;
      }
      text(' ');
      if (s.manout.walls >= 2) {
        t.mainshow += 20;
        s.cashtot -= 20;
      }
      text(' ');
    }
    text('  ');
    if (s.mch.yardslot7.type === 14) {
      text(' ');
      t.mainshow += 25;
      s.cashtot -= 25;
      text(' ');
      if (s.mch.yardslot7.other6 >= 200) {
        t.mainshow += 15;
        s.cashtot -= 15;
      }
      text(' ');
      if (s.mch.yardslot7.other6 >= 500) {
        t.mainshow += 15;
        s.cashtot -= 15;
      }
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot8.type === 14) {
      text(' ');
      t.mainshow += 25;
      s.cashtot -= 25;
      text(' ');
      if (s.mch.yardslot8.other6 >= 200) {
        t.mainshow += 15;
        s.cashtot -= 15;
      }
      text(' ');
      if (s.mch.yardslot8.other6 >= 500) {
        t.mainshow += 15;
        s.cashtot -= 15;
      }
      text(' ');
    }
    text('  ');
    if (s.masteradmin < 10 && s.accountskill === undefined) {
      text(' ');
      if (t.mainshow >= 60) {
        text(' ');
        t.mainshow += 10;
        s.cashtot += 10;
        text(' ');
      }
      text(' ');
      if (t.mainshow >= 100) {
        text(' ');
        t.mainshow += 20;
        s.cashtot += 20;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (setup.raanaGarrisonRenovatedV1643() === true) {
    text(' ');
    t.mainshow += 250;
    s.cashtot -= 250;
    text(' ');
  }
  text(' ');
  t.drainshow += t.mainshow;
  text('   ');
  if (s.quest_cat >= 25) {
    text(' ');
    t.otherincshow += 125;
    text(' ');
    s.cashtot += 125;
    text(' ');
    t.retabus += 125;
    text(' ');
  }
  text(' ');
  if (s.retainer === 1) {
    text(' ');
    s.cashtot += 15;
    text(' ');
    t.otherincshow += 15;
    text(' ');
    t.retabus += 15;
    text(' ');
  }
  text(' ');
  if (s.hawaii === 3) {
    text(' ');
    s.cashtot += 1000;
    text(' ');
    t.otherincshow += 1000;
    text(' ');
    t.retabus += 1000;
    text(' ');
  }
  text(' ');
  if (s.mctraitrepublic === 3) {
    text(' ');
    s.cashtot += 100;
    text(' ');
    t.otherincshow += 100;
    text(' ');
    t.retabus += 100;
    text(' ');
  }
  text(' ');
  if (s.back_aca >= 3) {
    text(' ');
    s.cashtot += 200;
    text(' ');
    t.otherincshow += 200;
    text(' ');
    t.retabus += 200;
    text(' ');
  }
  text(' ');
  if (s.mcpower >= 8) {
    text(' ');
    s.credtot += 2;
    text(' ');
    t.titleinfshow += 2;
    text(' ');
  }
  text(' ');
  if (s.mcpower >= 13) {
    text(' ');
    s.credtot += 2;
    text(' ');
    t.titleinfshow += 2;
    text(' ');
  }
  text(' ');
  if (s.mcpower >= 100) {
    text(' ');
    s.credtot += 5;
    text(' ');
    t.titleinfshow += 5;
    text(' ');
  }
  text('  ');
  if (s.docrep >= 30) {
    text(' ');
    s.credtot += 3;
    text(' ');
    t.titleinfshow += 3;
    text(' ');
  }
  text(' ');
  if (s.docrep >= 150) {
    text(' ');
    s.credtot += 3;
    text(' ');
    t.titleinfshow += 3;
    text(' ');
  }
  text(' ');
  if (s.docrep >= 300) {
    text(' ');
    s.credtot += 4;
    text(' ');
    t.titleinfshow += 4;
    text(' ');
  }
  text(' ');
  if (s.docrep >= 1000) {
    text(' ');
    s.credtot += 15;
    text(' ');
    t.titleinfshow += 15;
    text(' ');
  }
  text('  ');
  for (t.testnpc of values(s.npc)) {
    text(' ');
    if (t.testnpc.state >= 1 && t.testnpc.girlid === 2 && t.testnpc.title === 6) {
      text(' ');
      s.rebbus2 = 1;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.knowmurder === 3) {
    s.cashtot += 15;
    t.busshow += 15;
    t.exbus += 15;
    t.crimeinfshow -= 2;
    s.credtot -= 2;
    text(' ');
  }
  text('  ');
  if (s.quest_armand === 14) {
    t.crimeinfshow -= 3;
    s.credtot -= 3;
  }
  text(' ');
  if (s.quest_book === 5) {
    text(' ');
    s.cashtot += 25;
    t.busshow += 25;
    t.exbus += 25;
    text(' ');
  }
  text('  ');
  if (s.stokkeen4 === 2) {
    text(' ');
    s.cashtot += 18;
    text(' ');
    t.busshow += 18;
    text(' ');
    t.feltbus += 18;
    text(' ');
    t.businfshow -= 2;
    text(' ');
    s.credtot -= 2;
    text(' ');
    if (s.mcrel.faith === 8 && s.mcrel.devotion >= 50) {
      text(' ');
      t.busshow += 3;
      text(' ');
      s.cashtot += 3;
      text(' ');
      t.islambus += 3;
      text(' ');
      t.feltbus += 3;
      text(' ');
    }
    text(' ');
    if (s.dockpunks >= 10 && s.dockpunkspay !== 1 && s.dockpunkspay !== 2) {
      s.cashtot -= 6;
      t.busshow -= 6;
      t.feltbus -= 6;
      t.dockshow += 6;
    }
    text(' ');
    if (s.rebbus2 >= 1) {
      s.cashtot += 15;
      t.busshow += 15;
      t.feltbus += 15;
    }
    text(' ');
  }
  text('   ');
  if (s.wateryen3 === 2) {
    text(' ');
    s.cashtot += 25;
    text(' ');
    t.busshow += 25;
    text(' ');
    t.falthbus += 25;
    text(' ');
    if (s.mcrel.faith === 8 && s.mcrel.devotion >= 50) {
      text(' ');
      t.busshow += 5;
      text(' ');
      s.cashtot += 5;
      text(' ');
      t.islambus += 5;
      text(' ');
      t.falthbus += 5;
      text(' ');
      if (s.mcrel.devotion >= 100) {
        text(' ');
        t.busshow += 2;
        text(' ');
        s.cashtot += 2;
        text(' ');
        t.islambus += 2;
        text(' ');
        t.falthbus += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.rebbus2 >= 1) {
      text(' ');
      s.cashtot += 8;
      text(' ');
      t.busshow += 8;
      text(' ');
      t.falthbus += 8;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.kaseytrade >= 2 && s.quest_dengi !== 4 && s.terrormonster !== 1) {
    text(' ');
    s.cashtot += 20;
    t.busshow += 20;
    t.carbus += 20;
    text(' ');
    if (s.rebbus2 >= 1) {
      s.cashtot += 15;
      t.busshow += 15;
      t.carbus += 15;
    }
    text(' ');
    if (s.dockpunks >= 10 && s.dockpunkspay !== 1 && s.dockpunkspay !== 2) {
      s.cashtot -= 6;
      t.busshow -= 6;
      t.carbus -= 6;
      t.dockshow += 6;
    }
    text(' ');
  }
  text(' ');
  if (s.kaseytrade >= 3 && s.quest_dengi !== 4 && s.terrormonster !== 1) {
    text(' ');
    s.cashtot += 20;
    t.busshow += 20;
    t.carbus += 20;
    text(' ');
    if (s.rebbus2 >= 1) {
      s.cashtot += 15;
      t.busshow += 15;
      t.carbus += 15;
    }
    text(' ');
    if (s.dockpunks >= 10 && s.dockpunkspay !== 1 && s.dockpunkspay !== 2) {
      s.cashtot -= 6;
      t.busshow -= 6;
      t.carbus -= 6;
      t.dockshow += 6;
    }
    text(' ');
  }
  text(' ');
  if (s.kaseytrade >= 4 && s.quest_dengi !== 4 && s.terrormonster !== 1) {
    text(' ');
    s.cashtot += 20;
    t.busshow += 20;
    t.carbus += 20;
    text(' ');
    if (s.rebbus2 >= 1) {
      s.cashtot += 15;
      t.busshow += 15;
      t.carbus += 15;
    }
    text(' ');
    if (s.dockpunks >= 10 && s.dockpunkspay !== 1 && s.dockpunkspay !== 2) {
      s.cashtot -= 6;
      t.busshow -= 6;
      t.carbus -= 6;
      t.dockshow += 6;
    }
    text(' ');
  }
  text(' ');
  if (s.geroinvest >= 1 && s.quest_dengi !== 4) {
    text(' ');
    s.cashtot += 50;
    t.busshow += 50;
    t.gerobus += 50;
    text(' ');
    if (s.rebbus2 >= 1) {
      s.cashtot += 25;
      t.busshow += 25;
      t.gerobus += 25;
    }
    text(' ');
    if (s.dockpunks >= 10 && s.dockpunkspay !== 1 && s.dockpunkspay !== 2) {
      s.cashtot -= 12;
      t.busshow -= 12;
      t.gerobus -= 12;
      t.dockshow += 12;
    }
    text(' ');
  }
  text(' ');
  if (s.wroolbus >= 1) {
    text(' ');
    s.cashtot += 350;
    t.busshow += 350;
    t.wroolbus += 350;
    text(' ');
    if (s.rebbus2 >= 1) {
      s.cashtot += 25;
      t.busshow += 25;
      t.wroolbus += 25;
    }
    text(' ');
  }
  text(' ');
  if (s.stralsund >= 1 && s.quest_dengi !== 4 && s.terrormonster !== 1) {
    text(' ');
    if (s.swampking >= 1) {
      s.cashtot += 10;
      t.busshow += 10;
      t.stralbus += 10;
    } else {
      text(' ');
      s.cashtot += 35;
      t.busshow += 35;
      t.stralbus += 35;
      text(' ');
    }
    text(' ');
    if (s.rebbus2 >= 1) {
      s.cashtot += 15;
      t.busshow += 15;
      t.stralbus += 15;
    }
    text(' ');
    if (s.dockpunks >= 10 && s.dockpunkspay !== 1 && s.dockpunkspay !== 2) {
      s.cashtot -= 5;
      t.busshow -= 5;
      t.stralbus -= 5;
      t.dockshow += 5;
    }
    text(' ');
  }
  text('  ');
  if (s.facen !== undefined) {
    text('  ');
    if (s.facen.e3 >= 1 && s.faction.ikaanos.control <= 4) {
      t.noroo = true;
    }
    text('      ');
    if (s.facen.e8 >= 1 || s.facen.e7 >= 1) {
      t.novirgin = true;
    }
    text(' ');
  }
  text('  ');
  if (s.roobus >= 1 && t.noroo !== true) {
    text(' ');
    s.cashtot += 350;
    text(' ');
    t.busshow += 350;
    text(' ');
    t.businfshow += 8;
    text(' ');
    s.credtot += 8;
    text(' ');
    t.roobus += 350;
    text(' ');
    if (s.pirate3 >= 1 || s.pirate4 >= 1) {
      text(' ');
      t.busshow -= 150;
      text(' ');
      s.cashtot -= 150;
      text(' ');
      t.roobus -= 150;
      text(' ');
      t.pirate = true;
      text(' ');
    }
    text(' ');
    if (s.mcrel.faith === 8 && s.mcrel.devotion >= 50) {
      t.busshow += 15;
      s.cashtot += 15;
      t.islambus += 15;
      if (s.mcrel.devotion >= 100) {
        t.busshow += 15;
        s.cashtot += 15;
        t.islambus += 15;
      }
    }
    text(' ');
    if (s.dockpunks >= 10 && s.dockpunkspay !== 1 && s.dockpunkspay !== 2) {
      s.cashtot -= 175;
      t.busshow -= 175;
      t.roobus -= 175;
      t.dockshow += 175;
    }
    text(' ');
    if (s.rebbus2 >= 1) {
      s.cashtot += 150;
      t.busshow += 150;
      t.roobus += 150;
    }
    text(' ');
  }
  text('  ');
  if (s.waltbus >= 1) {
    text(' ');
    s.cashtot += 750;
    text(' ');
    t.busshow += 750;
    text(' ');
    t.businfshow += 12;
    text(' ');
    s.credtot += 12;
    text(' ');
    t.waltbus += 750;
    text(' ');
    if (s.pirate3 >= 1 || s.pirate4 >= 1) {
      text(' ');
      t.busshow -= 250;
      text(' ');
      s.cashtot -= 250;
      text(' ');
      t.waltbus -= 250;
      text(' ');
      t.pirate = true;
      text(' ');
    }
    text(' ');
    if (s.mcrel.faith === 8 && s.mcrel.devotion >= 50) {
      t.busshow += 30;
      s.cashtot += 30;
      t.islambus += 30;
      if (s.mcrel.devotion >= 100) {
        t.busshow += 35;
        s.cashtot += 35;
        t.islambus += 35;
      }
    }
    text(' ');
    if (s.dockpunks >= 10 && s.dockpunkspay !== 1 && s.dockpunkspay !== 2) {
      s.cashtot -= 285;
      t.busshow -= 285;
      t.waltbus -= 285;
      t.dockshow += 285;
    }
    text(' ');
    if (s.rebbus2 >= 1) {
      s.cashtot += 350;
      t.busshow += 350;
      t.waltbus += 350;
    }
    text(' ');
  }
  text(' ');
  if (s.beltask4 >= 2) {
    text(' ');
    s.cashtot += 60;
    text(' ');
    t.busshow += 60;
    text(' ');
    t.belbus += 60;
    text(' ');
    if (s.mcrel.faith === 8 && s.mcrel.devotion >= 50) {
      t.busshow += 8;
      s.cashtot += 8;
      t.islambus += 8;
      if (s.mcrel.devotion >= 100) {
        t.busshow += 5;
        s.cashtot += 5;
        t.islambus += 5;
      }
    }
    text(' ');
  }
  text(' ');
  if (s.scrapdeal === 1) {
    t.retabus += 5;
    s.cashtot += 5;
    t.otherincshow += 5;
    if (s.rebbus2 >= 1) {
      s.cashtot += 2;
      t.retabus += 2;
      t.otherincshow += 2;
    }
  }
  text(' ');
  if (s.aimstore !== undefined) {
    text(' ');
    t.aimbus = 0;
    text(' ');
    if (s.aimstore[2] === 3) {
      t.aimbus += 10;
      t.busshow += 10;
    }
    text(' ');
    if (s.aimstore[3] === 1 || s.aimstore[3] === 2) {
      t.aimbus += 10;
      t.busshow += 10;
    }
    text(' ');
    if (s.aimstore[3] === 3) {
      t.aimbus += 25;
      t.busshow += 25;
    }
    text(' ');
    if (s.aimstore[4] === 1) {
      t.aimbus += 15;
      t.busshow += 15;
    }
    text(' ');
    if (s.aimstore[4] === 2) {
      t.aimbus += 25;
      t.busshow += 25;
    }
    text(' ');
    if (s.aimstore[4] === 3) {
      t.aimbus += 50;
      t.busshow += 50;
    }
    text(' ');
    if (s.aimstore[4] === 4) {
      t.aimbus += 100;
      t.busshow += 100;
    }
    text(' ');
    if (s.aimstore[5] >= 1) {
      t.aimbus += 15;
      t.busshow += 15;
    }
    text(' ');
    if (s.aimstore[5] >= 3) {
      t.aimbus += 75;
      t.busshow += 75;
    }
    text(' ');
    s.cashtot += t.aimbus;
    text(' ');
    if (s.mcrel.faith === 8 && s.mcrel.devotion >= 50 && t.aimbus >= 100) {
      t.busshow += 5;
      s.cashtot += 5;
      t.islambus += 5;
      if (s.mcrel.devotion >= 100) {
        t.busshow += 5;
        s.cashtot += 5;
        t.islambus += 5;
      }
    }
    text(' ');
  }
  text(' ');
  if (s.faction !== undefined) {
    text('  ');
    if (s.faction.muslim.standing >= 5 && s.faction.muslim.state === 1) {
      text(' ');
      t.islampyield = s.faction.muslim.power;
      text(' ');
      t.islampyield /= 20;
      text(' ');
      t.islamfac += t.islampyield;
      text(' ');
      t.islamfac += s.faction.muslim.standing;
      text(' ');
      t.whate = t.islamfac;
      text(' ');
      if (s.mcrel.faith === 8) {
        text(' ');
        if (s.mcrel.devotion <= 19) {
          text(' ');
          t.islamfac *= 10;
          text(' ');
        }
        text(' ');
        if (s.mcrel.devotion <= 89 && s.mcrel.devotion >= 20) {
          text(' ');
          t.islamfac *= 15;
          text(' ');
        }
        text(' ');
        if (s.mcrel.devotion >= 90 && s.mcrel.devotion <= 99) {
          text(' ');
          t.islamfac *= 18;
          text(' ');
        }
        text(' ');
        if (s.mcrel.devotion >= 100) {
          text(' ');
          t.islamfac *= 20;
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        t.islamfac *= 3;
        text(' ');
      }
      text(' ');
      if (s.faction.ikaanos.prosp >= 90) {
        text(' ');
        if (t.islamfac >= 50) {
          text(' ');
          t.islamfac += 40;
          text(' ');
        }
        text(' ');
        if (t.islamfac >= 500) {
          text(' ');
          t.islamfac += 200;
          text(' ');
        }
        text(' ');
        if (t.islamfac >= 1000) {
          text(' ');
          t.islamfac += 150;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (setup.raanaModuleEnabledV16146('faction_income')) {
        t.islamfac *= setup.raanaLoyaltyMultiplier('caliphate');
      }
      text(' ');
      if (setup.raanaWarBlocksFactionBenefits('caliphate')) {
        t.islamfac = 0;
      }
      text(' ');
      t.islamfac = Math.round(t.islamfac);
      text(' ');
      s.cashtot += t.islamfac;
      text(' ');
      t.busshow += t.islamfac;
      text(' ');
    }
    text('   ');
    if (s.faction.mob.standing >= 1 && s.faction.mob.state === 1) {
      text(' ');
      t.carozzabus += s.faction.mob.standing;
      text(' ');
      t.carozzabus *= 15;
      text(' ');
      if (s.faction.ikaanos.control <= 4) {
        text(' ');
        if (t.carozzabus >= 50) {
          text(' ');
          t.carozzabus += 40;
          text(' ');
        }
        text(' ');
        if (t.carozzabus >= 500) {
          text(' ');
          t.carozzabus += 150;
          text(' ');
        }
        text(' ');
        if (t.carozzabus >= 800) {
          text(' ');
          t.carozzabus += 150;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.faction.ikaanos.control >= 90) {
        text(' ');
        if (t.carozzabus >= 50) {
          text(' ');
          t.carozzabus -= 40;
          text(' ');
        }
        text(' ');
        if (t.carozzabus >= 500) {
          text(' ');
          t.carozzabus -= 200;
          text(' ');
        }
        text(' ');
        if (t.carozzabus >= 1000) {
          text(' ');
          t.carozzabus -= 150;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (setup.raanaModuleEnabledV16146('faction_income')) {
        t.carozzabus *= setup.raanaLoyaltyMultiplier('carozza');
      }
      text(' ');
      if (setup.raanaWarBlocksFactionBenefits('carozza')) {
        t.carozzabus = 0;
      }
      text(' ');
      if (setup.raanaModuleEnabledV16146('faction_income')) {
        t.carozzabus = Math.round(t.carozzabus);
      }
      text(' ');
      s.cashtot += t.carozzabus;
      text(' ');
      t.busshow += t.carozzabus;
      text(' ');
      if (s.rebbus2 >= 1 && setup.raanaWarBlocksFactionBenefits('carozza') === false) {
        if (setup.raanaModuleEnabledV16146('faction_income')) {
          t.raanaCarozzaExtra = Math.round(s.faction.mob.standing * setup.raanaLoyaltyMultiplier('carozza'));
        } else {
          t.raanaCarozzaExtra = s.faction.mob.standing;
        }
        s.cashtot += t.raanaCarozzaExtra;
        t.busshow += t.raanaCarozzaExtra;
        t.carozzabus += t.raanaCarozzaExtra;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.inve !== undefined) {
    text(' ');
    if (s.inve.orph.yield >= 1) {
      s.cashtot += s.inve.orph.yield;
      t.busshow += s.inve.orph.yield;
      t.orphbus += s.inve.orph.yield;
    }
    text(' ');
    if (s.inve.harg.yield >= 1) {
      text(' ');
      s.cashtot += s.inve.harg.yield;
      text(' ');
      t.busshow += s.inve.harg.yield;
      text(' ');
      t.toshibus += s.inve.harg.yield;
      text(' ');
      if (s.inve.harg.sec >= 1) {
        text(' ');
        if (s.todung >= 1) {
          t.busshow += 10;
          t.toshibus += 10;
        }
        text(' ');
        if (s.todung >= 10) {
          t.busshow += 30;
          t.toshibus += 30;
        }
        text(' ');
        if (s.todung >= 20) {
          t.busshow += 30;
          t.toshibus += 30;
        }
        text(' ');
        if (s.todung >= 30) {
          t.busshow += 30;
          t.toshibus += 30;
        }
        text(' ');
        if (s.todung >= 40) {
          t.busshow += 30;
          t.toshibus += 30;
        }
        text(' ');
        if (s.quest_mai >= 10 && t.toshibus >= 10) {
          text(' ');
          if (s.npc.av12.state === 0 && s.npc.av12.happiness >= 30) {
            t.tomai = t.toshibus / 4;
            t.toshibus += t.tomai;
            t.busshow += t.tomai;
          }
          text(' ');
        }
        text(' ');
        if (s.raien1 >= 1) {
          t.bs = t.toshibus / 2;
          text(' ');
          t.busshow -= t.bs;
          t.toshibus -= t.bs;
          t.toshibus = Math.round(t.toshibus);
          t.busshow = Math.round(t.busshow);
        }
        text(' ');
      }
      text(' ');
      if (s.dockpunks >= 10 && s.dockpunkspay !== 1 && s.dockpunkspay !== 2 && s.inve.harg.yield >= 100) {
        s.cashtot -= 50;
        t.busshow -= 50;
        t.toshibus -= 50;
        t.dockshow += 50;
      }
      text(' ');
    }
    text(' ');
    if (s.inve.bura.yield >= 1) {
      text(' ');
      t.burafood += s.inve.bura.yield;
      text(' ');
    }
    text(' ');
    if (s.inve.cat !== undefined) {
      text(' ');
      s.cashtot += s.inve.cat.yield;
      text(' ');
      t.busshow += s.inve.cat.yield;
      text(' ');
      t.caitlinbus = s.inve.cat.yield;
      text(' ');
    }
    text(' ');
    t.spywages = spyWagesPerDay(); // spy network wages (only spies put to work are paid)
    if (t.spywages > 0) {
      s.cashtot -= t.spywages;
    }
    if (s.inve.kira !== undefined) {
      text(' ');
      s.cashtot += s.inve.kira.yield;
      text(' ');
      t.busshow += s.inve.kira.yield;
      text(' ');
      t.kirabus = s.inve.kira.yield;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.faction !== undefined) {
    text(' ');
    if (s.faction.ikaanos.control >= 20 && t.busshow >= 50 && s.mctraitpin !== 100) {
      text(' ');
      t.standbus = t.busshow;
      text(' ');
      if (t.carozzabus >= 1 && s.faction.mob.state >= 1) {
        t.standbus -= t.carozzabus;
      }
      text('  ');
      t.standbus /= 100;
      text(' ');
      t.standbus *= s.faction.ikaanos.standing;
      text(' ');
      if (t.statesmanac === true) {
        t.standbus *= 1.05;
      }
      text('  ');
      t.standbus = Math.round(t.standbus);
      text(' ');
      if (setup.raanaWarBlocksFactionBenefits('republic')) {
        t.standbus = 0;
      }
      text(' ');
      if (t.standbus >= 1) {
        s.cashtot += t.standbus;
        t.busshow += t.standbus;
        text(' ');
      }
      text(' ');
      if (t.standbus <= 0) {
        t.standbus = 0;
      }
      text(' ');
    }
    text('  ');
    if (s.faction.ikaanos.control >= 90) {
      text(' ');
      t.controlbus = t.busshow;
      text(' ');
      t.controlbus /= 4;
      text(' ');
      t.controlbus = Math.round(t.controlbus);
      text(' ');
      s.cashtot += t.controlbus;
      text('  ');
      t.busshow += t.controlbus;
      text('  ');
    }
    text(' ');
    if (s.faction.ikaanos.control <= 0) {
      text(' ');
      t.controlbus = t.busshow / 2;
      text(' ');
      t.controlbus = Math.round(t.controlbus);
      text(' ');
      s.cashtot -= t.controlbus;
      text('  ');
      t.busshow -= t.controlbus;
      text('  ');
    }
    text(' ');
    if (s.faction.ikaanos.control <= 4 && s.faction.ikaanos.control >= 1) {
      text(' ');
      t.controlbus = t.busshow / 3.2;
      text(' ');
      t.controlbus = Math.round(t.controlbus);
      text(' ');
      s.cashtot -= t.controlbus;
      text('  ');
      t.busshow -= t.controlbus;
      text('  ');
    }
    text(' ');
    if (s.faction.ikaanos.control >= 5 && s.faction.ikaanos.control <= 24) {
      text(' ');
      t.controlbus = t.busshow / 10;
      text(' ');
      t.controlbus = Math.round(t.controlbus);
      text(' ');
      s.cashtot -= t.controlbus;
      text(' ');
      t.busshow -= t.controlbus;
      text('  ');
    }
    text(' ');
  }
  text('  ');
  if (s.faction !== undefined) {
    text('  ');
    if (t.novirgin === undefined) {
      text('  ');
      if (s.quest_catho7 >= 7) {
        text(' ');
        t.cathfac += s.faction.christian.power;
        text(' ');
        t.facinf += 10;
        text(' ');
        if (s.faction.christian.power >= 700) {
          t.facinf += 10;
        }
        text(' ');
      }
      text('  ');
      if (s.quest_catho9 >= 2) {
        text(' ');
        t.cathfac += s.faction.christian.power * 0.05;
        text(' ');
        t.facinf += 10;
        text(' ');
        if (s.faction.christian.power >= 700) {
          t.facinf += 10;
        }
        text(' ');
      }
      text('    ');
      if (s.mcrel.faith !== 5) {
        t.cathfac *= 0.75;
      }
      text(' ');
      if (setup.raanaModuleEnabledV16146('faction_income')) {
        t.cathfac *= setup.raanaLoyaltyMultiplier('catholic');
      }
      text(' ');
      if (setup.raanaWarBlocksFactionBenefits('catholic')) {
        t.cathfac = 0;
      }
      text(' ');
      t.cathfac = Math.round(t.cathfac);
      text(' ');
      if (t.cathfac < 0) {
        t.cathfac = 0;
      }
      text(' ');
      if (t.cathfac >= 1) {
        text(' ');
        s.cashtot += t.cathfac;
        text(' ');
        t.busshow += t.cathfac;
        text(' ');
      }
      text(' ');
    }
    text('     ');
    if (s.quest_aes10 >= 2 && s.quest_aes10 !== 99) {
      text(' ');
      t.valgardinc = 120;
      text(' ');
      if (s.faction.ikaanos.control <= 0) {
        t.valgardinc += 40;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 4) {
        t.valgardinc += 30;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 9) {
        t.valgardinc += 20;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 14) {
        t.valgardinc += 15;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 29) {
        t.valgardinc += 10;
      }
      text(' ');
      if (s.faction.ikaanos.control >= 60) {
        t.valgardinc -= 10;
      }
      text(' ');
      if (s.faction.ikaanos.control >= 90) {
        t.valgardinc -= 15;
      }
      text(' ');
      if (s.faction.ikaanos.control >= 100) {
        t.valgardinc -= 20;
      }
      text(' ');
      if (s.faction.viking.power >= 600) {
        t.valgardinc += 10;
      }
      text(' ');
      if (s.faction.viking.power >= 800) {
        t.valgardinc += 10;
      }
      text(' ');
      if (s.faction.viking.power >= 1000) {
        t.valgardinc += 10;
      }
      text(' ');
      if (s.faction.viking.power >= 1500) {
        t.valgardinc += 10;
      }
      text(' ');
      if (s.faction.viking.power <= 400) {
        t.valgardinc -= 10;
      }
      text(' ');
      if (s.faction.viking.power <= 200) {
        t.valgardinc -= 10;
      }
      text(' ');
      if (s.quest_aes10 === 3) {
        t.valgardinc *= 1.2;
      }
      text(' ');
      if (setup.raanaModuleEnabledV16146('faction_income')) {
        t.valgardinc *= setup.raanaLoyaltyMultiplier('aesir');
      }
      text(' ');
      if (setup.raanaWarBlocksFactionBenefits('aesir')) {
        t.valgardinc = 0;
      }
      text(' ');
      if (setup.raanaModuleEnabledV16146('faction_income')) {
        t.valgardinc = Math.round(t.valgardinc);
      }
      text(' ');
      s.cashtot += t.valgardinc;
      text(' ');
      t.busshow += t.valgardinc;
      text(' ');
    }
    text('      ');
    if (setup.raanaModuleEnabledV16146('faction_income')) {
      if (s.faction.viking.standing >= 100 && setup.raanaWarBlocksFactionBenefits('aesir') === false) {
        text(' ');
        t.raanaAesirFac = Math.round(s.faction.viking.power * 2 * setup.raanaLoyaltyMultiplier('aesir'));
        text(' ');
        s.cashtot += t.raanaAesirFac;
        t.busshow += t.raanaAesirFac;
        text(' ');
      }
    }
    text(' ');
    if (setup.raanaModuleEnabledV16146('faction_income')) {
      if (s.faction.cyker.standing >= 100 && setup.raanaWarBlocksFactionBenefits('cyker') === false) {
        text(' ');
        t.raanaCykerFac = Math.round(s.faction.cyker.power * 2 * setup.raanaLoyaltyMultiplier('cyker'));
        text(' ');
        s.cashtot += t.raanaCykerFac;
        t.busshow += t.raanaCykerFac;
        text(' ');
      }
    }
    text(' ');
    if (setup.raanaModuleEnabledV16146('faction_income')) {
      if (s.faction.ikaanos.standing >= 100 && setup.raanaWarBlocksFactionBenefits('republic') === false) {
        text(' ');
        t.raanaRepublicFac = Math.round(s.faction.ikaanos.power * 2);
        text(' ');
        s.cashtot += t.raanaRepublicFac;
        t.busshow += t.raanaRepublicFac;
        text(' ');
      }
    }
    text(' ');
    if (setup.raanaModuleEnabledV16146('faction_income')) {
      if (s.faction.christian.standing >= 100 && setup.raanaWarBlocksFactionBenefits('catholic') === false) {
        text(' ');
        t.raanaCatholicBase = Math.round(s.faction.christian.power * 2 * setup.raanaLoyaltyMultiplier('catholic'));
        text(' ');
        s.cashtot += t.raanaCatholicBase;
        t.busshow += t.raanaCatholicBase;
        t.cathfac += t.raanaCatholicBase;
        text(' ');
      }
    }
    text(' ');
    if (s.faction.muslim.standing >= 100 && setup.raanaWarBlocksFactionBenefits('caliphate') === false) {
      if (setup.raanaModuleEnabledV16146('faction_income')) {
        t.islamfac = Math.round(s.faction.muslim.power * 2 * setup.raanaLoyaltyMultiplier('caliphate'));
      } else {
        t.islamfac = s.faction.muslim.power * 2;
      }
      s.cashtot += t.islamfac;
      t.busshow += t.islamfac;
      t.facinf += s.faction.muslim.power;
    }
    text(' ');
    if (s.faction.kymanto.standing >= 100 && setup.raanaWarBlocksFactionBenefits('kymanto') === false) {
      if (setup.raanaModuleEnabledV16146('faction_income')) {
        t.kymfac = Math.round(s.faction.kymanto.power * 2 * setup.raanaLoyaltyMultiplier('kymanto'));
      } else {
        t.kymfac = s.faction.kymanto.power * 2;
      }
      s.cashtot += t.kymfac;
      t.busshow += t.kymfac;
      t.facinf += s.faction.kymanto.power;
    }
    text(' ');
    if (s.faction.preacher.standing >= 100 && setup.raanaWarBlocksFactionBenefits('preacher') === false) {
      if (setup.raanaModuleEnabledV16146('faction_income')) {
        t.prefac = Math.round(s.faction.preacher.power * 2 * setup.raanaLoyaltyMultiplier('preacher'));
      } else {
        t.prefac = s.faction.preacher.power * 2;
      }
      s.cashtot += t.prefac;
      t.busshow += t.prefac;
      t.facinf += s.faction.preacher.power;
    }
    text(' ');
    if (s.faction.his.standing >= 100 && setup.raanaWarBlocksFactionBenefits('whitehaven') === false) {
      if (setup.raanaModuleEnabledV16146('faction_income')) {
        t.hisfac = Math.round(s.faction.his.power * 2 * setup.raanaLoyaltyMultiplier('whitehaven'));
      } else {
        t.hisfac = s.faction.his.power * 2;
      }
      s.cashtot += t.hisfac;
      t.busshow += t.hisfac;
      t.facinf += s.faction.his.power;
    }
    text(' ');
    if (s.faction.bandit.standing >= 100) {
      text(' ');
      t.banditfac = s.faction.bandit.power * 2;
      text(' ');
      if (s.faction.ikaanos.control <= 4) {
        text(' ');
        if (t.banditfac >= 500) {
          text(' ');
          t.banditfac += 400;
          text(' ');
        }
        text(' ');
        if (t.banditfac >= 2000) {
          text(' ');
          t.banditfac += 700;
          text(' ');
        }
        text(' ');
        if (t.banditfac >= 5000) {
          text(' ');
          t.banditfac += 700;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.faction.ikaanos.control >= 90) {
        text(' ');
        if (t.banditfac >= 200) {
          text(' ');
          t.banditfac /= 5;
          text(' ');
          t.banditfac = Math.round(t.banditfac);
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (setup.raanaModuleEnabledV16146('faction_income')) {
        t.banditfac *= setup.raanaLoyaltyMultiplier('underworld');
      }
      text(' ');
      if (setup.raanaWarBlocksFactionBenefits('underworld')) {
        t.banditfac = 0;
      }
      text(' ');
      if (setup.raanaModuleEnabledV16146('faction_income')) {
        t.banditfac = Math.round(t.banditfac);
      }
      text(' ');
      s.cashtot += t.banditfac;
      text(' ');
      t.busshow += t.banditfac;
      text(' ');
      t.facinf -= 1400;
      text(' ');
    }
    text(' ');
    if (s.quest_sera >= 7) {
      text(' ');
      if (s.faction.warlord1.standing >= 100) {
        t.war1fac = s.faction.warlord1.power * 2;
        s.cashtot += t.war1fac;
        t.busshow += t.war1fac;
        t.facinf += s.faction.warlord1.power;
      }
      text(' ');
    }
    text(' ');
    if (t.facinf >= -2000) {
      text(' ');
      t.facinf /= 2;
      text(' ');
    }
    text(' ');
    t.facinf = Math.round(t.facinf);
    text(' ');
    s.credtot += t.facinf;
    text(' ');
  }
  text('  ');
  if (s.marspro >= 1) {
    text(' ');
    s.cashtot -= s.marspro;
    text('  ');
  }
  text(' ');
  if (s.back_bus >= 3) {
    text(' ');
    t.backbus1 = t.busshow;
    text(' ');
    t.busshow *= 1.05;
    text(' ');
    t.cashtot *= 1.05;
    text(' ');
    t.backbus2 = t.busshow;
    text(' ');
    t.backbus2 -= t.backbus1;
    text(' ');
    t.busshow = Math.round(t.busshow);
    text(' ');
    s.cashtot = Math.round(s.cashtot);
    text(' ');
    t.backbus2 = Math.round(t.backbus2);
    text(' ');
  }
  text('  ');
  if (s.quest_guard >= 5) {
    text('   ');
    if (s.faction.warlord1.state >= 1 && s.faction.warlord1.money >= 150 && s.guardsera_men >= 10) {
      text(' ');
      t.seratoll = 50;
      text(' ');
      t.seratoll += s.faction.ikaanos.prosp;
      text(' ');
      t.seratoll -= s.faction.ikaanos.control;
      text(' ');
      if (s.faction.warlord1.power >= 500) {
        t.seratoll += 50;
      }
      text(' ');
      if (s.faction.warlord1.power >= 1000) {
        t.seratoll += 50;
      }
      text(' ');
      if (t.seratoll <= 49) {
        t.seratoll = 50;
      }
      text(' ');
      t.busshow += t.seratoll;
      text(' ');
      s.cashtot += t.seratoll;
      text(' ');
      s.credtot += 50;
      text(' ');
      t.facinf += 50;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.worldstart >= 1 && s.promod !== undefined) {
    text('  ');
    if (t.busshow >= 10) {
      text(' ');
      t.worldpen = t.busshow;
      text(' ');
      if (s.faction.ikaanos.prosp <= 14) {
        t.worldpen *= s.promod;
      }
      text('  ');
      t.worldpen = Math.round(t.worldpen);
      text(' ');
      if (s.faction.ikaanos.prosp <= 14) {
        text(' ');
        t.busshow -= t.worldpen;
        text(' ');
        s.cashtot -= t.worldpen;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.cashtot = Math.round(s.cashtot);
    text(' ');
    t.busshow = Math.round(t.busshow);
    text(' ');
  }
  text('   ');
  for (t.testnpc of values(s.npc)) {
    text(' ');
    if (t.testnpc.state >= 1 && t.testnpc.salarynow >= 1) {
      text(' ');
      t.issidpay += t.testnpc.salarynow;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  s.cashtot -= t.issidpay;
  text(' ');
  t.drainshow += t.issidpay;
  text('  ');
  s.cleanbus = t.busshow;
  text(' ');
  if (s.accountid >= 1 && t.showpro !== true) {
    text(' ');
    if (s.cleanbus >= 50) {
      text(' ');
      t.acceff = 0;
      text(' ');
      if (s.accountskill <= 19) {
        text(' ');
        t.acceff -= 15;
        text(' ');
      }
      text(' ');
      if (s.accountskill >= 25) {
        text(' ');
        t.acceff = s.cleanbus;
        text(' ');
      }
      text(' ');
      if (s.accountskill >= 25 && s.accountskill <= 39) {
        text(' ');
        t.acceff *= 0.03;
        text(' ');
      }
      text(' ');
      if (s.accountskill >= 40 && s.accountskill <= 59) {
        text(' ');
        t.acceff *= 0.04;
        text(' ');
      }
      text(' ');
      if (s.accountskill >= 60 && s.accountskill <= 79) {
        text(' ');
        t.acceff *= 0.1;
        text(' ');
      }
      text(' ');
      if (s.accountskill >= 80 && s.accountskill <= 94) {
        text(' ');
        t.acceff *= 0.2;
        text(' ');
      }
      text(' ');
      if (s.accountskill >= 95 && s.accountskill <= 119) {
        text(' ');
        t.acceff *= 0.3;
        text(' ');
      }
      text(' ');
      if (s.accountskill >= 120) {
        text(' ');
        t.acceff *= 0.35;
        text(' ');
      }
      text(' ');
      t.lasteff = t.acceff;
      text(' ');
      t.lasteff *= 0.45;
      text(' ');
      if (s.accountid === 21) {
        t.acceff += t.lasteff;
      }
      text(' ');
      if (s.accountid === 28) {
        text(' ');
        if (s.npc.av28.traitperf >= 25) {
          text(' ');
          t.acceff += t.lasteff;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      t.acceff = Math.round(t.acceff);
      text(' ');
      t.busshow += t.acceff;
      text(' ');
      s.cashtot += t.acceff;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  t.raanaHeirIncomeV16143 = 0;
  text(' ');
  if (t.showpro !== true) {
    text(' ');
    t.raanaHeirIncomeV16143 = setup.raanaHeirIncomeV16143(s.cleanbus);
    text(' ');
    t.busshow += t.raanaHeirIncomeV16143;
    s.cashtot += t.raanaHeirIncomeV16143;
    text(' ');
  }
  text('  ');
  if (s.npc.av27.state >= 1) {
    t.mercinfshow += 3;
    s.credtot += 3;
  }
  text(' ');
  if (s.npc.av34.state >= 1) {
    t.mercinfshow += 3;
    s.credtot += 3;
  }
  text(' ');
  t.maids = 0;
  text(' ');
  t.maidpen = 0;
  text('  ');
  for (t.testnpc of values(s.npc)) {
    text(' ');
    if (t.testnpc.state >= 1 && t.testnpc.maid === true) {
      text(' ');
      t.maids += 1;
      text(' ');
      if (t.testnpc.traitperf >= 25) {
        s.credtot += 2;
        t.maidshow += 2;
      }
      text(' ');
      if (t.testnpc.girlid === 5 && t.testnpc.domestic >= 70 && t.testnpc.masterlove >= 60) {
        s.credtot += 3;
        t.maidshow += 3;
      }
      text(' ');
      if (t.testnpc.wear === 'maid' && t.testnpc.traitperf >= 25) {
        s.credtot += 2;
        t.maidshow += 2;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.credit <= 24999) {
    t.maidreq = 0;
  }
  text(' ');
  if (s.credit >= 25000) {
    text(' ');
    t.maidreq = s.credit / 50000;
    text(' ');
    t.maidpen = s.credit / 5000;
    text(' ');
    t.maidreq = Math.round(t.maidreq);
    text(' ');
    t.maidpen = Math.round(t.maidpen);
    text(' ');
    if (t.maidreq >= 10) {
      t.maidreq = 10;
    }
    text(' ');
    if (t.maidpen >= 1000) {
      t.maidpen = 1000;
    }
    text(' ');
    if (t.maids >= 1) {
      text(' ');
      t.maidpen /= t.maids;
      text(' ');
    }
    text(' ');
    t.maidpen = Math.round(t.maidpen);
    text(' ');
    if (t.maids >= t.maidreq) {
      t.maidpen = 0;
    }
    text(' ');
    if (s.credit >= 25000 && t.maids < t.maidreq) {
      text(' ');
      s.credtot -= t.maidpen;
      t.nomaids += t.maidpen;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aca_work >= 1) {
    t.acainfshow += 2;
    s.credtot += 2;
  }
  text(' ');
  for (t.testnpc of values(s.npc)) {
    text(' ');
    if (t.testnpc.state >= 1) {
      text('  ');
      if (t.testnpc.dayblock === 33) {
        text(' ');
        s.cashtot += 90;
        text(' ');
        t.docshow += 90;
        text(' ');
        if (t.testnpc.tech >= 80) {
          s.cashtot += 5;
          t.docshow += 5;
        }
        text(' ');
        if (t.testnpc.discipline >= 80) {
          s.cashtot += 15;
          t.docshow += 15;
        }
        text(' ');
        if (t.testnpc.prest >= 100) {
          s.cashtot += 5;
          t.docshow += 5;
        }
        text(' ');
        if (t.testnpc.prest >= 300) {
          s.cashtot += 25;
          t.docshow += 25;
        }
        text(' ');
        if (t.testnpc.docrep >= 1) {
          s.cashtot += t.testnpc.docrep;
          t.docshow += t.testnpc.docrep;
        }
        text(' ');
        if (t.testnpc.med >= 90) {
          s.cashtot += 15;
          t.docshow += 15;
        }
        text(' ');
        if (t.testnpc.med >= 100) {
          s.cashtot += 25;
          t.docshow += 25;
        }
        text(' ');
        if (t.testnpc.med >= 120) {
          s.cashtot += 100;
          t.docshow += 100;
        }
        text('  ');
        if (t.testnpc.girlid === 13 && s.quest_cat >= 24 && s.quest_cat <= 25) {
          t.docshow += 100;
          text(' ');
          s.cashtot += 100;
        }
        text(' ');
      }
      text('  ');
      if (t.testnpc.dayblock === 29) {
        text(' ');
        s.cashtot += 55;
        text(' ');
        t.docshow += 55;
        text('  ');
        if (t.testnpc.girlid === 13 && s.quest_cat >= 24 && s.quest_cat <= 25) {
          t.docshow += 45;
          text(' ');
          s.cashtot += 45;
        }
        text(' ');
      }
      text('  ');
      if (t.testnpc.program <= 3 && t.testnpc.program >= 1) {
        s.cashtot -= 60;
        t.slothershow += 60;
      }
      text(' ');
      if (t.testnpc.program === 4) {
        s.cashtot -= 80;
        t.slothershow += 80;
      }
      text(' ');
      if (t.testnpc.program >= 1) {
        t.slacainfshow += 2;
        s.credtot += 2;
      }
      text('  ');
      if (t.testnpc.dayblock === 7) {
        text('  ');
        if (t.testnpc.teacher === 1 || t.testnpc.teacher === 2) {
          text(' ');
          s.cashtot += 35;
          text(' ');
          t.acashow += 35;
          text(' ');
          if (t.testnpc.tech >= 60 && t.testnpc.teacher === 2) {
            s.cashtot += 10;
            t.acashow += 10;
          }
          text(' ');
          if (t.testnpc.aca >= 60 && t.testnpc.teacher === 1) {
            s.cashtot += 10;
            t.acashow += 10;
          }
          text(' ');
        }
        text('  ');
        if (t.testnpc.teacher === 3) {
          text(' ');
          s.cashtot += 70;
          text(' ');
          t.acashow += 70;
          text(' ');
          if (t.testnpc.aca >= 80) {
            s.cashtot += 5;
            t.acashow += 5;
          }
          text(' ');
          if (t.testnpc.aca >= 90) {
            s.cashtot += 15;
            t.acashow += 15;
          }
          text(' ');
          if (t.testnpc.aca >= 100) {
            s.cashtot += 15;
            t.acashow += 15;
          }
          text(' ');
          if (t.testnpc.aca >= 120) {
            s.cashtot += 25;
            t.acashow += 25;
          }
          text('  ');
          if (t.testnpc.traittrad >= 75) {
            s.cashtot += 30;
            t.acashow += 30;
          }
          text(' ');
        }
        text('  ');
        if (t.testnpc.teacher === 4) {
          text(' ');
          s.cashtot += 90;
          text(' ');
          t.acashow += 90;
          text(' ');
          if (t.testnpc.tech >= 80) {
            s.cashtot += 5;
            t.acashow += 5;
          }
          text(' ');
          if (t.testnpc.tech >= 90) {
            s.cashtot += 15;
            t.acashow += 15;
          }
          text(' ');
          if (t.testnpc.tech >= 100) {
            s.cashtot += 15;
            t.acashow += 15;
          }
          text(' ');
          if (t.testnpc.tech >= 120) {
            s.cashtot += 25;
            t.acashow += 25;
          }
          text('  ');
          if (t.testnpc.traitswg >= 1) {
            s.cashtot += 40;
            t.acashow += 40;
          }
          text(' ');
        }
        text('  ');
        if (t.testnpc.teacher >= 3) {
          text(' ');
          if (t.testnpc.prest >= 50) {
            s.cashtot += 5;
            t.acashow += 5;
          }
          text(' ');
          if (t.testnpc.prest >= 150) {
            s.cashtot += 15;
            t.acashow += 15;
          }
          text(' ');
          if (t.testnpc.prest >= 250) {
            s.cashtot += 5;
            t.acashow += 5;
          }
          text(' ');
          if (t.testnpc.prest >= 500) {
            s.cashtot += 15;
            t.acashow += 15;
          }
          text(' ');
          if (t.testnpc.discipline <= 19) {
            s.cashtot -= 15;
            t.acashow -= 15;
          }
          text(' ');
          if (t.testnpc.discipline <= 39) {
            s.cashtot -= 15;
            t.acashow -= 15;
          }
          text(' ');
          if (t.testnpc.status <= 2 && t.testnpc.teacher >= 3 && s.diff >= 3) {
            s.cashtot -= 15;
            t.acashow -= 15;
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (t.testnpc.teacher >= 3) {
        s.credtot += 4;
        t.slacainfshow += 4;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  t.drainshow += t.slothershow;
  text('   ');
  if (s.arenanpcs >= 1) {
    s.cashtot -= 125;
    t.npcarena += 125;
  }
  text(' ');
  if (s.arenanpcs >= 2) {
    s.cashtot -= 125;
    t.npcarena += 125;
  }
  text(' ');
  if (s.arenanpcs >= 3) {
    s.cashtot -= 125;
    t.npcarena += 125;
  }
  text(' ');
  if (s.arenanpcs >= 4) {
    s.cashtot -= 125;
    t.npcarena += 125;
  }
  text(' ');
  if (s.arenanpcs >= 5) {
    s.cashtot -= 125;
    t.npcarena += 125;
  }
  text(' ');
  if (s.arenanpcs >= 6) {
    s.cashtot -= 125;
    t.npcarena += 125;
  }
  text(' ');
  t.drainshow += t.npcarena;
  text('  ');
  for (t.testnpc of values(s.npc)) {
    text(' ');
    if (t.testnpc.state >= 1 && t.testnpc.stable >= 1) {
      text(' ');
      if (t.testnpc.stable >= 1 && t.testnpc.stable <= 9) {
        s.cashtot -= 25;
        t.drainshow += 25;
        t.slothershow += 25;
        s.credtot += 1;
        t.actshow += 1;
      }
      text(' ');
      if (t.testnpc.stable >= 10) {
        s.cashtot -= 5;
        t.drainshow += 5;
        t.slothershow += 5;
      }
      text(' ');
      if (t.testnpc.stable === 6) {
        s.credtot += 1;
        t.actshow += 1;
      }
      text(' ');
      if (t.testnpc.stable >= 12) {
        s.credtot += 1;
        t.actshow += 1;
      }
      text(' ');
      if (t.testnpc.ownhorse === 1) {
        s.credtot += 1;
        t.actshow += 1;
      }
      text(' ');
      if (t.testnpc.ownhorse === 2) {
        s.credtot += 2;
        t.actshow += 2;
      }
      text(' ');
      if (t.testnpc.ownhorse === 3) {
        s.credtot += 4;
        t.actshow += 4;
      }
      text(' ');
      if (t.testnpc.ownhorse === 5) {
        s.credtot += 2;
        t.actshow += 2;
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.arenascore >= 20) {
    s.credtot += 2;
    t.titleinfshow += 2;
  }
  text(' ');
  if (s.arenascore >= 30) {
    s.credtot += 6;
    t.titleinfshow += 6;
  }
  text(' ');
  if (s.arenascore >= 50) {
    s.credtot += 14;
    t.titleinfshow += 14;
  }
  text(' ');
  if (s.arenascore >= 100) {
    s.credtot += 20;
    t.titleinfshow += 20;
  }
  text('  ');
  if (s.aca >= 80) {
    t.titleinfshow += 1;
    s.credtot += 1;
  }
  text(' ');
  if (s.aca >= 100) {
    t.titleinfshow += 2;
    s.credtot += 2;
  }
  text('  ');
  if (s.corfester >= 120 && s.faction.ikaanos.corruption <= 24) {
    text(' ');
    s.credtot -= 50;
    t.corshow -= 50;
    text(' ');
  }
  text(' ');
  if (s.corfester >= 180 && s.faction.ikaanos.corruption >= 90 && s.purefester <= 59) {
    text(' ');
    s.credtot += 50;
    t.corshow += 50;
    text(' ');
  }
  text('  ');
  if (s.purefester >= 180 && s.faction.ikaanos.corruption <= 24 && s.corfester <= 59) {
    text(' ');
    s.credtot += 50;
    t.pureshow += 50;
    text(' ');
  }
  text('  ');
  for (t.testnpc of values(s.npc)) {
    text(' ');
    if (t.testnpc.state >= 1 && t.testnpc.dayblock >= 1 && t.testnpc.dayoff !== 1 && t.testnpc.dayoff !== 2) {
      text(' ');
      if (t.testnpc.dayblock === 1) {
        s.cashtot += 25;
        t.laborshow += 25;
      }
      text(' ');
      if (t.testnpc.dayblock === 2) {
        s.cashtot += 50;
        t.laborshow += 50;
      }
      text(' ');
      if (t.testnpc.dayblock === 3) {
        s.cashtot += 25;
        t.laborshow += 25;
      }
      text(' ');
      if (t.testnpc.dayblock === 4) {
        s.cashtot += 15;
        t.laborshow += 15;
      }
      text(' ');
      if (s.facen.e9 >= 1 && s.faction.ikaanos.control <= 19) {
        t.nikaclosed = true;
      }
      text(' ');
      if (t.testnpc.dayblock === 9 && t.nikaclosed !== true) {
        s.cashtot += 30;
        t.laborshow += 30;
      }
      text(' ');
      if (t.testnpc.dayblock === 30) {
        s.cashtot += 40;
        t.laborshow += 40;
      }
      text('  ');
      if (setup.raanaModuleEnabledV16146('street_criminal') && t.testnpc.dayblock === 706) {
        text(' ');
        if (t.testnpc.raanaStreetIncome === undefined) {
          t.testnpc.raanaStreetIncome = 0;
        }
        text(' ');
        t.streetCash = Math.max(0, Math.round(Number(t.testnpc.raanaStreetIncome)));
        text(' ');
        s.cashtot += t.streetCash;
        t.laborshow += t.streetCash;
        text(' ');
      }
      text('  ');
      if (t.testnpc.dayblock === 10) {
        text(' ');
        s.cashtot += 150;
        text(' ');
        t.laborshow += 150;
        text(' ');
        s.credtot += 2;
        text(' ');
        t.actshow += 2;
        text(' ');
        if (t.testnpc.traitextro >= 51) {
          s.cashtot += 30;
          t.laborshow += 30;
        }
        text(' ');
        if (t.testnpc.actnpc === s.firstwife && s.credit >= 10000) {
          s.cashtot += 50;
          t.laborshow += 50;
        }
        text('  ');
        t.additional = 0;
        text('  ');
        t.additional += setup.raanaTeenNewLifePerformanceBonusV1608(t.testnpc);
        text(' ');
        if (t.testnpc.singing >= 120) {
          text(' ');
          t.additional += 350;
          text(' ');
        } else if (t.testnpc.singing >= 100) {
          text(' ');
          t.additional += 200;
          text(' ');
        } else if (t.testnpc.singing >= 75) {
          text(' ');
          t.additional += 150;
          text(' ');
        } else if (t.testnpc.singing >= 60) {
          text(' ');
          t.additional += 100;
          text(' ');
        } else if (t.testnpc.singing >= 25) {
          text(' ');
          t.additional += 50;
          text(' ');
        }
        text(' ');
        if (t.testnpc.prest >= 2000) {
          text(' ');
          t.additional += 350;
          text(' ');
        } else if (t.testnpc.prest >= 1000) {
          text(' ');
          t.additional += 200;
          text(' ');
        } else if (t.testnpc.prest >= 750) {
          text(' ');
          t.additional += 150;
          text(' ');
        } else if (t.testnpc.prest >= 500) {
          text(' ');
          t.additional += 100;
          text(' ');
        } else if (t.testnpc.prest >= 250) {
          text(' ');
          t.additional += 50;
          text(' ');
        }
        text(' ');
        s.cashtot += t.additional;
        text(' ');
        t.laborshow += t.additional;
        text(' ');
      }
      text('  ');
      if (t.testnpc.dayblock === 11 && t.testnpc.prostloc >= 1) {
        text(' ');
        t.totgold = 30;
        text(' ');
        if (s.mcpower >= 10) {
          t.famgold = s.mcpower;
        }
        text(' ');
        t.famgold /= 4;
        text(' ');
        t.famgold = Math.round(t.famgold);
        text(' ');
        if (t.famgold >= 10000) {
          t.famgold = 10000;
        }
        text(' ');
        if (t.testnpc.prostloc >= 2) {
          t.totgold += 10;
        }
        text(' ');
        if (t.testnpc.prostloc === 4) {
          t.totgold += 20;
        }
        text(' ');
        if (t.testnpc.charisma >= 60) {
          t.totgold += 10;
        }
        text(' ');
        if (t.testnpc.beauty <= 29) {
          t.totgold -= 5;
        }
        text(' ');
        if (t.testnpc.beauty <= 19) {
          t.totgold -= 10;
        }
        text(' ');
        if (t.testnpc.beauty <= 9) {
          t.totgold -= 5;
        }
        text(' ');
        if (t.testnpc.beauty >= 60) {
          t.totgold += 5;
        }
        text(' ');
        if (t.testnpc.beauty >= 90) {
          t.totgold += 10;
        }
        text(' ');
        if (t.testnpc.beauty >= 110) {
          t.totgold += 10;
        }
        text(' ');
        if (t.testnpc.status === 9) {
          t.totgold += t.famgold;
        }
        text(' ');
        if (t.testnpc.masterlove >= 60) {
          t.totgold += 10;
        }
        text(' ');
        if (t.testnpc.likesadist >= 40) {
          t.totgold += 10;
        }
        text(' ');
        if (t.testnpc.likesadist >= 80) {
          t.totgold += 20;
        }
        text(' ');
        if (t.testnpc.oralxp >= 60) {
          t.totgold += 10;
        }
        text(' ');
        if (s.faction.ikaanos.corruption >= 75 && s.faction.ikaanos.corruption <= 89) {
          t.totgold *= 1.25;
        }
        text(' ');
        if (s.faction.ikaanos.corruption >= 90) {
          t.totgold *= 1.5;
        }
        text(' ');
        if (t.testnpc.traitnobi >= 100) {
          text(' ');
          t.totgold *= 3.5;
          text(' ');
        } else if (t.testnpc.traitnobi >= 50) {
          text(' ');
          t.totgold *= 2;
          text(' ');
        }
        text('  ');
        if (setup.raanaTeenSubmissiveIncomeMultiplierV1608(t.testnpc) === 2) {
          t.totgold *= 2;
        }
        text(' ');
        t.totgold = Math.round(t.totgold);
        text(' ');
        t.whoreshow += t.totgold;
        text(' ');
        s.cashtot += t.totgold;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mctraitpin >= 100) {
    text(' ');
    if (s.credit >= 750) {
      s.credtot -= 50;
      t.crimeinfshow += 50;
    }
    text(' ');
    if (s.credit >= 10000) {
      s.credtot -= 150;
      t.crimeinfshow += 150;
    }
    text(' ');
  }
  text('  ');
  if (s.mch !== undefined) {
    text(' ');
    if (s.mch.liveroom.level === 0) {
      s.credtot -= 2;
      t.houseshow -= 2;
    }
    text(' ');
    if (s.mch.liveroom.level >= 2) {
      s.credtot += 1;
      t.houseshow += 1;
    }
    text(' ');
    if (s.mch.kitchen.level === 0) {
      s.credtot -= 1;
      t.houseshow -= 1;
    }
    text(' ');
    if (s.mch.kitchen.level >= 2) {
      s.credtot += 1;
      t.houseshow += 1;
    }
    text(' ');
    if (s.mch.kitchen.level2 >= 2) {
      s.credtot += 1;
      t.houseshow += 1;
    }
    text(' ');
    if (s.mch.kitchen.level2 >= 3) {
      s.credtot += 1;
      t.houseshow += 1;
    }
    text(' ');
    if (s.mch.bathroom.level === 0) {
      s.credtot -= 1;
      t.houseshow -= 1;
    }
    text(' ');
    if (s.mch.bathroom.level2 >= 3) {
      s.credtot += 1;
      t.houseshow += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.ownfusion >= 1) {
    t.houseshow += 25;
    s.credtot += 25;
  }
  text('  ');
  t.disrepshow = 0;
  text(' ');
  if (s.repairfester >= 40) {
    t.disrepshow += 1;
    s.credtot -= 1;
  }
  text(' ');
  if (s.repairfester >= 60) {
    t.disrepshow += 4;
    s.credtot -= 4;
  }
  text(' ');
  if (s.repairfester >= 80) {
    t.disrepshow += 4;
    s.credtot -= 4;
  }
  text(' ');
  if (s.repairfester >= 120) {
    t.disrepshow += 4;
    s.credtot -= 4;
  }
  text(' ');
  if (s.repairfester >= 175) {
    t.disrepshow += 4;
    s.credtot -= 4;
  }
  text(' ');
  if (s.repairfester >= 250) {
    t.disrepshow += 3;
    s.credtot -= 3;
  }
  text(' ');
  if (s.repairfester >= 500) {
    t.disrepshow += 4;
    s.credtot -= 4;
  }
  text(' ');
  if (s.repairfester >= 100 && s.credit >= 20000) {
    t.disrepshow += 100;
    s.credtot -= 100;
  }
  text(' ');
  if (s.repairfester >= 100 && s.credit >= 50000) {
    t.disrepshow += 250;
    s.credtot -= 250;
  }
  text(' ');
  if (s.credit <= 500) {
    t.disrepshow = 0;
  }
  text('  ');
  if (s.mch !== undefined) {
    text(' ');
    if (s.mch.yardslot7.type === 14) {
      text(' ');
      t.tavcash += s.mch.yardslot7.other7;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot8.type === 14) {
      text(' ');
      t.tavcash += s.mch.yardslot8.other7;
      text(' ');
    }
    text(' ');
    t.busshow += t.tavcash;
    text(' ');
    s.cashtot += t.tavcash;
    text(' ');
  }
  text('  ');
  if (s.mch !== undefined) {
    text(' ');
    if (s.mch.yardslot9.type === 15 && s.quest_ave >= 3) {
      text('  ');
      t.fyield = 9;
      text('  ');
      include('FarmYield');
      text('  ');
      t.mainshow += t.farmmain;
      text(' ');
      s.cashtot -= t.farmmain;
      text(' ');
      t.drainshow += t.farmmain;
      text('  ');
      if (s.mch.yardslot9.level2 >= 1) {
        text(' ');
        t.zapin += t.farmfood;
        text(' ');
        s.foodstuffadd += t.farmfood;
        text(' ');
        if (t.chgard === true) {
          s.foodstuff += t.zapin;
        }
        text(' ');
      } else {
        text('  ');
        if (t.chgard === true) {
          s.mch.yardslot9.foodstore += t.farmfood;
        }
        text(' ');
        if (s.mch.yardslot9.foodstore > 20000) {
          s.mch.yardslot9.foodstore = 20000;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mch !== undefined) {
    text('  ');
    if (s.mch.yardslot20.type === 15) {
      text('  ');
      t.fyield = 21;
      text('  ');
      include('FarmYield');
      text('  ');
      t.mainshow += t.farmmain;
      text(' ');
      s.cashtot -= t.farmmain;
      text(' ');
      t.drainshow += t.farmmain;
      text('  ');
      if (s.mch.yardslot20.level2 >= 1) {
        text(' ');
        t.dfarm += t.farmfood;
        text(' ');
        s.foodstuffadd += t.farmfood;
        text(' ');
        if (t.chgard === true) {
          s.foodstuff += t.dfarm;
        }
        text(' ');
      } else {
        text('  ');
        if (t.chgard === true) {
          s.mch.yardslot20.foodstore += t.farmfood;
        }
        text(' ');
        if (s.mch.yardslot20.foodstore > 20000) {
          s.mch.yardslot20.foodstore = 20000;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.mch !== undefined) {
    text(' ');
    if (setup.raanaExpandedEnabledV1677('mines')) {
      text(' ');
      if (s.mch.yardslot10.type === 16 && s.mch.yardslot10.setting1 === 0) {
        text(' ');
        t.fyield = 10;
        text('  ');
        include('MineYield');
        text(' ');
        t.mainshow += t.minemain;
        text(' ');
        s.cashtot -= t.minemain;
        text(' ');
        t.drainshow += t.minemain;
        text(' ');
        if (t.chgard === true) {
          text('    ');
          t.raanaKahillGoldProd = Math.round(t.prod * 0.75);
          text(' ');
          t.raanaKahillGoldOreProd = Math.round(t.prod2 * 0.75);
          text(' ');
          if (s.mch.yardslot10.level2 >= 1) {
            text(' ');
            if (s.mch.yardslot10.reserved1 >= 1) {
              text('  ');
              if (s.mch.yardslot10.silveroreav >= 1) {
                s.silver += t.prod;
              }
              text(' ');
              if (s.mch.yardslot10.goldoreav >= 1) {
                s.gold += t.raanaKahillGoldProd;
              }
              text(' ');
            } else {
              text('  ');
              if (s.mch.yardslot10.silveroreav >= 1) {
                s.mch.yardslot10.silver += t.prod;
              }
              text(' ');
              if (s.mch.yardslot10.goldoreav >= 1) {
                s.mch.yardslot10.gold += t.raanaKahillGoldProd;
              }
              text(' ');
            }
            text(' ');
          } else {
            text('  ');
            if (s.mch.yardslot10.reserved1 >= 1) {
              text('  ');
              if (s.mch.yardslot10.silveroreav >= 1) {
                s.silverore += t.prod2;
              }
              text(' ');
              if (s.mch.yardslot10.goldoreav >= 1) {
                s.goldore += t.raanaKahillGoldOreProd;
              }
              text(' ');
            } else {
              text('  ');
              if (s.mch.yardslot10.silveroreav >= 1) {
                s.mch.yardslot10.silverore += t.prod2;
              }
              text(' ');
              if (s.mch.yardslot10.goldoreav >= 1) {
                s.mch.yardslot10.goldore += t.raanaKahillGoldOreProd;
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.mch.yardslot10.silveroreav >= 1) {
            s.mch.yardslot10.silveroreav -= t.prod2;
          }
          text(' ');
          if (s.mch.yardslot10.goldoreav >= 1) {
            s.mch.yardslot10.goldoreav -= t.prod2;
          }
          text(' ');
          if (s.mch.yardslot10.silveroreav < 0) {
            s.mch.yardslot10.silveroreav = 0;
          }
          text(' ');
          if (s.mch.yardslot10.goldoreav < 0) {
            s.mch.yardslot10.goldoreav = 0;
          }
          text('  ');
          t.raanaGemRoll = random(1, 70);
          text(' ');
          if (t.raanaGemRoll === 1) {
            s.mch.yardslot10.emerald += random(1, 3);
          }
          text(' ');
          t.raanaGemRoll = random(1, 180);
          text(' ');
          if (t.raanaGemRoll === 1) {
            s.mch.yardslot10.diamond += random(1, 3);
          }
          text(' ');
          t.raanaGemRoll = random(1, 400);
          text(' ');
          if (t.raanaGemRoll === 1) {
            s.mch.yardslot10.embryl += random(1, 3);
          }
          text('  ');
          if (s.mch.yardslot10.level2 >= 1) {
            text(' ');
            if (s.mch.yardslot10.silverore >= 1) {
              s.mch.yardslot10.silverore *= 0.1;
              s.mch.yardslot10.silverore = Math.round(s.mch.yardslot10.silverore);
              s.mch.yardslot10.silver += s.mch.yardslot10.silverore;
            }
            text(' ');
            if (s.mch.yardslot10.goldore >= 1) {
              s.mch.yardslot10.goldore *= 0.1;
              s.mch.yardslot10.goldore = Math.round(s.mch.yardslot10.goldore);
              s.mch.yardslot10.gold += s.mch.yardslot10.goldore;
            }
            text(' ');
          }
          text(' ');
          if (t.escaroll <= 1 && s.mch.yardslot10.other5 >= 5) {
            s.mch.yardslot10.other5 -= 1;
          }
          text(' ');
        }
        text('  ');
      }
      text('  ');
      if (s.mch.yardslot11.type === 16 && s.mch.yardslot11.setting1 === 0 && s.silfen5 === undefined) {
        text(' ');
        t.fyield = 11;
        text('  ');
        include('MineYield');
        text(' ');
        t.mainshow += t.minemain;
        text(' ');
        s.cashtot -= t.minemain;
        text(' ');
        t.drainshow += t.minemain;
        text(' ');
        if (t.chgard === true) {
          text('   ');
          if (s.mch.yardslot11.level2 >= 1) {
            text(' ');
            if (s.mch.yardslot11.reserved1 >= 1) {
              text('  ');
              if (s.mch.yardslot11.ironoreav >= 1) {
                s.steel += t.prod;
              }
              text(' ');
              if (s.mch.yardslot11.copperoreav >= 1) {
                s.copper += t.prod;
              }
              text(' ');
            } else {
              text('  ');
              if (s.mch.yardslot11.ironoreav >= 1) {
                s.mch.yardslot11.iron += t.prod;
              }
              text(' ');
              if (s.mch.yardslot11.copperoreav >= 1) {
                s.mch.yardslot11.copper += t.prod;
              }
              text(' ');
            }
            text(' ');
          } else {
            text('  ');
            if (s.mch.yardslot11.reserved1 >= 1) {
              text('  ');
              if (s.mch.yardslot11.ironoreav >= 1) {
                s.ironore += t.prod2;
              }
              text(' ');
              if (s.mch.yardslot11.copperoreav >= 1) {
                s.copperore += t.prod2;
              }
              text(' ');
            } else {
              text('  ');
              if (s.mch.yardslot11.ironoreav >= 1) {
                s.mch.yardslot11.ironore += t.prod2;
              }
              text(' ');
              if (s.mch.yardslot11.copperoreav >= 1) {
                s.mch.yardslot11.copperore += t.prod2;
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.mch.yardslot11.ironoreav >= 1) {
            s.mch.yardslot11.ironoreav -= t.prod2;
          }
          text(' ');
          if (s.mch.yardslot11.copperoreav >= 1) {
            s.mch.yardslot11.copperoreav -= t.prod2;
          }
          text(' ');
          if (s.mch.yardslot11.ironoreav < 0) {
            s.mch.yardslot11.ironoreav = 0;
          }
          text(' ');
          if (s.mch.yardslot11.copperoreav < 0) {
            s.mch.yardslot11.copperoreav = 0;
          }
          text('  ');
          t.raanaGemRoll = random(1, 70);
          text(' ');
          if (t.raanaGemRoll === 1) {
            s.mch.yardslot11.emerald += random(1, 3);
          }
          text(' ');
          t.raanaGemRoll = random(1, 180);
          text(' ');
          if (t.raanaGemRoll === 1) {
            s.mch.yardslot11.diamond += random(1, 3);
          }
          text(' ');
          t.raanaGemRoll = random(1, 400);
          text(' ');
          if (t.raanaGemRoll === 1) {
            s.mch.yardslot11.embryl += random(1, 3);
          }
          text('  ');
          if (s.mch.yardslot11.level2 >= 1) {
            text(' ');
            if (s.mch.yardslot11.ironore >= 1) {
              s.mch.yardslot11.ironore *= 0.1;
              s.mch.yardslot11.ironore = Math.round(s.mch.yardslot11.ironore);
              s.mch.yardslot11.iron += s.mch.yardslot11.ironore;
            }
            text(' ');
            if (s.mch.yardslot11.copperore >= 1) {
              s.mch.yardslot11.copperore *= 0.1;
              s.mch.yardslot11.copperore = Math.round(s.mch.yardslot11.copperore);
              s.mch.yardslot11.copper += s.mch.yardslot11.copperore;
            }
            text(' ');
          }
          text(' ');
          if (t.escaroll <= 1 && s.mch.yardslot11.other5 >= 5) {
            s.mch.yardslot11.other5 -= 1;
          }
          text(' ');
        }
        text('  ');
      }
      text('  ');
    } else {
      text(' ');
      if (s.mch.yardslot10.type === 16 && s.mch.yardslot10.setting1 === 0) {
        text(' ');
        t.fyield = 10;
        text('  ');
        include('MineYield');
        text(' ');
        t.mainshow += t.minemain;
        text(' ');
        s.cashtot -= t.minemain;
        text(' ');
        t.drainshow += t.minemain;
        text(' ');
        if (t.chgard === true) {
          text('   ');
          if (s.mch.yardslot10.level2 >= 1) {
            text(' ');
            if (s.mch.yardslot10.silveroreav >= 1) {
              s.mch.yardslot10.silver += t.prod;
            }
            text(' ');
            if (s.mch.yardslot10.goldoreav >= 1) {
              s.mch.yardslot10.gold += t.prod;
            }
            text(' ');
          } else {
            text('  ');
            if (s.mch.yardslot10.silveroreav >= 1) {
              s.mch.yardslot10.silverore += t.prod2;
            }
            text(' ');
            if (s.mch.yardslot10.goldoreav >= 1) {
              s.mch.yardslot10.goldore += t.prod2;
            }
            text(' ');
          }
          text('  ');
          if (s.mch.yardslot10.silveroreav >= 1) {
            s.mch.yardslot10.silveroreav -= t.prod2;
          }
          text(' ');
          if (s.mch.yardslot10.goldoreav >= 1) {
            s.mch.yardslot10.goldoreav -= t.prod2;
          }
          text(' ');
          if (s.mch.yardslot10.silveroreav < 0) {
            s.mch.yardslot10.silveroreav = 0;
          }
          text(' ');
          if (s.mch.yardslot10.goldoreav < 0) {
            s.mch.yardslot10.goldoreav = 0;
          }
          text(' ');
          s.mch.yardslot10.emerald += t.emyield;
          text(' ');
          s.mch.yardslot10.diamond += t.diyield;
          text(' ');
          s.mch.yardslot10.embryl += t.embyield;
          text('  ');
          if (s.mch.yardslot10.level2 >= 1) {
            text(' ');
            if (s.mch.yardslot10.silverore >= 1) {
              s.mch.yardslot10.silverore *= 0.1;
              s.mch.yardslot10.silverore = Math.round(s.mch.yardslot10.silverore);
              s.mch.yardslot10.silver += s.mch.yardslot10.silverore;
            }
            text(' ');
            if (s.mch.yardslot10.goldore >= 1) {
              s.mch.yardslot10.goldore *= 0.1;
              s.mch.yardslot10.goldore = Math.round(s.mch.yardslot10.goldore);
              s.mch.yardslot10.gold += s.mch.yardslot10.goldore;
            }
            text(' ');
          }
          text(' ');
          if (t.escaroll <= 1 && s.mch.yardslot10.other5 >= 5) {
            s.mch.yardslot10.other5 -= 1;
          }
          text(' ');
        }
        text('  ');
      }
      text('  ');
      if (s.mch.yardslot11.type === 16 && s.mch.yardslot11.setting1 === 0 && s.silfen5 === undefined) {
        text(' ');
        t.fyield = 11;
        text('  ');
        include('MineYield');
        text(' ');
        t.mainshow += t.minemain;
        text(' ');
        s.cashtot -= t.minemain;
        text(' ');
        t.drainshow += t.minemain;
        text(' ');
        if (t.chgard === true) {
          text('   ');
          if (s.mch.yardslot11.level2 >= 1) {
            text(' ');
            if (s.mch.yardslot11.ironoreav >= 1) {
              s.mch.yardslot11.iron += t.prod;
            }
            text(' ');
            if (s.mch.yardslot11.copperoreav >= 1) {
              s.mch.yardslot11.copper += t.prod;
            }
            text(' ');
          } else {
            text('  ');
            if (s.mch.yardslot11.ironoreav >= 1) {
              s.mch.yardslot11.ironore += t.prod2;
            }
            text(' ');
            if (s.mch.yardslot11.copperoreav >= 1) {
              s.mch.yardslot11.copperore += t.prod2;
            }
            text(' ');
          }
          text('  ');
          if (s.mch.yardslot11.ironoreav >= 1) {
            s.mch.yardslot11.ironoreav -= t.prod2;
          }
          text(' ');
          if (s.mch.yardslot11.copperoreav >= 1) {
            s.mch.yardslot11.copperoreav -= t.prod2;
          }
          text(' ');
          if (s.mch.yardslot11.ironoreav < 0) {
            s.mch.yardslot11.ironoreav = 0;
          }
          text(' ');
          if (s.mch.yardslot11.copperoreav < 0) {
            s.mch.yardslot11.copperoreav = 0;
          }
          text(' ');
          s.mch.yardslot11.emerald += t.emyield;
          text(' ');
          s.mch.yardslot11.diamond += t.diyield;
          text(' ');
          s.mch.yardslot11.embryl += t.embyield;
          text('  ');
          if (s.mch.yardslot11.level2 >= 1) {
            text(' ');
            if (s.mch.yardslot11.ironore >= 1) {
              s.mch.yardslot11.ironore *= 0.1;
              s.mch.yardslot11.ironore = Math.round(s.mch.yardslot11.ironore);
              s.mch.yardslot11.iron += s.mch.yardslot11.ironore;
            }
            text(' ');
            if (s.mch.yardslot11.copperore >= 1) {
              s.mch.yardslot11.copperore *= 0.1;
              s.mch.yardslot11.copperore = Math.round(s.mch.yardslot11.copperore);
              s.mch.yardslot11.copper += s.mch.yardslot11.copperore;
            }
            text(' ');
          }
          text(' ');
          if (t.escaroll <= 1 && s.mch.yardslot11.other5 >= 5) {
            s.mch.yardslot11.other5 -= 1;
          }
          text(' ');
        }
        text('  ');
      }
      text('  ');
    }
    text('  ');
    if (s.mch !== undefined) {
      text(' ');
      if (s.mch.yardslot20.type === 17 && s.mch.yardslot20.setting1 === 0) {
        text(' ');
        t.fyield = 20;
        text('  ');
        include('WoodYield');
        text(' ');
        t.mainshow += t.millmain;
        text(' ');
        s.cashtot -= t.millmain;
        text(' ');
        t.drainshow += t.millmain;
        text(' ');
        if (t.chgard === true) {
          text('   ');
          if (s.mch.yardslot20.level2 >= 1) {
            text(' ');
            if (s.mch.yardslot20.lumberav >= 1) {
              s.mch.yardslot20.gunpowder += t.prod;
            }
            text(' ');
          }
          text('  ');
          if (s.mch.yardslot20.lumberav >= 1) {
            s.mch.yardslot20.wood += t.prod2;
          }
          text('  ');
          if (s.mch.yardslot20.lumberav >= 1) {
            s.mch.yardslot20.lumberav -= t.prod3;
          }
          text(' ');
          if (s.mch.yardslot20.lumberav < 0) {
            s.mch.yardslot20.lumberav = 0;
          }
          text(' ');
          if (t.escaroll <= 1 && s.mch.yardslot20.other5 >= 5) {
            s.mch.yardslot20.other5 -= 1;
          }
          text(' ');
        }
        text('   ');
      } else if (s.mch.yardslot20.type === 17 && s.mch.yardslot20.setting1 === 1) {
        text(' ');
        t.fyield = 20;
        text('  ');
        include('WoodYield');
        text(' ');
        t.mainshow += t.millmain;
        text(' ');
        s.cashtot -= t.millmain;
        text(' ');
        t.drainshow += t.millmain;
        text(' ');
        if (t.chgard === true) {
          text('  ');
          if (s.mch.yardslot20.lumberav < 800000) {
            text(' ');
            s.mch.yardslot20.lumberav += t.woodrecover;
            text(' ');
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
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
      t.newsincome = 0;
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
      text(' ');
      t.newsincome = t.power;
      text(' ');
      t.newsincome *= 0.45;
      text(' ');
      if (s.faction.ikaanos.control >= 10 && s.faction.ikaanos.control <= 34) {
        t.newsincome *= 1.1;
      }
      text(' ');
      if (s.holidays >= 1) {
        t.newsincome *= 1.25;
      }
      text(' ');
      if (s.npc.av7.warfame >= 100) {
        t.newsincome *= 1.1;
      }
      text(' ');
      if (t.newsincome < 0) {
        t.newsincome = 0;
      }
      text(' ');
      t.newsincome = Math.round(t.newsincome);
      text(' ');
      s.cashtot += t.newsincome;
      text('  ');
    }
    text(' ');
  }
  text('  ');
  if (s.wives >= 1) {
    text(' ');
    if (s.mcrel.faith <= 1) {
      t.wife = 99;
    }
    text(' ');
    if (s.mcrel.faith === 2 || s.mcrel.faith === 3) {
      t.wife = 1;
    }
    text(' ');
    if (s.mcrel.faith === 4) {
      t.wife = 5;
    }
    text(' ');
    if (s.mcrel.faith === 5) {
      t.wife = 1;
    }
    text(' ');
    if (s.mcrel.faith === 6) {
      t.wife = 2;
    }
    text(' ');
    if (s.mcrel.faith === 8) {
      t.wife = 4;
    }
    text(' ');
    t.wife -= s.wives;
    text(' ');
    if (t.wife === -1) {
      s.credtot -= 100;
      t.wifepen = 100;
    }
    text(' ');
    if (t.wife === -2) {
      s.credtot -= 200;
      t.wifepen = 200;
    }
    text(' ');
    if (t.wife === -3) {
      s.credtot -= 300;
      t.wifepen = 300;
    }
    text(' ');
    if (t.wife === -4) {
      s.credtot -= 400;
      t.wifepen = 400;
    }
    text(' ');
    if (t.wife === -5) {
      s.credtot -= 500;
      t.wifepen = 500;
    }
    text(' ');
    if (t.wife === -6) {
      s.credtot -= 600;
      t.wifepen = 600;
    }
    text(' ');
    if (t.wife <= -7) {
      s.credtot -= 1000;
      t.wifepen = 1000;
    }
    text(' ');
  }
  text('  ');
  if (s.heraldskill >= 1) {
    text(' ');
    t.totp = s.heraldskill;
    text(' ');
    t.totp /= 4;
    text(' ');
    for (t.hch of values(s.npc)) {
      text(' ');
      if (t.hch.dayblock === 18 && t.hch.traitrel === 2 && t.hch.devotion >= 60) {
        t.totp *= 1.5;
      }
      text(' ');
    }
    text(' ');
    t.totp = Math.round(t.totp);
    text(' ');
    if (t.totp >= 0) {
      s.credtot += t.totp;
      t.heraldinf += t.totp;
    }
    text(' ');
  }
  text('  ');
  for (t.testnpc of values(s.npc)) {
    text(' ');
    if (t.testnpc.state >= 1) {
      text('  ');
      if (t.testnpc.discipline <= 19) {
        text(' ');
        if (t.testnpc.dayblock === 9 || t.testnpc.dayblock === 10) {
          text(' ');
          t.othernegshow -= 1;
          text(' ');
          s.credtot -= 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.testnpc.traitperf >= 90 && t.testnpc.maid === true) {
        text(' ');
        s.credtot += 2;
        text(' ');
        t.maidshow += 2;
        text(' ');
      }
      text('  ');
      if (t.testnpc.traitnobi >= 100) {
        text(' ');
        s.credtot += 50;
        text(' ');
        t.totinfl += 50;
        text(' ');
      }
      text(' ');
      if (t.testnpc.traitnobi === 50) {
        text(' ');
        s.credtot += 5;
        text(' ');
        t.totinfl += 5;
        text(' ');
      }
      text(' ');
      if (t.testnpc.traitstate >= 50) {
        text(' ');
        s.credtot += 5;
        text(' ');
        t.totinfl += 5;
        text(' ');
      }
      text('  ');
      if (
        t.testnpc.traitwork >= 90 &&
        t.testnpc.dayblock !== 5 &&
        t.testnpc.masterlove >= 30 &&
        (t.testnpc.dayblock === 1 ||
          t.testnpc.dayblock === 2 ||
          t.testnpc.dayblock === 3 ||
          t.testnpc.dayblock === 4 ||
          t.testnpc.dayblock === 9 ||
          t.testnpc.dayblock === 30)
      ) {
        text(' ');
        s.credtot += 2;
        text(' ');
        t.laborinfshow += 2;
        text(' ');
      }
      text(' ');
      if (t.testnpc.title === 1 && t.testnpc.traitwork >= 75) {
        s.credtot += 4;
        t.maidshow += 4;
      }
      text('  ');
      if (t.testnpc.girlid === 11) {
        text(' ');
        t.ariainf += 2;
        s.credtot += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.cre === 6) {
    text(' ');
    t.crimeinfshow -= 2;
    text(' ');
    s.credtot -= 2;
    text(' ');
  }
  text('  ');
  if (s.chdo >= 3) {
    text(' ');
    t.houseshow += 15;
    text(' ');
    s.credtot += 15;
    text(' ');
  }
  text('  ');
  if (s.headchef >= 1) {
    text(' ');
    t.flair = 0;
    text(' ');
    t.npceat = 1;
    text(' ');
    t.maidz = 0;
    text(' ');
    for (t.npceats of values(s.npc)) {
      text(' ');
      if (t.npceats.foods >= 2 && t.npceats.bondage <= 0 && t.npceats.state === 1) {
        text(' ');
        t.npceat += 1;
        text(' ');
      }
      text(' ');
      if (t.npceats.bondage <= 0 && t.npceats.maid === true && t.npceats.state === 1) {
        text(' ');
        t.maidz += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.headchef >= 50) {
      t.flair += 1;
    }
    text(' ');
    if (s.headchef >= 75) {
      t.flair += 1;
    }
    text(' ');
    if (s.headchef >= 110) {
      t.flair += 2;
    }
    text(' ');
    if (s.pantryskill >= 60) {
      t.flair += 1;
    }
    text(' ');
    if (s.pantryskill >= 90) {
      t.flair += 1;
    }
    text(' ');
    if (s.pantryskill >= 120) {
      t.flair += 1;
    }
    text(' ');
    if (s.lux === 0 && t.flair >= 1) {
      t.flair -= 1;
    }
    text(' ');
    if (s.lux === 1) {
    }
    text(' ');
    if (s.lux === 2) {
      t.flair += 1;
    }
    text(' ');
    if (s.lux === 3) {
      t.flair += 2;
    }
    text(' ');
    t.maidch = t.maidz;
    text(' ');
    t.maidch *= 10;
    text(' ');
    t.maidch -= t.npceat;
    text(' ');
    if (t.maidch < 0) {
      t.flair -= 1;
    }
    text(' ');
    if (t.maidch >= 1 && s.lux >= 2) {
      t.flair += t.npceat;
    }
    text(' ');
    if (t.maidch >= 1 && s.lux >= 3) {
      t.flair += t.npceat;
    }
    text(' ');
    s.credtot += t.flair;
    text(' ');
    t.laborinfshow += t.flair;
    text('  ');
  }
  text('  ');
  if (s.faction !== undefined) {
    text(' ');
    if (s.faction.ikaanos.prosp <= 4) {
      text(' ');
      if (s.credtot >= 1) {
        text(' ');
        s.credtot += s.credtot;
        text(' ');
        t.prospinf = s.credtot;
        text(' ');
        t.prospinf /= 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.faction.ikaanos.prosp >= 5 && s.faction.ikaanos.prosp <= 14) {
      text(' ');
      if (s.credtot >= 1) {
        text(' ');
        t.tempcred = s.credtot;
        text(' ');
        t.tempcred *= 0.25;
        text(' ');
        t.tempcred = Math.round(t.tempcred);
        text(' ');
        s.credtot += t.tempcred;
        text(' ');
        t.prospinf = t.tempcred;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.faction.ikaanos.prosp >= 90 && s.credtot >= 2) {
      text(' ');
      t.prospinf = s.credtot;
      text(' ');
      s.credtot /= 2;
      text(' ');
      t.prospinf /= 2;
      text(' ');
      s.credtot = Math.round(s.credtot);
      text(' ');
    }
    text(' ');
    t.prospinf = Math.round(t.prospinf);
    text(' ');
  }
  text('  ');
  if (s.faction !== undefined) {
    text(' ');
    if (s.faction.ikaanos.lib >= 75) {
      text(' ');
      t.slaverypen = t.slavery;
      text(' ');
      if (t.slavery >= 1 && s.faction.ikaanos.lib <= 89) {
        text(' ');
        t.crimeinfshow += t.slaverypen;
        text(' ');
        s.credtot -= t.slaverypen;
        text(' ');
      }
      text(' ');
      if (t.slavery >= 1 && s.faction.ikaanos.lib >= 90) {
        text(' ');
        t.slaverypen *= 10;
        text(' ');
        t.crimeinfshow += t.slaverypen;
        text(' ');
        t.wa = t.crimeinfshow;
        text(' ');
        s.credtot -= t.slaverypen;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mch !== undefined && t.activeblock !== true) {
    text(' ');
    t.ecoshow = true;
    text(' ');
    include('SweatYield');
    text(' ');
    include('StableEf');
    text(' ');
    if (s.mch.yardslot5.type === 11) {
      text(' ');
      s.credtot += 5;
      text(' ');
      t.houseshow += 5;
      text(' ');
    }
    text(' ');
  }
  t.admineff = 0;
  if (t.busshow >= 10) {
    text(' ');
    t.admineff = t.busshow;
    text(' ');
  }
  if (s.masteradmin < 10 && s.accountskill === undefined) {
    text(' ');
    t.admineff *= 0.1;
    text(' ');
    t.admineff = Math.round(t.admineff);
    text(' ');
    t.busshow -= t.admineff;
    text(' ');
    s.cashtot -= t.admineff;
    text(' ');
    t.badadmin = true;
    text(' ');
  }
  if (s.masteradmin >= 50 && s.masteradmin <= 79) {
    text(' ');
    t.admineff *= 0.03;
    text(' ');
    t.admineff = Math.round(t.admineff);
    text(' ');
    t.busshow += t.admineff;
    text(' ');
    s.cashtot += t.admineff;
    text(' ');
    t.goodadmin = true;
    text(' ');
  }
  if (s.masteradmin >= 80) {
    text(' ');
    t.admineff *= 0.05;
    text(' ');
    t.admineff = Math.round(t.admineff);
    text(' ');
    t.busshow += t.admineff;
    text(' ');
    s.cashtot += t.admineff;
    text(' ');
    t.goodadmin = true;
    text(' ');
  }
  t.mcadmin = t.admineff;
  t.busshow = Math.round(t.busshow);
  if (s.faction !== undefined) {
    text(' ');
    if (s.faction.ikaanos.standing >= 5) {
      s.palcredtot += s.faction.ikaanos.standing;
      t.republicpal += s.faction.ikaanos.standing;
    }
    text(' ');
  }
  if (s.quest_aria >= 25 && s.quest_aria <= 98) {
    s.palcredtot += 50;
    t.questpal += 50;
  }
  if (s.quest_aria >= 99) {
    s.palcredtot += 5;
    t.questpal += 5;
  }
  if (s.credit >= 100000) {
    s.palcredtot += 1;
    t.infpal += 1;
  }
  if (s.credit >= 500000) {
    s.palcredtot += 1;
    t.infpal += 1;
  }
  if (s.credit >= 1000000) {
    s.palcredtot += 1;
    t.infpal += 1;
  }
  if (s.credit >= 10000000) {
    s.palcredtot += 3;
    t.infpal += 3;
  }
  if (s.mcpower >= 500) {
    s.palcredtot += s.mcpower * 0.005;
    t.powerpal += s.mcpower * 0.005;
  }
  s.palcredtot = Math.round(s.palcredtot);
  t.powerpal = Math.round(t.powerpal);
  if (s.courtlevel === 2) {
    text(' ');
    s.credtot += 10;
    text(' ');
    t.titleinfshow += 10;
    text(' ');
    s.palcredtot += 2;
    text(' ');
    t.marpal += 2;
    text(' ');
  }
  if (s.courtlevel === 3) {
    text(' ');
    s.credtot += 20;
    text(' ');
    t.titleinfshow += 20;
    text(' ');
    s.palcredtot += 5;
    text(' ');
    t.marpal += 5;
    text(' ');
  }
  if (s.courtlevel === 4) {
    text(' ');
    s.credtot += 50;
    text(' ');
    t.titleinfshow += 50;
    text(' ');
    s.palcredtot += 10;
    text(' ');
    t.marpal += 10;
    text(' ');
  }
  if (s.courtlevel === 5) {
    text(' ');
    s.credtot += 250;
    text(' ');
    t.titleinfshow += 250;
    text(' ');
    s.palcredtot += 30;
    text(' ');
    t.marpal += 30;
    text(' ');
  }
  if (s.quest_smr >= 63 && s.hawaii !== 3) {
    text(' ');
    s.credtot += 200;
    text(' ');
    t.titleinfshow += 200;
    text(' ');
    s.palcredtot += 30;
    text(' ');
    t.marpal += 30;
    text(' ');
  }
  if (s.mctraitrepublic === 1) {
    text(' ');
    s.credtot += 100;
    text(' ');
    t.titleinfshow += 100;
    text(' ');
    s.palcredtot += 5;
    text(' ');
    t.marpal += 5;
    text(' ');
  }
  if (s.mctraitrepublic === 2) {
    text(' ');
    s.credtot += 50;
    text(' ');
    t.titleinfshow += 50;
    text(' ');
    s.palcredtot += 3;
    text(' ');
    t.marpal += 3;
    text(' ');
  }
  if (s.osbal !== undefined) {
    text(' ');
    s.cashtot += s.osbal;
    text(' ');
    if (s.osbal < 0) {
      t.drainshow += s.osbal;
    }
    text(' ');
    if (s.osinf >= -10000) {
      text(' ');
      s.credtot += s.osinf;
      text(' ');
    }
    text(' ');
    t.pettyshow = s.osbal;
    text(' ');
    if (s.osinf !== undefined) {
      text(' ');
      t.offinf += s.osinf;
      text(' ');
    }
    text(' ');
  }
  if (s.mch !== undefined) {
    text(' ');
    if (s.mch.yardslot1.type === 1) {
      s.cashtot += 2;
      t.pettyshow += 2;
    }
    text(' ');
  }
  t.totin = 0;
  t.totin += t.laborshow;
  t.totin += t.acashow;
  if (t.totsweat >= 1) {
    t.totin += t.totsweat;
  }
  t.totin += t.busshow;
  t.totin += t.newsincome;
  t.totin += t.otherincshow;
  t.totin += t.whoreshow;
  if (t.pettyshow >= 1) {
    t.totin += t.pettyshow;
  }
  if (s.nicnews >= -100) {
    t.totin += s.nicnews;
  }
  if (s.winvest >= -100) {
    t.totin += s.winvest;
  }
  t.totin = Math.round(t.totin);
  t.menva4 = s.credtot;
}
