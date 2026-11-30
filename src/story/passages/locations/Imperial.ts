// Migrated from Twine passage "Imperial" (tags: gray no-transition).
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
import { addhours } from '../../widgets';

export const meta = { name: 'Imperial', tags: ['gray', 'no-transition'] };

export default function p_Imperial() {
  el('style', {}, () => {
    html('<br><br>.pic {<br>    overflow-y: auto;<br>    overflow-x: hidden;<br>}<br>');
  });
  html('<br><br>');
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          s.wopos = 87;
          t.nostuff = true;
          if (s.ownstealth === undefined) {
            text(' ');
            s.ownstealth = false;
            text(' ');
            s.stealthsoak = 0;
            text(' ');
            s.ownslstealth = 0;
            text(' ');
          }
          if (s.talk3 === true) {
            t.nogo2 = true;
          }
          if (s.action2 === false && s.action3 === false && s.action5 === false) {
            html('<div class="headsign">IMPERIAL ARMS</div>');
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
          if (s.action5 === true) {
            html('<div class="headsign">ARMORS</div>');
          }
          text(' ');
          if (s.action1 === false) {
            text(
              " You enter the large hall of the Imperial Arms, that feels more like a mansion than your typical vendor. Each weapon type has a dedicated chamber and the crew of five clerks greet you at once, politely indicating that they're just a holler away if you'd need any help. ",
            );
            if (s.courtlevel >= 4 || s.quest_smr >= 63) {
              html('<br><br>');
              t.ran = random(1, 5);
              html('<strong>Chief clerk:</strong> ');
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text('An honor to have you here, ');
                  show(s.mctitle, '$mctitle');
                  text('.');
                }
                text(' ');
                if (t.ran === 2) {
                  text("I'll be your personal assistant while you're here, ");
                  show(s.mctitle, '$mctitle');
                  text('.');
                }
                text(' ');
                if (t.ran === 3) {
                  text('Whatever you need, let me know.');
                }
                text(' ');
                if (t.ran === 4) {
                  text('Johan! Malak! Assist ');
                  show(s.mctitle, '$mctitle');
                  text(" while he's here. (Pause) And let me know if you have any requests, Sir (smile).");
                }
                text(' ');
                if (t.ran === 5) {
                  show(s.mctitle, '$mctitle');
                  text(', welcome to Imperial Arms. Let me follow you as a helping hand.');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            s.action1 = true;
            text(' ');
          }
          text(' ');
          if (s.action2 === true) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Weapons/crossbowbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Imperial');
                      text(' \t');
                      s.event5 = true;
                      text(' \t');
                      s.action = 1;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Weapons/pistolbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Imperial');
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
                      image(s.imgpath + '/Weapons/riflebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Imperial');
                      text(' \t');
                      s.event2 = true;
                      text(' \t');
                      s.action = 1;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Weapons/shotgunbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Imperial');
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
                        image(s.imgpath + '/Weapons/coilbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Imperial');
                        text(' \t');
                        s.event = 39;
                        text(' \t');
                        s.action = 22;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Weapons/glbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Imperial');
                        text(' \t');
                        s.event = 112;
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
                      image(s.imgpath + '/Weapons/50cbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Imperial');
                      text(' \t');
                      s.event = 32;
                      text(' \t');
                      s.action = 22;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Weapons/r55butt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Imperial');
                      text(' \t');
                      s.event = 204;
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
                        image(s.imgpath + '/Weapons/knifebutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Imperial');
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
                        image(s.imgpath + '/Weapons/staffbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Imperial');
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
                        image(s.imgpath + '/Weapons/swordbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Imperial');
                        text(' \t');
                        s.event7 = true;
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
                        image(s.imgpath + '/Weapons/katanabutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Imperial');
                        text(' \t');
                        s.event12 = true;
                        text(' \t');
                        s.action = 1;
                        text(' ');
                      },
                    );
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Weapons/gswordbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Imperial');
                      text(' \t');
                      s.event = 30;
                      text(' \t');
                      s.action = 22;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Weapons/gaxebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Imperial');
                      text(' \t');
                      s.event = 183;
                      text(' \t');
                      s.action = 22;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + '/Weapons/buttempty.png');
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + '/Weapons/buttempty.png');
                  });
                });
              });
            });
          }
          text(' ');
          if (s.action4 === true) {
            text(' ');
            include('TodayAmmo');
            text(' ');
          }
          text(' ');
          if (s.action5 === true) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/weavebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Imperial');
                      text(' \t');
                      s.event = 144;
                      text(' \t');
                      s.action = 22;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/durabutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Imperial');
                      text(' \t');
                      s.event = 145;
                      text(' \t');
                      s.action = 22;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + '/Weapons/buttempty.png');
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + '/Weapons/buttempty.png');
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/slweave.png');
                      },
                      () => {
                        text(' \t');
                        goto('Imperial');
                        text(' \t');
                        s.event = 154;
                        text(' \t');
                        s.action = 22;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/slduraplate.png');
                      },
                      () => {
                        text(' \t');
                        goto('Imperial');
                        text(' \t');
                        s.event = 155;
                        text(' \t');
                        s.action = 22;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Stuff/stealthbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Imperial');
                        text(' \t');
                        s.event = 156;
                        text(' \t');
                        s.action = 22;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + '/Weapons/buttempty.png');
                  });
                });
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 0) {
            text(' ');
            image(s.imgpath + 'Interiors/imperial.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 22) {
            text(' ');
            include('GenBuy');
            text(' ');
          }
          text(' ');
          if (s.action === 1) {
            el('div', { class: 'vendorpic' }, () => {
              t.nostuff = true;
              if (s.event1 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">9mm WESTSIDE AUTOMATIC</div>' +
                    '</strong></center><br><br>',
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
                  '<center><div class="vsmalltex"><br></div><div class="bigtex"><strong>' +
                    '.30-06 900 REMINGTON RIFLE</strong></div></center><br><br><br><br>',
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
              if (s.event4 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">12-GAUGE SHOTGUN</div></strong>' +
                    '</center><br><br><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/shotgun.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/shotgun.png">');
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
                    '<br><br>',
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
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/staff.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/staff.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event10 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">COILGUN</div></strong></center>' +
                    '<br><br><br>',
                );
                image(s.imgpath + 'Stuff/coil.png');
                text(' ');
              }
              text(' ');
              if (s.event11 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">PLASMA RIFLE</div></strong>' +
                    '</center><br><br><br>',
                );
                image(s.imgpath + 'Stuff/plasma.png');
                text(' ');
              }
              text(' ');
              if (s.event12 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">POWER KATANA</div></strong>' +
                    '</center><br><br>',
                );
                image(s.imgpath + 'Stuff/katana.png');
                text(' ');
              }
              text(' ');
              if (s.event16 === true || s.event19 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DURAPLATE COMBAT ARMOR</div>' +
                    '</strong></center><br><br>',
                );
                image(s.imgpath + 'Stuff/armordura.png');
                text(' ');
              }
              text(' ');
              if (s.event17 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">COMBAT WEAVE ARMOR</div>' +
                    '</strong></center><br><br>',
                );
                image(s.imgpath + 'Stuff/armorweave.png');
                text(' ');
              }
              text(' ');
              if (s.event18 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">COMBAT WEAVE ARMOR</div>' +
                    '</strong></center><br><br>',
                );
                image(s.imgpath + 'Stuff/slweavebig.png');
                text(' ');
              }
              text(' ');
              if (s.event20 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">STEALTH ARMOR</div></strong>' +
                    '</center><br>',
                );
                image(s.imgpath + 'Stuff/slstealthbig.png');
                text(' ');
              }
              text(' ');
              if (s.sellsteel === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">STEEL INGOTS</div></strong>' +
                    '</center><br><br>',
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
                  if (s.cash >= 300) {
                    html('<center><strong>PRICE:</strong> $300</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($300)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event1 = true;
                    });
                  });
                  if (s.cash >= 300) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 300));
                          s.event1 = true;
                          s.cash -= 300 * t.raanaQty;
                          s.ownpistol += 1 * t.raanaQty;
                          s.removebutt = true;
                          s.a9mm += 12 * t.raanaQty;
                        });
                      } else {
                        link('Purchase', 'Imperial', () => {
                          s.event1 = true;
                          s.cash -= 300;
                          s.ownpistol += 1;
                          s.removebutt = true;
                          s.a9mm += 12;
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
                    goto('Imperial');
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
                    if (s.cash >= 300) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Imperial', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 300));
                            s.event1 = true;
                            s.cash -= 300 * t.raanaQty;
                            s.ownpistol += 1 * t.raanaQty;
                            s.removebutt = true;
                            s.a9mm += 12 * t.raanaQty;
                          });
                        } else {
                          link('Purchase', 'Imperial', () => {
                            s.event1 = true;
                            s.cash -= 300;
                            s.ownpistol += 1;
                            s.removebutt = true;
                            s.a9mm += 12;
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
                  'A modified version of the Remington Model 700 rifle, using .30-06 ammunition. Higher damage output and better accuracy when fired from distant combat.</em>' +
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
                  if (s.cash >= 700) {
                    html('<center><strong>PRICE:</strong> $700</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($700)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event2 = true;
                    });
                  });
                  if (s.cash >= 700) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 700));
                          s.event2 = true;
                          s.cash -= 700 * t.raanaQty;
                          s.ownrifle += 1 * t.raanaQty;
                          s.removebutt = true;
                          s.a306 += 12 * t.raanaQty;
                        });
                      } else {
                        link('Purchase', 'Imperial', () => {
                          s.event2 = true;
                          s.cash -= 700;
                          s.ownrifle += 1;
                          s.removebutt = true;
                          s.a306 += 12;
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
                    goto('Imperial');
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
                    if (s.cash >= 700) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Imperial', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 700));
                            s.event2 = true;
                            s.cash -= 700 * t.raanaQty;
                            s.ownrifle += 1 * t.raanaQty;
                            s.removebutt = true;
                            s.a306 += 12 * t.raanaQty;
                          });
                        } else {
                          link('Purchase', 'Imperial', () => {
                            s.event2 = true;
                            s.cash -= 700;
                            s.ownrifle += 1;
                            s.removebutt = true;
                            s.a306 += 12;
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
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event3 = true;
                    });
                  });
                  if (s.cash >= 1900) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 1900));
                          s.event3 = true;
                          s.cash -= 1900 * t.raanaQty;
                          s.ownautorifle += 1 * t.raanaQty;
                          s.removebutt = true;
                          s.a556 += 18 * t.raanaQty;
                        });
                      } else {
                        link('Purchase', 'Imperial', () => {
                          s.event3 = true;
                          s.cash -= 1900;
                          s.ownautorifle += 1;
                          s.removebutt = true;
                          s.a556 += 18;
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
                    goto('Imperial');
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
                          link('Purchase', 'Imperial', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 1900));
                            s.event3 = true;
                            s.cash -= 1900 * t.raanaQty;
                            s.ownautorifle += 1 * t.raanaQty;
                            s.removebutt = true;
                            s.a556 += 18 * t.raanaQty;
                          });
                        } else {
                          link('Purchase', 'Imperial', () => {
                            s.event3 = true;
                            s.cash -= 1900;
                            s.ownautorifle += 1;
                            s.removebutt = true;
                            s.a556 += 18;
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
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event4 = true;
                    });
                  });
                  if (s.cash >= 650) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 650));
                          s.event4 = true;
                          s.cash -= 650 * t.raanaQty;
                          s.ownshotgun += 1 * t.raanaQty;
                          s.removebutt = true;
                          s.a12g += 12 * t.raanaQty;
                        });
                      } else {
                        link('Purchase', 'Imperial', () => {
                          s.event4 = true;
                          s.cash -= 650;
                          s.ownshotgun += 1;
                          s.removebutt = true;
                          s.a12g += 12;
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
                    goto('Imperial');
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
                          link('Purchase', 'Imperial', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 650));
                            s.event4 = true;
                            s.cash -= 650 * t.raanaQty;
                            s.ownshotgun += 1 * t.raanaQty;
                            s.removebutt = true;
                            s.a12g += 12 * t.raanaQty;
                          });
                        } else {
                          link('Purchase', 'Imperial', () => {
                            s.event4 = true;
                            s.cash -= 650;
                            s.ownshotgun += 1;
                            s.removebutt = true;
                            s.a12g += 12;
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
                  if (s.cash >= 100) {
                    html('<center><strong>PRICE:</strong> $100</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($100)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event5 = true;
                    });
                  });
                  if (s.cash >= 100) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 100));
                          s.event5 = true;
                          s.cash -= 100 * t.raanaQty;
                          s.owncrossbow += 1 * t.raanaQty;
                          s.removebutt = true;
                          s.bolts += 5 * t.raanaQty;
                        });
                      } else {
                        link('Purchase', 'Imperial', () => {
                          s.event5 = true;
                          s.cash -= 100;
                          s.owncrossbow += 1;
                          s.removebutt = true;
                          s.bolts += 5;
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
                    goto('Imperial');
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
                    if (s.cash >= 100) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Imperial', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 100));
                            s.event5 = true;
                            s.cash -= 100 * t.raanaQty;
                            s.owncrossbow += 1 * t.raanaQty;
                            s.removebutt = true;
                            s.bolts += 5 * t.raanaQty;
                          });
                        } else {
                          link('Purchase', 'Imperial', () => {
                            s.event5 = true;
                            s.cash -= 100;
                            s.owncrossbow += 1;
                            s.removebutt = true;
                            s.bolts += 5;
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
                  "A steel sword equipped with a quillon. A common alternative to handguns as there's no need to purchase expensive ammunition. Damage modified by <strong>" +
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
                  if (s.cash >= 200) {
                    html('<center><strong>PRICE:</strong> $200</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($200)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event7 = true;
                    });
                  });
                  if (s.cash >= 200) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 200));
                          s.event7 = true;
                          s.cash -= 200 * t.raanaQty;
                          s.ownsword += 1 * t.raanaQty;
                          s.removebutt = true;
                        });
                      } else {
                        link('Purchase', 'Imperial', () => {
                          s.event7 = true;
                          s.cash -= 200;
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
                    goto('Imperial');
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
                    if (s.cash >= 200) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Imperial', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 200));
                            s.event7 = true;
                            s.cash -= 200 * t.raanaQty;
                            s.ownsword += 1 * t.raanaQty;
                            s.removebutt = true;
                          });
                        } else {
                          link('Purchase', 'Imperial', () => {
                            s.event7 = true;
                            s.cash -= 200;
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
                  if (s.cash >= 90) {
                    html('<center><strong>PRICE:</strong> $90</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($90)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event8 = true;
                    });
                  });
                  if (s.cash >= 90) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 90));
                          s.event8 = true;
                          s.cash -= 90 * t.raanaQty;
                          s.ownknife += 1 * t.raanaQty;
                          s.removebutt = true;
                        });
                      } else {
                        link('Purchase', 'Imperial', () => {
                          s.event8 = true;
                          s.cash -= 90;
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
                    goto('Imperial');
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
                    if (s.cash >= 90) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Imperial', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 90));
                            s.event8 = true;
                            s.cash -= 90 * t.raanaQty;
                            s.ownknife += 1 * t.raanaQty;
                            s.removebutt = true;
                          });
                        } else {
                          link('Purchase', 'Imperial', () => {
                            s.event8 = true;
                            s.cash -= 90;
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
                  'A cheap but efficient close combat weapon with excellent range. Made from reinforced haalwood. Breaks easily. Damage modified by <strong>' +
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
                  if (s.cash >= 30) {
                    html('<center><strong>PRICE:</strong> $30</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($30)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event9 = true;
                    });
                  });
                  if (s.cash >= 30) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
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
                        link('Purchase', 'Imperial', () => {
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
                    goto('Imperial');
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
                          link('Purchase', 'Imperial', () => {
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
                          link('Purchase', 'Imperial', () => {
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
                  'A high-end military rifle that fires ferromagnetic projectiles with tremendous speed. Pierces through armor and causes devastating injuries.</em>' +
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
                  if (s.cash >= 5500) {
                    html('<center><strong>PRICE:</strong> $5500</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($5500)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event10 = true;
                    });
                  });
                  if (s.cash >= 5500) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 5500));
                          s.event10 = true;
                          s.cash -= 5500 * t.raanaQty;
                          s.owncoil += 1 * t.raanaQty;
                          s.removebutt = true;
                          s.acoil += 12 * t.raanaQty;
                        });
                      } else {
                        link('Purchase', 'Imperial', () => {
                          s.event10 = true;
                          s.cash -= 5500;
                          s.owncoil += 1;
                          s.removebutt = true;
                          s.acoil += 12;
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
                    goto('Imperial');
                    text(' ');
                    s.event10 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Damage:</strong> +45 pts <br>');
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
                    if (s.cash >= 5500) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Imperial', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 5500));
                            s.event10 = true;
                            s.cash -= 5500 * t.raanaQty;
                            s.owncoil += 1 * t.raanaQty;
                            s.removebutt = true;
                            s.acoil += 12 * t.raanaQty;
                          });
                        } else {
                          link('Purchase', 'Imperial', () => {
                            s.event10 = true;
                            s.cash -= 5500;
                            s.owncoil += 1;
                            s.removebutt = true;
                            s.acoil += 12;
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
            s.event10 = false;
          }
          text(' ');
          if (s.event11 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A 320 year old state-of-the-art energy weapon from Earth. Fires burning chunks of energy that can incapacitate most unarmored enemies with one shot.</em>' +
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
                  if (s.cash >= 9000) {
                    html('<center><strong>PRICE:</strong> $9000</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($9000)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event11 = true;
                    });
                  });
                  if (s.cash >= 9000) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 9000));
                          s.event11 = true;
                          s.cash -= 9000 * t.raanaQty;
                          s.ownplasma += 1 * t.raanaQty;
                          s.removebutt = true;
                          s.aenergy += 12 * t.raanaQty;
                          s.credit += 5 * t.raanaQty;
                        });
                      } else {
                        link('Purchase', 'Imperial', () => {
                          s.event11 = true;
                          s.cash -= 9000;
                          s.ownplasma += 1;
                          s.removebutt = true;
                          s.aenergy += 12;
                          s.credit += 5;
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
                    goto('Imperial');
                    text(' ');
                    s.event11 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Damage:</strong> +60 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Armor piercing:</strong> No<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Recoil:</strong> None ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 9000) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Imperial', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 9000));
                            s.event11 = true;
                            s.cash -= 9000 * t.raanaQty;
                            s.ownplasma += 1 * t.raanaQty;
                            s.removebutt = true;
                            s.aenergy += 12 * t.raanaQty;
                            s.credit += 5 * t.raanaQty;
                          });
                        } else {
                          link('Purchase', 'Imperial', () => {
                            s.event11 = true;
                            s.cash -= 9000;
                            s.ownplasma += 1;
                            s.removebutt = true;
                            s.aenergy += 12;
                            s.credit += 5;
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
            s.event11 = false;
          }
          text(' ');
          if (s.event12 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A DuraSteel-layered oriental blade with a hypersonic cut enhancer powered by an integrated fusion battery.</em>' +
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
                  if (s.cash >= 2500) {
                    html('<center><strong>PRICE:</strong> $2,500</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($2,500)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event12 = true;
                    });
                  });
                  if (s.cash >= 2500) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 2500));
                          s.event12 = true;
                          s.cash -= 2500 * t.raanaQty;
                          s.ownpowerkatana += 1 * t.raanaQty;
                          s.removebutt = true;
                        });
                      } else {
                        link('Purchase', 'Imperial', () => {
                          s.event12 = true;
                          s.cash -= 2500;
                          s.ownpowerkatana += 1;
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
                    goto('Imperial');
                    text(' ');
                    s.event12 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Damage:</strong> +26 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Armor piercing:</strong> Yes<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Speed:</strong> Medium ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 2500) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Imperial', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 2500));
                            s.event12 = true;
                            s.cash -= 2500 * t.raanaQty;
                            s.ownpowerkatana += 1 * t.raanaQty;
                            s.removebutt = true;
                          });
                        } else {
                          link('Purchase', 'Imperial', () => {
                            s.event12 = true;
                            s.cash -= 2500;
                            s.ownpowerkatana += 1;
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
            s.event12 = false;
          }
          text(' ');
          if (s.event16 === true) {
            t.price = 12500;
            if (s.diff >= 3) {
              t.price += 2000;
            }
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A heavy combat armor made from solid DuraSteel plates. Transforms the wearer into a tank, but also a sitting duck for melee fighers due to a massive DEX penalty.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.ownduraplate !== true && s.action15 === false) {
                  text(' ');
                  if (s.cash >= t.price) {
                    el('center', {}, () => {
                      html('<strong>PRICE:</strong> $');
                      show(t.price, '_price');
                    });
                  } else {
                    el('center', {}, () => {
                      el('strong', {}, () => {
                        text('Insufficient funds ($');
                        show(t.price, '_price');
                        text(')');
                      });
                    });
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event16 = true;
                    });
                  });
                  if (s.cash >= t.price) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Imperial', () => {
                        s.event16 = true;
                        s.cash -= t.price;
                        s.ownduraplate = true;
                        s.durasoak = 35;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Soak:</strong> 35 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Penalty:</strong> -24 DEX<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Condition:</strong> 100% ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= t.price) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Imperial', () => {
                          s.event2 = true;
                          s.cash -= t.price;
                          s.ownduraplate = true;
                          s.durasoak = 35;
                          s.removebutt = true;
                        });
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
                text(' ');
                if (s.ownduraplate === true && s.removebutt === true) {
                  html(
                    '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  addhours(2);
                  text(' ');
                  s.daycount += 20;
                  text(' ');
                }
                text(' ');
                if (s.ownduraplate === true && s.removebutt === false) {
                  html(
                    '<center><strong><em>You already own this armor!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                }
              });
            });
            delete s.event16;
          }
          text(' ');
          if (s.event17 === true) {
            t.price = 4000;
            if (s.diff >= 3) {
              t.price += 1000;
            }
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "An ultra-light weave armor that's strengthened by the legendary ActiveNanite formulae. Expensive to repair, but deteriorates slower than other armors.</em>" +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.ownweave !== true && s.action15 === false) {
                  text(' ');
                  if (s.cash >= t.price) {
                    el('center', {}, () => {
                      html('<strong>PRICE:</strong> $');
                      show(t.price, '_price');
                    });
                  } else {
                    el('center', {}, () => {
                      el('strong', {}, () => {
                        text('Insufficient funds ($');
                        show(t.price, '_price');
                        text(')');
                      });
                    });
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event17 = true;
                    });
                  });
                  if (s.cash >= t.price) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Imperial', () => {
                        s.event17 = true;
                        s.cash -= t.price;
                        s.ownweave = true;
                        s.weavesoak = 23;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Soak:</strong> 23 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Penalty:</strong> -2 DEX<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Condition:</strong> 100% ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= t.price) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Imperial', () => {
                          s.event17 = true;
                          s.cash -= t.price;
                          s.ownweave = true;
                          s.weavesoak = 23;
                          s.removebutt = true;
                        });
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
                text(' ');
                if (s.ownweave === true && s.removebutt === true) {
                  html(
                    '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  addhours(2);
                  text(' ');
                  s.daycount += 20;
                  text(' ');
                }
                text(' ');
                if (s.ownweave === true && s.removebutt === false) {
                  html(
                    '<center><strong><em>You already own this armor!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                }
              });
            });
            delete s.event17;
          }
          text(' ');
          if (s.event18 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "An ultra-light weave armor that's strengthened by the legendary ActiveNanite formulae. Expensive to repair, but deteriorates slower than other armors.<br>" +
                  '<br>Female fit.</em> </div>',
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
                if (s.action15 === false && s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 3700) {
                    html('<center><strong>PRICE:</strong> $3700</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($3700)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event18 = true;
                    });
                  });
                  if (s.cash >= 3700) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 3700));
                          s.event18 = true;
                          s.cash -= 3700 * t.raanaQty;
                          s.ownslweave += 1 * t.raanaQty;
                          s.removebutt = true;
                        });
                      } else {
                        link('Purchase', 'Imperial', () => {
                          s.event18 = true;
                          s.cash -= 3700;
                          s.ownslweave += 1;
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
                    goto('Imperial');
                    text(' ');
                    s.event18 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Soak:</strong> 23 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Penalty:</strong> -3 DEX<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Condition:</strong> 100% ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 3700) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Imperial', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 3700));
                            s.event18 = true;
                            s.cash -= 3700 * t.raanaQty;
                            s.ownslweave += 1 * t.raanaQty;
                            s.removebutt = true;
                          });
                        } else {
                          link('Purchase', 'Imperial', () => {
                            s.event18 = true;
                            s.cash -= 3700;
                            s.ownslweave += 1;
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
            delete s.event18;
          }
          text(' ');
          if (s.event19 === true) {
            t.price = 11500;
            if (s.diff >= 3) {
              t.price += 2000;
            }
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A heavy combat armor made from solid DuraSteel plates. Transforms your girl into a tank, but also a sitting duck for melee fighers due to a massive DEX penalty.<br>' +
                  '<br>Female fit.</em> </div>',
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
                if (s.action15 === false && s.removebutt === false) {
                  text(' ');
                  if (s.cash >= t.price) {
                    el('center', {}, () => {
                      html('<strong>PRICE:</strong> $');
                      show(t.price, '_price');
                    });
                  } else {
                    el('center', {}, () => {
                      el('strong', {}, () => {
                        text('Insufficient funds ($');
                        show(t.price, '_price');
                        text(')');
                      });
                    });
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event19 = true;
                    });
                  });
                  if (s.cash >= t.price) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                          s.event19 = true;
                          s.cash -= t.price * t.raanaQty;
                          s.ownslduraplate += 1 * t.raanaQty;
                          s.removebutt = true;
                        });
                      } else {
                        link('Purchase', 'Imperial', () => {
                          s.event19 = true;
                          s.cash -= t.price;
                          s.ownslduraplate += 1;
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
                    goto('Imperial');
                    text(' ');
                    s.event19 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Soak:</strong> 35 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Penalty:</strong> -24 DEX<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Condition:</strong> 100% ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= t.price) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Imperial', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                            s.event19 = true;
                            s.cash -= t.price * t.raanaQty;
                            s.ownslduraplate += 1 * t.raanaQty;
                            s.removebutt = true;
                          });
                        } else {
                          link('Purchase', 'Imperial', () => {
                            s.event19 = true;
                            s.cash -= t.price;
                            s.ownslduraplate += 1;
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
            delete s.event19;
          }
          text(' ');
          if (s.event20 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "An ultra-light high-tech stealth armor originally manufactured on Earth. Features camouflaging abilities that'll make your enemies choose non-stealth armor carriers first.<br>" +
                  '<br>Female fit.</em> </div>',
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
                if (s.action15 === false && s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 19000) {
                    html('<center><strong>PRICE:</strong> $19000</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($19000)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Imperial', () => {
                      s.action15 = true;
                      s.event20 = true;
                    });
                  });
                  if (s.cash >= 19000) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        link('Purchase', 'Imperial', () => {
                          t.raanaQty = Math.floor(t.raanaShopQty);
                          t.raanaQty = Math.max(1, t.raanaQty);
                          t.raanaQty = Math.min(100000, t.raanaQty);
                          t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 19000));
                          s.event20 = true;
                          s.cash -= 19000 * t.raanaQty;
                          s.ownslstealth += 1 * t.raanaQty;
                          s.removebutt = true;
                        });
                      } else {
                        link('Purchase', 'Imperial', () => {
                          s.event20 = true;
                          s.cash -= 19000;
                          s.ownslstealth += 1;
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
                    goto('Imperial');
                    text(' ');
                    s.event20 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Soak:</strong> 17 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Penalty:</strong> None<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Condition:</strong> 100% ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 19000) {
                      el('div', { class: 'ulvendor' }, () => {
                        if (setup.raanaModuleEnabledV16146('custom_trading')) {
                          link('Purchase', 'Imperial', () => {
                            t.raanaQty = Math.floor(t.raanaShopQty);
                            t.raanaQty = Math.max(1, t.raanaQty);
                            t.raanaQty = Math.min(100000, t.raanaQty);
                            t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 19000));
                            s.event20 = true;
                            s.cash -= 19000 * t.raanaQty;
                            s.ownslstealth += 1 * t.raanaQty;
                            s.removebutt = true;
                          });
                        } else {
                          link('Purchase', 'Imperial', () => {
                            s.event20 = true;
                            s.cash -= 19000;
                            s.ownslstealth += 1;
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
            delete s.event20;
          }
          text(' ');
          if (s.sellsteel === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <strong><em>' +
                  'Imperial arms is always in need of refined steel for their drop forging equipment.</em></strong>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                html('<center><strong>OFFERED PRICE: 8$/unit</strong></center>');
                el('center', {}, () => {
                  html('<strong>Owned:</strong> ');
                  show(s.steel, '$steel');
                  text(' units');
                });
                html('<br>');
                if (s.steel >= 1) {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                      link('Sell', 'Imperial', () => {
                        s.sellsteel = true;
                        s.cash += 8;
                        s.steel -= 1;
                        s.removebutt = true;
                      });
                    });
                    el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                      link('Sell all', 'Imperial', () => {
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
            if (s.action2 === false) {
              link('Ranged weapons', 'Imperial', () => {
                s.action2 = true;
                s.action3 = false;
                s.action4 = false;
                s.action5 = false;
                s.action = 0;
              });
            } else {
              html('<p class="usedpass">Ranged weapons</p>');
            }
            text(' ');
            if (s.action3 === false) {
              link('Melee weapons', 'Imperial', () => {
                s.action3 = true;
                s.action2 = false;
                s.action4 = false;
                s.action5 = false;
                s.action = 0;
              });
            } else {
              html('<p class="usedpass">Melee weapons</p>');
            }
            text(' ');
            if (s.action5 === false) {
              link('ARmors', 'Imperial', () => {
                s.action5 = true;
                s.action2 = false;
                s.action4 = false;
                s.action3 = false;
                s.action = 0;
              });
            } else {
              html('<p class="usedpass">ARmors</p>');
            }
            text(' ');
            if (s.action4 === false) {
              link('Ammunition', 'Imperial', () => {
                s.action4 = true;
                s.action3 = false;
                s.action2 = false;
                s.action5 = false;
                s.action = 0;
              });
            } else {
              html('<p class="usedpass">Ammunition</p>');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.sellsteel !== true) {
              link('Sell steel', 'Imperial', () => {
                s.sellsteel = true;
                s.action2 = false;
                s.action3 = false;
                s.action4 = false;
                s.action = 1;
              });
            } else {
              html('<p class="usedpass">Sell steel</p>');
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
