// Migrated from Twine passage "EnemyPic".
import { el, image, s, t, text } from '../../api';

export const meta = { name: 'EnemyPic', tags: [] };

export default function p_EnemyPic() {
  if (t.enemy1pic === true) {
    text(' ');
    t.type2 = s.enemy1_type;
    text('  ');
    t.enemysex = s.enemy1_sex;
    text('  ');
    if (s.enemy1_taken === 1 || (s.combat >= 200 && s.enemy1_health <= 0)) {
      t.type2 = 0;
    }
    text(' ');
    t.id = s.enemy1_id;
    text(' ');
    t.en = 1;
    text(' ');
  }
  text(' ');
  if (t.enemy2pic === true) {
    text(' ');
    t.type2 = s.enemy2_type;
    text('  ');
    t.enemysex = s.enemy2_sex;
    text('  ');
    if (s.enemy2_taken === 1) {
      t.type2 = 0;
    }
    text(' ');
    t.id = s.enemy2_id;
    text(' ');
    t.en = 2;
    text(' ');
  }
  text(' ');
  if (t.enemy3pic === true) {
    text(' ');
    t.enemysex = s.enemy3_sex;
    text('  ');
    t.type2 = s.enemy3_type;
    text('  ');
    if (s.enemy3_taken === 1) {
      t.type2 = 0;
    }
    text(' ');
    t.id = s.enemy3_id;
    text(' ');
    t.en = 3;
    text(' ');
  }
  text(' ');
  if (t.enemy4pic === true) {
    text(' ');
    t.enemysex = s.enemy4_sex;
    text('  ');
    t.type2 = s.enemy4_type;
    text('  ');
    if (s.enemy4_taken === 1) {
      t.type2 = 0;
    }
    text(' ');
    t.id = s.enemy4_id;
    text(' ');
    t.en = 4;
    text(' ');
  }
  text(' ');
  if (t.enemy5pic === true) {
    text(' ');
    t.enemysex = s.enemy5_sex;
    text('  ');
    t.type2 = s.enemy5_type;
    text('  ');
    if (s.enemy5_taken === 1) {
      t.type2 = 0;
    }
    text(' ');
    t.id = s.enemy5_id;
    text(' ');
    t.en = 5;
    text(' ');
  }
  text(' ');
  t.enemy1pic = false;
  text(' ');
  t.enemy2pic = false;
  text(' ');
  t.enemy3pic = false;
  text(' ');
  t.enemy4pic = false;
  text(' ');
  t.enemy5pic = false;
  text(' ');
  if (t.show === 'none') {
    t.fshow = 'None';
  }
  text(' ');
  if (t.show === 'crossbow') {
    t.fshow = 'Crossbow';
  }
  text(' ');
  if (t.show === 'rifle') {
    t.fshow = 'Rifle';
  }
  text(' ');
  if (t.show === 'pistol') {
    t.fshow = 'Pistol';
  }
  text(' ');
  if (t.show === 'shotgun') {
    t.fshow = 'Shotgun';
  }
  text(' ');
  if (t.show === 'automaticrifle') {
    t.fshow = 'Assault rifle';
  }
  text(' ');
  if (t.show === 'fists') {
    t.fshow = 'Fists';
  }
  text(' ');
  if (t.show === 'natural') {
    t.fshow = 'Natural';
  }
  text(' ');
  if (t.show === 'knife') {
    t.fshow = 'Combat knife';
  }
  text(' ');
  if (t.show === 'sword') {
    t.fshow = 'Sword';
  }
  text(' ');
  if (t.show === 'staff') {
    t.fshow = 'Combat staff';
  }
  text(' ');
  if (t.show === 'sledge') {
    t.fshow = 'Sledgehammer';
  }
  text(' ');
  if (t.show === 'coil') {
    t.fshow = 'Coilgun';
  }
  text(' ');
  if (t.show === 'plasma') {
    t.fshow = 'Plasma rifle';
  }
  text(' ');
  if (t.show === 'powerkatana') {
    t.fshow = 'Power katana';
  }
  text(' ');
  if (t.show === 'gsword') {
    t.fshow = 'Great Sword';
  }
  text(' ');
  if (t.show === 'rifle50') {
    t.fshow = '.50 cal Rifle';
  }
  text(' ');
  if (t.show === 'prifle') {
    t.fshow = 'Pipe Gun';
  }
  text(' ');
  if (t.show === 'waki') {
    t.fshow = 'Wakizashi';
  }
  text(' ');
  if (t.show === 'spear') {
    t.fshow = 'Spear';
  }
  text(' ');
  if (t.show === 'cybercannon') {
    t.fshow = 'Cyber Cannon';
  }
  text(' ');
  if (t.show === 'machine40') {
    t.fshow = 'Bofors 40mm';
  }
  text(' ');
  if (t.show === 'tank100') {
    t.fshow = 'ZEIG 100mm';
  }
  text(' ');
  if (t.show === 'minigun') {
    t.fshow = 'Minigun';
  }
  text(' ');
  if (t.show === 'mal') {
    t.fshow = 'Sacred Mallet';
  }
  text(' ');
  if (t.show === 'psi') {
    t.fshow = 'Unknown';
  }
  text(' ');
  if (t.show === 'gaxe') {
    t.fshow = 'Great Axe';
  }
  text(' ');
  if (t.show === 'r55') {
    t.fshow = 'R-55 Revolver';
  }
  text(' ');
  if (t.show === 'nspit') {
    t.fshow = 'Acid';
  }
  text(' ');
  if (t.show3 === 'none') {
    t.ashow = 'None';
  }
  text(' ');
  if (t.show3 === 'padded') {
    t.ashow = 'Padded';
  }
  text(' ');
  if (t.show3 === 'leather') {
    t.ashow = 'Leather';
  }
  text(' ');
  if (t.show3 === 'hleather') {
    t.ashow = 'H. Leather';
  }
  text(' ');
  if (t.show3 === 'combat') {
    t.ashow = 'Combat';
  }
  text(' ');
  if (t.show3 === 'duraplate') {
    t.ashow = 'DuraPlate';
  }
  text(' ');
  if (t.show3 === 'weave') {
    t.ashow = 'Weave';
  }
  text(' ');
  if (t.show3 === 'hulc') {
    t.ashow = 'H.U.L.C.';
  }
  text(' ');
  if (t.show3 === 'wega') {
    t.ashow = 'W.E.G.A.';
  }
  text(' ');
  if (t.type2 <= 99 || t.type2 >= 200) {
    el('div', { class: 'cpic22' }, () => {
      if (t.type2 === 0) {
        text(' ');
        if (t.enemysex === 'him') {
          text(' ');
          if (t.en === 1) {
            text(' ');
            image(s.imgpath + 'Combat/maledown.png');
            text(' ');
          } else if (t.en === 2) {
            text(' ');
            image(s.imgpath + 'Combat/maledown2.png');
            text(' ');
          } else if (t.en === 3) {
            text(' ');
            image(s.imgpath + 'Combat/maledown3.png');
            text(' ');
          } else if (t.en === 4) {
            text(' ');
            image(s.imgpath + 'Combat/maledown2.png');
            text(' ');
          } else if (t.en === 5) {
            text(' ');
            image(s.imgpath + 'Combat/maledown.png');
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.id === 1) {
            text(' ');
            image(s.imgpath + 'Combat/evikinggirl_ko.png');
            text(' ');
          } else {
            text(' ');
            if (t.en === 1) {
              text(' ');
              image(s.imgpath + 'Combat/girldown3.png');
              text(' ');
            } else if (t.en === 2) {
              text(' ');
              image(s.imgpath + 'Combat/girldown2.png');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Combat/girldown.png');
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.type2 <= 5 && t.type2 !== 2 && t.type2 !== 3 && t.type2 !== 0) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 2) {
        text(' ');
        image(s.imgpath + 'Combat/eknifer.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 3) {
        text(' ');
        image(s.imgpath + 'Combat/emelee.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 6) {
        text(' ');
        image(s.imgpath + 'Combat/e2swordsman.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 7) {
        text(' ');
        image(s.imgpath + 'Combat/esledger.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 8) {
        text(' ');
        image(s.imgpath + 'Combat/ebrawler.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 9) {
        text(' ');
        image(s.imgpath + 'Combat/eknifehobo.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 10) {
        text(' ');
        image(s.imgpath + 'Combat/eyouth.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 11) {
        text(' ');
        image(s.imgpath + 'Combat/epistoleer.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 12 || t.type2 === 13) {
        text(' ');
        image(s.imgpath + 'Combat/erifleman.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 14) {
        text(' ');
        image(s.imgpath + 'Combat/eauto.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 15) {
        text(' ');
        image(s.imgpath + 'Combat/eelite.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 16) {
        text(' ');
        image(s.imgpath + 'Combat/espacemarine.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 17) {
        text(' ');
        image(s.imgpath + 'Combat/ecyber.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 18) {
        text(' ');
        image(s.imgpath + 'Combat/ehulk.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 19) {
        text(' ');
        image(s.imgpath + 'Combat/espacemarine2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 20) {
        text(' ');
        image(s.imgpath + 'Combat/ezomb.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 21) {
        text(' ');
        image(s.imgpath + 'Combat/ekatanagirl.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 22) {
        text(' ');
        image(s.imgpath + 'Combat/esexslave.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 23) {
        text(' ');
        image(s.imgpath + 'Combat/eblackguard.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 24) {
        text(' ');
        image(s.imgpath + 'Combat/brian.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 25) {
        text(' ');
        image(s.imgpath + 'Combat/ebrawler.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 26) {
        text(' ');
        image(s.imgpath + 'Combat/ebrawler.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 27) {
        text(' ');
        image(s.imgpath + 'Combat/ebrawler.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 28) {
        text(' ');
        image(s.imgpath + 'Combat/ebrawler2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 29) {
        text(' ');
        image(s.imgpath + 'Combat/ebrawler3.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 30) {
        text(' ');
        image(s.imgpath + 'Combat/eknifekid.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 31) {
        text(' ');
        image(s.imgpath + 'Combat/marius.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 32) {
        text(' ');
        image(s.imgpath + 'Combat/valiant.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 33) {
        text(' ');
        image(s.imgpath + 'Combat/katanaman.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 34) {
        text(' ');
        image(s.imgpath + 'Combat/auto3.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 36) {
        text(' ');
        image(s.imgpath + 'Combat/spheremaster.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 37) {
        text(' ');
        image(s.imgpath + 'Combat/redguard.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 38) {
        text(' ');
        image(s.imgpath + 'Combat/eriflegirl.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 39) {
        text(' ');
        image(s.imgpath + 'Combat/ehigh.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 40) {
        text(' ');
        image(s.imgpath + 'Combat/ehigh2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 41) {
        text(' ');
        image(s.imgpath + 'Combat/erifleman2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 42) {
        text(' ');
        image(s.imgpath + 'Combat/evikinggirl.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 43) {
        text(' ');
        image(s.imgpath + 'Combat/esword.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 44) {
        text(' ');
        image(s.imgpath + 'Combat/esword2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 45) {
        text(' ');
        image(s.imgpath + 'Combat/esword3.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 46) {
        text(' ');
        image(s.imgpath + 'Combat/esamurai.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 47) {
        text(' ');
        image(s.imgpath + 'Combat/ebrawler3.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 48) {
        text(' ');
        image(s.imgpath + 'Combat/elightspear.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 49) {
        text(' ');
        image(s.imgpath + 'Combat/ewroolalpha.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 50) {
        text(' ');
        image(s.imgpath + 'Combat/ewrool.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 51) {
        text(' ');
        image(s.imgpath + 'Combat/ewrool2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 52) {
        text(' ');
        image(s.imgpath + 'Combat/e211.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 53) {
        text(' ');
        image(s.imgpath + 'Combat/ehulk2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 54) {
        text(' ');
        image(s.imgpath + 'Combat/spacemarine3.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 55) {
        text(' ');
        image(s.imgpath + 'Combat/emachine40.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 57) {
        text(' ');
        image(s.imgpath + 'Combat/earizona.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 58) {
        text(' ');
        image(s.imgpath + 'Combat/emayor.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 59) {
        text(' ');
        image(s.imgpath + 'Combat/ewroolalpha2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 60) {
        text(' ');
        image(s.imgpath + 'Combat/emini.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 61) {
        text(' ');
        image(s.imgpath + 'Combat/mord.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 62) {
        text(' ');
        image(s.imgpath + 'Combat/edengi1.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 63) {
        text(' ');
        image(s.imgpath + 'Combat/edengi2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 64) {
        text(' ');
        image(s.imgpath + 'Combat/edengi3.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 65) {
        text(' ');
        image(s.imgpath + 'Combat/edengi4.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 66) {
        text(' ');
        image(s.imgpath + 'Combat/ecult1.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 67) {
        text(' ');
        image(s.imgpath + 'Combat/ecult2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 68) {
        text(' ');
        image(s.imgpath + 'Combat/ecult3.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 69) {
        text(' ');
        image(s.imgpath + 'Combat/ewasp.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 70) {
        text(' ');
        image(s.imgpath + 'Combat/edengi5.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 71) {
        text(' ');
        image(s.imgpath + 'Combat/edengi7.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 72) {
        text(' ');
        image(s.imgpath + 'Combat/edengi8.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 73) {
        text(' ');
        image(s.imgpath + 'Combat/edengi9.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 74) {
        text(' ');
        image(s.imgpath + 'Combat/edengi6.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 75) {
        text(' ');
        image(s.imgpath + 'Combat/edengi10.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 76) {
        text(' ');
        image(s.imgpath + 'Combat/edengi11.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 77) {
        text(' ');
        image(s.imgpath + 'Combat/edengi12.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 78) {
        text(' ');
        image(s.imgpath + 'Combat/edengi99.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 81) {
        text(' ');
        image(s.imgpath + 'Combat/eape.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 85) {
        text(' ');
        image(s.imgpath + 'Combat/ewakigirl.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 86) {
        text(' ');
        image(s.imgpath + 'Combat/erifleman3.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 87) {
        text(' ');
        image(s.imgpath + 'Combat/epunkpistol.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 88) {
        text(' ');
        image(s.imgpath + 'Combat/eriflegirlnew.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 89) {
        text(' ');
        image(s.imgpath + 'Combat/efatrifle.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 90) {
        text(' ');
        image(s.imgpath + 'Combat/epistol55.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 91) {
        text(' ');
        image(s.imgpath + 'Combat/evikingar.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 92) {
        text(' ');
        image(s.imgpath + 'Combat/eteresto.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 93) {
        text(' ');
        image(s.imgpath + 'Combat/emech.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 94) {
        text(' ');
        image(s.imgpath + 'Combat/eaxe.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 95) {
        text(' ');
        image(s.imgpath + 'Combat/epeasant.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 96) {
        text(' ');
        image(s.imgpath + 'Combat/ewega.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 97) {
        text(' ');
        image(s.imgpath + 'Combat/eaxe2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 98) {
        text(' ');
        image(s.imgpath + 'Combat/ebrood.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 99) {
        text(' ');
        image(s.imgpath + 'Combat/ecenti.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 200) {
        text(' ');
        image(s.imgpath + 'Combat/ezealot.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 201) {
        text(' ');
        image(s.imgpath + 'Combat/ehallwarden.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 202) {
        text(' ');
        image(s.imgpath + 'Combat/ewaspmut.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 203) {
        text(' ');
        image(s.imgpath + 'Combat/ehal.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 204) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 205) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist3.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 206) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist4.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 207) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist5.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 208) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist6.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 209) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist7.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 210) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist8.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 211) {
        text(' ');
        image(s.imgpath + 'Combat/etribalist9.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 212) {
        text(' ');
        image(s.imgpath + 'Combat/epistolgirl.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 213) {
        text(' ');
        image(s.imgpath + 'Combat/ebrawlergirl.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 214) {
        text(' ');
        image(s.imgpath + 'Combat/egunpunk.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 215) {
        text(' ');
        image(s.imgpath + 'Combat/eknifegirl.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 216) {
        text(' ');
        image(s.imgpath + 'Combat/eriflegirl2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 217) {
        text(' ');
        image(s.imgpath + 'Combat/eriflepunk.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 218) {
        text(' ');
        image(s.imgpath + 'Combat/emutant1.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 219) {
        text(' ');
        image(s.imgpath + 'Combat/ebro.png');
        text(' ');
      }
    });
  }
  text(' ');
  if (t.type2 >= 100 && t.type2 <= 199) {
    el('div', { class: 'monsterpadd' }, () => {
      if (t.type2 === 100) {
        text(' ');
        image(s.imgpath + 'Combat/emonster1.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 101) {
        text(' ');
        image(s.imgpath + 'Combat/emonster2.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 102) {
        text(' ');
        image(s.imgpath + 'Combat/emonster3.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 103) {
        text(' ');
        image(s.imgpath + 'Combat/emonster4.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 104) {
        text(' ');
        image(s.imgpath + 'Combat/emonster6.png');
        text('  ');
      }
      text(' ');
      if (t.type2 === 105) {
        text(' ');
        image(s.imgpath + 'Combat/emonster7.png');
        text('  ');
      }
      text(' ');
      if (t.type2 === 106) {
        text(' ');
        image(s.imgpath + 'Combat/emonster8.png');
        text('  ');
      }
      text(' ');
      if (t.type2 === 156) {
        text(' ');
        image(s.imgpath + 'Combat/ecrawler.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 170) {
        text(' ');
        image(s.imgpath + 'Combat/emonster5.png');
        text(' ');
      }
      text(' ');
      if (t.type2 === 180) {
        text(' ');
        image(s.imgpath + 'Combat/etar.png');
        text(' ');
      }
    });
  }
}
