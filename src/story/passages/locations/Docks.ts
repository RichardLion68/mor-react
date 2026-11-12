// Migrated from Twine passage "Docks" (tags: gray).
import { audio, el, hovertip, html, imageLink, include, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Docks', tags: ['gray'] };

export default function p_Docks() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          s.pic = 0;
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
          s.inside = false;
          text(' ');
          s.intalk = false;
          text(' ');
          s.noshow = false;
          text(' ');
          s.wopos = 50;
          text(' ');
          include('Checker');
          text(' ');
          include('GirlCheck');
          text(' ');
          include('FacEn');
          text(' ');
          s.interacting = false;
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            if (s.state === 0) {
              html('<img src="C:/Telsior/Pics/Maps/docks.jpg">');
            }
            text(' ');
            if (s.state === 1) {
              html('<img src="Pics/Maps/docks.jpg">');
            }
            text(' ');
          } else {
            text(' ');
            if (s.state === 0) {
              html('<img src="C:/Telsior/Pics/Maps/docks_night.jpg">');
            }
            text(' ');
            if (s.state === 1) {
              html('<img src="Pics/Maps/docks_night.jpg">');
            }
            text(' ');
          }
          if (s.weatherroll <= 3 && s.masterfilth <= 20) {
            s.masterfilth += 1;
          }
          el('div', { class: 'upright lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_whitehavenup.png', 'Whitehaven');
          });
          el('div', { class: 'leftup lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_hamiltonleft.png', 'Hamilton');
          });
          el('div', { class: 'upmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_procomsup.png', 'Procoms');
          });
          if (s.oldmonk === 2) {
            el('div', { class: 'kaseyen9 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/poiicon.png', 'Scaving', () => {
                s.scaving = 15;
              });
            });
          }
          text(' ');
          if (s.tuner === 1) {
            el('div', { class: 'enpos4 lighthover' }, () => {
              hovertip('Tuner Jackson', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'Scaving', () => {
                  s.scaving = 82;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.quest_lovi === 1) {
            text(' ');
            s.weatherroll = 2;
            text(' ');
            if (s.sounds === true) {
              text('  ');
              audio(':playing', 'stop');
              text(' ');
              audio('storm', 'loop', 'volume', 1, 'play');
              text(' ');
            }
            text(' ');
            s.quest_lovi = 2;
            text(' ');
          }
          text(' ');
          if (t.lovhere === true && s.quest_lovi <= 14 && t.mrshelmhere === undefined && t.mrhelmhere === undefined) {
            el('div', { class: 'swamptribe lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/erenor.png', 'QuestRoom', () => {
                s.questgo = 21;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          text(' ');
          if (s.daycount >= 170 || s.daycount <= 50) {
            text(' ');
            if (s.disp_nika === 7) {
              el('div', { class: 'nika1' }, () => {
                el('div', { class: 'zoomsmall' }, () => {
                  imageLink(s.imgpath + 'Maps/nika1.png', 'QuestRoom', () => {
                    s.questgo = 11;
                  });
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.disp_nika === 8) {
            el('div', { class: 'nika2' }, () => {
              el('div', { class: 'zoomsmall' }, () => {
                imageLink(s.imgpath + 'Maps/nika2.png', 'QuestRoom', () => {
                  s.questgo = 11;
                  s.action2 = true;
                });
              });
            });
            el('div', { class: 'nika3' }, () => {
              el('div', { class: 'zoomsmall' }, () => {
                imageLink(s.imgpath + 'Maps/nika3.png', 'CombatRoom', () => {
                  s.combat = 62;
                  s.questgo = 11;
                });
              });
            });
          }
          text(' ');
          if (s.quest_nic === 5 || s.quest_nic === 6 || s.quest_nic === 7) {
            el('div', { class: 'creditor' }, () => {
              el('div', { class: 'zoomsmall' }, () => {
                if (s.state === 0) {
                  imageLink('Pics/Maps/creditor.png', 'QuestRoom', () => {
                    s.questgo = 8;
                    s.quest_nic = 7;
                    s.inside = true;
                    s.bell = true;
                  });
                }
                text(' ');
                if (s.state === 1) {
                  imageLink('Pics/Maps/creditor.png', 'QuestRoom', () => {
                    s.questgo = 8;
                    s.quest_nic = 7;
                    s.inside = true;
                    s.bell = true;
                  });
                }
              });
            });
          }
          text(' ');
          if (s.quest_nic === 8) {
            el('div', { class: 'creditor lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/creditor.png', 'CombatRoom', () => {
                s.combat = 59;
              });
            });
          }
          text(' ');
          if (s.mcrel.faith >= 2 && s.mcrel.faith <= 8 && s.mcrel.faith !== 6 && t.okpreach === true) {
            el('div', { class: 'abandswamp lighthover' }, () => {
              hovertip('preach!', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/preach.png', 'M3Scaving', () => {
                  s.m3scaving = 58;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.disp_kym === 14) {
            el('div', { class: 'cykerhold' }, () => {
              el('div', { class: 'zoomsmall' }, () => {
                if (s.state === 0) {
                  imageLink('Pics/Maps/cykerhold.png', 'CombatRoom', () => {
                    s.combat = 61;
                  });
                }
                text(' ');
                if (s.state === 1) {
                  imageLink('Pics/Maps/cykerhold.png', 'CombatRoom', () => {
                    s.combat = 61;
                  });
                }
              });
            });
          }
          text(' ');
          if (s.docksen1 === 1) {
            el('div', { class: 'enpos20 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 90;
              });
            });
          }
          text(' ');
          if (s.quest_catho4 === 2 || s.quest_catho4 === 3) {
            el('div', { class: 'enpos20 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/ken.png', 'M3Scaving', () => {
                s.m3scaving = 59;
                s.adpos = 0;
                s.inside = true;
              });
            });
          }
          text(' ');
          if (s.docksen2 <= 1 && s.dockpunks >= 1) {
            el('div', { class: 'enpos21 lighthover' }, () => {
              hovertip('Dockyard punks (gang)', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 91;
                });
                text(' ');
              });
            });
          }
          el('div', { class: 'dockgrave lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_dockgrave.png', 'Dockgrave', () => {
              s.music = 12;
              s.noclick = true;
              s.break = true;
            });
          });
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
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
          });
          el('div', { class: 'altexplore' }, () => {
            html(
              '<div class="utforskar_rubrik">SOUTHERN DOCKS <div class="tex5px"><hr color="black"></div></div><br>' +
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
