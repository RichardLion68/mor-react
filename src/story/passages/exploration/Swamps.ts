// Migrated from Twine passage "Swamps" (tags: out).
import { el, hovertip, html, image, imageLink, include, link, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Swamps', tags: ['out'] };

export default function p_Swamps() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          if (s.hunt_wet === undefined) {
            s.hunt_wet = 5;
          }
          include('SmallReset');
          text(' ');
          if (s.swampen === undefined) {
            text(' ');
            s.swampen1 = 1;
            text(' ');
            s.swampen2 = 1;
            text(' ');
            s.swampen3 = 1;
            text(' ');
            s.swampen4 = 1;
            text(' ');
            s.swampen5 = 1;
            text(' ');
            s.swampen6 = 1;
            text(' ');
            s.swampen7 = 1;
            text(' ');
            s.swampen8 = 1;
            text(' ');
            s.swampsay1 = 1;
            text(' ');
            s.swampsay2 = 1;
            text(' ');
            s.swampsay3 = 1;
            text(' ');
            s.swampsay4 = 1;
            text(' ');
            s.swamploot1 = 1;
            text(' ');
            s.swamploot2 = 1;
            text(' ');
            s.swamploot3 = 1;
            text(' ');
            s.swamploot4 = 1;
            text(' ');
            s.swampen = true;
            text(' ');
          }
          text(' ');
          s.pic = 0;
          text(' ');
          if (s.mcrel.faith === 6 && s.wopos !== 105) {
            s.stampoints += 1;
          }
          text(' ');
          delete s.watchdooro;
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
          if (s.weatherroll <= 3 && s.masterfilth <= 20) {
            s.masterfilth += 1;
          }
          text(' ');
          include('Checker');
          text(' ');
          if (s.wasino !== true && t.travel !== true) {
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
            if (s.wopos === 55) {
              text(' ');
              image(s.imgpath + 'Maps/swamps.jpg');
              text(' ');
            }
            text(' ');
            if (s.wopos === 58) {
              text(' ');
              image(s.imgpath + 'Maps/swamps2.jpg');
              text(' ');
            }
            text(' ');
            if (s.wopos === 59) {
              text(' ');
              image(s.imgpath + 'Maps/swamps3.jpg');
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.wopos === 55) {
              text(' ');
              image(s.imgpath + 'Maps/swamps_night.jpg');
              text(' ');
            }
            text(' ');
            if (s.wopos === 58) {
              text(' ');
              image(s.imgpath + 'Maps/swamps2_night.jpg');
              text(' ');
            }
            text(' ');
            if (s.wopos === 59) {
              text(' ');
              image(s.imgpath + 'Maps/swamps3_night.jpg');
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.wopos === 55) {
            el('div', { class: 'imperialarms lighthover' }, () => {
              if (s.inve.orph.main >= 2 && s.inve.orph.three >= 2) {
                el('div', { class: 'fachead' }, () => {
                  image(s.imgpath + 'Maps/iown.png');
                });
              }
              text(' ');
              if (s.daycount >= 200 || s.daycount <= 60) {
                text(' ');
                image(s.imgpath + 'Maps/closed.png');
                text(' ');
              } else {
                text(' ');
                imageLink(s.imgpath + 'Maps/butt_orphan.png', 'Orphan');
                text(' ');
              }
            });
            if (s.ownreb >= 1 && s.ver >= 10830) {
              text(' ');
              if (s.npc.av2.masterlove >= 50 && s.npc.av2.state === 0 && s.npc.av2.age <= 59) {
                el('div', { class: 'karate lighthover' }, () => {
                  hovertip('Rebecca', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                      s.c_npc = 'av2';
                      s.pic = 1;
                    });
                    text(' ');
                  });
                });
              }
              text(' ');
            }
            el('div', { class: 'isleplace' }, () => {
              if (s.swampen1 >= 1 || s.swampen2 >= 1 || s.swampen3 >= 1) {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Maps/poiicon.png');
                });
              } else {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/poiicon.png', 'Scaving', () => {
                    s.scaving = 60;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.music = 5;
                    s.break = true;
                  });
                });
              }
            });
            el('div', { class: 'abandswamp lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/poiicon.png', 'Scaving', () => {
                s.scaving = 61;
                s.adpos = 0;
                s.adpos2 = 0;
                s.music = 5;
                s.break = true;
              });
            });
            if (s.swampen1 >= 1 || s.swampen2 >= 1) {
              el('div', { class: 'opac' }, () => {
                el('div', { class: 'kaseyband1' }, () => {
                  image(s.imgpath + 'Maps/enemyboss.png');
                });
              });
            } else {
              text(' ');
              if (s.swampen3 >= 1) {
                el('div', { class: 'kaseyband1 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                    s.combat = 141;
                  });
                });
              }
              text(' ');
            }
            text(' ');
            if (s.swampen1 >= 1) {
              el('div', { class: 'kaseyband2 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 139;
                });
              });
            }
            text(' ');
            if (s.swampen2 >= 1) {
              el('div', { class: 'kaseyband4 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 140;
                });
              });
            }
            text(' ');
            if (s.ownem >= 1 && s.ver >= 10830) {
              text(' ');
              if (s.npc.av14.masterlove >= 50 && s.npc.av14.state === 0 && s.npc.av14.age <= 59) {
                el('div', { class: 'stokkespec1 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.npc.av14.girlname, '$npc.av14.girlname');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                        s.c_npc = 'av14';
                        s.pic = 1;
                      });
                      text(' ');
                    },
                  );
                });
              }
              text(' ');
            }
            text(' ');
            if (s.swampen4 >= 1) {
              el('div', { class: 'swamptribe lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 143;
                });
              });
            }
            text(' ');
            if (s.quest_sera === 1) {
              el('div', { class: 'enpos16 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/fortsera.png', 'QuestRoom', () => {
                  s.questgo = 24;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            text(' ');
            if (
              s.quest_sera >= 2 &&
              s.serafight1 === undefined &&
              s.serafight2 === undefined &&
              s.serafight3 === undefined
            ) {
              el('div', { class: 'sera lighthover' }, () => {
                if (s.quest_sera >= 6) {
                  el('div', { class: 'fachead' }, () => {
                    image(s.imgpath + 'Maps/iown.png');
                  });
                }
                text(' ');
                imageLink(s.imgpath + 'Maps/empty.png', 'Sera', () => {
                  s.adpos = 0;
                });
                el('div', { class: 'mchname' }, () => {
                  el('div', { class: 'white2' }, () => {
                    link(
                      () => show('' + s.serafort, '""+$serafort'),
                      'Sera',
                      () => {
                        s.adpos = 0;
                      },
                    );
                  });
                });
              });
            }
            text(' ');
            if (s.serafight1 === 1 || s.serafight2 === 1 || s.serafight3 === 1) {
              el('div', { class: 'sera' }, () => {
                image(s.imgpath + 'Maps/blocked.png');
              });
            }
            text(' ');
            if (s.serafight1 === 1) {
              el('div', { class: 'kaseyen6 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 144;
                  s.seraf = 1;
                });
              });
            }
            text(' ');
            if (s.serafight2 === 1) {
              el('div', { class: 'enpos4 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 144;
                  s.seraf = 2;
                });
              });
            }
            text(' ');
            if (s.serafight3 === 1) {
              el('div', { class: 'enpos15 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 144;
                  s.seraf = 3;
                });
              });
            }
            el('div', { class: 'upleft lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_wetlandsup.png', 'Swamps', () => {
                s.wopos = 58;
              });
            });
            el('div', { class: 'rightmiddle lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_redhavenright.png', 'Red');
            });
          }
          text('  ');
          if (s.wopos === 58) {
            el('div', { class: 'downmiddle lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_downswamps.png', 'Swamps', () => {
                s.wopos = 55;
              });
            });
            el('div', { class: 'upmiddle lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_coleup.png', 'Swamps', () => {
                s.wopos = 59;
              });
            });
            if (s.quest_valerie === 6 && t.borsowhere === true) {
              t.okborsow = true;
            }
            if (s.quest_valerie >= 7) {
              t.okborsow = true;
            }
            if (t.okborsow === true) {
              el('div', { class: 'borsow' }, () => {
                hovertip('The Grave of The Cursed One', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/opacimg.png', 'MScaving', () => {
                    s.mscaving = 53;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.quest_guard >= 5) {
              el('div', { class: 'watchtower2 lighthover highest' }, () => {
                if (s.quest_guard >= 5) {
                  el('div', { class: 'fachead' }, () => {
                    image(s.imgpath + 'Maps/iown.png');
                  });
                }
                text(' ');
                imageLink(s.imgpath + 'Maps/guardsera.png', 'M2Scaving', () => {
                  s.m2scaving = 16;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            } else {
              el('div', { class: 'watchtower lighthover highest' }, () => {
                hovertip('Marston Watch Tower', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/poiicon.png', 'M2Scaving', () => {
                    s.m2scaving = 16;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                  text(' ');
                });
              });
            }
            el('div', { class: 'hunting5_number' }, () => {
              show(s.hunt_wet, '$hunt_wet');
            });
            el('div', { class: 'blackg1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/hunting.png', 'HuntingEngine', () => {
                s.hunting = 5;
              });
            });
            if (s.swampen5 >= 1) {
              el('div', { class: 'karate lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 142;
                });
              });
            }
            text(' ');
            include('Ranamb');
            text(' ');
            if (s.wroolpack1 === 1) {
              el('div', { class: 'merce4pos lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/monster.png', 'CombatRoom', () => {
                  s.combat = 152;
                  s.peltgive = 40;
                });
              });
            }
            text(' ');
            if (s.wroolpack2 === 1) {
              el('div', { class: 'enpos4 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/monster.png', 'CombatRoom', () => {
                  s.combat = 153;
                  s.peltgive = 10;
                });
              });
            }
            text(' ');
            if (s.quest_ai === 3) {
              el('div', { class: 'amir2 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/amir2.png', 'MScaving', () => {
                  s.mscaving = 16;
                  s.adpos = 0;
                });
              });
            }
            text('  ');
          }
          text('  ');
          if (s.wopos === 59) {
            text(' ');
            include('FacEn');
            el('div', { class: 'downmiddle lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_wetdown.png', 'Swamps', () => {
                s.wopos = 58;
              });
            });
            if (s.quest_adora === 1) {
              el('div', { class: 'enpos14 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/poiicon.png', 'MScaving', () => {
                  s.mscaving = 38;
                  s.adpos = 0;
                });
              });
            }
            el('div', { class: 'leftdown lighthover' }, () => {
              if (t.swampclosed !== true) {
                text(' ');
                imageLink(s.imgpath + 'Maps/waysign_marstonleft.png', 'Marston');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Maps/waysignleft_blocked.png');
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
            el('div', { class: 'utforskar_rubrik' }, () => {
              if (s.wopos === 55) {
                text('OUTER MARSTON SWAMPS');
              }
              if (s.wopos === 58) {
                text('THE WETLANDS');
              }
              if (s.wopos === 59) {
                text("COLE'S CANYON");
              }
              html('<div class="tex5px"><hr color="black"></div>');
            });
            html('<br><br>');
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
        delete s.justgotamb;
      });
    });
  });
}
