// Migrated from Twine passage "Followers" (tags: no-transition gray menu).
import {
  action,
  audio,
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  include,
  link,
  s,
  setup,
  show,
  t,
  text,
} from '../../api';

export const meta = { name: 'Followers', tags: ['no-transition', 'gray', 'menu'] };

export default function p_Followers() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'wrapper' }, () => {
      include('GrIni');
      text(' ');
      if (s.wopos >= 4 && s.comesfromarm === true) {
        s.armchange = true;
      }
      text(' ');
      delete s.checkingstats;
      text(' ');
      if (s.comesfromhouse === true || s.armchange === true || s.comesfromcity === true || s.comesfromarena2 === true) {
        text(' ');
        include('CAuto');
        text(' ');
        t.inject = true;
        text(' ');
        delete s.comesfromarm;
        text(' ');
        delete s.armchange;
        text(' ');
        delete s.comesfromhouse;
        text(' ');
        delete s.comesfromarena2;
        text(' ');
      }
      text(' ');
      s.isinfollow = true;
      text(' ');
      if (s.stimmed === true) {
        text(' ');
        if (s.effect === true) {
          audio('stimmed', 'play');
        }
        text(' ');
      }
      text(' ');
      if (s.cs1_health < s.cs1_maxhealth) {
        t.okheal1 = true;
      }
      text(' ');
      if (s.cs2_health < s.cs2_maxhealth) {
        t.okheal2 = true;
      }
      text(' ');
      if (s.cs3_health < s.cs3_maxhealth) {
        t.okheal3 = true;
      }
      text(' ');
      if (s.cs4_health < s.cs4_maxhealth) {
        t.okheal4 = true;
      }
      text(' ');
      if (s.cs1_traitstima >= 100) {
        delete t.okheal1;
      }
      text(' ');
      if (s.cs2_traitstima >= 100) {
        delete t.okheal2;
      }
      text(' ');
      if (s.cs3_traitstima >= 100) {
        delete t.okheal3;
      }
      text(' ');
      if (s.cs4_traitstima >= 100) {
        delete t.okheal4;
      }
      text(' ');
      if (s.stimmed === true) {
        text(' ');
        include('CheckOut');
        text(' ');
        delete s.stimmed;
        text(' ');
      }
      el('div', { class: 'row' }, () => {
        el('div', { class: 'slavesides' }, () => {
          html('<div class="paddstory2"> <div class="headsign">Followers</div> </div><br>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'tellbox' }, () => {
              if (s.cslot1 >= 1) {
                html('<div class="tex10px"><br></div>');
                el('div', { class: 'signvendor' }, () => {
                  hovertip(
                    () => {
                      text('Health: ');
                      show(s.cs1_health, '$cs1_health');
                      text('/');
                      show(s.cs1_maxhealth, '$cs1_maxhealth');
                      html('.<br>Stamina points: ');
                      show(s.cs1_tempstamina, '$cs1_tempstamina');
                      text('/');
                      show(s.cs1_stamina, '$cs1_stamina');
                      text('.');
                    },
                    () => {
                      text(' ');
                      action(
                        () => show(s.cs1_name),
                        () => {
                          text(' ');
                          goto('Followers');
                          text(' ');
                          delete s.troopshow4;
                          text(' ');
                        },
                      );
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'troopbox' }, () => {
                    if (s.troopshow4 !== 1 && s.troopshow4 !== 2) {
                      text('  ');
                      if (s.cslot1 >= 0) {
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
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.troopshow4 === 1) {
                      html('<div class="tex8px"><br></div>');
                    }
                    text(' ');
                    if (s.troopshow4 === 2) {
                      html('<div class="tex8px"><br></div>');
                      t.armorshow = 4;
                      el('center', {}, () => {
                        include('Armament');
                      });
                    }
                    html('<div class="tex1px"><br></div>');
                    el('div', { class: 'spemeter padd20left' }, () => {
                      el('meter', {
                        class: 'fohe',
                        value: String(s.cs1_health),
                        min: '0',
                        max: String(s.cs1_maxhealth),
                      });
                    });
                  });
                  el('div', { class: 'troopbox2' }, () => {
                    if (s.troopshow4 !== 1 && s.wopos !== 86 && s.ver < 10830) {
                      el('div', { class: 'lighthover' }, () => {
                        action(
                          () => {
                            image(s.imgpath + 'Butt/troopbutt4.png');
                          },
                          () => {
                            text(' ');
                            if (s.cslot1 <= 49) {
                              text(' ');
                              goto('IssidInt');
                              text(' ');
                              s.activeissid = s.cslot1;
                              text(' ');
                              s.comesfromfollow = true;
                              text(' ');
                            }
                            text(' ');
                            if (s.cslot1 === 51) {
                              text(' ');
                              goto('SlaveInventory');
                              text(' ');
                              s.comesfromfollow = true;
                              text(' ');
                            }
                            text(' ');
                            if (s.cslot1 >= 52 || s.cslot1 === 50) {
                              text(' ');
                              goto('SlaveInventory');
                              text(' ');
                              s.comesfromfollow = true;
                              text(' ');
                              s.fromfollow = s.cslot1;
                              text(' ');
                              s.borrower = s.cslot1;
                              text(' ');
                            }
                            text(' ');
                          },
                        );
                      });
                    }
                    text(' ');
                    if (s.troopshow4 === 1 || s.wopos === 86 || s.ver >= 10830) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/troopbutt4.png');
                      });
                    }
                    html('<div class="tex5px"><br></div>');
                    if (s.troopshow4 !== 2) {
                      el('div', { class: 'lighthover' }, () => {
                        t.temp = s.cs1_actnpc;
                        t.temp += 1;
                        action(
                          () => {
                            image(s.imgpath + 'Butt/troopbutt2.png');
                          },
                          () => {
                            text(' ');
                            s.c_npc = 'av' + t.temp;
                            text(' ');
                            goto('SlaveInventory');
                            text(' ');
                            s.comesfromfollow = true;
                            text(' ');
                          },
                        );
                      });
                    }
                    text(' ');
                    if (s.troopshow4 === 2) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/troopbutt2.png');
                      });
                    }
                    html('<div class="tex5px"><br></div>');
                    if (s.ownstimb >= 1 && t.okheal1 === true) {
                      el('div', { class: 'lighthover' }, () => {
                        imageLink(s.imgpath + 'Butt/troopbutt3.png', 'Followers', () => {
                          s.ownstimb -= 1;
                          s.cs1_health += 20;
                          s.stimmed = true;
                          s.stimming = 4;
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/troopbutt3.png');
                      });
                    }
                  });
                });
              } else {
                html(
                  '<br><br><center> <div class="tex18px"><strong> FOLLOWER SLOT 1<br><br> UNASSIGNED</strong></div>' +
                    ' </center>',
                );
              }
            });
            el('div', { class: 'tellbox' }, () => {
              if (s.cslot2 >= 1) {
                html('<div class="tex10px"><br></div>');
                el('div', { class: 'signvendor' }, () => {
                  hovertip(
                    () => {
                      text('Health: ');
                      show(s.cs2_health, '$cs2_health');
                      text('/');
                      show(s.cs2_maxhealth, '$cs2_maxhealth');
                      html('.<br>Stamina points: ');
                      show(s.cs2_tempstamina, '$cs2_tempstamina');
                      text('/');
                      show(s.cs2_stamina, '$cs2_stamina');
                      text('.');
                    },
                    () => {
                      text(' ');
                      action(
                        () => show(s.cs2_name),
                        () => {
                          text(' ');
                          goto('Followers');
                          text(' ');
                          delete s.troopshow4;
                          text(' ');
                        },
                      );
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'troopbox' }, () => {
                    if (s.troopshow4 !== 1 && s.troopshow4 !== 2) {
                      text('  ');
                      if (s.cslot2 >= 0) {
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
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.troopshow4 === 1) {
                      html('<div class="tex8px"><br></div>');
                    }
                    text(' ');
                    if (s.troopshow4 === 2) {
                      html('<div class="tex8px"><br></div>');
                      t.armorshow = 4;
                      el('center', {}, () => {
                        include('Armament');
                      });
                    }
                    html('<div class="tex1px"><br></div>');
                    el('div', { class: 'spemeter padd20left' }, () => {
                      el('meter', {
                        class: 'fohe',
                        value: String(s.cs2_health),
                        min: '0',
                        max: String(s.cs2_maxhealth),
                      });
                    });
                  });
                  el('div', { class: 'troopbox2' }, () => {
                    if (s.troopshow4 !== 1 && s.wopos !== 86 && s.ver < 10830) {
                      text(' ');
                    }
                    if (s.troopshow4 === 1 || s.wopos === 86 || s.ver >= 10830) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/troopbutt4.png');
                      });
                    }
                    html('<div class="tex5px"><br></div>');
                    if (s.troopshow4 !== 2) {
                      el('div', { class: 'lighthover' }, () => {
                        t.temp2 = s.cs2_actnpc;
                        t.temp2 += 1;
                        action(
                          () => {
                            image(s.imgpath + 'Butt/troopbutt2.png');
                          },
                          () => {
                            text(' ');
                            s.c_npc = 'av' + t.temp2;
                            text(' ');
                            goto('SlaveInventory');
                            text(' ');
                            s.comesfromfollow = true;
                            text(' ');
                          },
                        );
                      });
                    }
                    text(' ');
                    if (s.troopshow4 === 2) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/troopbutt2.png');
                      });
                    }
                    html('<div class="tex5px"><br></div>');
                    if (s.ownstimb >= 1 && t.okheal2 === true) {
                      el('div', { class: 'lighthover' }, () => {
                        imageLink(s.imgpath + 'Butt/troopbutt3.png', 'Followers', () => {
                          s.ownstimb -= 1;
                          s.cs2_health += 20;
                          s.stimmed = true;
                          s.stimming = 4;
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/troopbutt3.png');
                      });
                    }
                  });
                });
              } else {
                html(
                  '<br><br><center> <div class="tex18px"><strong> FOLLOWER SLOT 2<br><br> UNASSIGNED</strong></div>' +
                    ' </center>',
                );
              }
            });
          });
          html('<br><br>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'tellbox' }, () => {
              if (s.cslot3 >= 1) {
                html('<div class="tex10px"><br></div>');
                el('div', { class: 'signvendor' }, () => {
                  hovertip(
                    () => {
                      text('Health: ');
                      show(s.cs3_health, '$cs3_health');
                      text('/');
                      show(s.cs3_maxhealth, '$cs3_maxhealth');
                      html('.<br>Stamina points: ');
                      show(s.cs3_tempstamina, '$cs3_tempstamina');
                      text('/');
                      show(s.cs3_stamina, '$cs3_stamina');
                      text('.');
                    },
                    () => {
                      text(' ');
                      action(
                        () => show(s.cs3_name),
                        () => {
                          text(' ');
                          goto('Followers');
                          text(' ');
                          delete s.troopshow4;
                          text(' ');
                        },
                      );
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'troopbox' }, () => {
                    if (s.troopshow4 !== 1 && s.troopshow4 !== 2) {
                      text('  ');
                      if (s.cslot3 >= 0) {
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
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.troopshow4 === 1) {
                      html('<div class="tex8px"><br></div>');
                    }
                    text(' ');
                    if (s.troopshow4 === 2) {
                      html('<div class="tex8px"><br></div>');
                      t.armorshow = 4;
                      el('center', {}, () => {
                        include('Armament');
                      });
                    }
                    html('<div class="tex1px"><br></div>');
                    el('div', { class: 'spemeter padd20left' }, () => {
                      el('meter', {
                        class: 'fohe',
                        value: String(s.cs3_health),
                        min: '0',
                        max: String(s.cs3_maxhealth),
                      });
                    });
                  });
                  el('div', { class: 'troopbox2' }, () => {
                    if (s.troopshow4 !== 1 && s.wopos !== 86 && s.ver < 10830) {
                      html('<div class="lighthover"> </div>');
                    }
                    text(' ');
                    if (s.troopshow4 === 1 || s.wopos === 86 || s.ver >= 10830) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/troopbutt4.png');
                      });
                    }
                    html('<div class="tex5px"><br></div>');
                    if (s.troopshow4 !== 2) {
                      el('div', { class: 'lighthover' }, () => {
                        t.temp3 = s.cs3_actnpc;
                        t.temp3 += 1;
                        action(
                          () => {
                            image(s.imgpath + 'Butt/troopbutt2.png');
                          },
                          () => {
                            text(' ');
                            s.c_npc = 'av' + t.temp3;
                            text(' ');
                            goto('SlaveInventory');
                            text(' ');
                            s.comesfromfollow = true;
                            text(' ');
                          },
                        );
                      });
                    }
                    text(' ');
                    if (s.troopshow4 === 2) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/troopbutt2.png');
                      });
                    }
                    html('<div class="tex5px"><br></div>');
                    if (s.ownstimb >= 1 && t.okheal3 === true) {
                      el('div', { class: 'lighthover' }, () => {
                        imageLink(s.imgpath + 'Butt/troopbutt3.png', 'Followers', () => {
                          s.ownstimb -= 1;
                          s.cs3_health += 20;
                          s.stimmed = true;
                          s.stimming = 4;
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/troopbutt3.png');
                      });
                    }
                  });
                });
              } else {
                html(
                  '<br><br><center> <div class="tex18px"><strong> FOLLOWER SLOT 3<br><br> UNASSIGNED</strong></div>' +
                    ' </center>',
                );
              }
            });
            el('div', { class: 'tellbox' }, () => {
              if (s.cslot4 >= 1) {
                html('<div class="tex10px"><br></div>');
                el('div', { class: 'signvendor' }, () => {
                  hovertip(
                    () => {
                      text('Health: ');
                      show(s.cs4_health, '$cs4_health');
                      text('/');
                      show(s.cs4_maxhealth, '$cs4_maxhealth');
                      html('.<br>Stamina points: ');
                      show(s.cs4_tempstamina, '$cs4_tempstamina');
                      text('/');
                      show(s.cs4_stamina, '$cs4_stamina');
                      text('.');
                    },
                    () => {
                      text(' ');
                      action(
                        () => show(s.cs4_name),
                        () => {
                          text(' ');
                          goto('Followers');
                          text(' ');
                          delete s.troopshow4;
                          text(' ');
                        },
                      );
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'troopbox' }, () => {
                    if (s.troopshow4 !== 1 && s.troopshow4 !== 2) {
                      text('  ');
                      if (s.cslot4 >= 0) {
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
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.troopshow4 === 1) {
                      html('<div class="tex8px"><br></div>');
                    }
                    text(' ');
                    if (s.troopshow4 === 2) {
                      html('<div class="tex8px"><br></div>');
                      t.armorshow = 4;
                      el('center', {}, () => {
                        include('Armament');
                      });
                    }
                    html('<div class="tex1px"><br></div>');
                    el('div', { class: 'spemeter padd20left' }, () => {
                      el('meter', {
                        class: 'fohe',
                        value: String(s.cs4_health),
                        min: '0',
                        max: String(s.cs4_maxhealth),
                      });
                    });
                  });
                  el('div', { class: 'troopbox2' }, () => {
                    if (s.troopshow4 !== 1 && s.wopos !== 86 && s.ver < 10830) {
                      el('div', { class: 'lighthover' }, () => {
                        action(
                          () => {
                            image(s.imgpath + 'Butt/troopbutt4.png');
                          },
                          () => {
                            text(' ');
                          },
                        );
                      });
                    }
                    text(' ');
                    if (s.troopshow4 === 1 || s.wopos === 86 || s.ver >= 10830) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/troopbutt4.png');
                      });
                    }
                    html('<div class="tex5px"><br></div>');
                    if (s.troopshow4 !== 2) {
                      el('div', { class: 'lighthover' }, () => {
                        t.temp4 = s.cs4_actnpc;
                        t.temp4 += 1;
                        action(
                          () => {
                            image(s.imgpath + 'Butt/troopbutt2.png');
                          },
                          () => {
                            text(' ');
                            s.c_npc = 'av' + t.temp4;
                            text(' ');
                            goto('SlaveInventory');
                            text(' ');
                            s.comesfromfollow = true;
                            text(' ');
                          },
                        );
                      });
                    }
                    text(' ');
                    if (s.troopshow4 === 2) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/troopbutt2.png');
                      });
                    }
                    html('<div class="tex5px"><br></div>');
                    if (s.ownstimb >= 1 && t.okheal4 === true) {
                      el('div', { class: 'lighthover' }, () => {
                        imageLink(s.imgpath + 'Butt/troopbutt3.png', 'Followers', () => {
                          s.ownstimb -= 1;
                          s.cs4_health += 20;
                          s.stimmed = true;
                          s.stimming = 4;
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/troopbutt3.png');
                      });
                    }
                  });
                });
              } else {
                html(
                  '<br><br><center> <div class="tex18px"><strong> FOLLOWER SLOT 4<br><br> UNASSIGNED</strong></div>' +
                    ' </center>',
                );
              }
            });
          });
          if (s.cs1_health >= s.cs1_maxhealth) {
            s.cs1_health = s.cs1_maxhealth;
          }
          if (s.cs2_health >= s.cs2_maxhealth) {
            s.cs2_health = s.cs2_maxhealth;
          }
          if (s.cs3_health >= s.cs3_maxhealth) {
            s.cs3_health = s.cs3_maxhealth;
          }
          if (s.cs4_health >= s.cs4_maxhealth) {
            s.cs4_health = s.cs4_maxhealth;
          }
          if (t.inject === true) {
            text(' ');
            include('CheckOut');
            text(' ');
          }
          text('  ');
          if (s.comesfromfollow === true) {
            text(' ');
            include('CheckIn');
            text(' ');
          }
          html('<br><br>');
          el('div', { class: 'ulsmall lowbottom2' }, () => {
            action(
              'Return',
              () => {
                delete s.troopshow;
                delete s.troopshow2;
                delete s.troopshow3;
                delete s.troopshow4;
                delete s.slave2active;
                s.wasino = true;
                delete s.isinfollow;
              },
              s.return,
            );
          });
          delete s.fromfollow;
          delete s.stopfromfollow;
          delete s.comesfromfollow;
          delete s.borrower;
        });
        el('div', { class: 'slavesides' }, () => {
          if (s.follpage === undefined) {
            s.follpage = 1;
          }
          el('center', {}, () => {
            el('div', { class: 'grtop' }, () => {
              html('<br>');
              el('div', { class: 'row' }, () => {
                html('<div class="resholder"></div>');
                el('div', { class: 'resholder right' }, () => {
                  html('<div class="tex5px"><br></div>');
                  if (s.follpage >= 2) {
                    el('div', { class: 'lighthover' }, () => {
                      imageLink(s.imgpath + 'Butt/carrowleft.png', 'Followers', () => {
                        s.follpage -= 1;
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/carrowleft.png');
                    });
                  }
                });
                html('<div class="resholderbig"></div><div class="resholderbig"></div>');
                el('div', { class: 'resholder left' }, () => {
                  html('<div class="tex5px"><br></div>');
                  if (s.follpage <= 1) {
                    el('div', { class: 'lighthover' }, () => {
                      imageLink(s.imgpath + 'Butt/carrowright.png', 'Followers', () => {
                        s.follpage += 1;
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/carrowright.png');
                    });
                  }
                });
                html('<div class="resholder"></div>');
              });
            });
          });
          el('div', { class: 'nudge24right' }, () => {
            el('div', { class: 'headsign' }, () => {
              if (s.follpage === 1) {
                text('Support');
              } else {
                text('Groups');
              }
            });
          });
          html('<br>');
          if (s.follpage === 1) {
            if (s.camp === undefined) {
              s.camp = 0;
            }
            t.party = s.followers;
            t.party += 1;
            t.maxsl = t.party;
            t.maxsl += 1;
            t.camp = s.camp;
            el('div', { class: 'nudge24right' }, () => {
              el('div', { class: 'row center padd80left padd80right' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue' }, () => {
                    html('<div class="tex12px">CREW</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(t.party, '_party');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue' }, () => {
                    html('<div class="tex12px">TENDSTIMS</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.ownstimb, '$ownstimb');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue' }, () => {
                    html('<div class="tex12px">RATIONS</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.foodstuff, '$foodstuff');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue' }, () => {
                    html('<div class="tex12px">MULES</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      if (t.camp <= 1) {
                        text('0');
                      } else {
                        text('2');
                      }
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue' }, () => {
                    html('<div class="tex12px">CAPTIVES</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.takensl, '$takensl');
                      text('/');
                      show(t.maxsl, '_maxsl');
                    });
                  });
                });
              });
              html('<br><br><br>');
              if (t.camp === 0) {
                image(s.imgpath + 'ch/camp0.png');
              }
              text(' ');
              if (t.camp === 1) {
                image(s.imgpath + 'ch/camp1.png');
              }
              text(' ');
              if (t.camp === 2) {
                image(s.imgpath + 'ch/camp2.png');
              }
              html('<br>');
              el('center', {}, () => {
                el('strong', {}, () => {
                  el('div', { class: 'tex19px' }, () => {
                    text('CAMP LEVEL: ');
                    show(t.camp, '_camp');
                  });
                });
              });
              html('<br>');
              el('div', { class: 'padd40left' }, () => {
                el('div', { class: 'padd80left tex18px' }, () => {
                  el('li', {}, () => {
                    html('<strong>End Day command:</strong> ');
                    if (t.camp === 0) {
                      text('N/A');
                    }
                    if (t.camp === 1) {
                      text('Yes (-2 SP)');
                    }
                    if (t.camp === 2) {
                      text('Yes (+1 SP)');
                    }
                  });
                  el('li', {}, () => {
                    html('<strong>Relax command:</strong> ');
                    if (t.camp === 0) {
                      text('N/A');
                    }
                    if (t.camp === 1) {
                      text('Yes (+2 SP)');
                    }
                    if (t.camp === 2) {
                      text('Yes (+4 SP)');
                    }
                  });
                  el('li', {}, () => {
                    html('<strong>Crafting:</strong> ');
                    if (t.camp === 0) {
                      text('N/A');
                    }
                    if (t.camp === 1) {
                      text('Cooking only');
                    }
                    if (t.camp === 2) {
                      text('Cooking, repair work, simple items');
                    }
                  });
                });
                el('div', { class: 'padd40left' }, () => {
                  html('<br>');
                  el('em', {}, () => {
                    if (t.camp === 0) {
                      html('Only a blanket to cover your shoulders during cold nights.<br><br>');
                    }
                    if (t.camp === 1) {
                      html('A tent, cooking gear, rope and two big bags for carrying water and rations.<br><br>');
                    }
                    if (t.camp === 2) {
                      text(
                        'A cozy pavilion, basic furniture, six large bags for water and provisions, digging equipment and two mules to carry it all.',
                      );
                    }
                  });
                });
              });
              html('<br><br><br>');
              el('div', { class: 'lowbottom2' }, () => {
                html('<strong>UPGRADE</strong><br>');
                el('div', { class: 'row ul' }, () => {
                  if (s.cash >= 400 && s.camp === 0) {
                    link('Lvl. 1 ($400)', 'Followers', () => {
                      s.camp = 1;
                      s.cash -= 400;
                    });
                  } else {
                    html('<p class="usedpass">Lvl. 1 ($400)</p>');
                  }
                  text(' ');
                  if (s.cash >= 1900 && s.camp === 1) {
                    link('Lvl. 2 ($1,900)', 'Followers', () => {
                      s.camp = 2;
                      s.cash -= 1900;
                    });
                  } else {
                    html('<p class="usedpass">Lvl. 2 ($1,900)</p>');
                  }
                  delete s.comesfromfollow3;
                });
              });
            });
          }
          text(' ');
          if (s.mch.yardslot1.type === 5 && s.mch.yardslot1.level2 >= 2) {
            t.travel = 1;
            t.groupok = true;
          }
          text(' ');
          if (s.mch.yardslot2.type === 5 && s.mch.yardslot2.level2 >= 2) {
            t.travel = 1;
            t.groupok = true;
          }
          text(' ');
          if (s.wopos <= 3) {
            t.groupok = true;
          }
          text(' ');
          if (s.wopos >= 120) {
            delete t.groupok;
          }
          text(' ');
          if (s.follpage === 2) {
            el('div', { class: 'grouph' }, () => {
              if (t.groupok === true) {
                text(' ');
                include('Groups');
                text(' ');
              } else {
                html(
                  '<br><br><strong> <center> FOLLOWER GROUPS UNAVAILABLE!<br> MOVE CLOSER TO YOUR HOME! </center>' +
                    ' </strong> ',
                );
              }
            });
          }
        });
      });
    });
  });
}
