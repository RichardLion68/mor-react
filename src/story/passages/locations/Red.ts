// Migrated from Twine passage "Red" (tags: gray).
import { el, goto, hovertip, html, image, imageLink, include, link, random, s, setup, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Red', tags: ['gray'] };

export default function p_Red() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          include('SmallReset');
          text(' ');
          delete s.cprem;
          text(' ');
          delete s.cprem2;
          text(' ');
          delete s.foodlow;
          text(' ');
          delete s.slot7;
          text(' ');
          delete s.slot8;
          text(' ');
          if (s.quest_lovbull === 2) {
            text(' ');
            s.quest_lovbull = 3;
            text(' ');
            s.npc.av1.happiness += 4;
            text(' ');
            s.npc.av1.respect += 2;
            text(' ');
            s.npc.av1.masterlove += 5;
            text(' ');
          }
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
          if (s.faction.ikaanos.control <= 4) {
            t.req = 10000;
          } else {
            t.req = 1500;
          }
          text(' ');
          if (s.quest_bro === 28 || (s.mcrel.faith === 2 && s.mcrel.devotion >= 60)) {
            t.req = 0;
          }
          text(' ');
          s.highskillroll = random(1, 100);
          text(' ');
          if (s.comesfromhouse === true) {
            text(' ');
            include('HealthCalc');
            text(' ');
            include('CAuto');
            text(' ');
            s.activeslave = 0;
            text(' ');
            delete s.comesfromhouse;
            text(' ');
          }
          text(' ');
          delete s.eventbbb;
          text(' ');
          delete s.bondboost;
          text(' ');
          s.wopos = 3;
          text(' ');
          s.inside = false;
          text(' ');
          s.intalk = false;
          text(' ');
          s.noshow = false;
          text(' ');
          s.interacting = false;
          text(' ');
          delete s.noslave;
          text(' ');
          delete s.facialcum;
          text(' ');
          delete s.nomorew;
          text(' ');
          delete s.noevent;
          text(' ');
          delete s.nomichsex;
          text(' ');
          delete s.gotoother;
          text(' ');
          delete s.gotofac;
          text(' ');
          delete s.gotoman;
          text(' ');
          delete s.dungsay;
          text(' ');
          delete s.guardsay;
          text(' ');
          delete s.terrorsound;
          text(' ');
          delete s.strippedsl;
          text(' ');
          delete s.playmus;
          text(' ');
          s.pic = 0;
          text(' ');
          include('CheckIn');
          text(' ');
          include('InHold');
          text(' ');
          delete s.saydirt;
          text(' ');
          if (s.weatherroll <= 3 && s.masterfilth <= 20) {
            s.masterfilth += 1;
          }
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          include('TellCrew');
          text(' ');
          if (s.wasino !== true && t.travel === undefined) {
            text(' ');
            s.daycount += 1;
            text(' ');
            addmins(6);
            text(' ');
            if (s.mctraitlimp >= 75) {
              s.daycount += 1;
              addmins(6);
            }
            text(' ');
          }
          text(' ');
          delete s.wasino;
          text('  ');
          setup.raanaNeighborEnsureV1600();
          text(' ');
          if (s.raanaNeighbor.ambushPending === true && s.comesfromhouse2 === true && t.stoppe === undefined) {
            text(' ');
            s.combat = 48;
            text(' ');
            goto('RaanaTitanAmbushIntroV1680');
            text(' ');
            delete s.comesfromhouse2;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          text(' ');
          if (s.delivery1 === 2 && s.crew <= 2) {
            text(' ');
            goto('CombatRoom');
            text(' ');
            s.combat = 42;
            text(' ');
            s.delivery1 = 3;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          text(' ');
          if (s.wolfm === 0 && s.oldone4 >= 22 && t.stoppe === undefined) {
            text(' ');
            goto('MScaving');
            text(' ');
            s.mscaving = 80;
            text(' ');
            delete s.wolfm;
            text(' ');
            s.adpos = 0;
            text(' ');
            s.adpos2 = 0;
            text(' ');
            s.adpos3 = 0;
            text(' ');
            s.adpos4 = 0;
            text(' ');
            s.testing1 = true;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          text(' ');
          if (s.quest_aim === 2 && s.comesfromhouse2 === true && t.stoppe === undefined) {
            text(' ');
            s.adpos = 0;
            text(' ');
            s.scaving = 54;
            text(' ');
            goto('Scaving');
            text(' ');
            delete s.comesfromhouse2;
            text(' ');
            s.testing2 = true;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          text(' ');
          if (s.quest_bro === 14 && s.quest_aim !== 2 && s.comesfromhouse2 === true && t.stoppe === undefined) {
            text(' ');
            s.adpos = 0;
            text(' ');
            s.adpos2 = 0;
            text(' ');
            s.adpos3 = 0;
            text(' ');
            s.scaving = 66;
            text(' ');
            goto('Scaving');
            text(' ');
            s.break = false;
            text(' ');
            s.wopos = 1;
            text(' ');
            s.inside = true;
            text(' ');
            delete s.comesfromhouse2;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          text(' ');
          if (s.quest_ai === 9 && s.invdays <= 0 && t.stoppe === undefined) {
            text(' ');
            s.adpos = 0;
            text(' ');
            s.mscaving = 20;
            text(' ');
            goto('MScaving');
            text(' ');
            delete s.comesfromhouse2;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          text('  ');
          if (s.quest_aria >= 10 && s.quest_clea === undefined && s.quest_aria <= 98 && t.stoppe === undefined) {
            text(' ');
            s.adpos = 0;
            text(' ');
            s.adpos2 = 0;
            text(' ');
            s.combat = 187;
            text(' ');
            goto('CombatRoom');
            text(' ');
            delete s.comesfromhouse2;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          text(' ');
          if (s.wateryen3 === 2 && s.falthday <= 1 && t.stoppe === undefined) {
            text(' ');
            s.adpos = 0;
            text(' ');
            s.m2scaving = 46;
            text(' ');
            goto('M2Scaving');
            text(' ');
            delete s.comesfromhouse2;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          text(' ');
          if (
            s.quest_smr === 6 &&
            t.stoppe === undefined &&
            s.daycount >= 120 &&
            s.daycount <= 220 &&
            s.credit >= 25000
          ) {
            text(' ');
            s.adpos = 0;
            text(' ');
            s.m3scaving = 1;
            text(' ');
            goto('M3Scaving');
            text(' ');
            delete s.comesfromhouse2;
            text(' ');
            s.quest_smr = 7;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          text(' ');
          if (s.quest_smr === 40 && t.stoppe === undefined) {
            text('  ');
            goto('M3Scaving');
            text(' ');
            s.m3scaving = 35;
            text(' ');
            s.adpos = 0;
            text(' ');
            s.quest_smr = 41;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          text('   ');
          if (s.quest_catho11 === 2 && s.quest_catho4 >= 7 && s.quest_catho6 >= 1 && t.stoppe === undefined) {
            text(' ');
            goto('M3Scaving');
            text(' ');
            s.m3scaving = 76;
            text(' ');
            s.adpos = 0;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          text('   ');
          if (s.quest_bro === 49 && t.stoppe === undefined) {
            text(' ');
            goto('M4Scaving');
            text(' ');
            s.m4scaving = 28;
            text(' ');
            s.adpos = 0;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          text('  ');
          include('FacEn');
          text(' ');
          if (s.tut >= 5) {
            delete s.tut;
          }
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/rednew.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/rednew_night.jpg');
            text(' ');
            t.night = true;
            text(' ');
          }
          if (s.mchouse === undefined) {
            s.mchouse = 'YOUR HOME';
          }
          el('div', { class: 'home_new lighthover' }, () => {
            if (s.mcpower >= 25) {
              el('div', { class: 'fachead' }, () => {
                image(s.imgpath + 'Maps/fachead.png');
              });
            }
            text(' ');
            imageLink(s.imgpath + 'Maps/empty.png', 'Home', () => {
              s.comesfromout = true;
            });
            el('div', { class: 'mchname' }, () => {
              el('div', { class: 'white2' }, () => {
                link(
                  () => show('' + s.mchouse, '""+$mchouse'),
                  'Home',
                  () => {
                    s.comesfromout = true;
                  },
                );
              });
            });
          });
          el('div', { class: 'yardmap1' }, () => {
            if (s.mch.yardslot1.type === 1) {
              image(s.imgpath + 'Home/yardmap1grove.png');
            }
            text(' ');
            if (s.mch.yardslot1.type >= 2 && s.mch.yardslot1.type !== 9) {
              image(s.imgpath + 'Home/yardmap1.png');
            }
            text(' ');
            if (s.mch.yardslot1.type === 9) {
              image(s.imgpath + 'Home/yardmap1gard.png');
            }
          });
          el('div', { class: 'yardmap2' }, () => {
            if (s.mch.yardslot2.type >= 2 && s.mch.yardslot2.type !== 9) {
              image(s.imgpath + 'Home/yardmap2.png');
            }
            text(' ');
            if (s.mch.yardslot2.type === 9) {
              image(s.imgpath + 'Home/yardmap2gard.png');
            }
          });
          el('div', { class: 'yardmap3' }, () => {
            if (s.mch.yardslot3.type === 2) {
              image(s.imgpath + 'Home/yardmap3scrap.png');
            }
            text(' ');
            if (s.mch.yardslot3.type >= 3 && s.mch.yardslot3.type !== 9) {
              image(s.imgpath + 'Home/yardmap3.png');
            }
            text(' ');
            if (s.mch.yardslot3.type === 9) {
              image(s.imgpath + 'Home/yardmap3gard.png');
            }
          });
          el('div', { class: 'yardmap4' }, () => {
            if (s.mch.yardslot4.type >= 2 && s.mch.yardslot4.type !== 9) {
              image(s.imgpath + 'Home/yardmap4.png');
            }
            text(' ');
            if (s.mch.yardslot4.type === 9) {
              image(s.imgpath + 'Home/yardmap4gard.png');
            }
          });
          if (t.roosgone === true && s.faction.ikaanos.control <= 4) {
            el('div', { class: 'roos_new' }, () => {
              image(s.imgpath + 'Maps/aband.png');
            });
          } else {
            el('div', { class: 'roos_new lighthover' }, () => {
              if (s.roobus >= 1) {
                el('div', { class: 'fachead' }, () => {
                  image(s.imgpath + 'Maps/iown.png');
                });
              }
              text(' ');
              if (s.daycount <= 200 && s.daycount >= 60) {
                text(' ');
                imageLink(s.imgpath + 'Maps/butt_roos.png', 'Roos', () => {
                  s.bell = true;
                  s.noclick = true;
                });
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Maps/closed.png');
                text(' ');
              }
            });
          }
          el('div', { class: 'furrys_new' }, () => {
            if (s.daycount >= 180 || s.daycount <= 30) {
              el('div', { class: 'lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/butt_furrys.png', 'Furrys', () => {
                  s.break = true;
                  s.music = 3;
                });
              });
            } else {
              text(' ');
              image(s.imgpath + 'Maps/closed.png');
              text(' ');
            }
          });
          el('div', { class: 'weaponstore_new lighthover' }, () => {
            if (s.waltbus >= 1) {
              el('div', { class: 'fachead' }, () => {
                image(s.imgpath + 'Maps/iown.png');
              });
            }
            text(' ');
            if (s.daycount <= 200 && s.daycount >= 60) {
              text(' ');
              imageLink(s.imgpath + 'Maps/butt_weapon.png', 'Walton', () => {
                s.bell = true;
                s.noclick = true;
              });
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/closed.png');
              text(' ');
            }
          });
          setup.raanaNeighborEnsureV1600();
          if (setup.raanaExpandedEnabledV1677('urban') && s.raanaNeighbor.assaultActive === true) {
            el('style', {}, () => {
              text(
                ' .raana-neighbor-wall{position:absolute;left:765px;top:45px} .raana-neighbor-inner1{position:absolute;left:790px;top:75px} .raana-neighbor-inner2{position:absolute;left:790px;top:115px} .raana-neighbor-house{position:absolute;left:660px;top:30px} ',
              );
            });
            if (s.raanaNeighbor.wall === 1) {
              el('div', { class: 'raana-neighbor-wall lighthover' }, () => {
                hovertip('Urban Titans - outer defenses', () => {
                  imageLink(s.imgpath + 'Maps/enemywall.png', 'CombatRoom', () => {
                    s.combat = 44;
                  });
                });
              });
            }
            text(' ');
            if (s.raanaNeighbor.inner1 === 1) {
              text(' ');
              if (s.raanaNeighbor.wall === 0) {
                el('div', { class: 'raana-neighbor-inner1 lighthover' }, () => {
                  hovertip('Urban Titans', () => {
                    imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                      s.combat = 45;
                    });
                  });
                });
              } else {
                el('div', { class: 'raana-neighbor-inner1 opac' }, () => {
                  image(s.imgpath + 'Maps/enemy.png');
                });
              }
              text(' ');
            }
            text(' ');
            if (s.raanaNeighbor.inner2 === 1) {
              text(' ');
              if (s.raanaNeighbor.wall === 0) {
                el('div', { class: 'raana-neighbor-inner2 lighthover' }, () => {
                  hovertip('Urban Titans', () => {
                    imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                      s.combat = 46;
                    });
                  });
                });
              } else {
                el('div', { class: 'raana-neighbor-inner2 opac' }, () => {
                  image(s.imgpath + 'Maps/enemy.png');
                });
              }
              text(' ');
            }
            text(' ');
            if (
              s.raanaNeighbor.wall === 0 &&
              s.raanaNeighbor.inner1 === 0 &&
              s.raanaNeighbor.inner2 === 0 &&
              s.raanaNeighbor.boss === 1
            ) {
              el('div', { class: 'raana-neighbor-house lighthover' }, () => {
                hovertip('Occupied merchant house', () => {
                  imageLink('Mods/HouseWars/titan/casa_di_fianco.png', 'RaanaOccupiedHouse');
                });
              });
            }
            text('  ');
            if (s.raanaNeighbor.houseUnlocked === true && s.raanaNeighbor.boss === 0 && !s.raanaNeighbor.ninaChoice) {
              el('div', { style: 'position:absolute;left:790px;top:86px', class: 'lighthover' }, () => {
                hovertip("Nina - merchant's daughter", () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RaanaNinaRoom');
                  text(' ');
                });
              });
            }
            text(' ');
          }
          text('  ');
          if (setup.raanaGarrisonAvailableV1643()) {
            el(
              'div',
              { class: 'raana-neighbor-house lighthover', style: 'position:absolute;left:660px;top:30px' },
              () => {
                hovertip('Redhaven Garrison', () => {
                  imageLink('Mods/HouseWars/titan/casa_di_fianco.png', 'RaanaGarrison', () => {
                    s.raanaGarrisonReturn = 'Red';
                  });
                });
              },
            );
          }
          text('   ');
          if (s.mcsenateask >= 1 && s.mcsenateask2 === undefined) {
            el('div', { class: 'kelly lighthover' }, () => {
              el('div', { class: 'nudge40right' }, () => {
                hovertip('Secret envoy', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'M3Scaving', () => {
                    s.m3scaving = 6;
                    s.adpos = 0;
                  });
                  text(' ');
                });
              });
            });
          }
          text(' ');
          if (t.westclosed === true) {
            el('div', { class: 'upleft' }, () => {
              image(s.imgpath + 'Maps/waysignup_blocked.png');
            });
          } else {
            el('div', { class: 'upleft lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_westup.png', 'West');
            });
          }
          el('div', { class: 'upright lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_hamiltonup.png', 'Hamilton');
          });
          el('div', { class: 'leftmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_marswampleft.png', 'Swamps', () => {
              s.wopos = 55;
            });
          });
          el('div', { class: 'downmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_redsdown.png', 'Reds');
          });
          if (s.mch.yardslot7.type <= 0) {
            el('div', { class: 'slot7b lighthover' }, () => {
              hovertip('Empty lot', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/buildsmall.png', 'House', () => {
                  s.activehslot = 7;
                  s.action = 2;
                  s.action2 = 0;
                  s.slot7 = true;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.mch.yardslot7.type >= 3) {
            el('div', { class: 'slot7' }, () => {
              hovertip(
                () => {
                  show(s.mch.yardslot7.name, '$mch.yardslot7.name');
                },
                () => {
                  text(' ');
                  if (t.night === true) {
                    text(' ');
                    if (s.mch.yardslot7.type === 14) {
                      text(' ');
                      imageLink(s.imgpath + 'Maps/smallfactory_night.png', 'MyTav', () => {
                        s.event2 = 0;
                        s.activehslot = 7;
                        s.action2 = 0;
                        s.break = true;
                        s.music = 3;
                      });
                      text(' ');
                    } else {
                      text(' ');
                      imageLink(s.imgpath + 'Maps/smallfactory_night.png', 'House', () => {
                        s.action = 1;
                        s.event2 = 0;
                        s.activehslot = 7;
                        s.action2 = 0;
                      });
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.mch.yardslot7.type === 14) {
                      text(' ');
                      imageLink(s.imgpath + 'Maps/smallfactory.png', 'MyTav', () => {
                        s.event2 = 0;
                        s.activehslot = 7;
                        s.action2 = 0;
                        s.break = true;
                        s.music = 3;
                      });
                      text(' ');
                    } else {
                      text(' ');
                      imageLink(s.imgpath + 'Maps/smallfactory.png', 'House', () => {
                        s.action = 1;
                        s.event2 = 0;
                        s.activehslot = 7;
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
          if (s.mch.yardslot8.type <= 0) {
            el('div', { class: 'slot8b lighthover' }, () => {
              hovertip('Empty lot', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/buildsmall.png', 'House', () => {
                  s.activehslot = 8;
                  s.action = 2;
                  s.action2 = 0;
                  s.slot8 = true;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.mch.yardslot8.type >= 3) {
            el('div', { class: 'slot8' }, () => {
              hovertip(
                () => {
                  show(s.mch.yardslot8.name, '$mch.yardslot8.name');
                },
                () => {
                  text(' ');
                  if (t.night === true) {
                    text(' ');
                    if (s.mch.yardslot8.type === 14) {
                      text(' ');
                      imageLink(s.imgpath + 'Maps/smalltavb_night.png', 'MyTav', () => {
                        s.event2 = 0;
                        s.activehslot = 8;
                        s.action2 = 0;
                        s.break = true;
                        s.music = 3;
                      });
                      text(' ');
                    } else {
                      text(' ');
                      imageLink(s.imgpath + 'Maps/smallfactoryb_night.png', 'House', () => {
                        s.action = 1;
                        s.event2 = 0;
                        s.activehslot = 8;
                        s.action2 = 0;
                      });
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.mch.yardslot8.type === 14) {
                      text(' ');
                      imageLink(s.imgpath + 'Maps/smalltavb.png', 'MyTav', () => {
                        s.event2 = 0;
                        s.activehslot = 8;
                        s.action2 = 0;
                        s.break = true;
                        s.music = 3;
                      });
                      text(' ');
                    } else {
                      text(' ');
                      imageLink(s.imgpath + 'Maps/smallfactoryb.png', 'House', () => {
                        s.action = 1;
                        s.event2 = 0;
                        s.activehslot = 8;
                        s.action2 = 0;
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                  text('  ');
                },
              );
            });
          }
          text(' ');
          if (s.weatherroll >= 2 && s.weatherroll <= 7) {
            text(' ');
            if (s.reden1 >= 1) {
              el('div', { class: 'reden1 lighthover' }, () => {
                hovertip('Roderick', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 5;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.npc.av25.state === 0 && s.quest_space >= 5) {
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
          if (s.npc.av46.state === 0 && s.quest_space >= 5) {
            el('div', { class: 'dextercolt lighthover' }, () => {
              hovertip('Reece Sharpe', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                  s.c_npc = 'av46';
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.npc.av47.state === 0) {
            el('div', { class: 'evelyn lighthover' }, () => {
              hovertip('Evelyn', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                  s.c_npc = 'av47';
                });
                text(' ');
              });
            });
          }
          el('div', { class: 'rightup lighthover' }, () => {
            if (s.credit >= t.req) {
              text(' ');
              imageLink(s.imgpath + 'Maps/waysign_emcityright.png', 'Crystal');
              text(' ');
            } else {
              text(' ');
              imageLink(s.imgpath + 'Maps/waysign_emcityright.png', 'Scaving', () => {
                s.scaving = 14;
                s.action1 = true;
              });
              text(' ');
            }
          });
          if (s.ver >= 10830) {
            text(' ');
            if (s.npc.av1.state === 0 && s.ownlov >= 1) {
              el('div', { class: 'enpos14 lighthover' }, () => {
                hovertip('Lovisa', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av1';
                    s.adpos = 0;
                    s.pic = 1;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          }
          el('div', { class: 'market lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_market.png', 'Market', () => {
              s.noclick = true;
              s.music = 4;
              s.break = true;
              s.sellweapon = 0;
            });
          });
          if (s.killurch === 99) {
            el('div', { class: 'isleplace lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/urchingirl.png', 'Scaving', () => {
                s.scaving = 71;
                s.adpos = 0;
              });
            });
          }
          text(' ');
          if (s.quest_tut === 1) {
            el('div', { class: 'anselmarker_new lighthover' }, () => {
              image(s.imgpath + 'Maps/anselmarker.png');
            });
          }
          text(' ');
          if (s.ver >= 10830 && s.ownkelly >= 0) {
            text(' ');
            include('Kelly');
            text(' ');
            if (s.npc.av35.state === 0) {
              el('div', { class: 'kelly lighthover' }, () => {
                hovertip('Kelly', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av35';
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          }
          text(' ');
          include('Ansel');
          text(' ');
          if (s.npc.av26.state === 0) {
            el('div', { class: 'ansel lighthover' }, () => {
              hovertip('Ansel Motte', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                  s.c_npc = 'av26';
                });
                text(' ');
              });
            });
          }
          text(' ');
          include('Peasant');
          text(' ');
          if (s.npc.av24.state === 0) {
            el('div', { class: 'peas lighthover' }, () => {
              hovertip('Jack Peasant', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                  s.c_npc = 'av24';
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.redtigerroll <= 0) {
            el('div', { class: 'enpos4 lighthover' }, () => {
              hovertip('Redhaven Tigers (gang)', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 18;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.urchinkill === 1) {
            el('div', { class: 'urchinkill lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 13;
              });
            });
          }
          text(' ');
          if (s.quest_lovbull === 1) {
            el('div', { class: 'karate lighthover' }, () => {
              hovertip('The Sugar daddy', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 19;
                });
                text(' ');
              });
            });
          }
          el('div', { class: 'fishing lighthover' }, () => {
            hovertip('Fishing (Red river)', () => {
              text(' ');
              imageLink(s.imgpath + 'Maps/fish.png', 'Fish', () => {
                s.event7 = true;
              });
              text(' ');
            });
          });
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
            html('<br>');
          });
          el('div', { class: 'altexplore' }, () => {
            if (s.furry_round === 3) {
              s.action1b = true;
            }
            if (s.daycount <= 176) {
              s.action1b = true;
            }
            if (t.fire === true) {
              el('div', { class: 'firemap' }, () => {
                image(s.imgpath + 'Maps/fire.png');
              });
            }
            html('<div class="utforskar_rubrik">REDHAVEN <div class="tex5px"><hr color="black"></div></div><br><br>');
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
    delete s.comesfromhouse2;
  });
}
