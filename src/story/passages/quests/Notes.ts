// Migrated from Twine passage "Notes" (tags: no-transition gray).
import { el, html, imageLink, include, link, s, t, text } from '../../api';

export const meta = { name: 'Notes', tags: ['no-transition', 'gray'] };

export default function p_Notes() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'wrapper' }, () => {
      html('<div class="headsign">MAILBOX</div>');
      if (s.action <= 0) {
        el('div', { class: 'row padd30right' }, () => {
          el('div', { class: 'mailbox lighthover' }, () => {
            if (s.quest_oldone >= 9 || s.quest_oldone === undefined) {
              t.oldokay = true;
            }
            if (s.quest_sera === undefined) {
              text(' ');
              if (s.credit >= 1000 && s.ranged >= 50 && s.background === 21) {
                t.ceraback = true;
              }
              text(' ');
              if (s.credit >= 4000 || t.ceraback === true) {
                t.ceraok = true;
              }
              text(' ');
            }
            if (s.ownpentacle >= 0 && s.oldone2 === undefined && t.oldokay === true) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 1;
                s.oldone2 = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.oldone2 >= 1) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letteropen.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 1;
              });
              text(' ');
            }
          });
          el('div', { class: 'mailbox lighthover' }, () => {
            if (s.budcall === undefined) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 2;
                s.budcall = 1;
              });
              text(' ');
            } else {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letteropen.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 2;
              });
              text(' ');
            }
          });
          el('div', { class: 'mailbox lighthover' }, () => {
            if (s.facgreet === 1) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 4;
              });
              text(' ');
            } else {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letteropen.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 4;
              });
              text(' ');
            }
          });
          if (s.quest_ai === undefined && s.credit >= 10000) {
            text(' ');
            if (s.bhpoints >= 12 || s.disp_kym >= 15) {
              text(' ');
              t.ainote = 1;
              text(' ');
            }
            text(' ');
          }
          if (s.quest_ai >= 1) {
            text(' ');
            t.ainote = 2;
            text(' ');
          }
          if (s.quest_ai <= 5 || s.quest_ai === undefined) {
            el('div', { class: 'mailbox lighthover' }, () => {
              if (t.ainote === 1) {
                text(' ');
                imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                  s.openbook = true;
                  s.noclick = true;
                  s.action = 8;
                });
                text(' ');
              }
              text(' ');
              if (t.ainote === 2 && s.quest_ai <= 14) {
                text(' ');
                imageLink(s.imgpath + 'Stuff/letteropen.png', 'Notes', () => {
                  s.openbook = true;
                  s.noclick = true;
                  s.action = 8;
                });
                text(' ');
              }
            });
          }
          text(' ');
          if (s.quest_ai === 6 && s.amirdays === undefined) {
            el('div', { class: 'mailbox lighthover' }, () => {
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 9;
              });
            });
          }
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'mailbox' }, () => {
            if (t.ceraok === true) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 7;
              });
              text(' ');
            } else {
              text(' ');
              if (s.quest_sera >= 1) {
                text(' ');
                imageLink(s.imgpath + 'Stuff/letteropen.png', 'Notes', () => {
                  s.openbook = true;
                  s.noclick = true;
                  s.action = 7;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'mailbox lighthover' }, () => {
            if (s.quest_bro === 4) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 3;
              });
              text(' ');
            } else {
              text(' ');
              if (s.quest_bro >= 5) {
                text(' ');
                imageLink(s.imgpath + 'Stuff/letteropen.png', 'Notes', () => {
                  s.openbook = true;
                  s.noclick = true;
                  s.action = 3;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'mailbox lighthover' }, () => {
            if (s.enstart === 2) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 5;
              });
              text(' ');
            }
            text(' ');
            if (s.enstart >= 3) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letteropen.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 5;
              });
              text(' ');
            }
          });
          el('div', { class: 'mailbox lighthover' }, () => {
            if (s.velve[0] >= 40 && s.quest_velve === undefined) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 6;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_velve >= 1) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letteropen.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 6;
              });
              text(' ');
            }
          });
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'mailbox lighthover' }, () => {
            if (s.oldone4 === 4) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 10;
              });
              text(' ');
            } else if (s.oldone4 >= 5) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letteropen.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 10;
              });
              text(' ');
            }
          });
          el('div', { class: 'mailbox lighthover' }, () => {
            if (s.oldone4 === 16) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 11;
              });
              text(' ');
            }
          });
          el('div', { class: 'mailbox lighthover' }, () => {
            if (s.quest_smr === 25) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 12;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 48) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 13;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_smr >= 63 && s.adlers >= 1 && s.hawaii === undefined && s.npc.av52.state >= 1) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 14;
              });
              text(' ');
            }
          });
          el('div', { class: 'mailbox lighthover' }, () => {
            if (s.quest_bro === 51) {
              text(' ');
              imageLink(s.imgpath + 'Stuff/letter.png', 'Notes', () => {
                s.openbook = true;
                s.noclick = true;
                s.action = 15;
              });
              text(' ');
            }
          });
        });
      }
      text(' ');
      if (s.action >= 1) {
        el('div', { class: 'letterholder' }, () => {
          include('MailTexts');
        });
      }
      el('div', { class: 'lowbottom ulvendor' }, () => {
        if (s.action === 0) {
          text(' ');
          link('Return', 'Home');
          text(' ');
        } else {
          text(' ');
          link('Back', 'Notes', () => {
            s.action = 0;
          });
          text(' ');
        }
      });
      include('NewSounds');
    });
  });
}
