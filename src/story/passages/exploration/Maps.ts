// Migrated from Twine passage "Maps" (tags: out).
import {
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  include,
  link,
  passage,
  random,
  s,
  setup,
  show,
  t,
  text,
} from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'Maps', tags: ['out'] };

export default function p_Maps() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          include('GirlCheck');
          text(' ');
          include('SmallReset');
          text(' ');
          if (s.hunt_black === undefined) {
            s.hunt_black = 9;
          }
          text(' ');
          if (s.ownbanedung >= 4 && s.quest_mai === 8) {
            s.quest_mai = 9;
          }
          text(' ');
          delete s.sultanroom;
          text(' ');
          s.pic = 0;
          text(' ');
          t.name = 'SOMEWHERE ON RAANA';
          text(' ');
          t.nomap = true;
          text(' ');
          if (t.cathere === true) {
            t.cat = true;
          }
          text(' ');
          delete s.mercsay;
          text(' ');
          delete s.silfgo;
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
          text(' ');
          include('FacEn');
          text(' ');
          if (s.ownspartanhelmet === 1 && s.quest_space === 1) {
            text(' ');
            s.m2scaving = 37;
            text(' ');
            s.adpos = 0;
            text(' ');
            goto('M2Scaving');
            text(' ');
          }
          text(' ');
          if (s.wopos === 201) {
            text(' ');
            t.name = 'AVONMORE ISLAND';
            text('  ');
            if (s.daycount >= 50 && s.daycount <= 200) {
              text(' ');
              image(s.imgpath + 'Maps/island.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/island_night.jpg');
              text(' ');
            }
            el('div', { class: 'hunting2_number' }, () => {
              show(s.hunt_avon, '$hunt_avon');
            });
            el('div', { class: 'barrowvillage lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/huntpelt.png', 'HuntingEngine', () => {
                s.hunting = 2;
              });
            });
            el('div', { class: 'old2house lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/poiicon.png', 'QuestRoom', () => {
                s.questgo = 16;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
              });
            });
            el('div', { class: 'oldshrine lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/poiicon.png', 'QuestRoom', () => {
                s.questgo = 17;
                s.adpos = 0;
              });
            });
            el('div', { class: 'enpos6 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/travel.png', 'Travel', () => {
                s.travel = 99;
              });
            });
          }
          text(' ');
          if (s.wopos === 112) {
            text(' ');
            t.name = 'HAMAH BAY';
            text(' ');
            if (s.daycount >= 50 && s.daycount <= 200) {
              text(' ');
              image(s.imgpath + 'Maps/hamah.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/hamah_night.jpg');
              text(' ');
            }
            text(' ');
            include('Space');
            text(' ');
            if (
              s.npc.av25.state === 0 &&
              s.npc.av25.age <= 65 &&
              s.daycount >= 60 &&
              s.daycount <= 220 &&
              s.quest_dengi !== 4 &&
              (s.quest_space === undefined || s.quest_space <= 4)
            ) {
              el('div', { class: 'enpos12 lighthover' }, () => {
                hovertip('Space marine', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av25';
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.quest_dengi !== 4) {
              el('div', { class: 'enpos6 lighthover' }, () => {
                el('div', { class: 'nudge40left' }, () => {
                  el('div', { class: 'nudge40left' }, () => {
                    hovertip('Hamah Market', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
                        s.scaving = 27;
                        s.adpos = 0;
                      });
                      text(' ');
                    });
                  });
                });
              });
            }
            el('div', { class: 'ham2 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
                s.scaving = 29;
                s.adpos = 0;
              });
            });
            el('div', { class: 'upmiddle lighthover' }, () => {
              if (t.hamahblock !== true) {
                text(' ');
                imageLink(s.imgpath + 'Maps/waysign_blackfangup.png', 'Maps', () => {
                  s.wopos = 115;
                });
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Maps/waysignup_blocked.png');
                text(' ');
              }
            });
            el('div', { class: 'hamhar lighthover' }, () => {
              hovertip('Hamah Port', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/travel.png', 'Travel', () => {
                  s.travel = 99;
                });
                text(' ');
              });
            });
            el('div', { class: 'oasis lighthover' }, () => {
              hovertip("Hunter's Oasis", () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/poiicon.png', 'Oasis', () => {
                  s.music = 12;
                  s.break = true;
                });
                text(' ');
              });
            });
            if (t.cat === true && s.quest_cat === 2) {
              el('div', { class: 'barrowvillage lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/sample.png', 'ScavOut', () => {
                  s.scaving = 28;
                });
              });
            }
            text(' ');
            if (t.cat === true && s.quest_cat === 20) {
              el('div', { class: 'ftest lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/ftesting.png', 'ScavOut', () => {
                  s.scaving = 33;
                  s.adpos = 0;
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.wopos === 115) {
            text(' ');
            delete s.lootingmonster;
            text(' ');
            t.name = 'BLACKFANG VALLEY';
            text(' ');
            if (s.daycount >= 50 && s.daycount <= 200) {
              text(' ');
              image(s.imgpath + 'Maps/blackfang.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/blackfang_night.jpg');
              text(' ');
            }
            text(' ');
            if (t.cat === true && s.quest_cat === 3) {
              if (s.cat_beast === undefined) {
                s.cat_beast = 1;
              }
              el('div', { class: 'stokkespec2 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/sample.png', 'ScavOut', () => {
                  s.scaving = 28;
                });
              });
            }
            text(' ');
            if (s.blackchar !== undefined && s.blackchar2 !== undefined && s.quest_dengi !== 4) {
              el('div', { class: 'hunting4_number' }, () => {
                show(s.hunt_black, '$hunt_black');
              });
              el('div', { class: 'huntblack lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/hunting.png', 'HuntingEngine', () => {
                  s.hunting = 4;
                });
              });
            } else {
              el('div', { class: 'huntblack opac' }, () => {
                image(s.imgpath + 'Maps/hunting.png');
              });
            }
            el('div', { class: 'downmiddleleft lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_hamahdown.png', 'Maps', () => {
                s.wopos = 112;
              });
            });
            el('div', { class: 'upmiddle lighthover' }, () => {
              if (t.belablock !== true) {
                text(' ');
                imageLink(s.imgpath + 'Maps/waysign_belaup.png', 'Maps', () => {
                  s.wopos = 120;
                });
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Maps/waysignup_blocked.png');
                text(' ');
              }
            });
            if (s.blackchar === undefined) {
              el('div', { class: 'old2house lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/monster.png', 'CombatRoom', () => {
                  s.combat = 120;
                });
              });
            }
            text(' ');
            if (s.blackchar2 === undefined) {
              el('div', { class: 'oldshrine lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/monster.png', 'CombatRoom', () => {
                  s.combat = 121;
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.wopos === 120) {
            text(' ');
            t.name = "BELA'S MARSH";
            text(' ');
            if (s.daycount >= 50 && s.daycount <= 200) {
              text(' ');
              image(s.imgpath + 'Maps/wayland.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/wayland_night.jpg');
              text(' ');
            }
            text(' ');
            if (s.quest_reb === 1 && t.rebhere === true) {
              el('div', { class: 'nikas lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/reb.png', 'ScavOut', () => {
                  s.scaving = 35;
                  s.adpos = 0;
                });
              });
            }
            text(' ');
            if (s.quest_reb >= 2 && s.quest_reb <= 3 && t.rebhere === true) {
              text(' ');
              if (s.quest_reb <= 2) {
                el('div', { class: 'enpos15 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 122;
                  });
                });
              }
              text(' ');
              if (s.quest_reb <= 2) {
                el('div', { class: 'rebboss opac' }, () => {
                  image(s.imgpath + 'Maps/enemyboss.png');
                });
              } else {
                el('div', { class: 'rebboss lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                    s.combat = 123;
                  });
                });
              }
              text(' ');
            }
            text(' ');
            if (s.quest_reb === 4 && t.rebhere === true) {
              el('div', { class: 'rebboss lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
                  s.scaving = 36;
                  s.adpos = 0;
                });
              });
            }
            el('div', { class: 'downmiddle lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_blackfangdown.png', 'Maps', () => {
                s.wopos = 115;
              });
            });
            if (s.quest_centi === undefined || s.quest_centi === 1) {
              el('div', { class: 'stokkespec1 lighthover' }, () => {
                el('div', { class: 'nudge40left' }, () => {
                  hovertip("Bela's cave", () => {
                    text(' ');
                    imageLink(s.imgpath + 'Maps/poiicon.png', 'M3Scaving', () => {
                      s.m3scaving = 73;
                      s.adpos = 0;
                    });
                    text(' ');
                  });
                });
              });
            }
            text(' ');
            if (s.quest_space === 3 && t.spacehere === true) {
              el('div', { class: 'upleft lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_spaceraiders.png', 'M2Scaving', () => {
                  s.m2scaving = 39;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.wopos === 125) {
            text(' ');
            t.name = 'ASHBURY ESTATE';
            text(' ');
            image(s.imgpath + 'Maps/ashbury.jpg');
            text(' ');
            if (s.quest_amel === 6) {
              el('div', { class: 'enpos14 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
                  s.scaving = 38;
                  s.event = 4;
                  s.action = 1;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            el('div', { class: 'amel1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
                s.scaving = 38;
                s.event = 2;
                s.action = 1;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
            el('div', { class: 'amel2 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
                s.scaving = 38;
                s.event = 1;
                s.action = 1;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
            el('div', { class: 'amel3 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
                s.scaving = 38;
                s.event = 3;
                s.action = 1;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
            el('div', { class: 'enpos15 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/travel.png', 'Travel', () => {
                s.travel = 99;
              });
            });
            if (s.quest_amel >= 4 && s.ashraid1 === undefined && s.ashraid2 === undefined && s.ashraid3 === undefined) {
              el('div', { class: 'maus lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/maus.png', 'ScavOut', () => {
                  s.scaving = 38;
                  s.event = 5;
                  s.adpos = 0;
                  s.action = 1;
                });
              });
            }
            text(' ');
            if (s.ashraid1 >= 1 || s.ashraid2 >= 1 || s.ashraid3 >= 1) {
              el('div', { class: 'maus opac' }, () => {
                image(s.imgpath + 'Maps/maus.png');
              });
            }
            text(' ');
            if (s.ashraid1 >= 1) {
              el('div', { class: 'enpos1 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 128;
                });
              });
            }
            text(' ');
            if (s.ashraid2 >= 1) {
              el('div', { class: 'enpos2 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 129;
                });
              });
            }
            text(' ');
            if (s.ashraid3 >= 1) {
              el('div', { class: 'enpos3 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 130;
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.wopos === 73) {
            text(' ');
            t.name = 'THE UNDERWORLD';
            text(' ');
            image(s.imgpath + 'Maps/under.jpg');
            el('div', { class: 'fenrik lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/butt_fenrik.png', 'Fenrik', () => {
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
                s.break = true;
                s.music = 3;
              });
            });
            el('div', { class: 'enpos7 lighthover' }, () => {
              hovertip('Drenner village', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/poiicon.png', 'MScaving', () => {
                  s.mscaving = 2;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.mpic = 10;
                });
                text(' ');
              });
            });
            el('div', { class: 'leftmiddle lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_ikaanosleft.png', 'Stokke', () => {
                s.break = true;
                s.music = 1;
              });
            });
          }
          text(' ');
          if (s.wopos === 130) {
            text(' ');
            t.name = 'KAHILL OUTPOST';
            text(' ');
            if (s.daycount >= 50 && s.daycount <= 200) {
              text(' ');
              image(s.imgpath + 'Maps/kahill.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/kahill_night.jpg');
              text(' ');
            }
            text(' ');
            if (s.quest_kah === 1) {
              el('div', { class: 'swamptribe lighthover' }, () => {
                hovertip('Bounty!', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 154;
                  });
                  text(' ');
                });
              });
            }
            el('div', { class: 'kahtav lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/butt_kahtav.png', 'ScavOut', () => {
                s.scaving = 76;
                s.wopos = 131;
                s.music = 12;
                s.break = true;
              });
            });
            if (s.mch.yardslot10.type === 16) {
              el('div', { class: 'kahmine' }, () => {
                hovertip(
                  () => {
                    show(s.mch.yardslot10.name, '$mch.yardslot10.name');
                  },
                  () => {
                    text(' ');
                    if (s.mch.yardslot10.level2 === 0) {
                      text(' ');
                      if (s.daycount >= 50 && s.daycount <= 200) {
                        text(' ');
                        imageLink(s.imgpath + 'Maps/kahmine.png', 'House', () => {
                          s.action = 1;
                          s.event2 = 0;
                          s.activehslot = 11;
                          s.action2 = 0;
                        });
                        text(' ');
                      } else {
                        text(' ');
                        imageLink(s.imgpath + 'Maps/kahmine_night.png', 'House', () => {
                          s.action = 1;
                          s.event2 = 0;
                          s.activehslot = 11;
                          s.action2 = 0;
                        });
                        text(' ');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (s.daycount >= 50 && s.daycount <= 200) {
                        text(' ');
                        imageLink(s.imgpath + 'Maps/kahmines.png', 'House', () => {
                          s.action = 1;
                          s.event2 = 0;
                          s.activehslot = 11;
                          s.action2 = 0;
                        });
                        text(' ');
                      } else {
                        text(' ');
                        imageLink(s.imgpath + 'Maps/kahmines_night.png', 'House', () => {
                          s.action = 1;
                          s.event2 = 0;
                          s.activehslot = 11;
                          s.action2 = 0;
                        });
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  },
                );
              });
            }
            el('div', { class: 'kahstore lighthover' }, () => {
              if (s.daycount <= 210 && s.daycount >= 60) {
                text(' ');
                imageLink(s.imgpath + 'Maps/butt_kahstore.png', 'ScavOut', () => {
                  s.scaving = 77;
                  s.bell = true;
                  s.wopos = 132;
                });
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Maps/closed.png');
                text(' ');
              }
            });
            if (s.quest_armand === 12) {
              el('div', { class: 'downmiddle lighthover' }, () => {
                if (s.mastersdef === undefined) {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/masters.png', 'M2Scaving', () => {
                    s.m2scaving = 50;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                  text(' ');
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/masters.png', 'CombatRoom', () => {
                    s.combat = 193;
                  });
                  text(' ');
                }
              });
            }
            el('div', { class: 'leftup lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_silfrenleft.png', 'Maps', () => {
                s.wopos = 135;
              });
            });
            el('div', { class: 'enpos13 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/travel.png', 'Travel', () => {
                s.travel = 99;
              });
            });
          }
          text(' ');
          if (s.wopos === 135) {
            text(' ');
            t.name = 'SILFREN WOODS';
            text(' ');
            if (s.daycount >= 50 && s.daycount <= 200) {
              text(' ');
              image(s.imgpath + 'Maps/silfren.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/silfren_night.jpg');
              text(' ');
            }
            el('div', { class: 'downleft lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_kahilldown.png', 'Maps', () => {
                s.wopos = 130;
              });
            });
            el('div', { class: 'upleft lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_sewoup.png', 'Maps', () => {
                s.wopos = 140;
              });
            });
            if (s.quest_mai >= 8) {
              el('div', { class: 'upmiddle lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/lair.png', 'Maps', () => {
                  s.wopos = 136;
                });
              });
            }
            text(' ');
            if (s.quest_baddy === 1) {
              el('div', { class: 'abandswamp lighthover' }, () => {
                hovertip('The Mother', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/monster.png', 'CombatRoom', () => {
                    s.combat = 151;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.dung6 >= 1 && s.quest_mai >= 10) {
              el('div', { class: 'enpos10 lighthover' }, () => {
                hovertip('Baneclaw dung', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/dung.png', 'Maps', () => {
                    s.dung6 = 0;
                    s.ownbanedung += 1;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.dung5 >= 1 && s.quest_mai >= 10) {
              el('div', { class: 'enpos12 lighthover' }, () => {
                hovertip('Baneclaw dung', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/dung.png', 'Maps', () => {
                    s.dung5 = 0;
                    s.ownbanedung += 1;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.silfen1 === 1) {
              el('div', { class: 'karate highest' }, () => {
                hovertip('Master Ruy', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 186;
                    s.silfgo = 1;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.silfen2 === 1) {
              el('div', { class: 'brian' }, () => {
                hovertip('The Jungle Guard', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 186;
                    s.silfgo = 2;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.silfen3 === 1) {
              el('div', { class: 'kaseymerc2' }, () => {
                hovertip('Barrier squad', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 186;
                    s.silfgo = 3;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.silfen4 === 1) {
              el('div', { class: 'silfen4 highest' }, () => {
                hovertip('Sniper lookout', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 186;
                    s.silfgo = 4;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.state === 0) {
              delete s.silfen1;
              delete s.silfen2;
              delete s.silfen3;
              delete s.silfen4;
            }
            text(' ');
            if (
              s.silfen5 === 1 &&
              s.silfen1 === undefined &&
              s.silfen2 === undefined &&
              s.silfen3 === undefined &&
              s.silfen4 === undefined
            ) {
              el('div', { class: 'silfen5' }, () => {
                imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                  s.combat = 186;
                  s.silfgo = 5;
                });
              });
            } else if (s.silfen5 === 1) {
              el('div', { class: 'silfen5 opac' }, () => {
                image(s.imgpath + 'Maps/enemyboss.png');
              });
            }
            text(' ');
            if (s.silfen5 === undefined) {
              text(' ');
              if (s.mch.yardslot11.type === 16) {
                el('div', { class: 'silfmine' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.yardslot11.name, '$mch.yardslot11.name');
                    },
                    () => {
                      text(' ');
                      if (s.mch.yardslot11.level2 === 0) {
                        text(' ');
                        if (s.daycount >= 50 && s.daycount <= 200) {
                          text(' ');
                          imageLink(s.imgpath + 'Maps/silfmine.png', 'House', () => {
                            s.action = 1;
                            s.event2 = 0;
                            s.activehslot = 12;
                            s.action2 = 0;
                          });
                          text(' ');
                        } else {
                          text(' ');
                          imageLink(s.imgpath + 'Maps/silfmine_night.png', 'House', () => {
                            s.action = 1;
                            s.event2 = 0;
                            s.activehslot = 12;
                            s.action2 = 0;
                          });
                          text(' ');
                        }
                        text(' ');
                      } else {
                        text(' ');
                        if (s.daycount >= 50 && s.daycount <= 200) {
                          text(' ');
                          imageLink(s.imgpath + 'Maps/silfmines.png', 'House', () => {
                            s.action = 1;
                            s.event2 = 0;
                            s.activehslot = 12;
                            s.action2 = 0;
                          });
                          text(' ');
                        } else {
                          text(' ');
                          imageLink(s.imgpath + 'Maps/silfmines_night.png', 'House', () => {
                            s.action = 1;
                            s.event2 = 0;
                            s.activehslot = 12;
                            s.action2 = 0;
                          });
                          text(' ');
                        }
                        text(' ');
                      }
                      text(' ');
                    },
                  );
                });
              }
              text(' ');
            } else {
              el('div', { class: 'silfmine' }, () => {
                if (s.daycount >= 50 && s.daycount <= 200) {
                  text(' ');
                  image(s.imgpath + 'Maps/silfmine.png');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'Maps/silfmine_night.png');
                  text(' ');
                }
              });
            }
            text('  ');
            if (s.mcrel.faith === 5 && s.mctraitiron >= 1) {
              text(' ');
              if (s.ironsilf1 === 1) {
                el('div', { class: 'market lighthover' }, () => {
                  hovertip('CTM Zealots', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                      s.combat = 199;
                      s.neen = 18;
                      s.crusadego = 1;
                    });
                    text(' ');
                  });
                });
              }
              text(' ');
              if (s.ironsilf2 === 1) {
                el('div', { class: 'enpos3 lighthover' }, () => {
                  hovertip('CTM Zealots', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                      s.combat = 199;
                      s.neen = 19;
                      s.crusadego = 2;
                    });
                    text(' ');
                  });
                });
              }
              text(' ');
              if (s.ironsilf3 === 1 && s.ironsilf1 === undefined && s.ironsilf2 === undefined) {
                el('div', { class: 'blackg1 lighthover' }, () => {
                  el('div', { class: 'nudge40left' }, () => {
                    hovertip('CTM Zealots', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
                        s.combat = 199;
                        s.neen = 20;
                        s.crusadego = 3;
                      });
                      text(' ');
                    });
                  });
                });
              } else if (s.ironsilf1 === 1 || s.ironsilf2 === 1) {
                el('div', { class: 'blackg1 opac' }, () => {
                  el('div', { class: 'nudge40left' }, () => {
                    image(s.imgpath + 'Maps/enemybossah.png');
                  });
                });
              }
              text(' ');
              delete s.crusadego;
              text('  ');
            }
            text('  ');
          }
          text(' ');
          if (s.wopos === 136) {
            text(' ');
            if (s.dung1 === undefined) {
              text(' ');
              s.dung1 = 1;
              text(' ');
              s.dung2 = 1;
              text(' ');
              s.dung3 = 1;
              text(' ');
              s.dung4 = 1;
              text(' ');
              s.dung5 = 1;
              text(' ');
              s.dung6 = 1;
              text(' ');
            }
            text(' ');
            t.name = 'SILFREN LAIR';
            text(' ');
            image(s.imgpath + 'Maps/lair.jpg');
            el('div', { class: 'downleft lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_backdown.png', 'Maps', () => {
                s.wopos = 135;
              });
            });
            if (s.dung1 >= 1) {
              el('div', { class: 'kaseyband4 lighthover' }, () => {
                hovertip('Baneclaw dung', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/dung.png', 'Maps', () => {
                    s.dungroll = 1;
                    s.dung1 = 0;
                    s.ownbanedung += 1;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.dung2 >= 1) {
              el('div', { class: 'watchtower lighthover' }, () => {
                hovertip('Baneclaw dung', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/dung.png', 'Maps', () => {
                    s.dungroll = 1;
                    s.dung2 = 0;
                    s.ownbanedung += 1;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.dung3 >= 1) {
              el('div', { class: 'enpos8 lighthover' }, () => {
                hovertip('Baneclaw dung', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/dung.png', 'Maps', () => {
                    s.dungroll = 1;
                    s.dung3 = 0;
                    s.ownbanedung += 1;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.dung4 >= 1) {
              el('div', { class: 'barrowcamp lighthover' }, () => {
                hovertip('Baneclaw dung', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/dung.png', 'Maps', () => {
                    s.dungroll = 1;
                    s.dung4 = 0;
                    s.ownbanedung += 1;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.wopos === 140) {
            text(' ');
            t.name = "SEWO'S BEND";
            text(' ');
            if (s.daycount >= 50 && s.daycount <= 200) {
              text(' ');
              image(s.imgpath + 'Maps/sewo.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/sewo_night.jpg');
              text(' ');
            }
            text(' ');
            if (s.quest_ai === 10 || s.quest_ai === 11) {
              el('div', { class: 'amir4 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/amir4.png', 'ScavOut', () => {
                  s.scaving = 78;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            el('div', { class: 'rambler lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/butt_rambler.png', 'MScaving', () => {
                s.mscaving = 45;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
            if (s.quest_aria >= 9 && s.quest_aria <= 17) {
              t.questok = true;
            }
            if (s.npc.av11.masterlove >= 10 && t.questok === true && s.npc.av11.state === 0 && s.npc.av11.age <= 59) {
              el('div', { class: 'kaseyen8 lighthover' }, () => {
                el('div', { class: 'nudge24right' }, () => {
                  hovertip('Aria', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                      s.c_npc = 'av11';
                    });
                    text(' ');
                  });
                });
              });
            }
            el('div', { class: 'downright lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_silfrendown.png', 'Maps', () => {
                s.wopos = 135;
              });
            });
            if (s.oldone4 >= 12) {
              el('div', { class: 'leftup lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_erynleft.png', 'ScavOut', () => {
                  s.scaving = 83;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            text(' ');
            if (s.quest_smr === 14) {
              el('div', { class: 'leftdown lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/edaren.png', 'M3Scaving', () => {
                  s.m3scaving = 15;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.wopos === 145) {
            text(' ');
            t.name = 'ZAPIN FIELDS';
            text(' ');
            if (s.daycount >= 50 && s.daycount <= 200) {
              text(' ');
              image(s.imgpath + 'Maps/zapin.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/zapin_night.jpg');
              text(' ');
            }
            text(' ');
            if (s.quest_ave === 2) {
              text(' ');
              if (s.aveen1 >= 1) {
                el('div', { class: 'isleplace lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 179;
                    s.avefight = 1;
                  });
                });
              }
              text(' ');
              if (s.aveen2 >= 1) {
                el('div', { class: 'barrowcamp lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 179;
                    s.avefight = 2;
                  });
                });
              }
              text(' ');
              if (s.aveen1 >= 1 || s.aveen2 >= 1) {
                el('div', { class: 'yoshida opac' }, () => {
                  image(s.imgpath + 'Maps/enemyboss.png');
                });
              } else {
                text(' ');
                if (s.aveen3 >= 1) {
                  el('div', { class: 'yoshida lighthover' }, () => {
                    imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                      s.combat = 179;
                      s.avefight = 3;
                    });
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.quest_ave >= 3 && s.mch.yardslot9.type === 15) {
              el('div', { class: 'yoshida lighthover' }, () => {
                hovertip('manage Zapin fields', () => {
                  imageLink(s.imgpath + 'Maps/investicon.png', 'House', () => {
                    s.action = 1;
                    s.event2 = 0;
                    s.activehslot = 9;
                    s.action2 = 0;
                  });
                });
              });
            }
            el('div', { class: 'fishing lighthover' }, () => {
              el('div', { class: 'nudge20left' }, () => {
                hovertip("Yoshida's pier", () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/travel.png', 'Travel', () => {
                    s.travel = 99;
                  });
                  text(' ');
                });
              });
            });
          }
          text(' ');
          if (s.wopos === 150) {
            text(' ');
            t.name = 'ERYN HILL';
            text(' ');
            if (s.erynwasp === undefined) {
              s.erynwasp = 1;
            }
            text(' ');
            if (s.daycount >= 50 && s.daycount <= 200) {
              text(' ');
              image(s.imgpath + 'Maps/eryn.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/eryn.jpg');
              text(' ');
            }
            el('div', { class: 'calypso lighthover' }, () => {
              hovertip('Crash site', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
                  s.scaving = 84;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.music = 15;
                  s.break = true;
                });
                text(' ');
              });
            });
            if (s.oldone4 === 14) {
              el('div', { class: 'cultcamp lighthover' }, () => {
                hovertip('Abandoned camp', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
                    s.scaving = 85;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.erynwasp === 1) {
              el('div', { class: 'scrapper2 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/monster.png', 'CombatRoom', () => {
                  s.combat = 182;
                });
              });
            }
            text(' ');
            if (s.oldone4 >= 14) {
              el('div', { class: 'downright lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/waysign_sewodown.png', 'Maps', () => {
                  s.wopos = 140;
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.wopos === 29) {
            text(' ');
            t.name = 'ISHIR VALLEY';
            text(' ');
            image(s.imgpath + 'Maps/ishir.jpg');
            text(' ');
            if (setup.raanaLaraExpeditionStepV1697() >= 5) {
              el('div', { class: 'lighthover', style: 'position:absolute;left:907px;top:475px' }, () => {
                hovertip('Hidden treasure', () => {
                  imageLink(s.imgpath + 'Maps/poiicon.png', 'RaanaLaraIshirV1697');
                });
              });
            }
            el('div', { class: 'leftup lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_stokkeleft.png', 'Stokke', () => {
                s.break = true;
                s.music = 1;
              });
            });
            el('div', { class: 'upmiddle lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_raikanup.png', 'Raikan', () => {
                s.break = true;
                s.music = 1;
              });
            });
            el('div', { class: 'rightdown lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_redsright.png', 'Reds', () => {
                s.break = true;
                s.music = 1;
              });
            });
            if (s.quest_reds === 9) {
              el('div', { class: 'stokkespec1 lighthover' }, () => {
                hovertip('the wrool cat', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/poiicon.png', 'M2Scaving', () => {
                    s.m2scaving = 27;
                    s.adpos = 0;
                    s.passae = passage();
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.encatho2 === 1) {
              el('div', { class: 'enpos15 lighthover' }, () => {
                hovertip('margrave zealots', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 199;
                    s.neen = 13;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.encatho2b === 1) {
              el('div', { class: 'encatho2b lighthover' }, () => {
                hovertip('margrave zealots', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 199;
                    s.neen = 14;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.quest_catho2 >= 3) {
              el('div', { class: 'encatho2b' }, () => {
                hovertip('the ishir shrine', () => {
                  text(' ');
                  image(s.imgpath + 'Maps/cath1.png');
                  text(' ');
                });
              });
            }
            el('div', { class: 'ishir lighthover' }, () => {
              hovertip('Ishir cave', () => {
                text(' ');
                if (s.quest_reds === 9) {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Maps/poiicon.png');
                  });
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/poiicon.png', 'M2Scaving', () => {
                    s.m2scaving = 29;
                    s.adpos = 0;
                  });
                  text(' ');
                }
                text(' ');
              });
            });
            el('div', { class: 'furrys lighthover' }, () => {
              el('div', { class: 'nudge40right' }, () => {
                el('div', { class: 'nudge24right' }, () => {
                  hovertip('the uwlak monument', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Maps/poiicon.png', 'M2Scaving', () => {
                      s.m2scaving = 26;
                      s.adpos = 0;
                    });
                    text(' ');
                  });
                });
              });
            });
          }
          text(' ');
          if (s.wopos === 170) {
            text(' ');
            t.name = "GRITTER'S COVE";
            text(' ');
            if (s.backfromgc === true) {
              text(' ');
              addhours(3);
              text(' ');
              s.daycount += 30;
              text(' ');
              s.stampoints -= 5;
              text(' ');
              delete s.backfromgc;
              text(' ');
            }
            text(' ');
            if (s.daycount >= 50 && s.daycount <= 200) {
              text(' ');
              image(s.imgpath + 'Maps/gritters.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/gritters_night.jpg');
              text(' ');
            }
            text(' ');
            if (s.quest_bro !== 44) {
              el('div', { class: 'kaseyband1 lighthover' }, () => {
                hovertip("Gritter's Port", () => {
                  imageLink(s.imgpath + 'Maps/travel.png', 'Travel', () => {
                    s.travel = 99;
                  });
                });
              });
            }
            el('div', { class: 'sultan lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/sultan.png', 'Sultan', () => {
                s.inside = true;
                s.music = 3;
                s.break = true;
              });
            });
            el('div', { class: 'gmarket lighthover' }, () => {
              hovertip("Gritter's Market", () => {
                imageLink(s.imgpath + 'Maps/poiicon.png', 'ScavOut', () => {
                  s.scaving = 172;
                  s.m4scaving = 17;
                });
              });
            });
            if (s.quest_bro === 39) {
              el('div', { class: 'stokkespec1 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/expedition.png', 'M4Scaving', () => {
                  s.m4scaving = 20;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            text(' ');
            if (s.quest_bro === 44) {
              el('div', { class: 'kaseyband1 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/travel.png', 'M4Scaving', () => {
                  s.m4scaving = 26;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.wopos === 180) {
            text(' ');
            t.name = 'THE GREAT CITY';
            text(' ');
            if (s.daycount >= 50 && s.daycount <= 200) {
              text(' ');
              image(s.imgpath + 'Maps/greatcity.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/greatcity_night.jpg');
              text(' ');
            }
            text(' ');
            if (s.quest_bro === 41) {
              el('div', { class: 'gc1 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/expedition.png', 'M4Scaving', () => {
                  s.m4scaving = 21;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
              });
            }
            text(' ');
            if (s.quest_bro >= 42) {
              text('  ');
              if (s.gc2 === 1) {
                el('div', { class: 'gc2 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/poiicon.png', 'M4Scaving', () => {
                    s.m4scaving = 22;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                });
              }
              text('  ');
              if (s.gc3 === 1 && s.gc2 === undefined) {
                el('div', { class: 'gc3 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/poiicon.png', 'M4Scaving', () => {
                    s.m4scaving = 23;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                });
              }
              text('  ');
              if (s.gc3 === undefined && s.gc4 === 1) {
                el('div', { class: 'gc4 lighthover' }, () => {
                  imageLink(s.imgpath + 'Maps/poiicon.png', 'M4Scaving', () => {
                    s.m4scaving = 24;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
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
              show(t.name, '_name');
              html('<div class="tex5px"><hr color="black"></div>');
            });
            html('<br><br>');
            if (s.wopos !== 73 && s.dungroll === undefined) {
              text(' ');
              include('WeatherTimeEffect');
              text(' ');
            }
            text(' ');
            if (s.state === 0) {
              link('Home', 'Home');
            }
            text(' ');
            if (s.wopos === 73) {
              text(
                " It's cold and damp down here. The thick smoke from fireplaces makes it impossible to see further than 20 yards ahead.  ",
              );
            }
            text(' ');
            if (s.dungroll >= 1) {
              html('<br><br>');
              include('DiceRolls');
              text(' ');
              t.stealth = true;
              text(' ');
              s.chance = s.masterstealth;
              text(' ');
              s.chance -= s.skillroll;
              text(' ');
              s.chance += 15;
              text(' ');
              if (s.crew <= 2) {
                s.chance += 15;
              }
              text(' ');
              if (s.crew >= 5) {
                s.chance -= 15;
              }
              text(' ');
              if (s.followers <= 0) {
                s.chance += 20;
              }
              text(' ');
              if (s.ownbanedung >= 4 && s.quest_mai === 8) {
                s.quest_mai = 9;
              }
              text(' ');
              if (s.chance >= 1) {
                text(' ');
                include('Success');
                text(' ');
                t.ran = random(1, 5);
                text(' ');
                if (t.ran === 1 && s.masterstealth <= 69) {
                  html('<br><br> Your <strong>Stealth skill (+1)</strong> has increased! ');
                  s.masterstealth += 1;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.chance <= 0) {
                text(' ');
                goto('CombatRoom');
                text(' ');
                s.combat = 150;
                text(' ');
              }
              text(' ');
              delete s.dungroll;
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
}
