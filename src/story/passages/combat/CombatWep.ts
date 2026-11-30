// Migrated from Twine passage "CombatWep".
import { el, hovertip, html, image, imageLink, include, s, show, t, text } from '../../api';

export const meta = { name: 'CombatWep', tags: [] };

export default function p_CombatWep() {
  if (s.firstcheck2 === undefined) {
    text(' ');
    s.ownfists2 = 0;
    text(' ');
    s.ownknife2 = 0;
    text(' ');
    s.ownautorifle2 = 0;
    text(' ');
    s.ownwhipstick2 = 0;
    text(' ');
    s.ownsword2 = 0;
    text(' ');
    s.owncrossbow2 = 0;
    text(' ');
    s.ownpistol2 = 0;
    text(' ');
    s.ownshotgun2 = 0;
    text(' ');
    s.ownrevolver2 = 0;
    text(' ');
    s.owncoil2 = 0;
    text(' ');
    s.ownplasma2 = 0;
    text(' ');
    s.ownstaff2 = 0;
    text(' ');
    s.ownrifle2 = 0;
    text(' ');
    s.ownsledge2 = 0;
    text(' ');
    s.owncoil2 = 0;
    text(' ');
    s.ownplasma2 = 0;
    text(' ');
    s.ownpowerkatana2 = 0;
    text(' ');
    s.owngsword2 = 0;
    text(' ');
    s.ownprifle2 = 0;
    text(' ');
    s.own50c2 = 0;
    text(' ');
    s.owngrenade2 = 0;
    text(' ');
    s.firstcheck2 = 1;
    text(' ');
  }
  text(' ');
  if (s.firstcheck2 === 1) {
    text(' ');
    s.ownwaki2 = 0;
    text(' ');
    s.ownspear2 = 0;
    text(' ');
    s.firstcheck2 = 2;
    text(' ');
  }
  text(' ');
  if (s.firstcheck2 === 2) {
    text(' ');
    s.ownfists2 = 0;
    text(' ');
    s.firstcheck2 = 3;
    text(' ');
  }
  text(' ');
  if (s.firstcheck2 === 3) {
    text(' ');
    s.owngl2 = 0;
    text(' ');
    s.firstcheck2 = 4;
    text(' ');
  }
  text(' ');
  if (s.firstcheck2 === 4) {
    text(' ');
    s.owncyber2 = 0;
    text(' ');
    s.firstcheck2 = 5;
    text(' ');
  }
  text(' ');
  if (s.firstcheck2 === 5) {
    text(' ');
    s.ownmal2 = 0;
    text(' ');
    s.ownminigun2 = 0;
    text(' ');
    s.firstcheck2 = 6;
    text(' ');
  }
  text(' ');
  if (s.firstcheck2 === 6) {
    text(' ');
    s.owngaxe2 = 0;
    text(' ');
    s.owniceblade2 = 0;
    text(' ');
    s.ownneme2 = 0;
    text(' ');
    s.firstcheck2 = 7;
    text(' ');
  }
  text(' ');
  if (s.firstcheck2 === 7) {
    text(' ');
    s.ownazuk2 = 0;
    text(' ');
    s.firstcheck2 = 8;
    text(' ');
  }
  text(' ');
  if (s.firstcheck2 === 8) {
    text(' ');
    s.ownr552 = 0;
    text(' ');
    s.firstcheck2 = 9;
    text(' ');
  }
  text(' ');
  if (s.fav === true) {
    text(' ');
    t.ownfists = s.ownfists2;
    text(' ');
    t.ownwhipstick = s.ownwhipstick2;
    text(' ');
    t.ownknife = s.ownknife2;
    text(' ');
    t.ownsword = s.ownsword2;
    text(' ');
    t.ownstaff = s.ownstaff2;
    text(' ');
    t.ownsledge = s.ownsledge2;
    text(' ');
    t.owncrossbow = s.owncrossbow2;
    text(' ');
    t.ownpistol = s.ownpistol2;
    text(' ');
    t.ownrifle = s.ownrifle2;
    text(' ');
    t.ownshotgun = s.ownshotgun2;
    text(' ');
    t.ownautorifle = s.ownautorifle2;
    text(' ');
    t.ownrevolver = s.ownrevolver2;
    text(' ');
    t.ownplasma = s.ownplasma2;
    text(' ');
    t.owncoil = s.owncoil2;
    text(' ');
    t.ownpowerkatana = s.ownpowerkatana2;
    text(' ');
    t.owngsword = s.owngsword2;
    text(' ');
    t.ownprifle = s.ownprifle2;
    text(' ');
    t.own50c = s.own50c2;
    text(' ');
    t.ownwaki = s.ownwaki2;
    text(' ');
    t.ownspear = s.ownspear2;
    text(' ');
    t.owngl = s.owngl2;
    text(' ');
    t.owncyber = s.owncyber2;
    text(' ');
    t.ownminigun = s.ownminigun2;
    text(' ');
    t.ownmal = s.ownmal2;
    text(' ');
    t.ownneme = s.ownneme2;
    text(' ');
    t.owniceblade = s.owniceblade2;
    text(' ');
    t.owngaxe = s.owngaxe2;
    text(' ');
    t.ownazuk = s.ownazuk2;
    text(' ');
    t.ownr55 = s.ownr552;
    text(' ');
  } else {
    text(' ');
    t.ownfists = 1;
    text(' ');
    t.ownwhipstick = s.ownwhipstick;
    text(' ');
    t.ownknife = s.ownknife;
    text(' ');
    t.ownsword = s.ownsword;
    text(' ');
    t.ownstaff = s.ownstaff;
    text(' ');
    t.ownsledge = s.ownsledge;
    text(' ');
    t.owncrossbow = s.owncrossbow;
    text(' ');
    t.ownpistol = s.ownpistol;
    text(' ');
    t.ownrifle = s.ownrifle;
    text(' ');
    t.ownshotgun = s.ownshotgun;
    text(' ');
    t.ownautorifle = s.ownautorifle;
    text(' ');
    t.ownrevolver = s.ownrevolver;
    text(' ');
    t.ownplasma = s.ownplasma;
    text(' ');
    t.owncoil = s.owncoil;
    text(' ');
    t.ownpowerkatana = s.ownpowerkatana;
    text(' ');
    t.owngsword = s.owngsword;
    text(' ');
    t.ownprifle = s.ownprifle;
    text(' ');
    t.own50c = s.own50c;
    text(' ');
    t.ownwaki = s.ownwaki;
    text(' ');
    t.ownspear = s.ownspear;
    text(' ');
    t.owngl = s.owngl;
    text(' ');
    t.owncyber = s.owncyber;
    text(' ');
    t.ownminigun = s.ownminigun;
    text(' ');
    t.ownmal = s.ownmal;
    text(' ');
    t.ownneme = s.ownneme;
    text(' ');
    t.owniceblade = s.owniceblade;
    text(' ');
    t.owngaxe = s.owngaxe;
    text(' ');
    t.ownazuk = s.ownazuk;
    text(' ');
    t.ownr55 = s.ownr55;
    text(' ');
  }
  text(' ');
  if (s.round <= 5) {
    if (
      s.activeweapon === 'fists' &&
      t.ownwhipstick === 0 &&
      t.ownknife === 0 &&
      t.ownsword === 0 &&
      t.ownstaff === 0 &&
      t.ownsledge === 0 &&
      t.owncrossbow === 0 &&
      t.ownpistol === 0 &&
      t.ownrifle === 0 &&
      t.ownshotgun === 0 &&
      t.ownautorifle === 0 &&
      t.ownrevolver <= 0 &&
      t.ownplasma === 0 &&
      t.owncoil === 0 &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'whipstick' &&
      t.ownknife === 0 &&
      t.ownsword === 0 &&
      t.ownstaff === 0 &&
      t.ownsledge === 0 &&
      t.owncrossbow === 0 &&
      t.ownpistol === 0 &&
      t.ownrifle === 0 &&
      t.ownshotgun === 0 &&
      t.ownautorifle === 0 &&
      t.ownrevolver <= 0 &&
      t.ownplasma === 0 &&
      t.owncoil === 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'knife' &&
      t.ownsword === 0 &&
      t.ownstaff === 0 &&
      t.ownsledge === 0 &&
      t.owncrossbow === 0 &&
      t.ownpistol === 0 &&
      t.ownrifle === 0 &&
      t.ownshotgun === 0 &&
      t.ownautorifle === 0 &&
      t.ownrevolver <= 0 &&
      t.ownplasma === 0 &&
      t.owncoil === 0 &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'sword' &&
      t.ownstaff === 0 &&
      t.ownsledge === 0 &&
      t.owncrossbow === 0 &&
      t.ownpistol === 0 &&
      t.ownrifle === 0 &&
      t.ownshotgun === 0 &&
      t.ownautorifle === 0 &&
      t.ownrevolver <= 0 &&
      t.ownplasma === 0 &&
      t.owncoil === 0 &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'staff' &&
      t.ownsledge === 0 &&
      t.owncrossbow === 0 &&
      t.ownpistol === 0 &&
      t.ownrifle === 0 &&
      t.ownshotgun === 0 &&
      t.ownautorifle === 0 &&
      t.ownrevolver <= 0 &&
      t.ownplasma === 0 &&
      t.owncoil === 0 &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'sledge' &&
      t.owncrossbow === 0 &&
      t.ownpistol === 0 &&
      t.ownrifle === 0 &&
      t.ownshotgun === 0 &&
      t.ownautorifle === 0 &&
      t.ownrevolver <= 0 &&
      t.ownplasma === 0 &&
      t.owncoil === 0 &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'crossbow' &&
      t.ownpistol === 0 &&
      t.ownrifle === 0 &&
      t.ownshotgun === 0 &&
      t.ownautorifle === 0 &&
      t.ownrevolver <= 0 &&
      t.ownplasma === 0 &&
      t.owncoil === 0 &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'pistol' &&
      t.ownrifle === 0 &&
      t.ownshotgun === 0 &&
      t.ownautorifle === 0 &&
      t.ownrevolver <= 0 &&
      t.ownplasma === 0 &&
      t.owncoil === 0 &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'rifle' &&
      t.ownshotgun === 0 &&
      t.ownautorifle === 0 &&
      t.ownrevolver <= 0 &&
      t.ownplasma === 0 &&
      t.owncoil === 0 &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'shotgun' &&
      t.ownautorifle === 0 &&
      t.ownrevolver <= 0 &&
      t.ownplasma === 0 &&
      t.owncoil === 0 &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'automaticrifle' &&
      t.ownrevolver <= 0 &&
      t.ownplasma === 0 &&
      t.owncoil === 0 &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'revolver' &&
      t.ownplasma === 0 &&
      t.owncoil === 0 &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'coil' &&
      t.ownplasma === 0 &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'plasma' &&
      t.ownpowerkatana <= 0 &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'powerkatana' &&
      t.owngsword <= 0 &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'gsword' &&
      t.ownprifle <= 0 &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'prifle' &&
      t.own50c === 0 &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'rifle50' &&
      t.ownwaki === 0 &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'waki' &&
      t.ownspear === 0 &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'spear' &&
      t.owngl === 0 &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'gl' &&
      t.owncyber === 0 &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'cybercannon' &&
      t.ownminigun === 0 &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'minigun' &&
      t.ownmal === 0 &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (
      s.activeweapon === 'mal' &&
      t.ownneme === 0 &&
      t.owniceblade === 0 &&
      t.owngaxe === 0 &&
      t.ownazuk === 0 &&
      t.ownr55 === 0
    ) {
      t.rightend = true;
    }
    if (s.activeweapon === 'neme' && t.owniceblade === 0 && t.owngaxe === 0 && t.ownazuk === 0 && t.ownr55 === 0) {
      t.rightend = true;
    }
    if (s.activeweapon === 'iceblade' && t.owngaxe === 0 && t.ownazuk === 0 && t.ownr55 === 0) {
      t.rightend = true;
    }
    if (s.activeweapon === 'gaxe' && t.ownazuk === 0 && t.ownr55 === 0) {
      t.rightend = true;
    }
    if (s.activeweapon === 'azuk' && t.ownr55 === 0) {
      t.rightend = true;
    }
    if (s.activeweapon === 'r55') {
      t.rightend = true;
    }
    html('<div class="vsmalltex"><br></div>');
    el('center', {}, () => {
      el('b', {}, () => {
        text(' ');
        if (s.round === 1) {
          text(' ');
          if (s.favadd === true) {
            text(' ');
            if (s.activeweapon === 'fists') {
              s.ownfists2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'whipstick') {
              s.ownwhipstick2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'knife') {
              s.ownknife2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'sword') {
              s.ownsword2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'staff') {
              s.ownstaff2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'sledge') {
              s.ownsledge2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'gsword') {
              s.owngsword2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'powerkatana') {
              s.ownpowerkatana2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'pistol') {
              s.ownpistol2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'revolver') {
              s.ownrevolver2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'shotgun') {
              s.ownshotgun2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'crossbow') {
              s.owncrossbow2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'rifle') {
              s.ownrifle2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'prifle') {
              s.ownprifle2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'automaticrifle') {
              s.ownautorifle2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'plasma') {
              s.ownplasma2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'coil') {
              s.owncoil2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'rifle50') {
              s.own50c2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'waki') {
              s.ownwaki2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'spear') {
              s.ownspear2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'gl') {
              s.owngl2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'cybercannon') {
              s.owncyber2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'minigun') {
              s.ownminigun2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'mal') {
              s.ownmal2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'neme') {
              s.ownneme2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'iceblade') {
              s.owniceblade2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'gaxe') {
              s.owngaxe2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'azuk') {
              s.ownazuk2 = 1;
            }
            text(' ');
            if (s.activeweapon === 'r55') {
              s.ownr552 = 1;
            }
            text(' ');
            delete s.favadd;
            text(' ');
          }
          text(' ');
          if (s.favdel === true) {
            text(' ');
            if (s.activeweapon === 'fists') {
              s.ownfists2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'whipstick') {
              s.ownwhipstick2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'knife') {
              s.ownknife2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'sword') {
              s.ownsword2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'staff') {
              s.ownstaff2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'sledge') {
              s.ownsledge2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'gsword') {
              s.owngsword2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'powerkatana') {
              s.ownpowerkatana2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'pistol') {
              s.ownpistol2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'revolver') {
              s.ownrevolver2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'shotgun') {
              s.ownshotgun2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'crossbow') {
              s.owncrossbow2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'rifle') {
              s.ownrifle2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'prifle') {
              s.ownprifle2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'automaticrifle') {
              s.ownautorifle2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'plasma') {
              s.ownplasma2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'coil') {
              s.owncoil2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'rifle50') {
              s.own50c2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'waki') {
              s.ownwaki2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'spear') {
              s.ownspear2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'gl') {
              s.owngl2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'cybercannon') {
              s.owncyber2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'minigun') {
              s.ownminigun2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'mal') {
              s.ownmal2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'neme') {
              s.ownneme2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'iceblade') {
              s.owniceblade2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'gaxe') {
              s.owngaxe2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'azuk') {
              s.ownazuk2 = 0;
            }
            text(' ');
            if (s.activeweapon === 'r55') {
              s.ownr552 = 0;
            }
            text(' ');
            delete s.favdel;
            text(' ');
          }
          text(' ');
          if (s.ownfists2 >= 1 && s.activeweapon === 'fists') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownwhipstick2 >= 1 && s.activeweapon === 'whipstick') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownknife2 >= 1 && s.activeweapon === 'knife') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownsword2 >= 1 && s.activeweapon === 'sword') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownstaff2 >= 1 && s.activeweapon === 'staff') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownsledge2 >= 1 && s.activeweapon === 'sledge') {
            t.alfav = true;
          }
          text(' ');
          if (s.owngsword2 >= 1 && s.activeweapon === 'gsword') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownpowerkatana2 >= 1 && s.activeweapon === 'powerkatana') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownprifle2 >= 1 && s.activeweapon === 'prifle') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownpistol2 >= 1 && s.activeweapon === 'pistol') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownrevolver2 >= 1 && s.activeweapon === 'revolver') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownshotgun2 >= 1 && s.activeweapon === 'shotgun') {
            t.alfav = true;
          }
          text(' ');
          if (s.owncrossbow2 >= 1 && s.activeweapon === 'crossbow') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownrifle2 >= 1 && s.activeweapon === 'rifle') {
            t.alfav = true;
          }
          text(' ');
          if (s.owncoil2 >= 1 && s.activeweapon === 'coil') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownautorifle2 >= 1 && s.activeweapon === 'automaticrifle') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownplasma2 >= 1 && s.activeweapon === 'plasma') {
            t.alfav = true;
          }
          text(' ');
          if (s.own50c2 >= 1 && s.activeweapon === 'rifle50') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownwaki2 >= 1 && s.activeweapon === 'waki') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownspear2 >= 1 && s.activeweapon === 'spear') {
            t.alfav = true;
          }
          text(' ');
          if (s.owngl2 >= 1 && s.activeweapon === 'gl') {
            t.alfav = true;
          }
          text(' ');
          if (s.owncyber2 >= 1 && s.activeweapon === 'cybercannon') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownminigun2 >= 1 && s.activeweapon === 'minigun') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownmal2 >= 1 && s.activeweapon === 'mal') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownneme2 >= 1 && s.activeweapon === 'neme') {
            t.alfav = true;
          }
          text(' ');
          if (s.owniceblade2 >= 1 && s.activeweapon === 'iceblade') {
            t.alfav = true;
          }
          text(' ');
          if (s.owngaxe2 >= 1 && s.activeweapon === 'gaxe') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownazuk2 >= 1 && s.activeweapon === 'azuk') {
            t.alfav = true;
          }
          text(' ');
          if (s.ownr552 >= 1 && s.activeweapon === 'r55') {
            t.alfav = true;
          }
          text(' ');
          if (s.newweapons === true) {
            html(' <strong>PLAYER WEAPONS</strong> ');
          } else {
            el('div', { class: 'bellplaceleft' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  html('<br><br>');
                  if (s.fav !== true) {
                    text(' ');
                    hovertip('view favorites', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/changer3.png', 'NewCombatSimulator', () => {
                        s.fav = true;
                      });
                      text(' ');
                    });
                    text(' ');
                  } else {
                    text(' ');
                    hovertip('view all', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/changer2.png', 'NewCombatSimulator', () => {
                        s.fav = false;
                      });
                      text(' ');
                    });
                    text(' ');
                  }
                });
                html('<div class="resholder"> </div>');
                el('div', { class: 'resholderbig right' }, () => {
                  html('<br><br>');
                  if (s.fav !== true) {
                    text(' ');
                    if (t.alfav !== true) {
                      text(' ');
                      if (s.activeweapon !== 'fists') {
                        text(' ');
                        hovertip('Add to favorites', () => {
                          text(' ');
                          imageLink(s.imgpath + 'Butt/fav.png', 'NewCombatSimulator', () => {
                            s.favadd = true;
                          });
                          text(' ');
                        });
                        text(' ');
                      }
                      text(' ');
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/fav.png');
                      });
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.activeweapon !== 'fists') {
                      text(' ');
                      if (t.alfav === true) {
                        text(' ');
                        hovertip('remove from favorites', () => {
                          text(' ');
                          imageLink(s.imgpath + 'Butt/favdel.png', 'NewCombatSimulator', () => {
                            s.favdel = true;
                          });
                          text(' ');
                        });
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                });
              });
            });
            el('div', { class: 'weaponname' }, () => {
              el('div', { class: 'row' }, () => {
                if (
                  s.wheel >= 2 &&
                  s.specom !== 1 &&
                  s.action !== 2 &&
                  s.action !== 99 &&
                  s.action !== 100 &&
                  s.action !== 1
                ) {
                  text(' ');
                  if (s.state === 0) {
                    el('div', { class: 'lighthover' }, () => {
                      imageLink('Pics/Butt/carrowleft.png', 'NewCombatSimulator', () => {
                        s.wheel -= 1;
                        s.minus = true;
                      });
                    });
                  } else {
                    el('div', { class: 'lighthover' }, () => {
                      imageLink('Pics/Butt/carrowleft.png', 'NewCombatSimulator', () => {
                        s.wheel -= 1;
                        s.minus = true;
                      });
                    });
                  }
                  text(' ');
                } else {
                  el('div', { class: 'opac' }, () => {
                    if (s.state === 0) {
                      html(' <img src="Pics/Butt/carrowleft.png"> ');
                    } else {
                      html(' <img src="Pics/Butt/carrowleft.png"> ');
                    }
                  });
                }
                text(' PLAYER WEAPON ');
                if (
                  t.rightend !== true &&
                  s.specom !== 1 &&
                  s.action !== 2 &&
                  s.action !== 99 &&
                  s.action !== 100 &&
                  s.action !== 1
                ) {
                  el('div', { class: 'lighthover' }, () => {
                    imageLink(s.imgpath + 'Butt/carrowright.png', 'NewCombatSimulator', () => {
                      s.wheel += 1;
                      s.plus = true;
                    });
                  });
                } else {
                  el('div', { class: 'opac' }, () => {
                    if (s.state === 0) {
                      html(' <img src="Pics/Butt/carrowright.png"> ');
                    } else {
                      html(' <img src="Pics/Butt/carrowright.png"> ');
                    }
                  });
                }
              });
            });
          }
          text(' ');
        }
        text('  ');
        if (s.curpos === 3) {
          text(' ');
          if (s.round === 2 && s.cs1_mweapon === 'dualpowerkatana') {
            s.equipped = 'dualpowerkatana';
          }
          text(' ');
          if (s.round === 3 && s.cs2_mweapon === 'dualpowerkatana') {
            s.equipped = 'dualpowerkatana';
          }
          text(' ');
          if (s.round === 4 && s.cs3_mweapon === 'dualpowerkatana') {
            s.equipped = 'dualpowerkatana';
          }
          text(' ');
          if (s.round === 5 && s.cs4_mweapon === 'dualpowerkatana') {
            s.equipped = 'dualpowerkatana';
          }
          text(' ');
        }
        text(' ');
        if (s.round === 2) {
          show(s.cs1_name, '$cs1_name');
          text("'s Weapon");
        }
        text(' ');
        if (s.round === 3) {
          show(s.cs2_name, '$cs2_name');
          text("'s Weapon");
        }
        text(' ');
        if (s.round === 4) {
          show(s.cs3_name, '$cs3_name');
          text("'s Weapon");
        }
        text(' ');
        if (s.round === 5) {
          show(s.cs4_name, '$cs4_name');
          text("'s Weapon");
        }
        text(' ');
      });
    });
    el('em', {}, () => {
      el('strong', {}, () => {
        text(' ');
        if (s.round === 1) {
          text(' ');
          if (s.action3 === true) {
            html(
              '<div class="row"> <div class="combatsidesmallsquare"> <div class="vsmalltex"><br></div>' +
                ' <div class="twelvetex"> </div> </div> <div class="combatsidesmallsquare"> <div class="vsmalltex">' +
                '<br></div> <div class="twelvetex"> </div> </div> </div>',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.action3 === false) {
          text(' ');
          if (s.newweapons === true && s.round === 1 && s.action === 0) {
            text(' ');
            include('NewWeapon');
            text(' ');
          } else {
            text(' ');
            if (s.equipped === 'pistol') {
              html('<center>(9 mm. Westside automatic)</center>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'combatsidesmallpistol' }, () => {
                  if (s.state === 0) {
                    html('<img src="Pics/Weapons/pistol.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Weapons/pistol.png">');
                  }
                  el('center', {}, () => {
                    text('Ammo: ');
                    if (s.round >= 1 && t.showam === true) {
                      show(s.a9mm, '$a9mm');
                    } else {
                      text('Abundant');
                    }
                  });
                });
              });
            }
            text(' ');
            if (s.equipped === 'rifle') {
              html('<center>(30-06 Rifle)</center>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'combatsidesmallpistol' }, () => {
                  if (s.state === 0) {
                    html('<img src="Pics/Weapons/rifle.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Weapons/rifle.png">');
                  }
                  el('center', {}, () => {
                    text('Ammo: ');
                    if (s.round >= 1 && t.showam === true) {
                      show(s.a306, '$a306');
                    } else {
                      text('Abundant');
                    }
                  });
                });
              });
            }
            text(' ');
            if (s.equipped === 'crossbow') {
              html('<center>(Steel Crossbow)</center>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'combatsidesmallpistol' }, () => {
                  if (s.state === 0) {
                    html('<img src="Pics/Weapons/crossbow.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Weapons/crossbow.png">');
                  }
                  el('center', {}, () => {
                    text('Ammo: ');
                    if (s.round >= 1 && t.showam === true) {
                      show(s.bolts, '$bolts');
                    } else {
                      text('Abundant');
                    }
                  });
                });
              });
            }
            text(' ');
            if (s.equipped === 'shotgun') {
              html('<center>(12-gauge Shotgun)</center>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'combatsidesmallpistol' }, () => {
                  if (s.state === 0) {
                    html('<img src="Pics/Weapons/shotgun.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Weapons/shotgun.png">');
                  }
                  el('center', {}, () => {
                    text('Ammo: ');
                    if (s.round >= 1 && t.showam === true) {
                      show(s.a12g, '$a12g');
                    } else {
                      text('Abundant');
                    }
                  });
                });
              });
            }
            text(' ');
            if (s.equipped === 'automaticrifle') {
              html('<center>(Automatic rifle)</center>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'combatsidesmallpistol' }, () => {
                  if (s.state === 0) {
                    html('<img src="Pics/Weapons/autorifle.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Weapons/autorifle.png">');
                  }
                  el('center', {}, () => {
                    text('Ammo: ');
                    if (s.round >= 1 && t.showam === true) {
                      show(s.a556, '$a556');
                    } else {
                      text('Abundant');
                    }
                  });
                });
              });
            }
            text(' ');
            if (s.equipped === 'revolver') {
              html('<center>(.45 Revolver)</center>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'combatsidesmallpistol' }, () => {
                  image(s.imgpath + 'Weapons/revolver.png');
                  el('center', {}, () => {
                    text('Ammo: ');
                    if (s.round >= 1 && t.showam === true) {
                      show(s.a45, '$a45');
                    } else {
                      text('Abundant');
                    }
                  });
                });
              });
            }
            text(' ');
            if (s.equipped === 'coil') {
              html('<center>(Coilgun)</center>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'combatsidesmallpistol' }, () => {
                  image(s.imgpath + 'Weapons/coil.png');
                  el('center', {}, () => {
                    text('Ammo: ');
                    if (s.round >= 1 && t.showam === true) {
                      show(s.acoil, '$acoil');
                    } else {
                      text('Abundant');
                    }
                  });
                });
              });
            }
            text(' ');
            if (s.equipped === 'plasma') {
              html('<center>(Plasma Rifle)</center>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'combatsidesmallpistol' }, () => {
                  image(s.imgpath + 'Weapons/plasma.png');
                  el('center', {}, () => {
                    text('Ammo: ');
                    if (s.round >= 1 && t.showam === true) {
                      show(s.aenergy, '$aenergy');
                    } else {
                      text('Abundant');
                    }
                  });
                });
              });
            }
            text(' ');
            if (s.equipped === 'whipstick') {
              html('<center>(Whipping Cane)</center>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'combatsidesmallpistol' }, () => {
                  if (s.state === 0) {
                    html('<img src="Pics/Weapons/cane.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Weapons/cane.png">');
                  }
                });
              });
            }
            text(' ');
            if (s.equipped === 'knife') {
              html('<center>(Combat Knife)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                if (s.state === 0) {
                  html('<img src="Pics/Weapons/knife.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Weapons/knife.png">');
                }
              });
            }
            text(' ');
            if (s.equipped === 'sword') {
              html('<center>(Sword)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                if (s.state === 0) {
                  html('<img src="Pics/Weapons/sword.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Weapons/sword.png">');
                }
              });
            }
            text(' ');
            if (s.equipped === 'staff') {
              html('<center>(Combat Staff)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                if (s.state === 0) {
                  html('<img src="Pics/Weapons/staff.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Weapons/staff.png">');
                }
              });
            }
            text(' ');
            if (s.equipped === 'fists') {
              html('<center>(Unarmed)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                if (s.state === 0) {
                  html('<img src="Pics/Weapons/unarmed.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Weapons/unarmed.png">');
                }
              });
            }
            text(' ');
            if (s.equipped === 'sledge') {
              html('<center>(Sledgehammer)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                if (s.state === 0) {
                  html('<img src="Pics/Weapons/sledge.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Weapons/sledge.png">');
                }
              });
            }
            text(' ');
            if (s.equipped === 'powerkatana') {
              html('<center>(Power Katana)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                if (s.state === 0) {
                  html('<img src="Pics/Weapons/katana.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Weapons/katana.png">');
                }
              });
            }
            text('  ');
            if (s.equipped === 'dualpowerkatana') {
              html(
                '<center>(Dual Power Katana)</center><div class="combatsidesmallpistol" style="text-align:center">' +
                  '<span class="raana-katana-combat-v16102"><img src="Mods/HouseWars/Dual-Katana.png"></span> </div>',
              );
            }
            text(' ');
            if (s.equipped === 'prifle') {
              html('<center>(Pipe Gun)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/prifle.png');
                el('center', {}, () => {
                  text('Ammo: ');
                  if (s.round >= 1 && t.showam === true) {
                    show(s.a9mm, '$a9mm');
                  } else {
                    text('Abundant');
                  }
                });
              });
            }
            text(' ');
            if (s.equipped === 'rifle50') {
              html('<center>(.50 cal Rifle)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/50c.png');
                el('center', {}, () => {
                  text('Ammo: ');
                  if (s.round >= 1 && t.showam === true) {
                    show(s.a50, '$a50');
                  } else {
                    text('Abundant');
                  }
                });
              });
            }
            text(' ');
            if (s.equipped === 'gsword') {
              html('<center>(Great Sword)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/gsword.png');
              });
            }
            text(' ');
            if (s.equipped === 'waki') {
              html('<center>(Wakizashi)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/waki.png');
              });
            }
            text(' ');
            if (s.equipped === 'spear') {
              html('<center>(Spear)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/spear.png');
              });
            }
            text(' ');
            if (s.equipped === 'mal') {
              html('<center>(Sacred Mallet)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/mal.png');
              });
            }
            text(' ');
            if (s.equipped === 'gl') {
              html('<center>(Grenade Launcher)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/gl.png');
                el('center', {}, () => {
                  text('Ammo: ');
                  if (s.round >= 1 && t.showam === true) {
                    show(s.agl, '$agl');
                  } else {
                    text('Abundant');
                  }
                });
              });
            }
            text(' ');
            if (s.equipped === 'cybercannon') {
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/cybercannon.png');
                el('center', {}, () => {
                  text('Ammo: ');
                  if (s.round >= 1 && t.showam === true) {
                    show(s.awega, '$awega');
                  } else {
                    text('Abundant');
                  }
                });
              });
            }
            text(' ');
            if (s.equipped === 'minigun') {
              html('<center>(Minigun)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/minigun.png');
                el('center', {}, () => {
                  text('Ammo: ');
                  if (s.round >= 1 && t.showam === true) {
                    show(s.a556, '$a556');
                  } else {
                    text('Abundant');
                  }
                });
              });
            }
            text(' ');
            if (s.equipped === 'machine40') {
              html('<br>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/machine40.png');
              });
            }
            text(' ');
            if (s.equipped === 'neme') {
              html('<center>(Nemesis SR-C)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/neme.png');
                el('center', {}, () => {
                  text('Ammo: ');
                  if (s.round >= 1 && t.showam === true) {
                    show(s.a50srr, '$a50srr');
                  } else {
                    text('Abundant');
                  }
                });
              });
            }
            text(' ');
            if (s.equipped === 'iceblade') {
              html('<center>(Ice Dragon)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/iceblade.png');
              });
            }
            text(' ');
            if (s.equipped === 'gaxe') {
              html('<center>(Great axe)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/gaxe.png');
              });
            }
            text(' ');
            if (s.equipped === 'azuk') {
              html('<center>(Sword of Azuk)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/azuk.png');
              });
            }
            text(' ');
            if (s.equipped === 'r55') {
              html('<center>(R-55 Revolver)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/r55.png');
                el('center', {}, () => {
                  text('Ammo: ');
                  if (s.round >= 1 && t.showam === true) {
                    show(s.a50, '$a50');
                  } else {
                    text('Abundant');
                  }
                });
              });
            }
            text(' ');
            if (s.equipped === 'none') {
              html('<center>(None)</center>');
              el('div', { class: 'combatsidesmallpistol' }, () => {
                image(s.imgpath + 'Weapons/unarmed.png');
              });
            }
            text(' ');
          }
          html(' <strong><em> </em></strong>');
        }
        text(' ');
      });
    });
  }
  text(' ');
  html('<br>');
}
