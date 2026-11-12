// Migrated from Twine passage "PlayerSlot".
import { el, html, image, s, showMeter, t, text } from '../../api';

export const meta = { name: 'PlayerSlot', tags: [] };

export default function p_PlayerSlot() {
  if (s.masterhealth >= 1) {
    if (
      s.activeweapon === 'automaticrifle' ||
      s.activeweapon === 'rifle' ||
      s.activeweapon === 'shotgun' ||
      s.activeweapon === 'crossbow' ||
      s.activeweapon === 'coil' ||
      s.activeweapon === 'plasma' ||
      s.activeweapon === 'rifle50' ||
      s.activeweapon === 'prifle' ||
      s.activeweapon === 'cybercannon' ||
      s.activeweapon === 'neme'
    ) {
      t.playshow = 1;
    }
    if (s.activeweapon === 'pistol' || s.activeweapon === 'revolver' || s.activeweapon === 'r55') {
      t.playshow = 2;
    }
    if (
      s.activeweapon === 'sword' ||
      s.activeweapon === 'whipstick' ||
      s.activeweapon === 'powerkatana' ||
      s.activeweapon === 'waki' ||
      s.activeweapon === 'iceblade' ||
      s.activeweapon === 'ss'
    ) {
      t.playshow = 3;
    }
    if (s.activeweapon === 'knife') {
      t.playshow = 4;
    }
    if (s.activeweapon === 'gl') {
      t.playshow = 5;
    }
    if (s.activeweapon === 'minigun') {
      t.playshow = 5;
    }
    if (s.activeweapon === 'sledge') {
      t.playshow = 7;
    }
    if (s.activeweapon === 'staff') {
      t.playshow = 8;
    }
    if (s.activeweapon === 'fists') {
      t.playshow = 9;
    }
    if (s.activeweapon === 'gsword') {
      t.playshow = 10;
    }
    if (s.activeweapon === 'spear') {
      t.playshow = 11;
    }
    if (s.activeweapon === 'mal') {
      t.playshow = 12;
    }
    if (s.activeweapon === 'gaxe') {
      t.playshow = 13;
    }
    if (s.activeweapon === 'azuk') {
      t.playshow = 10;
    }
    if (s.mctraitpac >= 75) {
      t.playshow = 99;
    }
    html('<div class="combattex"><br><br><br><br></div>');
    el('div', { class: 'cpic' }, () => {
      if (
        s.armorwear === 'combat' ||
        s.armorwear === 'duraplate' ||
        s.armorwear === 'weave' ||
        s.armorwear === 'stealth'
      ) {
        text(' ');
        if (t.playshow === 1) {
          image(s.imgpath + 'Combat/playercombatauto.png');
        }
        text(' ');
        if (t.playshow === 2) {
          image(s.imgpath + 'Combat/playercombatgun.png');
        }
        text(' ');
        if (t.playshow === 3) {
          image(s.imgpath + 'Combat/playercombatsword.png');
        }
        text(' ');
        if (t.playshow === 4) {
          image(s.imgpath + 'Combat/playercombatknife.png');
        }
        text(' ');
        if (t.playshow === 5) {
          image(s.imgpath + 'Combat/playercombatgl.png');
        }
        text(' ');
      }
      text(' ');
      if (s.armorwear === 'hulc') {
        text(' ');
        if (t.playshow === 1) {
          image(s.imgpath + 'Combat/playerhulcauto.png');
        }
        text(' ');
        if (t.playshow === 2) {
          image(s.imgpath + 'Combat/playerhulcgun.png');
        }
        text(' ');
        if (t.playshow === 3) {
          image(s.imgpath + 'Combat/playerhulcsword.png');
        }
        text(' ');
        if (t.playshow === 4) {
          image(s.imgpath + 'Combat/playerhulcknife.png');
        }
        text(' ');
        if (t.playshow === 5) {
          image(s.imgpath + 'Combat/playerhulcgl.png');
        }
        text(' ');
        if (t.playshow === 10) {
          image(s.imgpath + 'Combat/playerhulcgsword.png');
        }
        text(' ');
      }
      text(' ');
      if (s.armorwear === 'wega') {
        text(' ');
        if (t.playshow === 1) {
          image(s.imgpath + 'Combat/playerwegaauto.png');
        }
        text(' ');
        if (t.playshow === 2) {
          image(s.imgpath + 'Combat/playerwegagun.png');
        }
        text(' ');
        if (t.playshow === 3) {
          image(s.imgpath + 'Combat/playerwegasword.png');
        }
        text(' ');
        if (t.playshow === 4) {
          image(s.imgpath + 'Combat/playerwegaknife.png');
        }
        text(' ');
        if (t.playshow === 5) {
          image(s.imgpath + 'Combat/playerwegaauto.png');
        }
        text(' ');
        if (t.playshow === 10) {
          image(s.imgpath + 'Combat/playerwegagsword.png');
        }
        text(' ');
        if (t.playshow === 13) {
          image(s.imgpath + 'Combat/playerwegagaxe.png');
        }
        text(' ');
      }
      text(' ');
      if (
        s.armorwear !== 'combat' &&
        s.armorwear !== 'duraplate' &&
        s.armorwear !== 'weave' &&
        s.armorwear !== 'stealth' &&
        s.armorwear !== 'hulc' &&
        s.armorwear !== 'wega'
      ) {
        text(' ');
        if (t.playshow === 1) {
          image(s.imgpath + 'Combat/playerauto.png');
        }
        text(' ');
        if (t.playshow === 2) {
          image(s.imgpath + 'Combat/playergun.png');
        }
        text(' ');
        if (t.playshow === 3) {
          image(s.imgpath + 'Combat/playersword.png');
        }
        text(' ');
        if (t.playshow === 4) {
          image(s.imgpath + 'Combat/playerknife.png');
        }
        text(' ');
        if (t.playshow === 5) {
          image(s.imgpath + 'Combat/playergl.png');
        }
        text(' ');
      }
      text(' ');
      if (t.playshow === 7) {
        image(s.imgpath + 'Combat/playersledge.png');
      }
      text(' ');
      if (t.playshow === 8) {
        image(s.imgpath + 'Combat/playerstaff.png');
      }
      text(' ');
      if (t.playshow === 9) {
        image(s.imgpath + 'Combat/playerunarmed.png');
      }
      text(' ');
      if (t.playshow === 10 && s.armorwear !== 'wega' && s.armorwear !== 'hulc') {
        image(s.imgpath + 'Combat/playergsword.png');
      }
      text(' ');
      if (t.playshow === 11) {
        image(s.imgpath + 'Combat/playerspear.png');
      }
      text(' ');
      if (t.playshow === 12) {
        image(s.imgpath + 'Combat/playermal.png');
      }
      text(' ');
      if (t.playshow === 13 && s.armorwear !== 'wega') {
        image(s.imgpath + 'Combat/playergaxe.png');
      }
      text(' ');
      if (t.playshow === 99) {
        image(s.imgpath + 'Combat/playerpaci.png');
      }
    });
  }
  text(' ');
  if (s.masterhealth <= 0) {
    html('<div class="combattex"><br><br><br><br></div>');
    el('div', { class: 'cpic' }, () => {
      image(s.imgpath + 'Combat/plko.png');
    });
  }
  text(' ');
  if (s.masterhealth >= 1) {
    el('div', { class: 'meterdef' }, () => {
      html('<div class="tex5px"> <br> </div>');
      showMeter('mbar', s.masterhealth / s.mastermaxhealth);
    });
  }
}
