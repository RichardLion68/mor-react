// Migrated from Twine passage "FirstChecker" (tags: nobr).
import { random, s, t, text, values } from '../../api';

export const meta = { name: 'FirstChecker', tags: ['nobr'] };

export default function p_FirstChecker() {
  if (s.raistate === undefined) {
    text(' ');
    s.raien1 = 1;
    text(' ');
    s.raien2 = 1;
    text(' ');
    s.raien3 = 1;
    text(' ');
    s.raien4 = 1;
    text(' ');
    s.raien5 = 1;
    text(' ');
    s.raien6 = 1;
    text(' ');
    s.raistate = 1;
    text(' ');
  }
  s.nogroups = true;
  s.watertravel = true;
  s.setsalary = true;
  if (s.owngsword === undefined) {
    text(' ');
    s.owngsword = 0;
    text(' ');
    s.ownprifle = 0;
    text(' ');
    s.own50c = 0;
    text(' ');
    s.owngrenade = 0;
    text(' ');
    s.ownhaxe = 0;
    text(' ');
  }
  if (s.osbal === undefined) {
    text(' ');
    s.osbal = 0;
    text(' ');
    s.osinf = 0;
    text(' ');
  }
  if (s.budman === undefined) {
    s.budman = 5;
  }
  if (s.ownbreaker === undefined || s.ownbreaker === null) {
    s.ownbreaker = 0;
  }
  if (s.ownstealth === undefined) {
    text(' ');
    s.ownstealth = false;
    text(' ');
    s.stealthsoak = 0;
    text(' ');
    s.ownslstealth = 0;
    text(' ');
  }
  if (s.foodprice === undefined) {
    s.foodprice = 4;
  }
  if (s.pq === undefined) {
    s.pq = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
  }
  if (s.hunt_avon === undefined) {
    s.hunt_avon = 5;
  }
  if (s.darkhigh === undefined) {
    s.darkhigh = 1;
  }
  if (s.fearpoints === undefined) {
    s.fearpoints = 5;
  }
  if (s.hunt_cora === undefined) {
    s.hunt_cora = 8;
  }
  if (s.foodlimit === undefined) {
    s.foodlimit = [1000, 1000, 1000, 5000];
  }
  if (s.followers === undefined) {
    s.followers = 0;
  }
  if (s.nanites === undefined) {
    text(' ');
    s.nanites = 0;
    text(' ');
    s.gpow = 0;
    text(' ');
    s.injectors = 0;
    text(' ');
    s.pcores = 0;
    text(' ');
  }
  if (s.ownbanedung === undefined) {
    text(' ');
    s.ownbanedung = 0;
    text(' ');
    s.ownwaki = 0;
    text(' ');
    s.ownspear = 0;
    text(' ');
    s.wroolpack1 = 1;
    text(' ');
    s.wroolpack2 = 1;
    text(' ');
  }
  if (s.a50 === undefined) {
    s.a50 = 0;
  }
  if (s.back === undefined) {
    s.back = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  }
  if (s.pq === undefined) {
    s.pq = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
  }
  if (s.hunt_avon === undefined) {
    s.hunt_avon = 5;
  }
  if (s.darkhigh === undefined) {
    s.darkhigh = 1;
  }
  if (s.craftbook1 === undefined) {
    s.craftbook1 = 0;
    s.craftbook2 = 0;
    s.craftbook3 = 0;
    s.craftbook4 = 0;
  }
  if (s.craftbook5 === undefined) {
    s.acabook5 = 0;
    s.chembook5 = 0;
    s.techbook5 = 0;
    s.manibook5 = 0;
    s.bondbook5 = 0;
    s.craftbook5 = 0;
  }
  if (s.ownaplug1 === undefined) {
    s.ownaplug1 = 0;
    s.ownaplug2 = 0;
    s.ownaplug3 = 0;
  }
  if (s.owneden === undefined) {
    s.owneden = 0;
  }
  if (s.ownlake === undefined) {
    s.ownlake = 0;
  }
  if (s.ownhulc === undefined) {
    text(' ');
    s.ownhulc = 0;
    text(' ');
    s.hulcsoak = 0;
    text(' ');
    s.ownslhulc = 0;
    text(' ');
    s.ownhulcparts = 0;
    text(' ');
    s.hulcmaxsoak = 50;
    text(' ');
    s.remhulc = 32;
    text(' ');
    s.ownneura = 0;
    text(' ');
    s.owngateart = 0;
    text(' ');
    s.ownhaze = 0;
    text(' ');
  }
  if (s.owngl === undefined) {
    text(' ');
    s.owngl = 0;
    text(' ');
    s.owngrenade = 0;
    text(' ');
    s.agl = 0;
    text(' ');
  }
  if (s.spherehp === undefined) {
    s.spherehp = 920;
  }
  if (s.ownfelani === undefined) {
    s.ownfelani = 0;
  }
  if (s.partiesheld === undefined) {
    s.partiesheld = 0;
  }
  if (s.ownmal === undefined) {
    s.ownmal = 0;
    s.ownminigun = 0;
  }
  if (s.owndoctor === undefined) {
    s.owndoctor = 0;
  }
  if (s.ownshrine === undefined) {
    s.ownshrine = 0;
  }
  if (s.prayers === undefined) {
    s.prayers = 0;
  }
  if (s.pcores === undefined) {
    s.pcores = 0;
  }
  if (s.plimp === undefined) {
    s.plimp = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    if (s.himplant >= 1) {
      s.plimp[0] = s.himplant;
    }
  }
  if (s.velve === undefined) {
    s.velve = [0, 0, 15, 0, 15, 0, 25, 5, 12, 0, 0, 0, 0, 0, 0, 0];
  }
  if (s.nanny === undefined) {
    s.nanny = 0;
  }
  if (s.satslaves === undefined) {
    text(' ');
    s.satslaves = 25;
    text(' ');
    s.sats = { male: 25, fem: 25, crystal: 25, watery: 25, global: 25 };
    text(' ');
  }
  if (s.anta1 === undefined) {
    text(' ');
    s.anta1 = { state: 0, power: 50, loc: 3, gold: 213 };
    text(' ');
  }
  if (s.taken === undefined) {
    text(' ');
    s.taken = {
      slot1: { state: 0, name: 'Lovisa', age: 18, will: 50, comb: 45, wear: 5, body: 1 },
      slot2: { state: 0, name: 'Lovisa', age: 18, will: 50, comb: 45, wear: 5, body: 1 },
      slot3: { state: 0, name: 'Lovisa', age: 18, will: 50, comb: 45, wear: 5, body: 1 },
      slot4: { state: 0, name: 'Lovisa', age: 18, will: 50, comb: 45, wear: 5, body: 1 },
      slot5: { state: 0, name: 'Lovisa', age: 18, will: 50, comb: 45, wear: 5, body: 1 },
      slot6: { state: 0, name: 'Lovisa', age: 18, will: 50, comb: 45, wear: 5, body: 1 },
    };
    text(' ');
  }
  if (s.mcrel === undefined) {
    text(' ');
    s.mcrel = { faith: 0, devotion: 20, extra: 0, faithn: 'Atheism' };
    text(' ');
  }
  if (s.ownsofa1 === undefined) {
    text(' ');
    s.ownsofa1 = 0;
    text(' ');
    s.ownsofa2 = 0;
    text(' ');
    s.ownbed1 = 0;
    text(' ');
    s.ownbed2 = 0;
    text(' ');
    s.ownshelf = 0;
    text(' ');
    s.owngchair = 0;
    text(' ');
    s.owndinnerset = 0;
    text(' ');
    s.ownaeryn = 0;
    text(' ');
    s.ownprerug = 0;
    text(' ');
    s.owndesk = 0;
    text(' ');
  }
  if (s.graveyard === undefined) {
    text(' ');
    s.graveyard = [];
    text(' ');
  }
  if (s.gr1 === undefined) {
    text(' ');
    for (t.chg of values(s.npc)) {
      text(' ');
      if (t.chg.state >= 0) {
        text(' ');
        if (t.chg.group1 === undefined) {
          t.chg.group1 = 0;
        }
        text(' ');
        if (t.chg.group2 === undefined) {
          t.chg.group2 = 0;
        }
        text(' ');
        if (t.chg.group3 === undefined) {
          t.chg.group3 = 0;
        }
        text(' ');
        if (t.chg.group4 === undefined) {
          t.chg.group4 = 0;
        }
        text(' ');
        if (t.chg.group5 === undefined) {
          t.chg.group5 = 0;
        }
        text(' ');
        if (t.chg.group6 === undefined) {
          t.chg.group6 = 0;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.gr1 = { name: 'Group 1', state: 0, p1: -1, p2: -1, p3: -1, p4: -1 };
    text(' ');
    s.gr2 = { name: 'Group 2', state: 0, p1: -1, p2: -1, p3: -1, p4: -1 };
    text(' ');
    s.gr3 = { name: 'Group 3', state: 0, p1: -1, p2: -1, p3: -1, p4: -1 };
    text(' ');
    s.gr4 = { name: 'Group 4', state: 0, p1: -1, p2: -1, p3: -1, p4: -1 };
    text(' ');
    s.gr5 = { name: 'Group 5', state: 0, p1: -1, p2: -1, p3: -1, p4: -1 };
    text(' ');
    s.gr6 = { name: 'Group 6', state: 0, p1: -1, p2: -1, p3: -1, p4: -1 };
    text(' ');
  }
  if (s.gswordcap === undefined) {
    s.gswordcap = 2200;
  }
  if (s.stimcapb === undefined) {
    s.stimcapb = 42050;
  }
  if (s.stimcapa === undefined) {
    s.stimcapa = 22320;
  }
  if (s.autoriflecap === undefined) {
    text(' ');
    s.knifecap = 6502;
    text(' ');
    s.swordcap = 5000;
    text(' ');
    s.wakicap = 4300;
    text(' ');
    s.gswordcap = 2000;
    text(' ');
    s.katanacap = 3000;
    text(' ');
    s.spearcap = 4000;
    text(' ');
    s.crossbowcap = 4000;
    text(' ');
    s.pistolcap = 7400;
    text(' ');
    s.shotguncap = 6000;
    text(' ');
    s.priflecap = 8600;
    text(' ');
    s.riflecap = 9800;
    text(' ');
    s.autoriflecap = 6050;
    text(' ');
    s.coilcap = 3400;
    text(' ');
    s.plasmacap = 4600;
    text(' ');
    s.rifle50cap = 4700;
    text(' ');
    s.glcap = 3000;
    text(' ');
    s.magstock = random(3400, 4000);
    text(' ');
  }
  if (s.badfester === undefined && s.ver >= 10830) {
    text(' ');
    s.badfester = 0;
    text('  ');
    s.purefester = 0;
    text('  ');
    s.freedomfester = 0;
    text('  ');
    s.corfester = 0;
    text('  ');
    s.workfester = 0;
    text('  ');
    s.hardfester = 0;
    text('  ');
    s.goodfester = 0;
    text('  ');
    s.repairfester = 20;
    text('  ');
  }
  if (s.nursery === undefined && s.ver >= 10830) {
    text(' ');
    s.nursery = {
      slot1: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot2: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot3: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot4: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot5: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot6: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot7: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot8: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot9: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot10: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot11: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot12: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot13: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot14: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot15: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot16: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot17: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
      slot18: {
        state: 0,
        name: 'Child',
        sex: 0,
        smart: 50,
        phys: 50,
        beauty: 50,
        nimble: 50,
        dis: 0,
        mother: 'Girl',
        father: 'Someone',
      },
    };
    text(' ');
  }
  if (s.faction === undefined) {
    text(' ');
    s.faction = {
      mc: {
        state: 1,
        men: 5,
        civil: 5,
        power: 15,
        focus: 1,
        money: s.cash,
        leader: '$pcLastName',
        other: 1,
        standing: 100,
        buspow: 0,
      },
      viking: {
        state: 1,
        men: 550,
        power: 150,
        focus: 1,
        money: 600000,
        leader: 'Jarl Hjalmarsson',
        other: 1,
        standing: 0,
        standfill: 0,
      },
      kymanto: {
        state: 1,
        men: 461,
        power: 350,
        focus: 4,
        money: 54326000,
        leader: 'Mr. Kiduro',
        other: 2,
        standing: s.disp_kym,
        standfill: 0,
      },
      cyker: {
        state: 1,
        men: 1259,
        power: 900,
        focus: 2,
        money: 691240000,
        leader: 'Kalmani Cyker',
        other: 3,
        standing: 0,
        standfill: 0,
      },
      bel: {
        state: 1,
        men: 2201,
        power: 1200,
        focus: 0,
        money: 124006000,
        leader: 'The Baron',
        other: 4,
        standing: 0,
        standfill: 0,
      },
      ter: {
        state: 1,
        men: 219,
        power: 427,
        focus: 7,
        other: 5,
        money: 789229000,
        leader: 'The council',
        standing: 0,
        standfill: 0,
      },
      preacher: {
        state: 1,
        men: 49,
        power: 42,
        focus: 0,
        other: 3,
        money: 60000,
        leader: 'The Preacher',
        standing: 5,
        standfill: 0,
      },
      bandit: {
        state: 1,
        men: 12050,
        power: 2200,
        focus: 5,
        other: 3,
        money: 0,
        leader: 'Anarchy',
        standing: 0,
        standfill: 0,
      },
      muslim: {
        state: 1,
        men: 650,
        power: 400,
        focus: 3,
        other: 3,
        money: 6012000,
        leader: 'Amir al-Balawi',
        standing: 0,
        standfill: 0,
      },
      christian: {
        state: 1,
        men: 62,
        power: 149,
        focus: 2,
        other: 3,
        money: 1245000,
        leader: 'The Three Wise',
        standing: 0,
        standfill: 0,
      },
      elder: {
        state: 1,
        men: 22050,
        power: 8200,
        focus: 0,
        other: 3,
        money: 67931800,
        leader: 'King David VIII',
        standing: 0,
        standfill: 0,
      },
      moon: {
        state: 1,
        men: 950,
        power: 10200,
        focus: 3,
        other: 3,
        money: 601250000,
        leader: 'H.P. Swanson',
        standing: 0,
        standfill: 0,
      },
      ikaanos: {
        state: 1,
        control: 40,
        corruption: 40,
        prosp: 40,
        men: 13400,
        marines: 900,
        blackies: 150,
        power: 22000,
        focus: 3,
        other: 3,
        money: 5504453000,
        leader: 'The Chancellor',
        standing: 2,
        standfill: 0,
      },
      rebel: {
        state: 1,
        men: 1200,
        power: 1200,
        focus: 1,
        other: 3,
        money: 7900,
        leader: 'The Swallow',
        standing: 5,
        standfill: 0,
      },
      warlord1: {
        state: 1,
        men: 10,
        power: 25,
        focus: 1,
        other: 3,
        money: 600,
        leader: 'Major Valkess',
        standing: 0,
        standfill: 0,
      },
      warlord2: {
        state: 1,
        men: 400,
        power: 277,
        focus: 1,
        other: 3,
        money: 116000,
        leader: 'Grim Lazarus',
        standing: 0,
        standfill: 0,
      },
      warlord3: {
        state: 1,
        men: 160,
        power: 96,
        focus: 1,
        other: 3,
        money: 55000,
        leader: 'Ugund Beria',
        standing: 0,
        standfill: 0,
      },
      russian: {
        state: 1,
        men: 350,
        power: 127,
        focus: 2,
        other: 5,
        money: 82900,
        leader: 'Ivan Volkov',
        standing: 0,
        standfill: 0,
      },
      raikan: {
        state: 1,
        men: 65,
        power: 47,
        focus: 2,
        other: 5,
        money: 78420,
        leader: 'Nippon-koku',
        standing: 0,
        standfill: 0,
      },
      mob: {
        state: 1,
        men: 265,
        power: 347,
        focus: 5,
        other: 5,
        money: 76784200,
        leader: 'Don Carozza',
        standing: 0,
        standfill: 0,
      },
      redtide: {
        state: 1,
        men: 1265,
        power: 447,
        focus: 4,
        other: 5,
        money: 674200,
        leader: 'Randy Courger',
        standing: 0,
        standfill: 0,
      },
    };
    text(' ');
  }
  if (s.faction.his === undefined) {
    text(' ');
    s.faction.his = {
      state: 1,
      men: 145,
      power: 1500,
      focus: 8,
      money: 14778540,
      leader: 'The Grandmaster',
      other: 1,
      standing: 0,
      standfill: 0,
    };
    text(' ');
    s.libuse = 0;
    text(' ');
    s.ciguse = 0;
    text(' ');
    s.hisactions = 0;
    text(' ');
  }
  if (s.faction.red === undefined) {
    text(' ');
    s.faction.red = {
      state: 1,
      men: 14,
      power: 1520,
      focus: 9,
      money: 48540,
      leader: 'Mr. Earnshaw',
      other: 0,
      standing: 0,
      standfill: 0,
    };
    text(' ');
  }
  if (s.facen === undefined) {
    text(' ');
    s.facen = {
      e1: 0,
      e2: 0,
      e3: 0,
      e4: 0,
      e5: 0,
      e6: 0,
      e7: 0,
      e8: 0,
      e9: 0,
      e10: 0,
      e11: 0,
      e12: 0,
      e13: 0,
      e14: 0,
      e15: 0,
      e16: 0,
      e17: 0,
    };
    text(' ');
  }
  if (s.inve === undefined) {
    text(' ');
    s.inve = {
      orph: { money: 0, main: 0, sec: 0, three: 0, four: 0, standing: 0, yield: 0 },
      harg: { money: 0, main: 0, sec: 0, three: 0, four: 0, standing: 0, yield: 0 },
    };
    text(' ');
  }
  if (s.inve.bura === undefined) {
    text(' ');
    s.inve.bura = { money: 0, main: 0, sec: 0, three: 0, four: 0, storage: 0, standing: 0, yield: 0, soldiers: 0 };
    text(' ');
  }
  if (s.inve.kira === undefined) {
    text(' ');
    s.inve.kira = { money: 0, main: 0, sec: 0, three: 0, four: 0, storage: 0, standing: 0, yield: 0, soldiers: 0 };
    text(' ');
  }
  if (s.worldstart === 1) {
    text(' ');
    s.faction.ikaanos.control = 5;
    text(' ');
    s.faction.ikaanos.prosp = 5;
    text(' ');
    s.connectcap = 554312;
    text(' ');
    s.woodcap = 1095094;
    text(' ');
    s.steelcap = 950011;
    text(' ');
    s.duracap = 9501;
    text(' ');
    s.pcorescap = 950;
    text(' ');
    s.remhulc = 3;
    text(' ');
    s.remfusion = 4;
    text(' ');
    s.plstock = random(300, 700);
    text(' ');
    s.magstock = random(600, 1000);
    text(' ');
    s.worldstart = 2;
    text(' ');
  }
}
