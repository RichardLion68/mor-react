// Migrated from Twine passage "Barrow" (tags: out).
import { el, goto, hovertip, html, image, imageLink, include, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Barrow', tags: ['out'] };

export default function p_Barrow() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          delete s.mercsay;
          include('SmallReset');
          text(' ');
          s.pic = 0;
          text(' ');
          if (s.comesfromhouse === true) {
            text(' ');
            include('CAuto');
            text(' ');
            delete s.comesfromhouse;
            text(' ');
          }
          text(' ');
          t.ran = random(1, 5);
          text(' ');
          if (s.mcrel.faith === 6 && s.wopos !== 100) {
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
          s.wopos = 100;
          text(' ');
          if (s.weatherroll <= 3 && s.masterfilth <= 20) {
            s.masterfilth += 1;
          }
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          include('GirlCheck');
          text(' ');
          if (s.fasttravel === 3) {
            text(' ');
            if (t.travel === undefined) {
              text(' ');
              addmins(36);
              text(' ');
              s.daycount += 6;
              text(' ');
            } else {
              text(' ');
              addmins(12);
              text(' ');
              s.daycount += 2;
              text(' ');
            }
            text(' ');
            delete s.fasttravel;
            text(' ');
          }
          text(' ');
          if (s.wasino !== true) {
            text(' ');
            s.daycount += 3;
            text(' ');
            addmins(18);
            text(' ');
            if (s.mctraitlimp >= 75 && t.travel === undefined) {
              s.daycount += 2;
              addmins(12);
            }
            text(' ');
          }
          text(' ');
          delete s.wasino;
          text(' ');
          if (s.quest_aria === 99) {
            text(' ');
            if (s.weatherroll === 4 || s.weatherroll === 5) {
              text(' ');
              goto('MScaving');
              text(' ');
              s.quest_aria = 100;
              text(' ');
              s.mscaving = 43;
              text(' ');
              s.adpos = 0;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/barrowswamp.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/barrowswamp_night.jpg');
            text(' ');
          }
          text(' ');
          include('FacEn');
          if (s.hunt_imogen < 0) {
            s.hunt_imogen = 0;
          }
          el('div', { class: 'hunting1_number' }, () => {
            show(s.hunt_imogen, '$hunt_imogen');
          });
          el('div', { class: 'hunting1 lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/hunting.png', 'HuntingEngine', () => {
              s.hunting = 1;
            });
          });
          el('div', { class: 'enpos1 lighthover' }, () => {
            hovertip("Kasey's Crack overlook", () => {
              text(' ');
              imageLink(s.imgpath + 'Maps/poiicon.png', 'M3Scaving', () => {
                s.m3scaving = 27;
                s.adpos = 0;
                s.adpos2 = 0;
              });
              text(' ');
            });
          });
          el('div', { class: 'barrow lighthover' }, () => {
            hovertip('mysterious barrow', () => {
              text(' ');
              imageLink(s.imgpath + 'Maps/poiicon.png', 'Scaving', () => {
                s.scaving = 11;
                s.adpos = 0;
                s.adpos2 = 0;
              });
              text(' ');
            });
          });
          if (s.barrowspec1 !== undefined) {
            el('div', { class: 'barrowcamp lighthover' }, () => {
              hovertip('abandoned camp', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/poiicon.png', 'Scaving', () => {
                  s.scaving = 12;
                });
                text(' ');
              });
            });
          }
          el('div', { class: 'barrowvillage lighthover' }, () => {
            hovertip('oboray redoubt', () => {
              text(' ');
              imageLink(s.imgpath + 'Maps/investicon.png', 'BusinessEngine', () => {
                s.invest = 8;
              });
              text(' ');
            });
          });
          if (s.quest_interro2 === 1) {
            el('div', { class: 'blackg1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/interro.png', 'Barrow', () => {
                s.interro = 1;
                s.quest_interro2 = 0;
              });
            });
          }
          text(' ');
          if (s.quest_interro2 === 7 && t.okadd === true) {
            el('div', { class: 'fishing lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/interro.png', 'M2Scaving', () => {
                s.m2scaving = 7;
                s.adpos = 0;
              });
            });
          }
          text(' ');
          if (s.walker !== undefined) {
            el('div', { class: 'barrowfamily lighthover' }, () => {
              hovertip('the walker farm', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 107;
                });
                text(' ');
              });
            });
          }
          el('div', { class: 'rightdown lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_kaseyright.png', 'Kasey', () => {
              s.break = true;
              s.music = 1;
            });
          });
          el('div', { class: 'upleft lighthover' }, () => {
            if (t.preachblock !== true) {
              text(' ');
              imageLink(s.imgpath + 'Maps/waysign_pond.png', 'Pond');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/waysignup_blocked.png');
              text(' ');
            }
          });
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
          });
          el('div', { class: 'altexplore' }, () => {
            html(
              '<div class="utforskar_rubrik">IMOGEN\'S BARROW <div class="tex5px"><hr color="black"></div></div><br>' +
                '<br>',
            );
            include('WeatherTimeEffect');
            text(' ');
            if (s.interro === 1) {
              s.take = 1;
              html(
                '<div class="blink_me"> <strong>x5 Automatic rifles added to Inventory!<br>' +
                  ' x10 Pistols (9mm) added to Inventory!<br>' +
                  ' x213 units of 7.62 ammunition added to Inventory! </strong> </div>',
              );
              s.ownautorifle += 5;
              s.ownpistol += 10;
              s.a556 += 213;
              s.missiontake = true;
              delete s.interro;
            }
            text(' ');
            if (s.nobarrow === 1) {
              html(
                '<center> <div class="blink_me"><strong>New fast travel location added!</strong><br> <strong>' +
                  "IMOGEN'S BARROW</strong> </div> </center>",
              );
              delete s.nobarrow;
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
