// Migrated from Twine passage "Crows" (tags: gray).
import { el, hovertip, html, image, imageLink, include, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Crows', tags: ['gray'] };

export default function p_Crows() {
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
          s.testar = 0;
          text(' ');
          include('GirlCheck');
          text(' ');
          if (s.wateryspec4 === 99) {
            delete s.wateryspec4;
            delete s.knowmurder;
            delete s.nogeller;
          }
          text(' ');
          include('TellCrew');
          text(' ');
          delete s.badslave;
          text(' ');
          s.inside = false;
          text(' ');
          s.noshow = false;
          text(' ');
          s.intalk = false;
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
          s.pic = 0;
          text(' ');
          s.wopos = 40;
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            if (s.state === 0) {
              html(' <img src="C:/Telsior/Pics/Maps/crowsend.jpg"> ');
            } else {
              html(' <img src="Pics/Maps/crowsend.jpg"> ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.state === 0) {
              html(' <img src="C:/Telsior/Pics/Maps/crowsend_night.jpg"> ');
            } else {
              html(' <img src="Pics/Maps/crowsend_night.jpg"> ');
            }
            text(' ');
          }
          text(' ');
          include('FacEn');
          el('div', { class: 'downright lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_hamiltondown.png', 'Hamilton');
          });
          el('div', { class: 'rightup lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_whitehavenright.png', 'Whitehaven');
          });
          if (s.wateryspec4 >= 3) {
            el('div', { class: 'wateryspec4b lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/janus.png', 'QuestRoom', () => {
                s.questgo = 12;
                s.inside = true;
              });
            });
          }
          el('div', { class: 'rightdown lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_ravenright.png', 'Raven');
          });
          el('div', { class: 'cyker lighthover' }, () => {
            el('div', { class: 'fachead' }, () => {
              image(s.imgpath + 'Maps/fachead.png');
            });
            imageLink(s.imgpath + 'Maps/butt_cyker.png', 'Scaving', () => {
              s.scaving = 58;
              s.adpos = 0;
              s.adpos2 = 0;
              s.inside = true;
              s.wopos = 41;
            });
          });
          el('div', { class: 'gym lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_gym.png', 'Gym');
          });
          if (s.invhold >= 25 && s.enstart >= 4 && s.enstart <= 5) {
            el('div', { class: 'hamhar lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/tier4.png', 'QuestRoom', () => {
                s.questgo = 22;
                s.adpos = 0;
                s.adpos2 = 0;
                s.pic = 1;
              });
            });
          }
          text(' ');
          if (s.quest_oldone === 5) {
            el('div', { class: 'oldone1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/oldone1.png', 'QuestRoom', () => {
                s.questgo = 7;
                s.action = 1;
              });
            });
          }
          text(' ');
          if (s.quest_oldone === 90) {
            el('div', { class: 'oldone1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/oldone1.png', 'QuestRoom', () => {
                s.questgo = 7;
                s.action = 6;
                s.break = true;
                s.music = 5;
              });
            });
          }
          text(' ');
          if (s.aca_hem >= 6 && s.ownnicole !== 1 && s.quest_nic <= 4) {
            el('div', { class: 'nicole lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/nicole.png', 'QuestRoom', () => {
                s.questgo = 8;
                s.quest_nic = 1;
                s.inside = true;
              });
            });
          }
          text(' ');
          if (s.quest_nic === 9) {
            el('div', { class: 'nicole lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/nicole.png', 'QuestRoom', () => {
                s.questgo = 8;
                s.action = 1;
                s.inside = true;
              });
            });
          }
          text(' ');
          if (s.quest_nic === undefined && s.ownnicole >= 0 && s.ver >= 10830) {
            text(' ');
            if (s.npc.av7.state === 0 && s.npc.av7.age <= 70) {
              el('div', { class: 'nicole lighthover' }, () => {
                hovertip('Nicole', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av7';
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.oldone2 >= 2 && s.quest_winton !== 1 && s.quest_winton !== 99 && s.quest_winton !== 5) {
            el('div', { class: 'urchinkill lighthover' }, () => {
              if (s.wintonsex >= 7) {
                text(' ');
                if (s.quest_winton >= 3) {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/oldone2_1.png', 'MScaving', () => {
                    s.mscaving = 13;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.knock = true;
                  });
                  text(' ');
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/oldone2_1.png', 'MScaving', () => {
                    s.mscaving = 12;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.knock = true;
                  });
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                imageLink(s.imgpath + 'Maps/oldone2_1.png', 'QuestRoom', () => {
                  s.questgo = 15;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.knock = true;
                });
                text(' ');
              }
            });
          }
          text(' ');
          include('Doyle');
          text(' ');
          if (s.npc.av29.state === 0 && s.npc.av29.age <= 69) {
            el('div', { class: 'dextercolt lighthover' }, () => {
              hovertip('Mr. Doyle', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                  s.c_npc = 'av29';
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.ver >= 10830 && s.owneli >= 1) {
            text(' ');
            if (s.npc.av15.masterlove >= 40 && s.npc.av15.state === 0 && s.npc.av15.age <= 50) {
              el('div', { class: 'abandswamp lighthover' }, () => {
                hovertip('Eliana', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av15';
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.quest_thedig === 1 && t.michhere === true) {
            el('div', { class: 'kaseyspec3 lighthover' }, () => {
              hovertip("Michelle's little secret", () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/poiicon.png', 'Scaving', () => {
                  s.scaving = 18;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.quest_bro <= 19) {
            text(' ');
            if (s.quest_bro === 11 || s.staart >= 1) {
              el('div', { class: 'home lighthover' }, () => {
                el('div', { class: 'padd50left' }, () => {
                  if (s.staart >= 1) {
                    text(' ');
                    imageLink(s.imgpath + 'Maps/stacey.png', 'Scaving', () => {
                      s.scaving = 69;
                      s.adpos = 0;
                      s.adpos2 = 0;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    imageLink(s.imgpath + 'Maps/stacey.png', 'Scaving', () => {
                      s.scaving = 65;
                      s.adpos = 0;
                      s.adpos2 = 0;
                    });
                    text(' ');
                  }
                });
              });
            }
            text(' ');
          }
          text('  ');
          if (s.quest_bro === 20) {
            el('div', { class: 'home lighthover' }, () => {
              el('div', { class: 'padd50left' }, () => {
                imageLink(s.imgpath + 'Maps/stacey.png', 'M2Scaving', () => {
                  s.m2scaving = 30;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            });
          }
          text(' ');
          if (s.amirloot3 >= 0 || s.amirloot4 >= 0 || s.amirloot5 >= 0) {
            text(' ');
            if (s.quest_ai === 14 || s.quest_ai === 15) {
              text(' ');
              if (s.quest_ai === 14) {
                el('div', { class: 'amir6 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/esterhazy.png', 'Scaving', () => {
                    s.scaving = 80;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                });
              }
              text(' ');
              if (s.quest_ai === 15) {
                el('div', { class: 'amir6 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/esterhazy.png', 'Scaving', () => {
                    s.scaving = 80;
                    s.adpos = 77;
                    s.adpos2 = 0;
                  });
                });
              }
              text(' ');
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
            html(
              '<div class="utforskar_rubrik">SOUTH CROW\'S END <div class="tex5px"><hr color="black"></div></div>' +
                '<br><br>',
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
