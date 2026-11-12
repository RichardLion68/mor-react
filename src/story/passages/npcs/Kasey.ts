// Migrated from Twine passage "Kasey" (tags: gray).
import { el, goto, hovertip, html, image, imageLink, include, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Kasey', tags: ['gray'] };

export default function p_Kasey() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          include('SmallReset');
          text(' ');
          if (s.wopos >= 100) {
            text(' ');
            s.break = true;
            text(' ');
            s.music = 1;
            text(' ');
            addmins(24);
            text(' ');
            s.daycount += 4;
            text(' ');
          }
          text(' ');
          delete s.mercsay;
          text(' ');
          s.pic = 0;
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
          s.wopos = 75;
          text(' ');
          if (s.weatherroll <= 3 && s.masterfilth <= 20) {
            s.masterfilth += 1;
          }
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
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
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/kasey.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/kasey_night.jpg');
            text(' ');
          }
          text(' ');
          include('FacEn');
          text(' ');
          if (s.kaseyen1 >= 1) {
            el('div', { class: 'kaseyband1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 95;
              });
            });
          }
          text(' ');
          if (s.kaseyen2 >= 1) {
            el('div', { class: 'kaseyband2 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 96;
              });
            });
          }
          text(' ');
          if (s.kaseyen3 >= 1) {
            el('div', { class: 'kaseyband3 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 97;
              });
            });
          }
          text(' ');
          if (s.kaseyen4 >= 1) {
            el('div', { class: 'kaseyband4 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 98;
              });
            });
          }
          text(' ');
          if (s.kaseyen5 >= 1) {
            text(' ');
            if (
              s.kaseyen1 === undefined &&
              s.kaseyen2 === undefined &&
              s.kaseyen3 === undefined &&
              s.kaseyen4 === undefined
            ) {
              el('div', { class: 'kaseyband5 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 99;
                });
              });
            } else {
              el('div', { class: 'kaseyband5 opac' }, () => {
                image(s.imgpath + 'Maps/enemyboss.png');
              });
            }
            text(' ');
          }
          text(' ');
          if (s.kaseyen6 >= 1) {
            el('div', { class: 'kaseyen6 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 100;
              });
            });
          }
          text(' ');
          if (s.kaseyen7 >= 1 && s.kasey7roll <= 0 && s.bandits >= 500 && s.terrormonster !== 1) {
            el('div', { class: 'kaseyen7 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 101;
              });
            });
          }
          text(' ');
          if (s.kaseyen8 >= 1) {
            el('div', { class: 'kaseyen8 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 102;
              });
            });
          }
          text(' ');
          if (s.kaseyen9 >= 1) {
            el('div', { class: 'kaseyen9 lighthover' }, () => {
              if (s.geroinvest >= 1) {
                text(' ');
                hovertip('Invested (Gero Falkenstein)', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/investicon.png', 'CombatRoom', () => {
                    s.combat = 103;
                  });
                  text(' ');
                });
                text(' ');
              } else {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 103;
                });
                text(' ');
              }
            });
          }
          text(' ');
          if (s.brian === 1 && s.terrormonster !== 1) {
            el('div', { class: 'brian lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 15;
              });
            });
          }
          text(' ');
          if (s.terrormonster !== 1) {
            el('div', { class: 'kaseyspec1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/investicon.png', 'BusinessEngine', () => {
                s.invest = 5;
              });
            });
          }
          text(' ');
          if (s.cassius === undefined) {
            el('div', { class: 'blackg1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 168;
              });
            });
          }
          text(' ');
          if (s.quest_interro2 === 2) {
            el('div', { class: 'blackg1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/interro.png', 'Kasey', () => {
                s.interro = 1;
                s.quest_interro2 = 0;
              });
            });
          }
          text('  ');
          if (s.quest_catho10 === 4) {
            el('div', { class: 'waning lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waning.png', 'M3Scaving', () => {
                s.m3scaving = 70;
                s.adpos = 0;
                s.music = 5;
                s.break = true;
              });
            });
          }
          text(' ');
          if (s.terrormonster === 1) {
            el('div', { class: 'kaseyspec1 lighthover' }, () => {
              hovertip('The terror from the deep', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/monster.png', 'CombatRoom', () => {
                  s.combat = 155;
                });
                text(' ');
              });
            });
            if (s.terrorsound === undefined) {
              text(' ');
              s.monstergrowl = true;
              text(' ');
              s.explo1 = true;
              text(' ');
              s.terrorsound = 1;
              text(' ');
            }
          }
          text(' ');
          if (s.quest_hulk === 1 && s.kaseyen5 >= 1) {
            el('div', { class: 'kaseyspec2 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/reserv.png', 'Scaving', () => {
                s.scaving = 5;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
              });
            });
          }
          text(' ');
          if (s.ver >= 10830) {
            text(' ');
            include('Felix');
            text(' ');
            if (s.npc.av34.state === 0 && s.terrormonster !== 1) {
              el('div', { class: 'kaseymerc1 lighthover' }, () => {
                hovertip('Felix', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av34';
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          } else {
            text(' ');
            if (s.is_17[1] === 0 && s.terrormonster !== 1) {
              el('div', { class: 'kaseymerc1 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/mercicon.png', 'IssidInt', () => {
                  s.activeissid = 17;
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.ver >= 10830) {
            text(' ');
            include('Aiko');
            text(' ');
            if (s.npc.av32.state === 0 && s.terrormonster !== 1 && s.npc.av32.age <= 50) {
              el('div', { class: 'kaseymerc2 lighthover' }, () => {
                hovertip('Aiko', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av32';
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          } else {
            text(' ');
            if (s.is_15[1] === 0 && s.terrormonster !== 1) {
              el('div', { class: 'kaseymerc2 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/mercicon.png', 'IssidInt', () => {
                  s.activeissid = 15;
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.oldmonk === 3) {
            el('div', { class: 'enpos21 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 109;
              });
            });
          }
          text(' ');
          if (s.pq[0] === 2) {
            el('div', { class: 'enpos1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 4;
              });
            });
          }
          el('div', { class: 'kaseyspec3 lighthover' }, () => {
            hovertip('temple of yidhra', () => {
              text(' ');
              imageLink(s.imgpath + 'Maps/poiicon.png', 'Scaving', () => {
                s.scaving = 6;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
                s.music = 5;
                s.break = true;
              });
              text(' ');
            });
          });
          el('div', { class: 'upmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_stokkeup.png', 'Stokke');
          });
          el('div', { class: 'leftmiddle lighthover' }, () => {
            if (t.imogenblock !== true) {
              text(' ');
              imageLink(s.imgpath + 'Maps/waysign_leaveleft.png', 'Barrow', () => {
                s.break = true;
                s.music = 13;
              });
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/waysignleft_blocked.png');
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
            include('Ranamb');
            if (s.faction.ikaanos.control <= 4 && t.ranamb <= 5 && s.ambinc === undefined) {
              text(' ');
              s.combat = 138;
              text(' ');
              s.ambcity = true;
              text(' ');
              goto('CombatRoom');
              text(' ');
            }
            if (
              s.faction.ikaanos.control <= 19 &&
              t.ranamb <= 5 &&
              s.ambinc === undefined &&
              s.diff >= 3 &&
              s.followers <= 0
            ) {
              text(' ');
              s.combat = 138;
              text(' ');
              s.ambcity = true;
              text(' ');
              goto('CombatRoom');
              text(' ');
              delete s.ambinc;
              text(' ');
            }
            if (s.faction.ikaanos.control <= 74 && s.ambinc === 3 && t.ranamb <= 10) {
              text(' ');
              s.combat = 138;
              text(' ');
              s.ambcity = true;
              text(' ');
              goto('CombatRoom');
              text(' ');
              delete s.ambinc;
              text(' ');
            }
            html(
              '<div class="utforskar_rubrik">KASEY\'S PARK <div class="tex5px"><hr color="black"></div></div><br>' +
                '<br>',
            );
            include('WeatherTimeEffect');
            text(' ');
            if (s.interro === 1) {
              s.take = 1;
              html('<div class="blink_me"> <strong>x24 units of Gold added to Inventory!</strong> </div>');
              s.missiontake = true;
              s.gold += 24;
              delete s.interro;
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
