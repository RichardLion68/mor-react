// Migrated from Twine passage "Devious" (tags: gray no-transition).
import { el, fadeIn, goto, html, image, include, link, s, t, text, timed } from '../../api';

export const meta = { name: 'Devious', tags: ['gray', 'no-transition'] };

export default function p_Devious() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          s.wopos = 31;
          t.nostuff = true;
          if (s.ownnipplechains === undefined) {
            s.ownnipplechains = 0;
          }
          if (s.aca_devi === undefined) {
            s.aca_devi = 0;
          }
          if (s.ownaplug1 === undefined) {
            s.ownaplug1 = 0;
            s.ownaplug2 = 0;
            s.ownaplug3 = 0;
          }
          el('div', { class: 'headsign' }, () => {
            if (s.action2 === false && s.action3 === false) {
              text('DEVIOUS TOOLS');
            }
            text(' ');
            if (s.action2 === true) {
              text('BONDAGE DEVICES');
            }
            text(' ');
            if (s.action3 === true) {
              text('BOOKS');
            }
          });
          if (s.action1 === false) {
            html(
              " You're standing inside <em>Devious Tools</em>" +
                '. Neatly arranged shelves in an east-asian atmosphere offer the visitor a broad assortment of bondage devices that beg to be applied, inserted, or lashed over a new victim. <br>' +
                '<br>',
            );
            if (s.aca_devi <= 7 && s.daycount >= 161) {
              html("<br><br><em><strong>Miss Devious' bondage course is only available before 4 p.m!</strong></em> ");
            }
            text(' ');
            s.action1 = true;
            text(' ');
          }
          text(' ');
          if (s.intalk === true) {
            text(' ');
            include('DeviText');
            text(' ');
          }
          text(' ');
          if (s.action2 === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft ulvendor' }, () => {
                if (s.event2 !== true) {
                  text('  ');
                  link('set of dildos', 'Devious', () => {
                    s.event2 = true;
                    s.action = 1;
                  });
                  text('  ');
                } else {
                  html('<p class="ulvendorown">set of dildos</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.event !== 20) {
                  text('  ');
                  link('butt plug (small)', 'Devious', () => {
                    s.event = 20;
                    s.action = 1;
                  });
                  text('  ');
                } else {
                  html('<p class="ulvendorown">butt plug (small)</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.event !== 21) {
                  text('  ');
                  link('butt plug (large)', 'Devious', () => {
                    s.event = 21;
                    s.action = 1;
                  });
                  text('  ');
                } else {
                  html('<p class="ulvendorown">butt plug (large)</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.event !== 22) {
                  text('  ');
                  link('the goliath', 'Devious', () => {
                    s.event = 22;
                    s.action = 1;
                  });
                  text('  ');
                } else {
                  html('<p class="ulvendorown">the goliath</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.event4 !== true) {
                  text('  ');
                  link('anal hook', 'Devious', () => {
                    s.event4 = true;
                    s.action = 1;
                  });
                  text('  ');
                } else {
                  html('<p class="ulvendorown">anal hook</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.event !== 24) {
                  text('  ');
                  link('chastity belt', 'Devious', () => {
                    s.event = 24;
                    s.action = 1;
                  });
                  text('  ');
                } else {
                  html('<p class="ulvendorown">chastity belt</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.event !== 25) {
                  text('  ');
                  link('dildo belt', 'Devious', () => {
                    s.event = 25;
                    s.action = 1;
                  });
                  text('  ');
                } else {
                  html('<p class="ulvendorown">dildo belt</p>');
                }
              });
              el('div', { class: 'vendorleft ulvendor' }, () => {
                if (s.event8 !== true) {
                  text('  ');
                  link('set of gags', 'Devious', () => {
                    s.event8 = true;
                    s.action = 1;
                  });
                  text('  ');
                } else {
                  html('<p class="ulvendorown">set of gags</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.event6 !== true) {
                  text('  ');
                  link('cane', 'Devious', () => {
                    s.event6 = true;
                    s.action = 1;
                  });
                  text('  ');
                } else {
                  html('<p class="ulvendorown">cane</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.event !== 23) {
                  text('  ');
                  link('collar', 'Devious', () => {
                    s.event = 23;
                    s.action = 1;
                  });
                  text('  ');
                } else {
                  html('<p class="ulvendorown">collar</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.event15 !== true) {
                  text('  ');
                  link('nipple chains', 'Devious', () => {
                    s.event15 = true;
                    s.action = 1;
                  });
                  text('  ');
                } else {
                  html('<p class="ulvendorown">nipple chains</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.event5 !== true) {
                  text('  ');
                  link('harness', 'Devious', () => {
                    s.event5 = true;
                    s.action = 1;
                  });
                  text('  ');
                } else {
                  html('<p class="ulvendorown">harness</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.event12 !== true) {
                  text('  ');
                  link('karada', 'Devious', () => {
                    s.event12 = true;
                    s.action = 1;
                  });
                  text('  ');
                } else {
                  html('<p class="ulvendorown">karada</p>');
                }
              });
            });
          }
          text('  ');
          if (s.action3 === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                if (s.bondbook1 <= 0 && s.event11 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('The art of Paine I', 'Devious', () => {
                      s.event11 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event11 === true && s.bondbook1 <= 0) {
                  html('<p class="ulvendoriown">The art of Paine I</p>');
                }
                text(' ');
                if (s.bondbook1 >= 1) {
                  html('<p class="ulvendorown">The art of Paine I</p>');
                }
                html('<br>');
                if (s.bondbook2 <= 0 && s.event14 !== true) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Demonic pleasure', 'Devious', () => {
                      s.event14 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event14 === true && s.bondbook2 <= 0) {
                  html('<p class="ulvendoriown">Demonic pleasure</p>');
                }
                text(' ');
                if (s.bondbook2 >= 1) {
                  html('<p class="ulvendorown">Demonic pleasure</p>');
                }
                html('<br>');
                if (s.bondbook4 <= 0 && s.event13 !== true) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('The pain of rose', 'Devious', () => {
                      s.event13 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event13 === true && s.bondbook4 <= 0) {
                  html('<p class="ulvendoriown">The Pain of rose</p>');
                }
                text(' ');
                if (s.bondbook4 >= 1) {
                  html('<p class="ulvendorown">The pain of rose</p>');
                }
              });
              html('<div class="vendorright"> </div>');
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.mq === 6 || s.mq === 7) {
            text(' ');
            if (s.mq === 6) {
              text(' ');
              image(s.imgpath + 'Av5/devi1.jpg');
              text(' ');
            }
            text(' ');
            if (s.mq === 7) {
              text(' ');
              image(s.imgpath + 'Av5/devi2.jpg');
              text(' ');
            }
            text(' ');
            t.showpiper = true;
            text(' ');
          }
          text(' ');
          if (
            s.action === 0 &&
            t.showpiper !== true &&
            s.pic !== 1 &&
            s.pic !== 2 &&
            s.pic !== 3 &&
            s.pic !== 4 &&
            s.pic !== 5 &&
            s.pic !== 6 &&
            s.pic !== 7 &&
            s.pic !== 8
          ) {
            text(' ');
            if (s.intalk === true && s.mq !== 6 && s.mq !== 8) {
              text(' ');
              image(s.imgpath + 'Interiors/devi.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/devi2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.showpiper !== true && t.ran === 1) {
            text(' ');
            if (s.pic === 1) {
              image(s.imgpath + 'qpics/devi1.jpg');
            }
            text(' ');
            if (s.pic === 2) {
              image(s.imgpath + 'qpics/devi2.jpg');
            }
            text(' ');
            if (s.pic === 3) {
              image(s.imgpath + 'qpics/devi3.jpg');
            }
            text(' ');
            if (s.pic === 4) {
              image(s.imgpath + 'qpics/devi4.jpg');
            }
            text(' ');
            if (s.pic === 5) {
              image(s.imgpath + 'qpics/devi5.jpg');
            }
            text(' ');
            if (s.pic === 6) {
              image(s.imgpath + 'qpics/devi6.jpg');
            }
            text(' ');
            if (s.pic === 7) {
              image(s.imgpath + 'qpics/devi7.jpg');
            }
            text(' ');
            if (s.pic === 8) {
              image(s.imgpath + 'qpics/devi8.jpg');
            }
            text(' ');
            if (s.pic === 9) {
              image(s.imgpath + 'qpics/devi9.jpg');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 1) {
            text(' ');
            if (s.event >= 20) {
              text(' ');
              include('GenBuy');
              text(' ');
              t.noby = true;
              text(' ');
            }
            text(' ');
            if (s.event <= 19 && t.noby !== true) {
              el('div', { class: 'vendorpic' }, () => {
                if (s.event1 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DILDO STOOL</div></strong>' +
                      '</center>',
                  );
                  if (s.state === 0) {
                    html('<img src="Pics/Stuff/stool.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Stuff/stool.png">');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event2 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">SET OF DILDOS</div></strong>' +
                      '</center><br><br>',
                  );
                  if (s.state === 0) {
                    html('<img src="Pics/Stuff/dildoset.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Stuff/dildoset.png">');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event3 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">ANAL PLUGS</div></strong>' +
                      '</center><br><br>',
                  );
                  if (s.state === 0) {
                    html('<img src="Pics/Stuff/buttplug.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Stuff/buttplug.png">');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event4 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">ANAL HOOK</div></strong>' +
                      '</center><br><br>',
                  );
                  if (s.state === 0) {
                    html('<img src="Pics/Stuff/analhook.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Stuff/analhook.png">');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event5 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">TRAINING HARNESS</div></strong>' +
                      '</center><br>',
                  );
                  if (s.state === 0) {
                    html('<img src="Pics/Stuff/harness.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Stuff/harness.png">');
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
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">SET OF GAGS</div></strong>' +
                      '</center><br><br>',
                  );
                  if (s.state === 0) {
                    html('<img src="Pics/Stuff/gags.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Stuff/gags.png">');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event9 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">HANDCUFFS</div></strong>' +
                      '</center><br><br>',
                  );
                  if (s.state === 0) {
                    html('<img src="Pics/Stuff/cuffs.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Stuff/cuffs.png">');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event11 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">THE ART OF PAINE I</div>' +
                      '</strong></center><br><br>',
                  );
                  if (s.state === 0) {
                    html('<img src="Pics/Stuff/bondbook1.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Stuff/bondbook1.png">');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event12 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">KARADA</div></strong></center>',
                  );
                  image(s.imgpath + 'Stuff/karada.png');
                  text(' ');
                }
                text(' ');
                if (s.event13 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">' +
                      'THE PAIN OF ROSE (ART OF PAINE SERIES)</div></strong></center>',
                  );
                  image(s.imgpath + 'Stuff/bondbook4.png');
                  text(' ');
                }
                text(' ');
                if (s.event14 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DEMONIC PLEASURE</div></strong>' +
                      '</center><br><br>',
                  );
                  image(s.imgpath + 'Stuff/bondbook2.png');
                  text(' ');
                }
                text(' ');
                if (s.event15 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">NIPPLE CHAINS</div></strong>' +
                      '</center><br><br>',
                  );
                  image(s.imgpath + 'Stuff/nipplechains.png');
                  text(' ');
                }
              });
            }
            text(' ');
            if (s.event1 === true) {
              el('div', { class: 'row' }, () => {
                html(
                  '<div class="vendorinfonew"> <em>' +
                    'An advanced steel contraption for sinister bondage games. Equipped with a set of double-penetrating dildos.</em>' +
                    ' </div>',
                );
                el('div', { class: 'vendorbuynew' }, () => {
                  if (s.removebutt === false) {
                    text(' ');
                    if (s.cash >= 1200) {
                      html('<center><strong>PRICE:</strong> $1,200</center>');
                    } else {
                      html('<center><strong>Not enough cash! ($1,200)</strong></center>');
                    }
                    html('<br><br>');
                    if (s.cash >= 1200) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Devious', () => {
                          s.event1 = true;
                          s.cash -= 1200;
                          s.owndildost += 1;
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
                      '<center><strong><em>Equipment added to "Training room"!</em></strong></center><br><br>' +
                        '<p class="ulvendorown">Purchase</p>',
                    );
                    timed('1s', () => {
                      text(' ');
                      goto('Devious');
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
                    'A set of three silicone dildos ranging in thickness from 1 inch to 2.3 inches. Used for bondage room sessions. High quality.</em>' +
                    ' </div>',
                );
                el('div', { class: 'vendorbuynew' }, () => {
                  if (s.removebutt === false) {
                    text(' ');
                    if (s.cash >= 90) {
                      html('<center><strong>PRICE:</strong> $90</center>');
                    } else {
                      html('<center><strong>Insufficient funds ($90)</strong></center>');
                    }
                    html('<br><br>');
                    if (s.cash >= 90) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Devious', () => {
                          s.event2 = true;
                          s.cash -= 90;
                          s.owndildo += 1;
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
                    timed('0.2s', () => {
                      text(' ');
                      goto('Devious');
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
                    "A set of silicone and metal butt plugs. Used for anal training in the bondage room. Range in size from a normal thumb up to a woman's fist. Largest plug may cause serious injuries if used carelessly.</em>" +
                    ' </div>',
                );
                el('div', { class: 'vendorbuynew' }, () => {
                  if (s.removebutt === false) {
                    text(' ');
                    if (s.cash >= 50) {
                      html('<center><strong>PRICE:</strong> $50</center>');
                    } else {
                      html('<center><strong>Insufficient funds ($50)</strong></center>');
                    }
                    html('<br><br>');
                    if (s.cash >= 50) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Devious', () => {
                          s.event3 = true;
                          s.cash -= 50;
                          s.ownanalplugs += 1;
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
                    timed('0.2s', () => {
                      text(' ');
                      goto('Devious');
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
            if (s.event4 === true) {
              el('div', { class: 'row' }, () => {
                html(
                  '<div class="vendorinfonew"> <em>A device for bondage room sessions. Made from stainless steel.</em>' +
                    ' </div>',
                );
                el('div', { class: 'vendorbuynew' }, () => {
                  if (s.removebutt === false) {
                    text(' ');
                    if (s.cash >= 150) {
                      html('<center><strong>PRICE:</strong> $150</center>');
                    } else {
                      html('<center><strong>Insufficient funds ($150)</strong></center>');
                    }
                    html('<br><br>');
                    if (s.cash >= 150) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Devious', () => {
                          s.event4 = true;
                          s.cash -= 150;
                          s.ownanalhook += 1;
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
                    timed('0.2s', () => {
                      text(' ');
                      goto('Devious');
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
            if (s.event5 === true) {
              el('div', { class: 'row' }, () => {
                html(
                  '<div class="vendorinfonew"> <em>' +
                    'An adjustable slave attire made of leather and steel. Often used as a kinky and completely revealing everyday dress for "sluts in training".</em>' +
                    ' </div>',
                );
                el('div', { class: 'vendorbuynew' }, () => {
                  if (s.removebutt === false) {
                    text(' ');
                    if (s.cash >= 180) {
                      html('<center><strong>PRICE:</strong> $180</center>');
                    } else {
                      html('<center><strong>Insufficient funds ($180)</strong></center>');
                    }
                    html('<br><br>');
                    if (s.cash >= 180) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Devious', () => {
                          s.event5 = true;
                          s.cash -= 180;
                          s.ownharness2 += 1;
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
                    timed('0.2s', () => {
                      text(' ');
                      goto('Devious');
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
                    'A sturdy and flexible bamboo cane. Perfect for executing punishments. Can be used as a simple melee weapon. Damage modified by <strong>' +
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
                      link('View stats', 'Devious', () => {
                        s.action15 = true;
                        s.event6 = true;
                      });
                    });
                    if (s.cash >= 20) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Devious', () => {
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
                    timed('0.2s', () => {
                      text(' ');
                      goto('Devious');
                      text(' ');
                      s.event6 = true;
                      text(' ');
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.action15 === true) {
                    el('div', { class: 'wpstats' }, () => {
                      html('<strong>Base damage:</strong> 3 pts <br>');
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
                          link('Purchase', 'Devious', () => {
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
                    'A strong rope made from hemp. Excellent for construction work, wilderness survival or tying someone up. </em>' +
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
                        link('Purchase', 'Devious', () => {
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
                    timed('0.2s', () => {
                      text(' ');
                      goto('Devious');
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
                    "A large set of different ball and oral gags. Great scream-mufflers or for easing your way down someone's throat.</em>" +
                    ' </div>',
                );
                el('div', { class: 'vendorbuynew' }, () => {
                  if (s.removebutt === false) {
                    text(' ');
                    if (s.cash >= 185) {
                      html('<center><strong>PRICE:</strong> $185</center>');
                    } else {
                      html('<center><strong>Insufficient funds! ($185)</strong></center>');
                    }
                    html('<br><br>');
                    if (s.cash >= 185) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Devious', () => {
                          s.event8 = true;
                          s.cash -= 185;
                          s.owngags += 1;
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
                    timed('0.2s', () => {
                      text(' ');
                      goto('Devious');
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
            if (s.event9 === true) {
              el('div', { class: 'row' }, () => {
                html(
                  '<div class="vendorinfonew"> <em>' +
                    'A set of polished iron handcuffs. Great for milder Bondage games, or for apprehending a criminal. </em>' +
                    ' </div>',
                );
                el('div', { class: 'vendorbuynew' }, () => {
                  if (s.removebutt === false) {
                    text(' ');
                    if (s.cash >= 20) {
                      html('<center><strong>PRICE:</strong> $20</center>');
                    } else {
                      html('<center><strong>Insufficient funds ($20)</strong></center>');
                    }
                    html('<br><br>');
                    if (s.cash >= 20) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Devious', () => {
                          s.event9 = true;
                          s.cash -= 20;
                          s.owncuffs += 1;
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
                      goto('Devious');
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
            if (s.event11 === true) {
              el('div', { class: 'row' }, () => {
                html(
                  '<div class="vendorinfonew"> <em>' +
                    "A popular book among Miss Devious's more shadowy clientele, containing numerous techniques aiming to conjure up delights of sexual pain and the pleasantness of submissive mind-states.</em>" +
                    ' </div>',
                );
                el('div', { class: 'vendorbuynew' }, () => {
                  if (s.bondbook1 <= 0) {
                    text(' ');
                    if (s.cash >= 350) {
                      html('<center><strong>PRICE:</strong> $350</center>');
                    } else {
                      html('<center><strong>Insufficient funds ($350)</strong></center>');
                    }
                    html(' <strong>Output: 10-15 skillpoints</strong><br><br>');
                    if (s.cash >= 350) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Devious', () => {
                          s.event11 = true;
                          s.cash -= 350;
                          s.bondbook1 = 1;
                        });
                      });
                    } else {
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.bondbook1 >= 1) {
                    html(
                      '<center><strong><em>Skill book added!</em></strong></center><br><br><p class="ulvendorown">' +
                        'Purchase</p>',
                    );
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
                    'The Karada. A rope bondage dress. Hand tied and thoroughly tested by Miss Devious loyal staff of girls.</em>' +
                    ' </div>',
                );
                el('div', { class: 'vendorbuynew' }, () => {
                  if (s.removebutt !== true) {
                    text(' ');
                    if (s.cash >= 120) {
                      html('<center><strong>PRICE:</strong> $120</center>');
                    } else {
                      html('<center><strong>Not enough cash! ($120)</strong></center>');
                    }
                    html('<br><br>');
                    if (s.cash >= 120) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Devious', () => {
                          s.event12 = true;
                          s.cash -= 120;
                          s.ownharness += 1;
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
                    timed('0.2s', () => {
                      text(' ');
                      goto('Devious');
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
                html(
                  '<div class="vendorinfonew"> <em>' +
                    'A rare book, informally dubbed "The Art of Paine III". Written by Elin Rose, who endured many years as the ageing Molly Paine\'s lesbian sex toy after her release from the Mastersphere.</em>' +
                    ' </div>',
                );
                el('div', { class: 'vendorbuynew' }, () => {
                  if (s.bondbook4 <= 0) {
                    text(' ');
                    if (s.cash >= 650) {
                      html('<center><strong>PRICE:</strong> $650</center>');
                    } else {
                      html('<center><strong>Insufficient funds ($650)</strong></center>');
                    }
                    html(' <strong>Output: 14-23 skillpoints</strong><br><br>');
                    if (s.cash >= 650) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Devious', () => {
                          s.event13 = true;
                          s.cash -= 650;
                          s.bondbook4 = 1;
                        });
                      });
                    } else {
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.bondbook4 >= 1) {
                    html(
                      '<center><strong><em>Skill book added!</em></strong></center><br><br><p class="ulvendorown">' +
                        'Purchase</p>',
                    );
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
                    'A shockingly detailed book written by Samatha Kiduro (2400-2453). Its 556 pages describe how to break down and rebuild a slave or partner using an unusual approach when applying physical pain.</em>' +
                    ' </div>',
                );
                el('div', { class: 'vendorbuynew' }, () => {
                  if (s.bondbook2 <= 0) {
                    text(' ');
                    if (s.cash >= 350) {
                      html('<center><strong>PRICE:</strong> $350</center>');
                    } else {
                      html('<center><strong>Insufficient funds ($350)</strong></center>');
                    }
                    html(' <strong>Output: 9-13 skillpoints</strong><br><br>');
                    if (s.cash >= 350) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Purchase', 'Devious', () => {
                          s.event14 = true;
                          s.cash -= 350;
                          s.bondbook2 = 1;
                        });
                      });
                    } else {
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.bondbook2 >= 1) {
                    html(
                      '<center><strong><em>Skill book added!</em></strong></center><br><br><p class="ulvendorown">' +
                        'Purchase</p>',
                    );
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
                    'One set of nipple chains that goes together with the collar. Perfect for decorating, controlling, rewarding or punishing a slave.</em>' +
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
                        link('Purchase', 'Devious', () => {
                          s.event15 = true;
                          s.cash -= 200;
                          s.ownnipplechains += 1;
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
                    timed('0.2s', () => {
                      text(' ');
                      goto('Devious');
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
            text('  ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.intalk === false && t.nogo !== true) {
              text(' ');
              if (s.action2 === false && t.nogo !== true) {
                link('Bondage devices', 'Devious', () => {
                  s.action2 = true;
                  s.action3 = false;
                  s.action = 0;
                  s.pic = 0;
                });
              } else {
                html('<p class="usedpass">Bondage devices</p>');
              }
              text(' ');
              if (s.action3 === false && t.nogo !== true) {
                link('Books', 'Devious', () => {
                  s.action3 = true;
                  s.action2 = false;
                  s.action = 0;
                  s.pic = 0;
                });
              } else {
                html('<p class="usedpass">Books</p>');
              }
              text(' ');
              if (s.aca_devi <= 7 && s.daycount >= 80 && s.daycount <= 160 && t.nogo !== true) {
                link('Courses', 'Devious', () => {
                  s.action5 = true;
                  s.intalk = true;
                  s.aca_devi += 1;
                  s.action2 = false;
                  s.action3 = false;
                  s.action = 0;
                });
              } else {
                html('<p class="usedpass">Courses</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.intalk === true && t.nogo !== true && s.action5 === false) {
              text(' ');
              include('TalkEngines');
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.intalk === false) {
              text(' ');
              if (t.nogo !== true) {
                link('Talk to owner', 'Devious', () => {
                  s.action2 = false;
                  s.action3 = false;
                  s.intalk = true;
                  s.action = 0;
                  s.pic = 0;
                });
              } else {
                html('<p class="usedpass">Talk to owner</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.intalk === true && s.mq !== 6 && t.nogo !== true) {
              text(' ');
              link('End conversation', 'Devious', () => {
                s.intalk = false;
                s.event = 0;
                s.mq = 0;
                s.br1talk = 0;
                s.br2talk = 0;
                s.pic = 0;
                s.action5 = false;
              });
              text(' ');
              if (s.mq >= 1 && s.disp_devi >= 0) {
                link('Back', 'Devious', () => {
                  s.mq = 0;
                  s.br1talk = 0;
                  s.br2talk = 0;
                  s.comesfromchange = true;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.delivery1 >= 2 && s.delivery1 !== 5 && s.intalk === true && t.nogo !== true) {
              link('Deliver crates', 'Devious', () => {
                s.delivery1 = 5;
                s.mq = 8;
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
  });
  s.removebutt = false;
}
