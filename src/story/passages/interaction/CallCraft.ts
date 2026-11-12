// Migrated from Twine passage "CallCraft".
import { el, html, image, print, s, setup, show, t, text } from '../../api';

export const meta = { name: 'CallCraft', tags: [] };

export default function p_CallCraft() {
  el('strong', {}, () => {
    text(' ');
    if (t.show !== true) {
      text(' ');
      if (t.call === 1) {
        text('COMBAT KNIFE');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownknife, '$ownknife');
          });
        }
      }
      text(' ');
      if (t.call === 2) {
        text('SWORD');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownsword, '$ownsword');
          });
        }
      }
      text(' ');
      if (t.call === 3) {
        text('CROSSBOW');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.owncrossbow, '$owncrossbow');
          });
        }
      }
      text(' ');
      if (t.call === 4) {
        text('9MM PISTOL');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownpistol, '$ownpistol');
          });
        }
      }
      text(' ');
      if (t.call === 5) {
        text('30-06 RIFLE');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownrifle, '$ownrifle');
          });
        }
      }
      text(' ');
      if (t.call === 6) {
        text('SHOTGUN');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownshotgun, '$ownshotgun');
          });
        }
      }
      text(' ');
      if (t.call === 7) {
        text('AUTOMATIC RIFLE');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownautorifle, '$ownautorifle');
          });
        }
      }
      text(' ');
      if (t.call === 8) {
        text('COIL GUN');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.owncoil, '$owncoil');
          });
        }
      }
      text(' ');
      if (t.call === 9) {
        text('PLASMA RIFLE');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownplasma, '$ownplasma');
          });
        }
      }
      text(' ');
      if (t.call === 10) {
        text('POWER KATANA');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownpowerkatana, '$ownpowerkatana');
          });
        }
      }
      text(' ');
      if (t.call === 11) {
        text('PIPE GUN');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownprifle, '$ownprifle');
          });
        }
      }
      text(' ');
      if (t.call === 12) {
        text('GREAT SWORD');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.owngsword, '$owngsword');
          });
        }
      }
      text(' ');
      if (t.call === 15) {
        text('TENDSTIM');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownstimb, '$ownstimb');
          });
        }
      }
      text(' ');
      if (t.call === 16) {
        text("DOCTOR'S KIT");
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.owndoctor, '$owndoctor');
          });
        }
      }
      text(' ');
      if (t.call === 17) {
        text('POWER CORE');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.pcores, '$pcores');
          });
        }
      }
      text(' ');
      if (t.call === 19) {
        text('INJECTOR');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.injectors, '$injectors');
          });
        }
      }
      text(' ');
      if (t.call === 20) {
        text('9MM BULLETS');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            print(setup.formatNumber(s.a9mm));
          });
        }
      }
      text(' ');
      if (t.call === 21) {
        text('SHOTGUN SHELLS');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            print(setup.formatNumber(s.a12g));
          });
        }
      }
      text(' ');
      if (t.call === 22) {
        text('30-06 BULLETS');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            print(setup.formatNumber(s.a306));
          });
        }
      }
      text(' ');
      if (t.call === 23) {
        text('7.62 BULLETS');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            print(setup.formatNumber(s.a556));
          });
        }
      }
      text(' ');
      if (t.call === 25) {
        text('MAG (COIL)');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            print(setup.formatNumber(s.acoil));
          });
        }
      }
      text(' ');
      if (t.call === 26) {
        text('PADDED ARMOR');
        t.currentsoak = s.paddedsoak;
      }
      text(' ');
      if (t.call === 27) {
        text('LEATHER ARMOR');
        t.currentsoak = s.leathersoak;
      }
      text(' ');
      if (t.call === 28) {
        text('HEAVY LEATHER ARMOR');
        t.currentsoak = s.hleathersoak;
      }
      text(' ');
      if (t.call === 29) {
        text('COMBAT ARMOR');
        t.currentsoak = s.combatsoak;
      }
      text(' ');
      if (t.call === 30) {
        text('DURAPLATE ARMOR');
        t.currentsoak = s.durasoak;
      }
      text(' ');
      if (t.call === 31) {
        text('H.U.L.C. ARMOR');
        t.currentsoak = s.hulcsoak;
      }
      text(' ');
      if (t.call === 32) {
        text('W.E.G.A. ARMOR');
        t.currentsoak = s.wegasoak;
      }
      text(' ');
      if (s.crafta === 4 && t.currentsoak >= 0) {
        html('<br><div class="tex12px"><br></div>');
        el('div', { class: 'tex12px' }, () => {
          html('<strong>Current Soak:</strong> ');
          show(t.currentsoak, '_currentsoak');
        });
      }
      text(' ');
      if (t.call === 33) {
        text('PADDED ARMOR (S)');
      }
      text(' ');
      if (t.call === 34) {
        text('LEATHER ARMOR (S)');
      }
      text(' ');
      if (t.call === 35) {
        text('H. LEATHER ARMOR (S)');
      }
      text(' ');
      if (t.call === 36) {
        text('COMBAT ARMOR (S)');
      }
      text(' ');
      if (t.call === 37) {
        text('DURAPLATE ARMOR (S)');
      }
      text(' ');
      if (t.call === 38) {
        text('SLAVE HARNESS');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownharness2, '$ownharness2');
          });
        }
      }
      text(' ');
      if (t.call === 39) {
        text('WHIPPING CANE');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownwhipstick, '$ownwhipstick');
          });
        }
      }
      text(' ');
      if (t.call === 40) {
        text('COMMON NECKLACE');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownnecklace1, '$ownnecklace1');
          });
        }
      }
      text(' ');
      if (t.call === 41) {
        text('GOLD NECKLACE');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownnecklace3, '$ownnecklace3');
          });
        }
      }
      text(' ');
      if (t.call === 42) {
        text('SPEAR');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownspear, '$ownspear');
          });
        }
      }
      text(' ');
      if (t.call === 43) {
        text('H.U.L.C. ARMOR (NPCs)');
      }
      text(' ');
      if (t.call === 44) {
        text('CROSSBOW BOLTS');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            print(setup.formatNumber(s.bolts));
          });
        }
      }
      text(' ');
      if (t.call === 45) {
        text('COMBAT STAFF');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownstaff, '$ownstaff');
          });
        }
      }
      text(' ');
      if (t.call === 46) {
        text('EMBRYL NECKLACE');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownnecklace5, '$ownnecklace5');
          });
        }
      }
      text(' ');
      if (t.call === 47) {
        text('DIAMOND NECKLACE');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownnecklace4, '$ownnecklace4');
          });
        }
      }
      text(' ');
      if (t.call === 48) {
        text('EMBRYL BUTT PLUG');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.ownaplug4, '$ownaplug4');
          });
        }
      }
      text(' ');
      if (t.call === 101) {
        text('FUSION GOLD');
        if (t.shownumb === true) {
          html('<br><div class="tex10px"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            text('Inventory: ');
            show(s.gold, '$gold');
          });
        }
      }
      text(' ');
    }
    text(' ');
  });
  text(' ');
  if (t.show === true) {
    text(' ');
    if (s.what === 1) {
      image(s.imgpath + 'Stuff/knife.png');
    }
    text(' ');
    if (s.what === 2) {
      image(s.imgpath + 'Stuff/sword.png');
    }
    text(' ');
    if (s.what === 3) {
      image(s.imgpath + 'Stuff/crossbow.png');
    }
    text(' ');
    if (s.what === 4) {
      image(s.imgpath + 'Stuff/pistol.png');
    }
    text(' ');
    if (s.what === 5) {
      image(s.imgpath + 'Stuff/rifle.png');
    }
    text(' ');
    if (s.what === 6) {
      image(s.imgpath + 'Stuff/shotgun.png');
    }
    text(' ');
    if (s.what === 7) {
      image(s.imgpath + 'Stuff/autorifle.png');
    }
    text(' ');
    if (s.what === 8) {
      image(s.imgpath + 'Stuff/coil.png');
    }
    text(' ');
    if (s.what === 9) {
      image(s.imgpath + 'Stuff/plasma.png');
    }
    text(' ');
    if (s.what === 10) {
      image(s.imgpath + 'Stuff/katana.png');
    }
    text(' ');
    if (s.what === 11) {
      image(s.imgpath + 'Stuff/prifle.png');
    }
    text(' ');
    if (s.what === 12) {
      image(s.imgpath + 'Stuff/gsword.png');
    }
    text(' ');
    if (s.what === 15) {
      image(s.imgpath + 'Stuff/tendstimb.png');
    }
    text(' ');
    if (s.what === 16) {
      image(s.imgpath + 'Stuff/doctorbig.png');
    }
    text(' ');
    if (s.what === 17) {
      image(s.imgpath + 'Stuff/powercore.png');
    }
    text(' ');
    if (s.what === 19) {
      image(s.imgpath + 'Stuff/injector.png');
    }
    text(' ');
    if (s.what === 101) {
      image(s.imgpath + 'Stuff/goldbig.png');
    }
    text(' ');
    if (s.what >= 20 && s.what <= 24) {
      image(s.imgpath + 'Stuff/ammo2.png');
    }
    text(' ');
    if (s.what === 25) {
      image(s.imgpath + 'Stuff/acoilbig.png');
    }
    text(' ');
    if (s.what === 26) {
      image(s.imgpath + 'Stuff/armorpadded.png');
    }
    text(' ');
    if (s.what === 27) {
      image(s.imgpath + 'Stuff/armorleather.png');
    }
    text(' ');
    if (s.what === 28) {
      image(s.imgpath + 'Stuff/armorhleather.png');
    }
    text(' ');
    if (s.what === 29) {
      image(s.imgpath + 'Stuff/armorcombat.png');
    }
    text(' ');
    if (s.what === 30) {
      image(s.imgpath + 'Stuff/armordura.png');
    }
    text(' ');
    if (s.what === 31 || s.what === 43) {
      image(s.imgpath + 'Stuff/hulc.png');
    }
    text(' ');
    if (s.what === 32) {
      image(s.imgpath + 'Stuff/armorwega.png');
    }
    text(' ');
    if (s.what === 33) {
      image(s.imgpath + 'Stuff/slpaddedbig.png');
    }
    text(' ');
    if (s.what === 34) {
      image(s.imgpath + 'Stuff/armorleathersl.png');
    }
    text(' ');
    if (s.what === 35) {
      image(s.imgpath + 'Stuff/armorhleathersl.png');
    }
    text(' ');
    if (s.what === 36) {
      image(s.imgpath + 'Stuff/armorcombatsl.png');
    }
    text(' ');
    if (s.what === 37) {
      image(s.imgpath + 'Stuff/armordura.png');
    }
    text(' ');
    if (s.what === 38) {
      image(s.imgpath + 'Stuff/harness.png');
    }
    text(' ');
    if (s.what === 39) {
      image(s.imgpath + 'Stuff/cane.png');
    }
    text(' ');
    if (s.what === 40) {
      image(s.imgpath + 'Stuff/necklace1.png');
    }
    text(' ');
    if (s.what === 41) {
      image(s.imgpath + 'Stuff/necklace3.png');
    }
    text(' ');
    if (s.what === 42) {
      image(s.imgpath + 'Stuff/spear.png');
    }
    text(' ');
    if (s.what === 44) {
      image(s.imgpath + 'Stuff/ammo.png');
    }
    text(' ');
    if (s.what === 45) {
      image(s.imgpath + 'Stuff/staff.png');
    }
    text(' ');
    if (s.what === 46) {
      image(s.imgpath + 'Stuff/necklace5.png');
    }
    text(' ');
    if (s.what === 47) {
      image(s.imgpath + 'Stuff/necklace4.png');
    }
    text(' ');
    if (s.what === 48) {
      image(s.imgpath + 'Stuff/plug4.png');
    }
    text(' ');
  }
}
