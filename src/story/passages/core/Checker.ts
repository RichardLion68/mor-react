// Migrated from Twine passage "Checker" (tags: nobr).
import { goto, include, masterAudio, playlist, random, s, t, text, values } from '../../api';

export const meta = { name: 'Checker', tags: ['nobr'] };

export default function p_Checker() {
  s.cancombj = true;
  if (s.mbjid === undefined) {
    text(' ');
    s.mbjid = [];
    text(' ');
    delete s.mbjgirl;
    text(' ');
    for (t.delmbj of values(s.npc)) {
      text(' ');
      if (t.delmbj.morningblow === true) {
        t.delmbj.morningblow = false;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.usefc === undefined) {
    s.usefc = [];
  }
  text(' ');
  if (s.owngale === undefined) {
    s.owngale = 0;
  }
  text(' ');
  if (s.ownaplug4 === undefined) {
    s.ownaplug4 = 0;
  }
  text(' ');
  if (s.wine === undefined) {
    s.wine = 0;
  }
  text(' ');
  if (s.tailmeat === undefined) {
    s.tailmeat = 0;
  }
  text(' ');
  if (s.nstalon === undefined) {
    s.nstalon = 0;
  }
  text(' ');
  if (s.auxp === undefined) {
    s.auxp = 0;
    s.finau = 0;
  }
  text(' ');
  if (s.owncha === undefined) {
    s.owncha = 0;
    s.owncha2 = 0;
  }
  text('  ');
  if (s.quest_staceyloc === 111 && (s.quest_aria >= 99 || s.quest_aria <= 10 || s.quest_aria === undefined)) {
    s.quest_staceyloc = 110;
  }
  text(' ');
  include('HouseIni');
  text('  ');
  if (s.mcwh === undefined) {
    text(' ');
    s.mcwh = 85;
    text(' ');
    if (s.mctraitmountain >= 100) {
      s.mcwh = 130;
    }
    text(' ');
  }
  text(' ');
  if (s.plimp !== undefined) {
    text(' ');
    s.mcsynth = 0;
    text('  ');
    if (s.plimp[0] === 1) {
      s.mcsynth += 3;
    }
    text(' ');
    if (s.plimp[0] === 2) {
      s.mcsynth += 6;
    }
    text(' ');
    if (s.plimp[0] === 3) {
      s.mcsynth += 12;
    }
    text('  ');
    if (s.plimp[1] === 1) {
      s.mcsynth += 4;
    }
    text(' ');
    if (s.plimp[1] === 2) {
      s.mcsynth += 8;
    }
    text(' ');
    if (s.plimp[1] === 3) {
      s.mcsynth += 16;
    }
    text('  ');
    if (s.plimp[2] >= 1) {
      s.mcsynth += 2;
    }
    text('  ');
    if (s.plimp[4] >= 1) {
      s.mcsynth += 1;
    }
    text('  ');
    if (s.plimp[3] >= 1) {
      s.mcsynth += 3;
    }
    text('  ');
    if (s.plimp[6] === 1) {
      s.mcsynth += 8;
    }
    text('  ');
    if (s.plimp[6] === 2) {
      s.mcsynth += 4;
    }
    text('  ');
    if (s.s3 === 1) {
      s.mcsynth += 10;
    }
    text('  ');
    if (s.plimp[7] === 1) {
      s.mcsynth += 18;
    }
    text(' ');
  }
  text('   ');
  if (s.shamefixer === undefined) {
    text(' ');
    for (t.shame of values(s.npc)) {
      text(' ');
      if (t.shame.state >= 0) {
        text(' ');
        if (t.shame.traitshame <= 24) {
          text(' ');
          t.shame.traitshame = 50;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.shamefixer = true;
    text(' ');
  }
  text('   ');
  if (s.quest_catho1 === undefined) {
    text(' ');
    s.quest_catho1 = 0;
    text(' ');
    s.quest_catho2 = 0;
    text(' ');
    s.quest_catho3 = 0;
    text(' ');
    s.quest_catho4 = 0;
    text(' ');
    s.quest_catho5 = 0;
    text(' ');
    s.quest_catho6 = 0;
    text(' ');
    s.quest_catho7 = 0;
    text(' ');
    s.quest_catho8 = 0;
    text(' ');
    s.quest_catho9 = 0;
    text(' ');
    s.donatepv = 0;
    text(' ');
    s.faction.christian.depravity = 7;
    text(' ');
    s.faction.christian.influence = 2;
    text(' ');
    s.faction.christian.state = 1;
    text(' ');
    s.faction.christian.standing = 0;
    text(' ');
    s.faction.christian.money = 572101;
    text(' ');
    if (s.faction.christian.power <= 19) {
      s.faction.christian.power = 20;
    }
    text(' ');
    if (s.mctraitgod >= 100) {
      s.faction.christian.standing += 5;
    }
    text(' ');
    s.wine = 0;
    text(' ');
  }
  text('   ');
  if (s.quest_aes1 === undefined) {
    text(' ');
    s.quest_aes1 = 0;
    text(' ');
    s.quest_aes2 = 0;
    text(' ');
    s.quest_aes3 = 0;
    text(' ');
    s.quest_aes4 = 0;
    text(' ');
    s.quest_aes5 = 0;
    text(' ');
    s.quest_aes6 = 0;
    text(' ');
    s.quest_aes7 = 0;
    text(' ');
    s.quest_aes8 = 0;
    text(' ');
    s.quest_aes9 = 0;
    text(' ');
    s.quest_aes10 = 0;
    text(' ');
    s.quest_aes11 = 0;
    text(' ');
    s.aesdonate = 0;
    text('  ');
    s.quest_aeslevel = 0;
    text(' ');
    s.faction.viking.men = 288;
    text(' ');
    s.faction.viking.huscarls = 15;
    text(' ');
    s.faction.viking.depravity = 45;
    text(' ');
    s.faction.viking.influence = 0.5;
    text(' ');
    s.faction.viking.state = 1;
    text(' ');
    s.faction.viking.power = 575;
    text(' ');
    s.faction.viking.standing = 0;
    text(' ');
    s.faction.viking.money = 965001;
    text(' ');
    if (s.mctraitviking >= 100) {
      s.faction.viking.standing += 5;
    }
    text(' ');
  }
  text('   ');
  if (s.revitalch === undefined) {
    text(' ');
    for (t.rev of values(s.npc)) {
      text(' ');
      if (t.rev.agedays < 0 && t.rev.state !== -1) {
        text(' ');
        t.rev.agedays = random(220, 364);
        text(' ');
        s.ownyouth += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.revitalch = true;
    text(' ');
  }
  text('  ');
  if (s.mcwear === undefined) {
    text(' ');
    s.mcwear = 'casual';
    text(' ');
    s.mcjew = 'none';
    text(' ');
  }
  text(' ');
  if (s.ownrobe === undefined) {
    text(' ');
    s.ownrobe = 0;
    text(' ');
  }
  text(' ');
  if (s.ownapeskull === undefined) {
    text(' ');
    s.ownapeskull = 0;
    text(' ');
  }
  text(' ');
  if (s.mctraitfort === undefined) {
    text(' ');
    s.mctraitfort = 0;
    text(' ');
    s.ownhakusan = 0;
    text(' ');
  }
  text('  ');
  if (s.newweaponsini === undefined) {
    text(' ');
    s.newweapons = true;
    text(' ');
    s.newweaponsini = true;
    text(' ');
    s.activeweapon = 'fists';
    text(' ');
  }
  text(' ');
  if (s.maxcyl === undefined) {
    text(' ');
    s.maxcyl = 6;
    text(' ');
    s.maxcyl -= s.owngateart;
    text(' ');
  }
  text('  ');
  if (s.quest_smr === undefined || s.quest_smr <= 36) {
    text(' ');
    if (s.owngateart > 6) {
      s.owngateart = 6;
    }
    text(' ');
  }
  text(' ');
  if (s.bedslavef1 === undefined) {
    text(' ');
    s.bedslavef1 = 1;
    text(' ');
    s.bedslavef2 = 1;
    text(' ');
    s.bedslavef3 = 0;
    text(' ');
    s.bedslavetype = 0;
    text(' ');
  }
  text(' ');
  if (s.mcwpslot1 === undefined) {
    text(' ');
    s.mcwpslot1 = 0;
    text(' ');
    s.mcwpslot2 = 0;
    text(' ');
    s.mcwpslot3 = 0;
    text(' ');
    s.mcwpslot4 = 0;
    text(' ');
  }
  text('  ');
  if (s.articol === undefined) {
    text(' ');
    s.articol = [];
    text(' ');
  }
  text(' ');
  if (s.ironore === undefined) {
    s.ironore = 0;
  }
  text('  ');
  if (s.quest_book >= 1 && s.bookinvest === undefined) {
    text(' ');
    s.bookinvest = 0;
    text(' ');
  }
  text(' ');
  if (s.ownlesano === undefined) {
    s.ownlesano = 0;
  }
  text(' ');
  if (s.skincap === undefined) {
    s.skincap = 654;
  }
  text(' ');
  if (s.warpoints === undefined) {
    s.warpoints = 0;
  }
  text('  ');
  if (s.mctakevirgin === undefined) {
    text(' ');
    s.mctakevirgin = 0;
    text(' ');
    s.mctakeanalvirgin = 0;
    text(' ');
  }
  text('  ');
  if (s.quest_book2 >= 2 && s.quest_book3 >= 4 && s.quest_book4 >= 2 && s.quest_book === 2) {
    text(' ');
    s.quest_book = 3;
    text(' ');
  }
  text(' ');
  if (s.ownr55 === undefined) {
    text(' ');
    s.ownr55 = 0;
    text(' ');
  }
  text(' ');
  if (s.goldprice === undefined) {
    s.goldprice = 0;
  }
  text(' ');
  if (s.courtday === undefined) {
    s.courtday = 0;
  }
  text('  ');
  if (s.quest_aria >= 99 && s.quest_smr === undefined) {
    text(' ');
    s.quest_smr = 0;
    text(' ');
  }
  text(' ');
  if (s.palcred >= -9999999) {
  } else {
    s.palcred = 0;
  }
  text('  ');
  if (s.disp_devi2 >= 1 && s.workdevi === undefined) {
    text(' ');
    s.workdevi = 0;
    text(' ');
  }
  text('  ');
  if (s.ownss === undefined) {
    text(' ');
    s.ownss = 0;
    text(' ');
  }
  text('  ');
  if (s.transsy === undefined) {
    text(' ');
    for (t.transsy of values(s.npc)) {
      text(' ');
      if (t.transsy.transformed >= 1 && t.transsy.state <= -1 && t.transsy.girlid >= 100) {
        text(' ');
        t.transsy.transformed = 0;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.transsy = true;
    text(' ');
  }
  text('  ');
  if (s.wateryen3 === 2 && s.falthday === undefined) {
    text(' ');
    s.falthday = 100;
    text(' ');
  }
  text('  ');
  if (s.salarycheck === undefined) {
    text('  ');
    for (t.sal of values(s.npc)) {
      text(' ');
      t.sal.salarynow = t.sal.salary;
      text(' ');
      if (t.sal.salary === undefined) {
        t.sal.salarynow = 0;
      }
      text(' ');
      delete t.sal.allow;
      text(' ');
    }
    text(' ');
    s.salarycheck = true;
    text(' ');
  }
  text('  ');
  if (s.disp_hk === 1 && s.quest_head === undefined) {
    text(' ');
    s.quest_head = 1;
    text(' ');
  }
  text(' ');
  if (s.nurq === undefined) {
    text(' ');
    s.nurq = { war: 0, phys: 0, cor: 0, will: 0, dis: 0, int: 0, edu: 0, sur: 0 };
    text(' ');
  }
  text(' ');
  if (s.ownmaid === undefined) {
    s.ownmaid = 0;
    s.butler = 0;
    s.ownsuit = 0;
  }
  text('  ');
  if (s.hmres === undefined) {
    text(' ');
    for (t.hmres of values(s.npc)) {
      text(' ');
      if (t.hmres.title === 1) {
        t.hmres.title = 0;
      }
      text(' ');
    }
    text(' ');
    s.headmaid = 0;
    text(' ');
    delete s.headwill;
    text(' ');
    delete s.headdis;
    text(' ');
    delete s.headmal;
    text(' ');
    s.hmres = true;
    text(' ');
  }
  text('  ');
  if (s.masterbeauty === undefined) {
    text(' ');
    s.masterbeauty = s.mastercharm;
    text(' ');
  }
  text(' ');
  s.masterbeautycap = 90;
  text(' ');
  if (s.mctraitat >= 100) {
    s.masterbeautycap = 120;
  }
  text(' ');
  if (s.mctraitugly >= 100) {
    s.masterbeautycap = 35;
  }
  text(' ');
  if (s.masterage >= 45) {
    s.masterbeautycap -= 2;
  }
  text(' ');
  if (s.masterage >= 55) {
    s.masterbeautycap -= 3;
  }
  text(' ');
  if (s.masterage >= 65) {
    s.masterbeautycap -= 5;
  }
  text(' ');
  if (s.masterbeauty > s.masterbeautycap) {
    text(' ');
    s.masterbeauty = s.masterbeautycap;
    text(' ');
  }
  text('  ');
  s.mctitle = 'Mr. ' + s.pcLastName;
  text(' ');
  if (s.courtlevel === 4) {
    s.mctitle = 'Senator ' + s.pcLastName;
  }
  text(' ');
  if (s.courtlevel === 5) {
    s.mctitle = 'High Senator ' + s.pcLastName;
  }
  text(' ');
  if (s.quest_smr >= 63 && s.hawaii !== 3) {
    s.mctitle = 'Vice-Chancellor ' + s.pcLastName;
  }
  text('  ');
  if (s.hatemodoff !== true) {
    text(' ');
    s.hatemod = true;
    text(' ');
  }
  text(' ');
  if (s.hatemodoff === true) {
    text(' ');
    delete s.hatemod;
    text(' ');
  }
  text('  ');
  s.nathen = true;
  text('  ');
  if (s.slres2 === undefined) {
    text(' ');
    for (t.slres of values(s.npc)) {
      text(' ');
      if (t.slres.dayblock === 19) {
        t.slres.dayblock = 0;
      }
      text(' ');
      if (t.slres.assigned >= 0) {
        t.slres.assigned = -1;
      }
      text(' ');
    }
    text(' ');
    s.maxmasters = 0;
    text(' ');
    s.slres2 = true;
    text(' ');
  }
  text(' ');
  if (s.masterbeauty === undefined) {
    text(' ');
    s.masterbeauty = s.mastercharm;
    text(' ');
    s.masterbeautycap = 85;
    text(' ');
    if (s.mctraitat >= 100) {
      s.masterbeautycap = 100;
    }
    text(' ');
  }
  text('  ');
  if (s.killeddebug === undefined) {
    text(' ');
    for (t.killed of values(s.npc)) {
      text(' ');
      if (t.killed.killed === undefined) {
        t.killed.killed = 0;
      }
      text(' ');
    }
    text(' ');
    s.mckilled = 0;
    text(' ');
    s.killeddebug = true;
    text(' ');
  }
  text('  ');
  if (s.ach1 === undefined) {
    text(' ');
    if (s.cash >= 10000) {
      s.ach1 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach2 === undefined) {
    text(' ');
    if (s.cash >= 25000) {
      s.ach2 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach3 === undefined) {
    text(' ');
    if (s.cash >= 100000) {
      s.ach3 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach4 === undefined) {
    text(' ');
    if (s.cash >= 1000000) {
      s.ach4 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach5 === undefined) {
    text(' ');
    if (s.cash >= 25000000) {
      s.ach5 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach6 === undefined) {
    text(' ');
    if (s.credit >= 10000) {
      s.ach6 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach7 === undefined) {
    text(' ');
    if (s.credit >= 50000) {
      s.ach7 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach8 === undefined) {
    text(' ');
    if (s.credit >= 100000) {
      s.ach8 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach9 === undefined) {
    text(' ');
    if (
      s.masterstrength >= 130 &&
      s.masterstamina >= 130 &&
      s.masterwill >= 130 &&
      s.masterint >= 130 &&
      s.masterdex >= 130
    ) {
      s.ach9 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach13 === undefined) {
    text(' ');
    if (
      s.masterstrength >= 90 &&
      s.masterstamina >= 90 &&
      s.masterwill >= 90 &&
      s.masterint >= 90 &&
      s.masterdex >= 90
    ) {
      s.ach13 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach10 === undefined) {
    text(' ');
    if (s.occult >= 75) {
      s.ach10 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach11 === undefined) {
    text(' ');
    if (s.mcpower >= 500) {
      s.ach11 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach12 === undefined) {
    text(' ');
    if (s.mcpower >= 2000) {
      s.ach12 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach14 === undefined) {
    text(' ');
    if (s.mcpower >= 10000) {
      s.ach14 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach15 === undefined) {
    text(' ');
    if (s.ranged >= 150) {
      s.ach15 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach16 === undefined) {
    text(' ');
    if (s.melee >= 150) {
      s.ach16 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach20 === undefined) {
    text(' ');
    if (s.terrormonster === 2) {
      s.ach20 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach21 === undefined) {
    text(' ');
    if (s.voidbeastdef === true) {
      s.ach21 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach30 === undefined) {
    text(' ');
    if (s.quest_aria >= 25 && s.quest_aria <= 98) {
      s.ach30 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach31 === undefined) {
    text(' ');
    if (s.waltbus >= 1 && s.roobus >= 1) {
      s.ach31 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach32 === undefined) {
    text(' ');
    if (s.kaseyen5 === undefined) {
      s.ach32 = true;
      s.ache = true;
    }
    text(' ');
  }
  text('  ');
  if (s.ach34 === undefined) {
    text(' ');
    if (s.bhpoints >= 250) {
      s.ach34 = true;
      s.ache = true;
    }
    text(' ');
  }
  text('  ');
  if (s.ach36 === undefined) {
    text(' ');
    if (s.fuckskill >= 100) {
      s.ach36 = true;
      s.ache = true;
    }
    text(' ');
  }
  text('   ');
  if (s.ach39 === undefined && s.anta1 !== undefined) {
    text(' ');
    if (s.anta1.state === -1) {
      s.ach39 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach40 === undefined) {
    text(' ');
    if (s.totfact >= 4) {
      s.ach40 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.ach41 === undefined) {
    text(' ');
    if (s.quest_dengi === 10) {
      s.ach41 = true;
      s.ache = true;
    }
    text(' ');
  }
  text(' ');
  if (s.occult === undefined || s.occult === null) {
    s.occult = 0;
  }
  text(' ');
  if (s.owniceblade === undefined) {
    text(' ');
    s.owniceblade = 0;
    text(' ');
    s.owngaxe = 0;
    text(' ');
    s.ownneme = 0;
    text(' ');
    s.a50srr = 0;
    text(' ');
    s.ownslaet = 0;
    text(' ');
  }
  text('  ');
  if (s.owndualpowerkatana === undefined) {
    s.owndualpowerkatana = 0;
  }
  text(' ');
  if (s.nomcap === undefined) {
    text(' ');
    s.dd = 1;
    text(' ');
  }
  text(' ');
  if (s.mctraitmountain === undefined) {
    s.mctraitmountain = 0;
  }
  text(' ');
  if (s.autoshower === undefined) {
    s.autoshower = false;
    s.vol = 5;
    s.nurseage = 1;
  }
  text(' ');
  if (s.mybattles === undefined) {
    s.mybattles = 0;
    s.mybattlesw = 0;
    s.mybattlesl = 0;
  }
  text(' ');
  if (s.masterhunger > 100) {
    s.masterhunger = 100;
  }
  text(' ');
  if (s.ownstima === undefined) {
    s.ownstima = 0;
  }
  text(' ');
  if (s.pregage === undefined) {
    s.pregage = 1;
  }
  text(' ');
  if (s.duracap === undefined) {
    s.duracap = random(20000, 34000);
  }
  text(' ');
  if (s.pcorescap === undefined) {
    s.pcorescap = random(2000, 3400);
  }
  text(' ');
  if (s.newspaper === undefined) {
    s.newspaper = 'Redhaven Gazette';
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
  if (s.ownwega === undefined) {
    text(' ');
    s.ownwega = false;
    text(' ');
    s.wegasoak = 0;
    text(' ');
    s.ownslwega = 0;
    text(' ');
  }
  text(' ');
  if (s.ownbreaker === undefined || s.ownbreaker === null) {
    s.ownbreaker = 0;
  }
  text(' ');
  if (s.mctraitstiff >= 75 && s.masterdex > 70) {
    s.masterdex = 70;
  }
  text(' ');
  if (s.mctraitwb >= 75 && s.masterstrength > 70) {
    s.masterstrength = 70;
  }
  text(' ');
  if (s.mctraitww >= 75 && s.masterwill > 70) {
    s.masterwill = 70;
  }
  text(' ');
  if (s.back === undefined) {
    text(' ');
    s.back = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    text(' ');
  }
  text('  ');
  if (s.mybattles >= 250 && s.ranged >= 120 && s.melee >= 120 && s.masterwill >= 80) {
    text(' ');
    s.mctraitmwar = 100;
    text(' ');
  } else {
    text(' ');
    delete s.mctraitmwar;
    text(' ');
  }
  text(' ');
  if (s.ranged >= 120 || s.melee >= 120) {
    text(' ');
    if (s.mybattles >= 200 && s.masterint >= 90 && s.aca >= 80) {
      text(' ');
      s.mctraittac = 100;
      text(' ');
    } else {
      text(' ');
      delete s.mctraittac;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.whipskill >= 100 && s.bondskill >= 100 && s.masterwill >= 60) {
    text(' ');
    s.mctraitrope = 100;
    text(' ');
  } else {
    text(' ');
    delete s.mctraitrope;
    text(' ');
  }
  text(' ');
  if (s.mctraitsex >= 100) {
    text(' ');
    s.mctraitsexp = 0;
    text(' ');
    if (s.cumbuild >= 5 && s.cumbuild <= 8) {
      text(' ');
      s.mctraitsexp = 6;
    }
    text(' ');
    if (s.cumbuild >= 9 && s.cumbuild <= 12) {
      text(' ');
      s.mctraitsexp = 12;
    }
    text(' ');
    if (s.cumbuild >= 13 && s.cumbuild <= 18) {
      text(' ');
      s.mctraitsexp = 24;
    }
    text(' ');
    if (s.cumbuild >= 19) {
      s.mctraitsexp = 48;
    }
    text(' ');
  }
  text(' ');
  if (s.ownnecklace4 === undefined) {
    text(' ');
    s.ownnecklace4 = 0;
    text(' ');
    s.ownnecklace5 = 0;
    text(' ');
  }
  text(' ');
  if (s.ownriding === undefined) {
    text(' ');
    s.ownriding = 0;
    text(' ');
  }
  text(' ');
  if (s.copperore === undefined) {
    text(' ');
    s.silvercap = 52420;
    text(' ');
    s.copperore = 0;
    text(' ');
    s.ironore = 0;
    text(' ');
    s.goldore = 0;
    text(' ');
    s.silverore = 0;
    text(' ');
    s.silver = 0;
    text(' ');
    s.copper = 0;
    text(' ');
    s.diamond = 0;
    text(' ');
    s.emerald = 0;
    text(' ');
    s.embryl = 0;
    text(' ');
    s.tobacco = 0;
    text(' ');
    s.minerals = {
      cole: { goldore: random(2000, 5000), gemstones: random(20, 70) },
      preach: { goldore: random(6000, 12000) },
      corazon: { goldore: random(6000, 15000) },
      bela: { goldore: random(6000, 12000) },
      blackfang: { goldore: random(6000, 12000), gemstones: random(200, 300) },
      silfren: { gemstones: random(400, 700) },
      sewo: { goldore: random(8000, 10000), gemstones: random(300, 400) },
    };
    text(' ');
  }
  text(' ');
  if (s.fallen === undefined) {
    s.fallen = 0;
  }
  text('  ');
  if (s.diff >= 2) {
    text(' ');
    if (s.masterdex < 1 || s.masterstrength < 1 || s.masterstamina < 1 || s.masterwill < 1) {
      text(' ');
      goto('Lost');
      text(' ');
      s.indeath = true;
      text(' ');
      if (s.masterwill < 1) {
        s.willdeath = true;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.quest_dengi === 4 && s.faction.ikaanos.men <= 249) {
    text(' ');
    goto('Lost');
    text(' ');
    s.dengi = true;
    text(' ');
  }
  text(' ');
  delete s.dengibook;
  text('  ');
  s.mastermaxhealth = s.masterstrength;
  text(' ');
  s.mastermaxhealth += s.masterstamina;
  text(' ');
  s.mastermaxhealth += 100;
  text(' ');
  s.mastermaxhealth /= 2;
  text(' ');
  s.mastermaxhealth = Math.round(s.mastermaxhealth);
  text(' ');
  if (s.plimp[1] >= 1) {
    s.mastermaxhealth += 25;
  }
  text(' ');
  if (s.plimp[1] >= 2) {
    s.mastermaxhealth += 50;
  }
  text(' ');
  if (s.plimp[1] >= 3) {
    s.mastermaxhealth += 50;
  }
  text(' ');
  if (s.plimp[6] === 2) {
    s.mastermaxhealth += 15;
  }
  text(' ');
  if (s.mcsynth >= 60) {
    s.mastermaxhealth += 5;
  }
  text(' ');
  if (s.mctraitmountain >= 100) {
    s.mastermaxhealth += 15;
  }
  text('   ');
  if (s.quest_aria === 10) {
    text(' ');
    if (s.faction.rebel.power >= 2500 && s.faction.rebel.men >= 1800) {
      text(' ');
      s.quest_aria = 11;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.quest_aria === 11) {
    text(' ');
    if (s.quest_aria2 >= 2 && s.quest_aria3 >= 2 && s.quest_aria4 >= 2) {
      text(' ');
      s.quest_aria = 12;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.mch !== undefined) {
    text(' ');
    if (s.mch.yardslot1.type === 5 && s.mch.yardslot1.level2 >= 2) {
      t.travel = 1;
    }
    text(' ');
    if (s.mch.yardslot2.type === 5 && s.mch.yardslot2.level2 >= 2) {
      t.travel = 1;
    }
    text(' ');
    if (s.inside === true || s.wopos === 1) {
      delete t.travel;
    }
    text(' ');
  }
  text('  ');
  for (t.checkdead of values(s.npc)) {
    text(' ');
    if (t.checkdead.health >= 1 && t.checkdead.tempstamina >= 1) {
      t.checkdead.avatarunc = false;
    }
    text(' ');
    if (t.checkdead.bondage === 1 && t.checkdead.state >= 1) {
      t.rackisbusy = true;
    }
    text(' ');
  }
  text(' ');
  if (t.rackisbusy === true) {
  } else {
    s.rackbusy = 0;
  }
  text(' ');
  if (s.ownrack === undefined) {
    text(' ');
    s.ownrack = 1;
    text(' ');
    s.rackbusy = 0;
    text(' ');
    s.stoolbusy = 0;
    text(' ');
  }
  text(' ');
  if (s.rackbusy < 0) {
    s.rackbusy = 0;
  }
  text(' ');
  if (s.stoolbusy < 0) {
    s.stoolbusy = 0;
  }
  text(' ');
  if (s.mastage === undefined) {
    s.mastage = 1;
  }
  text(' ');
  if (s.swagcap === undefined) {
    s.swagcap = 1260;
  }
  text(' ');
  if (s.owncyber === undefined) {
    s.owncyber = 0;
    s.awega = 0;
  }
  text(' ');
  if (s.ikapro === undefined) {
    s.ikapro = 66;
    s.ikacor = 20;
    s.ikacont = 90;
  }
  text(' ');
  if (s.nursehappy === undefined) {
    s.nursehappy = 0;
  }
  text(' ');
  if (s.hulcmaxsoak === 0) {
    s.hulcmaxsoak = 50;
  }
  text(' ');
  if (s.ownyouth === undefined) {
    s.ownyouth = 0;
  }
  text(' ');
  if (s.ownartifact === undefined) {
    s.ownartifact = 0;
    s.ownart = 0;
  }
  text(' ');
  if (s.ownointment === undefined) {
    s.ownointment = 0;
  }
  text(' ');
  if (s.ownartifact2 === undefined) {
    s.ownartifact2 = 0;
    s.ownartifact3 = 0;
  }
  text(' ');
  if (s.remspace === undefined) {
    s.remspace = 9;
    s.remfusion = 9;
  }
  text(' ');
  if (s.paineevent === 1) {
    s.paineevent = 2;
  }
  text(' ');
  delete s.famine;
  text(' ');
  if (s.feedmeter === undefined) {
    s.feedmeter = 0;
  }
  text(' ');
  delete s.onlyonce;
  text(' ');
  if (s.mcrel.devotion >= 131) {
    s.mcrel.devotion = 130;
  }
  text(' ');
  delete s.comesfromcity;
  text(' ');
  delete s.pollapp;
  text(' ');
  delete s.slavecalc;
  text(' ');
  delete s.takeslot;
  text(' ');
  delete s.takeslaves;
  text(' ');
  delete s.passae;
  text(' ');
  delete s.peltgive;
  text(' ');
  delete s.withdrawmill;
  text(' ');
  delete s.withdrawmine;
  text(' ');
  delete s.capnamefemale;
  text(' ');
  delete s.capnamemale;
  text(' ');
  delete s.combatcheck;
  text(' ');
  delete s.mychild;
  text(' ');
  delete s.mother;
  text(' ');
  delete s.addingchild;
  text(' ');
  if (s.dd === 1) {
    text(' ');
    s.capnamefemale = [];
    text(' ');
    s.capnamemale = [];
    text(' ');
    s.capmaleid = [];
    text(' ');
    s.capfemaleid = [];
    text(' ');
  }
  text(' ');
  delete s.amb;
  text(' ');
  delete s.offslave;
  text(' ');
  delete s.facfight;
  text(' ');
  delete s.killwrool;
  text(' ');
  delete s.bhvalue;
  text(' ');
  delete s.bhidol;
  text(' ');
  delete s.askedbh;
  text(' ');
  include('GirlCheck');
  text(' ');
  if (s.takensl === undefined) {
    s.takensl = 0;
  }
  text(' ');
  if (s.sounds !== true) {
    text(' ');
    playlist('playlist1', 'stop');
    text(' ');
    delete s.break;
    text(' ');
  }
  text(' ');
  s.looted = false;
  text(' ');
  if (s.warning !== true) {
    text(' ');
    if (s.masterhealth <= 0 && s.wopos <= 99) {
      s.health0 = true;
      goto('Lost');
    }
    text(' ');
    if (s.stampoints <= 0 && s.wopos <= 99) {
      s.stam0 = true;
      goto('Lost');
    }
    text(' ');
    if (s.masterhealth <= 0 && s.wopos >= 100) {
      s.masterhealth = 3;
    }
    text(' ');
    if (s.stampoints <= 0 && s.wopos >= 100) {
      s.stampoints = 2;
    }
    text(' ');
  }
  text(' ');
  if (s.masterhealth >= 1 && s.stampoints >= 1 && s.warning === true) {
    text(' ');
    delete s.warning;
    text(' ');
  }
  text(' ');
  if (s.evicted === true) {
    goto('Lost');
  }
  text('  ');
  if (s.prestcalc === undefined) {
    text(' ');
    for (t.chpro of values(s.npc)) {
      text(' ');
      if (t.chpro.state === 1 && t.chpro.prest === undefined) {
        t.chpro.prest = 0;
      }
      text(' ');
    }
    text(' ');
    s.prestcalc = true;
    text(' ');
  }
  text('  ');
  if (s.maxpro2 === undefined) {
    text(' ');
    s.maxpro = 8;
    text(' ');
    for (t.chpro of values(s.npc)) {
      text(' ');
      if (t.chpro.dayblock === 7) {
        s.maxpro -= 1;
      }
      text(' ');
    }
    text(' ');
    s.maxpro2 = true;
    text(' ');
  }
  text('  ');
  if (s.foodfix === undefined) {
    text(' ');
    for (t.foodfix of values(s.npc)) {
      text(' ');
      if (t.foodfix.foods <= 2 && t.foodfix.body >= 8) {
        t.foodfix.foods = 3;
      }
      text(' ');
    }
    text(' ');
    s.foodfix = true;
    text(' ');
  }
  if (s.tired === true && s.daycount <= 40 && s.wopos >= 3 && s.stampoints >= 5 && s.wopos !== 86) {
    s.stampoints -= 1;
  }
  if (s.upact === undefined) {
    s.upact = 2;
  }
  if (s.steelcap === null) {
    s.steelcap = 9580011;
  }
  if (s.woodcap === null) {
    s.woodcap = 10950094;
  }
  if (s.connectcap === null) {
    s.connectcap = 5544312;
  }
  if (s.stampoints >= s.masterstamina) {
    s.stampoints = s.masterstamina;
  }
  if (s.ownpadded !== true && s.armorwear === 'padded') {
    s.armorwear = 'none';
    s.armorsoak = 0;
    s.paddedsoak = 0;
  }
  if (s.ownleather !== true && s.armorwear === 'leather') {
    s.armorwear = 'none';
    s.armorsoak = 0;
    s.leathersoak = 0;
  }
  if (s.ownhleather !== true && s.armorwear === 'hleather') {
    s.armorwear = 'none';
    s.armorsoak = 0;
    s.hleathersoak = 0;
  }
  if (s.owncombat !== true && s.armorwear === 'combat') {
    s.armorwear = 'none';
    s.combatsoak = 0;
    s.armorsoak = 0;
  }
  if (s.ownweave !== true && s.armorwear === 'weave') {
    s.armorwear = 'none';
    s.armorsoak = 0;
    s.weavesoak = 0;
  }
  if (s.ownduraplate !== true && s.armorwear === 'duraplate') {
    s.armorwear = 'none';
    s.armorsoak = 0;
    s.durasoak = 0;
  }
  if (s.ownstealth !== true && s.armorwear === 'stealth') {
    s.armorwear = 'none';
    s.armorsoak = 0;
    s.stealthsoak = 0;
  }
  if (s.ownhulc !== true && s.armorwear === 'hulc') {
    s.armorwear = 'none';
    s.armorsoak = 0;
    s.hulcsoak = 0;
  }
  if (s.ownwega !== true && s.armorwear === 'wega') {
    s.armorwear = 'none';
    s.armorsoak = 0;
    s.wegasoak = 0;
  }
  if (s.ownhandcomp3 === undefined) {
    s.ownhandcomp3 = 0;
  }
  if (s.ownhandcomp1 >= 1) {
    s.complevel = 1;
  }
  if (s.ownhandcomp2 >= 1) {
    s.complevel = 2;
  }
  if (s.ownhandcomp3 >= 1) {
    s.complevel = 3;
  }
  if (s.vol === 1) {
    text(' ');
    masterAudio('volume', 0.1);
    text(' ');
  }
  if (s.vol === 2) {
    text(' ');
    masterAudio('volume', 0.25);
    text(' ');
  }
  if (s.vol === 3) {
    text(' ');
    masterAudio('volume', 0.5);
    text(' ');
  }
  if (s.vol === 4) {
    text(' ');
    masterAudio('volume', 0.75);
    text(' ');
  }
  if (s.vol === 5) {
    text(' ');
    masterAudio('volume', 1);
    text(' ');
  }
  if (s.oldone3 === 7 && s.oldone4 === undefined) {
    text(' ');
    s.oldone4 = 1;
    text(' ');
  }
  if (s.faction.ikaanos.lib === undefined) {
    text(' ');
    s.faction.ikaanos.lib = 30;
    text(' ');
  }
  if (s.faction.rebel.men <= 100 && s.ariafixer !== true) {
    s.faction.rebel.men = 750;
    s.faction.rebel.state = 1;
    s.ariafixer = true;
  }
  if (s.disp_hk === undefined && s.quest_head === 6) {
    text(' ');
    s.quest_head = 99;
    text(' ');
  }
  if (s.ownannex2 === true && s.annexadd === undefined) {
    text('     ');
    s.npc.av201 = { state: -1, actnpc: 200 };
    text('             ');
    s.npc.av202 = { state: -1, actnpc: 201 };
    text('             ');
    s.npc.av203 = { state: -1, actnpc: 202 };
    text('             ');
    s.npc.av204 = { state: -1, actnpc: 203 };
    text('             ');
    s.npc.av205 = { state: -1, actnpc: 204 };
    text('             ');
    s.npc.av206 = { state: -1, actnpc: 205 };
    text('             ');
    s.npc.av207 = { state: -1, actnpc: 206 };
    text('             ');
    s.npc.av208 = { state: -1, actnpc: 207 };
    text('                  ');
    s.npc.av209 = { state: -1, actnpc: 208 };
    text('             ');
    s.npc.av210 = { state: -1, actnpc: 209 };
    text('                  ');
    s.npc.av211 = { state: -1, actnpc: 210 };
    text('                  ');
    s.npc.av212 = { state: -1, actnpc: 211 };
    text('                  ');
    s.npc.av213 = { state: -1, actnpc: 212 };
    text('                  ');
    s.npc.av214 = { state: -1, actnpc: 213 };
    text('                  ');
    s.npc.av215 = { state: -1, actnpc: 214 };
    text('                  ');
    s.npc.av216 = { state: -1, actnpc: 215 };
    text('                      ');
    s.npc.av217 = { state: -1, actnpc: 216 };
    text('                      ');
    s.npc.av218 = { state: -1, actnpc: 217 };
    text('                      ');
    s.npc.av219 = { state: -1, actnpc: 218 };
    text('                      ');
    s.npc.av220 = { state: -1, actnpc: 219 };
    text('                        ');
    s.npc.av221 = { state: -1, actnpc: 220 };
    text('                        ');
    s.npc.av222 = { state: -1, actnpc: 221 };
    text('                        ');
    s.npc.av223 = { state: -1, actnpc: 222 };
    text('                        ');
    s.npc.av224 = { state: -1, actnpc: 223 };
    text('                        ');
    s.npc.av225 = { state: -1, actnpc: 224 };
    text('                        ');
    s.npc.av226 = { state: -1, actnpc: 225 };
    text('                        ');
    s.npc.av227 = { state: -1, actnpc: 226 };
    text('                   ');
    s.npc.av228 = { state: -1, actnpc: 227 };
    text('                ');
    s.annexadd = true;
    text(' ');
  }
}
