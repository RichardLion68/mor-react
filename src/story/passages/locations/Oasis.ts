// Migrated from Twine passage "Oasis" (tags: nobr no-transition gray).
import {
  action,
  either,
  el,
  goto,
  html,
  image,
  include,
  link,
  print,
  random,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Oasis', tags: ['nobr', 'no-transition', 'gray'] };

export default function p_Oasis() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          s.wopos = 113;
          include('GirlCheck');
          t.drink = 2;
          if (s.followers >= 1) {
            t.drink += 2;
          }
          if (s.followers >= 2) {
            t.drink += 2;
          }
          if (s.followers >= 3) {
            t.drink += 2;
          }
          if (s.followers >= 4) {
            t.drink += 2;
          }
          html('<div class="headsign">HUNTER\'S OASIS</div>');
          if (s.action === 0) {
            text(' ');
            s.dooropen = true;
            html(
              ' The smell of leather and gunpowder hangs heavy in the air as you enter the small tavern known as "Hunter\'s Oasis". <br>' +
                '<br>' +
                ' The walls are draped with old rifles and knives, while the bar is adorned with rustic wood and worn leather seats. <br>' +
                '<br>' +
                " The air inside is also thick with the sound of voices, laughter, and the clink of glasses as hunters gather to share stories from their recent expeditions. Despite Hamah Bay's remote location, this establishment is unusually crowded. <br>" +
                '<br> The bartender, a ',
            );
            if (s.days <= 2000) {
              text('tall man with a greying beard known as Michael Saard');
            } else {
              text(' a young man with a thinning scalp, known as Horace Saard');
            }
            text(', nods at you ');
            if (s.followers >= 1) {
              text('and your party');
            }
            text(' in acknowledgment as the door closes behind you. ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 2) {
            text(' You decide to buy some locally produced ');
            if (s.weatherroll <= 4) {
              text('wine');
            } else {
              text('ale');
            }
            text(' ');
            if (s.followers >= 1) {
              text('for you and your followers');
            }
            html('. <br><br> Your <strong>Stamina points (+1)</strong> has increased! ');
            s.stampoints += 1;
            html('<br>');
            for (t.st of values(s.npc)) {
              text(' ');
              if (t.st.dayblock === 999) {
                text(' ');
                show(t.st.girlnames, '_st.girlnames');
                html(' <strong>Stamina points (+1)</strong> has also increased!<br>');
                t.st.tempstamina += 1;
              }
              text(' ');
            }
            text(' ');
            if (t.genmerc !== undefined) {
              html('<br>');
              t.ran = random(1, 10);
              el('strong', {}, () => {
                show(t.genmerc, '_genmerc');
                text(':');
              });
              text('  ');
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text('Bottoms up!');
                }
                text(' ');
                if (t.ran === 2) {
                  text('Shit. This was strong.');
                }
                text(' ');
                if (t.ran === 3) {
                  text('(Laughter) River it down, ');
                  show(s.pcFirstName, '$pcFirstName');
                  text('.');
                }
                text(' ');
                if (t.ran === 4) {
                  text('Mmh... Taste is... interesting.');
                }
                text(' ');
                if (t.ran === 5) {
                  text('Oow... Almost too strong.');
                }
                text(' ');
                if (t.ran === 6) {
                  text('This tastes like water. Ehh...');
                }
                text(' ');
                if (t.ran === 7) {
                  text('Mmmh... I needed that.');
                }
                text(' ');
                if (t.ran === 8) {
                  text('Oh. I liked the sweetness of this one.');
                }
                text(' ');
                if (t.ran === 9) {
                  text('Oww.. Almost too sweet. What did they put in this?');
                }
                text(' ');
                if (t.ran === 10) {
                  text('Oouch. Like melted iron down your throat.');
                }
                text(' ');
              });
              text(' ');
            }
            html('<br><br><strong>Cost:</strong> $');
            show(t.drink, '_drink');
            text('. ');
            s.cash -= t.drink;
            text(' ');
            s.removebutt = true;
            text(' ');
            addmins(12);
            text(' ');
            s.daycount += 2;
            text(' ');
          }
          text(' ');
          if (s.action === 3) {
            text(' ');
            if (s.oasiscash === undefined) {
              s.oasiscash = either(1000, 2000, 2500, 3000, 3500, 4000);
            }
            text(' ');
            if (s.action3b !== true) {
              text(' ');
              if (s.weatherroll <= 1) {
                text(' A local peddler is willing to sell some of his supplies. ');
              } else if (s.weatherroll === 2) {
                text(' A peddler from Lake City is willing to sell off some of his wares. ');
              } else if (s.weatherroll === 4) {
                text(' A Hakusan-based peddler is willing to offer you a deal on some of his wares. ');
              } else if (s.weatherroll === 5) {
                text(' A Hakusani merchant is willing to give you a deal on a batch from his boat. ');
              } else if (s.weatherroll === 6) {
                text(' A traveling peddler is willing to offer you some cheap wares from New Eden and Lake City. ');
              } else {
                text(' A peddler from Prometheus is willing to sell some of his wares. ');
              }
              t.ran = random(1, 10);
              html('<br><br><strong>Peddler:</strong>  ');
              el('em', {}, () => {
                text(' ');
                if (s.lossroll === 6) {
                  text(' ');
                  if (t.ran <= 2) {
                    text(" A perfect attire for a slave wife. (Laughs) I assume you got plenty o' em? ");
                  } else if (t.ran <= 4) {
                    text(" Brand new from the silk factories up'n Yanai. Can't get em' any cheaper than this. ");
                  } else if (t.ran <= 6) {
                    text(" Yanai's finest silk. You Ikas folks got plenty of em' slaves. They'll love wearin' these. ");
                  } else {
                    text(
                      " These are good for strappin' up young Ikaanian slaves. You probably got a few, am I right? ",
                    );
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.ran === 1) {
                    text('What do you say? Pulled this outta an abandoned camp up north.');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('Nice and shiny. Almost as new.');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text('Got these up river. Best offer avaliable.');
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text("You won't be disappointed, Sir.");
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text("Come on. This is the best deal you'll ever make.");
                  }
                  text(' ');
                  if (t.ran === 6) {
                    text("I'm being too kind today, Sir. ");
                  }
                  text(' ');
                  if (t.ran === 7) {
                    text('Better hurry, got other buyers in line.');
                  }
                  text(' ');
                  if (t.ran === 8) {
                    text('Best deal of yer life! ');
                    if (s.weatherroll === 5) {
                      text("Straight from the emperor's trade docks.");
                    }
                  }
                  text(' ');
                  if (t.ran === 9) {
                    text("No hagglin' with this one. Too good of a deal. ");
                    if (s.weatherroll === 5) {
                      text('I can sell Hakusan goods for three times this down in Ikaanos.');
                    }
                  }
                  text(' ');
                  if (t.ran === 10) {
                    text('Yeah, the price is a shock, I know. What do you say?');
                  }
                  text(' ');
                }
                text(' ');
              });
              el('center', {}, () => {
                el('strong', {}, () => {
                  html('<br><br> TRADE OFFER<br>');
                  if (s.weatherroll <= 2) {
                    text(' ');
                    if (s.lossroll === 1) {
                      text('50 tendstims for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 1;
                    }
                    text(' ');
                    if (s.lossroll === 2) {
                      text('240 units of Pelts for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 2;
                    }
                    text(' ');
                    if (s.lossroll === 3) {
                      text('30 Energy cells for a mere $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 3;
                    }
                    text(' ');
                    if (s.lossroll === 4) {
                      text('1,500 units of 7.62 ammo for just $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 4;
                    }
                    text(' ');
                    if (s.lossroll >= 5) {
                      text('Ten Eden Gowns for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 5;
                    }
                    text(' ');
                  } else if (s.weatherroll <= 4) {
                    text(' ');
                    if (s.lossroll === 1) {
                      text('60 tendstims for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 6;
                    }
                    text(' ');
                    if (s.lossroll === 2) {
                      text('200 units of Pelts for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 7;
                    }
                    text(' ');
                    if (s.lossroll === 3) {
                      text('15 rifles for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 8;
                    }
                    text(' ');
                    if (s.lossroll === 4) {
                      text('30 swords for the small sum of $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 9;
                    }
                    text(' ');
                    if (s.lossroll === 5) {
                      text('50 slave collars for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 10;
                    }
                    text(' ');
                    if (s.lossroll === 6) {
                      text('Three Hakusan harnesses for $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 26;
                    }
                    text(' ');
                  } else if (s.weatherroll <= 5) {
                    text(' ');
                    if (s.lossroll === 1) {
                      text('Three unusual artifacts for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 11;
                    }
                    text(' ');
                    if (s.lossroll === 2) {
                      text('200 knives for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 12;
                    }
                    text(' ');
                    if (s.lossroll === 3) {
                      text('150 units of Leather for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 13;
                    }
                    text(' ');
                    if (s.lossroll === 4) {
                      text('180 .50 cal rounds for a mere $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 14;
                    }
                    text(' ');
                    if (s.lossroll === 5) {
                      text('260 units of Gold Ore for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 15;
                    }
                    text(' ');
                    if (s.lossroll === 6) {
                      text('Three Hakusan harnesses for $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 26;
                    }
                    text(' ');
                  } else if (s.weatherroll <= 7) {
                    text(' ');
                    if (s.lossroll === 1) {
                      text(' 1,000 units of Tobacco for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 16;
                    }
                    text(' ');
                    if (s.lossroll === 2) {
                      text('15 lake bikinis for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 17;
                    }
                    text(' ');
                    if (s.lossroll === 3) {
                      text('450 units of Skins for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 18;
                    }
                    text(' ');
                    if (s.lossroll === 4) {
                      text('600 shotgun rounds for a mere $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 19;
                    }
                    text(' ');
                    if (s.lossroll === 5) {
                      text('500 units of Silver Ore for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 20;
                    }
                    text(' ');
                    if (s.lossroll === 6) {
                      text('Three Hakusan harnesses for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 26;
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.lossroll === 1) {
                      text(' 350 Food rations for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 21;
                    }
                    text(' ');
                    if (s.lossroll === 2) {
                      text('120 units of Copper for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 22;
                    }
                    text(' ');
                    if (s.lossroll === 3) {
                      text('5,000 units of Gunpowder for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 23;
                    }
                    text(' ');
                    if (s.lossroll === 4) {
                      text('15 Power Cores for a mere $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 24;
                    }
                    text(' ');
                    if (s.lossroll === 5) {
                      text("15 Doctor's kits only $");
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 25;
                    }
                    text(' ');
                    if (s.lossroll === 6) {
                      text('Three Hakusan harnesses for only $');
                      print(setup.formatNumber(s.oasiscash));
                      text('!');
                      t.off = 26;
                    }
                    text('  ');
                  }
                  text(' ');
                });
              });
              el('div', { class: 'storybottom ulsmall' }, () => {
                el('center', {}, () => {
                  if (s.cash >= s.oasiscash) {
                    text(' ');
                    action('purchase', () => {
                      text(' ');
                      goto('Oasis');
                      text(' ');
                      s.action = 4;
                      text(' ');
                      s.oasisday = true;
                      text(' ');
                      s.removebutt = true;
                      text(' ');
                      if (t.off === 1) {
                        s.ownstimb += 50;
                      }
                      text(' ');
                      if (t.off === 2) {
                        s.pelts += 240;
                      }
                      text(' ');
                      if (t.off === 3) {
                        s.aenergy += 30;
                      }
                      text(' ');
                      if (t.off === 4) {
                        s.a556 += 1500;
                      }
                      text(' ');
                      if (t.off === 5) {
                        s.owneden += 10;
                      }
                      text(' ');
                      if (t.off === 6) {
                        s.ownstimb += 60;
                      }
                      text(' ');
                      if (t.off === 7) {
                        s.pelts += 200;
                      }
                      text(' ');
                      if (t.off === 8) {
                        s.ownrifle += 15;
                      }
                      text(' ');
                      if (t.off === 9) {
                        s.ownsword += 30;
                      }
                      text(' ');
                      if (t.off === 10) {
                        s.owncollar += 50;
                      }
                      text(' ');
                      if (t.off === 11) {
                        s.ownartifact2 += 3;
                      }
                      text(' ');
                      if (t.off === 12) {
                        s.ownknife += 200;
                      }
                      text(' ');
                      if (t.off === 13) {
                        s.leather += 150;
                      }
                      text(' ');
                      if (t.off === 14) {
                        s.a50 += 180;
                      }
                      text(' ');
                      if (t.off === 15) {
                        s.goldore += 260;
                      }
                      text(' ');
                      if (t.off === 16) {
                        s.tobacco += 1000;
                      }
                      text(' ');
                      if (t.off === 17) {
                        s.ownlake += 15;
                      }
                      text(' ');
                      if (t.off === 18) {
                        s.skins += 450;
                      }
                      text(' ');
                      if (t.off === 19) {
                        s.a12g += 600;
                      }
                      text(' ');
                      if (t.off === 20) {
                        s.silverore += 500;
                      }
                      text(' ');
                      if (t.off === 21) {
                        s.foodstuff += 350;
                      }
                      text(' ');
                      if (t.off === 22) {
                        s.copper += 120;
                      }
                      text(' ');
                      if (t.off === 23) {
                        s.gpow += 5000;
                      }
                      text(' ');
                      if (t.off === 24) {
                        s.pcores += 15;
                      }
                      text(' ');
                      if (t.off === 25) {
                        s.owndoctor += 15;
                      }
                      text(' ');
                      if (t.off === 26) {
                        s.ownhakusan += 3;
                      }
                      text(' ');
                      s.cash -= s.oasiscash;
                      text(' ');
                    });
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">No cash!</p>');
                  }
                });
              });
            } else {
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 4) {
            html('<br><strong>Item(s) added to Inventory!</strong>');
            t.ran = random(1, 10);
            html('<br><br><strong>Peddler:</strong>  ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('A pleasure Mr. ');
                show(s.pcFirstName, '$pcFirstName');
                text('.');
              }
              text(' ');
              if (t.ran === 2) {
                text("Gold for emeralds. You've just done a great deal my friend.");
              }
              text(' ');
              if (t.ran === 3) {
                text('(Laughter) I feel cheated already. Here you go.');
              }
              text(' ');
              if (t.ran === 4) {
                text("A pleasure doin' business with you.");
              }
              text(' ');
              if (t.ran === 5) {
                text("Damn. I've just made a banclawish deal. You're the winner here. A pleasure, Sir.");
              }
              text(' ');
              if (t.ran === 6) {
                text("Here's your stuff. A pleasure, Sir.");
              }
              text(' ');
              if (t.ran === 7) {
                text("Thank you, here's your stuff.");
              }
              text(' ');
              if (t.ran === 8) {
                text(
                  "Write this down cuz' you've just managed to swindle a famous Hamah tradesman. Here's your stuff.",
                );
              }
              text(' ');
              if (t.ran === 9) {
                text("Here's your things. Enjoy.");
              }
              text(' ');
              if (t.ran === 10) {
                text('Thank you for your business (wry smile).');
              }
              text(' ');
            });
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action !== 3 && s.action !== 4) {
            text(' ');
            image(s.imgpath + 'Interiors/oasis.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Interiors/oasistrade.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.cash >= t.drink && s.round <= 2) {
              link('Buy drinks', 'Oasis', () => {
                s.action = 2;
                s.round += 1;
              });
            } else {
              html('<p class="usedpass">Buy drinks</p>');
            }
            text(' ');
            if (s.quest_space === 2) {
              text(' ');
              link('talk to decker', 'M2Scaving', () => {
                s.adpos = 0;
                s.m2scaving = 38;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_catho4 >= 1 && s.quest_catho4 <= 5) {
              text(' ');
              link('look for drake', 'M3Scaving', () => {
                s.adpos = 0;
                s.m3scaving = 56;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_aes2 === 2 && s.daycount >= 99 && s.daycount <= 155) {
              text(' ');
              link('timberwrights', 'M4Scaving', () => {
                s.adpos = 0;
                s.m4scaving = 3;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action !== 3 && s.oasisday === undefined) {
              link('Unique trades', 'Oasis', () => {
                s.action = 3;
              });
            } else {
              html('<p class="usedpass">Unique trades</p>');
            }
            text(' ');
            if (
              s.npc.av25.state === 0 &&
              s.npc.av25.age <= 65 &&
              s.daycount > 220 &&
              (s.quest_space === undefined || s.quest_space <= 4)
            ) {
              text(' ');
              link('hire space marine', 'RoamAdd', () => {
                s.c_npc = 'av25';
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
