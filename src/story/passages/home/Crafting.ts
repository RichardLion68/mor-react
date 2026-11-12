// Migrated from Twine passage "Crafting" (tags: gray menu no-transition).
import { action, el, html, image, include, link, popup, random, s, show, t, text, values } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Crafting', tags: ['gray', 'menu', 'no-transition'] };

export default function p_Crafting() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GenBusy');
          text(' ');
          include('GirlCheck');
          el('div', { class: 'headsign' }, () => {
            if (s.craftstage === 0) {
              text('AVAILABLE MODULES');
            }
            text(' ');
            if (s.craftstage === 1) {
              text('CRAFTING');
            }
            text('  ');
            if (s.craftstage === 2) {
              text('MANAGE RESOURCES');
            }
          });
          if (s.craftstage === 0) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                el('strong', {}, () => {
                  html('<div class="tex17px">LOOM</div>');
                  if (s.ownloom >= 1) {
                    html('<div class="green">YES</div>');
                  } else {
                    html('<div class="red">NO</div>');
                  }
                  html('<br><br><div class="tex17px">SMITHERY</div>');
                  if (s.ownsmith >= 1) {
                    html('<div class="green">YES</div>');
                  } else {
                    html('<div class="red">NO</div>');
                  }
                  html('<br><br>');
                });
              });
              el('div', { class: 'vendorleft' }, () => {
                el('strong', {}, () => {
                  html('<div class="tex17px">AMMO BENCH</div>');
                  if (s.ownbrack >= 1) {
                    html('<div class="green">YES</div>');
                  } else {
                    html('<div class="red">NO</div>');
                  }
                  html('<br><br><div class="tex17px">LABORATORY</div>');
                  if (s.ownlab >= 1) {
                    html('<div class="green">YES</div>');
                  } else {
                    html('<div class="red">NO</div>');
                  }
                  html('<br><br>');
                });
              });
            });
          }
          text(' ');
          if (s.craftstage === 2) {
            text(' ');
            if (s.resmanage === 1) {
              text(' ');
              if (s.meat <= 9) {
                text(' ');
                t.meathold = s.meat * 2;
                text(' ');
                addmins(12);
                text(' ');
                s.daycount += 2;
                text(' ');
                if (s.stampoints >= 2) {
                  s.stampoints -= 1;
                }
                text(' ');
                t.meat1 = s.meat;
                text(' ');
                s.foodstuff += s.meat * 2;
                text(' ');
                s.meat = 0;
                text(' ');
              }
              text(' ');
              if (s.meat >= 10) {
                text(' ');
                addmins(12);
                text(' ');
                s.daycount += 2;
                text(' ');
                if (s.stampoints >= 2) {
                  s.stampoints -= 1;
                }
                text(' ');
                t.meathold = 20;
                text(' ');
                t.meat1 = 10;
                text(' ');
                s.foodstuff += 20;
                text(' ');
                s.meat -= 10;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.resmanage === 2) {
              text(' ');
              if (s.skins <= 9) {
                text(' ');
                addmins(12);
                text(' ');
                s.daycount += 2;
                text(' ');
                if (s.stampoints >= 3) {
                  s.stampoints -= 2;
                }
                text(' ');
                t.skinhold = s.skins;
                text(' ');
                t.skins1 = s.skins;
                text(' ');
                s.leather += s.skins;
                text(' ');
                s.skins = 0;
                text(' ');
              }
              text(' ');
              if (s.skins >= 10) {
                text(' ');
                addmins(12);
                text(' ');
                s.daycount += 2;
                text(' ');
                if (s.stampoints >= 3) {
                  s.stampoints -= 2;
                }
                text(' ');
                t.skins1 = 10;
                text(' ');
                t.skinhold = 10;
                text(' ');
                s.leather += 10;
                text(' ');
                s.skins -= 10;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.resmanage === 3) {
              text(' ');
              if (s.cloth <= 4) {
                text(' ');
              }
              text(' ');
              if (s.cloth >= 5) {
                text(' ');
                addmins(12);
                text(' ');
                s.daycount += 2;
                text(' ');
                if (s.stampoints >= 2) {
                  s.stampoints -= 1;
                }
                text(' ');
                t.addgood = true;
                text(' ');
                s.textile += 1;
                text(' ');
                s.cloth -= 5;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.resmanage === 4) {
              text(' ');
              if (s.scrap <= 4) {
                text(' ');
              }
              text(' ');
              if (s.scrap >= 5) {
                text(' ');
                addmins(12);
                text(' ');
                s.daycount += 2;
                text(' ');
                if (s.stampoints >= 2) {
                  s.stampoints -= 2;
                }
                text(' ');
                t.addgood = true;
                text(' ');
                s.steel += 1;
                text(' ');
                s.scrap -= 5;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.resmanage === 5) {
              text(' ');
              if (s.cboards <= 9) {
                text(' ');
              }
              text(' ');
              if (s.cboards >= 10) {
                text(' ');
                addmins(18);
                text(' ');
                s.daycount += 3;
                text(' ');
                if (s.stampoints >= 3) {
                  s.stampoints -= 2;
                }
                text(' ');
                t.addgood = true;
                text(' ');
                s.gold += 1;
                text(' ');
                s.cboards -= 10;
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.resmanage === 6) {
              text(' ');
              if (s.swag >= 2) {
                text(' ');
                addmins(12);
                text(' ');
                s.daycount += 2;
                text(' ');
                if (s.stampoints >= 2) {
                  s.stampoints -= 1;
                }
                text(' ');
                t.dura = random(1, 30);
                text(' ');
                t.scrapm = random(1, 3);
                text(' ');
                t.cloths = random(0, 2);
                text(' ');
                t.connector = random(0, 10);
                text(' ');
                t.ciboard = random(1, 10);
                text(' ');
                t.golde = random(1, 100);
                text(' ');
                t.golde2 = 0;
                text(' ');
                t.dura2 = 0;
                text(' ');
                for (t.scrapnpc of values(s.npc)) {
                  text(' ');
                  if (
                    t.scrapnpc.masterlove >= 30 &&
                    t.scrapnpc.busy === 0 &&
                    t.scrapnpc.bondage <= 0 &&
                    t.scrapnpc.state >= 1 &&
                    t.scrapnpc.health >= 1
                  ) {
                    text('  ');
                    if (t.scrapnpc.traittech >= 90) {
                      text(' ');
                      if (t.golde2 <= 35) {
                        t.golde2 += 5;
                      }
                      text(' ');
                      if (t.dura2 <= 14) {
                        t.dura2 += 1;
                      }
                      text(' ');
                    }
                    text('  ');
                    if (t.scrapnpc.traitartisan >= 51) {
                      text(' ');
                      if (t.golde2 <= 35) {
                        t.golde2 += 1;
                      }
                      text(' ');
                      if (t.dura2 <= 14) {
                        t.dura2 += 1;
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text('  ');
                }
                text(' ');
                t.golde += t.golde2;
                text(' ');
                t.dura += t.dura2;
                text(' ');
                if (t.dura >= 30) {
                  t.dura = 1;
                } else {
                  t.dura = 0;
                }
                text(' ');
                if (t.connector >= 8) {
                  t.connector = 1;
                } else {
                  t.connector = 0;
                }
                text(' ');
                if (t.ciboard === 10) {
                  t.ciboard = 1;
                } else {
                  t.ciboard = 0;
                }
                text(' ');
                if (t.golde >= 100) {
                  t.golde = 1;
                } else {
                  t.golde = 0;
                }
                text(' ');
                s.swag -= 2;
                text(' ');
                s.durasteel += t.dura;
                text(' ');
                s.cloth += t.cloths;
                text(' ');
                s.connect += t.connector;
                text(' ');
                s.scrap += t.scrapm;
                text(' ');
                s.cboards += t.ciboard;
                text(' ');
                s.gold += t.golde;
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.resmanage === 7) {
              text(' ');
              if (s.goldore >= 10) {
                text(' ');
                s.goldore -= 10;
                text(' ');
                s.gold += 1;
                text(' ');
                addmins(12);
                text(' ');
                s.daycount += 2;
                text(' ');
                if (s.stampoints >= 2) {
                  s.stampoints -= 1;
                }
                text(' ');
                t.addgood = true;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.resmanage === 8) {
              text(' ');
              if (s.silverore >= 10) {
                text(' ');
                s.silverore -= 10;
                text(' ');
                s.silver += 1;
                text(' ');
                addmins(12);
                text(' ');
                s.daycount += 2;
                text(' ');
                if (s.stampoints >= 2) {
                  s.stampoints -= 1;
                }
                text(' ');
                t.addgood = true;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.stampoints <= 2) {
              html('<br><br><div class="red"> Stamina points almost depleted. <br>You need to rest! </div>');
            }
            text(' ');
            if (s.stampoints >= 3) {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  if (s.meat >= 1 && s.survival >= 20) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Prepare meat', 'Crafting', () => {
                        s.resmanage = 1;
                        s.noclick = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Prepare meat</p>');
                  }
                  html('<div class="tex2px"><br></div>');
                  if (s.skins >= 1 && s.survival >= 35) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Prepare skins', 'Crafting', () => {
                        s.resmanage = 2;
                        s.noclick = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Prepare skins</p>');
                  }
                  html('<div class="tex2px"><br></div>');
                  if (s.ownloom >= 1 && s.artisan >= 25) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Refine cloth', 'Crafting', () => {
                        s.resmanage = 3;
                        s.noclick = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Refine cloth</p>');
                  }
                  html('<div class="tex2px"><br></div>');
                  if (s.blacksmith >= 25 && s.artisan >= 25 && s.ownsmith >= 1) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Refine gold ore', 'Crafting', () => {
                        s.resmanage = 7;
                        s.noclick = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Refine gold ore</p>');
                  }
                  html('<div class="tex2px"><br></div>');
                  if (s.blacksmith >= 20 && s.artisan >= 20 && s.ownsmith >= 1) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Refine silver ore', 'Crafting', () => {
                        s.resmanage = 8;
                        s.noclick = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Refine silver ore</p>');
                  }
                  html('<div class="tex2px"><br></div>');
                  if (s.ownsmith >= 1 && s.blacksmith >= 30) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('convert scrap', 'Crafting', () => {
                        s.resmanage = 4;
                        s.noclick = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">convert scrap</p>');
                  }
                  html('<div class="tex2px"><br></div>');
                  if (s.ownsmith >= 1 && s.tech >= 35) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('extract c-boards', 'Crafting', () => {
                        s.resmanage = 5;
                        s.noclick = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">extract c-boards</p>');
                  }
                  html('<div class="tex2px"><br></div>');
                  if (s.swag >= 0) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Scrap Merch.', 'Crafting', () => {
                        s.resmanage = 6;
                        s.noclick = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Scrap Merch.</p>');
                  }
                });
                el('div', { class: 'vendorleft' }, () => {
                  html('<div class="signvendor">PROCESSING</div>');
                  if (s.resmanage === undefined) {
                    html(' <strong>Select an action to refine<br> raw materials into resources. </strong> ');
                  }
                  text(' ');
                  if (s.resmanage === 1) {
                    html(' <strong>Raw meat (x_meat1)</strong><br>');
                    image(s.imgpath + 'Butt/classarrowdown.png');
                    html(' <strong>Food Rations (x_meathold)</strong> ');
                  }
                  text(' ');
                  if (s.resmanage === 2) {
                    html(' <strong>Skins (x_skins1)</strong><br>');
                    image(s.imgpath + 'Butt/classarrowdown.png');
                    html(' <strong>Leather (x_skinhold)</strong> ');
                  }
                  text(' ');
                  if (s.resmanage === 3) {
                    text(' ');
                    if (s.cloth <= 4 && t.addgood === undefined) {
                      html(
                        ' You need at least <strong>5 units</strong> of scrap cloth <br>to refine it into textiles! ',
                      );
                    } else {
                      html(' <strong>Scrap cloth (x5)</strong><br>');
                      image(s.imgpath + 'Butt/classarrowdown.png');
                      html(' <strong>Textiles (x1)</strong> ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.resmanage === 4) {
                    text(' ');
                    if (s.scrap <= 4 && t.addgood === undefined) {
                      html(' You need at least <strong>5 units</strong> of scrap metal<br> to refine it into steel! ');
                    } else {
                      html(' <strong>Scrap metal (x5)</strong><br>');
                      image(s.imgpath + 'Butt/classarrowdown.png');
                      html(' <strong>Steel (x1)</strong> ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.resmanage === 5) {
                    text(' ');
                    if (s.cboards <= 9 && t.addgood === undefined) {
                      html(
                        ' You need at least <strong>10 circuit boards</strong><br> to refine it into gold! <br><br>',
                      );
                    } else {
                      html(' <strong>Circuit boards (x10)</strong><br>');
                      image(s.imgpath + 'Butt/classarrowdown.png');
                      html(' <strong>Gold (x1)</strong> ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.resmanage === 7) {
                    text(' ');
                    if (t.addgood === true) {
                      html(' <strong>Gold ore (x10)</strong><br>');
                      image(s.imgpath + 'Butt/classarrowdown.png');
                      html(' <strong>Gold (x1)</strong> ');
                      if (t.anselhere === true) {
                        text(' ');
                        t.rand = random(-2, 40);
                        text(' ');
                        if (t.rand >= 21) {
                          html('<br><br><strong>Ansel:</strong>  ');
                          el('em', {}, () => {
                            text(' ');
                            if (t.rand === 21) {
                              text("So shiny. You're living in a palace, brother.");
                            }
                            text(' ');
                            if (t.rand === 22) {
                              text('This is going really well.');
                            }
                            text(' ');
                            if (t.rand === 23) {
                              text('Nothing beats the scent of gold.');
                            }
                            text(' ');
                            if (t.rand === 24) {
                              text("What... What just happened? There's nothing in here?");
                            }
                            text(' ');
                            if (t.rand === 25) {
                              text('(Spills over vat) Damn, sorry. My mistake.');
                            }
                            text(' ');
                            if (t.rand === 26) {
                              text('Only young pussy is worth more than gold.');
                            }
                            text(' ');
                            if (t.rand === 27) {
                              html(
                                'This gold, formed into a clit piercing, that we put on one of our <br>' +
                                  " young slaves. I'm getting a hardon by just thinking about it.",
                              );
                            }
                            text(' ');
                            if (t.rand === 28) {
                              text('Ah. So fine. Fine indeed. Look at that.');
                            }
                            text(' ');
                            if (t.rand === 29) {
                              text(
                                'Look at that. Almost matches the beauty of a pair of pleading eyes from a young girl giving head (Laughs).',
                              );
                            }
                            text(' ');
                            if (t.rand === 30) {
                              text('Gold can create an empire.');
                            }
                            text(' ');
                            if (t.rand === 31) {
                              text("We're sharing some of this, right?");
                            }
                            text(' ');
                            if (t.rand === 32) {
                              text('I envy you, my friend.');
                            }
                            text(' ');
                            if (t.rand === 33) {
                              text('Damn, this vat is hot. And not in a good way.');
                            }
                            text(' ');
                            if (t.rand === 34) {
                              text("Let's sell this and go purchase ourselves a high-end slave over at Crystal Hills.");
                            }
                            text(' ');
                            if (t.rand === 35) {
                              text('Ooh... Look at that... So beautiful.');
                            }
                            text(' ');
                            if (t.rand === 36) {
                              text('What are you going to do with all this gold?');
                            }
                            text(' ');
                            if (t.rand === 37) {
                              text('(Wry smile) I deserve a room upgrade after this.');
                            }
                            text(' ');
                            if (t.rand === 38) {
                              text('What a catch.');
                            }
                            text(' ');
                            if (t.rand === 39) {
                              text(
                                '(Laughs) I get every fourth ingot, right? Just kidding, I would never take anything from you.',
                              );
                            }
                            text(' ');
                            if (t.rand === 40) {
                              text(
                                '(Hands over ingot) Here you are. Keep it somewhere secure, out of reach of thieves.',
                              );
                            }
                            text(' ');
                          });
                          text(' ');
                          if (t.rand === 24 || t.rand === 25) {
                            html(
                              '<br><br><div class="red">ACCIDENT!</div><br><strong>Gold (x1) removed from Inventory!</strong>  ',
                            );
                            if (s.masterint >= 90) {
                              html(
                                '<br><div class="green">Successful INT checker!</div><br>' +
                                  ' You suspect the accident was somehow orchestrated by Ansel. ',
                              );
                            }
                            text(' ');
                            s.gold -= 1;
                          }
                          text(' ');
                        }
                        text(' ');
                      }
                      text(' ');
                    } else {
                      html(
                        ' You need at least <strong>10 units</strong> of gold ore<br> to refine it into gold ingots! ',
                      );
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.resmanage === 8) {
                    text(' ');
                    if (t.addgood === true) {
                      html(' <strong>Silver ore (x10)</strong><br>');
                      image(s.imgpath + 'Butt/classarrowdown.png');
                      html(' <strong>Silver (x1)</strong> ');
                    } else {
                      html(
                        ' You need at least <strong>10 units</strong> of silver ore<br> to refine it into silver ingots! ',
                      );
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.resmanage === 6) {
                    text('  ');
                    if (s.swag <= 1) {
                      html(' <strong>You need at least 2 units of<br>  Merchandise to proceed!</strong> ');
                    } else {
                      el('div', { class: 'left padd80left' }, () => {
                        el('div', { class: 'padd20left' }, () => {
                          html('<strong>DuraSteel:</strong> ');
                          if (t.dura >= 1) {
                            el('div', { class: 'green' }, () => {
                              text('+');
                              show(t.dura, '_dura');
                              text('.');
                            });
                          } else {
                            text('0.');
                          }
                          html('<br><strong>Scrap metal:</strong> ');
                          if (t.scrapm >= 1) {
                            el('div', { class: 'green' }, () => {
                              text('+');
                              show(t.scrapm, '_scrapm');
                              text('.');
                            });
                          } else {
                            text('0.');
                          }
                          html('<br><strong>Cloth:</strong> ');
                          if (t.cloths >= 1) {
                            el('div', { class: 'green' }, () => {
                              text('+');
                              show(t.cloths, '_cloths');
                              text('.');
                            });
                          } else {
                            text('0.');
                          }
                          html('<br><strong>Fasteners:</strong> ');
                          if (t.connector >= 1) {
                            el('div', { class: 'green' }, () => {
                              text('+');
                              show(t.connector, '_connector');
                              text('.');
                            });
                          } else {
                            text('0.');
                          }
                          html('<br><strong>C-boards:</strong> ');
                          if (t.ciboard >= 1) {
                            el('div', { class: 'green' }, () => {
                              text('+');
                              show(t.ciboard, '_ciboard');
                              text('.');
                            });
                          } else {
                            text('0.');
                          }
                          html('<br><strong>Gold:</strong> ');
                          if (t.golde >= 1) {
                            el('div', { class: 'green' }, () => {
                              text('+');
                              show(t.golde, '_golde');
                              text('.');
                            });
                          } else {
                            text('0.');
                          }
                          html('<br>');
                        });
                      });
                    }
                    text(' ');
                    if (t.budhere === true) {
                      text(' ');
                      t.rand = random(-2, 40);
                      text(' ');
                      if (t.rand >= 21) {
                        html('<br><strong>Bud:</strong>  ');
                        el('em', {}, () => {
                          text(' ');
                          if (t.rand === 21) {
                            text("Rad due, Rad. I'll keep this, yo.");
                          }
                          text(' ');
                          if (t.rand === 22) {
                            text('Yo, bro, this is going reall well.');
                          }
                          text(' ');
                          if (t.rand === 23) {
                            text('This is quality bro-time, yo.');
                          }
                          text(' ');
                          if (t.rand === 24) {
                            text("Rad vibes, dude. I'm feelin' it, yo.");
                          }
                          text(' ');
                          if (t.rand === 25) {
                            text('Bro, this is like, peak hang time.');
                          }
                          text(' ');
                          if (t.rand === 26) {
                            text('Yo, we’re totally nailing this.');
                          }
                          text(' ');
                          if (t.rand === 27) {
                            text('Heh, this is some primo bro action, dude.');
                          }
                          text(' ');
                          if (t.rand === 28) {
                            text("Real smooth, yo. I'll take this little piece.");
                          }
                          text(' ');
                          if (t.rand === 29) {
                            text("Dude, I'm vibin' hard right now, yo.");
                          }
                          text(' ');
                          if (t.rand === 30) {
                            text('Yo, this is straight-up legendary bro-time.');
                          }
                          text(' ');
                          if (t.rand === 31) {
                            text("Haha, dude, we're crushing it, no cap, yo.");
                          }
                          text(' ');
                          if (t.rand === 32) {
                            text('Bro, this is like, ultra-rad.');
                          }
                          text(' ');
                          if (t.rand === 33) {
                            text('Yo, I’m all about this, dude. So chill.');
                          }
                          text(' ');
                          if (t.rand === 34) {
                            text('Man, this is like meditation.');
                          }
                          text(' ');
                          if (t.rand === 35) {
                            text('Dude, straight-up awesome, yo.');
                          }
                          text(' ');
                          if (t.rand === 36) {
                            text('Bro, this is next-level, I swear.');
                          }
                          text(' ');
                          if (t.rand === 37) {
                            text('Yo, we’re in the zone, my dude.');
                          }
                          text(' ');
                          if (t.rand === 38) {
                            text("Rad times, bro. Can't top this.");
                          }
                          text(' ');
                          if (t.rand === 39) {
                            text('(Laughs) dude, this is some good stuff, yo.');
                          }
                          text(' ');
                          if (t.rand === 40) {
                            text("This'll pay for all the hookers over at Furry's yo.");
                          }
                          text(' ');
                        });
                        text(' ');
                        if (t.rand === 21 && t.ciboard >= 1) {
                          html('<br><br><strong>C-board (x1) removed from Inventory!</strong> ');
                          s.cboards -= 1;
                        }
                        text(' ');
                        if (t.rand === 28 && t.scrapm >= 1) {
                          html('<br><br><strong>Scrap metal (x1) removed from Inventory!</strong> ');
                          s.scrap -= 1;
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.craftstage === 2) {
            t.reso = true;
            el('div', { class: 'storybottom' }, () => {
              el('div', { class: 'craftinfo2 lighthover' }, () => {
                el('div', { class: 'zoom' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Butt/question.png');
                    },
                    () => {
                      text(' ');
                      s.tutorial = 206;
                      text('      ');
                      popup('QuestTexts');
                      text(' ');
                    },
                  );
                });
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          t.first = true;
          include('Res');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.craftstage === 0) {
              text(' ');
              link('Start Crafting', 'CraftingStation');
              text(' ');
              link('Manage resources', 'Crafting', () => {
                s.craftstage = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.craftstage >= 1) {
              text(' ');
              link('Back', 'Crafting', () => {
                s.craftstage = 0;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            action('Return', () => {}, s.return);
          });
          html('<div class="alt3">  </div>');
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
  s.noshow = true;
  include('WeatherTimeEffect');
  text(' ');
  delete s.resmanage;
  text(' ');
  delete s.prod;
}
