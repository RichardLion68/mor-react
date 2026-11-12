// Migrated from Twine passage "Doctors" (tags: no-transition gray).
import { action, el, goto, html, image, include, link, print, random, s, setup, show, t, text, timed } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'Doctors', tags: ['no-transition', 'gray'] };

export default function p_Doctors() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'storynoscroll' }, () => {
          s.inside = true;
          s.wopos = 94;
          s.noshow = true;
          include('WeatherTimeEffect');
          text(' ');
          if (s.plimp === undefined) {
            s.plimp = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
            if (s.himplant >= 1) {
              s.plimp[0] = s.himplant;
            }
          }
          text(' ');
          if (s.owndoctor === undefined) {
            s.owndoctor = 1;
          }
          text(' ');
          if (s.ver >= 10830 && s.gonnamedic === true) {
            text(' ');
            include('IniTop');
            text(' ');
          }
          html('<div class="headsign">DOCTOR\'S HALL</div>');
          if (s.action === 0) {
            text(
              " Doctor's Hall, formally known as Crystal Height's Hospital or Hunt Research Laboratory, is the only remaining high-tech medical facility on Raana. ",
            );
            if (s.ver >= 10830 && s.sawdoctor === undefined) {
              html(
                '<br><br><div class="blink_me"> <center><strong>' +
                  'Doctor\'s Hall added to "Tasks &amp; Locations" (NPC Menu)!</strong></center> </div>',
              );
              s.sawdoctor = 1;
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action1 === true) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    if (s.plimp[0] === 0) {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/healing1butt.png');
                        },
                        () => {
                          text(' \t');
                          goto('Doctors');
                          text(' \t');
                          s.event1 = true;
                          text(' \t');
                          s.action = 2;
                          text(' ');
                        },
                      );
                      text(' ');
                    }
                    text(' ');
                    if (s.plimp[0] === 1) {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/healing2butt.png');
                        },
                        () => {
                          text(' \t');
                          goto('Doctors');
                          text(' \t');
                          s.event2 = true;
                          text(' \t');
                          s.action = 2;
                          text(' ');
                        },
                      );
                      text(' ');
                    }
                    text(' ');
                    if (s.plimp[0] === 2) {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/healing3butt.png');
                        },
                        () => {
                          text(' \t');
                          goto('Doctors');
                          text(' \t');
                          s.event3 = true;
                          text(' \t');
                          s.action = 2;
                          text(' ');
                        },
                      );
                      text(' ');
                    }
                    text(' ');
                    if (s.plimp[0] === 3) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + '/Stuff/healing3butt.png');
                      });
                    }
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    if (s.plimp[1] === 0) {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/health1butt.png');
                        },
                        () => {
                          text(' \t');
                          goto('Doctors');
                          text(' \t');
                          s.event4 = true;
                          text(' \t');
                          s.action = 2;
                          text(' ');
                        },
                      );
                      text(' ');
                    }
                    text(' ');
                    if (s.plimp[1] === 1) {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/health2butt.png');
                        },
                        () => {
                          text(' \t');
                          goto('Doctors');
                          text(' \t');
                          s.event5 = true;
                          text(' \t');
                          s.action = 2;
                          text(' ');
                        },
                      );
                      text(' ');
                    }
                    text(' ');
                    if (s.plimp[1] === 2) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + '/Stuff/health2butt.png');
                      });
                    }
                    text(' ');
                    if (s.plimp[1] === 3) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + '/Stuff/health3butt.png');
                      });
                    }
                  });
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/evercockbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event6 = true;
                      text(' \t');
                      s.action = 2;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/sureshotbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event7 = true;
                      text(' \t');
                      s.action = 2;
                      text(' ');
                    },
                  );
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/5htpbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event16 = true;
                      text(' \t');
                      s.action = 2;
                      text(' ');
                    },
                  );
                });
                if (s.cock <= 2) {
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/buttcock.png');
                      },
                      () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event17 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      },
                    );
                  });
                } else {
                  el('div', { class: 'resholder' }, () => {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/buttempty.png');
                    });
                  });
                }
                text(' ');
                if (s.plimp[4] >= 1 && (s.joyaddict <= 0 || s.joyaddict === undefined)) {
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/semenaddictbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event18 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      },
                    );
                  });
                } else {
                  el('div', { class: 'resholder' }, () => {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/buttempty.png');
                    });
                  });
                }
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + '/Weapons/buttempty.png');
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/charmbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event10 = true;
                      text(' \t');
                      s.action = 2;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  if (s.ver < 10830) {
                    text(' ');
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/charmbuttsl.png');
                      },
                      () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event11 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      },
                    );
                    text(' ');
                  } else {
                    text(' ');
                    if (s.gonnamedic === true) {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/charmbuttsl.png');
                        },
                        () => {
                          text(' \t');
                          goto('Doctors');
                          text(' \t');
                          s.event11 = true;
                          text(' \t');
                          s.action = 2;
                          text(' ');
                        },
                      );
                      text(' ');
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + '/Weapons/buttempty.png');
                      });
                    }
                    text(' ');
                  }
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  if (s.gonnamedic === true) {
                    text(' ');
                    if (t.npc.himp === 0) {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/health1buttb.png');
                        },
                        () => {
                          text(' \t');
                          goto('Doctors');
                          text(' \t');
                          s.event40 = true;
                          text(' \t');
                          s.action = 2;
                          text(' ');
                        },
                      );
                      text(' ');
                    }
                    text(' ');
                    if (t.npc.himp === 1) {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/health2buttb.png');
                        },
                        () => {
                          text(' \t');
                          goto('Doctors');
                          text(' \t');
                          s.event50 = true;
                          text(' \t');
                          s.action = 2;
                          text(' ');
                        },
                      );
                      text(' ');
                    }
                    text(' ');
                    if (t.npc.himp === 2) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + '/Stuff/health2buttb.png');
                      });
                    }
                    text(' ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Stuff/buttempty.png');
                    });
                  }
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + '/Stuff/buttempty.png');
                  });
                });
              });
            });
          }
          text(' ');
          if (s.action2 === true) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/doctorsbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event14 = true;
                      text(' \t');
                      s.action = 2;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/injectorbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event9 = true;
                      text(' \t');
                      s.action = 2;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/pcorebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event = 8;
                      text(' \t');
                      s.action = 99;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/nanitebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event = 187;
                      text(' \t');
                      s.action = 99;
                      text(' ');
                    },
                  );
                });
              });
            });
          }
          text(' ');
          if (s.healpart === 1) {
            text(' ');
            include('LoadFollow');
            html(
              ' You ask discretely for one of your old colleges, Doctor Tarian Gray.<br><br>' +
                ' Mr. Gray is with you in a matter of minutes and escorts you ',
            );
            if (s.followers === 1) {
              text('and your follower ');
            } else if (s.followers >= 2) {
              text('and your followers');
            } else {
            }
            html(' to his office. <br><br>');
            t.ran = random(1, 5);
            html('<strong>Mr. Gray:</strong>');
            el('em', {}, () => {
              text('  ');
              if (t.ran === 1) {
                text('Hello, brother. How can I help you? Need to get stitched up?');
              }
              text(' ');
              if (t.ran === 2) {
                text("You don't look too bad. Need some help?");
              }
              text(' ');
              if (t.ran === 3) {
                text('Hope everything is fine with you, doc. Need some supplies?');
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  'At your service, friend. Better make this quick, though. I have a Spheremaster that needs his spine flushed.',
                );
              }
              text(' ');
              if (t.ran === 5) {
                text('Hey. I have a spine flush coming up so we need to make this quick.');
              }
              text(' ');
            });
            html(
              '<br><br>' +
                " Thanks to your connections at The Doctor's Hall, you're able to heal yourself and your entire party once every two days at this location. ",
            );
          }
          text(' ');
          if (s.healpart === 2) {
            text(' ');
            s.stimmed = true;
            html(
              " <strong>You:</strong> <em>Alright, let's do this.</em><br><br><strong>Mr. Gray:</strong> <em>" +
                'There you go! Take it easy now, okay?</em> ',
            );
            s.masterhealth = s.mastermaxhealth;
            text(' ');
            if (s.cslot1 >= 1) {
              s.cs1_health = s.cs1_maxhealth;
            }
            text(' ');
            if (s.cslot2 >= 1) {
              s.cs2_health = s.cs2_maxhealth;
            }
            text(' ');
            if (s.cslot3 >= 1) {
              s.cs3_health = s.cs3_maxhealth;
            }
            text(' ');
            if (s.cslot4 >= 1) {
              s.cs4_health = s.cs4_maxhealth;
            }
            text(' ');
            include('InjectFollow');
            text(' ');
            s.healpart = 99;
            text(' ');
          }
          text(' ');
          if (s.healpart === 3) {
            html(
              ' <strong>You:</strong> <em>' +
                "On second thought, I don't want to strain your supplies. Catch you another day, my friend.</em><br>" +
                '<br><strong>Mr. Gray:</strong> ',
            );
            el('em', {}, () => {
              text('Sure. It was good to see you! Take care, ');
              show(s.pcFirstName, '$pcFirstName');
              text('.');
            });
            text(' ');
            s.healpart = 99;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.removebutt === true && s.action2 !== true) {
            addmins(30);
            s.daycount += 5;
          }
          text(' ');
          if (s.action !== 99) {
            text(' ');
            if (s.action <= 1) {
              text(' ');
              image(s.imgpath + 'Interiors/doc.jpg');
              text(' ');
            } else {
              el('div', { class: 'vendorpicwalton' }, () => {
                if (s.event1 === true || s.event2 === true || s.event3 === true) {
                  el('center', {}, () => {
                    html('<div class="vsmalltex"><br></div>');
                    el('strong', {}, () => {
                      el('div', { class: 'bigtex' }, () => {
                        text('HEALING IMPLANT MARK ');
                        if (s.event1 === true) {
                          text('I');
                        }
                        if (s.event2 === true) {
                          text('II');
                        }
                        if (s.event3 === true) {
                          text('III');
                        }
                      });
                    });
                  });
                  html('<br><br><br>');
                  image(s.imgpath + '/Stuff/healing.png');
                  text(' ');
                }
                text(' ');
                if (s.event4 === true || s.event5 === true || s.event40 === true || s.event50 === true) {
                  el('center', {}, () => {
                    html('<div class="vsmalltex"><br></div>');
                    el('strong', {}, () => {
                      el('div', { class: 'bigtex' }, () => {
                        text('HEALTH IMPLANT MARK ');
                        if (s.event4 === true || s.event40 === true) {
                          text('I');
                        }
                        if (s.event5 === true || s.event50 === true) {
                          text('II');
                        }
                      });
                    });
                  });
                  html('<br><br><br>');
                  image(s.imgpath + '/Stuff/maxh.png');
                  text(' ');
                }
                text(' ');
                if (s.event6 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">EVERCOCK IMPLANT</div></strong>' +
                      '</center><br><br><br>',
                  );
                  image(s.imgpath + '/Stuff/evercock.png');
                  text(' ');
                }
                text(' ');
                if (s.event7 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">SURESHOT IMPLANT</div></strong>' +
                      '</center><br><br><br>',
                  );
                  image(s.imgpath + '/Stuff/sureshot.png');
                  text(' ');
                }
                text(' ');
                if (s.event9 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">INJECTOR (x10)</div></strong>' +
                      '</center><br><br><br>',
                  );
                  image(s.imgpath + '/Stuff/injector.png');
                  text(' ');
                }
                text(' ');
                if (s.event8 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">POWER CORE</div></strong>' +
                      '</center><br><br><br>',
                  );
                  image(s.imgpath + '/Stuff/powercore.png');
                  text(' ');
                }
                text(' ');
                if (
                  s.event10 === true ||
                  s.event11 === true ||
                  s.event12 === true ||
                  s.event13 === true ||
                  s.event17 === true
                ) {
                  text(' ');
                  image(s.imgpath + '/Interiors/op.jpg');
                  text(' ');
                }
                text(' ');
                if (s.event14 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DOCTOR\'S KIT</div></strong>' +
                      '</center><br><br><br>',
                  );
                  image(s.imgpath + '/Stuff/doctorbig.png');
                  text(' ');
                }
                text(' ');
                if (s.event16 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">JOYCUM IMPLANT</div></strong>' +
                      '</center><br><br><br>',
                  );
                  image(s.imgpath + '/Stuff/5htp.png');
                  text(' ');
                }
                text(' ');
                if (s.event18 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">JOYCUM UPGRADE</div></strong>' +
                      '</center><br><br><br>',
                  );
                  image(s.imgpath + '/Stuff/semenaddict.png');
                  text(' ');
                }
              });
              if (s.event1 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      'A 12x10 mm nanite generating ezx-ejector fueled by body heat. Improves healing rate by 100%. Wearer also regains Stamina Points much faster (50%).</em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 12000) {
                        html('<center><strong>PRICE:</strong> $12,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($12,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 12000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event1 = true;
                            s.cash -= 12000;
                            s.plimp[0] = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event1 = false;
              }
              text(' ');
              if (s.event2 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      'Upgrade your nanite generating ezx-ejector with this overclocked micro processor. Improves healing rate by 200%. </em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 16000) {
                        html('<center><strong>PRICE:</strong> $16,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($16,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 16000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event2 = true;
                            s.cash -= 16000;
                            s.plimp[0] = 2;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event2 = false;
              }
              text(' ');
              if (s.event3 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      'An experimental modulator attached to the already over-clocked ezx-ejector. Improves healing rate by 300%. Produces a nanite-based emergency foam if wearer is either burned or hit by kinetic damage (+5 HP per round during combat).</em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 30000) {
                        html('<center><strong>PRICE:</strong> $30,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($30,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 30000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event3 = true;
                            s.cash -= 30000;
                            s.plimp[0] = 3;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event3 = false;
              }
              text(' ');
              if (s.event4 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      "One of the few remaining DMT implants (Daedalus Muscle-Tissue enhancers) shipped from Earth to Raana in the late 2280s. The basic model enhances wearer's muscles with a honeycomb structure. Common in Black Guards and Space Marine officers. <strong>" +
                      'Increases max Health by +25.</strong></em> </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 50000) {
                        html('<center><strong>PRICE:</strong> $50,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($50,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 50000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event4 = true;
                            s.cash -= 50000;
                            s.plimp[1] = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event4 = false;
              }
              text(' ');
              if (s.event5 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      "An upgrade to the original DMT implant. The overclocked CPU contains new algorithms that add a honeycomb structure to the wearer's skeleton. <strong>" +
                      'Max Health increased by +50.</strong></em> </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 95000) {
                        html('<center><strong>PRICE:</strong> $95,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($95,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 95000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event5 = true;
                            s.cash -= 95000;
                            s.plimp[1] = 2;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event5 = false;
              }
              text(' ');
              if (s.event40 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(
                        "One of the few remaining DMT implants (Daedalus Muscle-Tissue enhancers) shipped from Earth to Raana in the late 2280s. The basic model enhances wearer's muscles with a honeycomb structure. Common in Black Guards and Space Marine officers. ",
                      );
                      el('strong', {}, () => {
                        text('Increases max Health by +25 (');
                        show(t.girlname, '_girlname');
                        text(').');
                      });
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 50000) {
                        html('<center><strong>PRICE:</strong> $50,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($50,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 50000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event40 = true;
                            s.cash -= 50000;
                            t.npc.himp = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Implant installed!</em></strong></center>');
                      include('HealthCalc');
                      text(' ');
                      include('LoadFollow');
                      html('<br><br><p class="ulvendorown">Install</p>');
                    }
                  });
                });
                delete s.event40;
              }
              text(' ');
              if (s.event50 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(
                        "An upgrade to the original DMT implant. The overclocked CPU contains new algorithms that add a honeycomb structure to the wearer's skeleton. ",
                      );
                      el('strong', {}, () => {
                        text('Max Health increased by +50 (');
                        show(t.girlname, '_girlname');
                        text(').');
                      });
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 95000) {
                        html('<center><strong>PRICE:</strong> $95,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($95,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 95000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event50 = true;
                            s.cash -= 95000;
                            t.npc.himp = 2;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Implant installed!</em></strong></center>');
                      include('HealthCalc');
                      text(' ');
                      include('LoadFollow');
                      html('<br><br><p class="ulvendorown">Install</p>');
                    }
                  });
                });
                delete s.event50;
              }
              text(' ');
              if (s.event6 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    html(
                      '<em>' +
                        'The EverCock(TM) implant was a popular libido enhancer introduced back in the 2280s. A crescent titanium ring is inserted underneath the skin between the scrotum and penis, granting its wearer an almost immediate recovery from the <strong>' +
                        'sexually depleted</strong> state.</em>',
                    );
                    if (s.plimp[2] >= 1) {
                      t.nobuyy = true;
                    }
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= 125000) {
                        html('<center><strong>PRICE:</strong> $125,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($125,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 125000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event6 = true;
                            s.cash -= 125000;
                            s.plimp[2] = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event6 = false;
              }
              text(' ');
              if (s.event7 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    html(
                      '<em>' +
                        'The SureShot(TM) bionic eye implant is standard among Space Marine officers and Black Guards. It provides a +75 hit chance if your Health remains above 9. The operation unfortunately decreases your BEAUTY by 5 points. The devilish eye does however also lower the Escape risk of all slaves. </em>',
                    );
                    if (s.plimp[3] >= 1) {
                      t.nobuyy = true;
                    }
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= 15000) {
                        html('<center><strong>PRICE:</strong> $15,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($15,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 15000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event7 = true;
                            s.cash -= 15000;
                            s.plimp[3] = 1;
                            s.removebutt = true;
                            s.masterbeauty -= 5;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event7 = false;
              }
              text(' ');
              if (s.event8 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      'A standard-issue power core from the last batch sent through the Celassi stargate in 2289. Used in crafting sessions and for running energy-cell dependent power supplies.</em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 1200) {
                        html('<center><strong>PRICE:</strong> $1,200</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($1,200)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 1200) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Purchase', 'Doctors', () => {
                            s.event8 = true;
                            s.cash -= 1200;
                            s.pcores += 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Item added to Inventory!</em></strong></center><br><br>');
                      timed('1s', () => {
                        text(' ');
                        goto('Doctors');
                        text(' ');
                        s.event8 = true;
                        text(' ');
                      });
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                  });
                });
                s.event8 = false;
              }
              text(' ');
              if (s.event9 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>A batch of ten empty injectors. Used for crafting.</em> </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 220) {
                        html('<center><strong>PRICE:</strong> $220</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($220)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 220) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Purchase', 'Doctors', () => {
                            s.event9 = true;
                            s.cash -= 220;
                            s.injectors += 10;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html('<center><strong><em>Items (x10) added to Inventory!</em></strong></center><br><br>');
                      timed('1s', () => {
                        text(' ');
                        goto('Doctors');
                        text(' ');
                        s.event9 = true;
                        text(' ');
                      });
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                  });
                });
                s.event9 = false;
              }
              text(' ');
              if (s.event10 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(
                        'Put yourself under the knife and enhance your BEAUTY by one point per operation. You can raise your BEAUTY up to ',
                      );
                      show(s.masterbeautycap, '$masterbeautycap');
                      html(
                        ' with the help of plastic surgery. <br><br> This procedure requires a minimum of 7 Stamina points! ',
                      );
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 2000) {
                        html('<center><strong>PRICE:</strong> $2,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($2,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 2000 && s.stampoints >= 7 && s.masterbeauty < s.masterbeautycap) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Operate', 'Doctors', () => {
                            s.event10 = true;
                            s.cash -= 2000;
                            s.stampoints -= 5;
                            s.masterbeauty += 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        el('p', { class: 'ulvendorown' }, () => {
                          if (s.masterbeauty >= s.masterbeautycap) {
                            text('Cap reached!');
                          } else {
                            text('Operate');
                          }
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center>');
                      addmins(30);
                      text(' ');
                      s.daycount += 5;
                      text(' ');
                      timed('0.2s', () => {
                        text(' ');
                        s.event10 = true;
                        text(' ');
                        goto('Doctors');
                        text(' ');
                      });
                      html('<br><br><p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                s.event10 = false;
              }
              text(' ');
              if (s.event11 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    if (s.beauty <= 29) {
                      t.costi = 300;
                    }
                    if (s.beauty >= 30 && s.beauty <= 49) {
                      t.costi = 500;
                    }
                    if (s.beauty >= 50 && s.beauty <= 64) {
                      t.costi = 2000;
                    }
                    if (s.beauty >= 65 && s.beauty <= 79) {
                      t.costi = 4000;
                    }
                    if (s.beauty >= 80) {
                      t.costi = 6000;
                    }
                    el('em', {}, () => {
                      text('Put your current active NPC (');
                      show(s.girlname, '$girlname');
                      html(
                        ") under the knife and increase their Beauty by 5 points per operation. You can raise an NPC's Beauty up to 85 with the help of plastic surgery. <br>" +
                          '<br> This procedure requires a minimum of 7 Stamina! ',
                      );
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.costi) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.costi));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.costi));
                            text(')');
                          });
                        });
                      }
                      html('<br><br>');
                      if (s.cash >= t.costi && s.tempstamina >= 7 && s.beauty <= 84) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Operate', 'Doctors', () => {
                            s.event11 = true;
                            s.cash -= t.costi;
                            s.tempstamina -= 5;
                            s.beauty += 5;
                            s.removebutt = true;
                            s.health -= 2;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Operate</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center>');
                      addmins(18);
                      text(' ');
                      s.daycount += 3;
                      text(' ');
                      timed('1s', () => {
                        text(' ');
                        goto('Doctors');
                        text(' ');
                        s.event11 = true;
                        text(' ');
                      });
                      html('<br><br><p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                s.event11 = false;
              }
              text(' ');
              if (s.event12 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      'With the aid of bio-organic proto nanites, mothers from Earth were able to speed up their pregnancies. A few of these vials remain on Raana today. The painless procedure only has a 0.00001% risk of miscarriage and deducts 60 days from the calculated pregnancy. </em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 12000) {
                        html('<center><strong>PRICE:</strong> $12,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($12,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 12000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Purchase', 'Doctors', () => {
                            s.event12 = true;
                            s.cash -= 12000;
                            s.w_tempstamina -= 5;
                            s.removebutt = true;
                            s.pregnant += 60;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Vial administered!</em></strong></center>');
                      addmins(30);
                      s.daycount += 5;
                      if (s.pregnant >= 280) {
                        s.pregnant = 279;
                      }
                      html('<br><br><p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                s.event12 = false;
              }
              text(' ');
              if (s.event13 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(' ');
                      if (s.is_41[3] >= 18 && s.is_42[3] >= 18) {
                        text(' Unable to perform operation. Your child(ren) is too old!');
                        t.tooold = true;
                        text(' ');
                      } else {
                        text(
                          ' The Esterhazy growth accelerators became unimaginably popular in the late 2200s. Despite its harmless side effects, the cell-infusing nanites were banned in 2276. Fortunately, a hundred or so vials remain on Raana today. Adds two years to your first-born child. ',
                        );
                      }
                      text(' ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 25000 && t.tooold !== true) {
                        html('<center><strong>PRICE:</strong> $25,000</center>');
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            if (t.tooold !== true) {
                              text('Insufficient funds ($25,000)');
                            } else {
                              text('ERROR!');
                            }
                          });
                        });
                      }
                    }
                    html('<br><br>');
                    if (s.cash >= 25000 && s.removebutt !== true) {
                      el('div', { class: 'row' }, () => {
                        if (s.is_41 !== undefined) {
                          if (s.is_41[3] <= 16) {
                            el('div', { class: 'ulvendorhalf' }, () => {
                              link('+ (1st)', 'Doctors', () => {
                                s.event13 = true;
                                s.cash -= 25000;
                                s.removebutt = true;
                                s.is_41[3] += 2;
                                s.childraise = 1;
                              });
                            });
                          } else {
                            html('<p class="ulvendorhalfown">+ (1st)</p>');
                          }
                        }
                        text(' ');
                        if (s.is_42 !== undefined) {
                          if (s.is_42[3] <= 16) {
                            el('div', { class: 'ulvendorhalf' }, () => {
                              link('+ (2nd)', 'Doctors', () => {
                                s.event13 = true;
                                s.cash -= 25000;
                                s.removebutt = true;
                                s.is_42[3] += 2;
                                s.childraise = 2;
                              });
                            });
                          } else {
                            html('<p class="ulvendorhalfown">+ (2nd)</p>');
                          }
                        } else {
                          html('<p class="ulvendorhalfown">+ (2nd)</p>');
                        }
                      });
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center>');
                      addmins(30);
                      s.daycount += 5;
                      if (s.childraise === 1) {
                        text(' ');
                        s.is_41[5] += 6;
                        text(' ');
                        s.is_41[7] += 6;
                        text(' ');
                        s.is_41[8] += 6;
                        text(' ');
                        s.is_41[17] += 4;
                        text(' ');
                        s.is_41[9] += 3;
                        text(' ');
                        s.is_41[10] += 5;
                        text(' ');
                        s.is_41[11] += 4;
                        text(' ');
                        s.is_41[12] += 5;
                        text(' ');
                        s.is_41[13] += 4;
                        text(' ');
                      }
                      if (s.childraise === 2) {
                        text(' ');
                        s.is_42[5] += 6;
                        text(' ');
                        s.is_42[7] += 6;
                        text(' ');
                        s.is_42[8] += 6;
                        text(' ');
                        s.is_42[17] += 4;
                        text(' ');
                        s.is_42[9] += 3;
                        text(' ');
                        s.is_42[10] += 5;
                        text(' ');
                        s.is_42[11] += 4;
                        text(' ');
                        s.is_42[12] += 5;
                        text(' ');
                        s.is_42[13] += 4;
                        text(' ');
                      }
                      delete s.childraise;
                      html('<br><br>');
                    }
                  });
                });
                s.event13 = false;
              }
              text(' ');
              if (s.event14 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      "A Doctor's kit can restore an incapacitated follower's Health without causing permanent injuries to his or her ATTRIBUTES. <br>" +
                      '<br><strong>You must have a Medicine skill of 40+ to use this kit!</strong></em> </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false) {
                      text(' ');
                      if (s.cash >= 600) {
                        html('<center><strong>PRICE:</strong> $600</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($600)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 600) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Purchase', 'Doctors', () => {
                            s.event14 = true;
                            s.cash -= 600;
                            s.owndoctor += 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Item purchased!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Purchase</p>',
                      );
                      timed('1s', () => {
                        text(' ');
                        goto('Doctors');
                        text(' ');
                        s.event14 = true;
                        text(' ');
                      });
                      text(' ');
                    }
                  });
                });
                delete s.event14;
              }
              text(' ');
              if (s.event16 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    html(
                      '<em>' +
                        "The JoyCum(TM) implant, placed inside a male's prostate with the help of a large needle, disperse a fixed amount of 5-HTP and synthetic Oxytocin-2, which greatly increases the mood of anyone consuming the wearer's semen. <strong>" +
                        'Gives a +2 Happiness boost if a female NPC successfully swallows your entire load.</strong></em>',
                    );
                    if (s.plimp[4] >= 1) {
                      t.nobuyy = true;
                    }
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= 15000) {
                        html('<center><strong>PRICE:</strong> $15,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($15,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 15000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event16 = true;
                            s.cash -= 15000;
                            s.plimp[4] = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                delete s.event16;
              }
              text(' ');
              if (s.event17 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      html(
                        'The erectile tissue-expanding technology known as OptiGrow has been used since the mid-21st century to enlarge the male reproductive organ. <br>' +
                          '<br><strong>Post-operation genital diameter:</strong> ',
                      );
                      if (s.measure === 1) {
                        text('6.5 cm');
                      } else {
                        text('2.5 inches');
                      }
                      text('. ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= 25000) {
                        html('<center><strong>PRICE:</strong> $25,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($25,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 25000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event17 = true;
                            s.cash -= 25000;
                            s.cock = 3;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      s.stampoints -= 5;
                      s.masterhealth -= 5;
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event17;
              }
              text(' ');
              if (s.event18 === true) {
                t.price = 25000;
                t.credcost = 12000;
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      ' An off-market upgrade to the JoyCum implant that loads it with 200 doses of a highly addictive substance. The effect can be manually turned off at Home &gt; Drugs &amp; Stimulants. NPCs that swallow your load might obtain a semen addiction. </em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      text(' ');
                      if (s.credit >= t.credcost) {
                        el('center', {}, () => {
                          html('<strong>INFLUENCE COST:</strong> ');
                          print(setup.formatNumber(t.credcost));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient Influence (');
                            print(setup.formatNumber(t.credcost));
                            text(')');
                          });
                        });
                      }
                      html('<br>');
                      if (
                        s.cash >= t.price &&
                        s.credit >= t.credcost &&
                        (s.joyaddict <= 0 || s.joyaddict === undefined)
                      ) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Purchase', 'Doctors', () => {
                            s.event18 = true;
                            s.cash -= t.price;
                            s.credit -= t.credcost;
                            s.joyaddict = 200;
                            s.ownjoyaddict = 1;
                          });
                        });
                      } else if (s.joyaddict >= 1) {
                        html('<strong>Implant loaded! Refill available after depletion.</strong>');
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      s.stampoints -= 5;
                      s.masterhealth -= 5;
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event18;
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            include('GenBuy');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.healpart === 1) {
              text(' ');
              t.nogo = true;
              text(' ');
              link('Proceed', 'Doctors', () => {
                s.healpart = 2;
              });
              text(' ');
              link('Decline', 'Doctors', () => {
                s.healpart = 3;
              });
              text(' ');
            } else {
              text(' ');
              if (s.action1 !== true) {
                link('Implants & Surgery', 'Doctors', () => {
                  s.action1 = true;
                  s.action2 = false;
                });
              } else {
                html('<p class="usedpass">Implants &amp; Surgery</p>');
              }
              text(' ');
              if (s.action2 !== true) {
                link('Healing & materials', 'Doctors', () => {
                  s.action2 = true;
                  s.action1 = false;
                });
              } else {
                html('<p class="usedpass">Healing &amp; materials</p>');
              }
              text(' ');
              if (s.back_doc >= 3 && s.healpart === undefined) {
                link('Heal party', 'Doctors', () => {
                  s.healpart = 1;
                  s.action1 = false;
                  s.action2 = false;
                  s.action = 1;
                });
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.healpart !== 1) {
              text(' ');
              link('Leave', 'Heights');
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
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
        s.removebutt = false;
      });
    });
  });
}
