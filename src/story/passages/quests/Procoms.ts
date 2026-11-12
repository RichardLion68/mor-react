// Migrated from Twine passage "Procoms" (tags: gray nobr).
import { el, hovertip, html, image, imageLink, include, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Procoms', tags: ['gray', 'nobr'] };

export default function p_Procoms() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          s.pic = 0;
          s.inside = false;
          s.intalk = false;
          s.noshow = false;
          s.wopos = 45;
          include('Checker');
          text(' ');
          include('FacEn');
          text(' ');
          s.interacting = false;
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/procoms.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/procoms_night.jpg');
            text(' ');
          }
          if (s.weatherroll <= 3 && s.masterfilth <= 20) {
            s.masterfilth += 1;
          }
          el('div', { class: 'downmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_docksdown.png', 'Docks');
          });
          if (s.killedkira === undefined) {
            el('div', { class: 'enpos20 lighthover' }, () => {
              if (s.wroolbus >= 1) {
                text(' ');
                hovertip('Invested (Wrool Cat Wranglers)', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/investicon.png', 'CombatRoom', () => {
                    s.combat = 160;
                  });
                  text(' ');
                });
                text(' ');
              } else {
                text(' ');
                hovertip('Wrool Cat Wranglers', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 160;
                  });
                  text(' ');
                });
                text(' ');
              }
            });
          }
          el('div', { class: 'mosque lighthover' }, () => {
            if (s.faction.muslim.state >= 1) {
              el('div', { class: 'fachead' }, () => {
                image(s.imgpath + 'Maps/fachead.png');
              });
            }
            text(' ');
            imageLink(s.imgpath + 'Maps/butt_islam.png', 'Mos');
          });
          el('div', { class: 'kira lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_kira.png', 'Kira');
          });
          if (s.loyalist1 === 1 && t.ariahere === true) {
            el('div', { class: 'losthouse lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
                s.combat = 178;
              });
            });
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
          include('TellCrew');
          text(' ');
          include('Checker');
          text(' ');
          if (s.daycount >= 210 || s.daycount <= 79) {
            text(' ');
            if (s.quest_ellen === 3 && t.ellenhere === true) {
              el('div', { class: 'enpos10 lighthover higher' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 194;
                });
              });
              el('div', { class: 'enpos10 opac' }, () => {
                el('div', { class: 'nudge40left' }, () => {
                  image(s.imgpath + 'Maps/enemyboss.png');
                });
              });
            } else if (s.quest_ellen === 4) {
              el('div', { class: 'enpos10 lighthover' }, () => {
                el('div', { class: 'nudge40left' }, () => {
                  imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                    s.combat = 194;
                  });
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
              '<div class="utforskar_rubrik">THE PROCOMS <div class="tex5px"><hr color="black"></div></div><br><br>',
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
