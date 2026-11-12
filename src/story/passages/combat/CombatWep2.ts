// Migrated from Twine passage "CombatWep2".
import { s, t, text } from '../../api';

export const meta = { name: 'CombatWep2', tags: [] };

export default function p_CombatWep2() {
  text(' ');
  if (s.round === 1) {
    text('  ');
    if (s.wheel === 1) {
      text(' ');
      if (t.ownfists >= 1) {
        text(' ');
        s.activeweapon = 'fists';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 2) {
      text(' ');
      if (t.ownwhipstick >= 1) {
        text(' ');
        s.activeweapon = 'whipstick';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 1;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 3;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 3) {
      text(' ');
      if (t.ownknife >= 1) {
        text(' ');
        s.activeweapon = 'knife';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 2;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 4;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 4) {
      text(' ');
      if (t.ownsword >= 1) {
        text(' ');
        s.activeweapon = 'sword';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 3;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 5;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 5) {
      text(' ');
      if (t.ownstaff >= 1) {
        text(' ');
        s.activeweapon = 'staff';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 4;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 6;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 6) {
      text(' ');
      if (t.ownsledge >= 1) {
        text(' ');
        s.activeweapon = 'sledge';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 5;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 7;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 7) {
      text(' ');
      if (t.owncrossbow >= 1) {
        text(' ');
        s.activeweapon = 'crossbow';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 6;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 8;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 8) {
      text(' ');
      if (t.ownpistol >= 1) {
        text(' ');
        s.activeweapon = 'pistol';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 7;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 9;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 9) {
      text(' ');
      if (t.ownrifle >= 1) {
        text(' ');
        s.activeweapon = 'rifle';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 8;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 10;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 10) {
      text(' ');
      if (t.ownshotgun >= 1) {
        text(' ');
        s.activeweapon = 'shotgun';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 9;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 11;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 11) {
      text(' ');
      if (t.ownautorifle >= 1) {
        text(' ');
        s.activeweapon = 'automaticrifle';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 10;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 12;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 12) {
      text(' ');
      if (t.ownrevolver >= 1) {
        text(' ');
        s.activeweapon = 'revolver';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 11;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 13;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 13) {
      text(' ');
      if (t.owncoil >= 1) {
        text(' ');
        s.activeweapon = 'coil';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 12;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 14;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 14) {
      text(' ');
      if (t.ownplasma >= 1) {
        text(' ');
        s.activeweapon = 'plasma';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 13;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 15;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 15) {
      text(' ');
      if (t.ownpowerkatana >= 1) {
        text(' ');
        s.activeweapon = 'powerkatana';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 14;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 16;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 16) {
      text(' ');
      if (t.owngsword >= 1) {
        text(' ');
        s.activeweapon = 'gsword';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 15;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 17;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 17) {
      text(' ');
      if (t.ownprifle >= 1) {
        text(' ');
        s.activeweapon = 'prifle';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 16;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 18;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 18) {
      text(' ');
      if (t.own50c >= 1) {
        text(' ');
        s.activeweapon = 'rifle50';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 17;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 19;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 19) {
      text(' ');
      if (t.ownwaki >= 1) {
        text(' ');
        s.activeweapon = 'waki';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 18;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 20;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 20) {
      text(' ');
      if (t.ownspear >= 1) {
        text(' ');
        s.activeweapon = 'spear';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 19;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 21;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 21) {
      text(' ');
      if (t.owngl >= 1) {
        text(' ');
        s.activeweapon = 'gl';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 20;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 22;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 22) {
      text(' ');
      if (t.owncyber >= 1) {
        text(' ');
        s.activeweapon = 'cybercannon';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 21;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 23;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 23) {
      text(' ');
      if (t.ownminigun >= 1) {
        text(' ');
        s.activeweapon = 'minigun';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 22;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 24;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 24) {
      text(' ');
      if (t.ownmal >= 1) {
        text(' ');
        s.activeweapon = 'mal';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 23;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 25;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 25) {
      text(' ');
      if (t.ownneme >= 1) {
        text(' ');
        s.activeweapon = 'neme';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 24;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 26;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 26) {
      text(' ');
      if (t.owniceblade >= 1) {
        text(' ');
        s.activeweapon = 'iceblade';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 25;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 27;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 27) {
      text(' ');
      if (t.owngaxe >= 1) {
        text(' ');
        s.activeweapon = 'gaxe';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 26;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 28;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 28) {
      text(' ');
      if (t.ownazuk >= 1) {
        text(' ');
        s.activeweapon = 'azuk';
        text(' ');
        s.meleeequip = true;
        text(' ');
        s.rangedequip = false;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 27;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 29;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 29) {
      text(' ');
      if (t.ownr55 >= 1) {
        text(' ');
        s.activeweapon = 'r55';
        text(' ');
        s.meleeequip = false;
        text(' ');
        s.rangedequip = true;
        text(' ');
        delete s.minus;
        text(' ');
        delete s.plus;
        text(' ');
      } else {
        text(' ');
        if (s.minus === true) {
          s.wheel = 1;
        }
        text(' ');
        if (s.plus === true) {
          s.wheel = 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.wheel === 0) {
      s.wheel = 2;
    }
    text(' ');
    if (s.minus === true) {
      text(' ');
      if (s.wheel === 29) {
        text(' ');
        if (t.ownr55 >= 1) {
          text(' ');
          s.activeweapon = 'r55';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 28;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 28) {
        text(' ');
        if (t.ownazuk >= 1) {
          text(' ');
          s.activeweapon = 'azuk';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 27;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 27) {
        text(' ');
        if (t.owngaxe >= 1) {
          text(' ');
          s.activeweapon = 'gaxe';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 26;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 26) {
        text(' ');
        if (t.owniceblade >= 1) {
          text(' ');
          s.activeweapon = 'iceblade';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 25;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 25) {
        text(' ');
        if (t.ownneme >= 1) {
          text(' ');
          s.activeweapon = 'neme';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 24;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 24) {
        text(' ');
        if (t.ownmal >= 1) {
          text(' ');
          s.activeweapon = 'mal';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 23;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 23) {
        text(' ');
        if (t.ownminigun >= 1) {
          text(' ');
          s.activeweapon = 'minigun';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 22;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 22) {
        text(' ');
        if (t.owncyber >= 1) {
          text(' ');
          s.activeweapon = 'cybercannon';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 21;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 21) {
        text(' ');
        if (t.owngl >= 1) {
          text(' ');
          s.activeweapon = 'gl';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 20;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 20) {
        text(' ');
        if (t.ownspear >= 1) {
          text(' ');
          s.activeweapon = 'spear';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 19;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 19) {
        text(' ');
        if (t.ownwaki >= 1) {
          text(' ');
          s.activeweapon = 'waki';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 18;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 18) {
        text(' ');
        if (t.own50c >= 1) {
          text(' ');
          s.activeweapon = 'rifle50';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 17;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 17) {
        text(' ');
        if (t.ownprifle >= 1) {
          text(' ');
          s.activeweapon = 'prifle';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 16;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 16) {
        text(' ');
        if (t.owngsword >= 1) {
          text(' ');
          s.activeweapon = 'gsword';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 15;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 15) {
        text(' ');
        if (t.ownpowerkatana >= 1) {
          text(' ');
          s.activeweapon = 'powerkatana';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 14;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 14) {
        text(' ');
        if (t.ownplasma >= 1) {
          text(' ');
          s.activeweapon = 'plasma';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 13;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 13) {
        text(' ');
        if (t.owncoil >= 1) {
          text(' ');
          s.activeweapon = 'coil';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 12;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 12) {
        text(' ');
        if (t.ownrevolver >= 1) {
          text(' ');
          s.activeweapon = 'revolver';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 11;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 11) {
        text(' ');
        if (t.ownautorifle >= 1) {
          text(' ');
          s.activeweapon = 'automaticrifle';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 10;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 10) {
        text(' ');
        if (t.ownshotgun >= 1) {
          text(' ');
          s.activeweapon = 'shotgun';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 9;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 9) {
        text(' ');
        if (t.ownrifle >= 1) {
          text(' ');
          s.activeweapon = 'rifle';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 8;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 8) {
        text(' ');
        if (t.ownpistol >= 1) {
          text(' ');
          s.activeweapon = 'pistol';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 7;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 7) {
        text(' ');
        if (t.owncrossbow >= 1) {
          text(' ');
          s.activeweapon = 'crossbow';
          text(' ');
          s.meleeequip = false;
          text(' ');
          s.rangedequip = true;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 6;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 6) {
        text(' ');
        if (t.ownsledge >= 1) {
          text(' ');
          s.activeweapon = 'sledge';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 5;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 5) {
        text(' ');
        if (t.ownstaff >= 1) {
          text(' ');
          s.activeweapon = 'staff';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 4;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 4) {
        text(' ');
        if (t.ownsword >= 1) {
          text(' ');
          s.activeweapon = 'sword';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 3) {
        text(' ');
        if (t.ownknife >= 1) {
          text(' ');
          s.activeweapon = 'knife';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.wheel === 2) {
        text(' ');
        if (t.ownwhipstick >= 1) {
          text(' ');
          s.activeweapon = 'whipstick';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          s.wheel = 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.wheel === 1) {
        text(' ');
        if (t.ownfists >= 1) {
          text(' ');
          s.activeweapon = 'fists';
          text(' ');
          s.meleeequip = true;
          text(' ');
          s.rangedequip = false;
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        } else {
          text(' ');
          delete s.minus;
          text(' ');
          delete s.plus;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      delete s.minus;
      text(' ');
    }
    text('  ');
  }
}
