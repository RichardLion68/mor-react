// Migrated from Twine passage "Watery" (tags: gray).
import { el, goto, hovertip, html, image, imageLink, include, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Watery', tags: ['gray'] };

export default function p_Watery() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          s.pic = 0;
          include('GirlCheck');
          text(' ');
          include('UnsetRan');
          text(' ');
          include('TellCrew');
          text(' ');
          delete s.talkingquest;
          text(' ');
          s.interacting = false;
          text(' ');
          s.inside = false;
          text(' ');
          s.intalk = false;
          text(' ');
          s.noshow = false;
          text(' ');
          s.wopos = 60;
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/watery.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/watery_night.jpg');
            text(' ');
          }
          el('div', { class: 'upleft lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_marstonup.png', 'Marston');
          });
          el('div', { class: 'upright lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_myrdalenup.png', 'Myr');
          });
          include('FacEn');
          el('div', { class: 'juices lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_juices.png', 'Juices', () => {
              s.break = true;
              s.music = 12;
            });
          });
          if (s.faction.viking.state >= 1) {
            el('div', { class: 'waterywarrior lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/butt_warrior.png', 'WarHall');
            });
          }
          text(' ');
          if (s.faction.ikaanos.lib <= 89) {
            el('div', { class: 'waterymarket lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/butt_slavemarket2.png', 'SlaveMarket', () => {
                s.wopos = 63;
              });
            });
          }
          text(' ');
          if (s.disp_kym === 11) {
            el('div', { class: 'wateryware lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/cyker_ware.png', 'QuestRoom', () => {
                s.questgo = 9;
              });
            });
          }
          text(' ');
          if (s.wateryen1 >= 1) {
            el('div', { class: 'enpos16 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 80;
              });
            });
          }
          text(' ');
          if (s.wateryen2 >= 1) {
            el('div', { class: 'enpos17 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 81;
              });
            });
          }
          text(' ');
          if (s.wateryen3 >= 1) {
            el('div', { class: 'enpos18 lighthover' }, () => {
              if (s.wateryen3 === 2) {
                text(' ');
                hovertip('Invested (Fälth brothers)', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/investicon.png', 'CombatRoom', () => {
                    s.combat = 82;
                  });
                  text(' ');
                });
                text(' ');
              } else {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 82;
                });
                text(' ');
              }
            });
          }
          text(' ');
          if (s.wateryen4 <= 1) {
            el('div', { class: 'enpos19 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 83;
              });
            });
          }
          text(' ');
          if (s.wateryspec3 === 1) {
            el('div', { class: 'wateryspec3 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/oldgate.png', 'Scaving', () => {
                s.scaving = 3;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          text(' ');
          if (s.quest_ring === 3) {
            el('div', { class: 'reden1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/baltor.png', 'MScaving', () => {
                s.mscaving = 6;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          text(' ');
          if (s.quest_smr === 52) {
            el('div', { class: 'brian lighthover' }, () => {
              html('<br><br><br>');
              imageLink(s.imgpath + 'Maps/convay.png', 'M3Scaving', () => {
                s.m3scaving = 40;
                s.adpos = 0;
              });
            });
          }
          text(' ');
          if (s.luckwait === true) {
            el('div', { class: 'reden1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/baltor.png', 'MScaving', () => {
                s.mscaving = 8;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          text(' ');
          if (s.quest_interro2 === 3) {
            el('div', { class: 'blackg1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/interro.png', 'CombatRoom', () => {
                s.combat = 185;
                s.quest_interro2 = 0;
              });
            });
          }
          text(' ');
          if (s.truls === undefined) {
            el('div', { class: 'enpos4 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 167;
              });
            });
          }
          text(' ');
          if (s.wateryspec4 === 1) {
            el('div', { class: 'wateryspec4 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/cyberpunks.png', 'CombatRoom', () => {
                s.combat = 84;
              });
            });
          }
          el('div', { class: 'rightmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_raikanright.png', 'Raikan');
          });
          if (s.quest_smr === 35 && t.kansashere === true && s.followers <= 2) {
            el('div', { class: 'karate lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/terestolab.png', 'M3Scaving', () => {
                s.m3scaving = 32;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
              });
            });
          }
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          if (s.fasttravel === 7) {
            text(' ');
            if (t.travel === true) {
              text(' ');
              s.daycount += 3;
              text(' ');
              addmins(18);
              text(' ');
            } else {
              text(' ');
              s.daycount += 5;
              text(' ');
              addmins(30);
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
              s.daycount += 1;
              addmins(6);
            }
            text(' ');
          }
          delete s.wasino;
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
          });
          el('div', { class: 'altexplore' }, () => {
            include('Ranamb');
            if (s.faction.ikaanos.control <= 74 && s.ambinc === 4 && t.ranamb <= 10) {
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
              '<div class="utforskar_rubrik">WATERY EYES <div class="tex5px"><hr color="black"></div></div><br><br>',
            );
            include('WeatherTimeEffect');
            text(' ');
            if (s.watertravel === true) {
              html(
                '<center> <div class="blink_me"><strong>New fast travel location added!</strong><br> <strong>' +
                  'WATERY EYES</strong> </div> </center>',
              );
              delete s.watertravel;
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
