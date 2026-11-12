// Migrated from Twine passage "Pond" (tags: out).
import { el, hovertip, html, image, imageLink, include, random, s, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Pond', tags: ['out'] };

export default function p_Pond() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          s.highskillroll = random(1, 100);
          delete s.mercsay;
          delete s.wins;
          delete s.roamroll;
          s.pic = 0;
          if (s.nogamble !== undefined) {
            s.premusic = true;
          }
          if (s.mcrel.faith === 6 && s.wopos !== 105) {
            s.stampoints += 1;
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
          s.wopos = 105;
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
            image(s.imgpath + 'Maps/pond.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/pond_night.jpg');
            text(' ');
          }
          el('div', { class: 'barrowvillage lighthover' }, () => {
            if (s.sawpond === undefined) {
              text(' ');
              hovertip('majestic scenery', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/poiicon.png', 'Scaving', () => {
                  s.scaving = 9;
                });
                text(' ');
              });
              text(' ');
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Maps/poiicon.png');
              });
            }
          });
          if (s.swamptribe >= 4) {
            el('div', { class: 'swamptribe lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 106;
              });
            });
          }
          text(' ');
          if (s.swampking === 1) {
            text(' ');
            if (s.swamptribe === undefined) {
              el('div', { class: 'swampboss lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 108;
                });
              });
            } else {
              el('div', { class: 'swampboss opac' }, () => {
                image(s.imgpath + 'Maps/enemyboss.png');
              });
            }
            text(' ');
          }
          text(' ');
          if (s.pq[6] === 4) {
            el('div', { class: 'enpos11 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 111;
              });
            });
          }
          el('div', { class: 'losthouse lighthover' }, () => {
            hovertip('abandoned cottage', () => {
              text(' ');
              imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
                s.scaving = 10;
              });
              text(' ');
            });
          });
          el('div', { class: 'enpos11 lighthover' }, () => {
            hovertip("tancred's stone", () => {
              text(' ');
              imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
                s.scaving = 81;
              });
              text(' ');
            });
          });
          el('div', { class: 'downmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_imogen.png', 'Barrow');
          });
          el('div', { class: 'upmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_darkmereup.png', 'Darkmere');
          });
          el('div', { class: 'preabutt lighthover' }, () => {
            if (s.faction.preacher.state >= 1) {
              el('div', { class: 'fachead' }, () => {
                image(s.imgpath + 'Maps/fachead.png');
              });
            }
            text(' ');
            imageLink(s.imgpath + 'Maps/butt_preacher.png', 'Scaving', () => {
              s.scaving = 48;
              s.adpos = 0;
              s.adpos2 = 0;
            });
          });
          include('Adrienne');
          text(' ');
          if (s.npc.av28.state === 0) {
            el('div', { class: 'adri lighthover' }, () => {
              if (s.quest_miche === 14) {
                text(' ');
                hovertip('Adrienne', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'Scaving', () => {
                    s.scaving = 50;
                    s.adpos = 0;
                  });
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (s.quest_miche >= 15) {
                text(' ');
                hovertip('Adrienne', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av28';
                  });
                  text(' ');
                });
                text(' ');
              }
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
            html(
              '<div class="utforskar_rubrik">PREACHER\'S POND <div class="tex5px"><hr color="black"></div></div><br>' +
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
