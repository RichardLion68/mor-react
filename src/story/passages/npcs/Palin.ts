// Migrated from Twine passage "Palin" (tags: gray no-transition nobr).
import { action, el, goto, html, image, imageLink, include, s, t, text } from '../../api';

export const meta = { name: 'Palin', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Palin() {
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
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          if (s.pallevel !== 2) {
            text(' ');
            image(s.imgpath + 'Maps/pal1.jpg');
            text(' ');
            if (s.inpalen1 >= 1) {
              el('div', { class: 'enpos7 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 175;
                  s.pallen = 7;
                });
              });
            }
            text(' ');
            if (s.inpalen2 >= 1) {
              el('div', { class: 'enpos8 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 175;
                  s.pallen = 8;
                });
              });
            }
            text(' ');
            if (s.inpalen3 >= 1) {
              el('div', { class: 'blackg1 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 175;
                  s.pallen = 9;
                });
              });
            }
            text(' ');
            if (s.inpalen4 >= 1) {
              el('div', { class: 'enpos12 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 175;
                  s.pallen = 10;
                });
              });
            }
            text(' ');
            if (
              s.inpalen1 === undefined &&
              s.inpalen2 === undefined &&
              s.inpalen3 === undefined &&
              s.inpalen4 === undefined
            ) {
              el('div', { class: 'upright lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_nextfloorup.png', 'Palin', () => {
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
            image(s.imgpath + 'Maps/pal2.jpg');
            text(' ');
            if (s.inpalen6 === undefined) {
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
            if (s.inpalen5 >= 1) {
              el('div', { class: 'barrowcamp lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 175;
                  s.pallen = 11;
                });
              });
            }
            text(' ');
            if (s.inpalen6 >= 1) {
              text(' ');
              if (
                s.inpalen1 === undefined &&
                s.inpalen2 === undefined &&
                s.inpalen3 === undefined &&
                s.inpalen4 === undefined &&
                s.inpalen5 === undefined
              ) {
                el('div', { class: 'enpos12 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                    s.combat = 175;
                    s.pallen = 12;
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
          if (s.pallevel === 1) {
            text(' ');
            if (s.inpalen6 >= 1) {
              el('div', { class: 'downmiddle2 opac' }, () => {
                image(s.imgpath + 'Maps/waysign_exitdown.png');
              });
            } else {
              el('div', { class: 'downmiddle2 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_exitdown.png', 'Palace', () => {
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
              '<div class="utforskar_rubrik">THE REPUBLIC PALACE <div class="tex5px"><hr color="black"></div></div>' +
                '<br><br>',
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
