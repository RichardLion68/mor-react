// Migrated from Twine passage "LootRoom" (tags: no-transition gray).
import { UI, action, el, goto, html, image, include, link, print, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'LootRoom', tags: ['no-transition', 'gray'] };

export default function p_LootRoom() {
  if (s.combat === 49 && s.action === 99) {
    el('div', { id: 'borderwrapeco' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row raana-occupied-layout raana-lara-victory-v1683' }, () => {
          el('div', { class: 'raana-occupied-left' }, () => {
            html('<center><h3>- THE FIRST TITAN -</h3></center><hr>');
            if (s.raanaLaraFirstDuelReward !== true) {
              text(' ');
              s.raanaLaraFirstDuelReward = true;
              text(' ');
              s.bondskill += 5;
              s.masterwill += 5;
              text(' ');
            }
            if (s.enemy4_taken === 1) {
              html(
                ' Lara lies unconscious on the floor, utterly defeated. You bind her wrists behind her back and hand her over to your squad.<br>' +
                  '<br> Her four lieutenants lower their weapons and kneel before you. In unison, they declare:<br><br>' +
                  '<strong>"First Titan. At your command."</strong><br><br>' +
                  ' You have earned the First Titan title. Bondage +5, Willpower +5. ',
              );
            } else {
              html(
                " You cut deeply into Lara's thigh. She drops to one knee, screaming in pain and fury.<br><br>" +
                  '<strong>"GET HIM! KILL THAT FUCKING DOG!"</strong><br><br>' +
                  ' Her lieutenants raise their weapons and surge forward to defend her. Lara pulls a small green vial from her vest and swallows its contents. Her wound closes instantly. She rises with both katanas drawn and charges with murderous fury.<br>' +
                  '<br> You have earned the First Titan title. Bondage +5, Willpower +5. ',
              );
            }
            el('div', { class: 'raana-lara-victory-actions-v1683' }, () => {
              if (s.enemy4_taken === 1) {
                text(' ');
                action('Continue to loot', () => {
                  text('          ');
                  setup.raanaLaraSurrenderV1671();
                  text('     ');
                  s.combat = 47;
                  s.raanaLaraRoute = 'duel_surrender';
                  text('     ');
                  s.raanaLaraAutoLoot = true;
                  s.looted = false;
                  text('     ');
                  s.action2 = false;
                  s.checkgroup = true;
                  s.checkin = 1;
                  text('     ');
                  goto('LootRoom');
                  text(' ');
                });
                text(' ');
              } else {
                text(' ');
                action('YOU ARE UNDER ATTACK!', () => {
                  text('     ');
                  s.raanaLaraRoute = 'duel_second';
                  s.combat = 47;
                  text('     ');
                  goto('CombatRoom');
                  text(' ');
                });
                text(' ');
              }
            });
          });
          el('div', { class: 'raana-occupied-right raana-lara-victory-art-v1682' }, () => {
            if (s.enemy4_taken === 1) {
              html('<img src="Mods/HouseWars/titan/lara_duel_surrender.png">');
            } else {
              html('<img src="Mods/HouseWars/titan/lara.defeated.png">');
            }
          });
        });
      });
    });
  } else {
    el('div', { id: 'borderwrap' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'storynoscroll' }, () => {
            include('GirlCheck');
            text(' ');
            t.islooting = true;
            text(' ');
            delete s.medcalc;
            text(' ');
            delete s.isincomb;
            text(' ');
            delete s.tuned;
            text(' ');
            delete s.adloot;
            text(' ');
            delete s.wheel;
            text(' ');
            delete s.stoparena;
            text(' ');
            delete s.bhrand;
            text(' ');
            delete s.ayshot;
            text(' ');
            delete s.cleashot;
            text(' ');
            delete s.enemy1_var;
            text(' ');
            delete s.enemy2_var;
            text(' ');
            delete s.enemy3_var;
            text(' ');
            delete s.enemy4_var;
            text(' ');
            delete s.enemy5_var;
            text(' ');
            delete s.enemy1_traitnvis;
            text(' ');
            delete s.enemy2_traitnvis;
            text(' ');
            delete s.enemy3_traitnvis;
            text(' ');
            delete s.enemy4_traitnvis;
            text(' ');
            delete s.enemy5_traitnvis;
            text(' ');
            delete s.enemy6_pos;
            text(' ');
            delete s.enemy6_state;
            text(' ');
            delete s.enemy6_poswant;
            text(' ');
            delete s.enemy6;
            text(' ');
            delete s.enemy6_weapon;
            text(' ');
            delete s.enemy6_htype;
            text(' ');
            delete s.enemy6_wpskill;
            text(' ');
            delete s.enemy6_dex;
            text(' ');
            delete s.enemy6_armor;
            text(' ');
            delete s.enemy6_soak;
            text(' ');
            delete s.enemy6_sex;
            text(' ');
            delete s.enemy6_id;
            text(' ');
            delete s.churchen;
            text(' ');
            s.returned = 0;
            text(' ');
            if (s.videos >= 1) {
              text(' ');
              if (s.state === 0) {
                text(' ');
                t.imgvid = 'C:/Telsior/Mods/Videos/';
                text(' ');
              } else {
                text(' ');
                t.imgvid = 'Mods/Videos/';
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.wploot1 === 0) {
              text(' ');
              s.take = 1;
              text(' ');
              s.wploot1 = -1;
              text(' ');
            }
            text(' ');
            if (s.wploot2 === 0) {
              text(' ');
              s.take = 1;
              text(' ');
              s.wploot2 = -1;
              text(' ');
            }
            text(' ');
            if (s.action === 100 && s.action5 !== true && s.action6 !== true) {
              s.lostcombat = true;
              if (s.addcombats === undefined) {
                s.mybattlesl += 1;
                s.mybattles += 1;
              }
            }
            text(' ');
            if (s.action === 99 && s.action2 !== true && s.action5 !== true && s.action6 !== true) {
              s.woncombat = true;
              if (s.addcombats === undefined) {
                s.mybattlesw += 1;
                s.mybattles += 1;
              }
            }
            text(' ');
            s.addcombats = true;
            text(' ');
            if (s.combat === 56 && s.owngs !== 1) {
              s.speloot = 1;
            }
            text(' ');
            if (s.combat === 58 && s.ownpentacle !== 1) {
              s.speloot = 4;
            }
            text(' ');
            if (s.combat === 60 && s.ownpaper !== 1) {
              s.speloot = 5;
            }
            text('  ');
            if (s.combat === 133 && s.bhidol === 1) {
              s.speloot = 17;
              s.bhidol = 2;
            }
            text('  ');
            if (s.combat === 191 && s.newen === 2 && s.quest_book3 === 1) {
              t.blockcheck = true;
            }
            text(' ');
            include('ComSounds');
            el('div', { class: 'noscrollcorrector2' }, () => {
              el('div', { class: 'headsign' }, () => {
                if (s.action === 100) {
                  text('DEFEAT');
                }
                text(' ');
                if (s.action === 99) {
                  text('VICTORY!');
                }
                text(' ');
                if (s.action !== 99 && s.action !== 100) {
                  text('AFTERMATH');
                }
              });
            });
            if (s.cs1_pos >= 2) {
              s.cs1_pos = 1;
            }
            if (s.cs2_pos >= 2) {
              s.cs2_pos = 1;
            }
            if (s.cs3_pos >= 2) {
              s.cs3_pos = 1;
            }
            if (s.cs4_pos >= 2) {
              s.cs4_pos = 1;
            }
            if (s.combat === 47 && s.action === 99) {
              text(' ');
              setup.raanaLaraFinalizeVictoryV1670();
              text(' ');
              if (s.raanaLaraRoute === 'duel_second' || s.raanaLaraRoute === 'duel_surrender') {
                text(' ');
                setup.raanaLaraLieutenantCapturesV1670();
                text(' ');
              }
              text(' ');
            }
            if ((s.combat === 47 || s.combat === 49) && s.action === 100) {
              text(' ');
              t.gameover = true;
              text(' ');
            }
            if (
              s.combat === 47 &&
              s.action === 99 &&
              s.raanaLaraRoute === 'duel_surrender' &&
              s.raanaLaraAutoLoot === true
            ) {
              text(' ');
              s.action2 = true;
              if (setup.raanaExpandedEnabledV1677('katana')) {
                s.speloot = 35;
              }
              delete s.raanaLaraAutoLoot;
              text(' ');
            }
            setup.raanaLaraQuestVictoryV1696();
            include('PostCombat');
            text('   ');
            if (s.raanaLaraAutoLoot === true) {
              text(' ');
              s.action2 = true;
              delete s.raanaLaraAutoLoot;
              text(' ');
            }
            text(' ');
            if (s.combat === 47 && s.action === 99 && s.action2 === true) {
              text(' ');
              setup.raanaLaraWeaponLootV1670();
              text(' ');
            }
            text(' ');
            if (s.action2 !== true) {
              text(' ');
              if (s.checkin >= 1 || s.comf >= 1) {
                text(' ');
                include('CheckFo');
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'pic' }, () => {
            if (s.inarena === true) {
              text(' ');
              if (s.action === 99) {
                text(' ');
                s.action = 101;
                text(' ');
              }
              text(' ');
            }
            if (s.action2 !== true) {
              text(' ');
              if (s.action === 99) {
                text(' ');
                if (s.cs1_sex === 0 && s.cs2_sex === 0 && s.cs3_sex === 0 && s.cs4_sex === 0 && s.videos === 1) {
                  text(' ');
                  image(t.imgvid + 'wonfem.gif');
                  text(' ');
                } else {
                  text(' ');
                  if (s.weatherroll <= 2) {
                    text(' ');
                    image(s.imgpath + 'Combat/won.jpg');
                    text(' ');
                  } else if (s.weatherroll <= 4) {
                    text(' ');
                    image(s.imgpath + 'Combat/won2.jpg');
                    text(' ');
                  } else if (s.weatherroll <= 5) {
                    text(' ');
                    image(s.imgpath + 'Combat/won3.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Combat/won4.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.action === 100) {
                text(' ');
                image(s.imgpath + 'Combat/defeat.jpg');
                text(' ');
              }
              text(' ');
              if (s.action === 101) {
                text(' ');
                image(s.imgpath + 'Combat/arenawon.jpg');
                text(' ');
              }
              text(' ');
            } else {
              html('<div class="headsign">AVAILABLE LOOT</div><br><br>');
              el('div', { class: 'wlootholder' }, () => {
                el('div', { class: 'row' }, () => {
                  include('Wp1Loot');
                  text(' ');
                  include('Wp2Loot');
                  text(' ');
                  include('SpeLoot');
                });
              });
              include('UnsetCom');
              s.descroll = 0;
              html('<br><br><br><br><br><br>');
              el('div', { class: 'padd20left padd20right' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'resholder center' }, () => {
                    if (s.descroll3 >= 1) {
                      el('div', { class: 'zoom' }, () => {
                        if (s.state === 0) {
                          text(' ');
                          action(
                            () => {
                              html('<img src="Pics/Stuff/Materials/swag.png">');
                            },
                            () => {
                              text(' \t');
                              goto('LootRoom');
                              text(' \t');
                              s.swag += s.descroll3;
                              text(' \t');
                              s.descroll3 = 0;
                              text(' \t');
                              s.take = 4;
                              text(' ');
                            },
                          );
                          text(' ');
                        }
                        text(' ');
                        if (s.state === 1) {
                          text(' ');
                          action(
                            () => {
                              html('<img src="Pics/Stuff/Materials/swag.png">');
                            },
                            () => {
                              text(' \t');
                              goto('LootRoom');
                              text(' \t');
                              s.swag += s.descroll3;
                              text(' \t');
                              s.descroll3 = 0;
                              text(' \t\t');
                              s.take = 4;
                              text(' ');
                            },
                          );
                          text(' ');
                        }
                      });
                      el('div', { class: 'tex12px future' }, () => {
                        el('center', {}, () => {
                          html('<strong>MERCHANDISE</strong><br>');
                          show(s.descroll3, '$descroll3');
                          text(' units ');
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Stuff/Materials/swag.png">');
                        } else {
                          html('<img src="Pics/Stuff/Materials/swag.png">');
                        }
                        html(
                          '<div class="tex12px future"> <center> <strong>MERCHANDISE</strong><br> 0 units </center> </div>',
                        );
                      });
                    }
                  });
                  el('div', { class: 'resholder center' }, () => {
                    if (s.descroll4 >= 1) {
                      el('div', { class: 'zoom' }, () => {
                        if (s.state === 0) {
                          text(' ');
                          action(
                            () => {
                              html('<img src="Pics/Stuff/Materials/foodration.png">');
                            },
                            () => {
                              text(' \t');
                              goto('LootRoom');
                              text(' \t');
                              s.foodstuff += s.descroll4;
                              text(' \t');
                              s.descroll4 = 0;
                              text(' \t\t');
                              s.take = 2;
                              text(' ');
                            },
                          );
                          text(' ');
                        }
                        text(' ');
                        if (s.state === 1) {
                          text(' ');
                          action(
                            () => {
                              html('<img src="Pics/Stuff/Materials/foodration.png">');
                            },
                            () => {
                              text(' \t');
                              goto('LootRoom');
                              text(' \t');
                              s.foodstuff += s.descroll4;
                              text(' \t');
                              s.descroll4 = 0;
                              text(' \t\t');
                              s.take = 2;
                              text(' ');
                            },
                          );
                          text(' ');
                        }
                      });
                      el('div', { class: 'tex12px future' }, () => {
                        el('center', {}, () => {
                          html('<strong>FOOD RATIONS</strong><br>');
                          show(s.descroll4, '$descroll4');
                          text(' units ');
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Stuff/Materials/foodration.png">');
                        } else {
                          html('<img src="Pics/Stuff/Materials/foodration.png">');
                        }
                        html(
                          '<div class="tex12px future"> <center> <strong>FOOD RATIONS</strong><br> 0 units </center> </div>',
                        );
                      });
                    }
                  });
                  el('div', { class: 'resholder center' }, () => {
                    if (s.descroll2 >= 1) {
                      el('div', { class: 'zoom' }, () => {
                        if (s.state === 0) {
                          text(' ');
                          action(
                            () => {
                              html('<img src="Pics/Stuff/Materials/cash.png">');
                            },
                            () => {
                              text(' \t');
                              goto('LootRoom');
                              text(' \t');
                              s.cash += s.descroll2;
                              text(' \t');
                              s.descroll2 = 0;
                              text(' \t\t');
                              s.take = 5;
                              text(' ');
                            },
                          );
                          text(' ');
                        }
                        text(' ');
                        if (s.state === 1) {
                          text(' ');
                          action(
                            () => {
                              html('<img src="Pics/Stuff/Materials/cash.png">');
                            },
                            () => {
                              text(' \t');
                              goto('LootRoom');
                              text(' \t');
                              s.cash += s.descroll2;
                              text(' \t');
                              s.descroll2 = 0;
                              text(' \t\t');
                              s.take = 5;
                              text(' ');
                            },
                          );
                          text(' ');
                        }
                      });
                      el('div', { class: 'tex12px future' }, () => {
                        el('center', {}, () => {
                          html('<strong>CASH</strong><br> $');
                          print(setup.formatNumber(s.descroll2));
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Stuff/Materials/cash.png">');
                        } else {
                          html('<img src="Pics/Stuff/Materials/cash.png">');
                        }
                        html('<div class="tex12px future"> <center> <strong>CASH</strong><br> $0 </center> </div>');
                      });
                    }
                  });
                  if (s.dd === 1) {
                    text(' ');
                    t.okcrew = s.crew + 1;
                    text('  ');
                    t.okcrew1 = 0;
                    text(' ');
                    if (s.taken.slot1.state === 0) {
                      t.okcrew1 += 1;
                    }
                    text(' ');
                    if (s.taken.slot2.state === 0) {
                      t.okcrew1 += 1;
                    }
                    text(' ');
                    if (s.taken.slot3.state === 0) {
                      t.okcrew1 += 1;
                    }
                    text(' ');
                    if (s.taken.slot4.state === 0) {
                      t.okcrew1 += 1;
                    }
                    text(' ');
                    if (s.taken.slot5.state === 0) {
                      t.okcrew1 += 1;
                    }
                    text(' ');
                    if (s.taken.slot6.state === 0) {
                      t.okcrew1 += 1;
                    }
                    text(' ');
                    if (s.dd2 === 1) {
                      text(' ');
                      if (s.taken.slot7.state === 0) {
                        t.okcrew1 += 1;
                      }
                      text(' ');
                      if (s.taken.slot8.state === 0) {
                        t.okcrew1 += 1;
                      }
                      text(' ');
                      if (s.taken.slot9.state === 0) {
                        t.okcrew1 += 1;
                      }
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    t.okcrew = s.crew;
                    text(' ');
                    t.okcrew += 2;
                    text(' ');
                    t.okcrew -= s.takensl;
                    text(' ');
                    t.okcrew1 = 1;
                    text(' ');
                  }
                  el('div', { class: 'resholder center' }, () => {
                    if (s.descroll5 >= 1 && s.ownrope >= 1 && t.okcrew >= 1 && t.okcrew1 >= 1) {
                      el('div', { class: 'zoom' }, () => {
                        action(
                          () => {
                            image(s.imgpath + 'Stuff/Materials/femslave.png');
                          },
                          () => {
                            text(' \t');
                            goto('LootRoom');
                            text('          ');
                            if (s.dd === 1) {
                              text('      \t\t');
                              s.take = 2;
                              text('             ');
                              s.ownrope -= 1;
                              text('                     ');
                              s.takeeff = true;
                              text('         ');
                              s.takeslaves = 1;
                              text(' \t');
                              s.descroll5 -= 1;
                              text(' \t');
                              s.capind1 = s.descroll5;
                              text('          ');
                            } else {
                              text('      \t');
                              s.descroll5 = 0;
                              text(' \t\t');
                              s.take = 2;
                              text('             ');
                              s.ownrope -= 1;
                              text('                     ');
                              s.takeeff = true;
                              text('         ');
                              s.takeslaves = 1;
                              text('                  ');
                            }
                            text('                          ');
                            delete s.slavecalc;
                            text(' ');
                          },
                        );
                      });
                      el('div', { class: 'tex12px future' }, () => {
                        el('center', {}, () => {
                          html('<strong>FEMALES</strong><br>');
                          show(s.descroll5, '$descroll5');
                          text(' slave');
                          if (s.descroll5 >= 2) {
                            text('s');
                          }
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Stuff/Materials/femslave.png');
                        html(
                          '<div class="tex12px future"> <center> <strong>FEMALES</strong><br> 0 slaves </center> </div>',
                        );
                      });
                    }
                  });
                  el('div', { class: 'resholder center' }, () => {
                    if (s.descroll6 >= 1 && s.ownrope >= 1 && t.okcrew >= 1 && t.okcrew1 >= 1) {
                      el('div', { class: 'zoom' }, () => {
                        action(
                          () => {
                            image(s.imgpath + 'Stuff/Materials/maleslave.png');
                          },
                          () => {
                            text(' \t');
                            goto('LootRoom');
                            text('          ');
                            if (s.dd === 1) {
                              text('          ');
                              s.take = 2;
                              text('         ');
                              s.takeeff = true;
                              text('                     ');
                              s.ownrope -= 1;
                              text(' \t');
                              s.takeslaves = 2;
                              text(' \t');
                              s.descroll6 -= 1;
                              text(' \t');
                              s.capind2 = s.descroll6;
                              text('          ');
                            } else {
                              text('      \t');
                              s.descroll6 = 0;
                              text(' \t\t');
                              s.take = 2;
                              text('         ');
                              s.takeeff = true;
                              text('                     ');
                              s.ownrope -= 1;
                              text('         ');
                              s.takeslaves = 2;
                              text('                  ');
                            }
                            text('                  ');
                            delete s.slavecalc;
                            text(' ');
                          },
                        );
                      });
                      el('div', { class: 'tex12px future' }, () => {
                        el('center', {}, () => {
                          html('<strong>MALES</strong><br>');
                          show(s.descroll6, '$descroll6');
                          text(' slave');
                          if (s.descroll6 >= 2) {
                            text('s');
                          }
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Stuff/Materials/maleslave.png');
                        html(
                          '<div class="tex12px future"> <center> <strong>MALES</strong><br> 0 slaves </center> </div>',
                        );
                      });
                    }
                  });
                });
                if (t.okcrew >= 1 && t.okcrew1 >= 1) {
                  el('div', { class: 'ropeholder' }, () => {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'resholdersmall' }, () => {
                        image(s.imgpath + 'Stuff/ropesmall.png');
                      });
                      el('div', { class: 'resholdersmall tex18px future' }, () => {
                        text('x');
                        show(s.ownrope, '$ownrope');
                      });
                    });
                  });
                } else {
                  html(
                    '<div class="maxslholder center tex13px"><em> <strong>Max captured slave capacity reached!</strong>' +
                      '</em></div>',
                  );
                }
                html('<br><br>');
                el('center', {}, () => {
                  if (s.descroll2 >= 1 || s.descroll3 >= 1 || s.descroll4 >= 1) {
                    el('div', { class: 'resholder lighthover padd160right' }, () => {
                      action(
                        () => {
                          image(s.imgpath + 'Butt/lootall.png');
                        },
                        () => {
                          text(' ');
                          goto('LootRoom');
                          text(' \t');
                          if (s.descroll2 >= 1) {
                            s.cash += s.descroll2;
                          }
                          text(' \t');
                          if (s.descroll4 >= 1) {
                            s.foodstuff += s.descroll4;
                          }
                          text(' \t');
                          if (s.descroll3 >= 1) {
                            s.swag += s.descroll3;
                          }
                          text(' \t');
                          s.descroll2 = 0;
                          text(' \t');
                          s.descroll3 = 0;
                          text(' \t');
                          s.descroll4 = 0;
                          text(' ');
                          s.noclick = true;
                          text(' ');
                          s.take = 1;
                          text(' ');
                        },
                      );
                    });
                  } else {
                    el('div', { class: 'opac padd160right' }, () => {
                      image(s.imgpath + 'Butt/lootall.png');
                    });
                  }
                });
              });
            }
          });
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'acts' }, () => {
            el('div', { class: 'alt1' }, () => {
              include('OptionsMain');
              text(' ');
              include('TellCrew');
              text(' ');
              if (s.action === 100) {
                s.defeated = true;
              }
              text(' ');
              if (s.crew <= 0) {
                s.checkgroup = true;
                s.checkin = 1;
              }
              text(' ');
              if (
                s.checkgroup === undefined &&
                s.crew >= 1 &&
                t.comf !== true &&
                s.checkin === undefined &&
                t.gameover !== true
              ) {
                text(' ');
                link('Check followers', 'LootRoom', () => {
                  s.checkgroup = true;
                  s.checkin = 1;
                });
                text(' ');
              }
              text(' ');
              if (t.gameover === true) {
                text(' ');
                if (s.combat === 47 || s.combat === 49) {
                  text(' ');
                  action('GAME OVER', () => {
                    goto('Start');
                  });
                  text(' ');
                } else {
                  text(' ');
                  action('Restart game', () => {
                    UI.restart();
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.action === 99 && s.checkgroup === true && s.action2 === false && t.nogo !== true) {
                text(' ');
                link('Look for loot', 'LootRoom', () => {
                  s.action2 = true;
                  s.checkin = 1;
                });
                text(' ');
                s.defeated = false;
                text(' ');
              }
            });
            el('div', { class: 'alt2' }, () => {
              include('OptionsOther');
              text(' ');
              if (s.action2 === true && s.defeated !== true && s.checkin === 1 && t.nogo !== true) {
                text(' ');
                delete s.checkgroup;
                text(' ');
                include('CheckOut');
                text(' ');
                t.alles = true;
                text(' ');
                if (s.combat === 40 || s.combat === 42 || s.combat === 18 || s.combat === 13 || s.combat === 19) {
                  link('Continue', 'Red', () => {
                    s.music = 1;
                    s.break = true;
                  });
                }
                text(' ');
                if (s.combat === 41 || s.combat === 11) {
                  link('Continue', 'West', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 2) {
                  link('Continue', 'Scaving', () => {
                    s.adpos2 = 2;
                    s.looted = false;
                    s.music = 5;
                    s.break = true;
                    s.stokkespec4 = 3;
                  });
                }
                text(' ');
                if (s.combat === 5) {
                  link('Continue', 'Red', () => {
                    s.looted = false;
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 9) {
                  link('Continue', 'QuestRoom', () => {
                    s.disp_kym = 6;
                    s.specom = 0;
                    s.looted = false;
                    s.music = 5;
                    s.break = true;
                  });
                }
                text(' ');
                if (s.combat === 10) {
                  link('Continue', 'QuestRoom', () => {
                    s.disp_kym = 6;
                    s.specom = 0;
                    s.looted = false;
                    s.break = true;
                    s.music = 5;
                  });
                }
                text(' ');
                if (s.combat === 14) {
                  link('Investigate crate', 'Scaving', () => {
                    s.scaving = 7;
                    s.adpos = 0;
                    s.music = 1;
                    s.break = true;
                    s.looted = false;
                  });
                }
                text(' ');
                if (s.combat === 15 || s.combat === 4) {
                  link('Continue', 'Kasey', () => {
                    s.music = 1;
                    s.break = true;
                  });
                }
                text(' ');
                if (s.combat === 16 || s.combat === 1 || s.combat === 136) {
                  link('Continue', 'Marston', () => {
                    s.music = 1;
                    s.break = true;
                  });
                }
                text(' ');
                if (s.combat === 17) {
                  link('Continue', 'Whitehaven', () => {
                    s.music = 1;
                    s.break = true;
                  });
                }
                text('  ');
                if (s.combat === 43) {
                  text('  ');
                  if (s.defeated !== true && s.raanaAmbushVictoryProcessed !== true) {
                    text(' ');
                    if (s.raanaAmbushPenaltyDay !== s.days) {
                      text(' ');
                      s.raanaAmbushPenaltyDay = s.days;
                      text(' ');
                      s.raanaAmbushDailyPenalty = 0;
                      text(' ');
                    }
                    text(' ');
                    if (s.raanaAmbushDailyPenalty === undefined) {
                      s.raanaAmbushDailyPenalty = 0;
                    }
                    text(' ');
                    s.raanaAmbushDailyPenalty += 10;
                    text(' ');
                    s.raanaAmbushVictoryProcessed = true;
                    text(' ');
                  }
                  text(' ');
                  action('Continue', () => {
                    text(' ');
                    t.raanaDest = s.raanaAmbushDestination;
                    text(' ');
                    s.wopos = s.raanaAmbushDestinationWopos;
                    text(' ');
                    s.raanaAmbushBypass = true;
                    text(' ');
                    delete s.raanaAmbushActive;
                    text(' ');
                    delete s.amb;
                    text(' ');
                    s.defeated = false;
                    text(' ');
                    s.looted = false;
                    text(' ');
                    s.music = 1;
                    text(' ');
                    s.break = true;
                    text(' ');
                    goto(t.raanaDest);
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat >= 51 && s.combat <= 54) {
                  link('Cancel walk', 'Home', () => {
                    s.break = true;
                    s.music = 1;
                    s.looted = false;
                  });
                }
                text(' ');
                if (s.combat === 55) {
                  link('Continue', 'QuestRoom', () => {
                    s.disp_walton = 33;
                    s.music = 1;
                    s.break = true;
                    s.looted = false;
                  });
                }
                text(' ');
                if (s.combat === 56 && s.speloot === 0) {
                  link('Continue', 'QuestRoom', () => {
                    s.disp_walton = 37;
                    s.combat = 0;
                    s.action = 0;
                    s.looted = false;
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 57) {
                  link('Leave', 'West', () => {
                    s.music = 1;
                    s.break = true;
                    s.looted = false;
                  });
                }
                text(' ');
                if (s.combat === 58 && s.ownpentacle >= 1) {
                  link('Continue', 'QuestRoom', () => {
                    s.music = 1;
                    s.break = true;
                    s.action = 5;
                    s.looted = false;
                  });
                }
                text(' ');
                if (s.combat === 59 || s.combat === 61) {
                  link('Leave', 'Docks', () => {
                    s.music = 1;
                    s.break = true;
                    s.looted = false;
                  });
                }
                text(' ');
                if (s.combat === 60 && s.ownpaper >= 1) {
                  link('Continue', 'QuestRoom', () => {
                    s.music = 1;
                    s.break = true;
                    s.disp_kym = 12;
                    s.action = 0;
                    s.troop_cyk -= 1;
                    s.looted = false;
                  });
                }
                text(' ');
                if (s.combat === 62) {
                  link('Continue', 'QuestRoom', () => {
                    s.music = 1;
                    s.break = true;
                    s.action1 = true;
                    s.action2 = false;
                    s.questgo = 11;
                  });
                }
                text(' ');
                if (s.combat >= 65 && s.combat <= 69) {
                  link('Continue', 'Marston', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat >= 70 && s.combat <= 79) {
                  link('Continue', 'Stokke', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat !== 84) {
                  text(' ');
                  if (s.combat >= 80 && s.combat <= 89) {
                    link('Continue', 'Watery', () => {
                      s.break = true;
                      s.music = 2;
                    });
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.wateryspec4 === 2) {
                    link('Continue', 'Watery', () => {
                      s.break = true;
                      s.music = 2;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.combat >= 90 && s.combat <= 91) {
                  link('Continue', 'Docks', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat >= 92 && s.combat <= 94) {
                  link('Continue', 'RaanaLaraRedhavenV1697', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat >= 95 && s.combat <= 104) {
                  link('Continue', 'Kasey', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 105) {
                  link('Continue', 'Scaving', () => {
                    s.music = 5;
                    s.break = true;
                    s.adpos = 8;
                  });
                }
                text(' ');
                if (s.combat === 107) {
                  link('Continue', 'Barrow', () => {
                    s.break = true;
                    s.music = 13;
                  });
                }
                text(' ');
                if (s.combat === 106 || s.combat === 108 || s.combat === 111) {
                  link('Continue', 'Pond', () => {
                    s.break = true;
                    s.music = 13;
                  });
                }
                text(' ');
                if (s.combat === 109 || s.combat === 155) {
                  link('Continue', 'Kasey', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 110 || s.combat === 137) {
                  link('Continue', 'Stokke', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 112) {
                  link('Continue', 'Hamilton', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 113) {
                  link('Continue', 'QuestRoom', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 114) {
                  link('Continue', 'Darkmere', () => {
                    s.break = true;
                    s.music = 13;
                  });
                }
                text(' ');
                if (s.combat === 115) {
                  link('Continue', 'ScavOut', () => {
                    s.break = true;
                    s.music = 13;
                    s.adpos = 1;
                  });
                }
                text('  ');
                if (s.combat >= 44 && s.combat <= 47) {
                  text(' ');
                  if (s.combat === 47 && s.action === 99) {
                    text(' ');
                    setup.raanaLaraFinalizeVictoryV1670();
                    text(' ');
                    link('Continue', 'RaanaNeighborAfterBoss', () => {
                      s.break = true;
                      s.music = 1;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Continue', 'Red', () => {
                      s.break = true;
                      s.music = 1;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.combat === 48) {
                  text(' ');
                  if (setup.raanaNeighborGuardCaptainV1600() !== null) {
                    text(' ');
                    link('Continue', 'RaanaNeighborCaptainReport', () => {
                      s.break = true;
                      s.music = 1;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Continue', 'Red', () => {
                      s.break = true;
                      s.music = 1;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.combat >= 116 && s.combat <= 118) {
                  text(' ');
                  link('Continue', 'Corazon', () => {
                    s.break = true;
                    s.music = 13;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 119) {
                  text(' ');
                  link('Continue', 'ScavOut', () => {
                    s.break = true;
                    s.music = 13;
                    s.scaving = 24;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 120 || s.combat === 121) {
                  text(' ');
                  el('span', { id: 'raana-lara-continue-v16102' }, () => {
                    include('RaanaLaraContinueV16102');
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 124) {
                  text(' ');
                  link('Continue', 'ScavOut', () => {
                    s.cat_beast = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 122 || s.combat === 123) {
                  text(' ');
                  link('Continue', 'Maps', () => {
                    s.break = true;
                    s.music = 13;
                    s.wopos = 120;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 125) {
                  text(' ');
                  link('Continue', 'QuestRoom', () => {
                    s.music = 1;
                    s.lovfight = 1;
                    s.inside = true;
                    s.goin = false;
                    s.goout = false;
                    s.break = false;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 126) {
                  text(' ');
                  link('Continue', 'QuestRoom', () => {
                    s.music = 1;
                    s.action4 = false;
                    s.adpos = 0;
                    s.quest_lovi = 13;
                    s.inside = true;
                    s.goin = false;
                    s.goout = false;
                    s.break = false;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 127 && s.ownholicron !== undefined) {
                  text(' ');
                  link('Continue', 'Maps', () => {
                    s.music = 13;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat >= 128 && s.combat <= 130) {
                  text(' ');
                  link('Continue', 'Maps', () => {
                    s.music = 13;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 131) {
                  text(' ');
                  link('Continue', 'Scaving', () => {
                    s.music = 1;
                    s.break = true;
                    s.quest_tut = 6;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 132 || s.combat === 133) {
                  text(' ');
                  link('Continue', 'RanEngine', () => {
                    s.music = 1;
                    s.break = true;
                    s.action10 = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 134) {
                  text(' ');
                  link('Continue', 'ScavOut', () => {
                    s.music = 1;
                    s.break = true;
                    s.scaving = 49;
                    s.quest_ms = 4;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 135) {
                  text(' ');
                  link('Continue', 'Scaving', () => {
                    s.music = 15;
                    s.break = true;
                    s.scaving = 55;
                    s.adpos = 7;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 138) {
                  text(' ');
                  action('Continue', () => {
                    text(' ');
                    if (s.wopos === 3) {
                      goto('Red');
                    }
                    text(' ');
                    if (s.wopos === 10) {
                      goto('West');
                    }
                    text(' ');
                    if (s.wopos === 20) {
                      goto('Hamilton');
                    }
                    text(' ');
                    if (s.wopos === 30) {
                      goto('Whitehaven');
                    }
                    text(' ');
                    if (s.wopos === 40) {
                      goto('Crows');
                    }
                    text(' ');
                    if (s.wopos === 58 || s.wopos === 59) {
                      goto('Swamps');
                    }
                    text(' ');
                    if (s.wopos === 60) {
                      goto('Watery');
                    }
                    text(' ');
                    if (s.wopos === 65) {
                      goto('Marston');
                    }
                    text(' ');
                    if (s.wopos === 70) {
                      goto('Stokke');
                    }
                    text(' ');
                    if (s.wopos === 75) {
                      goto('Kasey');
                    }
                    text(' ');
                    s.justgotamb = true;
                    text(' ');
                    s.music = 1;
                    text(' ');
                    s.break = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat >= 139 && s.combat <= 144) {
                  text(' ');
                  link('Continue', 'Swamps', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 145) {
                  text(' ');
                  link('Continue', 'Carozza', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 146) {
                  text(' ');
                  link('Continue', 'Raikan', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 147) {
                  text(' ');
                  link('Continue', 'MScaving', () => {
                    s.music = 1;
                    s.break = true;
                    s.adpos = 7;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 148) {
                  text(' ');
                  link('Continue', 'MScaving', () => {
                    s.music = 5;
                    s.break = true;
                    s.quest_mai = 5;
                    s.adpos = 7;
                    s.scifight = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 149) {
                  text(' ');
                  link('Continue', 'Crystal', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 150 || s.combat === 151) {
                  text(' ');
                  link('Continue', 'Maps', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 152 || s.combat === 153 || s.combat === 156) {
                  text(' ');
                  link('Continue', 'Swamps', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 154) {
                  text(' ');
                  link('Continue', 'Maps', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 157) {
                  text(' ');
                  link('Continue', 'Stokke', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 158) {
                  text(' ');
                  link('Continue', 'ScavOut', () => {
                    s.music = 7;
                    s.break = true;
                    s.adpos = 8;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 159) {
                  text(' ');
                  link('Continue', 'ScavOut', () => {
                    s.music = 7;
                    s.break = true;
                    s.adpos = 14;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 160) {
                  text(' ');
                  link('Continue', 'Procoms', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 161) {
                  text(' ');
                  link('Continue', 'MScaving', () => {
                    s.music = 1;
                    s.break = true;
                    s.adpos = 3;
                    s.mscaving = 27;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 162 || s.combat === 163 || s.combat === 166) {
                  text(' ');
                  link('Continue', 'Reds', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 164) {
                  text(' ');
                  link('Continue', 'MScaving', () => {
                    s.music = 1;
                    s.break = true;
                    s.scrapplace = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 165) {
                  text(' ');
                  link('Continue', s.passae, () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 167) {
                  text(' ');
                  link('Continue', 'Watery', () => {
                    s.music = 1;
                    s.break = true;
                    s.truls = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 168) {
                  link('Continue', 'Kasey', () => {
                    s.break = true;
                    s.music = 1;
                    s.cassius = 1;
                  });
                }
                text(' ');
                if (s.combat === 169) {
                  link('Continue', 'Docks', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 171) {
                  text(' ');
                  include('GirlCheck');
                  text(' ');
                  if (t.skyehere === true) {
                    text(' ');
                    link('Continue', 'MScaving', () => {
                      s.break = true;
                      s.music = 1;
                      s.mscaving = 41;
                      s.adpos = 3;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Continue...', 'Darkmere', () => {
                      s.break = true;
                      s.music = 1;
                      s.quest_skye = 99;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.combat === 172) {
                  link('Continue', 'Barrow', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 174) {
                  link('Continue', 'MScaving', () => {
                    s.break = true;
                    s.music = 5;
                    s.adpos = 5;
                  });
                }
                text(' ');
                if (s.combat === 175 && s.pallen === 1) {
                  link('Continue', 'MScaving', () => {
                    s.break = true;
                    s.music = 1;
                    s.adpos = 3;
                  });
                }
                text(' ');
                if (s.combat === 175 && s.pallen >= 2 && s.pallen <= 5) {
                  link('Continue', 'Palace', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 175 && s.pallen === 6) {
                  link('Continue', 'MScaving', () => {
                    s.mscaving = 54;
                    s.adpos = 4;
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 175 && s.pallen === 7) {
                  link('Continue', 'MScaving', () => {
                    s.mscaving = 54;
                    s.adpos = 5;
                    s.break = true;
                    s.music = 1;
                    s.adpos2 = 0;
                  });
                }
                text(' ');
                if (s.combat === 175 && s.pallen === 8) {
                  link('Continue', 'MScaving', () => {
                    s.break = true;
                    s.music = 1;
                    s.adpos = 9;
                  });
                }
                text(' ');
                if (s.combat === 170 && s.msfight <= 3) {
                  link('Continue', 'MSmap', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 175 && s.pallen === 9) {
                  link('Continue', 'MSmap', () => {
                    s.break = true;
                    s.music = 18;
                  });
                }
                text(' ');
                if (s.combat === 175 && s.pallen === 10) {
                  link('Continue', 'MScaving', () => {
                    s.break = true;
                    s.music = 1;
                    s.mscaving = 61;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                }
                text(' ');
                if (s.combat === 177) {
                  link('Continue', 'Corazon', () => {
                    s.break = true;
                    s.music = 13;
                  });
                }
                text(' ');
                if (s.combat === 178) {
                  link('Continue', 'Procoms', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 179) {
                  text(' ');
                  if (s.avefight <= 2) {
                    text(' ');
                    link('Continue', 'Maps', () => {
                      s.break = true;
                      s.music = 13;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Continue', 'MScaving', () => {
                      s.break = true;
                      s.music = 13;
                      s.mscaving = 67;
                      s.adpos = 0;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.combat === 180) {
                  link('Continue', 'MScaving', () => {
                    s.break = true;
                    s.music = 5;
                    s.adpos = 8;
                  });
                }
                text(' ');
                if (s.combat === 181) {
                  link('Continue to Eryn Hill', 'Maps', () => {
                    s.break = true;
                    s.music = 13;
                    s.wopos = 150;
                  });
                }
                text(' ');
                if (s.combat === 182) {
                  text(' ');
                  if (s.wopos === 150) {
                    text(' ');
                    link('Continue', 'Maps', () => {
                      s.break = true;
                      s.music = 13;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.combat === 183 || s.combat === 184) {
                  link('Continue', 'MScaving', () => {
                    s.break = true;
                    s.music = 5;
                    s.adpos = 8;
                  });
                }
                text(' ');
                if (s.combat === 188 && s.watchfinal !== true) {
                  link('Continue', 'M2Scaving', () => {
                    s.break = true;
                    s.music = 1;
                    s.adpos = 0;
                    s.quest_guard = 1;
                  });
                }
                text(' ');
                if (s.combat === 188 && s.watchfinal === true) {
                  link('Continue', 'M2Scaving', () => {
                    s.break = true;
                    s.music = 5;
                    s.quest_guard = 2;
                  });
                }
                text(' ');
                if (s.combat === 192) {
                  link('Continue', 'M2Scaving', () => {
                    s.m2scaving = 40;
                    s.break = true;
                    s.music = 1;
                    s.quest_space = 4;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.defeated === true && s.checkin === 1 && t.nogo !== true) {
                text(' ');
                delete s.checkgroup;
                text(' ');
                include('CheckOut');
                text(' ');
                t.alles = true;
                text(' ');
                if (s.combat === 40 || s.combat === 42 || s.combat === 18 || s.combat === 13 || s.combat === 19) {
                  link('Continue', 'Red', () => {
                    s.defeated = false;
                    s.music = 1;
                    s.break = true;
                  });
                }
                text(' ');
                if (s.combat === 41 || s.combat === 11) {
                  link('Continue', 'West', () => {
                    s.defeated = false;
                    s.break = true;
                    s.music = 1;
                    s.looted = false;
                  });
                }
                text(' ');
                if (s.combat === 2) {
                  link('Continue', 'Stokke', () => {
                    s.break = true;
                    s.music = 1;
                    s.stokkespec4 = 6;
                  });
                }
                text(' ');
                if (s.combat === 5) {
                  link('Continue', 'Red', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 9) {
                  link('Continue', 'QuestRoom', () => {
                    s.action3 = true;
                    s.defeated = false;
                    s.specialcombat = false;
                    s.action5 = false;
                    s.looted = false;
                    s.music = 5;
                    s.break = true;
                  });
                }
                text(' ');
                if (s.combat === 10) {
                  link('Continue', 'Whitehaven', () => {
                    s.music = 1;
                    s.break = true;
                  });
                }
                text(' ');
                if (s.combat === 14) {
                  link('Continue', 'Marston', () => {
                    s.defeated = false;
                    s.looted = false;
                    s.music = 1;
                    s.break = true;
                  });
                }
                text(' ');
                if (s.combat === 15 || s.combat === 4) {
                  link('Continue', 'Kasey', () => {
                    s.defeated = false;
                    s.looted = false;
                    s.music = 1;
                    s.break = true;
                  });
                }
                text(' ');
                if (s.combat === 16 || s.combat === 1 || s.combat === 136) {
                  link('Continue', 'Marston', () => {
                    s.defeated = false;
                    s.looted = false;
                    s.music = 1;
                    s.break = true;
                  });
                }
                text(' ');
                if (s.combat === 17) {
                  link('Continue', 'Whitehaven', () => {
                    s.defeated = false;
                    s.looted = false;
                    s.music = 1;
                    s.break = true;
                  });
                }
                text('  ');
                if (s.combat === 43) {
                  text('  ');
                  if (s.defeated !== true && s.raanaAmbushVictoryProcessed !== true) {
                    text(' ');
                    if (s.raanaAmbushPenaltyDay !== s.days) {
                      text(' ');
                      s.raanaAmbushPenaltyDay = s.days;
                      text(' ');
                      s.raanaAmbushDailyPenalty = 0;
                      text(' ');
                    }
                    text(' ');
                    if (s.raanaAmbushDailyPenalty === undefined) {
                      s.raanaAmbushDailyPenalty = 0;
                    }
                    text(' ');
                    s.raanaAmbushDailyPenalty += 10;
                    text(' ');
                    s.raanaAmbushVictoryProcessed = true;
                    text(' ');
                  }
                  text(' ');
                  action('Continue', () => {
                    text(' ');
                    t.raanaDest = s.raanaAmbushDestination;
                    text(' ');
                    s.wopos = s.raanaAmbushDestinationWopos;
                    text(' ');
                    s.raanaAmbushBypass = true;
                    text(' ');
                    delete s.raanaAmbushActive;
                    text(' ');
                    delete s.amb;
                    text(' ');
                    s.defeated = false;
                    text(' ');
                    s.looted = false;
                    text(' ');
                    s.music = 1;
                    text(' ');
                    s.break = true;
                    text(' ');
                    goto(t.raanaDest);
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat >= 51 && s.combat <= 54) {
                  link('Cancel walk', 'Home', () => {
                    s.defeated = false;
                    s.looted = false;
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 55) {
                  link('Leave building', 'West', () => {
                    s.disp_walton = 34;
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 56) {
                  link('Leave building', 'Whitehaven', () => {
                    s.disp_walton = 101;
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 57) {
                  link('Leave', 'West', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 58) {
                  link('Continue', 'Crows', () => {
                    s.music = 1;
                    s.break = true;
                  });
                }
                text(' ');
                if (s.combat === 59 || s.combat === 61) {
                  link('Leave', 'Docks', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 60 || s.combat === 168) {
                  link('Leave', 'Watery', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 62) {
                  link('Pull back', 'Docks', () => {
                    s.music = 1;
                    s.break = true;
                  });
                }
                text(' ');
                if (s.combat >= 65 && s.combat <= 69) {
                  link('Withdraw', 'Marston', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat >= 70 && s.combat <= 79) {
                  link('Continue', 'Stokke', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat >= 80 && s.combat <= 89) {
                  link('Continue', 'Watery', () => {
                    s.break = true;
                    s.music = 2;
                  });
                }
                text(' ');
                if (s.combat >= 90 && s.combat <= 91) {
                  link('Continue', 'Docks', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat >= 92 && s.combat <= 94) {
                  link('Continue', 'RaanaLaraRedhavenV1697', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat >= 95 && s.combat <= 104) {
                  link('Continue', 'Kasey', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 105) {
                  link('Continue', 'Scaving', () => {
                    s.music = 5;
                    s.break = true;
                    s.adpos = 8;
                    s.abwon = true;
                  });
                }
                text(' ');
                if (s.combat === 107 || s.combat === 172) {
                  link('Continue', 'Barrow', () => {
                    s.break = true;
                    s.music = 13;
                  });
                }
                text(' ');
                if (s.combat === 106 || s.combat === 108 || s.combat === 111) {
                  link('Continue', 'Pond', () => {
                    s.break = true;
                    s.music = 13;
                  });
                }
                text(' ');
                if (s.combat === 109 || s.combat === 155) {
                  link('Continue', 'Kasey', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 110 || s.combat === 137) {
                  link('Continue', 'Stokke', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 112) {
                  link('Continue', 'Hamilton', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 113) {
                  link('Continue', 'QuestRoom', () => {
                    s.break = true;
                    s.music = 1;
                    s.action9 = true;
                  });
                }
                text(' ');
                if (s.combat === 114 || s.combat === 171) {
                  link('Continue', 'Darkmere', () => {
                    s.break = true;
                    s.music = 13;
                  });
                }
                text(' ');
                if (s.combat === 115) {
                  link('Continue', 'Corazon', () => {
                    s.break = true;
                    s.music = 13;
                  });
                }
                text(' ');
                if (s.combat >= 44 && s.combat <= 48 && t.gameover !== true) {
                  text(' ');
                  link('Continue', 'Red', () => {
                    s.defeated = false;
                    s.looted = false;
                    s.break = true;
                    s.music = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat >= 116 && s.combat <= 119) {
                  text(' ');
                  link('Continue', 'Corazon', () => {
                    s.break = true;
                    s.music = 13;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 120 || s.combat === 121 || s.combat === 124) {
                  text(' ');
                  link('Continue', 'Maps', () => {
                    s.break = true;
                    s.music = 13;
                    s.wopos = 115;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 122 || s.combat === 123) {
                  text(' ');
                  link('Continue', 'Maps', () => {
                    s.break = true;
                    s.music = 13;
                    s.wopos = 120;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 125) {
                  text(' ');
                  link('Continue', 'QuestRoom', () => {
                    s.music = 1;
                    s.lovfight = 0;
                    s.inside = true;
                    s.goin = false;
                    s.goout = false;
                    s.break = false;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 126) {
                  text(' ');
                  link('Continue', 'QuestRoom', () => {
                    s.music = 1;
                    s.quest_lovi = 16;
                    s.goin = true;
                    s.inside = true;
                    s.goin = false;
                    s.goout = false;
                    s.break = false;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat >= 127 && s.combat <= 130) {
                  text(' ');
                  link('Continue', 'Maps', () => {
                    s.music = 13;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 131) {
                  text(' ');
                  link('Continue', 'Scaving', () => {
                    s.music = 1;
                    s.break = true;
                    s.quest_tut = 7;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 132 || s.combat === 133) {
                  text(' ');
                  link('Continue', 'RanEngine', () => {
                    s.music = 1;
                    s.break = true;
                    s.action10 = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 134) {
                  text(' ');
                  link('Continue', 'ScavOut', () => {
                    s.music = 1;
                    s.break = true;
                    s.scaving = 49;
                    s.quest_ms = 7;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 135) {
                  text(' ');
                  link('Continue', 'Scaving', () => {
                    s.music = 15;
                    s.break = true;
                    s.scaving = 55;
                    s.quest_aim = 99;
                    s.adpos = 12;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 138) {
                  text(' ');
                  action('Continue', () => {
                    text(' ');
                    if (s.wopos === 3) {
                      goto('Red');
                    }
                    text(' ');
                    if (s.wopos === 10) {
                      goto('West');
                    }
                    text(' ');
                    if (s.wopos === 20) {
                      goto('Hamilton');
                    }
                    text(' ');
                    if (s.wopos === 30) {
                      goto('Whitehaven');
                    }
                    text(' ');
                    if (s.wopos === 40) {
                      goto('Crows');
                    }
                    text(' ');
                    if (s.wopos === 58 || s.wopos === 59) {
                      goto('Swamps');
                    }
                    text(' ');
                    if (s.wopos === 60) {
                      goto('Watery');
                    }
                    text(' ');
                    if (s.wopos === 65) {
                      goto('Marston');
                    }
                    text(' ');
                    if (s.wopos === 70) {
                      goto('Stokke');
                    }
                    text(' ');
                    if (s.wopos === 75) {
                      goto('Kasey');
                    }
                    text(' ');
                    s.justgotamb = true;
                    text(' ');
                    s.music = 1;
                    text(' ');
                    s.break = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat >= 139 && s.combat <= 144) {
                  text(' ');
                  link('Continue', 'Swamps', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 146) {
                  text(' ');
                  link('Continue', 'Raikan', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 150 || s.combat === 151) {
                  text(' ');
                  link('Continue', 'Maps', () => {
                    s.music = 1;
                    s.break = true;
                    s.wopos = 135;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 152 || s.combat === 153 || s.combat === 156) {
                  text(' ');
                  link('Continue', 'Swamps', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 154) {
                  text(' ');
                  link('Continue', 'Maps', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 160) {
                  text(' ');
                  link('Continue', 'Procoms', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 162 || s.combat === 163 || s.combat === 164 || s.combat === 166) {
                  text(' ');
                  link('Continue', 'Reds', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 165) {
                  text(' ');
                  link('Continue', s.passae, () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 167) {
                  text(' ');
                  link('Continue', 'Watery', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 169) {
                  link('Continue', 'Docks', () => {
                    s.break = true;
                    s.music = 1;
                    s.tuner = 99;
                  });
                }
                text(' ');
                if (s.combat === 177) {
                  link('Continue', 'Corazon', () => {
                    s.break = true;
                    s.music = 13;
                  });
                }
                text(' ');
                if (s.combat === 178) {
                  link('Continue', 'Procoms', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 179) {
                  link('Continue', 'Maps', () => {
                    s.break = true;
                    s.music = 13;
                  });
                }
                text(' ');
                if (s.combat === 181) {
                  link('Continue to Eryn Hill', 'Maps', () => {
                    s.break = true;
                    s.music = 13;
                    s.wopos = 150;
                  });
                }
                text(' ');
                if (s.combat === 182) {
                  text(' ');
                  if (s.wopos === 150) {
                    text(' ');
                    link('Continue', 'Maps', () => {
                      s.break = true;
                      s.music = 13;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.combat === 188 && s.watchfinal !== true) {
                  link('Continue', 'Swamps', () => {
                    s.break = true;
                    s.music = 13;
                  });
                }
                text(' ');
                if (s.combat === 188 && s.watchfinal === true) {
                  link('Continue', 'Swamps', () => {
                    s.break = true;
                    s.music = 13;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.inarena === true && s.checkgroup === true) {
                delete s.checkgroup;
              }
              text(' ');
              if (s.action === 101 && s.checkin === 1 && s.checkgroup === undefined && t.nogo !== true) {
                link('Continue', 'Arena', () => {
                  s.arenafights += 1;
                  s.fightend = 1;
                  s.action = 1;
                  s.defeated = false;
                });
              }
              text(' ');
              if (
                s.inarena === true &&
                s.defeated === true &&
                s.checkin === 1 &&
                s.checkgroup === undefined &&
                t.nogo !== true
              ) {
                link('Continue', 'Arena', () => {
                  s.arenafights += 1;
                  s.fightend = 0;
                  s.action = 1;
                  s.defeated = false;
                });
              }
              text('  ');
              if (t.alles === true) {
                text(' ');
                if (s.combat === 185) {
                  link('Continue', 'Watery', () => {
                    s.break = true;
                    s.music = 1;
                  });
                }
                text(' ');
                if (s.combat === 186) {
                  link('Continue', 'Maps', () => {
                    s.break = true;
                    s.music = 13;
                  });
                }
                text(' ');
                if (s.combat === 187) {
                  link('Continue', 'M2Scaving', () => {
                    s.break = true;
                    s.music = 1;
                    s.m2scaving = 11;
                    s.adpos = 0;
                  });
                }
                text(' ');
                if (s.combat === 189) {
                  link('Continue', 'M2Scaving', () => {
                    s.break = true;
                    s.music = 5;
                    s.adpos = 29;
                    s.looted = false;
                  });
                }
                text(' ');
                if (s.combat === 190) {
                  text(' ');
                  link('Continue', s.passae, () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text('  ');
                if (s.combat === 193) {
                  text(' ');
                  if (s.quest_armand === 13) {
                    text(' ');
                    if (s.tookmasters === true) {
                      text(' ');
                      link('Continue', 'Maps', () => {
                        s.break = true;
                        s.music = 13;
                      });
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    link('Continue', 'Maps', () => {
                      s.break = true;
                      s.music = 13;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text('  ');
                if (s.combat === 191 && s.newen >= 4 && s.newen <= 20) {
                  text(' ');
                  t.blocknew = true;
                  text(' ');
                }
                text('  ');
                if (s.combat === 194) {
                  text(' ');
                  if (s.quest_ellen <= 4) {
                    text(' ');
                    link('Continue', 'Procoms', () => {
                      s.break = true;
                      s.music = 5;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.quest_ellen >= 5) {
                    text(' ');
                    if (s.tookellen === true) {
                      text(' ');
                      link('Continue', 'Procoms', () => {
                        s.break = true;
                        s.music = 1;
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text('   ');
                if (s.combat === 195) {
                  text(' ');
                  if (s.defeated === true) {
                    text(' ');
                    link('Continue', 'M3Scaving', () => {
                      s.break = true;
                      s.music = 5;
                      s.adpos5 = 1;
                      s.adpos = 6;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Continue', 'M3Scaving', () => {
                      s.break = true;
                      s.music = 5;
                      s.adpos = 6;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.combat === 196 && s.ownsnakeletter === true) {
                  text(' ');
                  link('Continue', 'M3Scaving', () => {
                    s.music = 1;
                    s.break = true;
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 197 && s.gritterpirate === undefined) {
                  text(' ');
                  link('Continue', 'NRiver', () => {
                    s.break = true;
                    s.music = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.combat === 197 && s.gritterpirate >= -99) {
                  text(' ');
                  link('Continue', 'M4Scaving', () => {
                    s.break = true;
                    s.music = 1;
                    s.adpos = 2;
                    s.m4scaving = 16;
                  });
                  text(' ');
                }
                text('  ');
                if (s.combat === 199) {
                  text(' ');
                  if (s.neen === 1 || s.neen === 2) {
                    text(' ');
                    link('Continue', 'M3Scaving', () => {
                      s.break = true;
                      s.music = 15;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.neen === 3) {
                    text(' ');
                    link('Continue', 'M3Scaving', () => {
                      s.break = true;
                      s.music = 5;
                      s.adpos = 2;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.neen === 4) {
                    text(' ');
                    link('Continue', 'M3Scaving', () => {
                      s.break = true;
                      s.music = 5;
                      s.adpos = 4;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.neen >= 5 && s.neen <= 9) {
                    text(' ');
                    link('Continue', 'Palace', () => {
                      s.break = true;
                      s.music = 1;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 10) {
                    text(' ');
                    link('Continue', 'M3Scaving', () => {
                      s.break = true;
                      s.music = 1;
                      s.adpos = 2;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 11) {
                    text(' ');
                    link('Continue', 'Stokke', () => {
                      s.break = true;
                      s.music = 1;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 12) {
                    text(' ');
                    link('Continue', 'M3Scaving', () => {
                      s.break = true;
                      s.music = 1;
                      s.m3scaving = 42;
                      s.adpos = 0;
                      s.adpos2 = 0;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 13 || s.neen === 14) {
                    text(' ');
                    link('Continue', 'Maps', () => {
                      s.break = true;
                      s.music = 13;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 15) {
                    text(' ');
                    link('Continue', 'Docks', () => {
                      s.break = true;
                      s.music = 1;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 16) {
                    text(' ');
                    link('Continue', 'M3Scaving', () => {
                      s.break = true;
                      s.music = 5;
                      s.adpos = 6;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 17) {
                    text(' ');
                    if (s.defeated === true) {
                      text(' ');
                      link('Continue', 'Arvannis', () => {
                        s.break = true;
                        s.music = 13;
                      });
                      text(' ');
                    } else {
                      text(' ');
                      link('Continue', 'M3Scaving', () => {
                        s.break = true;
                        s.music = 5;
                        s.adpos = 3;
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.neen >= 18 && s.neen <= 20) {
                    text(' ');
                    link('Continue', 'Maps', () => {
                      s.break = true;
                      s.music = 13;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 21) {
                    text(' ');
                    link('Continue', 'M3Scaving', () => {
                      s.break = true;
                      s.music = 5;
                      s.adpos = 5;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 22) {
                    text(' ');
                    if (s.defeated === true) {
                      text(' ');
                      link('Continue', 'Maps', () => {
                        s.break = true;
                        s.music = 13;
                      });
                      text(' ');
                    } else {
                      text(' ');
                      link('Continue', 'M3Scaving', () => {
                        s.break = true;
                        s.music = 5;
                        s.adpos = 1;
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 23) {
                    text(' ');
                    if (s.defeated !== true) {
                      text(' ');
                      link('Continue', 'Crystal', () => {
                        s.break = true;
                        s.music = 1;
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 24) {
                    text(' ');
                    link('Continue', 'Arvannis', () => {
                      s.break = true;
                      s.music = 1;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 25) {
                    text(' ');
                    if (s.defeated !== true) {
                      text(' ');
                      link('Continue', 'M4Scaving', () => {
                        s.break = true;
                        s.music = 1;
                        s.adpos = 7;
                        s.m4scaving = 3;
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 26) {
                    text(' ');
                    if (s.defeated === true) {
                      text(' ');
                      link('Continue', 'M4Scaving', () => {
                        s.break = true;
                        s.music = 5;
                        s.adpos = 15;
                      });
                      text(' ');
                    } else {
                      text(' ');
                      link('Continue', 'M4Scaving', () => {
                        s.break = true;
                        s.music = 1;
                        s.adpos = 3;
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.neen === 27 || s.neen === 28 || s.neen === 29) {
                    text(' ');
                    link('Continue', 'Aes', () => {
                      s.break = true;
                      s.music = 1;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.neen >= 31 && s.neen <= 50) {
                    text(' ');
                    link('Continue', s.huntpass, () => {
                      s.music = 13;
                      s.break = true;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                el('div', { class: 'ul' }, () => {
                  if (s.newen !== 4 && s.newen !== 5 && t.blocknew === undefined) {
                    text(' ');
                    if (s.combat === 191 && t.blockcheck === undefined) {
                      text(' ');
                      if (s.wopos >= 100) {
                        text(' ');
                        link('Continue', s.passae, () => {
                          s.music = 13;
                          s.break = true;
                        });
                        text(' ');
                      } else {
                        text(' ');
                        link('Continue', s.passae, () => {
                          s.music = 1;
                          s.break = true;
                        });
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.combat === 191 && (s.newen === 4 || s.newen === 5)) {
                    text(' ');
                    link('Continue', 'M2Scaving', () => {
                      s.music = 5;
                      s.break = true;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.combat === 191 && s.newen >= 10 && s.newen <= 20) {
                    text(' ');
                    link('Continue', 'RanEngine', () => {
                      s.music = 13;
                      s.break = true;
                      s.return = s.rempass;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.combat === 199 && s.neen === 51) {
                    text(' ');
                    link('Continue', 'Marston', () => {
                      s.music = 1;
                      s.break = true;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.combat === 199 && s.neen === 52) {
                    text(' ');
                    link('Continue', 'Stokke', () => {
                      s.music = 1;
                      s.break = true;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.combat === 199 && s.neen === 53 && s.action !== 100) {
                    text(' ');
                    link('Continue', 'M4Scaving', () => {
                      s.music = 13;
                      s.break = true;
                      s.adpos = 12;
                      s.m4scaving = 18;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.combat === 199 && s.neen === 54 && s.action !== 100) {
                    text(' ');
                    link('Continue', 'M4Scaving', () => {
                      s.music = 5;
                      s.break = true;
                      s.adpos = 8;
                      s.m4scaving = 20;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.combat === 199 && s.neen === 55 && s.action !== 100) {
                    text(' ');
                    link('Continue', 'M4Scaving', () => {
                      s.music = 13;
                      s.break = true;
                      s.adpos = 10;
                      s.m4scaving = 21;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.combat === 199 && s.neen === 56 && s.action !== 100) {
                    text(' ');
                    link('Continue', 'M4Scaving', () => {
                      s.music = 13;
                      s.break = true;
                      s.adpos = 2;
                      s.m4scaving = 23;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.combat === 199 && s.neen === 57 && s.action !== 100) {
                    text(' ');
                    link('Continue', 'M4Scaving', () => {
                      s.music = 5;
                      s.break = true;
                      s.adpos = 10;
                      s.m4scaving = 24;
                    });
                    text(' ');
                  }
                  text('  ');
                  if (s.combat === 199 && s.neen === 60) {
                    text(' ');
                    if (s.action === 100) {
                      text(' ');
                      link('Continue', 'Maps', () => {
                        s.music = 13;
                        s.break = true;
                      });
                      text(' ');
                    } else {
                      text(' ');
                      link('Continue', 'M4Scaving', () => {
                        s.music = 13;
                        s.break = true;
                        s.adpos = 1;
                        s.m4scaving = 38;
                        s.eventblock = true;
                        s.comesfromraid = true;
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                });
              }
            });
            el('div', { class: 'alt3' }, () => {
              if (s.action2 !== true) {
                el('div', { class: 'interactbox' }, () => {
                  for (t.bat of values(s.npc)) {
                    text(' ');
                    if (t.bat.dayblock === 999) {
                      text(' ');
                      if (t.bat.actnpc === s.cs1_actnpc) {
                        t.bat1 = t.bat.battles;
                      }
                      text(' ');
                      if (t.bat.actnpc === s.cs2_actnpc) {
                        t.bat2 = t.bat.battles;
                      }
                      text(' ');
                      if (t.bat.actnpc === s.cs3_actnpc) {
                        t.bat3 = t.bat.battles;
                      }
                      text(' ');
                      if (t.bat.actnpc === s.cs4_actnpc) {
                        t.bat4 = t.bat.battles;
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  el('center', {}, () => {
                    html('<div class="tex10px"><br></div>');
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'resholderbig' }, () => {
                        html('<strong>COMBATANTS</strong><br>');
                        el('div', { class: 'left padd40left' }, () => {
                          el('strong', {}, () => {
                            show(s.pcFirstName, '$pcFirstName');
                            text(':');
                          });
                          html('<br>');
                          if (s.cslot1 >= 0) {
                            el('strong', {}, () => {
                              show(s.cs1_name, '$cs1_name');
                              text(':');
                            });
                            html('<br>');
                          }
                          text(' ');
                          if (s.cslot2 >= 0) {
                            el('strong', {}, () => {
                              show(s.cs2_name, '$cs2_name');
                              text(':');
                            });
                            html('<br>');
                          }
                          text(' ');
                          if (s.cslot3 >= 0) {
                            el('strong', {}, () => {
                              show(s.cs3_name, '$cs3_name');
                              text(':');
                            });
                            html('<br>');
                          }
                          text(' ');
                          if (s.cslot4 >= 0) {
                            el('strong', {}, () => {
                              show(s.cs4_name, '$cs4_name');
                              text(':');
                            });
                            html('<br>');
                          }
                        });
                      });
                      el('div', { class: 'resholder' }, () => {
                        html('<strong>KILLS</strong><br>');
                        t.cs1full = s.cs1_killed;
                        t.cs1full += s.cs1_killedmelee;
                        t.cs2full = s.cs2_killed;
                        t.cs2full += s.cs2_killedmelee;
                        t.cs3full = s.cs3_killed;
                        t.cs3full += s.cs3_killedmelee;
                        t.cs4full = s.cs4_killed;
                        t.cs4full += s.cs4_killedmelee;
                        show(s.mckillednow, '$mckillednow');
                        html('<br>');
                        if (s.cslot1 >= 1) {
                          show(t.cs1full, '_cs1full');
                          html('<br>');
                        }
                        text(' ');
                        if (s.cslot2 >= 1) {
                          show(t.cs2full, '_cs2full');
                          html('<br>');
                        }
                        text(' ');
                        if (s.cslot3 >= 1) {
                          show(t.cs3full, '_cs3full');
                          html('<br>');
                        }
                        text(' ');
                        if (s.cslot4 >= 1) {
                          show(t.cs4full, '_cs4full');
                          html('<br>');
                        }
                      });
                      el('div', { class: 'resholder' }, () => {
                        html('<strong>BATTLES</strong><br>');
                        show(s.mybattles, '$mybattles');
                        html('<br>');
                        if (s.cslot1 >= 1) {
                          show(t.bat1, '_bat1');
                          html('<br>');
                        }
                        text(' ');
                        if (s.cslot2 >= 1) {
                          show(t.bat2, '_bat2');
                          html('<br>');
                        }
                        text(' ');
                        if (s.cslot3 >= 1) {
                          show(t.bat3, '_bat3');
                          html('<br>');
                        }
                        text(' ');
                        if (s.cslot4 >= 1) {
                          show(t.bat4, '_bat4');
                          html('<br>');
                        }
                      });
                    });
                  });
                });
              } else {
                text(' ');
                include('InteractStart');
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
          html('<div class="alt6b"> </div>');
        });
      });
    });
    delete s.retreatrounds;
  }
}
