// Migrated from Twine passage "SMenu2" (tags: nobr gray no-transition).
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
  random,
  replace,
  s,
  setup,
  show,
  t,
  text,
  textbox,
  values,
} from '../../api';

export const meta = { name: 'SMenu2', tags: ['nobr', 'gray', 'no-transition'] };

export default function p_SMenu2() {
  setup.raanaGarrisonNormalizeJobsV1682();
  text(' ');
  if (s.maxpro === undefined) {
    s.maxpro = 8;
  }
  text('  ');
  setup.raanaGarrisonEnsureSlotsV1645();
  text(' ');
  if (s.npcpage.number >= 18 && s.npcpage.number > 17 + setup.raanaGarrisonDormLevelV1645()) {
    text(' ');
    s.npcpage.number = 1;
  }
  text(' ');
  if (s.removeall === true) {
    text(' ');
    include('DelAll');
    text(' ');
    delete s.removeall;
    text(' ');
  }
  text(' ');
  s.tryingplug = 0;
  text(' ');
  s.sexacts = false;
  text(' ');
  delete s.slote;
  text('  ');
  if (s.clearslotes === undefined) {
    text(' ');
    for (t.cleared of values(s.npc)) {
      text(' ');
      if (t.cleared.actnpc >= 99 && t.cleared.state <= 0) {
        text(' ');
        t.cleared.state = -1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.clearslotes = 1;
    text(' ');
  }
  text(' ');
  delete s.gonnadock;
  text(' ');
  delete s.gonnahunt;
  text(' ');
  delete s.gonnapir;
  text(' ');
  delete s.firstinv;
  text(' ');
  delete s.justsold;
  text(' ');
  delete s.gonnasellwat;
  text(' ');
  delete s.gonnasellcrystal;
  text(' ');
  delete s.gonnashower;
  text(' ');
  delete s.gonnamedic;
  text(' ');
  delete s.mychild;
  text(' ');
  delete s.mother;
  text(' ');
  s.serfsay = random(1, 5);
  text(' ');
  s.girlroll = random(0, 4);
  text(' ');
  if (s.maxarenanpcs === undefined) {
    text(' ');
    s.arenanpcs = 0;
    text(' ');
  }
  text(' ');
  include('GuardPool');
  text(' ');
  s.maxarenanpcs = 3;
  text(' ');
  if (s.credit >= 15000) {
    s.maxarenanpcs += 1;
  }
  text(' ');
  if (s.credit >= 50000) {
    s.maxarenanpcs += 1;
  }
  text(' ');
  if (s.credit >= 100000) {
    s.maxarenanpcs += 1;
  }
  text(' ');
  if (s.menus !== 4) {
    text(' ');
    include('ResetAllValues');
    text(' ');
  }
  text(' ');
  include('MasterChange');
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
  if (s.comesfromcity === true) {
    text(' ');
    delete s.activeslot;
    text(' ');
    delete s.activenpc;
    text(' ');
    s.menus = 0;
    text(' ');
  }
  t.isinmenu = true;
  delete s.checkingstats;
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'slavesides' }, () => {
          if (s.menus !== 'gagga') {
            delete s.tempsleep;
            t.smallcall = true;
            html('<br>');
            if (s.npcpage.number === 1) {
              text(' ');
              s.call2 = [0, 1, 2, 3, 4, 5, 6, 7, 8];
              text(' ');
            }
            if (s.npcpage.number === 2) {
              text(' ');
              s.call2 = [0, 9, 10, 11, 12, 13, 14, 15, 16];
              text(' ');
            }
            if (s.npcpage.number === 3) {
              text(' ');
              s.call2 = [0, 17, 18, 19, 20, 21, 22, 23, 24];
              text(' ');
            }
            if (s.npcpage.number === 4) {
              text(' ');
              s.call2 = [0, 25, 26, 27, 28, 29, 30, 31, 32];
              text(' ');
            }
            if (s.npcpage.number === 5) {
              text(' ');
              s.call2 = [0, 33, 34, 35, 36, 37, 38, 39, 40];
              text(' ');
            }
            if (s.npcpage.number === 6) {
              text(' ');
              s.call2 = [0, 41, 42, 43, 44, 45, 46, 47, 48];
              text(' ');
            }
            if (s.npcpage.number === 7) {
              text(' ');
              s.call2 = [0, 49, 50, 51, 52, 53, 54, 55, 56];
              text(' ');
            }
            if (s.npcpage.number === 8) {
              text(' ');
              s.call2 = [0, 57, 58, 59, 60, 61, 62, 63, 64];
              text(' ');
            }
            if (s.npcpage.number === 9) {
              text(' ');
              s.call2 = [0, 65, 66, 67, 68, 69, 70, 71, 72];
              text(' ');
            }
            if (s.npcpage.number === 10) {
              text(' ');
              s.call2 = [0, 73, 74, 75, 76, 77, 78, 79, 80];
              text(' ');
            }
            if (s.npcpage.number === 11) {
              text(' ');
              s.call2 = [0, 81, 82, 83, 84, 85, 86, 87, 88];
              text(' ');
            }
            if (s.npcpage.number === 12) {
              text(' ');
              s.call2 = [0, 89, 90, 91, 92, 93, 94, 95, 96];
              text(' ');
            }
            if (s.npcpage.number === 13) {
              text(' ');
              s.call2 = [0, 97, 98, 99, 100, 101, 102, 103, 104];
              text(' ');
            }
            if (s.npcpage.number === 14) {
              text(' ');
              s.call2 = [0, 105, 106, 107, 108, 109, 110, 111, 112];
              text(' ');
            }
            if (s.npcpage.number === 15) {
              text(' ');
              s.call2 = [0, 113, 114, 115, 116, 117, 118, 119, 120];
              text(' ');
            }
            if (s.npcpage.number === 16) {
              text(' ');
              s.call2 = [0, 121, 122, 123, 124, 125, 126, 127, 128];
              text(' ');
            }
            include('RaanaManhunterInit');
            text(' ');
            if (s.npcpage.number === 17) {
              text(' ');
              s.call2 = [0, 129, 130, 131, 132, 133, 134, 135, 136];
              text(' ');
              s.npcpage.name17 = 'MANHUNTERS';
              text(' ');
            }
            text('  ');
            if (s.npcpage.number === 18) {
              s.call2 = [0, 137, 138, 139, 140, 141, 142, 143, 144];
            }
            text(' ');
            if (s.npcpage.number === 19) {
              s.call2 = [0, 145, 146, 147, 148, 149, 150, 151, 152];
            }
            text(' ');
            if (s.npcpage.number === 20) {
              s.call2 = [0, 153, 154, 155, 156, 157, 158, 159, 160];
            }
            text(' ');
            if (s.npcpage.number === 1) {
              if (s.changename === true) {
                s.npcpage.name1 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name1;
            }
            text(' ');
            if (s.npcpage.number === 2) {
              if (s.changename === true) {
                s.npcpage.name2 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name2;
            }
            text(' ');
            if (s.npcpage.number === 3) {
              if (s.changename === true) {
                s.npcpage.name3 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name3;
            }
            text(' ');
            if (s.npcpage.number === 4) {
              if (s.changename === true) {
                s.npcpage.name4 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name4;
            }
            text(' ');
            if (s.npcpage.number === 5) {
              if (s.changename === true) {
                s.npcpage.name5 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name5;
            }
            text(' ');
            if (s.npcpage.number === 6) {
              if (s.changename === true) {
                s.npcpage.name6 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name6;
            }
            text(' ');
            if (s.npcpage.number === 7) {
              if (s.changename === true) {
                s.npcpage.name7 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name7;
            }
            text(' ');
            if (s.npcpage.number === 8) {
              if (s.changename === true) {
                s.npcpage.name8 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name8;
            }
            text(' ');
            if (s.npcpage.number === 9) {
              if (s.changename === true) {
                s.npcpage.name9 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name9;
            }
            text(' ');
            if (s.npcpage.number === 10) {
              if (s.changename === true) {
                s.npcpage.name10 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name10;
            }
            text(' ');
            if (s.npcpage.number === 11) {
              if (s.changename === true) {
                s.npcpage.name11 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name11;
            }
            text(' ');
            if (s.npcpage.number === 12) {
              if (s.changename === true) {
                s.npcpage.name12 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name12;
            }
            text(' ');
            if (s.npcpage.number === 13) {
              if (s.changename === true) {
                s.npcpage.name13 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name13;
            }
            text(' ');
            if (s.npcpage.number === 14) {
              if (s.changename === true) {
                s.npcpage.name14 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name14;
            }
            text(' ');
            if (s.npcpage.number === 15) {
              if (s.changename === true) {
                s.npcpage.name15 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name15;
            }
            text(' ');
            if (s.npcpage.number === 16) {
              if (s.changename === true) {
                s.npcpage.name16 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name16;
            }
            text(' ');
            if (s.npcpage.number === 17) {
              t.pagename = s.npcpage.name17;
            }
            text(' ');
            if (s.npcpage.number === 18) {
              if (s.changename === true) {
                s.npcpage.name18 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name18;
            }
            text(' ');
            if (s.npcpage.number === 19) {
              if (s.changename === true) {
                s.npcpage.name19 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name19;
            }
            text(' ');
            if (s.npcpage.number === 20) {
              if (s.changename === true) {
                s.npcpage.name20 = s.npcpagetemp;
              }
              t.pagename = s.npcpage.name20;
            }
            text(' ');
            delete s.npcpagetemp;
            text(' ');
            delete s.changename;
            text(' ');
            if (s.inputname !== true && s.changeallow !== true && s.renamenpc !== true) {
              text(' ');
              t.nor = 7;
              text(' ');
              if (s.bigdorms === true) {
                t.nor = 9;
              }
              text(' ');
              if (s.exhouse === true) {
                t.nor = 11;
              }
              text(' ');
              if (s.ownannex2 === true) {
                t.nor = 15;
              }
              text(' ');
              if (s.nogroups === true) {
                el('center', {}, () => {
                  el('div', { class: 'storytop' }, () => {
                    el('div', { class: 'row padd20left' }, () => {
                      html('<div class="resholder"></div>');
                      el('div', { class: 'resholder right' }, () => {
                        html('<div class="tex5px"><br></div>');
                        if (s.npcpage.number === 17 && setup.raanaGarrisonDormLevelV1645() >= 1) {
                          el('div', { class: 'lighthover' }, () => {
                            imageLink(s.imgpath + 'Butt/carrowleft.png', 'SMenu2', () => {
                              s.npcpage.number = 17 + setup.raanaGarrisonDormLevelV1645();
                            });
                          });
                        } else if (s.npcpage.number === 17) {
                          el('div', { class: 'lighthover' }, () => {
                            imageLink(s.imgpath + 'Butt/carrowleft.png', 'SMenu2', () => {
                              s.npcpage.number = t.nor + 1;
                            });
                          });
                        } else if (s.npcpage.number === 18) {
                          el('div', { class: 'lighthover' }, () => {
                            imageLink(s.imgpath + 'Butt/carrowleft.png', 'SMenu2', () => {
                              s.npcpage.number = t.nor + 1;
                            });
                          });
                        } else if (s.npcpage.number >= 2) {
                          el('div', { class: 'lighthover' }, () => {
                            imageLink(s.imgpath + 'Butt/carrowleft.png', 'SMenu2', () => {
                              s.npcpage.number -= 1;
                            });
                          });
                        } else {
                          el('div', { class: 'opac' }, () => {
                            image(s.imgpath + 'Butt/carrowleft.png');
                          });
                        }
                      });
                      el('div', { class: 'mediumsign' }, () => {
                        if (s.npcpage.number === 17) {
                          text('MANHUNTERS');
                        } else {
                          link(
                            () => show(t.pagename, '_pagename'),
                            'SMenu2',
                            () => {
                              s.inputname = true;
                            },
                          );
                        }
                      });
                      el('div', { class: 'resholder left' }, () => {
                        html('<div class="tex5px"><br></div>');
                        if (s.npcpage.number === 17) {
                          el('div', { class: 'opac' }, () => {
                            image(s.imgpath + 'Butt/carrowright.png');
                          });
                        } else if (s.npcpage.number === t.nor + 1 && setup.raanaGarrisonDormLevelV1645() >= 1) {
                          el('div', { class: 'lighthover' }, () => {
                            imageLink(s.imgpath + 'Butt/carrowright.png', 'SMenu2', () => {
                              s.npcpage.number = 18;
                            });
                          });
                        } else if (
                          s.npcpage.number >= 18 &&
                          s.npcpage.number < 17 + setup.raanaGarrisonDormLevelV1645()
                        ) {
                          el('div', { class: 'lighthover' }, () => {
                            imageLink(s.imgpath + 'Butt/carrowright.png', 'SMenu2', () => {
                              s.npcpage.number += 1;
                            });
                          });
                        } else if (s.npcpage.number <= t.nor) {
                          el('div', { class: 'lighthover' }, () => {
                            imageLink(s.imgpath + 'Butt/carrowright.png', 'SMenu2', () => {
                              s.npcpage.number += 1;
                            });
                          });
                        } else if (
                          s.manout.built === 1 ||
                          s.slot[129] >= 1 ||
                          s.slot[130] >= 1 ||
                          s.slot[131] >= 1 ||
                          s.slot[132] >= 1 ||
                          s.slot[133] >= 1 ||
                          s.slot[134] >= 1 ||
                          s.slot[135] >= 1 ||
                          s.slot[136] >= 1
                        ) {
                          el('div', { class: 'lighthover' }, () => {
                            hovertip('Manhunters', () => {
                              imageLink(s.imgpath + 'Butt/carrowright.png', 'SMenu2', () => {
                                s.npcpage.number = 17;
                              });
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
              } else {
                el('div', { class: 'storytop2' }, () => {
                  include('NPCG');
                });
              }
              html('<br><div class="tex5px"><br></div>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'padd20left' }, () => {
                  el('div', { class: 'row' }, () => {
                    t.call = s.call2[1];
                    t.call3 = t.call;
                    if (s.activeslot === s.call2[1]) {
                      el('div', { class: 'slup' }, () => {
                        include('SlHolder2');
                      });
                    } else {
                      text(' ');
                      include('SlHolder2');
                      text(' ');
                    }
                    t.call = s.call2[2];
                    t.call3 = t.call;
                    el('div', { class: 'padd20left' }, () => {
                      if (s.activeslot === s.call2[2]) {
                        el('div', { class: 'slup' }, () => {
                          include('SlHolder2');
                        });
                      } else {
                        text(' ');
                        include('SlHolder2');
                        text(' ');
                      }
                    });
                  });
                  html('<div class="tex5px"><br></div>');
                  el('div', { class: 'row' }, () => {
                    t.call = s.call2[3];
                    t.call3 = t.call;
                    if (s.activeslot === s.call2[3]) {
                      el('div', { class: 'slup' }, () => {
                        include('SlHolder2');
                      });
                    } else {
                      text(' ');
                      include('SlHolder2');
                      text(' ');
                    }
                    t.call = s.call2[4];
                    t.call3 = t.call;
                    el('div', { class: 'padd20left' }, () => {
                      if (s.activeslot === s.call2[4]) {
                        el('div', { class: 'slup' }, () => {
                          include('SlHolder2');
                        });
                      } else {
                        text(' ');
                        include('SlHolder2');
                        text(' ');
                      }
                    });
                  });
                  html('<div class="tex5px"><br></div>');
                  el('div', { class: 'row' }, () => {
                    t.call = s.call2[5];
                    t.call3 = t.call;
                    if (s.activeslot === s.call2[5]) {
                      el('div', { class: 'slup' }, () => {
                        include('SlHolder2');
                      });
                    } else {
                      text(' ');
                      include('SlHolder2');
                      text(' ');
                    }
                    t.call = s.call2[6];
                    t.call3 = t.call;
                    el('div', { class: 'padd20left' }, () => {
                      if (s.activeslot === s.call2[6]) {
                        el('div', { class: 'slup' }, () => {
                          include('SlHolder2');
                        });
                      } else {
                        text(' ');
                        include('SlHolder2');
                        text(' ');
                      }
                    });
                  });
                  html('<div class="tex5px"><br></div>');
                  el('div', { class: 'row' }, () => {
                    t.call = s.call2[7];
                    t.call3 = t.call;
                    if (s.activeslot === s.call2[7]) {
                      el('div', { class: 'slup' }, () => {
                        include('SlHolder2');
                      });
                    } else {
                      text(' ');
                      include('SlHolder2');
                      text(' ');
                    }
                    t.call = s.call2[8];
                    t.call3 = t.call;
                    el('div', { class: 'padd20left' }, () => {
                      if (s.activeslot === s.call2[8]) {
                        el('div', { class: 'slup' }, () => {
                          include('SlHolder2');
                        });
                      } else {
                        text(' ');
                        include('SlHolder2');
                        text(' ');
                      }
                    });
                  });
                });
              });
              el('div', { class: 'lowbottom ulsmall padd20left' }, () => {
                el('div', { class: 'row' }, () => {
                  if (s.comesfromcity === true) {
                    text(' ');
                    action('return', () => {
                      text(' ');
                      goto(s.passage2);
                      text(' ');
                      delete s.comesfromcity;
                      text(' ');
                      include('LoadFollow');
                      text(' ');
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Leave house', 'Red', () => {
                      s.noclick = true;
                      s.dooropen1 = true;
                      s.comesfromhouse = true;
                      s.comesfromhouse2 = true;
                    });
                    text(' ');
                    action('Return', () => {
                      text(' ');
                      goto('Home');
                      text(' ');
                      delete s.activeslot;
                      text(' ');
                    });
                    text(' ');
                    action('Yard', () => {
                      text(' ');
                      goto('House');
                      text(' ');
                      delete s.activeslot;
                      text(' ');
                      s.activehouse = 1;
                      text(' ');
                      s.event2 = 0;
                      text(' ');
                      s.event = 0;
                      text(' ');
                    });
                    text('  ');
                  }
                });
              });
            }
            text(' ');
            if (s.changecall !== true && s.inputname !== true && s.changeallow !== true && s.renamenpc !== true) {
              el('div', { class: 'delall highest' }, () => {
                if (s.followers >= 1) {
                  el('div', { class: 'lighthover' }, () => {
                    hovertip('Clear all followers', () => {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + 'Butt/slbutt32b.png');
                        },
                        () => {
                          text(' ');
                          goto('SMenu2');
                          text(' ');
                          s.removeall = true;
                          text(' ');
                        },
                      );
                      text(' ');
                    });
                  });
                }
              });
            }
            text('  ');
          }
          text(' ');
          if (s.inputname === true && s.changecall !== true) {
            s.npcpagetemp = t.pagename;
            el('center', {}, () => {
              html('<strong>RENAME PAGE</strong><br>');
              textbox('$npcpagetemp', '');
              html('<br><br>');
              el('div', { class: 'ulvendor' }, () => {
                action('Continue', () => {
                  text(' \t');
                  s.npcpagetemp = s.npcpagetemp.trim();
                  text(' ');
                  delete s.inputname;
                  text(' ');
                  s.changename = true;
                  text(' \t');
                  if (s.npcpagetemp === '') {
                    text(' \t\t');
                    replace('#input-error', () => {
                      html('<center>Please enter at least one character.</center>');
                    });
                    text(' \t');
                  } else {
                    text(' \t\t');
                    goto('SMenu2');
                    text(' \t');
                  }
                  text(' ');
                });
              });
              html('<span id="input-error"></span>');
            });
          }
        });
        el('div', { class: 'slavesides' }, () => {
          if (s.activeslot === undefined) {
            text(' ');
            if (s.move2 !== true) {
              html('<br>');
            }
            text(' ');
            if (t.anselhead === true) {
              html('<br><br>');
              if (s.quest_tut === 4) {
                el('center', {}, () => {
                  html('<div class="tex19px"> <strong>TUTORIAL (PART III)</strong> </div>');
                  el('div', { class: 'scale70' }, () => {
                    image(s.imgpath + 'Av26/edu_good.png');
                  });
                });
                html(
                  '<br><div class="padd50right padd50left left"> <em>' +
                    " Great! Thanks for the trust, brother. I'll be aiding you in combat from now on. <br>" +
                    "There are still some stuff I want to show you before we're ready to head out. Yeah, that's right. I got this, ehm, issue we need to handle immediately if we want to save our faces. </em>" +
                    ' <br><br> <strong>INSTRUCTIONS</strong><br>' +
                    " You can manage an NPC's weapons, armor and applications in his Inventory. Let's prepare Ansel for whatever adventure he has planned for you. <br>" +
                    "Enter Ansel's Inventory by clicking on the <em>satchel icon</em> just to the right of his <em>" +
                    'Add follower</em> button. </div>',
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.videos === 1 && s.move2 !== true) {
                text(' ');
                image(t.imgvid + 'annexout.gif');
                text(' ');
              } else if (s.move2 === true) {
                text(' ');
                include('Move2');
                text(' ');
              } else {
                text(' ');
                t.an = 0;
                text(' ');
                for (t.ann of values(s.npc)) {
                  text(' ');
                  if (t.ann.state === 1 && t.ann.girlid === s.ranan && t.ann.bondage <= 0 && t.ann.health >= 1) {
                    text(' ');
                    t.an = t.ann.girlid;
                    text(' ');
                  }
                  text(' ');
                }
                el('div', { class: 'annexpic' }, () => {
                  image(s.imgpath + 'Home/annexout' + t.an + '.jpg');
                });
              }
              text(' ');
            }
            text(' ');
          } else {
            text('  ');
            t.npc = s.npc;
            text(' ');
            t.skeys = Object.keys(t.npc);
            text(' ');
            s.c_npc = t.skeys[s.activenpc];
            text(' ');
            t.npc = s.npc[s.c_npc];
            text(' ');
            include('IniTop');
            text(' ');
            if (s.pnewnpc === true) {
              text(' ');
              if (t.npc.dayblock !== 19) {
                delete s.eduset;
              }
              text(' ');
              delete s.workchange2;
              text(' ');
              delete s.pnewnpc;
              text(' ');
            }
            text(' ');
            t.showpro = true;
            text(' ');
            include('Economy2');
            text(' ');
            if (t.npc.allow < -1) {
              t.npc.allow = 0;
            }
            text(' ');
            if (t.npc.build === undefined) {
              t.npc.build = 0;
            }
            text('  ');
            if (s.quest_mai <= 8) {
              t.traitsad = 100;
            }
            text(' ');
            if (s.quest_mai === undefined) {
              t.traitsad = 100;
            }
            text(' ');
            if (s.menus === 1 && t.blockall !== true) {
              text(' ');
              if (s.eduset === true) {
                text(' ');
                include('EduSet');
                text(' ');
              } else {
                text(' ');
                include('AbSlaves3');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.menus === 2 && s.changeallow !== true && s.renamenpc !== true) {
              text(' ');
              include('Overview2');
              text(' ');
            }
            text(' ');
            if (s.menus === 3) {
              text(' ');
              include('Exam2');
              text(' ');
            }
            text(' ');
            if (s.menus === 4 && t.blockall !== true) {
              text(' ');
              if (s.noacaslave === 1) {
                html('<br><br><br><br><center> <h3> Visit Whitehaven Academy to unlock this menu! </h3> </center>');
              } else {
                text(' ');
                include('AcaDo2');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.menus === 5) {
              text(' ');
              include('SlaveValues3');
              text(' ');
            }
            text(' ');
            if (s.menus === 55) {
              text(' ');
              include('SlaveValues3');
              text(' ');
            }
            text(' ');
            if (s.menus === 8 && s.changecall !== true && s.changeallow !== true && t.blockall !== true) {
              text(' ');
              include('HouseR2');
              text(' ');
            }
            text(' ');
            if (s.menus === 9 && t.blocksex !== true && t.blockall !== true) {
              text(' ');
              include('Prost2');
              text(' ');
            }
            text(' ');
            if (s.menus === 77) {
              text(' ');
              include('Move');
              text(' ');
            }
            text(' ');
            if (s.changecall === true && s.changeallow !== true) {
              html('<br><br><br>');
              el('center', {}, () => {
                el('div', { class: 'tex18px' }, () => {
                  el('strong', {}, () => {
                    text('What should ');
                    show(t.npc.girlname, '_npc.girlname');
                    text(' call you?');
                  });
                  html('<br>');
                });
                textbox('$newcall', '');
                html('<br><br>');
                el('div', { class: 'ulvendor' }, () => {
                  action('Continue', () => {
                    text(' \t');
                    t.npc.callname = s.newcall.trim();
                    text(' \t');
                    if (s.newcall === '') {
                      text(' \t\t');
                      replace('#input-error', () => {
                        html('<center>Please enter at least one character.</center>');
                      });
                      text(' \t');
                    } else {
                      text(' \t\t');
                      goto('SMenu2');
                      text('         ');
                      delete s.inputname;
                      text(' ');
                      delete s.changecall;
                      text(' ');
                      delete s.newcall;
                      text(' \t');
                    }
                    text(' ');
                  });
                });
                html('<span id="input-error"></span>');
              });
              html('<br><br>');
              el('center', {}, () => {
                html('<div class="signvendor">Presets</div>');
                el('em', {}, () => {
                  el('div', { class: 'ulsmall' }, () => {
                    html('<div class="tex5px"><br></div>');
                    action('Master', () => {
                      text(' \t');
                      t.npc.callname = 'Master';
                      text(' \t\t');
                      goto('SMenu2');
                      text('         ');
                      delete s.inputname;
                      text(' ');
                      delete s.changecall;
                      text(' ');
                      delete s.newcall;
                      text(' ');
                    });
                    html('<div class="tex5px"><br></div>');
                    action('Commander', () => {
                      text(' \t');
                      t.npc.callname = 'Commander';
                      text(' \t\t');
                      goto('SMenu2');
                      text('         ');
                      delete s.inputname;
                      text(' ');
                      delete s.changecall;
                      text(' ');
                      delete s.newcall;
                      text(' ');
                    });
                    html('<div class="tex5px"><br></div>');
                    action('Sir', () => {
                      text(' \t');
                      t.npc.callname = 'Sir';
                      text(' \t\t');
                      goto('SMenu2');
                      text('         ');
                      delete s.inputname;
                      text(' ');
                      delete s.changecall;
                      text(' ');
                      delete s.newcall;
                      text(' ');
                    });
                    html('<div class="tex5px"><br></div>');
                    action('Sensei', () => {
                      text(' \t');
                      t.npc.callname = 'Sensei';
                      text(' \t\t');
                      goto('SMenu2');
                      text('         ');
                      delete s.inputname;
                      text(' ');
                      delete s.changecall;
                      text(' ');
                      delete s.newcall;
                      text(' ');
                    });
                    text(' ');
                    if (s.aca_work >= 1) {
                      html('<div class="tex5px"><br></div>');
                      action('Professor', () => {
                        text(' \t');
                        t.npc.callname = 'Professor';
                        text(' \t\t');
                        goto('SMenu2');
                        text('         ');
                        delete s.inputname;
                        text(' ');
                        delete s.changecall;
                        text(' ');
                        delete s.newcall;
                        text(' ');
                      });
                      text(' ');
                    }
                  });
                });
              });
            }
            text(' ');
            if (s.changeallow === true) {
              html('<br><br><br>');
              el('center', {}, () => {
                el('div', { class: 'tex18px' }, () => {
                  el('strong', {}, () => {
                    text('New allowance for ');
                    show(t.npc.girlname, '_npc.girlname');
                  });
                  html('<br>');
                });
                textbox('$newallow', s.newallow);
                html('<br><br>');
                el('div', { class: 'ulvendor' }, () => {
                  action('Continue', () => {
                    text('     ');
                    s.newallow = Number(s.newallow);
                    text(' ');
                    if (!Number.isInteger(s.newallow)) {
                      text(' \t\t');
                      replace('#input-error', () => {
                        html('<center>Please enter a number!</center>');
                      });
                      text(' \t');
                    } else {
                      text('     ');
                      delete s.inputname;
                      text('     \t');
                      t.npc.allow = s.newallow;
                      text(' ');
                      delete s.changeallow;
                      text(' \t\t');
                      goto('SMenu2');
                      text(' \t');
                    }
                    text(' ');
                  });
                });
                html('<span id="input-error"></span>');
              });
            }
            text(' ');
            if (s.renamenpc === true) {
              html('<br><br>');
              el('center', {}, () => {
                html('<strong>FIRST NAME</strong><br>');
                textbox('_npc.girlname', '');
                html('<br><br><strong>LAST NAME</strong><br>');
                textbox('_npc.last', '');
                html('<br><br><br>');
                el('div', { class: 'ulsmall' }, () => {
                  action('set name!', () => {
                    text(' \t');
                    t.npc.girlname = t.npc.girlname.trim();
                    text(' \t');
                    t.npc.last = t.npc.last.trim();
                    text(' \t');
                    if (t.npc.girlname === '') {
                      text(' \t\t');
                      replace('#input-error', () => {
                        html('<center>Please enter a first name.</center>');
                      });
                      text(' \t');
                    } else if (t.npc.last === '') {
                      text(' \t\t');
                      replace('#input-error', () => {
                        html('<center>Please enter a last name.</center>');
                      });
                      text(' \t');
                    } else {
                      text(' \t\t');
                      goto('SMenu2');
                      text(' ');
                      t.npc.girlnames = t.npc.girlname + "'s";
                      text('          ');
                      if (t.npc.likesadist <= 59) {
                        text(' \t\t');
                        if (
                          ([
                            'Cumbucket',
                            'Whore',
                            'Dickeater',
                            'Cocksleeve',
                            'Cockeater',
                            'Tushybender',
                            'Fucker',
                            'Asslover',
                            'Pussy',
                            // @ts-ignore -- original content bug: Property 'contains' does not exist on type 'string[]'.
                          ].contains(t.npc.girlname),
                          t.npc.last)
                        ) {
                          text('         ');
                          t.npc.masterlove -= 20;
                          t.npc.scarefactor += 2;
                          text('         ');
                        }
                        text('  ');
                      }
                      text('                  ');
                      delete s.renamenpc;
                      text(' \t');
                    }
                    text(' ');
                  });
                });
                html(
                  '<span id="input-error"></span><br><br><br><strong><em>Renaming an NPC costs 50 Influence points!<br>' +
                    '<br>Perverted or other unfitting names might drastically decrease Affection if the <br>' +
                    "NPC's WILLPOWER is 5+ and/or Corruption is below 60.</em></strong>",
                );
              });
            }
            text(' ');
            if (s.menus !== 'gagga' && s.changecall !== true && s.changeallow !== true && s.renamenpc !== true) {
              el('div', { class: 'lowbottom3 ulsmall' }, () => {
                el('div', { class: 'row' }, () => {
                  if (s.menus !== 1) {
                    link('Jobs & Titles', 'SMenu2', () => {
                      s.menus = 1;
                    });
                  }
                  text(' ');
                  if (s.menus === 1) {
                    html('<p class="ulsmallselect">Jobs &amp; Titles</p>');
                  }
                  text(' ');
                  if (t.blocksex !== true && t.prostblock !== true) {
                    text(' ');
                    if (s.menus !== 9) {
                      link('Prostitution', 'SMenu2', () => {
                        s.menus = 9;
                      });
                    } else {
                      html('<p class="ulsmallselect">Prostitution</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">Prostitution</p>');
                  }
                  text(' ');
                  if (s.menus !== 2 && s.menus !== 77) {
                    link('Actions', 'SMenu2', () => {
                      s.menus = 2;
                    });
                  }
                  text(' ');
                  if (s.menus === 2 || s.menus === 77) {
                    html('<p class="ulsmallselect">Actions</p>');
                  }
                  text(' ');
                  if (s.menus !== 3) {
                    link('Examination', 'SMenu2', () => {
                      s.menus = 3;
                    });
                  }
                  text(' ');
                  if (s.menus === 3) {
                    html('<p class="ulsmallselect">Examination</p>');
                  }
                });
                html('<div class="tex7px"><br></div>');
                el('div', { class: 'row' }, () => {
                  if (s.menus !== 55) {
                    link('traits & info', 'SMenu2', () => {
                      s.menus = 55;
                      s.statpage = 2;
                    });
                  } else {
                    html('<p class="ulsmallselect">traits &amp; info</p>');
                  }
                  text('  ');
                  if (s.menus !== 5) {
                    link('Stats', 'SMenu2', () => {
                      s.menus = 5;
                      s.statpage = 1;
                    });
                  }
                  text(' ');
                  if (s.menus === 5) {
                    html('<p class="ulsmallselect">Stats</p>');
                  }
                  text(' ');
                  if (s.menus !== 8) {
                    link('Houserules', 'SMenu2', () => {
                      s.menus = 8;
                    });
                  }
                  text(' ');
                  if (s.menus === 8) {
                    html('<p class="ulsmallselect">Houserules</p>');
                  }
                  text(' ');
                  if (t.noinventory === true) {
                    html('<p class="ulsmallselect">Inventory</p>');
                  } else {
                    link('Inventory', 'SlaveInventory', () => {
                      s.c_npc = t.skeys[s.activenpc];
                      s.camefrommenu = true;
                    });
                  }
                });
              });
            }
            text('  ');
          }
          delete s.stopfromfollow;
          delete s.fromfollow;
          delete s.stopeth;
          delete s.camefrommenu;
        });
      });
      t.npcguard = true;
      if (t.npc !== undefined) {
        text(' ');
        include('GuardPool');
        text(' ');
      }
      text(' ');
      delete s.cprem;
      text(' ');
      delete s.cprem2;
      text(' ');
      include('NewSounds');
    });
  });
}
