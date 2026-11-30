// Migrated from Twine passage "MSmap" (tags: nobr nebu).
import { el, hovertip, html, image, imageLink, include, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'MSmap', tags: ['nobr', 'nebu'] };

export default function p_MSmap() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          t.atsphere = true;
          t.atms = true;
          s.wopos = 999;
          include('GirlCheck');
          text(' ');
          delete s.mscomp;
          text(' ');
          delete s.mssleep;
          text(' ');
          delete s.skyehere;
          text(' ');
          delete s.comesfromms;
          text(' ');
          if (s.msg === undefined) {
            text(' ');
            s.msg1 = 1;
            text(' ');
            s.msg2 = 1;
            text(' ');
            s.msg3 = 1;
            text(' ');
            s.msg4 = 1;
            text(' ');
            s.msg5 = 1;
            text(' ');
            s.msg6 = 1;
            text(' ');
            s.msg7 = 1;
            text(' ');
            s.msg8 = 1;
            text(' ');
            s.msg9 = 1;
            text(' ');
            s.msg10 = 1;
            text(' ');
            s.msg11 = 1;
            text(' ');
            s.msg12 = 1;
            text(' ');
            s.msg13 = 1;
            text(' ');
            s.msg = true;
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
          if (s.msloc === 6) {
            text(' ');
            image(s.imgpath + 'Maps/ms0.jpg');
            text('  ');
            if (s.ariaass === 3) {
              text(' ');
              if (s.msg1 === undefined && s.msg2 === undefined) {
                el('div', { class: 'downmiddle lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/waysign_deck2.png', 'MSmap', () => {
                    s.msloc = 21;
                    s.metalstair = true;
                    s.noclick = true;
                  });
                });
              } else {
                el('div', { class: 'downmiddle opac' }, () => {
                  image(s.imgpath + 'Maps/waysign_deck2.png');
                });
              }
              text(' ');
            }
            text(' ');
            if (s.ariaass !== 3) {
              el('div', { class: 'downmiddle lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_deck2.png', 'MSmap', () => {
                  s.msloc = 21;
                  s.metalstair = true;
                  s.noclick = true;
                });
              });
              el('div', { class: 'leftmiddle lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_hangar.png', 'MS', () => {
                  s.msloc = 5;
                });
              });
            }
            text(' ');
            if (s.ariaass === 3) {
              text(' ');
              if (s.msg1 >= 1) {
                el('div', { class: 'kaseyband2 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 170;
                    s.msfight = 1;
                  });
                });
              }
              text(' ');
              if (s.msg2 >= 1) {
                el('div', { class: 'kaseyband4 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 170;
                    s.msfight = 2;
                  });
                });
              }
              text(' ');
            } else {
              text(' ');
              if (s.msg1 >= 1) {
                el('div', { class: 'kaseyband2 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemyblue.png', 'CombatRoom', () => {
                    s.combat = 170;
                  });
                });
              }
              text(' ');
              if (s.msg2 >= 1) {
                el('div', { class: 'kaseyband4 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemyblue.png', 'CombatRoom', () => {
                    s.combat = 170;
                  });
                });
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.msloc === 21) {
            text(' ');
            image(s.imgpath + 'Maps/ms1.jpg');
            el('div', { class: 'leftmiddle2 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_elevator.png', 'MSmap', () => {
                s.msloc = 6;
              });
            });
            el('div', { class: 'rightmiddle lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_s2.png', 'MSmap', () => {
                s.msloc = 22;
              });
            });
          }
          text('  ');
          if (s.msloc === 22) {
            text(' ');
            image(s.imgpath + 'Maps/ms2.jpg');
            text(' ');
            if (s.ariaass !== 3) {
              el('div', { class: 'upmiddleleft lighthover' }, () => {
                el('div', { class: 'nudge20right' }, () => {
                  imageLink(s.imgpath + 'Maps/waysign_medbay.png', 'MS', () => {
                    s.msloc = 50;
                  });
                });
              });
              el('div', { class: 'downleft lighthover' }, () => {
                el('div', { class: 'nudge20left' }, () => {
                  imageLink(s.imgpath + 'Maps/waysign_rec.png', 'MS', () => {
                    s.msloc = 51;
                  });
                });
              });
            }
            text(' ');
            if (s.quest_smr >= 8) {
              text(' ');
              if (s.npc.av48.state === 0) {
                el('div', { class: 'enpos8' }, () => {
                  hovertip('Kansas Adler', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                      s.c_npc = 'av48';
                      s.adpos = 0;
                    });
                    text(' ');
                  });
                });
              }
              text(' ');
            }
            text(' ');
            if (s.quest_skye === 2 && s.didskye === undefined) {
              el('div', { class: 'dextercolt lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/skye.png', 'MScaving', () => {
                  s.mscaving = 40;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            text(' ');
            if (s.npc.av40.state === 0) {
              el('div', { class: 'dextercolt lighthover' }, () => {
                hovertip('Lt. Skye', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av40';
                  });
                  text(' ');
                });
              });
            }
            el('div', { class: 'leftmiddle2 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_s1.png', 'MSmap', () => {
                s.msloc = 21;
              });
            });
            if (s.ariaass === 3) {
              text(' ');
              if (s.msg3 >= 1) {
                el('div', { class: 'kaseyband1 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 170;
                    s.msfight = 3;
                  });
                });
                t.block3 = true;
              }
              text(' ');
            } else {
              text(' ');
              if (s.msg3 >= 1) {
                el('div', { class: 'kaseyband1 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemyblue.png', 'CombatRoom', () => {
                    s.combat = 170;
                  });
                });
              }
              text(' ');
            }
            el('div', { class: 'rightmiddle lighthover' }, () => {
              if (t.block3 !== true) {
                text(' ');
                imageLink(s.imgpath + 'Maps/waysign_sec3.png', 'MSmap', () => {
                  s.msloc = 23;
                });
                text(' ');
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Maps/waysign_sec3.png');
                });
              }
            });
          }
          text('  ');
          if (s.msloc === 23) {
            text(' ');
            image(s.imgpath + 'Maps/ms3.jpg');
            text(' ');
            if (s.quest_smr >= 10) {
              el('div', { class: 'downmiddle lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_armory.png', 'MS', () => {
                  s.msloc = 52;
                });
              });
            }
            el('div', { class: 'leftdown lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_sec2left.png', 'MSmap', () => {
                s.msloc = 22;
              });
            });
            if (s.ariaass === 3) {
              text(' ');
              if (s.msg9 === 1) {
                el('div', { class: 'peas lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                    s.combat = 175;
                    s.pallen = 9;
                  });
                });
                el('div', { class: 'uprightmax opac' }, () => {
                  image(s.imgpath + 'Maps/waysign_upperdeck.png');
                });
                s.msg10 = 1;
              } else {
                el('div', { class: 'uprightmax lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/waysign_upperdeck.png', 'MScaving', () => {
                    s.msloc = 30;
                    s.mscaving = 60;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                });
              }
              text(' ');
            }
            text(' ');
            if (s.quest_aria >= 19) {
              el('div', { class: 'uprightmax lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_upperdeck.png', 'MSmap', () => {
                  s.msloc = 30;
                });
              });
            }
            text(' ');
            if (s.state === 0 && s.gagagag === true) {
              el('div', { class: 'uprightmax lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_upperdeck.png', 'MSmap', () => {
                  s.msloc = 30;
                });
              });
              el('div', { class: 'kaseyspec1 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/artmodule.png', 'MScaving', () => {
                  s.mscaving = 999;
                });
              });
            }
            text('  ');
            if (s.quest_aria2 >= 2 && s.quest_aria4 === 0) {
              el('div', { class: 'nudge24right' }, () => {
                el('div', { class: 'losthouse lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/hangarcontrol.png', 'MScaving', () => {
                    s.mscaving = 49;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                });
              });
            }
            text(' ');
          }
          text('  ');
          if (s.msloc === 30) {
            text(' ');
            image(s.imgpath + 'Maps/ms4.jpg');
            el('div', { class: 'downmiddle lighthover' }, () => {
              el('div', { class: 'nudge20left' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_downsec3.png', 'MSmap', () => {
                  s.msloc = 23;
                });
              });
            });
            if (s.quest_smr === 8) {
              el('div', { class: 'enpos12 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/meeting.png', 'M3Scaving', () => {
                  s.m3scaving = 2;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
              });
            }
            text(' ');
            if (s.haremlec >= 4) {
              text(' ');
              if (s.quest_smr === 10) {
                el('div', { class: 'enpos12 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/mord.png', 'M3Scaving', () => {
                    s.m3scaving = 12;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                });
              } else if (s.quest_smr === 11) {
                el('div', { class: 'enpos12 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/mord.png', 'M3Scaving', () => {
                    s.m3scaving = 12;
                    s.adpos = 4;
                  });
                });
              }
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 41) {
              el('div', { class: 'enpos12 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/mord.png', 'M3Scaving', () => {
                  s.m3scaving = 36;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
              });
            }
            text(' ');
            if (s.quest_smr >= 10) {
              el('div', { class: 'upmiddle lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_upharem.png', 'MS', () => {
                  s.msloc = 53;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
              });
            }
            text(' ');
            if (s.owneve >= 0) {
              text(' ');
              include('Eve');
              text(' ');
              if (s.npc.av43.state === 0) {
                el('div', { class: 'enpos14 lighthover' }, () => {
                  hovertip('Eve', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                      s.c_npc = 'av43';
                      s.adpos = 0;
                      s.pic = 0;
                    });
                    text(' ');
                  });
                });
              }
              text(' ');
            }
            text(' ');
            if (s.ionafirst === 25) {
              t.noion = true;
            }
            text(' ');
            if (s.ionafirst >= 4 && s.ionafirst <= 24) {
              t.noion = true;
            }
            text(' ');
            if (s.owniona >= 0 && t.noion !== true) {
              text(' ');
              include('Iona');
              text(' ');
              if (s.npc.av44.state === 0) {
                el('div', { class: 'enpos12 lighthover' }, () => {
                  hovertip('Iona', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                      s.c_npc = 'av44';
                      s.adpos = 0;
                      s.pic = 0;
                    });
                    text(' ');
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
            el('div', { class: 'utforskar_rubrik' }, () => {
              if (s.msloc === 6) {
                text('ELEVATOR CENTRAL');
              }
              text(' ');
              if (s.msloc === 21) {
                text('SECTION 1 (DECK II)');
              }
              text(' ');
              if (s.msloc === 22) {
                text('SECTION 2 (DECK II)');
              }
              text(' ');
              if (s.msloc === 23) {
                text('SECTION 3 (DECK II)');
              }
              text(' ');
              if (s.msloc === 30) {
                text('UPPER DECK (CONTROL ROOM)');
              }
              html('<div class="tex5px"><hr color="black"></div>');
            });
            html('<br><br>');
            if (s.msloc === 6) {
              text(" There's a faint humming sound coming from a distant gravity engine. ");
            } else if (s.msloc === 21) {
              text(
                ' The immense corridors stretch into the distance, deserted and dimly lit. Ancient machinery rumbles behind layers of reinforced DuraSteel somewhere deeper within the ship. ',
              );
              if (s.mscount === undefined) {
                text(' ');
                if (s.mcms === undefined) {
                  s.mcms = 0;
                }
                text(' ');
                s.mcms += 1;
                text(' ');
                s.mscount = true;
                text(' ');
              }
              text(' ');
            } else if (s.msloc === 22) {
              text(
                ' The sound of ventilation drums mix with the atmosphere from nearby domestic and recreational facilities.  ',
              );
            } else if (s.msloc === 23) {
              text(
                " It's eerily quiet here - except for a faint humming sound coming from a nearby computer terminal. ",
              );
            } else if (s.msloc === 30) {
              text(" It's very quiet up here. ");
            } else {
              text(' ');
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
  delete s.loiter;
}
