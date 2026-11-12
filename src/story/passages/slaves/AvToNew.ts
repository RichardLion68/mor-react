// Migrated from Twine passage "AvToNew" (tags: nobr).
import { html, random, s, t, text } from '../../api';

export const meta = { name: 'AvToNew', tags: ['nobr'] };

export default function p_AvToNew() {
  if (s.state === 0) {
    html(' <strong>ENGINE EXECUTED:</strong> AvToNew.<br>');
  }
  t.npc.last = s.last;
  t.npc.girlid = s.girlid;
  t.npc.girlname = s.girlname;
  t.npc.girlnames = s.girlnames;
  t.npc.daysa = s.daysa;
  if (s.sex === undefined) {
    text(' ');
    t.npc.sex = 0;
    text(' ');
  } else {
    text(' ');
    t.npc.sex = s.sex;
    text(' ');
  }
  if (t.npc.girlid <= 299) {
    text(' ');
    t.npc.sex = 0;
    text(' ');
  } else {
    text(' ');
    t.npc.sex = 1;
    text(' ');
  }
  if (t.npc.status === undefined) {
    text(' ');
    t.npc.status = 2;
    text(' ');
  }
  if (s.girlid === 212 || s.girlid === 210) {
    text(' ');
    t.npc.status = 2;
    text(' ');
  }
  if (s.girlid === 2 || s.girlid === 9) {
    text(' ');
    t.npc.status = 1;
    text(' ');
  }
  if (t.npc.combatid === undefined && s.girlid >= 1) {
    text(' ');
    t.npc.combatid = 50;
    text(' ');
  }
  t.npc.ostatus = t.npc.status;
  t.npc.reserved1 = 0;
  t.npc.reserved2 = 0;
  t.npc.reserved3 = 0;
  t.npc.reserved4 = 0;
  t.npc.reserved5 = 10;
  t.npc.busy = 0;
  t.npc.agedays = s.agedays;
  t.npc.willpower = s.willpower;
  t.npc.toughness = s.traittough;
  t.npc.kind = s.kind;
  t.npc.discipline = s.discipline;
  t.npc.int = s.av_int;
  t.npc.dex = s.av_dex;
  t.npc.aca = s.av_aca;
  t.npc.tech = s.av_tech;
  t.npc.med = s.av_med;
  t.npc.salary = 0;
  t.npc.mother = s.mother;
  if (s.admin === undefined) {
    text(' ');
    t.npc.admin = 0;
    text(' ');
  } else {
    text(' ');
    t.npc.admin = s.admin;
    text(' ');
  }
  t.npc.melee = s.av_melee;
  t.npc.ranged = s.av_ranged;
  t.npc.domestic = s.av_domestic;
  t.npc.dancing = s.av_dancing;
  t.npc.per = s.av_per;
  t.npc.acro = s.av_acro;
  t.npc.garden = s.av_garden;
  t.npc.survival = s.av_survival;
  t.npc.lube = s.lube;
  t.npc.domass = s.domass;
  t.npc.cloth = s.cloth;
  t.npc.toughness = s.traittough;
  if (s.traittough <= 24) {
    t.npc.toughness = 25;
  }
  t.npc.happiness = s.happiness;
  t.npc.str = s.av_str;
  t.npc.maxstamina = s.maxstamina;
  t.npc.tempstamina = s.tempstamina;
  t.npc.health = s.health;
  t.npc.beauty = s.beauty;
  t.npc.charisma = s.charisma;
  t.npc.masterlove = s.masterlove;
  t.npc.likesadist = s.likesadist;
  t.npc.likepussy = s.likepussy;
  t.npc.likeoral = s.likeoral;
  t.npc.likeanal = s.likeanal;
  t.npc.dayblock = s.dayblock;
  t.npc.activityblock = s.activityblock;
  t.npc.bondage = s.bondage;
  t.npc.body = s.body;
  t.npc.age = s.age;
  t.npc.aw = s.aw;
  t.npc.ah = s.ah;
  t.npc.analxp = s.analxp;
  t.npc.pussyxp = s.pussyxp;
  t.npc.oralxp = s.oralxp;
  t.npc.kissingxp = s.kissingxp;
  t.npc.title = s.title;
  t.npc.hunger = s.hunger;
  t.npc.stress = 2;
  t.npc.devotion = random(1, 70);
  t.npc.analwear = s.analwear;
  t.npc.pussywear = s.pussywear;
  t.npc.oralwear = s.oralwear;
  t.npc.nipplewear = s.nipplewear;
  t.npc.pain = s.pain;
  t.npc.respect = s.respect;
  t.npc.nipir = s.nipir;
  t.npc.bellpir = s.bellpir;
  t.npc.clitpir = s.clitpir;
  t.npc.collared = s.collared;
  t.npc.sleep = s.sleep;
  t.npc.nchains = 0;
  t.npc.whipmarks = s.whipmarks;
  t.npc.spankmarks = s.spankmarks;
  t.npc.lesbian = 0;
  t.npc.analvirgin = s.analvirgin;
  t.npc.virgin = s.virgin;
  t.npc.semenswallowed = s.semenswallowed;
  t.npc.give = 0;
  t.npc.okanswer = false;
  t.npc.hopesanswer = false;
  t.npc.talkchores = false;
  t.npc.talksex = false;
  t.npc.compliment = 0;
  t.npc.encour = false;
  if (t.npc.pregnant === undefined) {
    text(' ');
    t.npc.pregnant = 0;
    text(' ');
  }
  t.npc.fertility = 50;
  if (s.girlid === 1) {
    t.npc.fertility = 70;
  }
  if (s.girlid === 6) {
    t.npc.fertility = 60;
  }
  if (s.girlid === 11) {
    t.npc.fertility = 70;
  }
  if (s.age <= 21) {
    t.npc.fertility += 10;
  }
  if (s.age >= 35) {
    t.npc.fertility -= 10;
  }
  if (s.age >= 45) {
    t.npc.fertility -= 30;
  }
  if (t.npc.fertility <= 0) {
    t.npc.fertility = 0;
  }
  t.npc.seload = 0;
  t.npc.program = s.program;
  t.npc.teacher = s.teacher;
  t.testingadd = s.girlname;
  t.npc.callname = s.callname;
  t.npc.shave = s.shave;
  t.npc.morningblow = s.morningblow;
  t.npc.sleep = s.sleep;
  t.npc.foods = s.foods;
  t.npc.focus = s.focus;
  t.npc.arousal = s.arousal;
  t.npc.afraid = s.afraid;
  t.npc.scarefactor = s.scarefactor;
  t.npc.armorwear = s.av_armorwear;
  t.npc.weapon = s.av_weapon;
  t.npc.meleeweapon = s.av_meleeweapon;
  t.npc.wear = s.av_wear;
  t.npc.defcount = s.defcount;
  t.npc.maid = s.maid;
  t.npc.nightblock = s.nightblock;
  t.npc.dayblock = s.dayblock;
  t.npc.activityblock = s.activityblock;
  t.npc.stable = s.stable;
  t.npc.ownhorse = s.ownhorse;
  t.npc.prostloc = s.prostloc;
  t.npc.prostscore = s.prostscore;
  t.npc.prostdays = s.prostdays;
  if (t.cccp !== true) {
    text(' ');
    if (t.patching !== true) {
      text(' ');
      t.npc.back = s.back[0];
      text(' ');
      t.npc.back1 = s.back[1];
      text(' ');
      t.npc.back2 = s.back[2];
      text(' ');
      t.npc.back3 = s.back[3];
      text(' ');
      t.npc.back4 = s.back[4];
      text(' ');
      t.npc.back5 = s.back[5];
      text(' ');
      t.npc.back6 = s.back[6];
      text(' ');
    } else {
      text(' ');
      if (s.back !== undefined) {
        text(' ');
        t.npc.back = s.back[0];
        text(' ');
        t.npc.back1 = s.back[1];
        text(' ');
        t.npc.back2 = s.back[2];
        text(' ');
        t.npc.back3 = s.back[3];
        text(' ');
        t.npc.back4 = s.back[4];
        text(' ');
        t.npc.back5 = s.back[5];
        text(' ');
        t.npc.back6 = s.back[6];
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  t.npc.tied = false;
  t.npc.gagged = false;
  t.npc.ballgag = false;
  t.npc.oralgag = false;
  t.npc.analhook = false;
  t.npc.bonded = false;
  t.npc.clamped = false;
  t.npc.nipplerounds = 0;
  t.npc.tempsadist = false;
  t.npc.per1 = s.per1;
  t.npc.per2 = s.per2;
  t.npc.traitnymfo = s.traitnymfo;
  t.npc.traitdaddy = s.traitdaddy;
  t.npc.traitoralfix = s.traitoralfix;
  t.npc.traitvanilla = s.traitvanilla;
  t.npc.traitshame = s.traitshame;
  t.npc.traitsub = s.traitsub;
  t.npc.traitsize = s.traitsize;
  t.npc.traitperv = s.traitperv;
  t.npc.traitrel = s.traitrel;
  t.npc.traitfrigid = s.traitfrigid;
  t.npc.traitpure = s.traitpure;
  t.npc.traitdelicate = s.traitdelicate;
  t.npc.traitadvoc = s.traitadvoc;
  t.npc.traitbrawler = s.traitbrawler;
  t.npc.traitdom = s.traitdom;
  t.npc.traitextro = s.traitextro;
  t.npc.traitfem = s.traitfem;
  t.npc.traitperf = s.traitperf;
  t.npc.traitjaded = s.traitjaded;
  t.npc.traitnerd = s.traitnerd;
  t.npc.traitaggro = s.traitaggro;
  t.npc.traitmat = s.traitmat;
  t.npc.traitstarlet = s.traitstarlet;
  t.npc.traitsweet = s.traitsweet;
  t.npc.traittech = s.traittech;
  t.npc.traitwarrior = s.traitwarrior;
  t.npc.traitwild = s.traitwild;
  t.npc.traitwork = s.traitwork;
  if (s.traitatt >= 90) {
    t.npc.traitatt = s.traitatt;
  }
  if (s.state === 0) {
    text(' ');
    s.testernpc = t.npc;
    text(' ');
  }
}
