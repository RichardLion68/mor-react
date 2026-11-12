// Migrated from Twine passage "AdLoot" (tags: gray no-transition).
import { action, el, goto, html, image, include, link, linkReplace, random, s, show, t, text } from '../../api';

export const meta = { name: 'AdLoot', tags: ['gray', 'no-transition'] };

export default function p_AdLoot() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.noclick = true;
          t.islooting = true;
          if (s.wploot1 === 0) {
            text(' ');
            s.take = 1;
            text(' ');
            s.wploot1 = -1;
            text(' ');
          }
          if (s.wploot2 === 0) {
            text(' ');
            s.take = 1;
            text(' ');
            s.wploot2 = -1;
            text(' ');
          }
          include('NewSounds');
          s.adloot = true;
          if (s.looted !== true) {
            text(' ');
            if (s.looting === 1) {
              text(' ');
              s.descroll2 = random(1, 5);
              text(' ');
              s.descroll3 = random(5, 15);
              text(' ');
              s.descroll4 = 0;
              text(' ');
              s.wploot1 = 5;
              text(' ');
              s.wploot2 = 0;
              text(' ');
              s.speloot = 2;
              text(' ');
            }
            text(' ');
            if (s.looting === 2) {
              text(' ');
              s.descroll2 = 0;
              text(' ');
              s.descroll3 = random(5, 15);
              text(' ');
              s.descroll4 = 0;
              text(' ');
              s.wploot1 = 5;
              text(' ');
              s.wploot2 = 0;
              text(' ');
              s.speloot = 3;
              text(' ');
            }
            text(' ');
            if (s.looting === 3) {
              text(' ');
              s.descroll2 = random(20, 150);
              text(' ');
              s.descroll3 = random(15, 35);
              text(' ');
              s.descroll4 = 0;
              text(' ');
              s.wploot1 = 8;
              text(' ');
              s.wploot2 = 0;
              text(' ');
            }
            text(' ');
            if (s.looting === 4) {
              text(' ');
              s.descroll2 = random(20, 150);
              text(' ');
              s.descroll3 = random(15, 35);
              text(' ');
              s.descroll4 = 0;
              text(' ');
              s.wploot1 = 0;
              text(' ');
              s.wploot2 = 0;
              text(' ');
              s.speloot = 6;
              text(' ');
            }
            text(' ');
            if (s.looting === 5) {
              text(' ');
              s.descroll2 = random(20, 50);
              text(' ');
              s.descroll3 = random(35, 45);
              text(' ');
              s.descroll4 = 0;
              text(' ');
              s.wploot1 = 3;
              text(' ');
              s.wploot2 = 4;
              text(' ');
              s.speloot = 0;
              text(' ');
            }
            text(' ');
            if (s.looting === 6) {
              text(' ');
              s.descroll2 = random(20, 50);
              text(' ');
              s.descroll3 = random(15, 35);
              text(' ');
              s.descroll4 = 0;
              text(' ');
              s.wploot1 = 2;
              text(' ');
              s.wploot2 = 3;
              text(' ');
              s.speloot = 7;
              text(' ');
            }
            text(' ');
            if (s.looting === 7) {
              text(' ');
              s.descroll2 = random(20, 50);
              text(' ');
              s.descroll3 = random(15, 35);
              text(' ');
              s.descroll4 = 20;
              text(' ');
              s.wploot1 = 2;
              text(' ');
              s.wploot2 = 3;
              text(' ');
              s.speloot = 8;
              text(' ');
            }
            text(' ');
            if (s.looting === 8) {
              text(' ');
              s.descroll2 = random(600, 2500);
              text(' ');
              s.descroll3 = random(15, 35);
              text(' ');
              s.descroll4 = 0;
              text(' ');
              s.wploot1 = 2;
              text(' ');
              s.wploot2 = 2;
              text(' ');
              s.speloot = 9;
              text(' ');
            }
            text(' ');
            if (s.looting === 9) {
              text(' ');
              s.descroll2 = 3000;
              text(' ');
              if (s.diff === 3) {
                s.descroll2 = 750;
              }
              text(' ');
              s.descroll3 = 0;
              text(' ');
              s.descroll4 = 0;
              text(' ');
              s.wploot1 = 9;
              text(' ');
              s.wploot2 = 0;
              text(' ');
              s.speloot = 11;
              text(' ');
            }
            text(' ');
            if (s.looting === 10) {
              text(' ');
              s.descroll2 = 0;
              text(' ');
              s.descroll3 = 5;
              text(' ');
              s.descroll4 = 0;
              text(' ');
              s.wploot1 = 3;
              text(' ');
              s.wploot2 = 0;
              text(' ');
              s.speloot = 12;
              text(' ');
            }
            text(' ');
            if (s.looting === 11) {
              text(' ');
              s.descroll2 = 0;
              text(' ');
              s.descroll3 = 89;
              text(' ');
              s.descroll4 = 0;
              text(' ');
              s.wploot1 = 0;
              text(' ');
              s.wploot2 = 0;
              text(' ');
              s.speloot = 13;
              text(' ');
            }
            text(' ');
            if (s.looting === 12) {
              text(' ');
              s.descroll2 = 0;
              text(' ');
              s.descroll3 = random(15, 35);
              text(' ');
              s.descroll4 = 0;
              text(' ');
              s.wploot1 = 3;
              text(' ');
              s.wploot2 = 0;
              text(' ');
              s.speloot = 0;
              text(' ');
            }
            text(' ');
            if (s.looting === 13) {
              text(' ');
              s.descroll2 = random(200, 550);
              text(' ');
              s.descroll3 = random(15, 35);
              text(' ');
              s.descroll4 = 0;
              text(' ');
              s.wploot1 = 5;
              text(' ');
              s.wploot2 = 0;
              text(' ');
              s.speloot = 14;
              text(' ');
            }
            text(' ');
            s.looted = true;
            text(' ');
          }
          el('div', { class: 'headsign' }, () => {
            if (s.looting === 1) {
              text("KOR'S FACTORY");
            }
            text(' ');
            if (s.looting === 2) {
              text('ATTICUS CELLAR');
            }
            text(' ');
            if (s.looting === 3 || s.looting === 4) {
              text('THE WAREHOUSE');
            }
            text(' ');
            if (s.looting === 5 || s.looting === 6) {
              text("CYKER'S SHIPPING HOLD");
            }
            text(' ');
            if (s.looting === 7) {
              text('STOKKE HILLS BUNKER');
            }
            text(' ');
            if (s.looting === 8) {
              text('WAR BUNKER');
            }
            text(' ');
            if (s.looting === 9) {
              text("BROTHER'S CHEST");
            }
            text(' ');
            if (s.looting === 10) {
              text('TEMPLE OF YIDHRA');
            }
            text(' ');
            if (s.looting === 11) {
              text('MARSTON SWAMPS');
            }
            text(' ');
            if (s.looting === 12 || s.looting === 13) {
              text('AVONMORE ISLAND');
            }
          });
          if (s.looting === 1 || s.looting === 2 || s.looting === 5 || s.looting === 6) {
            text(' You find the following items lying around.  ');
          }
          text(' ');
          if (s.looting === 3) {
            text(
              ' There are at least some interesting stuff lying around - a heavy, hand-forged sledgehammer, a couple of copper wires and a forgotten stash of old silver coins inside a backpack. ',
            );
          }
          text(' ');
          if (s.looting === 4) {
            html(
              " You're able to spot several somewhat-valuable items in here - electrical components, glass vials, and used tendstims that you know you can sell for a couple of dollars at the market.  <br>" +
                '<br>' +
                " There's also that very interesting ledger filled with hand-written charts, maps over Hamilton Square, and other information. ",
            );
          }
          text(' ');
          if (s.looting === 7) {
            text(
              ' You’re able to find some gold-plated cables, a nice-looking piece of art, food rations, and a book dealing with the ',
            );
            linkReplace(
              ' Great Turmoil in the mid-21st century.',
              () => {
                text(
                  ' Great Turmoil in the mid-21th century. An awful incident that effectively ended the fabled years of prosperity and technological wealth on Earth.',
                );
              },
              true,
            );
            text(' ');
            if (s.acabook4 >= 1) {
              html('<br><br><strong>Skill book added!</strong> ');
            }
            text(' ');
          }
          text(' ');
          if (s.looting === 8) {
            html(
              ' The dead man has two 9mm pistols in his holsters, and clutches a bag filled with golden dollars. It looks like his corpse is frozen in a desperate struggle against a robber. <br>' +
                '<br>' +
                " There's also a strange paper with a cipher or a code of some sort, that the man's squeezed into the bag of money right before losing his life. <br>" +
                '<br>',
            );
            if (s.wateryspec3 === 2) {
              html(' <strong><em>Document added to library!</em></strong> ');
            }
            text(' ');
          }
          text(' ');
          if (s.looting === 9) {
            text(" It's like looking through a window into your blissful childhood");
            if (s.masterage >= 40) {
              text(', so many years ago');
            } else {
              text(', back when you knew nothing of the harsh realities waiting for the young boy you once were');
            }
            html(
              '. <br><br>' +
                " Wrapped carefully inside one of your father's soft cotton shirts rests his famous revolver. A genuine <strong>" +
                'Colt .45 Peacemaker</strong>' +
                ', brought to Raana by your ancestors and safeguarded by each generation for centuries. Its value is beyond measure. ',
            );
            if (s.ownbrobook2 >= 1) {
              html('<br><br><strong><em>Book (The Great House) added to library!</em></strong> ');
            }
            text(' ');
          }
          text(' ');
          if (s.looting === 10) {
            text(
              " There are some interesting items tucked away in a satchel next to the decomposing heap of flesh. There's also a shotgun lying next to its side, and the floor around the body is strewn with used shotgun shells. ",
            );
          }
          text(' ');
          if (s.looting === 11) {
            text(' ');
            if (s.readnotes === undefined) {
              text(' The metal case contains a strange injector of some sort, with an included note. ');
            } else {
              html(
                '<br><center><strong>Mindmancer Version 0.7.4</strong></center><br><div class="padd20side"> <em>' +
                  ' This is a refined example of our latest research. Leaves no physical side-effects, only the unavoidable state of lowered IQ and cognitive dysfunction. <br>' +
                  '<br>' +
                  " Apply this to one of your test subjects and watch how she'll turn docile and obedient almost instantly. The effect is permanent.  <br>" +
                  '<br>' +
                  ' Our test subjects at the Derric Research facility show nothing of the vegetative states in version 0.5 and below. Intellectual function is intact for social interactions. Do not apply to subjects who work (or are planned for work) in administrative chores.  </em>' +
                  ' </div>',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.looting === 12) {
            text(
              " In addition to the shotgun, you're also able to find parts of a portable music player, some metal shards and a couple other stuff that you know you'll be able to sell at the market or scrap for valuables. ",
            );
            s.action11 = true;
            text(' ');
          }
          text(' ');
          if (s.looting === 13) {
            text(' ');
            if (s.oldone3 === undefined) {
              text(' There\'s particulary one book of interest that reads "Diary of Joseph Winton." ');
            } else {
              html(' <strong><em>Book (DIARY OF JOSEPH WINTON) added to Library!</em></strong> ');
            }
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          html('<div class="headsign">AVAILABLE LOOT</div><br><br>');
          el('div', { class: 'wlootholder' }, () => {
            el('div', { class: 'row' }, () => {
              include('Wp1Loot');
              text(' ');
              include('Wp2Loot');
              text(' ');
              include('SpeLoot');
            });
          });
          s.descroll = 0;
          html('<br><br><br><br><br><br>');
          el('div', { class: 'padd20left padd20right' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholder center' }, () => {
                if (s.descroll3 >= 1) {
                  el('div', { class: 'zoom' }, () => {
                    if (s.state === 0) {
                      text(' ');
                      action(
                        () => {
                          html('<img src="Pics/Stuff/Materials/swag.png">');
                        },
                        () => {
                          text(' \t');
                          goto('AdLoot');
                          text(' \t');
                          s.swag += s.descroll3;
                          text(' \t');
                          s.descroll3 = 0;
                          text(' \t');
                          s.take = 4;
                          text(' ');
                        },
                      );
                      text(' ');
                    }
                    text(' ');
                    if (s.state === 1) {
                      text(' ');
                      action(
                        () => {
                          html('<img src="Pics/Stuff/Materials/swag.png">');
                        },
                        () => {
                          text(' \t');
                          goto('AdLoot');
                          text(' \t');
                          s.swag += s.descroll3;
                          text(' \t');
                          s.descroll3 = 0;
                          text(' \t\t');
                          s.take = 4;
                          text(' ');
                        },
                      );
                      text(' ');
                    }
                  });
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>MERCHANDISE</strong><br>');
                      show(s.descroll3, '$descroll3');
                      text(' units ');
                    });
                  });
                } else {
                  el('div', { class: 'opac' }, () => {
                    if (s.state === 0) {
                      html('<img src="Pics/Stuff/Materials/swag.png">');
                    } else {
                      html('<img src="Pics/Stuff/Materials/swag.png">');
                    }
                    html(
                      '<div class="tex12px future"> <center> <strong>MERCHANDISE</strong><br> 0 units </center> </div>',
                    );
                  });
                }
              });
              el('div', { class: 'resholder center' }, () => {
                if (s.descroll4 >= 1) {
                  el('div', { class: 'zoom' }, () => {
                    if (s.state === 0) {
                      text(' ');
                      action(
                        () => {
                          html('<img src="Pics/Stuff/Materials/foodration.png">');
                        },
                        () => {
                          text(' \t');
                          goto('AdLoot');
                          text(' \t');
                          s.foodstuff += s.descroll4;
                          text(' \t');
                          s.descroll4 = 0;
                          text(' \t\t');
                          s.take = 2;
                          text(' ');
                        },
                      );
                      text(' ');
                    }
                    text(' ');
                    if (s.state === 1) {
                      text(' ');
                      action(
                        () => {
                          html('<img src="Pics/Stuff/Materials/foodration.png">');
                        },
                        () => {
                          text(' \t');
                          goto('AdLoot');
                          text(' \t');
                          s.foodstuff += s.descroll4;
                          text(' \t');
                          s.descroll4 = 0;
                          text(' \t\t');
                          s.take = 2;
                          text(' ');
                        },
                      );
                      text(' ');
                    }
                  });
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>FOOD RATIONS</strong><br>');
                      show(s.descroll4, '$descroll4');
                      text(' units ');
                    });
                  });
                } else {
                  el('div', { class: 'opac' }, () => {
                    if (s.state === 0) {
                      html('<img src="Pics/Stuff/Materials/foodration.png">');
                    } else {
                      html('<img src="Pics/Stuff/Materials/foodration.png">');
                    }
                    html(
                      '<div class="tex12px future"> <center> <strong>FOOD RATIONS</strong><br> 0 units </center> </div>',
                    );
                  });
                }
              });
              el('div', { class: 'resholder center' }, () => {
                if (s.descroll2 >= 1) {
                  el('div', { class: 'zoom' }, () => {
                    if (s.state === 0) {
                      text(' ');
                      action(
                        () => {
                          html('<img src="Pics/Stuff/Materials/cash.png">');
                        },
                        () => {
                          text(' \t');
                          goto('AdLoot');
                          text(' \t');
                          s.cash += s.descroll2;
                          text(' \t');
                          s.descroll2 = 0;
                          text(' \t\t');
                          s.take = 5;
                          text(' ');
                        },
                      );
                      text(' ');
                    }
                    text(' ');
                    if (s.state === 1) {
                      text(' ');
                      action(
                        () => {
                          html('<img src="Pics/Stuff/Materials/cash.png">');
                        },
                        () => {
                          text(' \t');
                          goto('AdLoot');
                          text(' \t');
                          s.cash += s.descroll2;
                          text(' \t');
                          s.descroll2 = 0;
                          text(' \t\t');
                          s.take = 5;
                          text(' ');
                        },
                      );
                      text(' ');
                    }
                  });
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>CASH</strong><br>');
                      show(s.descroll2, '$descroll2');
                      text(' $ ');
                    });
                  });
                } else {
                  el('div', { class: 'opac' }, () => {
                    if (s.state === 0) {
                      html('<img src="Pics/Stuff/Materials/cash.png">');
                    } else {
                      html('<img src="Pics/Stuff/Materials/cash.png">');
                    }
                    html('<div class="tex12px future"> <center> <strong>CASH</strong><br> 0 $ </center> </div>');
                  });
                }
              });
            });
            html('<br><br>');
            el('center', {}, () => {
              if (s.descroll2 >= 1 || s.descroll3 >= 1 || s.descroll4 >= 1) {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Butt/lootall.png');
                    },
                    () => {
                      text(' ');
                      goto('AdLoot');
                      text(' \t');
                      if (s.descroll2 >= 1) {
                        s.cash += s.descroll2;
                      }
                      text(' \t');
                      if (s.descroll4 >= 1) {
                        s.foodstuff += s.descroll4;
                      }
                      text(' \t');
                      if (s.descroll3 >= 1) {
                        s.swag += s.descroll3;
                      }
                      text(' \t');
                      s.descroll2 = 0;
                      text(' \t');
                      s.descroll3 = 0;
                      text(' \t');
                      s.descroll4 = 0;
                      text(' ');
                      s.noclick = true;
                      text(' ');
                      s.take = 1;
                      text(' ');
                    },
                  );
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/lootall.png');
                });
              }
            });
          });
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.looting === 1) {
              link('Back', 'Scaving', () => {
                s.looted = false;
                s.action3 = true;
              });
            }
            text(' ');
            if (s.looting === 2 && s.speloot === 0) {
              link('Back', 'QuestRoom', () => {
                s.looted = false;
              });
            }
            text(' ');
            if (s.looting === 3) {
              link('Back', 'QuestRoom', () => {
                s.looted = false;
              });
            }
            text(' ');
            if (s.looting === 4 && s.ownledger >= 1) {
              link('Back', 'QuestRoom', () => {
                s.looted = false;
              });
            }
            text(' ');
            if (s.looting === 5) {
              link('Back', 'QuestRoom', () => {
                s.looted = false;
              });
            }
            text(' ');
            if (s.looting === 6 && s.ownclothing >= 1) {
              link('Back', 'QuestRoom', () => {
                s.looted = false;
              });
            }
            text(' ');
            if (s.looting === 7) {
              link('Back', 'Scaving', () => {
                s.looted = false;
              });
            }
            text(' ');
            if (s.looting === 8 && s.wateryspec3 === 2) {
              link('Back', 'Scaving', () => {
                s.looted = false;
              });
            }
            text(' ');
            if (s.looting === 9 && s.ownrevolver >= 1 && s.ownbrobook2 === 1) {
              link('Back', 'Scaving', () => {
                s.looted = false;
                s.quest_bro = 4;
              });
            }
            text(' ');
            if (s.looting === 10 && s.quest_yid === 3) {
              link('Back', 'Scaving', () => {
                s.looted = false;
                s.action4 = true;
              });
            }
            text(' ');
            if (s.looting === 11 && s.readnotes === undefined) {
              text(' ');
              link('Read notes', 'AdLoot', () => {
                s.readnotes = true;
              });
              text(' ');
            }
            text(' ');
            if (s.looting === 11 && s.readnotes === true) {
              text(' ');
              link('Return', 'Marston');
              text(' ');
            }
            text(' ');
            if (s.looting === 12) {
              text(' ');
              link('Return', 'QuestRoom');
              text(' ');
            }
            text(' ');
            if (s.oldone3 === 1) {
              text(' ');
              if (s.looting === 13) {
                text(' ');
                link('Return', 'QuestRoom');
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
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
        html('<div class="alt6b"> </div>');
      });
    });
  });
  delete s.readnotes;
}
