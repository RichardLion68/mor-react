// Migrated from Twine passage "ThePlant" (tags: gray no-transition).
import { action, el, html, include, link, popup, random, s, show, t, text } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'ThePlant', tags: ['gray', 'no-transition'] };

export default function p_ThePlant() {
  el('div', { id: 'borderwrapwborder' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.noshow = true;
          s.inside = true;
          s.wopos = 11;
          include('WeatherTimeEffect');
          text(' ');
          if (s.action6 === true) {
            text(' ');
            if (s.action === 3) {
              text(' ');
              s.daycount += 30;
              text(' ');
              addhours(3);
              text(' ');
            }
            text(' ');
            if (s.action === 4) {
              text(' ');
              s.daycount += 30;
              text(' ');
              addhours(3);
              text(' ');
            }
            text(' ');
            if (s.action === 5) {
              text(' ');
              s.daycount += 30;
              text(' ');
              addhours(3);
              text(' ');
              s.shiftend = true;
              text(' ');
            }
            text(' ');
            s.action6 = false;
            text(' ');
          }
          if (s.event1 === true && s.action4 === false) {
            text(' ');
            s.skillroll = random(1, 100);
            text(' ');
            s.chance = s.masterstealth;
            text(' ');
            s.chance -= s.skillroll;
            text(' ');
            if (s.tired === true) {
              s.chance -= 10;
            }
            text(' ');
            if (s.action8 === true) {
              s.chance += 20;
            }
            text(' ');
            if (s.action10 === true) {
              s.chance += 15;
            }
            text(' ');
            if (s.action11 === true) {
              s.chance += 15;
            }
            text(' ');
            if (s.action12 === true) {
              s.chance -= 15;
            }
            text(' ');
            if (s.ownbag === 1) {
              s.chance += 12;
            }
            text(' ');
            if (s.ownbag >= 2) {
              s.chance += 18;
            }
            text(' ');
            if (s.action9b === true && s.workroll >= 4) {
              s.chance -= 10;
            }
            text(' ');
            if (s.masterstealth >= 80 && s.skillroll >= 95) {
              s.skillroll -= 1;
            }
            text(' ');
            if (s.skillroll >= 95) {
              s.chance -= 100;
            }
            text(' ');
            if (s.skillroll >= 95) {
              s.assthief = 20;
              s.action = 7;
            }
            text(' ');
          }
          html('<div class="headsign">ASSEMBLY PLANT</div>');
          if (s.action === 0) {
            html(
              ' You enter the compound of <em>Westside assembly plant</em>' +
                ", where a soulless mass of workers manufacture much of Ikaanos' munitions, machinery, and mass-produced merchandise.<br>" +
                '<br>' +
                ' A sticky smell of chemicals buries itself in your nostrils, emanating from sulfur baths and ammunition production going on inside the massive concrete buildings. <br>' +
                '<br><strong>You can apply for work here.</strong>' +
                ' It will earn you a set income based on what type of work you are assigned to. The hazardous environment has a small risk of degrading your skills and/or attributes. ',
            );
            if (s.assthief <= 0) {
              text(' ');
              if (s.daycount >= 100 && s.shiftend === false && s.daycount <= 200) {
                html(
                  '<br><br><strong>' +
                    "Today's workshift has already begun! You have to apply for work between 6 am and 9:50 am!</strong> ",
                );
                s.action = 7;
                text(' ');
              }
              text(' ');
              if (s.masterhealth <= 5 || s.masterstamina <= 5 || s.masterdex <= 5) {
                html('<br><br><strong>You cannot apply for work here due to your poor health!</strong><br><br>');
                action('Not fit for factory work?', () => {
                  s.history = 20;
                  popup('History');
                });
                text(' ');
              }
              text(' ');
              if (s.shiftend === true || s.daycount >= 201 || s.daycount <= 49) {
                html('<br><br><strong>The assembly plant is closed! You can apply for work again tomorrow!</strong> ');
                s.action = 7;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.assthief >= 1) {
              html('<br><br>');
              el('strong', {}, () => {
                text(
                  "You're banned from the factory after getting caught stealing! You're not able to return until after ",
                );
                show(s.assthief, '$assthief');
                text(' days have passed!');
              });
              text(' ');
              s.action = 7;
              text(' ');
              t.ohbanned = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 1) {
            text(' ');
            include('PlantText');
            text(' ');
          }
          text(' ');
          if (s.action >= 2 && s.action !== 7 && s.action !== 8 && s.action !== 77) {
            text(' ');
            if (s.workroll === 1) {
              text(
                'The chemical processing plant, situated in the upper part of the industrial complex, consists of two concrete slabs, filled with ozing sulfur baths and heavy galvanizing equipment.',
              );
            }
            text(' ');
            if (s.workroll === 2) {
              text(
                'The munitions line runs in the central industrial complex. Special technicians are busy producing weapons inside well-equipped workshops, while uneducated workers (that includes you) sit at the benches in the big hall and assemble ammunition.',
              );
            }
            text(' ');
            if (s.workroll === 3) {
              text(
                "The concrete factory lies in the southern parts of the industrial complex and consists of four large towers. This plant produces most of Ikaanos' building materials and plays a crucial role in reinforcing the republic's fortresses along the border.",
              );
            }
            text(' ');
            if (s.workroll >= 4) {
              text(
                "The great assembly line covers two stories in the central building. It consists of many smaller lines where workers produce everything from steel plates to children's toys.",
              );
            }
            html('<br><br>');
            if (s.action === 2) {
              html("<strong>You're ready to begin your shift!</strong>");
            }
            text(' ');
            if (s.action >= 3 && s.action !== 6 && s.action !== 8) {
              text(' ');
              if (s.workroll === 1) {
                html(' <strong>You have an ongoing shift at the chemical processing plant.</strong> ');
              }
              text(' ');
              if (s.workroll === 2) {
                html(' <strong>You have an ongoing shift at the munitions line.</strong> ');
              }
              text(' ');
              if (s.workroll === 3) {
                html(' <strong>You have an ongoing shift at the cement factory.</strong> ');
              }
              text(' ');
              if (s.workroll >= 4) {
                html(' <strong>You have an ongoing shift at the assembly plant.</strong> ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 6) {
              el('center', {}, () => {
                el('div', { class: 'introchofilled lefttex' }, () => {
                  html(
                    '<div class="tex6px"><br></div><center><strong>SHIFT COMPLETED</strong> </center>' +
                      '<div class="vsmalltex"><hr color="black"></div><div class="tex6px"><br></div><strong>' +
                      'Earnings: </strong> ',
                  );
                  if (s.workroll === 1) {
                    text('+$130');
                    s.cash += 130;
                  }
                  text(' ');
                  if (s.workroll >= 2) {
                    text('+$45');
                    s.cash += 45;
                  }
                  html('<br><strong>Standing (Foreman):</strong> +0<br>');
                });
              });
              html(
                "<br><br><center><strong>Your shift has ended and you're free to leave the plant.</strong></center>",
              );
            }
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                html('<br>');
                if (s.action === 2) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('First session', 'ThePlant', () => {
                      s.action = 3;
                      s.action3 = true;
                      s.action2 = true;
                      s.action5 = false;
                      s.action6 = true;
                    });
                  });
                  html('<br><p class="ulvendorown">Second session</p><br><p class="ulvendorown">Last session</p><br>');
                }
                text(' ');
                if (s.action === 3) {
                  html('<p class="ulvendoriown">First session</p><br>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('Second session', 'ThePlant', () => {
                      s.action = 4;
                      s.event3 = false;
                      s.action3 = true;
                      s.action5 = false;
                      s.event1 = false;
                      s.action6 = true;
                    });
                  });
                  html('<br><p class="ulvendorown">Last session</p><br>');
                }
                text(' ');
                if (s.action === 4) {
                  html('<p class="ulvendoriown">First session</p><br><p class="ulvendoriown">Second session</p><br>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('Last Session', 'ThePlant', () => {
                      s.action = 5;
                      s.event3 = false;
                      s.action3 = true;
                      s.tired = true;
                      s.action5 = false;
                      s.event1 = false;
                      s.action6 = true;
                    });
                  });
                  html('<br>');
                }
                text(' ');
                if (s.action === 5) {
                  html(
                    '<p class="ulvendoriown">First session</p><br><p class="ulvendoriown">Second session</p><br>' +
                      '<p class="ulvendoriown">Last session</p><br>',
                  );
                }
              });
              html('<div class="vendorright"> </div>');
            });
          }
          text(' ');
          if (s.action === 8) {
            text(' ');
            t.ran = random(1, 10);
            text(' A ');
            if (s.daycount >= 190) {
              text('late-night ');
            }
            html(
              'storage master inspects your pickup papers and directs you to a small container holding a wide assortment of adult entertainment products, specialized restraints and other rather questionable merchandise. Several wooden crates bear discreet shipping labels, while others are marked with warnings about their delicate or expensive contents. <br>' +
                '<br><strong>Storage master:</strong> ',
            );
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('Now, be careful with those crates. Some of that equipment costs more than I make in a year.');
              }
              text(' ');
              if (t.ran === 2) {
                text(
                  "Everything's accounted for. Just try not to drop anything. The last fellow who did had some explaining to do.",
                );
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  "Ah, this shipment. Quite an interesting collection you've ordered. Don't worry, I don't ask questions. Oh, it's not for you?",
                );
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  'Handle those carefully, will you? Some of the items inside are rather... sensitive. And expensive, I might add.',
                );
              }
              text(' ');
              if (t.ran === 5) {
                text('Your papers are in order. Some of those crates are heavier than they look.');
              }
              text(' ');
              if (t.ran === 6) {
                text(
                  "Well, well. Someone's planning an interesting evening, eh? Heh. Just a little joke. Everything's ready for collection.",
                );
              }
              text(' ');
              if (t.ran === 7) {
                text('Be careful now, okay? We had a rather embarrassing accident with a similar shipment last month.');
              }
              text(' ');
              if (t.ran === 8) {
                text('All yours. Whatever you intend to do with this stuff is your business. ');
              }
              text(' ');
              if (t.ran === 9) {
                text(
                  "I've seen some strange shipments pass through this warehouse but yours certainly ranks among the more unusual ones. Expensive tastes you've got there. It's not the items themselves - it's the amount.",
                );
              }
              text(' ');
              if (t.ran === 10) {
                text(
                  "Right, that's the lot. Keep the crates upright, especially the ones marked fragile. Trust me, you don't want to know what happens when those things break.",
                );
              }
              html('<br><br>');
              s.missiontake = true;
              html('<strong><em>Double dildo belt crates (x4) added to Inventory!</em></strong> ');
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action !== 77) {
            text(' ');
            if (s.action <= 1 && s.action2 === false) {
              text(' ');
              if (s.state === 0) {
                html('<img src="Pics/Exterior/chem.jpg">');
              }
              text(' ');
              if (s.state === 1) {
                html('<img src="Pics/Exterior/chem.jpg">');
              }
              text(' ');
            }
            text(' ');
            if (s.action2 === false && s.action >= 2) {
              text(' ');
              if (s.workroll === 1) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/Exterior/chem.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Exterior/chem.jpg">');
                }
                text(' ');
              }
              text(' ');
              if (s.workroll === 3) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/Exterior/factory.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Exterior/factory.jpg">');
                }
                text(' ');
              }
              text(' ');
              if (s.workroll === 2 || s.workroll >= 4) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/Exterior/factory2.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/Exterior/factory2.jpg">');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action2 === true) {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'talktraitpic' }, () => {
                  html('<div class="tex19px"><br></div><div class="signvendor">EVENTS</div>');
                  el('div', { class: 'tex14px padd10side' }, () => {
                    include('PlantText');
                  });
                });
                el('div', { class: 'picstats' }, () => {
                  html('<div class="signvendor">OPTIONS</div>');
                  if (s.event1 === false && s.workroll !== 1 && s.workroll !== 3 && s.mctraitlaw !== 100) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Attempt theft', 'ThePlant', () => {
                        s.event1 = true;
                        s.action4 = false;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Attempt theft</p>');
                  }
                  text(' ');
                  if (s.event3 === false && s.workroll !== 1 && s.workroll !== 3 && s.action !== 7) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Socialize', 'ThePlant', () => {
                        s.event3 = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Socialize</p>');
                  }
                  html('<br><br><br><br><br><br><br><br><br>');
                });
              });
            }
            text(' ');
          }
          text('  ');
          if (s.action === 77) {
            text(' ');
            include('GenSell');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (t.ohbanned !== true) {
              text(' ');
              if (s.action === 0) {
                link('Check for work', 'ThePlant', () => {
                  s.action = 1;
                });
              }
              text(' ');
              if (s.action === 1 && s.workroll >= 1) {
                link('Take shift', 'ThePlant', () => {
                  s.action = 2;
                });
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (t.ohbanned === true) {
              text(' ');
              link('Leave plant', 'West', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            } else {
              text(' ');
              if (s.action <= 1 || s.action === 6 || s.action === 7 || s.action === 8) {
                text(' ');
                link('Leave plant', 'West', () => {
                  s.break = true;
                  s.music = 1;
                });
                text(' ');
                if (s.goldore >= 10) {
                  link('Sell gold ore', 'M2Scaving', () => {
                    s.event = 92;
                    s.m2scaving = 9;
                  });
                }
                text(' ');
                if (s.silverore >= 10) {
                  link('Sell silver ore', 'M2Scaving', () => {
                    s.event = 93;
                    s.m2scaving = 9;
                  });
                }
                text(' ');
                if (s.copperore >= 10) {
                  link('Sell copper ore', 'M2Scaving', () => {
                    s.event = 94;
                    s.m2scaving = 9;
                  });
                }
                text(' ');
                if (s.copper >= 10) {
                  link('Sell copper', 'M2Scaving', () => {
                    s.event = 97;
                    s.m2scaving = 9;
                  });
                }
                text(' ');
                if (s.ironore >= 10) {
                  link('Sell iron ore', 'M2Scaving', () => {
                    s.event = 95;
                    s.m2scaving = 9;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 5) {
              link('End shift', 'ThePlant', () => {
                s.action = 6;
                s.action2 = false;
              });
            }
            text(' ');
            if (s.delivery1 === 1) {
              link('Pick up dildos', 'ThePlant', () => {
                s.delivery1 = 2;
                s.action = 8;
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
          include('LockedPark');
        });
      });
    });
  });
}
