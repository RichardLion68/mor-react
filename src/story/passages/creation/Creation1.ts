// Migrated from Twine passage "Creation1" (tags: gray nobr).
import { action, el, goto, hovertip, html, image, include, link, popup, s, t, text, timed } from '../../api';

export const meta = { name: 'Creation1', tags: ['gray', 'nobr'] };

export default function p_Creation1() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      el('div', { class: 'intropics' }, () => {
        if (s.pic === 1) {
          text('  ');
          image(s.imgpath + 'intro1.png');
          text(' ');
        }
        text(' ');
        if (s.pic === 2) {
          text('  ');
          image(s.imgpath + 'raana2.png');
          text(' ');
        }
        text(' ');
        if (s.pic === 3) {
          text('  ');
          image(s.imgpath + 'ikaanos.png');
          text(' ');
        }
        text(' ');
        if (s.pic === 4) {
          text('  ');
          image(s.imgpath + 'soldier.png');
          text(' ');
        }
        text(' ');
        if (s.pic === 5) {
          text('  ');
          image(s.imgpath + 'ikaanos2.png');
          text(' ');
        }
        text(' ');
        if (s.pic === 6) {
          text('  ');
          image(s.imgpath + 'med.png');
          text(' ');
        }
        text(' ');
        if (s.pic === 7) {
          text('  ');
          image(s.imgpath + 'raana3.png');
          text(' ');
        }
        text(' ');
        if (s.pic === 8) {
          text('  ');
          image(s.imgpath + 'trouble.png');
          text(' ');
        }
        text(' ');
        if (s.pic === 9) {
          text('  ');
          image(s.imgpath + 'david.png');
          text(' ');
        }
        text(' ');
        if (s.pic === 10) {
          text('  ');
          image(s.imgpath + 'ms.png');
          text(' ');
        }
      });
      el('div', { class: 'bottomtext' }, () => {
        html('<div class="tex7px"><br></div><center><h3>- INTRODUCTION - </h3></center>');
        el('div', { class: 'padd10side' }, () => {
          el('b', {}, () => {
            text(' ');
            if (s.action === 0) {
              text(' ');
              if (s.enstart === 0) {
                delete s.enstart;
              }
              text(' ');
              delete s.enhanced;
              text(' ');
              if (s.creatione === undefined) {
                text(
                  ' Fortunately, you are one of the privileged few who live in Ikaanos as a free citizen, despite the ever-watchful eyes of the ',
                );
                action('Mastersphere', () => {
                  s.history = 3;
                  popup('History');
                });
                text(
                  '. Your legal standing grants you the right to purchase and possess weapons, attain ownership of human slaves and to acquire real estate in The Great City. But before you can venture out into the world of Raana, we have to figure out who you are.  ',
                );
                s.pcFirstName = 'Michael';
                s.pcLastName = 'Courtenay';
                el('div', { class: 'lowbottom6 ulvendor' }, () => {
                  html('<br>');
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'resholderbig' }, () => {
                      html('<br>');
                      hovertip(
                        () => {
                          html('<center>Pick a predefined class. Recommended for inexperienced RPG players.</center>');
                        },
                        () => {
                          text(' ');
                          link('quick start', 'Creation1', () => {
                            s.creatione = 1;
                          });
                          text(' ');
                        },
                      );
                    });
                    el('div', { class: 'resholderbig' }, () => {
                      html('<br>');
                      hovertip(
                        () => {
                          html(
                            '<center>' +
                              "The old (v0.8.2) character creation framework. Fully functional, but not recommended as you'll miss out on a lot of new features.</center>",
                          );
                        },
                        () => {
                          text(' ');
                          link('Legacy', 'Creation1', () => {
                            s.creatione = 3;
                          });
                          text(' ');
                        },
                      );
                    });
                  });
                  html(
                    '<div class="tex9px"><br></div><div class="padd20left"><strong>CUSTOMIZE CLASS</strong></div>' +
                      '<div class="tex4px"><br></div>',
                  );
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'resholderbig' }, () => {
                      hovertip(
                        () => {
                          html('<center>120<br>Creation points</center>');
                        },
                        () => {
                          text(' ');
                          link('Rise from ashes', 'Ntrait', () => {
                            s.crepoints = 120;
                            s.crepage = 4;
                            s.noclick = true;
                            s.changename = true;
                          });
                          text(' ');
                        },
                      );
                    });
                    el('div', { class: 'resholderbig' }, () => {
                      hovertip(
                        () => {
                          html('<center>280<br>Creation points</center>');
                        },
                        () => {
                          text(' ');
                          link('Normal', 'Ntrait', () => {
                            s.crepoints = 280;
                            s.crepage = 4;
                            s.noclick = true;
                            s.changename = true;
                          });
                          text(' ');
                        },
                      );
                    });
                    el('div', { class: 'resholderbig' }, () => {
                      hovertip(
                        () => {
                          html('<center>750<br>Creation points</center>');
                        },
                        () => {
                          text(' ');
                          if (s.invhold >= 25) {
                            text(' ');
                            t.dar = true;
                            text(' ');
                            include('InHold');
                            text(' ');
                          } else {
                            html('<p class="ulvendorown">MoR enhanced</p>');
                          }
                          text(' ');
                        },
                      );
                    });
                  });
                });
              }
              text(' ');
              if (s.creatione === 1) {
                html(
                  ' Pick a predefined class below, enter your name and hit "Start Game!" to jump right into the world of Masters of Raana. <br>' +
                    '<div class="smalltex"><br></div>' +
                    " You can freely tweak your selected class by switching around character creation points and it would also be wise to review the Game Settings before starting, where you can change difficulty or customize your playthrough in other ways. Don't forget to check for any special starting Expert traits in the Social class section! <br>",
                );
                el('div', { class: 'lowbottom6 ulvendor' }, () => {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'resholderbig' }, () => {
                      hovertip(
                        () => {
                          html(
                            '<center>' +
                              'A veteran of war with good ranged weapon skills, a powerful trait, an automatic rifle and a set of combat armor. Lacking in social, crafting and academic skills, however.</center>',
                          );
                        },
                        () => {
                          text(' ');
                          action('The veteran', () => {
                            text(' ');
                            goto('Ntrait');
                            text(' ');
                            s.creastart = 1;
                            text(' ');
                          });
                          text(' ');
                        },
                      );
                    });
                    el('div', { class: 'resholderbig' }, () => {
                      hovertip(
                        () => {
                          html(
                            '<center>' +
                              'A combat-hunter hybrid with decent ranged weapon skills, a 30-06 rifle and great Survival skills. The classic adventurer.</center>',
                          );
                        },
                        () => {
                          text(' ');
                          action('The survivalist', () => {
                            text(' ');
                            goto('Ntrait');
                            text(' ');
                            s.creastart = 2;
                            text(' ');
                          });
                          text(' ');
                        },
                      );
                    });
                    el('div', { class: 'resholderbig' }, () => {
                      hovertip(
                        () => {
                          html(
                            '<center>' +
                              "This class offers a broad intermediate base in almost every skill and attribute. A good pick if you can't decide what type of character you want to play. Starts with a lot of cash.</center>",
                          );
                        },
                        () => {
                          text(' ');
                          action('The decent guy', () => {
                            text(' ');
                            goto('Ntrait');
                            text(' ');
                            s.creastart = 3;
                            text(' ');
                          });
                          text(' ');
                        },
                      );
                    });
                  });
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'resholderbig' }, () => {
                      hovertip(
                        () => {
                          html(
                            '<center>' +
                              'A well-educated professor with an active assignment at the academy and the author of a famous book. He is not a combatant but does own an old Remington rifle to wield if any Raanic horrors that might come his way.</center>',
                          );
                        },
                        () => {
                          text(' ');
                          action('The professor', () => {
                            text(' ');
                            goto('Ntrait');
                            text(' ');
                            s.creastart = 4;
                            text(' ');
                          });
                          text(' ');
                        },
                      );
                    });
                    el('div', { class: 'resholderbig' }, () => {
                      hovertip(
                        () => {
                          html(
                            '<center>' +
                              'A skilled crafter and businessman who has a great foundation to set up a thriving merchant empire in Ikaanos. Not a combatant and survivalist in any way, though. Relatively well-educated, at least in the science faculty. </center>',
                          );
                        },
                        () => {
                          text(' ');
                          action('The crafter', () => {
                            text(' ');
                            goto('Ntrait');
                            text(' ');
                            s.creastart = 5;
                            text(' ');
                          });
                          text(' ');
                        },
                      );
                    });
                    el('div', { class: 'resholderbig' }, () => {
                      hovertip(
                        () => {
                          html(
                            '<center>' +
                              "A skilled manipulator who knows how to push slaves and servants into obedience. He's also a great lecturer and has some basic combat skills. This class starts the game with Adora Sanor at his side, a custom scripted slave.</center>",
                          );
                        },
                        () => {
                          text(' ');
                          action('the slaver', () => {
                            text(' ');
                            goto('Ntrait');
                            text(' ');
                            s.creastart = 6;
                            text(' ');
                          });
                          text(' ');
                        },
                      );
                    });
                  });
                });
              }
              text(' ');
              if (s.creatione === 3) {
                text('  ');
                if (s.enstart === undefined) {
                  text(
                    ' Fortunately, you are one of the privileged few who live in Ikaanos as a free citizen, despite the ever-watchful eyes of the ',
                  );
                  action('Mastersphere', () => {
                    s.history = 3;
                    popup('History');
                  });
                  html(
                    '. Your legal standing grants you the right to purchase and possess weapons, to own human slaves and to acquire real estate in The Great City. <br>' +
                      '<div class="smalltex"><br></div> But how did your story begin? Who were your parents? ',
                  );
                } else {
                  text(' ');
                  if (s.enstart === 1) {
                    html(
                      "Your parents were pure-blooded perfectionists, which has formed your life from an early age. There's not a single subject that they didn't try to teach their sons, forming you into a true jack-of-all-trades that are able to excel in many feats.  <br>" +
                        '<br> You start with a +15 bonus to most skills and an enhanced INTELLIGENCE (+5).',
                    );
                  }
                  text(' ');
                  if (s.enstart === 2) {
                    html(
                      "Your parents were very well-off and had amassed a substantial wealth before they perished. Unfortunately, your dear brother couldn't handle money, forcing your father to hide their last savings at an undisclosed location.  <br>" +
                        '<br><strong>Quest "THE INHERITANCE" added to Journal.</strong> ',
                    );
                  }
                  html("<br><br> Choose your parent's profession below. ");
                }
                html('<br><div class="smalltex"><br></div>');
                timed('1s', () => {
                  el('div', { class: 'fade-in2s' }, () => {
                    el('div', { class: 'lowbottom4 ulsmall' }, () => {
                      el('div', { class: 'row' }, () => {
                        link('Criminals', 'Creation1', () => {
                          s.event = 1;
                          s.action = 1;
                          s.pic = 3;
                        });
                        text(' ');
                        link('Soldiers', 'Creation1', () => {
                          s.event = 2;
                          s.action = 1;
                          s.pic = 4;
                        });
                        text(' ');
                        link('Scientists', 'Creation1', () => {
                          s.event = 3;
                          s.action = 1;
                          s.pic = 5;
                        });
                        text(' ');
                        link('Hunters', 'Creation1', () => {
                          s.event = 4;
                          s.action = 1;
                          s.pic = 2;
                        });
                      });
                      html('<div class="tex10px"><br></div>');
                      el('div', { class: 'row' }, () => {
                        link('Doctors', 'Creation1', () => {
                          s.event = 5;
                          s.action = 1;
                          s.pic = 6;
                        });
                        text(' ');
                        if (s.invhold >= 25 && s.enstart === undefined) {
                          text(' ');
                          link('Elitists', 'Creation1', () => {
                            s.enstart = 1;
                          });
                          text(' ');
                        } else {
                          text(' ');
                          if (s.enstart === 1) {
                            link('Clear', 'Creation1', () => {
                              s.enstart = 0;
                            });
                          } else {
                            html('<p class="ulsmallused">Elitists</p>');
                          }
                        }
                        text(' ');
                        if (s.invhold >= 25 && s.enstart === undefined) {
                          text(' ');
                          link('Wealthy', 'Creation1', () => {
                            s.enstart = 2;
                          });
                          text(' ');
                        } else {
                          text(' ');
                          if (s.enstart === 2) {
                            link('Clear', 'Creation1', () => {
                              s.enstart = 0;
                            });
                          } else {
                            html('<p class="ulsmallused">Wealthy</p>');
                          }
                        }
                        text(' ');
                        if (s.invhold >= 25 && s.enstart === undefined) {
                          link('MoR Enhanced', 'Enhanced');
                        } else {
                          html('<p class="ulsmallused">MoR Enhanced</p>');
                        }
                      });
                    });
                  });
                });
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (s.action === 1) {
              text(' ');
              if (s.event === 1) {
                text(' Your parents made their living by smuggling contraband, supplying ');
                action('first wavers', () => {
                  s.history = 13;
                  popup('History');
                });
                text(' with stolen weapons from ');
                action('The City', () => {
                  s.history = 1;
                  popup('History');
                });
                html(
                  ', and helping slaves escape their masters. <ul> <li>Stealth +7</li>  <li>Melee combat +7</li>  <li>' +
                    'Survival +8</li> </ul> How did you relate to your parent’s way of life when you came of age? <br>' +
                    '<div class="smalltex"><br></div>',
                );
                el('div', { class: 'lowbottom4 ulsmall' }, () => {
                  el('div', { class: 'row' }, () => {
                    link('Embraced it', 'Creation1', () => {
                      s.action = 2;
                      s.event = 11;
                    });
                    text(' ');
                    link('I revolted', 'Creation1', () => {
                      s.action = 2;
                      s.event = 12;
                    });
                  });
                });
              }
              text(' ');
              if (s.event === 2) {
                text(' For generations, your kin have taken pride in guarding ');
                action('The Great City', () => {
                  s.history = 1;
                  popup('History');
                });
                html(
                  " from Raana's dangerous megafauna, but also in fighting off hostile cultists and bandit attacks directed at the townships outside Ikaanos. This has strongly influenced your childhood and you studied the arts of war from an early age. <ul>" +
                    ' <li>Ranged combat +10</li>  <li>Melee combat +7</li>  <li>STRENGTH +5</li> </ul>' +
                    ' As a teenager, how involved were you in your parent’s profession? ',
                );
                el('div', { class: 'lowbottom4 ulsmall' }, () => {
                  el('div', { class: 'row' }, () => {
                    link('Embraced it', 'Creation1', () => {
                      s.action = 2;
                      s.event = 21;
                    });
                    text(' ');
                    link('I revolted', 'Creation1', () => {
                      s.action = 2;
                      s.event = 22;
                      s.pic = 5;
                    });
                  });
                });
              }
              text(' ');
              if (s.event === 3) {
                html(
                  ' You were born into the guild of scientists – the book-dabbling, knowledge-seeking inhabitants of <em>' +
                    'Whitehaven</em> that have proudly maintained ',
                );
                action("Earth's", () => {
                  s.history = 19;
                  popup('History');
                });
                text(' legacy for over two centuries. Scientists were like a respected nobility on Raana before ');
                action('The Severance', () => {
                  s.history = 2;
                  popup('History');
                });
                text('; but those days have slowly faded and the only remaining scientific power today is ');
                action('The Explorers Guild.', () => {
                  s.history = 14;
                  popup('History');
                });
                html(
                  '<ul> <li>Academics +10</li>  <li>Science +7</li>  <li>INTELLIGENCE +5</li> <li>Influence +50</li>' +
                    " </ul> How did you involve yourself in your family's profession during your late teens? <br>" +
                    '<div class="smalltex"><br></div>',
                );
                el('div', { class: 'lowbottom4 ulsmall' }, () => {
                  el('div', { class: 'row' }, () => {
                    link('Embraced it', 'Creation1', () => {
                      s.action = 2;
                      s.event = 31;
                    });
                    text(' ');
                    link('I revolted', 'Creation1', () => {
                      s.action = 2;
                      s.event = 32;
                      s.pic = 4;
                    });
                  });
                });
              }
              text(' ');
              if (s.event === 4) {
                text(
                  ' Your parents were big-game hunters. They knew how to traverse the jungles of Raana and made a living from gathering pelts, medicinal plants and guiding people through the thick forests surrounding ',
                );
                action('Ikaanos', () => {
                  s.history = 26;
                  popup('History');
                });
                html(
                  '. The wilderness became your second home early on, which molded you into a hardened survivalist even before reaching adulthood. <ul>' +
                    ' <li>Survival +10</li>  <li>DEXTERITY +7</li>  <li>STRENGTH +5</li> </ul>' +
                    ' How did you accept this way of life as a teenager? ',
                );
                el('div', { class: 'lowbottom4 ulsmall' }, () => {
                  el('div', { class: 'row' }, () => {
                    link('Embraced it', 'Creation1', () => {
                      s.action = 2;
                      s.event = 41;
                    });
                    text(' ');
                    link('I revolted', 'Creation1', () => {
                      s.action = 2;
                      s.event = 42;
                      s.pic = 3;
                    });
                  });
                });
              }
              text(' ');
              if (s.event === 5) {
                html(
                  " Your parents belonged to the esteemed doctor's guild and practiced medicine from a clinic or from their own household somewhere in Ikaanos. Mastering the art of healing is a life-long process that grants a family tremendous Influence and wealth. You understood, already as a young boy, that your mother and father were no ordinary people. <ul>" +
                    ' <li>Medicine +10</li>  <li>Science +5</li>  <li>Influence +500</li> </ul>' +
                    ' How did you accept this way of life as a teenager? ',
                );
                el('div', { class: 'lowbottom4 ulsmall' }, () => {
                  el('div', { class: 'row' }, () => {
                    link('Embraced it', 'Creation1', () => {
                      s.action = 2;
                      s.event = 51;
                    });
                    text(' ');
                    link('I revolted', 'Creation1', () => {
                      s.action = 2;
                      s.event = 52;
                      s.pic = 3;
                    });
                  });
                });
              }
              text(' ');
            }
            text(' ');
            if (s.action === 2) {
              text(' ');
              if (s.event === 11) {
                html(
                  " You involved yourself in your parent's dangerous lifestyle and became a known figure in the criminal community, which provided you with many important contacts. Skyguard police arrested you over some minor felonies but never for any serious crimes. <ul>" +
                    ' <li>Stealth +12</li>  <li>Higher yield when selling Merchandise (+30%)</li> <li>' +
                    'Unable to join Skyguard army</li>   <li>Manipulate +7</li> <li>Melee combat +7</li> </ul>',
                );
              }
              text(' ');
              if (s.event === 12) {
                text(
                  " As you came of age, you broke with your parent's criminal lifestyle and joined a more law-abiding group in ",
                );
                action('Ikaanos City', () => {
                  s.history = 1;
                  popup('History');
                });
                html(
                  '. Your life was a rootless mess for several years before it stabilized and formed you into a Jack-of-all-Trades.  <ul>' +
                    ' <li>Science +3</li>  <li>Stealth +3</li>  <li>Manipulate +5</li> <li>WILLPOWER +5</li>  <li>' +
                    'INTELLIGENCE +5</li>  </ul>',
                );
              }
              text(' ');
              if (s.event === 21) {
                text(
                  " You were fully involved in your family's traditions, becoming a professional soldier yourself at the age of 18. You might have joined up with the ",
                );
                action('Skyguard army', () => {
                  s.history = 17;
                  popup('History');
                });
                html(
                  ' on a few occasions, or just worked as a mercenary for one of The Great Houses in Ikaanos.  <ul>' +
                    ' <li>Ranged combat +7</li>  <li>Melee combat +7</li>  <li>Survival +5</li> <li>Manipulate +5</li>' +
                    ' </ul><br>',
                );
              }
              text(' ');
              if (s.event === 22) {
                html(
                  " You didn't fit into your parent's way of life and became the black sheep of the family early on. Shooting practice and weapon instructions did occur, but you turned to books and science instead of diving deeper into the arts of war. The conflicting interests made you a combatant/academy hybrid that knows a little about everything.  <ul>" +
                    ' <li>Academics +7</li>  <li>Science +5</li>  <li>INTELLIGENCE +5</li> <li>Ranged combat +3</li> <li>' +
                    'Melee combat +3</li> </ul>',
                );
              }
              text(' ');
              if (s.event === 31) {
                text(
                  " You were fully involved in your parent's scientific lifestyle and learned all there is to know about the planet of Raana and its mysterious past. Studies in ",
                );
                action("Earth's history", () => {
                  s.history = 19;
                  popup('History');
                });
                html(
                  ', computers, chemistry, and physics were also a daily occurrence, making you knowledgeable in many academic subjects. <ul>' +
                    ' <li>Academics +15</li>   <li>Science +10</li> <li>INTELLIGENCE +7</li> <li>Influence +250</li>' +
                    ' </ul><br>',
                );
              }
              text(' ');
              if (s.event === 32) {
                html(
                  " You never took on your parent's lifestyle, finding academics both uninteresting and unnecessary. It's just a dying art in a world that's busy trying to eat you alive. But you did catch some strands of knowledge here and there, between brawls and shootouts, making you an amateur-academic in a few subjects. <ul>" +
                    ' <li>Academics +3</li>  <li>Science +3</li>  <li>Melee combat +7</li> <li>Ranged combat +7</li>' +
                    ' </ul><br>',
                );
              }
              text(' ');
              if (s.event === 41) {
                html(
                  ' Your teenage years were happy and free. The paradisiac nature outside Ikaanos was a mesmerizing trove of knowledge and you eventually became a master in the art of survival. <ul>' +
                    ' <li>Survival +15</li>  <li>Ranged combat +7</li>  <li>Stealth +5</li> <li>Melee combat +3</li>' +
                    ' </ul><br>',
                );
              }
              text(' ');
              if (s.event === 42) {
                text(
                  ' When you turned 16, the lure from the glittering city became too strong, shining like a jewel far away on the horizon. You refused to risk your life by heading out on dangerous expeditions, instead searching for suitable work in ',
                );
                action('The City', () => {
                  s.history = 1;
                  popup('History');
                });
                html(
                  ' that gave you an additional set of skills and several new friends.  <ul> <li>Survival +5</li>  <li>' +
                    'Ranged combat +3</li>  <li>Melee combat +3</li> <li>Manipulate +3</li> <li>Science +5</li> </ul>',
                );
              }
              text(' ');
              if (s.event === 51) {
                html(
                  " At the age of 16, you joined your parents' clinic as a medic and learned about advanced medicine, performed operations and steadied your hands in the crafting process of the precious tendstim units. You might've done a tour as a combat medic in the Borderwars, or been sent by your parents to one of the castles outside the city to master your skills further – which is a common practice for young doctors.   <ul>" +
                    ' <li>Medicine +15</li>  <li>Science +5</li>  <li>INTELLIGENCE +5</li> <li>Influence +200</li> </ul>',
                );
              }
              text(' ');
              if (s.event === 52) {
                html(
                  ' When you turned 16, the boredom of working inside the safe environments of a clinic became too much and you ventured out in search of your own destiny. You treasured the few strands of knowledge that your parents bestowed upon you, but focused mostly on other skills that you thought would benefit the life of an adventurer. <ul>' +
                    ' <li>Survival +5</li>  <li>Ranged combat +10</li>  <li>Melee combat +5</li> <li>Manipulate +5</li>' +
                    ' </ul>',
                );
              }
              el('div', { class: 'lowbottom4 ulsmall' }, () => {
                el('div', { class: 'row' }, () => {
                  link('Back', 'Creation1', () => {
                    s.event = 0;
                    s.action = 0;
                  });
                  text(' ');
                  link('Accept', 'Creation1', () => {
                    s.action = 3;
                    s.click = true;
                  });
                });
              });
            }
            text(' ');
            if (s.action === 3) {
              html(
                ' A rather troublesome event has recently happened that deeply changed you in some way. This event will give you a significant bonus but also a noticeable penalty in a Skill or ATTRIBUTE.<br>' +
                  '<br><em>' +
                  'It will also affect various quests, events, and how people perceive you during this specific playthrough of Masters of Raana.</em>' +
                  '<br><div class="smalltex"><br></div>',
              );
              el('div', { class: 'padd20side biglink' }, () => {
                link('I spent a few years in a labor camp', 'Creation1', () => {
                  s.action = 4;
                  s.cre = 1;
                  s.pic = 3;
                });
                html('<br>');
                link('I involved myself in The Border Wars', 'Creation1', () => {
                  s.action = 4;
                  s.cre = 2;
                  s.pic = 9;
                });
                html('<br>');
                link('I visited the Mastersphere but something bad happened', 'Creation1', () => {
                  s.action = 4;
                  s.cre = 3;
                  s.pic = 10;
                });
                html('<br>');
                link('I was a successful merchant for a few years before going out of business', 'Creation1', () => {
                  s.action = 4;
                  s.cre = 5;
                  s.pic = 3;
                });
                html('<br>');
                link("I've been a troublemaker", 'Creation1', () => {
                  s.action = 4;
                  s.cre = 6;
                  s.pic = 8;
                });
                html('<br>');
              });
            }
            text(' ');
            if (s.action === 4) {
              text(' ');
              if (s.cre === 1) {
                html(
                  " You were incarcerated in a labor camp for a couple of years after committing a serious crime. The discipline was cruel, and you worked at least ten hours a day. The tour provided you with an excellent physique and many useful contacts in Ikaanos' underworld, but also made it impossible to work for the Ikaanian government. <ul>" +
                    ' <li>Higher yield when selling Merchandise (+30%)</li> <li>Unable to join Skyguard army</li>   <li>' +
                    'STRENGTH +5</li>  <li>STAMINA +5</li>  <li>Influence -50</li> </ul>',
                );
                s.cre = 1;
              }
              text(' ');
              if (s.cre === 2) {
                text(' You fought ');
                action('The Kingdom of David', () => {
                  s.history = 4;
                  popup('History');
                });
                text(' during the ');
                action('The Border Wars', () => {
                  s.history = 12;
                  popup('History');
                });
                text(', ');
                if (s.skyguard_disp >= 10) {
                  text('as a mercenary soldier in the ');
                  action('Skyguard army', () => {
                    s.history = 17;
                    popup('History');
                  });
                } else {
                  text('enlisted as a militia');
                }
                html(
                  ', and experienced terrifying jungle warfare, wild monsters, and daily artillery bombardments. The tour sharpened your combat and survival skills. But at a cost. You start the game with a debilitating injury that negatively affects all DEXTERITY based actions. <ul>' +
                    ' <li>Ranged combat +5</li>   <li>Survival +15</li>  <li>DEXTERITY -5</li> </ul>',
                );
                s.cre = 2;
              }
              text(' ');
              if (s.cre === 3) {
                text(' You visited the mysterious ');
                action('Mastersphere', () => {
                  s.history = 3;
                  popup('History');
                });
                html(
                  ", either while on a mission or through a contact that asked if you'd like to accompany him to the space station. <br>" +
                    '<div class="smalltex"><br></div>' +
                    ' While on board, you indulged yourself in unprecedented luxury and gained several new contacts. Unfortunately, something serious happened between you and one of the governing Spheremasters, who made your life a living hell after you returned home.  <ul>' +
                    ' <li>Special Quest available</li>  <li>Influence -50</li>   <li>Science +5</li>  </ul>',
                );
                s.cre = 3;
              }
              text(' ');
              if (s.cre === 4) {
                html(
                  ' You took part in an expedition that set out to study some unusual rock formations that might have revealed the existence of intelligent life on Raana. Your role was either as a soldier, a scout, or a scientist.  <br>' +
                    '<div class="smalltex"><br></div>' +
                    ' After walking the jungles for over two weeks and slowly approaching your goal, something big attacked the party and mauled everyone to death except you, who hid away inside a hollow tree-trunk. You were injured but managed to travel back and report the incident to ',
                );
                action('The Explorers Guild', () => {
                  s.history = 14;
                  popup('History');
                });
                html('. <ul> <li>Special Quest available</li>   <li>Survival +10</li>  <li>DEXTERITY -5</li>  </ul>');
                s.cre = 4;
              }
              text(' ');
              if (s.cre === 5) {
                html(
                  ' You tried your luck as a merchant for a few years, buying goods and other products that you sold for a profit elsewhere. You did great at first, but lost everything and returned to square one after making some bad investments. <br>' +
                    '<div class="smalltex"><br></div>' +
                    ' The experience made you a better negotiator, but it also took a heavy toll on your psychological health. The fact that Ikaanos still talks about this unfortunate venture has further fueled your mental decline, and a drop in <em>' +
                    'Influence</em>. <ul> <li>Manipulate +10</li>   <li>WILLPOWER -3</li>  <li>Influence -50</li>  </ul>',
                );
                s.cre = 5;
              }
              text(' ');
              if (s.cre === 6) {
                html(
                  " Your life has been complete chaos for the last couple of years. There's just no way to avoid getting into trouble - fighting both raider punks and tavern guards on your destructive path through Ikaanos. You've become a rather notorious local in Redhaven and The Docks thanks to your eventful career.  <br>" +
                    '<ul> <li>Troubled past (-2 Influence/day)</li>  <li>Melee combat +10</li>  <li>STRENGTH +3</li> <li>' +
                    'Gambling +15</li> </ul>',
                );
                s.cre = 6;
              }
              el('div', { class: 'lowbottom4 ulsmall' }, () => {
                el('div', { class: 'row' }, () => {
                  link('Back', 'Creation1', () => {
                    s.cre = 0;
                    s.action = 3;
                  });
                  text(' ');
                  link('Accept', 'CreChoise1');
                });
              });
            }
            text(' ');
          });
        });
      });
    });
  });
}
