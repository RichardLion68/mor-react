// Migrated from Twine passage "Arvannis" (tags: out nobr).
import { el, hovertip, html, image, imageLink, include, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Arvannis', tags: ['out', 'nobr'] };

export default function p_Arvannis() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          delete s.mercsay;
          if (s.mcrel.faith === 6 && s.wopos !== 160) {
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
          delete s.dest;
          text(' ');
          delete s.ticket;
          text(' ');
          include('Checker');
          text('  ');
          if (s.wopos === 110) {
            text(' ');
            addmins(30);
            text(' ');
            s.daycount += 5;
            text(' ');
            if (t.travel !== 1) {
              text('  ');
              addmins(12);
              text(' ');
              s.daycount += 2;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          s.wopos = 160;
          text(' ');
          s.pic = 0;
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
          image(s.imgpath + 'Maps/arvannismap.jpg');
          text(' ');
          if (s.quest_4y1 === undefined || s.quest_4y1 === 1) {
            el('div', { class: 'four1 lighthover' }, () => {
              hovertip('arvannis cave', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/poiicon.png', 'M3Scaving', () => {
                  s.m3scaving = 63;
                  s.adpos = 0;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.quest_catho5 === 3) {
            el('div', { class: 'stokkespec1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/bishop.png', 'M3Scaving', () => {
                s.m3scaving = 61;
                s.adpos = 0;
              });
            });
          }
          text('  ');
          if (s.quest_catho11 === 10) {
            el('div', { class: 'enpos6 lighthover' }, () => {
              hovertip('The siege of arvannis', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/poiicon.png', 'M3Scaving', () => {
                  s.m3scaving = 80;
                  s.adpos = 0;
                });
                text(' ');
              });
            });
          }
          text('  ');
          if (s.ctmen1 === 1) {
            el('div', { class: 'enpos4 lighthover' }, () => {
              hovertip('The Chariots', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 24;
                  s.goctm = 1;
                });
                text(' ');
              });
            });
          }
          text('  ');
          if (s.ctmen2 === 1) {
            el('div', { class: 'kaseyen6 lighthover' }, () => {
              hovertip('The Chariots', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 24;
                  s.goctm = 2;
                });
                text(' ');
              });
            });
          }
          text('  ');
          if (s.ctmen3 === 1) {
            el('div', { class: 'brian lighthover' }, () => {
              hovertip('The Chariots', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 24;
                  s.goctm = 3;
                });
                text(' ');
              });
            });
          }
          text('  ');
          if (s.quest_catho11 === 12) {
            el('div', { class: 'enpos6 lighthover' }, () => {
              hovertip('The siege of arvannis', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/poiicon.png', 'M3Scaving', () => {
                  s.m3scaving = 80;
                  s.adpos = 4;
                });
                text(' ');
              });
            });
          }
          el('div', { class: 'downmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_darkmeredown.png', 'Darkmere');
          });
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
          });
          el('div', { class: 'altexplore' }, () => {
            html('<div class="utforskar_rubrik">ARVANNIS <div class="tex5px"><hr color="black"></div></div><br><br>');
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
