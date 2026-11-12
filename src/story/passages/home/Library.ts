// Migrated from Twine passage "Library" (tags: gray no-transition menu).
import { action, el, goto, hovertip, html, image, imageLink, include, link, popup, s, t, text } from '../../api';

export const meta = { name: 'Library', tags: ['gray', 'no-transition', 'menu'] };

export default function p_Library() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'wrapper' }, () => {
      if (s.action !== 999) {
        html('<div class="headsign">library books</div>');
      }
      text(' ');
      if (
        s.ownprowler !== 1 &&
        s.quest_bro !== 2 &&
        s.quest_bro !== 3 &&
        s.quest_bro !== 4 &&
        s.quest_bro !== 5 &&
        s.wateryspec3 !== 2 &&
        s.wateryspec3 !== 3 &&
        s.wateryspec4 !== 2 &&
        s.wateryspec4 !== 3 &&
        s.ownbrobook2 === undefined &&
        s.quest_yid !== 3 &&
        s.quest_yid !== 4 &&
        s.owntext2 === undefined &&
        s.quest_adora !== 2 &&
        s.removethis === true
      ) {
        text(' ');
        s.action = 99;
        text(' ');
      }
      text(' ');
      if (s.action === 99) {
        html(
          '<div class="tex18px"> <br><br><br> <center> <em><strong>' +
            'You have no titles of interest in your library!</strong></em> <br><br> <em>' +
            'Skill books purchased from stores can be found in the "Training" section at your home!</em>' +
            ' </center> </div>',
        );
      }
      text(' ');
      if (s.action === 0) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'libbooks' }, () => {
            if (s.ownprowler >= 1) {
              el('div', { class: 'lighthover' }, () => {
                if (s.state === 0) {
                  imageLink('Pics/Stuff/books/prowler.png', 'Library', () => {
                    s.action = 1;
                    s.openbook = true;
                    s.noclick = true;
                  });
                }
                text(' ');
                if (s.state === 1) {
                  imageLink('Pics/Stuff/books/prowler.png', 'Library', () => {
                    s.action = 1;
                    s.openbook = true;
                    s.noclick = true;
                  });
                }
              });
            }
          });
          el('div', { class: 'libbooks' }, () => {
            if (s.quest_bro >= 2) {
              el('div', { class: 'lighthover' }, () => {
                imageLink(s.imgpath + 'Stuff/books/brobook.png', 'Library', () => {
                  s.action = 3;
                  s.openbook = true;
                  s.noclick = true;
                });
              });
            }
          });
          el('div', { class: 'libbooks' }, () => {
            if (s.wateryspec3 >= 2 || s.owntext2 >= 1) {
              el('div', { class: 'lighthover' }, () => {
                imageLink(s.imgpath + 'Stuff/books/cipher.png', 'Library', () => {
                  s.action = 4;
                  s.openbook = true;
                  s.noclick = true;
                });
              });
            }
          });
          el('div', { class: 'libbooks' }, () => {
            if (s.nogeller !== true) {
              text(' ');
              if (s.wateryspec4 === 2 || s.wateryspec4 === 3) {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Stuff/books/marcus.png', 'Library', () => {
                    s.action = 5;
                    s.openbook = true;
                    s.noclick = true;
                  });
                });
              }
              text(' ');
            }
          });
          el('div', { class: 'libbooks' }, () => {
            if (s.quest_adora >= 2) {
              el('div', { class: 'lighthover' }, () => {
                action(
                  () => {
                    image(s.imgpath + 'Stuff/bronote.png');
                  },
                  () => {
                    s.tutorial = 244;
                    popup('QuestTexts');
                  },
                );
              });
            }
          });
          el('div', { class: 'libbooks' }, () => {
            if (s.ownwmap >= 1 || s.state === 0) {
              el('div', { class: 'lighthover' }, () => {
                imageLink(s.imgpath + 'Stuff/books/wmap.png', 'Library', () => {
                  s.action = 999;
                  s.openbook = true;
                  s.noclick = true;
                });
              });
            }
          });
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'libbooks' }, () => {
            if (s.ownbrobook2 >= 1) {
              el('div', { class: 'lighthover' }, () => {
                imageLink(s.imgpath + 'Stuff/books/bro2.png', 'Library', () => {
                  s.action = 6;
                  s.openbook = true;
                  s.noclick = true;
                });
              });
            }
          });
          el('div', { class: 'libbooks' }, () => {
            if (s.quest_yid === 3 || s.quest_yid === 4) {
              el('div', { class: 'lighthover' }, () => {
                imageLink(s.imgpath + 'Stuff/books/bro2.png', 'Library', () => {
                  s.action = 7;
                  s.openbook = true;
                  s.noclick = true;
                });
              });
            }
          });
          el('div', { class: 'libbooks' }, () => {
            if (s.oldone3 >= 1) {
              el('div', { class: 'lighthover' }, () => {
                imageLink(s.imgpath + 'Stuff/books/winton.png', 'Library', () => {
                  s.action = 8;
                  s.openbook = true;
                  s.noclick = true;
                });
              });
            }
          });
          el('div', { class: 'libbooks' }, () => {
            if (s.dengibook2 >= 2) {
              el('div', { class: 'lighthover' }, () => {
                imageLink(s.imgpath + 'Stuff/books/dengi.png', 'Library', () => {
                  s.action = 103;
                  s.openbook = true;
                  s.noclick = true;
                });
              });
            }
          });
          el('div', { class: 'libbooks' }, () => {
            if (s.blackamir >= 1) {
              text(' ');
              hovertip('Letter from Amir', () => {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Stuff/books/genletter.png', 'Library', () => {
                    s.action = 107;
                    s.openbook = true;
                    s.noclick = true;
                    s.showletteri = true;
                  });
                });
              });
              text(' ');
            }
          });
        });
        el('div', { class: 'row' }, () => {
          if (s.ownkessian >= 1) {
            text(' ');
            hovertip('Kessian Manuscripts', () => {
              el('div', { class: 'libbooks' }, () => {
                if (s.ownkessian >= 1) {
                  el('div', { class: 'lighthover' }, () => {
                    imageLink(s.imgpath + 'Stuff/books/kessian.png', 'Library', () => {
                      s.action = 102;
                      s.openbook = true;
                      s.noclick = true;
                    });
                  });
                }
              });
            });
            text(' ');
          } else {
            html('<div class="libbooks"> </div>');
          }
          el('div', { class: 'libbooks' }, () => {
            if (s.quest_book >= 1 && s.bookinvest >= 100 && s.quest_book <= 3) {
              text(' ');
              hovertip('clues (Secret garden bookstore)', () => {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Stuff/books/bookclue.png', 'Library', () => {
                    s.action = 104;
                    s.openbook = true;
                    s.noclick = true;
                  });
                });
              });
              text(' ');
            }
          });
          el('div', { class: 'libbooks' }, () => {
            if (s.quest_book3 === 3) {
              text(' ');
              hovertip('note found on strange woman', () => {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Stuff/books/cipher.png', 'Library', () => {
                    s.action = 105;
                    s.openbook = true;
                    s.noclick = true;
                  });
                });
              });
              text(' ');
            }
          });
          el('div', { class: 'libbooks' }, () => {
            if (s.quest_smr >= 21 && s.quest_smr <= 35) {
              text(' ');
              hovertip('note found on raiders', () => {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Stuff/books/genletter.png', 'Library', () => {
                    s.action = 106;
                    s.openbook = true;
                    s.noclick = true;
                  });
                });
              });
              text(' ');
            } else if (s.quest_smr === 36 && s.wopos === 1) {
              text(' ');
              hovertip('research material (Watery Eyes lab)', () => {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Stuff/books/genletter2.png', 'M3Scaving', () => {
                    s.m3scaving = 33;
                    s.openbook = true;
                    s.noclick = true;
                  });
                });
              });
              text(' ');
            } else if (s.quest_smr >= 51) {
              text(' ');
              hovertip('note from ball', () => {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Stuff/books/genletter.png', 'Library', () => {
                    s.action = 109;
                    s.openbook = true;
                    s.noclick = true;
                  });
                });
              });
              text(' ');
            }
          });
          el('div', { class: 'libbooks' }, () => {
            if (s.quest_smr >= 33) {
              text(' ');
              hovertip('printed documents (Weber device)', () => {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Stuff/books/genletter.png', 'Library', () => {
                    s.action = 108;
                    s.openbook = true;
                    s.noclick = true;
                    s.showletteri = true;
                  });
                });
              });
              text(' ');
            }
          });
        });
      }
      text('  ');
      if (s.action >= 1 && s.action !== 99 && s.action !== 999) {
        text(' ');
        if (s.showletteri === undefined) {
          text(' ');
          image(s.imgpath + 'Stuff/books/bookback.png');
          text(' ');
        } else {
          text(' ');
          image(s.imgpath + 'Stuff/books/letterback.png');
          text(' ');
        }
        el('div', { class: 'row' }, () => {
          el('div', { class: 'libleft' }, () => {
            t.side = 1;
            include('LibTexts');
          });
          el('div', { class: 'libright' }, () => {
            t.side = 2;
            include('LibTexts');
          });
        });
      } else if (s.action === 999) {
        el('div', { class: 'nudge26left' }, () => {
          el('div', { class: 'worldmap' }, () => {
            el('div', { class: 'worldmap-inner' }, () => {
              image(s.imgpath + 'Stuff/wmap1.jpg');
            });
          });
        });
      }
      el('div', { class: 'storybottomlow' }, () => {
        el('div', { class: 'ulsmall' }, () => {
          if (s.action === 0 || s.action === 99) {
            text(' ');
            if (s.comesfromlibr === true) {
              text(' ');
              action('Return', () => {
                goto('House2');
                delete s.noclick;
                delete s.comesfromlibr;
                delete s.showletteri;
              });
              text(' ');
            } else {
              text(' ');
              action(
                'Return',
                () => {
                  delete s.noclick;
                  delete s.showletteri;
                },
                s.return,
              );
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            link('Close', 'Library', () => {
              s.action = 0;
              s.closebook = true;
              s.noclick = true;
              s.action2 = false;
            });
            text(' ');
          }
        });
      });
      include('NewSounds');
    });
  });
}
