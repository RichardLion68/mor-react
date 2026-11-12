// Migrated from Twine passage "Nikas" (tags: gray no-transition).
import { action, el, goto, html, image, include, link, random, s, show, t, text, timed } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Nikas', tags: ['gray', 'no-transition'] };

export default function p_Nikas() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 14;
          s.inside = true;
          t.nostuff = true;
          if (s.ver >= 10830 && s.gonnapir === true) {
            text(' ');
            t.isinnikas = true;
            text(' ');
            t.okpir = true;
            text(' ');
            include('IniTop');
            text(' ');
          } else {
            text(' ');
          }
          if (s.execommand === true) {
            text(' ');
            if (s.commandevent === 12) {
              s.event12 = true;
            }
            text(' ');
            if (s.commandevent === 13) {
              s.event13 = true;
            }
            text(' ');
            delete s.commandevent;
            text(' ');
            delete s.execommand;
            text(' ');
          }
          html('<div class="headsign">NIKA\'S CLOTHES</div>');
          if (s.action === 1 && s.action1 !== true && s.action2 !== true && s.action3 !== true && s.intalk === false) {
            text(" You're standing inside Nika's clothing store. ");
          }
          text(' ');
          if (s.action === 0 && s.intalk === false) {
            text(' ');
            if (s.disp_nika === undefined) {
              s.disp_nika = 1;
            }
            html(
              " After walking on the shop-infested Loovar street for a couple of minutes, you suddenly turn right and enter Nika's clothing store. <br>" +
                '<br>' +
                ' This is a quaint little boutique, filled with a collection of garments that range from fashionable to deplorable. ',
            );
            if (s.disp_nika === 1) {
              html(
                '<br><br>' +
                  " Most of the store's inventory seems to be spread out haphazardly over large tables in the main room. It's obvious that the owner, Nikolai Sidorov, has recently set up shop again and has his hands filled with work right now. ",
              );
              s.disp_nika = 2;
              text(' ');
            }
            text(' ');
            if (s.ver >= 10830 && s.sawnikas === undefined) {
              html(
                '<br><br><div class="blink_me"> <center><strong>' +
                  'Nika\'s added to "Tasks &amp; Locations" (NPC Menu)!</strong> <br><br> <div class="tex16px"> <strong>' +
                  ' Perform piercings on NPCs by navigating to  <br>' +
                  ' NPC Menu &gt; Actions &gt; Tasks &amp; Locations! </strong> </div> </center> </div>',
              );
              s.sawnikas = 1;
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.intalk === true) {
            text(' ');
            include('NikaText');
            text(' ');
          }
          text(' ');
          if (s.action === 9999) {
            text(' ');
            t.ran = random(1, 5);
            html(' <strong>Nika:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('I have A LOT of those but I can still offer to buy it from you.');
              }
              text(' ');
              if (t.ran === 2) {
                text("I don't need that necklace but since we are friends, I can lift it from your shoulders.");
              }
              text(' ');
              if (t.ran === 3) {
                text("Hmm... It's defective but I... can still buy it. Since we're friends.");
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  "Look here. And here. See these marks? Need to be repaired. I'll buy it, of course, since we're friends.",
                );
              }
              text(' ');
              if (t.ran === 5) {
                text("Hmm... Shiny. Although made by an amateur. I'll still buy it, of course.");
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.selltext === true) {
            text(' ');
            t.ran = random(1, 5);
            html(' <strong>Nika:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text("I buy all textiles, as long as it's clean and undamaged.");
              }
              text(' ');
              if (t.ran === 2) {
                text('Got fancy textiles to sell? This is the place, ');
                show(s.pcFirstName, '$pcFirstName');
                text('.');
              }
              text(' ');
              if (t.ran === 3) {
                text("I'll buy your entire lot.");
              }
              text(' ');
              if (t.ran === 4) {
                text('I pay very good for quality texiles.');
              }
              text(' ');
              if (t.ran === 5) {
                text('You know I am the man to come look for if you have textiles to sell.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.sellgold === true) {
            text(' ');
            t.ran = random(1, 5);
            html(' <strong>Nika:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('I offer the best gold prices in all of Ikaanos.');
              }
              text(' ');
              if (t.ran === 2) {
                text("You can't get a better price when selling gold. I buy as many ingots as you might have.");
              }
              text(' ');
              if (t.ran === 3) {
                text("Sell your gold to me. I'll make you happy.");
              }
              text(' ');
              if (t.ran === 4) {
                text('I buy all the gold you have. ');
              }
              text(' ');
              if (t.ran === 5) {
                text('If you got gold, come to me. I give you the best price.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.action1 === true && s.selltext !== true && s.sellgold !== true && s.action !== 9999) {
            text(' ');
            if (s.outfitte === 0) {
              el('div', { class: 'row ulvendor' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  html('<div class="signvendor">outfits</div>');
                  link('Wrap dress', 'Nikas', () => {
                    s.event1 = true;
                    s.action = 10;
                  });
                  html('<div class="tex3px"><br></div>');
                  link('loin dress', 'Nikas', () => {
                    s.event2 = true;
                    s.action = 10;
                  });
                  html('<div class="tex3px"><br></div>');
                  link('eden dress', 'Nikas', () => {
                    s.event8 = true;
                    s.action = 10;
                  });
                  html('<div class="tex3px"><br></div>');
                  link('training clothes', 'Nikas', () => {
                    s.event = 191;
                    s.action = 999;
                  });
                  html('<div class="tex3px"><br></div>');
                  link('maid outfit', 'Nikas', () => {
                    s.event = 194;
                    s.action = 999;
                  });
                  text(' ');
                  if (s.disp_nika >= 10) {
                    html('<div class="tex3px"><br></div>');
                    link('holiday outfit', 'Nikas', () => {
                      s.event = 192;
                      s.action = 999;
                    });
                    text(' ');
                  }
                });
                el('div', { class: 'vendorleft' }, () => {
                  html('<div class="signvendor">light wear</div>');
                  link('collar', 'Nikas', () => {
                    s.event = 23;
                    s.action = 999;
                  });
                  html('<div class="tex3px"><br></div>');
                  link('string bikini', 'Nikas', () => {
                    s.event5 = true;
                    s.action = 10;
                  });
                  html('<div class="tex3px"><br></div>');
                  link('strap bikini', 'Nikas', () => {
                    s.event6 = true;
                    s.action = 10;
                  });
                  html('<div class="tex3px"><br></div>');
                  link('lake bikini', 'Nikas', () => {
                    s.event14 = true;
                    s.action = 10;
                  });
                  html('<div class="tex3px"><br></div>');
                  link('clothes box', 'Nikas', () => {
                    s.event = 208;
                    s.action = 999;
                  });
                });
              });
            } else {
              el('div', { class: 'row ulvendor' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  html('<div class="signvendor">Outfits</div>');
                  link('formal suit', 'Nikas', () => {
                    s.event = 209;
                    s.action = 999;
                  });
                  html('<div class="tex3px"><br></div>');
                  link('robe', 'Nikas', () => {
                    s.event = 210;
                    s.action = 999;
                  });
                });
                html('<div class="vendorleft"> <div class="signvendor">special</div> </div>');
              });
            }
            text('   ');
          }
          text(' ');
          if (s.action2 === true && s.selltext !== true && s.sellgold !== true && s.action !== 9999) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/per1butt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Nikas');
                        text(' \t');
                        s.event10 = true;
                        text(' \t');
                        s.action = 10;
                        text(' ');
                      },
                    );
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/per2butt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Nikas');
                        text(' \t');
                        s.event11 = true;
                        text(' \t');
                        s.action = 10;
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
                      image(s.imgpath + '/Stuff/textilebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Nikas');
                      text(' \t');
                      s.event = 50;
                      text(' \t');
                      s.action = 999;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/clothbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Nikas');
                      text(' \t');
                      s.event = 51;
                      text(' \t');
                      s.action = 999;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Weapons/buttempty.png');
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Weapons/buttempty.png');
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/necklace3butt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Nikas');
                      text(' \t');
                      s.event = 188;
                      text(' \t');
                      s.action = 999;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/necklace4butt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Nikas');
                      text(' \t');
                      s.event = 189;
                      text(' \t');
                      s.action = 999;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/necklace5butt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Nikas');
                      text(' \t');
                      s.event = 190;
                      text(' \t');
                      s.action = 999;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Weapons/buttempty.png');
                });
              });
            });
          }
          text(' ');
          if (s.action3 === true && s.selltext !== true && s.sellgold !== true && s.action !== 9999) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/pir2.png');
                      },
                      () => {
                        text(' \t');
                        goto('Nikas');
                        text(' \t');
                        s.event12 = true;
                        text(' \t');
                        s.action = 10;
                        text(' ');
                      },
                    );
                  });
                });
                if (s.ver < 10830) {
                  text(' ');
                  t.okclit = true;
                  text(' ');
                } else {
                  text(' ');
                  if (s.gonnapir === true) {
                    text(' ');
                    if (t.npc.sex === 0) {
                      t.okclit = true;
                    }
                    text(' ');
                  }
                  text(' ');
                }
                if (t.okclit === true) {
                  el('div', { class: 'resholder' }, () => {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/pir1.png');
                        },
                        () => {
                          text(' \t');
                          goto('Nikas');
                          text(' \t');
                          s.event13 = true;
                          text(' \t');
                          s.action = 10;
                          text(' ');
                        },
                      );
                    });
                  });
                } else {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + '/Weapons/buttempty.png');
                  });
                }
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/pir3.png');
                    },
                    () => {
                      text(' \t');
                      goto('Nikas');
                      text(' \t');
                      s.event3 = true;
                      text(' \t');
                      s.action = 10;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Weapons/buttempty.png');
                });
              });
            });
            if (s.ver >= 10830) {
              text(' ');
              if (s.gonnapir === true) {
                text(' ');
                if (t.npc.status >= 4 && t.npc.likesadist <= 39 && t.npc.masterlove <= 79) {
                  t.okpir = false;
                  html('<br><br><br>');
                  t.serfdia = 102;
                  include('SerfSay');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.ver < 10830) {
              text(' ');
              if (s.event12 === true || s.event13 === true) {
                el('div', { class: 'storybox' }, () => {
                  html(
                    '<br><br><br><br><div class="center padd80left padd10right"><strong>SELECT TARGET</strong></div><br>',
                  );
                  el('div', { class: 'row ulsmall padd40left padd40right' }, () => {
                    if (s.event12 === true) {
                      s.commandevent = 12;
                    }
                    if (s.event13 === true) {
                      s.commandevent = 13;
                    }
                    el('div', { class: 'resholder' }, () => {
                      if (s.hwife >= 1) {
                        if (s.piercho !== 1) {
                          link('Your wife', 'Nikas', () => {
                            s.piercho = 1;
                            s.execommand = true;
                          });
                        } else {
                          html('<p class="ulsmallselect">Your wife</p>');
                        }
                      } else {
                        html('<p class="ulsmallused">Your wife</p>');
                      }
                    });
                    el('div', { class: 'resholder' }, () => {
                      if (s.avatars >= 1) {
                        if (s.piercho !== 2) {
                          link(
                            () => show('' + s.girlname, '"" +$girlname'),
                            'Nikas',
                            () => {
                              s.piercho = 2;
                              s.execommand = true;
                            },
                          );
                        } else {
                          el('p', { class: 'ulsmallselect' }, () => {
                            show(s.girlname, '$girlname');
                          });
                        }
                      } else {
                        html('<p class="ulsmallused">First slave</p>');
                      }
                    });
                    el('div', { class: 'resholder' }, () => {
                      if (s.avatars >= 2) {
                        if (s.piercho !== 3) {
                          link(
                            () => show('' + s.avIn_girlname, '"" +$avIn_girlname'),
                            'Nikas',
                            () => {
                              s.piercho = 3;
                              s.execommand = true;
                            },
                          );
                        } else {
                          el('p', { class: 'ulsmallselect' }, () => {
                            show(s.avIn_girlname, '$avIn_girlname');
                          });
                        }
                      } else {
                        html('<p class="ulsmallused">Second slave</p>');
                      }
                    });
                  });
                });
              }
              text(' ');
            }
            text('  ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action !== 10 && s.action !== 999 && s.action !== 9999) {
            text(' ');
            if (s.intalk !== true) {
              text(' ');
              image(s.imgpath + 'Interiors/nikas.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/char/nikas.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 999) {
            text(' ');
            include('GenBuy');
            text(' ');
          }
          text(' ');
          if (s.action === 9999) {
            text(' ');
            include('GenSell');
            text(' ');
          }
          text(' ');
          if (s.action === 10) {
            el('div', { class: 'vendorpic' }, () => {
              if (s.event1 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">WRAP DRESS (FORMAL)</div>' +
                    '</strong></center>',
                );
                image(s.imgpath + 'Stuff/formal1.png');
                text(' ');
              }
              text(' ');
              if (s.event2 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">LOIN DRESS (FORMAL)</div>' +
                    '</strong></center>',
                );
                image(s.imgpath + 'Stuff/formal2.png');
                text(' ');
              }
              text(' ');
              if (s.event5 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">STRING BIKINI</div></strong>' +
                    '</center><br>',
                );
                image(s.imgpath + 'Stuff/string.png');
                text(' ');
              }
              text(' ');
              if (s.event6 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">LATEX STRAP BIKINI</div>' +
                    '</strong></center><br>',
                );
                image(s.imgpath + 'Stuff/latex.png');
                text(' ');
              }
              text(' ');
              if (s.event7 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">LEATHER COLLAR</div></strong>' +
                    '</center><br><br>',
                );
                image(s.imgpath + 'Stuff/collar.png');
                text(' ');
              }
              text(' ');
              if (s.event8 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">NEW EDEN GOWN</div></strong>' +
                    '</center>',
                );
                image(s.imgpath + 'Stuff/eden.png');
                text(' ');
              }
              text(' ');
              if (s.event10 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DoMe Perfume</div></strong>' +
                    '</center><br><br>',
                );
                image(s.imgpath + 'Stuff/per1.png');
                text(' ');
              }
              text(' ');
              if (s.event11 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">Ra\'s Blance Perfume</div>' +
                    '</strong></center><br><br>',
                );
                image(s.imgpath + 'Stuff/per2.png');
                text(' ');
              }
              text(' ');
              if (s.nsfw === undefined) {
                text(' ');
                if (s.event12 === true || s.event13 === true || s.event3 === true) {
                  text(' ');
                  if (s.girlid === 11) {
                    text(' ');
                    image(s.imgpath + 'Interiors/nika' + s.girlid + 'pir.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Interiors/nikapir.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.event14 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">LAKE BIKINI</div></strong>' +
                    '</center><br>',
                );
                image(s.imgpath + 'Stuff/lake.png');
                text(' ');
              }
              text(' ');
              if (s.selltext === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">TEXTILES</div></strong>' +
                    '</center><br><br><br>',
                );
                image(s.imgpath + 'Stuff/textilebig.png');
                text(' ');
              }
              text(' ');
              if (s.sellgold === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">GOLD INGOTS</div></strong>' +
                    '</center><br><br><br>',
                );
                image(s.imgpath + 'Stuff/goldbig.png');
                text(' ');
              }
            });
          }
          text(' ');
          if (s.event1 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A revealing but still acceptable garment for upper-class resturants or fashionable dinner dates.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt !== true) {
                  text(' ');
                  if (s.cash >= 300) {
                    html('<center><strong>PRICE:</strong> $300</center>');
                  } else {
                    html('<center><strong>Not enough cash! ($300)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 300) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Nikas', () => {
                        s.event1 = true;
                        s.cash -= 300;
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
                    '<center><strong><em>Item added to slave inventory!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Nikas');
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
                  "A tight dress that mimics the length of a classic gown while still revealing some parts of the wearer's body for observers.</em>" +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt !== true) {
                  text(' ');
                  if (s.cash >= 320) {
                    html('<center><strong>PRICE:</strong> $320</center>');
                  } else {
                    html('<center><strong>Not enough cash! ($320)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 320) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Nikas', () => {
                        s.event2 = true;
                        s.cash -= 320;
                        s.owngown2 += 1;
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
                    '<center><strong><em>Item added to slave inventory!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Nikas');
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
          if (s.event5 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "An everyday dress for warmer occasions. Very revealing. Might cause complaints if the wearer's not comfortable with exposing herself.</em>" +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt !== true) {
                  text(' ');
                  if (s.cash >= 90) {
                    html('<center><strong>PRICE:</strong> $90</center>');
                  } else {
                    html('<center><strong>Not enough cash! ($90)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 90) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Nikas', () => {
                        s.event5 = true;
                        s.cash -= 90;
                        s.ownlace += 1;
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
                    '<center><strong><em>Item added to slave inventory!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Nikas');
                    text(' ');
                    s.event5 = true;
                    text(' ');
                  });
                  text(' ');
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
                  "A kinky, everyday dress. Very revealing. Made from rare latex materials. Might cause complaints if the wearer's not comfortable with exposing herself.</em>" +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt !== true) {
                  text(' ');
                  if (s.cash >= 350) {
                    html('<center><strong>PRICE:</strong> $350</center>');
                  } else {
                    html('<center><strong>Not enough cash! ($350)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 350) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Nikas', () => {
                        s.event6 = true;
                        s.cash -= 350;
                        s.ownstring += 1;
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
                    '<center><strong><em>Item added to slave inventory!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Nikas');
                    text(' ');
                    s.event6 = true;
                    text(' ');
                  });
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
                  "A leather collar. This is a standard slave attire that tells a visitor or passer-by about the wearer's social status.</em>" +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt !== true) {
                  text(' ');
                  if (s.cash >= 100) {
                    html('<center><strong>PRICE:</strong> $100</center>');
                  } else {
                    html('<center><strong>Not enough cash! ($100)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 100) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Nikas', () => {
                        s.event7 = true;
                        s.cash -= 100;
                        s.owncollar += 1;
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
                    '<center><strong><em>Item added to slave inventory!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Nikas');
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
                  'The New Eden gown is the latest fashion among noble ladies, and a colorful yet discrete merge of Scandinavian and Japanese styles. Made from silk colored by the red denaar flower. </em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt !== true) {
                  text(' ');
                  if (s.cash >= 950) {
                    html('<center><strong>PRICE:</strong> $950</center>');
                  } else {
                    html('<center><strong>Not enough cash! ($950)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 950) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Nikas', () => {
                        s.event8 = true;
                        s.cash -= 950;
                        s.owneden += 1;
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
                    '<center><strong><em>Item added to slave inventory!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Nikas');
                    text(' ');
                    s.event8 = true;
                    text(' ');
                  });
                  text(' ');
                }
              });
            });
            s.event8 = false;
          }
          text(' ');
          if (s.event10 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A middle-class perfume with a youthful scent of cherry blossom, citrus, and raspberry. Gives a slight <strong>' +
                  'Happiness</strong> and <strong>Affection</strong>' +
                  " increase chance. DoMe will also temporarily raise the wearer's <strong>Beauty</strong> and <strong>" +
                  'Charisma</strong> by a small degree. Lasts ten days.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt !== true) {
                  text(' ');
                  if (s.cash >= 50) {
                    html('<center><strong>PRICE:</strong> $50</center>');
                  } else {
                    html('<center><strong>Not enough cash! ($50)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 50) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Nikas', () => {
                        s.event10 = true;
                        s.cash -= 50;
                        s.ownper1 += 1;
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
                    '<center><strong><em>Item added to slave inventory!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Nikas');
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
          if (s.event11 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "A high-class perfume manufactured at the Mastersphere's laboratory. A secret blend that reminds the scenter of nightly walks in honeysuckle gardens - with a tint of lavender and musk.  Gives a slight <strong>" +
                  'Happiness</strong> and <strong>Affection</strong>' +
                  " increase chance. Ra's Blance will also temporarily raise the wearer's <strong>Beauty</strong>" +
                  ' and <strong>Charisma</strong>. Lasts ten days.</em> </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt !== true) {
                  text(' ');
                  if (s.cash >= 450) {
                    html('<center><strong>PRICE:</strong> $450</center>');
                  } else {
                    html('<center><strong>Not enough cash! ($450)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 450) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Nikas', () => {
                        s.event11 = true;
                        s.cash -= 450;
                        s.ownper2 += 1;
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
                    '<center><strong><em>Item added to slave inventory!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Nikas');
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
          if (s.nipplecommand === true) {
            text(' ');
            if (s.ver >= 10830) {
              text(' ');
              delete s.piercho;
              text(' ');
              t.npc.nipir = 1;
              t.npc.nipplewear += 15;
              if (t.npc.nipchain === 1) {
                t.npc.nipchain = 0;
                s.ownnipplechains += 1;
              }
              text(' ');
            } else {
              text(' ');
              if (s.piercho === 1) {
                s.w_nipir = 1;
                s.w_nipplewear += 15;
                if (s.w_slav[0] === 1) {
                  s.w_slav[0] = 0;
                  s.ownnipplechains += 1;
                }
                text(' ');
              }
              text(' ');
              if (s.piercho === 2) {
                s.nipir = 1;
                s.nipplewear += 15;
                if (s.slav[0] === 1) {
                  s.slav[0] = 0;
                  s.ownnipplechains += 1;
                }
                text(' ');
              }
              text(' ');
              if (s.piercho === 3) {
                s.avIn_nipir = 1;
                s.avIn_nipplewear += 15;
                if (s.avIn_slav[0] === 1) {
                  s.avIn_slav[0] = 0;
                  s.ownnipplechains += 1;
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            delete s.nipplecommand;
            text(' ');
          }
          text(' ');
          if (s.clitcommand === true) {
            text(' ');
            if (s.ver >= 10830) {
              text(' ');
              t.npc.bellpir = 1;
              t.npc.clitpir = 1;
              t.npc.pussywear += 10;
              text(' ');
            } else {
              text(' ');
              if (s.piercho === 1) {
                s.w_bellpir = 1;
                s.w_clitpir = 1;
                s.w_pussywear += 10;
              }
              text(' ');
              if (s.piercho === 2) {
                s.bellpir = 1;
                s.clitpir = 1;
                s.pussywear += 10;
              }
              text(' ');
              if (s.piercho === 3) {
                s.avIn_bellpir = 1;
                s.avIn_clitpir = 1;
                s.avIn_pussywear += 10;
              }
              text(' ');
            }
            text(' ');
            delete s.clitcommand;
            text(' ');
          }
          text(' ');
          if (s.gonnapir === true) {
            t.nipir = t.npc.nipir;
            t.clitpir = t.npc.clitpir;
            if (t.npc.nipchain >= 1) {
              t.blocknipir = true;
            }
          }
          text(' ');
          if (s.event12 === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorinfonew' }, () => {
                t.switchok = true;
                el('em', {}, () => {
                  text('Pierce ');
                  show(t.npc.girlname, '_npc.girlname');
                  text("'s nipples with a nice set of golden rods or rings. Price includes everything. ");
                  if (t.blocknipir === true) {
                    html('<br><br><strong>Unallowed action!</strong><br> Remove ');
                    show(s.girlnames, '$girlnames');
                    text(' nipple chains to enable this decoration! ');
                  }
                  text(' ');
                });
                html('<br>');
              });
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt !== true) {
                  text(' ');
                  if (s.cash >= 250) {
                    html('<center><strong>PRICE:</strong> $250</center>');
                  } else {
                    html('<center><strong>Not enough cash! ($250)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.ver >= 10830) {
                    text(' ');
                    if (s.cash >= 250 && t.npc.nipir <= 0 && t.okpir === true && t.blocknipir !== true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Begin', 'Nikas', () => {
                          s.event12 = true;
                          s.cash -= 250;
                          t.npc.nipir = 1;
                          s.removebutt = true;
                          s.nodel = true;
                        });
                      });
                    } else {
                      html('<p class="ulvendorown">Begin</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.cash >= 250 && t.nipir <= 0 && t.okpir === true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Begin', 'Nikas', () => {
                          s.event12 = true;
                          s.cash -= 250;
                          s.nipplecommand = true;
                          s.removebutt = true;
                        });
                      });
                    } else {
                      html('<p class="ulvendorown">Begin</p>');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.removebutt === true) {
                  html('<center><strong><em>Piercing performed!</em></strong></center><br><br>');
                  t.switchok = false;
                  html('<p class="ulvendorown">Begin</p>');
                  timed('0.2s', () => {
                    text(' ');
                    goto('Nikas');
                    text(' ');
                    s.event12 = true;
                    text(' ');
                    s.nippled = true;
                    text(' ');
                    addmins(24);
                    text(' ');
                    s.daycount += 4;
                    text(' ');
                  });
                  text(' ');
                }
              });
            });
            s.event12 = false;
          }
          text(' ');
          if (s.event3 === true) {
            if (t.status <= 3 || t.npc.masterlove >= 75 || t.npc.likesadist >= 30 || t.npc.willpower <= 14) {
              t.oktopir = true;
            }
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorinfonew' }, () => {
                t.switchok = true;
                el('em', {}, () => {
                  text('Pierce ');
                  show(t.npc.girlname, '_npc.girlname');
                  text("'s tongue with a double-balled rod. Price includes everything. ");
                });
                html('<br>');
              });
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt !== true) {
                  text(' ');
                  if (s.cash >= 200) {
                    html('<center><strong>PRICE:</strong> $200</center>');
                  } else {
                    html('<center><strong>Not enough cash! ($200)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 200 && t.npc.topir <= 0 && t.okpir === true && t.oktopir === true) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Begin', 'Nikas', () => {
                        s.event3 = true;
                        s.cash -= 200;
                        t.npc.topir = 1;
                        s.removebutt = true;
                        s.nodel = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Begin</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.removebutt === true) {
                  html('<center><strong><em>Piercing performed!</em></strong></center><br><br>');
                  t.switchok = false;
                  html('<p class="ulvendorown">Begin</p>');
                  timed('0.2s', () => {
                    text(' ');
                    goto('Nikas');
                    text(' ');
                    s.event3 = true;
                    text(' ');
                    addmins(24);
                    text(' ');
                    s.nippled = true;
                    text(' ');
                    s.daycount += 4;
                    text(' ');
                  });
                  text(' ');
                }
              });
            });
            s.event3 = false;
          }
          text(' ');
          if (s.event13 === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorinfonew' }, () => {
                t.switchok = true;
                el('em', {}, () => {
                  text('Impale ');
                  show(t.npc.girlname, '_npc.girlname');
                  html(
                    "'s clitoris and belly button with two hand-crafted golden piercings. Price includes everything. <br>" +
                      '<br>' +
                      ' This accessory, if equipped, provides a 15% chance of increasing Arousal (+1/round) during vaginal sex. ',
                  );
                });
              });
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt !== true) {
                  text(' ');
                  if (s.cash >= 350) {
                    html('<center><strong>PRICE:</strong> $350</center>');
                  } else {
                    html('<center><strong>Not enough cash! ($350)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.ver >= 10830) {
                    text(' ');
                    if (s.cash >= 350 && t.npc.clitpir <= 0 && s.gonnapir === true && t.okpir === true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Begin', 'Nikas', () => {
                          s.event13 = true;
                          s.cash -= 350;
                          t.npc.clitpir = 1;
                          t.npc.belpir = 1;
                          s.removebutt = true;
                          s.nodel = true;
                        });
                      });
                    } else {
                      html('<p class="ulvendorown">Begin</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.cash >= 350 && t.clitpir <= 0 && t.okpir === true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Begin', 'Nikas', () => {
                          s.event13 = true;
                          s.cash -= 350;
                          s.clitcommand = true;
                          s.removebutt = true;
                          s.nodel = true;
                        });
                      });
                    } else {
                      html('<p class="ulvendorown">Begin</p>');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.removebutt === true) {
                  html('<center><strong><em>Piercing performed!</em></strong></center>');
                  t.switchok = false;
                  html('<br><br><p class="ulvendorown">Begin</p>');
                  timed('0.2s', () => {
                    text(' ');
                    goto('Nikas');
                    text(' ');
                    s.event13 = true;
                    text(' ');
                    s.clitted = true;
                    text(' ');
                    addmins(24);
                    text(' ');
                    s.daycount += 4;
                    text(' ');
                  });
                  text(' ');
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
                  'The Lake Mono Bikini is a fashionable set for warm days. Popularized by several famous singers in the recent years. Made from a durable latex compound at the Lake City Clothing factory.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt !== true) {
                  text(' ');
                  if (s.cash >= 250) {
                    html('<center><strong>PRICE:</strong> $250</center>');
                  } else {
                    html('<center><strong>Not enough cash! ($250)</strong></center>');
                  }
                  html('<br><br>');
                  if (s.cash >= 250) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Nikas', () => {
                        s.event14 = true;
                        s.cash -= 250;
                        s.ownlake += 1;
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
                    '<center><strong><em>Item added to slave inventory!</em></strong></center><br><br>' +
                      '<p class="ulvendorown">Purchase</p>',
                  );
                  timed('1s', () => {
                    text(' ');
                    goto('Nikas');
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
          if (s.selltext === true) {
            el('div', { class: 'row' }, () => {
              html('<div class="vendorinfonew"> </div>');
              el('div', { class: 'vendorbuynew' }, () => {
                html('<center><strong>OFFERED PRICE: $15/unit</strong></center>');
                el('center', {}, () => {
                  html('<strong>Owned:</strong> ');
                  show(s.textile, '$textile');
                  text(' units');
                });
                html('<br>');
                if (s.textile >= 1) {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                      link('Sell', 'Nikas', () => {
                        s.selltext = true;
                        s.cash += 15;
                        s.textile -= 1;
                        s.removebutt = true;
                      });
                    });
                    el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                      link('Sell all', 'Nikas', () => {
                        s.selltext = true;
                        s.cash += s.textile * 15;
                        s.textile = 0;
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
            delete s.selltext;
          }
          text(' ');
          if (s.sellgold === true) {
            el('div', { class: 'row' }, () => {
              html('<div class="vendorinfonew"> </div>');
              el('div', { class: 'vendorbuynew' }, () => {
                html('<center><strong>OFFERED PRICE: $150/unit</strong></center>');
                el('center', {}, () => {
                  html('<strong>Owned:</strong> ');
                  show(s.gold, '$gold');
                  text(' units');
                });
                html('<br>');
                if (s.gold >= 1) {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                      link('Sell', 'Nikas', () => {
                        s.sellgold = true;
                        s.cash += 150;
                        s.gold -= 1;
                        s.removebutt = true;
                      });
                    });
                    el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                      link('Sell all', 'Nikas', () => {
                        s.sellgold = true;
                        s.cash += s.gold * 150;
                        s.gold = 0;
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
            delete s.sellgold;
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (t.onelast === true) {
              text(' ');
              link('You cheap bastard!', 'Nikas', () => {
                s.action10 = true;
              });
              text(' ');
            }
            text(' ');
            if (s.intalk !== true) {
              text(' ');
              if (s.intalk === false) {
                text(' ');
                if (s.outfitte !== 0) {
                  link('Wearables (female)', 'Nikas', () => {
                    s.action1 = true;
                    s.action2 = false;
                    s.action3 = false;
                    s.action = 1;
                    s.outfitte = 0;
                  });
                } else {
                  html('<p class="usedpass">wearables (female)</p>');
                }
                text(' ');
                if (s.outfitte !== 1) {
                  link('Wearables (male)', 'Nikas', () => {
                    s.action1 = true;
                    s.action2 = false;
                    s.action3 = false;
                    s.action = 1;
                    s.outfitte = 1;
                  });
                } else {
                  html('<p class="usedpass">wearables (male)</p>');
                }
                text(' ');
              } else {
                html('<p class="usedpass">wearables (female)</p><p class="usedpass">wearables (male)</p>');
              }
              text(' ');
              if (s.action2 !== true && s.intalk === false) {
                link('Accessories', 'Nikas', () => {
                  s.action2 = true;
                  s.action1 = false;
                  s.action3 = false;
                  s.action = 1;
                  s.outfitte = 99;
                });
              } else {
                html('<p class="usedpass">Accessories</p>');
              }
              text(' ');
              if (s.ver < 10830) {
                text(' ');
              } else {
                text(' ');
                if (s.gonnapir === true) {
                  text(' ');
                  if (s.action3 !== true && s.intalk === false && t.okpir === true) {
                    link('Piercings', 'Nikas', () => {
                      s.action3 = true;
                      s.action1 = false;
                      s.action2 = false;
                    });
                  } else {
                    html('<p class="usedpass">Piercings</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.intalk === true) {
              text(' ');
              if (s.action5 !== true && t.onelast !== true) {
                text(' ');
                if (s.disp_nika <= 3) {
                  text(' ');
                  link("How's business?", 'Nikas', () => {
                    s.action5 = true;
                    s.action = 0;
                    s.action6 = false;
                  });
                  text(' ');
                }
                text(' ');
                if (t.block9 !== true && s.action6 !== true) {
                  link('Need slaves?', 'Nikas', () => {
                    s.action6 = true;
                    s.action = 0;
                    s.action10 = false;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.action5 === true) {
                text(' ');
                if (s.action <= 1) {
                  text(' ');
                  t.nogo = true;
                  text(' ');
                  link("What's troubling you?", 'Nikas', () => {
                    s.action = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.action === 2) {
                  text(' ');
                  t.nogo = true;
                  text(' ');
                  link('Sure, you can count on me', 'Nikas', () => {
                    s.action = 4;
                  });
                  text(' ');
                  link("Nah, I don't want any trouble", 'Nikas', () => {
                    s.action = 5;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.intalk !== true) {
              link('Talk to owner', 'Nikas', () => {
                s.intalk = true;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
                s.action12 = true;
                s.action = 0;
                s.action10 = false;
                s.outfitte = 99;
              });
              text(' ');
            } else {
              text(' ');
              if (t.nogo !== true) {
                text(' ');
                link('End conversation', 'Nikas', () => {
                  s.intalk = false;
                  s.action5 = false;
                  s.action6 = false;
                  s.action10 = false;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.intalk === true && s.disp_nika === 6) {
              text(' ');
              link("Okay, I'll help", 'Nikas', () => {
                s.action5 = true;
                s.action = 4;
              });
              text(' ');
            }
            text(' ');
            if (s.intalk === true && s.disp_nika === 9) {
              text(' ');
              link('About those holiday dresses', 'Nikas', () => {
                s.action9 = true;
                s.action6 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.intalk === false) {
              text(' ');
              if (s.selltext !== true) {
                link('Sell Textiles', 'Nikas', () => {
                  s.selltext = true;
                  s.action = 10;
                  s.action3 = false;
                  s.action1 = false;
                  s.action2 = false;
                  s.outfitte = 99;
                });
                text(' ');
              } else {
                html('<p class="usedpass">Sell textiles</p>');
              }
              text(' ');
              if (s.sellgold !== true) {
                link('Sell gold', 'Nikas', () => {
                  s.sellgold = true;
                  s.action = 10;
                  s.action3 = false;
                  s.action1 = false;
                  s.action2 = false;
                  s.outfitte = 99;
                });
                text(' ');
              } else {
                html('<p class="usedpass">Sell gold</p>');
              }
              text(' ');
              if (s.ownnecklace3 >= 1) {
                link('Sell neckl. (gold)', 'Nikas', () => {
                  s.event = 44;
                  s.action = 9999;
                  s.action3 = false;
                  s.action1 = false;
                  s.action2 = false;
                  s.outfitte = 99;
                });
              }
              text(' ');
              if (s.ownnecklace4 >= 1) {
                link('Sell neckl. (dia.)', 'Nikas', () => {
                  s.event = 99;
                  s.action = 9999;
                  s.action3 = false;
                  s.action1 = false;
                  s.action2 = false;
                  s.outfitte = 99;
                });
              }
              text(' ');
              if (s.ownnecklace5 >= 1) {
                link('Sell neckl. (emb.)', 'Nikas', () => {
                  s.event = 100;
                  s.action = 9999;
                  s.action3 = false;
                  s.action1 = false;
                  s.action2 = false;
                  s.outfitte = 99;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.intalk !== true && s.gonnapir === true) {
              link('Return home', 'SMenu2', () => {
                s.wopos = 1;
              });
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
    s.removebutt = false;
  });
}
