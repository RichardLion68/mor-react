// Migrated from Twine passage "ArmorStore" (tags: no-transition gray).
import { action, el, fadeIn, goto, html, image, include, link, popup, s, show, t, text, timed } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'ArmorStore', tags: ['no-transition', 'gray'] };

export default function p_ArmorStore() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          if (s.armorwear === 'combat') {
            s.armorsoak = s.combatsoak;
          }
          s.inside = true;
          s.wopos = 12;
          t.nostuff = true;
          html('<div class="headsign">ARMOR STORE</div>');
          if (s.action1 === false) {
            text(
              " You enter Westside Armor Store - owned and operated by the wealthy son of Westside Assembly plant's general director, ",
            );
            action('Kalmani Cyker', () => {
              s.history = 11;
              popup('History');
            });
            html(
              '. <br><br>' +
                "The store's available merchandise comes from various leather workshops throughout the city, and from trade caravans travelling between Ikaanos and ",
            );
            action('The Kingdom of David', () => {
              s.history = 4;
              popup('History');
            });
            text(". Cyker Jr. also offers Westside Assembly plant's pristine combat armors. ");
            s.action1 = true;
            text(' ');
          }
          text(' ');
          if (s.action2 === true) {
            html(
              ' The ground floor contains several rows of mannequins dressed in a wide range of different armors. <br>' +
                '<br><center><strong><em>Buying and fitting a new armor takes at least one hour.</em></strong>' +
                '</center><br><br>',
            );
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/paddedbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('ArmorStore');
                      text(' \t');
                      s.event = 143;
                      text(' \t');
                      s.action = 99;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/leatherbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('ArmorStore');
                      text(' \t');
                      s.event = 142;
                      text(' \t');
                      s.action = 99;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/hleatherbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('ArmorStore');
                        text(' \t');
                        s.event = 141;
                        text(' \t');
                        s.action = 99;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/combatbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('ArmorStore');
                      text(' \t');
                      s.event = 140;
                      text(' \t');
                      s.action = 99;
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
                      image(s.imgpath + '/Stuff/slpadded.png');
                    },
                    () => {
                      text(' \t');
                      goto('ArmorStore');
                      text(' \t');
                      s.event = 153;
                      text(' \t');
                      s.action = 99;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/leatherbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('ArmorStore');
                      text(' \t');
                      s.event = 152;
                      text(' \t');
                      s.action = 99;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/slhleather.png');
                    },
                    () => {
                      text(' \t');
                      goto('ArmorStore');
                      text(' \t');
                      s.event = 151;
                      text(' \t');
                      s.action = 99;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/slcombat.png');
                    },
                    () => {
                      text(' \t');
                      goto('ArmorStore');
                      text(' \t');
                      s.event = 150;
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
          if (s.action4 === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                if (s.ownpadded === true) {
                  html('<center><strong>PADDED ARMOR</strong></center>');
                  if (s.cash >= 30 && s.paddedsoak <= 4) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('repair', 'ArmorStore', () => {
                        s.action = 1;
                        s.paddedsoak = 5;
                        s.removebutt = true;
                        s.cash -= 30;
                      });
                    });
                  } else {
                    html('<p class="ulsmallused">repair</p>');
                  }
                  el('div', { class: 'left padd80left' }, () => {
                    html('<li><strong>Cost:</strong> $30.</li>');
                    el('li', {}, () => {
                      html('<strong>Current soak:</strong> ');
                      if (s.paddedsoak <= 4) {
                        el('div', { class: 'red' }, () => {
                          show(s.paddedsoak, '$paddedsoak');
                          text('/5.');
                        });
                      } else {
                        el('div', { class: 'green' }, () => {
                          show(s.paddedsoak, '$paddedsoak');
                          text('/5.');
                        });
                      }
                    });
                  });
                  html('<br>');
                }
                text(' ');
                if (s.ownleather === true) {
                  html('<center><strong>LEATHER ARMOR</strong></center>');
                  if (s.cash >= 50 && s.leathersoak <= 9) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('repair', 'ArmorStore', () => {
                        s.action = 2;
                        s.leathersoak = 10;
                        s.removebutt = true;
                        s.cash -= 50;
                      });
                    });
                  } else {
                    html('<p class="ulsmallused">repair</p>');
                  }
                  el('div', { class: 'left padd80left' }, () => {
                    html('<li><strong>Cost:</strong> $50.</li>');
                    el('li', {}, () => {
                      html('<strong>Current soak:</strong> ');
                      if (s.leathersoak <= 9) {
                        el('div', { class: 'red' }, () => {
                          show(s.leathersoak, '$leathersoak');
                          text('/10.');
                        });
                      } else {
                        el('div', { class: 'green' }, () => {
                          show(s.leathersoak, '$leathersoak');
                          text('/10.');
                        });
                      }
                    });
                  });
                  html('<br>');
                }
                text(' ');
                if (s.ownhleather === true) {
                  html('<center><strong>HEAVY LEATHER</strong></center>');
                  if (s.cash >= 60 && s.hleathersoak <= 13) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('repair', 'ArmorStore', () => {
                        s.action = 3;
                        s.hleathersoak = 14;
                        s.removebutt = true;
                        s.cash -= 60;
                      });
                    });
                  } else {
                    html('<p class="ulsmallused">repair</p>');
                  }
                  el('div', { class: 'left padd80left' }, () => {
                    html('<li><strong>Cost:</strong> $60.</li>');
                    el('li', {}, () => {
                      html('<strong>Current soak:</strong> ');
                      if (s.hleathersoak <= 13) {
                        el('div', { class: 'red' }, () => {
                          show(s.hleathersoak, '$hleathersoak');
                          text('/14.');
                        });
                      } else {
                        el('div', { class: 'green' }, () => {
                          show(s.hleathersoak, '$hleathersoak');
                          text('/14.');
                        });
                      }
                    });
                  });
                }
              });
              el('div', { class: 'vendorright' }, () => {
                if (s.owncombat === true) {
                  html('<center><strong>COMBAT ARMOR</strong></center>');
                  if (s.cash >= 250 && s.combatsoak <= 20) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('repair', 'ArmorStore', () => {
                        s.action = 4;
                        s.combatsoak = 21;
                        s.removebutt = true;
                        s.cash -= 250;
                      });
                    });
                  } else {
                    html('<p class="ulsmallused">repair</p>');
                  }
                  el('div', { class: 'left padd80left' }, () => {
                    html('<li><strong>Cost:</strong> $250.</li>');
                    el('li', {}, () => {
                      html('<strong>Current soak:</strong> ');
                      if (s.combatsoak <= 20) {
                        el('div', { class: 'red' }, () => {
                          show(s.combatsoak, '$combatsoak');
                          text('/21.');
                        });
                      } else {
                        el('div', { class: 'green' }, () => {
                          show(s.combatsoak, '$combatsoak');
                          text('/21.');
                        });
                      }
                    });
                  });
                  html('<br>');
                }
                text(' ');
                if (s.ownduraplate === true) {
                  html('<center><strong>DURAPLATE ARMOR</strong></center>');
                  if (s.cash >= 2500 && s.durasoak <= 34) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('repair', 'ArmorStore', () => {
                        s.action = 5;
                        s.durasoak = 35;
                        s.removebutt = true;
                        s.cash -= 2500;
                      });
                    });
                  } else {
                    html('<p class="ulsmallused">repair</p>');
                  }
                  el('div', { class: 'left padd80left' }, () => {
                    html('<li><strong>Cost:</strong> $2,500.</li>');
                    el('li', {}, () => {
                      html('<strong>Current soak:</strong> ');
                      if (s.durasoak <= 34) {
                        el('div', { class: 'red' }, () => {
                          show(s.durasoak, '$durasoak');
                          text('/35.');
                        });
                      } else {
                        el('div', { class: 'green' }, () => {
                          show(s.durasoak, '$durasoak');
                          text('/35.');
                        });
                      }
                    });
                  });
                  html('<br>');
                }
                text(' ');
                if (s.ownweave === true) {
                  html('<center><strong>COMBAT WEAVE</strong></center>');
                  if (s.cash >= 2000 && s.weavesoak <= 22) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('repair', 'ArmorStore', () => {
                        s.action = 6;
                        s.weavesoak = 23;
                        s.removebutt = true;
                        s.cash -= 2000;
                      });
                    });
                  } else {
                    html('<p class="ulsmallused">repair</p>');
                  }
                  el('div', { class: 'left padd80left' }, () => {
                    html('<li><strong>Cost:</strong> $2,000.</li>');
                    el('li', {}, () => {
                      html('<strong>Current soak:</strong> ');
                      if (s.weavesoak <= 22) {
                        el('div', { class: 'red' }, () => {
                          show(s.weavesoak, '$weavesoak');
                          text('/23.');
                        });
                      } else {
                        el('div', { class: 'green' }, () => {
                          show(s.weavesoak, '$weavesoak');
                          text('/23.');
                        });
                      }
                    });
                  });
                }
              });
            });
          }
          text(' ');
          if (s.action6 === true) {
            html(
              ' Cyker Inc. offers two upgrade modules for its famous combat armors. A combat armor needs to be at <strong>' +
                '100% condition</strong> before an upgrade can be applied. <br><br>',
            );
            if (s.owncombat !== true) {
              html(' <strong>You have to purchase a combat armor before applying an upgrade!</strong> ');
            }
            text(' ');
            if (s.combatsoak <= 20 && s.owncombat === true) {
              html(
                ' <strong>Apprentice:</strong> <em>' +
                  "We should probably repair that armor before doing any modifications. I've seen chitin peel off like old paint cuz' some cheap, rusty-smellin' freebooter thought it would work on his old shit.</em>",
              );
            }
            html('<br>');
            el('div', { class: 'storybottom' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  if (s.combatsoak <= 26 && s.owncombat === true) {
                    text(' ');
                    if (s.event10 !== true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Chitin plates', 'ArmorStore', () => {
                          s.event10 = true;
                          s.action = 10;
                        });
                      });
                    } else {
                      html('<p class="ulvendoriown">Chitin plates</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulvendorown">Chitin plates</p>');
                  }
                });
                el('div', { class: 'vendorleft' }, () => {
                  if (s.combatsoak <= 29 && s.owncombat === true) {
                    text(' ');
                    if (s.event11 !== true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Tokyo plates', 'ArmorStore', () => {
                          s.event11 = true;
                          s.action = 10;
                        });
                      });
                    } else {
                      html('<p class="ulvendoriown">Tokyo plates</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulvendorown">Tokyo plates</p>');
                  }
                });
              });
              html('<br><br><br><br><br>');
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 0) {
            text(' ');
            image(s.imgpath + 'Interiors/armor.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 99) {
            text(' ');
            include('GenBuy');
            text(' ');
          }
          text(' ');
          if (s.action === 10) {
            t.nostuff = true;
            el('div', { class: 'vendorpicwalton' }, () => {
              if (s.event5 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">PADDED ARMOR</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/armorpadded.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/armorpadded.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event1 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">LEATHER ARMOR</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/armorleather.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/armorleather.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event6 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">PADDED SUIT</div></strong>' +
                    '</center>',
                );
                image(s.imgpath + 'Stuff/slpaddedbig.png');
                text(' ');
              }
              text(' ');
              if (s.event7 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">LEATHER ARMOR</div></strong>' +
                    '</center><br>',
                );
                image(s.imgpath + 'Stuff/slleatherbig.png');
                text(' ');
              }
              text(' ');
              if (s.event8 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">HEAVY LEATHER ARMOR</div>' +
                    '</strong></center><br>',
                );
                image(s.imgpath + 'Stuff/slhleatherbig.png');
                text(' ');
              }
              text(' ');
              if (s.event9 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">COMBAT ARMOR</div></strong>' +
                    '</center><br>',
                );
                image(s.imgpath + 'Stuff/slcombatbig.png');
                text(' ');
              }
              text(' ');
              if (s.event10 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">CHITIN UPGRADE</div></strong>' +
                    '</center><br>',
                );
                image(s.imgpath + 'Stuff/upchitin.png');
                text(' ');
              }
              text(' ');
              if (s.event11 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">TOKYO PLATES UPGRADE</div>' +
                    '</strong></center><br>',
                );
                image(s.imgpath + 'Stuff/uptokyo.png');
                text(' ');
              }
              text(' ');
              if (s.sellleather === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">LEATHER</div></strong></center>' +
                    '<br>',
                );
                image(s.imgpath + 'Stuff/leatherbig.png');
                text(' ');
              }
            });
          }
          text(' ');
          if (s.event1 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A medium armor made out of hardened leather. Offers a fair amount of protection, but also a noticeable <strong>' +
                  'DEXTERITY</strong> penalty to its wearer.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.ownleather === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 400) {
                    html('<center><strong>PRICE:</strong> $400</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($500)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'ArmorStore', () => {
                      s.action15 = true;
                      s.event1 = true;
                    });
                  });
                  if (s.cash >= 400) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'ArmorStore', () => {
                        s.event1 = true;
                        s.cash -= 400;
                        s.ownleather = true;
                        s.leathersoak = 10;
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
                    html('<strong>Soak:</strong> 10 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Penalty:</strong> -10 DEX<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Condition:</strong> 100% ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 400) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'ArmorStore', () => {
                          s.event1 = true;
                          s.cash -= 400;
                          s.ownleather = true;
                          s.leathersoak = 10;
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
                if (s.ownleather === true && s.removebutt === true) {
                  html(
                    '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  addhours(3);
                  text(' ');
                  s.daycount += 30;
                  text(' ');
                }
                text(' ');
                if (s.ownleather === true && s.removebutt === false) {
                  html(
                    '<center><strong><em>You already own this armor!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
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
                  'Made from two layers of hardened leather, reinforced with metal and dotted with steel rivets. Offers great protection – can deflect shots from small arms. The wearer suffers a heavy <strong>' +
                  'DEXTERITY</strong> penalty.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.ownhleather === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 950) {
                    html('<center><strong>PRICE:</strong> $950</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($950)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'ArmorStore', () => {
                      s.action15 = true;
                      s.event2 = true;
                    });
                  });
                  if (s.cash >= 950) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'ArmorStore', () => {
                        s.event2 = true;
                        s.cash -= 950;
                        s.ownhleather = true;
                        s.hleathersoak = 14;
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
                    html('<strong>Soak:</strong> 14 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Penalty:</strong> -18 DEX<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Condition:</strong> 100% ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 950) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'ArmorStore', () => {
                          s.event2 = true;
                          s.cash -= 950;
                          s.ownhleather = true;
                          s.hleathersoak = 14;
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
                if (s.ownhleather === true && s.removebutt === true) {
                  html(
                    '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  addhours(3);
                  text(' ');
                  s.daycount += 30;
                  text(' ');
                }
                text(' ');
                if (s.ownhleather === true && s.removebutt === false) {
                  html(
                    '<center><strong><em>You already own this armor!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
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
                  "Heavy armor manufactured at Westside Assembly Plant. Consists of kevlar plates and reinforced steel. Takes a heavy toll on the wearer's <strong>" +
                  'DEXTERITY</strong>.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.owncombat === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 2700) {
                    html('<center><strong>PRICE:</strong> $2700</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($2700)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'ArmorStore', () => {
                      s.action15 = true;
                      s.event3 = true;
                    });
                  });
                  if (s.cash >= 2700) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'ArmorStore', () => {
                        s.event3 = true;
                        s.cash -= 2700;
                        s.owncombat = true;
                        s.combatsoak = 21;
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
                    html('<strong>Soak:</strong> 21 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Penalty:</strong> -23 DEX<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Condition:</strong> 100% ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 2700) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'ArmorStore', () => {
                          s.event3 = true;
                          s.cash -= 2700;
                          s.owncombat = true;
                          s.combatsoak = 21;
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
                if (s.owncombat === true && s.removebutt === true) {
                  html(
                    '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  addhours(3);
                  text(' ');
                  s.daycount += 30;
                  text(' ');
                }
                text(' ');
                if (s.owncombat === true && s.removebutt === false) {
                  html(
                    '<center><strong><em>You already own this armor!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                }
              });
            });
            s.event3 = false;
          }
          text(' ');
          if (s.event5 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'Light-weight armor consisting of plates stuffed with thick cloth. Offers limited protection but has negligible encumbrance.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.ownpadded === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 200) {
                    html('<center><strong>PRICE:</strong> $200</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($200)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'ArmorStore', () => {
                      s.action15 = true;
                      s.event5 = true;
                    });
                  });
                  if (s.cash >= 200) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'ArmorStore', () => {
                        s.event5 = true;
                        s.cash -= 200;
                        s.ownpadded = true;
                        s.paddedsoak = 5;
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
                    html('<strong>Soak:</strong> 5 pts <br>');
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
                    if (s.cash >= 200) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'ArmorStore', () => {
                          s.event5 = true;
                          s.cash -= 200;
                          s.ownpadded = true;
                          s.paddedsoak = 5;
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
                if (s.ownpadded === true && s.removebutt === true) {
                  html(
                    '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  addhours(3);
                  text(' ');
                  s.daycount += 30;
                  text(' ');
                }
                text(' ');
                if (s.ownpadded === true && s.removebutt === false) {
                  html(
                    '<center><strong><em>You already own this armor!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                }
              });
            });
            s.event5 = false;
          }
          text(' ');
          if (s.event6 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'Light-weight armor consisting of plates stuffed with thick cloth. Offers limited protection but has negligible encumbrance.<br>' +
                  '<br>Female fit.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.action15 === false && s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 200) {
                    html('<center><strong>PRICE:</strong> $200</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($200)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'ArmorStore', () => {
                      s.action15 = true;
                      s.event6 = true;
                    });
                  });
                  if (s.cash >= 200) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'ArmorStore', () => {
                        s.event6 = true;
                        s.cash -= 200;
                        s.ownslpadded += 1;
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
                  html(
                    '<center><strong><em>Armor added to slave inventory!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('ArmorStore');
                    text(' ');
                    s.event6 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Soak:</strong> 5 pts <br>');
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
                    if (s.cash >= 200) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'ArmorStore', () => {
                          s.event6 = true;
                          s.cash -= 200;
                          s.ownslpadded += 1;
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
              });
            });
            s.event6 = false;
          }
          text(' ');
          if (s.event7 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A lightweight leather armor that provides excellent protection and mobility, even for a petite wearer.<br>' +
                  '<br>Female fit.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.action15 === false && s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 350) {
                    html('<center><strong>PRICE:</strong> $350</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($350)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'ArmorStore', () => {
                      s.action15 = true;
                      s.event7 = true;
                    });
                  });
                  if (s.cash >= 350) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'ArmorStore', () => {
                        s.event7 = true;
                        s.cash -= 300;
                        s.ownslleather += 1;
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
                  html(
                    '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('ArmorStore');
                    text(' ');
                    s.event7 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Soak:</strong> 10 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Penalty:</strong> -10 DEX<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Condition:</strong> 100% ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 300) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'ArmorStore', () => {
                          s.event7 = true;
                          s.cash -= 300;
                          s.ownslleather += 1;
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
              });
            });
            s.event7 = false;
          }
          text(' ');
          if (s.event8 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A heavy armor forged with leather and steel plates, ready to protect your most valuable assets.<br>' +
                  '<br>Female fit.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.action15 === false && s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 900) {
                    html('<center><strong>PRICE:</strong> $900</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($900)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'ArmorStore', () => {
                      s.action15 = true;
                      s.event8 = true;
                    });
                  });
                  if (s.cash >= 900) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'ArmorStore', () => {
                        s.event8 = true;
                        s.cash -= 900;
                        s.ownslhleather += 1;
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
                  html(
                    '<center><strong><em>Armor added to slave inventory!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('ArmorStore');
                    text(' ');
                    s.event8 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Soak:</strong> 14 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Penalty:</strong> -18 DEX<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Condition:</strong> 100% ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 900) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'ArmorStore', () => {
                          s.event8 = true;
                          s.cash -= 900;
                          s.ownslhleather += 1;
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
              });
            });
            s.event8 = false;
          }
          text(' ');
          if (s.event9 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "A high-tech durasteel protective garment that's able to completely deflect lighter calibers and considerably reduce damage taken from armor-piercing bullets. Colors may vary. <br>" +
                  '<br>Female fit.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.action15 === false && s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 2500) {
                    html('<center><strong>PRICE:</strong> $2500</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($2500)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'ArmorStore', () => {
                      s.action15 = true;
                      s.event9 = true;
                    });
                  });
                  if (s.cash >= 2500) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'ArmorStore', () => {
                        s.event9 = true;
                        s.cash -= 2500;
                        s.ownslcombat += 1;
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
                  html(
                    '<center><strong><em>Armor added to slave inventory!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('ArmorStore');
                    text(' ');
                    s.event9 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Soak:</strong> 21 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Penalty:</strong> -23 DEX<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Condition:</strong> 100% ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 2500) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'ArmorStore', () => {
                          s.event9 = true;
                          s.cash -= 2500;
                          s.ownslcombat += 1;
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
              });
            });
            s.event9 = false;
          }
          text(' ');
          if (s.event10 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'Coat your armor plates in a crustacean protective layer. Almost weightless. Might emit a vague smell of fish.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.action15 === false && s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 1500) {
                    html('<center><strong>PRICE:</strong> $1500</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($1500)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'ArmorStore', () => {
                      s.action15 = true;
                      s.event10 = true;
                    });
                  });
                  if (s.cash >= 1500 && s.combatsoak <= 26) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'ArmorStore', () => {
                        s.event10 = true;
                        s.cash -= 1500;
                        s.combatsoak = 27;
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
                  html(
                    '<center><strong><em>Armor upgraded!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('ArmorStore');
                    text(' ');
                    s.event10 = true;
                    text(' ');
                  });
                  text(' ');
                  addmins(30);
                  text(' ');
                  s.daycount += 5;
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Soak:</strong> +6 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Penalty:</strong> None<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Degrade level:</strong> Medium ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 1500 && s.combatsoak <= 26) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'ArmorStore', () => {
                          s.event10 = true;
                          s.cash -= 1500;
                          s.combatsoak = 27;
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
              });
            });
            s.event10 = false;
          }
          text(' ');
          if (s.event11 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "Replace your armor's original chest plates with second-grade DuraSteel covers made at Cyker's manufacturing plant in New Tokyo. </em>" +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.action15 === false && s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 3500) {
                    html('<center><strong>PRICE:</strong> $3500</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($3500)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'ArmorStore', () => {
                      s.action15 = true;
                      s.event11 = true;
                    });
                  });
                  if (s.cash >= 3500 && s.combatsoak <= 29) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'ArmorStore', () => {
                        s.event11 = true;
                        s.cash -= 3500;
                        s.combatsoak = 30;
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
                  html(
                    '<center><strong><em>Armor upgraded!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('ArmorStore');
                    text(' ');
                    s.event11 = true;
                    text(' ');
                  });
                  text(' ');
                  addmins(30);
                  text(' ');
                  s.daycount += 5;
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Soak:</strong> +9 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Penalty:</strong> None<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Degrade level:</strong> Medium ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 3500 && s.combatsoak <= 29) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'ArmorStore', () => {
                          s.event11 = true;
                          s.cash -= 3500;
                          s.combatsoak = 30;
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
              });
            });
            s.event11 = false;
          }
          text(' ');
          if (s.sellleather === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <strong><em>' +
                  "Cyker's armorsmiths are always in need of refined leather.</em></strong> </div>",
              );
              el('div', { class: 'vendorbuynew' }, () => {
                html('<center><strong>OFFERED PRICE: $18/unit</strong></center>');
                el('center', {}, () => {
                  html('<strong>Owned:</strong> ');
                  show(s.leather, '$leather');
                  text(' units');
                });
                html('<br>');
                if (s.leather >= 1) {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                      link('Sell', 'ArmorStore', () => {
                        s.sellleather = true;
                        s.cash += 18;
                        s.leather -= 1;
                        s.removebutt = true;
                      });
                    });
                    el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                      link('Sell all', 'ArmorStore', () => {
                        s.sellleather = true;
                        s.cash += s.leather * 18;
                        s.leather = 0;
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
            delete s.sellleather;
          }
          text(' ');
          if (s.action >= 1 && s.action <= 6) {
            el('div', { class: 'vendorpicwalton' }, () => {
              html('<br><br><br><br>');
              image(s.imgpath + 'Stuff/repair.png');
            });
          }
          text(' ');
          if (s.action === 1) {
            el('div', { class: 'row' }, () => {
              html('<div class="vendorinfonew"> <em>Repairing a padded armor is a relatively easy task.</em> </div>');
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.paddedsoak <= 4) {
                  text(' ');
                  if (s.cash >= 30) {
                    html('<center><strong>REPAIR PRICE: $30</strong></center>');
                  } else {
                    html('<center><strong>Insufficient funds! ($30)</strong></center>');
                  }
                  html('<br><br><div class="smalltex"><br></div>');
                  if (s.cash >= 30) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Repair', 'ArmorStore', () => {
                        s.paddedsoak = 5;
                        s.action = 1;
                        s.cash -= 30;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Repair</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.paddedsoak === 5) {
                  html('<center><strong><em>Armor repaired!</em></strong></center>');
                  addhours(1);
                  s.daycount += 10;
                  html('<br><br><div class="smalltex"><br></div><p class="ulvendorown">Repair</p>');
                }
              });
            });
            s.action = 0;
          }
          text(' ');
          if (s.action === 2) {
            el('div', { class: 'row' }, () => {
              html('<div class="vendorinfonew"> <em>Repairing a leather armor is a relatively easy task.</em> </div>');
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.leathersoak <= 9) {
                  text(' ');
                  if (s.cash >= 50) {
                    html('<center><strong>REPAIR PRICE: $50</strong></center>');
                  } else {
                    html('<center><strong>Insufficient funds! ($50)</strong></center>');
                  }
                  html('<br><br><div class="smalltex"><br></div>');
                  if (s.cash >= 50) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Repair', 'ArmorStore', () => {
                        s.leathersoak = 10;
                        s.action = 2;
                        s.cash -= 50;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Repair</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.leathersoak === 10) {
                  html('<center><strong><em>Armor repaired!</em></strong></center>');
                  addhours(1);
                  s.daycount += 10;
                  html('<br><br><div class="smalltex"><br></div><p class="ulvendorown">Repair</p>');
                }
              });
            });
            s.action = 0;
          }
          text(' ');
          if (s.action === 3) {
            el('div', { class: 'row' }, () => {
              html('<div class="vendorinfonew"> <em>Repairing a heavy leather armor is a tedious task.</em> </div>');
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.hleathersoak <= 13) {
                  text(' ');
                  if (s.cash >= 50) {
                    html('<center><strong>REPAIR PRICE: $60</strong></center>');
                  } else {
                    html('<center><strong>Insufficient funds! ($60)</strong></center>');
                  }
                  html('<br><br><div class="smalltex"><br></div>');
                  if (s.cash >= 60) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Repair', 'ArmorStore', () => {
                        s.hleathersoak = 14;
                        s.action = 3;
                        s.cash -= 60;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Repair</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.hleathersoak === 14) {
                  html('<center><strong><em>Armor repaired!</em></strong></center>');
                  addhours(2);
                  s.daycount += 20;
                  html('<br><br><div class="smalltex"><br></div><p class="ulvendorown">Repair</p>');
                }
              });
            });
            s.action = 0;
          }
          text(' ');
          if (s.action === 4) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'Repairing a combat armor is expensive - the smith needs to replace the damaged kevlar plates all together.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.combatsoak <= 20) {
                  text(' ');
                  if (s.cash >= 250) {
                    html('<center><strong>REPAIR PRICE: $250</strong></center>');
                  } else {
                    html('<center><strong>Insufficient funds! ($250)</strong></center>');
                  }
                  html('<br><br><div class="smalltex"><br></div>');
                  if (s.cash >= 250) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Repair', 'ArmorStore', () => {
                        s.combatsoak = 21;
                        s.action = 4;
                        s.cash -= 250;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Repair</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.combatsoak === 21) {
                  html('<center><strong><em>Armor repaired!</em></strong></center>');
                  addhours(2);
                  s.daycount += 20;
                  html('<br><br><div class="smalltex"><br></div><p class="ulvendorown">Repair</p>');
                }
              });
            });
            s.action = 0;
          }
          text(' ');
          if (s.action === 5) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'Repairing a DuraPlate Combat Armor is very expensive - the smith needs to completely replace any damaged plates.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.durasoak <= 34) {
                  text(' ');
                  if (s.cash >= 2500) {
                    html('<center><strong>REPAIR PRICE: $2500</strong></center>');
                  } else {
                    html('<center><strong>Insufficient funds! ($2500)</strong></center>');
                  }
                  html('<br><br><div class="smalltex"><br></div>');
                  if (s.cash >= 2500) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Repair', 'ArmorStore', () => {
                        s.durasoak = 35;
                        s.action = 5;
                        s.cash -= 2500;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Repair</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.durasoak === 35) {
                  html('<center><strong><em>Armor repaired!</em></strong></center>');
                  addhours(2);
                  s.daycount += 20;
                  html('<br><br><div class="smalltex"><br></div><p class="ulvendorown">Repair</p>');
                }
              });
            });
            s.action = 0;
          }
          text(' ');
          if (s.action === 6) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "Repairing a Combat Weave Armor is very expensive - the smith needs to apply a nanite-induced adhesive that's only produced in the labs on the Mastersphere.</em>" +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.weavesoak <= 22) {
                  text(' ');
                  if (s.cash >= 2000) {
                    html('<center><strong>REPAIR PRICE: $2000</strong></center>');
                  } else {
                    html('<center><strong>Insufficient funds! ($2000)</strong></center>');
                  }
                  html('<br><br><div class="smalltex"><br></div>');
                  if (s.cash >= 2000) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Repair', 'ArmorStore', () => {
                        s.weavesoak = 23;
                        s.action = 6;
                        s.cash -= 2000;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Repair</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.weavesoak === 23) {
                  html('<center><strong><em>Armor repaired!</em></strong></center>');
                  addhours(1);
                  s.daycount += 10;
                  html('<br><br><div class="smalltex"><br></div><p class="ulvendorown">Repair</p>');
                }
              });
            });
            s.action = 0;
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action2 === false) {
              link('Browse armors', 'ArmorStore', () => {
                s.action2 = true;
                s.action3 = false;
                s.action4 = false;
                s.action = 0;
                s.action6 = false;
              });
            } else {
              html('<p class="usedpass">Browse armors</p>');
            }
            text(' ');
            if (s.action4 === false) {
              link('Repair armor', 'ArmorStore', () => {
                s.action4 = true;
                s.action2 = false;
                s.action3 = false;
                s.action5 = false;
                s.action6 = false;
                s.action = 0;
              });
            } else {
              html('<p class="usedpass">Repair armor</p>');
            }
            text(' ');
            if (s.action6 === false) {
              link('Upgrade armor', 'ArmorStore', () => {
                s.action6 = true;
                s.action2 = false;
                s.action3 = false;
                s.action5 = false;
                s.action4 = false;
                s.action = 0;
              });
            } else {
              html('<p class="usedpass">Upgrade armor</p>');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.sellleather !== true) {
              link('Sell leather', 'ArmorStore', () => {
                s.sellleather = true;
                s.action = 10;
                s.action4 = false;
                s.action2 = false;
                s.action3 = false;
                s.action5 = false;
                s.action6 = false;
              });
              text(' ');
            } else {
              html('<p class="usedpass">Sell leather</p>');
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
      });
    });
  });
  s.removebutt = false;
}
