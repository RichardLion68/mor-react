// Migrated from Twine passage "Religion" (tags: nobr no-transition gray).
import { action, el, goto, html, image, include, link, popup, s, setup, show, t, text } from '../../api';

export const meta = { name: 'Religion', tags: ['nobr', 'no-transition', 'gray'] };

export default function p_Religion() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      setup.raanaEnsureMaster();
      if (setup.raanaMasterReligionLock() !== null) {
        t.nocon = true;
      }
      setup.raanaEnsureLoyalty();
      if (
        s.mctraitgod === 100 ||
        s.mctraitviking === 100 ||
        s.mctraitiron >= 1 ||
        s.mctrait_cathleader >= 100 ||
        s.quest_aeslevel >= 1
      ) {
        t.nocon = true;
      }
      if (s.convertc === 99) {
        delete s.convert;
        delete s.convertc;
      }
      if (s.convertc >= 0 && s.mcrel.faith >= 2) {
        s.masterwill -= 3;
        text(' ');
        if (s.ownshrine === 1) {
          s.cash += 250;
        }
        if (s.ownshrine === 2) {
          s.cash += 1050;
        }
        if (s.ownshrine === 3) {
          s.cash += 2000;
        }
        text(' ');
        if (s.ownshrine === 4) {
          s.cash += 7000;
        }
        s.ownshrine = 0;
      }
      if (s.convertc === 0) {
        text(' ');
        if (s.mcrel.faith === 2 && s.faction.moon.standing >= 20) {
          s.faction.moon.standing -= 12;
        }
        text(' ');
        if (s.mcrel.faith === 5 && s.faction.christian.standing >= 10) {
          s.faction.christian.standing -= 4;
        }
        text(' ');
        if (s.mcrel.faith === 6 && s.faction.elder.standing >= 20) {
          s.faction.elder.standing -= 12;
        }
        text(' ');
        if (s.mcrel.faith === 8 && s.faction.muslim.standing >= 20) {
          s.faction.muslim.standing -= 12;
        }
        text(' ');
        if (s.mcrel.faith === 4 && s.faction.viking.standing >= 20) {
          s.faction.viking.standing -= 8;
        }
        text(' ');
        s.mcrel = { faith: 0, devotion: 0, faithn: 'Atheism' };
        text(' ');
      }
      if (s.convertc === 2) {
        text(' ');
        if (s.mcrel.faith === 4 && s.faction.viking.standing >= 20) {
          s.faction.viking.standing -= 8;
        }
        text(' ');
        if (s.mcrel.faith === 5 && s.faction.christian.standing >= 0) {
          s.faction.christian.standing -= 8;
          if (s.faction.christian.standing < 0) {
            s.faction.christian.standing = 0;
          }
        }
        text(' ');
        if (s.mcrel.faith === 6 && s.faction.elder.standing >= 20) {
          s.faction.elder.standing -= 12;
        }
        text(' ');
        if (s.mcrel.faith === 8 && s.faction.muslim.standing >= 20) {
          s.faction.muslim.standing -= 12;
        }
        text(' ');
        s.mcrel = { faith: 2, devotion: 0, faithn: 'The Two Moons' };
        text(' ');
      }
      if (s.convertc === 4) {
        text(' ');
        if (s.mcrel.faith === 2 && s.faction.moon.standing >= 20) {
          s.faction.moon.standing -= 12;
        }
        text(' ');
        if (s.mcrel.faith === 5 && s.faction.christian.standing >= 10) {
          s.faction.christian.standing -= 6;
        }
        text(' ');
        if (s.mcrel.faith === 6 && s.faction.elder.standing >= 20) {
          s.faction.elder.standing -= 12;
        }
        text(' ');
        if (s.mcrel.faith === 8 && s.faction.muslim.standing >= 20) {
          s.faction.muslim.standing -= 12;
        }
        text(' ');
        s.mcrel = { faith: 4, devotion: 0, faithn: 'Aesir' };
        text(' ');
        s.rel4 = true;
        text(' ');
        s.epic = true;
        text(' ');
      }
      if (s.convertc === 5) {
        text(' ');
        if (s.mcrel.faith === 2 && s.faction.moon.standing >= 20) {
          s.faction.moon.standing -= 12;
        }
        text(' ');
        if (s.mcrel.faith === 4 && s.faction.viking.standing >= 20) {
          s.faction.viking.standing -= 8;
        }
        text(' ');
        if (s.mcrel.faith === 6 && s.faction.elder.standing >= 20) {
          s.faction.elder.standing -= 12;
        }
        text(' ');
        if (s.mcrel.faith === 8 && s.faction.muslim.standing >= 20) {
          s.faction.muslim.standing -= 12;
        }
        text(' ');
        s.mcrel = { faith: 5, devotion: 0, faithn: 'Christianity' };
        text(' ');
        s.rel5 = true;
        text(' ');
        s.epic = true;
        text(' ');
      }
      if (s.convertc === 6) {
        text(' ');
        if (s.mcrel.faith === 2 && s.faction.moon.standing >= 20) {
          s.faction.moon.standing -= 12;
        }
        text(' ');
        if (s.mcrel.faith === 5 && s.faction.christian.standing >= 10) {
          s.faction.christian.standing -= 4;
        }
        text(' ');
        if (s.mcrel.faith === 4 && s.faction.viking.standing >= 20) {
          s.faction.viking.standing -= 8;
        }
        text(' ');
        if (s.mcrel.faith === 8 && s.faction.muslim.standing >= 20) {
          s.faction.muslim.standing -= 12;
        }
        text(' ');
        s.mcrel = { faith: 6, devotion: 0, faithn: 'Cult of the Elder' };
        text(' ');
      }
      if (s.convertc === 8) {
        text(' ');
        if (s.mcrel.faith === 2 && s.faction.moon.standing >= 20) {
          s.faction.moon.standing -= 12;
        }
        text(' ');
        if (s.mcrel.faith === 5 && s.faction.christian.standing >= 10) {
          s.faction.christian.standing -= 4;
        }
        text(' ');
        if (s.mcrel.faith === 6 && s.faction.elder.standing >= 20) {
          s.faction.elder.standing -= 12;
        }
        text(' ');
        if (s.mcrel.faith === 4 && s.faction.viking.standing >= 20) {
          s.faction.viking.standing -= 8;
        }
        text(' ');
        s.mcrel = { faith: 8, devotion: 0, faithn: 'Muslim' };
        text(' ');
        s.rel8 = true;
        text(' ');
        s.epic = true;
        text(' ');
      }
      if (s.convertc >= 0) {
        delete s.convertc;
        delete s.convert;
      }
      if (s.mcrel === undefined) {
        text(' ');
        s.mcrel = { faith: 0, devotion: 20, extra: 0, faithn: 'Atheism' };
        text(' ');
      }
      if (s.mcrel.devotion <= 4) {
        t.rank = 'Commoner';
        t.rank2 = 0;
      }
      if (s.mcrel.devotion >= 5 && s.mcrel.devotion <= 24) {
        t.rank = 'Neophyte';
        t.rank2 = 1;
      }
      if (s.mcrel.devotion >= 25 && s.mcrel.devotion <= 49) {
        t.rank = 'Acolyte';
        t.rank2 = 2;
      }
      if (s.mcrel.devotion >= 50 && s.mcrel.devotion <= 99) {
        t.rank = 'Devotee';
        t.rank2 = 3;
      }
      if (s.mcrel.devotion >= 100) {
        t.rank = 'Preacher';
        t.rank2 = 4;
      }
      el('div', { class: 'row' }, () => {
        el('div', { class: 'introleft' }, () => {
          html('<div class="paddstory2"><div class="headsign">Religion</div></div>');
          if (s.convert === undefined) {
            el('div', { class: 'row' }, () => {
              if (s.mcrel.faith <= 1) {
                el('div', { class: 'relholder center padd10top slup' }, () => {
                  el('div', { class: 'relinfo lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        s.tutorial = 221;
                        s.reli = 1;
                        popup('QuestTexts');
                      },
                      undefined,
                      { noImageClass: true },
                    );
                  });
                  image(s.imgpath + 'ch/rel1.png');
                  html(' <strong>ATHEISM</strong><div class="tex7px"><br></div><div class="green">ACTIVE!</div>');
                });
              } else {
                el('div', { class: 'relholder center padd10top' }, () => {
                  el('div', { class: 'relinfo lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        s.tutorial = 221;
                        s.reli = 1;
                        popup('QuestTexts');
                      },
                      undefined,
                      { noImageClass: true },
                    );
                  });
                  image(s.imgpath + 'ch/rel1.png');
                  html(' <strong>ATHEISM</strong><div class="tex5px"><br></div>');
                  el('div', { class: 'ulsmall' }, () => {
                    if (t.nocon !== true) {
                      text(' ');
                      link('Convert', 'Religion', () => {
                        s.convert = 0;
                      });
                      text(' ');
                    }
                  });
                });
              }
              text(' ');
              if (s.mcrel.faith === 2) {
                el('div', { class: 'relholder center padd10top slup' }, () => {
                  el('div', { class: 'relinfo lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        s.tutorial = 221;
                        s.reli = 2;
                        popup('QuestTexts');
                      },
                      undefined,
                      { noImageClass: true },
                    );
                  });
                  image(s.imgpath + 'ch/rel2.png');
                  html(' <strong>THE TWO MOONS</strong><div class="tex7px"><br></div><div class="green">ACTIVE!</div>');
                });
              } else {
                el('div', { class: 'relholder center padd10top' }, () => {
                  el('div', { class: 'relinfo lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        s.tutorial = 221;
                        s.reli = 2;
                        popup('QuestTexts');
                      },
                      undefined,
                      { noImageClass: true },
                    );
                  });
                  image(s.imgpath + 'ch/rel2.png');
                  html(' <strong>THE TWO MOONS</strong><div class="tex5px"><br></div>');
                  el('div', { class: 'ulsmall' }, () => {
                    if (t.nocon !== true) {
                      text(' ');
                      link('Convert', 'Religion', () => {
                        s.convert = 2;
                      });
                      text(' ');
                    }
                  });
                });
              }
            });
            html('<br>');
            el('div', { class: 'row' }, () => {
              if (s.mcrel.faith === 4) {
                el('div', { class: 'relholder center padd10top slup' }, () => {
                  el('div', { class: 'relinfo lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        s.tutorial = 221;
                        s.reli = 4;
                        popup('QuestTexts');
                      },
                      undefined,
                      { noImageClass: true },
                    );
                  });
                  image(s.imgpath + 'ch/rel4.png');
                  html(' <strong>AESIR</strong><div class="tex7px"><br></div><div class="green">ACTIVE!</div>');
                });
              } else {
                el('div', { class: 'relholder center padd10top' }, () => {
                  el('div', { class: 'relinfo lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        s.tutorial = 221;
                        s.reli = 4;
                        popup('QuestTexts');
                      },
                      undefined,
                      { noImageClass: true },
                    );
                  });
                  image(s.imgpath + 'ch/rel4.png');
                  html(' <strong>AESIR</strong><div class="tex5px"><br></div>');
                  el('div', { class: 'ulsmall' }, () => {
                    if (t.nocon !== true) {
                      text(' ');
                      link('Convert', 'Religion', () => {
                        s.convert = 4;
                      });
                      text(' ');
                    }
                  });
                });
              }
              text(' ');
              if (s.mcrel.faith === 5) {
                el('div', { class: 'relholder center padd10top slup' }, () => {
                  el('div', { class: 'relinfo lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        s.tutorial = 221;
                        s.reli = 5;
                        popup('QuestTexts');
                      },
                      undefined,
                      { noImageClass: true },
                    );
                  });
                  image(s.imgpath + 'ch/rel5.png');
                  html(' <strong>CHRISTIANITY</strong><div class="tex7px"><br></div><div class="green">ACTIVE!</div>');
                });
              } else {
                el('div', { class: 'relholder center padd10top' }, () => {
                  el('div', { class: 'relinfo lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        s.tutorial = 221;
                        s.reli = 5;
                        popup('QuestTexts');
                      },
                      undefined,
                      { noImageClass: true },
                    );
                  });
                  image(s.imgpath + 'ch/rel5.png');
                  html(' <strong>CHRISTIANITY</strong><div class="tex5px"><br></div>');
                  el('div', { class: 'ulsmall' }, () => {
                    if (t.nocon !== true) {
                      text(' ');
                      link('Convert', 'Religion', () => {
                        s.convert = 5;
                      });
                      text(' ');
                    }
                  });
                });
              }
            });
            html('<br>');
            el('div', { class: 'row' }, () => {
              if (s.mcrel.faith === 6) {
                el('div', { class: 'relholder center padd10top slup' }, () => {
                  el('div', { class: 'relinfo lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        s.tutorial = 221;
                        s.reli = 6;
                        popup('QuestTexts');
                      },
                      undefined,
                      { noImageClass: true },
                    );
                  });
                  image(s.imgpath + 'ch/rel6.png');
                  html(
                    ' <strong>CULT OF THE ELDER</strong><div class="tex7px"><br></div><div class="green">ACTIVE!</div>',
                  );
                });
              } else {
                el('div', { class: 'relholder center padd10top' }, () => {
                  el('div', { class: 'relinfo lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        s.tutorial = 221;
                        s.reli = 6;
                        popup('QuestTexts');
                      },
                      undefined,
                      { noImageClass: true },
                    );
                  });
                  image(s.imgpath + 'ch/rel6.png');
                  html(' <strong>CULT OF THE ELDER</strong><div class="tex5px"><br></div>');
                  el('div', { class: 'ulsmall' }, () => {
                    if (t.nocon !== true) {
                      text(' ');
                      link('Convert', 'Religion', () => {
                        s.convert = 6;
                      });
                      text(' ');
                    }
                  });
                });
              }
              text(' ');
              if (s.mcrel.faith === 8) {
                el('div', { class: 'relholder center padd10top slup' }, () => {
                  el('div', { class: 'relinfo lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        s.tutorial = 221;
                        s.reli = 8;
                        popup('QuestTexts');
                      },
                      undefined,
                      { noImageClass: true },
                    );
                  });
                  image(s.imgpath + 'ch/rel8.png');
                  html(' <strong>ISLAM</strong><div class="tex7px"><br></div><div class="green">ACTIVE!</div>');
                });
              } else {
                el('div', { class: 'relholder center padd10top' }, () => {
                  el('div', { class: 'relinfo lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        s.tutorial = 221;
                        s.reli = 8;
                        popup('QuestTexts');
                      },
                      undefined,
                      { noImageClass: true },
                    );
                  });
                  image(s.imgpath + 'ch/rel8.png');
                  html(' <strong>ISLAM</strong><div class="tex5px"><br></div>');
                  el('div', { class: 'ulsmall' }, () => {
                    if (t.nocon !== true) {
                      text(' ');
                      link('Convert', 'Religion', () => {
                        s.convert = 8;
                      });
                      text(' ');
                    }
                  });
                });
              }
            });
          } else {
            html('<br><br>');
            el('div', { class: 'tex17px' }, () => {
              el('center', {}, () => {
                html('<div class="red">NOTE!</div><br><br>');
                el('strong', {}, () => {
                  text('Converting to the  ');
                  if (s.convert === 0) {
                    text('Atheist');
                  }
                  text(' ');
                  if (s.convert === 2) {
                    text('Moon');
                    t.christbad = true;
                  }
                  text(' ');
                  if (s.convert === 4) {
                    text('Aesir');
                  }
                  text(' ');
                  if (s.convert === 5) {
                    text('Christian');
                  }
                  text(' ');
                  if (s.convert === 6) {
                    text('cultist');
                  }
                  text(' ');
                  if (s.convert === 8) {
                    text('Muslim');
                  }
                  html(' faith instantly removes all <br>accumulated Devotion (');
                  show(s.mcrel.faithn, '$mcrel.faithn');
                  text(')! ');
                  if (s.mcrel.faith >= 2) {
                    html('<br><br>Your WILLPOWER will also decrease by three points!');
                  }
                  text(' ');
                  if (s.ownshrine >= 1) {
                    html(
                      '<br><br>Your current shrine will be dismantled and returned to your Inventory as Cash (50%).',
                    );
                  }
                  text(' ');
                });
                html('<br><br>');
                el('em', {}, () => {
                  el('strong', {}, () => {
                    text(' ');
                    if (s.mcrel.faith === 2 && s.faction.moon.standing >= 20) {
                      text(' Converting will also decrease your Standing (-12) with The Two Moons! ');
                    }
                    text(' ');
                    if (s.mcrel.faith === 4 && s.faction.viking.standing >= 20) {
                      text(
                        ' Leaving the faith of the true gods will also decrease your Standing (-8) with the Aesir community! ',
                      );
                    }
                    text(' ');
                    if (s.mcrel.faith === 5 && s.faction.christian.standing >= 20) {
                      text(' Converting to a pagan religion will also decrease your Standing (-');
                      if (t.christbad === true) {
                        text('8');
                      } else {
                        text('4');
                      }
                      text(') with The Catholic Church! ');
                    }
                    text(' ');
                    if (s.mcrel.faith === 6 && s.faction.elder.standing >= 20) {
                      text(' Converting will also decrease your Standing (-12) with The Cult of The Elder! ');
                    }
                    text(' ');
                    if (s.mcrel.faith === 8 && s.faction.muslim.standing >= 20) {
                      text(
                        ' Infidel! Becoming a Kafir will also decrease your Standing (-12) with Islamic community! ',
                      );
                    }
                    text(' ');
                  });
                });
              });
            });
            el('div', { class: 'lowbottom' }, () => {
              el('div', { class: 'row ulsmall' }, () => {
                link('PRoceed', 'Religion', () => {
                  s.convertc = s.convert;
                });
                text(' ');
                link('cancel', 'Religion', () => {
                  s.convertc = 99;
                });
              });
            });
          }
          text(' ');
          if (s.convert === undefined) {
            el('div', { class: 'lowbottom' }, () => {
              el('center', {}, () => {
                el('div', { class: 'ulsmall' }, () => {
                  action('Return', () => {
                    text(' ');
                    goto('Home');
                    text(' ');
                  });
                });
              });
            });
          }
        });
        el('div', { class: 'introleft' }, () => {
          el('div', { class: 'headsign' }, () => {
            show(s.mcrel.faithn, '$mcrel.faithn');
          });
          el('div', { class: 'eventpollpic' }, () => {
            if (s.mcrel.faith <= 1) {
              text(' ');
              image(s.imgpath + 'ch/rel1.jpg');
              text(' ');
            }
            text(' ');
            if (s.mcrel.faith === 2 || s.mcrel.faith === 3) {
              text(' ');
              image(s.imgpath + 'ch/rel2.jpg');
              text(' ');
            }
            text(' ');
            if (s.mcrel.faith === 4) {
              text(' ');
              image(s.imgpath + 'ch/rel4.jpg');
              text(' ');
            }
            text(' ');
            if (s.mcrel.faith === 5) {
              text(' ');
              image(s.imgpath + 'ch/rel5.jpg');
              text(' ');
            }
            text(' ');
            if (s.mcrel.faith === 6) {
              text(' ');
              image(s.imgpath + 'ch/rel6.jpg');
              text(' ');
            }
            text(' ');
            if (s.mcrel.faith === 8) {
              text(' ');
              image(s.imgpath + 'ch/rel8.jpg');
              text(' ');
            }
          });
          html('<br>');
          if (s.mcrel.faith <= 1) {
            html(
              '<div class="tex13px"> "<em>' +
                'We are all gods creating our own destiny, following a fixed ruleset determined by the natural forces of the Universe.</em>' +
                '"<br><div class="tex5px"><br></div> <strong>' +
                '- Professor Biddlecombe, Whitehaven Academy 2331.</strong> </div><br><div class="tex2px"><br></div>' +
                '<strong>Current Devotion benefits:</strong> ',
            );
            if (t.rank2 <= 3) {
              html('<li>None.</li>');
            }
            text(' ');
            if (t.rank2 >= 4) {
              html('<li>Daily WILLPOWER increase chance (10%) up to a Maximum of 100.</li>');
            }
            text(' ');
          }
          text(' ');
          if (s.mcrel.faith === 2 || s.mcrel.faith === 3) {
            html(
              '<div class="tex13px"> "<em>' +
                "They keep Raana in balance by holding our sacred planet in their hands. They cradle and protect us while we're floating through the Univerise in eternal bliss. </em>" +
                '"<br><div class="tex5px"><br></div> <strong>- Father Camden, Redhaven Moon temple.</strong> </div>' +
                '<br><div class="tex2px"><br></div><strong>Current Devotion benefits:</strong> ',
            );
            if (t.rank2 <= 1) {
              html('<li>None.</li>');
            }
            text(' ');
            if (t.rank2 === 2) {
              html('<li>+2 Influence per day.</li><li>+5 Persuasion/Charm bonus (same faith).</li>');
            }
            text(' ');
            if (t.rank2 === 3) {
              html(
                '<li>+5 Influence per day.</li><li>-5$/daily tax.</li><li>' +
                  '+10 Persuasion/Charm bonus (same faith).</li>',
              );
            }
            text(' ');
            if (t.rank2 === 4) {
              html(
                '<li>+15 Influence per day.</li><li>Relieved from tax.</li><li>' +
                  '+25 Persuasion/Charm bonus with other followers.</li><li>' +
                  'Can convert slaves and NPCs to your faith.</li>',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.mcrel.faith === 4) {
            html(
              '<div class="tex13px"> "<em>' +
                "Bor's son, Odin, great Allfather! Take this sacrifice! I hereby devote myself to the quest for knowledge and to bring honor to the great Asa clan of Raana.</em>" +
                '"<br><div class="tex5px"><br></div> <strong>' +
                '- Birger Bonde, first high-priest of Odensborg, Watery Eyes 2299.</strong> </div><br>' +
                '<div class="tex2px"><br></div><strong>Current Devotion benefits:</strong> ',
            );
            if (t.rank2 <= 1) {
              html('<li>None.</li>');
            }
            text(' ');
            if (t.rank2 === 2) {
              html(
                '<li>-2 Influence per day (down to a minimum of 600).</li><li>+5 combat damage.</li><li>' +
                  '+5 Persuasion/Charm bonus (same faith).</li>',
              );
            }
            text(' ');
            if (t.rank2 === 3) {
              html(
                '<li>-5 Influence per day (down to a minimum of 600).</li><li>+8 combat damage.</li><li>' +
                  '+10 Persuasion/Charm bonus (same faith).</li>',
              );
            }
            text(' ');
            if (t.rank2 === 4) {
              html(
                '<li>-15 Influence per day (down to a minimum of 600).</li><li>+10 combat damage.</li><li>' +
                  '+25 Persuasion/Charm bonus (same faith).</li>',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.mcrel.faith === 5) {
            html(
              '<div class="tex13px"> "<em>' +
                'The LORD opened his sacred passageways so that his word could be spread across the stars. We stand at a crucial time, my children. This is the ultimate test for his followers. But rest assured. Jesus Christ will be victorious in the end. </em>' +
                '"<br><div class="tex5px"><br></div> <strong>' +
                '- Father Stoorm, pre-Moon Crystal Hills cathedral, 2303.</strong> </div><br><div class="tex2px"><br>' +
                '</div><strong>Current Devotion benefits:</strong> ',
            );
            if (t.rank2 <= 1) {
              html('<li>None.</li>');
            }
            text(' ');
            if (t.rank2 === 2) {
              html('<li>+3 Stamina points recovered per day.</li><li>+15 Persuasion/Charm bonus (same faith).</li>');
            }
            text(' ');
            if (t.rank2 === 3) {
              html('<li>+5 Stamina points recovered per day.</li><li>+25 Persuasion/Charm bonus (same faith).</li>');
            }
            text(' ');
            if (t.rank2 === 4) {
              html('<li>+8 Stamina points recovered per day.</li><li>+40 Persuasion/Charm bonus (same faith).</li>');
            }
            text(' ');
          }
          text(' ');
          if (s.mcrel.faith === 6) {
            html(
              '<div class="tex13px"> "<em>' +
                "After travelling through the galaxy for many eons, The Great Eye has chosen Raana as its home. We are the gardeners of this world, pruning it into perfection as The Eye's powers work through us.</em>" +
                '"<br><div class="tex5px"><br></div> <strong>' +
                '- High priest Danari, Ebony temple, New Eden, 2409.</strong> </div><br><div class="tex2px"><br>' +
                '</div><strong>Current Devotion benefits:</strong> ',
            );
            if (t.rank2 <= 1) {
              html('<li>No Stamina drain (storms/heatwaves).</li>');
            }
            text(' ');
            if (t.rank2 === 2) {
              html('<li>No Stamina drain (storms/heatwaves).</li><li>+5 Survival chance boost (hunting/fishing).</li>');
            }
            text(' ');
            if (t.rank2 === 3) {
              html(
                '<li>No Stamina drain (storms/heatwaves).</li><li>+15 Survival chance boost (hunting/fishing).</li>' +
                  '<li>+10 Persuasion/Charm bonus (same faith).</li>',
              );
            }
            text(' ');
            if (t.rank2 === 4) {
              html(
                '<li>No Stamina drain (storms/heatwaves).</li><li>+25 Survival chance boost (hunting/fishing).</li>' +
                  '<li> +1 Stamina when walking through an outskirts district.</li><li>' +
                  '+15 Persuasion/Charm bonus (same faith).</li>',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.mcrel.faith === 8) {
            html(
              '<div class="tex13px"> "<em>' +
                'Allah has not created you aimlessly nor left you as useless. There is nothing standing in your way of doing greatness in His name!  </em>' +
                '"<br><div class="tex5px"><br></div> <strong>' +
                '- Ahmad ibn al-Hasan, Imam of the holy Procoms mosque, 2489.</strong> </div><br><div class="tex2px">' +
                '<br></div><strong>Current Devotion benefits:</strong> ',
            );
            if (t.rank2 <= 1) {
              html('<li>None.</li>');
            }
            text(' ');
            if (t.rank2 === 2) {
              html('<li>+25 Persuasion/Charm bonus (same faith).</li>');
            }
            text(' ');
            if (t.rank2 === 3) {
              html('<li>+5-7% revenue from investments.</li><li>+50 Persuasion/Charm bonus (same faith).</li>');
            }
            text(' ');
            if (t.rank2 === 4) {
              html('<li>+8-12% revenue from investments.</li><li>+100 Persuasion/Charm bonus (same faith).</li>');
            }
            text(' ');
          }
          el('div', { class: 'ikainfo' }, () => {
            html('<div class="tex2px"><br></div>');
            el('center', {}, () => {
              html('<strong>- DEVOTION -</strong><div class="tex2px padd20left padd20right"><hr></div>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>DEVOTION RANK</strong><br>');
                  show(t.rank, '_rank');
                  text(' (');
                  show(t.rank2, '_rank2');
                  text(') ');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>DEVOTION POINTS</strong><br>');
                  show(s.mcrel.devotion, '$mcrel.devotion');
                  text('/130 ');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>ALLOWED WIVES</strong><br>');
                  if (s.mcrel.faith <= 1) {
                    text('No limit');
                  }
                  text(' ');
                  if (s.mcrel.faith === 2 || s.mcrel.faith === 3 || s.mcrel.faith === 5) {
                    text('One');
                  }
                  text(' ');
                  if (s.mcrel.faith === 4) {
                    text('Five');
                  }
                  text(' ');
                  if (s.mcrel.faith === 6) {
                    text('Two');
                  }
                  text(' ');
                  if (s.mcrel.faith === 8) {
                    text('Four');
                  }
                });
              });
            });
          });
        });
      });
      include('NewSounds');
    });
  });
}
