// Migrated from Twine passage "IniTop" (tags: nobr).
import { include, random, s, setup, t, text, values } from '../../api';

export const meta = { name: 'IniTop', tags: ['nobr'] };

export default function p_IniTop() {
  if (s.cprem !== undefined) {
    text(' ');
    s.c_npc = s.cprem;
    text(' ');
    s.activenpc = s.cprem2;
    text('  ');
    s.menva = true;
    text(' ');
    if (s.menus <= 0) {
      s.menus = 3;
    }
    text(' ');
    delete s.cprem;
    text(' ');
    delete s.cprem2;
    text(' ');
  }
  setup.raanaTitanSyncAvV1669();
  t.npc = s.npc[s.c_npc];
  if (
    t.npc !== undefined &&
    (t.npc.raanaFirstTitan === true || t.npc.raanaVeraKestrel === true) &&
    (t.npc.wear === 0 || t.npc.wear === undefined)
  ) {
    text(' ');
    t.npc.wear = 'casual';
    text(' ');
  }
  if (t.service === true) {
    text(' ');
    t.weare = true;
    text(' ');
    t.npc = s.npc[s.mbjgirl];
    text(' ');
  }
  if (t.npc.age <= 17) {
    text(' ');
    t.blocksex = true;
    text(' ');
    t.blss = true;
    text(' ');
    t.kidblock = true;
    text(' ');
  }
  if (t.npc.age <= 15) {
    text(' ');
    t.ischild = true;
    text(' ');
  }
  if (t.npc.mychild === true) {
    text(' ');
    t.blocksex2 = true;
    text(' ');
    t.mychild = true;
    text(' ');
    t.blss = true;
    text(' ');
  }
  if (t.npc.girlid === 11 && s.quest_aria >= 18 && s.quest_aria <= 98) {
    text(' ');
    t.ariablock = true;
    text(' ');
    t.chancellor = true;
    text(' ');
    if (t.npc.activityblock >= 1) {
      t.npc.activityblock = 0;
    }
    text(' ');
  }
  if (s.cens >= 1) {
    text(' ');
    t.blocksex = true;
    text(' ');
    t.blocksex2 = true;
    text(' ');
    t.blocksex3 = true;
    text(' ');
  }
  if (t.isinarena === true) {
    s.newimp = true;
  }
  if (s.checkingstats === true && s.nodel !== true && s.newimp !== true) {
    text(' ');
    include('EndExe');
    text(' ');
    t.checkstats = true;
    text(' ');
  }
  text(' ');
  t.last = t.npc.last;
  text(' ');
  t.daysa = t.npc.daysa;
  text(' ');
  t.girlid = t.npc.girlid;
  text(' ');
  t.actnpc = t.npc.actnpc;
  text(' ');
  t.agedays = t.npc.agedays;
  text(' ');
  t.willpower = t.npc.willpower;
  text(' ');
  t.girlname = t.npc.girlname;
  text(' ');
  t.girlnames = t.npc.girlnames;
  text(' ');
  t.status = t.npc.status;
  text(' ');
  t.daybef = t.npc.daybef;
  text(' ');
  if (t.npc.traitmind !== undefined) {
    text(' ');
    t.traitmind = t.npc.traitmind;
    text(' ');
  }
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
  t.av_aca = t.npc.aca;
  text(' ');
  t.av_tech = t.npc.tech;
  text(' ');
  t.av_med = t.npc.med;
  text(' ');
  t.av_melee = t.npc.melee;
  text(' ');
  t.av_ranged = t.npc.ranged;
  text(' ');
  t.av_domestic = t.npc.domestic;
  text(' ');
  t.av_dancing = t.npc.dancing;
  text(' ');
  t.av_per = t.npc.per;
  text(' ');
  t.av_acro = t.npc.acro;
  text(' ');
  t.av_garden = t.npc.garden;
  text(' ');
  t.av_survival = t.npc.survival;
  text(' ');
  t.lube = t.npc.lube;
  text(' ');
  t.domass = t.npc.domass;
  text(' ');
  t.av_cloth = t.npc.cloth;
  text(' ');
  t.av_traittough = t.npc.toughness;
  text(' ');
  t.hygiene = t.npc.hygiene;
  text(' ');
  t.build = t.npc.build;
  text(' ');
  t.humiliation = t.npc.humiliation;
  text(' ');
  t.prostring = t.npc.prostring;
  text(' ');
  t.happiness = t.npc.happiness;
  text(' ');
  t.av_str = t.npc.str;
  text(' ');
  t.maxstamina = t.npc.maxstamina;
  text(' ');
  t.tempstamina = t.npc.tempstamina;
  text(' ');
  t.health = t.npc.health;
  text(' ');
  t.health2 = t.npc.health;
  text(' ');
  t.beauty = t.npc.beauty;
  text(' ');
  t.charisma = t.npc.charisma;
  text(' ');
  t.avatarunc = t.npc.avatarunc;
  text(' ');
  t.avatarunc2 = t.npc.avatarunc;
  text(' ');
  t.likeoral = t.npc.likeoral;
  text(' ');
  t.likepussy = t.npc.likepussy;
  text(' ');
  t.likeanal = t.npc.likeanal;
  text(' ');
  t.reserved3 = t.npc.reserved3;
  text(' ');
  t.techie = t.npc.traittech;
  text(' ');
  t.masterlove = t.npc.masterlove;
  text(' ');
  t.likesadist = t.npc.likesadist;
  text(' ');
  t.dayblock = t.npc.dayblock;
  text(' ');
  t.activityblock = t.npc.activityblock;
  text(' ');
  t.bondage = t.npc.bondage;
  text(' ');
  t.allow = t.npc.allow;
  text(' ');
  t.giftsgiven = t.npc.giftsgiven;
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
  t.title = t.npc.title;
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
  t.collared = t.npc.collared;
  text(' ');
  t.sleep = t.npc.sleep;
  text(' ');
  t.nchains = t.npc.nipchain;
  text(' ');
  t.lickskill = t.npc.lesbian;
  text(' ');
  t.whipmarks = t.npc.whipmarks;
  text(' ');
  t.spankmarks = t.npc.spankmarks;
  text(' ');
  t.analvirgin = t.npc.analvirgin;
  text(' ');
  t.virgin = t.npc.virgin;
  text(' ');
  t.semenswallowed = t.npc.semenswallowed;
  text(' ');
  t.program = t.npc.program;
  text(' ');
  t.teacher = t.npc.teacher;
  text(' ');
  t.callname = t.npc.callname;
  text(' ');
  t.shave = t.npc.shave;
  text(' ');
  t.morningblow = t.npc.morningblow;
  text(' ');
  t.sleep = t.npc.sleep;
  text(' ');
  t.foods = t.npc.foods;
  text(' ');
  t.focus = t.npc.focus;
  text(' ');
  t.arousal = t.npc.arousal;
  text(' ');
  t.lube = t.npc.lube;
  text(' ');
  t.afraid = t.npc.afraid;
  text(' ');
  t.scarefactor = t.npc.scarefactor;
  text(' ');
  t.girldo = t.npc.girldo;
  text(' ');
  t.dinner = t.npc.dinner;
  text(' ');
  t.dinnertime = t.npc.dinnertime;
  text(' ');
  t.agedays = t.npc.agedays;
  text(' ');
  t.av_armorwear = t.npc.armorwear;
  text(' ');
  t.av_weapon = t.npc.weapon;
  text(' ');
  t.av_meleeweapon = t.npc.meleeweapon;
  text(' ');
  t.av_wear = t.npc.wear;
  text(' ');
  t.defcount = t.npc.defcount;
  text(' ');
  t.nightblock = t.npc.nightblock;
  text(' ');
  t.dayblock = t.npc.dayblock;
  text(' ');
  t.activityblock = t.npc.activityblock;
  text(' ');
  t.stable = t.npc.stable;
  text(' ');
  t.ownhorse = t.npc.ownhorse;
  text(' ');
  t.give = t.npc.give;
  text(' ');
  t.build = t.npc.build;
  text(' ');
  t.prostloc = t.npc.prostloc;
  text(' ');
  t.prostscore = t.npc.prostscore;
  text(' ');
  t.prostdays = t.npc.prostdays;
  text(' ');
  t.av_per1 = t.npc.per1;
  text(' ');
  t.av_per2 = t.npc.per2;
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
  t.traitsib = t.npc.traitsib;
  text(' ');
  s.last = t.npc.last;
  text(' ');
  s.daysa = t.npc.daysa;
  text(' ');
  s.girlid = t.npc.girlid;
  text(' ');
  s.agedays = t.npc.agedays;
  text(' ');
  s.willpower = t.npc.willpower;
  text(' ');
  s.girlname = t.npc.girlname;
  text(' ');
  s.girlnames = t.npc.girlnames;
  text(' ');
  s.hastasted = t.npc.hastasted;
  text(' ');
  s.kind = t.npc.kind;
  text(' ');
  s.discipline = t.npc.discipline;
  text(' ');
  s.av_int = t.npc.int;
  text(' ');
  s.av_dex = t.npc.dex;
  text(' ');
  s.av_aca = t.npc.aca;
  text(' ');
  s.av_tech = t.npc.tech;
  text(' ');
  s.av_med = t.npc.med;
  text(' ');
  s.av_melee = t.npc.melee;
  text(' ');
  s.av_ranged = t.npc.ranged;
  text(' ');
  s.av_domestic = t.npc.domestic;
  text(' ');
  s.av_dancing = t.npc.dancing;
  text(' ');
  s.av_per = t.npc.per;
  text(' ');
  s.av_acro = t.npc.acro;
  text(' ');
  s.av_garden = t.npc.garden;
  text(' ');
  s.av_survival = t.npc.survival;
  text(' ');
  s.lube = t.npc.lube;
  text(' ');
  s.domass = t.npc.domass;
  text(' ');
  s.av_cloth = t.npc.cloth;
  text(' ');
  s.av_traittough = t.npc.toughness;
  text(' ');
  s.justfight = t.npc.justfight;
  text(' ');
  s.happiness = t.npc.happiness;
  text(' ');
  s.av_str = t.npc.str;
  text(' ');
  s.maxstamina = t.npc.maxstamina;
  text(' ');
  s.tempstamina = t.npc.tempstamina;
  text(' ');
  s.health = t.npc.health;
  text(' ');
  s.beauty = t.npc.beauty;
  text(' ');
  s.charisma = t.npc.charisma;
  text(' ');
  s.spokensex = t.npc.spokensex;
  text(' ');
  s.improve = t.npc.improve;
  text(' ');
  s.humiliation = t.npc.humiliation;
  text(' ');
  s.agedays = t.npc.agedays;
  text(' ');
  s.wantgift = t.npc.wantgift;
  text(' ');
  s.nightblock = t.npc.nightblock;
  text(' ');
  s.dayblock = t.npc.dayblock;
  text(' ');
  s.activityblock = t.npc.activityblock;
  text(' ');
  s.stable = t.npc.stable;
  text(' ');
  s.ownhorse = t.npc.ownhorse;
  text(' ');
  s.masterlove = t.npc.masterlove;
  text(' ');
  s.likesadist = t.npc.likesadist;
  text(' ');
  s.likeoral = t.npc.likeoral;
  text(' ');
  s.likepussy = t.npc.likepussy;
  text(' ');
  s.likeanal = t.npc.likeanal;
  text(' ');
  s.refuseoral = t.npc.refuseoral;
  text(' ');
  s.dayblock = t.npc.dayblock;
  text(' ');
  s.activityblock = t.npc.activityblock;
  text(' ');
  s.bondage = t.npc.bondage;
  text(' ');
  s.dinner = t.npc.dinner;
  text(' ');
  s.hopessaidno = t.npc.hopessaidno;
  text(' ');
  s.body = t.npc.body;
  text(' ');
  s.age = t.npc.age;
  text(' ');
  s.aw = t.npc.aw;
  text(' ');
  s.ah = t.npc.ah;
  text(' ');
  s.analxp = t.npc.analxp;
  text(' ');
  s.pussyxp = t.npc.pussyxp;
  text(' ');
  s.oralxp = t.npc.oralxp;
  text(' ');
  s.kissingxp = t.npc.kissingxp;
  text(' ');
  s.title = t.npc.title;
  text(' ');
  s.girldo = t.npc.girldo;
  text(' ');
  s.dinnertime = t.npc.dinnertime;
  text(' ');
  s.arencour = t.npc.arencour;
  text(' ');
  s.analwear = t.npc.analwear;
  text(' ');
  s.pussywear = t.npc.pussywear;
  text(' ');
  s.oralwear = t.npc.oralwear;
  text(' ');
  s.nipplewear = t.npc.nipplewear;
  text(' ');
  s.pain = t.npc.pain;
  text(' ');
  s.respect = t.npc.respect;
  text(' ');
  s.nipir = t.npc.nipir;
  text(' ');
  s.bellpir = t.npc.bellpir;
  text(' ');
  s.clitpir = t.npc.clitpir;
  text(' ');
  s.collared = t.npc.collared;
  text(' ');
  s.sleep = t.npc.sleep;
  text(' ');
  s.nchains = t.npc.nipchain;
  text(' ');
  s.lesbian = t.npc.lesbian;
  text(' ');
  s.whipmarks = t.npc.whipmarks;
  text(' ');
  s.spankmarks = t.npc.spankmarks;
  text(' ');
  s.hunger = t.npc.hunger;
  text(' ');
  s.analvirgin = t.npc.analvirgin;
  text(' ');
  s.virgin = t.npc.virgin;
  text(' ');
  s.give = t.npc.give;
  text(' ');
  s.sandman = t.npc.sandman;
  text(' ');
  s.back = t.npc.back;
  text(' ');
  s.back1 = t.npc.back1;
  text(' ');
  s.back2 = t.npc.back2;
  text(' ');
  s.back3 = t.npc.back3;
  text(' ');
  s.back4 = t.npc.back4;
  text(' ');
  s.back5 = t.npc.back5;
  text(' ');
  s.back6 = t.npc.back6;
  text(' ');
  s.semenswallowed = t.npc.semenswallowed;
  text(' ');
  s.program = t.npc.program;
  text(' ');
  s.teacher = t.npc.teacher;
  text(' ');
  s.callname = t.npc.callname;
  text(' ');
  s.shave = t.npc.shave;
  text(' ');
  s.morningblow = t.npc.morningblow;
  text(' ');
  s.sleep = t.npc.sleep;
  text(' ');
  s.foods = t.npc.foods;
  text(' ');
  s.focus = t.npc.focus;
  text(' ');
  s.arousal = t.npc.arousal;
  text(' ');
  s.afraid = t.npc.afraid;
  text(' ');
  s.scarefactor = t.npc.scarefactor;
  text(' ');
  s.pregnant = t.npc.pregnant;
  text(' ');
  s.av_armorwear = t.npc.armorwear;
  text(' ');
  s.av_weapon = t.npc.weapon;
  text(' ');
  s.av_meleeweapon = t.npc.meleeweapon;
  text(' ');
  s.av_wear = t.npc.wear;
  text(' ');
  s.defcount = t.npc.defcount;
  text(' ');
  s.prostloc = t.npc.prostloc;
  text(' ');
  s.prostscore = t.npc.prostscore;
  text(' ');
  s.prostdays = t.npc.prostdays;
  text(' ');
  s.av_per1 = t.npc.per1;
  text(' ');
  s.av_per2 = t.npc.per2;
  text(' ');
  s.walk = t.npc.walk;
  text(' ');
  s.hygiene = t.npc.hygiene;
  text(' ');
  s.ballgag = t.npc.ballgag;
  text(' ');
  s.oralgag = t.npc.oralgag;
  text(' ');
  s.clamped = t.npc.clamped;
  text(' ');
  s.analhook = t.npc.analhook;
  text(' ');
  s.gagged = t.npc.gagged;
  text(' ');
  s.tied = t.npc.tied;
  text(' ');
  s.bonded = t.npc.bonded;
  text(' ');
  s.stargaze = t.npc.stargaze;
  text(' ');
  s.cancelmakeout = t.npc.cancelmakeout;
  text(' ');
  s.refusedvirgin = t.npc.refusedvirgin;
  text(' ');
  s.refusedanalvirgin = t.npc.refusedanalvirgin;
  text(' ');
  s.daysabond = t.npc.daysabond;
  text(' ');
  s.poutlearn = t.npc.poutlearn;
  text(' ');
  s.nopussyday = t.npc.nopussyday;
  text(' ');
  s.nooralday = t.npc.nooralday;
  text(' ');
  s.noanalday = t.npc.noanalday;
  text(' ');
  s.nipplerounds = t.npc.nipplerounds;
  text(' ');
  s.tempsadist = t.npc.tempsadist;
  text(' ');
  s.avatarunc = t.npc.avatarunc;
  text(' ');
  s.stress = t.npc.stress;
  text(' ');
  s.okanswer = t.npc.okanswer;
  text(' ');
  s.hopesanswer = t.npc.hopesanswer;
  text(' ');
  s.talkchores = t.npc.talkchores;
  text(' ');
  s.talksex = t.npc.talksex;
  text(' ');
  s.compliment = t.npc.compliment;
  text(' ');
  s.encour = t.npc.encour;
  text(' ');
  s.refuseclass = t.npc.refuseclass;
  text(' ');
  s.traitnymfo = t.npc.traitnymfo;
  text(' ');
  s.traitdaddy = t.npc.traitdaddy;
  text(' ');
  s.traitoralfix = t.npc.traitoralfix;
  text(' ');
  s.traitvanilla = t.npc.traitvanilla;
  text(' ');
  s.traitshame = t.npc.traitshame;
  text(' ');
  s.traitsub = t.npc.traitsub;
  text(' ');
  s.traitsize = t.npc.traitsize;
  text(' ');
  s.traitperv = t.npc.traitperv;
  text(' ');
  s.traitrel = t.npc.traitrel;
  text(' ');
  s.traitfrigid = t.npc.traitfrigid;
  text(' ');
  s.traitdelicate = t.npc.traitdelicate;
  text(' ');
  s.traitadvoc = t.npc.traitadvoc;
  text(' ');
  s.traitbrawler = t.npc.traitbrawler;
  text(' ');
  s.traitdom = t.npc.traitdom;
  text(' ');
  s.traitextro = t.npc.traitextro;
  text(' ');
  s.traitfem = t.npc.traitfem;
  text(' ');
  s.traitperf = t.npc.traitperf;
  text(' ');
  s.traitjaded = t.npc.traitjaded;
  text(' ');
  s.traitnerd = t.npc.traitnerd;
  text(' ');
  s.refuseshower = t.npc.refuseshower;
  text(' ');
  s.traitaggro = t.npc.traitaggro;
  text(' ');
  s.traitmat = t.npc.traitmat;
  text(' ');
  s.traitstarlet = t.npc.traitstarlet;
  text(' ');
  s.traitsweet = t.npc.traitsweet;
  text(' ');
  s.traittech = t.npc.traittech;
  text(' ');
  s.traittough = t.npc.traittough;
  text(' ');
  s.traitwarrior = t.npc.traitwarrior;
  text(' ');
  s.traitwild = t.npc.traitwild;
  text(' ');
  s.traitwork = t.npc.traitwork;
  text(' ');
  if (s.norevitalage === undefined) {
    text(' ');
    if (t.npc.realagedays >= 0) {
      text(' ');
      s.agedays = t.npc.realagedays;
      text(' ');
      t.agedays = t.npc.realagedays;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  s.checkingstats = true;
  text(' ');
  delete s.nodel;
  text(' ');
  delete s.newimp;
  text(' ');
  if (t.npc.mychild === true) {
    t.npc.away = true;
  }
  text(' ');
  t.status = t.npc.status;
  text(' ');
  if (t.npc.status <= 2) {
    text(' ');
    t.callyou = 'master';
    text(' ');
    t.callit = 'slave';
    text(' ');
    t.callthem = 'slaves';
    text(' ');
  }
  text(' ');
  if (t.npc.status === 3) {
    text(' ');
    t.callyou = 'master';
    text(' ');
    t.callit = 'servant';
    text(' ');
    t.callthem = 'servants';
    text(' ');
  }
  text(' ');
  if (t.npc.status >= 4 && t.npc.status <= 7) {
    text(' ');
    t.callyou = 'employer';
    text(' ');
    t.callit = 'mercenary';
    text(' ');
    t.callthem = 'mercenaries';
    text(' ');
    if (t.npc.traitiron >= 1 && t.npc.sex === 0) {
      text('  ');
      t.callyou = 'Commander';
      text(' ');
      t.callit = 'squire';
      text(' ');
      t.callthem = 'squires';
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.status === 9) {
    text(' ');
    t.callyou = 'father';
    text(' ');
    if (t.sex === 1) {
      t.callit = 'son';
    }
    text(' ');
    if (t.sex === 1) {
      t.callthem = 'sons';
    }
    text(' ');
    if (t.sex === 0) {
      t.callit = 'daughter';
    }
    text(' ');
    if (t.sex === 0) {
      t.callthem = 'daughters';
    }
    text(' ');
  }
  text(' ');
  if (t.npc.status === 10) {
    text(' ');
    t.callyou = 'husband';
    text(' ');
    if (t.sex === 1) {
      t.callit = 'partner';
    }
    text(' ');
    if (t.sex === 1) {
      t.callthem = 'partners';
    }
    text(' ');
    if (t.sex === 0) {
      t.callit = 'wife';
    }
    text(' ');
    if (t.sex === 0) {
      t.callthem = 'wives';
    }
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 11 && t.npc.traitsmr >= 1) {
    text(' ');
    t.smraria = true;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 49) {
    text(' ');
    t.prostblock = true;
    text(' ');
    t.machine = true;
    text(' ');
  }
  text('  ');
  if (t.npc.sex === 0) {
    text(' ');
    if (t.npc.orgtoday === undefined) {
      t.npc.orgtoday = 0;
    }
    text(' ');
    if (t.npc.orgtot === undefined) {
      t.npc.orgtot = 0;
    }
    text(' ');
    if (t.npc.whipmarkstot === undefined) {
      t.npc.whipmarkstot = 0;
    }
    text(' ');
  }
  text('  ');
  if (
    s.cock >= 3 &&
    s.girlid !== 16 &&
    ((s.pussynow === true && t.npc.pussyxp <= 39) || (s.analnow === true && t.npc.analxp <= 49))
  ) {
    text('     ');
    t.fearcock = true;
    text('     ');
    if (t.npc.girlid === 1 || t.npc.girlid === 6 || t.npc.girlid === 56) {
      text('         ');
      t.fearcockimg = true;
      text('     ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.elstimmed >= 1 && (s.checkelstimmed === true || t.npc.bondage <= 0)) {
    text(' ');
    t.npc.elstimmed = 0;
    text(' ');
    delete s.checkelstimmed;
    text(' ');
  }
  text('  ');
  if (t.npc.traitrela >= 1) {
    text(' ');
    for (t.relc of values(s.npc)) {
      text(' ');
      if (t.relc.girlid !== t.npc.girlid && t.relc.traitrela === t.npc.girlid) {
        text(' ');
        t.relaname = t.relc.girlname;
        text(' ');
        if (t.npc.traitrela2 <= 0 && t.npc.sex === 0) {
          text(' ');
          t.npc.traitrela = 0;
          text(' ');
          t.relc.traitrela = 0;
          text(' ');
          t.relc.traitrela2 = 0;
          text(' ');
          t.relc.masterlove -= 60;
          text(' ');
          t.relc.happiness = 10;
          text(' ');
          t.relc.scarefactor += 20;
          text('  ');
          if (t.relc.girlid === 23) {
            t.relc.traitdead = 100;
            t.relc.masterlove = -20;
            t.relc.traitloyal = 0;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.traitrela2 <= 0 && t.npc.sex === 0 && t.npc.traitrela >= 1) {
      text(' ');
      t.npc.traitrela = 0;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.hatemod === true) {
    text(' ');
    if (t.npc.hate === undefined) {
      t.npc.hate = 0;
    }
    text(' ');
  }
  text('  ');
  if (s.hatemod !== true && t.npc.hate >= 1) {
    t.npc.hate = 0;
  }
  text('  ');
  if (t.npc.traitaddict === 66 && t.npc.traitaddictstr >= 1) {
    text(' ');
    t.cumaddict = true;
    text(' ');
  }
  text('  ');
  if (t.npc.occult === undefined) {
    text(' ');
    t.npc.occult = 0;
    text(' ');
    if (t.npc.girlid === 45) {
      t.npc.occult = 22;
    }
    text('  ');
    if (t.npc.girlid === 23 || t.npc.girlid === 25) {
      t.npc.occult = 6;
    }
    text('  ');
    if (t.npc.girlid === 27) {
      t.npc.occult = 4;
    }
    text('  ');
    if (t.npc.girlid === 29) {
      t.npc.occult = 5;
    }
    text('  ');
    if (t.npc.girlid === 215) {
      t.npc.occult = 25;
    }
    text('  ');
  }
  text('  ');
  if (t.npc.sex === 0 && t.npc.traitanal === undefined) {
    text(' ');
    t.npc.traitanal = 0;
    text(' ');
  }
  text('  ');
  if (t.npc.singing === undefined) {
    text(' ');
    t.npc.singing = random(1, 12);
    text(' ');
    if (t.npc.girlid === 1) {
      t.npc.singing = 18;
    }
    text(' ');
    if (t.npc.girlid === 4) {
      t.npc.singing = 25;
    }
    text(' ');
    if (t.npc.girlid === 6) {
      t.npc.singing = 30;
    }
    text(' ');
    if (t.npc.girlid === 8) {
      t.npc.singing = 90;
      t.npc.traitgstar = 100;
    }
    text(' ');
    if (t.npc.girlid === 12) {
      t.npc.singing = 35;
    }
    text(' ');
    if (t.npc.girlid === 15) {
      t.npc.singing = 20;
    }
    text(' ');
    if (t.npc.girlid === 17) {
      t.npc.singing = 19;
    }
    text(' ');
    if (t.npc.girlid === 21) {
      t.npc.singing = 35;
    }
    text(' ');
    if (t.npc.girlid === 28) {
      t.npc.singing = 25;
    }
    text(' ');
    if (t.npc.girlid === 30) {
      t.npc.singing = 2;
    }
    text(' ');
    if (t.npc.girlid === 32) {
      t.npc.singing = 25;
    }
    text(' ');
    if (t.npc.girlid === 34) {
      t.npc.singing = 45;
    }
    text(' ');
    if (t.npc.girlid === 35) {
      t.npc.singing = 45;
    }
    text(' ');
    if (t.npc.girlid === 41) {
      t.npc.singing = 40;
    }
    text(' ');
    if (t.npc.girlid === 48) {
      t.npc.singing = 38;
    }
    text(' ');
    if (t.npc.girlid === 51) {
      t.npc.singing = 34;
    }
    text(' ');
    if (t.npc.girlid === 53) {
      t.npc.singing = 45;
    }
    text(' ');
    if (t.npc.girlid === 54) {
      t.npc.singing = 28;
    }
    text(' ');
    if (t.npc.girlid === 55) {
      t.npc.singing = 22;
    }
    text(' ');
    if (t.npc.girlid === 56) {
      t.npc.singing = 30;
    }
    text(' ');
    if (t.npc.girlid === 209) {
      t.npc.singing = 45;
    }
    text(' ');
    if (t.npc.girlid === 210) {
      t.npc.singing = 35;
    }
    text(' ');
    if (t.npc.girlid === 218) {
      t.npc.singing = 25;
    }
    text(' ');
  }
  text('  ');
  if (
    t.npc.busy !== 5 &&
    t.npc.busy !== 55 &&
    t.npc.busy !== 56 &&
    t.npc.dayblock !== 25 &&
    t.npc.dayblock !== 26 &&
    t.npc.dayblock !== 409 &&
    t.npc.dayblock !== 410 &&
    t.npc.dayblock !== 411 &&
    t.npc.dayblock !== 412
  ) {
    text('  ');
    s.checknpcbusy = t.npc;
    text(' ');
    include('GenBusy');
    text('  ');
    if (s.wopos !== 1 && s.dayblock === 999) {
      t.nosleep = true;
    }
    text('   ');
  }
  text(' ');
  if (t.npc.dayblock === 25 && t.service !== true) {
    t.arenainter = true;
    t.npc.busy = 1;
    s.managearslave = true;
    s.action4 = true;
    s.arenaplace = 1;
    s.fucking = true;
  }
  text(' ');
  if (t.npc.dayblock === 26 && t.service !== true) {
    t.npc.busy = 1;
  }
  text(' ');
  if (t.npc.dayblock >= 409 && t.npc.dayblock <= 412 && t.service !== true) {
    text(' ');
    t.npc.busy = 1;
    text(' ');
  }
  text(' ');
  s.dayblock = t.npc.dayblock;
  text(' ');
  s.busy = t.npc.busy;
  text('   ');
  if (t.npc.girlid === 16 || t.npc.girlid === 17) {
    text(' ');
    if (t.npc.traitbrat === undefined) {
      t.npc.traitbrat = 100;
    }
    text(' ');
  }
  text(' ');
  if (t.npc.girlid === 202 && (t.npc.girlname === 'TALIKA' || t.npc.girlname === 'Talika')) {
    text(' ');
    t.npc.girlname = 'Talika';
    text(' ');
    t.npc.girlnames = "Talika's";
    text(' ');
    t.testtal = true;
    text(' ');
  }
  text(' ');
  include('AllCh');
  text(' ');
  if (t.npc.traitrela >= 1 && t.npc.traitrela2 === undefined) {
    t.npc.traitrela2 = 100;
  }
  text(' ');
  if (t.npc.girlname === 'Aisha' && t.npc.mother !== 'Amani') {
    t.npc.mother = 'Amani';
  }
  text(' ');
  if (t.npc.improve === undefined) {
    t.npc.improve = false;
  }
  text(' ');
  if (t.npc.girlid === 27) {
    t.npc.armorwear = 'wega';
  }
  text(' ');
  if (t.npc.virgin === undefined) {
    t.npc.virgin = false;
  }
  text('  ');
  if (t.npc.usecrawl === undefined) {
    text(' ');
    if (s.fcallowedmod === true) {
      text(' ');
      t.npc.usecrawl = 1;
      text(' ');
    } else {
      text(' ');
      t.npc.usecrawl = 0;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.enslave === undefined) {
    t.npc.enslave = false;
  }
  text(' ');
  if (t.npc.battles === undefined) {
    text(' ');
    t.npc.battles = 0;
    text(' ');
  }
  text(' ');
  if (t.npc.age >= 18 && t.npc.sex === 0) {
    t.npc.away = false;
  }
  text(' ');
  if (t.npc.status === 9) {
    t.npc.away = true;
  }
  text(' ');
  if (t.npc.age <= 17) {
    t.npc.away = true;
  }
  text(' ');
  if (t.npc.ostatus === undefined) {
    t.npc.ostatus = t.npc.status;
  }
  text(' ');
  if (t.npc.arencour === undefined) {
    t.npc.arencour = false;
  }
  text(' ');
  if (t.npc.spokensex === undefined) {
    t.npc.spokensex = 0;
  }
  text(' ');
  if (t.npc.taint === undefined) {
    t.npc.taint = 0;
  }
  text('  ');
  if (t.npc.hopessaidno === undefined) {
    t.npc.hopessaidno = -1;
  }
  text(' ');
  if (t.npc.traitpure === undefined) {
    t.npc.traitpure = 40;
  }
  text(' ');
  if (t.npc.traitmind === undefined) {
    t.npc.traitmind = 50;
  }
  text(' ');
  if (t.npc.refuseshower === undefined) {
    t.npc.refuseshower = false;
  }
  text(' ');
  if (t.npc.cancelmakeout === undefined) {
    t.npc.cancelmakeout = false;
  }
  text(' ');
  if (t.npc.prostring === undefined) {
    t.npc.prostring = 0;
  }
  text(' ');
  if (t.npc.refuseclass === undefined) {
    t.npc.refuseclass = false;
  }
  text(' ');
  if (t.npc.prisdays === undefined) {
    t.npc.prisdays = 0;
  }
  text(' ');
  if (t.npc.poutlearn === undefined) {
    t.npc.poutlearn = 0;
  }
  text(' ');
  if (t.npc.didring === undefined) {
    t.npc.didring = 0;
  }
  text(' ');
  if (t.npc.giftsgiven === undefined) {
    t.npc.giftsgiven = 0;
  }
  text(' ');
  if (t.npc.daysabond === undefined) {
    t.npc.daysabond = 0;
  }
  text(' ');
  if (t.npc.nopussyday === undefined) {
    t.npc.nopussyday = false;
  }
  text(' ');
  if (t.npc.nooralday === undefined) {
    t.npc.nooralday = false;
  }
  text(' ');
  if (t.npc.noanalday === undefined) {
    t.npc.noanalday = false;
  }
  text(' ');
  if (t.npc.justfight === undefined) {
    t.npc.justfight = 99;
  }
  text(' ');
  if (t.npc.likepussy === undefined) {
    t.npc.likepussy = 40;
  }
  text(' ');
  if (t.npc.likeoral === undefined) {
    t.npc.likeoral = 40;
  }
  text(' ');
  if (t.npc.likeanal === undefined) {
    t.npc.likeanal = 40;
  }
  text(' ');
  if (t.npc.topir === undefined) {
    t.npc.topir = 0;
  }
  text(' ');
  if (t.npc.prest === undefined) {
    t.npc.prest = 0;
  }
  text(' ');
  if (t.npc.improve === undefined) {
    t.npc.improve = true;
  }
  text(' ');
  if (t.npc.refuseoral === undefined) {
    t.npc.refuseoral = false;
  }
  text(' ');
  if (t.npc.refusedanalvirgin === undefined) {
    t.npc.refusedanalvirgin = false;
  }
  text(' ');
  if (t.npc.refusedvirgin === undefined) {
    t.npc.refusedvirgin = false;
  }
  text(' ');
  if (t.npc.wantgift === undefined) {
    t.npc.wantgift = 0;
  }
  text(' ');
  if (t.npc.age >= 15 && t.npc.sex === 1 && t.npc.body <= 5) {
    t.npc.body = 6;
  }
  text(' ');
  if (t.npc.girlid === 208 && t.npc.traitnobi !== 50) {
    t.npc.traitnobi = 50;
  }
  text('  ');
  if (t.npc.girlid === 210 && t.npc.girlname === 'Rosita') {
    t.npc.orgbody = 4;
  }
  text(' ');
  if (t.npc.girlid === 1 && t.npc.traitsib !== 100) {
    t.npc.traitsib = 100;
  }
  text(' ');
  if (t.npc.girlid === 19 && t.npc.traitsib !== 100) {
    t.npc.traitsib = 100;
  }
  text(' ');
  if (t.npc.girlid === 18 && t.npc.traitsib !== 100) {
    t.npc.traitsib = 100;
  }
  text('  ');
  if (t.npc.traitun === undefined) {
    text(' ');
    t.npc.traitun = 50;
    text(' ');
    if (t.npc.willpower >= 60) {
      text(' ');
      if (t.npc.girlid === 11 || t.npc.girlid === 39) {
        t.npc.traitun = 100;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.quest_space >= 7) {
    text(' ');
    if (t.npc.girlid === 25 || t.npc.girlid === 46) {
      text(' ');
      t.npc.masterlove = 130;
      text(' ');
      t.npc.traitloyal = 100;
      text(' ');
    }
    text(' ');
  }
  text('    ');
  if (s.quest_cat >= 15 && s.quest_cat <= 18 && s.girlid === 13) {
    s.busy = 56;
    t.catbusy = true;
  }
  text('  ');
  t.bres = t.npc.age;
  text(' ');
  t.bres *= 2;
  text(' ');
  t.bres *= 0.1;
  text(' ');
  t.bres = Math.round(t.bres);
  text(' ');
  if (t.npc.body <= 1) {
    t.bres -= 1;
  }
  text(' ');
  if (t.npc.body >= 3) {
    t.bres += 1;
  }
  text(' ');
  if (t.npc.body >= 4) {
    t.bres += 1;
  }
  text(' ');
  if (t.npc.traitstealth === undefined) {
    text(' ');
    t.npc.traitstealth = 0;
    text(' ');
  }
  text('   ');
  if (t.npc.girlid <= 299) {
    text(' ');
    t.npc.sex = 0;
    text(' ');
  } else {
    text(' ');
    t.npc.sex = 1;
    text(' ');
  }
  text(' ');
  if (t.npc.girlid >= 23 && t.npc.girlid <= 27) {
    t.npc.sex = 1;
  }
  text(' ');
  if (
    t.npc.girlid === 19 ||
    t.npc.girlid === 21 ||
    t.npc.girlid === 29 ||
    t.npc.girlid === 30 ||
    t.npc.girlid === 31 ||
    t.npc.girlid === 33 ||
    t.npc.girlid === 34 ||
    t.npc.girlid === 37 ||
    t.npc.girlid === 38 ||
    t.npc.girlid === 46 ||
    t.npc.girlid === 48 ||
    t.npc.girlid === 49 ||
    t.npc.girlid === 53
  ) {
    t.npc.sex = 1;
  }
  text(' ');
  if (t.npc.girlid === 34) {
    t.npc.body = 7;
  }
  text(' ');
  if (t.npc.girlid === 18 || t.npc.girlid === 19) {
    t.npc.mother = 'Huskah';
  }
  text('  ');
  if (t.npc.girlid === 11) {
    t.npc.ostatus = 5;
  }
  text(' ');
  if (s.girlid === 36 || s.girlid === 37) {
    t.npc.mychild = true;
  }
  text('  ');
  if (
    t.npc.traitsu === undefined &&
    (t.npc.girlid === 6 || t.npc.girlid === 8 || t.npc.girlid === 9 || t.npc.girlid === 28)
  ) {
    text(' ');
    t.npc.traitsu = 100;
    text(' ');
  }
  text(' ');
  if (t.npc.traitsu === undefined) {
    t.npc.traitsu = 50;
  }
  text('  ');
  if (t.npc.happiness > 100) {
    t.npc.happiness = 100;
    s.happiness = 100;
  }
  text(' ');
  if (t.npc.defcount > 50) {
    t.npc.defcount = 50;
    s.defcount = 50;
  }
  text(' ');
  if (t.npc.likepussy > 130) {
    t.npc.likepussy = 130;
    s.likepussy = 130;
  }
  text(' ');
  if (t.npc.likeoral > 130) {
    t.npc.likeoral = 130;
    s.likeoral = 130;
  }
  text(' ');
  if (t.npc.likeanal > 130) {
    t.npc.likeanal = 130;
    s.likeanal = 130;
  }
  text(' ');
  if (t.npc.happiness < 0) {
    t.npc.happiness = 0;
    s.happiness = 0;
  }
  text(' ');
  if (t.npc.humiliation > 15) {
    t.npc.humiliation = 15;
    s.humiliation = 15;
  }
  text(' ');
  if (t.npc.scarefactor < 0) {
    t.npc.scarefactor = 0;
    s.scarefactor = 0;
  }
  text(' ');
  if (t.npc.hunger < 0) {
    t.npc.hunger = 0;
  }
  text(' ');
  if (t.npc.defcount < 0) {
    t.npc.defcount = 0;
  }
  text(' ');
  if (t.npc.build >= 100) {
    t.npc.toughness += 1;
    t.npc.build = 0;
  }
  text(' ');
  if (t.npc.taint >= 100) {
    t.girlid = 353;
  }
  text(' ');
  if (t.girlid === 353 || t.npc.transformed >= 1) {
    t.blockall = true;
  }
  text(' ');
  if (t.npc.traitvestal >= 1 && t.npc.virgin !== true) {
    text(' ');
    t.npc.traitvestal = 0;
    text(' ');
  }
  text(' ');
  if (t.npc.girlid === 39) {
    text(' ');
    if (t.npc.traitdistrust === null || t.npc.traitdistrust === undefined) {
      t.npc.traitdistrust = 0;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 17 || t.npc.girlid === 215 || t.npc.girlid === 39) {
    t.npc.traitnobi = 50;
  }
  text('  ');
  if (t.npc.girlid === 30 && t.npc.traitjester === undefined) {
    t.npc.traitjester = 100;
  }
  text(' ');
  delete t.libdis;
  text(' ');
  if (
    t.npc.girlid === 39 &&
    t.npc.willpower >= 1 &&
    t.npc.likesadist <= 89 &&
    (t.npc.traitdistrust >= 3 ||
      t.npc.willpower <= 24 ||
      t.npc.likesadist >= 70 ||
      s.quest_aria >= 99 ||
      t.slavemercs >= 4 ||
      s.vallaspris === true)
  ) {
    text(' ');
    t.libdis = true;
    text(' ');
  }
  text(' ');
  if (s.ach33 === undefined || s.ach35 === undefined || s.ach37 === undefined || s.ach38 === undefined) {
    text(' ');
    t.achnpcs = 0;
    text(' ');
    t.achnpcs2 = 0;
    text(' ');
    t.achnpcs4 = 0;
    text(' ');
    for (t.ach of values(s.npc)) {
      text(' ');
      if (t.ach.state === 1) {
        t.achnpcs += 1;
      }
      text(' ');
      if (t.ach.state === 1 && t.ach.status === 10) {
        t.achnpcs2 += 1;
      }
      text(' ');
      if (t.ach.state === 1 && t.ach.semenswallowed >= 10000) {
        t.achnpcs3 = true;
      }
      text(' ');
      if (t.ach.state === 1 && t.ach.likesadist >= 100) {
        t.achnpcs4 += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.achnpcs >= 50) {
      s.ach33 = true;
    }
    text(' ');
    if (t.achnpcs2 >= 10) {
      s.ach35 = true;
    }
    text(' ');
    if (t.achnpcs3 === true) {
      s.ach37 = true;
    }
    text(' ');
    if (t.achnpcs4 >= 10) {
      s.ach38 = true;
    }
    text(' ');
  }
  if (t.npc.sex === 0 && t.npc.cumpussy === undefined) {
    text(' ');
    t.npc.cumpussy = 0;
    text(' ');
    t.npc.cumass = 0;
    text(' ');
    t.npc.cumface = 0;
    text(' ');
    t.npc.cumthroat = 0;
    text(' ');
    t.npc.cummouth = 0;
    text(' ');
  }
  if (t.npc.sex === 0 && t.npc.deepxp === undefined) {
    text(' ');
    t.npc.deepxp = t.npc.oralxp;
    text(' ');
  }
  if (t.npc.seload > 10) {
    t.npc.seload = 10;
  }
  if (t.npc.mardays === undefined && t.npc.sex === 0 && t.npc.status === 10) {
    t.npc.mardays = 0;
  }
  if (t.npc.girlid === 52 && t.npc.aca >= 90 && t.npc.int >= 90 && t.npc.admin >= 120 && t.npc.traitmayor <= 99) {
    text(' ');
    t.npc.traitmayor = 100;
    text(' ');
  }
  if (t.npc.girlid === 52) {
    text(' ');
    t.npc.mother = s.npc.av48.mother;
    text(' ');
  }
  // @ts-ignore -- original content bug: This condition will always return 'false'.
  if (t.npc.salarynow === undefined || t.npc.salarynow === NaN) {
    t.npc.salarynow = 0;
  }
  if (t.npc.killed === undefined) {
    t.npc.killed = 0;
  }
  if (t.npc.girlid === 27) {
    t.npc.traitweapon = 3;
  }
  if (t.npc.girlid === 31) {
    t.npc.traitweapon = 2;
  }
  if (t.npc.girlid === 33) {
    t.npc.traitweapon = 1;
  }
  if (t.npc.sex === 1) {
    text(' ');
    if (t.npc.likepussy <= 24) {
      t.npc.likepussy = random(25, 120);
    }
    text(' ');
    if (t.npc.likeanal >= 30) {
      t.npc.likeanal = random(0, 29);
    }
    text(' ');
  }
  if (t.npc.healimp === undefined) {
    t.npc.healimp = 0;
  }
  if (t.npc.legimp === undefined) {
    t.npc.legimp = 0;
  }
  if (t.npc.eyeimp === undefined) {
    t.npc.eyeimp = 0;
  }
  if (t.npc.headimp === undefined) {
    t.npc.headimp = 0;
  }
  if (t.npc.seximp === undefined) {
    t.npc.seximp = 0;
  }
  t.charmod = 0;
  t.beamod = 0;
  if (t.npc.per1 >= 1) {
    t.charisma += 2;
    t.charmod += 2;
  }
  if (t.npc.per2 >= 1) {
    t.beauty += 2;
    t.charisma += 4;
    t.beamod += 2;
    t.charmod += 4;
  }
  if (t.npc.nipir === 1) {
    t.beauty += 1;
    t.beamod += 1;
  }
  if (t.npc.clitpir === 1) {
    t.beauty += 3;
    t.charisma += 1;
    t.beamod += 3;
    t.charmod += 1;
  }
  if (t.npc.topir === 1) {
    t.beauty += 1;
    t.charisma += 1;
    t.beamod += 1;
    t.charmod += 1;
  }
  if (t.npc.nipchain === 1) {
    t.beauty += 3;
    t.beamod += 3;
  }
  if (t.npc.wear === 'string') {
    t.beauty += 2;
    t.beamod += 2;
  }
  if (t.npc.wear === 'lake') {
    t.beauty += 2;
    t.charisma += 1;
    t.beamod += 2;
    t.charmod += 1;
  }
  if (t.npc.wear === 'formal') {
    t.beauty += 2;
    t.charisma += 5;
    t.beamod += 2;
    t.charmod += 5;
  }
  if (t.npc.wear === 'formal2') {
    t.beauty += 2;
    t.charisma += 5;
    t.beamod += 2;
    t.charmod += 5;
  }
  if (t.npc.wear === 'holiday') {
    t.beauty += 2;
    t.beamod += 2;
  }
  if (t.npc.wear === 'templin') {
    t.beauty += 3;
    t.beamod += 3;
    t.charisma += 5;
    t.charmod += 5;
  }
  if (t.npc.wear === 'eden') {
    t.beauty += 6;
    t.charisma += 8;
    t.beamod += 6;
    t.charmod += 8;
  }
  if (t.npc.wear === 'undies' && t.npc.girlid === 17) {
    t.beauty += 2;
    t.beamod += 2;
  }
  if (t.npc.wear === 'riding') {
    t.beauty += 1;
    t.charisma += 1;
    t.beamod += 1;
    t.charmod += 1;
  }
  if (t.npc.wear === 'unique') {
    t.beauty += 2;
    t.charisma += 2;
    t.beamod += 2;
    t.charmod += 2;
  }
  if (t.npc.wear === 'reveal') {
    t.beauty += 2;
    t.beamod += 2;
  }
  if (t.npc.wear === 'maid' && t.npc.sex === 1) {
    t.beauty += 2;
    t.charisma += 2;
    t.beamod += 2;
    t.charmod += 2;
  }
  if (t.npc.wear === 'hakusan') {
    t.beauty += 4;
    t.charisma += 2;
    t.beamod += 4;
    t.charmod += 2;
  }
  if (t.npc.necklace === 3) {
    t.beauty += 3;
    t.charisma += 3;
    t.beamod += 3;
    t.charmod += 3;
  }
  if (t.npc.necklace === 4) {
    t.beauty += 6;
    t.charisma += 6;
    t.beamod += 6;
    t.charmod += 6;
  }
  if (t.npc.necklace === 5) {
    t.beauty += 7;
    t.charisma += 7;
    t.beamod += 7;
    t.charmod += 7;
  }
  if (t.npc.nightblock === 4 && t.npc.wear === 'naked') {
    t.beauty += 2;
    t.charisma += 2;
    t.beamod += 2;
    t.charmod += 2;
  }
  t.npc.rangedpower = 0;
  if (t.npc.weapon === 'crossbow') {
    t.npc.rangedpower += 1;
  }
  if (t.npc.weapon === 'pistol') {
    t.npc.rangedpower += 2;
  }
  if (t.npc.weapon === 'prifle') {
    t.npc.rangedpower += 2;
  }
  if (t.npc.weapon === 'rifle' && t.npc.ranged >= 40) {
    t.npc.rangedpower += 3;
  }
  if (t.npc.weapon === 'revolver' && t.npc.ranged >= 40) {
    t.npc.rangedpower += 3;
  }
  if (t.npc.weapon === 'shotgun' && t.npc.ranged >= 40) {
    t.npc.rangedpower += 3;
  }
  if (t.npc.weapon === 'gl' && t.npc.ranged >= 40) {
    t.npc.rangedpower += 3;
  }
  if (t.npc.weapon === 'automaticrifle' && t.npc.ranged >= 40) {
    t.npc.rangedpower += 5;
  }
  if (t.npc.weapon === 'rifle50' && t.npc.ranged >= 40) {
    t.npc.rangedpower += 5;
  }
  if (t.npc.weapon === 'r55' && t.npc.ranged >= 40) {
    t.npc.rangedpower += 5;
  }
  if (t.npc.weapon === 'coil' && t.npc.ranged >= 40) {
    t.npc.rangedpower += 6;
  }
  if (t.npc.weapon === 'plasma' && t.npc.ranged >= 40) {
    t.npc.rangedpower += 6;
  }
  if (t.npc.weapon === 'minigun' && t.npc.str >= 100 && t.npc.ranged >= 40) {
    t.npc.rangedpower += 7;
  }
  if (t.npc.weapon === 'neme' && t.npc.ranged >= 40) {
    t.npc.rangedpower += 7;
  }
  if (t.npc.weapon === 'cybercannon' && t.npc.ranged >= 80) {
    t.npc.rangedpower += 8;
  }
  if (t.npc.weapon === 'machine40' && t.npc.ranged >= 80) {
    t.npc.rangedpower += 25;
  }
  if (t.npc.rangedpower >= 5 && t.npc.ranged <= 59) {
    t.npc.rangedpower -= 1;
  }
  t.npc.meleepower = 0;
  if (t.npc.meleeweapon === 'whipstick') {
    t.npc.meleepower += 1;
  }
  if (t.npc.meleeweapon === 'knife') {
    t.npc.meleepower += 1;
  }
  if (t.npc.meleeweapon === 'staff') {
    t.npc.meleepower += 1;
  }
  if (t.npc.meleeweapon === 'sledge') {
    t.npc.meleepower += 2;
  }
  if (t.npc.meleeweapon === 'spear') {
    t.npc.meleepower += 2;
  }
  if (t.npc.meleeweapon === 'waki') {
    t.npc.meleepower += 2;
  }
  if (t.npc.meleeweapon === 'sword' && t.npc.melee >= 40) {
    t.npc.meleepower += 3;
  }
  if (t.npc.meleeweapon === 'gsword' && t.npc.str >= 75 && t.npc.melee >= 40) {
    t.npc.meleepower += 5;
  }
  if (t.npc.meleeweapon === 'gaxe' && t.npc.str >= 100 && t.npc.melee >= 40) {
    t.npc.meleepower += 5;
  }
  if (t.npc.meleeweapon === 'mal' && t.npc.str >= 100 && t.npc.melee >= 40) {
    t.npc.meleepower += 5;
  }
  if (t.npc.meleeweapon === 'powerkatana' && t.npc.melee >= 40) {
    t.npc.meleepower += 5;
  }
  if (t.npc.meleeweapon === 'azuk' && t.npc.str >= 190 && t.npc.melee >= 40) {
    t.npc.meleepower += 6;
  }
  if (t.npc.meleeweapon === 'iceblade' && t.npc.melee >= 40) {
    t.npc.meleepower += 6;
  }
  if (t.npc.meleepower >= 5 && t.npc.melee <= 59) {
    t.npc.meleepower -= 1;
  }
  t.npc.armorpower = 0;
  if (t.npc.armorwear === 'padded' || t.npc.armorwear === 'leather' || t.npc.armorwear === 'stealth') {
    t.npc.armorpower += 1;
  }
  if (t.npc.armorwear === 'hleather' || t.npc.armorwear === 'combat') {
    t.npc.armorpower += 2;
  }
  if (t.npc.armorwear === 'duraplate' || t.npc.armorwear === 'weave') {
    t.npc.armorpower += 3;
  }
  if (t.npc.armorwear === 'hulc' || t.npc.armorwear === 'wega' || t.npc.armorwear === 'aet') {
    t.npc.armorpower += 4;
  }
}
