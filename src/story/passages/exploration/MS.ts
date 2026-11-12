// Migrated from Twine passage "MS" (tags: no-transition nobr nebu).
import { action, el, goto, html, image, include, link, print, random, s, setup, show, t, text } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'MS', tags: ['no-transition', 'nobr', 'nebu'] };

export default function p_MS() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          t.nointer = true;
          t.nomenu = true;
          t.atms = true;
          t.nonpc = true;
          include('TellCrew');
          s.wopos = 999;
          el('div', { class: 'headsign' }, () => {
            if (s.msloc <= 3) {
              text('shuttle station');
            }
            text(' ');
            if (s.msloc === 5) {
              text('shuttle hangar');
            }
            text(' ');
            if (s.msloc === 6) {
              text('Elevator room');
            }
            text(' ');
            if (s.msloc === 50) {
              text('Med bay');
            }
            text(' ');
            if (s.msloc === 51) {
              text('Rec rooms');
            }
            text(' ');
            if (s.msloc === 52) {
              text('armory');
            }
            text(' ');
            if (s.msloc === 53) {
              text('the harem');
            }
          });
          if (s.shuttleh === undefined) {
            text(' ');
            s.shuttleh = random(12, 34);
            text(' ');
          }
          if (s.msloc <= 3) {
            t.price1 = 15000;
            t.price2 = 50000;
            if (s.quest_aria >= 20) {
              text(' ');
              if (s.npc.av11.willpower <= 14 || s.npc.av11.masterlove >= 90) {
                text(' ');
                t.price1 = 7500;
                text(' ');
                t.price2 = 25000;
                text(' ');
              }
              text(' ');
            }
            if (s.quest_smr === 8) {
              text(' ');
              t.price1 = 0;
              text(' ');
              t.price2 = 0;
              text(' ');
            }
            html('<br>');
            el('center', {}, () => {
              html('<div class="uppernocut"><strong>SELECT SHUTTLE Accommodations</strong></div>');
              delete t.atms;
              html('<br> (<em>Prices include return trip.</em>) <br><br><strong>Next shuttle departure:</strong> ');
              if (s.daycount >= 90 && s.daycount <= 110) {
                html('<p class="green">Imminent!</p>');
              } else {
                text('Daily, around 9:30 a.m.');
                t.blockdep = true;
              }
            });
            html('<br><br><br><br><br><br>');
            el('div', { class: 'ulvendor' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  if (s.msloc !== 2) {
                    text(' ');
                    if (s.cash >= t.price1) {
                      link('Cargo hold', 'MS', () => {
                        s.msloc = 2;
                        s.jor = 1;
                      });
                    } else {
                      html('<p class="ulvendorown">Cargo (no funds!)</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulvendoriown">Cargo hold</p>');
                  }
                  el('div', { class: 'padd10left' }, () => {
                    html('<strong>Cost:</strong> $');
                    print(setup.formatNumber(t.price1));
                    text('/ticket');
                  });
                  html('<br>');
                });
                el('div', { class: 'resholderbig' }, () => {
                  if (s.msloc !== 3) {
                    text(' ');
                    if (s.cash >= t.price2) {
                      link('First class', 'MS', () => {
                        s.msloc = 3;
                        s.jor = 2;
                      });
                    } else {
                      html('<p class="ulvendorown">First class (no funds!)</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulvendoriown">First class</p>');
                  }
                  el('div', { class: 'padd10left' }, () => {
                    html('<strong>Cost:</strong> $');
                    print(setup.formatNumber(t.price2));
                    text('/ticket');
                  });
                  html('<br>');
                });
              });
            });
          }
          text(' ');
          if (s.msloc === 5) {
            text(' ');
            if (s.ariaass === 4) {
              html(
                ' You enter the newly secured hangar bay of USS Seneca. The enormous room is still covered in smoke, with flashlights and laser beams running like stroboscopes from patrolling rebel fighters further below. <br>' +
                  '<br><strong>Aria:</strong> <em>' +
                  "We need to get going. There's a four hour ride ahead of us. Lt. Skye, is Zephyr ready?</em><br><br>" +
                  '<strong>Lt. Skye:</strong> <em>' +
                  'More than ever, my Swallow. I actually think she likes flying. Just like you (wink). </em> ',
              );
            }
            text(' ');
            if (s.ariaass === 3 && s.adpos === 99) {
              html(' <strong>Aria:</strong> ');
              el('em', {}, () => {
                text('Icarus, Dorothea, secure the lower decks and move on toward the engine room. ');
                show(s.pcFirstName, '$pcFirstName');
                text("'s squad and I will head up to the upper decks and take out Mordecai.");
              });
              html('<br><br><strong>Ezra:</strong> <em>Alright, Swallow! Icarus squad, after me! Move!</em> ');
              s.msg1 = 1;
              text(' ');
              s.msg2 = 1;
              text(' ');
              s.msg3 = 1;
              text(' ');
              s.msg4 = 1;
              text(' ');
              s.msg5 = 1;
              text(' ');
              s.msg6 = 1;
              text(' ');
              s.msg7 = 1;
              text(' ');
              s.msg8 = 1;
              text(' ');
              s.msg9 = 1;
              text(' ');
              s.msg10 = 1;
              text(' ');
              s.pallen9 = 1;
              text(' ');
              s.pallen10 = 1;
              text(' ');
            }
            text(' ');
            if (s.rebf === undefined) {
              text(' ');
              s.adpos = 0;
              text(' ');
              s.rebf = 252;
              text(' ');
              s.repf = 250;
              text(' ');
              if (s.ariasus >= 2) {
                s.repf += 20;
              }
              text(' ');
              if (s.ariasus >= 4) {
                s.repf += 20;
              }
              text(' ');
              if (s.faction.ikaanos.control >= 30) {
                s.repf += 20;
              }
              text(' ');
              if (s.faction.ikaanos.men >= 10000) {
                s.repf += 20;
              }
              text(' ');
            }
            text(' ');
            t.repskill = 50;
            text(' ');
            t.rebskill = 0;
            text('  ');
            t.rebskill = s.faction.rebel.power;
            text(' ');
            t.rebskill *= 0.1;
            text(' ');
            t.rebskill /= 3;
            text(' ');
            if (s.mcpower >= 100) {
              t.rebskill += 10;
            }
            text(' ');
            if (s.comzep === true && s.tech <= 49) {
              t.rebskill -= 5;
            }
            text(' ');
            if (s.comzep === true && s.tech >= 75) {
              t.rebskill += 5;
            }
            text(' ');
            if (s.comzep === true && s.tech >= 100) {
              t.rebskill += 5;
            }
            text(' ');
            if (s.ranged >= 130 || s.melee >= 130) {
              t.rebskill += 2;
            }
            text(' ');
            t.rebskill = Math.round(t.rebskill);
            text(' ');
            t.repskill = Math.round(t.repskill);
            text(' ');
            s.skillroll = random(1, 50);
            text(' ');
            s.chance = t.rebskill;
            text(' ');
            s.chance -= t.repskill;
            text(' ');
            s.chance -= s.skillroll;
            text(' ');
            t.event = true;
            text(' ');
            if (s.ariaass >= 1) {
              text(' ');
              if (s.adpos === 0) {
                html(
                  ' <strong>Lt. Skye:</strong> <em>Alright, bring her in carefully! Punching codes.  <br><br>' +
                    ' YES! They seem to be a good fit. Hangar doors are opening.</em>',
                );
                s.goodhack = true;
                html(
                  '<br><br>' +
                    ' As the monstrous space ship of USS Seneca fills out the entire front windshield of ICS Zephyr, Lt. Skye begins a bumpy deacceleration that causes the ship to shake worrisomely hard. At the same time, Aria opens the comms and speaks out to everyone on board: <br>' +
                    '<br><em>' +
                    "Soldiers of The Third Republic, make yourselves ready! This is the moment we've been waiting for. A New World Order for mankind. We owe this to our race. To set everything straight. This is the final battle and I know we will win. This last obstacle will cement The Third Republic's power for generations. To glory!</em>" +
                    '<br><br>' +
                    " A muffled sound of outcries and shouts can be heard from the cargo hold when Aria's speech is over. The Swallow then looks at you, and your closest crew that've gathered on the command bridge: <br>" +
                    '<br>',
                );
                el('em', {}, () => {
                  text('Alright, ');
                  if (s.npc.av11.willpower <= 14) {
                    text('Master');
                  } else {
                    show(s.pcFirstName, '$pcFirstName');
                  }
                  text(
                    ". This is it. We'll be fighting together, side by side, all the way up to Mordecai's domains. There, I MUST kill him. For the greater good. Are you ready?",
                  );
                });
                html('<br><br>');
                el('li', {}, () => {
                  html('<strong>Assault skill (Rebels):</strong> ');
                  show(t.rebskill, '_rebskill');
                  text('.');
                });
                el('li', {}, () => {
                  html('<strong>Defence skill (Ikaanos):</strong> ');
                  show(t.repskill, '_repskill');
                  text('.');
                });
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                s.music = 21;
                text(' ');
                s.break = true;
                html(
                  " ICS Zephyr is immediately subjected to a swarm of armor-piercing 40mm projectiles as she enters the hangar. The ship's armor deflects them like raindrops on a stone wall, however, and the rebels can disembark without suffering any catastrophic losses <em>" +
                    'before</em> the actual combat has started. <br><br>',
                );
                if (s.chance >= 1) {
                  text(' ');
                  include('Success');
                  html(
                    '<br><br>' +
                      ' And the rebels score a devastating first blow to the Space Marines of USS Seneca, which have gathered en masse in the hangar. <br>' +
                      '<br><li><strong>Soldiers (Rebels):</strong> <div class="red">-10.</div></li><li><strong>' +
                      'Soldiers (Ikaanos):</strong> <div class="red">-70.</div></li>',
                  );
                  s.rebf -= 10;
                  s.repf -= 70;
                  s.faction.rebel.men -= 10;
                } else {
                  text(' ');
                  include('Fail');
                  html(
                    '<br><br>' +
                      " Unfortunately, one of the rebel commanders makes a devastating tactical mistake, causing massive losses in the ranks of Aria's army. <br>" +
                      '<br><li><strong>Soldiers (Rebels):</strong> <div class="red">-40.</div></li><li><strong>' +
                      'Soldiers (Ikaanos):</strong> <div class="red">-20.</div></li>',
                  );
                  s.rebf -= 40;
                  s.repf -= 20;
                  s.faction.rebel.men -= 40;
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                s.fullfight = true;
                html(
                  ' Another group of Space Marines emerge from a large gate as the rebels try to take command of the lower hangar room. <br>' +
                    '<br><strong>Rebel commander:</strong> <em>For The Swallow!</em><br><br>',
                );
                if (s.chance >= 1) {
                  text(' ');
                  include('Success');
                  html(
                    '<br><br>' +
                      ' The rebels succeed in securing one of the hangar control rooms as well as taking out most of the newly arrived Space Marines. <br>' +
                      '<br><li><strong>Soldiers (Rebels):</strong> <div class="red">-9.</div></li><li><strong>' +
                      'Soldiers (Ikaanos):</strong> <div class="red">-40.</div></li>',
                  );
                  s.rebf -= 9;
                  s.repf -= 40;
                  s.faction.rebel.men -= 9;
                } else {
                  text(' ');
                  include('Fail');
                  html(
                    '<br><br> Unfortunately, the rebels are pushed back by a surprisingly strong opponent. <br><br><li>' +
                      '<strong>Soldiers (Rebels):</strong> <div class="red">-30.</div></li><li><strong>' +
                      'Soldiers (Ikaanos):</strong> <div class="red">-4.</div></li>',
                  );
                  s.rebf -= 30;
                  s.repf -= 4;
                  s.faction.rebel.men -= 30;
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html(
                  ' One of the commanders, Ezra Waylen, takes command of a group of veteran soldiers and wedges them into the ranks of the space marines. <br>' +
                    '<br>',
                );
                if (s.chance >= 1) {
                  text(' ');
                  include('Success');
                  html(
                    '<br><br>' +
                      ' Commander Waylen succeeds in his brave but foolish attack, killing a swarm of enemy soldiers. <br>' +
                      '<br><li><strong>Soldiers (Rebels):</strong> <div class="red">-15.</div></li><li><strong>' +
                      'Soldiers (Ikaanos):</strong> <div class="red">-60.</div></li>',
                  );
                  s.rebf -= 15;
                  s.repf -= 60;
                  s.faction.rebel.men -= 15;
                } else {
                  text(' ');
                  include('Fail');
                  html(
                    '<br><br> Unfortunately, commander Waylen is wounded and forced to pull back! <br><br><li><strong>' +
                      'Soldiers (Rebels):</strong> <div class="red">-35.</div></li><li><strong>Soldiers (Ikaanos):</strong>' +
                      ' <div class="red">-2.</div></li>',
                  );
                  s.rebf -= 35;
                  s.repf -= 2;
                  s.faction.rebel.men -= 35;
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(
                  ' The rebels have scattered across most of the main hangar room by now, much thanks to their strength in numbers. One final push is needed to break into the elevator room, however. ',
                );
                s.explo3 = true;
                html('<br><br>');
                if (s.chance >= 1) {
                  text(' ');
                  include('Success');
                  html(
                    '<br><br>' +
                      ' The rebel commanders move forward relentlessly, killing many Space Marines. After a brutal close-combat encounter near the main hangar control room, the rest of the republic army flees into the closest airlock or surrender. <div class="green">' +
                      'Victory!</div><br><br><li><strong>Soldiers (Rebels):</strong> <div class="red">-20.</div></li><li>' +
                      '<strong>Soldiers (Ikaanos):</strong> <div class="red">-65.</div></li>',
                  );
                  s.rebf -= 20;
                  s.repf -= 65;
                  s.faction.rebel.men -= 20;
                } else {
                  text(' ');
                  include('Fail');
                  html(
                    '<br><br> Unfortunately, the rebel army lose a good number of men during their assault.  <br><br><li>' +
                      '<strong>Soldiers (Rebels):</strong> <div class="red">-45.</div></li><li><strong>' +
                      'Soldiers (Ikaanos):</strong> <div class="red">-20.</div></li>',
                  );
                  s.rebf -= 45;
                  s.repf -= 20;
                  s.faction.rebel.men -= 45;
                  if (s.rebf >= 1) {
                    html(
                      "<br>Thankfully, it's still enough to secure the hangar bay, despite the rebels' catastrophic losses.",
                    );
                    t.securedaria = true;
                  }
                  text(' ');
                }
                text(' ');
                if (s.rebf >= 1) {
                  t.securedaria = true;
                }
                text(' ');
                s.ariaass = 2;
                text(' ');
              }
              text(' ');
              if (s.rebf <= 0) {
                goto('Lost');
                s.ariadeath = true;
              }
              text(' ');
              if (s.adpos >= 1) {
                el('div', { class: 'storybottom' }, () => {
                  el('div', { class: 'row center' }, () => {
                    el('div', { class: 'resholderbig' }, () => {
                      html('<strong>REBEL FIGHTERS</strong><br>');
                      el('strong', {}, () => {
                        show(s.rebf, '$rebf');
                      });
                      html('<br>');
                    });
                    el('div', { class: 'resholderbig' }, () => {
                      html('<strong>REPUBLIC FIGHTERS</strong><br>');
                      el('strong', {}, () => {
                        show(s.repf, '$repf');
                      });
                      html('<br>');
                    });
                  });
                });
              }
              text(' ');
            } else {
              html(
                " You're standing in the enormous shuttle hangar of U.S.S. Seneca.  <br><br>" +
                  ' The 2,000-feet long expanse in front of you looks like a steel cathedral belonging to gods that left many centuries ago. <br>' +
                  '<br>',
              );
              if (s.jor === 1) {
                html(' The bumpy ride in the cargo hold has cost you <strong>5 Stamina points!</strong> ');
                s.stampoints -= 5;
                text(' ');
              }
              text(' ');
              if (s.jor === 2) {
                text(' ');
                t.ran = random(1, 5);
                html(
                  " You've enjoyed a rather comfortable ride together with the crew - who've shown you around and answered any questions you might've had about the shuttle or the U.S.S. Seneca in general. You've been given a royal treatment, fit for Ikaanos' finest Spheremasters. <br>" +
                    '<br><strong>Captain:</strong> <em>' +
                    "Alright, Sir. Just head back to the shuttle hangar when you've finished your business here.</em><br>" +
                    '<br> Your <strong>Palace Rating (+75)</strong> has increased! ',
                );
                s.palcred += 75;
                text(' ');
                if (t.ran === 1 && s.tech <= 99) {
                  html('<br><br> The ride has also improved your <strong>Science (+1)</strong> skill! ');
                  s.tech += 1;
                  text(' ');
                }
                text(' ');
                if (t.ran === 2 && s.masterint <= 89) {
                  html(
                    ' The experience of going off-planet has expanded your mind in completely new ways. Your <strong>' +
                      'INTELLIGENCE (+1)</strong> has increased! ',
                  );
                  s.masterint += 1;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
            delete s.jor;
            text(' ');
          }
          text(' ');
          if (s.msloc === 6464) {
            text(
              " You're standing in the visitor elevator room - a relatively well-maintained steel chamber that also houses a large durasteel gate to the north. ",
            );
          }
          text(' ');
          if (s.msloc === 50) {
            text(' ');
            if (s.action === 0) {
              html(
                ' You enter the legendary Medical facility aboard U.S.S. Seneca. <br><br>' +
                  ' This facility offers various forms of legendary tech, treatments and implants to whomever can afford them. ',
              );
              s.action = 1;
              text(' ');
            }
            text('  ');
            if (s.action >= 2) {
              el('div', { class: 'storybox' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'resholder lighthover' }, () => {
                    if (s.plimp[1] === 2) {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/health3butt.png');
                        },
                        () => {
                          text(' \t');
                          goto('MS');
                          text(' \t');
                          s.event = 100;
                          text(' \t');
                          s.action = 22;
                          text(' ');
                        },
                      );
                      text(' ');
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + '/Stuff/health3butt.png');
                      });
                    }
                  });
                  el('div', { class: 'resholder lighthover' }, () => {
                    if (s.s3 === undefined) {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/strykerbutt.png');
                        },
                        () => {
                          text(' \t');
                          goto('MS');
                          text(' \t');
                          s.event = 101;
                          text(' \t');
                          s.action = 22;
                          text(' ');
                        },
                      );
                      text(' ');
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + '/Stuff/strykerbutt.png');
                      });
                    }
                  });
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/tendstimabutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('MS');
                        text(' \t');
                        s.event = 9;
                        text(' \t');
                        s.action = 22;
                        text(' ');
                      },
                    );
                  });
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/comp3butt.png');
                      },
                      () => {
                        text(' \t');
                        goto('MS');
                        text(' \t');
                        s.event = 53;
                        text(' \t');
                        s.action = 22;
                        text(' ');
                      },
                    );
                  });
                });
              });
            }
            text(' ');
          }
          text('  ');
          if (s.msloc === 51) {
            text(' ');
            if (s.action === 0) {
              html(
                " You enter U.S.S. Seneca's recreational area - at least the part that's open for visitors. This deck contains many smaller bars, discussion rooms and training facilities. <br>" +
                  '<br>' +
                  ' You also spot several shady characters that huddle in narrow booths, waiting to serve newcomers with their dodgy business suggestions. This is definitely the place to procure stuff or persons that are not officially "okay" to trade with outsiders. ',
              );
              s.action = 1;
              text(' ');
            }
            text(' ');
            if (s.action === 2 || s.action === 22) {
              el('div', { class: 'row ulvendor' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  if (s.owncort === undefined) {
                    if (s.event !== 200) {
                      link("Courtier's batch", 'MS', () => {
                        s.event = 200;
                        s.action = 22;
                      });
                    } else {
                      html('<p class="ulvendorown">Courtier\'s batch</p>');
                    }
                  } else {
                    html('<p class="ulvendoriown">Courtier\'s batch</p>');
                  }
                  html('<br>');
                  if (s.ownicea === undefined) {
                    if (s.event !== 201) {
                      link('The Angel of ice', 'MS', () => {
                        s.event = 201;
                        s.action = 22;
                      });
                    } else {
                      html('<p class="ulvendorown">The angel of ice</p>');
                    }
                  } else {
                    html('<p class="ulvendoriown">The angel of ice</p>');
                  }
                });
                html('<div class="vendorright"> </div>');
              });
            }
            text(' ');
            if (s.mssleep2 === 2) {
              html(
                " You wake up after a deep, dreamless slumber, caused by the monotonous sound of U.S.S. Seneca's engines.  <br>" +
                  '<br> Your back is aching from the incommodious bunk but you feel relatively refreshed despite this. ',
              );
              if (s.mscomp === 1) {
                html(
                  '<br><br>' +
                    " Sometime during the night, you've also paid to be served by a group of Masterspherian escorts. ",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.mssleep2 === 3) {
              html(
                " You wake up feeling immensely refreshed and spend a good 30 minutes just staring down on the densly forested planet that is supposedly humanity's last home. <br>" +
                  '<br>' +
                  " You're served a freshly brewed cup of coffee from one of the servants, who also brings in a complimentary breakfast. ",
              );
              if (s.masterwill <= 49 || s.state === 0) {
                html(
                  '<br><br>' +
                    " Staying in one of The Mastersphere's most luxurious rooms has injected you with an unprecedented boost of self-confidence. <br>" +
                    '<br> Your <strong>WILLPOWER (+1)</strong> has increased! ',
                );
                s.masterwill += 1;
                text(' ');
              }
              text(' ');
              if (s.mscomp === 1) {
                html("<br><br> You've also had unlimited access to a group of sphere escorts during the night. ");
              }
              text(' ');
            }
            text(' ');
            if (s.mscomp === 2) {
              html(
                " Spending time together with The Mastersphere's famous escorts is an experience worthy of its own novel.  <br>" +
                  '<br>' +
                  " You're served by a pair of girls who work in unison to propel you into a state of unearthly ecstasy with a willingness that contains anything - orally, vaginally and anally. They're even ready to satisfy each other in front of you, or while one of them is serving you with their mouth. ",
              );
              t.ranms = random(1, 2);
              text(' ');
              if (s.fuckskill <= 79 && s.weatherroll <= 6) {
                html('<br><br> Your <strong>Copulation (+1)</strong> skill has increased! ');
                s.fuckskill += 1;
                text(' ');
              }
              text(' ');
              addhours(1);
              text(' ');
              s.daycount += 10;
              text(' ');
              s.hascummed = true;
              text(' ');
              s.cumbuild = 0;
              text(' ');
              t.blockroom = true;
              text(' ');
            }
            text('  ');
            if (s.action === 7) {
              text(' ');
              t.guests = 1;
              text(' ');
              t.guests += s.followers;
              text(' ');
              t.price = 200;
              text(' ');
              t.price2 = 5000;
              text(' ');
              t.fow = 1;
              text(' ');
              t.fow += s.followers;
              text(' ');
              if (s.followers >= 1) {
                t.price *= t.fow;
                t.price2 *= t.fow;
              }
              text(' ');
              if (s.mscomp >= 1) {
                text(' ');
                t.price2 += 400;
                text(' ');
                t.price += 400;
                text(' ');
              }
              text(' ');
              if (s.action2 === 1) {
                s.mspricesl = t.price;
              }
              text(' ');
              if (s.action2 === 2) {
                s.mspricesl = t.price2;
              }
              html(
                " You're able to rent either a simple bunk chamber or a suite with a world-class view over Raana. Prices are astronomically different, however. <br>" +
                  '<br><br><br>',
              );
              el('div', { class: 'row ulvendor' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  if (s.action2 !== 1) {
                    text(' ');
                    if (s.cash >= t.price) {
                      link('Standard', 'MS', () => {
                        s.action2 = 1;
                        s.mssleep = 2;
                      });
                    } else {
                      html('<p class="ulvendorown">standard</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulvendoriown">standard</p>');
                  }
                  html('  <strong>Total price:</strong> $');
                  print(setup.formatNumber(t.price));
                });
                el('div', { class: 'vendorleft' }, () => {
                  if (s.action2 !== 2) {
                    text(' ');
                    if (s.cash >= t.price) {
                      link('Imperial', 'MS', () => {
                        s.action2 = 2;
                        s.mssleep = 3;
                      });
                    } else {
                      html('<p class="ulvendorown">Imperial </p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulvendoriown">Imperial</p>');
                  }
                  html('  <strong>Total price:</strong> $');
                  print(setup.formatNumber(t.price2));
                });
              });
              el('div', { class: 'storybottom' }, () => {
                el('center', {}, () => {
                  if (s.mscomp === undefined && s.cash >= 7000) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('escorts ($400)', 'MS', () => {
                        s.mscomp = 1;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">escorts ($400)</p>');
                  }
                  el('div', { class: 'tex18px' }, () => {
                    html('<strong>GUESTS</strong><br>');
                    show(t.guests, '_guests');
                  });
                });
              });
            }
            text(' ');
          }
          text('   ');
          if (s.msloc === 52) {
            text(' ');
            if (s.action === 0) {
              html(
                " You enter USS Seneca's armory. <br><br>" +
                  ' This facility offers unique weaponry and ammo to whomever can afford them. ',
              );
              s.action = 1;
              text(' ');
            }
            text('  ');
            if (s.action >= 2) {
              el('div', { class: 'storybox' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'resholder lighthover' }, () => {
                    if (s.owndefiler === undefined) {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + '/Weapons/minigunbutt.png');
                        },
                        () => {
                          text(' \t');
                          goto('MS');
                          text(' \t');
                          s.event = 205;
                          text(' \t');
                          s.action = 22;
                          text(' ');
                        },
                      );
                      text(' ');
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + '/Weapons/minigunbutt.png');
                      });
                    }
                  });
                  el('div', { class: 'resholder lighthover' }, () => {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Stuff/buttempty.png');
                    });
                  });
                  el('div', { class: 'resholder lighthover' }, () => {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Stuff/buttempty.png');
                    });
                  });
                  el('div', { class: 'resholder lighthover' }, () => {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Stuff/buttempty.png');
                    });
                  });
                });
              });
            }
            text(' ');
          }
          text('   ');
          if (s.msloc === 53) {
            text(' ');
            t.inharem = true;
            text(' ');
            include('RanTexts');
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.msloc === 2) {
            text(' ');
            s.ticket = 15000 * s.crew;
            text(' ');
            s.ticket += 15000;
            text(' ');
            if (s.quest_aria >= 20) {
              text(' ');
              if (s.npc.av11.willpower <= 14 || s.npc.av11.masterlove >= 90) {
                text(' ');
                s.ticket = 7500 * s.crew;
                text(' ');
                s.ticket += 7500;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 8) {
              text(' ');
              s.ticket = 0;
              text(' ');
            }
            text(' ');
          }
          if (s.msloc === 3) {
            text(' ');
            s.ticket = 50000 * s.crew;
            text(' ');
            s.ticket += 50000;
            text(' ');
            if (s.quest_aria >= 20) {
              text(' ');
              if (s.npc.av11.willpower <= 14 || s.npc.av11.masterlove >= 90) {
                text(' ');
                s.ticket = 25000 * s.crew;
                text(' ');
                s.ticket += 25000;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.quest_smr === 8) {
              text(' ');
              s.ticket = 0;
              text(' ');
            }
            text(' ');
          }
          if (s.msloc >= 2 && s.msloc <= 4) {
            el('div', { class: 'vendorpicwalton' }, () => {
              html(
                '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DESTINATION: RAANA-2</div>' +
                  '</strong></center><br>',
              );
              image(s.imgpath + 'Stuff/shuttle1.png');
            });
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorinfonew' }, () => {
                el('em', {}, () => {
                  text(' ');
                  t.pass2 = s.crew;
                  text(' ');
                  t.pass = s.crew;
                  text(' ');
                  t.pass += 1;
                  text(' ');
                  t.pass2 += 1;
                  text(' ');
                  t.pass += s.weatherroll;
                  text(' ');
                  s.pass += s.lossroll;
                  text(' ');
                  t.crew = 2;
                  text(' ');
                  t.crew += s.lossroll;
                  html(' <strong>Ship:</strong> ');
                  if (s.weatherroll === 1) {
                    text(' HMS Clarke ');
                  }
                  text(' ');
                  if (s.weatherroll === 2) {
                    text(' Defilon ');
                  }
                  text(' ');
                  if (s.weatherroll === 3) {
                    text(' USS Govinda (shuttle 35L) ');
                  }
                  text(' ');
                  if (s.weatherroll === 4) {
                    text(' USS Govinda (shuttle 36L) "rebuilt" ');
                  }
                  text(' ');
                  if (s.weatherroll === 5) {
                    text(' ICR Beryllia ');
                  }
                  text(' ');
                  if (s.weatherroll === 6) {
                    text(' ICR Irendoria ');
                  }
                  text(' ');
                  if (s.weatherroll >= 7) {
                    text(' ICR Achala ');
                  }
                  html('<br><strong>Crew:</strong> ');
                  show(t.crew, '_crew');
                  html('<br>');
                  delete s.skyhere;
                  html('<strong>Captain:</strong>  ');
                  if (s.weatherroll === 1) {
                    text(' Lt. Jack Adama ');
                  }
                  text(' ');
                  if (s.weatherroll === 2) {
                    text(' Lt. Robert Faar ');
                  }
                  text(' ');
                  if (s.weatherroll === 3) {
                    text(' Lt. Daniel Tooe ');
                  }
                  text(' ');
                  if (s.weatherroll === 4) {
                    text(' Cpt. Rorik Malmqvist ');
                  }
                  text(' ');
                  if (s.weatherroll === 5) {
                    text(' Cpt. Frederic Holmes ');
                  }
                  text(' ');
                  if (s.weatherroll >= 6) {
                    text(' Lt. Milou Skye ');
                    s.skyehere = true;
                    text(' ');
                  }
                  html('<br><strong>Passengers (my crew):</strong> ');
                  show(t.pass2, '_pass2');
                  html('<br><strong>Passengers (total):</strong> ');
                  show(t.pass, '_pass');
                  html('<br>');
                });
              });
              el('div', { class: 'vendorbuynew' }, () => {
                if (s.cash >= s.ticket) {
                  el('center', {}, () => {
                    html('<strong>TICKET PRICE:</strong> $');
                    print(setup.formatNumber(s.ticket));
                  });
                } else {
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      text('Insufficient funds ($');
                      print(setup.formatNumber(s.ticket));
                      text(')');
                    });
                  });
                }
                html('<br><br>');
                if (s.cash >= s.ticket && t.blockdep !== true) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('DEPART!', 'MSz', () => {
                      s.cash -= s.ticket;
                      s.break = true;
                      s.music = 19;
                      s.ticket = 0;
                      s.ship = true;
                    });
                  });
                } else {
                  html('<p class="ulvendorown">DEPART!</p>');
                }
              });
            });
          }
          text(' ');
          if (s.msloc === 5 && s.ariaass === undefined) {
            text(' ');
            if (s.weatherroll >= 6) {
              text(' ');
              image(s.imgpath + 'Exterior/hangar.jpg');
              text(' ');
            } else if (s.weatherroll === 3) {
              text(' ');
              image(s.imgpath + 'Exterior/hangar3.jpg');
              text(' ');
            } else if (s.weatherroll === 2) {
              text(' ');
              image(s.imgpath + 'Exterior/hangar4.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/hangar2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.ariaass === 4 && s.msloc === 5) {
            text(' ');
            image(s.imgpath + 'Exterior/hangar3.jpg');
            text(' ');
          }
          text(' ');
          if (s.ariaass === 1 || s.ariaass === 2 || s.ariaass === 3) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aria16.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1 && s.adpos !== 3 && s.adpos !== 99) {
              text(' ');
              image(s.imgpath + 'qpics/aria16b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/aria16c.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 99) {
              text(' ');
              image(s.imgpath + 'qpics/aria16d.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.msloc === 50 || s.msloc === 51) {
            text(' ');
            if (s.action <= 2 && s.mssleep === undefined && t.blockroom !== true) {
              text(' ');
              if (s.msloc === 50) {
                text(' ');
                image(s.imgpath + 'Exterior/medbay.jpg');
                text(' ');
              }
              text(' ');
              if (s.msloc === 51) {
                text(' ');
                image(s.imgpath + 'Exterior/msrec.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.msloc === 51 && s.action === 7) {
              text(' ');
              image(s.imgpath + 'Interiors/mssleep1.jpg');
              text(' ');
            }
            text(' ');
            if (s.mscomp !== 2) {
              text(' ');
              if (s.msloc === 51 && s.mssleep2 === 2) {
                text(' ');
                image(s.imgpath + 'Interiors/mssleep2.jpg');
                text(' ');
                delete s.mssleep2;
                text(' ');
                delete s.mssleep;
                text(' ');
              }
              text(' ');
              if (s.msloc === 51 && s.mssleep2 === 3) {
                text(' ');
                image(s.imgpath + 'Interiors/mssleep3.jpg');
                text(' ');
                delete s.mssleep2;
                text(' ');
                delete s.mssleep;
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ranms === 1) {
                text(' ');
                image(s.imgpath + 'Interiors/mssleep4.jpg');
                text(' ');
                delete s.mscomp;
                text(' ');
              }
              text(' ');
              if (t.ranms === 2) {
                text(' ');
                image(s.imgpath + 'Interiors/mssleep5.jpg');
                text(' ');
                delete s.mscomp;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 22) {
              text(' ');
              include('GenBuy');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action <= 2 && s.msloc === 52) {
            text(' ');
            image(s.imgpath + 'Interiors/armory.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 22 && s.msloc === 52) {
            text(' ');
            include('GenBuy');
            text(' ');
          }
          text('  ');
          if (s.msloc === 53) {
            text(' ');
            if (s.adpos <= 0) {
              text(' ');
              image(s.imgpath + 'Interiors/mordharem1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'Interiors/mordharem_event' + s.haremlec + '.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'Interiors/mordharem2.jpg');
              text(' ');
            }
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.msloc === 5) {
              text(' ');
              if (s.ariaass === 3) {
                html('<p class="usedpass">Push forward!</p>');
                link('Onwards', 'MSmap', () => {
                  s.msloc = 6;
                });
                text(' ');
                t.securedaria = true;
                text(' ');
                t.dumblock = true;
                text(' ');
              }
              text(' ');
              if (s.ariaass === 1) {
                text(' ');
                if (s.adpos === 0) {
                  link('Land!', 'MS', () => {
                    s.adpos = 1;
                  });
                }
                text(' ');
                if (s.adpos === 1) {
                  html('<p class="usedpass">Land!</p>');
                  link('Continue', 'MS', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 2) {
                  text(' ');
                  link('Push forward!', 'MS', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 3) {
                  html('<p class="usedpass">Push forward!</p>');
                  link('Continue', 'MS', () => {
                    s.adpos = 4;
                  });
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (t.securedaria !== true) {
                  text(' ');
                  link('Enter elevator room', 'MSmap', () => {
                    s.msloc = 6;
                    s.gateopen = true;
                  });
                  text(' ');
                } else {
                  text(' ');
                  if (t.dumblock !== true) {
                    text(' ');
                    link('Continue', 'MS', () => {
                      s.ariaass = 3;
                      s.adpos = 99;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.msloc === 50 || s.msloc === 52) {
              text(' ');
              link('browse wares', 'MS', () => {
                s.action = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.msloc === 51 && s.mscomp !== 1) {
              text(' ');
              if (s.action !== 2) {
                text(' ');
                link('offers & tasks', 'MS', () => {
                  s.action = 2;
                });
                text(' ');
              } else {
                html('<p class="usedpass">offers &amp; tasks</p>');
              }
              text(' ');
              if (s.action2 !== 1 && s.action2 !== 2) {
                text(' ');
                if (s.action !== 7) {
                  text(' ');
                  link('rent room', 'MS', () => {
                    s.action = 7;
                    s.comesfromms = false;
                  });
                  text(' ');
                } else {
                  html('<p class="usedpass">rent room</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.msloc === 53) {
              text('  ');
              if (s.haremlec >= 4) {
                t.blocker = true;
              }
              text(' ');
              if (s.adpos !== 1 && s.harempart === undefined && t.blocker === undefined) {
                link('participate', 'MS', () => {
                  s.adpos = 1;
                });
              } else {
                html('<p class="usedpass">participate</p>');
              }
              text(' ');
              if (s.adpos !== 2 && s.haremaria === undefined && s.smraria === undefined) {
                link('talk to aria', 'MS', () => {
                  s.adpos = 2;
                });
              } else {
                html('<p class="usedpass">talk to Aria</p>');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.msloc === 52) {
              text(' ');
              link('Leave', 'MSmap', () => {
                s.msloc = 23;
              });
              text(' ');
            }
            text(' ');
            if (s.msloc <= 3) {
              text(' ');
              link('Leave', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.msloc === 5 && s.ariaass !== 1 && s.ariaass !== 2 && t.securedaria !== true) {
              text(' ');
              link('Return to Raana', 'Palace', () => {
                s.break = true;
                s.music = 1;
                s.spaceland = true;
                s.retfromms = true;
              });
              text(' ');
              t.skyeok = true;
              text(' ');
              if (s.quest_skye >= 2) {
                t.skyeok = false;
              }
              text(' ');
              if (s.skyehere === true && t.skyeok === true) {
                text(' ');
                link('Interact with Lt. Skye', 'MScaving', () => {
                  s.mscaving = 39;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.msloc === 50 || s.msloc === 51) {
              text(' ');
              if (s.mscomp === 1 && s.comesfromms === true) {
                text(' ');
                link('Use escorts', 'MS', () => {
                  s.mscomp = 2;
                  s.comesfromms = false;
                });
                text(' ');
              } else {
                text(' ');
                link('Leave', 'MSmap', () => {
                  s.msloc = 22;
                });
                text(' ');
              }
              text(' ');
              if (s.msloc === 51 && s.action2 >= 1) {
                text(' ');
                t.mssleepy = true;
                text(' ');
                include('Conclude');
                text(' ');
                s.tavernroom = 3;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.msloc === 53) {
              text(' ');
              link('Leave', 'MSmap', () => {
                s.msloc = 30;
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
          include('HomeGo');
        });
      });
    });
  });
}
