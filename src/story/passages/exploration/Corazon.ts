// Migrated from Twine passage "Corazon" (tags: out).
import { el, hovertip, html, image, imageLink, include, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Corazon', tags: ['out'] };

export default function p_Corazon() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          include('GirlCheck');
          text(' ');
          t.nomap = true;
          text(' ');
          delete s.mercsay;
          text(' ');
          if (s.quest_aria === 3) {
            text(' ');
            s.cguard1 = 1;
            text(' ');
            s.cguard2 = 1;
            text(' ');
            s.cguard3 = 1;
            text(' ');
            s.cguard4 = 1;
            text(' ');
            s.cguard5 = 1;
            text(' ');
            s.coraloot1 = 1;
            text(' ');
            s.coraloot2 = 1;
            text(' ');
            s.corafirst = 1;
            text(' ');
            s.quest_aria = 4;
            text(' ');
          }
          text(' ');
          if (s.mcrel.faith === 6 && s.wopos !== 111) {
            s.stampoints += 1;
          }
          text(' ');
          include('TellCrew');
          text(' ');
          s.interacting = false;
          text(' ');
          s.inside = false;
          text(' ');
          s.intalk = false;
          text(' ');
          s.noshow = false;
          text(' ');
          s.wopos = 111;
          text(' ');
          if (s.weatherroll <= 3 && s.masterfilth <= 20) {
            s.masterfilth += 1;
          }
          text(' ');
          if (s.wasino !== true) {
            text(' ');
            s.daycount += 3;
            text(' ');
            addmins(18);
            text(' ');
          }
          text(' ');
          delete s.wasino;
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/corazon.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/corazon_night.jpg');
            text(' ');
          }
          text(' ');
          if (s.dengi1 >= 1) {
            el('div', { class: 'karate lighthover high' }, () => {
              hovertip('The skull crushers', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 177;
                  s.dengic = 1;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.dengi2 >= 1) {
            el('div', { class: 'booster lighthover' }, () => {
              hovertip("Atum's disciples", () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 177;
                  s.dengic = 2;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.dengi3 >= 1 && s.dengi2 === undefined && s.dengi1 === undefined) {
            el('div', { class: 'broplace lighthover' }, () => {
              hovertip('The thunder king', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 177;
                  s.dengic = 3;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.dengi1 >= 1 || s.dengi2 >= 1) {
            el('div', { class: 'broplace opac' }, () => {
              image(s.imgpath + 'Maps/enemyboss.png');
            });
          }
          el('div', { class: 'enpos15 lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/travel.png', 'Travel', () => {
              s.travel = 99;
            });
          });
          el('div', { class: 'hunting2_number' }, () => {
            show(s.hunt_cora, '$hunt_cora');
          });
          el('div', { class: 'barrowvillage lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/huntpelt.png', 'HuntingEngine', () => {
              s.hunting = 3;
            });
          });
          el('div', { class: 'coradrag lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
              s.scaving = 22;
              s.adpos = 0;
            });
          });
          el('div', { class: 'corahouse lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
              s.scaving = 23;
              s.adpos = 0;
            });
          });
          if (s.quest_aria === 4) {
            text(' ');
            if (t.ariahere === true) {
              t.ariaok = true;
            }
            text(' ');
            if (s.cguard1 === 1 && t.ariahere === true) {
              el('div', { class: 'camp1 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 116;
                  s.man2 = false;
                });
              });
            }
            text(' ');
            if (s.cguard2 === 1 && t.ariahere === true) {
              el('div', { class: 'camp2 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 116;
                  s.man2 = true;
                });
              });
            }
            text(' ');
            if (s.cguard3 === 1 && t.ariahere === true) {
              text(' ');
              if (s.cguard1 === undefined && s.cguard2 === undefined) {
                el('div', { class: 'kaseyen8 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 117;
                  });
                });
              } else {
                el('div', { class: 'kaseyen8 opac' }, () => {
                  image(s.imgpath + 'Maps/enemy.png');
                });
              }
              text(' ');
            }
            text(' ');
            if (s.cguard4 === 1 && t.ariahere === true) {
              text(' ');
              if (s.cguard1 === undefined && s.cguard2 === undefined) {
                el('div', { class: 'swamptribe lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 118;
                  });
                });
              } else {
                el('div', { class: 'swamptribe opac' }, () => {
                  image(s.imgpath + 'Maps/enemy.png');
                });
              }
              text(' ');
            }
            text(' ');
            if (s.cguard5 === 1 && t.ariahere === true) {
              text(' ');
              if (
                s.cguard1 === undefined &&
                s.cguard2 === undefined &&
                s.cguard3 === undefined &&
                s.cguard4 === undefined
              ) {
                el('div', { class: 'camp3 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                    s.combat = 119;
                  });
                });
              } else {
                el('div', { class: 'camp3 opac' }, () => {
                  image(s.imgpath + 'Maps/enemyboss.png');
                });
              }
              text(' ');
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
              '<div class="utforskar_rubrik">CORAZON GORGE <div class="tex5px"><hr color="black"></div></div><br>' +
                '<br>',
            );
            include('WeatherTimeEffect');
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
