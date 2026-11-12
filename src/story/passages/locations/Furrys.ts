// Migrated from Twine passage "Furrys" (tags: no-transition gray).
import { either, el, html, image, include, link, random, s, show, t, text, values } from '../../api';

export const meta = { name: 'Furrys', tags: ['no-transition', 'gray'] };

export default function p_Furrys() {
  el('div', { id: 'borderwrapwborder' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          s.noshow = true;
          s.wopos = 6;
          if (s.quest_valerie >= 3 && s.furryday === 5) {
            text(' ');
            if (s.npc.av41.state >= 1) {
              text(' ');
              s.furryday = 4;
              text(' ');
            }
            text(' ');
          }
          include('GirlCheck');
          text(' ');
          if (s.plimp[2] >= 1 && s.cumbuild <= 0 && s.stampoints >= 5 && s.masterhealth >= 10) {
            s.cumbuild += 2;
            s.hascummed = false;
          }
          text(' ');
          if (s.adpos >= 0) {
            text(' ');
            t.turnround = true;
            text(' ');
            delete s.adpos;
            text(' ');
          }
          text(' ');
          if (s.action5 !== true) {
            include('WeatherTimeEffect');
          }
          html('<div class="headsign">FURRY\'S TAVERN</div>');
          if (s.action1b === true && s.furry_round !== 3) {
            html(' <strong>The tavern is currently closed, check back at 6 pm!</strong> ');
            delete s.break;
            text(' ');
            delete s.music;
            text(' ');
          }
          text('  ');
          if (s.comesback === true) {
            text(' ');
            t.turnround = true;
            text(' ');
            delete s.comesback;
            text(' ');
          }
          text(' ');
          if (s.action1 === false && s.action1b === false) {
            html(" You're inside Furry's tavern - a grimy, smoke-filled bar for the lower middle classes. <br><br>");
            t.turnround = true;
            if (s.furryday === 1) {
              text(
                'Tonight\'s entertainment is "The two sisters" - a naked duo dancing away their tattooed and heavily pierced bodies up on the main stage.',
              );
            }
            text(' ');
            if (s.furryday === 2) {
              text(
                "Tonight's entertainment is \"Blowjobs on the house\" - five young slaves crawling about underneath the tables, giving out sloppy blowjobs to as many customers as possible. The tavern is filled with people, so they're in for a long night's work.",
              );
            }
            text(' ');
            if (s.furryday === 3) {
              text(
                'Tonight\'s entertainment is "Irish Jenny" - a skilled singer that\'s doing her suggestive performance completely naked and oiled with glistering lubricants from head to toe. Her slim, teenage body is mesmerising to look at and causes an atmosphere of unusual calmness througout the entire tavern. ',
              );
            }
            text(' ');
            if (s.furryday === 4) {
              text(
                'Tonight\'s entertainment is "The caged ladies" - a troup of five naked slaves, locked in cramped cages and placed in each corner of the tavern\'s main hall.',
              );
            }
            text(' ');
            if (s.furryday === 5) {
              text(
                "Tonight's entertainment is \"Valerie Borsow\" - a skilled erotic dancer that's doing her suggestive performance up on the main stage. Tribal tattoos cover the girl's body, telling of her foreign heritage, while a heavy collar makes sure the girl will be recognized if she'd attempt to escape.",
              );
            }
            text(' ');
            if (s.mctraitpin >= 100) {
              html('<br><br>');
              t.ranf = random(1, 5);
              t.ranf2 = random(1, 8);
              if (t.ranf === 1) {
                html(
                  'You immediately spot the attention of one of Mr. Furry’s guards. The two of you have a complicated past as you had to "sacrifice" him during a heist a couple of years ago – which made him end up as a ranch slave for five years. He’ll surely have his eyes on you for the rest of the night. <br>' +
                    '<br><strong>All Gambling rolls receive a -5 penalty!</strong> ',
                );
              }
              text(' ');
              if (t.ranf === 2) {
                html(
                  "Your entry hasn't gone unnoticed – you receive several nods and mumbled greetings from various dodgy people who know who you are due to past <em>" +
                    'business ventures</em>.',
                );
              }
              text(' ');
              if (t.ranf >= 3) {
                text(' ');
                if (s.days <= 4) {
                  text("Furry's Tavern is far from an unfamiliar place and you're");
                } else {
                  text("You're");
                }
                html(" greeted by an old accomplice that you've had dealings with in the past. <br><br>");
                if (t.ranf2 === 1) {
                  html('<strong>Punk:</strong> <em>Oh, it\'s the "Don". How\'s business?</em>');
                }
                text('   ');
                if (t.ranf2 === 2) {
                  html('<strong>Punk:</strong> <em>Happy to see you, don. </em>');
                }
                text('   ');
                if (t.ranf2 === 3) {
                  html('<strong>Brawler:</strong> ');
                  el('em', {}, () => {
                    if (s.days <= 90) {
                      text('I heard about your brother. Shame. ');
                    } else {
                      text('Hey, ');
                      show(s.pcFirstName, '$pcFirstName');
                      text(". Let me know if you're down for a game of cards.");
                    }
                  });
                }
                text('   ');
                if (t.ranf2 === 4) {
                  html(
                    '<strong>Elite Punk:</strong> <em>' +
                      'Hey, wise guy (smile). Join us for a game of cards later, okay?</em>',
                  );
                }
                text('   ');
                if (t.ranf2 === 5) {
                  html('<strong>Bandit:</strong> <em>Brother! Happy to see you, man.</em>');
                }
                text('   ');
                if (t.ranf2 === 6) {
                  html('<strong>Vagrant:</strong> ');
                  el('em', {}, () => {
                    if (s.weatherroll <= 2) {
                      text(
                        "Hey! I guess the rain brought you here as well. Let me know if you're up for some darts later.",
                      );
                    } else {
                      text('Brother! (raises his glass)');
                    }
                  });
                }
                text('   ');
                if (t.ranf2 === 7) {
                  html(
                    '<strong>Vagrant:</strong> <em>(Laughter) Well look who it is! Hide your daughters everyone!</em>',
                  );
                }
                text('   ');
                if (t.ranf2 === 8) {
                  html('<strong>Shady Dave:</strong> ');
                  el('em', {}, () => {
                    text(
                      'Brother! (Laughter) I hope you didn’t come to complain about my wares. (Raises his glass) Happy to see you either way, ',
                    );
                    show(s.pcFirstName, '$pcFirstName');
                    text('. ');
                  });
                }
                text('   ');
              }
              text(' ');
            }
            text(' ');
            s.action1 = true;
            text(' ');
          }
          text(' ');
          if (s.action2 === true && s.intalk === false && s.action5 === false) {
            html(
              " Each round of drinks will last for roughly two hours and might present you with unique options related to tonight's entertainment, as well as offer hidden quests or other important information. <br>" +
                '<br>',
            );
            t.noshowover = true;
            if (s.furry_round === 0) {
              text(' ');
              t.turnround = true;
              text(' ');
            }
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                html('<br>');
                if (s.furry_round === 0) {
                  text(' ');
                  if (s.play <= 0) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Round one', 'Furrys', () => {
                        s.furry_round += 1;
                        s.event5b = false;
                        s.event6b = false;
                        s.event7b = false;
                        s.event7c = false;
                        s.drunk += 2;
                        s.action4b = false;
                        s.noevent = false;
                        s.furry1 = false;
                        s.furry2 = false;
                        s.furry3 = false;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Round one</p>');
                  }
                  html('<br><p class="ulvendorown">Round two</p><br><p class="ulvendorown">Round three</p><br>');
                }
                text(' ');
                if (s.furry_round === 1) {
                  html('<p class="ulvendoriown">Round one</p><br>');
                  if (s.play <= 0) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Round two', 'Furrys', () => {
                        s.furry_round += 1;
                        s.event5b = false;
                        s.event6b = false;
                        s.event7b = false;
                        s.event7c = false;
                        s.drunk += 2;
                        s.action4b = false;
                        s.noevent = false;
                        s.furry1 = false;
                        s.furry2 = false;
                        s.furry3 = false;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Round two</p>');
                  }
                  html('<br><p class="ulvendorown">Round three</p><br>');
                }
                text(' ');
                if (s.furry_round === 2) {
                  html('<p class="ulvendoriown">Round one</p><br><p class="ulvendoriown">Round two</p><br>');
                  if (s.play <= 0) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Round three', 'Furrys', () => {
                        s.furry_round += 1;
                        s.event5b = false;
                        s.event6b = false;
                        s.event7b = false;
                        s.event7c = false;
                        s.drunk += 2;
                        s.action4b = false;
                        s.noevent = false;
                        s.furry1 = false;
                        s.furry2 = false;
                        s.furry3 = false;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Round three</p>');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.furry_round === 3) {
                  html(
                    '<p class="ulvendoriown">Round one</p><br><p class="ulvendoriown">Round two</p><br>' +
                      '<p class="ulvendoriown">Round three</p>',
                  );
                }
              });
              html('<div class="vendorright"> </div>');
            });
          }
          text(' ');
          if (
            s.action3 === true ||
            s.action4 === true ||
            s.action5 === true ||
            s.action6 === true ||
            s.action7 === true
          ) {
            text(' ');
            include('FurryText');
            text(' ');
          } else {
            text(' ');
            if (s.furry_round >= 3 && t.noshowover !== true) {
              html('<center><br><strong>The party is over for tonight! Welcome back tomorrow!</strong></center>');
            }
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (
            s.action5 === true &&
            s.action6 === false &&
            s.hascummed === false &&
            s.action6 !== true &&
            s.action7 !== true
          ) {
            text(' ');
            if (s.descroll4 === 1 && s.nsfw === undefined) {
              text(' ');
              image(s.imgpath + 'Interiors/elianapres.jpg');
              text(' ');
            }
            text(' ');
            if (s.descroll4 === 2 && s.nsfw === undefined) {
              text(' ');
              image(s.imgpath + 'Interiors/rositapres.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === true && s.nsfw === undefined) {
            text(' ');
            if (s.pics === 2) {
              text(' ');
              if (s.descroll4 === 1) {
                text(' ');
                image(s.imgpath + 'Interiors/elianawalk.jpg');
                text(' ');
              }
              text(' ');
              if (s.descroll4 === 2) {
                text(' ');
                image(s.imgpath + 'Interiors/rositawalk.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pics === 3) {
              text(' ');
              if (s.descroll4 === 1) {
                text(' ');
                image(s.imgpath + 'Interiors/eliana.jpg');
                text(' ');
              }
              text(' ');
              if (s.descroll4 === 2) {
                text(' ');
                image(s.imgpath + 'Interiors/rosita.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pics === 4) {
              text(' ');
              if (s.descroll4 === 1) {
                text(' ');
                image(s.imgpath + 'Interiors/elianabj.jpg');
                text(' ');
              }
              text(' ');
              if (s.descroll4 === 2) {
                text(' ');
                image(s.imgpath + 'Interiors/rositabj.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pics === 5) {
              text(' ');
              if (s.descroll4 === 1) {
                text(' ');
                image(s.imgpath + 'Interiors/elianamcum.jpg');
                text(' ');
              }
              text(' ');
              if (s.descroll4 === 2) {
                text(' ');
                image(s.imgpath + 'Interiors/rositamcum.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pics === 6) {
              text(' ');
              if (s.descroll4 === 1) {
                text(' ');
                image(s.imgpath + 'Interiors/elianafcum.jpg');
                text(' ');
              }
              text(' ');
              if (s.descroll4 === 2) {
                text(' ');
                image(s.imgpath + 'Interiors/rositafcum.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pics === 7) {
              text(' ');
              if (s.descroll4 === 1) {
                text(' ');
                image(s.imgpath + 'Interiors/elianacum.jpg');
                text(' ');
              }
              text(' ');
              if (s.descroll4 === 2) {
                text(' ');
                image(s.imgpath + 'Interiors/rositacum.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pics === 8) {
              text(' ');
              if (s.descroll4 === 1) {
                text(' ');
                image(s.imgpath + 'Interiors/elisoc.jpg');
                text(' ');
              }
              text(' ');
              if (s.descroll4 === 2) {
                text(' ');
                image(s.imgpath + 'Interiors/rositasoc.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.action1b === true) {
            text(' ');
            image(s.imgpath + 'Interiors/furryclose.jpg');
            text(' ');
          }
          text(' ');
          if (t.turnround === true && s.intalk === false && s.action5 !== true) {
            text(' ');
            if (s.weatherroll <= 2) {
              text(' ');
              image(s.imgpath + 'Interiors/furry.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/furry2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.intalk === true) {
            text(' ');
            if (t.furrymeet === 1) {
              text(' ');
              image(s.imgpath + 'Interiors/meetfurry1.jpg');
              text(' ');
            } else if (t.furrymeet === 2) {
              text(' ');
              image(s.imgpath + 'Interiors/meetfurry2.jpg');
              text(' ');
            } else if (t.furrymeet === 3) {
              text(' ');
              image(s.imgpath + 'Interiors/meetfurry3.jpg');
              text(' ');
            } else if (t.furrymeet === 4) {
              text(' ');
              image(s.imgpath + 'Interiors/meetfurry4.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/meetfurry2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action2 === true && s.furry_round >= 1 && s.action5 === false && t.turnround !== true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'talktraitpic' }, () => {
                html('<div class="tex19px"><br></div><div class="signvendor">EVENTS</div>');
                if (s.action4b === false && s.noevent === false) {
                  el('div', { class: 'tex14px padd10side' }, () => {
                    include('FurryText');
                  });
                }
                text(' ');
                if (s.play === 1) {
                  el('div', { class: 'ulvendor' }, () => {
                    html('<br><br>');
                    link('Begin!', 'Furrys', () => {
                      s.play = -1;
                    });
                  });
                }
              });
              el('div', { class: 'picstats' }, () => {
                html('<div class="signvendor">OPTIONS</div>');
                s.noevent = false;
                if (s.cash >= 3 && s.event5b === false && s.play <= 0 && s.furry1 !== true) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Play darts ($3)', 'Furrys', () => {
                      s.event5 = true;
                      s.event5b = true;
                      s.play = 1;
                      s.event7c = true;
                      s.action4b = false;
                      s.furry1 = true;
                    });
                  });
                } else {
                  html('<p class="ulvendorown">Play darts ($3)</p>');
                }
                text(' ');
                if (s.cash >= 20 && s.event6b === false && s.play <= 0 && s.furry2 !== true) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Play cards ($20)', 'Furrys', () => {
                      s.event6 = true;
                      s.event6b = true;
                      s.play = 1;
                      s.event7c = true;
                      s.action4b = false;
                      s.furry2 = true;
                    });
                  });
                } else {
                  html('<p class="ulvendorown">Play cards ($20)</p>');
                }
                text(' ');
                if (s.event7b === false && s.play <= 0 && s.furry3 !== true) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Socialize', 'Furrys', () => {
                      s.event7 = true;
                      s.event7b = true;
                      s.action4b = false;
                      s.furry3 = true;
                      s.fochance = true;
                    });
                  });
                } else {
                  html('<p class="ulvendorown">Socialize</p>');
                }
                html('<div class="tex5px"><br></div>');
                el('div', { class: 'center tex14px' }, () => {
                  html("<strong>TONIGHT'S GAINS</strong><br><strong>Influence:</strong> ");
                  if (s.furry_cred >= 0) {
                    text('+');
                  }
                  show(s.furry_cred, '$furry_cred');
                  html(' pts<br>');
                  t.show1 = s.furry_cash;
                  if (s.furry_cash < 0) {
                    t.show1 *= -1;
                  }
                  html('<strong>Cash earnings:</strong> ');
                  if (s.furry_cash < 0) {
                    text('-');
                  } else {
                    text('+');
                  }
                  text('$');
                  show(t.show1, '_show1');
                  html('<br><div class="tex7px"><br></div><strong>TONIGHT\'S SPECIAL</strong><br>');
                  if (s.furryday === 1) {
                    text('"The two sisters"');
                  }
                  text(' ');
                  if (s.furryday === 2) {
                    text('"Blowjobs on the house"');
                  }
                  text(' ');
                  if (s.furryday === 3) {
                    text('"Irish Jenny"');
                  }
                  text(' ');
                  if (s.furryday === 4) {
                    text('"The caged ladies"');
                  }
                  text(' ');
                  if (s.furryday === 5) {
                    text('"Valerie Borsow"');
                  }
                  html('<br><div class="tex5px"><br></div><strong>FOLLOWERS</strong><br>');
                  if (s.fochance === true) {
                    text(' ');
                    t.ran1 = random(1, 5);
                    text(' ');
                    t.ran2 = random(1, 5);
                    text(' ');
                    t.ran3 = random(1, 5);
                    text(' ');
                    t.ran4 = random(1, 5);
                    text(' ');
                    if (s.cs1_age >= 15 && s.cs1_aff <= 59 && t.ran1 <= 2) {
                      s.cs1_aff += 1;
                      t.cs1up2 = 1;
                    }
                    text(' ');
                    if (s.cs2_age >= 15 && s.cs2_aff <= 59 && t.ran2 <= 2) {
                      s.cs2_aff += 1;
                      t.cs2up2 = 1;
                    }
                    text(' ');
                    if (s.cs3_age >= 15 && s.cs3_aff <= 59 && t.ran3 <= 2) {
                      s.cs3_aff += 1;
                      t.cs3up2 = 1;
                    }
                    text(' ');
                    if (s.cs4_age >= 15 && s.cs4_aff <= 59 && t.ran4 <= 2) {
                      s.cs4_aff += 1;
                      t.cs4up2 = 1;
                    }
                    text(' ');
                    if (s.cs1_actnpc >= 0) {
                      t.cs1up = s.cs1_actnpc;
                    }
                    text(' ');
                    if (s.cs2_actnpc >= 0) {
                      t.cs2up = s.cs2_actnpc;
                    }
                    text(' ');
                    if (s.cs3_actnpc >= 0) {
                      t.cs3up = s.cs3_actnpc;
                    }
                    text(' ');
                    if (s.cs4_actnpc >= 0) {
                      t.cs4up = s.cs4_actnpc;
                    }
                    text(' ');
                    delete s.fochance;
                    text(' ');
                  }
                  if (s.cs1_girlid >= 1) {
                    show(s.cs1_name, '$cs1_name');
                    text(' ');
                    if (t.cs1up2 >= 0) {
                      html('<div class="green blink_me">Affection (+1)!</div>');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.cs2_girlid >= 1) {
                    show(s.cs2_name, '$cs2_name');
                    text(' ');
                    if (t.cs2up2 >= 0) {
                      html('<div class="green blink_me">Affection (+1)!</div>');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.cs3_girlid >= 1) {
                    show(s.cs3_name, '$cs3_name');
                    text(' ');
                    if (t.cs3up2 >= 0) {
                      html('<div class="green blink_me">Affection (+1)!</div>');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.cs4_girlid >= 1) {
                    show(s.cs4_name, '$cs4_name');
                    text(' ');
                    if (t.cs4up2 >= 0) {
                      html('<div class="green blink_me">Affection (+1)!</div>');
                    }
                  }
                  text(' ');
                  for (t.csup of values(s.npc)) {
                    text(' ');
                    if (t.cs1up >= 1 && t.cs1up === t.csup.actnpc) {
                      text(' ');
                      if (t.csup.masterlove <= 59) {
                        t.csup.masterlove += 1;
                      }
                      text(' ');
                      if (t.csup.traitextro >= 25 && t.csup.traitpure <= 50) {
                        t.csup.happiness += 1;
                      }
                      text(' ');
                      if (t.csup.traitatt >= 95) {
                        t.csup.traitatt -= 1;
                      }
                      text(' ');
                      if (t.csup.tempstamina >= 10) {
                        t.csup.tempstamina -= either(1, 2, 3);
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.cs2up >= 1 && t.cs2up === t.csup.actnpc) {
                      text(' ');
                      if (t.csup.masterlove <= 59) {
                        t.csup.masterlove += 1;
                      }
                      text(' ');
                      if (t.csup.traitextro >= 25 && t.csup.traitpure <= 50) {
                        t.csup.happiness += 1;
                      }
                      text(' ');
                      if (t.csup.traitatt >= 95) {
                        t.csup.traitatt -= 1;
                      }
                      text(' ');
                      if (t.csup.tempstamina >= 10) {
                        t.csup.tempstamina -= either(1, 2, 3);
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.cs3up >= 1 && t.cs3up === t.csup.actnpc) {
                      text(' ');
                      if (t.csup.masterlove <= 59) {
                        t.csup.masterlove += 1;
                      }
                      text(' ');
                      if (t.csup.traitextro >= 25 && t.csup.traitpure <= 50) {
                        t.csup.happiness += 1;
                      }
                      text(' ');
                      if (t.csup.traitatt >= 95) {
                        t.csup.traitatt -= 1;
                      }
                      text(' ');
                      if (t.csup.tempstamina >= 10) {
                        t.csup.tempstamina -= either(1, 2, 3);
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.cs4up >= 1 && t.cs4up === t.csup.actnpc) {
                      text(' ');
                      if (t.csup.masterlove <= 59) {
                        t.csup.masterlove += 1;
                      }
                      text(' ');
                      if (t.csup.traitextro >= 25 && t.csup.traitpure <= 50) {
                        t.csup.happiness += 1;
                      }
                      text(' ');
                      if (t.csup.traitatt >= 95) {
                        t.csup.traitatt -= 1;
                      }
                      text(' ');
                      if (t.csup.tempstamina >= 10) {
                        t.csup.tempstamina -= either(1, 2, 3);
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                });
              });
            });
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action1 === true) {
              text(' ');
              if (s.intalk === false && s.action5 === false) {
                text(' ');
                if (
                  s.action2 === false &&
                  s.action4 === false &&
                  s.action5 === false &&
                  s.play === 0 &&
                  s.furry_round <= 2
                ) {
                  link('Drink!', 'Furrys', () => {
                    s.action2 = true;
                  });
                } else {
                  html('<p class="usedpass">Drink!</p>');
                }
                text(' ');
                if (
                  s.action3 === false &&
                  s.action3b === false &&
                  s.action4 === false &&
                  s.action5 === false &&
                  s.play === 0
                ) {
                  link('Rumors and jobs', 'Furrys', () => {
                    s.action3 = true;
                    s.action2 = false;
                  });
                } else {
                  html('<p class="usedpass">Rumors and jobs</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.elit === undefined) {
              text(' ');
              if (s.action4 === true && s.talk1b === false && s.credit >= 200) {
                link('Need slaves?', 'Furrys', () => {
                  s.talk1 = true;
                  s.talk2 = false;
                  s.talk1b = true;
                });
              }
              text(' ');
              if (s.talk1b === true && s.intalk === true) {
                html('<p class="usedpass">Need slaves?</p>');
              }
              text(' ');
              if (s.action4 === true && s.talk2b === false && s.credit >= 200) {
                link('Need help?', 'Furrys', () => {
                  s.talk2 = true;
                  s.talk1 = false;
                  s.talk2b = true;
                });
              }
              text(' ');
              if (s.talk2b === true && s.intalk === true) {
                html('<p class="usedpass">Need help?</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.intalk === true) {
              text(' ');
              if (s.elit !== 1 && s.quest_ms === 6 && s.owneli === 1) {
                link('About Eliana Nichols', 'Furrys', () => {
                  s.elit = 1;
                });
              }
              text(' ');
              if (s.quest_valerie === 2 && t.okadd === true) {
                text(' ');
                link('About Miss Borsow', 'MScaving', () => {
                  s.mscaving = 51;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_rosita === 4 && t.okadd === true && s.ownrosita === undefined) {
                text(' ');
                if (s.cash >= 8000) {
                  text(' ');
                  link('About Rosita Ice', 'MScaving', () => {
                    s.mscaving = 29;
                    s.adpos = 0;
                  });
                  text(' ');
                } else {
                  html('<p class="usedpass">About Rosita Ice (Insufficient funds!)</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.elit === 1) {
                text(' ');
                link('Not gonna happen', 'Furrys', () => {
                  s.elit = 2;
                });
                text(' ');
                if (s.cash >= 2000) {
                  link('Give cash (-$2,000)', 'Furrys', () => {
                    s.elit = 3;
                    s.cash -= 2000;
                  });
                } else {
                  html('<p class="usedpass">Give cash (-$2,000)</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action5 === true && s.action6 === false && s.action7 === false) {
              text(' ');
              if (s.cash >= 15) {
                link('Blowjob (-$15)', 'Furrys', () => {
                  s.action6 = true;
                  s.action6b = false;
                  s.cash -= 15;
                  s.cont = 1;
                  s.pics = 2;
                });
              } else {
                html('<p class="usedpass">Blowjob (-$15)</p>');
              }
              text(' ');
              if (s.cash >= 30) {
                link('Full access (-$30)', 'Furrys', () => {
                  s.action6 = true;
                  s.action6b = true;
                  s.cash -= 30;
                  s.cont = 1;
                  s.pics = 2;
                });
              } else {
                html('<p class="usedpass">Full access (-$30)</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.cont === 1) {
              text(' ');
              if (s.action6b === true) {
                text(' ');
                link('Continue', 'Furrys', () => {
                  s.cont = 2;
                  s.pics = 3;
                });
                text(' ');
              } else {
                text(' ');
                link('Continue', 'Furrys', () => {
                  s.cont = 2;
                  s.pics = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.cont !== 1) {
              text(' ');
              if (s.action6 === true && s.action6b === false) {
                text(' ');
                link('Cum in mouth', 'Furrys', () => {
                  s.action6 = false;
                  s.action7 = true;
                  s.event1 = true;
                  s.hascummed = true;
                  s.cumbuild = 0;
                  s.pics = 5;
                });
                text(' ');
                link('Cum over face', 'Furrys', () => {
                  s.action6 = false;
                  s.action7 = true;
                  s.event2 = true;
                  s.hascummed = true;
                  s.cumbuild = 0;
                  s.pics = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.action6 === true && s.action6b === true) {
                text(' ');
                link('Cum!', 'Furrys', () => {
                  s.action6 = false;
                  s.action7 = true;
                  s.hascummed = true;
                  s.event8 = true;
                  s.cumbuild = 0;
                  s.pics = 7;
                });
                text(' ');
                link('Cum in mouth!', 'Furrys', () => {
                  s.action6 = false;
                  s.action7 = true;
                  s.event9 = true;
                  s.hascummed = true;
                  s.cumbuild = 0;
                  s.pics = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action7 === true) {
              text(' ');
              if (s.startseal === true) {
                text(' ');
                link('A key you say?', 'Furrys', () => {
                  s.event4 = true;
                  s.event4b = true;
                });
                text(' ');
              } else {
                text(' ');
                if (s.event3b === false && s.cash >= 1 && s.action10 === false && s.action12 === false) {
                  link('Tip the girl (-1$)', 'Furrys', () => {
                    s.event3 = true;
                    s.event3b = true;
                    s.cash -= 1;
                    s.tipping = true;
                    s.pics = 8;
                  });
                } else {
                  html('<p class="usedpass">Tip the girl</p>');
                }
                text(' ');
                if (s.event4b === false) {
                  link('Socialize', 'Furrys', () => {
                    s.event4 = true;
                    s.event4b = true;
                    s.pics = 8;
                  });
                } else {
                  html('<p class="usedpass">Socialize</p>');
                }
                text(' ');
                if (s.action10 === false && s.action12 === false) {
                  link('End session', 'Furrys', () => {
                    s.action1 = false;
                    s.action4 = false;
                    s.action5 = false;
                    s.action6 = false;
                    s.action7 = false;
                    s.talk1 = false;
                    s.talk2 = false;
                    s.intalk = false;
                    s.event1 = false;
                    s.event2 = false;
                    s.event3 = false;
                    s.event3b = false;
                    s.event4 = false;
                    s.event4b = false;
                  });
                }
                text(' ');
                if (s.action10 === true && s.descroll4 === 1) {
                  link('About that key', 'Furrys', () => {
                    s.action10 = false;
                    s.action11 = true;
                  });
                }
                text(' ');
                if (s.action12 === true && s.descroll4 === 1) {
                  link('How much for it?', 'Furrys', () => {
                    s.action12 = false;
                    s.action13 = true;
                  });
                }
                text(' ');
                if (s.action10 === true && s.descroll4 === 2) {
                  link('How can I help?', 'Furrys', () => {
                    s.action10 = false;
                    s.action11 = true;
                  });
                }
                text(' ');
                if (s.action10 === true && s.descroll4 === 2) {
                  link('You deserve cock', 'Furrys', () => {
                    s.action10 = false;
                    s.action13 = true;
                  });
                }
                text(' ');
              }
              text('  ');
            }
          });
          if (s.elit >= 2) {
            text(' ');
            s.quest_ms = 11;
            text(' ');
            delete s.elit;
            text(' ');
          }
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action1 === true) {
              text(' ');
              if (
                s.action4 === false &&
                s.action4b === false &&
                s.intalk === false &&
                s.action5 === false &&
                s.action5b === false &&
                s.play === 0 &&
                s.action6b === false &&
                s.action6 === false
              ) {
                text(' ');
                if (s.quest_armand === 11) {
                  text(' ');
                  link('about bank robbery', 'M2Scaving', () => {
                    s.m2scaving = 49;
                    s.adpos = 0;
                  });
                  text(' ');
                }
                text(' ');
                if (s.furryday === 5 && s.nsfw === undefined && s.npc.av41.state <= 0) {
                  link('View Valerie', 'Scaving', () => {
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.scaving = 42;
                    s.pic = 21;
                  });
                }
                text(' ');
                if (s.furryday === 2 && s.hascummed !== true && s.nsfw === undefined) {
                  link('use floor crawlers', 'Scaving', () => {
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.scaving = 42;
                    s.pic = 22;
                  });
                }
                text(' ');
                if (s.onbh === 1 && s.askedbh === undefined) {
                  link('Ask about bounty', 'Scaving', () => {
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.scaving = 41;
                  });
                }
                text(' ');
                link('Talk to owner', 'Furrys', () => {
                  s.action4 = true;
                  s.action4b = true;
                  s.action5b = true;
                  s.action2 = false;
                  s.intalk = true;
                });
                text(' ');
                if (s.quest_valerie >= 3) {
                  text(' ');
                  include('Borsow');
                  text(' ');
                  if (s.npc.av41.state === 0) {
                    text(' ');
                    link('Add Valerie', 'RoamAdd', () => {
                      s.c_npc = 'av41';
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.quest_valerie === 3) {
                    s.quest_valerie = 4;
                  }
                  text(' ');
                }
                text(' ');
              } else {
                if (s.action6 !== true && s.action7 !== true) {
                  html('<p class="usedpass">Talk to owner</p>');
                }
              }
              text(' ');
              if (s.owneli >= 1 && s.ownrosita >= 1) {
                t.blockprivate = true;
              }
              text(' ');
              if (s.quest_ms >= 4 && s.ownrosita >= 1) {
                t.blockprivate = true;
              }
              text(' ');
              if (
                s.intalk === false &&
                s.action5 === false &&
                s.hascummed === false &&
                s.play === 0 &&
                s.nsfw === undefined &&
                t.blockprivate !== true
              ) {
                link('Private session', 'Furrys', () => {
                  s.action5 = true;
                  s.action2 = false;
                  s.noevent = true;
                  s.pics = 1;
                });
              }
              text(' ');
              if (
                s.intalk === false &&
                s.action5 === false &&
                s.hascummed === false &&
                s.play === 0 &&
                s.quest_rosita === 3
              ) {
                link('Talk to Rosita', 'MScaving', () => {
                  s.mscaving = 28;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              }
              text(' ');
              if (s.hascummed === true && s.action6 !== true && s.action7 !== true) {
                html('<p class="usedpass">Private session</p>');
              }
              text(' ');
              if (s.action6 === false && s.action7 === false && s.elit === undefined) {
                text(' ');
                if (s.action4 === true || s.action5 === true) {
                  link('back', 'Furrys', () => {
                    s.action4 = false;
                    s.action5 = false;
                    s.talk1 = false;
                    s.talk2 = false;
                    s.intalk = false;
                    s.event4 = false;
                    s.event7 = false;
                    s.comesback = true;
                  });
                }
                text(' ');
              }
              text(' ');
            } else {
              link('Exit', 'Red', () => {
                s.break = true;
                s.music = 1;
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
          if (s.intalk === false && s.action6 === false && s.action6 === false && s.action7 === false && s.play === 0) {
            include('HomeGo');
          } else {
            include('LockedPark');
          }
        });
        delete s.pics;
      });
    });
  });
}
