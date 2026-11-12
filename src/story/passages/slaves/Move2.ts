// Migrated from Twine passage "Move2" (tags: nobr).
import { el, html, link, s, show, t, text } from '../../api';

export const meta = { name: 'Move2', tags: ['nobr'] };

export default function p_Move2() {
  html('<div class="headsign">NPC Menu pages</div>');
  el('div', { class: 'padd10right' }, () => {
    t.cactnpc = s.activenpc;
    t.cactnpc += 1;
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
          if (s.slot[1] !== 0) {
            link('1', 'Interact', () => {
              s.c_npc = 'av' + s.slot[1];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[2] !== 0) {
            link('2', 'Interact', () => {
              s.c_npc = 'av' + s.slot[2];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[3] !== 0) {
            link('3', 'Interact', () => {
              s.c_npc = 'av' + s.slot[3];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[4] !== 0) {
            link('4', 'Interact', () => {
              s.c_npc = 'av' + s.slot[4];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[5] !== 0) {
            link('5', 'Interact', () => {
              s.c_npc = 'av' + s.slot[5];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[6] !== 0) {
            link('6', 'Interact', () => {
              s.c_npc = 'av' + s.slot[6];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[7] !== 0) {
            link('7', 'Interact', () => {
              s.c_npc = 'av' + s.slot[7];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[8] !== 0) {
            link('8', 'Interact', () => {
              s.c_npc = 'av' + s.slot[8];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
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
          if (s.slot[9] !== 0) {
            link('9', 'Interact', () => {
              s.c_npc = 'av' + s.slot[9];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[10] !== 0) {
            link('10', 'Interact', () => {
              s.c_npc = 'av' + s.slot[10];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[11] !== 0) {
            link('11', 'Interact', () => {
              s.c_npc = 'av' + s.slot[11];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[12] !== 0) {
            link('12', 'Interact', () => {
              s.c_npc = 'av' + s.slot[12];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[13] !== 0) {
            link('13', 'Interact', () => {
              s.c_npc = 'av' + s.slot[13];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[14] !== 0) {
            link('14', 'Interact', () => {
              s.c_npc = 'av' + s.slot[14];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[15] !== 0) {
            link('15', 'Interact', () => {
              s.c_npc = 'av' + s.slot[15];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[16] !== 0) {
            link('16', 'Interact', () => {
              s.c_npc = 'av' + s.slot[16];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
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
          if (s.slot[17] !== 0) {
            link('17', 'Interact', () => {
              s.c_npc = 'av' + s.slot[17];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[18] !== 0) {
            link('18', 'Interact', () => {
              s.c_npc = 'av' + s.slot[18];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[19] !== 0) {
            link('19', 'Interact', () => {
              s.c_npc = 'av' + s.slot[19];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[20] !== 0) {
            link('20', 'Interact', () => {
              s.c_npc = 'av' + s.slot[20];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[21] !== 0) {
            link('21', 'Interact', () => {
              s.c_npc = 'av' + s.slot[21];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[22] !== 0) {
            link('22', 'Interact', () => {
              s.c_npc = 'av' + s.slot[22];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[23] !== 0) {
            link('23', 'Interact', () => {
              s.c_npc = 'av' + s.slot[23];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[24] !== 0) {
            link('24', 'Interact', () => {
              s.c_npc = 'av' + s.slot[24];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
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
          if (s.slot[25] !== 0) {
            link('25', 'Interact', () => {
              s.c_npc = 'av' + s.slot[25];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[26] !== 0) {
            link('26', 'Interact', () => {
              s.c_npc = 'av' + s.slot[26];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[27] !== 0) {
            link('27', 'Interact', () => {
              s.c_npc = 'av' + s.slot[27];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[28] !== 0) {
            link('28', 'Interact', () => {
              s.c_npc = 'av' + s.slot[28];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[29] !== 0) {
            link('29', 'Interact', () => {
              s.c_npc = 'av' + s.slot[29];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[30] !== 0) {
            link('30', 'Interact', () => {
              s.c_npc = 'av' + s.slot[30];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[31] !== 0) {
            link('31', 'Interact', () => {
              s.c_npc = 'av' + s.slot[31];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[32] !== 0) {
            link('32', 'Interact', () => {
              s.c_npc = 'av' + s.slot[32];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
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
          if (s.slot[33] !== 0) {
            link('33', 'Interact', () => {
              s.c_npc = 'av' + s.slot[33];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[34] !== 0) {
            link('34', 'Interact', () => {
              s.c_npc = 'av' + s.slot[34];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[35] !== 0) {
            link('35', 'Interact', () => {
              s.c_npc = 'av' + s.slot[35];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[36] !== 0) {
            link('36', 'Interact', () => {
              s.c_npc = 'av' + s.slot[36];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[37] !== 0) {
            link('37', 'Interact', () => {
              s.c_npc = 'av' + s.slot[37];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[38] !== 0) {
            link('38', 'Interact', () => {
              s.c_npc = 'av' + s.slot[38];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (s.slot[39] !== 0) {
            link('39', 'Interact', () => {
              s.c_npc = 'av' + s.slot[39];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
          }
          text(' ');
          if (s.slot[40] !== 0) {
            link('40', 'Interact', () => {
              s.c_npc = 'av' + s.slot[40];
            });
          } else {
            html('<p class="ulexsmallused">(E)</p>');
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
            if (s.slot[65] === 0) {
              link('65', 'SMenu2', () => {
                s.slot[65] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 65;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[66] === 0) {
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
            if (s.slot[67] === 0) {
              link('67', 'SMenu2', () => {
                s.slot[67] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 67;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[68] === 0) {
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
            if (s.slot[69] === 0) {
              link('69', 'SMenu2', () => {
                s.slot[69] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 69;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[70] === 0) {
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
            if (s.slot[71] === 0) {
              link('71', 'SMenu2', () => {
                s.slot[71] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 71;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[72] === 0) {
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
            if (s.slot[73] === 0) {
              link('73', 'SMenu2', () => {
                s.slot[73] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 73;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[74] === 0) {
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
            if (s.slot[75] === 0) {
              link('75', 'SMenu2', () => {
                s.slot[75] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 75;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[76] === 0) {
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
            if (s.slot[77] === 0) {
              link('77', 'SMenu2', () => {
                s.slot[77] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 77;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[78] === 0) {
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
            if (s.slot[79] === 0) {
              link('79', 'SMenu2', () => {
                s.slot[79] = t.cactnpc;
                s.slot[s.activeslot] = 0;
                s.activeslot = 79;
              });
            } else {
              html('<p class="ulexsmallselect">(F)</p>');
            }
            text(' ');
            if (s.slot[80] === 0) {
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
              if (s.slot[81] === 0) {
                link('81', 'SMenu2', () => {
                  s.slot[81] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 81;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[82] === 0) {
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
              if (s.slot[83] === 0) {
                link('83', 'SMenu2', () => {
                  s.slot[83] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 83;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[84] === 0) {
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
              if (s.slot[85] === 0) {
                link('85', 'SMenu2', () => {
                  s.slot[85] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 85;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[86] === 0) {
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
              if (s.slot[87] === 0) {
                link('87', 'SMenu2', () => {
                  s.slot[87] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 87;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[88] === 0) {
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
              if (s.slot[89] === 0) {
                link('89', 'SMenu2', () => {
                  s.slot[89] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 89;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[90] === 0) {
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
              if (s.slot[91] === 0) {
                link('91', 'SMenu2', () => {
                  s.slot[91] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 91;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[92] === 0) {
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
              if (s.slot[93] === 0) {
                link('93', 'SMenu2', () => {
                  s.slot[93] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 93;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[94] === 0) {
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
              if (s.slot[95] === 0) {
                link('95', 'SMenu2', () => {
                  s.slot[95] = t.cactnpc;
                  s.slot[s.activeslot] = 0;
                  s.activeslot = 95;
                });
              } else {
                html('<p class="ulexsmallselect">(F)</p>');
              }
              text(' ');
              if (s.slot[96] === 0) {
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
  });
}
