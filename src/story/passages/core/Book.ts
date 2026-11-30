// Migrated from Twine passage "Book" (tags: gray no-transition).
import { action, el, goto, html, image, include, link, popup, print, s, setup, t, text, timed } from '../../api';

export const meta = { name: 'Book', tags: ['gray', 'no-transition'] };

export default function p_Book() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          s.wopos = 32;
          t.nostuff = true;
          if (s.quest_book === 99) {
            t.novendor = true;
          }
          el('div', { class: 'headsign' }, () => {
            if (s.action2 === false && s.action3 === false) {
              text('THE SECRET GARDEN');
            }
            text(' ');
            if (s.action2 === true) {
              text('ACADEMICS & SCIENCE');
            }
            text(' ');
            if (s.action3 === true) {
              text('SEX & PERSUASION');
              if (s.sawbook !== true) {
                text(' ');
                s.sawbook = true;
              }
            }
          });
          if (s.action1 === false) {
            text(' ');
            if (s.quest_book !== 99) {
              html(
                ' You enter The Secret Garden Bookstore. The bottom floor welcomes all visitors with a decorative landscape that resembles a fairyland soaked in an eerie cuteness. <br>' +
                  '<br>' +
                  "While navigating a fogginess created by over-excessive use of incense, you observe how heavy oil-paintings with forest motives, medievalesque furniture, and celtic wall hangings cover every part of the store that isn't already occupied by bookshelves. ",
              );
            } else {
              html(
                ' You enter The Secret Garden Bookstore.  <br><br>' +
                  " This vendor is currently run by the Veltor Darhassi book publisher, who've purchased all assets belonging to the former owner Mrs. Bouchard. <br>" +
                  '<br>' +
                  " While the boutique still offers the same stuffed bookshelves as before, most of Diana's decorations have been removed, giving the store a more modern and professional atmosphere. ",
              );
            }
            html('<br><br>');
            if (s.craftbook1 === undefined) {
              s.craftbook1 = 0;
            }
            if (s.craftbook2 === undefined) {
              s.craftbook2 = 0;
            }
            s.action1 = true;
          }
          text(' ');
          if (s.intalk === true) {
            text(' ');
            include('BookTexts');
            text(' ');
          }
          text(' ');
          if (s.action2 === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                if (s.acabook3 <= 0 && s.event1 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('History of YRB-43', 'Book', () => {
                      s.event1 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event1 === true && s.acabook3 <= 0) {
                  html('<p class="ulvendoriown">History of YRB-43</p>');
                }
                text(' ');
                if (s.acabook3 >= 1) {
                  html('<p class="ulvendorown">History of YRB-43</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.chembook2 <= 0 && s.event2 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link("Doctor's manual", 'Book', () => {
                      s.event2 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event2 === true && s.chembook2 <= 0) {
                  html('<p class="ulvendoriown">Doctor\'s manual</p>');
                }
                text(' ');
                if (s.chembook2 >= 1) {
                  html('<p class="ulvendorown">Doctor\'s manual</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.techbook1 <= 0 && s.event3 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Basic science', 'Book', () => {
                      s.event3 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event3 === true && s.techbook1 <= 0) {
                  html('<p class="ulvendoriown">Basic science</p>');
                }
                text(' ');
                if (s.techbook1 >= 1) {
                  html('<p class="ulvendorown">Basic Science</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.techbook2 <= 0 && s.event4 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('CPU architecture', 'Book', () => {
                      s.event4 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event4 === true && s.techbook2 <= 0) {
                  html('<p class="ulvendoriown">CPU architecture</p>');
                }
                text(' ');
                if (s.techbook2 >= 1) {
                  html('<p class="ulvendorown">CPU architecture</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.techbook3 <= 0 && s.event5 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('On the fringe', 'Book', () => {
                      s.event5 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event5 === true && s.techbook3 <= 0) {
                  html('<p class="ulvendoriown">On the fringe</p>');
                }
                text(' ');
                if (s.techbook3 >= 1) {
                  html('<p class="ulvendorown">On the fringe</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.techbook4 <= 0 && s.event12 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Quantum Gates', 'Book', () => {
                      s.event12 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event12 === true && s.techbook4 <= 0) {
                  html('<p class="ulvendoriown">Quantum gates</p>');
                }
                text(' ');
                if (s.techbook4 >= 1) {
                  html('<p class="ulvendorown">Quantum gates</p>');
                }
              });
              el('div', { class: 'vendorright' }, () => {
                if (s.chembook1 <= 0 && s.event15 !== true) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Basic medicine', 'Book', () => {
                      s.event15 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event15 === true && s.chembook1 <= 0) {
                  html('<p class="ulvendoriown">Basic medicine</p>');
                }
                text(' ');
                if (s.chembook1 >= 1) {
                  html('<p class="ulvendorown">Basic medicine</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.chembook3 <= 0 && s.event14 !== true) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Natural remedies', 'Book', () => {
                      s.event14 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event14 === true && s.chembook3 <= 0) {
                  html('<p class="ulvendoriown">Natural remedies</p>');
                }
                text(' ');
                if (s.chembook3 >= 1) {
                  html('<p class="ulvendorown">Natural remedies</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.chembook4 <= 0 && s.event6 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('High medicine', 'Book', () => {
                      s.event6 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event6 === true && s.chembook4 <= 0) {
                  html('<p class="ulvendoriown">High medicine</p>');
                }
                text(' ');
                if (s.chembook4 >= 1) {
                  html('<p class="ulvendorown">High medicine</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.craftbook1 <= 0 && s.event16 !== true) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Ingot secrets', 'Book', () => {
                      s.event16 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event16 === true && s.craftbook1 <= 0) {
                  html('<p class="ulvendoriown">Ingot secrets</p>');
                }
                text(' ');
                if (s.craftbook1 >= 1) {
                  html('<p class="ulvendorown">Ingot secrets</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.craftbook2 <= 0 && s.event17 !== true) {
                  el('div', { class: 'ulvendor' }, () => {
                    link("Artisan's guide", 'Book', () => {
                      s.event17 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event17 === true && s.craftbook2 <= 0) {
                  html('<p class="ulvendoriown">Artisan\'s guide</p>');
                }
                text(' ');
                if (s.craftbook2 >= 1) {
                  html('<p class="ulvendorown">Artisan\'s guide</p>');
                }
              });
            });
          }
          text(' ');
          if (s.action3 === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                if (s.manibook1 <= 0 && s.event7 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Rule your enemy', 'Book', () => {
                      s.event7 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event7 === true && s.manibook1 <= 0) {
                  html('<p class="ulvendoriown">Rule your enemy</p>');
                }
                text(' ');
                if (s.manibook1 >= 1) {
                  html('<p class="ulvendorown">Rule your enemy</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.manibook2 <= 0 && s.event8 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('OBEY', 'Book', () => {
                      s.event8 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event8 === true && s.manibook2 <= 0) {
                  html('<p class="ulvendoriown">OBEY</p>');
                }
                text(' ');
                if (s.manibook2 >= 1) {
                  html('<p class="ulvendorown">OBEY</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.manibook3 <= 0 && s.event13 !== true) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Invite yourself', 'Book', () => {
                      s.event13 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event13 === true && s.manibook3 <= 0) {
                  html('<p class="ulvendoriown">Invite yourself</p>');
                }
                text(' ');
                if (s.manibook3 >= 1) {
                  html('<p class="ulvendorown">Invite yourself</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.manibook4 <= 0 && s.event11 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link("Dama's handbook", 'Book', () => {
                      s.event11 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event11 === true && s.manibook4 <= 0) {
                  html('<p class="ulvendoriown">Dama\'s handbook</p>');
                }
                text(' ');
                if (s.manibook4 >= 1) {
                  html('<p class="ulvendorown">Dama\'s handbook</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.bondbook3 <= 0 && s.event9 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('The art of Paine II', 'Book', () => {
                      s.event9 = true;
                      s.action = 1;
                    });
                  });
                }
                text(' ');
                if (s.event9 === true && s.bondbook3 <= 0) {
                  html('<p class="ulvendoriown">The art of Paine II</p>');
                }
                text(' ');
                if (s.bondbook3 >= 1) {
                  html('<p class="ulvendorown">The art of Paine II</p>');
                }
                html('<div class="tex3px"><br></div>');
              });
              html('<div class="vendorright"> </div>');
            });
          }
          text(' ');
          if (s.action4 === true) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/necklace3butt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Book');
                        text(' \t');
                        s.event10 = true;
                        text(' \t');
                        s.action = 1;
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
            if (s.intalk === true) {
              text(' ');
              image(s.imgpath + 'Interiors/book2.jpg');
              text(' ');
            } else {
              text(' ');
              if (t.novendor === true) {
                text(' ');
                image(s.imgpath + 'Interiors/bookb.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/book.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 1) {
            el('div', { class: 'vendorpic' }, () => {
              if (s.event1 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">HISTORY OF YRB-43</div>' +
                    '</strong></center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/acabook3.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/acabook3.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event2 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DOCTOR\'S MANUAL</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/chembook2.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/chembook2.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event3 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">BASIC SCIENCE</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/techbook1.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/techbook1.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event4 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">CPU ARCHITECTURE</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/techbook2.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/techbook2.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event5 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">ON THE FRINGE</div></strong>' +
                    '</center><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/techbook3.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/techbook3.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event6 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">HIGH MEDICINE</div></strong>' +
                    '</center><br>',
                );
                image(s.imgpath + 'Stuff/chembook4.png');
                text(' ');
              }
              text(' ');
              if (s.event14 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">NATURAL REMEDIES</div></strong>' +
                    '</center><br>',
                );
                image(s.imgpath + 'Stuff/chembook3.png');
                text(' ');
              }
              text(' ');
              if (s.event15 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">BASIC MEDICINE</div></strong>' +
                    '</center><br>',
                );
                image(s.imgpath + 'Stuff/chembook1.png');
                text(' ');
              }
              text(' ');
              if (s.event12 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">QUANTUM GATES</div></strong>' +
                    '</center><br>',
                );
                image(s.imgpath + 'Stuff/techbook4.png');
                text(' ');
              }
              text(' ');
              if (s.event7 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">RULE YOUR ENEMY</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/manibook1.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/manibook1.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event8 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">OBEY</div></strong></center>' +
                    '<br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/manibook2.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/manibook2.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event9 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">THE ART OF PAINE II</div>' +
                    '</strong></center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/bondbook3.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/bondbook3.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event11 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DAMA\'S HANDBOOK</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/manibook4.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/manibook4.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event13 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">INVITE YOURSELF</div></strong>' +
                    '</center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/manibook3.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/manibook3.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event10 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">EXPENSIVE NECKLACE</div>' +
                    '</strong></center><br><br>',
                );
                if (s.state === 0) {
                  html('<img src="Pics/Stuff/necklace3.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Stuff/necklace3.png">');
                }
                text(' ');
              }
              text(' ');
              if (s.event16 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">INGOT SECRETS</div></strong>' +
                    '</center><br><br>',
                );
                image(s.imgpath + 'Stuff/craftbook1.png');
                text(' ');
              }
              text(' ');
              if (s.event17 === true) {
                html(
                  '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">ARTISAN\'S GUIDE</div></strong>' +
                    '</center><br><br>',
                );
                image(s.imgpath + 'Stuff/craftbook2.png');
                text(' ');
              }
            });
          }
          text(' ');
          if (s.event1 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "A heavy book, bound in red leather, filled with charts, maps, and information about Raana's history from the rise of the two moons up until the borderwars. A popular read for advanced studies in local history.</em>" +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.acabook3 <= 0) {
                  text(' ');
                  if (s.cash >= 280) {
                    html('<center><strong>PRICE:</strong> $280</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($280)</strong></center>');
                  }
                  html(' <strong>Output: 9-16 points</strong><br><br>');
                  if (s.cash >= 280) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event1 = true;
                        s.cash -= 280;
                        s.acabook3 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.acabook3 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 9-16 points</strong><br>' +
                      '<br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            s.event1 = false;
          }
          text(' ');
          if (s.event2 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A book for medium to advanced medicine studies. Contains a rundown on the lymphatic system, chemistry, and various academical subjects.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.chembook2 <= 0) {
                  text(' ');
                  if (s.cash >= 250) {
                    html('<center><strong>PRICE:</strong> $250</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($250)</strong></center>');
                  }
                  html(' <strong>Output: 9-13 points</strong><br><br>');
                  if (s.cash >= 250) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event2 = true;
                        s.cash -= 250;
                        s.chembook2 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.chembook2 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            s.event2 = false;
          }
          text(' ');
          if (s.event3 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A comprehensive book, with two massive chapters about quantum theory and fusion power. Contains everything a real scientist should know about technology, energy, and the building blocks of sub-space.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.techbook1 <= 0) {
                  text(' ');
                  if (s.cash >= 280) {
                    html('<center><strong>PRICE:</strong> $280</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($280)</strong></center>');
                  }
                  html(' <strong>Output: 11-13 points</strong><br><br>');
                  if (s.cash >= 280) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event3 = true;
                        s.cash -= 280;
                        s.techbook1 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.techbook1 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 11-13 points</strong>' +
                      '<br><br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            s.event3 = false;
          }
          text(' ');
          if (s.event4 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'An incredibly detailed book about computer hardware and software: contains everything a techie should know about CPU structures, nano-drives, and peripheral equipment. </em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.techbook2 <= 0) {
                  text(' ');
                  if (s.cash >= 250) {
                    html('<center><strong>PRICE:</strong> $250</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($250)</strong></center>');
                  }
                  html(' <strong>Output: 14-18 points</strong><br><br>');
                  if (s.cash >= 250) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event4 = true;
                        s.cash -= 250;
                        s.techbook2 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.techbook2 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 14-18 points</strong>' +
                      '<br><br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            s.event4 = false;
          }
          text(' ');
          if (s.event5 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "A popular book, offering a quasi-paranormal approach to everything scientific. A must-read for anyone that's even remotely interested in things beyond the ordinary occurrences of life.  </em>" +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.techbook3 <= 0) {
                  text(' ');
                  if (s.cash >= 180) {
                    html('<center><strong>PRICE:</strong> $180</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($180)</strong></center>');
                  }
                  html(' <strong>Output: 12-19 points</strong><br><br>');
                  if (s.cash >= 180) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event5 = true;
                        s.cash -= 180;
                        s.techbook3 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.techbook3 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 12-19 points</strong>' +
                      '<br><br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            s.event5 = false;
          }
          text(' ');
          if (s.event6 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A detailed book that every aspiring doctor should read to get a know-how about current Raanic medicinal technology.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.chembook4 <= 0) {
                  text(' ');
                  if (s.cash >= 750) {
                    html('<center><strong>PRICE:</strong> $750</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($750)</strong></center>');
                  }
                  html(' <strong>Output: 16-21 points</strong><br><br>');
                  if (s.cash >= 750) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event6 = true;
                        s.cash -= 750;
                        s.chembook4 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.chembook4 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 16-21 points</strong>' +
                      '<br><br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            s.event6 = false;
          }
          text(' ');
          if (s.event12 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A massive book detailing the history, theories, and technology behind the quantum gates that made it possible for mankind to explore space. Provides the reader with both Science and Academical advancements.  </em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.techbook4 <= 0) {
                  text(' ');
                  if (s.cash >= 450) {
                    html('<center><strong>PRICE:</strong> $450</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($450)</strong></center>');
                  }
                  html(' <strong>Output: 16-23 points</strong><br><br>');
                  if (s.cash >= 450) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event12 = true;
                        s.cash -= 450;
                        s.techbook4 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.techbook4 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 16-23 points</strong>' +
                      '<br><br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            s.event12 = false;
          }
          text(' ');
          if (s.event7 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A well-known book about master suppression techniques, detailing everything a businessman or slaveowner needs to know when it comes to dominating another person.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.manibook1 <= 0) {
                  text(' ');
                  if (s.cash >= 120) {
                    html('<center><strong>PRICE:</strong> $200</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($120)</strong></center>');
                  }
                  html(' <strong>Output: 12-13 points</strong><br><br>');
                  if (s.cash >= 200) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event7 = true;
                        s.cash -= 200;
                        s.manibook1 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.manibook1 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><br><br><p class="ulvendorown">' +
                      'Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            s.event7 = false;
          }
          text(' ');
          if (s.event8 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A well-written novel, thoroughly discussed, praised, and used as a literary treasure for manipulation and ruler techniques in situations ranging from business to slave management. </em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.manibook2 <= 0) {
                  text(' ');
                  if (s.cash >= 220) {
                    html('<center><strong>PRICE:</strong> $220</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($220)</strong></center>');
                  }
                  html(' <strong>Output: 10-13 points</strong><br><br>');
                  if (s.cash >= 220) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event8 = true;
                        s.cash -= 220;
                        s.manibook2 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.manibook2 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 10-13 points</strong>' +
                      '<br><br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            s.event8 = false;
          }
          text(' ');
          if (s.event13 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  "A well-written book detailing \"The Gregarious Offensive\". TGO is a tactic created by the author himself, Michael Larson, with the sole purpose of gaining a crowd's or a person's attention before melting the counterpart's confidence with classic ruler techniques. </em>" +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.manibook3 <= 0) {
                  text(' ');
                  if (s.cash >= 250) {
                    html('<center><strong>PRICE:</strong> $250</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($250)</strong></center>');
                  }
                  html(' <strong>Output: 14-20 points</strong><br><br>');
                  if (s.cash >= 250) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event13 = true;
                        s.cash -= 250;
                        s.manibook3 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.manibook3 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 14-20 points</strong>' +
                      '<br><br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            delete s.event13;
          }
          text(' ');
          if (s.event14 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A thorough book detailing Raanic plants, basic operational procedures and an index of local diseases and their cures.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.chembook3 <= 0) {
                  text(' ');
                  if (s.cash >= 550) {
                    html('<center><strong>PRICE:</strong> $550</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($550)</strong></center>');
                  }
                  html(' <strong>Output: 15-19 points</strong><br><br>');
                  if (s.cash >= 550) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event14 = true;
                        s.cash -= 550;
                        s.chembook3 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.chembook3 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 15-19 points</strong>' +
                      '<br><br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            delete s.event14;
          }
          text(' ');
          if (s.event15 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'Basic medicine is a great read for novice and intermediate medics - but also a good reference book for skilled doctors.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.chembook1 <= 0) {
                  text(' ');
                  if (s.cash >= 250) {
                    html('<center><strong>PRICE:</strong> $250</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($250)</strong></center>');
                  }
                  html(' <strong>Output: 9-10 points</strong><br><br>');
                  if (s.cash >= 250) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event15 = true;
                        s.cash -= 250;
                        s.chembook1 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.chembook1 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 9-10 points</strong><br>' +
                      '<br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            delete s.event15;
          }
          text(' ');
          if (s.event16 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A basic crafting book that deals with everything from the choice of materials to how a needle should be properly handled when producing leather armors.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.craftbook1 <= 0) {
                  text(' ');
                  if (s.cash >= 350) {
                    html('<center><strong>PRICE:</strong> $350</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($350)</strong></center>');
                  }
                  html(' <strong>Output: 9-15 points</strong><br><br>');
                  if (s.cash >= 350) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event16 = true;
                        s.cash -= 350;
                        s.craftbook1 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.craftbook1 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 9-15 points</strong><br>' +
                      '<br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            delete s.event16;
          }
          text(' ');
          if (s.event17 === true) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'A rare but highly sought after book whose cover is donned with expensive prints. Written specifically for clothing and armor crafters, even though a Blacksmith could benefit from reading it as well. </em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.craftbook2 <= 0) {
                  text(' ');
                  if (s.cash >= 650) {
                    html('<center><strong>PRICE:</strong> $650</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($650)</strong></center>');
                  }
                  html(' <strong>Output: 10-19 points</strong><br><br>');
                  if (s.cash >= 650) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event17 = true;
                        s.cash -= 650;
                        s.craftbook2 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.craftbook2 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 10-19 points</strong>' +
                      '<br><br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            delete s.event17;
          }
          text(' ');
          if (s.event9 === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorinfonew' }, () => {
                el('em', {}, () => {
                  text(
                    'A devious diary. Not for the faint-hearted. One thousand sixty-seven pages long. Written by Molly Paine during her years as a sex-slave onboard the ',
                  );
                  action('Mastersphere', () => {
                    s.history = 3;
                    popup('History');
                  });
                  text('. Absolutely nothing is left out. ');
                });
              });
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.bondbook3 <= 0) {
                  text(' ');
                  if (s.cash >= 500) {
                    html('<center><strong>PRICE:</strong> $500</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($500)</strong></center>');
                  }
                  html(' <strong>Output: 15-17 points</strong><br><br>');
                  if (s.cash >= 500) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event9 = true;
                        s.cash -= 500;
                        s.bondbook3 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.bondbook3 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 15-17 points</strong>' +
                      '<br><br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            s.event9 = false;
          }
          text(' ');
          if (s.event10 === true) {
            t.price = 600;
            if (s.goldprice >= -100) {
              t.price += s.goldprice;
            }
            el('div', { class: 'row' }, () => {
              html(
                '<div class="vendorinfonew"> <em>' +
                  'The perfect wearable for the girl who owns your heart or needs to be cheered up with something extraordinary. Chain and holder are made out of gold.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.removebutt === false) {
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
                  html('<br><br>');
                  if (s.cash >= t.price) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event10 = true;
                        s.cash -= t.price;
                        s.ownnecklace3 += 1;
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
                    goto('Book');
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
                  'An image-heavy handbook from the sadistic and psychotic mastermind Telsior Dama. Telsior died in 2444 and left a household of hundreds of slaves that were sold at record prices.</em>' +
                  ' </div>',
              );
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.manibook4 <= 0) {
                  text(' ');
                  if (s.cash >= 500) {
                    html('<center><strong>PRICE:</strong> $500</center>');
                  } else {
                    html('<center><strong>Insufficient funds ($500)</strong></center>');
                  }
                  html(' <strong>Output: 11-15 points</strong><br><br>');
                  if (s.cash >= 500) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Purchase', 'Book', () => {
                        s.event11 = true;
                        s.cash -= 500;
                        s.manibook4 = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Purchase</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.manibook4 >= 1) {
                  html(
                    '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 11-15 points</strong>' +
                      '<br><br><p class="ulvendorown">Purchase</p>',
                  );
                }
                html('<br><br>');
              });
            });
            s.event11 = false;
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
                link('Practical subjects', 'Book', () => {
                  s.action2 = true;
                  s.action3 = false;
                  s.action4 = false;
                  s.action = 0;
                });
              } else {
                html('<p class="usedpass">Practical subjects</p>');
              }
              text(' ');
              if (s.action3 === false) {
                link('Shelves of domination', 'Book', () => {
                  s.action3 = true;
                  s.action2 = false;
                  s.action4 = false;
                  s.action = 0;
                });
              } else {
                html('<p class="usedpass">Shelves of domination</p>');
              }
              text(' ');
              if (t.novendor !== true) {
                text(' ');
                if (s.action4 === false) {
                  link('Trinkets', 'Book', () => {
                    s.action4 = true;
                    s.action2 = false;
                    s.action3 = false;
                    s.action = 0;
                  });
                } else {
                  html('<p class="usedpass">Trinkets</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.intalk === true) {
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
              if (
                s.disp_book >= -10 &&
                s.saidbondlady !== true &&
                s.quest_book !== 4 &&
                s.quest_book !== 5 &&
                t.novendor !== true
              ) {
                link('Talk to owner', 'Book', () => {
                  s.action2 = false;
                  s.action3 = false;
                  s.action4 = false;
                  s.intalk = true;
                  s.action = 0;
                });
              } else {
                html('<p class="usedpass">Talk to owner</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.intalk === true) {
              text(' ');
              if (s.br2talk !== 4) {
                link('End conversation', 'Book', () => {
                  s.intalk = false;
                  s.mq = 0;
                  s.br1talk = 0;
                  s.br2talk = 0;
                });
              } else {
                html('<p class="usedpass">End conversation</p>');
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
          include('HomeGo');
        });
      });
    });
  });
  s.removebutt = false;
}
