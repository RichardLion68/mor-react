// Migrated from Twine passage "SerfDoEngine" (tags: nobr).
import { el, html, include, random, s, show, t, text, values } from '../../api';

export const meta = { name: 'SerfDoEngine', tags: ['nobr'] };

export default function p_SerfDoEngine() {
  if (t.npc.scarefactor >= 2 || t.npc.masterlove <= 14) {
    text('   ');
    delete s.serfsay;
    text(' ');
    t.badnpc = true;
    text(' ');
  }
  t.guards = 0;
  for (t.guardnpc of values(s.npc)) {
    text('     ');
    if (t.guardnpc.dayblock === 16 || t.guardnpc.dayblock === 17) {
      text('         ');
      t.guards += 1;
      text('     ');
    }
    text(' ');
  }
  text('  ');
  t.slaves = 0;
  text(' ');
  for (t.slavenpc of values(s.npc)) {
    text('     ');
    if (t.slavenpc.status <= 2 && t.slavenpc.bondage <= 0) {
      text('         ');
      t.slaves += 1;
      text(' ');
      if (s.npc.av1.state === 1 && s.npc.av1.dayblock === 0 && s.npc.av1.bondage <= 0) {
        t.love = 1;
      }
      text('     ');
    }
    text(' ');
  }
  text(' ');
  if (s.npc.av8.state === 1 && s.daycount <= 100 && s.npc.av8.bondage <= 0) {
    t.rachelhere = 1;
  }
  text('  ');
  t.crawlers = 0;
  text(' ');
  for (t.crawl of values(s.npc)) {
    text(' ');
    if (t.crawl.title === 5 && t.crawl.state === 1) {
      t.crawlers += 1;
    }
    text(' ');
    if (t.crawl.state >= 1 && t.crawl.health >= 5 && t.crawl.busy === 0 && t.crawl.title === 5) {
      text('   ');
      if (t.crawl1 === undefined) {
        t.crawl1 = t.crawl.girlname;
        t.stope = true;
      }
      text('    ');
      if (t.crawl2 === undefined && t.stope !== true) {
        t.crawl2 = t.crawl.girlname;
        t.stope = true;
      }
      text('    ');
      if (t.crawl3 === undefined && t.stope !== true) {
        t.crawl3 = t.crawl.girlname;
        t.stope = true;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  t.wives = 0;
  text(' ');
  for (t.wives of values(s.npc)) {
    text(' ');
    if (t.wives.status === 10) {
      t.wives += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.quest_tut === 6 && t.npc.girlid === 26) {
    html(' <strong>Ansel:</strong> ');
    el('em', {}, () => {
      text('Hey, ');
      show(s.pcFirstName, '$pcFirstName');
      html(
        ". I got this great business opportunity for ya. I know a guy in Stokke Hills, living next to the Plaza. He's part of the last remaining townsfolk down there and wants to set up a weapon store for the locals.  <br>" +
          '<br>' +
          " If you want to get that old anvil up and running and craft a couple of items, or have some loot you wanna get off your shoulders, he's the guy to talk to.  ",
      );
    });
    html('<br><br><br>');
    s.quest_tut = 8;
    html('<div class="blink_me"> <center> <strong>Journal updated!</strong> </center> </div>');
    t.notext = true;
  }
  text('  ');
  if (t.npc.girlid === 54 && (t.npc.status === 3 || t.npc.status === 4 || t.npc.status === 10)) {
    text(' ');
    if (s.mcrel.faith === 5) {
      text(' ');
      if (s.girlroll === 0) {
        text("Rhea is currently inside your chapel, where she's saying a silent prayer to the Lord.");
      }
      text(' ');
      if (s.girlroll === 1) {
        if (t.npc.likesadist >= 70) {
          text(
            "You catch Rhea inside one of your rooms, where she's adjusting her groin rope – a knotted cloth that cleaves through her pussy-lips, bound to a belt around her stomach, an instrument she's lately grown fond of. ",
          );
          t.crouch = true;
          text(' ');
        } else {
          text("You catch Rhea outside in the yard, where she's studying the great old oak tree.");
        }
      }
      text(' ');
      if (s.girlroll === 2) {
        text('Rhea is currently busy going through some religious texts inside your living room.');
      }
      text(' ');
      if (s.girlroll === 3) {
        text("You catch Rhea inside your living room, where she's currently reading a book about something. ");
      }
      text(' ');
      if (s.girlroll === 4) {
        if (t.npc.likesadist >= 70) {
          text(
            "Rhea is currently busy inside your bathroom, where she's meticulously studying herself in the mirror. The door is unlocked.",
          );
        } else {
          text('You catch Rhea outside in your yard. ');
          if (s.weatherroll <= 2) {
            text('She doesn’t seem to mind the pouring rain.');
          }
        }
      }
      text(' ');
      if (s.girlroll === 5) {
        if (t.npc.likesadist >= 70) {
          text("You catch Rhea inside your chapel, where she's currently praying. ");
          t.badlord = true;
        } else {
          text("You catch Rhea inside your kitchen, where she's helping herself to some water.");
        }
      }
      text(' ');
    } else {
      text(' ');
      if (s.girlroll === 0) {
        text("Rhea is currently outside in your yard, where she's inspecting one of the sheds.");
      }
      text(' ');
      if (s.girlroll === 1) {
        if (t.npc.likesadist >= 70) {
          text(
            "You catch Rhea inside your bathroom, where she's busy adjusting a belt that's tightly bound around her stomach. A knotted piece of cloth runs from the front to the back, splitting her reddish pussy-lips apart. You've noticed how she's lately become very fond of this particular device. ",
          );
          t.crouch = true;
          text(' ');
        } else {
          text('You catch Rhea outside, standing on the walls, overlooking Ikaanos with a grim look in her eyes.');
        }
      }
      text(' ');
      if (s.girlroll === 2) {
        text('Rhea is currently inside your living room, reading a history book.');
      }
      text(' ');
      if (s.girlroll === 3) {
        text("You catch Rhea in the hallway, where she's cleaning some of her gear.");
      }
      text(' ');
      if (s.girlroll === 4) {
        if (t.npc.likesadist >= 70 && t.npc.traitrel === 5) {
          text('Rhea is currently busy praying inside her designated bedchamber.');
          t.badlord = true;
        } else {
          text("You catch Rhea inside your living room, where she's currently sorting your brother's old books.");
        }
      }
      text(' ');
      if (s.girlroll === 5) {
        if (t.npc.likesadist >= 70) {
          text(
            "You catch Rhea inside her designated bedchamber, where she's currently looking through some skimpy outfits belonging to another household occupant.",
          );
        } else {
          text("You run into Rhea just as she's about to head out into your yard.");
        }
      }
      text(' ');
    }
    text(' ');
    if (s.serfsay >= 1) {
      html('<br><br>');
      t.ran = random(1, 5);
      html('<strong>Rhea:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.badlord === true) {
          text(' ');
          if (t.ran === 1) {
            text(
              "(Whispers) Forgive me father for my sins… My mind is filled with unpure thoughts. I cannot stop them… And my mind don't want st… Oh, brother ",
            );
            show(s.pcFirstName, '$pcFirstName');
            text('. How can I help?');
          }
          text(' ');
          if (t.ran === 2) {
            text(
              '(Whispers) Guide me back to the pure path, Lord, my mind has become da… Oh, brother. I did not see you.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              '(Whispers) Forgive me, Lord, but I believe I am walking the right path. These feelings, they are pure, they arouse me, they punish… Ah. Brother ',
            );
            show(s.pcFirstName, '$pcFirstName');
            text('. Greetings to you.');
          }
          text(' ');
          if (t.ran === 4) {
            text(
              '(Whispers) He has shown me a new path, a path of relentless pleasure, that I wish to explore with your help, Lord, I cann… (Turns toward you). Oh, brother ',
            );
            show(s.pcFirstName, '$pcFirstName');
            text('. Blessings to you.');
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "(Whispers) Why, oh Lord, is the path I walk filled with such obstacles. My body aches for his touch, his whip, his manh… (Turns toward you with a frightening look) OH. Brother. Hello. I… I've just finished here. You want me? …Downstairs? Or anywhere else?",
            );
          }
          text(' ');
        } else if (t.npc.likesadist >= 70) {
          text(' ');
          if (t.ran === 1) {
            text('Greetings, my beloved guide. How can I help?');
          }
          text(' ');
          if (t.ran === 2) {
            text('Greetings (whisper) Master of Whips. How can I be of service?');
          }
          text(' ');
          if (t.ran === 3) {
            text('Master. I am your humble servant. Where do you want me?');
          }
          text(' ');
          if (t.ran === 4) {
            text('Greetings, beloved brother. Can I help you?');
          }
          text(' ');
          if (t.ran === 5) {
            text('(Nods) My rod, my staff. How can I be of service?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            if (t.npc.traitrel === 5) {
              text("Lord's");
            } else {
              text('All');
            }
            text(' blessings to you, Master. How can I be of service?');
          }
          text(' ');
          if (t.ran === 2) {
            text('Hello. Are we heading out?');
          }
          text(' ');
          if (t.ran === 3) {
            text('Greetings, Sir. How can I serve you?');
          }
          text(' ');
          if (t.ran === 4) {
            text("Hello. What's your plans for today?");
          }
          text(' ');
          if (t.ran === 5) {
            text('Greetings, my ');
            show(s.callname, '$callname');
            text('. How can I be of service?');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    t.notext = true;
    text(' ');
  }
  text('  ');
  if (t.npc.status === 3 && t.notext !== true) {
    text('  ');
    if (t.npc.happiness <= 5) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' is severely depressed and has decided to spend the day inside ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' designated bedchamber. ');
    } else {
      text(' ');
      if (s.daycount <= 105) {
        text('  ');
        if (t.npc.girldo <= 1) {
          text('  ');
          if (t.npc.dayblock === 5) {
            text(' ');
            if (t.npc.sex === 0) {
              text(' ');
              if (s.girlroll <= 1) {
                show(s.girlname, '$girlname');
                text(
                  " hasn't started her maidly duties yet, currently lingering in the kitchen, yawning and drinking water, while soaking some morning light from the kitchen.",
                );
              }
              text(' ');
              if (s.girlroll === 2) {
                show(s.girlname, '$girlname');
                text(' is currently lingering in your kitchen, sitting on a chair with her eyes closed. ');
              }
              text(' ');
              if (s.girlroll === 3) {
                text(
                  "Your maid hasn’t started her duties yet. She's currently in the kitchen, trying to get an extra snack before another dreary day of chores will overwhelm her.",
                );
              }
              text(' ');
              if (s.girlroll >= 4) {
                text(
                  "You catch your maid in the living room, where she's sitting in one of your armchairs. She does a half-hearted attempt at straightening the cushions but it's obvious she hasn’t started doing any real maid duties yet.",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.girlroll <= 1) {
                text("You find your footman in the kitchen where he's ");
                if (t.slaves >= 3) {
                  text('currently chatting with one of your slaves.');
                } else {
                  text("currently eating some nuts that he's found in one of the cupboards.");
                }
              }
              text(' ');
              if (s.girlroll === 2) {
                text('Your footman is currently standing in a corner with his eyes closed, looking like a statue.');
              }
              text(' ');
              if (s.girlroll === 3) {
                text(
                  "You find your footman inside your kitchen where he's splashing his face with water, trying to energize himself for today's upcoming chores.",
                );
              }
              text(' ');
              if (s.girlroll === 4) {
                text("Your footman is currently sitting on a chair in the foyer, where he's doing absolutely nothing.");
              }
              text(' ');
              if (s.girlroll >= 5) {
                text(
                  'Your footman is currently idling in a corner, trying his best to avoid the usual morning chores associated with his profession.',
                );
              }
              text(' ');
              t.newserfs = 115;
              text(' ');
            }
            text(' ');
          } else {
            text('  ');
            if (s.girlroll <= 1) {
              text('You catch ');
              show(t.npc.girlname, '_npc.girlname');
              text(' sitting in your kitchen, where ');
              if (t.sex === 1) {
                text("he's");
              } else {
                text("she's");
              }
              text(' doing some repair work on ');
              if (t.sex === 1) {
                text('his');
              } else {
                text('her');
              }
              text(
                ' boots. There are no signs that your servant has anything planned this morning that would benefit the household as a whole.',
              );
            }
            text(' ');
            if (s.girlroll === 2) {
              show(t.npc.girlname, '_npc.girlname');
              text(' is currently loitering in your living room. So far, there are no indications that ');
              if (t.sex === 0) {
                text("she's");
              } else {
                text("he's");
              }
              text(' about to make something fruitful out of ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' day. ');
            }
            text(' ');
            if (s.girlroll === 3) {
              show(t.npc.girlname, '_npc.girlname');
              text(' is currently doing ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' "morning routines" locked inside one of your bathrooms. There\'s no sign ');
              if (t.sex === 1) {
                text("he's");
              } else {
                text("she's");
              }
              text(' about to perform something beneficial for your household within the next hour.');
              delete s.serfsay;
              t.nointer = true;
              text(' ');
            }
            text(' ');
            if (s.girlroll === 4) {
              show(t.npc.girlname, '_npc.girlname');
              text(' is still in ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(" assigned sleeping quarters, reading a couple of magazines. There's no sign ");
              if (t.sex === 1) {
                text("he's");
              } else {
                text("she's");
              }
              text(' about to get up and start the day. ');
            }
            text(' ');
            if (s.girlroll >= 5) {
              text('You catch ');
              show(t.npc.girlname, '_npc.girlname');
              text(' in the living room, lying slouched over your sofa.');
            }
            text(' ');
            if (s.serfsay >= 1) {
              t.serfdia = 1;
              html('<br><br>');
              include('SerfSay');
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text('  ');
        if (t.npc.girldo >= 2 && t.npc.girldo <= 3) {
          text('  ');
          if (t.npc.dayblock === 5) {
            text(' ');
            if (t.npc.sex === 0) {
              text(' ');
              if (s.girlroll <= 1) {
                text("You find your maid in the living room where she's currently doing some cleaning chores.");
              }
              text(' ');
              if (s.girlroll === 2) {
                text(
                  "Your maid is currently helping with yesterday's dishes inside your kitchen. She doesn’t seem to be doing much progress, however, probably due to the early hour.",
                );
              }
              text(' ');
              if (s.girlroll === 3) {
                text('You catch ');
                show(t.npc.girlname, '_npc.girlname');
                text(" inside your bathroom, where she's folding towels and cleaning the sink.");
              }
              text(' ');
              if (s.girlroll >= 4) {
                text(
                  "Your maid has slowly started her morning duties. She's currently making the beds on the upper floor of your mansion.",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.girlroll <= 1) {
                text(
                  'Your footman is currently following you around the household, standing ready just a few meters away, should you require his services.',
                );
              }
              text(' ');
              if (s.girlroll === 2) {
                text(
                  "You catch your footman outside in your yard, where he's soaking the morning light. He looks a bit tired.",
                );
              }
              text(' ');
              if (s.girlroll === 3) {
                show(t.npc.girlname, '_npc.girlname');
                text(
                  " has currently stationed himself outside in the guard tower, where he's listening to the sounds of a city waking up after a long night. ",
                );
                t.newserfs = 116;
              }
              text(' ');
              if (s.girlroll === 4) {
                text('You find ');
                show(t.npc.girlname, '_npc.girlname');
                text(" down in the basement, where he's inspecting the great dorms room. ");
              }
              text(' ');
              if (s.girlroll >= 5) {
                text("You find your footman on the top floor of your house, where he's straightening the curtains. ");
                t.newserfs = 117;
              }
              text(' ');
            }
            text(' ');
          } else {
            text('  ');
            if (s.girlroll <= 1) {
              text('You catch ');
              show(t.npc.girlname, '_npc.girlname');
              text(' inside your kitchen, where ');
              if (t.sex === 1) {
                text("he's");
              } else {
                text("she's");
              }
              text(' going through an old cupboard of stuff ');
              if (s.pantryskill >= 10 && t.npc.title !== 2) {
                text('your pantry girl has deemed obsolete.');
              } else {
                text("that your brother must've stowed away right before he disappeared.");
              }
            }
            text(' ');
            if (s.girlroll === 2) {
              show(t.npc.girlname, '_npc.girlname');
              text(' is currently preparing ');
              if (t.sex === 0) {
                text('herself');
              } else {
                text('himself');
              }
              text(" for today's chores. ");
            }
            text(' ');
            if (s.girlroll >= 3) {
              show(t.npc.girlname, '_npc.girlname');
              text(' is currently stoving away ');
              if (t.sex === 1) {
                text('his');
              } else {
                text('her');
              }
              text(' ');
              if (t.npc.traitmat <= 40) {
                text('meager');
              } else {
              }
              text(' belongings and preparing ');
              if (t.sex === 1) {
                text('himself');
              } else {
                text('herself');
              }
              text(" for today's tasks.  ");
            }
            text(' ');
            if (s.serfsay >= 1) {
              t.serfdia = 2;
              html('<br><br>');
              include('SerfSay');
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text('  ');
        if (t.npc.girldo >= 4) {
          text('  ');
          if (t.npc.dayblock === 5) {
            text(' ');
            if (t.npc.sex === 0) {
              text(' ');
              if (s.girlroll <= 1) {
                text(
                  "You catch your maid inside your bedroom, where she's currently occupied with straightening the pillows and cleaning the floor.",
                );
              }
              text(' ');
              if (s.girlroll === 2) {
                show(t.npc.girlname, '_npc.girlname');
                text(
                  " has been up before sunlight, doing her morning chores with uttermost diligence. Right now, she's going through the entire ground floor, looking for anything that needs a maid's touch.",
                );
              }
              text(' ');
              if (s.girlroll === 3) {
                show(t.npc.girlname, '_npc.girlname');
                text(' is currently wiping the floors in your living room – a task she does with uttermost diligence.');
              }
              text(' ');
              if (s.girlroll >= 4) {
                text("Even if it's still morning, ");
                show(t.npc.girlname, '_npc.girlname');
                text(
                  ' has brought in fresh flowers from the garden, wiped the floors of your living room and made sure the kitchen is spotless.',
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.girlroll <= 1) {
                show(t.npc.girlname, '_npc.girlname');
                text(' is doing what is expected from a ');
                if (t.npc.title === 1) {
                  text('butler');
                } else {
                  text('footman');
                }
                text(
                  " – making sure your attire is ready for today's adventures, getting reports from other household inhabitants and preparing himself for any type of commands you might issue during later hours.",
                );
              }
              text(' ');
              if (s.girlroll === 2) {
                show(t.npc.girlname, '_npc.girlname');
                text(" is doing what's expected from a ");
                if (t.npc.title === 1) {
                  text('butler');
                } else {
                  text('footman');
                }
                text(
                  " - preparing for today's chores, listening to nightly reports from other servants and gathering information about what his Master might've planned for later.",
                );
              }
              text(' ');
              if (s.girlroll === 3) {
                text('You catch your ');
                if (t.npc.title === 1) {
                  text('butler');
                } else {
                  text('footman');
                }
                text(" inside your living room, where he's doing his round of morning inspections. ");
              }
              text(' ');
              if (s.girlroll === 4) {
                text('Your ');
                if (t.npc.title === 1) {
                  text('butler');
                } else {
                  text('footman');
                }
                text(' is currently outside inspecting your yard. ');
                t.newserfs = 118;
              }
              text(' ');
              if (s.girlroll >= 5) {
                text('You catch ');
                show(t.npc.girlname, '_npc.girlname');
                text(
                  " inside your guard tower, where he's looking out over the busy morning traffic – carts from Westside heading into Redhaven market, busy couriers and maids out buying fresh groceries. ",
                );
                t.newserfs = 116;
              }
              text(' ');
            }
            text(' ');
          } else {
            text('  ');
            if (s.girlroll <= 1) {
              show(t.npc.girlname, '_npc.girlname');
              text(' seems to have been up for at least a couple of hours, preparing ');
              if (t.sex === 1) {
                text('his');
              } else {
                text('her');
              }
              text(' equipment and doing chores that are not part of ');
              if (t.sex === 1) {
                text('his');
              } else {
                text('her');
              }
              text(' current work schedule. ');
            }
            text(' ');
            if (s.girlroll === 2) {
              text('You catch ');
              show(t.npc.girlname, '_npc.girlname');
              text(' outside in your yard, where ');
              if (t.sex === 1) {
                text("he's");
              } else {
                text("she's");
              }
              text(' sweeping the area between your main entrance and the gate.');
            }
            text(' ');
            if (s.girlroll >= 3) {
              text(
                'You catch your servant doing some extra house chores in one of your many rooms – adding an unexpected layer to the opulence of your household. ',
              );
              t.opu = true;
            }
            text(' ');
            if (s.serfsay >= 1) {
              t.serfdia = 3;
              html('<br><br>');
              include('SerfSay');
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text('   ');
      }
      text(' ');
      if (s.daycount >= 106) {
        text('  ');
        if (t.npc.girldo <= 1) {
          text('  ');
          if (t.npc.dayblock === 5) {
            text(' ');
            if (t.npc.sex === 0) {
              text(' ');
              if (s.girlroll <= 1) {
                text(
                  'You find your maid inside her designated sleeping chamber, nodding on and off while reading through a magazine.',
                );
              }
              text(' ');
              if (s.girlroll === 2) {
                text('You catch your maid inside your kitchen, where she isn’t performing any form of chore at all.');
              }
              text(' ');
              if (s.girlroll === 3) {
                show(t.npc.girlname, '_npc.girlname');
                text(
                  ' is currently outside in your yard, "inspecting" things that have nothing to do with her assignment.',
                );
              }
              text(' ');
              if (s.girlroll >= 4) {
                show(t.npc.girlname, '_npc.girlname');
                text(
                  " is currently in your living room, where she's yawning herself through her day. She doesn’t seem to have anything planned at the moment.",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.girlroll <= 1) {
                text(
                  "Your footman is currently standing inside an alcove in one of your corridors. His eyes are closed – it's hard to tell if he's sleeping or not. ",
                );
              }
              text(' ');
              if (s.girlroll === 2) {
                show(t.npc.girlname, '_npc.girlname');
                text(
                  ' is currently sitting on a chair inside your kitchen, not doing anything that is required from his assignment.',
                );
              }
              text(' ');
              if (s.girlroll === 3) {
                text('You catch ');
                show(t.npc.girlname, '_npc.girlname');
                text(' outside in your yard, where he\'s currently "inspecting" a shed.');
              }
              text(' ');
              if (s.girlroll === 4) {
                text('Right now, ');
                show(t.npc.girlname, '_npc.girlname');
                text(
                  ' is occupying a chair in your living room. He looks very comfortable and doesn’t seem to have anything urgent on his schedule.',
                );
              }
              text(' ');
              if (s.girlroll >= 5) {
                text('You catch ');
                show(t.npc.girlname, '_npc.girlname');
                text(' inside his designated sleeping chamber, where he\'s currently "polishing" his shoes.');
              }
              text(' ');
            }
            text(' ');
          } else {
            text('  ');
            if (s.girlroll <= 1) {
              show(t.npc.girlname, '_npc.girlname');
              text(
                ' is currently idling inside your living room, walking between the sofa and the great windows overlooking the backyard of your mansion.',
              );
            }
            text(' ');
            if (s.girlroll === 2) {
              text('You catch ');
              show(t.npc.girlname, '_npc.girlname');
              text(' in the foyer, where ');
              if (t.sex === 1) {
                text("he's");
              } else {
                text("she's");
              }
              text(' sitting on a chair, waiting for the hours to pass. ');
            }
            text(' ');
            if (s.girlroll === 3) {
              show(t.npc.girlname, '_npc.girlname');
              text(' alternates between your living room, the bathroom and your kitchen, where ');
              if (t.sex === 1) {
                text("he's");
              } else {
                text("she's");
              }
              text(' drinking unusually large amounts of water, trying to make the hours pass. ');
            }
            text(' ');
            if (s.girlroll >= 4) {
              show(t.npc.girlname, '_npc.girlname');
              text(
                " is walking between your brother's old book shelf and the living room sofa, trying to make the hours pass by reading old magazines and post-Severance paperbacks.",
              );
            }
            text(' ');
            if (s.serfsay >= 1) {
              t.serfdia = 4;
              html('<br><br>');
              include('SerfSay');
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text('  ');
        if (t.npc.girldo >= 2 && t.npc.girldo <= 3) {
          text('  ');
          if (t.npc.dayblock === 5) {
            text(' ');
            if (t.npc.sex === 0) {
              text(' ');
              if (s.girlroll <= 0) {
                show(t.npc.girlname, '_npc.girlname');
                text(
                  " is currently doing what is expected from her – alternating between cleaning your kitchen, preparing today's meals and folding newly washed clothes.",
                );
              }
              text(' ');
              if (s.girlroll === 1) {
                show(t.npc.girlname, '_npc.girlname');
                text(
                  ' is currently upstairs straightening the curtains inside one of the many rooms of your upper floor.',
                );
              }
              text(' ');
              if (s.girlroll === 2) {
                text('You catch ');
                show(t.npc.girlname, '_npc.girlname');
                text(" upstairs in the master bedroom, where she's making sure the bed is properly made.");
              }
              text(' ');
              if (s.girlroll >= 3) {
                text('You catch ');
                show(t.npc.girlname, '_npc.girlname');
                text(" outside in your yard, bringing in some groceries for tomorrow's breakfast.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.girlroll <= 0) {
                text('Your servant is currently outside in your yard, inspecting the walls.');
              }
              text(' ');
              if (s.girlroll === 1) {
                text('You catch ');
                show(t.npc.girlname, '_npc.girlname');
                text(
                  " inside one of your many rooms on the upper floor, where he's going through some abandoned equipment.",
                );
              }
              text(' ');
              if (s.girlroll === 2) {
                show(t.npc.girlname, '_npc.girlname');
                text(' is currently downstairs in your basement, sorting through some old goods left by your brother.');
              }
              text(' ');
              if (s.girlroll === 3) {
                text('You catch ');
                show(t.npc.girlname, '_npc.girlname');
                text(" inside the bathroom where he's cleaning your shaving equipment.");
              }
              text(' ');
              if (s.girlroll >= 4) {
                text('You find ');
                show(t.npc.girlname, '_npc.girlname');
                text(" in your kitchen, where he's occupying himself with some typical servant's chores.");
              }
              text(' ');
            }
            text(' ');
          } else {
            text('  ');
            if (s.girlroll <= 1) {
              show(t.npc.girlname, '_npc.girlname');
              text(' tries to make ');
              if (t.sex === 1) {
                text('himself');
              } else {
                text('herself');
              }
              text(' useful by doing small chores here and there. ');
              if (s.daycount <= 150 && t.npc.title === 0 && t.npc.dayblock === 0) {
                text("There's no question that ");
                if (t.sex === 1) {
                  text("he's");
                } else {
                  text("she's");
                }
                text(' waiting to get assigned to some form of work schedule, however. ');
              } else {
              }
            }
            text(' ');
            if (s.girlroll === 2) {
              text('You catch ');
              show(t.npc.girlname, '_npc.girlname');
              text(' inside your kitchen, where ');
              if (t.sex === 1) {
                text("he's");
              } else {
                text("she's");
              }
              text(' taken the initiative to do some dishes. ');
            }
            text(' ');
            if (s.girlroll === 3) {
              show(t.npc.girlname, '_npc.girlname');
              text(' is currently idling inside your living room, with ');
              if (t.sex === 1) {
                text('his');
              } else {
                text('her');
              }
              text(' hands behind ');
              if (t.sex === 1) {
                text('his');
              } else {
                text('her');
              }
              text(' back, waiting for the household Master to take command. ');
            }
            text(' ');
            if (s.girlroll >= 4) {
              show(t.npc.girlname, '_npc.girlname');
              text(' is currently outside');
              if (s.weatherroll <= 3) {
                text(', despite the awful weather,');
              }
              text(' waiting for someone to put ');
              if (t.sex === 1) {
                text('him');
              } else {
                text('her');
              }
              text(' to work.');
            }
            text(' ');
            if (s.serfsay >= 1) {
              t.serfdia = 5;
              html('<br><br>');
              include('SerfSay');
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text('  ');
        if (t.npc.girldo >= 4) {
          text('  ');
          if (t.npc.dayblock === 5) {
            text(' ');
            if (t.npc.sex === 0) {
              text(' ');
              if (s.girlroll <= 0) {
                text(
                  "You find your maid inside your living room, where she's cleaning the main carpet with soap and water.",
                );
              }
              text(' ');
              if (s.girlroll === 1) {
                text('You find ');
                show(t.npc.girlname, '_npc.girlname');
                text(
                  " on her knees upstairs in your bedroom, where she's doing a thorough round of cleaning underneath your bed. ",
                );
                if (t.npc.age <= 22) {
                  text(
                    "Her young ass looks deliciously tight as she's stretching herself to reach the most difficult spots.",
                  );
                }
                text(' ');
                t.newserfs = 119;
              }
              text(' ');
              if (s.girlroll === 2) {
                text("You catch your maid inside your kitchen, where she's going through today's groceries.");
              }
              text(' ');
              if (s.girlroll >= 3) {
                show(t.npc.girlname, '_npc.girlname');
                text(
                  " is currently cleaning the windows inside your living room. She's really doing an excellent job, almost turning the glass invisible.",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.girlroll <= 0) {
                text('You find your ');
                if (t.npc.title === 1) {
                  text('butler');
                } else {
                  text('footman');
                }
                text(
                  " inside your office, where he's making sure all your books are perfectly aligned in the shelves behind the desk.",
                );
              }
              text(' ');
              if (s.girlroll === 1) {
                text('Your ');
                if (t.npc.title === 1) {
                  text('butler');
                } else {
                  text('footman');
                }
                text(" is currently downstairs in the hallway, where he's polishing your shoes.");
              }
              text(' ');
              if (s.girlroll === 2) {
                text('You catch your ');
                if (t.npc.title === 1) {
                  text('butler');
                } else {
                  text('footman');
                }
                text(
                  " down in the basement, where he's doing a list of everything left behind by your brother. He seems diligent about it, even if it's a decade-long task.",
                );
              }
              text(' ');
              if (s.girlroll === 3) {
                show(t.npc.girlname, '_npc.girlname');
                text(' is currently outside in your yard, raking the gravel in perfect lines.');
              }
              text(' ');
              if (s.girlroll >= 4) {
                text('You catch ');
                show(t.npc.girlname, '_npc.girlname');
                text(' diligently performing his ');
                if (t.npc.title === 1) {
                  text('butler');
                } else {
                  text('footman');
                }
                text(
                  " duties. He's alternating between room inspections, list making and getting information from other occupants of your household.",
                );
              }
              text(' ');
              t.newserfs = 120;
              text(' ');
            }
            text(' ');
          } else {
            text('  ');
            if (s.girlroll <= 1) {
              show(t.npc.girlname, '_npc.girlname');
              text(' has decided to fill ');
              if (t.sex === 1) {
                text('his');
              } else {
                text('her');
              }
              text(
                ' day with some extra janitorial work by clearing away dungah moss, removing leaves from a nearby tree and cutting the grass. ',
              );
              if (s.weatherroll <= 4) {
                if (t.sex === 1) {
                  text("He's");
                } else {
                  text("She's");
                }
                text(' doing all this despite the terrible weather. ');
              }
              t.dis = true;
            }
            text(' ');
            if (s.girlroll === 2) {
              text('You catch ');
              show(t.npc.girlname, '_npc.girlname');
              text(
                ' going through the large number of shoes and boots standing in the foyer, doing some basic repair work and adding grease to improve their water repellant capabilities. ',
              );
            }
            text(' ');
            if (s.girlroll === 3) {
              show(t.npc.girlname, '_npc.girlname');
              text(' is spending ');
              if (t.sex === 1) {
                text('his');
              } else {
                text('her');
              }
              html(' time as an extra <em>helper</em>, throwing ');
              if (t.sex === 1) {
                text('himself');
              } else {
                text('herself');
              }
              text(' into any project that needs a hand or is one man short. ');
              t.opu = true;
              text(' ');
            }
            text(' ');
            if (s.girlroll >= 4) {
              show(t.npc.girlname, '_npc.girlname');
              text(' has decided to spend most of ');
              if (t.sex === 1) {
                text('his');
              } else {
                text('her');
              }
              text(' day scouring your household for items that are in need of repairs. ');
              t.dis = true;
            }
            text(' ');
            if (s.serfsay >= 1) {
              t.serfdia = 6;
              html('<br><br>');
              include('SerfSay');
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text('   ');
      }
      text(' ');
      if (t.badnpc === true) {
        html('<br><br>');
        show(t.npc.girlname, '_npc.girlname');
        text(' turns silent in your presence. You understand that ');
        if (t.sex === 0) {
          text("she's");
        } else {
          text("he's");
        }
        text(" upset about something you've done. ");
        t.rand = random(1, 9);
        text(' ');
        if (t.npc.willpower <= 4 && t.rand <= 6) {
          html('<br><br> Despite this, ');
          show(t.npc.girlname, '_npc.girlname');
          html(' gives you a fake smile and says: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (t.rand === 1) {
              text('All… Goodness to you, Master.');
            }
            text(' ');
            if (t.rand === 2) {
              text('Greetings, great Master.');
            }
            text(' ');
            if (t.rand === 3) {
              text('Hope your day is good, Sir.');
            }
            text(' ');
            if (t.rand === 4) {
              text('Sir, I hope your day has been good so far.');
            }
            text(' ');
            if (t.rand === 5) {
              text('Greetings, Master.');
            }
            text(' ');
            if (t.rand === 6) {
              text('I hope all is good with you, Sir.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (t.npc.status === 4 && t.notext !== true) {
    text('  ');
    if (t.npc.girldo <= 1) {
      text(' ');
      if (t.npc.dayblock === 16) {
        text(' Your mercenary is currently out patrolling your yard, although ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        html(' doesn’t look very attentive. <br><br>');
        if (s.serfsay >= 1) {
          text('  ');
          t.serfdia = 106;
          text(' ');
          include('SerfSay');
          text(' ');
        }
        text(' ');
        t.stopbelow = true;
        text(' ');
      }
      text(' ');
      if (t.npc.dayblock === 17) {
        html(" Your captain is currently occupying the captain's room in the gate tower. <br><br>");
        if (s.serfsay >= 1) {
          text('  ');
          t.serfdia = 108;
          text(' ');
          include('SerfSay');
          text(' ');
        }
        text(' ');
        t.stopbelow = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.girldo <= 1 && t.stopbelow !== true) {
      text('  ');
      if (t.npc.dayblock === 5) {
        text(' ');
        if (s.girlroll <= 0) {
          text('Your ');
          if (t.npc.title === 1) {
            text('butler');
          } else {
            text('footman');
          }
          text(
            " is currently occupying his assigned bed, getting ready for today's chores. He doesn’t look particularly energized today, however. ",
          );
        }
        text(' ');
        if (s.girlroll === 1) {
          text('You catch your ');
          if (t.npc.title === 1) {
            text('butler');
          } else {
            text('footman');
          }
          text(" inside the kitchen, where he's trying to wake up and start his day.");
        }
        text(' ');
        if (s.girlroll === 2) {
          text('After knocking on a locked door, you find your ');
          if (t.npc.title === 1) {
            text('butler');
          } else {
            text('footman');
          }
          text(" inside, undressed, making himself ready for today's chores.");
        }
        text(' ');
        if (s.girlroll === 3) {
          text('You catch your ');
          if (t.npc.title === 1) {
            text('butler');
          } else {
            text('footman');
          }
          text(" inside one of the bathrooms, where he's shaving himself – very slowly.");
        }
        text(' ');
        if (s.girlroll >= 4) {
          text('You catch your ');
          if (t.npc.title === 1) {
            text('butler');
          } else {
            text('footman');
          }
          text(' outside in your yard, getting a fresh breath of air.');
        }
        text(' ');
        t.newserfs = 121;
        text(' ');
      } else {
        text('  ');
        if (s.girlroll <= 0) {
          text('Your hired mercenary has decided to devote ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' to mental and physical recovery – by doing absolutely nothing until someone commands ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text('.');
        }
        text(' ');
        if (s.girlroll === 1) {
          text('Your soldier is currently sitting in your living room with ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' eyes closed, mind drifting away into other worlds.');
        }
        text(' ');
        if (s.girlroll === 2) {
          text('Recovery is on ');
          show(t.npc.girlname, '_npc.girlname');
          text("'s schedule today. Right now, ");
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' sitting in the kitchen, talking to anyone that passes by. ');
        }
        text(' ');
        if (s.girlroll === 3) {
          show(t.npc.girlname, '_npc.girlname');
          text(' has taken a voluntary guard duty inside ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' assigned sleeping quarters, lying horizontally on a bed.');
        }
        text(' ');
        if (s.girlroll >= 4) {
          show(t.npc.girlname, '_npc.girlname');
          text(' is currently walking around outside in your yard, ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' hands tucked inside ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' pockets.');
        }
        text(' ');
        if (s.serfsay >= 1) {
          t.serfdia = 7;
          html('<br><br>');
          include('SerfSay');
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (t.npc.girldo >= 2) {
      text(' ');
      if (t.npc.dayblock === 16) {
        html(
          ' Your mercenary is currently out patrolling the yard, alternating between the south and north walls. <br>' +
            '<br>',
        );
        if (s.serfsay >= 1) {
          text('  ');
          t.serfdia = 107;
          text(' ');
          include('SerfSay');
          text(' ');
        }
        text(' ');
        t.stopbelow = true;
        text(' ');
      }
      text(' ');
      if (t.npc.dayblock === 17) {
        text(" Your captain is close at hand, ready to act if there's anything you'd need from ");
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html('. <br><br>');
        if (s.serfsay >= 1) {
          text('  ');
          t.serfdia = 109;
          text(' ');
          include('SerfSay');
          text(' ');
        }
        text(' ');
        t.stopbelow = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.girldo >= 2 && t.npc.girldo <= 3 && t.stopbelow !== true) {
      text('  ');
      if (t.npc.dayblock === 5) {
        text(' ');
        if (s.girlroll <= 0) {
          text('You find ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' outside in the yard, idling underneath the old oak tree. Even if he\'s not doing anything, his posture exhibits a willingness to "jump in" if anyone would require his services.',
          );
        }
        text(' ');
        if (s.girlroll === 1) {
          text('You catch ');
          show(t.npc.girlname, '_npc.girlname');
          text(" in the hallway, where he's currently rearranging everyone's jackets.");
        }
        text(' ');
        if (s.girlroll === 2) {
          show(t.npc.girlname, '_npc.girlname');
          text(' is currently idling inside your kitchen, looking ready of anyone would require is services.');
        }
        text(' ');
        if (s.girlroll === 3) {
          text('You catch ');
          show(t.npc.girlname, '_npc.girlname');
          text(' inside your living room, standing ready like a statue in one of the alcoves.');
        }
        text(' ');
        if (s.girlroll >= 4) {
          show(t.npc.girlname, '_npc.girlname');
          text(" is currently occupying your hallway. He's looking attentive, should anyone require his services.");
        }
        text(' ');
        t.newserfs = 122;
        text(' ');
      } else {
        text('  ');
        if (s.girlroll <= 0) {
          text('You catch ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' walking aimlessly outside in your yard, doing a rather haphazardly job as a patrolling non-assigned guard.',
          );
        }
        text(' ');
        if (s.girlroll === 1) {
          text('Right now, ');
          show(t.npc.girlname, '_npc.girlname');
          text(' has taken "refuge" in the gate tower – which is, technically, ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' designated workplace.');
        }
        text(' ');
        if (s.girlroll === 2) {
          text("You're able to find ");
          show(t.npc.girlname, '_npc.girlname');
          text(' in the guard tower, where ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' ');
          if (t.guards >= 2) {
            text('talking jovially with another guard.');
            t.guardtalk = true;
          } else {
            text('standing at one of the windows looking out over the streets outside.');
          }
          text(' ');
        }
        text(' ');
        if (s.girlroll === 3) {
          if (t.crawlers >= 1 && t.npc.likesadist >= 30 && t.npc.sex === 1) {
            text('You catch ');
            show(t.npc.girlname, '_npc.girlname');
            text(
              " in his appointed sleeping quarters, where he's been keeping himself busy with one of your floor crawlers, ",
            );
            show(t.crawl1, '_crawl1');
            text('. ');
            if (t.npc.usecrawl <= 0) {
              html("<br><br>He's doing this despite the fact that he's not allowed to. ");
            }
            t.crawlin = true;
          } else {
            text('You catch ');
            show(t.npc.girlname, '_npc.girlname');
            text(' in one of your sheds, where ');
            if (t.sex === 0) {
              text("she's");
            } else {
              text("he's");
            }
            text(' busy polishing ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' boots and satchels.');
          }
        }
        text(' ');
        if (s.girlroll >= 4) {
          text('You catch ');
          show(t.npc.girlname, '_npc.girlname');
          text(' inside one of the sheds, where ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' giving ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' gear some much-needed maintenance work.  ');
        }
        text(' ');
        if (s.serfsay >= 1) {
          t.serfdia = 8;
          html('<br><br>');
          include('SerfSay');
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (t.npc.girldo >= 4 && t.stopbelow !== true) {
      text('  ');
      if (t.npc.dayblock === 5) {
        text(' ');
        if (s.girlroll <= 0) {
          text('You catch your ');
          if (t.npc.title === 1) {
            text('butler');
          } else {
            text('footman');
          }
          text(
            " down in your basement, where he's alternating between inspecting the walls, the training room and the jail cells.",
          );
        }
        text(' ');
        if (s.girlroll === 1) {
          text('Your ');
          if (t.npc.title === 1) {
            text('butler');
          } else {
            text('footman');
          }
          text(' is always close at hand, should you require his services. ');
        }
        text(' ');
        if (s.girlroll === 2) {
          text('You catch your ');
          if (t.npc.title === 1) {
            text('butler');
          } else {
            text('footman');
          }
          text(" inside your office, where he's arranging the books just the way you want them.");
        }
        text(' ');
        if (s.girlroll === 3) {
          text('You catch your ');
          if (t.npc.title === 1) {
            text('butler');
          } else {
            text('footman');
          }
          text(" inside the kitchen, where he's performing one of his many assigned tasks.");
        }
        text(' ');
        if (s.girlroll >= 4) {
          show(t.npc.girlname, '_npc.girlname');
          text(' is currently outside in your yard, awaiting a shipment.');
        }
        text(' ');
        t.newserfs = 123;
        text(' ');
      } else {
        text('  ');
        if (s.girlroll <= 0) {
          show(t.npc.girlname, '_npc.girlname');
          text(' is currently outside in your yard, tuning ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text('  physical skills by doing pushups, squats and short runs around the house.');
        }
        text(' ');
        if (s.girlroll === 1) {
          show(t.npc.girlname, '_npc.girlname');
          text(' is spending ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' time inside one of your sheds, where ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' repairing ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' adventure gear.');
        }
        text(' ');
        if (s.girlroll === 2) {
          text('You catch ');
          show(t.npc.girlname, '_npc.girlname');
          text(' patrolling the crumbling walls surrounding your household. ');
        }
        text(' ');
        if (s.girlroll === 3) {
          text('Right now, ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' is performing an inspection run – making sure that everything from locks to hinges are in good working order. ',
          );
          t.opu = true;
        }
        text(' ');
        if (s.girlroll === 4) {
          text('You catch ');
          show(t.npc.girlname, '_npc.girlname');
          text(' ');
          if (t.slaves >= 0) {
            text('going through some details with one of your slaves');
            if (t.love === 1) {
              html(' <strong>(Lovisa)</strong>');
              t.love = 2;
            }
            text(", hoping it'll minimize future security-breaching actions in the lower levels of your workforce. ");
          } else {
          }
          text(' ');
        }
        text(' ');
        if (s.serfsay >= 1) {
          t.serfdia = 9;
          html('<br><br>');
          include('SerfSay');
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (t.npc.status === 5 || t.npc.status === 6) {
    text('  ');
    if (t.npc.girldo <= 1) {
      text('  ');
      if (t.npc.dayblock === 16) {
        text(' You find ');
        show(t.npc.girlname, '_npc.girlname');
        html(' idling inside the guard tower with no intention to leave anytime soon. <br><br>');
        if (s.serfsay >= 1) {
          text('  ');
          t.serfdia = 110;
          text(' ');
          include('SerfSay');
          text(' ');
        }
        text(' ');
        t.stopbelow = true;
        text(' ');
      }
      text(' ');
      if (t.npc.dayblock === 17) {
        html(' You find your captain idling inside his chambers in the guard tower. <br><br>');
        if (s.serfsay >= 1) {
          text('  ');
          t.serfdia = 112;
          text(' ');
          include('SerfSay');
          text(' ');
        }
        text(' ');
        t.stopbelow = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.girldo >= 2) {
      text('  ');
      if (t.npc.dayblock === 16) {
        text(' You find ');
        show(t.npc.girlname, '_npc.girlname');
        text(' up on the walls, ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(
          ' gaze scanning for anything out of the ordinary – both inside the yard and outside on the streets. <br>' +
            '<br>',
        );
        if (s.serfsay >= 1) {
          text('  ');
          t.serfdia = 111;
          text(' ');
          include('SerfSay');
          text(' ');
        }
        text(' ');
        t.stopbelow = true;
        text(' ');
      }
      text(' ');
      if (t.npc.dayblock === 17) {
        text(" Your captain is close at hand, ready to act if there's anything you'd need from ");
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html('. <br><br>');
        if (s.serfsay >= 1) {
          text('  ');
          t.serfdia = 113;
          text(' ');
          include('SerfSay');
          text(' ');
        }
        text(' ');
        t.stopbelow = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.girldo <= 1 && t.stopbelow !== true) {
      text('  ');
      if (t.npc.girlid === 56) {
        text(' ');
        if (s.girlroll <= 0) {
          show(t.girlname, '_girlname');
          text(
            " is currently occupying her designated bedchamber, where she's lying on the bedsheets reading an old magazine.",
          );
        }
        text(' ');
        if (s.girlroll === 1) {
          text('You catch ');
          show(t.girlname, '_girlname');
          text(" sitting in an armchair in a secluded part of your household. She's currently reading ");
          if (s.weatherroll <= 1) {
            text('an old magazine about home decoration. ');
          } else if (s.weatherroll <= 2) {
            text('an old novel set in a historical era. ');
          } else if (s.weatherroll <= 3) {
            text('from a thick fantasy book. ');
          } else if (s.weatherroll <= 5) {
            text('an old magazine about Raanic politics. ');
          } else if (s.weatherroll <= 6) {
            text("an old book about Earth's geography. ");
          } else if (s.weatherroll <= 7) {
            text('a magazine that details various famous people in Ikaanos. ');
          } else {
            text('an old fantasy novel called Lord of the Rings. ');
          }
          text(' ');
        }
        text(' ');
        if (s.girlroll === 2) {
          text('You find ');
          show(t.girlname, '_girlname');
          text(" in your living room, where she's taking a small nap.");
        }
        text(' ');
        if (s.girlroll >= 3) {
          text("You're able to find ");
          show(t.girlname, '_girlname');
          text(" outside in your yard, where she's admiring various plants and trees.");
        }
        text(' ');
        if (s.serfsay >= 1) {
          t.ranserf = random(1, 10);
          html('<br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ranserf === 1) {
              text("(Yawns) Oh. Hello. What's going on?");
            }
            text(' ');
            if (t.ranserf === 2) {
              text('Hello, ');
              show(s.callname, '$callname');
              text('. Any plans for today?');
            }
            text(' ');
            if (t.ranserf === 3) {
              text("Oh. Sorry. Didn’t see you. I don't have much plans for today. Something happening later?");
            }
            text(' ');
            if (t.ranserf === 4) {
              text("Hi! I was just wondering what everyone was doing today. It's been kind of quiet.");
            }
            text(' ');
            if (t.ranserf === 5) {
              text('Oh, hey. Need me for something, or are you just passing by? ');
              if (s.likesadist >= 90) {
                text(
                  "(Whispers, smiling) If you're… interested in a good fuck down in the dungeon, don't hesitate to drag me down there.",
                );
              }
            }
            text(' ');
            if (t.ranserf === 6) {
              text('Hello, ');
              show(s.callname, '$callname');
              text(". I hope there's something interesting happening today. I'm getting a little bored.");
            }
            text(' ');
            if (t.ranserf === 7) {
              text('There you are. I was starting to think everyone had disappeared somewhere without telling me.');
            }
            text(' ');
            if (t.ranserf === 8) {
              text(
                "Hi. I don't really have anything important to do right now, so... if you need help with something, I guess I'm available.",
              );
            }
            text(' ');
            if (t.ranserf >= 9) {
              text('Oh! Hello. I was just thinking about finding something to do. Got any ideas?');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.girlroll <= 0) {
          text('You find ');
          show(t.npc.girlname, '_npc.girlname');
          text(' sitting on a chair on the small patio leading up to the entrance of the main house. ');
          if (t.sex === 0) {
            text("She's");
          } else {
            text("He's");
          }
          text(' probably not going to do anything fruitful for the next couple of hours.');
        }
        text(' ');
        if (s.girlroll === 1) {
          text('You catch ');
          show(t.npc.girlname, '_npc.girlname');
          text(' inside your kitchen, where ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' ');
          if (t.slaves >= 2) {
            text('telling stories about ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' past to one of your slaves.');
          } else {
            text('rummaging through the "luxury" compartment for something edible.');
          }
          text(' ');
        }
        text(' ');
        if (s.girlroll === 2) {
          text('You find ');
          show(t.npc.girlname, '_npc.girlname');
          text(' inside the living room, where ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text('  helping ');
          if (t.sex === 0) {
            text('herself');
          } else {
            text('himself');
          }
          text(' to some of your expensive liquor. ');
          t.liq = true;
          t.cashdec = true;
          text(' ');
        }
        text(' ');
        if (s.girlroll >= 3) {
          show(t.npc.girlname, '_npc.girlname');
          text(' isn’t doing much right now, ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' been keeping ');
          if (t.sex === 0) {
            text('herself');
          } else {
            text('himself');
          }
          text(' busy by walking between the kitchen and your living room. ');
        }
        text(' ');
        if (s.serfsay >= 1) {
          t.serfdia = 10;
          html('<br><br>');
          include('SerfSay');
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (t.npc.girldo >= 2 && t.npc.girldo <= 3 && t.stopbelow !== true) {
      text('  ');
      if (t.npc.girlid === 56) {
        text(' ');
        if (s.girlroll <= 0) {
          show(t.girlname, '_girlname');
          text(
            " is currently in her designated bedchamber, where she's sitting near the window with a cup of something warm, quietly watching the household grounds while lost in thought.",
          );
        }
        text(' ');
        if (s.girlroll === 1) {
          text('You catch ');
          show(t.girlname, '_girlname');
          html(
            ' sitting in an armchair in a quiet part of your household with a blank book balanced across her knees. <br>' +
              '<br>',
          );
          if (s.weatherroll <= 1) {
            text('She appears to be making a list of things she wants to do over the coming days. ');
          } else if (s.weatherroll <= 2) {
            text('She seems to be writing down a few personal memories, pausing every now and then to think. ');
          } else if (s.weatherroll <= 3) {
            text(
              "She's sketching out ideas for a story, with several names and short notes scattered across the page. ",
            );
          } else if (s.weatherroll <= 5) {
            text("She appears to be copying down bits of news and political gossip she's picked up around Ikaanos. ");
          } else if (s.weatherroll <= 6) {
            text(
              "She's carefully writing notes about places on Earth, apparently from memory or something she's recently read. ",
            );
          } else if (s.weatherroll <= 7) {
            text(
              "She seems to be making a list of people she's met in Ikaanos, along with short comments beside each name. ",
            );
          } else {
            text(
              "She's writing what looks suspiciously like the beginning of a fantasy adventure, complete with kingdoms, monsters and a heroic protagonist. ",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.girlroll === 2) {
          text('You find ');
          show(t.girlname, '_girlname');
          text(
            ' in the living room, seated comfortably with a drink beside her while studying an old map of Ikaanos spread across the table. Several locations have been marked in pencil.',
          );
        }
        text(' ');
        if (s.girlroll === 3) {
          text('You find ');
          show(t.girlname, '_girlname');
          text(
            ' outside in the yard, slowly wandering among the trees and flowerbeds. She seems to be enjoying the quiet, occasionally stopping to examine something that catches her interest.',
          );
        }
        text(' ');
        if (s.girlroll === 4) {
          text('You find ');
          show(t.girlname, '_girlname');
          text(' in the living room, ');
          if (s.ownenter === true) {
            text('listening to an old recording on you ENSYS unit');
          } else {
            text('humming quietly to herself');
          }
          text(' while browsing through a stack of books and magazines. ');
          if (t.npc.masterlove >= 60 && t.npc.scarefactor <= 1) {
            text('She looks perfectly at home.');
          }
        }
        text(' ');
        if (s.girlroll >= 5) {
          text('You find ');
          show(t.girlname, '_girlname');
          text(
            ' up on the walls surrounding your household, sitting somewhere with a good view of the closest neighborhood. She appears to be enjoying some time to herself, watching people and traffic in the distance.',
          );
        }
        text(' ');
        if (s.serfsay >= 1) {
          t.ranserf = random(1, 10);
          html('<br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.girlroll >= 5) {
              text(' ');
              if (t.ranserf === 1) {
                text("Oh, hello. I've just been watching people come and go for a while. It's surprisingly relaxing.");
              }
              text(' ');
              if (t.ranserf === 2) {
                text(
                  "Hi. There's always more happening out here than you'd think. I LOVE being out of the palace. Redhaven feels so alive.",
                );
              }
              text(' ');
              if (t.ranserf === 3) {
                text(
                  "Oh! Hey. See that little boy over there? He's been following the same stray dog for ages. I think the dog has accidentally adopted him.",
                );
              }
              text(' ');
              if (t.ranserf === 4) {
                text(
                  'Hello. You just missed something cool. A family passed by with two wrool cats a little while ago. Huge things, but they behaved like good dogs.',
                );
              }
              text(' ');
              if (t.ranserf === 5) {
                text(
                  "Ah, hi. I've mostly been watching the neighborhood. Wagons, pedestrians, animals... (Smiles) I'm in love with Redhaven.",
                );
              }
              text(' ');
              if (t.ranserf === 6) {
                text(
                  "There you are. I saw a wrool cat stretched out by someone's gate earlier. It looked like it owned the entire street. ",
                );
                if (t.npc.daysa <= 99) {
                  text("Redhaven is my new favorite place. Don't miss the palace at all.");
                }
              }
              text(' ');
              if (t.ranserf === 7) {
                text(
                  "Oh, hello. I like sitting here. It's like an old VR ENSYS unit. Fascinating. I don't miss the palace at all. Such a boring place.",
                );
              }
              text(' ');
              if (t.ranserf === 8) {
                text(
                  "Hi. There were some children playing nearby a moment ago. I've never seen kids so happy before. At least not in the palace district.",
                );
              }
              text(' ');
              if (t.ranserf >= 9) {
                text('Hello, ');
                show(s.callname, '$callname');
                text(". I've just been watching the neighborhood for a bit. It's fascinating.");
              }
            } else {
              text(' ');
              if (t.ranserf === 1) {
                text("Oh, hello. I didn't hear you coming.");
              }
              text(' ');
              if (t.ranserf === 2) {
                text("Ah, there you are. I was wondering when I'd see you today.");
              }
              text(' ');
              if (t.ranserf === 3) {
                text('Oh! Hello, ');
                show(s.callname, '$callname');
                text('. I was a little lost in thought.');
              }
              text(' ');
              if (t.ranserf === 4) {
                text("Hi. Come to check what I'm up to?");
              }
              text(' ');
              if (t.ranserf === 5) {
                text('Oh, hello. I was just keeping myself occupied for a while.');
              }
              text(' ');
              if (t.ranserf === 6) {
                text('There you are. I was starting to think everyone had vanished somewhere.');
              }
              text(' ');
              if (t.ranserf === 7) {
                text('Ah, hello. Perfect timing, actually. I was getting a little bored.');
              }
              text(' ');
              if (t.ranserf === 8) {
                text("Oh, hi. I hope I'm not in the way here.");
              }
              text(' ');
              if (t.ranserf >= 9) {
                text('Hello, ');
                show(s.callname, '$callname');
                text('. Anything interesting happening?');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.girlroll <= 0) {
          show(t.npc.girlname, '_npc.girlname');
          text(' is currently busy with a long meditation session inside ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' appointed sleeping quarters. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(' temporarily aborts ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' mental adventure and looks up as you enter the room.');
        }
        text(' ');
        if (s.girlroll === 1) {
          show(t.npc.girlname, '_npc.girlname');
          text(' is currently having a small snack inside your kitchen');
          if (t.slaves >= 2) {
            text(', talking to one of your household slaves.');
          } else {
            text(' while skimming through an old OKEJ3000 magazine.');
          }
        }
        text(' ');
        if (s.girlroll === 2) {
          if (t.slaves >= 2) {
            show(t.npc.girlname, '_npc.girlname');
            text(' is currently busy talking to one of your household slaves. ');
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(' turns around as you enter the room. ');
          } else {
            text('Right now, ');
            show(t.npc.girlname, '_npc.girlname');
            text(' is going through ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' weaponry and any other adventure gear that might need some attention.');
          }
        }
        text(' ');
        if (s.girlroll >= 3) {
          text('You find ');
          show(t.npc.girlname, '_npc.girlname');
          text(' as ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text('  taking a casual walk outside in your yard. ');
          if (t.npc.girlid === 34 && t.rachelhere === 1 && s.weatherroll >= 6) {
            text(
              "Rachel is strolling on his left side and it's quite obvious what Felix' intentions are, judging from his smeary words:",
            );
            t.rachelhere = 2;
          }
        }
        text(' ');
        if (s.serfsay >= 1) {
          t.serfdia = 11;
          html('<br><br>');
          include('SerfSay');
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (t.npc.girldo >= 4 && t.stopbelow !== true) {
      text('  ');
      if (t.npc.girlid === 56) {
        text(' ');
        if (s.girlroll <= 1) {
          text('You find ');
          show(t.girlname, '_girlname');
          text(
            ' in one of the larger rooms, carefully practicing a sequence of controlled stretches and balance exercises. She seems completely focused on maintaining form and rhythm.',
          );
        }
        text(' ');
        if (s.girlroll === 2) {
          text('You come across ');
          show(t.girlname, '_girlname');
          text(
            " in the household library, where she's standing beside a shelf comparing several old reference books. She appears to be checking facts rather than reading for leisure.",
          );
        }
        text(' ');
        if (s.girlroll === 3) {
          text('You catch ');
          show(t.girlname, '_girlname');
          text(
            " in the kitchen, where she's inspecting a piece of household equipment, turning it over carefully and testing its moving parts. She seems more interested in understanding how it works than actually using it.",
          );
        }
        text(' ');
        if (s.girlroll === 4) {
          if (s.weatherroll <= 5) {
            text('You find ');
            show(t.girlname, '_girlname');
            text(
              ' walking the perimeter of the household grounds at an unhurried pace, apparently checking entrances, sightlines, and the general condition of the property.',
            );
          } else {
            text(' You find ');
            show(t.girlname, '_girlname');
            text(
              ' in the library, sorting through a collection of maps and old documents spread across a table, comparing routes and locations with obvious concentration. ',
            );
          }
        }
        text(' ');
        if (s.girlroll >= 5) {
          text('You come across ');
          show(t.girlname, '_girlname');
          text(
            " speaking quietly with another member of the household. From the serious tone and occasional gestures, it appears she's discussing plans or responsibilities rather than making casual conversation.",
          );
        }
        text(' ');
        if (s.serfsay >= 1) {
          t.ranserf = random(1, 10);
          html('<br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ranserf === 1) {
              text('Oh. Hello, ');
              show(s.callname, '$callname');
              text('. (Smiles) I was just finishing up here.');
            }
            text(' ');
            if (t.ranserf === 2) {
              text('Good timing. I was about to move on to the next thing. ');
              if (s.likesadist >= 80) {
                text('(Whispers) Maybe that next thing could involve… something downstairs?');
              }
            }
            text(' ');
            if (t.ranserf === 3) {
              text('Hello. (Smiles) Need something, or were you just checking in?');
            }
            text(' ');
            if (t.ranserf === 4) {
              text("Ah, there you are. I've been keeping myself occupied here.");
            }
            text(' ');
            if (t.ranserf === 5) {
              text('Hello, ');
              show(s.callname, '$callname');
              text('. Everything seems to be in order so far.');
            }
            text(' ');
            if (t.ranserf === 6) {
              text("Oh, hi. I didn't notice you at first. I was concentrating.");
            }
            text(' ');
            if (t.ranserf === 7) {
              text('There you are. I was wondering if anything needed my attention today. Up to something?');
            }
            text(' ');
            if (t.ranserf === 8) {
              text("Hello. I've still got a few things I want to get done, but I can spare a moment.");
            }
            text(' ');
            if (t.ranserf >= 9) {
              text('Ah, hello. (Friendly smile) Keeping busy today, I hope?');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.girlroll <= 1) {
          text('You find ');
          show(t.npc.girlname, '_npc.girlname');
          text(' outside in your yard, ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' face covered in sweat after performing a tough workout session. ');
        }
        text(' ');
        if (s.girlroll === 2) {
          text('You catch ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' doing a long session of dismantling and reassembling an old rifle down in your basement, obviously trying to improve ',
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(" general weapon's knowledge. ");
        }
        text(' ');
        if (s.girlroll === 3) {
          text('Right now, ');
          show(t.npc.girlname, '_npc.girlname');
          text(' is keeping ');
          if (t.sex === 0) {
            text('herself');
          } else {
            text('himself');
          }
          text(" busy by alternating between weapon's maintenance, workouts and meditation sessions.");
        }
        text(' ');
        if (s.girlroll === 4) {
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' is currently sitting on the couch in your living room, reading an intellectual book about battle tactics. ',
          );
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(' looks up with attentive eyes as you approach ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text('.');
        }
        text(' ');
        if (s.girlroll >= 5) {
          text('You find ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' close at hand, ready to follow you out, give council or participate in any other matter that would require ',
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' skills.');
        }
        text(' ');
        if (s.serfsay >= 1) {
          t.serfdia = 12;
          html('<br><br>');
          include('SerfSay');
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (t.npc.status === 9) {
    text('  ');
    if (t.npc.girldo <= 1) {
      text('  ');
      if (t.npc.sex === 0) {
        text(' ');
        if (s.girlroll <= 1) {
          text(
            "Your daughter currently occupies her father's bedchamber, where she's reading some old magazines left by your older brother Joseph.",
          );
        }
        text(' ');
        if (s.girlroll === 2) {
          text("Right now, your daughter is occupying a chair inside the kitchen, where she's ");
          if (s.headmaid >= 1) {
            text('talking to your head maid about something uninteresting.');
          } else {
            text('eating a bag of caramelized nuts.');
          }
        }
        text(' ');
        if (s.girlroll === 3) {
          text(
            "Right now, your daughter is occupying an armchair in the living room, where she's reading an old paperback.",
          );
        }
        text(' ');
        if (s.girlroll === 4) {
          text(' ');
          if (t.age <= 13) {
            text(
              'Your daughter is currently outside in the yard, gathering sticks and old bricks for an unknown building project.',
            );
          } else {
            text(
              "You find your daughter standing close to the guard tower, where she's talking to some local Redhaven friends of hers.",
            );
          }
        }
        text(' ');
        if (s.girlroll >= 5) {
          text(
            "You find your daughter inside one of your many rooms, where she's drawing doodles and other unintelligent gibberish on a piece of paper.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.girlroll <= 1) {
          if (t.slaves >= 3 && t.npc.likesadist >= 15) {
            text(
              "You find your son following one of your female slaves around, with eyes that tell exactly what he'd like to do with the poor girl. ",
            );
            if (t.npc.age <= 11) {
              text('Some boys start really early.');
            }
          } else {
            text('You find your son lying half asleep on the sofa in your living room.');
          }
        }
        text(' ');
        if (s.girlroll === 2) {
          text(
            "You catch your son as he's rummaging through the cupboards in the kitchen, looking for something tasty to eat.",
          );
        }
        text(' ');
        if (s.girlroll === 3) {
          text('Right now, your son is occupying one of your bathrooms, with no intention of leaving anytime soon.');
          t.nointer = true;
          text(' ');
        }
        text(' ');
        if (s.girlroll === 4) {
          text(
            'Your son has locked himself inside his designated room, with no intention of getting out anytime soon. ',
          );
          t.nointer = true;
          text(' ');
        }
        text(' ');
        if (s.girlroll >= 5) {
          if (t.npc.age <= 13) {
            text("You find your son in one of the sheds, where he's currently playing with some of his toys.");
          } else {
            text(
              'You find your son going through some magazines inside his room. He looks awfully tired, with no intention of leaving his chambers anytime soon.',
            );
          }
        }
        text(' ');
      }
      text(' ');
      if (s.serfsay >= 1) {
        t.serfdia = 13;
        html('<br><br>');
        include('SerfSay');
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.girldo >= 2 && t.npc.girldo <= 3) {
      text('  ');
      if (t.npc.sex === 0) {
        text(' ');
        if (s.girlroll <= 1) {
          text(" You find your daughter outside in one of the sheds, where she's ");
          if (t.npc.age <= 12) {
            text('playing with an old doll house left from your ancestors.');
          } else {
            text(
              'reading one of your brother\'s many old magazines. This example happens to contain some rather "questionable" content. ',
            );
            t.corrmag = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.girlroll === 2) {
          text(
            "You catch your daughter as she's heading out on a small errand with a friend that lives further down the street.",
          );
        }
        text(' ');
        if (s.girlroll === 3) {
          text('Your daughter is currently trying to mend one of her favorite dresses with a needle and thread. ');
          if (s.headmaid >= 1) {
            text('Your Head maid is standing close by, ready to give the girl a helping hand if need be. ');
          }
        }
        text(' ');
        if (s.girlroll === 4) {
          text(' ');
          if (t.npc.age <= 15) {
            html(
              " You catch your daughter out in the main corridor, where she's practicing doing cartwheels.  <br>" +
                '<br>',
            );
            if (t.npc.dex <= 49) {
              text(" It’s a good workout session, even if she can't quite execute the moves properly. ");
              if (s.weatherroll <= 4 && s.daughterspec === undefined) {
                html('<br><br> Her <strong>DEXTERITY (+1)</strong> has increased! ');
                t.npc.dex += 1;
                text(' ');
                s.av_dex += 1;
                text(' ');
                s.daughterspec = true;
                text(' ');
              }
              text(' ');
            } else {
              text(" You're proud to see that she's able to perform them easily. ");
            }
            text(' ');
          } else {
            text(
              "Your daughter is currently inside her designated room, where she's performing a redecoration attempt.",
            );
          }
        }
        text(' ');
        if (s.girlroll >= 5) {
          if (t.npc.age <= 12) {
            text('Your young daughter is currently outside in the yard, doing a cute attempt at a workout session. ');
          } else {
            text('Your daughter is currently outside in the yard, doing a short workout session.');
          }
          text(' ');
        }
        text(' ');
      } else {
        text('  ');
        if (s.girlroll <= 1) {
          text("You find your son in the basement, where he's going through some old stuff left by your brother. ");
          t.brotalk = true;
          text(' ');
        }
        text(' ');
        if (s.girlroll === 2) {
          text(
            "You catch your son as he's about to head out on a small adventure with a friend that lives further down the street.",
          );
        }
        text(' ');
        if (s.girlroll === 3) {
          text("You bump into your son as he's speeding down the stairwell in your foyer.");
        }
        text(' ');
        if (s.girlroll === 4) {
          if (t.npc.age <= 12) {
            text('You find your son playing with an old miniature fortress inside his designated room.');
          } else {
            text(
              'Your son is currently downstairs, in the living room, reading books about Raanic geography and history.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.girlroll >= 5) {
          if (t.npc.age <= 12) {
            text('Your son is currently busy playing knights and villains with ');
            if (t.guards >= 1) {
              text('one of your guards');
            } else {
              text('a friend of his');
            }
            text(' right next to the old shrine.');
          } else {
            text(
              'Right now, your son is taking a rest in your living room, with some books about geography and history lying on the table. ',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.serfsay >= 1) {
        t.serfdia = 14;
        html('<br><br>');
        include('SerfSay');
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.girldo >= 4) {
      text('  ');
      if (t.npc.sex === 0) {
        text(' ');
        if (s.girlroll <= 1) {
          text(
            'You find your daughter walking around like a cute doll in your living room. Her attentive eyes land on you as you enter the chamber.',
          );
        }
        text(' ');
        if (s.girlroll === 2) {
          text('You catch your ');
          if (t.npc.beauty >= 60) {
            text('beautiful');
          }
          text(
            " daughter inside your office, where she's sorting books and placing them in an even line across the bookshelves – a daily chore that only the most trusted household members should perform.",
          );
        }
        text(' ');
        if (s.girlroll === 3) {
          text('Your diligent daughter is currently inside the kitchen, overlooking the ');
          if (t.slaves >= 2) {
            text('slaves working there');
          } else {
            text('state of your dinner wares');
          }
          text('. She turns to you with a smile on her face:');
        }
        text(' ');
        if (s.girlroll === 4) {
          if (t.npc.age <= 14) {
            text(
              "Your cute daughter is currently busy inside your bedroom, where she's straitening the cushions and making sure your bed cloth lies in straight lines. ",
            );
          } else {
            text(
              "You catch your daughter inside her designated room performing squats and pushups, obviously wanting to be the best she can be while representing her father and her household's good name.",
            );
          }
        }
        text(' ');
        if (s.girlroll >= 5) {
          text(
            'Your daughter is currently outside in your yard, alternating between training sessions, meditating and sorting out old stuff in the sheds.',
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.girlroll <= 1) {
          text("You catch your son inside his room, where he's going through his adventure gear.");
        }
        text(' ');
        if (s.girlroll === 2) {
          text('Your son is currently performing a lengthy workout session outside in the yard.');
        }
        text(' ');
        if (s.girlroll === 3) {
          text(
            'Right now, your son has taken the initiative to work as a stand-in guard, by placing himself on the walls, looking attentively out over the streets of Redhaven.',
          );
        }
        text(' ');
        if (s.girlroll === 4) {
          text(
            "You catch your son inside one of the dusty sheds, where he's performing a workout session – mainly by throwing punches against a large beanbag.",
          );
        }
        text(' ');
        if (s.girlroll >= 5) {
          text("You catch your son as he's performing an inspection run outside in the yard. ");
          if (t.npc.age <= 14) {
            text(
              "It's pretty cute watching the young boy acting like he's already inherited the title of household master.",
            );
          }
        }
        text(' ');
      }
      text(' ');
      if (s.serfsay >= 1) {
        t.serfdia = 15;
        html('<br><br>');
        include('SerfSay');
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.badnpc === true) {
      html('<br><br>');
      show(t.npc.girlname, '_npc.girlname');
      text(' turns silent in your presence. You understand that ');
      if (t.sex === 0) {
        text("she's");
      } else {
        text("he's");
      }
      text(" upset about something you've done. ");
      if (s.serfsay >= 1) {
        t.serfdia = 16;
        html('<br><br>');
        include('SerfSay');
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.npc.status === 10) {
    text('  ');
    if (t.npc.sex === 1) {
      t.call = 'partner';
    } else {
      t.call = 'wife';
    }
    text(' ');
    if (t.npc.happiness <= 5) {
      text(' ');
      show(t.npc.girlname, '_npc.girlname');
      text(' is severely depressed and has decided to spend the day inside ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' designated bedchamber. ');
    } else {
      text(' ');
      if (s.daycount <= 110) {
        text('  ');
        if (t.npc.girldo <= 1) {
          text('  ');
          if (s.girlroll <= 1) {
            text('Your ');
            show(t.call, '_call');
            text(
              " has barely gotten out of bed yet. She's fallen into deep sleep again, snoring away the early morning hours. ",
            );
            t.noint = true;
            text(' ');
            delete s.serfsay;
            text(' ');
          }
          text(' ');
          if (s.girlroll === 2) {
            text('You find your ');
            show(t.call, '_call');
            text(" downstairs, where she's taking her second round of morning coffee.");
          }
          text(' ');
          if (s.girlroll === 3) {
            text('Your ');
            show(t.call, '_call');
            text(
              " is still in the bedchamber, where she's trying to pick something to wear for today's tasks. It's not going well, however. ",
            );
            t.nocloth = true;
            text(' ');
          }
          text(' ');
          if (s.girlroll >= 4) {
            text('Right now, your ');
            show(t.call, '_call');
            text(
              ' is alternating between the coffee pot, the bed and the master bathroom, still far from ready to take on whatever adventures today might offer.',
            );
          }
          text(' ');
          if (s.serfsay >= 1) {
            t.serfdia = 17;
            html('<br><br>');
            include('SerfSay');
            text(' ');
          }
          text(' ');
        }
        text('  ');
        if (t.npc.girldo >= 2 && t.npc.girldo <= 3) {
          text('  ');
          if (s.girlroll <= 1) {
            text('You find your ');
            show(t.call, '_call');
            text(" inside the office, where she's going through some old photographs from when you were a child.");
          }
          text(' ');
          if (s.girlroll === 2) {
            text('Right now, your ');
            show(t.call, '_call');
            text(' is outside in the yard, doing a round of rather undisciplined warmups.');
          }
          text(' ');
          if (s.girlroll === 3) {
            text('You catch your ');
            show(t.call, '_call');
            text(' watering the big flower plants that crown the main entrance of your building. ');
          }
          text(' ');
          if (s.girlroll === 4) {
            show(t.npc.girlname, '_npc.girlname');
            text(' is currently having a light snack in the kitchen. ');
          }
          text(' ');
          if (s.girlroll >= 5) {
            if (t.wives >= 3) {
              show(t.npc.girlname, '_npc.girlname');
              text(' is currently discussing some important household matters with one of your other wives.');
            } else {
              text('You you’re your ');
              show(t.call, '_call');
              text(' upstairs, going through one of the old storage closets.');
            }
          }
          text(' ');
          if (s.serfsay >= 1) {
            t.serfdia = 18;
            html('<br><br>');
            include('SerfSay');
            text(' ');
          }
          text(' ');
        }
        text('  ');
        if (t.npc.girldo >= 4) {
          text('  ');
          if (s.girlroll <= 1) {
            show(t.npc.girlname, '_npc.girlname');
            text(
              " has been up since the early hours, doing some extra cleaning duties and making sure today's tasks will be performed in a diligent manner.",
            );
          }
          text(' ');
          if (s.girlroll === 2) {
            show(t.npc.girlname, '_npc.girlname');
            text(' has already consumed two cups of coffee and been doing her chores since almost before daybreak. ');
            if (t.npc.girldo >= 5) {
              text(
                "You manage to catch her coming in from the yard, where she's performed one of her many self-designated tasks.",
              );
            }
          }
          text(' ');
          if (s.girlroll === 3) {
            text('Right now, ');
            show(t.npc.girlname, '_npc.girlname');
            text(' is performing a rather impressive morning session of exter-yoga down in the living room.');
          }
          text(' ');
          if (s.girlroll === 4) {
            text('You catch your ');
            show(t.call, '_call');
            text(
              " doing some simple household chores on the upper floor, even if it's still pretty early in the day. ",
            );
          }
          text(' ');
          if (s.girlroll >= 5) {
            text('You catch your ');
            show(t.call, '_call');
            text(" inside the kitchen, where she's prepared a healthy breakfast for herself. ");
          }
          text(' ');
          if (s.serfsay >= 1) {
            t.serfdia = 19;
            html('<br><br>');
            include('SerfSay');
            text(' ');
          }
          text(' ');
        }
        text('   ');
      }
      text(' ');
      if (s.daycount >= 111) {
        text('  ');
        if (t.npc.girldo <= 1) {
          text('  ');
          if (s.girlroll <= 1) {
            text('You find your ');
            show(t.call, '_call');
            text(
              " sitting in one of the armchairs in your livingroom, where she's reading a book about something unimportant.",
            );
          }
          text(' ');
          if (s.girlroll === 2) {
            show(t.npc.girlname, '_npc.girlname');
            text(" is currently occupying your living room, where she's skimming through some magazines.");
          }
          text(' ');
          if (s.girlroll === 3) {
            text('You catch ');
            show(t.npc.girlname, '_npc.girlname');
            text(' in the hallways between your kitchen and the living room.');
          }
          text(' ');
          if (s.girlroll === 4) {
            if (s.weatherroll >= 6 && s.daycount <= 190) {
              text('Your ');
              show(t.call, '_call');
              text(
                " is currently outside in your yard, where she's sunbathing away the most important hours of the day. ",
              );
              t.beau = true;
            } else {
              text('You find your ');
              show(t.call, '_call');
              text(' slouched in front of one of the many fire stoves inside the household.');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll >= 5) {
            text('Right now, ');
            show(t.npc.girlname, '_npc.girlname');
            text(
              " occupies herself inside the master bedroom, where she's going through some old stuff left by one of your brother's former slaves.",
            );
          }
          text(' ');
          if (s.serfsay >= 1) {
            t.serfdia = 20;
            html('<br><br>');
            include('SerfSay');
            text(' ');
          }
          text(' ');
        }
        text('  ');
        if (t.npc.girldo >= 2 && t.npc.girldo <= 3) {
          text('  ');
          if (s.girlroll <= 1) {
            text('You catch your ');
            show(t.call, '_call');
            text(
              " in the living room, where she's occupying herself with the endless mission of clearing some of your brother's old magazines. ",
            );
          }
          text(' ');
          if (s.girlroll === 2) {
            text('Your ');
            show(t.call, '_call');
            text(' is currently going through a household-related ledger inside the office.');
          }
          text(' ');
          if (s.girlroll === 3) {
            show(t.npc.girlname, '_npc.girlname');
            text(" is currently outside in the yard, where she's inspecting her humble domains. ");
            t.house = true;
            text(' ');
          }
          text(' ');
          if (s.girlroll >= 4) {
            text('You find your wife standing on the upper balcony, looking out over the courtyard below. ');
            t.house = true;
          }
          text(' ');
          if (s.serfsay >= 1) {
            t.serfdia = 21;
            html('<br><br>');
            include('SerfSay');
            text(' ');
          }
          text(' ');
        }
        text('  ');
        if (t.npc.girldo >= 4) {
          text('  ');
          if (s.girlroll <= 1) {
            text('You catch ');
            show(t.npc.girlname, '_npc.girlname');
            text(' in the courtyard, just when she was about to start ');
            if (s.daycount >= 190) {
              text('a late');
            } else {
              text('an ');
            }
            text(' inspection run. ');
          }
          text(' ');
          if (s.girlroll === 2) {
            show(t.npc.girlname, '_npc.girlname');
            text(' is currently ');
            if (t.slaves >= 3) {
              text('going through some rules together with one of your slaves. ');
              if (s.serfsay >= 1) {
                html('<br><br>');
                t.serfdia = 124;
                include('SerfSay');
                text(' ');
              }
              text(' ');
            } else {
              text("in the master bedroom, where she's planning a costless, but very uplifting redecoration.");
            }
          }
          text(' ');
          if (s.girlroll === 3) {
            text('You catch your ');
            show(t.call, '_call');
            text(
              " in her designated sleeping quarters, where she's trying on a plethora of different garments in an effort to look even nicer in front of her husband. ",
            );
            t.char = true;
          }
          text(' ');
          if (s.girlroll === 4) {
            text('Your ');
            show(t.call, '_call');
            text(
              " is currently tuning her skills in Administration by studying an old investor's magazine – one of your brother's few papers that are actually worth reading. ",
            );
            t.admin = true;
          }
          text(' ');
          if (s.girlroll >= 5) {
            if (t.npc.willpower >= 5) {
              text('You catch your ');
              show(t.call, '_call');
              text(" outside in the yard, where she's performing a rather intense workout session. ");
              t.workout = true;
              text(' ');
            } else {
              text('You find your ');
              show(t.call, '_call');
              text(
                " downstairs walking around like a gold-crested luxury slave, swaying her ass deliberately so you can enjoy watching your property as she's out doing her chores. ",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.serfsay >= 1) {
            t.serfdia = 22;
            html('<br><br>');
            include('SerfSay');
            text(' ');
          }
          text(' ');
        }
        text('   ');
      }
      text(' ');
      if (t.badnpc === true) {
        html(
          '<br><br>' +
            " She turns silent in your presence. There's no doubt she's upset about something you've done.  ",
        );
      }
      text('  ');
    }
    text('  ');
  }
  text('  ');
  if (s.serfsay >= 1 && t.newserfs >= 1) {
    html('<br><br>');
    t.serfdia = t.newserfs;
    include('SerfSay');
    text(' ');
  }
  text(' ');
  delete s.serfsay;
  text('  ');
  if (s.daycount >= 10000006) {
    text('  ');
    if (t.npc.girldo <= 1) {
      text('  ');
      if (s.girlroll <= 0) {
        text('xx');
      }
      text(' ');
      if (s.girlroll === 1) {
        text('xx');
      }
      text(' ');
      if (s.girlroll === 2) {
        text('xx');
      }
      text(' ');
      if (s.girlroll >= 3) {
        text('xx');
      }
      text(' ');
      if (s.serfsay >= 1) {
        t.serfdia = 1;
        html('<br><br>');
        include('SerfSay');
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.girldo >= 2 && t.npc.girldo <= 3) {
      text('  ');
      if (s.girlroll <= 0) {
        text('xx');
      }
      text(' ');
      if (s.girlroll === 1) {
        text('xx');
      }
      text(' ');
      if (s.girlroll === 2) {
        text('xx');
      }
      text(' ');
      if (s.girlroll >= 3) {
        text('xx');
      }
      text(' ');
      if (s.serfsay >= 1) {
        t.serfdia = 2;
        html('<br><br>');
        include('SerfSay');
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc.girldo >= 4) {
      text('  ');
      if (s.girlroll <= 0) {
        text('xx');
      }
      text(' ');
      if (s.girlroll === 1) {
        text('xx');
      }
      text(' ');
      if (s.girlroll === 2) {
        text('xx');
      }
      text(' ');
      if (s.girlroll >= 3) {
        text('xx');
      }
      text(' ');
      if (s.serfsay >= 1) {
        t.serfdia = 3;
        html('<br><br>');
        include('SerfSay');
        text(' ');
      }
      text(' ');
    }
    text('   ');
  }
}
