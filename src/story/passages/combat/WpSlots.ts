// Migrated from Twine passage "WpSlots" (tags: nobr).
import { capture, html, include, s, t, text } from '../../api';

export const meta = { name: 'WpSlots', tags: ['nobr'] };

export default function p_WpSlots() {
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
  if (s.take === 1) {
    text(' ');
    if (s.fisteq !== true) {
      text(' ');
      s.weaponadd = s.activeweapon;
      text(' ');
    }
    text(' ');
  }
  delete s.fisteq;
  if (
    s.mcwpslot1 === 0 &&
    s.mcwpslot1 !== s.activeweapon &&
    s.mcwpslot2 !== s.activeweapon &&
    s.mcwpslot3 !== s.activeweapon &&
    s.mcwpslot4 !== s.activeweapon &&
    s.weaponadd !== undefined
  ) {
    s.mcwpslot1 = s.weaponadd;
    t.adder = true;
  }
  if (
    s.mcwpslot2 === 0 &&
    s.mcwpslot1 !== s.activeweapon &&
    s.mcwpslot2 !== s.activeweapon &&
    s.mcwpslot3 !== s.activeweapon &&
    s.mcwpslot4 !== s.activeweapon &&
    s.weaponadd !== undefined
  ) {
    s.mcwpslot2 = s.weaponadd;
    t.adder = true;
  }
  if (
    s.mcwpslot3 === 0 &&
    s.mcwpslot1 !== s.activeweapon &&
    s.mcwpslot2 !== s.activeweapon &&
    s.mcwpslot3 !== s.activeweapon &&
    s.mcwpslot4 !== s.activeweapon &&
    s.weaponadd !== undefined
  ) {
    s.mcwpslot3 = s.weaponadd;
    t.adder = true;
  }
  if (
    s.mcwpslot4 === 0 &&
    s.mcwpslot1 !== s.activeweapon &&
    s.mcwpslot2 !== s.activeweapon &&
    s.mcwpslot3 !== s.activeweapon &&
    s.mcwpslot4 !== s.activeweapon &&
    s.weaponadd !== undefined
  ) {
    s.mcwpslot4 = s.weaponadd;
    t.adder = true;
  }
  if (t.adder === true) {
    text(' ');
    if (s.weaponadd === 'whipstick') {
      s.ownwhipstick -= 1;
    }
    text(' ');
    if (s.weaponadd === 'knife') {
      s.ownknife -= 1;
    }
    text(' ');
    if (s.weaponadd === 'staff') {
      s.ownstaff -= 1;
    }
    text(' ');
    if (s.weaponadd === 'sledge') {
      s.ownsledge -= 1;
    }
    text(' ');
    if (s.weaponadd === 'spear') {
      s.ownspear -= 1;
    }
    text(' ');
    if (s.weaponadd === 'waki') {
      s.ownwaki -= 1;
    }
    text(' ');
    if (s.weaponadd === 'sword') {
      s.ownsword -= 1;
    }
    text(' ');
    if (s.weaponadd === 'powerkatana') {
      s.ownpowerkatana -= 1;
    }
    text(' ');
    if (s.weaponadd === 'gaxe') {
      s.owngaxe -= 1;
    }
    text(' ');
    if (s.weaponadd === 'gsword') {
      s.owngsword -= 1;
    }
    text(' ');
    if (s.weaponadd === 'azuk') {
      s.ownazuk -= 1;
    }
    text(' ');
    if (s.weaponadd === 'mal') {
      s.ownmal -= 1;
    }
    text(' ');
    if (s.weaponadd === 'iceblade') {
      s.owniceblade -= 1;
    }
    text(' ');
    if (s.weaponadd === 'ss') {
      s.ownss -= 1;
    }
    text(' ');
    if (s.weaponadd === 'pistol') {
      s.ownpistol -= 1;
    }
    text(' ');
    if (s.weaponadd === 'crossbow') {
      s.owncrossbow -= 1;
    }
    text(' ');
    if (s.weaponadd === 'prifle') {
      s.ownprifle -= 1;
    }
    text(' ');
    if (s.weaponadd === 'rifle') {
      s.ownrifle -= 1;
    }
    text(' ');
    if (s.weaponadd === 'shotgun') {
      s.ownshotgun -= 1;
    }
    text(' ');
    if (s.weaponadd === 'revolver') {
      s.ownrevolver -= 1;
    }
    text(' ');
    if (s.weaponadd === 'automaticrifle') {
      s.ownautorifle -= 1;
    }
    text(' ');
    if (s.weaponadd === 'rifle50') {
      s.own50c -= 1;
    }
    text(' ');
    if (s.weaponadd === 'r55') {
      s.ownr55 -= 1;
    }
    text(' ');
    if (s.weaponadd === 'gl') {
      s.owngl -= 1;
    }
    text(' ');
    if (s.weaponadd === 'minigun') {
      s.ownminigun -= 1;
    }
    text(' ');
    if (s.weaponadd === 'plasma') {
      s.ownplasma -= 1;
    }
    text(' ');
    if (s.weaponadd === 'coil') {
      s.owncoil -= 1;
    }
    text(' ');
    if (s.weaponadd === 'neme') {
      s.ownneme -= 1;
    }
    text(' ');
    if (s.weaponadd === 'cybercannon') {
      s.owncyber -= 1;
    }
    text(' ');
  }
  delete t.adder;
  delete s.weaponadd;
  html(
    '<div class="tex6px"><br></div><div class="row"> <div class="wpboxname"><strong>EQUIPPED</strong>' +
      '</div> <div class="wpboxnr"><strong>DAMAGE</strong></div> <div class="wpboxnr"><strong>AP</strong>' +
      '</div> <div class="removewp"></div> </div><div class="tex5px"><br></div>',
  );
  t.slot = s.mcwpslot1;
  t.pos = 1;
  capture(['slot _pos'], () => {
    text(' ');
    include('DispWp');
    text(' ');
  });
  text(' ');
  t.slot = s.mcwpslot2;
  text(' ');
  t.pos = 2;
  text(' ');
  capture(['slot _pos'], () => {
    text(' ');
    include('DispWp');
    text(' ');
  });
  text(' ');
  t.slot = s.mcwpslot3;
  text(' ');
  t.pos = 3;
  text(' ');
  capture(['slot _pos'], () => {
    text(' ');
    include('DispWp');
    text(' ');
  });
  text(' ');
  t.slot = s.mcwpslot4;
  text(' ');
  t.pos = 4;
  text(' ');
  capture(['slot _pos'], () => {
    text(' ');
    include('DispWp');
    text(' ');
  });
  if (t.addback === 'whipstick') {
    s.ownwhipstick += 1;
  }
  if (t.addback === 'knife') {
    s.ownknife += 1;
  }
  if (t.addback === 'staff') {
    s.ownstaff += 1;
  }
  if (t.addback === 'sledge') {
    s.ownsledge += 1;
  }
  if (t.addback === 'spear') {
    s.ownspear += 1;
  }
  if (t.addback === 'waki') {
    s.ownwaki += 1;
  }
  if (t.addback === 'sword') {
    s.ownsword += 1;
  }
  if (t.addback === 'powerkatana') {
    s.ownpowerkatana += 1;
  }
  if (t.addback === 'gaxe') {
    s.owngaxe += 1;
  }
  if (t.addback === 'gsword') {
    s.owngsword += 1;
  }
  if (t.addback === 'azuk') {
    s.ownazuk += 1;
  }
  if (t.addback === 'mal') {
    s.ownmal += 1;
  }
  if (t.addback === 'iceblade') {
    s.owniceblade += 1;
  }
  if (t.addback === 'ss') {
    s.ownss += 1;
  }
  if (t.addback === 'pistol') {
    s.ownpistol += 1;
  }
  if (t.addback === 'crossbow') {
    s.owncrossbow += 1;
  }
  if (t.addback === 'prifle') {
    s.ownprifle += 1;
  }
  if (t.addback === 'rifle') {
    s.ownrifle += 1;
  }
  if (t.addback === 'shotgun') {
    s.ownshotgun += 1;
  }
  if (t.addback === 'revolver') {
    s.ownrevolver += 1;
  }
  if (t.addback === 'automaticrifle') {
    s.ownautorifle += 1;
  }
  if (t.addback === 'rifle50') {
    s.own50c += 1;
  }
  if (t.addback === 'r55') {
    s.ownr55 += 1;
  }
  if (t.addback === 'gl') {
    s.owngl += 1;
  }
  if (t.addback === 'minigun') {
    s.ownminigun += 1;
  }
  if (t.addback === 'plasma') {
    s.ownplasma += 1;
  }
  if (t.addback === 'coil') {
    s.owncoil += 1;
  }
  if (t.addback === 'neme') {
    s.ownneme += 1;
  }
  if (t.addback === 'cybercannon') {
    s.owncyber += 1;
  }
  delete t.addback;
}
