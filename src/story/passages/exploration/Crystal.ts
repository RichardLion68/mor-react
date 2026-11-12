// Migrated from Twine passage "Crystal" (tags: gray).
import { el, hovertip, html, image, imageLink, include, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Crystal', tags: ['gray'] };

export default function p_Crystal() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          if (s.wopos >= 100) {
            text(' ');
            s.break = true;
            text(' ');
            s.music = 1;
            text(' ');
            addmins(30);
            text(' ');
            s.daycount += 5;
            text(' ');
          }
          text(' ');
          s.slave1state = 0;
          text(' ');
          s.slave2state = 0;
          text(' ');
          s.pic = 0;
          text(' ');
          delete s.gonnahunt;
          text(' ');
          delete s.mercsay;
          text(' ');
          delete s.managearslave;
          text(' ');
          delete s.managemcarena;
          text(' ');
          delete s.slavefighting;
          text(' ');
          delete s.slaveround;
          text(' ');
          delete s.stoproll;
          text(' ');
          delete s.justfight;
          text(' ');
          delete s.arsexround;
          text(' ');
          delete s.inarena;
          text(' ');
          delete s.descroll5;
          text(' ');
          delete s.domsuggest;
          text(' ');
          delete s.normsuggest;
          text(' ');
          delete s.savedesc3;
          text(' ');
          delete s.talkars;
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
          s.wopos = 85;
          text(' ');
          if (s.weatherroll <= 3 && s.masterfilth <= 20) {
            s.masterfilth += 1;
          }
          text(' ');
          if (s.wasino !== true) {
            text(' ');
            s.daycount += 1;
            text(' ');
            addmins(6);
            text(' ');
          }
          text(' ');
          delete s.wasino;
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          include('GirlCheck');
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/crystal.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/crystal_night.jpg');
            text(' ');
          }
          el('div', { class: 'downmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_heightsdown.png', 'Heights');
          });
          el('div', { class: 'arena lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_arena.png', 'Arena');
          });
          el('div', { class: 'huntr lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_hunt.png', 'Hunt', () => {
              s.adpos = 0;
              s.adpos2 = 0;
            });
          });
          if (s.quest_mai >= 3 && s.quest_mai <= 6 && t.maihere === true) {
            el('div', { class: 'secdoor lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/secdoor.png', 'MScaving', () => {
                s.mscaving = 9;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
              });
            });
          }
          el('div', { class: 'imperialarms lighthover' }, () => {
            if (s.daycount >= 200 || s.daycount <= 60) {
              text(' ');
              image(s.imgpath + 'Maps/closed.png');
              text(' ');
            } else {
              text(' ');
              imageLink(s.imgpath + 'Maps/butt_imperialarms.png', 'Imperial');
              text(' ');
            }
          });
          if (s.daycount >= 100 && s.daycount <= 195) {
            el('div', { class: 'goldendragon lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/Butt_golden.png', 'Golden', () => {
                s.music = 12;
                s.break = true;
              });
            });
          } else {
            el('div', { class: 'goldendragon' }, () => {
              image(s.imgpath + 'Maps/closed.png');
            });
          }
          el('div', { class: 'virax lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_virax.png', 'Virax', () => {
              s.music = 14;
              s.break = true;
            });
          });
          el('div', { class: 'padd40right' }, () => {
            if (s.npc.av8.state === 0) {
              el('div', { class: 'stokkespec1 lighthover' }, () => {
                hovertip('Rachel', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av8';
                  });
                  text(' ');
                });
              });
            }
          });
          el('div', { class: 'church lighthover' }, () => {
            if (s.faction.moon.state >= 1) {
              el('div', { class: 'fachead' }, () => {
                image(s.imgpath + 'Maps/fachead.png');
              });
            }
            text(' ');
            imageLink(s.imgpath + 'Maps/butt_church.png', 'Church', () => {
              s.music = 16;
              s.break = true;
            });
          });
          el('div', { class: 'upleft lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_hamiltonup.png', 'Hamilton');
          });
          el('div', { class: 'leftup lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_redhavenleft.png', 'Red');
          });
          if (s.quest_catho11 >= 3 && s.quest_catho11 <= 5) {
            el('div', { class: 'blackg1 lighthover' }, () => {
              el('div', { class: 'nudge40right' }, () => {
                el('div', { class: 'nudge40right' }, () => {
                  imageLink(s.imgpath + 'Maps/maus.png', 'M3Scaving', () => {
                    s.m3scaving = 77;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                });
              });
            });
          }
          text(' ');
          if (s.quest_black >= 2 && s.quest_black <= 4 && t.blackiehere === undefined) {
            el('div', { class: 'templin lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/templin.png', 'M2Scaving', () => {
                s.m2scaving = 14;
                s.adpos = 0;
              });
            });
          }
          text(' ');
          include('Enya');
          text(' ');
          if (s.npc.av22.state === 0) {
            el('div', { class: 'enpos4 lighthover' }, () => {
              hovertip('Enya', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                  s.c_npc = 'av22';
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
            html(
              '<div class="utforskar_rubrik">CRYSTAL HILLS <div class="tex5px"><hr color="black"></div></div><br>' +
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
