// Migrated from Twine passage "HuntingText" (tags: nobr).
import { el, html, include, random, s, show, t, text, values } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'HuntingText', tags: ['nobr'] };

export default function p_HuntingText() {
  t.ran = random(1, 6);
  t.ran2 = random(1, 5);
  t.ran3 = random(1, 10);
  t.ran4 = random(5, 26);
  t.ran5 = random(2, 3);
  include('GirlCheck');
  text(' ');
  s.skillroll = random(1, 100);
  text(' ');
  s.chance = s.survival;
  text(' ');
  s.chance -= s.skillroll;
  text(' ');
  s.chance -= 5;
  text(' ');
  if (s.weatherroll === 1 || s.weatherroll === 8) {
    s.chance -= 5;
  }
  text(' ');
  if (s.weatherroll <= 3) {
    s.chance -= 8;
  }
  text(' ');
  if (s.tired === true) {
    s.chance -= 10;
  }
  text(' ');
  if (s.goodstart === true) {
    s.chance += 5;
  }
  text(' ');
  if (s.masterint >= 60) {
    s.chance += 5;
  }
  text(' ');
  if (s.masterdex >= 70) {
    s.chance += 5;
  }
  text(' ');
  if (s.masterdex <= 30) {
    s.chance -= 5;
  }
  text(' ');
  if (s.masterhealth <= 30) {
    s.chance -= 5;
  }
  text(' ');
  if (s.mctraitwild >= 75) {
    s.chance += 15;
  }
  text(' ');
  if (s.mctraitsight >= 75) {
    s.chance -= 15;
  }
  text(' ');
  if (s.ownbag >= 1) {
    s.chance += 5;
  }
  text(' ');
  if (s.mcrel.faith === 6) {
    text(' ');
    if (s.mcrel.devotion >= 25) {
      s.chance += 5;
    }
    text(' ');
    if (s.mcrel.devotion >= 50) {
      s.chance += 10;
    }
    text(' ');
    if (s.mcrel.devotion >= 100) {
      s.chance += 15;
    }
    text(' ');
  }
  text('  ');
  for (t.hunters of values(s.npc)) {
    text(' ');
    if (t.hunters.dayblock === 999 && t.hunters.masterlove >= 20 && t.hunters.aback2 !== 20) {
      text(' ');
      if (t.hunters.ranged >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (t.hunters.traitwild >= 51) {
        s.chance += 8;
      }
      text(' ');
      if (t.hunters.survival >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (t.hunters.survival >= 80) {
        s.chance += 15;
      }
      text(' ');
      if (t.hunters.traitjag >= 80) {
        s.chance += 20;
        t.jaghere = true;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.huntmeth === 1 && s.weatherroll <= 4) {
    s.chance += 10;
  }
  text(' ');
  if (s.huntmeth === 1 && s.daycount >= 170) {
    s.chance += 10;
  }
  text(' ');
  if (s.huntmeth === 1 && s.weatherroll >= 5) {
    s.chance -= 5;
  }
  text(' ');
  if (s.huntmeth === 2 && s.weatherroll <= 4) {
    s.chance -= 7;
  }
  text(' ');
  if (s.huntmeth === 2 && s.daycount <= 90) {
    s.chance += 7;
  }
  text(' ');
  if (s.huntmeth === 3 && s.weatherroll >= 7) {
    s.chance += 8;
  }
  text(' ');
  if (s.huntweapon === 1) {
    s.chance += 5;
    text(' ');
    t.weap = 'rifle';
    text(' ');
  }
  text(' ');
  if (s.huntweapon === 2) {
    text(' ');
    t.weap = 'shotgun';
    text(' ');
  }
  text(' ');
  if (s.huntweapon === 3) {
    s.chance -= 9;
    t.weap = 'crossbow';
    text(' ');
  }
  text(' ');
  if (s.faction.ikaanos.prosp <= 4) {
    s.chance -= 25;
  }
  text(' ');
  if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
    s.chance -= 10;
  }
  text(' ');
  if (s.faction.ikaanos.prosp >= 90) {
    s.chance += 20;
  }
  text(' ');
  t.survival = true;
  text(' ');
  if (s.hunting === 1) {
    text(' ');
    if (s.hunt_imogen <= 0) {
      s.chance -= 100;
    }
    text(' ');
    if (s.hunt_imogen <= 2) {
      s.chance -= 10;
    }
    text(' ');
    if (s.hunt_imogen >= 8) {
      s.chance += 10;
    }
    text(' ');
    if (s.mch.yardslot20.lumberav <= 299999) {
      s.chance -= 15;
    }
    text(' ');
    if (s.mch.yardslot20.lumberav <= 99999) {
      s.chance -= 25;
    }
    text(' ');
    if (s.mch.yardslot20.lumberav <= 9999) {
      s.chance -= 25;
    }
    text('  ');
    if (s.crew >= 1) {
      text(' ');
      if (t.ran === 1) {
        text(
          "Your hunting party heads deeper into the lush forests between Damian Lake and the Westside City wall. It's a grueling trek that leaves you both marveling at the beautiful scenery and with painful mosquito bites.. ",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "Your hunting party scouts the parts close to Red River in the hopes of catching some animals in more open areas. It's a refreshing walk ",
        );
        if (s.weatherroll >= 5) {
          text('with the warm sun hovering over the horizon to your east.');
        } else {
          text('despite the troublesome clouds above your heads.');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "Your group heads deep into the sprawling forests to the north, where pine trees, mangrove roots and thousand-year-old haal trees compete over space and nutrients. It's a wild woodland where one has be very careful where they step. ",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text('You take the lead with your trusty ');
        show(t.weap, '_weap');
        text(
          " as your group heads deeper into the swampy regions between Red River and Damian Lake. It's an open woodland perfect for spotting grazing deer and other animals.",
        );
      }
      text(' ');
      if (t.ran >= 5) {
        text(
          'You and your crew head into the cliffy regions to the east, and trod through narrow rock passages in search of a good spot to begin your hunting session.',
        );
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran <= 2) {
        text('Alone with your trusty ');
        show(t.weap, '_weap');
        text(
          ", you head deeper into the forests between Damian Lake and the Westside City wall. It's a beautiful place that leaves you feeling tremendously refreshed and at peace with yourself.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'Like a lonely tiger, you sneak into the ruined depths of what was once the town of Camarian. Two hundred years of decay and undergrowth make the outline of this proud borough hard to distinguish from a rocky outcrop. But it provides perfect cover for hunting prey.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          'You walk along the lush banks of Damian River before reaching Lagoon Valley – a secluded spot perfect for tracking down game.',
        );
      }
      text(' ');
      if (t.ran === 5) {
        text(
          "You head south before walking away from the wall surrounding Kasey's Park. Here, Here, in a lush and damp mangrove forest, you then begin your lonely hunting session.",
        );
      }
      text(' ');
      if (t.ran === 6) {
        text('Holding your precious ');
        show(t.weap, '_weap');
        text(
          " close at hand, you walk through the dense jungles surrounding Red River to the north of Imogen's Barrow. It's a perfect place for catching young animals that have been rejected from their herd after reaching maturity.",
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      if (s.huntweapon === 1) {
        t.weap = 'rifle';
        text(' ');
        if (s.a306 >= 1) {
          s.a306 -= 5;
        }
        if (s.a306 <= 0) {
          s.a306 = 0;
        }
        text(' ');
      }
      text(' ');
      if (s.huntweapon === 2) {
        t.weap = 'shotgun';
        if (s.a12g >= 1) {
          s.a12g -= 5;
        }
        if (s.a12g <= 0) {
          s.a12g = 0;
        }
        text(' ');
      }
      text(' ');
      if (s.huntweapon === 3) {
        t.weap = 'crossbow';
        t.ran5 += 4;
        if (s.bolts >= 1) {
          s.bolts -= 5;
        }
        if (s.bolts <= 0) {
          s.bolts = 0;
        }
        text(' ');
      }
      text(' ');
      t.ran2 = random(1, 3);
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.huntmeth === 1) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'And your techniques finally pay off! You manage to shoot two deer after catching them in a swampy grove.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'You manage to ambush two deer after hiding behind a rock, shooting them both before they have a chance to flee.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text("You're in luck! ");
          if (s.crew >= 2) {
            text('Your hunting crew manages to ');
          } else {
            text('You manage to');
          }
          text(' track down three boars in less than 30 minutes. What a day!');
        }
        text(' ');
      }
      text(' ');
      if (s.huntmeth === 2) {
        text(' ');
        if (t.ran2 === 1) {
          text('After placing ');
          if (s.crew >= 2) {
            text('yourselves');
          } else {
            text('yourself');
          }
          text(' behind two large rocks, you succeed in shooting three large deer in less than an hour.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "After taking cover in an old hunting tower, you manage to kill two large boars that'll add a large supply of raw meat to your inventory. ",
          );
          if (t.gengirl !== undefined) {
            text('Having ');
            show(t.gengirl, '_gengirl');
            text(
              ' pressed closely against your body for over an hour also contributed to making the day more pleasant.',
            );
          }
        }
        text(' ');
        if (t.ran2 === 3) {
          text('After placing ');
          if (s.crew >= 2) {
            text('yourselves');
          } else {
            text('yourself');
          }
          text(' along a dense tree line, you manage to catch three young deer in less than 40 minutes!');
        }
        text(' ');
      }
      text(' ');
      if (s.huntmeth === 3) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'After an excessive 30 minutes of shouts and callings, two deer walk into your clearing and meet up with your ',
          );
          show(t.weap, '_weap');
          text(
            ". The shooting ends in your favor and you're able to bag a large supply of raw meat and skins that'll be easily sold to an armor smith.",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'Your use of callings, howls and low grunts finally pays off. You manage to kill two large boars in less than 60 minutes!',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'Your strategy pays off! Using call sounds, grunts and animal noises, you manage to catch the attention of one huge deer that you bag with a well-placed shot through the heart.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran2 >= 2) {
        text(' ');
        if (t.gengirl !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              if (t.genwill >= 10) {
                text("Fucking awesome! I'm keeping this tooth as a souvenir.");
              } else {
                text("You're such a good hunter, ");
                show(s.callname, '$callname');
                text('. Well done.');
              }
            }
            text(' ');
            if (t.ran3 === 2) {
              text('The Two Moons bless us!');
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Nice shot!');
            }
            text(' ');
            if (t.ran3 === 4) {
              text('I guess we were lucky today! (Smile)');
            }
            text(' ');
            if (t.ran3 === 5) {
              text('Great. So… That leaves us to the slaughtering. ');
            }
            text(' ');
            if (t.ran3 === 6) {
              if (t.genwill <= 4) {
                text("Oh Master. You're the best hunter in Ikaanos. I am proud to call… me your slave.");
              } else {
                text('Look at these beasts. Food for an army.');
              }
            }
            text(' ');
            if (t.ran3 === 7) {
              if (t.genwill <= 4) {
                text('Fantastic, ');
                show(s.callname, '$callname');
                text('. Let me do the cutting up. You shouldn’t have to get your hands dirty.');
              } else {
                text('That last beast was a real big one. Almost scary.');
              }
            }
            text(' ');
            if (t.ran3 === 8) {
              if (t.genwill <= 4) {
                text('Everyone should know that Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(" is Ikaanos' best hunter. Hurray.");
              } else {
                text('Wow. This can feed a small army.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 9) {
              if (t.genwill <= 4) {
                text('Good job, ');
                show(s.callname, '$callname');
                text(". You're really the best.");
              } else {
                text('Wow. What are we gonna do with all this meat?');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 10) {
              if (t.genwill <= 4) {
                text('Let me prepare all this meat once we return home, ');
                show(s.callname, '$callname');
                text('. ');
              } else {
                text("It's almost sad. They were so beautiful. Well, one's gotta eat.");
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      if (s.huntweapon === 2) {
        t.ran5 -= 1;
      }
      if (s.huntweapon === 3) {
        t.ran5 += 2;
      }
      if (s.ownknife >= 1) {
        t.ran5 += 1;
      }
      if (s.mctraitwild >= 75) {
        t.ran4 += 2;
        t.ran5 += 1;
      }
      if (t.jaghere === true) {
        text(' ');
        t.ran4 += random(1, 4);
        text(' ');
        t.ran5 += random(2, 4);
        text(' ');
      }
      html('<br><br>');
      el('strong', {}, () => {
        el('em', {}, () => {
          show(t.ran4, '_ran4');
          html(' Raw Meat added to Inventory!<br>');
          show(t.ran5, '_ran5');
          text(' Skins added to Inventory!');
        });
      });
      text(' ');
      s.hunt_imogen -= 1;
      text(' ');
      s.meat += t.ran4;
      text(' ');
      s.skins += t.ran5;
      text(' ');
    } else {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (t.ran2 === 1) {
        text("Unfortunately, you're not even close to getting within 500 feet from a decent beast.");
      }
      text(' ');
      if (t.ran2 === 2) {
        text(
          "Unfortunately, you're unsuccessful in catching anything right now. The forests are empty from larger game.",
        );
      }
      text(' ');
      if (t.ran2 === 3) {
        text("Unfortunately, the large beasts of Imogen's Barrow are nowhere to be found.");
      }
      text(' ');
      if (t.ran2 === 4) {
        text(
          "You're unsuccessful in catching anything that weighs more than a pound. The forests are empty from larger game today.",
        );
      }
      text(' ');
      if (t.ran2 === 5) {
        text('The forests are empty – except for the cacophony of bird songs and humming crickets.');
      }
      text(' ');
      if (t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            if (t.genwill >= 10) {
              text('Fuck, these mosquitoes are killing me. Shall we head back?');
            } else {
              text('Are we done, ');
              show(s.callname, '$callname');
              text('? Shall I prepare us to depart home?');
            }
          }
          text(' ');
          if (t.ran3 === 2) {
            text('No Moons smiling at us today…');
          }
          text(' ');
          if (t.ran3 === 3) {
            text("Damn… I think I've sprained my ankle.");
          }
          text(' ');
          if (t.ran3 === 4) {
            text("I guess we're just wasting time here…");
          }
          text(' ');
          if (t.ran3 === 5) {
            text("Shall we continue? Maybe there's more game to be found behind that ridge over there.");
          }
          text(' ');
          if (t.ran3 === 6) {
            if (t.genwill <= 4) {
              text("I'm sorry if I've done something wrong, ");
              show(s.callname, '$callname');
              text('. This is probably my fault.');
            } else {
              text("I think we're making too much noise.");
            }
          }
          text(' ');
          if (t.ran3 === 7) {
            if (t.genwill <= 4) {
              text("Let me take the blame, Master. I am a lousy hunter. It's nothing wrong with you.");
            } else {
              text("I guess we've scared them all off… Fuck…");
            }
          }
          text(' ');
          if (t.ran3 === 8) {
            if (t.genwill <= 4) {
              text("I suffer with you, Master. I… I'll skip my supper tonight. To compensate for this failure.");
            } else {
              text("I guess we're gonna go to bed hungry today.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 9) {
            if (t.genwill <= 4) {
              text("I'm sorry, Master. I am probably to blame. A worthless slave…");
            } else {
              text("It's just one of those days…");
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 10) {
            if (t.genwill <= 4) {
              text('Let me comfort you when we return home, ');
              show(s.callname, '$callname');
              text('.');
            } else {
              text('Fuck… And we were so close to that deer earlier.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.gengirl !== undefined) {
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text("We're no quitters, ");
              show(t.gengirl, '_gengirl');
              text('.');
            }
            text(' ');
            if (t.ran3 === 2) {
              text('Nah. Certainly not.');
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Never bring a girl out hunting. Lesson learned.');
            }
            text(' ');
            if (t.ran3 === 4) {
              text('I agree. We should search further north.');
            }
            text(' ');
            if (t.ran3 === 5) {
              text("I agree. There's nothing here anyway.");
            }
            text(' ');
            if (t.ran3 === 6) {
              text('Yeah, ');
              show(t.gengirl, '_gengirl');
              text(". You've been sniveling and crying constantly for the past hour.");
            }
            text(' ');
            if (t.ran3 === 7) {
              text('Hey, boss, I think this place is dead. We should look elsewhere.');
            }
            text(' ');
            if (t.ran3 === 8) {
              if (t.genwill <= 4) {
                text('(Laughter) Good that someone here takes the blame.');
              } else {
                text('That doesn’t include me, however.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 9) {
              if (t.genwill <= 4) {
                text('Nah, I think our crew is too large. We should split up.');
              } else {
                text('Yeah. A shitty day indeed.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 10) {
              if (t.genwill <= 4) {
                show(t.gengirl, '_gengirl');
                text('… There might be more than just… Master who needs comfort… (Smile)');
              } else {
                text('Yeah, but you scared it away. Stupid.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          t.break = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    t.skillups = true;
    text('  ');
  }
  text(' ');
  if (s.hunting === 2) {
    text(' ');
    if (s.hunt_avon <= 0) {
      s.chance -= 100;
    }
    text(' ');
    if (s.hunt_avon <= 2) {
      s.chance -= 10;
    }
    text(' ');
    if (s.hunt_avon >= 8) {
      s.chance += 10;
    }
    text('  ');
    if (s.crew >= 1) {
      text(' ');
      if (t.ran === 1) {
        text(
          'Your hunting party take a small canoe found in the trees around south Avonmore Island and try your luck on the smaller islands west from there. ',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'Your hunting party scouts the reedy shores of south Avonmore Island, searching for the fable small critters that roam these parts if the river. ',
        );
        if (s.weatherroll >= 5) {
          text("It's a warm day with the sun hovering above your heads.");
        } else {
          text('The troublesome clouds above your heads will not be to your advantage, however.');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "Your crew take the old Winton canoe and land on a couple of smaller islands in the vicinity of Avonmore, hoping that you'll have better luck there.",
        );
      }
      text(' ');
      if (t.ran >= 4) {
        text(
          "The old Winton canoe service you and your crew as you head over to Brinker's Retreat - the small island directly to the west from Avonmore proper. ",
        );
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran <= 2) {
        text('Alone with your trusty ');
        show(t.weap, '_weap');
        text(
          ", you decide to swim over to Brinker's Retreat and scavenge the reedy shores of that island in search for some valuable pelts.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'Like a lonely tiger, you sneak deep into the reedy shores of Avonmore in search for valuable pelts and an occasional hooger, that you know occasionally swim in these waters.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text('You walk along the lush shores of Avonmore island, holding your trusty ');
        show(t.weap, '_weap');
        text(' close at hand, should any valuable pelt-carrying critters appear.');
      }
      text(' ');
      if (t.ran === 5) {
        text(
          "You head south and claim the old Winton canoe that you use to navigate over to Brinker's Retreat and Feldome, the two islands directly to the west of Avonmore.",
        );
      }
      text(' ');
      if (t.ran === 6) {
        text('Holding your precious ');
        show(t.weap, '_weap');
        text(
          " close at hand, you walk through the dense grass surrounding the southern parts of Avonmore, where you acquire the old Winton canoe that'll take you into the reedy waters of Brinker's Retreat and Feldome Island. ",
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      if (s.huntweapon === 1) {
        t.weap = 'rifle';
        text(' ');
        if (s.a306 >= 1) {
          s.a306 -= 5;
        }
        if (s.a306 <= 0) {
          s.a306 = 0;
        }
        text(' ');
      }
      text(' ');
      if (s.huntweapon === 2) {
        t.weap = 'shotgun';
        if (s.a12g >= 1) {
          s.a12g -= 5;
        }
        if (s.a12g <= 0) {
          s.a12g = 0;
        }
        text(' ');
      }
      text(' ');
      if (s.huntweapon === 3) {
        t.weap = 'crossbow';
        t.ran5 += 4;
        if (s.bolts >= 1) {
          s.bolts -= 5;
        }
        if (s.bolts <= 0) {
          s.bolts = 0;
        }
        text(' ');
      }
      text(' ');
      t.ran2 = random(1, 3);
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.huntmeth === 1) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'And your techniques finally pay off! You manage to bag two crewer rats after catching them in a swampy grove.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'You manage to ambush a total of five crewer rats after hiding behind a reedy thicket, shooting them all before they have a chance to flee.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text("You're in luck! ");
          if (s.crew >= 2) {
            text('Your hunting crew manages to ');
          } else {
            text('You manage to');
          }
          text(' track down three large crewer rats in less than 30 minutes. What a day!');
        }
        text(' ');
      }
      text(' ');
      if (s.huntmeth === 2) {
        text(' ');
        if (t.ran2 === 1) {
          text('After placing ');
          if (s.crew >= 2) {
            text('yourselves');
          } else {
            text('yourself');
          }
          text(
            " behind an old log that's partially submerged under water, you succeed in shooting three large crewer rats in less than two hours.",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "After taking cover behind the remnants of an old boat, you manage to kill a total of five crewer rats that'll add a large supply of pelts to your inventory. ",
          );
          if (t.gengirl !== undefined) {
            text('Having ');
            show(t.gengirl, '_gengirl');
            text(
              "'s sweaty body pressed closely against you for over an hour also contributed to making the day more pleasant.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('After placing ');
          if (s.crew >= 2) {
            text('yourselves');
          } else {
            text('yourself');
          }
          text(' along a dense tree line, you manage to catch three crewer rats in less than 2 hours!');
        }
        text(' ');
      }
      text(' ');
      if (s.huntmeth === 3) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'After an excessive 30 minutes of shouts and callings, two crewer rats run into your clearing and meet up with your ',
          );
          show(t.weap, '_weap');
          text(
            ". The shooting ends in your favor and you're able to bag a generous supply of pelts that'll be easily sold at the market back in Ikaanos.",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'Your use of callings, howls and low grunts finally pays off. You manage to catch five large crewer rats in less than 60 minutes!',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'Your strategy pays off! Using call sounds, grunts and animal noises, you manage to catch the attention of a gang of crewer rats that you bag with a couple of well-placed shots through the heart.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran2 >= 2) {
        text(' ');
        if (t.gengirl !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          text('  ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              if (t.genwill >= 10) {
                text("Wow. Nice! I hope we're done? This swamp is killing me.");
              } else {
                text("You're such an excellent good hunter, ");
                show(s.callname, '$callname');
                text('. Well done.');
              }
            }
            text(' ');
            if (t.ran3 === 2) {
              text("Cool. Too bad they're so cute.");
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Nice catch! Although I almost feel sorry for the little buggers.');
            }
            text(' ');
            if (t.ran3 === 4) {
              text('I guess we were lucky today! (Smile)');
            }
            text(' ');
            if (t.ran3 === 5) {
              text('Great! I kinda like this. Even if the mosquitoes out here are lethal. Haha.');
            }
            text(' ');
            if (t.ran3 === 6) {
              if (t.genwill <= 4) {
                text('Oh ');
                show(s.callname, '$callname');
                text(". You're the best hunter in Ikaanos. I am proud to call… myself your slave.");
              } else {
                text('Look at these little buggers. Pelts galore.');
              }
            }
            text(' ');
            if (t.ran3 === 7) {
              if (t.genwill <= 4) {
                text('Fantastic, ');
                show(s.callname, '$callname');
                text('. Let me do the skinning. You shouldn’t have to get your hands dirty.');
              } else {
                text('Too bad that last one got away. It was a big one.');
              }
            }
            text(' ');
            if (t.ran3 === 8) {
              if (t.genwill <= 4) {
                text('Everyone should know that Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(" is Ikaanos' best hunter. Hurray.");
              } else {
                text('Wow. This could dress two noblewomen. Nice.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 9) {
              if (t.genwill <= 4) {
                text('Good job, ');
                show(s.callname, '$callname');
                text(". You're really the best.");
              } else {
                text('Wow. This will make some serious cash.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 10) {
              if (t.genwill <= 4) {
                text('Let me prepare all these pelts once we return to Avonmore docks, ');
                show(s.callname, '$callname');
                text('. ');
              } else {
                text("It's almost sad. They were so cute. Well, one's gotta make a living.");
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      t.ran4 = random(2, 3);
      t.ran5 = random(4, 8);
      if (t.jaghere === true) {
        text(' ');
        t.ran4 += random(1, 4);
        text(' ');
        t.ran5 += random(2, 4);
        text(' ');
      }
      if (s.huntweapon === 2) {
        t.ran5 -= 2;
      }
      if (s.huntweapon === 3) {
        t.ran5 += 2;
      }
      if (s.ownknife >= 1) {
        t.ran5 += 1;
      }
      if (s.mctraitwild >= 75) {
        t.ran4 += 3;
        t.ran5 += 1;
      }
      html('<br><br>');
      el('strong', {}, () => {
        el('em', {}, () => {
          show(t.ran4, '_ran4');
          html(' Raw Meat added to Inventory!<br>');
          show(t.ran5, '_ran5');
          text(' Pelts added to Inventory!');
        });
      });
      text(' ');
      s.hunt_avon -= 1;
      text(' ');
      s.meat += t.ran4;
      text(' ');
      s.pelts += t.ran5;
      text(' ');
    } else {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (t.ran2 === 1) {
        text("Unfortunately, you're not even close to getting within 500 feet from a decent crewer rat today.");
      }
      text(' ');
      if (t.ran2 === 2) {
        text(
          "Unfortunately, you're unsuccessful in catching anything right now. The marches are empty from anything even resembling something furry.",
        );
      }
      text(' ');
      if (t.ran2 === 3) {
        text('Unfortunately, the crewer rats of Avonmore Island are nowhere to be found.');
      }
      text(' ');
      if (t.ran2 === 4) {
        text(
          "You're unsuccessful in catching anything that weighs more than an ounce. The marches are empty from any form of valuable game today.",
        );
      }
      text(' ');
      if (t.ran2 === 5) {
        text('The marches are empty – except for the cacophony of bird songs and humming crickets.');
      }
      text(' ');
      if (t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        text('  ');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            if (s.willpower >= 10) {
              text('Fuck, these mosquitoes are killing me. Shall we head back?');
            } else {
              text('Are we done, ');
              show(s.callname, '$callname');
              text('? Shall I prepare us to depart home?');
            }
          }
          text(' ');
          if (t.ran3 === 2) {
            text('No Moons smiling at us today…');
          }
          text(' ');
          if (t.ran3 === 3) {
            text("Damn… I think I've sprained my ankle.");
          }
          text(' ');
          if (t.ran3 === 4) {
            text("I guess we're just wasting time here…");
          }
          text(' ');
          if (t.ran3 === 5) {
            text("Shall we continue? Maybe there's more game to be found on a different island.");
          }
          text(' ');
          if (t.ran3 === 6) {
            if (s.willpower <= 4) {
              text("I'm sorry if I've done something wrong, ");
              show(s.callname, '$callname');
              text('. This is probably my fault.');
            } else {
              text("I think we're making too much noise.");
            }
          }
          text(' ');
          if (t.ran3 === 7) {
            if (s.willpower <= 4) {
              text('Let me take the blame, ');
              show(s.callname, '$callname');
              text(
                ". I am a lousy hunter. It's nothing wrong with you. I should just… go sit at that abandoned mansion until we return home.",
              );
            } else {
              text("I guess we've scared them all off… Fuck…");
            }
          }
          text(' ');
          if (t.ran3 === 8) {
            if (s.willpower <= 4) {
              text('I suffer with you, ');
              show(s.callname, '$callname');
              text(". I… I'll skip my supper tonight. To compensate for this failure.");
            } else {
              text('No pelts for Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(' today.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 9) {
            if (s.willpower <= 4) {
              text("I'm sorry, ");
              show(s.callname, '$callname');
              text('. I am probably to blame. A worthless slave…');
            } else {
              text("It's just one of those days…");
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 10) {
            if (s.willpower <= 4) {
              text('Let me comfort you when we return home, ');
              show(s.callname, '$callname');
              text('.');
            } else {
              text('Fuck… And we were so close to that crewer earlier.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        t.break = true;
        text(' ');
      }
      text(' ');
      if (t.gengirl !== undefined) {
        text('  ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text("We're no quitters, ");
              show(t.gengirl, '_gengirl');
              text('.');
            }
            text(' ');
            if (t.ran3 === 2) {
              text('Nah. Certainly not.');
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Never bring a girl out hunting. Lesson learned.');
            }
            text(' ');
            if (t.ran3 === 4) {
              text('I agree. We should search further upstream.');
            }
            text(' ');
            if (t.ran3 === 5) {
              text("I agree. There's nothing here anyway.");
            }
            text(' ');
            if (t.ran3 === 6) {
              text('Yeah, ');
              show(t.gengirl, '_gengirl');
              text(". You've been sniveling and crying constantly for the past hour.");
            }
            text(' ');
            if (t.ran3 === 7) {
              text('Hey, boss, I think this place is dead. We should look elsewhere.');
            }
            text(' ');
            if (t.ran3 === 8) {
              if (t.genwill <= 4) {
                text('(Laughter) Good that someone here takes the blame.');
              } else {
                text('Haha, I hope he still has enough cash to pay me (smile).');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 9) {
              if (t.genwill <= 4) {
                text('Nah, I think our crew is too large. We should split up. Place ourselves at different islands.');
              } else {
                text('Yeah. A shitty day indeed.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 10) {
              if (t.genwill <= 4) {
                show(t.gengirl, '_gengirl');
                text(' … There might be more than just… Master who needs comfort… (Smile)');
              } else {
                text('Yeah, but you scared it away. Stupid.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          t.break = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    t.skillups = true;
    text('  ');
  }
  text(' ');
  if (s.hunting === 3) {
    text(' ');
    if (s.hunt_cora <= 0) {
      s.chance -= 100;
    }
    text(' ');
    if (s.hunt_cora <= 2) {
      s.chance -= 10;
    }
    text(' ');
    if (s.hunt_cora >= 8) {
      s.chance += 10;
    }
    text(' ');
    if (s.crew >= 1) {
      text(' ');
      if (t.ran === 1) {
        text(
          'Your hunting party follows the south banks of Corazon Creek, which twists playfully between rocky hills and steep cliffs, forming small waterfalls and pleasant pools that offer a refreshing sip of water when one of you becomes too dehydrated. ',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'Your hunting party scouts the shores of what technically is The Red River, even if it actually resembles a marshy lake more than a streaming body of water. ',
        );
        if (s.weatherroll >= 5) {
          text("It's a warm day with the sun hovering above your heads.");
        } else {
          text('The troublesome clouds above your heads will not be to your advantage, however.');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "Your crew take one of the canoes at the abandoned hunter's lodge and cross Corazon Creek, continuing your search for Halodim and Reese skunks in the northern parts of the area. That place is actually an old flatland covered by tremendously thick forest - that feels more like passing through a giant cobweb than an actual woodland.",
        );
      }
      text(' ');
      if (t.ran >= 4) {
        text(
          "You and your crew head south and follow the banks of The Red River for a mile or two before heading up through a thick patch of woodland that's made even more inaccessible by hundreds of small gorges cutting through the forest like enormous wounds. ",
        );
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran <= 2) {
        text('Alone with your trusty ');
        show(t.weap, '_weap');
        text(
          ', you pass Corazon Creek with one of the old hunter canoes and continue up through the dense flatland north from the Red River shore.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'Like a lonely tiger, you sneak deeper and deeper into the thick forests just north of Corazon Prison Camp. This patch of woodland is very inaccessible and you discover many failed attempts at harnessing this area – broken equipment, old carts, horse skeletons and abandoned camps.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text("You walk along the swampy shores south from the hunter's pier in search of valuable Halodim pelts. ");
      }
      text(' ');
      if (t.ran === 5) {
        text(
          "You head northwest, passing Corazon Creek in one of the hunter's canoes and continue close to the Red River shore in search of valuable pelts.",
        );
      }
      text(' ');
      if (t.ran === 6) {
        text('Holding your precious ');
        show(t.weap, '_weap');
        text(
          " close at hand, you walk through the dense jungles south from Hunter's Pier, searching your way through deep gorges and vine-covered valleys that you hope will offer you valuable game.",
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      if (s.huntweapon === 1) {
        t.weap = 'rifle';
        text(' ');
        if (s.a306 >= 1) {
          s.a306 -= 5;
        }
        if (s.a306 <= 0) {
          s.a306 = 0;
        }
        text(' ');
      }
      text(' ');
      if (s.huntweapon === 2) {
        t.weap = 'shotgun';
        if (s.a12g >= 1) {
          s.a12g -= 5;
        }
        if (s.a12g <= 0) {
          s.a12g = 0;
        }
        text(' ');
      }
      text(' ');
      if (s.huntweapon === 3) {
        t.weap = 'crossbow';
        t.ran5 += 4;
        if (s.bolts >= 1) {
          s.bolts -= 5;
        }
        if (s.bolts <= 0) {
          s.bolts = 0;
        }
        text(' ');
      }
      text(' ');
      t.ran2 = random(1, 3);
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.huntmeth === 1) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'And your techniques finally pay off! You manage to bag three Halodim after catching the little critters in a swampy grove.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'You manage to ambush a total of five Halodim after hiding behind a huge oak, shooting them all before they have a chance to flee.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text("You're in luck! ");
          if (s.crew >= 2) {
            text('Your hunting crew manages to ');
          } else {
            text('You manage to');
          }
          text(' track down three large Halodim in less than 45 minutes. ');
        }
        text(' ');
      }
      text(' ');
      if (s.huntmeth === 2) {
        text(' ');
        if (t.ran2 === 1) {
          text('After placing ');
          if (s.crew >= 2) {
            text('yourselves');
          } else {
            text('yourself');
          }
          text(
            " behind an old log that's completely covered by Saar vines, you succeed in shooting three large Halodim in less than two hours.",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "After taking cover behind the remnants of an old cart left by an old prison crew, you manage to kill a total of five Halodim that'll add a large supply of pelts to your inventory. ",
          );
          if (t.gengirl !== undefined) {
            text('Having ');
            show(t.gengirl, '_gengirl');
            text(
              "'s sweaty body pressed closely against you for over an hour also contributed to making the day more pleasant.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('After placing ');
          if (s.crew >= 2) {
            text('yourselves');
          } else {
            text('yourself');
          }
          text(' along a dense tree line, you manage to catch three Halodim in less than three hours!');
        }
        text(' ');
      }
      text(' ');
      if (s.huntmeth === 3) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'After an excessive 30 minutes of shouts and callings, two Halodim males run into your small clearing and meet up with your ',
          );
          show(t.weap, '_weap');
          text(
            ". The shooting ends in your favor and you're able to bag a generous supply of pelts that'll be easily sold at the market back in Ikaanos.",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'Your use of callings, howls and low grunts finally pays off. You manage to catch five large Halodim males in less than 60 minutes!',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'Your strategy pays off! Using call sounds, grunts and animal noises, you manage to catch the attention of a gang of Halodim males that you bag with a couple of well-placed shots through the heart.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran2 >= 2) {
        text(' ');
        if (t.gengirl !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              if (t.genwill >= 10) {
                text("Wow. Nice! But hey… have you seen the mosquitoes here? They're as big as my freaking hand!");
              } else {
                text("You're such an excellent good hunter, ");
                show(s.callname, '$callname');
                text('. Well done.');
              }
            }
            text(' ');
            if (t.ran3 === 2) {
              text('Cool. I wonder if this ');
              if (s.quest_aria >= 5) {
                text('used to be');
              } else {
                text('is');
              }
              text(' the favorite food of those poor prisoners? These critters looks… not tasty.');
            }
            text(' ');
            if (t.ran3 === 3) {
              text("Nice catch! And they're so ugly. I guess that makes the killing easier.");
            }
            text(' ');
            if (t.ran3 === 4) {
              text('I guess we were lucky today! (Smile)');
            }
            text(' ');
            if (t.ran3 === 5) {
              text('Great! This was almost fun!');
            }
            text(' ');
            if (t.ran3 === 6) {
              if (t.genwill <= 4) {
                text(
                  "Oh Master. You're the best hunter in Ikaanos. I am proud to call… myself your slave. And hunting partner.",
                );
              } else {
                text('Wow… Look. This one is huge!');
              }
            }
            text(' ');
            if (t.ran3 === 7) {
              if (t.genwill <= 4) {
                text(
                  "Fantastic, Master. And I'll do all the skinning. Don’t soil yourself. Take some water, or ale, and I'll do it between those trees over there.",
                );
              } else {
                text('Too bad that last one got away. It was a big one.');
              }
            }
            text(' ');
            if (t.ran3 === 8) {
              if (t.genwill <= 4) {
                text('Let it be known that Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(" is Ikaanos' best hunter! Excellent catch.");
              } else {
                text('Wow. This could dress two noblewomen. Or one fat noblewoman. Haha. Nice.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 9) {
              if (t.genwill <= 4) {
                text('Good job, Master. All credit goes to you.');
              } else {
                text('Wow. This will make some serious cash.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 10) {
              if (t.genwill <= 4) {
                text("Let me prepare all these pelts once we return to the hunter's lodge, Master. ");
              } else {
                text("What a shot. Did you see that? You're a real deadeye ");
                show(s.pcFirstName, '$pcFirstName');
                text('.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      t.ran4 = random(2, 5);
      t.ran5 = random(3, 10);
      if (s.huntweapon === 2) {
        t.ran5 -= 2;
      }
      if (s.huntweapon === 3) {
        t.ran5 += 3;
      }
      if (t.jaghere === true) {
        text(' ');
        t.ran4 += random(1, 4);
        text(' ');
        t.ran5 += random(2, 4);
        text(' ');
      }
      if (s.ownknife >= 1) {
        t.ran5 += 1;
      }
      if (s.mctraitwild >= 75) {
        t.ran4 += 2;
        t.ran5 += 1;
      }
      html('<br><br>');
      el('strong', {}, () => {
        el('em', {}, () => {
          show(t.ran4, '_ran4');
          html(' Raw Meat units added to Inventory!<br>');
          show(t.ran5, '_ran5');
          text(' Pelts added to Inventory!');
        });
      });
      text(' ');
      s.hunt_cora -= 1;
      text(' ');
      s.meat += t.ran4;
      text(' ');
      s.pelts += t.ran5;
      text(' ');
    } else {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (t.ran2 === 1) {
        text("Unfortunately, you're not even close to getting within 500 feet from a decent Halodim today.");
      }
      text(' ');
      if (t.ran2 === 2) {
        text(
          "Unfortunately, you're unsuccessful in catching anything right now. The jungle is empty from anything even resembling something furry.",
        );
      }
      text(' ');
      if (t.ran2 === 3) {
        text('Unfortunately, the Halodim rodents are nowhere to be found.');
      }
      text(' ');
      if (t.ran2 === 4) {
        text(
          "You're unsuccessful in catching anything that weighs more than an ounce. The forests are empty from any form of valuable game today.",
        );
      }
      text(' ');
      if (t.ran2 === 5) {
        text('The forests are empty – except for the cacophony of bird songs and humming crickets.');
      }
      text(' ');
      if (t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            if (t.genwill >= 10) {
              text(
                'Fuck, these mosquitoes are killing me. Shall we head back? This jungle is so dangerous… In many ways.',
              );
            } else {
              text('Are we done, Sir? Shall I prepare us to depart home?');
            }
          }
          text(' ');
          if (t.ran3 === 2) {
            text("What the hell is this? It's so empty…");
          }
          text(' ');
          if (t.ran3 === 3) {
            text("Damn… I think I've sprained something in my back. Damn jungle trees…");
          }
          text(' ');
          if (t.ran3 === 4) {
            text("I guess we're just wasting time here… It's too big. And those skeletons scare away everything.");
          }
          text(' ');
          if (t.ran3 === 5) {
            text("I think it's the presence of Charucks. This is probably a really bad hunting location.");
          }
          text(' ');
          if (t.ran3 === 6) {
            if (t.genwill <= 4) {
              text("I'm sorry if I've done something wrong, Sir. This is all my fault.");
            } else {
              text("I think we're making too much noise.");
            }
          }
          text(' ');
          if (t.ran3 === 7) {
            if (t.genwill <= 4) {
              text(
                "Let me take the blame, Master. I am a lousy hunter. It's nothing wrong with you. I should just head back to the hunter's lodge and train other skills instead.",
              );
            } else {
              text("I guess we've scared them all off… Fuck… That… Or the smell of charucks.");
            }
          }
          text(' ');
          if (t.ran3 === 8) {
            if (t.genwill <= 4) {
              text("I suffer with you, Master. I… I'll skip my supper tonight. To compensate for this failure.");
            } else {
              text('No pelts for Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(' today.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 9) {
            if (t.genwill <= 4) {
              text("I'm sorry, Master. I am probably to blame. A worthless slave…");
            } else {
              text("It's just one of those days…");
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 10) {
            if (t.genwill <= 4) {
              text('Let me comfort you when we return home, ');
              show(s.callname, '$callname');
              text('.');
            } else {
              text('Fuck… And we were so close to that Halodim Alpha earlier.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        t.break = true;
        text(' ');
      }
      text(' ');
      if (t.gengirl !== undefined) {
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              show(t.gengirl, '_gengirl');
              text(
                ', you could head back to the lodge and place yourself naked on a bed for your Master when we return. Haha!',
              );
            }
            text(' ');
            if (t.ran3 === 2) {
              text("Well, I've been quiet as a mouse.");
            }
            text(' ');
            if (t.ran3 === 3) {
              text("Stop whining, okay? You'll scare them off.");
            }
            text(' ');
            if (t.ran3 === 4) {
              text(
                'Skeletons are not dangerous. But it probably smells Charuck in these parts… I mean, they, or it, probably did some serious pooping around here.',
              );
            }
            text(' ');
            if (t.ran3 === 5) {
              text('I agree. I think they eat Halodim sometimes. At least the big ones.');
            }
            text(' ');
            if (t.ran3 === 6) {
              text('Yeah, you need to be fucking quiet, okay? Where is that mouth gag when you need one?');
            }
            text(' ');
            if (t.ran3 === 7) {
              text('Hey, boss, I think this place is dead. We should look elsewhere.');
            }
            text(' ');
            if (t.ran3 === 8) {
              if (t.genwill <= 4) {
                text('(Laughter) Good that someone here takes the blame.');
              } else {
                text('I still hope to get paid for this day…');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 9) {
              if (t.genwill <= 4) {
                text(
                  'Nah, I think our crew is too large. We should split up. Place ourselves at different locations. Take the forest from multiple directions.',
                );
              } else {
                text("Yeah. I've had better…");
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 10) {
              if (t.genwill <= 4) {
                text('Oh… You still get your share of today, boss. Haha…');
              } else {
                text('Yeah, but you scared it away by all your sneezing. Stupid girl.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          t.break = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    t.skillups = true;
    text('  ');
  }
  text(' ');
  if (s.hunting === 4) {
    text(' ');
    if (s.hunt_black <= 0) {
      s.chance -= 100;
    }
    text(' ');
    if (s.hunt_black <= 2) {
      s.chance -= 20;
    }
    text(' ');
    if (s.hunt_black >= 8) {
      s.chance += 10;
    }
    text(' ');
    if (s.crew >= 1) {
      text(' ');
      if (t.ran === 1) {
        text(
          'Your hunting party heads over the water-infested plains of Blackfang and penetrate the dense jungles bordering to Lazarus Plateau.  ',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "Your hunting party heads back toward the shores of The Red River and scout the marshy areas around Fullman's Bend. ",
        );
        if (s.weatherroll >= 5) {
          text("It's a warm day with the sun hovering above your heads.");
        } else {
          text('The troublesome clouds above your heads will not be to your advantage, however.');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'Your crew heads into the dense jungles north of Blackfang valley, while staying close to the stony openings created by the snaking Hamah Creek. This is Charuck territory – keeping sharp and alert is of uttermost importance.',
        );
      }
      text(' ');
      if (t.ran >= 4) {
        text(
          'Defeating the Charuks has opened up the northwest region of Blackfang – where marshy groves and dense thickets of trees create the perfect ground for grazing Galdar animals. ',
        );
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran <= 2) {
        text('Alone with your trusty ');
        show(t.weap, '_weap');
        text(
          ', you pass Blackfang Creek over an improvised bridge and continue up through the dense jungles north from Hamah Bay.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "Like a lonely tharil lizard, you sneak deeper and deeper into the thick jungles north of Blackfang valley. This patch of woodland is very remote with no signs of civilization – there's not even the typical remains from human activity – like a plastic bottle or a blown-away tarp from a hunter's camp.",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          'You walk along the marshy thickets clinging around Blackfang creek, silent and alone, ready to bag any Galdar beast that comes your way.',
        );
      }
      text(' ');
      if (t.ran === 5) {
        text(
          "You head northwest, passing Blackfang Creek over one of the many hunter's passings and continue deeper into the thick, temperate jungles in search of valuable game.",
        );
      }
      text(' ');
      if (t.ran === 6) {
        text('Holding your precious ');
        show(t.weap, '_weap');
        text(
          ' close at hand, you walk through the dense jungles northwest of Blackfang valley, searching your way through deep gorges and vine-covered valleys that you hope will offer you some valuable game.',
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      if (s.huntweapon === 1) {
        t.weap = 'rifle';
        text(' ');
        if (s.a306 >= 1) {
          s.a306 -= 5;
        }
        if (s.a306 <= 0) {
          s.a306 = 0;
        }
        text(' ');
      }
      text(' ');
      if (s.huntweapon === 2) {
        t.weap = 'shotgun';
        if (s.a12g >= 1) {
          s.a12g -= 5;
        }
        if (s.a12g <= 0) {
          s.a12g = 0;
        }
        text(' ');
      }
      text(' ');
      if (s.huntweapon === 3) {
        t.weap = 'crossbow';
        t.ran5 += 4;
        if (s.bolts >= 1) {
          s.bolts -= 5;
        }
        if (s.bolts <= 0) {
          s.bolts = 0;
        }
        text(' ');
      }
      text(' ');
      t.ran2 = random(1, 3);
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.huntmeth === 1) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'And your techniques finally pay off! You manage to bag three Galdar cows after catching the animals in a swampy grove.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'You manage to ambush a total of three Galdar cows after hiding behind a large cliff, shooting them all before they have a chance to flee.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text("You're in luck! ");
          if (s.crew >= 2) {
            text('Your hunting crew manages to ');
          } else {
            text('You manage to');
          }
          text(' track down three large Galdar beasts in less than 45 minutes. ');
        }
        text(' ');
      }
      text(' ');
      if (s.huntmeth === 2) {
        text(' ');
        if (t.ran2 === 1) {
          text('After placing ');
          if (s.crew >= 2) {
            text('yourselves');
          } else {
            text('yourself');
          }
          text(
            " behind a pointy cliff that's completely covered by moss, you succeed in shooting three large Galdar grunts in less than two hours.",
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "After taking cover behind a fallen Haal tree, you manage to kill a total of three Galdar grunts that'll add a large supply of pelts to your inventory. ",
          );
          if (t.gengirl !== undefined) {
            text('Having ');
            show(t.gengirl, '_gengirl');
            text(
              "'s sweaty body pressed closely against you for over an hour also contributed to making the day more pleasant.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('After placing ');
          if (s.crew >= 2) {
            text('yourselves');
          } else {
            text('yourself');
          }
          text(' along a dense tree line, you manage to bag three Galdar cows in less than three hours!');
        }
        text(' ');
      }
      text(' ');
      if (s.huntmeth === 3) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'After an excessive 30 minutes of shouts and callings, two Galdar bucks run into your small clearing and meet up with your ',
          );
          show(t.weap, '_weap');
          text(". The shooting ends in your favor and you're able to bag a generous supply of leather and meat.");
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'Your use of callings, howls and low grunts finally pays off. You manage to catch two large Galdar bucks in less than 60 minutes!',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'Your strategy pays off! Using call sounds, grunts and animal noises, you manage to catch the attention of a gang of Galdar cows that you bag with a couple of well-placed shots through the heart.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran2 >= 2) {
        text(' ');
        if (t.gengirl !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              if (t.genwill >= 10) {
                text("Wow. Nice! But hey… have you seen the mosquitoes here? They're as big as my freaking hand!");
              } else {
                text("You're such an excellent good hunter, Master. Well done.");
              }
            }
            text(' ');
            if (t.ran3 === 2) {
              text('Cool. I guess this is the favored meal of Charucks… These animals actually looks… tasty.');
            }
            text(' ');
            if (t.ran3 === 3) {
              text("Nice catch! And they're so ugly. I guess that makes the killing easier.");
            }
            text(' ');
            if (t.ran3 === 4) {
              text('I guess we were lucky today! (Smile)');
            }
            text(' ');
            if (t.ran3 === 5) {
              text('Great! This was almost fun!');
            }
            text(' ');
            if (t.ran3 === 6) {
              if (t.genwill <= 4) {
                text(
                  "Oh, Master. You're the best hunter in the entire Blackfang territory. I am proud to call… myself your slave. And hunting partner.",
                );
              } else {
                text('Wow… Look. This one is huge!');
              }
            }
            text(' ');
            if (t.ran3 === 7) {
              if (t.genwill <= 4) {
                text(
                  "Fantastic, Master. And I'll do all the skinning. Don’t soil yourself. Take some water, or ale, and I'll do it between those trees over there.",
                );
              } else {
                text('Too bad that last one got away. It was a big one.');
              }
            }
            text(' ');
            if (t.ran3 === 8) {
              if (t.genwill <= 4) {
                text('Let it be known that Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(" is Ikaanos' best hunter! Excellent catch.");
              } else {
                text('Wow. This could feed an entire noble household. Or one fat nobleman. Haha. Nice.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 9) {
              if (t.genwill <= 4) {
                text('Good job, Master. All credit goes to you.');
              } else {
                text('Wow. This will make some serious cash.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 10) {
              if (s.willpower <= 4) {
                text('Let me prepare all these skins before we return to Hamah Bay, Master. ');
              } else {
                text("What a shot. Did you see that? You're a real deadeye ");
                show(s.pcFirstName, '$pcFirstName');
                text('.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      t.ran4 = random(12, 25);
      t.ran5 = random(5, 20);
      if (s.huntweapon === 2) {
        t.ran5 -= 5;
      }
      if (s.huntweapon === 3) {
        t.ran5 += 6;
      }
      if (t.jaghere === true) {
        text(' ');
        t.ran4 += random(4, 10);
        text(' ');
        t.ran5 += random(2, 6);
        text(' ');
      }
      if (s.ownknife >= 1) {
        t.ran5 += 1;
      }
      if (s.mctraitwild >= 75) {
        t.ran4 += 4;
        t.ran5 += 2;
      }
      html('<br><br>');
      el('strong', {}, () => {
        el('em', {}, () => {
          show(t.ran4, '_ran4');
          html(' Raw Meat units added to Inventory!<br>');
          show(t.ran5, '_ran5');
          text(' Skins added to Inventory!');
        });
      });
      text(' ');
      s.hunt_black -= 1;
      text(' ');
      s.meat += t.ran4;
      text(' ');
      s.skins += t.ran5;
      text(' ');
    } else {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (t.ran2 === 1) {
        text("Unfortunately, you're not even close to getting within 500 feet from a decent Galdar beast today.");
      }
      text(' ');
      if (t.ran2 === 2) {
        text(
          "Unfortunately, you're unsuccessful in catching anything right now. The jungle is empty from anything even resembling something furry.",
        );
      }
      text(' ');
      if (t.ran2 === 3) {
        text('Unfortunately, the Galdar beasts are nowhere to be found.');
      }
      text(' ');
      if (t.ran2 === 4) {
        text(
          "You're unsuccessful in catching anything that weighs more than an ounce. The jungles are empty from any form of valuable game today.",
        );
      }
      text(' ');
      if (t.ran2 === 5) {
        text('The jungles are empty – except for the cacophony of bird songs and humming crickets.');
      }
      text(' ');
      if (t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            if (t.genwill >= 10) {
              text(
                'Fuck, these mosquitoes are killing me. Shall we head back? This jungle is so dangerous. Charucks… Mutated wasps… Yeew…',
              );
            } else {
              text('Are we done, Master? Shall I prepare us to depart home?');
            }
          }
          text(' ');
          if (t.ran3 === 2) {
            text("What the hell is this? It's so empty…");
          }
          text(' ');
          if (t.ran3 === 3) {
            text("Damn… I think I've sprained something in my back. Damn jungle trees…");
          }
          text(' ');
          if (t.ran3 === 4) {
            text("I guess we're just wasting time here… It's too big. And those skeletons scare away everything.");
          }
          text(' ');
          if (t.ran3 === 5) {
            text(
              "I think it's the presence of Charucks. This is probably a really bad hunting location. Killing those two beasts will just make room for more monsters to claim this area.",
            );
          }
          text(' ');
          if (t.ran3 === 6) {
            if (t.genwill <= 4) {
              text("I'm sorry if I've done something wrong, ");
              show(s.callname, '$callname');
              text('. This is all my fault.');
            } else {
              text("I think we're making too much noise.");
            }
          }
          text(' ');
          if (t.ran3 === 7) {
            if (t.genwill <= 4) {
              text('Let me take the blame, ');
              show(s.callname, '$callname');
              text(
                ". I am a lousy hunter. It's nothing wrong with you. I should just head back to Hamah Bay and train other skills instead. Maybe selling my pussy to those villagers… That's the only thing I'm useful for…",
              );
            } else {
              text("I guess we've scared them all off… Fuck… That… Or the smell of those charuck carcasses.");
            }
          }
          text(' ');
          if (t.ran3 === 8) {
            if (t.genwill <= 4) {
              text('I suffer with you, ');
              show(s.callname, '$callname');
              text(". I… I'll skip my supper tonight. To compensate for this failure.");
            } else {
              text('No meat for Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(' today. Haha.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 9) {
            if (t.genwill <= 2) {
              text(
                "I'm sorry, Master. I am probably to blame. A worthless slave… Sell me as a fuck-toy to the villagers in Hamah if you want to. I deserve it.",
              );
            } else {
              text("It's just one of those days…");
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 10) {
            if (t.genwill <= 4) {
              text('Let me comfort you when we return home, Master. Or when we spend the night in Hamah Bay.');
            } else {
              text('Fuck… And we were so close to that Galdar buck earlier.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.gengirl !== undefined) {
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              show(t.gengirl, '_gengirl');
              text(
                ", you could head back to the camp and place yourself naked on a bed for us when we return. That'd serve your master better.",
              );
            }
            text(' ');
            if (t.ran3 === 2) {
              text("Well, I've been quiet as a mouse.");
            }
            text(' ');
            if (t.ran3 === 3) {
              text("Stop whining, okay? You'll scare them off.");
            }
            text(' ');
            if (t.ran3 === 4) {
              text(
                'Skeletons are not dangerous. But it probably smells Charuck in these parts… I mean, they, or it, probably pooped huge amounts around here.',
              );
            }
            text(' ');
            if (t.ran3 === 5) {
              text('I agree. You can almost feel the tension around here… Something big is coming in.');
            }
            text(' ');
            if (t.ran3 === 6) {
              text('Yeah, ');
              show(t.gengirl, '_gengirl');
              text('. You need to be fucking quiet, okay? Where is that mouth gag when you need one?');
            }
            text(' ');
            if (t.ran3 === 7) {
              text('Hey, boss, I think this place is dead. We should look elsewhere.');
            }
            text(' ');
            if (t.ran3 === 8) {
              if (t.genwill <= 4) {
                text('(Laughter) Good that someone here takes the blame.');
              } else {
                text('I still hope to get paid for this day…');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 9) {
              if (t.genwill <= 4) {
                text(
                  'Nah, I think our crew is too large. We should split up. Place ourselves at different locations. Take the forest from multiple directions.',
                );
              } else {
                text("Yeah. I've had better…");
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 10) {
              if (t.genwill <= 4) {
                text('Oh… You still get your share of today, boss. Haha…');
              } else {
                text('Yeah, but you scared it away by all your sneezing. Stupid girl.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          t.break = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    t.skillups = true;
    text('  ');
  }
  text(' ');
  if (s.hunting === 5) {
    text(' ');
    if (s.hunt_wet <= 0) {
      s.chance -= 100;
    }
    text(' ');
    if (s.hunt_wet <= 2) {
      s.chance -= 10;
    }
    text(' ');
    if (s.hunt_wet >= 6) {
      s.chance += 10;
    }
    text(' ');
    if (s.crew >= 1) {
      text(' ');
      if (t.ran === 1) {
        text(
          'Your hunting party heads beyond the ruins of the Denzel factory and search the area north of the Raikan Rice fields, hoping to catch an inattentive boar or two.  ',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'Your hunting party heads north and tries to find a good spot between Cole\'s Canyon and the Wetlands – where the old "boar trail" leads.',
        );
        if (s.weatherroll >= 5) {
          text("It's a warm day with the sun hovering above your heads.");
        } else {
          text('The troublesome clouds above your heads will not be to your advantage, however.');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "Your crew heads into the dense forests south of Cole's Canyon, while staying close to the openings created by the old dugout ponds. ",
        );
      }
      text(' ');
      if (t.ran >= 4) {
        text(
          'You follow a faint boar track towards the west, while trying to watch out for camouflaged raider camps. ',
        );
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran <= 2) {
        text('Alone with your trusty ');
        show(t.weap, '_weap');
        text(
          ', you pass Daimler Creek over an improvised bridge and continue up through the dense forests north of the ruined Lakka Maar hotel.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'Like a lonely tharil lizard, you sneak deeper and deeper into the thick bushes about half a mile north of Swedetown. This patch of woodland is very dense with no signs of civilization – not even the Earthians deemed it good for building grounds or for growing crops.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          "You walk along the marshy thickets between Cole's Canyon and the Lakka Maar hotel ruin, silent and alone, ready to bag all boars that come your way.",
        );
      }
      text(' ');
      if (t.ran === 5) {
        text(
          "You head northwest, passing the legendary Ebony Crevasse over one of the many hunter's passings and continue deeper into the thick marshes in search of valuable game.",
        );
      }
      text(' ');
      if (t.ran === 6) {
        text('Holding your precious ');
        show(t.weap, '_weap');
        text(
          " close at hand, you walk through the dense bushes southwest of Cole's Canyon, searching your way through deep gorges and vine-covered valleys that you hope will offer you some valuable game.",
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      if (s.huntweapon === 1) {
        t.weap = 'rifle';
        text(' ');
        if (s.a306 >= 1) {
          s.a306 -= 5;
        }
        if (s.a306 <= 0) {
          s.a306 = 0;
        }
        text(' ');
      }
      text(' ');
      if (s.huntweapon === 2) {
        t.weap = 'shotgun';
        if (s.a12g >= 1) {
          s.a12g -= 5;
        }
        if (s.a12g <= 0) {
          s.a12g = 0;
        }
        text(' ');
      }
      text(' ');
      if (s.huntweapon === 3) {
        t.weap = 'crossbow';
        t.ran5 += 4;
        if (s.bolts >= 1) {
          s.bolts -= 5;
        }
        if (s.bolts <= 0) {
          s.bolts = 0;
        }
        text(' ');
      }
      text(' ');
      t.ran2 = random(1, 3);
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.huntmeth === 1) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'And your techniques finally pay off! You manage to bag three boars after catching the animals in a swampy grove.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'You manage to ambush a total of two boars after hiding behind a large piece of concrete, shooting them all before they have a chance to flee.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text("You're in luck! ");
          if (s.crew >= 2) {
            text('Your hunting crew manages to ');
          } else {
            text('You manage to');
          }
          text(' track down three large boars in less than 45 minutes. ');
        }
        text(' ');
      }
      text(' ');
      if (s.huntmeth === 2) {
        text(' ');
        if (t.ran2 === 1) {
          text('After placing ');
          if (s.crew >= 2) {
            text('yourselves');
          } else {
            text('yourself');
          }
          text(
            ' behind a pile of rusty old cars, completely covered by moss, you succeed in shooting three large boars under less than two hours.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "After taking cover behind a fallen Haal tree, you manage to kill a total of three boars that'll add a large supply of meat to your inventory. ",
          );
          if (t.gengirl !== undefined) {
            text('Having ');
            show(t.gengirl, '_gengirl');
            text(
              "'s sweaty body pressed closely against you for over an hour also contributed to making the day more pleasant.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('After placing ');
          if (s.crew >= 2) {
            text('yourselves');
          } else {
            text('yourself');
          }
          text(' along a dense tree line, you manage to bag three boars in less than three hours!');
        }
        text(' ');
      }
      text(' ');
      if (s.huntmeth === 3) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'After an excessive 30 minutes of shouts and callings, two female boars run into your small clearing and meet up with your ',
          );
          show(t.weap, '_weap');
          text(". The shooting ends in your favor and you're able to bag a generous supply of leather and meat.");
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'Your use of callings, howls and low grunts finally pays off. You manage to catch two large boars in less than 60 minutes!',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'Your strategy pays off! Using call sounds, grunts and animal noises, you manage to catch the attention of a gang of boars that you bag with a couple of well-placed shots through the heart.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran2 >= 2) {
        text(' ');
        if (t.gengirl !== undefined) {
          html('<br><br>');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              if (t.genwill >= 10) {
                text(
                  "Wow. Nice! B… But I think we should hurry. There's a camp over there. Maybe just vagrants but I'd love to stay away from trouble today.",
                );
              } else {
                text("You're such an excellent good hunter, Master. Well done.");
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                "Cool. It's really fascinating that these boars still roam here… In the middle of the city. I mean, bagging one of the should be every scavvies dream.",
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text("Nice catch! And they're so big. I guess that makes the killing easier.");
            }
            text(' ');
            if (t.ran3 === 4) {
              text('I guess we were lucky today! (Smile)');
            }
            text(' ');
            if (t.ran3 === 5) {
              text('Great! This was almost fun!');
            }
            text(' ');
            if (t.ran3 === 6) {
              if (t.genwill <= 4) {
                text(
                  "Oh, Master. You're the best hunter in the entire Blackfang territory. I am proud to call… myself your slave. And hunting partner.",
                );
              } else {
                text('Wow… Look. This one over here is huge!');
              }
            }
            text(' ');
            if (t.ran3 === 7) {
              if (t.genwill <= 4) {
                text(
                  "Fantastic, Master. And I'll do all the skinning. Don’t soil yourself. Take some water, or ale, and I'll do it between those trees over there.",
                );
              } else {
                text('Too bad that last one got away. It was a big one.');
              }
            }
            text(' ');
            if (t.ran3 === 8) {
              if (t.genwill <= 4) {
                text('Let it be known that Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(" is Ikaanos' best hunter! Excellent catch of boars.");
              } else {
                text('Wow. This could feed an entire noble household. Or one fat nobleman. Haha. Nice.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 9) {
              if (t.genwill <= 4) {
                text('Good job, Master. All credit goes to you.');
              } else {
                text('Wow. This will make some serious cash.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 10) {
              if (s.willpower <= 4) {
                text('Let me prepare all these skins before we return to Redhaven, Master. ');
              } else {
                text("What a shot. Did you see that? You're a real deadeye ");
                show(s.pcFirstName, '$pcFirstName');
                text('.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      t.ran4 = random(8, 20);
      t.ran5 = random(5, 10);
      if (t.jaghere === true) {
        text(' ');
        t.ran4 += random(3, 9);
        text(' ');
        t.ran5 += random(2, 3);
        text(' ');
      }
      if (s.huntweapon === 2) {
        t.ran5 -= 5;
      }
      if (s.huntweapon === 3) {
        t.ran5 += 6;
      }
      if (s.ownknife >= 1) {
        t.ran5 += 1;
      }
      if (s.mctraitwild >= 75) {
        t.ran4 += 3;
        t.ran5 += 1;
      }
      html('<br><br>');
      el('strong', {}, () => {
        el('em', {}, () => {
          show(t.ran4, '_ran4');
          html(' Raw Meat units added to Inventory!<br>');
          show(t.ran5, '_ran5');
          text(' Skins added to Inventory!');
        });
      });
      text(' ');
      s.hunt_wet -= 1;
      text(' ');
      s.meat += t.ran4;
      text(' ');
      s.skins += t.ran5;
      text(' ');
    } else {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (t.ran2 === 1) {
        text(
          "Unfortunately, you're not even close to getting within 500 feet from a boar today. They're obviously too quick.",
        );
      }
      text(' ');
      if (t.ran2 === 2) {
        text(
          "Unfortunately, you're unsuccessful in catching anything right now. The marshes are empty from anything even resembling something... edible.",
        );
      }
      text(' ');
      if (t.ran2 === 3) {
        text("Unfortunately, you fail to find anything that's worth wasting a shot for around here.");
      }
      text(' ');
      if (t.ran2 === 4) {
        text(
          "You're unsuccessful in catching anything that weighs more than an ounce. The marches are empty from any form of valuable game today.",
        );
      }
      text(' ');
      if (t.ran2 === 5) {
        text('The swamps are empty – except for the cacophony of bird songs and humming crickets.');
      }
      text(' ');
      if (t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            if (t.genwill >= 10) {
              text(
                'Fuck, these mosquitoes are killing me. Shall we head back? This is not a safe place to dwell for too long. Raiders are like… raptors. Here, we hunt boars. They hunt hunters.',
              );
            } else {
              text('Are we done, Master? Shall I prepare for our home journey?');
            }
          }
          text(' ');
          if (t.ran3 === 2) {
            text("What the hell is this? It's so empty…");
          }
          text(' ');
          if (t.ran3 === 3) {
            text("Damn… I think I've sprained something. Must've been when I climbed that ruin earlier.");
          }
          text(' ');
          if (t.ran3 === 4) {
            text("I guess we're just wasting time here… ");
          }
          text(' ');
          if (t.ran3 === 5) {
            text('I think this place has been cleared by other hunters already.');
          }
          text(' ');
          if (t.ran3 === 6) {
            if (t.genwill <= 4) {
              text("I'm sorry if I've done something wrong, ");
              show(s.callname, '$callname');
              text(". This is all my fault. I must've been too noisy.");
            } else {
              text("I think we're making too much noise.");
            }
          }
          text(' ');
          if (t.ran3 === 7) {
            if (t.genwill <= 4) {
              text('Let me take the blame, ');
              show(s.callname, '$callname');
              text(
                ". I am a lousy hunter. It's nothing wrong with you. I should just head back to Redhaven and train other skills instead. ",
              );
            } else {
              text("I guess we've scared them all off… Fuck… That… Or the smell of all those raider camps.");
            }
          }
          text(' ');
          if (t.ran3 === 8) {
            if (t.genwill <= 4) {
              text('I suffer with you, ');
              show(s.callname, '$callname');
              text(". I… I'll skip my supper tonight. To compensate for this failure.");
            } else {
              text('No meat for Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(' today. Haha.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 9) {
            if (t.genwill <= 2) {
              text(
                "I'm sorry, Master. I am probably to blame. A worthless slave… Sell me as a fuck-toy to the raiders if you want to. I deserve it.",
              );
            } else {
              text("It's just one of those days…");
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 10) {
            if (t.genwill <= 4) {
              text('Let me comfort you when we return home, Master.');
            } else {
              text('Fuck… And we were so close to that boar earlier.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        t.break = true;
        text(' ');
      }
      text(' ');
      if (t.gengirl !== undefined) {
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text("I'm with ");
              show(t.gengirl, '_gengirl');
              text(". We'd better head back.");
            }
            text(' ');
            if (t.ran3 === 2) {
              text("Nah. It's we who are too loud.");
            }
            text(' ');
            if (t.ran3 === 3) {
              text("Stop whining, okay? You'll scare them off.");
            }
            text(' ');
            if (t.ran3 === 4) {
              text('I think so too. But we need the food. ');
            }
            text(' ');
            if (t.ran3 === 5) {
              text('Yeah. We share these grounds with like… A thousand other hunters.');
            }
            text(' ');
            if (t.ran3 === 6) {
              text('Yeah, ');
              show(t.gengirl, '_gengirl');
              text('. You need to be fucking quiet, okay? Where is that mouth gag when you need one? Haha.');
            }
            text(' ');
            if (t.ran3 === 7) {
              text('Hey, boss, I think this place is dead. We should look elsewhere.');
            }
            text(' ');
            if (t.ran3 === 8) {
              if (t.genwill <= 4) {
                text('(Laughter) Good that someone here takes the blame.');
              } else {
                text('I still hope to get paid for this day…');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 9) {
              if (t.genwill <= 4) {
                text(
                  'Nah, I think our crew is too large. We should split up. Place ourselves at different locations. Take the boars from multiple directions.',
                );
              } else {
                text("Yeah. I've had better…");
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 10) {
              if (t.genwill <= 4) {
                text("Oh… Well, I guess someone's still fortunate today, boss. Haha!");
              } else {
                text('I could do this better if I was alone.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          t.break = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    t.skillups = true;
    text('  ');
  }
  text('  ');
  if (s.hunting === 6) {
    text(' ');
    if (s.hunt_dark <= 0) {
      s.chance -= 100;
    }
    text(' ');
    if (s.hunt_dark <= 2) {
      s.chance -= 10;
    }
    text(' ');
    if (s.hunt_dark >= 6) {
      s.chance += 10;
    }
    text(' ');
    if (s.crew >= 1) {
      text(' ');
      if (t.ran === 1) {
        text(
          'Your hunting party heads deep into the undermined swamplands of east Darkmere, hoping to find some valuable pelts. ',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'Your hunting party scouts the area around Varman Grove – a hilly region with waterfalls, caves and dense forest, hoping to scare a pack of Dukkas into motion.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text("Your crew heads into the dense forests south of Labour's Cove, hoping to spot a heard of Dukkas. ");
      }
      text(' ');
      if (t.ran >= 4) {
        text(
          'You decide to follow a small brook that heads deep into Treadmill Grove and the densely forested areas surrounding it.',
        );
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran <= 2) {
        text('Alone with your trusty ');
        show(t.weap, '_weap');
        text(
          ", you head deeper into Darkmere's unknown spots, hoping to catch some Dukkas or anything that's edible. ",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'You push deeper into Treadmill Grove – the dense center of Darkmere, hoping to bag yourself a nice batch of Dukka hares.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          'You walk along the marshy thickets between Treadmill Grove and the ruins of the Masula dam, which are known to harbor many Dukka nests.',
        );
      }
      text(' ');
      if (t.ran >= 5) {
        text(
          "You push deep into Darkmere's dense jungles and reach the untouched forests around Varman Grove, hoping it'll offer you some Dukka pelts today.",
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      if (s.huntweapon === 1) {
        t.weap = 'rifle';
        text(' ');
        if (s.a306 >= 1) {
          s.a306 -= 5;
        }
        if (s.a306 <= 0) {
          s.a306 = 0;
        }
        text(' ');
      }
      text(' ');
      if (s.huntweapon === 2) {
        t.weap = 'shotgun';
        if (s.a12g >= 1) {
          s.a12g -= 5;
        }
        if (s.a12g <= 0) {
          s.a12g = 0;
        }
        text(' ');
      }
      text(' ');
      if (s.huntweapon === 3) {
        t.weap = 'crossbow';
        t.ran5 += 4;
        if (s.bolts >= 1) {
          s.bolts -= 5;
        }
        if (s.bolts <= 0) {
          s.bolts = 0;
        }
        text(' ');
      }
      text(' ');
      t.ran2 = random(1, 3);
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.huntmeth === 1) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'And your techniques finally pay off! You manage to bag eight dukkas after catching the animals in a swampy crevasse.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'You manage to ambush a total of five dukkas after hiding behind a large tree log, shooting them all before they have a chance to flee.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text("You're in luck! ");
          if (s.crew >= 2) {
            text('Your hunting crew manages to ');
          } else {
            text('You manage to');
          }
          text(' track down five surprisingly large dukkas in less than 45 minutes. ');
        }
        text(' ');
      }
      text(' ');
      if (s.huntmeth === 2) {
        text(' ');
        if (t.ran2 === 1) {
          text('After placing ');
          if (s.crew >= 2) {
            text('yourselves');
          } else {
            text('yourself');
          }
          text(
            ' behind a large cliff, completely covered by moss, you succeed in shooting five dukkas under less than two hours.',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "After taking cover behind a fallen Haal tree, you manage to kill a total of eight dukkas that'll add a large supply of pelts to your inventory. ",
          );
          if (t.gengirl !== undefined) {
            text('Having ');
            show(t.gengirl, '_gengirl');
            text(
              "'s sweaty body pressed closely against you for over an hour also contributed to making the day more pleasant.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('After placing ');
          if (s.crew >= 2) {
            text('yourselves');
          } else {
            text('yourself');
          }
          text(' along a dense tree line, you manage to bag three dukkas in less than three hours!');
        }
        text(' ');
      }
      text(' ');
      if (s.huntmeth === 3) {
        text(' ');
        if (t.ran2 === 1) {
          text(
            'After an excessive 30 minutes of shouts and callings, a large heard of dukkas run into your small clearing and meet up with your ',
          );
          show(t.weap, '_weap');
          text(". The shooting ends in your favor and you're able to bag a generous supply of pelts and meat.");
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'Your use of callings, howls and low grunts finally pays off. You manage to catch five aroused dukkas in less than 60 minutes!',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'Your strategy pays off! Using call sounds, grunts and animal noises, you manage to catch the attention of a gang of dukkas that you bag with a couple of well-placed shots through their thick bodies.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran2 >= 2) {
        text(' ');
        if (t.gengirl !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          text('  ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              if (t.genwill >= 10) {
                text(
                  "Wow. Nice! But I think we should hurry. There's a camp over there. Maybe just vagrants but I'd love to stay away from trouble today.",
                );
              } else {
                text("You're such an excellent good hunter, Master. Well done.");
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                "Cool. It's really fascinating that these boars still roam here… In the middle of the city. I mean, bagging one of the should be every scavvies dream.",
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text("Nice catch! And they're so cute. That doesn’t make the killing any easier though.");
            }
            text(' ');
            if (t.ran3 === 4) {
              text('I guess we were lucky today! (Smile)');
            }
            text(' ');
            if (t.ran3 === 5) {
              text('Great! This was almost fun!');
            }
            text(' ');
            if (t.ran3 === 6) {
              if (t.genwill <= 4) {
                text(
                  "Oh, Master. You're the best hunter in the entire Red River territory. I am proud to call… myself your servant. And hunting partner.",
                );
              } else {
                text('Wow… Look. This one over here is huge!');
              }
            }
            text(' ');
            if (t.ran3 === 7) {
              if (t.genwill <= 4) {
                text(
                  "Fantastic, Master. And I'll do all the skinning. Don’t soil yourself. Take some water, or ale, and I'll do it between those trees over there.",
                );
              } else {
                text('Too bad that last one got away. It was a big one.');
              }
            }
            text(' ');
            if (t.ran3 === 8) {
              if (t.genwill <= 4) {
                text('Let it be known that Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(" is Ikaanos' best hunter! Excellent catch of dukkas.");
              } else {
                text('Wow. This could feed an entire noble household. Or one fat nobleman. Haha. Nice.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 9) {
              if (t.genwill <= 4) {
                text('Good job, Master. All credit goes to you.');
              } else {
                text('Wow. This will make some serious cash.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 10) {
              if (s.willpower <= 4) {
                text('Let me prepare all these pelts before we return to Redhaven, Master. ');
              } else {
                text("What a shot. Did you see that? You're a real deadeye ");
                show(s.pcFirstName, '$pcFirstName');
                text('.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      t.ran4 = random(3, 10);
      t.ran5 = random(7, 12);
      if (t.jaghere === true) {
        text(' ');
        t.ran4 += random(1, 2);
        text(' ');
        t.ran5 += random(2, 3);
        text(' ');
      }
      if (s.huntweapon === 2) {
        t.ran5 -= 5;
      }
      if (s.huntweapon === 3) {
        t.ran5 += 6;
      }
      if (s.ownknife >= 1) {
        t.ran5 += 1;
      }
      if (s.mctraitwild >= 75) {
        t.ran4 += 3;
        t.ran5 += 1;
      }
      html('<br><br>');
      el('strong', {}, () => {
        el('em', {}, () => {
          show(t.ran4, '_ran4');
          html(' Raw Meat units added to Inventory!<br>');
          show(t.ran5, '_ran5');
          text(' Pelts added to Inventory!');
        });
      });
      text(' ');
      s.hunt_dark -= 1;
      text(' ');
      s.meat += t.ran4;
      text(' ');
      s.pelts += t.ran5;
      text(' ');
    } else {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (t.ran2 === 1) {
        text(
          "Unfortunately, you're not even close to getting within 500 feet from a live dukka today. They're obviously too quick.",
        );
      }
      text(' ');
      if (t.ran2 === 2) {
        text(
          "Unfortunately, you're unsuccessful in catching anything right now. The forests are empty from anything even resembling something... edible.",
        );
      }
      text(' ');
      if (t.ran2 === 3) {
        text("Unfortunately, you fail to find anything that's worth wasting a shot for around here.");
      }
      text(' ');
      if (t.ran2 === 4) {
        text(
          "You're unsuccessful in catching anything that weighs more than an ounce. The forests are empty from any form of valuable game today.",
        );
      }
      text(' ');
      if (t.ran2 === 5) {
        text('The forests are empty – except for the cacophony of bird songs and humming crickets.');
      }
      text(' ');
      if (t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            if (t.genwill >= 10) {
              text(
                'Fuck, these mosquitoes are killing me. Shall we head back? This is not a safe place to dwell for too long. ',
              );
            } else {
              text('Are we done, Master? Shall I prepare for our journey back home?');
            }
          }
          text(' ');
          if (t.ran3 === 2) {
            text("What the hell is this? It's so empty…");
          }
          text(' ');
          if (t.ran3 === 3) {
            text("Damn… I think I've sprained something. Must've been when I climbed that ruin earlier.");
          }
          text(' ');
          if (t.ran3 === 4) {
            text("I guess we're just wasting time here… ");
          }
          text(' ');
          if (t.ran3 === 5) {
            text('I think this place has been cleared by other hunters already.');
          }
          text(' ');
          if (t.ran3 === 6) {
            if (t.genwill <= 4) {
              text("I'm sorry if I've done something wrong, ");
              show(s.callname, '$callname');
              text(". This is all my fault. I must've been too noisy.");
            } else {
              text("I think we're making too much noise.");
            }
          }
          text(' ');
          if (t.ran3 === 7) {
            if (t.genwill <= 4) {
              text('Let me take the blame, ');
              show(s.callname, '$callname');
              text(
                ". I am a lousy hunter. It's nothing wrong with you. I should just head back to Redhaven and train other skills instead. ",
              );
            } else {
              text("I guess we've scared them off… Fuck… That… Or the smell of human sweat.");
            }
          }
          text(' ');
          if (t.ran3 === 8) {
            if (t.genwill <= 4) {
              text('I suffer with you, ');
              show(s.callname, '$callname');
              text(". I… I'll skip my supper tonight. To compensate for this failure.");
            } else {
              text('No meat for Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(' today. Haha.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 9) {
            if (t.genwill <= 2) {
              text("I'm sorry, Master. I am probably to blame. A worthless servant… ");
            } else {
              text("It's just one of those days…");
            }
            text(' ');
          }
          text(' ');
          if (t.ran3 === 10) {
            if (t.genwill <= 4) {
              text('Let me comfort you when we return home, Master.');
            } else {
              text('Fuck… And we were so close to that dukka critter earlier.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        t.break = true;
        text(' ');
      }
      text(' ');
      if (t.gengirl !== undefined) {
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text("I'm with ");
              show(t.gengirl, '_gengirl');
              text(". We'd better head back.");
            }
            text(' ');
            if (t.ran3 === 2) {
              text("Nah. It's we who are too loud.");
            }
            text(' ');
            if (t.ran3 === 3) {
              text("Stop whining, okay? You'll scare them off.");
            }
            text(' ');
            if (t.ran3 === 4) {
              text('I think so too. But we need the food. ');
            }
            text(' ');
            if (t.ran3 === 5) {
              text('Yeah. We share these grounds with like… A thousand other hunters.');
            }
            text(' ');
            if (t.ran3 === 6) {
              text('Yeah, ');
              show(t.gengirl, '_gengirl');
              text('. You need to be fucking quiet, okay? Where is that mouth gag when you need one? Haha.');
            }
            text(' ');
            if (t.ran3 === 7) {
              text('Hey, boss, I think this place is dead. We should look elsewhere.');
            }
            text(' ');
            if (t.ran3 === 8) {
              if (t.genwill <= 4) {
                text('(Laughter) Good that someone here takes the blame.');
              } else {
                text('I still hope to get paid for this day…');
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 9) {
              if (t.genwill <= 4) {
                text(
                  'Nah, I think our crew is too large. We should split up. Place ourselves at different locations. Take the dukka nests from multiple directions.',
                );
              } else {
                text("Yeah. I've had better…");
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 10) {
              if (t.genwill <= 4) {
                text("Oh… Well, I guess someone's still fortunate today, boss. Haha!");
              } else {
                text('I could do this better if I was alone.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          t.break = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    t.skillups = true;
    text('  ');
  }
  text(' ');
  if (s.hunting >= 1 && s.masterstamina <= 49) {
    text(' ');
    if (s.skillroll <= 15 || s.skillroll === 55 || s.skillroll === 69) {
      html('<br><br> Your <strong>STAMINA (+1)</strong> has increased! ');
      s.masterstamina += 1;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.skillups === true) {
    text(' ');
    t.chancesv = random(1, 100);
    text(' ');
    if (s.chance <= 0) {
      t.chancesv += 2;
    }
    text('  ');
    if (s.survival <= 39 && t.chancesv <= 17) {
      html('<br><br> Your <strong>Survival skill (+1)</strong> has increased! ');
      s.survival += 1;
      text(' ');
      t.stop = true;
      text(' ');
    }
    text(' ');
    if (s.survival >= 40 && s.survival <= 99 && t.chancesv <= 6) {
      html('<br><br> Your <strong>Survival skill (+1)</strong> has increased! ');
      s.survival += 1;
      text(' ');
    }
    text(' ');
    if (s.huntmeth === 1) {
      t.chancesv += 5;
    }
    text(' ');
    if (s.masterstealth <= 69 && t.chancesv >= 90) {
      html('<br><br> Your <strong>Stealth skill (+1)</strong> has increased! ');
      s.masterstealth += 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.hunting >= 1 && s.chance >= 1) {
    text(' ');
    t.suc = random(1, 5);
    text(' ');
    if (s.cslot1 >= 1 && s.cs1_girlid >= 1 && s.cs1_survival <= 99 && t.suc <= 2) {
      html('<br><br>');
      show(s.cs1_name, '$cs1_name');
      html("'s <strong>Survival skill (+1)</strong> has increased! ");
      s.cs1_survival += 1;
      text(' ');
    }
    text(' ');
    if (s.cslot2 >= 1 && s.cs2_girlid >= 1 && s.cs2_survival <= 99 && t.suc >= 4) {
      html('<br><br>');
      show(s.cs2_name, '$cs2_name');
      html("'s <strong>Survival skill (+1)</strong> has increased! ");
      s.cs2_survival += 1;
      text(' ');
    }
    text(' ');
    if (s.cslot3 >= 1 && s.cs3_girlid >= 1 && s.cs3_survival <= 99 && t.suc === 1) {
      html('<br><br>');
      show(s.cs3_name, '$cs3_name');
      html("'s <strong>Survival skill (+1)</strong> has increased! ");
      s.cs3_survival += 1;
      text(' ');
    }
    text(' ');
    if (s.cslot4 >= 1 && s.cs4_girlid >= 1 && s.cs4_survival <= 99 && t.suc === 5) {
      html('<br><br>');
      show(s.cs4_name, '$cs4_name');
      html("'s <strong>Survival skill (+1)</strong> has increased! ");
      s.cs4_survival += 1;
      text(' ');
    }
    text(' ');
    if (s.cslot1 >= 1 && s.cs1_girlid >= 1 && s.cs1_wildborn >= 70) {
      html('<br><br>');
      show(s.cs1_name, '$cs1_name');
      html("'s <strong>Happiness (+1)</strong> has increased (Wild-born trait effect)! ");
      s.cs1_happiness += 1;
      text(' ');
    }
    text(' ');
    if (s.cslot2 >= 1 && s.cs2_girlid >= 1 && s.cs2_wildborn >= 70) {
      html('<br><br>');
      show(s.cs2_name, '$cs2_name');
      html("'s <strong>Happiness (+1)</strong> has increased (Wild-born trait effect)! ");
      s.cs2_happiness += 1;
      text(' ');
    }
    text(' ');
    if (s.cslot3 >= 1 && s.cs3_girlid >= 1 && s.cs3_wildborn >= 70) {
      html('<br><br>');
      show(s.cs3_name, '$cs3_name');
      html("'s <strong>Happiness (+1)</strong> has increased (Wild-born trait effect)! ");
      s.cs3_happiness += 1;
      text(' ');
    }
    text(' ');
    if (s.cslot4 >= 1 && s.cs4_girlid >= 1 && s.cs4_wildborn >= 70) {
      html('<br><br>');
      show(s.cs4_name, '$cs4_name');
      html("'s <strong>Happiness (+1)</strong> has increased (Wild-born trait effect)! ");
      s.cs4_happiness += 1;
      text(' ');
    }
    text(' ');
    include('InjectFollow');
    text(' ');
  }
  text(' ');
  if (s.hunting >= 1) {
    text(' ');
    s.stampoints -= 6;
    text(' ');
    if (s.back_hunt >= 3) {
      s.stampoints += 2;
    }
    text(' ');
    addhours(2);
    text(' ');
    s.daycount += 20;
    text(' ');
  }
}
