// Migrated from Twine passage "SpeLoot".
import { action, el, goto, html, image, s, setup, text } from '../../api';

export const meta = { name: 'SpeLoot', tags: [] };

export default function p_SpeLoot() {
  if (!setup.raanaExpandedEnabledV1677('katana') && s.speloot === 35) {
    html('<br>');
    s.speloot = 0;
    html('<br>');
  }
  html('<br>');
  el('div', { class: 'resholder center' }, () => {
    if (s.speloot === 1) {
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/qpics/gunstocks.png">');
            },
            () => {
              text(' \t');
              goto('LootRoom');
              text(' \t');
              s.owngs = 1;
              text(' ');
              s.speloot = 0;
              text(' \t\t');
              s.take = 3;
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
              html('<img src="Pics/qpics/gunstocks.png">');
            },
            () => {
              text(' \t');
              goto('LootRoom');
              text(' \t');
              s.owngs = 1;
              text(' ');
              s.speloot = 0;
              text(' \t\t');
              s.take = 3;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.speloot === 2) {
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Stuff/teddy.png">');
            },
            () => {
              text(' \t');
              goto('AdLoot');
              text(' \t');
              s.ownteddy += 1;
              text(' ');
              s.speloot = 0;
              text(' \t\t');
              s.take = 3;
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
              html('<img src="Pics/Stuff/teddy.png">');
            },
            () => {
              text(' \t');
              goto('AdLoot');
              text(' \t');
              s.ownteddy += 1;
              text(' ');
              s.speloot = 0;
              text(' \t\t');
              s.take = 3;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.speloot === 3) {
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Stuff/key.png">');
            },
            () => {
              text(' \t');
              goto('AdLoot');
              text(' \t');
              s.ownkey = true;
              text(' ');
              s.speloot = 0;
              text(' \t\t');
              s.take = 3;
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
              html('<img src="Pics/Stuff/key.png">');
            },
            () => {
              text(' \t');
              goto('AdLoot');
              text(' \t');
              s.ownkey = true;
              text(' ');
              s.speloot = 0;
              text(' \t\t');
              s.take = 3;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.speloot === 4) {
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/Stuff/pent.png">');
            },
            () => {
              text(' \t');
              goto('LootRoom');
              text(' \t');
              s.ownpentacle = 1;
              text(' ');
              s.speloot = 0;
              text(' \t\t');
              s.take = 3;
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
              html('<img src="Pics/Stuff/pent.png">');
            },
            () => {
              text(' \t');
              goto('LootRoom');
              text(' \t');
              s.ownpentacle = 1;
              text(' ');
              s.speloot = 0;
              text(' \t\t');
              s.take = 3;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.speloot === 5) {
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/qpics/stuff/guardpaper.png">');
            },
            () => {
              text(' \t');
              goto('LootRoom');
              text(' \t');
              s.ownpaper = 1;
              text(' ');
              s.speloot = 0;
              text(' \t\t');
              s.take = 3;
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
              html('<img src="Pics/qpics/stuff/guardpaper.png">');
            },
            () => {
              text(' \t');
              goto('LootRoom');
              text(' \t');
              s.ownpaper = 1;
              text(' ');
              s.speloot = 0;
              text(' \t\t');
              s.take = 3;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.speloot === 6) {
      el('div', { class: 'lighthover' }, () => {
        if (s.state === 0) {
          text(' ');
          action(
            () => {
              html('<img src="Pics/qpics/stuff/ledger.png">');
            },
            () => {
              text(' \t');
              goto('AdLoot');
              text(' \t');
              s.ownledger = 1;
              text(' ');
              s.speloot = 0;
              text(' \t\t');
              s.take = 3;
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
              html('<img src="Pics/qpics/stuff/ledger.png">');
            },
            () => {
              text(' \t');
              goto('AdLoot');
              text(' \t');
              s.ownledger = 1;
              text(' ');
              s.speloot = 0;
              text(' \t\t');
              s.take = 3;
              text(' ');
            },
          );
          text(' ');
        }
      });
    }
    text(' ');
    if (s.speloot === 7) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'qpics/stuff/nikacloth.png');
          },
          () => {
            text(' \t');
            goto('AdLoot');
            text(' \t');
            s.ownclothing = 1;
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 8) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'qpics/stuff/ledger.png');
          },
          () => {
            text(' \t');
            goto('AdLoot');
            text(' \t');
            s.acabook4 = 1;
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 9) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'qpics/stuff/guardpaper.png');
          },
          () => {
            text(' \t');
            goto('AdLoot');
            text(' \t');
            s.wateryspec3 = 2;
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 10) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'qpics/stuff/ledger.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' \t');
            s.wateryspec4 = 2;
            text(' \t');
            s.foundbook = true;
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 11) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'qpics/stuff/ledger.png');
          },
          () => {
            text(' \t');
            goto('AdLoot');
            text(' \t');
            s.ownbrobook2 = 1;
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 12) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'qpics/stuff/ledger.png');
          },
          () => {
            text(' \t');
            goto('AdLoot');
            text(' \t');
            s.quest_yid = 3;
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 13) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Stuff/breakerbutt.png');
          },
          () => {
            text(' \t');
            goto('AdLoot');
            text(' \t');
            s.ownbreaker += 1;
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 14) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'qpics/stuff/ledger.png');
          },
          () => {
            text(' \t');
            goto('AdLoot');
            text(' \t');
            s.oldone3 = 1;
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
          },
        );
      });
    }
    text('  ');
    if (s.speloot === 16) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Stuff/holibutt.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' \t\t');
            s.ownholicron = 1;
            text(' \t\t');
            s.quest_amel = 7;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 17) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Stuff/idolbutt.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' \t\t');
            s.bhidol = 3;
            text(' \t\t');
            if (s.ownidol === undefined) {
              s.ownidol = 1;
            } else {
              s.ownidol += 1;
            }
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 18) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Stuff/hulcparts.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' \t\t');
            s.ownhulcparts += 3;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 19) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Stuff/hulcparts.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' \t\t');
            s.ownhulcparts += 2;
            text('         ');
            s.loothulc -= 1;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 20) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/minigunbutt.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' \t\t');
            s.ownminigun += 1;
            text('         ');
            s.a556 += 102;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 21) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/azukbutt.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' \t\t');
            s.ownazuk = 1;
            text('      ');
            s.tookazuk = true;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 22 && s.dengibook2 === undefined) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'qpics/stuff/ledger.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' \t');
            s.dengibook2 = 1;
            text(' ');
            s.speloot = 0;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 23) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Stuff/peltbutt.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
            s.tookpelt = true;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 24) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Stuff/documentbutt.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
            s.quest_book3 = 2;
            text(' ');
            s.tooksbook = true;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 25) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Stuff/mastersbutt.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
            s.quest_armand = 13;
            text(' ');
            s.tookmasters = true;
            text(' ');
            s.tookmasters2 = true;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 26) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'qpics/stuff/ledger.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
            s.quest_ellen = 6;
            text(' ');
            s.tookellen = true;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 28) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'qpics/stuff/letter.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
            s.tooksnake = true;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 29) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Weapons/cybercannonbutt.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
            s.owncyber += 1;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 30) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Stuff/money.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text('         ');
            if (s.mctraitpin >= 100) {
              s.cash += 3000;
            } else {
              s.cash += 50000;
            }
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 31) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Stuff/apeskullbutt.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
            s.ownapeskull += 1;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 32) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Stuff/tailmeatbutt.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
            s.tooktailmeat = true;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot === 33) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Stuff/nstalonbutt.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
            s.tooknstalon = true;
            text(' ');
          },
        );
      });
    }
    text('  ');
    if (s.speloot === 34) {
      el('div', { class: 'lighthover' }, () => {
        action(
          () => {
            image(s.imgpath + 'Stuff/swagbutt.png');
          },
          () => {
            text(' \t');
            goto('LootRoom');
            text(' ');
            s.speloot = 0;
            text(' \t\t');
            s.take = 3;
            text(' ');
            s.tookmarsc = 1;
            text(' ');
          },
        );
      });
    }
    text('  ');
    if (s.speloot === 35) {
      el('div', { class: 'lighthover raana-dual-katana-loot-v1671' }, () => {
        action(
          () => {
            html('<img src="Mods/HouseWars/Dual-Katana_slot.png">');
          },
          () => {
            text(' ');
            goto('LootRoom');
            s.owndualpowerkatana += 1;
            s.speloot = 0;
            s.take = 3;
            text(' ');
          },
        );
      });
    }
    text(' ');
    if (s.speloot <= 0) {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + 'Weapons/buttempty.png');
      });
    }
  });
}
