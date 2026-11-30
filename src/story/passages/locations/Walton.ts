// Migrated from Twine passage "Walton" (tags: no-transition gray).
import {
  action,
  el,
  fadeIn,
  goto,
  html,
  image,
  include,
  link,
  numberbox,
  random,
  s,
  setup,
  show,
  t,
  text,
  timed,
} from '../../api';

export const meta = { name: 'Walton', tags: ['no-transition', 'gray'] };

export default function p_Walton() {
  el('style', {}, () => {
    html('<br><br>.pic {<br>    overflow-y: auto;<br>    overflow-x: hidden;<br>}<br>');
  });
  html('<br><br>');
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          s.wopos = 5;
          if (s.budman === undefined) {
            s.budman = 5;
          }
          include('Bud');
          text(' ');
          if (s.background === 105 || s.credit >= 10000) {
            t.invok = true;
          }
          text(' ');
          if (s.talk3 === true) {
            t.nogo2 = true;
          }
          text(' ');
          if (s.action2 === false && s.action3 === false) {
            html('<div class="headsign">WALTON\'S SMITHERY</div>');
          }
          text(' ');
          if (s.action2 === true) {
            html('<div class="headsign">RANGED WEAPONS</div>');
          }
          text(' ');
          if (s.action3 === true) {
            html('<div class="headsign">MELEE WEAPONS</div>');
          }
          text(' ');
          if (s.action1 === false) {
            html(
              ' You’re inside Timothy Walton’s weapon store - an obsessively well-managed establishment with every item arranged in perfectly placed lines. <br>' +
                '<br>' +
                'Two guards constantly patrol the ground floor, keeping freebooters and other ruffians away from thoughts of theft or mischief. ',
            );
            if (s.npc.av30.state === 0) {
              html("<br><br> Mr. Walton's troublesome nephew, <strong>Bud Walton</strong>,");
              if (s.npc.av30.daysa <= 1) {
                text(" whom you've met on several occasions,");
              }
              text(
                ' currently works here as a jack-of-all-trades. Hiring him as a mercenary would likely be a welcome relief for the overworked storeowner. ',
              );
              if (s.daycount >= 100 && s.daycount <= 150) {
                html("<br><br> Bud is currently working his shift in one of his uncle's workshops. ");
                if (s.npc.av30.masterlove >= 50) {
                  html('<br><br>');
                  t.ran = random(1, 15);
                  html('<strong>Bud:</strong> ');
                  el('em', {}, () => {
                    text(' ');
                    if (t.ran === 1) {
                      text('Hey, ');
                      show(s.pcFirstName, '$pcFirstName');
                      text(", my man! How's things going?");
                    }
                    text(' ');
                    if (t.ran === 2) {
                      text("Well, look who decided to show up! How's life treating you, buddy?");
                    }
                    text(' ');
                    if (t.ran === 3) {
                      text('Come to rescue me from this bloody workshop, have you?');
                    }
                    text(' ');
                    if (t.ran === 4) {
                      text("My favorite bastard! What's cooking?");
                    }
                    text(' ');
                    if (t.ran === 5) {
                      text("Hey, bro! You wouldn't happen to have a cold beer on you?");
                    }
                    text(' ');
                    if (t.ran === 6) {
                      text("Ah, finally someone worth talking to! What's new, bro?");
                    }
                    text(' ');
                    if (t.ran === 7) {
                      text('(Laughs) Look at you, walking around all fancy while the Budmeister works his ass off!');
                    }
                    text(' ');
                    if (t.ran === 8) {
                      text("Hey, man! Don't tell my uncle, but I haven't done shit for the past hour.");
                    }
                    text(' ');
                    if (t.ran === 9) {
                      show(s.pcFirstName, '$pcFirstName');
                      text("! How's the ladies been treating you lately?");
                    }
                    text(' ');
                    if (t.ran === 10) {
                      text('There he is! You come to keep old Bud company?');
                    }
                    text(' ');
                    if (t.ran === 11) {
                      text("Good to see you, bro! I'd shake your hand, but mine are covered in grease.");
                    }
                    text(' ');
                    if (t.ran === 12) {
                      text('Hey! Fancy a beer after my shift? I could use about six, yo.');
                    }
                    text(' ');
                    if (t.ran === 13) {
                      text("Well, if it ain't my good friend ");
                      show(s.pcFirstName, '$pcFirstName');
                      text('! Staying out of trouble?');
                    }
                    text(' ');
                    if (t.ran === 14) {
                      text(
                        "What's up, bro? Here for business or pleasure? Please say pleasure. I've had enough business today.",
                      );
                    }
                    text(' ');
                    if (t.ran === 15) {
                      text("You've caught the Budmeister doing an honest day's work. Rare sight, isn't it?");
                    }
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                t.budwork = true;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.hwalton_disp >= 50) {
              html('<br><br>');
              el('strong', {}, () => {
                el('em', {}, () => {
                  text('Your Standing (');
                  show(s.hwalton_disp, '$hwalton_disp');
                  text(') with Mr.  Walton provides you with a discount on ammo!');
                });
              });
              text(' ');
            }
            text(' ');
            s.action1 = true;
            text(' ');
          }
          text(' ');
          if (s.intalk === true) {
            text(' ');
            include('Talk_Walton');
            text(' ');
            if (s.disp_walton === 20) {
              s.disp_walton += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.action2 === true) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Weapons/crossbowbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Walton');
                        text(' \t');
                        s.event5 = true;
                        text(' \t');
                        s.action = 1;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Weapons/pistolbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Walton');
                      text(' \t');
                      s.event1 = true;
                      text(' \t');
                      s.action = 1;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Weapons/riflebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Walton');
                      text('     \t');
                      s.event = 38;
                      text(' \t');
                      s.action = 22;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Weapons/shotgunbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Walton');
                      text(' \t');
                      s.event = 37;
                      text(' \t');
                      s.action = 22;
                      text(' ');
                    },
                  );
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Weapons/autobutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Walton');
                        text(' \t');
                        s.event = 34;
                        text(' \t');
                        s.action = 22;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Weapons/priflebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Walton');
                      text(' \t');
                      s.event = 31;
                      text(' \t');
                      s.action = 22;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Weapons/buttempty.png');
                  });
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/gpowbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Walton');
                      text(' \t');
                      s.event = 196;
                      text(' \t');
                      s.action = 22;
                      text(' ');
                    },
                  );
                });
              });
            });
          }
          text(' ');
          if (s.action3 === true) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Weapons/knifebutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Walton');
                        text(' \t');
                        s.event8 = true;
                        text(' \t');
                        s.action = 1;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Weapons/staffbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Walton');
                        text(' \t');
                        s.event9 = true;
                        text(' \t');
                        s.action = 1;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Weapons/swordbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Walton');
                        text(' \t');
                        s.event7 = true;
                        text(' \t');
                        s.action = 1;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Weapons/spearbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Walton');
                      text(' \t');
                      s.event = 36;
                      text(' \t');
                      s.action = 22;
                      text(' ');
                    },
                  );
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Weapons/buttempty.png');
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Weapons/buttempty.png');
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Weapons/buttempty.png');
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Weapons/buttempty.png');
                  });
                });
              });
            });
          }
          text(' ');
          if (s.action4 === true) {
            text(' ');
            include('TodayAmmo');
            text('  ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 22) {
            text(' ');
            include('GenBuy');
            text(' ');
          }
          text(' ');
          if (s.action === 0) {
            text(' ');
            if (t.budwork === true) {
              text(' ');
              image(s.imgpath + 'Interiors/waltonbud.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/walton.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.intalk === true) {
            el('div', { class: 'vendorplace' }, () => {
              if (s.state === 0) {
                html('<img src="Pics/Interiors/char/walton.png">');
              } else {
                html('<img src="Pics/Interiors/char/walton.png">');
              }
            });
          }
          text(' ');
          if (s.action === 1) {
            el('div', { class: 'vendorpic' }, () => {
              t.nostuff = true;
              if (s.event1 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">9mm PISTOL</div></strong>' +
                    '</center><br><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/pistol.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/pistol.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event2 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><div class="bigtex"><strong>.30-06 RIFLE</strong></div>' +
                    '</center><br><br><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/rifle.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/rifle.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event3 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">7.62 AUTOMATIC RIFLE</div>' +
                    '</strong></center><br><br><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/autorifle.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/autorifle.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event5 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">STEEL CROSSBOW</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/crossbow.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/crossbow.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event7 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">SWORD</div></strong></center>' +
                    '<br><br><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/sword.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/sword.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event8 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">COMBAT KNIFE</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/knife.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/knife.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event9 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">COMBAT STAFF</div></strong>' +
                    '</center><br><br>',
                );
                image(s.imgpath + 'Stuff/staff.png');
                text(' ');
              }
              text(' ');
              if (s.event10 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">GUNPOWDER</div></strong>' +
                    '</center><br><br>',
                );
                image(s.imgpath + 'Stuff/gpow.png');
                text(' ');
              }
              text(' ');
              if (s.sellsteel === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">STEEL</div></strong></center>' +
                    '<br><br>',
                );
                image(s.imgpath + 'Stuff/steelbig.png');
                text(' ');
              }
            });
          }
          text(' ');
          if (s.event1 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "Manufactured at Westside assembly plant from vintage schematics. The 9mm is a reliable and affordable gun that's common in the city. Higher damage output in close combat.</em>" +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  el('div', { class: 'raana-shop-qty' }, () => {
                    el('center', {}, () => {
                      html('<strong>Quantity (stackable items):</strong> ');
                      numberbox('_raanaShopQty', 1);
                    });
                  });
                  html('<div class="tex4px"><br></div>');
                }
                text(' ');
                if (s.removebutt === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 380) {
                    html('<center><strong>PRICE:</strong> $380</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($380)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Walton', () => {
                      s.action15 = true;
                      s.event1 = true;
                    });
                  });
                  if (s.cash >= 380) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Walton', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 380));
                          s.event1 = true;
                          s.cash -= 380 * t.raanaQty;
                          s.ownpistol += 1 * t.raanaQty;
                          s.removebutt = true;
                          s.a9mm += 20 * t.raanaQty;
                        });
                      } else {
                        link('Purchase', 'Walton', () => {
                          s.event1 = true;
                          s.cash -= 380;
                          s.ownpistol += 1;
                          s.removebutt = true;
                          s.a9mm += 20;
                        });
                      }
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.removebutt === true) {
                  html(
                    '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Walton');
                    text(' ');
                    s.event1 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Damage:</strong> +15/+18 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Armor piercing:</strong> Yes<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Recoil:</strong> Low ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 380) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Walton', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 380));
                            s.event1 = true;
                            s.cash -= 380 * t.raanaQty;
                            s.ownpistol += 1 * t.raanaQty;
                            s.removebutt = true;
                            s.a9mm += 20 * t.raanaQty;
                          });
                        } else {
                          link('Purchase', 'Walton', () => {
                            s.event1 = true;
                            s.cash -= 380;
                            s.ownpistol += 1;
                            s.removebutt = true;
                            s.a9mm += 20;
                          });
                        }
                      });
                    } else {
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                    text(' ');
                  });
                  text(' ');
                  s.action15 = false;
                  text(' ');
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
                  'A modified version of the Remington Model 700 rifle, using .30-06 ammunition. Higher damage output and better accuracy when fired from distant combat. Adds a bonus to all hunting sessions in the outskirts.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  el('div', { class: 'raana-shop-qty' }, () => {
                    el('center', {}, () => {
                      html('<strong>Quantity (stackable items):</strong> ');
                      numberbox('_raanaShopQty', 1);
                    });
                  });
                  html('<div class="tex4px"><br></div>');
                }
                text(' ');
                if (s.removebutt === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 750) {
                    html('<center><strong>PRICE:</strong> $750</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($750)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Walton', () => {
                      s.action15 = true;
                      s.event2 = true;
                    });
                  });
                  if (s.cash >= 750) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Walton', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 750));
                          s.event2 = true;
                          s.cash -= 750 * t.raanaQty;
                          s.ownrifle += 1 * t.raanaQty;
                          s.removebutt = true;
                          s.a306 += 20 * t.raanaQty;
                        });
                      } else {
                        link('Purchase', 'Walton', () => {
                          s.event2 = true;
                          s.cash -= 750;
                          s.ownrifle += 1;
                          s.removebutt = true;
                          s.a306 += 20;
                        });
                      }
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.removebutt === true) {
                  html(
                    '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Walton');
                    text(' ');
                    s.event2 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Damage:</strong> +30/+20 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Armor piercing:</strong> Yes<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Recoil:</strong> Medium ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 750) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Walton', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 750));
                            s.event2 = true;
                            s.cash -= 750 * t.raanaQty;
                            s.ownrifle += 1 * t.raanaQty;
                            s.removebutt = true;
                            s.a306 += 20 * t.raanaQty;
                          });
                        } else {
                          link('Purchase', 'Walton', () => {
                            s.event2 = true;
                            s.cash -= 750;
                            s.ownrifle += 1;
                            s.removebutt = true;
                            s.a306 += 20;
                          });
                        }
                      });
                    } else {
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                    text(' ');
                  });
                  text(' ');
                  s.action15 = false;
                  text(' ');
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
                  'A Westside-made assault rifle using 7.62 ammunition. Produced from vintage schematics. Lethal and expensive. Used primarily by elite soldiers and wealthy adventurers.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  el('div', { class: 'raana-shop-qty' }, () => {
                    el('center', {}, () => {
                      html('<strong>Quantity (stackable items):</strong> ');
                      numberbox('_raanaShopQty', 1);
                    });
                  });
                  html('<div class="tex4px"><br></div>');
                }
                text(' ');
                if (s.removebutt === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 1900) {
                    html('<center><strong>PRICE:</strong> $1900</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($1900)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Walton', () => {
                      s.action15 = true;
                      s.event3 = true;
                    });
                  });
                  if (s.cash >= 1900) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Walton', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 1900));
                          s.event3 = true;
                          s.cash -= 1900 * t.raanaQty;
                          s.ownautorifle += 1 * t.raanaQty;
                          s.removebutt = true;
                          s.a556 += 38 * t.raanaQty;
                        });
                      } else {
                        link('Purchase', 'Walton', () => {
                          s.event3 = true;
                          s.cash -= 1900;
                          s.ownautorifle += 1;
                          s.removebutt = true;
                          s.a556 += 38;
                        });
                      }
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.removebutt === true) {
                  html(
                    '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Walton');
                    text(' ');
                    s.event3 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Damage:</strong> +38 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Armor piercing:</strong> Yes<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Recoil:</strong> High ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 1900) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Walton', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 1900));
                            s.event3 = true;
                            s.cash -= 1900 * t.raanaQty;
                            s.ownautorifle += 1 * t.raanaQty;
                            s.removebutt = true;
                            s.a556 += 38 * t.raanaQty;
                          });
                        } else {
                          link('Purchase', 'Walton', () => {
                            s.event3 = true;
                            s.cash -= 1900;
                            s.ownautorifle += 1;
                            s.removebutt = true;
                            s.a556 += 38;
                          });
                        }
                      });
                    } else {
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                    text(' ');
                  });
                  text(' ');
                  s.action15 = false;
                  text(' ');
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
                  'A pump-action, 12-gauge shotgun rifle. Popular with many professions – hunters, adventurers, and caravan guards. Only effective in <strong>' +
                  '<em>close combat</em></strong> - damage decreased when fired from a distance.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  el('div', { class: 'raana-shop-qty' }, () => {
                    el('center', {}, () => {
                      html('<strong>Quantity (stackable items):</strong> ');
                      numberbox('_raanaShopQty', 1);
                    });
                  });
                  html('<div class="tex4px"><br></div>');
                }
                text(' ');
                if (s.removebutt === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 650) {
                    html('<center><strong>PRICE:</strong> $650</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($650)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Walton', () => {
                      s.action15 = true;
                      s.event4 = true;
                    });
                  });
                  if (s.cash >= 650) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Walton', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 650));
                          s.event4 = true;
                          s.cash -= 650 * t.raanaQty;
                          s.ownshotgun += 1 * t.raanaQty;
                          s.removebutt = true;
                          s.a12g += 20 * t.raanaQty;
                        });
                      } else {
                        link('Purchase', 'Walton', () => {
                          s.event4 = true;
                          s.cash -= 650;
                          s.ownshotgun += 1;
                          s.removebutt = true;
                          s.a12g += 20;
                        });
                      }
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.removebutt === true) {
                  html(
                    '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Walton');
                    text(' ');
                    s.event4 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Damage:</strong> +12/+26 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Armor piercing:</strong> No<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Recoil:</strong> High ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 650) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Walton', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 650));
                            s.event4 = true;
                            s.cash -= 650 * t.raanaQty;
                            s.ownshotgun += 1 * t.raanaQty;
                            s.removebutt = true;
                            s.a12g += 20 * t.raanaQty;
                          });
                        } else {
                          link('Purchase', 'Walton', () => {
                            s.event4 = true;
                            s.cash -= 650;
                            s.ownshotgun += 1;
                            s.removebutt = true;
                            s.a12g += 20;
                          });
                        }
                      });
                    } else {
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                    text(' ');
                  });
                  text(' ');
                  s.action15 = false;
                  text(' ');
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
                  'A common ranged weapon, favored by many hunters and adventurers. Surprisingly powerful and popular for its cheap ammunition. Better damage when used in close combat.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  el('div', { class: 'raana-shop-qty' }, () => {
                    el('center', {}, () => {
                      html('<strong>Quantity (stackable items):</strong> ');
                      numberbox('_raanaShopQty', 1);
                    });
                  });
                  html('<div class="tex4px"><br></div>');
                }
                text(' ');
                if (s.removebutt === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 150) {
                    html('<center><strong>PRICE:</strong> $150</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($150)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Walton', () => {
                      s.action15 = true;
                      s.event5 = true;
                    });
                  });
                  if (s.cash >= 150) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Walton', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 150));
                          s.event5 = true;
                          s.cash -= 150 * t.raanaQty;
                          s.owncrossbow += 1 * t.raanaQty;
                          s.removebutt = true;
                          s.bolts += 20 * t.raanaQty;
                        });
                      } else {
                        link('Purchase', 'Walton', () => {
                          s.event5 = true;
                          s.cash -= 150;
                          s.owncrossbow += 1;
                          s.removebutt = true;
                          s.bolts += 20;
                        });
                      }
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.removebutt === true) {
                  html(
                    '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Walton');
                    text(' ');
                    s.event5 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Damage:</strong> +11/+15 pts<br>');
                    fadeIn('1s', () => {
                      html(' <strong>Armor piercing:</strong> No<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Recoil:</strong> Low ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 150) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Walton', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 150));
                            s.event5 = true;
                            s.cash -= 150 * t.raanaQty;
                            s.owncrossbow += 1 * t.raanaQty;
                            s.removebutt = true;
                            s.bolts += 20 * t.raanaQty;
                          });
                        } else {
                          link('Purchase', 'Walton', () => {
                            s.event5 = true;
                            s.cash -= 150;
                            s.owncrossbow += 1;
                            s.removebutt = true;
                            s.bolts += 20;
                          });
                        }
                      });
                    } else {
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                    text(' ');
                  });
                  text(' ');
                  s.action15 = false;
                  text(' ');
                }
              });
            });
            s.event5 = false;
          }
          text(' ');
          if (s.event7 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "A large, double edged knife equipped with a quillon. A common alternative to handguns as there's no need to purchase expensive ammunition. Damage modified by <strong>" +
                  'STRENGTH</strong> and <strong>Melee skill.</strong></em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  el('div', { class: 'raana-shop-qty' }, () => {
                    el('center', {}, () => {
                      html('<strong>Quantity (stackable items):</strong> ');
                      numberbox('_raanaShopQty', 1);
                    });
                  });
                  html('<div class="tex4px"><br></div>');
                }
                text(' ');
                if (s.removebutt === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 250) {
                    html('<center><strong>PRICE:</strong> $250</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($250)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Walton', () => {
                      s.action15 = true;
                      s.event7 = true;
                    });
                  });
                  if (s.cash >= 250) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Walton', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 250));
                          s.event7 = true;
                          s.cash -= 250 * t.raanaQty;
                          s.ownsword += 1 * t.raanaQty;
                          s.removebutt = true;
                        });
                      } else {
                        link('Purchase', 'Walton', () => {
                          s.event7 = true;
                          s.cash -= 250;
                          s.ownsword += 1;
                          s.removebutt = true;
                        });
                      }
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.removebutt === true) {
                  html(
                    '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Walton');
                    text(' ');
                    s.event7 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Base damage:</strong> +13 pts<br>');
                    fadeIn('1s', () => {
                      html(' <strong>Armor piercing:</strong> No<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Speed:</strong> Medium ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 250) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Walton', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 250));
                            s.event7 = true;
                            s.cash -= 250 * t.raanaQty;
                            s.ownsword += 1 * t.raanaQty;
                            s.removebutt = true;
                          });
                        } else {
                          link('Purchase', 'Walton', () => {
                            s.event7 = true;
                            s.cash -= 250;
                            s.ownsword += 1;
                            s.removebutt = true;
                          });
                        }
                      });
                    } else {
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                    text(' ');
                  });
                  text(' ');
                  s.action15 = false;
                  text(' ');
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
                  'A standard combat knife, equipped with a small quillon. Damage modified by <strong>STRENGTH</strong>' +
                  ' and <strong>Melee skill.</strong></em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  el('div', { class: 'raana-shop-qty' }, () => {
                    el('center', {}, () => {
                      html('<strong>Quantity (stackable items):</strong> ');
                      numberbox('_raanaShopQty', 1);
                    });
                  });
                  html('<div class="tex4px"><br></div>');
                }
                text(' ');
                if (s.removebutt === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 130) {
                    html('<center><strong>PRICE:</strong> $130</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($130)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Walton', () => {
                      s.action15 = true;
                      s.event8 = true;
                    });
                  });
                  if (s.cash >= 130) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Walton', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 130));
                          s.event8 = true;
                          s.cash -= 130 * t.raanaQty;
                          s.ownknife += 1 * t.raanaQty;
                          s.removebutt = true;
                        });
                      } else {
                        link('Purchase', 'Walton', () => {
                          s.event8 = true;
                          s.cash -= 130;
                          s.ownknife += 1;
                          s.removebutt = true;
                        });
                      }
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.removebutt === true) {
                  html(
                    '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Walton');
                    text(' ');
                    s.event8 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Base damage:</strong> +7 pts<br>');
                    fadeIn('1s', () => {
                      html(' <strong>Armor piercing:</strong> No<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Speed:</strong> Fast ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 130) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Walton', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 130));
                            s.event8 = true;
                            s.cash -= 130 * t.raanaQty;
                            s.ownknife += 1 * t.raanaQty;
                            s.removebutt = true;
                          });
                        } else {
                          link('Purchase', 'Walton', () => {
                            s.event8 = true;
                            s.cash -= 130;
                            s.ownknife += 1;
                            s.removebutt = true;
                          });
                        }
                      });
                    } else {
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                    text(' ');
                  });
                  text(' ');
                  s.action15 = false;
                  text(' ');
                }
              });
            });
            s.event8 = false;
          }
          text(' ');
          if (s.event9 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A cheap but efficient close combat weapon. Made from haalwood core, with reinforced ends. Damage modified by <strong>' +
                  'STRENGTH</strong> and <strong>Melee skill.</strong><br><br><strong>Special ability:</strong>' +
                  ' Reach +1.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  el('div', { class: 'raana-shop-qty' }, () => {
                    el('center', {}, () => {
                      html('<strong>Quantity (stackable items):</strong> ');
                      numberbox('_raanaShopQty', 1);
                    });
                  });
                  html('<div class="tex4px"><br></div>');
                }
                text(' ');
                if (s.removebutt === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 30) {
                    html('<center><strong>PRICE:</strong> $30</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($30)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Walton', () => {
                      s.action15 = true;
                      s.event9 = true;
                    });
                  });
                  if (s.cash >= 30) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Walton', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 30));
                          s.event9 = true;
                          s.cash -= 30 * t.raanaQty;
                          s.ownstaff += 1 * t.raanaQty;
                          s.removebutt = true;
                        });
                      } else {
                        link('Purchase', 'Walton', () => {
                          s.event9 = true;
                          s.cash -= 30;
                          s.ownstaff += 1;
                          s.removebutt = true;
                        });
                      }
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.removebutt === true) {
                  html(
                    '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Walton');
                    text(' ');
                    s.event9 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Base damage:</strong> +9 pts<br>');
                    fadeIn('1s', () => {
                      html(' <strong>Armor piercing:</strong> No<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Speed:</strong> Medium ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 30) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Walton', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 30));
                            s.event9 = true;
                            s.cash -= 30 * t.raanaQty;
                            s.ownstaff += 1 * t.raanaQty;
                            s.removebutt = true;
                          });
                        } else {
                          link('Purchase', 'Walton', () => {
                            s.event9 = true;
                            s.cash -= 30;
                            s.ownstaff += 1;
                            s.removebutt = true;
                          });
                        }
                      });
                    } else {
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                    text(' ');
                  });
                  text(' ');
                  s.action15 = false;
                  text(' ');
                }
              });
            });
            s.event9 = false;
          }
          text(' ');
          if (s.event10 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  '200 units of gunpowder in one small keg. Used for ammo crafting.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  el('div', { class: 'raana-shop-qty' }, () => {
                    el('center', {}, () => {
                      html('<strong>Quantity (stackable items):</strong> ');
                      numberbox('_raanaShopQty', 1);
                    });
                  });
                  html('<div class="tex4px"><br></div>');
                }
                text(' ');
                if (s.removebutt === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 280) {
                    html('<center><strong>PRICE:</strong> $280</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($280)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 280) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Walton', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 280));
                          s.event10 = true;
                          s.cash -= 280 * t.raanaQty;
                          s.gpow += 200 * t.raanaQty;
                          s.removebutt = true;
                        });
                      } else {
                        link('Purchase', 'Walton', () => {
                          s.event10 = true;
                          s.cash -= 280;
                          s.gpow += 200;
                          s.removebutt = true;
                        });
                      }
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.removebutt === true) {
                  html(
                    '<center><strong><em>Items (x200) added to inventory!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Walton');
                    text(' ');
                    s.event10 = true;
                    text(' ');
                  });
                  text(' ');
                }
              });
            });
            s.event10 = false;
          }
          text(' ');
          if (s.sellsteel === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <strong><em>' +
                  'Mr. Walton is always in need of refined steel for his smithery.</em></strong> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                html('<center><strong>OFFERED PRICE: $8/unit</strong></center>');
                el('center', {}, () => {
                  html('<strong>Owned:</strong> ');
                  show(s.steel, '$steel');
                  text(' units');
                });
                html('<br>');
                if (s.steel >= 1) {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                      link('Sell', 'Walton', () => {
                        s.sellsteel = true;
                        s.cash += 8;
                        s.steel -= 1;
                        s.removebutt = true;
                      });
                    });
                    el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                      link('Sell all', 'Walton', () => {
                        s.sellsteel = true;
                        s.cash += s.steel * 8;
                        s.steel = 0;
                        s.removebutt = true;
                      });
                    });
                  });
                } else {
                  html(
                    '<div class="row"> <div class="sellbutt ulvendorhalfown">Sell</div>' +
                      '   <div class="sellbutt ulvendorhalfown">Sell all</div> </div>',
                  );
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
            if (s.intalk === false) {
              text(' ');
              if (s.action2 === false) {
                link('Ranged weapons', 'Walton', () => {
                  s.action2 = true;
                  s.action3 = false;
                  s.action4 = false;
                  s.action = 0;
                });
              } else {
                html('<p class="usedpass">Ranged weapons</p>');
              }
              text(' ');
              if (s.action3 === false) {
                link('Melee weapons', 'Walton', () => {
                  s.action3 = true;
                  s.action2 = false;
                  s.action4 = false;
                  s.action = 0;
                });
              } else {
                html('<p class="usedpass">Melee weapons</p>');
              }
              text(' ');
              if (s.action4 === false) {
                link('Ammunition', 'Walton', () => {
                  s.action4 = true;
                  s.action3 = false;
                  s.action2 = false;
                  s.action = 0;
                });
              } else {
                html('<p class="usedpass">Ammunition</p>');
              }
              text(' ');
            } else {
              text(' ');
              if (s.disp_walton === 39) {
                text(' ');
                link('About those gunstocks', 'Walton', () => {
                  s.disp_walton = 40;
                });
                text(' ');
              }
              text(' ');
              if (s.disp_walton !== 39) {
                text(' ');
                if (s.talk2b === false) {
                  link('General talk', 'Walton', () => {
                    s.talk2 = true;
                  });
                }
                text(' ');
                if (s.talk2b !== true) {
                  text(' ');
                  if (s.talk3b === false) {
                    link('Need workers?', 'Walton', () => {
                      s.talk3 = true;
                    });
                  } else {
                    html('<p class="usedpass">Need slaves?</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.talk3b === true && s.walthire !== 2 && s.talk1 !== true && s.talk2 !== true) {
                  text(' ');
                  if (s.background === 22 || s.cre === 2 || s.background === 21 || s.back_sold >= 2) {
                    text(' ');
                    link('Help me out!', 'Walton', () => {
                      s.walthire = 1;
                      s.talk3 = true;
                    });
                    text(' ');
                  } else {
                    html('<p class="usedpass">Help me out!</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.disp_walton <= 23 && s.disp_walton >= 22 && s.talk2b === true) {
                link("Ok, I'll help you", 'Walton', () => {
                  s.disp_walton = 25;
                });
                text(' ');
                if (s.disp_walton !== 99 && s.disp_walton !== 98) {
                  link('Not interested', 'Walton', () => {
                    s.disp_walton = 99;
                  });
                }
                text(' ');
                t.nogo = true;
                text(' ');
              }
              text(' ');
              if (s.disp_walton === 98 && t.nogo2 !== true) {
                text(' ');
                link("Alright, I'll help!", 'Walton', () => {
                  s.disp_walton = 25;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.intalk === false) {
              text(' ');
              link('Talk to owner', 'Walton', () => {
                s.action2 = false;
                s.action3 = false;
                s.action4 = false;
                s.intalk = true;
                s.talk1 = true;
                s.action = 0;
              });
              text(' ');
              if (s.npc.av30.state === 0) {
                text(' ');
                link('Hire Bud Walton', 'RoamAdd', () => {
                  s.c_npc = 'av30';
                });
                text(' ');
              }
              text(' ');
              if (s.sellsteel !== true) {
                link('Sell steel', 'Walton', () => {
                  s.sellsteel = true;
                  s.action2 = false;
                  s.action3 = false;
                  s.action4 = false;
                  s.action = 1;
                });
              } else {
                html('<p class="usedpass">Sell steel</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.intalk === true && t.nogo !== true) {
              text(' ');
              if (s.pq[6] === 5) {
                link('claim ammo', 'Walton', () => {
                  s.action2 = false;
                  s.action3 = false;
                  s.action4 = false;
                  s.intalk = true;
                  s.ammotaketh = true;
                  s.action = 0;
                });
              }
              text(' ');
              if (s.quest2 !== 1) {
                text(' ');
                if (s.waltbus === undefined && t.invok === true) {
                  link('Invest', 'BusinessEngine', () => {
                    s.invest = 10;
                  });
                }
                text(' ');
                link('End conversation', 'Walton', () => {
                  s.intalk = false;
                  s.action1 = false;
                  s.talk2b = false;
                });
              }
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
          if (s.quest2 !== 1) {
            include('HomeGo');
          } else {
            include('LockedPark');
          }
        });
      });
    });
    delete s.sellsteel;
    s.removebutt = false;
  });
}
