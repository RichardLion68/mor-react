// Migrated from Twine passage "EnemyPreBox" (tags: nobr).
import { el, hovertip, html, image, s, show, t, text } from '../../api';

export const meta = { name: 'EnemyPreBox', tags: ['nobr'] };

export default function p_EnemyPreBox() {
  t.show = t.weapon;
  t.show3 = t.armor;
  delete t.legend;
  if (t.type === 57 || t.type === 58 || t.type === 61 || t.type === 78) {
    t.legend = 1;
  }
  if (t.type === 103 || t.type === 180 || t.type === 181) {
    t.legend = 2;
  }
  if (t.show === 'none') {
    t.fshow = 'None';
  }
  if (t.show === 'crossbow') {
    t.fshow = 'Crossbow';
  }
  if (t.show === 'rifle') {
    t.fshow = 'Rifle';
  }
  if (t.show === 'pistol') {
    t.fshow = 'Pistol';
  }
  if (t.show === 'revolver') {
    t.fshow = '.45 revolver';
  }
  if (t.show === 'shotgun') {
    t.fshow = 'Shotgun';
  }
  if (t.show === 'automaticrifle') {
    t.fshow = 'Assault rifle';
  }
  if (t.show === 'fists') {
    t.fshow = 'Fists';
  }
  if (t.show === 'natural') {
    t.fshow = 'Natural';
  }
  if (t.show === 'knife') {
    t.fshow = 'Knife';
  }
  if (t.show === 'sword') {
    t.fshow = 'Sword';
  }
  if (t.show === 'staff') {
    t.fshow = 'Combat staff';
  }
  if (t.show === 'sledge') {
    t.fshow = 'Sledgehammer';
  }
  if (t.show === 'coil') {
    t.fshow = 'Coilgun';
  }
  if (t.show === 'plasma') {
    t.fshow = 'Plasma rifle';
  }
  if (t.show === 'powerkatana') {
    t.fshow = 'Power katana';
  }
  if (t.show === 'gsword') {
    t.fshow = 'Great Sword';
  }
  if (t.show === 'hal') {
    t.fshow = 'Halberd';
  }
  if (t.show === 'rifle50') {
    t.fshow = '.50 cal Rifle';
  }
  if (t.show === 'prifle') {
    t.fshow = 'Pipe Gun';
  }
  if (t.show === 'waki') {
    t.fshow = 'Wakizashi';
  }
  if (t.show === 'spear') {
    t.fshow = 'Spear';
  }
  if (t.show === 'cybercannon') {
    t.fshow = 'Cyber Cannon';
  }
  if (t.show === 'machine40') {
    t.fshow = 'Bofors 40mm';
  }
  if (t.show === 'tank100') {
    t.fshow = 'ZEIG 100mm';
  }
  if (t.show === 'minigun') {
    t.fshow = 'Minigun';
  }
  if (t.show === 'mal') {
    t.fshow = 'Sacred Mallet';
  }
  if (t.show === 'psi') {
    t.fshow = 'Unknown';
  }
  if (t.show === 'gaxe') {
    t.fshow = 'Great Axe';
  }
  if (t.show === 'r55') {
    t.fshow = 'R-55 Revolver';
  }
  if (t.show === 'nspit') {
    t.fshow = 'Acid';
  }
  if (t.show === 'azuk') {
    t.fshow = 'Sword of Azuk';
  }
  if (t.show3 === 'none') {
    t.ashow = 'None';
  }
  if (t.show3 === 'padded') {
    t.ashow = 'Padded';
  }
  if (t.show3 === 'leather') {
    t.ashow = 'Leather';
  }
  if (t.show3 === 'hleather') {
    t.ashow = 'H. Leather';
  }
  if (t.show3 === 'combat') {
    t.ashow = 'Combat';
  }
  if (t.show3 === 'duraplate') {
    t.ashow = 'DuraPlate';
  }
  if (t.show3 === 'weave') {
    t.ashow = 'Weave';
  }
  if (t.show3 === 'hulc') {
    t.ashow = 'H.U.L.C.';
  }
  if (t.show3 === 'wega') {
    t.ashow = 'W.E.G.A.';
  }
  if (t.show3 === 'natural') {
    t.ashow = 'Natural';
  }
  hovertip(
    () => {
      el('center', {}, () => {
        text('- ');
        show(t.name, '_name');
        text(' -');
        if (t.legend === 1) {
          html('<br>(LEGENDARY NPC)<br>');
        }
        if (t.legend === 2) {
          html('<br>(LEGENDARY MONSTER)<br>');
        }
      });
      html('<strong>Skill:</strong> ');
      if (t.skill <= 19) {
        text('Idiot');
      }
      text(' ');
      if (t.skill >= 20 && t.skill <= 49) {
        text('amateur');
      }
      text(' ');
      if (t.skill >= 50 && t.skill <= 59) {
        text('Mediocre');
      }
      text(' ');
      if (t.skill >= 60 && t.skill <= 79) {
        text('Experienced');
      }
      text(' ');
      if (t.skill >= 80 && t.skill <= 99) {
        text('Veteran');
      }
      text(' ');
      if (t.skill >= 100 && t.skill <= 119) {
        text('Master');
      }
      text(' ');
      if (t.skill >= 120) {
        text('Champion');
      }
      html('<br><strong>Weapon:</strong> ');
      show(t.fshow, '_fshow');
      html('<br><strong>Armor:</strong> ');
      show(t.ashow, '_ashow');
    },
    () => {
      text(' ');
      if (t.type <= 5 && t.type !== 2 && t.type !== 3 && t.type !== 0) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 2) {
        text(' ');
        image(s.imgpath + 'Combat/eknifer_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 3) {
        text(' ');
        image(s.imgpath + 'Combat/emelee_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 6) {
        text(' ');
        image(s.imgpath + 'Combat/e2swordsman_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 7) {
        text(' ');
        image(s.imgpath + 'Combat/esledger_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 8 || t.type === 25 || t.type === 26 || t.type === 27) {
        text(' ');
        image(s.imgpath + 'Combat/ebrawler_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 9) {
        text(' ');
        image(s.imgpath + 'Combat/eknifehobo_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 10) {
        text(' ');
        image(s.imgpath + 'Combat/eyouth_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 11) {
        text(' ');
        image(s.imgpath + 'Combat/epistoleer_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 12 || t.type === 13) {
        text(' ');
        image(s.imgpath + 'Combat/erifleman_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 14) {
        text(' ');
        image(s.imgpath + 'Combat/eauto_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 15) {
        text(' ');
        image(s.imgpath + 'Combat/eelite_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 16) {
        text(' ');
        image(s.imgpath + 'Combat/espacemarine_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 17) {
        text(' ');
        image(s.imgpath + 'Combat/ecyber_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 18) {
        text(' ');
        image(s.imgpath + 'Combat/ehulk_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 19) {
        text(' ');
        image(s.imgpath + 'Combat/espacemarine2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 20) {
        text(' ');
        image(s.imgpath + 'Combat/ezomb_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 21) {
        text(' ');
        image(s.imgpath + 'Combat/ekatanagirl_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 22) {
        text(' ');
        image(s.imgpath + 'Combat/esexslave_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 23) {
        text(' ');
        image(s.imgpath + 'Combat/eblackguard_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 24) {
        text(' ');
        image(s.imgpath + 'Combat/brian_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 28) {
        text(' ');
        image(s.imgpath + 'Combat/ebrawler2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 29) {
        text(' ');
        image(s.imgpath + 'Combat/ebrawler3_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 30) {
        text(' ');
        image(s.imgpath + 'Combat/eknifekid_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 31) {
        text(' ');
        image(s.imgpath + 'Combat/marius_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 32) {
        text(' ');
        image(s.imgpath + 'Combat/valiant_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 33) {
        text(' ');
        image(s.imgpath + 'Combat/katanaman_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 34) {
        text(' ');
        image(s.imgpath + 'Combat/auto3_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 36) {
        text(' ');
        image(s.imgpath + 'Combat/spheremaster_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 37) {
        text(' ');
        image(s.imgpath + 'Combat/redguard_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 38) {
        text(' ');
        image(s.imgpath + 'Combat/eriflegirl_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 39) {
        text(' ');
        image(s.imgpath + 'Combat/ehigh_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 40) {
        text(' ');
        image(s.imgpath + 'Combat/ehigh2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 41) {
        text(' ');
        image(s.imgpath + 'Combat/erifleman2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 42) {
        text(' ');
        image(s.imgpath + 'Combat/evikinggirl_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 43) {
        text(' ');
        image(s.imgpath + 'Combat/esword_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 44) {
        text(' ');
        image(s.imgpath + 'Combat/esword2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 45) {
        text(' ');
        image(s.imgpath + 'Combat/esword3_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 46) {
        text(' ');
        image(s.imgpath + 'Combat/esamurai_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 47) {
        text(' ');
        image(s.imgpath + 'Combat/ebrawler3_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 48) {
        text(' ');
        image(s.imgpath + 'Combat/elightspear_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 49) {
        text(' ');
        image(s.imgpath + 'Combat/ewroolalpha_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 50) {
        text(' ');
        image(s.imgpath + 'Combat/ewrool_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 51) {
        text(' ');
        image(s.imgpath + 'Combat/ewrool2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 52) {
        text(' ');
        image(s.imgpath + 'Combat/e211_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 53) {
        text(' ');
        image(s.imgpath + 'Combat/ehulk2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 54) {
        text(' ');
        image(s.imgpath + 'Combat/spacemarine3_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 55) {
        text(' ');
        image(s.imgpath + 'Combat/emachine40_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 156) {
        text(' ');
        image(s.imgpath + 'Combat/ecrawler_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 57) {
        text(' ');
        image(s.imgpath + 'Combat/earizona_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 58) {
        text(' ');
        image(s.imgpath + 'Combat/emayor_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 59) {
        text(' ');
        image(s.imgpath + 'Combat/ewroolalpha2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 60) {
        text(' ');
        image(s.imgpath + 'Combat/emini_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 61) {
        text(' ');
        image(s.imgpath + 'Combat/mord_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 62) {
        text(' ');
        image(s.imgpath + 'Combat/edengi1_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 63) {
        text(' ');
        image(s.imgpath + 'Combat/edengi2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 64) {
        text(' ');
        image(s.imgpath + 'Combat/edengi3_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 65) {
        text(' ');
        image(s.imgpath + 'Combat/edengi4_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 66) {
        text(' ');
        image(s.imgpath + 'Combat/ecult1_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 67) {
        text(' ');
        image(s.imgpath + 'Combat/ecult2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 68) {
        text(' ');
        image(s.imgpath + 'Combat/ecult3_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 69) {
        text(' ');
        image(s.imgpath + 'Combat/ewasp_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 70) {
        text(' ');
        image(s.imgpath + 'Combat/edengi5_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 71) {
        text(' ');
        image(s.imgpath + 'Combat/edengi7_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 72) {
        text(' ');
        image(s.imgpath + 'Combat/edengi8_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 73) {
        text(' ');
        image(s.imgpath + 'Combat/edengi9_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 74) {
        text(' ');
        image(s.imgpath + 'Combat/edengi6_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 75) {
        text(' ');
        image(s.imgpath + 'Combat/edengi10_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 76) {
        text(' ');
        image(s.imgpath + 'Combat/edengi11_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 77) {
        text(' ');
        image(s.imgpath + 'Combat/edengi12_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 78) {
        text(' ');
        image(s.imgpath + 'Combat/edengi99_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 81) {
        text(' ');
        image(s.imgpath + 'Combat/eape_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 85) {
        text(' ');
        image(s.imgpath + 'Combat/ewakigirl_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 86) {
        text(' ');
        image(s.imgpath + 'Combat/erifleman3_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 87) {
        text(' ');
        image(s.imgpath + 'Combat/epunkpistol_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 88) {
        text(' ');
        image(s.imgpath + 'Combat/eriflegirlnew_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 89) {
        text(' ');
        image(s.imgpath + 'Combat/efatrifle_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 90) {
        text(' ');
        image(s.imgpath + 'Combat/epistol55_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 91) {
        text(' ');
        image(s.imgpath + 'Combat/evikingar_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 92) {
        text(' ');
        image(s.imgpath + 'Combat/eteresto_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 93) {
        text(' ');
        image(s.imgpath + 'Combat/emech_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 94) {
        text(' ');
        image(s.imgpath + 'Combat/eaxe_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 95) {
        text(' ');
        image(s.imgpath + 'Combat/epeasant_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 96) {
        text(' ');
        image(s.imgpath + 'Combat/ewega_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 97) {
        text(' ');
        image(s.imgpath + 'Combat/eaxe2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 98) {
        text(' ');
        image(s.imgpath + 'Combat/ebrood_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 99) {
        text(' ');
        image(s.imgpath + 'Combat/ecenti_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 200) {
        text(' ');
        image(s.imgpath + 'Combat/ezealot_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 201) {
        text(' ');
        image(s.imgpath + 'Combat/ehallwarden_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 202) {
        text(' ');
        image(s.imgpath + 'Combat/ewaspmut_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 203) {
        text(' ');
        image(s.imgpath + 'Combat/ehal_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 204) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 205) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist3_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 206) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist4_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 207) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist5_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 208) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist6_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 209) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist7_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 210) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist8_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 211) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist9_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 212) {
        text(' ');
        image(s.imgpath + 'Combat/epistolgirl_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 213) {
        text(' ');
        image(s.imgpath + 'Combat/ebrawlergirl_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 214) {
        text(' ');
        image(s.imgpath + 'Combat/egunpunk_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 215) {
        text(' ');
        image(s.imgpath + 'Combat/eknifegirl_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 216) {
        text(' ');
        image(s.imgpath + 'Combat/eriflegirl2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 217) {
        text(' ');
        image(s.imgpath + 'Combat/eriflepunk_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 218) {
        text(' ');
        image(s.imgpath + 'Combat/emutant1_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 219) {
        text(' ');
        image(s.imgpath + 'Combat/ebro_box.png');
        text(' ');
      }
      text('  ');
      if (t.type === 100) {
        text(' ');
        image(s.imgpath + 'Combat/char_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 101) {
        text(' ');
        image(s.imgpath + 'Combat/claw_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 102) {
        text(' ');
        image(s.imgpath + 'Combat/claw2_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 103) {
        text(' ');
        image(s.imgpath + 'Combat/goran_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 104) {
        text(' ');
        image(s.imgpath + 'Combat/emonster6_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 105) {
        text(' ');
        image(s.imgpath + 'Combat/emonster7_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 106) {
        text(' ');
        image(s.imgpath + 'Combat/emonster8_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 170) {
        text(' ');
        image(s.imgpath + 'Combat/emonster5_box.png');
        text(' ');
      }
      text(' ');
      if (t.type === 180 || t.type === 181) {
        text(' ');
        image(s.imgpath + 'Combat/etar_box.png');
        text(' ');
      }
      text(' ');
    },
  );
}
