// Migrated from Twine passage "Wp1Loot".
import { action, either, el, goto, html, image, s, setup, text } from '../../api';

export const meta = { name: 'Wp1Loot', tags: [] };

export default function p_Wp1Loot() {
  if (!setup.raanaExpandedEnabledV1677('katana') && s.wploot1 === 23) {
    html('<br>');
    s.wploot1 = 0;
    html('<br>');
  }
  html('<br>');
  el('div', { class: 'resholder center' }, () => {
    if (s.wploot1 === 1) {
      s.wpname1 = 'CROSSBOW';
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/crossbowbutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.owncrossbow += 1;
              text('     ');
              s.loot_bolts = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
        text(' ');
        if (s.state === 1) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/crossbowbutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.owncrossbow += 1;
              text('         ');
              s.loot_bolts = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot1 === 2) {
      s.wpname1 = 'PISTOL';
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/pistolbutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownpistol += 1;
              text('         ');
              s.loot_9mm = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
        text(' ');
        if (s.state === 1) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/pistolbutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownpistol += 1;
              text('         ');
              s.loot_9mm = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot1 === 3) {
      s.wpname1 = 'SHOTGUN';
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/shotgunbutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownshotgun += 1;
              text('         ');
              s.loot_12g = either(0, 0, 0, 5, 0, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
        text(' ');
        if (s.state === 1) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/shotgunbutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownshotgun += 1;
              text('         ');
              s.loot_12g = either(0, 0, 0, 5, 0, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot1 === 4) {
      s.wpname1 = 'RIFLE';
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/riflebutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownrifle += 1;
              text('         ');
              s.loot_306 = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15, 14, 0);
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
        text(' ');
        if (s.state === 1) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/riflebutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownrifle += 1;
              text('             ');
              s.loot_306 = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15, 14, 0);
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot1 === 5) {
      s.wpname1 = 'KNIFE';
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/knifebutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownknife += 1;
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
        text(' ');
        if (s.state === 1) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/knifebutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownknife += 1;
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot1 === 6) {
      s.wpname1 = 'SWORD';
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/swordbutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownsword += 1;
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
        text(' ');
        if (s.state === 1) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/swordbutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownsword += 1;
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot1 === 7) {
      s.wpname1 = 'COMBAT STAFF';
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/staffbutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownstaff += 1;
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
        text(' ');
        if (s.state === 1) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/staffbutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownstaff += 1;
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot1 === 8) {
      s.wpname1 = 'SLEDGEHAMMER';
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/sledgebutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownsledge += 1;
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
        text(' ');
        if (s.state === 1) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Weapons/sledgebutt.png">');
            },
            () => {
              text(' \t');
              if (s.adloot === true) {
                goto('AdLoot');
              } else {
                goto('LootRoom');
              }
              text(' \t');
              s.ownsledge += 1;
              text(' \t');
              s.wploot1 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot1 === 9) {
      s.wpname1 = '.45 REVOLVER';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/revolverbutt.png');
          },
          () => {
            text(' ');
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            text(' \t');
            s.ownrevolver += 1;
            text(' \t');
            if (s.scaving === 4) {
              s.pic = 35;
            }
            text(' \t');
            s.a45 += 20;
            text(' \t');
            s.wploot1 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot1 === 10) {
      s.wpname1 = 'AUTOMATIC RIFLE';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/autobutt.png');
          },
          () => {
            text(' ');
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            text(' \t');
            s.ownautorifle += 1;
            text('             ');
            s.loot_556 = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15, 14, 0);
            text(' \t');
            s.wploot1 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot1 === 11) {
      s.wpname1 = 'COILGUN';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/coilbutt.png');
          },
          () => {
            text(' ');
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            text(' \t');
            s.owncoil += 1;
            text('             ');
            s.loot_coil = either(0, 0, 0, 0, 6, 2, 4, 5, 0, 2, 3, 7, 15, 14, 0);
            text(' \t');
            s.wploot1 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot1 === 12) {
      s.wpname1 = 'PLASMA RIFLE';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/plasmabutt.png');
          },
          () => {
            text(' ');
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            text(' \t');
            s.ownplasma += 1;
            text('             ');
            s.loot_energy = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15, 14, 0);
            text(' \t');
            s.wploot1 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot1 === 13) {
      s.wpname1 = 'POWER KATANA';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/katanabutt.png');
          },
          () => {
            text(' ');
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            text(' \t');
            s.ownpowerkatana += 1;
            text(' \t');
            s.wploot1 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot1 === 14) {
      s.wpname1 = 'PIPE GUN';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/priflebutt.png');
          },
          () => {
            text(' ');
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            text(' \t');
            s.ownprifle += 1;
            text('                 ');
            s.loot_9mm = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15, 14, 0);
            text(' \t');
            s.wploot1 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot1 === 15) {
      s.wpname1 = 'GREAT SWORD';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/gswordbutt.png');
          },
          () => {
            text(' ');
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            text(' \t');
            s.owngsword += 1;
            text(' \t');
            s.wploot1 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot1 === 16) {
      s.wpname1 = 'WAKIZASHI';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/wakibutt.png');
          },
          () => {
            text(' ');
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            text(' \t');
            s.ownwaki += 1;
            text(' \t');
            s.wploot1 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot1 === 17) {
      s.wpname1 = 'SPEAR';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/spearbutt.png');
          },
          () => {
            text(' ');
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            text(' \t');
            s.ownspear += 1;
            text(' \t');
            s.wploot1 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot1 === 18) {
      s.wpname1 = '.50 cal RIFLE';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/50cbutt.png');
          },
          () => {
            text(' ');
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            text(' \t');
            s.own50c += 1;
            text(' \t');
            s.wploot1 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot1 === 19) {
      s.wpname1 = 'GREAT AXE';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/gaxebutt.png');
          },
          () => {
            text(' ');
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            text(' \t');
            s.owngaxe += 1;
            text(' \t');
            s.wploot1 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot1 === 20) {
      s.wpname1 = 'R-55 REVOLVER';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/r55butt.png');
          },
          () => {
            text(' ');
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            text(' \t');
            s.ownr55 += 1;
            text(' \t');
            s.wploot1 = 0;
            text(' ');
          },
        );
      });
    }
    text('  ');
    if (s.wploot1 === 21) {
      s.wpname1 = 'GRENADE LAUNCHER';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/glbutt.png');
          },
          () => {
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            s.owngl += 1;
            s.wploot1 = 0;
          },
        );
      });
    }
    text(' ');
    if (s.wploot1 === 22) {
      s.wpname1 = 'CYBER CANNON';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/cybercannonbutt.png');
          },
          () => {
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            s.owncyber += 1;
            s.wploot1 = 0;
          },
        );
      });
    }
    text('  ');
    if (s.wploot1 === 23) {
      s.wpname1 = 'DUAL POWER KATANA';
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/katanabutt.png');
          },
          () => {
            text(' ');
            if (s.adloot === true) {
              goto('AdLoot');
            } else {
              goto('LootRoom');
            }
            text(' ');
            s.owndualpowerkatana += 1;
            text(' ');
            s.wploot1 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot1 <= 0) {
      el('div', { class: 'opac' }, () => {
        if (s.state === 0) {
          html('<img src="Pics/Weapons/buttempty.png">');
        } else {
          html('<img src="Pics/Weapons/buttempty.png">');
        }
      });
    }
  });
}
