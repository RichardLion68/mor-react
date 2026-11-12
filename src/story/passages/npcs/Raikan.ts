// Migrated from Twine passage "Raikan" (tags: gray).
import { el, hovertip, html, image, imageLink, include, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Raikan', tags: ['gray'] };

export default function p_Raikan() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          if (s.raistate === undefined) {
            text(' ');
            s.raien1 = 1;
            text(' ');
            s.raien2 = 1;
            text(' ');
            s.raien3 = 1;
            text(' ');
            s.raien4 = 1;
            text(' ');
            s.raien5 = 1;
            text(' ');
            s.raien6 = 1;
            text(' ');
            s.raistate = 1;
            text(' ');
          }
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
          s.wopos = 80;
          text(' ');
          delete s.blackfight;
          text(' ');
          s.pic = 0;
          text(' ');
          s.mpic = 0;
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          if (s.wasino !== true) {
            text(' ');
            s.daycount += 1;
            text(' ');
            addmins(6);
            text(' ');
            if (s.mctraitlimp >= 75 && t.travel === undefined) {
              s.daycount += 1;
              addmins(6);
            }
            text(' ');
          }
          text(' ');
          delete s.wasino;
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/raikan.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/raikan_night.jpg');
            text(' ');
          }
          text(' ');
          include('FacEn');
          el('div', { class: 'raistore lighthover' }, () => {
            if (s.daycount <= 200 && s.daycount >= 60) {
              text(' ');
              imageLink(s.imgpath + 'Maps/butt_haruki.png', 'Haruki', () => {
                s.wopos = 81;
              });
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/closed.png');
              text(' ');
            }
          });
          el('div', { class: 'raiinn lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_shun.png', 'Shun', () => {
              s.wopos = 81;
            });
          });
          el('div', { class: 'maifather lighthover' }, () => {
            if (s.quest_mai >= 3) {
              el('div', { class: 'fachead' }, () => {
                image(s.imgpath + 'Maps/iown.png');
              });
            }
            text(' ');
            imageLink(s.imgpath + 'Maps/butt_toshi.png', 'Toshi', () => {
              s.wopos = 83;
              s.adpos = 0;
            });
          });
          el('div', { class: 'leftmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_wateryleft.png', 'Watery');
          });
          el('div', { class: 'upmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_myrdalenup.png', 'Myr');
          });
          el('div', { class: 'downmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_ishirdown.png', 'Maps', () => {
              s.break = true;
              s.music = 13;
              s.wopos = 29;
            });
          });
          if (s.raien2 >= 1) {
            el('div', { class: 'blackg1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 146;
                s.blackfight = 2;
              });
            });
          }
          text(' ');
          if (s.raien3 >= 1) {
            el('div', { class: 'enpos11 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 146;
                s.blackfight = 3;
              });
            });
          }
          text(' ');
          if (s.raien4 >= 1) {
            el('div', { class: 'enpos14 lighthover higher' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 146;
                s.blackfight = 4;
              });
            });
          }
          text(' ');
          if (s.raien1 >= 1) {
            el('div', { class: 'raien1 lighthover' }, () => {
              if (s.raien2 === undefined && s.raien3 === undefined && s.raien4 === undefined) {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 146;
                  s.blackfight = 1;
                });
                text(' ');
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Maps/enemyboss.png');
                });
              }
            });
          }
          text(' ');
          if (s.raien1 === undefined) {
            el('div', { class: 'enpos14 lighthover' }, () => {
              hovertip('Burakumin village', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/investicon.png', 'MScaving', () => {
                  s.mscaving = 10;
                  s.adpos = 0;
                  s.mpic = 0;
                });
                text(' ');
              });
            });
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
          });
          el('div', { class: 'altexplore' }, () => {
            html('<div class="utforskar_rubrik">RAIKAN <div class="tex5px"><hr color="black"></div></div><br><br>');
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
