// Migrated from Twine passage "SellSystem".
import { html, s, t, text } from '../../api';

export const meta = { name: 'SellSystem', tags: [] };

export default function p_SellSystem() {
  text(' ');
  t.sell = 2;
  text(' ');
  if (s.state === 0) {
    html(' <strong>ENGINE EXECUTED:</strong> SellSystem.<br>');
  }
  text('  ');
  if (t.aubidding === true) {
    text(' ');
    t.sex = s.asex;
    text(' ');
    t.age = s.aage;
    text(' ');
    t.body = s.ran_body;
    text(' ');
    t.traitaddict = s.ran_traitaddict;
    text(' ');
    t.willpower = s.ran_willpower + 30;
    text(' ');
    t.likesadist = s.ran_likesadist + 5;
    text(' ');
    t.str = s.ran_str + 20;
    text(' ');
    t.int = s.ran_int + 25;
    text(' ');
    t.maxstamina = s.ran_maxstamina + 30;
    text(' ');
    t.dex = s.ran_dex + 20;
    text(' ');
    t.beauty = s.ran_beauty + 35;
    text(' ');
    t.charisma = s.ran_charisma + 35;
    text(' ');
    t.kissingxp = s.ran_kissingxp;
    text(' ');
    t.pussyxp = s.ran_pussyxp;
    text(' ');
    t.analxp = s.ran_analxp;
    text(' ');
    t.oralxp = s.ran_oralxp;
    text(' ');
    t.lesbian = s.ran_lesbian;
    text(' ');
    t.prest = s.ran_prest;
    text(' ');
    t.warfame = s.ran_warfame;
    text(' ');
    t.kind = s.ran_kind + 25;
    text(' ');
    t.admin = s.ran_admin + 7;
    text(' ');
    t.lesbian = s.ran_lesbian;
    text(' ');
    t.domestic = s.ran_domestic + 5;
    text(' ');
    t.acro = s.ran_acro + 10;
    text(' ');
    t.dancing = s.ran_dancing + 11;
    text(' ');
    t.per = s.ran_per + 5;
    text(' ');
    t.aca = s.ran_aca + 10;
    text(' ');
    t.tech = s.ran_tech + 10;
    text(' ');
    t.med = s.ran_med + 5;
    text(' ');
    t.garden = s.ran_garden + 5;
    text(' ');
    t.singing = s.ran_singing;
    text(' ');
    t.taint = s.ran_taint;
    text(' ');
    t.traitnobi = s.ran_traitnobi;
    text(' ');
    t.traitsub = s.ran_traitsub;
    text(' ');
    t.traittech = s.ran_traittech;
    text(' ');
    t.traitartisan = s.ran_traitartisan;
    text(' ');
    t.traitextro = s.ran_traitextro;
    text(' ');
    t.traitfem = s.ran_traitfem;
    text(' ');
    t.traitwork = s.ran_traitwork;
    text(' ');
    if (s.ran_pussyxp <= 0) {
      text(' ');
      t.virgin = true;
      text(' ');
    }
    text(' ');
    if (s.ran_analxp <= 0) {
      text(' ');
      t.analvirgin = true;
      text(' ');
    }
    text(' ');
    t.himp = s.ran_himp;
    text(' ');
    t.healimp = s.ran_healimp;
    text(' ');
    t.headimp = s.ran_headimp;
    text(' ');
    t.seximp = s.ran_seximp;
    text(' ');
    t.legimp = s.ran_legimp;
    text(' ');
    t.armimp = s.ran_armimp;
    text(' ');
    t.eyeimp = s.ran_eyeimp;
    text('  ');
  } else {
    text(' ');
    t.sex = t.npc.sex;
    text(' ');
    t.daysa = t.npc.daysa;
    text(' ');
    t.girlid = t.npc.girlid;
    text(' ');
    t.willpower = t.npc.willpower;
    text(' ');
    t.girlname = t.npc.girlname;
    text(' ');
    t.status = t.npc.status;
    text(' ');
    t.toughness = t.npc.toughness;
    text(' ');
    t.kind = t.npc.kind;
    text(' ');
    t.discipline = t.npc.discipline;
    text(' ');
    t.av_int = t.npc.int;
    text(' ');
    t.av_dex = t.npc.dex;
    text(' ');
    t.dex = t.npc.dex;
    text(' ');
    t.str = t.npc.str;
    text(' ');
    t.aca = t.npc.aca;
    text(' ');
    t.tech = t.npc.tech;
    text(' ');
    t.med = t.npc.med;
    text(' ');
    t.melee = t.npc.melee;
    text(' ');
    t.ranged = t.npc.ranged;
    text(' ');
    t.domestic = t.npc.domestic;
    text(' ');
    t.dancing = t.npc.dancing;
    text(' ');
    if (t.npc.singing >= 1) {
      t.singing = t.npc.singing;
    }
    text(' ');
    t.per = t.npc.per;
    text(' ');
    t.acro = t.npc.acro;
    text(' ');
    t.garden = t.npc.garden;
    text(' ');
    t.survival = t.npc.survival;
    text(' ');
    t.cloth = t.npc.cloth;
    text(' ');
    t.hygiene = t.npc.hygiene;
    text(' ');
    t.happiness = t.npc.happiness;
    text(' ');
    t.maxstamina = t.npc.maxstamina;
    text(' ');
    t.tempstamina = t.npc.tempstamina;
    text(' ');
    t.health = t.npc.health;
    text(' ');
    t.beauty = t.npc.beauty;
    text(' ');
    t.charisma = t.npc.charisma;
    text(' ');
    t.likeoral = t.npc.likeoral;
    text(' ');
    t.likepussy = t.npc.likepussy;
    text(' ');
    t.likeanal = t.npc.likeanal;
    text(' ');
    if (t.npc.lesbian !== undefined) {
      t.lesbian = t.npc.lesbian;
    }
    text(' ');
    t.masterlove = t.npc.masterlove;
    text(' ');
    t.likesadist = t.npc.likesadist;
    text(' ');
    t.warfame = t.npc.warfame;
    text(' ');
    t.prest = t.npc.prest;
    text(' ');
    t.body = t.npc.body;
    text(' ');
    t.age = t.npc.age;
    text(' ');
    t.sex = t.npc.sex;
    text(' ');
    t.aw = t.npc.aw;
    text(' ');
    t.ah = t.npc.ah;
    text(' ');
    t.analxp = t.npc.analxp;
    text(' ');
    t.pussyxp = t.npc.pussyxp;
    text(' ');
    t.oralxp = t.npc.oralxp;
    text(' ');
    t.kissingxp = t.npc.kissingxp;
    text(' ');
    t.hunger = t.npc.hunger;
    text(' ');
    t.analwear = t.npc.analwear;
    text(' ');
    t.pussywear = t.npc.pussywear;
    text(' ');
    t.oralwear = t.npc.oralwear;
    text(' ');
    t.nipplewear = t.npc.nipplewear;
    text(' ');
    t.pain = t.npc.pain;
    text(' ');
    t.respect = t.npc.respect;
    text(' ');
    t.nipir = t.npc.nipir;
    text(' ');
    t.bellpir = t.npc.bellpir;
    text(' ');
    t.clitpir = t.npc.clitpir;
    text(' ');
    t.topir = t.npc.topir;
    text(' ');
    t.collared = t.npc.collared;
    text(' ');
    t.nchains = t.npc.nipchain;
    text(' ');
    t.lesbian = t.npc.lesbian;
    text(' ');
    t.whipmarks = t.npc.whipmarks;
    text(' ');
    t.spankmarks = t.npc.spankmarks;
    text(' ');
    t.analvirgin = t.npc.analvirgin;
    text(' ');
    t.virgin = t.npc.virgin;
    text(' ');
    t.shave = t.npc.shave;
    text(' ');
    t.arousal = t.npc.arousal;
    text(' ');
    t.afraid = t.npc.afraid;
    text(' ');
    t.scarefactor = t.npc.scarefactor;
    text(' ');
    t.wear = t.npc.wear;
    text(' ');
    t.defcount = t.npc.defcount;
    text(' ');
    t.prostloc = t.npc.prostloc;
    text(' ');
    t.prostscore = t.npc.prostscore;
    text(' ');
    t.prostdays = t.npc.prostdays;
    text(' ');
    t.per1 = t.npc.per1;
    text(' ');
    t.per2 = t.npc.per2;
    text('  ');
    t.nightblock = t.npc.nightblock;
    text('  ');
    t.necklace = t.npc.necklace;
    text(' ');
    t.himp = t.npc.himp;
    text(' ');
    t.healimp = t.npc.healimp;
    text(' ');
    t.headimp = t.npc.headimp;
    text(' ');
    t.seximp = t.npc.seximp;
    text(' ');
    t.legimp = t.npc.legimp;
    text(' ');
    t.armimp = t.npc.armimp;
    text(' ');
    t.eyeimp = t.npc.eyeimp;
    text(' ');
    t.traitnymfo = t.npc.traitnymfo;
    text(' ');
    t.traitdaddy = t.npc.traitdaddy;
    text(' ');
    t.traitoralfix = t.npc.traitoralfix;
    text(' ');
    t.traitvanilla = t.npc.traitvanilla;
    text(' ');
    t.traitshame = t.npc.traitshame;
    text(' ');
    t.traitsub = t.npc.traitsub;
    text(' ');
    t.traitsize = t.npc.traitsize;
    text(' ');
    t.traitperv = t.npc.traitperv;
    text(' ');
    t.traitrel = t.npc.traitrel;
    text(' ');
    t.traitfrigid = t.npc.traitfrigid;
    text(' ');
    t.traitpure = t.npc.traitpure;
    text(' ');
    t.traitdelicate = t.npc.traitdelicate;
    text(' ');
    t.traitmind = t.npc.traitmind;
    text(' ');
    t.traitjag = t.npc.traitjag;
    text(' ');
    t.traitun = t.npc.traitun;
    text(' ');
    t.traitbrat = t.npc.traitbrat;
    text(' ');
    t.traitadvoc = t.npc.traitadvoc;
    text(' ');
    t.traitbrawler = t.npc.traitbrawler;
    text(' ');
    t.traitdom = t.npc.traitdom;
    text(' ');
    t.traitextro = t.npc.traitextro;
    text(' ');
    t.traitfem = t.npc.traitfem;
    text(' ');
    t.traitperf = t.npc.traitperf;
    text(' ');
    t.traitjaded = t.npc.traitjaded;
    text(' ');
    t.traitnerd = t.npc.traitnerd;
    text(' ');
    t.traitammo = t.npc.traitammo;
    text(' ');
    t.traitscav = t.npc.traitscav;
    text(' ');
    t.traitcrack = t.npc.traitcrack;
    text(' ');
    t.traitatt = t.npc.traitatt;
    text(' ');
    t.traitmental = t.npc.traitmental;
    text(' ');
    t.traitstealth = t.npc.traitstealth;
    text(' ');
    t.traitber = t.npc.traitber;
    text(' ');
    t.traitnobi = t.npc.traitnobi;
    text(' ');
    t.traitstate = t.npc.traitstate;
    text(' ');
    t.traitdead = t.npc.traitdead;
    text(' ');
    t.traitemo = t.npc.traitemo;
    text(' ');
    t.traitacti = t.npc.traitacti;
    text(' ');
    t.traitaggro = t.npc.traitaggro;
    text(' ');
    t.traitmat = t.npc.traitmat;
    text(' ');
    t.traitstarlet = t.npc.traitstarlet;
    text(' ');
    t.traitsweet = t.npc.traitsweet;
    text(' ');
    t.traittech = t.npc.traittech;
    text(' ');
    t.traittough = t.npc.traittough;
    text(' ');
    t.traitwarrior = t.npc.traitwarrior;
    text(' ');
    t.traitwild = t.npc.traitwild;
    text(' ');
    t.traitwork = t.npc.traitwork;
    text(' ');
    t.traitnobi = t.npc.traitnobi;
    text(' ');
    if (t.npc.traitaddict >= 1) {
      t.traitaddict = t.npc.traitaddict;
    }
    text(' ');
  }
  text(' ');
  t.money = 500;
  text(' ');
  if (t.willpower >= 40) {
    t.money -= 300;
  }
  text(' ');
  if (t.willpower >= 20 && t.willpower <= 29) {
    t.money += 100;
  }
  text(' ');
  if (t.willpower >= 10 && t.willpower <= 19) {
    t.money += 400;
  }
  text(' ');
  if (t.willpower >= 5 && t.willpower <= 9) {
    t.money += 1000;
  }
  text(' ');
  if (t.willpower >= 1 && t.willpower <= 4) {
    t.money += 1000;
  }
  text(' ');
  if (t.willpower <= 0) {
    t.money += 2500;
  }
  text(' ');
  if (t.willpower <= -3) {
    t.money += 800;
  }
  text('  ');
  if (s.wopos === 93) {
    text(' ');
    if (t.willpower <= -5) {
      t.money += 800;
    }
    text(' ');
    if (t.willpower <= -10) {
      t.money += 500;
    }
    text(' ');
    if (t.willpower <= -12) {
      t.money += 500;
    }
    text(' ');
    if (t.willpower <= -15) {
      t.money += 1500;
    }
    text(' ');
  }
  text(' ');
  if (s.wopos === 93) {
    text(' ');
    if (t.likesadist >= 80) {
      t.money += 500;
    }
    text(' ');
    if (t.kissingxp >= 30) {
      t.money += 50;
    }
    text(' ');
    if (t.kissingxp >= 50) {
      t.money += 100;
    }
    text(' ');
    if (t.kissingxp >= 80) {
      t.money += 300;
    }
    text(' ');
  }
  text(' ');
  t.testmoney1 = t.money;
  text('  ');
  if (t.sex === 0) {
    text(' ');
    if (t.likesadist >= 10) {
      t.money += 100;
    }
    text(' ');
    if (t.likesadist >= 20) {
      t.money += 300;
    }
    text(' ');
    if (t.likesadist >= 30) {
      t.money += 400;
    }
    text(' ');
    if (t.likesadist >= 40) {
      t.money += 1000;
    }
    text(' ');
    if (t.likesadist >= 50) {
      t.money += 1000;
    }
    text(' ');
    if (t.likesadist >= 60) {
      t.money += 2500;
    }
    text(' ');
    if (t.likesadist >= 70) {
      t.money += 2500;
    }
    text(' ');
    if (t.likesadist >= 80) {
      t.money += 2500;
    }
    text(' ');
    if (t.likesadist >= 100) {
      t.money += 2500;
    }
    text(' ');
    if (t.analxp >= 20) {
      t.money += 50;
    }
    text(' ');
    if (t.analxp >= 30) {
      t.money += 50;
    }
    text(' ');
    if (t.analxp >= 50) {
      t.money += 200;
    }
    text(' ');
    if (t.analxp >= 80 && t.prostscore <= 39) {
      t.money += 300;
    }
    text(' ');
    if (t.oralxp >= 20) {
      t.money += 50;
    }
    text(' ');
    if (t.oralxp >= 30) {
      t.money += 250;
    }
    text(' ');
    if (t.oralxp >= 50) {
      t.money += 400;
    }
    text(' ');
    if (t.oralxp >= 80 && t.prostscore <= 49) {
      t.money += 1200;
    }
    text(' ');
    if (t.oralxp >= 100 && t.prostscore <= 49) {
      t.money += 2500;
    }
    text(' ');
    if (t.pussyxp >= 20) {
      t.money += 50;
    }
    text(' ');
    if (t.pussyxp >= 30) {
      t.money += 150;
    }
    text(' ');
    if (t.pussyxp >= 50) {
      t.money += 300;
    }
    text(' ');
    if (t.pussyxp >= 80 && t.prostscore <= 39) {
      t.money += 800;
    }
    text(' ');
    if (t.pussyxp >= 100 && t.prostscore <= 39) {
      t.money += 2500;
    }
    text('  ');
    if (s.faction.ikaanos.corruption >= 60) {
      text('  ');
      if (t.lesbian >= 10 && t.lesbian <= 24) {
        text(' ');
        t.money += 1200;
        text(' ');
      }
      text(' ');
      if (t.lesbian >= 25 && t.lesbian <= 74) {
        text(' ');
        t.money += 2800;
        text(' ');
      }
      text('  ');
      if (t.likesadist >= 50) {
        t.money += 1000;
      }
      text(' ');
      if (t.likesadist >= 60) {
        t.money += 1500;
      }
      text(' ');
      if (t.likesadist >= 70) {
        t.money += 1500;
      }
      text(' ');
      if (t.likesadist >= 80) {
        t.money += 1500;
      }
      text(' ');
      if (t.likesadist >= 100) {
        t.money += 1500;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.dex >= 50) {
    t.money += 500;
  }
  text(' ');
  if (t.dex >= 60) {
    t.money += 500;
  }
  text(' ');
  if (t.dex >= 80) {
    t.money += 1000;
  }
  text(' ');
  if (t.dex >= 100) {
    t.money += 1200;
  }
  text(' ');
  if (t.dex >= 120) {
    t.money += 1500;
  }
  text(' ');
  if (t.str >= 40) {
    t.money += 200;
  }
  text(' ');
  if (t.str >= 60 && t.sex === 1) {
    t.money += 600;
  }
  text(' ');
  if (t.str >= 80 && t.sex === 1) {
    t.money += 800;
  }
  text(' ');
  if (t.str >= 100 && t.sex === 1) {
    t.money += 1000;
  }
  text(' ');
  if (s.wopos === 63) {
    text(' ');
    if (t.str >= 40) {
      t.money += 200;
    }
    text(' ');
    if (t.str >= 50) {
      t.money += 200;
    }
    text(' ');
    if (t.str >= 60) {
      t.money += 400;
    }
    text(' ');
  }
  text(' ');
  t.testmoney2 = t.money;
  text('  ');
  if (t.sex === 1) {
    text(' ');
    if (t.str >= 60) {
      t.money += 200;
    }
    text(' ');
    if (t.str >= 80) {
      t.money += 1000;
    }
    text(' ');
    if (t.str >= 120) {
      t.money += 4000;
    }
    text(' ');
    if (t.warfame >= 100) {
      t.money += 2000;
    }
    text(' ');
    if (t.body >= 7) {
      t.money += 800;
    }
    text(' ');
    if (t.ranged >= 80 || t.npc.melee >= 80) {
      text(' ');
      if (t.willpower <= 20) {
        t.money += 2000;
      }
      text(' ');
      if (t.body >= 8) {
        t.money += 2000;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.body === 1) {
    t.money += 1000;
  }
  text(' ');
  if (t.body === 2) {
    t.money += 100;
  }
  text(' ');
  if (t.age >= 30 && s.wopos === 93) {
    t.money -= 1000;
  }
  text(' ');
  if (t.age <= 18) {
    t.money += 1500;
  }
  text(' ');
  if (t.age <= 19) {
    t.money += 1200;
  }
  text(' ');
  if (t.age <= 20) {
    t.money += 500;
  }
  text(' ');
  if (t.age <= 21) {
    t.money += 300;
  }
  text(' ');
  if (t.age >= 22) {
    t.money -= 100;
  }
  text(' ');
  if (t.age >= 23) {
    t.money -= 100;
  }
  text(' ');
  if (t.age >= 24) {
    t.money -= 100;
  }
  text(' ');
  if (t.age >= 25) {
    t.money -= 100;
  }
  text(' ');
  if (t.age >= 26) {
    t.money -= 100;
  }
  text(' ');
  if (t.age >= 27) {
    t.money -= 100;
  }
  text(' ');
  if (t.age >= 28) {
    t.money -= 200;
  }
  text(' ');
  if (t.age >= 29) {
    t.money -= 200;
  }
  text(' ');
  if (t.age >= 30) {
    t.money -= 400;
  }
  text(' ');
  if (t.age >= 32) {
    t.money -= 500;
  }
  text(' ');
  if (t.age >= 34) {
    t.money -= 400;
  }
  text(' ');
  if (t.age >= 36) {
    t.money -= 400;
  }
  text('     ');
  if (t.age >= 40) {
    t.money -= 1000;
  }
  text(' ');
  if (t.age >= 44) {
    t.money -= 1500;
  }
  text('   ');
  if (t.age >= 48) {
    t.money -= 2000;
  }
  text(' ');
  if (t.domestic >= 30) {
    t.money += 200;
  }
  text(' ');
  if (t.domestic >= 50) {
    t.money += 200;
  }
  text(' ');
  if (t.domestic >= 70 && s.wopos === 63) {
    t.money += 500;
  }
  text(' ');
  if (t.domestic >= 80) {
    t.money += 1000;
  }
  text(' ');
  if (t.domestic >= 100) {
    t.money += 1200;
  }
  text(' ');
  if (t.dancing >= 30) {
    t.money += 200;
  }
  text(' ');
  if (t.dancing >= 50) {
    t.money += 400;
  }
  text(' ');
  if (t.dancing >= 70) {
    t.money += 500;
  }
  text(' ');
  if (t.dancing >= 80) {
    t.money += 800;
  }
  text(' ');
  if (t.dancing >= 100) {
    t.money += 1500;
  }
  text(' ');
  if (t.dancing >= 120) {
    t.money += 2500;
  }
  text(' ');
  if (t.per >= 25) {
    text(' ');
    t.money += t.per * 50;
    text(' ');
  }
  text(' ');
  if (t.acro >= 30) {
    t.money += 200;
  }
  text(' ');
  if (t.acro >= 50) {
    t.money += 400;
  }
  text(' ');
  if (t.acro >= 70 && s.wopos === 63) {
    t.money += 500;
  }
  text(' ');
  if (t.acro >= 80) {
    t.money += 800;
  }
  text(' ');
  if (t.acro >= 100) {
    t.money += 1500;
  }
  text(' ');
  if (t.acro >= 120) {
    t.money += 2500;
  }
  text(' ');
  if (t.singing >= 30) {
    t.money += 800;
  }
  text(' ');
  if (t.singing >= 60) {
    t.money += 1000;
  }
  text(' ');
  if (t.singing >= 80) {
    t.money += 1500;
  }
  text(' ');
  if (t.singing >= 100) {
    t.money += 2000;
  }
  text(' ');
  if (t.singing >= 120) {
    t.money += 3000;
  }
  text(' ');
  t.testmoney3 = t.money;
  text(' ');
  if (t.aca >= 40) {
    t.money += 200;
  }
  text(' ');
  if (t.tech >= 40) {
    t.money += 200;
  }
  text(' ');
  if (t.garden >= 40) {
    t.money += 500;
  }
  text(' ');
  if (t.med >= 25) {
    t.money += 600;
  }
  text(' ');
  if (t.aca >= 60) {
    t.money += 600;
  }
  text(' ');
  if (t.tech >= 60) {
    t.money += 600;
  }
  text(' ');
  if (t.med >= 40) {
    t.money += 700;
  }
  text(' ');
  if (t.aca >= 80) {
    t.money += 600;
  }
  text(' ');
  if (t.tech >= 80) {
    t.money += 600;
  }
  text(' ');
  if (t.med >= 60) {
    t.money += 800;
  }
  text(' ');
  if (s.wopos === 93) {
    text(' ');
    if (t.aca >= 90) {
      t.money += 800;
    }
    text(' ');
    if (t.tech >= 90) {
      t.money += 800;
    }
    text(' ');
    if (t.med >= 90) {
      t.money += 1500;
    }
    text(' ');
  }
  text(' ');
  if (t.beauty <= 20 && s.wopos === 93) {
    t.money -= 300;
  }
  text(' ');
  if (t.beauty <= 29 && s.wopos === 93) {
    t.money -= 800;
  }
  text(' ');
  if (t.beauty >= 40) {
    t.money += 300;
  }
  text(' ');
  if (t.beauty >= 50) {
    t.money += 400;
  }
  text(' ');
  if (t.beauty >= 60) {
    t.money += 1800;
  }
  text(' ');
  if (t.beauty >= 70 && s.wopos === 93) {
    t.money += 2000;
  }
  text(' ');
  if (t.beauty >= 80) {
    t.money += 3000;
  }
  text(' ');
  if (t.beauty >= 85 && t.sex === 0) {
    t.money += 3000;
  }
  text(' ');
  if (t.beauty >= 90 && t.willpower <= 0 && t.age <= 18 && t.sex === 0) {
    t.money += 3000;
  }
  text(' ');
  if (t.beauty >= 100 && t.sex === 0) {
    t.money += 3000;
  }
  text(' ');
  if (t.beauty >= 120 && t.sex === 0) {
    t.money += 6000;
  }
  text(' ');
  if (t.int >= 50) {
    t.money += 500;
  }
  text(' ');
  if (t.int >= 60) {
    t.money += 500;
  }
  text(' ');
  if (t.int >= 80) {
    t.money += 1500;
  }
  text(' ');
  if (t.int >= 100 && s.wopos === 93) {
    t.money += 1000;
  }
  text(' ');
  if (t.int >= 120) {
    t.money += 2500;
  }
  text(' ');
  if (t.charisma >= 40) {
    t.money += 200;
  }
  text(' ');
  if (t.charisma >= 50) {
    t.money += 200;
  }
  text(' ');
  if (t.charisma >= 60 && s.wopos === 93) {
    t.money += 1200;
  }
  text(' ');
  if (t.charisma >= 80) {
    t.money += 2000;
  }
  text(' ');
  if (t.charisma >= 100) {
    t.money += 2000;
  }
  text(' ');
  if (t.charisma >= 120 && t.sex === 0) {
    t.money += 2000;
  }
  text(' ');
  if (t.kind >= 40) {
    t.money += 100;
  }
  text('  ');
  if (t.kind >= 60) {
    t.money += 300;
  }
  text('  ');
  if (t.masterlove >= 40) {
    t.money += 200;
  }
  text(' ');
  if (t.discipline >= 40) {
    t.money += 1000;
  }
  text(' ');
  if (t.discipline >= 60) {
    t.money += 1000;
  }
  text(' ');
  if (t.discipline >= 80) {
    t.money += 1000;
  }
  text(' ');
  if (t.discipline >= 100) {
    t.money += 1000;
  }
  text(' ');
  if (t.discipline >= 120) {
    t.money += 2000;
  }
  text(' ');
  if (s.wopos === 93) {
    text(' ');
    if (t.beauty <= 10) {
      t.money -= 400;
    }
    text(' ');
    if (t.beauty <= 20) {
      t.money -= 200;
    }
    text(' ');
    if (t.charisma <= 10) {
      t.money -= 300;
    }
    text(' ');
    if (t.charisma <= 20) {
      t.money -= 100;
    }
    text(' ');
  }
  text(' ');
  t.testmoney4 = t.money;
  text(' ');
  if (t.int <= 29 && s.wopos === 93) {
    t.money -= 400;
  }
  text(' ');
  if (t.likesadist <= 3 && s.wopos === 93) {
    t.money -= 200;
  }
  text(' ');
  if (t.nipir >= 1) {
    t.money += 100;
  }
  text(' ');
  if (t.clitpir >= 1) {
    t.money += 150;
  }
  text(' ');
  if (t.bellpir >= 1) {
    t.money += 100;
  }
  text(' ');
  if (t.topir >= 1) {
    t.money += 100;
  }
  text(' ');
  if (t.nipir >= 1 && s.wopos === 63) {
    t.money += 200;
  }
  text(' ');
  if (t.traitpure >= 70 && t.likesadist <= 5 && t.age <= 20 && t.willpower <= 20 && t.sex === 0) {
    t.money += 3000;
  }
  text(' ');
  if (t.virgin === true && t.sex === 0) {
    t.money += 3000;
  }
  text(' ');
  if (t.analvirgin === true && t.sex === 0) {
    t.money += 2500;
  }
  text(' ');
  if (t.virgin === true && t.likesadist <= 5 && t.age <= 20 && t.willpower <= 5 && t.sex === 0) {
    t.money += 5000;
  }
  text(' ');
  t.testmoney5 = t.money;
  text(' ');
  if (t.money >= 1000) {
    text(' ');
    if (t.scarefactor >= 2) {
      t.money -= 200;
    }
    text(' ');
    if (t.scarefactor >= 3) {
      t.money -= 200;
    }
    text(' ');
    if (t.masterlove <= 19) {
      t.money -= 200;
    }
    text(' ');
  }
  text(' ');
  if (t.money >= 3000) {
    text(' ');
    if (t.scarefactor >= 2) {
      t.money -= 200;
    }
    text(' ');
    if (t.scarefactor >= 3) {
      t.money -= 200;
    }
    text(' ');
    if (t.masterlove <= 19) {
      t.money -= 200;
    }
    text(' ');
  }
  text(' ');
  if (t.money >= 4000) {
    text(' ');
    if (t.scarefactor >= 2) {
      t.money -= 200;
    }
    text(' ');
    if (t.scarefactor >= 3) {
      t.money -= 100;
    }
    text(' ');
    if (t.masterlove <= 19) {
      t.money -= 100;
    }
    text(' ');
  }
  text('  ');
  if (t.traitwork >= 75) {
    text(' ');
    t.money += 1200;
    text(' ');
  }
  text('  ');
  if (t.traitperf >= 90) {
    text(' ');
    t.money += 1200;
    text(' ');
  }
  text('  ');
  if (t.traitmental >= 50) {
    text(' ');
    t.money -= 1500;
    text(' ');
  }
  text('  ');
  if (t.traitaddict >= 1 && t.traitaddict <= 55) {
    text(' ');
    t.money -= 700;
    text(' ');
  }
  text('  ');
  if (t.warfame >= 5) {
    t.money += 500;
  }
  text(' ');
  if (t.warfame >= 100) {
    t.money += 2000;
  }
  text(' ');
  if (t.warfame >= 250) {
    t.money += 2500;
  }
  text(' ');
  if (t.warfame >= 500) {
    t.money += 5000;
  }
  text(' ');
  if (t.warfame >= 1000) {
    t.money += 5000;
  }
  text('  ');
  if (t.prest >= 15) {
    t.money += 1000;
  }
  text(' ');
  if (t.prest >= 50) {
    t.money += 4000;
  }
  text(' ');
  if (t.prest >= 100) {
    t.money += 7000;
  }
  text(' ');
  if (t.prest >= 250) {
    t.money += 9000;
  }
  text(' ');
  if (t.prest >= 500) {
    t.money += 12000;
  }
  text(' ');
  if (t.prest >= 1000) {
    t.money += 15000;
  }
  text('  ');
  if (t.taint >= 15) {
    t.money -= 1000;
  }
  text(' ');
  if (t.taint >= 35) {
    t.money -= 1000;
  }
  text(' ');
  if (t.taint >= 75) {
    t.money -= 1000;
  }
  text('   ');
  if (t.headimp === 1) {
    t.money += 750000;
  }
  text('  ');
  if (t.legimp === 1) {
    t.money += 90000;
  }
  text('  ');
  if (t.legimp === 1) {
    if (t.sex === 1) {
      t.money += 85000;
    } else {
      t.money += 30000;
    }
  }
  text('  ');
  if (t.healimp >= 1) {
  }
  text(' ');
  t.testmoney6 = t.money;
  text(' ');
  if (s.wopos === 93) {
    text(' ');
    if (t.pussywear >= 50) {
      t.money -= 200;
    }
    text(' ');
    if (t.analwear >= 50) {
      t.money -= 200;
    }
    text(' ');
  }
  text(' ');
  if (t.pussywear >= 90 && t.money >= 1500) {
    t.money -= 200;
  }
  text(' ');
  if (t.analwear >= 90 && t.money >= 1500) {
    t.money -= 200;
  }
  text(' ');
  if (t.pussywear >= 60 && t.money >= 4500) {
    t.money -= 300;
  }
  text(' ');
  if (t.analwear >= 60 && t.money >= 4500) {
    t.money -= 300;
  }
  text(' ');
  if (t.oralwear >= 40) {
    t.money -= 600;
  }
  text(' ');
  if (t.oralwear >= 90 && t.money >= 2000) {
    t.money -= 600;
  }
  text(' ');
  if (t.oralwear >= 90 && t.money >= 4500) {
    t.money -= 600;
  }
  text(' ');
  if (t.nipplewear >= 40) {
    t.money -= 600;
  }
  text(' ');
  if (t.nipplewear >= 90 && t.money >= 3000) {
    t.money -= 600;
  }
  text(' ');
  if (t.traitfem >= 90) {
    t.money -= 800;
  }
  text('  ');
  if (s.faction.ikaanos.corruption >= 75) {
    text(' ');
    if (t.prostscore >= 20) {
      t.money += 500;
    }
    text(' ');
    if (t.prostscore >= 60) {
      t.money += 500;
    }
    text(' ');
    if (t.prostscore >= 90) {
      t.money += 1000;
    }
    text(' ');
    if (t.prostscore >= 120) {
      t.money += 1500;
    }
    text(' ');
    if (t.prostscore >= 500) {
      t.money += 1500;
    }
    text(' ');
    if (t.prostscore >= 750) {
      t.money += 1500;
    }
    text(' ');
    if (t.prostscore >= 1000) {
      t.money += 3500;
    }
    text(' ');
  }
  text(' ');
  t.testmoney7 = t.money;
  text('  ');
  if (t.aubidding !== true) {
    text(' ');
    t.creds = s.credit;
    text(' ');
    t.creds *= 0.015;
    text(' ');
    t.creds = Math.round(t.creds);
    text(' ');
    if (t.creds > 50000) {
      t.creds = 50000;
    }
    text(' ');
    if (t.npc.status === 9) {
      t.money += t.creds;
    }
    text(' ');
    if (t.npc.status === 10 && t.npc.marrieddays >= 30) {
      t.money += t.creds;
    }
    text(' ');
  }
  text('  ');
  if (t.traitnobi >= 50 && t.traitnobi <= 99) {
    text(' ');
    t.money *= 2;
    text(' ');
    if (t.virgin === true) {
      t.money *= 1.08;
    }
    text(' ');
    if (t.analvirgin === true) {
      t.money *= 1.05;
    }
    text(' ');
  }
  text(' ');
  t.testmoney7b = t.money;
  text('  ');
  if (t.traitnobi >= 100) {
    text(' ');
    t.money *= 3.5;
    text(' ');
    if (t.virgin === true) {
      t.money *= 1.12;
    }
    text(' ');
    if (t.analvirgin === true) {
      t.money *= 1.09;
    }
    text(' ');
  }
  text(' ');
  t.testmoney7c = t.money;
  text('  ');
  if (s.diff >= 3 && t.aubidding !== true) {
    text(' ');
    t.money *= 0.95;
    text(' ');
  }
  text('   ');
  if (t.necklace === 3) {
    text(' ');
    t.money += 200;
    text(' ');
  }
  text('  ');
  if (t.necklace === 4) {
    text(' ');
    t.money += 2000;
    text(' ');
  }
  text('  ');
  if (t.necklace === 5) {
    text(' ');
    t.money += 7000;
    text(' ');
  }
  text('  ');
  if (t.nightblock === 4) {
    text(' ');
    t.money += 30000;
    text(' ');
  }
  text('  ');
  if (t.wear === 'hakusan') {
    text(' ');
    t.money += s.faction.ikaanos.corruption * 25;
    text(' ');
  }
  text('  ');
  if (s.wopos === 93 || s.wopos === 63) {
    text(' ');
    if (t.aubidding === true) {
      text('  ');
      if (s.auxp >= 100) {
        t.money *= 0.95;
      }
      text(' ');
      if (s.auxp >= 500) {
        t.money *= 0.92;
      }
      text(' ');
      if (s.auxp >= 1000) {
        t.money *= 0.9;
      }
      text(' ');
      if (s.auxp >= 2500) {
        t.money *= 0.88;
      }
      text(' ');
      if (s.auxp >= 5000) {
        t.money *= 0.85;
      }
      text(' ');
    } else {
      text('  ');
      if (s.auxp >= 100) {
        t.money *= 1.05;
      }
      text(' ');
      if (s.auxp >= 500) {
        t.money *= 1.08;
      }
      text(' ');
      if (s.auxp >= 1000) {
        t.money *= 1.1;
      }
      text(' ');
      if (s.auxp >= 2500) {
        t.money *= 1.12;
      }
      text(' ');
      if (s.auxp >= 5000) {
        t.money *= 1.15;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.aubidding !== true) {
    text(' ');
    if (t.daysa <= 2) {
      t.money *= 0.25;
    }
    text(' ');
    if (t.daysa === 3) {
      t.money *= 0.4;
    }
    text(' ');
    if (t.daysa === 4) {
      t.money *= 0.6;
    }
    text(' ');
    if (t.daysa === 5) {
      t.money *= 0.75;
    }
    text(' ');
    if (t.daysa === 6) {
      t.money *= 0.8;
    }
    text(' ');
  }
  text('  ');
  if (t.sex === 1 && t.money >= 1000) {
    t.money *= 0.55;
  }
  text('  ');
  if (t.age <= 32 && t.sex === 0) {
    text(' ');
    t.money += 1500;
    text(' ');
  }
  text(' ');
  t.testmoney8 = t.money;
  text('  ');
  if (t.aubidding !== true) {
    text(' ');
    if (s.npc.av21.state >= 1) {
      text(' ');
      t.money += 50;
      text('  ');
      t.arm = t.money;
      text(' ');
      t.arm /= 10;
      text(' ');
      t.arm = Math.round(t.arm);
      text('  ');
      if (s.npc.av21.masterlove >= 60) {
        t.money += t.arm;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.faction.ikaanos.lib >= 5 && s.faction.ikaanos.lib <= 24) {
    t.money *= 0.9;
  }
  text(' ');
  if (s.faction.ikaanos.lib <= 4) {
    t.money *= 0.75;
  }
  text(' ');
  if (t.aubidding !== true) {
    text(' ');
    if (s.mctraitman >= 75) {
      t.money *= 1.15;
    }
    text(' ');
  }
  text('  ');
  if (s.satslaves <= 19) {
    t.money *= 1.2;
    text(' ');
  } else if (s.satslaves <= 34) {
    t.money *= 1.1;
    text(' ');
  } else if (s.satslaves <= 79) {
    text('  ');
  } else if (s.satslaves <= 119) {
    t.money *= 0.75;
    text(' ');
  } else {
    text('  ');
    t.money *= 0.5;
    text(' ');
  }
  text(' ');
  t.money = Math.round(t.money);
  text(' ');
  if (t.money <= 999) {
    t.money = 1000;
  }
  text(' ');
  t.money = Math.floor(t.money / 100) * 100;
  text(' ');
  t.testmoney9 = t.money;
}
