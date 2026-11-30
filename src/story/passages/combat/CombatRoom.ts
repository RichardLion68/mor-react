// Migrated from Twine passage "CombatRoom" (tags: gray no-transition).
import {
  action,
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  include,
  link,
  popup,
  print,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';

export const meta = { name: 'CombatRoom', tags: ['gray', 'no-transition'] };

export default function p_CombatRoom() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          delete s.addcombats;
          s.mckillednow = 0;
          include('CapCheck');
          text(' ');
          if (s.diff <= 2) {
            text(' ');
            t.spesave = true;
            text(' ');
          }
          text(' ');
          if (s.setstart === undefined) {
            text(' ');
            s.setstart = 1;
            text(' ');
          }
          text(' ');
          include('LoadFollow');
          if (s.combat === 49) {
            text(' ');
            s.cslot1 = -1;
            s.cslot2 = -1;
            s.cslot3 = -1;
            s.cslot4 = -1;
            text(' ');
            s.cs1_state = 0;
            s.cs2_state = 0;
            s.cs3_state = 0;
            s.cs4_state = 0;
            text('  ');
            s.cs1_pos = 0;
            s.cs2_pos = 0;
            s.cs3_pos = 0;
            s.cs4_pos = 0;
            text(' ');
          }
          if (s.comcho === undefined) {
            s.comcho = 1;
          }
          if (s.cslot1 >= 0) {
            text(' ');
            if (s.cs1_dex >= 80 || s.cs1_melee >= 80) {
              t.cs1upok = true;
            } else {
              t.cs1upok = false;
              s.cs1_posb = 1;
            }
            text(' ');
          } else if (s.combat !== 49) {
            text(' ');
            s.cs1_posb = 0;
            text(' ');
          }
          if (s.cslot2 >= 0) {
            text(' ');
            if (s.cs2_dex >= 80 || s.cs2_melee >= 80) {
              t.cs2upok = true;
            } else {
              t.cs2upok = false;
              s.cs2_posb = 1;
            }
            text(' ');
          } else if (s.combat !== 49) {
            text(' ');
            s.cs2_posb = 0;
            text(' ');
          }
          if (s.cslot3 >= 0) {
            text(' ');
            if (s.cs3_dex >= 80 || s.cs3_melee >= 80) {
              t.cs3upok = true;
            } else {
              t.cs3upok = false;
              s.cs3_posb = 1;
            }
            text(' ');
          } else if (s.combat !== 49) {
            text(' ');
            s.cs3_posb = 0;
            text(' ');
          }
          if (s.cslot4 >= 0) {
            text(' ');
            if (s.cs4_dex >= 80 || s.cs4_melee >= 80) {
              t.cs4upok = true;
            } else {
              t.cs4upok = false;
              s.cs4_posb = 1;
            }
            text(' ');
          } else if (s.combat !== 49) {
            text(' ');
            s.cs4_posb = 0;
            text(' ');
          }
          t.ai = 0;
          if (
            s.combat === 14 ||
            s.combat >= 200 ||
            s.invhold >= 50 ||
            s.combat === 133 ||
            s.combat === 146 ||
            s.combat === 165
          ) {
            t.ai = 2;
          }
          if (s.combat === 145 && s.mobfight >= 6) {
            t.ai = 2;
          }
          if (s.combat === 199 && (s.neen === 19 || s.neen === 20)) {
            t.ai = 2;
          }
          if (s.amb === true) {
            s.round = 6;
            t.ambush = true;
          }
          t.pausemusic = true;
          s.incombatroom = true;
          s.HEAD = 'Combat';
          if (s.combat === 1) {
            s.HEAD = 'RUINS OF WESTSIDE';
          }
          if (s.combat === 2) {
            s.HEAD = 'THE OLD BRICK HOUSE';
          }
          if (s.combat === 10 || s.combat === 9) {
            s.HEAD = 'GRANDWELL HOUSE';
          }
          if (s.combat === 11) {
            s.HEAD = 'DERELICT ALLEY';
          }
          if (s.combat === 14) {
            s.HEAD = 'MARSTON SWAMPS';
          }
          if (s.combat === 15) {
            s.HEAD = "KASEY'S PARK";
          }
          if (s.combat === 16) {
            s.HEAD = "ALMER'S DOJO";
          }
          if (s.combat === 17) {
            s.HEAD = 'RAVEN WOODS';
          }
          if (s.combat === 18) {
            s.HEAD = 'LISTERIA ALLEY';
          }
          if (s.combat === 5 || s.combat === 13 || s.combat === 19) {
            s.HEAD = 'REDHAVEN';
          }
          if (s.combat === 40) {
            s.HEAD = 'THE ALLEY';
          }
          if (s.combat === 41) {
            s.HEAD = 'THE WAREHOUSE';
          }
          if (s.combat >= 44 && s.combat <= 49) {
            s.HEAD = 'REDHAVEN';
          }
          if (s.combat === 43) {
            s.HEAD = 'AMBUSH!';
          }
          if (s.combat >= 51 && s.combat <= 54) {
            s.HEAD = 'A STARRY FIGHT-NIGHT';
          }
          if (s.combat === 55) {
            s.HEAD = "OLD COONEY'S HOUSE";
          }
          if (s.combat === 58) {
            s.HEAD = 'UNDERGROUND TUNNEL';
          }
          if (s.combat === 59) {
            s.HEAD = "JEFF'S GENERAL STORE";
          }
          if (s.combat === 62) {
            s.HEAD = 'CYKER STORAGE HOLD';
          }
          if (s.combat >= 65 && s.combat <= 69) {
            s.HEAD = 'MARSTON AVENUE';
          }
          if (s.combat >= 70 && s.combat <= 79) {
            s.HEAD = 'STOKKE HILLS';
          }
          if (s.combat >= 80 && s.combat <= 89) {
            s.HEAD = 'WATERY EYES';
          }
          if (s.combat >= 90 && s.combat <= 91) {
            s.HEAD = 'THE DOCKS';
          }
          if (s.combat >= 95 && s.combat <= 104) {
            s.HEAD = "KASEY'S PARK";
          }
          if (s.combat === 105) {
            s.HEAD = 'UNDERGROUND TUNNEL';
          }
          if (s.combat === 106 || s.combat === 108 || s.combat === 111) {
            s.HEAD = "PREACHER'S WOODS";
          }
          if (s.combat === 107) {
            s.HEAD = 'THE WALKER FARM';
          }
          if (s.combat === 109) {
            s.HEAD = 'SERPENT PARK';
          }
          if (s.combat === 110) {
            s.HEAD = "LORI'S TRAVEL AGENCY";
          }
          if (s.combat === 112) {
            s.HEAD = 'HAMILTON SQUARE';
          }
          if (s.combat >= 115 && s.combat <= 125) {
            s.HEAD = 'Corazon gorge';
          }
          if (s.combat === 125 || s.combat === 126) {
            s.HEAD = 'Erenor Projects';
          }
          if (s.combat === 138) {
            s.HEAD = 'FIGHT!';
          }
          if (s.combat === 138 && s.ambcity === true) {
            s.HEAD = 'AMBUSH!';
          }
          if (s.combat === 145) {
            s.HEAD = 'HOUSE CAROZZA';
          }
          if (s.combat === 148 || s.combat === 149) {
            s.HEAD = 'HUNT RESEARCH';
          }
          if (s.combat === 150) {
            s.HEAD = 'SILFREN LAIR';
          }
          if (s.combat === 146) {
            s.HEAD = 'RAIKAN';
          }
          if (s.combat === 152) {
            s.HEAD = 'MARSTON SWAMPS';
          }
          if (s.combat === 160) {
            s.HEAD = 'DIGGORY ALLEY';
          }
          if (s.combat === 161) {
            s.HEAD = 'JAGGERNIC ROAD';
          }
          if (s.combat === 165) {
            s.HEAD = 'THE URBAN TITANS';
          }
          if (s.combat === 167) {
            s.HEAD = 'STROOKER AVENUE';
          }
          if (s.combat === 170) {
            s.HEAD = 'THE MASTERSPHERE';
          }
          if (s.combat === 171) {
            s.HEAD = "ryker's canyon";
          }
          if (s.combat === 175) {
            s.HEAD = 'Palace assault';
          }
          if (s.combat === 177) {
            s.HEAD = 'Meadow of death';
          }
          if (s.combat === 178) {
            s.HEAD = 'Dyke industries';
          }
          if (s.combat === 187) {
            s.HEAD = 'redhaven';
          }
          if (s.combat >= 200 && s.combat <= 250) {
            s.HEAD = 'CRYSTAL HILLS ARENA';
          }
          el('div', { class: 'headsign' }, () => {
            show(s.HEAD, '$HEAD');
          });
          if (s.combat >= 92 && s.combat <= 94) {
            s.HEAD = 'URBAN TITAN HIDEOUT';
          }
          include('CombatDefine');
          text(' ');
          if (s.amb === true) {
            s.round = 6;
            t.ambush = true;
          }
          text(' ');
          if (s.masterdex >= 80 || s.melee >= 80) {
            text(' ');
            t.ok = true;
            text(' ');
          }
          text(' ');
          for (t.pro of values(s.npc)) {
            text(' ');
            if (t.pro.girlid === 353 && t.pro.dayblock === 999) {
              t.prow = true;
            }
            text(' ');
          }
          text(' ');
          if (t.prow === true) {
            if (s.combat <= 94 || s.combat >= 101) {
              html('<br><br>');
              el('strong', {}, () => {
                el('em', {}, () => {
                  text('The presence of the undead has ');
                  hovertip(
                    () => {
                      html(
                        '<center>' +
                          'All enemies suffer a -25 hit penalty as long as an undead creature is still actively participating in combat.</center>',
                      );
                    },
                    () => {
                      html('<div class="red">instilled</div>');
                    },
                  );
                  text(' your enemy with Fear!');
                });
              });
              html(
                '<br><br> Your affiliation with fringe <em>characters</em> has decreased your <strong>' +
                  'Influence (-15)!</strong> ',
              );
              if (s.undeadinf === undefined) {
                text(' ');
                s.credit -= 15;
                text(' ');
                s.undeadinf = true;
                text(' ');
              }
              text(' ');
            }
          }
        });
        el('div', { class: 'pic' }, () => {
          t.en = 0;
          if (s.enemy1_state >= 1) {
            t.en += 1;
          }
          if (s.enemy2_state >= 1) {
            t.en += 1;
          }
          if (s.enemy3_state >= 1) {
            t.en += 1;
          }
          if (s.enemy4_state >= 1) {
            t.en += 1;
          }
          if (s.enemy5_state >= 1) {
            t.en += 1;
          }
          t.level = 0;
          if (s.enemy1_state >= 1) {
            t.level += s.enemy1_wpskill;
          }
          if (s.enemy2_state >= 1) {
            t.level += s.enemy2_wpskill;
          }
          if (s.enemy3_state >= 1) {
            t.level += s.enemy3_wpskill;
          }
          if (s.enemy4_state >= 1) {
            t.level += s.enemy4_wpskill;
          }
          if (s.enemy5_state >= 1) {
            t.level += s.enemy5_wpskill;
          }
          if (s.enemy1_state >= 1) {
            t.level += s.enemy1_htype;
          }
          if (s.enemy2_state >= 1) {
            t.level += s.enemy2_htype;
          }
          if (s.enemy3_state >= 1) {
            t.level += s.enemy3_htype;
          }
          if (s.enemy4_state >= 1) {
            t.level += s.enemy4_htype;
          }
          if (s.enemy5_state >= 1) {
            t.level += s.enemy5_htype;
          }
          if (s.enemy1_state >= 1) {
            t.level += s.enemy1_soak;
          }
          if (s.enemy2_state >= 1) {
            t.level += s.enemy2_soak;
          }
          if (s.enemy3_state >= 1) {
            t.level += s.enemy3_soak;
          }
          if (s.enemy4_state >= 1) {
            t.level += s.enemy4_soak;
          }
          if (s.enemy5_state >= 1) {
            t.level += s.enemy5_soak;
          }
          t.level *= 0.1;
          t.level = Math.round(t.level);
          s.savelevel = t.level;
          el('div', { class: 'headsign' }, () => {
            html('COMBAT REVIEW <br><div class="tex3px"><br></div>');
            if (t.ambush === true) {
              html('<div class="red tex15px">AMBUSH!</div>');
            } else if (s.combat === 197) {
              html('<div class="green tex15px">NAVAL COMBAT</div>');
            } else {
              html('<div class="green tex15px">STANDARD COMBAT</div>');
            }
          });
          if (t.comblook === undefined && s.sdsadsa === true) {
            text(' ');
            s.tutorial = 999;
            text(' ');
            include('QuestTexts');
            text(' ');
          }
          text(' ');
          if (t.comblook === undefined) {
            el('div', { class: 'padd30left' }, () => {
              el('div', { class: 'eventholder' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'resholderbig' }, () => {
                    html('<div class="tex8px"><br></div><strong>ENEMY TACTICS</strong><br>');
                    if (t.ai === 0) {
                      html('<div class="green">BASIC</div>');
                    }
                    text(' ');
                    if (t.ai === 1) {
                      html('<div class="green">NORMAL</div>');
                    }
                    text(' ');
                    if (t.ai === 2) {
                      html('<div class="red">ADVANCED</div>');
                    }
                    html('<br><div class="tex2px"><br></div><strong>GROUP LEVEL</strong><br>');
                    show(t.level, '_level');
                    el('div', { class: 'row' }, () => {
                      if (t.meleepen === true) {
                        text(' ');
                        hovertip(
                          () => {
                            el('center', {}, () => {
                              html('You: Melee weapon damage <br>reduced by 50%.');
                              if (t.meleepentext !== undefined) {
                                html('<br>(');
                                show(t.meleepentext, '_meleepentext');
                                text(')');
                              }
                            });
                          },
                          () => {
                            text(' ');
                            image(s.imgpath + 'Butt/meleepen.png');
                            text(' ');
                          },
                        );
                        text(' ');
                      } else {
                        text(' ');
                        image(s.imgpath + 'Butt/slbutt1b_opac.png');
                        text(' ');
                      }
                      text(' ');
                      if (t.meleeplus === true) {
                        text(' ');
                        hovertip(
                          () => {
                            el('center', {}, () => {
                              text('Enemies: +1D20 Melee damage');
                              if (t.meleeplustext !== undefined) {
                                html('<br>(');
                                show(t.meleeplustext, '_meleeplustext');
                                text(')');
                              }
                            });
                          },
                          () => {
                            text(' ');
                            image(s.imgpath + 'Butt/meleeplus.png');
                            text(' ');
                          },
                        );
                        text(' ');
                      } else {
                        text(' ');
                        image(s.imgpath + 'Butt/slbutt1b_opac.png');
                        text(' ');
                      }
                      text('  ');
                      if (s.combat !== 200 && (s.daycount >= 210 || s.daycount <= 49)) {
                        text(' ');
                        hovertip(
                          () => {
                            html('<center>all: darkness penalty <br>(ranged attacks: -15)</center>');
                          },
                          () => {
                            text(' ');
                            image(s.imgpath + 'Butt/darknesspen.png');
                            text(' ');
                          },
                        );
                        text(' ');
                      } else {
                        text(' ');
                        image(s.imgpath + 'Butt/slbutt1b_opac.png');
                        text(' ');
                      }
                      text(' ');
                      if (s.enemy6_state >= 1) {
                        text(' ');
                        hovertip(
                          () => {
                            el('center', {}, () => {
                              html('- Fortified enemy -<br><br>Current condition<br>');
                              print(setup.formatNumber(s.enemy6_health));
                              text('/');
                              print(setup.formatNumber(s.enemy6_htype));
                            });
                          },
                          () => {
                            text(' ');
                            action(
                              () => {
                                image(s.imgpath + 'Butt/forten.png');
                              },
                              () => {
                                text(' ');
                                s.tutorial = 381;
                                text('      ');
                                popup('QuestTexts');
                                text(' ');
                              },
                            );
                            text(' ');
                          },
                        );
                        text(' ');
                      } else {
                        text(' ');
                        image(s.imgpath + 'Butt/slbutt1b_opac.png');
                        text(' ');
                      }
                    });
                  });
                  el('div', { class: 'eventholderbody2' }, () => {
                    html('<br><div class="tex8px"><br></div>');
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'resholder' }, () => {
                        if (s.enemy1_state >= 1) {
                          text(' ');
                          t.type = s.enemy1_type;
                          text(' ');
                          t.name = s.enemy1;
                          text(' ');
                          t.skill = s.enemy1_wpskill;
                          text(' ');
                          t.armor = s.enemy1_armor;
                          text(' ');
                          t.weapon = s.enemy1_weapon;
                          text(' ');
                          if (s.enemy1_pos === 3) {
                            html('<br>');
                          }
                          text(' ');
                          include('EnemyPreBox');
                          text(' ');
                          if (s.enemy1_pos === 3) {
                            image(s.imgpath + 'Combat/pos3en.png');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          image(s.imgpath + 'Combat/eempty_box.png');
                          text(' ');
                        }
                      });
                      el('div', { class: 'resholder' }, () => {
                        if (s.enemy2_state >= 1) {
                          text(' ');
                          t.type = s.enemy2_type;
                          text(' ');
                          t.name = s.enemy2;
                          text(' ');
                          t.skill = s.enemy2_wpskill;
                          text(' ');
                          t.armor = s.enemy2_armor;
                          text(' ');
                          t.weapon = s.enemy2_weapon;
                          text(' ');
                          if (s.enemy2_pos === 3) {
                            html('<br>');
                          }
                          text(' ');
                          include('EnemyPreBox');
                          text(' ');
                          if (s.enemy2_pos === 3) {
                            image(s.imgpath + 'Combat/pos3en.png');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          image(s.imgpath + 'Combat/eempty_box.png');
                          text(' ');
                        }
                      });
                      el('div', { class: 'resholder' }, () => {
                        if (s.enemy3_state >= 1) {
                          text(' ');
                          t.type = s.enemy3_type;
                          text(' ');
                          t.name = s.enemy3;
                          text(' ');
                          t.skill = s.enemy3_wpskill;
                          text(' ');
                          t.armor = s.enemy3_armor;
                          text(' ');
                          t.weapon = s.enemy3_weapon;
                          text(' ');
                          if (s.enemy3_pos === 3) {
                            html('<br>');
                          }
                          text(' ');
                          include('EnemyPreBox');
                          text(' ');
                          if (s.enemy3_pos === 3) {
                            image(s.imgpath + 'Combat/pos3en.png');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          image(s.imgpath + 'Combat/eempty_box.png');
                          text(' ');
                        }
                      });
                      el('div', { class: 'resholder' }, () => {
                        if (s.enemy4_state >= 1) {
                          text(' ');
                          t.type = s.enemy4_type;
                          text(' ');
                          t.name = s.enemy4;
                          text(' ');
                          t.skill = s.enemy4_wpskill;
                          text(' ');
                          t.armor = s.enemy4_armor;
                          text(' ');
                          t.weapon = s.enemy4_weapon;
                          text(' ');
                          if (s.enemy4_pos === 3) {
                            html('<br>');
                          }
                          text(' ');
                          include('EnemyPreBox');
                          text(' ');
                          if (s.enemy4_pos === 3) {
                            image(s.imgpath + 'Combat/pos3en.png');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          image(s.imgpath + 'Combat/eempty_box.png');
                          text(' ');
                        }
                      });
                      el('div', { class: 'resholder' }, () => {
                        if (s.enemy5_state >= 1) {
                          text(' ');
                          t.type = s.enemy5_type;
                          text(' ');
                          t.name = s.enemy5;
                          text(' ');
                          t.skill = s.enemy5_wpskill;
                          text(' ');
                          t.armor = s.enemy5_armor;
                          text(' ');
                          t.weapon = s.enemy5_weapon;
                          text(' ');
                          if (s.enemy5_pos === 3) {
                            html('<br>');
                          }
                          text(' ');
                          include('EnemyPreBox');
                          text(' ');
                          if (s.enemy5_pos === 3) {
                            image(s.imgpath + 'Combat/pos3en.png');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          image(s.imgpath + 'Combat/eempty_box.png');
                          text(' ');
                        }
                      });
                    });
                  });
                });
              });
            });
            html('<br>');
            if (t.nocaptives === true) {
              html('<center><div class="red">CAPTIVES DISABLED!</div></center>');
            }
            el('div', { class: 'mcparty' }, () => {
              el('div', { class: 'row scale70' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  if (s.comcho !== 2) {
                    html('<br><br>');
                  } else {
                    imageLink(s.imgpath + 'Combat/pos3up.png', 'CombatRoom', () => {
                      s.comcho = 1;
                    });
                  }
                  text(' ');
                  image(s.imgpath + 'Player/char' + s.charpic + '.png');
                  text(' ');
                  if (t.ok === true && s.comcho === 1) {
                    text(' ');
                    imageLink(s.imgpath + 'Combat/pos3upgo.png', 'CombatRoom', () => {
                      s.comcho = 2;
                    });
                    text(' ');
                  }
                });
                el('div', { class: 'resholderbig' }, () => {
                  if (s.cslot1 >= 0) {
                    text(' ');
                    if (s.cs1_posb !== 3) {
                      html('<br><br>');
                    } else {
                      imageLink(s.imgpath + 'Combat/pos3up.png', 'CombatRoom', () => {
                        s.cs1_posb = 1;
                      });
                    }
                    text(' ');
                    t.dir = 'Av' + s.cs1_girlid;
                    text(' ');
                    if (s.cs1_girlid >= 100) {
                      t.dir = 'AvRan/Av' + s.cs1_girlid;
                    }
                    text(' ');
                    if (s.cs1_age <= 14) {
                      text(' ');
                      image(
                        setup.raanaInheritedGraphicV16171(
                          s.imgpath + '' + t.dir + '/troop_kid.png',
                          setup.raanaAppearanceFollowerV16171(s.cs1_actnpc),
                          false,
                        ),
                      );
                      text(' ');
                    } else {
                      text(' ');
                      image(setup.raanaLaraTroopV16102(s.imgpath + '' + t.dir + '/troop.png', s.cs1_actnpc));
                      text(' ');
                    }
                    text(' ');
                    if (s.cs1_posb !== 3 && t.cs1upok === true) {
                      imageLink(s.imgpath + 'Combat/pos3upgo.png', 'CombatRoom', () => {
                        s.cs1_posb = 3;
                      });
                    }
                    text(' ');
                  } else {
                    html('<br><br>');
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/troopholderempty.png');
                    });
                  }
                });
                el('div', { class: 'resholderbig' }, () => {
                  if (s.cslot2 >= 0) {
                    text(' ');
                    if (s.cs2_posb !== 3) {
                      html('<br><br>');
                    } else {
                      imageLink(s.imgpath + 'Combat/pos3up.png', 'CombatRoom', () => {
                        s.cs2_posb = 1;
                      });
                    }
                    text(' ');
                    t.dir = 'Av' + s.cs2_girlid;
                    text(' ');
                    if (s.cs2_girlid >= 100) {
                      t.dir = 'AvRan/Av' + s.cs2_girlid;
                    }
                    text(' ');
                    if (s.cs2_age <= 14) {
                      text(' ');
                      image(
                        setup.raanaInheritedGraphicV16171(
                          s.imgpath + '' + t.dir + '/troop_kid.png',
                          setup.raanaAppearanceFollowerV16171(s.cs2_actnpc),
                          false,
                        ),
                      );
                      text(' ');
                    } else {
                      text(' ');
                      image(setup.raanaLaraTroopV16102(s.imgpath + '' + t.dir + '/troop.png', s.cs2_actnpc));
                      text(' ');
                    }
                    text(' ');
                    if (s.cs2_posb !== 3 && t.cs2upok === true) {
                      imageLink(s.imgpath + 'Combat/pos3upgo.png', 'CombatRoom', () => {
                        s.cs2_posb = 3;
                      });
                    }
                    text(' ');
                  } else {
                    html('<br><br>');
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/troopholderempty.png');
                    });
                  }
                });
                el('div', { class: 'resholderbig' }, () => {
                  if (s.cslot3 >= 0) {
                    text(' ');
                    if (s.cs3_posb !== 3) {
                      html('<br><br>');
                    } else {
                      imageLink(s.imgpath + 'Combat/pos3up.png', 'CombatRoom', () => {
                        s.cs3_posb = 1;
                      });
                    }
                    text(' ');
                    t.dir = 'Av' + s.cs3_girlid;
                    text(' ');
                    if (s.cs3_girlid >= 100) {
                      t.dir = 'AvRan/Av' + s.cs3_girlid;
                    }
                    text(' ');
                    if (s.cs3_age <= 14) {
                      text(' ');
                      image(
                        setup.raanaInheritedGraphicV16171(
                          s.imgpath + '' + t.dir + '/troop_kid.png',
                          setup.raanaAppearanceFollowerV16171(s.cs3_actnpc),
                          false,
                        ),
                      );
                      text(' ');
                    } else {
                      text(' ');
                      image(setup.raanaLaraTroopV16102(s.imgpath + '' + t.dir + '/troop.png', s.cs3_actnpc));
                      text(' ');
                    }
                    text(' ');
                    if (s.cs3_posb !== 3 && t.cs3upok === true) {
                      imageLink(s.imgpath + 'Combat/pos3upgo.png', 'CombatRoom', () => {
                        s.cs3_posb = 3;
                      });
                    }
                    text(' ');
                  } else {
                    html('<br><br>');
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/troopholderempty.png');
                    });
                  }
                });
                el('div', { class: 'resholderbig' }, () => {
                  if (s.cslot4 >= 0) {
                    text(' ');
                    if (s.cs4_posb !== 3) {
                      html('<br><br>');
                    } else {
                      imageLink(s.imgpath + 'Combat/pos3up.png', 'CombatRoom', () => {
                        s.cs4_posb = 1;
                      });
                    }
                    text(' ');
                    t.dir = 'Av' + s.cs4_girlid;
                    text(' ');
                    if (s.cs4_girlid >= 100) {
                      t.dir = 'AvRan/Av' + s.cs4_girlid;
                    }
                    text(' ');
                    if (s.cs4_age <= 14) {
                      text(' ');
                      image(
                        setup.raanaInheritedGraphicV16171(
                          s.imgpath + '' + t.dir + '/troop_kid.png',
                          setup.raanaAppearanceFollowerV16171(s.cs4_actnpc),
                          false,
                        ),
                      );
                      text(' ');
                    } else {
                      text(' ');
                      image(setup.raanaLaraTroopV16102(s.imgpath + '' + t.dir + '/troop.png', s.cs4_actnpc));
                      text(' ');
                    }
                    text(' ');
                    if (s.cs4_posb !== 3 && t.cs4upok === true) {
                      imageLink(s.imgpath + 'Combat/pos3upgo.png', 'CombatRoom', () => {
                        s.cs4_posb = 3;
                      });
                    }
                    text(' ');
                  } else {
                    html('<br><br>');
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/troopholderempty.png');
                    });
                  }
                });
                html('<div class="resholder"></div>');
              });
            });
          }
          text(' ');
          if (t.comblook === 1) {
            text('  ');
            image(s.imgpath + 'Exterior/comblook1.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.combat === 187 && s.quest_clea === undefined) {
              text(' ');
              link('Engage!', 'M2Scaving', () => {
                s.m2scaving = 10;
                s.adpos = 0;
              });
              text(' ');
            } else {
              text(' ');
              if (t.noattack !== true) {
                text(' ');
                if (t.moblook !== true) {
                  text(' ');
                  link('Engage!', 'CombatRoom', () => {
                    s.eng = true;
                    s.comesfromenga = true;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Assault mansion!', 'Carozza');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.eng === true) {
              text(' ');
              delete s.eng;
              text(' ');
              goto('NewCombatSimulator');
              text(' ');
            }
            text(' ');
            if (t.gohamah === true && s.piratehaggle === undefined) {
              text(' ');
              link('Haggle', 'CombatRoom', () => {
                s.piratehaggle = 1;
              });
              text(' ');
            }
            text(' ');
            if (t.gohamah === true && s.cash >= t.price) {
              text(' ');
              link('Pay', 'ScavOut', () => {
                s.scaving = 26;
                s.cash -= t.price;
              });
              text(' ');
            }
            text(' ');
            if (t.gokah === true && s.piratehaggle === undefined) {
              text(' ');
              link('Haggle', 'CombatRoom', () => {
                s.piratehaggle = 1;
              });
              text(' ');
            }
            text(' ');
            if (t.gokah === true && s.cash >= t.price) {
              text(' ');
              link('Pay', 'Maps', () => {
                s.cash -= t.price;
                s.wopos = 130;
              });
              text(' ');
            }
            text(' ');
            if (t.gogritter === true && s.piratehaggle === undefined) {
              text(' ');
              link('Haggle', 'CombatRoom', () => {
                s.piratehaggle = 1;
              });
              text(' ');
            }
            text(' ');
            if (t.gogritter === true && s.cash >= t.price) {
              text(' ');
              link('Pay', 'M4Scaving', () => {
                s.m4scaving = 16;
                s.adpos = 2;
                s.removebutt = true;
                s.cash -= t.price;
              });
              text(' ');
            }
            text(' ');
            if (
              s.combat === 199 &&
              s.encatho2 >= 1 &&
              s.encatho2b >= 1 &&
              (s.neen === 13 || s.neen === 14) &&
              s.adpos !== 1
            ) {
              text(' ');
              link('Threaten!', 'CombatRoom', () => {
                s.adpos = 1;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text('   ');
            if (s.combat === 43 && s.raanaAmbushStealthSuccess === true) {
              text(' ');
              action('Withdraw', () => {
                text(' ');
                t.raanaOrigin = s.raanaAmbushOrigin;
                text(' ');
                if (t.raanaOrigin === undefined) {
                  t.raanaOrigin = s.raanaAmbushDestination;
                }
                text(' ');
                s.wopos = s.raanaAmbushOriginWopos;
                text(' ');
                s.raanaAmbushBypass = true;
                text(' ');
                delete s.raanaAmbushActive;
                text(' ');
                delete s.amb;
                text(' ');
                s.combat = 0;
                text(' ');
                s.music = 1;
                text(' ');
                s.break = true;
                text(' ');
                goto(t.raanaOrigin);
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.combat === 5 || s.combat === 18 || s.combat === 13 || s.combat === 19) {
              link('Withdraw', 'Red');
            }
            text(' ');
            if (s.combat === 15 || s.combat === 155) {
              link('Withdraw', 'Kasey');
            }
            text(' ');
            if (s.combat === 16 || s.combat === 14 || s.combat === 1 || s.combat === 136) {
              link('Withdraw', 'Marston');
            }
            text(' ');
            if (s.combat === 17) {
              link('Withdraw', 'Whitehaven');
            }
            text(' ');
            if (s.combat === 62) {
              link('Withdraw', 'Docks', () => {
                s.combat = 0;
              });
            }
            text(' ');
            if (s.combat >= 65 && s.combat <= 69) {
              link('Pull back', 'Marston');
            }
            text(' ');
            if (s.combat === 77 && s.stokkeen4 === 1) {
              link('Invest', 'BusinessEngine', () => {
                s.invest = 1;
              });
            }
            text(' ');
            if (s.combat >= 70 && s.combat <= 79) {
              link('Pull back', 'Stokke');
            }
            text(' ');
            if (s.combat === 82 && s.wateryen3 === 1) {
              link('Invest', 'BusinessEngine', () => {
                s.invest = 2;
              });
            }
            text(' ');
            if (s.combat === 103 && s.geroinvest === undefined) {
              link('Invest', 'BusinessEngine', () => {
                s.invest = 6;
              });
            }
            text(' ');
            if (s.combat >= 80 && s.combat <= 89) {
              link('Pull back', 'Watery');
            }
            text(' ');
            if (s.combat === 91 && s.dockpunks >= 20) {
              link('Interact', 'BusinessEngine', () => {
                s.invest = 3;
              });
            }
            text(' ');
            if (s.combat >= 90 && s.combat <= 91) {
              link('Pull back', 'Docks');
            }
            text(' ');
            if (s.combat >= 92 && s.combat <= 94) {
              link('Pull back', 'RaanaLaraRedhavenV1697');
            }
            text(' ');
            if (s.combat >= 95 && s.combat <= 104 && s.combat !== 101) {
              link('Pull back', 'Kasey');
            }
            text(' ');
            if (s.combat === 101 && s.cash >= 500) {
              link('Pay $500', 'Kasey', () => {
                s.cash -= 500;
              });
            }
            text(' ');
            if (s.combat === 106 || s.combat === 108) {
              link('Pull back', 'Pond');
            }
            text(' ');
            if (s.combat === 107) {
              text(' ');
              if (s.walkerinvest === undefined && s.swampking !== undefined) {
                link('Invest', 'BusinessEngine', () => {
                  s.invest = 7;
                });
              }
              text(' ');
              link('Pull back', 'Barrow');
            }
            text(' ');
            if (s.combat === 168) {
              link('Pull back', 'Kasey');
            }
            text(' ');
            if (s.combat === 112) {
              text(' ');
              if (s.action11 !== true) {
                link('Intimidate', 'CombatRoom', () => {
                  s.action11 = true;
                });
              } else {
                html('<p class="usedpass">Intimidate</p>');
              }
              text(' ');
              link('Withdraw', 'Hamilton');
              text(' ');
            }
            text(' ');
            if (s.combat >= 200 && s.combat <= 250) {
              text(' ');
              action('Cancel', () => {
                text(' ');
                goto('Arena');
                text(' ');
                s.inarena = false;
                text(' ');
                s.action = 1;
                text(' ');
                s.action3 = true;
                text(' ');
                delete s.savedesc3;
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.combat === 19) {
              text(' ');
              link('Threaten', 'Scaving', () => {
                s.scaving = 17;
              });
              text(' ');
            }
            text(' ');
            if (s.combat === 109) {
              text(' ');
              link('Show mercy', 'Scaving', () => {
                s.scaving = 16;
              });
              text(' ');
              link('Pull back', 'Kasey');
              text(' ');
            }
            text(' ');
            if (s.combat === 110) {
              text(' ');
              link('Pull back', 'Stokke');
              text(' ');
            }
            text(' ');
            if (s.combat === 114) {
              text(' ');
              link('Pull back', 'Darkmere');
              text(' ');
            }
            text(' ');
            if (s.combat >= 116 && s.combat <= 119) {
              text(' ');
              link('Pull back', 'Corazon');
              text(' ');
            }
            text(' ');
            if (s.combat === 122) {
              text(' ');
              link('Pull back', 'Maps', () => {
                s.wopos = 120;
              });
              text(' ');
            }
            text(' ');
            if (s.combat >= 127 && s.combat <= 130) {
              text(' ');
              link('Pull back', 'Maps', () => {
                s.wopos = 125;
              });
              text(' ');
            }
            text(' ');
            if (s.combat === 138 && s.amb !== true) {
              text(' ');
              link('Pull back', s.passa);
              text(' ');
            }
            text(' ');
            if (
              s.combat === 139 ||
              s.combat === 140 ||
              s.combat === 142 ||
              s.combat === 143 ||
              s.combat === 152 ||
              s.combat === 153
            ) {
              text(' ');
              link('Pull back', 'Swamps');
              text(' ');
            }
            text(' ');
            if (s.combat === 146) {
              text(' ');
              link('Pull back', 'Raikan');
              text(' ');
            }
            text(' ');
            if (s.facfight === 11) {
              text(' ');
              link('Pull back', 'Whitehaven');
              text(' ');
              link('Faction overview', 'Factions', () => {
                s.activefac = 16;
              });
              text(' ');
            }
            text(' ');
            if (s.combat === 160) {
              text(' ');
              link('Invest', 'BusinessEngine', () => {
                s.invest = 11;
              });
              text(' ');
              link('Pull back', 'Procoms');
              text(' ');
            }
            text(' ');
            if (s.combat === 161 && s.gooniesremain === true) {
              text(' ');
              link('Pull back', 'Stokke');
              text(' ');
            }
            text(' ');
            if (s.combat === 162 || s.combat === 163 || s.combat === 166) {
              text(' ');
              link('Pull back', 'Reds');
              text(' ');
            }
            text(' ');
            if (s.combat === 165) {
              text(' ');
              action('Withdraw', () => {
                text(' ');
                goto(s.passae);
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.combat === 167) {
              text(' ');
              link('Pull back', 'Watery');
              text(' ');
            }
            text(' ');
            if (s.combat === 170) {
              text(' ');
              link('Leave', 'MSmap');
              text(' ');
            }
            text(' ');
            if (s.combat === 186) {
              text(' ');
              link('Leave', 'Maps');
              text(' ');
            }
            text(' ');
            if (s.combat === 190) {
              text(' ');
              action('Withdraw', () => {
                text(' ');
                goto(s.passae);
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.combat === 194) {
              text(' ');
              link('Leave', 'Procoms');
              text(' ');
            }
            text(' ');
            if (s.combat === 197 && s.gritterpirate === undefined) {
              text(' ');
              link('Leave', 'NRiver');
              text(' ');
            }
            text(' ');
            if (s.combat === 199 && s.neen === 51) {
              text(' ');
              link('Interact', 'M4Scaving', () => {
                s.m4scaving = 9;
                s.adpos = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.combat === 199 && s.neen === 11) {
              text(' ');
              link('withdraw', 'Stokke');
              text(' ');
            }
            text(' ');
            if (s.combat === 199 && (s.neen === 13 || s.neen === 14)) {
              text(' ');
              link('withdraw', 'Maps');
              text(' ');
            }
            text(' ');
            if (s.combat === 199 && s.neen === 51) {
              text(' ');
              link('withdraw', 'Marston');
              text(' ');
            }
            text(' ');
            if (s.combat === 199 && s.neen === 52) {
              text(' ');
              link('withdraw', 'Stokke');
              text(' ');
            }
            text('  ');
            if (s.newen >= 10 && s.newen <= 20) {
              t.blockw = true;
            }
            text(' ');
            if (s.combat === 191 && s.newen !== 2 && s.newen !== 4 && s.newen !== 5 && t.blockw === undefined) {
              text(' ');
              action('Withdraw', () => {
                text(' ');
                goto(s.passae);
                text(' ');
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            el('div', { class: 'interactbox' }, () => {
              html('<center><strong>- AVAILABLE AMMUNITION -</strong></center>');
              el('div', { class: 'left padd40left tex12px' }, () => {
                t.mcw = s.mcwpslot1;
                t.slot = 1;
                include('CheckAm');
                text(' ');
                t.mcw = s.mcwpslot2;
                text(' ');
                t.slot = 2;
                text(' ');
                include('CheckAm');
                text(' ');
                t.mcw = s.mcwpslot3;
                text(' ');
                t.slot = 3;
                text(' ');
                include('CheckAm');
                text(' ');
                t.mcw = s.mcwpslot4;
                text(' ');
                t.slot = 4;
                text(' ');
                include('CheckAm');
                text(' ');
                for (t.am of values(s.npc)) {
                  text(' ');
                  if (t.am.dayblock === 999 && t.am.traitammo <= 0) {
                    text(' ');
                    if (t.am.weapon === 'crossbow') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'resholderbig0h' }, () => {
                          el('strong', {}, () => {
                            show(t.am.girlname, '_am.girlname');
                            text(' (Crossbow):');
                          });
                        });
                        el('div', { class: 'resholder0h left' }, () => {
                          if (s.bolts <= 9) {
                            el('div', { class: 'red' }, () => {
                              show(s.bolts, '$bolts');
                              text(' (low)!');
                            });
                          } else {
                            print(setup.formatNumber(s.bolts));
                            text('.');
                          }
                        });
                      });
                      html('<br>');
                    }
                    text(' ');
                    if (t.am.weapon === 'prifle') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'resholderbig0h' }, () => {
                          el('strong', {}, () => {
                            show(t.am.girlname, '_am.girlname');
                            text(' (Pipe gun):');
                          });
                        });
                        el('div', { class: 'resholder0h left' }, () => {
                          if (s.a9mm <= 9) {
                            el('div', { class: 'red' }, () => {
                              show(s.a9mm, '$a9mm');
                              text(' (low)!');
                            });
                          } else {
                            print(setup.formatNumber(s.a9mm));
                            text('.');
                          }
                        });
                      });
                      html('<br>');
                    }
                    text(' ');
                    if (t.am.weapon === 'shotgun') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'resholderbig0h' }, () => {
                          el('strong', {}, () => {
                            show(t.am.girlname, '_am.girlname');
                            text(' (12g Shotgun):');
                          });
                        });
                        el('div', { class: 'resholder0h left' }, () => {
                          if (s.a12g <= 9) {
                            el('div', { class: 'red' }, () => {
                              show(s.a12g, '$a12g');
                              text(' (low)!');
                            });
                          } else {
                            print(setup.formatNumber(s.a12g));
                            text('.');
                          }
                        });
                      });
                      html('<br>');
                    }
                    text(' ');
                    if (t.am.weapon === 'pistol') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'resholderbig0h' }, () => {
                          el('strong', {}, () => {
                            show(t.am.girlname, '_am.girlname');
                            text(' (9 mm pistol):');
                          });
                        });
                        el('div', { class: 'resholder0h left' }, () => {
                          if (s.a9mm <= 9) {
                            el('div', { class: 'red' }, () => {
                              show(s.a9mm, '$a9mm');
                              text(' (low)!');
                            });
                          } else {
                            print(setup.formatNumber(s.a9mm));
                            text('.');
                          }
                        });
                      });
                      html('<br>');
                    }
                    text(' ');
                    if (t.am.weapon === 'revolver') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'resholderbig0h' }, () => {
                          el('strong', {}, () => {
                            show(t.am.girlname, '_am.girlname');
                            text(' (.45 Revolver):');
                          });
                        });
                        el('div', { class: 'resholder0h left' }, () => {
                          if (s.a45 <= 9) {
                            el('div', { class: 'red' }, () => {
                              show(s.a45, '$a45');
                              text(' (low)!');
                            });
                          } else {
                            print(setup.formatNumber(s.a45));
                            text('.');
                          }
                        });
                      });
                      html('<br>');
                    }
                    text(' ');
                    if (t.am.weapon === 'r55') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'resholderbig0h' }, () => {
                          el('strong', {}, () => {
                            show(t.am.girlname, '_am.girlname');
                            text(' (.50 R55 Revolver):');
                          });
                        });
                        el('div', { class: 'resholder0h left' }, () => {
                          if (s.a50 <= 9) {
                            el('div', { class: 'red' }, () => {
                              show(s.a50, '$a50');
                              text(' (low)!');
                            });
                          } else {
                            print(setup.formatNumber(s.a50));
                            text('.');
                          }
                        });
                      });
                      html('<br>');
                    }
                    text(' ');
                    if (t.am.weapon === 'automaticrifle') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'resholderbig0h' }, () => {
                          el('strong', {}, () => {
                            show(t.am.girlname, '_am.girlname');
                            text(' (7.62 Auto Rifle):');
                          });
                        });
                        el('div', { class: 'resholder0h left' }, () => {
                          if (s.a556 <= 9) {
                            el('div', { class: 'red' }, () => {
                              show(s.a556, '$a556');
                              text(' (low)!');
                            });
                          } else {
                            print(setup.formatNumber(s.a556));
                            text('.');
                          }
                        });
                      });
                      html('<br>');
                    }
                    text(' ');
                    if (t.am.weapon === 'rifle50') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'resholderbig0h' }, () => {
                          el('strong', {}, () => {
                            show(t.am.girlname, '_am.girlname');
                            text(' (.50 cal Rifle):');
                          });
                        });
                        el('div', { class: 'resholder0h left' }, () => {
                          if (s.a50 <= 9) {
                            el('div', { class: 'red' }, () => {
                              show(s.a50, '$a50');
                              text(' (low)!');
                            });
                          } else {
                            print(setup.formatNumber(s.a50));
                            text('.');
                          }
                        });
                      });
                      html('<br>');
                    }
                    text(' ');
                    if (t.am.weapon === 'rifle') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'resholderbig0h' }, () => {
                          el('strong', {}, () => {
                            show(t.am.girlname, '_am.girlname');
                            text(' (30-06 Rifle):');
                          });
                        });
                        el('div', { class: 'resholder0h left' }, () => {
                          if (s.a306 <= 9) {
                            el('div', { class: 'red' }, () => {
                              show(s.a306, '$a306');
                              text(' (low)!');
                            });
                          } else {
                            print(setup.formatNumber(s.a306));
                            text('.');
                          }
                        });
                      });
                      html('<br>');
                    }
                    text(' ');
                    if (t.am.weapon === 'coil') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'resholderbig0h' }, () => {
                          el('strong', {}, () => {
                            show(t.am.girlname, '_am.girlname');
                            text(' (MAG Coilgun):');
                          });
                        });
                        el('div', { class: 'resholder0h left' }, () => {
                          if (s.acoil <= 9) {
                            el('div', { class: 'red' }, () => {
                              show(s.acoil, '$acoil');
                              text(' (low)!');
                            });
                          } else {
                            print(setup.formatNumber(s.acoil));
                            text('.');
                          }
                        });
                      });
                      html('<br>');
                    }
                    text(' ');
                    if (t.am.weapon === 'plasma') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'resholderbig0h' }, () => {
                          el('strong', {}, () => {
                            show(t.am.girlname, '_am.girlname');
                            text(' (E-Cell Plasma Rifle):');
                          });
                        });
                        el('div', { class: 'resholder0h left' }, () => {
                          if (s.aenergy <= 9) {
                            el('div', { class: 'red' }, () => {
                              show(s.aenergy, '$aenergy');
                              text(' (low)!');
                            });
                          } else {
                            print(setup.formatNumber(s.aenergy));
                          }
                          text('.');
                        });
                      });
                      html('<br>');
                    }
                    text(' ');
                    if (t.am.weapon === 'cybercannon') {
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'resholderbig0h' }, () => {
                          el('strong', {}, () => {
                            show(t.am.girlname, '_am.girlname');
                            text(' (WEGA Cannon):');
                          });
                        });
                        el('div', { class: 'resholder0h left' }, () => {
                          if (s.awega <= 9) {
                            el('div', { class: 'red' }, () => {
                              show(s.awega, '$awega');
                              text(' (low)!');
                            });
                          } else {
                            print(setup.formatNumber(s.awega));
                          }
                          text('.');
                        });
                      });
                      html('<br>');
                    }
                    text(' ');
                  }
                  text('  ');
                }
              });
            });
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
          include('LockedPark');
        });
      });
    });
  });
  if (t.pausemusic !== true) {
    text(' ');
    include('ComSounds');
    text(' ');
  }
}
