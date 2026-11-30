// Migrated from Twine passage "Palace" (tags: nobr gray).
import { el, goto, hovertip, html, image, imageLink, include, s, t, text } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'Palace', tags: ['nobr', 'gray'] };

export default function p_Palace() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          if (s.quest_aria === 19) {
            delete s.ariaass;
          }
          delete s.mercsay;
          delete s.adpos4;
          delete s.adpos5;
          delete s.adpos6;
          delete s.adpos7;
          delete s.playmus;
          delete s.mscount;
          s.ticket = 0;
          if (s.retfromms === true) {
            text(' ');
            addhours(2);
            text(' ');
            s.daycount += 20;
            text(' ');
            delete s.retfromms;
            text(' ');
          }
          text(' ');
          if (s.palcred === undefined) {
            s.palcred = 0;
          }
          text(' ');
          if (s.palcred >= 10000) {
            s.palcred = 10000;
          }
          text(' ');
          s.pic = 0;
          text('  ');
          if (s.state === 0) {
            text(' ');
            t.openall = true;
            text(' ');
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
          s.wopos = 96;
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
          text('  ');
          if (s.smrfight1 >= 1 || s.smrfight2 >= 1 || s.smrfight3 >= 1 || s.smrfight4 >= 1 || s.smrfight5 >= 1) {
            t.allblocked = true;
          }
          text(' ');
          if (t.allblocked === undefined && s.quest_bro === 29) {
            text(' ');
            goto('M4Scaving');
            text(' ');
            s.m4scaving = 15;
            text(' ');
            s.adpos = 0;
            text(' ');
          }
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/palace.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/palace_night.jpg');
            text(' ');
          }
          text(' ');
          if (s.quest_aria !== 14 && t.allblocked !== true) {
            el('div', { class: 'upleft lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_heightsup.png', 'Heights');
            });
            el('div', { class: 'rpalace lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/butt_palace.png', 'Rpalace', () => {
                s.break = true;
                s.music = 12;
              });
            });
            el('div', { class: 'orient' }, () => {
              if (s.daycount >= 80 || s.daycount <= 220) {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/butt_orient.png', 'Orient', () => {
                    s.break = true;
                    s.music = 12;
                  });
                });
              } else {
                text(' ');
                image(s.imgpath + 'Maps/closed.png');
                text(' ');
              }
            });
            el('div', { class: 'transit' }, () => {
              if (s.daycount >= 80 || s.daycount <= 200) {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/butt_transit.png', 'Transit');
                });
              } else {
                text(' ');
                image(s.imgpath + 'Maps/closed.png');
                text(' ');
              }
            });
            el('div', { class: 'court' }, () => {
              if (s.daycount >= 80 || s.daycount <= 200) {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/butt_court.png', 'Court');
                });
              } else {
                text(' ');
                image(s.imgpath + 'Maps/closed.png');
                text(' ');
              }
            });
            el('div', { class: 'shuttle lighthover' }, () => {
              if (s.quest_aria === 18 && t.ariahere === true) {
                text(' ');
                imageLink(s.imgpath + 'Maps/zeph.png', 'MScaving', () => {
                  s.mscaving = 57;
                  s.adpos = 0;
                });
                text(' ');
              } else {
                text(' ');
                imageLink(s.imgpath + 'Maps/shuttle.png', 'MS', () => {
                  s.msloc = 2;
                });
                text(' ');
              }
            });
            if (t.openall === true || (s.quest_smr === 28 && s.smraria === true && t.kansashere === true)) {
              el('div', { class: 'weber lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/weber.png', 'M3Scaving', () => {
                  s.m3scaving = 28;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            text(' ');
            if (t.openall === true || (s.quest_smr === 31 && s.daycount >= 100 && s.daycount <= 200)) {
              el('div', { class: 'weber lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/weber.png', 'M3Scaving', () => {
                  s.m3scaving = 30;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            text(' ');
            if (s.quest_ai === 1 || t.openall === true) {
              el('div', { class: 'amir lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/amir.png', 'MScaving', () => {
                  s.mscaving = 15;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            text(' ');
            if (s.quest_ai === 4) {
              el('div', { class: 'amir lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/amir.png', 'MScaving', () => {
                  s.mscaving = 17;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            text(' ');
            if (s.quest_ai === 8) {
              el('div', { class: 'amir lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/amir.png', 'MScaving', () => {
                  s.mscaving = 19;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            text(' ');
            if (s.quest_bro === 28) {
              el('div', { class: 'irnya lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/irnya.png', 'M4Scaving', () => {
                  s.m4scaving = 14;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            text(' ');
            if (s.quest_bro === 45) {
              el('div', { class: 'irnya lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/irnya.png', 'M4Scaving', () => {
                  s.m4scaving = 27;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            text(' ');
            if (s.quest_bro === 53 && s.npc.av56.state === 0) {
              el('div', { class: 'irnya lighthover' }, () => {
                hovertip('kateryna', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av56';
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          } else {
            el('div', { class: 'rpalace opac' }, () => {
              image(s.imgpath + 'Maps/butt_palace.png');
            });
            if (s.palen1 >= 1) {
              el('div', { class: 'court lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 175;
                  s.pallen = 2;
                });
              });
            }
            text(' ');
            if (s.palen2 >= 1) {
              el('div', { class: 'enpos12 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 175;
                  s.pallen = 3;
                });
              });
            }
            text(' ');
            if (s.palen3 >= 1) {
              el('div', { class: 'old2house lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 175;
                  s.pallen = 4;
                });
              });
              delete s.palen4;
            }
            text(' ');
            if (
              s.palen5 >= 1 &&
              s.palen1 === undefined &&
              s.palen2 === undefined &&
              s.palen3 === undefined &&
              s.palen4 === undefined
            ) {
              el('div', { class: 'stokkespec1 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
                  s.combat = 175;
                  s.pallen = 6;
                });
              });
            }
            text(' ');
            if (s.palen4 === 1 || s.palen3 === 1 || s.palen2 === 1 || s.palen1 === 1) {
              el('div', { class: 'stokkespec1 opac' }, () => {
                image(s.imgpath + 'Maps/enemybossah.png');
              });
            }
            text(' ');
            t.atms = true;
            text(' ');
            t.fire = true;
            text(' ');
            t.noexopt = true;
            text(' ');
            t.nomap = true;
            text(' ');
            t.nohome = true;
            text(' ');
          }
          text('  ');
          if (s.quest_smr === 53) {
            text(' ');
            if (s.smrfight1 === 1) {
              el('div', { class: 'old2house lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 5;
                });
              });
            }
            text(' ');
            if (s.smrfight2 === 1) {
              el('div', { class: 'weber lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 6;
                });
              });
            }
            text(' ');
            if (s.smrfight3 === 1) {
              el('div', { class: 'court lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 7;
                });
              });
            }
            text(' ');
            if (s.smrfight4 === 1) {
              el('div', { class: 'enpos12 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 8;
                });
              });
            }
            text(' ');
            if (s.smrfight5 === 1) {
              el('div', { class: 'brian lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 9;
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
            if (t.fire === true) {
              el('div', { class: 'firemap' }, () => {
                image(s.imgpath + 'Maps/fire.png');
              });
            }
            html(
              '<div class="utforskar_rubrik">PALACE DISTRICT <div class="tex5px"><hr color="black"></div></div><br>' +
                '<br>',
            );
            include('WeatherTimeEffect');
            text(' ');
            if (t.fire === true) {
              html(' <strong><em>This district is a combat zone! Adventure map options disabled!</em></strong> ');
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
