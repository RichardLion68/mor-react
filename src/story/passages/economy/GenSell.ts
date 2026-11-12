// Migrated from Twine passage "GenSell".
import { el, hovertip, html, image, include, link, passage, print, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'GenSell', tags: [] };

export default function p_GenSell() {
  if (s.stimcontrol === undefined) {
    s.stimcontrol = [250, 0, 0];
  }
  t.ranstuff = random(1, 100);
  t.nostuff = true;
  s.passa = passage();
  if (s.marsband1 >= 1 || s.marsband2 >= 1 || s.marsband3 >= 1) {
    text(' ');
    t.marseffect = true;
    text(' ');
  }
  el('div', { class: 'vendorpicmarket' }, () => {
    html('<div class="vsmalltex"><br></div>');
    el('div', { class: 'bigtex' }, () => {
      el('center', {}, () => {
        el('strong', {}, () => {
          text(' ');
          if (s.event === 1) {
            html(' CROSSBOW <br><br>');
            image(s.imgpath + 'Stuff/crossbow.png');
            text(' ');
            t.off = 80;
            text(' ');
            if (t.marseffect === true) {
              t.off += 5;
            }
            text(' ');
            if (t.ham === true) {
              t.off += 5;
              if (s.hamtrade >= -20) {
                text(' ');
                t.off += s.hamtrade;
              }
            }
            text(' ');
            t.cap2 = s.crossbowcap;
            text(' ');
          }
          text(' ');
          if (s.event === 2) {
            html(' 9MM PISTOL <br><br>');
            image(s.imgpath + 'Stuff/pistol.png');
            text(' ');
            t.off = 180;
            text(' ');
            if (t.marseffect === true) {
              t.off += 10;
            }
            text(' ');
            if (t.ham === true) {
              t.off += 15;
              if (s.hamtrade >= -20) {
                text(' ');
                t.off += s.hamtrade;
              }
            }
            text(' ');
            t.cap2 = s.pistolcap;
            text(' ');
          }
          text(' ');
          if (s.event === 3) {
            html(' SHOTGUN <br><br>');
            image(s.imgpath + 'Stuff/shotgun.png');
            text(' ');
            t.off = 300;
            text(' ');
            if (t.marseffect === true) {
              t.off += 25;
            }
            text(' ');
            if (t.ham === true) {
              t.off += 50;
              if (s.hamtrade >= -20) {
                text(' ');
                t.off += s.hamtrade;
              }
            }
            text(' ');
            t.cap2 = s.shotguncap;
            text(' ');
          }
          text(' ');
          if (s.event === 4) {
            html(' 900 REMINGTON RIFLE <br><br>');
            image(s.imgpath + 'Stuff/rifle.png');
            text(' ');
            t.off = 400;
            text(' ');
            if (s.diff === 3) {
              text(' ');
              t.off = 300;
              text(' ');
            }
            text(' ');
            if (t.marseffect === true) {
              t.off += 50;
            }
            text(' ');
            if (t.ham === true && s.blackchar === undefined && s.blackchar2 === undefined) {
              text(' ');
              t.off += 180;
              text(' ');
              if (s.hamtrade >= -20) {
                text(' ');
                t.off += s.hamtrade;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            t.cap2 = s.riflecap;
            text(' ');
          }
          text(' ');
          if (s.event === 5) {
            html(' AUTOMATIC RIFLE <br><br>');
            image(s.imgpath + 'Stuff/autorifle.png');
            text(' ');
            t.off = 1000;
            text(' ');
            if (s.diff === 3) {
              text(' ');
              t.off = 800;
              text(' ');
            }
            text(' ');
            if (t.ham === true) {
              t.off += 200;
              if (s.hamtrade >= -20) {
                text(' ');
                t.off += s.hamtrade;
              }
            }
            text(' ');
            t.cap2 = s.autoriflecap;
            text(' ');
            if (t.ham === true && s.blackchar === undefined && s.blackchar2 === undefined) {
              t.off += 50;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 6) {
            html(' COILGUN <br><br>');
            image(s.imgpath + 'Stuff/coil.png');
            text(' ');
            t.off = 2700;
            text(' ');
            if (s.diff === 3) {
              text(' ');
              t.off = 2400;
              text(' ');
            }
            text(' ');
            t.cap2 = s.coilcap;
            text(' ');
          }
          text(' ');
          if (s.event === 7) {
            html(' PLASMA RIFLE <br><br>');
            image(s.imgpath + 'Stuff/plasma.png');
            text(' ');
            t.off = 5200;
            text(' ');
            if (s.diff === 3) {
              text(' ');
              t.off = 4600;
              text(' ');
            }
            text(' ');
            t.cap2 = s.plasmacap;
            text(' ');
          }
          text(' ');
          if (s.event === 8) {
            html(' COMBAT KNIFE <br><br>');
            image(s.imgpath + 'Stuff/knife.png');
            text(' ');
            t.off = 80;
            text(' ');
            t.cap2 = s.knifecap;
            text(' ');
          }
          text(' ');
          if (s.event === 9) {
            html(' COMBAT STAFF <br><br>');
            image(s.imgpath + 'Stuff/staff.png');
            text(' ');
            t.off = 5;
            text(' ');
          }
          text(' ');
          if (s.event === 10) {
            html(' SLEDGEHAMMER <br><br>');
            image(s.imgpath + 'Stuff/sledge.png');
            text(' ');
            t.off = 80;
            text(' ');
          }
          text(' ');
          if (s.event === 11) {
            html(' STEEL SWORD <br><br>');
            image(s.imgpath + 'Stuff/sword.png');
            text(' ');
            t.off = 150;
            text(' ');
            t.cap2 = s.swordcap;
            text(' ');
          }
          text(' ');
          if (s.event === 12) {
            html(' POWER KATANA <br><br>');
            image(s.imgpath + 'Stuff/katana.png');
            text(' ');
            t.off = 1200;
            text(' ');
            t.cap2 = s.katanacap;
            text(' ');
          }
          text(' ');
          if (s.event === 13) {
            html(' WHIPPING CANE <br><br>');
            image(s.imgpath + 'Stuff/cane.png');
            text(' ');
            t.off = 10;
            text(' ');
          }
          text(' ');
          if (s.event === 14) {
            html(' GREAT SWORD <br><br>');
            image(s.imgpath + 'Stuff/gsword.png');
            text(' ');
            t.off = 3000;
            text(' ');
            t.cap2 = s.gswordcap;
            text(' ');
          }
          text(' ');
          if (s.event === 15) {
            html(' PIPE GUN <br><br>');
            image(s.imgpath + 'Stuff/prifle.png');
            text(' ');
            t.off = 200;
            text(' ');
            t.cap2 = s.priflecap;
            text(' ');
          }
          text(' ');
          if (s.event === 16) {
            html(' .50 cal RIFLE <br><br>');
            image(s.imgpath + 'Stuff/50c.png');
            text(' ');
            t.off = 1500;
            text(' ');
            t.cap2 = s.rifle50cap;
            text(' ');
          }
          text(' ');
          if (s.event === 17) {
            html(' WAKIZASHI <br><br>');
            image(s.imgpath + 'Stuff/waki.png');
            text(' ');
            t.off = 200;
            text(' ');
            t.cap2 = s.wakicap;
            text(' ');
          }
          text(' ');
          if (s.event === 18) {
            html(' SPEAR <br><br>');
            image(s.imgpath + 'Stuff/spear.png');
            text(' ');
            t.off = 55;
            text(' ');
            t.cap2 = s.spearcap;
            text(' ');
          }
          text(' ');
          if (s.event === 19) {
            html(' GRENADE LAUNCHER <br><br>');
            image(s.imgpath + 'Stuff/gl.png');
            text(' ');
            t.off = 3000;
            text(' ');
            t.cap2 = s.glcap;
            text(' ');
          }
          text(' ');
          if (s.event === 20) {
            html(' MINIGUN <br><br>');
            image(s.imgpath + 'Stuff/minigun.png');
            text(' ');
            t.off = 50000;
            text(' ');
          }
          text(' ');
          if (s.event === 21) {
            html(' PADDED ARMOR <br><br>');
            image(s.imgpath + 'Stuff/armorpadded.png');
            text(' ');
            t.off = 50;
            text(' ');
          }
          text(' ');
          if (s.event === 22) {
            html(' LEATHER ARMOR <br><br>');
            image(s.imgpath + 'Stuff/armorleather.png');
            text(' ');
            t.off = 150;
            text(' ');
          }
          text(' ');
          if (s.event === 23) {
            html(' HEAVY LEATHER ARMOR <br><br>');
            image(s.imgpath + 'Stuff/armorhleather.png');
            text(' ');
            t.off = 350;
            text(' ');
          }
          text(' ');
          if (s.event === 24) {
            html(' COMBAT ARMOR <br><br>');
            image(s.imgpath + 'Stuff/armorcombat.png');
            text(' ');
            t.off = 1600;
            text(' ');
          }
          text(' ');
          if (s.event === 25) {
            html(' COMBAT WEAVE ARMOR <br><br>');
            image(s.imgpath + 'Stuff/armorweave.png');
            text(' ');
            t.off = 2800;
            text(' ');
          }
          text(' ');
          if (s.event === 26) {
            html(' DURAPLATE COMBAT ARMOR <br><br>');
            image(s.imgpath + 'Stuff/armordura.png');
            text(' ');
            t.off = 7400;
            text(' ');
          }
          text(' ');
          if (s.event === 27) {
            html(' PADDED ARMOR (NPC) <br><br>');
            image(s.imgpath + 'Stuff/slpaddedbig.png');
            text(' ');
            t.off = 50;
            text(' ');
          }
          text(' ');
          if (s.event === 28) {
            html(' LEATHER ARMOR (NPC) <br><br>');
            image(s.imgpath + 'Stuff/slleatherbig.png');
            text(' ');
            t.off = 150;
            text(' ');
          }
          text(' ');
          if (s.event === 29) {
            html(' HEAVY LEATHER ARMOR (NPC) <br><br>');
            image(s.imgpath + 'Stuff/slhleatherbig.png');
            text(' ');
            t.off = 300;
            text(' ');
          }
          text(' ');
          if (s.event === 30) {
            html(' COMBAT ARMOR (NPC) <br><br>');
            image(s.imgpath + 'Stuff/slcombatbig.png');
            text(' ');
            t.off = 1600;
            text(' ');
          }
          text(' ');
          if (s.event === 31) {
            html(' COMBAT WEAVE (NPC) <br><br>');
            image(s.imgpath + 'Stuff/slweavebig.png');
            text(' ');
            t.off = 2500;
            text(' ');
          }
          text(' ');
          if (s.event === 32) {
            html(' DURAPLATE ARMOR (NPC) <br><br>');
            image(s.imgpath + 'Stuff/armordura.png');
            text(' ');
            t.off = 7400;
            text(' ');
          }
          text(' ');
          if (s.event === 33) {
            html(' STEALTH ARMOR (NPC) <br><br>');
            image(s.imgpath + 'Stuff/slstealthbig.png');
            text(' ');
            t.off = 9500;
            text(' ');
          }
          text(' ');
          if (s.event === 50) {
            html(' H.U.L.C. ARMOR (NPC) <br><br>');
            image(s.imgpath + 'Stuff/hulc.png');
            text(' ');
            t.off = 200000;
            text(' ');
            if (s.remhulc >= 32) {
              t.off -= 30000;
            }
            text(' ');
            if (s.remhulc >= 25) {
              t.off -= 20000;
            }
            text(' ');
            if (s.remhulc <= 20) {
              t.off += 10000;
            }
            text(' ');
            if (s.remhulc <= 15) {
              t.off += 10000;
            }
            text(' ');
            if (s.remhulc <= 10) {
              t.off += 15000;
            }
            text(' ');
            if (s.remhulc <= 5) {
              t.off += 25000;
            }
            text(' ');
            if (s.remhulc <= 1) {
              t.off += 100000;
            }
            text(' ');
            if (s.remhulc <= 0) {
              t.off += 2000000;
            }
            text(' ');
          }
          text(' ');
          if (s.event >= 21 && s.event <= 33) {
            text(' ');
            if (s.faction.ikaanos.control <= 9) {
              t.off *= 1.1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 34) {
            html(' LOIN DRESS <br><br>');
            image(s.imgpath + 'Stuff/formal2.png');
            text(' ');
            t.off = 150;
            text(' ');
          }
          text(' ');
          if (s.event === 35) {
            html(' WRAP DRESS <br><br>');
            image(s.imgpath + 'Stuff/formal1.png');
            text(' ');
            t.off = 120;
            text(' ');
          }
          text(' ');
          if (s.event === 36) {
            html(' STRING BIKINI <br><br>');
            image(s.imgpath + 'Stuff/string.png');
            text(' ');
            t.off = 40;
            text(' ');
          }
          text(' ');
          if (s.event === 37) {
            html(' LATEX BIKINI <br><br>');
            image(s.imgpath + 'Stuff/latex.png');
            text(' ');
            t.off = 80;
            text(' ');
          }
          text(' ');
          if (s.event === 38) {
            html(' NEW EDEN DRESS <br><br>');
            image(s.imgpath + 'Stuff/eden.png');
            text(' ');
            t.off = 420;
            text(' ');
          }
          text(' ');
          if (s.event === 39) {
            html(' SLAVE HARNESS <br><br>');
            image(s.imgpath + 'Stuff/harness.png');
            text(' ');
            t.off = 110;
            text(' ');
          }
          text(' ');
          if (s.event === 40) {
            html(' COMMON NECKLACE <br><br>');
            image(s.imgpath + 'Stuff/necklace1.png');
            text(' ');
            t.off = 10;
            text(' ');
          }
          text(' ');
          if (s.event === 41) {
            html(' ROPE <br><br>');
            image(s.imgpath + 'Stuff/rope.png');
            text(' ');
            t.off = 6;
            text(' ');
          }
          text(' ');
          if (s.event === 42) {
            html(' HANDHELD COMPUTER (MARK I) <br><br>');
            image(s.imgpath + 'Stuff/comp1.png');
            text(' ');
            t.off = 2000;
            text(' ');
          }
          text(' ');
          if (s.event === 43) {
            html(' HANDHELD COMPUTER (MARK II) <br><br>');
            image(s.imgpath + 'Stuff/comp2.png');
            text(' ');
            t.off = 4000;
            text(' ');
          }
          text(' ');
          if (s.event === 44) {
            html(' GOLD NECKLACE <br><br>');
            image(s.imgpath + 'Stuff/necklace3.png');
            text(' ');
            t.off = 250;
            text(' ');
            if (s.artisan >= 100) {
              t.off += 40;
            }
            text(' ');
            if (s.artisan >= 110) {
              t.off += 80;
            }
            text(' ');
            if (s.goldprice >= -100) {
              t.off += s.goldprice;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 45) {
            html(' COMMON ARTIFACT <br><br>');
            image(s.imgpath + 'Stuff/commonart.png');
            text(' ');
            t.off = 250;
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off -= 50;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 14) {
              t.off -= 20;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off -= 50;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90) {
              t.off += 100;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90) {
              t.off += 150;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 46) {
            html(' UNCOMMON ARTIFACT <br><br>');
            image(s.imgpath + 'Stuff/uncommonart.png');
            text(' ');
            t.off = 500;
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off -= 100;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 14) {
              t.off -= 40;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off -= 100;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 50;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90) {
              t.off += 150;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90) {
              t.off += 150;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 47) {
            html(' UNIQUE ARTIFACT <br><br>');
            image(s.imgpath + 'Stuff/rareart.png');
            text(' ');
            t.off = 1500;
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off -= 250;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 14) {
              t.off -= 250;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off -= 250;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 250;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90) {
              t.off += 250;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90) {
              t.off += 250;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 48) {
            html(' FELANI FUNGUS <br><br>');
            image(s.imgpath + 'Stuff/felani.png');
            text(' ');
            t.off = 15;
            text(' ');
            if (s.faction.ikaanos.prosp >= 70) {
              t.off += 5;
            }
            text(' ');
            if (s.faction.ikaanos.corruption >= 75) {
              t.off += 10;
            }
            text(' ');
            if (s.faction.ikaanos.corruption <= 9) {
              t.off -= 10;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 60) {
            html(' BOLTS<br><br>');
            image(s.imgpath + 'Stuff/ammo.png');
            text(' ');
            t.off = 1;
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90 && t.off >= 2) {
              t.off -= 1;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90 && t.off >= 2) {
              t.off -= 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 61) {
            html(' 9MM<br><br>');
            image(s.imgpath + 'Stuff/ammo.png');
            text(' ');
            t.off = 2;
            text(' ');
            if (t.ham === true) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90 && t.off >= 2) {
              t.off -= 1;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90 && t.off >= 2) {
              t.off -= 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 62) {
            html(' SHELLS<br><br>');
            image(s.imgpath + 'Stuff/ammo.png');
            text(' ');
            t.off = 3;
            text(' ');
            if (t.ham === true) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off += 2;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90 && t.off >= 2) {
              t.off -= 1;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90 && t.off >= 2) {
              t.off -= 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 63) {
            html(' .30-06<br><br>');
            image(s.imgpath + 'Stuff/ammo.png');
            text(' ');
            t.off = 2;
            text(' ');
            if (t.ham === true) {
              t.off += 2;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off += 2;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90 && t.off >= 2) {
              t.off -= 1;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90 && t.off >= 2) {
              t.off -= 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 64) {
            html(' 7.62<br><br>');
            image(s.imgpath + 'Stuff/ammo.png');
            text(' ');
            t.off = 4;
            text(' ');
            if (t.ham === true) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off += 3;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90 && t.off >= 2) {
              t.off -= 1;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90 && t.off >= 3) {
              t.off -= 2;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 65) {
            html(' .45 COLT<br><br>');
            image(s.imgpath + 'Stuff/ammo.png');
            text(' ');
            t.off = 4;
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off += 2;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90 && t.off >= 2) {
              t.off -= 1;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90 && t.off >= 2) {
              t.off -= 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 66) {
            html(' MAG<br><br>');
            image(s.imgpath + 'Stuff/ammo.png');
            text(' ');
            t.off = 16;
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off += 5;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
              t.off += 2;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off += 2;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90 && t.off >= 2) {
              t.off -= 4;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90 && t.off >= 2) {
              t.off -= 6;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 67) {
            html(' ENERGY CELLS<br><br>');
            image(s.imgpath + 'Stuff/ammo.png');
            text(' ');
            t.off = 70;
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off += 30;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
              t.off += 15;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off += 15;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90 && t.off >= 2) {
              t.off -= 12;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90 && t.off >= 2) {
              t.off -= 12;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 69) {
            html(' GRENADES<br><br>');
            image(s.imgpath + 'Stuff/ammo.png');
            text(' ');
            t.off = 15;
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off += 4;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
              t.off += 3;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off += 3;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90 && t.off >= 4) {
              t.off -= 3;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90 && t.off >= 4) {
              t.off -= 3;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 68) {
            html(' .50 cal<br><br>');
            image(s.imgpath + 'Stuff/ammo.png');
            text(' ');
            t.off = 8;
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off += 4;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
              t.off += 3;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off += 3;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90 && t.off >= 4) {
              t.off -= 3;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90 && t.off >= 4) {
              t.off -= 3;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 80) {
            html(' FOOD RATIONS<br>');
            el('strong', {}, () => {
              if (s.foodlimit[0] <= 7499) {
                text('Market cap:');
              } else {
                text('Market cap reached!');
              }
              text(' ');
              print(setup.formatNumber(s.foodlimit[0]));
              text('/7,500');
            });
            text(' ');
            image(s.imgpath + 'Stuff/food.png');
            text(' ');
          }
          text(' ');
          if (s.event === 81) {
            html(' MERCHANDISE<br><br>');
            image(s.imgpath + 'Stuff/swag.png');
            text(' ');
            t.swagp = 3;
            text(' ');
            if (s.disp_under >= 10) {
              t.swagp += 1;
            }
            text(' ');
            if (s.mastercharm || s.manipulate >= 90) {
              t.swagp += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 6) {
              t.swagp -= 1;
            }
            text(' ');
            if (s.wopos === 112) {
              t.swagp += 1;
            }
            text(' ');
            if (s.swagcap >= 4000) {
              t.swagp -= 1;
            }
            text(' ');
            if (s.swagcap >= 7000) {
              t.swagp -= 1;
            }
            text(' ');
            if (s.swagcap <= 200) {
              t.swagp += 1;
            }
            text(' ');
            if (s.swagcap <= 20) {
              t.swagp += 1;
            }
            text(' ');
            if (s.swagcap <= 1) {
              t.swagp += 1;
            }
            text(' ');
            if (t.swagp < 1) {
              t.swagp = 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 82) {
            html(' DURASTEEL<br><br>');
            image(s.imgpath + 'Stuff/dura.png');
            text(' ');
            t.off = 200;
            text(' ');
          }
          text(' ');
          if (s.event === 83) {
            html(' GOLD INGOTS<br><br>');
            image(s.imgpath + 'Stuff/goldbig.png');
            text(' ');
            if (s.golddown >= 1 && s.goldprice >= -20) {
              text(' ');
              t.down = s.golddown;
              text(' ');
              t.down *= 0.001;
              text(' ');
              t.testdown = t.down;
              text(' ');
              t.down = Math.round(t.down);
              text(' ');
              if (t.down >= 30) {
                t.down = 30;
              }
              text(' ');
              if (t.down >= 1 && s.golddown >= 1000) {
                s.goldprice -= t.down;
              }
              text(' ');
            }
            text(' ');
            delete s.golddown;
            text(' ');
            t.off = 190;
            text(' ');
            if (t.marseffect === true) {
              t.off += 10;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 6) {
              t.off += 10;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 24) {
              t.off += 10;
            }
            text(' ');
            if (s.goldprice >= -100) {
              t.off += s.goldprice;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 84) {
            html(' PELTS<br><br>');
            image(s.imgpath + 'Stuff/pelts.png');
            text(' ');
            t.off = 16;
            text(' ');
          }
          text(' ');
          if (s.event === 85) {
            html(' TENDSTIM<br><br>');
            image(s.imgpath + 'Stuff/tendstimb.png');
            text(' ');
            t.off = 25;
            text(' ');
            if (s.stimcontrol[0] <= 5) {
              t.off += 10;
            }
            text(' ');
            if (s.stimcontrol[0] >= 151) {
              t.off -= 5;
            }
            text(' ');
            if (s.stimcontrol[0] >= 350) {
              t.off -= 4;
            }
            text(' ');
            if (s.stimcontrol[0] >= 650) {
              t.off -= 4;
            }
            text(' ');
            if (s.stimcontrol[0] >= 950) {
              t.off -= 2;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 70) {
              t.off -= 3;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90) {
              t.off -= 3;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 70) {
              t.off -= 3;
            }
            text(' ');
            if (s.worldstart >= 2) {
              text(' ');
              if (s.days >= 300) {
                t.off += 3;
              }
              text(' ');
              if (s.days >= 800) {
                t.off += 3;
              }
              text(' ');
              if (s.days >= 1300) {
                t.off += 3;
              }
              text(' ');
            }
            text(' ');
            if (t.off <= 10) {
              t.off = 10;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 86) {
            html(' POWER CORE<br><br>');
            image(s.imgpath + 'Stuff/powercore.png');
            text(' ');
            t.off = 750;
            text(' ');
            if (s.pcorescap <= 200) {
              t.off += 100;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 87) {
            html(' IMPERIAL FLOWERS<br><br>');
            image(s.imgpath + 'Stuff/impflowers.png');
            text(' ');
            t.off = 350;
            text(' ');
            if (s.faction.ikaanos.corruption >= 75) {
              t.off += 100;
            }
            text(' ');
            if (s.faction.ikaanos.corruption >= 90) {
              t.off += 100;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90) {
              t.off += 50;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90) {
              t.off += 50;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 88) {
            html(' SILVER BARS<br><br>');
            image(s.imgpath + 'Stuff/silver.png');
            text(' ');
            t.off = 20;
            text(' ');
            if (s.faction.ikaanos.prosp <= 6) {
              t.off += 1;
            }
            text(' ');
            if (t.marseffect === true) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 6) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 24) {
              t.off += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 89) {
            html(' EMERALDS<br><br>');
            image(s.imgpath + 'Stuff/emerald.png');
            text(' ');
            t.off = 200;
            text(' ');
            if (s.faction.ikaanos.prosp >= 70) {
              t.off += 10;
            }
            text(' ');
            if (t.marseffect === true) {
              t.off += 10;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 6) {
              t.off += 10;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 24) {
              t.off += 10;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 90) {
            html(' DIAMONDS<br><br>');
            image(s.imgpath + 'Stuff/diamond.png');
            text(' ');
            t.off = 2000;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 100;
            }
            text(' ');
            if (t.marseffect === true) {
              t.off += 100;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 6) {
              t.off += 100;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 24) {
              t.off += 100;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 91) {
            html(' EMBRYL<br><br>');
            image(s.imgpath + 'Stuff/embryl.png');
            text(' ');
            t.off = 6000;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 300;
            }
            text(' ');
            if (t.marseffect === true) {
              t.off += 500;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 6) {
              t.off += 500;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 24) {
              t.off += 500;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 92) {
            html(' GOLD ORE<br><br><br>');
            image(s.imgpath + 'Stuff/goldore.png');
            text(' ');
            t.off = 6;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 1;
            }
            text(' ');
            if (t.marseffect === true) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 6) {
              t.off += 5;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 24) {
              t.off += 2;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 93) {
            html(' SILVER ORE<br><br>');
            image(s.imgpath + 'Stuff/silverore.png');
            text(' ');
            t.off = 2;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 94) {
            html(' COPPER ORE<br><br>');
            image(s.imgpath + 'Stuff/copperore.png');
            text(' ');
            t.off = 1;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 1;
            }
            text(' ');
            if (t.marseffect === true) {
              t.off += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 95) {
            html(' IRON ORE<br><br>');
            image(s.imgpath + 'Stuff/ironore.png');
            text(' ');
            t.off = 1;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 96) {
            html(' GREAT AXE<br><br>');
            image(s.imgpath + 'Stuff/gaxe.png');
            text(' ');
            t.off = 2800;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 500;
            }
            text(' ');
            t.cap2 = s.gswordcap;
            text(' ');
          }
          text(' ');
          if (s.event === 97) {
            html(' COPPER<br><br>');
            image(s.imgpath + 'Stuff/copper.png');
            text(' ');
            t.off = 7;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 98) {
            html(' TAIL MEAT<br><br>');
            image(s.imgpath + 'Stuff/tailmeat.png');
            text(' ');
            t.off = 80;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 10;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90) {
              t.off += 10;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 99) {
            html(' DIAMOND NECKLACE<br><br>');
            image(s.imgpath + 'Stuff/necklace4.png');
            text(' ');
            t.off = 6000;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 500;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90) {
              t.off += 500;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 100) {
            html(' EMBRYL NECKLACE<br><br>');
            image(s.imgpath + 'Stuff/necklace5.png');
            text(' ');
            t.off = 15000;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 1500;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 90) {
              t.off += 1500;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 101) {
            html(' ARM CHAIR<br><br>');
            image(s.imgpath + 'Stuff/armchair.png');
            text(' ');
            t.furn = s.owngchair;
            text(' ');
            t.off = 50;
            text(' ');
          }
          text(' ');
          if (s.event === 102) {
            html(' SINGLE BED<br><br>');
            image(s.imgpath + 'Stuff/bedsingle.png');
            text(' ');
            t.furn = s.ownbed1;
            text(' ');
            t.off = 40;
            text(' ');
          }
          text(' ');
          if (s.event === 103) {
            html(' DOUBLE BED<br><br>');
            image(s.imgpath + 'Stuff/beddouble.png');
            text(' ');
            t.furn = s.ownbed2;
            text(' ');
            t.off = 80;
            text(' ');
          }
          text(' ');
          if (s.event === 104) {
            html(' MEGA BED<br><br>');
            image(s.imgpath + 'Stuff/bedmega.png');
            text(' ');
            t.furn = s.ownmegabed;
            text(' ');
            t.off = 700;
            text(' ');
          }
          text(' ');
          if (s.event === 105) {
            html(' BOOK SHELF<br><br>');
            image(s.imgpath + 'Stuff/bookshelf.png');
            text(' ');
            t.furn = s.ownshelf;
            text(' ');
            t.off = 300;
            text(' ');
          }
          text(' ');
          if (s.event === 106) {
            html(' DINNER SET<br><br>');
            image(s.imgpath + 'Stuff/dinnerset.png');
            text(' ');
            t.furn = s.owndinnerset;
            text(' ');
            t.off = 200;
            text(' ');
          }
          text(' ');
          if (s.event === 107) {
            html(' SOFA<br><br>');
            image(s.imgpath + 'Stuff/sofa.png');
            text(' ');
            t.furn = s.ownsofa1;
            text(' ');
            t.off = 70;
            text(' ');
          }
          text(' ');
          if (s.event === 108) {
            html(' LUXURIOUS SOFA<br><br>');
            image(s.imgpath + 'Stuff/sofalux.png');
            text(' ');
            t.furn = s.ownsofa2;
            text(' ');
            t.off = 700;
            text(' ');
          }
          text(' ');
          if (s.event === 109) {
            html(' WORK DESK<br><br>');
            image(s.imgpath + 'Stuff/desk.png');
            text(' ');
            t.furn = s.owndesk;
            text(' ');
            t.off = 100;
            text(' ');
          }
          text(' ');
          if (s.event === 120) {
            html(' WOOD<br><br>');
            image(s.imgpath + 'Stuff/wood.png');
            text(' ');
            t.off = 1;
            text(' ');
            if (s.woodcap >= 2000000) {
              t.off -= 1;
            }
            text(' ');
            if (s.woodcap <= 500000) {
              t.off += 2;
            }
            text(' ');
            if (s.woodcap <= 50000) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 4) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 1;
            }
            text(' ');
            if (s.mch.yardslot20.lumberav <= 99999) {
              t.off += 1;
            }
            text(' ');
            if (s.mch.yardslot20.lumberav <= 99) {
              t.off += 1;
            }
            text(' ');
            if (t.off <= 0) {
              t.off = 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 121) {
            html(' GUNPOWDER<br><br>');
            image(s.imgpath + 'Stuff/gpow.png');
            text(' ');
            t.off = 2;
            text(' ');
            if (s.faction.ikaanos.prosp <= 4) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off -= 1;
            }
            text(' ');
            if (t.off <= 0) {
              t.off = 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 122) {
            html(' TOBACCO<br><br>');
            image(s.imgpath + 'Stuff/tobacco.png');
            text(' ');
            t.off = 3;
            text(' ');
            if (s.faction.ikaanos.corruption >= 75) {
              t.off += 1;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 123) {
            html(' R-55 REVOLVER<br><br>');
            image(s.imgpath + 'Stuff/r55.png');
            text(' ');
            t.off = 2500;
            text(' ');
            if (s.faction.ikaanos.control <= 19) {
              t.off += 500;
            }
            text(' ');
            if (s.days >= 500) {
              t.off += 250;
            }
            text(' ');
            if (s.days >= 1500) {
              t.off += 250;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 124) {
            html(' .45 REVOLVER<br><br><br><br>');
            image(s.imgpath + 'Weapons/revolver.png');
            text(' ');
            t.off = 500;
            text(' ');
            if (s.faction.ikaanos.control <= 19) {
              t.off += 100;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 125) {
            html(' WINE<br><br>');
            image(s.imgpath + 'Stuff/wine.png');
            text(' ');
            t.off = 12;
            text(' ');
            if (s.faction.ikaanos.prosp <= 19) {
              t.off -= 5;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 3;
            }
            text(' ');
            if (s.faction.ikaanos.corruption >= 75) {
              t.off += 5;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 126) {
            html(' HANDHELD COMPUTER (MARK III)<br><br>');
            image(s.imgpath + 'Stuff/comp3.png');
            text(' ');
            t.off = 40000;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 3000;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 127) {
            html(' WEGA ARMOR<br><br>');
            image(s.imgpath + 'Stuff/armorwega.png');
            text(' ');
            t.off = 75000;
            text(' ');
          }
          text(' ');
          if (s.event === 128) {
            html(' WEGA ARMOR (NPC)<br><br>');
            image(s.imgpath + 'Stuff/armorwega.png');
            text(' ');
            t.off = 75000;
            text(' ');
          }
          text(' ');
          if (s.event === 129) {
            html(' EMBRYL BUTT PLUG<br>');
            image(s.imgpath + 'Stuff/plug4.png');
            text(' ');
            t.off = 30000;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 3000;
            }
            text(' ');
            if (s.faction.ikaanos.corruption >= 75) {
              t.off += 3000;
            }
            text(' ');
            if (s.faction.ikaanos.corruption >= 90) {
              t.off += 2000;
            }
            text(' ');
            if (s.faction.ikaanos.corruption >= 100) {
              t.off += 5000;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 130) {
            html(' NIGHT STALKER TALON<br>');
            image(s.imgpath + 'Stuff/nstalon.png');
            text(' ');
            t.off = 700;
            text(' ');
            if (s.faction.ikaanos.prosp >= 75) {
              t.off += 300;
            }
            text(' ');
          }
          text(' ');
          if (s.event === 131) {
            html(' SCRAP METAL<br><br>');
            image(s.imgpath + 'Stuff/scrap.png');
            text(' ');
            t.off = 0.5;
            text(' ');
          }
          text(' ');
        });
      });
    });
  });
  if (t.cap2 <= 149) {
    t.off *= 1.5;
  }
  if (t.cap2 <= 1499 && t.cap2 >= 150) {
    t.off *= 1.3;
  }
  if (t.cap2 <= 4999 && t.cap2 >= 1500) {
    t.off *= 1.2;
  }
  if (t.cap2 >= 15000 && t.cap2 <= 24999) {
    t.off *= 0.7;
  }
  if (t.cap2 >= 25000 && t.cap2 <= 34999) {
    t.off *= 0.6;
  }
  if (t.cap2 >= 35000 && t.cap2 <= 49999) {
    t.off *= 0.5;
  }
  if (t.cap2 >= 50000) {
    t.off *= 0.35;
  }
  if (s.diff >= 3 && t.off >= 100) {
    t.off *= 0.85;
  }
  t.off = Math.round(t.off);
  el('div', { class: 'vendorinfonew vendorpos center' }, () => {
    if (s.event === 1) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.owncrossbow, '$owncrossbow');
        text(' units');
      });
      el('center', {}, () => {
        html('<strong>Market supply:</strong>  ');
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            text(' ');
            print(setup.formatNumber(s.crossbowcap));
            text(' ');
          },
        );
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.owncrossbow >= 1 && t.nocross !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.owncrossbow -= 1;
              s.removebutt = true;
              s.crossbowcap += 1;
            });
          });
          if (s.owncrossbow >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.owncrossbow -= 10;
                s.removebutt = true;
                s.crossbowcap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.owncrossbow >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.owncrossbow -= 100;
                s.removebutt = true;
                s.crossbowcap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.owncrossbow >= 501) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.owncrossbow -= 500;
                s.removebutt = true;
                s.crossbowcap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'crossbow' && s.owncrossbow <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 2) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownpistol, '$ownpistol');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong>');
          },
        );
        text(' ');
        print(setup.formatNumber(s.pistolcap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.ownpistol >= 1 && t.nopistol !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownpistol -= 1;
              s.removebutt = true;
              s.pistolcap += 1;
            });
          });
          if (s.ownpistol >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownpistol -= 10;
                s.removebutt = true;
                s.pistolcap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownpistol >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownpistol -= 100;
                s.removebutt = true;
                s.pistolcap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownpistol >= 501) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownpistol -= 500;
                s.removebutt = true;
                s.pistolcap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'pistol' && s.ownpistol <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 3) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownshotgun, '$ownshotgun');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong>');
          },
        );
        text(' ');
        print(setup.formatNumber(s.shotguncap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.ownshotgun >= 1 && t.noshotgun !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownshotgun -= 1;
              s.removebutt = true;
              s.shotguncap += 1;
            });
          });
          if (s.ownshotgun >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownshotgun -= 10;
                s.removebutt = true;
                s.shotguncap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownshotgun >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownshotgun -= 100;
                s.removebutt = true;
                s.shotguncap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownshotgun >= 501) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownshotgun -= 500;
                s.removebutt = true;
                s.shotguncap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'shotgun' && s.ownshotgun <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 4) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownrifle, '$ownrifle');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.riflecap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.ownrifle >= 1 && t.norifle !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownrifle -= 1;
              s.removebutt = true;
              s.riflecap += 1;
            });
          });
          if (s.ownrifle >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownrifle -= 10;
                s.removebutt = true;
                s.riflecap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownrifle >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownrifle -= 100;
                s.removebutt = true;
                s.riflecap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownrifle >= 501) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownrifle -= 500;
                s.removebutt = true;
                s.riflecap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'rifle' && s.ownrifle <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 5) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownautorifle, '$ownautorifle');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.autoriflecap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.ownautorifle >= 1 && t.noautorifle !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownautorifle -= 1;
              s.removebutt = true;
              s.autoriflecap += 1;
            });
          });
          if (s.ownautorifle >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownautorifle -= 10;
                s.removebutt = true;
                s.autoriflecap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownautorifle >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownautorifle -= 100;
                s.removebutt = true;
                s.autoriflecap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownautorifle >= 501) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownautorifle -= 500;
                s.removebutt = true;
                s.autoriflecap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'automaticrifle' && s.ownautorifle <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 6) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.owncoil, '$owncoil');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.coilcap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.owncoil >= 1 && t.nocoil !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.owncoil -= 1;
              s.removebutt = true;
              s.coilcap += 1;
            });
          });
          if (s.owncoil >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.owncoil -= 10;
                s.removebutt = true;
                s.coilcap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.owncoil >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.owncoil -= 100;
                s.removebutt = true;
                s.coilcap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.owncoil >= 501) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.owncoil -= 500;
                s.removebutt = true;
                s.coilcap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'coil' && s.owncoil <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 7) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownplasma, '$ownplasma');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.plasmacap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.ownplasma >= 1 && t.noplasma !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownplasma -= 1;
              s.removebutt = true;
              s.plasmacap += 1;
            });
          });
          if (s.ownplasma >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownplasma -= 10;
                s.removebutt = true;
                s.plasmacap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownplasma >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownplasma -= 100;
                s.removebutt = true;
                s.plasmacap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownplasma >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownplasma -= 500;
                s.removebutt = true;
                s.plasmacap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'plasma' && s.ownplasma <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 8) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownknife, '$ownknife');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.knifecap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.ownknife >= 1 && t.noknife !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownknife -= 1;
              s.removebutt = true;
              s.knifecap += 1;
            });
          });
          if (s.ownknife >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownknife -= 10;
                s.removebutt = true;
                s.knifecap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownknife >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownknife -= 100;
                s.removebutt = true;
                s.knifecap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownknife >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownknife -= 500;
                s.removebutt = true;
                s.knifecap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'knife' && s.ownknife <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 9) {
      if (s.staffcap === undefined) {
        s.staffcap = 15541100;
      }
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownstaff, '$ownstaff');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.staffcap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.ownstaff >= 1 && t.nostaff !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownstaff -= 1;
              s.removebutt = true;
              s.staffcap += 1;
            });
          });
          if (s.ownstaff >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownstaff -= 10;
                s.removebutt = true;
                s.staffcap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownstaff >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownstaff -= 100;
                s.removebutt = true;
                s.staffcap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownstaff >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownstaff -= 500;
                s.removebutt = true;
                s.staffcap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'staff' && s.ownstaff <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 10) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownsledge, '$ownsledge');
        text(' units');
      });
      html('<br>');
      if (s.ownsledge >= 1 && t.nosledge !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownsledge -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownsledge >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownsledge -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownsledge * t.off;
              s.ownsledge = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'sledge' && s.ownsledge <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 11) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownsword, '$ownsword');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.swordcap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.ownsword >= 1 && t.nosword !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownsword -= 1;
              s.removebutt = true;
              s.swordcap += 1;
            });
          });
          if (s.ownsword >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownsword -= 10;
                s.removebutt = true;
                s.swordcap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownsword >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownsword -= 100;
                s.removebutt = true;
                s.swordcap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownsword >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownsword -= 500;
                s.removebutt = true;
                s.swordcap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'sword' && s.ownsword <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 12) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownpowerkatana, '$ownpowerkatana');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.katanacap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.ownpowerkatana >= 1 && t.nopowerkatana !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownpowerkatana -= 1;
              s.removebutt = true;
              s.katanacap += 1;
            });
          });
          if (s.ownpowerkatana >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownpowerkatana -= 10;
                s.removebutt = true;
                s.katanacap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownpowerkatana >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownpowerkatana -= 100;
                s.removebutt = true;
                s.katanacap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownpowerkatana >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownpowerkatana -= 500;
                s.removebutt = true;
                s.katanacap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'powerkatana' && s.ownpowerkatana <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 13) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownwhipstick, '$ownwhipstick');
        text(' units');
      });
      html('<br>');
      if (s.ownwhipstick >= 1 && t.nowhipstick !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownwhipstick -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownwhipstick >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownwhipstick -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownwhipstick * t.off;
              s.ownwhipstick = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'whipstick' && s.ownwhipstick <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 14) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.owngsword, '$owngsword');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.gswordcap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.owngsword >= 1 && t.nogsword !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.owngsword -= 1;
              s.removebutt = true;
              s.gswordcap += 1;
            });
          });
          if (s.owngsword >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.owngsword -= 10;
                s.removebutt = true;
                s.gswordcap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.owngsword >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.owngsword -= 100;
                s.removebutt = true;
                s.gswordcap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.owngsword >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.owngsword -= 500;
                s.removebutt = true;
                s.gswordcap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'gsword' && s.owngsword <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 15) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownprifle, '$ownprifle');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.priflecap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.ownprifle >= 1 && t.noprifle !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownprifle -= 1;
              s.removebutt = true;
              s.priflecap += 1;
            });
          });
          if (s.ownprifle >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownprifle -= 10;
                s.removebutt = true;
                s.priflecap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownprifle >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownprifle -= 100;
                s.removebutt = true;
                s.priflecap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownprifle >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownprifle -= 500;
                s.removebutt = true;
                s.priflecap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'prifle' && s.ownprifle <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 16) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.own50c, '$own50c');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.rifle50cap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.own50c >= 1 && t.no50c !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.own50c -= 1;
              s.removebutt = true;
              s.rifle50cap += 1;
            });
          });
          if (s.own50c >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.own50c -= 10;
                s.removebutt = true;
                s.rifle50cap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.own50c >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.own50c -= 100;
                s.removebutt = true;
                s.rifle50cap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.own50c >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.own50c -= 500;
                s.removebutt = true;
                s.rifle50cap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'rifle50' && s.own50c <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 17) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownwaki, '$ownwaki');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.wakicap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.ownwaki >= 1 && t.nowaki !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownwaki -= 1;
              s.removebutt = true;
              s.wakicap += 1;
            });
          });
          if (s.ownwaki >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownwaki -= 10;
                s.removebutt = true;
                s.wakicap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownwaki >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownwaki -= 100;
                s.removebutt = true;
                s.wakicap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownwaki >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownwaki -= 500;
                s.removebutt = true;
                s.wakicap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'waki' && s.ownwaki <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 18) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownspear, '$ownspear');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.spearcap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.ownspear >= 1 && t.nospear !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownspear -= 1;
              s.removebutt = true;
              s.spearcap += 1;
            });
          });
          if (s.ownspear >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownspear -= 10;
                s.removebutt = true;
                s.spearcap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownspear >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownspear -= 100;
                s.removebutt = true;
                s.spearcap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownspear >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownspear -= 500;
                s.removebutt = true;
                s.spearcap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'spear' && s.ownspear <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 19) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.owngl, '$owngl');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.glcap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.owngl >= 1 && t.nogl !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.owngl -= 1;
              s.removebutt = true;
              s.glcap += 1;
            });
          });
          if (s.owngl >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.owngl -= 10;
                s.removebutt = true;
                s.glcap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.owngl >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.owngl -= 100;
                s.removebutt = true;
                s.glcap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.owngl >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.owngl -= 500;
                s.removebutt = true;
                s.glcap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'gl' && s.owngl <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 20) {
      t.cap2 = 0;
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownminigun, '$ownminigun');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(0));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.ownminigun >= 1 && t.nogl !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownminigun -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownminigun >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.owngl -= 10;
                s.removebutt = true;
                s.glcap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownminigun >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownminigun -= 100;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownminigun >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownminigun -= 500;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'minigun' && s.ownminigun <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 21) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        if (s.ownpadded === true) {
          text('Yes');
        } else {
          text('No');
        }
      });
      html('<br>');
      if (s.ownpadded === true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownpadded = false;
              s.removebutt = true;
            });
          });
          html('<div class="sellbutt ulvendorhalfown">Sell all</div>');
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            '   <div class="sellbutt ulvendorhalfown">Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 22) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        if (s.ownleather === true) {
          text('Yes');
        } else {
          text('No');
        }
      });
      html('<br>');
      if (s.ownleather === true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownleather = false;
              s.removebutt = true;
            });
          });
          html('<div class="sellbutt ulvendorhalfown">Sell all</div>');
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            '   <div class="sellbutt ulvendorhalfown">Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 23) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        if (s.ownhleather === true) {
          text('Yes');
        } else {
          text('No');
        }
      });
      html('<br>');
      if (s.ownhleather === true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownhleather = false;
              s.removebutt = true;
            });
          });
          html('<div class="sellbutt ulvendorhalfown">Sell all</div>');
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            '   <div class="sellbutt ulvendorhalfown">Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 24) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        if (s.owncombat === true) {
          text('Yes');
        } else {
          text('No');
        }
      });
      html('<br>');
      if (s.owncombat === true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.owncombat = false;
              s.removebutt = true;
            });
          });
          html('<div class="sellbutt ulvendorhalfown">Sell all</div>');
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            '   <div class="sellbutt ulvendorhalfown">Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 25) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        if (s.ownweave === true) {
          text('Yes');
        } else {
          text('No');
        }
      });
      html('<br>');
      if (s.ownweave === true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownweave = false;
              s.removebutt = true;
            });
          });
          html('<div class="sellbutt ulvendorhalfown">Sell all</div>');
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            '   <div class="sellbutt ulvendorhalfown">Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 26) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        if (s.ownduraplate === true) {
          text('Yes');
        } else {
          text('No');
        }
      });
      html('<br>');
      if (s.ownduraplate === true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownduraplate = false;
              s.removebutt = true;
            });
          });
          html('<div class="sellbutt ulvendorhalfown">Sell all</div>');
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            '   <div class="sellbutt ulvendorhalfown">Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 27) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownslpadded, '$ownslpadded');
        text(' units');
      });
      html('<br>');
      if (s.ownslpadded >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownslpadded -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownslpadded >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownslpadded -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownslpadded * t.off;
              s.ownslpadded = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 28) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownslleather, '$ownslleather');
        text(' units');
      });
      html('<br>');
      if (s.ownslleather >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownslleather -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownslleather >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownslleather -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownslleather * t.off;
              s.ownslleather = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 29) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownslhleather, '$ownslhleather');
        text(' units');
      });
      html('<br>');
      if (s.ownslhleather >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownslhleather -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownslhleather >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownslhleather -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownslhleather * t.off;
              s.ownslhleather = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 30) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownslcombat, '$ownslcombat');
        text(' units');
      });
      html('<br>');
      if (s.ownslcombat >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownslcombat -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownslcombat >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownslcombat -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownslcombat * t.off;
              s.ownslcombat = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 31) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownslweave, '$ownslweave');
        text(' units');
      });
      html('<br>');
      if (s.ownslweave >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownslweave -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownslweave >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownslweave -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownslweave * t.off;
              s.ownslweave = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 32) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownslduraplate, '$ownslduraplate');
        text(' units');
      });
      html('<br>');
      if (s.ownslduraplate >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownslduraplate -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownslduraplate >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownslduraplate -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownslduraplate * t.off;
              s.ownslduraplate = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 33) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownslstealth, '$ownslstealth');
        text(' units');
      });
      html('<br>');
      if (s.ownslstealth >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownslstealth -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownslstealth >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownslstealth -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownslstealth * t.off;
              s.ownslstealth = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 50) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownslhulc, '$ownslhulc');
        text(' units');
      });
      html('<br>');
      if (s.ownslhulc >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownslhulc -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownslhulc >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownslhulc -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownslhulc * t.off;
              s.ownslhulc = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 35) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.owngown, '$owngown');
        text(' units');
      });
      html('<br>');
      if (s.owngown >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.owngown -= 1;
              s.removebutt = true;
            });
          });
          if (s.owngown >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.owngown -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.owngown * t.off;
              s.owngown = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 34) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.owngown2, '$owngown2');
        text(' units');
      });
      html('<br>');
      if (s.owngown2 >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.owngown2 -= 1;
              s.removebutt = true;
            });
          });
          if (s.owngown2 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.owngown2 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.owngown2 * t.off;
              s.owngown2 = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 36) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownlace, '$ownlace');
        text(' units');
      });
      html('<br>');
      if (s.ownlace >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownlace -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownlace >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownlace -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownlace * t.off;
              s.ownlace = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 37) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownstring, '$ownstring');
        text(' units');
      });
      html('<br>');
      if (s.ownstring >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownstring -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownstring >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownstring -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownstring * t.off;
              s.ownstring = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 38) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.owneden, '$owneden');
        text(' units');
      });
      html('<br>');
      if (s.owneden >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.owneden -= 1;
              s.removebutt = true;
            });
          });
          if (s.owneden >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.owneden -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.owneden * t.off;
              s.owneden = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 39) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownharness2, '$ownharness2');
        text(' units');
      });
      html('<br>');
      if (s.ownharness2 >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownharness2 -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownharness2 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownharness2 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownharness2 * t.off;
              s.ownharness2 = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 40) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownnecklace1, '$ownnecklace1');
        text(' units');
      });
      html('<br>');
      if (s.ownnecklace1 >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownnecklace1 -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownnecklace1 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownnecklace1 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownnecklace1 * t.off;
              s.ownnecklace1 = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 41) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownrope, '$ownrope');
        text(' units');
      });
      html('<br>');
      if (s.ownrope >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownrope -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownrope >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownrope -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownrope * t.off;
              s.ownrope = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 42) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownhandcomp1, '$ownhandcomp1');
        text(' units');
      });
      html('<br>');
      if (s.ownhandcomp1 >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownhandcomp1 -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownhandcomp1 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownhandcomp1 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownhandcomp1 * t.off;
              s.ownhandcomp1 = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 43) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownhandcomp2, '$ownhandcomp2');
        text(' units');
      });
      html('<br>');
      if (s.ownhandcomp2 >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownhandcomp2 -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownhandcomp2 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownhandcomp2 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownhandcomp2 * t.off;
              s.ownhandcomp2 = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 44) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownnecklace3, '$ownnecklace3');
        text(' units');
      });
      html('<br>');
      if (s.ownnecklace3 >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownnecklace3 -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownnecklace3 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownnecklace3 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownnecklace3 * t.off;
              s.ownnecklace3 = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 45) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownartifact, '$ownartifact');
        text(' units');
      });
      html('<br>');
      if (s.ownartifact >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownartifact -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownartifact >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownartifact -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownartifact * t.off;
              s.ownartifact = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 46) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownartifact2, '$ownartifact2');
        text(' units');
      });
      html('<br>');
      if (s.ownartifact2 >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownartifact2 -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownartifact2 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownartifact2 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownartifact2 * t.off;
              s.ownartifact2 = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 47) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownartifact3, '$ownartifact3');
        text(' units');
      });
      html('<br>');
      if (s.ownartifact3 >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownartifact3 -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownartifact3 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownartifact3 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownartifact3 * t.off;
              s.ownartifact3 = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 48) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownfelani, '$ownfelani');
        text(' units');
      });
      html('<br>');
      if (s.ownfelani >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownfelani -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownfelani >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownfelani -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownfelani * t.off;
              s.ownfelani = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 60) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.bolts, '$bolts');
        text(' units');
      });
      html('<br>');
      if (s.bolts >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.bolts -= 1;
              s.removebutt = true;
            });
          });
          if (s.bolts >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.bolts -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.bolts * t.off;
              s.bolts = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 61) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.a9mm, '$a9mm');
        text(' units');
      });
      html('<br>');
      if (s.a9mm >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.a9mm -= 1;
              s.removebutt = true;
            });
          });
          if (s.a9mm >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.a9mm -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.a9mm * t.off;
              s.a9mm = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 63) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.a306, '$a306');
        text(' units');
      });
      html('<br>');
      if (s.a306 >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.a306 -= 1;
              s.removebutt = true;
            });
          });
          if (s.a306 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.a306 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.a306 * t.off;
              s.a306 = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 62) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.a12g, '$a12g');
        text(' units');
      });
      html('<br>');
      if (s.a12g >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.a12g -= 1;
              s.removebutt = true;
            });
          });
          if (s.a12g >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.a12g -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.a12g * t.off;
              s.a12g = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 64) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.a556, '$a556');
        text(' units');
      });
      html('<br>');
      if (s.a556 >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.a556 -= 1;
              s.removebutt = true;
            });
          });
          if (s.a556 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.a556 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.a556 * t.off;
              s.a556 = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 65) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.a45, '$a45');
        text(' units');
      });
      html('<br>');
      if (s.a45 >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.a45 -= 1;
              s.removebutt = true;
            });
          });
          if (s.a45 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.a45 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.a45 * t.off;
              s.a45 = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 66) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.acoil, '$acoil');
        text(' units');
      });
      html('<br>');
      if (s.acoil >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.acoil -= 1;
              s.removebutt = true;
            });
          });
          if (s.acoil >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.acoil -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.acoil * t.off;
              s.acoil = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 67) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.aenergy, '$aenergy');
        text(' units');
      });
      html('<br>');
      if (s.aenergy >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.aenergy -= 1;
              s.removebutt = true;
            });
          });
          if (s.aenergy >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.aenergy -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.aenergy * t.off;
              s.aenergy = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 68) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.a50, '$a50');
        text(' units');
      });
      html('<br>');
      if (s.a50 >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.a50 -= 1;
              s.removebutt = true;
            });
          });
          if (s.a50 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.a50 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.a50 * t.off;
              s.a50 = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 69) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.agl, '$agl');
        text(' units');
      });
      html('<br>');
      if (s.agl >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.agl -= 1;
              s.removebutt = true;
            });
          });
          if (s.agl >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.agl -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.agl * t.off;
              s.agl = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 80) {
      t.foodprice = s.foodprice;
      t.foodprice -= 1;
      if (s.faction.ikaanos.prosp <= 4) {
        t.foodprice -= 2;
      }
      if (s.faction.ikaanos.prosp <= 15) {
        t.foodprice -= 1;
      }
      if (t.foodprice <= 0) {
        t.foodprice = 1;
      }
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.foodprice, '_foodprice');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.foodstuff, '$foodstuff');
        html(' units<br><br>');
      });
      if (s.foodstuff >= 1 && s.foodlimit[0] <= 7499) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.foodprice;
              s.foodstuff -= 1;
              s.removebutt = true;
              s.foodlimit[0] += 1;
            });
          });
          if (s.foodstuff >= 50 && s.foodlimit[0] <= 7450) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x50', s.passa, () => {
                s.cash += 50 * t.foodprice;
                s.foodstuff -= 50;
                s.removebutt = true;
                s.foodlimit[0] += 50;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x50</div>');
          }
          text('   ');
          if (s.foodstuff >= 500 && s.foodlimit[0] <= 7000) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.cash += 500 * t.foodprice;
                s.foodstuff -= 500;
                s.removebutt = true;
                s.foodlimit[0] += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
          text('   ');
          if (s.foodstuff >= 1000 && s.foodlimit[0] <= 6500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x1,000', s.passa, () => {
                s.cash += 1000 * t.foodprice;
                s.foodstuff -= 1000;
                s.removebutt = true;
                s.foodlimit[0] += 1000;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x1,000</div>');
          }
        });
      } else {
        html(' <strong>Food tradesman:</strong> ');
        el('em', {}, () => {
          text('Sorry, ');
          show(s.mctitle, '$mctitle');
          text(', carts are all filled. Come back tomorrow if you have more to sell. ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.event === 81) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.swagp, '_swagp');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.swag, '$swag');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong>');
          },
        );
        text(' ');
        print(setup.formatNumber(s.swagcap));
        text(' units');
      });
      if (s.swag >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.swagp;
              s.swag -= 1;
              s.removebutt = true;
              s.swagcap += 1;
            });
          });
          if (s.swag >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += 10 * t.swagp;
                s.swag -= 10;
                s.removebutt = true;
                s.swagcap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += t.swagp * s.swag;
              s.swagcap += s.swag;
              s.swag = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            '   <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 82) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.durasteel, '$durasteel');
        text(' units');
      });
      html('<br>');
      if (s.durasteel >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.durasteel -= 1;
              s.removebutt = true;
              s.duracap += 1;
            });
          });
          if (s.durasteel >= 11) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.durasteel -= 10;
                s.removebutt = true;
                s.duracap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.durasteel * t.off;
              s.duracap += s.durasteel;
              s.durasteel = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 83) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.gold));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.gold >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.gold -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.gold >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.gold -= 10;
              s.removebutt = true;
              s.golddown = 10;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.gold >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.gold -= 100;
              s.removebutt = true;
              s.golddown = 100;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.gold >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.gold;
              s.golddown = s.gold;
              s.gold = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event === 84) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.pelts, '$pelts');
        text(' units');
      });
      html('<br>');
      if (s.pelts >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.pelts -= 1;
              s.removebutt = true;
            });
          });
          if (s.pelts >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.pelts -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.pelts * t.off;
              s.pelts = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 85) {
      t.ownedstim = 0;
      if (s.ownstimb >= 10) {
        t.ownedstim += 5;
      }
      if (s.ownstimb >= 100) {
        t.ownedstim += 25;
      }
      if (s.ownstimb >= 200) {
        t.ownedstim += 30;
      }
      if (s.ownstimb >= 400) {
        t.ownedstim += 50;
      }
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownstimb, '$ownstimb');
        text(' units');
      });
      html('<br>');
      if (s.ownstimb >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownstimb -= 1;
              s.removebutt = true;
              s.stimcontrol[0] += 1;
            });
          });
          if (s.ownstimb >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownstimb -= 10;
                s.removebutt = true;
                s.stimcontrol[0] += 5;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownstimb * t.off;
              s.stimcontrol[0] += t.ownedstim;
              s.ownstimb = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 86) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.pcores, '$pcores');
        text(' units');
      });
      html('<br>');
      if (s.pcores >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.pcores -= 1;
              s.removebutt = true;
            });
          });
          if (s.pcores >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.pcores -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.pcores * t.off;
              s.pcores = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 87) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownimpflowers, '$ownimpflowers');
        text(' bouquets');
      });
      html('<br>');
      if (s.ownimpflowers >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownimpflowers -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownimpflowers >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownimpflowers -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownimpflowers * t.off;
              s.ownimpflowers = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 88) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.silver));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.silver >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.silver -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.silver >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.silver -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.silver >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.silver -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.silver >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.silver;
              s.silver = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event === 89) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.emerald));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.emerald >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.emerald -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.emerald >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.emerald -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.emerald >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.emerald -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.emerald >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.emerald;
              s.emerald = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event === 90) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.diamond));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.diamond >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.diamond -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.diamond >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.diamond -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.diamond >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.diamond -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.diamond >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.diamond;
              s.diamond = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event === 91) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.embryl));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.embryl >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.embryl -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.embryl >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.embryl -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.embryl >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.embryl -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.embryl >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.embryl;
              s.embryl = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event === 92) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.goldore));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.goldore >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.goldore -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.goldore >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.goldore -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.goldore >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.goldore -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.goldore >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.goldore;
              s.goldore = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event === 93) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.silverore));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.silverore >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.silverore -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.silverore >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.silverore -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.silverore >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.silverore -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.silverore >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.silverore;
              s.silverore = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event === 94) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.copperore));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.copperore >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.copperore -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.copperore >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.copperore -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.copperore >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.copperore -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.copperore >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.copperore;
              s.copperore = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event === 95) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.ironore));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.ironore >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.ironore -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.ironore >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.ironore -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.ironore >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.ironore -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.ironore >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.ironore;
              s.ironore = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event === 96) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.owngaxe, '$owngaxe');
        text(' units');
      });
      el('center', {}, () => {
        hovertip(
          () => {
            html('<strong>Demand:</strong> ');
            include('Demand');
          },
          () => {
            html('<strong>Market supply:</strong> ');
          },
        );
        text(' ');
        print(setup.formatNumber(s.gswordcap));
        text(' units');
      });
      html('<div class="tex8px"><br></div>');
      if (s.owngaxe >= 1 && t.nogaxe !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.owngaxe -= 1;
              s.removebutt = true;
              s.gswordcap += 1;
            });
          });
          if (s.owngaxe >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.owngaxe -= 10;
                s.removebutt = true;
                s.gswordcap += 10;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.owngaxe >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.owngaxe -= 100;
                s.removebutt = true;
                s.gswordcap += 100;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.owngaxe >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.owngaxe -= 500;
                s.removebutt = true;
                s.gswordcap += 500;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'gsword' && s.owngsword <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 97) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.copper));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.copper >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.copper -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.copper >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.copper -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.copper >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.copper -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.copper >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.copper;
              s.copper = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event === 98) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.tailmeat));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.tailmeat >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.tailmeat -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.tailmeat >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.tailmeat -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.tailmeat >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.tailmeat -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.tailmeat >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.tailmeat;
              s.tailmeat = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event === 99) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.ownnecklace4));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.ownnecklace4 >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.ownnecklace4 -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.ownnecklace4 >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.ownnecklace4 -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.ownnecklace4 >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.ownnecklace4 -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.ownnecklace4 >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.ownnecklace4;
              s.ownnecklace4 = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event === 100) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.ownnecklace5));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.ownnecklace5 >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.ownnecklace5 -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.ownnecklace5 >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.ownnecklace5 -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.ownnecklace5 >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.ownnecklace5 -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.ownnecklace5 >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.ownnecklace5;
              s.ownnecklace5 = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event >= 101 && s.event <= 109) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          show(t.off, '_off');
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(t.furn, '_furn');
        text(' units');
      });
      html('<br>');
      if (t.furn >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.sellfurn = 1;
              s.removebutt = true;
            });
          });
        });
      } else {
        html('<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div> </div>');
      }
      text(' ');
    }
    text(' ');
    if (s.event === 120) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.wood));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.wood >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.wood -= 10;
              s.removebutt = true;
              s.woodcap += 10;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.wood >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.wood -= 100;
              s.removebutt = true;
              s.woodcap += 100;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.wood >= 1000) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1,000', s.passa, () => {
              s.cash += t.off * 1000;
              s.wood -= 1000;
              s.removebutt = true;
              s.woodcap += 1000;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1,000</div>');
        }
        text('   ');
        if (s.wood >= 10000) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10,000', s.passa, () => {
              s.cash += t.off * 10000;
              s.wood -= 10000;
              s.removebutt = true;
              s.woodcap += 10000;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10,000</div>');
        }
      });
    }
    text(' ');
    if (s.event === 121) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.gpow));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.gpow >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.gpow -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.gpow >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.gpow -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.gpow >= 1000) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1,000', s.passa, () => {
              s.cash += t.off * 1000;
              s.gpow -= 1000;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1,000</div>');
        }
        text('   ');
        if (s.gpow >= 10000) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10,000', s.passa, () => {
              s.cash += t.off * 10000;
              s.gpow -= 10000;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10,000</div>');
        }
      });
    }
    text(' ');
    if (s.event === 122) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.tobacco));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.tobacco >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.tobacco -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.tobacco >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.tobacco -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.tobacco >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.tobacco -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.tobacco >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('All', s.passa, () => {
              s.cash += t.off * s.tobacco;
              s.tobacco = 0;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">All</div>');
        }
      });
    }
    text(' ');
    if (s.event === 123) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownr55, '$ownr55');
        text(' units');
      });
      html('<br><div class="tex8px"><br></div>');
      if (s.ownr55 >= 1 && t.nor55 !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownr55 -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownr55 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownr55 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownr55 >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownr55 -= 100;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownr55 >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownr55 -= 500;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'r55' && s.ownr55 <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 124) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownrevolver, '$ownrevolver');
        text(' units');
      });
      html('<br><div class="tex8px"><br></div>');
      if (s.ownrevolver >= 1 && t.norevolver !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.event = t.event;
              s.cash += t.off;
              s.ownrevolver -= 1;
              s.removebutt = true;
              s.gswordcap += 1;
            });
          });
          if (s.ownrevolver >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x10', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 10;
                s.ownrevolver -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x10</div>');
          }
          text('   ');
          if (s.ownrevolver >= 100) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x100', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 100;
                s.ownrevolver -= 100;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x100</div>');
          }
          text('   ');
          if (s.ownrevolver >= 500) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('x500', s.passa, () => {
                s.event = t.event;
                s.cash += t.off * 500;
                s.ownrevolver -= 500;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">x500</div>');
          }
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">x1</div>' +
            ' <div class="sellbutt ulvendorhalfown">x10</div>   <div class="sellbutt ulvendorhalfown">x100</div>' +
            ' <div class="sellbutt ulvendorhalfown">x500</div> </div>',
        );
      }
      text(' ');
      if (s.activeweapon === 'revolver' && s.ownrevolver <= 0) {
        s.activeweapon = 'fists';
      }
      text(' ');
    }
    text(' ');
    if (s.event === 125) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.wine));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.wine >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.wine -= 1;
              s.removebutt = true;
              s.winecap += 1;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.wine >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.wine -= 10;
              s.removebutt = true;
              s.winecap += 10;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.wine >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.wine -= 100;
              s.removebutt = true;
              s.winecap += 100;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.wine >= 1000) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1000', s.passa, () => {
              s.cash += t.off * 1000;
              s.wine -= 1000;
              s.removebutt = true;
              s.winecap += 1000;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1,000</div>');
        }
      });
    }
    text(' ');
    if (s.event === 126) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
          text('/unit');
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        print(setup.formatNumber(s.ownhandcomp3));
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row center' }, () => {
        if (s.ownhandcomp3 >= 1) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1', s.passa, () => {
              s.cash += t.off;
              s.ownhandcomp3 -= 1;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1</div>');
        }
        text('   ');
        if (s.ownhandcomp3 >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += t.off * 10;
              s.ownhandcomp3 -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.ownhandcomp3 >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += t.off * 100;
              s.ownhandcomp3 -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.ownhandcomp3 >= 1000) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1000', s.passa, () => {
              s.cash += t.off * 1000;
              s.ownhandcomp3 -= 1000;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1,000</div>');
        }
      });
    }
    text(' ');
    if (s.event === 127) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        if (s.ownwega === true) {
          text('Yes');
        } else {
          text('No');
        }
      });
      html('<br>');
      if (s.ownwega === true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownwega = false;
              s.removebutt = true;
            });
          });
          html('<div class="sellbutt ulvendorhalfown">Sell all</div>');
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            '   <div class="sellbutt ulvendorhalfown">Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 128) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownslwega, '$ownslwega');
        text(' units');
      });
      html('<br>');
      if (s.ownslwega >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownslwega -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownslwega >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownslwega -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownslwega * t.off;
              s.ownslwega = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 129) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.ownaplug4, '$ownaplug4');
        text(' units');
      });
      html('<br>');
      if (s.ownaplug4 >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.ownaplug4 -= 1;
              s.removebutt = true;
            });
          });
          if (s.ownaplug4 >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.ownaplug4 -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.ownaplug4 * t.off;
              s.ownaplug4 = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 130) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text('OFFERED PRICE: $');
          print(setup.formatNumber(t.off));
        });
      });
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.nstalon, '$nstalon');
        text(' units');
      });
      html('<br>');
      if (s.nstalon >= 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell', s.passa, () => {
              s.cash += t.off;
              s.nstalon -= 1;
              s.removebutt = true;
            });
          });
          if (s.nstalon >= 10) {
            el('div', { class: 'sellbutt ulvendorhalf' }, () => {
              link('Sell (10)', s.passa, () => {
                s.cash += t.off * 10;
                s.nstalon -= 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<div class="sellbutt ulvendorhalfown">Sell (10)</div>');
          }
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('Sell all', s.passa, () => {
              s.cash += s.nstalon * t.off;
              s.nstalon = 0;
              s.removebutt = true;
            });
          });
        });
      } else {
        html(
          '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
            ' <div class="sellbutt ulvendorhalfown">Sell (10)</div>   <div class="sellbutt ulvendorhalfown">' +
            'Sell all</div> </div>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 131) {
      html('<center><strong>OFFERED PRICE: $0.5</strong></center>');
      el('center', {}, () => {
        html('<strong>Owned:</strong> ');
        show(s.scrap, '$scrap');
        text(' units');
      });
      html('<br>');
      el('div', { class: 'row' }, () => {
        if (s.scrap >= 10) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x10', s.passa, () => {
              s.cash += 5;
              s.scrap -= 10;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x10</div>');
        }
        text('   ');
        if (s.scrap >= 100) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x100', s.passa, () => {
              s.cash += 50;
              s.scrap -= 100;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x100</div>');
        }
        text('   ');
        if (s.scrap >= 1000) {
          el('div', { class: 'sellbutt ulvendorhalf' }, () => {
            link('x1,000', s.passa, () => {
              s.cash += 500;
              s.scrap -= 1000;
              s.removebutt = true;
            });
          });
        } else {
          html('<div class="sellbutt ulvendorhalfown">x1,000</div>');
        }
      });
    }
  });
  t.event = s.event;
}
