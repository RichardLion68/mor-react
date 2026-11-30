// Migrated from Twine passage "Chargain" (tags: nobr).
import { html, include, random, s, t, text } from '../../api';

export const meta = { name: 'Chargain', tags: ['nobr'] };

export default function p_Chargain() {
  if (s.mctraitcraft === 99) {
    t.goodies = true;
    delete s.mctraitcraft;
  }
  if (t.goodies === true) {
    text(' ');
    s.take = 1;
    text('  ');
    s.textile += 100;
    text(' ');
    s.wood += 200;
    text(' ');
    s.steel += 200;
    text(' ');
    s.swag += 150;
    text(' ');
  }
  if (s.backsold === 1) {
    html('<br>');
    s.take = 1;
    s.a556 += 200;
    s.ownautorifle += 1;
    s.ownslcombat += 2;
    s.owncombat = true;
    s.combatsoak = 21;
    if (s.back_sold === 1) {
      text('        \t \t');
      s.mybattles = 10;
      text('         \t');
      s.mckilled = 5;
      text('         ');
    }
    if (s.back_sold === 2) {
      text('        \t \t');
      s.mybattles = 40;
      text('         \t');
      s.mckilled = 25;
      text('         ');
    }
    if (s.back_sold === 3) {
      text('        \t \t');
      s.mybattles = 150;
      text('         \t');
      s.mckilled = 50;
      text('         ');
    }
    delete s.backsold;
  }
  text(' ');
  if (s.backdoc === 1) {
    text(' ');
    s.take = 1;
    text('  ');
    s.ownstimb += 40;
    text(' ');
    s.owndoctor += 10;
    text(' ');
    delete s.backdoc;
    text(' ');
  }
  text(' ');
  if (s.sawhospital === undefined && s.back_doc >= 3) {
    text(' ');
    s.sawhospital = 2;
    text(' ');
    s.maxdoc = 6;
    text(' ');
    s.maxnurse = 10;
    text(' ');
    s.docrep = 150;
    text(' ');
    s.docdays = 612;
    text(' ');
    s.docmctitle = 1;
    text(' ');
    s.doccash = random(9000000, 15000000);
    text(' ');
  }
  text('  ');
  if (s.backslave2 >= 0) {
    text(' ');
    if (s.back_slave === 1) {
      text(' ');
      s.auxp = 100;
      text(' ');
      s.finau = 15;
      text(' ');
    }
    text(' ');
    if (s.back_slave === 2) {
      text(' ');
      s.auxp = 250;
      text(' ');
      s.finau = 25;
      text(' ');
    }
    text(' ');
    if (s.back_slave === 3) {
      text(' ');
      s.auxp = 500;
      text(' ');
      s.finau = 35;
      text(' ');
    }
    text(' ');
    delete s.backslave2;
    text(' ');
  }
  text('   ');
  if (s.backslave === 1) {
    html('<br><br>');
    t.outadd = 212;
    include('IncludeSlave');
    text(' ');
    s.ownadora = true;
    text(' ');
    s.take = 1;
    text(' ');
    delete s.backslave;
    text(' ');
  }
  text('  ');
  if (s.ownclea === 1) {
    html('<br><br>');
    t.outadd = 39;
    include('IncludeSlave');
    text(' ');
    s.take = 1;
    text(' ');
    s.ownclea = 2;
    text(' ');
  }
  text(' ');
  if (s.owcoil >= 1) {
    text(' ');
    s.take = 1;
    text(' ');
    s.owncoil += 1;
    text(' ');
    s.acoil += 100;
    text(' ');
    delete s.owcoil;
    text('  ');
  }
  text(' ');
  if (s.owgs >= 1) {
    text(' ');
    s.take = 1;
    text('  ');
    s.owngsword += 1;
    text(' ');
    delete s.owgs;
    text(' ');
  }
  text(' ');
  if (s.owdur >= 1) {
    text(' ');
    s.take = 1;
    text('  ');
    s.ownduraplate = true;
    text(' ');
    s.durasoak = 35;
    text(' ');
    delete s.owdur;
    text(' ');
  }
  text(' ');
  if (s.owbooks >= 1) {
    text(' ');
    s.take = 1;
    text(' ');
    s.acabook1 = 1;
    text(' ');
    s.chembook1 = 1;
    text(' ');
    s.techbook1 = 1;
    text(' ');
    s.manibook1 = 1;
    text(' ');
    s.bondbook1 = 1;
    text(' ');
    s.craftbook1 = 1;
    text(' ');
    s.acabook2 = 1;
    text(' ');
    s.chembook2 = 1;
    text(' ');
    s.techbook2 = 1;
    text(' ');
    s.manibook2 = 1;
    text(' ');
    s.bondbook2 = 1;
    text(' ');
    s.craftbook2 = 1;
    text(' ');
    s.acabook3 = 1;
    text(' ');
    s.chembook3 = 1;
    text(' ');
    s.techbook3 = 1;
    text(' ');
    s.manibook3 = 1;
    text(' ');
    s.bondbook3 = 1;
    text(' ');
    delete s.owbooks;
    text(' ');
  }
  text(' ');
  if (s.starep === true) {
    text(' ');
    s.faction.ikaanos.standing += 5;
    text(' ');
    delete s.starep;
    text(' ');
  }
  text(' ');
  if (s.mctraitmentor >= 60 && s.mencheck === undefined) {
    text(' ');
    s.trained = -1;
    text(' ');
    s.lessons = -1;
    text(' ');
    s.mencheck = true;
    text(' ');
  }
  text(' ');
  if (s.owntav >= 100) {
    text(' ');
    s.mch.yardslot7.type = 14;
    text(' ');
    delete s.owntav;
    text(' ');
  }
  text(' ');
  if (s.kingpin === true) {
    text(' ');
    s.faction.bandit.standing = 15;
    text(' ');
    s.faction.mob.standing = 4;
    text(' ');
    s.knowunder = true;
    text(' ');
    delete s.kingpin;
    text(' ');
  }
  text(' ');
  if (s.ownold >= 100) {
    text(' ');
    s.aenergy += 5000;
    text(' ');
    delete s.ownold;
    text(' ');
  }
  text(' ');
  if (s.hulco >= 100) {
    text(' ');
    s.ownhulc = true;
    text(' ');
    s.hulcsoak = 50;
    text(' ');
    delete s.hulco;
    text(' ');
  }
  text(' ');
  if (s.ownchems >= 100) {
    text(' ');
    s.ownstimb += 15;
    text(' ');
    s.ownstima += 5;
    text(' ');
    s.owndoctor += 3;
    text(' ');
    s.ownbreaker += 1;
    text(' ');
    s.ownneura += 1;
    text(' ');
    delete s.ownchems;
    text(' ');
  }
  text(' ');
  if (s.mctraitgod === 99) {
    text(' ');
    s.ownmal += 1;
    text(' ');
    s.mctraitgod = 100;
    text(' ');
    s.mcrel.faith = 5;
    text(' ');
    s.mcrel.faithn = 'Catholic';
    text(' ');
    s.mcrel.devotion = 110;
    text(' ');
    s.faction.christian.standing = 5;
    text(' ');
  }
  text(' ');
  if (s.mctraitviking === 99) {
    text(' ');
    s.mctraitviking = 100;
    text(' ');
    s.mcrel.faith = 4;
    text(' ');
    s.mcrel.faithn = 'Aesir';
    text(' ');
    s.mcrel.devotion = 110;
    text(' ');
    s.faction.viking.standing = 7;
    text(' ');
    s.ownhaxe += 1;
    text(' ');
  }
  text(' ');
  if (s.mcfam === 100) {
    text(' ');
    if (s.wifename === undefined) {
      s.wifename = 'Belle';
    }
    text(' ');
    if (s.dauname === undefined) {
      s.dauname = 'Holly';
    }
    text(' ');
    if (s.sonname === undefined) {
      s.sonname = 'John';
    }
    text(' ');
    s.addfam = true;
    text(' ');
    s.daunames = s.dauname + "'s";
    text(' ');
    s.sonnames = s.sonname + "'s";
    text(' ');
    t.testadd = s.addfam;
    text('  ');
    t.outadd = 134;
    text(' ');
    include('IncludeSlave');
    text(' ');
    include('Boy');
    text(' ');
    include('Girl');
    text(' ');
    if (s.mctraitgod >= 100) {
      s.npc.av36.traitrel = 5;
      s.npc.av37.traitrel = 5;
    }
    text(' ');
    if (s.mctraitviking >= 100) {
      s.npc.av36.traitrel = 4;
      s.npc.av37.traitrel = 4;
    }
    text(' ');
    s.addnpc = 36;
    text(' ');
    t.npc = s.npc.av36;
    text(' ');
    include('AddNpc');
    text(' ');
    s.addnpc = 37;
    text(' ');
    t.npc = s.npc.av37;
    text(' ');
    include('AddNpc');
    text('     ');
    s.npc.av36.mother = s.wifename;
    text('     ');
    s.npc.av37.mother = s.wifename;
    text(' ');
    delete s.addnpc;
    text(' ');
    delete s.wifename;
    text(' ');
    delete s.dauname;
    text(' ');
    delete s.sonname;
    text(' ');
    delete s.daunames;
    text(' ');
    delete s.sonnames;
    text(' ');
    delete s.addfam;
    text(' ');
    delete s.mcfam;
    text(' ');
  }
}
