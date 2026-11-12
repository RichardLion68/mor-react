// Migrated from Twine passage "BusyEngine" (tags: nobr).
import { el, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'BusyEngine', tags: ['nobr'] };

export default function p_BusyEngine() {
  if (s.checkbusy !== true) {
    text(' ');
    if (s.busy === 55) {
      text(' ');
      if (s.quest_cat === 7) {
        show(s.girlname, '$girlname');
        text(" is busy at the laboratory at Kymanto Hall, where she's also sleeping for the night.");
      }
      text(' ');
      if (s.quest_cat === 8) {
        show(s.girlname, '$girlname');
        text(' is spending her second day at the Kymanto laboratory.');
      }
      text(' ');
      if (s.quest_cat === 9) {
        show(s.girlname, '$girlname');
        text(' is spending her third, and hopefully last, day at the Kymanto laboratory.');
      }
      text(' ');
      if (s.quest_cat === 6) {
        html(
          '<strong>You:</strong> <em>' +
            "I have arranged the laboratory at Kymanto Hall. It's yours to use. I really had to pull some strings to make this happen. I hope you realize that.</em>" +
            '<br><br> Caitlin smiles and responds excitedly: <br><br><em>' +
            "I will be in debt to you for life. Thank you, Master. I'll be on my way.</em> ",
        );
        s.quest_cat = 7;
      }
      text(' ');
    }
    text(' ');
    if (s.busy === 56 || t.busye === 56) {
      text(' ');
      if (s.quest_cat <= 13) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          " is busy in the public library at The Academy, where she'll be working late hours for a couple of days. ",
        );
      } else {
        text(
          ' Caitlin is currently onboard the Mastersphere, conducting experiments in their advanced laboratories. She should be back within a week from when you sent here there. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.busy === 1) {
      text(' ');
      if (s.busytime === 16) {
        if (s.clock === 1) {
          text(' ');
          s.busytime = '16:00';
          text(' ');
        } else {
          s.busytime = '4 P.M';
          text(' ');
        }
      }
      text(' ');
      if (s.busytime === 15) {
        if (s.clock === 1) {
          text(' ');
          s.busytime = '15:00';
          text(' ');
        } else {
          s.busytime = '3 P.M';
          text(' ');
        }
      }
      text(' ');
      if (s.busytime === 14) {
        if (s.clock === 1) {
          text(' ');
          s.busytime = '14:00';
          text(' ');
        } else {
          s.busytime = '2 P.M';
          text(' ');
        }
      }
      text(' ');
      if (s.busytime === 23) {
        if (s.clock === 1) {
          text(' ');
          s.busytime = '23:00';
          text(' ');
        } else {
          s.busytime = '11 P.M';
          text(' ');
        }
      }
      text(' ');
      if (s.busytime === 0) {
        s.busytime = 'midnight';
        text(' ');
      }
      text(' ');
      if (s.dayblock === 1) {
        text('  ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(
            " is currently working her shift at Roo's general store. All interactions are disabled until she returns home after ",
          );
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 2) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(
            ' is currently working her shift at Devious Tools. All interactions are disabled until she returns home after ',
          );
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 3) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently working her shift at Secret Garden Bookstore. All interactions are disabled until ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' returns home after ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 4) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently working ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(" shift at Walton's Smithery. All interactions are disabled until ");
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' returns home after ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 6) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently studying at the academy. All interactions are disabled until ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' returns home after ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 7) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently teaching at the academy. All interactions are disabled until ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' returns home after ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 8) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently occupied in ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' news office. All interactions are disabled until ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' returns home after ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 9) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently working ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(" shift at Nika's clothes. All interactions are disabled until ");
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' returns home after ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 10) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(
            ' is currently performing at The Golden Dragon. All interactions are disabled until she returns home at around ',
          );
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
        if (t.npc.girlid === 104) {
          text(' ');
          t.goldendress = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.dayblock === 11) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          html(' is currently out <em>walking</em> the streets! All interactions are disabled until ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' returns home at around ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 13) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently out on a scavenger run! All interactions are disabled until ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' returns home at around ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 18) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently our spreading good words about your household. ');
          if (t.npc.sex === 0) {
            text("She'll");
          } else {
            text("He'll");
          }
          text(' return home at around ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 20) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(
            ' is currently busy at one of your taverns - acting as entertainment for any guests willing to purchase ',
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' body. All interactions are disabled until ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' returns home at around ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock >= 21 && s.dayblock <= 28 && s.dayblock !== 25 && s.dayblock !== 26) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently busy working ');
          if (t.npc.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' shift in one of your workshops. ');
          if (t.npc.sex === 0) {
            text("She'll");
          } else {
            text("He'll");
          }
          text(' be available around ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock >= 210 && s.dayblock <= 280) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          html(' is currently overseeing operations at one of your workshops. <br><br>');
          if (t.npc.sex === 0) {
            text("She'll");
          } else {
            text("He'll");
          }
          text(' be available again around ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 30) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently working ');
          if (t.npc.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(" shift a carpenter's helper down in South Redhaven. ");
          if (t.npc.sex === 0) {
            text("She'll");
          } else {
            text("He'll");
          }
          text(' return home after ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 31) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently out hunting! All interactions are disabled until ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' returns home at around ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 32) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently investigating clues and other leads related to ');
          if (s.quest_staceyname === undefined) {
            text('an unknown relic');
          } else {
            show(s.quest_staceyname, '$quest_staceyname');
          }
          html('. <br><br>');
          if (t.npc.sex === 0) {
            text("She'll");
          } else {
            text("He'll");
          }
          text(' available again after ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 34) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently busy with ');
          if (t.npc.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' assignment over at the SGPD in Hamilton.<br><br>');
          if (t.npc.sex === 0) {
            text("She'll");
          } else {
            text("He'll");
          }
          text(' be available again after ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 35) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(
            " is currently at the Town Hall in Hamilton Square, occupied with her task as Mayor of Ikaanos. She'll be available again after ",
          );
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock === 36) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently out preaching the ways of ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' religion! ');
          if (t.sex === 0) {
            text("She'll");
          } else {
            text("He'll");
          }
          text(' be available again after ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock >= 37 && s.dayblock <= 38) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently busy working ');
          if (t.npc.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' shift in one of your taverns. ');
          if (t.npc.sex === 0) {
            text("She'll");
          } else {
            text("He'll");
          }
          text(' be available around ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.dayblock >= 370 && s.dayblock <= 380) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently busy tending to ');
          if (t.npc.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' tavern. ');
          if (t.npc.sex === 0) {
            text("She'll");
          } else {
            text("He'll");
          }
          text(' be available after ');
          show(s.busytime, '$busytime');
          text('.');
        });
        text(' ');
      }
      text('  ');
      if (s.dayblock >= 409 && s.dayblock <= 412) {
        text(' ');
        show(s.girlname, '$girlname');
        html(
          ' is currently working as a ranch master in one of your farmsteads. <br><br>' +
            ' You cannot interact with this NPC until you bring ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' home again. ');
      }
      text(' ');
      if (s.dayblock >= 413 && s.dayblock <= 650) {
        text(' ');
        show(s.girlname, '$girlname');
        html(
          ' is currently working as a foreman in one of your colonial properties. <br><br>' +
            ' You cannot interact with this NPC until you bring ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' home again. ');
      }
      text(' ');
      if (s.dayblock === 25) {
        text(' ');
        if (t.npc.status === 10) {
          html(
            ' <strong>' +
              "Your wife is currently stationed at The Arena in Crystal Heights. Interaction options are limited until you've returned her to your household.</strong>" +
              ' ',
          );
        } else {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(' is currently stationed at The Arena in Crystal Heights. ');
            if (t.npc.sex === 0) {
              text('Her');
            } else {
              text('His');
            }
            text(" interaction options are limited until you've summoned ");
            if (t.npc.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' home again.');
          });
          text(' ');
        }
        text(' ');
        s.descroll = random(1, 5);
        text(' ');
        s.descroll2 = random(1, 5);
        text(' ');
        s.descroll3 = random(1, 5);
        text(' ');
        s.descroll4 = random(1, 5);
        text(' ');
        s.descroll5 = random(14, 24);
        text(' ');
      }
      text(' ');
      if (s.dayblock === 26) {
        text(' ');
        if (t.npc.status === 10) {
          html(
            ' <strong>' +
              "Your wife is currently stationed at Westside Abbey.  Interaction options are blocked until you've returned her to your household.</strong>" +
              ' ',
          );
        } else {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(' is currently stationed at Westside Abbey. ');
            if (t.npc.sex === 0) {
              text('Her');
            } else {
              text('His');
            }
            text(" interaction options are blocked until you've summoned ");
            if (t.npc.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' home again.');
          });
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.busy === 2) {
      text(' ');
      if (s.activityblock === 1 || s.activityblock === 2) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently at the stables. All interactions are disabled until she returns home at 8 pm!');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.busy === 4) {
      text(' ');
      if (s.girlid === 11 && s.quest_aria >= 20 && s.quest_aria <= 98) {
        html(' <strong>The Chancellor has retreated to her designated chamber for the night!</strong><br><br>');
      } else {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' has gone to bed!');
        });
        html('<br><br>');
      }
      text(' ');
    }
    text(' ');
    if (s.busy === 5) {
      text(' ');
      el('b', {}, () => {
        text("You've given ");
        show(s.girlname, '$girlname');
        text(' the day off and ');
        if (t.sex === 0) {
          text("she's");
        } else {
          text("he's");
        }
        text(' not available again until 7 AM!');
      });
      text(' ');
    }
    text(' ');
    if (s.busy === 10) {
      text(' ');
      s.descroll = random(1, 4);
      text(' ');
      if (s.bondage === 1) {
        text(' ');
        show(s.girlname, '$girlname');
        text(' is currently tied to a sturdy wooden rack, unable to move! ');
      }
      text(' ');
      if (s.bondage === 2) {
        text(' ');
        show(s.girlname, '$girlname');
        text(' is currently tied to your bed, unable to move! ');
      }
      text(' ');
      if (s.bondage === 3) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' is currently tied down on a dildo chair with two rubber shafts buried deep inside her pussy and anus.  ',
        );
      }
      text(' ');
      if (s.bondage >= 10) {
        text(' ');
        t.ran = random(1, 5);
        text(' ');
        show(s.girlname, '$girlname');
        text(' is currently locked inside one of your holding cells. ');
        if (s.firstsay === true) {
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.likesadist <= 79) {
              text(' ');
              if (t.npc.willpower >= 30) {
                text(' ');
                if (t.ran === 1) {
                  text('Hey! You! Let me out!');
                }
                text(' ');
                if (t.ran === 2) {
                  text("Come on! I'm not doing anything useful in here.");
                }
                text(' ');
                if (t.ran === 3) {
                  if (t.npc.girlid === 18) {
                    text("Tuwa! Don't do this. Let me out!");
                  } else {
                    text('Let me out, asshole!');
                  }
                }
                text(' ');
                if (t.ran === 4) {
                  if (t.npc.girlid === 30) {
                    text("Not funny, bro. Come on! Let the Budman out for fuck's sake.");
                  } else {
                    text("You're so dead.");
                  }
                }
                text(' ');
                if (t.ran === 5) {
                  if (t.npc.girlid === 20) {
                    text("I'm gonna carve your eyes out if you don't release me immediately!");
                  } else {
                    text('What the hell is this supposed to mean? Asshole!');
                  }
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran === 1) {
                  text("Hey, come on. I've learned my lesson. Okay?");
                }
                text(' ');
                if (t.ran === 2) {
                  text('Please, let me out!');
                }
                text(' ');
                if (t.ran === 3) {
                  text("This isn't funny, okay?");
                }
                text(' ');
                if (t.ran === 4) {
                  text('(Sigh)...');
                }
                text(' ');
                if (t.ran === 5) {
                  text('Please. What do I have to do to get outta here?');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text("I'm hungry. ");
                if (t.npc.sex === 0) {
                  text("Why don't you come in and give me something juicy to eat?");
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 2) {
                text('Are you here to punish me? ');
                if (t.npc.sex === 0) {
                  text('Fuck my body senseless?');
                }
              }
              text(' ');
              if (t.ran === 3) {
                text('Hey, Master.');
              }
              text(' ');
              if (t.ran === 4) {
                text('(Smile) Oh. Master. How can I be of service?');
              }
              text(' ');
              if (t.ran === 5) {
                text('My big, strong prison guard. Hello.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        html('<br><br>');
        if (t.sex === 0) {
          text("She's");
        } else {
          text("He's");
        }
        text(' been incarcerated for ');
        show(t.npc.prisdays, '_npc.prisdays');
        text(' days. ');
      }
      text(' ');
      if (s.firstsay === true && s.avatarunc !== true && s.bondage <= 9) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        el('em', {}, () => {
          text(' ');
          if (s.gagged !== true) {
            text(' ');
            if (s.likesadist <= 59 && s.willpower >= 1 && s.arousal <= 1) {
              text(' ');
              if (s.willpower <= 39) {
                text(' ');
                if (s.masterlove <= 49) {
                  text(' ');
                  if (s.descroll === 1) {
                    text("Please... Get me off... I'll behave. Okay! ");
                    if (s.willpower >= 38) {
                      s.willpower -= 1;
                    }
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text("You... (Sobbing) Please... I don't wanna be here... Let me go. ");
                    if (s.bondage === 3) {
                      text("I... I'm hurting. These massive things inside me. They'll tear me apart!");
                    }
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text("You have to let me go! I'm hurting so bad! Please!");
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text('Why are you doing this to me? Please just let me go!');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll === 1) {
                    text('I thought we were friends! Why are you doing this to me?');
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text('Why are you doing this to me? I know you can be a kind man... Please just let me go. ');
                    if (s.age <= 19) {
                      text("I'm just a teenager, I shouldn't have to... satisfy men like this.");
                    }
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('Let me go. Now! Please!');
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text("I thought you were my friend. I don't like this! Please! Let me go... ");
                    if (s.bondage === 3) {
                      text('These things inside me. They are too big. They hurt.');
                    }
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text('  ');
                if (s.masterlove <= 49) {
                  text(' ');
                  if (s.descroll === 1) {
                    text('Hey, fucker! Let me loose. Now!');
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text("Let me go now or you'll be fuckin' sorry! You hear me?");
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('Hey, ');
                    if (s.girlid === 9) {
                      text('el cabrón');
                    } else {
                      text('asshole');
                    }
                    text("! Untie me our you'll be fuckin sorry. I swear!");
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text('Fucking asshole! Let me go!');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll === 1) {
                    text("I knew you were an asshole. This doesn't feel right. Let me go. Now!");
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text('Hey, fuck... Untie me. Now!');
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text("This ends now. You hear? Untie me. Immediately! I don't wanna do this anymore.");
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text('Get me off! Fuck... Untie me right away!');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll === 1) {
                text('Ow... I like this ');
                show(s.callname, '$callname');
                text("... I hope I've satisfied you enough. ");
                if (s.age <= 19) {
                  text('My young, teenage body is always... ready to feed your darkest desires.');
                }
              }
              text(' ');
              if (s.descroll === 2) {
                text("Mmh... I like what you're doin' to me ");
                show(s.callname, '$callname');
                text('... ');
              }
              text(' ');
              if (s.descroll === 3) {
                text("You've made this girl all wet, ");
                show(s.callname, '$callname');
                text(". Please... Don't stop.");
              }
              text(' ');
              if (s.descroll === 4) {
                text('You know how to treat a girl, ');
                show(s.callname, '$callname');
                text('... Mmh...');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll === 1) {
              text('Mmphff...');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Oohh... Mmmh...');
            }
            text(' ');
            if (s.descroll === 3) {
              text('Nnn... M... He...');
            }
            text(' ');
            if (s.descroll === 4) {
              text('Mpppgh... Mmmf!');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text('  ');
      if (s.clamped === true) {
        html("<br><br> To add to her painful predicament, the girl's nipples are pinched by a pair of clamps. ");
      }
      text(' ');
      if (s.analhook === true) {
        html(
          '<br><br>' +
            " If this wasn't enough, a crude anal hook is buried deep inside her anus, forced upward with a chain attached to a belt around the girl's waist. ",
        );
      }
      text(' ');
      if (t.npc.belted >= 2) {
        html(
          '<br><br>' +
            " She's also wearing a dildo belt equipped with two rubber shafts that are stuffing her holes.  ",
        );
      }
      text(' ');
      if (s.bondage >= 1 && s.avatarunc === false && s.bondage <= 9 && s.likesadist <= 59) {
        html(
          '<br><br><strong>' +
            'Every hour left in this position might increase physical wear and tear and  lower her Affection toward you!</strong>' +
            '<br>',
        );
      }
      text(' ');
    }
    text('  ');
  }
}
