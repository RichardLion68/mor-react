// Migrated from Twine passage "Move" (tags: nobr).
import { el, html, image, imageLink, include, link, s, setup, show, t, text } from '../../api';

export const meta = { name: 'Move', tags: ['nobr'] };

export default function p_Move() {
  setup.raanaGarrisonEnsureSlotsV1645();
  if (s.movepage === undefined || s.movepage < 1 || s.movepage > 3) {
    s.movepage = 1;
  }
  if (s.movepage === 2 && s.ownannex2 !== true) {
    s.movepage = 1;
  }
  if (s.movepage === 3 && setup.raanaGarrisonDormLevelV1645() < 1) {
    s.movepage = 1;
  }
  if (s.ownannex2 === true || setup.raanaGarrisonDormLevelV1645() >= 1) {
    el('center', {}, () => {
      el('div', { class: 'storytop' }, () => {
        html('<br>');
        el('div', { class: 'row' }, () => {
          html('<div class="resholder"></div>');
          el('div', { class: 'resholder right' }, () => {
            html('<div class="tex5px"><br></div>');
            if (s.movepage >= 2) {
              el('div', { class: 'lighthover' }, () => {
                imageLink(s.imgpath + 'Butt/carrowleft.png', 'SMenu2', () => {
                  s.movepage = s.movepage === 3 && s.ownannex2 !== true ? 1 : s.movepage - 1;
                });
              });
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/carrowleft.png');
              });
            }
          });
          html('<div class="resholderbig"></div><div class="resholderbig"></div>');
          el('div', { class: 'resholder left' }, () => {
            html('<div class="tex5px"><br></div>');
            if (
              (s.movepage === 1 && (s.ownannex2 === true || setup.raanaGarrisonDormLevelV1645() >= 1)) ||
              (s.movepage === 2 && setup.raanaGarrisonDormLevelV1645() >= 1)
            ) {
              el('div', { class: 'lighthover' }, () => {
                imageLink(s.imgpath + 'Butt/carrowright.png', 'SMenu2', () => {
                  s.movepage = s.movepage === 1 && s.ownannex2 !== true ? 3 : s.movepage + 1;
                });
              });
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/carrowright.png');
              });
            }
          });
          html('<div class="resholder"></div>');
        });
      });
    });
  }
  el('div', { class: 'headsign' }, () => {
    text('move (');
    show(t.girlname, '_girlname');
    text(')');
  });
  el('div', { class: 'padd10right' }, () => {
    t.cactnpc = s.activenpc;
    t.cactnpc += 1;
    if (s.movepage === undefined) {
      s.movepage = 1;
    }
    if (s.movepage === 1) {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholdermed' }, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              link(
                () => show(s.npcpage.name1, '$npcpage.name1'),
                'SMenu2',
                () => {
                  s.npcpage.number = 1;
                },
              );
            });
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[1] === 0) {
              link('1', 'SMenu2', () => {
                s.slot[1] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 1;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[2] === 0) {
              link('2', 'SMenu2', () => {
                s.slot[2] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 2;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[3] === 0) {
              link('3', 'SMenu2', () => {
                s.slot[3] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 3;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[4] === 0) {
              link('4', 'SMenu2', () => {
                s.slot[4] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 4;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[5] === 0) {
              link('5', 'SMenu2', () => {
                s.slot[5] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 5;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[6] === 0) {
              link('6', 'SMenu2', () => {
                s.slot[6] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 6;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[7] === 0) {
              link('7', 'SMenu2', () => {
                s.slot[7] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 7;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[8] === 0) {
              link('8', 'SMenu2', () => {
                s.slot[8] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 8;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
        });
        el('div', { class: 'resholdermed' }, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              link(
                () => show(s.npcpage.name2, '$npcpage.name2'),
                'SMenu2',
                () => {
                  s.npcpage.number = 2;
                },
              );
            });
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[9] === 0) {
              link('9', 'SMenu2', () => {
                s.slot[9] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 9;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[10] === 0) {
              link('10', 'SMenu2', () => {
                s.slot[10] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 10;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[11] === 0) {
              link('11', 'SMenu2', () => {
                s.slot[11] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 11;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[12] === 0) {
              link('12', 'SMenu2', () => {
                s.slot[12] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 12;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[13] === 0) {
              link('13', 'SMenu2', () => {
                s.slot[13] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 13;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[14] === 0) {
              link('14', 'SMenu2', () => {
                s.slot[14] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 14;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[15] === 0) {
              link('15', 'SMenu2', () => {
                s.slot[15] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 15;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[16] === 0) {
              link('16', 'SMenu2', () => {
                s.slot[16] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 16;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
        });
        el('div', { class: 'resholdermed' }, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              link(
                () => show(s.npcpage.name3, '$npcpage.name3'),
                'SMenu2',
                () => {
                  s.npcpage.number = 3;
                },
              );
            });
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[17] === 0) {
              link('17', 'SMenu2', () => {
                s.slot[17] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 17;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[18] === 0) {
              link('18', 'SMenu2', () => {
                s.slot[18] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 18;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[19] === 0) {
              link('19', 'SMenu2', () => {
                s.slot[19] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 19;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[20] === 0) {
              link('20', 'SMenu2', () => {
                s.slot[20] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 20;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[21] === 0) {
              link('21', 'SMenu2', () => {
                s.slot[21] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 21;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[22] === 0) {
              link('22', 'SMenu2', () => {
                s.slot[22] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 22;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[23] === 0) {
              link('23', 'SMenu2', () => {
                s.slot[23] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 23;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[24] === 0) {
              link('24', 'SMenu2', () => {
                s.slot[24] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 24;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
        });
        el('div', { class: 'resholdermed' }, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              link(
                () => show(s.npcpage.name4, '$npcpage.name4'),
                'SMenu2',
                () => {
                  s.npcpage.number = 4;
                },
              );
            });
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[25] === 0) {
              link('25', 'SMenu2', () => {
                s.slot[25] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 25;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[26] === 0) {
              link('26', 'SMenu2', () => {
                s.slot[26] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 26;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[27] === 0) {
              link('27', 'SMenu2', () => {
                s.slot[27] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 27;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[28] === 0) {
              link('28', 'SMenu2', () => {
                s.slot[28] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 28;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[29] === 0) {
              link('29', 'SMenu2', () => {
                s.slot[29] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 29;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[30] === 0) {
              link('30', 'SMenu2', () => {
                s.slot[30] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 30;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[31] === 0) {
              link('31', 'SMenu2', () => {
                s.slot[31] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 31;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[32] === 0) {
              link('32', 'SMenu2', () => {
                s.slot[32] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 32;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
        });
      });
      html('<br><br><br><br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholdermed' }, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              link(
                () => show(s.npcpage.name5, '$npcpage.name5'),
                'SMenu2',
                () => {
                  s.npcpage.number = 5;
                },
              );
            });
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[33] === 0) {
              link('33', 'SMenu2', () => {
                s.slot[33] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 33;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[34] === 0) {
              link('34', 'SMenu2', () => {
                s.slot[34] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 34;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[35] === 0) {
              link('35', 'SMenu2', () => {
                s.slot[35] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 35;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[36] === 0) {
              link('36', 'SMenu2', () => {
                s.slot[36] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 36;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[37] === 0) {
              link('37', 'SMenu2', () => {
                s.slot[37] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 37;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[38] === 0) {
              link('38', 'SMenu2', () => {
                s.slot[38] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 38;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[39] === 0) {
              link('39', 'SMenu2', () => {
                s.slot[39] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 39;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[40] === 0) {
              link('40', 'SMenu2', () => {
                s.slot[40] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 40;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
        });
        el('div', { class: 'resholdermed' }, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              link(
                () => show(s.npcpage.name6, '$npcpage.name6'),
                'SMenu2',
                () => {
                  s.npcpage.number = 6;
                },
              );
            });
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[41] === 0) {
              link('41', 'SMenu2', () => {
                s.slot[41] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 41;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[42] === 0) {
              link('42', 'SMenu2', () => {
                s.slot[42] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 42;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[43] === 0) {
              link('43', 'SMenu2', () => {
                s.slot[43] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 43;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[44] === 0) {
              link('44', 'SMenu2', () => {
                s.slot[44] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 44;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[45] === 0) {
              link('45', 'SMenu2', () => {
                s.slot[45] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 45;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[46] === 0) {
              link('46', 'SMenu2', () => {
                s.slot[46] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 46;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[47] === 0) {
              link('47', 'SMenu2', () => {
                s.slot[47] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 47;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[48] === 0) {
              link('48', 'SMenu2', () => {
                s.slot[48] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 48;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
        });
        el('div', { class: 'resholdermed' }, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              link(
                () => show(s.npcpage.name7, '$npcpage.name7'),
                'SMenu2',
                () => {
                  s.npcpage.number = 7;
                },
              );
            });
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[49] === 0) {
              link('49', 'SMenu2', () => {
                s.slot[49] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 49;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[50] === 0) {
              link('50', 'SMenu2', () => {
                s.slot[50] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 50;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[51] === 0) {
              link('51', 'SMenu2', () => {
                s.slot[51] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 51;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[52] === 0) {
              link('52', 'SMenu2', () => {
                s.slot[52] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 52;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[53] === 0) {
              link('53', 'SMenu2', () => {
                s.slot[53] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 53;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[54] === 0) {
              link('54', 'SMenu2', () => {
                s.slot[54] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 54;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[55] === 0) {
              link('55', 'SMenu2', () => {
                s.slot[55] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 55;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[56] === 0) {
              link('56', 'SMenu2', () => {
                s.slot[56] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 56;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
        });
        el('div', { class: 'resholdermed' }, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              link(
                () => show(s.npcpage.name8, '$npcpage.name8'),
                'SMenu2',
                () => {
                  s.npcpage.number = 8;
                },
              );
            });
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[57] === 0) {
              link('57', 'SMenu2', () => {
                s.slot[57] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 57;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[58] === 0) {
              link('58', 'SMenu2', () => {
                s.slot[58] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 58;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[59] === 0) {
              link('59', 'SMenu2', () => {
                s.slot[59] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 59;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[60] === 0) {
              link('60', 'SMenu2', () => {
                s.slot[60] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 60;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[61] === 0) {
              link('61', 'SMenu2', () => {
                s.slot[61] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 61;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[62] === 0) {
              link('62', 'SMenu2', () => {
                s.slot[62] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 62;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[63] === 0) {
              link('63', 'SMenu2', () => {
                s.slot[63] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 63;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[64] === 0) {
              link('64', 'SMenu2', () => {
                s.slot[64] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 64;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
        });
      });
      html('<br><br><br><br><br>');
      if (s.bigdorms === true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'resholdermed' }, () => {
            el('center', {}, () => {
              el('strong', {}, () => {
                link(
                  () => show(s.npcpage.name9, '$npcpage.name9'),
                  'SMenu2',
                  () => {
                    s.npcpage.number = 9;
                  },
                );
              });
            });
            el('div', { class: 'row ulexsmall' }, () => {
              if (s.slot[65] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(65)) {
                link('65', 'SMenu2', () => {
                  s.slot[65] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 65;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[66] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(66)) {
                link('66', 'SMenu2', () => {
                  s.slot[66] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 66;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
            });
            el('div', { class: 'row ulexsmall' }, () => {
              if (s.slot[67] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(67)) {
                link('67', 'SMenu2', () => {
                  s.slot[67] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 67;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[68] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(68)) {
                link('68', 'SMenu2', () => {
                  s.slot[68] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 68;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
            });
            el('div', { class: 'row ulexsmall' }, () => {
              if (s.slot[69] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(69)) {
                link('69', 'SMenu2', () => {
                  s.slot[69] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 69;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[70] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(70)) {
                link('70', 'SMenu2', () => {
                  s.slot[70] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 70;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
            });
            el('div', { class: 'row ulexsmall' }, () => {
              if (s.slot[71] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(71)) {
                link('71', 'SMenu2', () => {
                  s.slot[71] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 71;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[72] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(72)) {
                link('72', 'SMenu2', () => {
                  s.slot[72] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 72;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
            });
          });
          el('div', { class: 'resholdermed' }, () => {
            el('center', {}, () => {
              el('strong', {}, () => {
                link(
                  () => show(s.npcpage.name10, '$npcpage.name10'),
                  'SMenu2',
                  () => {
                    s.npcpage.number = 10;
                  },
                );
              });
            });
            el('div', { class: 'row ulexsmall' }, () => {
              if (s.slot[73] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(73)) {
                link('73', 'SMenu2', () => {
                  s.slot[73] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 73;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[74] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(74)) {
                link('74', 'SMenu2', () => {
                  s.slot[74] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 74;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
            });
            el('div', { class: 'row ulexsmall' }, () => {
              if (s.slot[75] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(75)) {
                link('75', 'SMenu2', () => {
                  s.slot[75] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 75;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[76] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(76)) {
                link('76', 'SMenu2', () => {
                  s.slot[76] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 76;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
            });
            el('div', { class: 'row ulexsmall' }, () => {
              if (s.slot[77] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(77)) {
                link('77', 'SMenu2', () => {
                  s.slot[77] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 77;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[78] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(78)) {
                link('78', 'SMenu2', () => {
                  s.slot[78] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 78;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
            });
            el('div', { class: 'row ulexsmall' }, () => {
              if (s.slot[79] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(79)) {
                link('79', 'SMenu2', () => {
                  s.slot[79] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 79;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[80] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(80)) {
                link('80', 'SMenu2', () => {
                  s.slot[80] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 80;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
            });
          });
          if (s.exhouse === true) {
            el('div', { class: 'resholdermed' }, () => {
              el('center', {}, () => {
                el('strong', {}, () => {
                  link(
                    () => show(s.npcpage.name11, '$npcpage.name11'),
                    'SMenu2',
                    () => {
                      s.npcpage.number = 11;
                    },
                  );
                });
              });
              el('div', { class: 'row ulexsmall' }, () => {
                if (s.slot[81] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(81)) {
                  link('81', 'SMenu2', () => {
                    s.slot[81] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 81;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
                text(' ');
                if (s.slot[82] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(82)) {
                  link('82', 'SMenu2', () => {
                    s.slot[82] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 82;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
              });
              el('div', { class: 'row ulexsmall' }, () => {
                if (s.slot[83] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(83)) {
                  link('83', 'SMenu2', () => {
                    s.slot[83] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 83;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
                text(' ');
                if (s.slot[84] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(84)) {
                  link('84', 'SMenu2', () => {
                    s.slot[84] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 84;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
              });
              el('div', { class: 'row ulexsmall' }, () => {
                if (s.slot[85] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(85)) {
                  link('85', 'SMenu2', () => {
                    s.slot[85] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 85;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
                text(' ');
                if (s.slot[86] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(86)) {
                  link('86', 'SMenu2', () => {
                    s.slot[86] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 86;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
              });
              el('div', { class: 'row ulexsmall' }, () => {
                if (s.slot[87] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(87)) {
                  link('87', 'SMenu2', () => {
                    s.slot[87] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 87;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
                text(' ');
                if (s.slot[88] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(88)) {
                  link('88', 'SMenu2', () => {
                    s.slot[88] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 88;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
              });
            });
            el('div', { class: 'resholdermed' }, () => {
              el('center', {}, () => {
                el('strong', {}, () => {
                  link(
                    () => show(s.npcpage.name12, '$npcpage.name12'),
                    'SMenu2',
                    () => {
                      s.npcpage.number = 12;
                    },
                  );
                });
              });
              el('div', { class: 'row ulexsmall' }, () => {
                if (s.slot[89] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(89)) {
                  link('89', 'SMenu2', () => {
                    s.slot[89] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 89;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
                text(' ');
                if (s.slot[90] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(90)) {
                  link('90', 'SMenu2', () => {
                    s.slot[90] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 90;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
              });
              el('div', { class: 'row ulexsmall' }, () => {
                if (s.slot[91] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(91)) {
                  link('91', 'SMenu2', () => {
                    s.slot[91] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 91;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
                text(' ');
                if (s.slot[92] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(92)) {
                  link('92', 'SMenu2', () => {
                    s.slot[92] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 92;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
              });
              el('div', { class: 'row ulexsmall' }, () => {
                if (s.slot[93] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(93)) {
                  link('93', 'SMenu2', () => {
                    s.slot[93] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 93;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
                text(' ');
                if (s.slot[94] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(94)) {
                  link('94', 'SMenu2', () => {
                    s.slot[94] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 94;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
              });
              el('div', { class: 'row ulexsmall' }, () => {
                if (s.slot[95] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(95)) {
                  link('95', 'SMenu2', () => {
                    s.slot[95] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 95;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
                text(' ');
                if (s.slot[96] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(96)) {
                  link('96', 'SMenu2', () => {
                    s.slot[96] = t.cactnpc;
                    s.slot[s.activeslot] = 0;
                    s.activeslot = 96;
                  });
                } else {
                  html('<p class="ulexsmallselect">(F)</p>');
                }
              });
            });
          } else {
            html('<div class="resholdermed"> </div><div class="resholdermed"> </div>');
          }
        });
      }
      text(' ');
    }
    text('   ');
    if (s.movepage === 2) {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholdermed' }, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              link(
                () => show(s.npcpage.name13, '$npcpage.name13'),
                'SMenu2',
                () => {
                  s.npcpage.number = 13;
                },
              );
            });
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[97] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(97)) {
              link('97', 'SMenu2', () => {
                s.slot[97] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 97;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[98] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(98)) {
              link('98', 'SMenu2', () => {
                s.slot[98] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 98;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[99] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(99)) {
              link('99', 'SMenu2', () => {
                s.slot[99] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 99;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[100] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(100)) {
              link('100', 'SMenu2', () => {
                s.slot[100] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 100;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[101] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(101)) {
              link('101', 'SMenu2', () => {
                s.slot[101] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 101;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[102] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(102)) {
              link('102', 'SMenu2', () => {
                s.slot[102] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 102;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[103] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(103)) {
              link('103', 'SMenu2', () => {
                s.slot[103] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 103;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[104] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(104)) {
              link('104', 'SMenu2', () => {
                s.slot[104] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 104;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
        });
        el('div', { class: 'resholdermed' }, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              link(
                () => show(s.npcpage.name14, '$npcpage.name14'),
                'SMenu2',
                () => {
                  s.npcpage.number = 14;
                },
              );
            });
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[105] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(105)) {
              link('105', 'SMenu2', () => {
                s.slot[105] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 105;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[106] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(106)) {
              link('106', 'SMenu2', () => {
                s.slot[106] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 106;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[107] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(107)) {
              link('107', 'SMenu2', () => {
                s.slot[107] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 107;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[108] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(108)) {
              link('108', 'SMenu2', () => {
                s.slot[108] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 108;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[109] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(109)) {
              link('109', 'SMenu2', () => {
                s.slot[109] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 109;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[110] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(110)) {
              link('110', 'SMenu2', () => {
                s.slot[110] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 110;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[111] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(111)) {
              link('111', 'SMenu2', () => {
                s.slot[111] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 111;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[112] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(112)) {
              link('112', 'SMenu2', () => {
                s.slot[112] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 112;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
        });
        el('div', { class: 'resholdermed' }, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              link(
                () => show(s.npcpage.name15, '$npcpage.name15'),
                'SMenu2',
                () => {
                  s.npcpage.number = 15;
                },
              );
            });
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[113] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(113)) {
              link('113', 'SMenu2', () => {
                s.slot[113] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 113;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[114] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(114)) {
              link('114', 'SMenu2', () => {
                s.slot[114] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 114;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[115] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(115)) {
              link('115', 'SMenu2', () => {
                s.slot[115] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 115;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[116] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(116)) {
              link('116', 'SMenu2', () => {
                s.slot[116] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 116;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[117] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(117)) {
              link('117', 'SMenu2', () => {
                s.slot[117] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 117;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[118] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(118)) {
              link('118', 'SMenu2', () => {
                s.slot[118] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 118;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[119] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(119)) {
              link('119', 'SMenu2', () => {
                s.slot[119] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 119;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[120] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(120)) {
              link('120', 'SMenu2', () => {
                s.slot[120] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 120;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
        });
        el('div', { class: 'resholdermed' }, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              link(
                () => show(s.npcpage.name16, '$npcpage.name16'),
                'SMenu2',
                () => {
                  s.npcpage.number = 16;
                },
              );
            });
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[121] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(121)) {
              link('121', 'SMenu2', () => {
                s.slot[121] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 121;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[122] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(122)) {
              link('122', 'SMenu2', () => {
                s.slot[122] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 122;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[123] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(123)) {
              link('123', 'SMenu2', () => {
                s.slot[123] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 123;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[124] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(124)) {
              link('124', 'SMenu2', () => {
                s.slot[124] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 124;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[125] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(125)) {
              link('125', 'SMenu2', () => {
                s.slot[125] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 125;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[126] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(126)) {
              link('126', 'SMenu2', () => {
                s.slot[126] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 126;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
          el('div', { class: 'row ulexsmall' }, () => {
            if (s.slot[127] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(127)) {
              link('127', 'SMenu2', () => {
                s.slot[127] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 127;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[128] === 0 && setup.raanaGarrisonVanillaSlotOpenV1645(128)) {
              link('128', 'SMenu2', () => {
                s.slot[128] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 128;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
          });
        });
      });
      html('<br><br><br><br><br>');
      include('RaanaManhunterInit');
      text(' ');
      if (s.manout.built === 1) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'resholdermed' }, () => {
            el('center', {}, () => {
              el('strong', {}, () => {
                link(
                  () => show(s.npcpage.name17, '$npcpage.name17'),
                  'SMenu2',
                  () => {
                    s.npcpage.number = 17;
                  },
                );
              });
            });
            el('div', { class: 'row ulexsmall' }, () => {
              if (t.npc.dayblock === 703 && s.slot[129] === 0) {
                link('129', 'SMenu2', () => {
                  s.slot[129] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 129;
                });
              } else {
                el('p', { class: 'ulexsmallselect' }, () => {
                  if (s.slot[129] === 0) {
                    text('(MH)');
                  } else {
                    text('(F)');
                  }
                });
              }
              text(' ');
              if (t.npc.dayblock === 703 && s.slot[130] === 0) {
                link('130', 'SMenu2', () => {
                  s.slot[130] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 130;
                });
              } else {
                el('p', { class: 'ulexsmallselect' }, () => {
                  if (s.slot[130] === 0) {
                    text('(MH)');
                  } else {
                    text('(F)');
                  }
                });
              }
            });
            el('div', { class: 'row ulexsmall' }, () => {
              if (t.npc.dayblock === 703 && s.slot[131] === 0) {
                link('131', 'SMenu2', () => {
                  s.slot[131] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 131;
                });
              } else {
                el('p', { class: 'ulexsmallselect' }, () => {
                  if (s.slot[131] === 0) {
                    text('(MH)');
                  } else {
                    text('(F)');
                  }
                });
              }
              text(' ');
              if (t.npc.dayblock === 703 && s.slot[132] === 0) {
                link('132', 'SMenu2', () => {
                  s.slot[132] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 132;
                });
              } else {
                el('p', { class: 'ulexsmallselect' }, () => {
                  if (s.slot[132] === 0) {
                    text('(MH)');
                  } else {
                    text('(F)');
                  }
                });
              }
            });
            el('div', { class: 'row ulexsmall' }, () => {
              if (s.manout.dorm >= 1 && t.npc.dayblock === 703 && s.slot[133] === 0) {
                link('133', 'SMenu2', () => {
                  s.slot[133] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 133;
                });
              } else {
                el('p', { class: 'ulexsmallselect' }, () => {
                  if (s.slot[133] === 0) {
                    text('(MH)');
                  } else {
                    text('(F)');
                  }
                });
              }
              text(' ');
              if (s.manout.dorm >= 1 && t.npc.dayblock === 703 && s.slot[134] === 0) {
                link('134', 'SMenu2', () => {
                  s.slot[134] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 134;
                });
              } else {
                el('p', { class: 'ulexsmallselect' }, () => {
                  if (s.slot[134] === 0) {
                    text('(MH)');
                  } else {
                    text('(F)');
                  }
                });
              }
            });
            el('div', { class: 'row ulexsmall' }, () => {
              if (s.manout.dorm >= 1 && t.npc.dayblock === 703 && s.slot[135] === 0) {
                link('135', 'SMenu2', () => {
                  s.slot[135] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 135;
                });
              } else {
                el('p', { class: 'ulexsmallselect' }, () => {
                  if (s.slot[135] === 0) {
                    text('(MH)');
                  } else {
                    text('(F)');
                  }
                });
              }
              text(' ');
              if (s.manout.dorm >= 1 && t.npc.dayblock === 703 && s.slot[136] === 0) {
                link('136', 'SMenu2', () => {
                  s.slot[136] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 136;
                });
              } else {
                el('p', { class: 'ulexsmallselect' }, () => {
                  if (s.slot[136] === 0) {
                    text('(MH)');
                  } else {
                    text('(F)');
                  }
                });
              }
            });
          });
          html('<div class="resholdermed"></div><div class="resholdermed"></div><div class="resholdermed"></div>');
        });
      }
      text(' ');
    }
    text('   ');
    include('RaanaGarrisonMoveSlots');
  });
}
