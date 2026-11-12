// Migrated from Twine passage "Roos" (tags: gray no-transition room).
import { action, el, fadeIn, goto, html, image, include, link, s, show, t, text, timed } from '../../api';

export const meta = { name: 'Roos', tags: ['gray', 'no-transition', 'room'] };

export default function p_Roos() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          s.wopos = 4;
          t.nostuff = true;
          if (s.background === 105 || s.credit >= 10000) {
            t.invok = true;
          }
          if (s.owntools === undefined) {
            s.owntools = 0;
          }
          if (s.action2 === false && s.action3 === false) {
            html('<div class="headsign">ROO\'S GENERAL STORE</div>');
          }
          text(' ');
          if (s.action2 === true) {
            html('<div class="headsign">SEX EQUIPMENT</div>');
          }
          text(' ');
          if (s.action3 === true) {
            html('<div class="headsign">GENERAL GOODS</div>');
          }
          text(' ');
          if (s.action1 === false) {
            text(
              ' You enter Roo\'s general store - a musky, tobacco-smelling trove of "good-to-have" trinkets, all squeezed together on old shelves forming a maze of irregular aisles. ',
            );
            if (s.hroo_disp >= 50) {
              html('<br><br>');
              el('strong', {}, () => {
                el('em', {}, () => {
                  text('Your Standing (');
                  show(s.hroo_disp, '$hroo_disp');
                  text(') with Mr. Abbot Roo provides you with a discount on tendstims!');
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
            include('Talk_Roos');
            text(' ');
            if (s.disp_roos === 20) {
              s.disp_roos += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.action2 === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                if (s.event2 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Dildo set', 'Roos', () => {
                      s.event2 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event2 === true) {
                  html('<p class="ulvendoriown">Dildo set</p>');
                }
                html('<br>');
                if (s.event6 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Cane', 'Roos', () => {
                      s.event6 = true;
                      s.action = 1;
                    });
                  });
                } else {
                }
                text(' ');
                if (s.event6 === true) {
                  html('<p class="ulvendoriown">Cane</p>');
                }
              });
              html('<div class="vendorright"> </div>');
            });
          }
          text(' ');
          if (s.action3 === true) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Weapons/knifebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Roos');
                      text(' \t');
                      s.event8 = true;
                      text(' \t');
                      s.action = 1;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/prospectbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Roos');
                      text(' \t');
                      s.event = 182;
                      text(' \t');
                      s.action = 1;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Weapons/sledgebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Roos');
                      text(' \t');
                      s.event10 = true;
                      text(' \t');
                      s.action = 1;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/earthbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Roos');
                      text(' \t');
                      s.event11 = true;
                      text(' \t');
                      s.action = 1;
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
                      image(s.imgpath + 'Stuff/tendstimbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Roos');
                      text(' \t');
                      s.event = 10;
                      text(' \t');
                      s.action = 1;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/tendcratebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Roos');
                      text(' \t');
                      s.event = 11;
                      text(' \t');
                      s.action = 1;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/ointment10butt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Roos');
                      text(' \t');
                      s.event = 14;
                      text(' \t');
                      s.action = 1;
                      text('     ');
                      s.tenoint = true;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/foodbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Roos');
                      text(' \t');
                      s.event = 1;
                      text(' \t');
                      s.action = 1;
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
                        image(s.imgpath + 'Stuff/comp1butt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Roos');
                        text(' \t');
                        s.event15 = true;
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
                        image(s.imgpath + 'Stuff/comp2butt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Roos');
                        text(' \t');
                        s.event16 = true;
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
                      image(s.imgpath + 'Stuff/backpackbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Roos');
                      text(' \t');
                      s.event3 = true;
                      text(' \t');
                      s.action = 1;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Stuff/canebutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Roos');
                        text(' \t');
                        s.event6 = true;
                        text(' \t');
                        s.action = 1;
                        text(' ');
                      },
                    );
                  });
                });
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 0) {
            text(' ');
            if (s.intalk === true) {
              text(' ');
              image(s.imgpath + 'Interiors/roos2.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/roos.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 1 && s.event >= 1) {
            text(' ');
            include('GenBuy');
            text(' ');
            t.genstuff = true;
            text(' ');
          }
          text(' ');
          if (s.action === 1 && t.genstuff !== true) {
            el('div', { class: 'vendorpic' }, () => {
              t.nostuff = true;
              if (s.event2 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">GARDEN TOOLS</div></strong>' +
                    '</center><br>',
                );
                image(s.imgpath + 'Stuff/tools.png');
                text(' ');
              }
              text(' ');
              if (s.event3 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">BACKPACK</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/bag.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/bag.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event5 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">TENDSTIM (BASIC)</div></strong>' +
                    '</center><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/tendstimb.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/tendstimb.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event6 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">CANE</div></strong></center>' +
                    '<br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/cane.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/cane.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event7 === true) {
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
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">CAMPING GEAR</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/camping.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/camping.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event10 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">SLEDGEHAMMER</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/sledge.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/sledge.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event11 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">EARTH 1950-2150</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/earthbook.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/earthbook.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event12 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">FORMAL WEAR</div></strong>' +
                    '</center><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/formal.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/formal.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event13 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">STRING BIKINI</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/string.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/string.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event14 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">TENDSTIM (CRATE)</div></strong>' +
                    '</center><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/tendstimb.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/tendstimb.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event15 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">HANDHELD COMPUTER</div>' +
                    '</strong></center><br>',
                );
                image(s.imgpath + 'Stuff/comp1.png');
                text(' ');
              }
              text(' ');
              if (s.event16 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">HANDHELD COMPUTER II</div>' +
                    '</strong></center><br>',
                );
                image(s.imgpath + 'Stuff/comp2.png');
                text(' ');
              }
            });
          }
          text(' ');
          if (s.event2 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "A set of high-quality garden tools. This set boosts garden incomes with +1R per level and increases the chance of raising a slave's Gardening skill if she's applied as a gardener in your household.</em>" +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 160) {
                    html('<center><strong>PRICE:</strong> $160</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($160)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 160) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Roos', () => {
                        s.event2 = true;
                        s.cash -= 160;
                        s.owntools += 1;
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
                    goto('Roos');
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
                  'A sturdy backpack. Essential for wilderness survival (+5 on all Hunting rolls). Also great for hiding stuff; provides a bonus when stealing <strong>' +
                  'Merchandise</strong> at the assembly plant and other workplaces.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 60) {
                    html('<center><strong>PRICE:</strong> $60</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($60)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 60) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Roos', () => {
                        s.event3 = true;
                        s.cash -= 60;
                        s.ownbag += 1;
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
                    goto('Roos');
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
          if (s.event6 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A sturdy and flexible bamboo cane. Perfect for executing punishments. Can also be used as a simple close-combat weapon. Damage modified by <strong>' +
                  'STRENGTH</strong> and <strong>Melee skill.</strong></em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 20) {
                    html('<center><strong>PRICE:</strong> $20</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($20)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Roos', () => {
                      s.action15 = true;
                      s.event6 = true;
                    });
                  });
                  if (s.cash >= 20) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Roos', () => {
                        s.event6 = true;
                        s.cash -= 20;
                        s.ownwhipstick += 1;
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
                    goto('Roos');
                    text(' ');
                    s.event6 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Base damage:</strong> +3 pts <br>');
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
                    if (s.cash >= 20) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Roos', () => {
                          s.event6 = true;
                          s.cash -= 20;
                          s.ownwhipstick += 1;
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
                  'A strong rope made from hemp. Excellent for construction work, wilderness survival, or tying someone up. </em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 10) {
                    html('<center><strong>PRICE:</strong> $10</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($10)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 10) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Roos', () => {
                        s.event7 = true;
                        s.cash -= 10;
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
                    goto('Roos');
                    text(' ');
                    s.event7 = true;
                    text(' ');
                  });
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
                  'A standard combat knife equipped with a small quillon. Damage modified by <strong>STRENGTH</strong>' +
                  ' and <strong>Melee skill.</strong></em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 135) {
                    html('<center><strong>PRICE:</strong> $135</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($135)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Roos', () => {
                      s.action15 = true;
                      s.event8 = true;
                    });
                  });
                  if (s.cash >= 135) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Roos', () => {
                        s.event8 = true;
                        s.cash -= 135;
                        s.ownknife += 1;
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
                    goto('Roos');
                    text(' ');
                    s.event8 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Base damage:</strong> +5 pts<br>');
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
                    if (s.cash >= 135) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Roos', () => {
                          s.event8 = true;
                          s.cash -= 135;
                          s.ownknife += 1;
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
                  'A complete set of camping gear. Includes a leather tent for two, cooking equipment, and twine to build camouflage.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 200) {
                    html('<center><strong>PRICE:</strong> $200</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($200)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 200) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Roos', () => {
                        s.event9 = true;
                        s.cash -= 200;
                        s.owncamp += 1;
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
                    goto('Roos');
                    text(' ');
                    s.event9 = true;
                    text(' ');
                  });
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
                  'A powerful melee weapon with high damage output. Difficult to handle; adds a small penalty to your <b>' +
                  'Melee skill</b> when equipped. Damage modified by <strong>STRENGTH</strong> and <strong>' +
                  'Melee skill.</strong></em> </div>',
              );
              el('div', { class: ' vendorbuynew' }, () => {
                if (s.removebutt === false && s.action15 === false) {
                  text(' ');
                  if (s.cash >= 120) {
                    html('<center><strong>PRICE:</strong> $120</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($120)</strong></center>');
                  }
                  html('<div class="tex3-5px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('View stats', 'Roos', () => {
                      s.action15 = true;
                      s.event10 = true;
                    });
                  });
                  if (s.cash >= 120) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Roos', () => {
                        s.event10 = true;
                        s.cash -= 120;
                        s.ownsledge += 1;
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
                    goto('Roos');
                    text(' ');
                    s.event10 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Damage:</strong> +15 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Armor piercing:</strong> No<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Speed:</strong> Slow ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= 120) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Roos', () => {
                          s.event10 = true;
                          s.cash -= 120;
                          s.ownsledge += 1;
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
                  "An old book detailing Earth's history during two chaotic centuries. Used for raising your <b>" +
                  'Academic skill</b>. Will also add a bonus when tutoring slaves in academic subjects.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.acabook2 <= 0) {
                  text(' ');
                  if (s.cash >= 150) {
                    html('<center><strong>PRICE:</strong> $150</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($150)</strong></center>');
                  }
                  html(' <strong>Output: 5-8 skillpoints</strong><br><br>');
                  if (s.cash >= 150) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Roos', () => {
                        s.event11 = true;
                        s.cash -= 150;
                        s.acabook2 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.acabook2 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            s.event11 = false;
          }
          text(' ');
          if (s.event5 === true) {
            t.price = 50;
            if (s.mcpower >= 8) {
              t.price = 40;
            }
            if (s.pq[6] >= 5) {
              t.price -= 3;
            }
            if (s.background === 104) {
              t.price -= 3;
            }
            if (s.faction.ikaanos.prosp <= 4) {
              t.price += 50;
            }
            if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
              t.price += 25;
            }
            if (s.faction.ikaanos.control <= 4) {
              t.price += 12;
            }
            if (s.faction.ikaanos.prosp >= 75) {
              t.price -= 12;
            }
            if (s.faction.ikaanos.prosp >= 90) {
              t.price -= 12;
            }
            if (s.faction.ikaanos.control >= 90) {
              t.price -= 10;
            }
            if (t.price <= 6) {
              t.price = 7;
            }
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A nanite-infused fast-healing substance. Extremely antiseptic. Closes wounds in a matter of minutes.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false && s.action15 === false) {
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
                    link('View stats', 'Roos', () => {
                      s.action15 = true;
                      s.event5 = true;
                    });
                  });
                  if (s.cash >= t.price) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Roos', () => {
                        s.event5 = true;
                        s.cash -= t.price;
                        s.ownstimb += 1;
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
                    goto('Roos');
                    text(' ');
                    s.event5 = true;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.action15 === true) {
                  el('div', { class: 'wpstats' }, () => {
                    html('<strong>Restores:</strong> 20 pts <br>');
                    fadeIn('1s', () => {
                      html(' <strong>Stamina recovery:</strong> No<br>');
                    });
                    text(' ');
                    fadeIn('2s', () => {
                      html(' <strong>Antiseptic:</strong> 99% ');
                    });
                  });
                  timed('1s', () => {
                    text(' ');
                    if (s.cash >= t.price) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Roos', () => {
                          s.event5 = true;
                          s.cash -= t.price;
                          s.ownstimb += 1;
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
            s.event5 = false;
          }
          text(' ');
          if (s.event12 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'An expensive dress for female companions. Will boost your influence gain during parties and visits to finer restaurants, if worn by an accompanying partner.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 250) {
                    html('<center><strong>PRICE:</strong> $250</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($250)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 250) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Roos', () => {
                        s.event12 = true;
                        s.cash -= 250;
                        s.owngown += 1;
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
                    '<center><strong><em>Item added to wardrobe!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Roos');
                    text(' ');
                    s.event12 = true;
                    text(' ');
                  });
                  text(' ');
                }
              });
            });
            delete s.event12;
          }
          text(' ');
          if (s.event14 === true) {
            t.price = 450;
            if (s.mcpower >= 8) {
              t.price = 400;
            }
            if (s.pq[6] >= 5) {
              t.price -= 30;
            }
            if (s.background === 104) {
              t.price -= 20;
            }
            if (s.faction.ikaanos.prosp <= 4) {
              t.price += 450;
            }
            if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
              t.price += 220;
            }
            if (s.faction.ikaanos.control <= 4) {
              t.price += 112;
            }
            if (s.faction.ikaanos.prosp >= 75) {
              t.price -= 112;
            }
            if (s.faction.ikaanos.prosp >= 90) {
              t.price -= 112;
            }
            if (s.faction.ikaanos.control >= 90) {
              t.price -= 112;
            }
            if (t.price <= 70) {
              t.price = 80;
            }
            el('div', { class: 'row' }, () => {
              html('<div class="vendorinfonew"> <em>Ten tendstim units at a discount price.</em> </div>');
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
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
                      link('Purchase', 'Roos', () => {
                        s.event14 = true;
                        s.cash -= t.price;
                        s.ownstimb += 10;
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
                    goto('Roos');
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
                '<div class="vendorinfonew"> <em>' +
                  'An old handheld DuraForged III expedition unit, reassembled with a 64KB memory, 128MB storage and a quad core processor taken from a broken guidance system.<br>' +
                  '<div class="tex8px"><br></div>Needed to hack terminals and keypads.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 2500) {
                    html('<center><strong>PRICE:</strong> $2,500</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($2,500)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 2500) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Roos', () => {
                        s.event15 = true;
                        s.cash -= 2500;
                        s.ownhandcomp1 += 1;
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
                  html('<center><strong><em>Items added to inventory!</em></strong></center><br><br>');
                  s.complevel = 1;
                  html('<p class="ulvendorown">Purchase</p>');
                  timed('1s', () => {
                    text(' ');
                    goto('Roos');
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
                '<div class="vendorinfonew"> <em>' +
                  'An old handheld DuraForged III expedition unit, reassembled with a 256KB memory, 256MB storage and an octa core processor taken from a Mastersphere Home Unit.<br>' +
                  '<div class="tex8px"><br></div>Needed to hack terminals and keypads. <strong>' +
                  'Provides a +15 Field Hacker modification.</strong></em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
                  text(' ');
                  if (s.cash >= 5000) {
                    html('<center><strong>PRICE:</strong> $5,000</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($5,000)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 5000) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Roos', () => {
                        s.event16 = true;
                        s.cash -= 5000;
                        s.ownhandcomp2 += 1;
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
                  html('<center><strong><em>Items added to inventory!</em></strong></center><br><br>');
                  s.complevel = 2;
                  html('<p class="ulvendorown">Purchase</p>');
                  timed('1s', () => {
                    text(' ');
                    goto('Roos');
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
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.quest1 !== 1) {
              text(' ');
              if (s.intalk === false) {
                text(' ');
                if (s.action3 === false) {
                  link('General goods', 'Roos', () => {
                    s.action3 = true;
                    s.action2 = false;
                    s.action = 0;
                  });
                } else {
                  html('<p class="usedpass">General goods</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (s.quest_head === 1 && s.quest1 >= 10) {
                  link('About missing sister', 'M2Scaving', () => {
                    s.m2scaving = 42;
                    s.adpos = 0;
                  });
                }
                text(' ');
                if (s.quest_head === 3) {
                  link('About Evelyn', 'M2Scaving', () => {
                    s.m2scaving = 44;
                    s.adpos = 0;
                  });
                }
                text(' ');
                if (s.talk2b === false) {
                  link('General talk', 'Roos', () => {
                    s.talk2 = true;
                    s.noslave = true;
                    s.action3 = false;
                  });
                } else {
                  html('<p class="usedpass">General talk</p>');
                }
                text(' ');
                if (s.talk3b === false && t.block1 !== true) {
                  link('Need workers?', 'Roos', () => {
                    s.talk3 = true;
                    s.noslave = false;
                    s.action3 = false;
                  });
                } else {
                  html('<p class="usedpass">Need workers?</p>');
                }
                text(' ');
                if (s.quest1 === 100 && s.talk2b === true) {
                  link("Ok, I'll help you", 'Roos', () => {
                    s.quest1 = 2;
                  });
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              link('Go on', 'Roos', () => {
                s.quest1 = 2;
              });
              text(' ');
              link('Not interested!', 'Roos', () => {
                s.quest1 = 99;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.intalk === false) {
              text(' ');
              link('Talk to owner', 'Roos', () => {
                s.action2 = false;
                s.action3 = false;
                s.intalk = true;
                s.talk1 = true;
                s.action = 0;
              });
              text(' ');
              if (s.quest_head === 2) {
                link('talk to missing sister', 'M2Scaving', () => {
                  s.m2scaving = 43;
                  s.adpos = 0;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.intalk === true) {
              text(' ');
              if (s.quest1 !== 1 && t.invok === true && s.roobus === undefined) {
                link('Invest', 'BusinessEngine', () => {
                  s.invest = 9;
                });
              }
              text(' ');
              if (s.quest1 !== 1) {
                link('END conversation', 'Roos', () => {
                  s.intalk = false;
                  s.action1 = false;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.quest1 === 9 && s.action3 !== true) {
              text(' ');
              link('About those Freebooters', 'Roos', () => {
                s.quest1 = 10;
                s.intalk = true;
              });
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
          if (s.quest1 !== 1) {
            include('HomeGo');
          }
        });
      });
    });
  });
  s.removebutt = false;
}
