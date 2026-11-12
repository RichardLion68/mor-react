// Migrated from Twine passage "Marston" (tags: gray).
import { el, goto, hovertip, html, image, imageLink, include, random, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Marston', tags: ['gray'] };

export default function p_Marston() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          include('SmallReset');
          text(' ');
          if (s.marschar === undefined) {
            s.marschar = 1;
          }
          text(' ');
          if (s.faction.ikaanos.control <= 4 && s.nomarsexplo === undefined) {
            t.ranexplo1 = random(1, 4);
          }
          text(' ');
          delete s.nomarsexplo;
          text(' ');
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
          if (s.comesfromhouse === true) {
            text(' ');
            include('CAuto');
            text(' ');
            delete s.comesfromhouse;
            text(' ');
          }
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
          s.wopos = 65;
          text(' ');
          include('FacEn');
          text(' ');
          if (s.fasttravel === 1) {
            text(' ');
            s.daycount += 3;
            text(' ');
            addmins(18);
            text(' ');
            delete s.fasttravel;
            text(' ');
          }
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
            if (s.mctraitlimp >= 75) {
              s.daycount += 2;
              addmins(12);
            }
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
            image(s.imgpath + 'Maps/marston.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/marston_night.jpg');
            text(' ');
          }
          el('div', { class: 'upleft lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_westup.png', 'West');
          });
          el('div', { class: 'downright lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_waterydown.png', 'Watery', () => {
              s.break = true;
              s.music = 2;
            });
          });
          el('div', { class: 'downmiddleleft lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_stokkedown.png', 'Stokke');
          });
          if (s.ver >= 10830 && s.ownpiper >= 1) {
            text(' ');
            if (s.npc.av5.state === 0 && s.npc.av5.age <= 65) {
              el('div', { class: 'barrowvillage lighthover' }, () => {
                hovertip('Piper', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av5';
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.marsband1 >= 1) {
            el('div', { class: 'enpos1 lighthover' }, () => {
              if (s.marsband4 >= 1) {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Maps/enemy.png');
                });
              } else {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 65;
                });
                text(' ');
              }
            });
          }
          text(' ');
          if (s.marsband2 >= 1) {
            el('div', { class: 'enpos2 lighthover' }, () => {
              if (s.marsband4 >= 1) {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Maps/enemy.png');
                });
              } else {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 66;
                });
                text(' ');
              }
            });
          }
          text(' ');
          if (s.marsband3 >= 1) {
            el('div', { class: 'enpos3new lighthover' }, () => {
              if (s.marsband4 >= 1) {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Maps/enemyboss.png');
                });
              } else {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 67;
                });
                text(' ');
              }
            });
          }
          text('  ');
          if (s.marsband4 >= 1) {
            el('div', { class: 'marwall lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemywall.png', 'CombatRoom', () => {
                s.combat = 199;
                s.neen = 51;
              });
            });
          }
          text('   ');
          if (s.quest_aes3 === 2) {
            el('div', { class: 'abandswamp lighthover' }, () => {
              html('<br>');
              imageLink(s.imgpath + 'Maps/wright.png', 'M4Scaving', () => {
                s.m4scaving = 5;
                s.adpos = 0;
              });
            });
          }
          text(' ');
          if (s.marsen1 >= 1) {
            el('div', { class: 'enpos4 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 68;
              });
            });
          }
          text(' ');
          if (s.marsen2 >= 1) {
            el('div', { class: 'enpos5 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 69;
              });
            });
          }
          el('div', { class: 'rightmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_coleright.png', 'Swamps', () => {
              s.wopos = 59;
            });
          });
          if (s.blackg1 >= 1) {
            el('div', { class: 'blackg1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 14;
              });
            });
          }
          text(' ');
          if (s.quest_rosita === 1) {
            el('div', { class: 'brian lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/rositadad.png', 'MScaving', () => {
                s.mscaving = 26;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          text(' ');
          if (s.ver >= 10830) {
            text(' ');
            include('Rifle');
            text(' ');
            if (s.npc.av31.state === 0 && s.npc.av31.age <= 65) {
              el('div', { class: 'savantpos lighthover' }, () => {
                hovertip('Rifle Savant', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av31';
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          } else {
            text(' ');
          }
          text(' ');
          if (s.karate >= 1) {
            el('div', { class: 'karate lighthover' }, () => {
              hovertip('Almer karate school', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 16;
                });
                text(' ');
              });
            });
          }
          el('div', { class: 'martavern lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_moes.png', 'Moes', () => {
              s.break = true;
              s.music = 3;
            });
          });
          if (s.booster >= 1) {
            el('div', { class: 'booster lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/poiicon.png', 'Scaving', () => {
                s.scaving = 8;
                s.bell = true;
              });
            });
          }
          text(' ');
          if (s.ver >= 10830) {
            text(' ');
            include('Dexter');
            text(' ');
            if (s.npc.av33.state === 0 && s.npc.av33.age <= 65) {
              el('div', { class: 'dextercolt lighthover' }, () => {
                hovertip('Dexter Colt', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av33';
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          } else {
            text(' ');
          }
          text(' ');
          if (s.quest_tut === 5 && t.anselhere === true) {
            el('div', { class: 'reddevil lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/reddevil.png', 'Scaving', () => {
                s.scaving = 39;
                s.adpos = 0;
                s.adpos2 = 0;
                s.pic = 11;
              });
            });
          }
          text(' ');
          if (s.state === 0) {
            el('div', { class: 'reddevil lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/reddevil.png', 'Scaving', () => {
                s.scaving = 39;
                s.adpos = 0;
                s.adpos2 = 0;
                s.pic = 11;
              });
            });
          }
          text(' ');
          if (s.raidmar >= 1) {
            el('div', { class: 'reden1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 1;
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
            include('Ranamb');
            text(' ');
            if (s.faction.ikaanos.control <= 4 && t.ranamb <= 5) {
              text(' ');
              s.combat = 138;
              text(' ');
              s.ambcity = true;
              text(' ');
              goto('CombatRoom');
              text(' ');
            }
            text(' ');
            if (s.faction.ikaanos.control <= 74 && s.ambinc === 2 && t.ranamb <= 10) {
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
            text(' ');
            if (t.fire === true) {
              el('div', { class: 'firemap' }, () => {
                image(s.imgpath + 'Maps/fire.png');
              });
            }
            html(
              '<div class="utforskar_rubrik">MARSTON AVENUE <div class="tex5px"><hr color="black"></div></div><br>' +
                '<br>',
            );
            include('WeatherTimeEffect');
            text(' ');
            if (s.nomars === 1) {
              html(
                '<center> <div class="blink_me"><strong>New fast travel location added!</strong><br> <strong>' +
                  'MARSTON AVENUE</strong> </div> </center>',
              );
              delete s.nomars;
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
        delete s.justgotamb;
      });
    });
  });
}
