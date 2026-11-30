// Migrated from Twine passage "Carozza" (tags: gray nobr no-transition).
import { action, el, goto, html, image, imageLink, include, random, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Carozza', tags: ['gray', 'nobr', 'no-transition'] };

export default function p_Carozza() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          t.nomap = true;
          t.noexopt = true;
          s.pic = 0;
          include('TellCrew');
          text(' ');
          s.interacting = false;
          text(' ');
          s.intalk = false;
          text(' ');
          s.noshow = true;
          text(' ');
          s.wopos = 34;
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          s.action = 1;
          text(' ');
          t.timer = random(1, 3);
          text(' ');
          if (t.timer <= 1) {
            text(' ');
            addmins(6);
            text(' ');
            s.daycount += 1;
            text(' ');
          }
          text(' ');
          if (s.carolevel !== 2) {
            text(' ');
            image(s.imgpath + 'Maps/carozza1.jpg');
            text(' ');
            if (s.moben1 >= 1) {
              el('div', { class: 'enpos7 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 145;
                  s.mobfight = 1;
                });
              });
            }
            text(' ');
            if (s.moben2 >= 1) {
              el('div', { class: 'enpos8 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 145;
                  s.mobfight = 2;
                });
              });
            }
            text(' ');
            if (s.moben3 >= 1) {
              el('div', { class: 'blackg1 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 145;
                  s.mobfight = 3;
                });
              });
            }
            text(' ');
            if (s.moben4 >= 1) {
              el('div', { class: 'enpos12 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 145;
                  s.mobfight = 4;
                });
              });
            }
            text(' ');
            if (s.moben5 >= 1) {
              el('div', { class: 'kaseyband1 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 145;
                  s.mobfight = 5;
                });
              });
            }
            text(' ');
            if (
              s.moben1 === undefined &&
              s.moben2 === undefined &&
              s.moben3 === undefined &&
              s.moben4 === undefined &&
              s.moben5 === undefined
            ) {
              el('div', { class: 'upright lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_nextfloorup.png', 'Carozza', () => {
                  s.carolevel = 2;
                });
              });
            } else {
              el('div', { class: 'upright opac' }, () => {
                image(s.imgpath + 'Maps/waysign_nextfloorup.png');
              });
            }
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/carozza2.jpg');
            text(' ');
            if (s.moben9 === undefined) {
              el('div', { class: 'upright lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_bottomfloordown.png', 'Carozza', () => {
                  s.carolevel = 1;
                });
              });
            } else {
              el('div', { class: 'upright opac' }, () => {
                image(s.imgpath + 'Maps/waysign_bottomfloordown.png');
              });
            }
            text(' ');
            if (s.moben6 >= 1) {
              el('div', { class: 'barrowcamp lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 145;
                  s.mobfight = 6;
                });
              });
            }
            text(' ');
            if (s.moben7 >= 1) {
              el('div', { class: 'kaseyen8 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 145;
                  s.mobfight = 7;
                });
              });
            }
            text(' ');
            if (s.moben8 >= 1) {
              el('div', { class: 'enpos6 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 145;
                  s.mobfight = 8;
                });
              });
            }
            text(' ');
            if (s.moben9 >= 1) {
              text(' ');
              if (
                s.moben1 === undefined &&
                s.moben2 === undefined &&
                s.moben3 === undefined &&
                s.moben4 === undefined &&
                s.moben5 === undefined &&
                s.moben6 === undefined &&
                s.moben7 === undefined &&
                s.moben8 === undefined
              ) {
                el('div', { class: 'enpos12 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                    s.combat = 145;
                    s.mobfight = 9;
                  });
                });
              } else {
                el('div', { class: 'enpos12 opac' }, () => {
                  image(s.imgpath + 'Maps/enemyboss.png');
                });
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.carolevel !== 2) {
            text(' ');
            if (s.moben9 >= 1) {
              el('div', { class: 'downmiddle2 opac' }, () => {
                image(s.imgpath + 'Maps/waysign_exitdown.png');
              });
            } else {
              el('div', { class: 'downmiddle2 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_exitdown.png', 'Whitehaven', () => {
                  s.break = true;
                  s.music = 1;
                });
              });
            }
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
          });
          el('div', { class: 'altexplore' }, () => {
            html(
              '<div class="utforskar_rubrik">HOUSE CAROZZA <div class="tex5px"><hr color="black"></div></div><br>' +
                '<br>',
            );
            include('WeatherTimeEffect');
            text(' ');
            if (s.invhold >= 50) {
              text(' ');
              if (s.carolevel !== 2) {
                text(' ');
                action('kill all lvl1', () => {
                  text(' ');
                  goto('Carozza');
                  text(' ');
                  delete s.moben1;
                  text(' ');
                  delete s.moben2;
                  text(' ');
                  delete s.moben3;
                  text(' ');
                  delete s.moben4;
                  text(' ');
                  delete s.moben5;
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (s.carolevel === 2 && s.moben9 >= 1 && s.allde !== true) {
                text(' ');
                action('kill all except boss', () => {
                  text(' ');
                  s.allde = true;
                  text(' ');
                  goto('Carozza');
                  text(' ');
                  delete s.moben6;
                  text(' ');
                  delete s.moben7;
                  text(' ');
                  delete s.moben8;
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (s.allde === true) {
                text(' ');
                action('kill boss no revard', () => {
                  text(' ');
                  goto('Carozza');
                  text(' ');
                  delete s.allde;
                  text(' ');
                  delete s.moben9;
                  text(' ');
                  s.firstmob = 2;
                  text(' ');
                  s.faction.mob.state = 0;
                  text(' ');
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt4' }, () => {
            include('OptionsETC');
          });
        });
      });
      el('div', { class: 'acts2' }, () => {
        el('div', { class: 'alt1b' }, () => {
          include('HealthSystem');
        });
        el('div', { class: 'alt2b' }, () => {
          include('StamSystem');
        });
        el('div', { class: 'alt3b' }, () => {
          include('Time');
        });
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        el('div', { class: 'alt6b' }, () => {
          include('HomeGo');
        });
      });
    });
  });
}
