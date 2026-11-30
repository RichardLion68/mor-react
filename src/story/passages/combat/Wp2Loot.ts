// Migrated from Twine passage "Wp2Loot".
import { action, either, el, goto, html, image, s, setup, text } from '../../api';

export const meta = { name: 'Wp2Loot', tags: [] };

export default function p_Wp2Loot() {
  if (!setup.raanaExpandedEnabledV1677('katana') && s.wploot2 === 23) {
    html('<br>');
    s.wploot2 = 0;
    html('<br>');
  }
  html('<br>');
  el('div', { class: 'resholder center' }, () => {
    if (s.wploot2 === 1) {
      s.wpname2 = 'CROSSBOW';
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
              text('         ');
              s.loot_bolts = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot2 = 0;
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
              text('\t \t');
              s.owncrossbow += 1;
              text('         ');
              s.loot_bolts = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot2 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot2 === 2) {
      s.wpname2 = 'PISTOL';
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
              text('\t \t');
              s.ownpistol += 1;
              text('         ');
              s.loot_9mm = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot2 = 0;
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
              text('\t \t');
              s.ownpistol += 1;
              text('         ');
              s.loot_9mm = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot2 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot2 === 3) {
      s.wpname2 = 'SHOTGUN';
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
              text('\t \t');
              s.ownshotgun += 1;
              text('         ');
              s.loot_12g = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot2 = 0;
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
              text('\t \t');
              s.ownshotgun += 1;
              text('         ');
              s.loot_12g = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot2 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot2 === 4) {
      s.wpname2 = 'RIFLE';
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
              text('\t \t');
              s.ownrifle += 1;
              text('         ');
              s.loot_306 = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot2 = 0;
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
              text('\t \t');
              s.ownrifle += 1;
              text('         ');
              s.loot_306 = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
              text(' \t');
              s.wploot2 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot2 === 5) {
      s.wpname2 = 'KNIFE';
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
              text('\t \t');
              s.ownknife += 1;
              text(' \t');
              s.wploot2 = 0;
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
              text('\t \t');
              s.ownknife += 1;
              text(' \t');
              s.wploot2 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot2 === 6) {
      s.wpname2 = 'SWORD';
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
              text('\t \t');
              s.ownsword += 1;
              text(' \t');
              s.wploot2 = 0;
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
              text('\t \t');
              s.ownsword += 1;
              text(' \t');
              s.wploot2 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot2 === 7) {
      s.wpname2 = 'COMBAT STAFF';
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
              text('\t \t');
              s.ownstaff += 1;
              text(' \t');
              s.wploot2 = 0;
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
              text('\t \t');
              s.ownstaff += 1;
              text(' \t');
              s.wploot2 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot2 === 8) {
      s.wpname2 = 'SLEDGEHAMMER';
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
              text('\t \t');
              s.ownsledge += 1;
              text(' \t');
              s.wploot2 = 0;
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
              text('\t \t');
              s.ownsledge += 1;
              text(' \t');
              s.wploot2 = 0;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.wploot2 === 9) {
      s.wpname2 = '.45 REVOLVER';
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
            s.wploot2 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot2 === 10) {
      s.wpname2 = 'AUTOMATIC RIFLE';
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
            text('         ');
            s.loot_556 = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
            text(' \t');
            s.wploot2 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot2 === 11) {
      s.wpname2 = 'COILGUN';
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
            text('         ');
            s.loot_coil = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
            text(' \t');
            s.wploot2 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot2 === 12) {
      s.wpname2 = 'PLASMA RIFLE';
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
            text('         ');
            s.loot_energy = either(0, 0, 0, 5, 6, 2, 4, 5, 0, 2, 3, 7, 15);
            text(' \t');
            s.wploot2 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot2 === 13) {
      s.wpname2 = 'POWER KATANA';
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
            s.wploot2 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot2 === 14) {
      s.wpname2 = 'PIPE GUN';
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
            s.wploot2 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot2 === 15) {
      s.wpname2 = 'GREAT SWORD';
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
            s.wploot2 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot2 === 16) {
      s.wpname2 = 'WAKIZASHI';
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
            s.wploot2 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot2 === 17) {
      s.wpname2 = 'SPEAR';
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
            s.wploot2 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot2 === 18) {
      s.wpname2 = '.50 cal RIFLE';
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
            s.wploot2 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot2 === 19) {
      s.wpname2 = 'GREAT AXE';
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
            s.wploot2 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot2 === 20) {
      s.wpname2 = 'R-55 REVOLVER';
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
            s.wploot2 = 0;
            text(' ');
          },
        );
      });
    }
    text('  ');
    if (s.wploot2 === 21) {
      s.wpname2 = 'GRENADE LAUNCHER';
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
            s.wploot2 = 0;
          },
        );
      });
    }
    text(' ');
    if (s.wploot2 === 22) {
      s.wpname2 = 'CYBER CANNON';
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
            s.wploot2 = 0;
          },
        );
      });
    }
    text('  ');
    if (s.wploot2 === 23) {
      s.wpname2 = 'DUAL POWER KATANA';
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
            s.wploot2 = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.wploot2 <= 0) {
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
