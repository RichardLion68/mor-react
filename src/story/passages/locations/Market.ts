// Migrated from Twine passage "Market" (tags: no-transition gray).
import { action, el, fadeIn, goto, html, image, include, link, s, show, t, text, timed } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'Market', tags: ['no-transition', 'gray'] };

export default function p_Market() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          if (s.foodlimit === undefined) {
            s.foodlimit = [1000, 5000];
          }
          if (s.cprice === undefined) {
            text(' ');
            t.pbowl = 5;
            text(' ');
            t.pchoc = 3;
            text(' ');
          } else {
            text(' ');
            t.pbowl = 3;
            text(' ');
            t.pchoc = 1;
            text(' ');
          }
          s.inside = true;
          s.noshow = true;
          s.wopos = 7;
          include('WeatherTimeEffect');
          text(' ');
          if (s.action4 === false && s.action11 === false) {
            html('<div class="headsign">REDHAVEN MARKET</div>');
          }
          text(' ');
          if (s.action4 === true) {
            html('<div class="headsign">PROSTITUTION</div>');
          }
          text(' ');
          if (s.action11 === true) {
            html('<div class="headsign">SELL ITEMS</div>');
          }
          text(' ');
          if (s.action1 === false) {
            html(
              " You've arrived at Redhaven Market. <br><br>" +
                " This is Ikaanos' central trading hub for the lower middle-classes. It's also teeming with adventurers, prostitutes and merchants who are willing to buy or sell almost anything imaginable. <br>" +
                '<br>' +
                " The scouting ship from the second wave of settlers stands as a historic monument in the middle of the market square, reminding visitors about the city's past. ",
            );
            s.action1 = true;
            text(' ');
          }
          text(' ');
          if (s.action7 === true) {
            text(' ');
            include('NewSell');
            text(' ');
          }
          text('  ');
          if (s.action2 === true) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/ropebutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Market');
                        text(' \t');
                        s.event = 13;
                        text(' \t');
                        s.action = 3;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/necklace1butt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Market');
                        text(' \t');
                        s.event2 = true;
                        text(' \t');
                        s.action = 3;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/fishingbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Market');
                        text(' \t');
                        s.event4 = true;
                        text(' \t');
                        s.action = 3;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/foodbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Market');
                        text(' \t');
                        s.event = 1;
                        text(' \t');
                        s.action = 3;
                        text(' ');
                      },
                    );
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/candybutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Market');
                        text(' \t');
                        s.event3 = true;
                        text(' \t');
                        s.action = 3;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/chocobutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Market');
                        text(' \t');
                        s.event11 = true;
                        text(' \t');
                        s.action = 3;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/candyboxbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Market');
                        text(' \t');
                        s.event13 = true;
                        text(' \t');
                        s.action = 3;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Weapons/buttempty.png');
                  });
                });
              });
              html('<br><br>');
            });
          }
          text('  ');
          if (s.action3 === true) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/woodbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Market');
                      text(' \t');
                      s.event = 6;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/steelbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Market');
                      text(' \t');
                      s.event = 4;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/connectbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Market');
                      text(' \t');
                      s.event = 5;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/durasteelbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Market');
                      text(' \t');
                      s.event = 7;
                      text(' \t');
                      s.action = 3;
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
                      image(s.imgpath + '/Stuff/leathersbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Market');
                      text(' \t');
                      s.event = 197;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/skinbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Market');
                      text(' \t');
                      s.event = 198;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/swagbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Market');
                      text(' \t');
                      s.event = 199;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/goldbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Market');
                      text(' \t');
                      s.event = 202;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.event >= 1 && s.action7 !== true) {
            text(' ');
            include('GenBuy');
            text(' ');
            t.genstop = true;
            text(' ');
          }
          text(' ');
          if (s.action7 === true && t.genstop !== true) {
            text(' ');
            include('GenSell');
            text(' ');
          }
          text(' ');
          if (s.action === 0 && s.action7 !== true) {
            text(' ');
            image(s.imgpath + 'Interiors/market.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 3 && s.action7 !== true && t.genstop !== true) {
            t.nostuff = true;
            el('div', { class: 'vendorpic' }, () => {
              if (s.event1 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">ROPE</div></strong></center>' +
                    '<br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/rope.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/rope.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event2 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">CHEAP NECKLACE</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/necklace1.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/necklace1.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event3 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">CANDY BOWL</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/candy.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/candy.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event11 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">CHOCOLATE BAR</div></strong>' +
                    '</center><br><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/choco.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/choco.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event4 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">FISHING GEAR</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/fishing.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/fishing.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event7 === true) {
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
              if (s.event8 === true) {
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
              if (s.event12 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">FOOD RATION</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/food.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/food.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event13 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">CANDY BOX</div></strong>' +
                    '</center><br><br>',
                );
                image(s.imgpath + 'Stuff/candybox.png');
                text(' ');
              }
              text(' ');
              if (s.event14 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">GOLD INGOT</div></strong>' +
                    '</center><br><br>',
                );
                image(s.imgpath + 'Stuff/goldbig.png');
                text(' ');
              }
              text(' ');
              if (s.event15 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">WOOD</div></strong></center>' +
                    '<br><br>',
                );
                image(s.imgpath + 'Stuff/wood.png');
                text(' ');
              }
              text(' ');
              if (s.event16 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">STEEL</div></strong></center>' +
                    '<br><br>',
                );
                image(s.imgpath + 'Stuff/steelbig.png');
                text(' ');
              }
              text(' ');
              if (s.event19 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">FASTENERS</div></strong>' +
                    '</center><br><br>',
                );
                image(s.imgpath + 'Stuff/connect.png');
                text(' ');
              }
              text(' ');
              if (s.event20 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DURASTEEL</div></strong>' +
                    '</center><br><br>',
                );
                image(s.imgpath + 'Stuff/dura.png');
                text(' ');
              }
            });
          }
          text(' ');
          if (s.event10 === true && s.action === 5) {
            t.nostuff = true;
            html(
              '<div class="vendorpicmarket"> <center><div class="vsmalltex"><br></div><strong><div class="bigtex">' +
                'VISIT THE MARKET</div></strong></center><br><br> </div>',
            );
          }
          text(' ');
          if (s.event1 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A strong rope made from hemp. Excellent for construction work, wilderness survival, or tying someone up. <strong>' +
                  'Worn condition</strong> - has a 0.2% risk of breaking when used in <strong>Bondage games</strong>' +
                  '.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 8) {
                    html('<center><strong>PRICE:</strong> $8</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($8)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 8) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Market', () => {
                        s.event1 = true;
                        s.cash -= 8;
                        s.ownrope += 1;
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
                    goto('Market');
                    text(' ');
                    s.event1 = true;
                    text(' ');
                  });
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
                  'A cheap trinket for the lower classes. Made from polished brass. Fitted with a red or blue glass stone.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 10) {
                    html('<center><strong>PRICE:</strong> $15</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($10)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 15) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Market', () => {
                        s.event2 = true;
                        s.cash -= 15;
                        s.ownnecklace1 += 1;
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
                    goto('Market');
                    text(' ');
                    s.event2 = true;
                    text(' ');
                  });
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
                  'A paper bowl filled with caramelized assortments like berries, chocolate, and other sugary candies. High-calorie content. A perfect <strong>' +
                  'reward</strong> for slaves and servants.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= t.pbowl) {
                    el('center', {}, () => {
                      html('<strong>PRICE:</strong> $');
                      show(t.pbowl, '_pbowl');
                    });
                  } else {
                    el('center', {}, () => {
                      el('strong', {}, () => {
                        text('Insufficient funds ($');
                        show(t.pbowl, '_pbowl');
                        text(')');
                      });
                    });
                  }
                  html('<br><br>');
                  if (s.cash >= t.pbowl) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Market', () => {
                        s.event3 = true;
                        s.cash -= t.pbowl;
                        s.owncandybowl += 1;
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
                    goto('Market');
                    text(' ');
                    s.event3 = true;
                    text(' ');
                  });
                  text(' ');
                }
              });
            });
            s.event3 = false;
          }
          text(' ');
          if (s.event11 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'Peanuts and caramel, coated in delicious milk chocolate. A small treat for an obedient slave, or as an adventure snack.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= t.pchoc) {
                    el('center', {}, () => {
                      html('<strong>PRICE:</strong> $');
                      show(t.pchoc, '_pchoc');
                    });
                  } else {
                    el('center', {}, () => {
                      el('strong', {}, () => {
                        text('Insufficient funds ($');
                        show(t.pchoc, '_pchoc');
                        text(')');
                      });
                    });
                  }
                  html('<br><br>');
                  if (s.cash >= t.pchoc) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Market', () => {
                        s.event11 = true;
                        s.cash -= t.pchoc;
                        s.ownchoco += 1;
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
                    goto('Market');
                    text(' ');
                    s.event11 = true;
                    text(' ');
                  });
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
                  'A filling meal. Perfect for long expeditions or if you want to put on a few extra pounds.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= s.foodprice) {
                    el('center', {}, () => {
                      html('<strong>PRICE:</strong> $');
                      show(s.foodprice, '$foodprice');
                      text('/unit ');
                    });
                  } else {
                    el('center', {}, () => {
                      el('strong', {}, () => {
                        text('Insufficient funds ($');
                        show(s.foodprice, '$foodprice');
                        text('/unit)');
                      });
                    });
                  }
                  html(' <strong>Market supply:</strong> ');
                  show(s.foodlimit[0], '$foodlimit[0]');
                  html('<br><br>');
                  if (s.cash >= s.foodprice && s.foodlimit[0] >= 1) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Market', () => {
                        s.event12 = true;
                        s.cash -= s.foodprice;
                        s.foodstuff += 1;
                        s.removebutt = true;
                        s.foodlimit[0] -= 1;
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
                    goto('Market');
                    text(' ');
                    s.event12 = true;
                    text(' ');
                  });
                  text(' ');
                }
              });
            });
            s.event12 = false;
          }
          text(' ');
          if (s.event13 === true) {
            el('div', { class: 'row' }, () => {
              html('<div class="vendorinfonew"> <em>A box with ten chocolate bars and five candy bowls.</em> </div>');
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 38) {
                    html('<center><strong>PRICE:</strong> $38</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($38)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 38) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Market', () => {
                        s.event13 = true;
                        s.cash -= 38;
                        s.ownchoco += 10;
                        s.owncandybowl += 5;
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
                    goto('Market');
                    text(' ');
                    s.event13 = true;
                    text(' ');
                  });
                  text(' ');
                }
              });
            });
            delete s.event13;
          }
          text(' ');
          if (s.event14 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'One golden ingot of pure 24-carat gold. Used for crafting or as an investment during famines when cash drops in value.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 220) {
                    html('<center><strong>PRICE:</strong> $220</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($220)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 220) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Market', () => {
                        s.event14 = true;
                        s.cash -= 220;
                        s.gold += 1;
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
                    goto('Market');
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
          if (s.event15 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>A batch of haalwood <strong>(x50)</strong>' +
                  ' used for construction or crafting sessions.  </em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 170) {
                    html('<center><strong>PRICE:</strong> $170</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($170)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 170) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Market', () => {
                        s.event15 = true;
                        s.cash -= 170;
                        s.wood += 50;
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
                    '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Market');
                    text(' ');
                    s.event15 = true;
                    text(' ');
                  });
                  text(' ');
                }
              });
            });
            delete s.event15;
          }
          text(' ');
          if (s.event16 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>A batch of processed steel <strong>(x10)</strong>' +
                  ', used mainly in crafting sessions. </em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 195) {
                    html('<center><strong>PRICE:</strong> $195</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($195)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 195) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Market', () => {
                        s.event16 = true;
                        s.cash -= 195;
                        s.steel += 10;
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
                    '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Market');
                    text(' ');
                    s.event16 = true;
                    text(' ');
                  });
                  text(' ');
                }
              });
            });
            delete s.event16;
          }
          text(' ');
          if (s.event19 === true) {
            t.price = 500;
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>A large batch (x150) of fasteners used in crafting sessions. </em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt !== true) {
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
                  html('<br><br>');
                  if (s.cash >= t.price) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Market', () => {
                        s.cash -= t.price;
                        s.connect += 150;
                        s.removebutt = true;
                        s.event19 = true;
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
                    '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Market');
                    text(' ');
                    s.event19 = true;
                    text(' ');
                  });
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
                '<div class="vendorinfonew"> <em>A batch of various durasteel <strong>(x4)</strong>' +
                  ' scrap from old spacecrafts, pre-severance automobiles and other collected gear. <br><br> <strong>' +
                  '4 units.</strong> </em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 200) {
                    html('<center><strong>PRICE:</strong> $2000</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($2000)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 2000) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Market', () => {
                        s.event20 = true;
                        s.cash -= 2000;
                        s.durasteel += 4;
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
                    '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Market');
                    text(' ');
                    s.event20 = true;
                    text(' ');
                  });
                  text(' ');
                }
              });
            });
            delete s.event20;
          }
          text(' ');
          if (s.event4 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'All you need for a fishing session - a rod, line and a set of lures.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 25) {
                    html('<center><strong>PRICE:</strong> $25</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($25)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 25) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Market', () => {
                        s.event4 = true;
                        s.cash -= 25;
                        s.ownfishstick += 1;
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
                    goto('Market');
                    text(' ');
                    s.event4 = true;
                    text(' ');
                  });
                  text(' ');
                }
              });
            });
            s.event4 = false;
          }
          text(' ');
          if (s.event10 === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorinfonew' }, () => {
                if (s.give === 1) {
                  html(
                    '<em>' +
                      'Offer your slave a joyful day at the market, including caramelized nuts, sugary treats and some entertainment.</em>',
                  );
                }
                text(' ');
                if (s.give === 0) {
                  el('em', {}, () => {
                    text('A great ');
                    if (s.daycount >= 50 && s.daycount <= 170) {
                      text('day');
                    } else {
                      text('night');
                    }
                    html(' concludes! <br><br>');
                    show(s.girlnames, '$girlnames');
                    html(' <strong>Happiness</strong> and affection for you have increased.');
                  });
                  s.happiness += 5;
                  s.masterlove += 3;
                  s.scarefactor -= 1;
                  addhours(2);
                  s.daycount += 20;
                  s.applaud = true;
                  text(' ');
                }
              });
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.give === 1) {
                  text(' ');
                  if (s.cash >= 55) {
                    html('<center><strong>PRICE: $55</strong></center>');
                  } else {
                    html('<center><strong>Insufficient funds ($55)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 55) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Start!', 'Market', () => {
                        s.event10 = true;
                        s.cash -= 55;
                        s.give = 0;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Start!</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.give === 0) {
                  html(
                    '<center><strong><em>A couple of hours pass!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Start!</p>',
                  );
                }
              });
            });
          }
          text(' ');
          if (s.action4 === true && s.action === 1) {
            text(' ');
            if (s.state === 0) {
              html('<img src="Pics/Exterior/prosti.jpg">');
            }
            text(' ');
            if (s.state === 1) {
              html('<img src="Pics/Exterior/prosti.jpg">');
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === true && s.action === 4) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorinfonew' }, () => {
                if (s.action8 === false && s.action9 === false) {
                  text(' ');
                  include('ObScore');
                  text(' ');
                  el('em', {}, () => {
                    el('strong', {}, () => {
                      text(' ');
                      if (s.nightblock !== 1) {
                        html('<br><br>');
                        if (s.obscore <= 0) {
                          el('div', { class: 'red' }, () => {
                            show(s.girlname, '$girlname');
                            text(" refuses to work as a prostitute. Her obedience isn't high enough!");
                          });
                        }
                        text(' ');
                        if (s.obscore >= 1) {
                          el('div', { class: 'green' }, () => {
                            show(s.girlnames, '$girlnames');
                            text(' obedience is high enough for prostitute work!');
                          });
                          html('<br><br>');
                        }
                        text(' ');
                      }
                      html('<br><br>');
                      if (s.nightblock === 1) {
                        show(s.girlname, '$girlname');
                        text(' is currently performing nightly blowjobs at this location.');
                      }
                      text(' ');
                      if (s.avIn_nightblock === 1) {
                        show(s.avIn_girlname, '$avIn_girlname');
                        text(' is currently performing nightly blowjobs at this location.');
                      }
                      text(' ');
                      if (s.avAp_nightblock === 1) {
                        show(s.avAp_girlname, '$avAp_girlname');
                        text(' is currently performing nightly blowjobs at this location.');
                      }
                      text(' ');
                      if (s.avAp2_nightblock === 1) {
                        show(s.avAp2_girlname, '$avAp2_girlname');
                        text(' is currently performing nightly blowjobs at this location.');
                      }
                      text(' ');
                    });
                  });
                  text(' ');
                }
                text(' ');
                if (s.action8 === true) {
                  html('<br><br>');
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      el('em', {}, () => {
                        show(s.girlname, '$girlname');
                        text(' assigned as a Redhaven prostitute!');
                      });
                    });
                  });
                  s.action8 = false;
                }
                text(' ');
                if (s.nightblock === 0 && s.action9 === true) {
                  html('<br><br>');
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      el('em', {}, () => {
                        show(s.girlname, '$girlname');
                        text(' is no longer working as a prostitute at Redhaven market!');
                      });
                    });
                  });
                  s.action9 = false;
                }
              });
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.nightblock !== 1 && s.obscore >= 1 && s.action15 === false) {
                  html('<br><div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Market', () => {
                      s.action15 = true;
                      s.action5 = true;
                    });
                  });
                  el('div', { class: 'ulvendor' }, () => {
                    link('Start working', 'Market', () => {
                      s.action5 = true;
                      s.nightblock = 1;
                      s.action8 = true;
                    });
                  });
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Expected income:</strong> 50$/day<br>');
                    fadeIn('1s', () => {
                      html(' <strong>Median happiness:</strong> -2/day<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Type of work:</strong> Blowjobs ');
                    });
                  });
                  timed('1s', () => {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Start working', 'Market', () => {
                        s.action5 = true;
                        s.nightblock = 1;
                        s.action8 = true;
                      });
                    });
                  });
                  text(' ');
                  s.action15 = false;
                  text(' ');
                }
                text(' ');
                if (s.nightblock !== 1 && s.obscore <= 0) {
                  html('<br><br><p class="ulvendorown">Start working</p>');
                }
                text(' ');
                if (s.nightblock === 1 && s.action5 === true) {
                  html('<br><br>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('Withdraw', 'Market', () => {
                      s.action9 = true;
                      s.action5 = true;
                      s.nightblock = 0;
                    });
                  });
                }
                html('<br><br>');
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
              link('General goods', 'Market', () => {
                s.action2 = true;
                s.action3 = false;
                s.action7 = false;
                s.action = 0;
                s.event = 0;
              });
            } else {
              html('<p class="usedpass">General goods</p>');
            }
            text(' ');
            if (s.action3 === false) {
              link('Resources', 'Market', () => {
                s.action3 = true;
                s.action2 = false;
                s.action7 = false;
                s.action = 0;
                s.event = 0;
              });
            } else {
              html('<p class="usedpass">resources</p>');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action !== 4) {
              link('Sell materials', 'Market', () => {
                s.action7 = true;
                s.action2 = false;
                s.action3 = false;
                s.action4 = false;
                s.removebutt = false;
                s.action = 4;
                s.event = 0;
              });
            } else {
              html('<p class="usedpass">Sell materials</p>');
            }
            text(' ');
            if (s.action !== 1) {
              link('Sell weapons', 'Market', () => {
                s.action7 = true;
                s.action2 = false;
                s.action3 = false;
                s.action4 = false;
                s.removebutt = false;
                s.action = 1;
                s.event = 0;
              });
            } else {
              html('<p class="usedpass">Sell weapons</p>');
            }
            text(' ');
            if (s.action !== 2) {
              link('Sell wearables', 'Market', () => {
                s.action7 = true;
                s.action2 = false;
                s.action3 = false;
                s.action4 = false;
                s.removebutt = false;
                s.action = 2;
                s.event = 0;
              });
            } else {
              html('<p class="usedpass">Sell wearables</p>');
            }
            text(' ');
            if (s.action !== 3) {
              link('Sell gear & Ammo', 'Market', () => {
                s.action7 = true;
                s.action2 = false;
                s.action3 = false;
                s.action4 = false;
                s.removebutt = false;
                s.action = 3;
                s.event = 0;
              });
            } else {
              html('<p class="usedpass">Sell gear &amp; ammo</p>');
            }
            text(' ');
            if (s.action !== 5) {
              link('Sell miscellaneous', 'Market', () => {
                s.action7 = true;
                s.action2 = false;
                s.action3 = false;
                s.action4 = false;
                s.removebutt = false;
                s.action = 5;
                s.event = 0;
              });
            } else {
              html('<p class="usedpass">Sell miscellaneous</p>');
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
  s.event10 = false;
  s.action5 = false;
  s.removebutt = false;
}
