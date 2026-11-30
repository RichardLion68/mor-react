// Migrated from Twine passage "QuestEngine" (tags: nobr).
import {
  action,
  audio,
  either,
  el,
  html,
  include,
  link,
  linkReplace,
  popup,
  random,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'QuestEngine', tags: ['nobr'] };

export default function p_QuestEngine() {
  include('TellCrew');
  text(' ');
  delete s.looted;
  text(' ');
  if (s.questgo === 1) {
    text(' ');
    if (s.disp_kym === 3) {
      text('  ');
      if (s.action3b === false) {
        html(
          " You're finally standing outside Grandwell house – a two-story stone building in the oldest parts of Ikaanos. The streets outside are quiet and calm – there's not much going on here right now. <br>" +
            '<br> You observe how swaths of ',
        );
        linkReplace(
          'Dungah moss',
          () => {
            html(
              ' Dungah moss <b>' +
                "(An invasive plant that's almost as much of a threat to Ikaanos as the monstrous jungle-roaming lizards outside.)</b>",
            );
          },
          true,
        );
        text(' covers a large portion of the roof. This place is in dire need of a renovation. ');
        if (t.lovhere === true) {
          html(
            '<br><br><strong>Lovisa:</strong> <em>' +
              'Grandwell… I remember that name. He used to visit my old master. Master Robert. He was a nice guy. Gave us girls gifts sometimes.</em>' +
              ' ',
          );
        } else {
          text(' ');
          if (t.genmerc !== undefined) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(" <em>This doesn’t feel safe. The roof might come fallin' down on us if we're not careful.</em> ");
          }
          text(' ');
        }
        text(' ');
        s.action3b = true;
        text(' ');
      }
      text(' ');
      if (s.action1b === true && s.action2b === false) {
        html(
          " It's never wrong to take an extra look around the house, just to be sure someone's home and that you've found the right place. You don't want to create an awkward situation if someone else than Mr. Grandwell would greet you when you entered the building. <br>" +
            "<br> There's a stone stairway leading down to a ",
        );
        linkReplace(
          'cellar door',
          () => {
            html(' cellar door <b>(Locked)</b>');
          },
          true,
        );
        html(' in one of the adjacent alleys. <br><br>');
        linkReplace(
          'Metal blinds',
          () => {
            html(" Metal blinds <b>(They're coated with dust - must have been shut for ages.)</b>");
          },
          true,
        );
        html(" cover all windows. You're unable to see the house's interior from outside. <br><br> Two wooden ");
        linkReplace(
          'trash bins',
          () => {
            html(
              ' trash bins <b>' +
                "(Empty - and they must have been empty for quite some time as they don't smell of garbage.)</b>",
            );
          },
          true,
        );
        text(' take up a wide space behind the house, next to a ');
        linkReplace(
          'kitchen entrance',
          () => {
            html(' kitchen entrance <b>(Locked)</b>');
          },
          true,
        );
        text('. ');
        if (t.gengirl !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          html(" <em>I wouldn't mind living in a place like this.</em>");
          s.saidgood = true;
          text(' ');
        }
        text(' ');
        s.action2b = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_kym === 4) {
      text(' ');
      if (s.picking !== true) {
        text(' ');
        if (s.action4b === false && s.action5b === false) {
          text(' ');
          s.dooropen1 = true;
          html(
            ' You decide to enter Grandwell house through the main door.  <br><br>' +
              " After giving the wooden planks a good knock, you push down the handle and realize that the door's unlocked and that you're able to step right into the foyer. <br>" +
              '<br>' +
              ' You’re struck by the smell of mildew as you enter the building, which greets you with an eerie silence. It’s like the house hasn’t been occupied for several decades. You stop for a moment and look around inside the large entrance hallway, just to get your bearings and see if you perceive some activity or notice any sounds from other people. But the building looks abandoned, despite some fancy decorations and pieces of expensive furniture standing here and there.  ',
          );
          if (t.gengirl !== undefined) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.gengirl, '_gengirl');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('This place is really ');
              if (t.genwill >= 40) {
                text('fucking');
              }
              text(' creepy!');
              if (s.saidgood === true) {
                text(" I take back what I said. I DON'T wanna live here.");
                delete s.saidgood;
              }
            });
          }
          text(' ');
          if (t.genmerc !== undefined) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(" <em>This doesn't feel right, boss.</em> ");
          }
          text(' ');
        }
        text(' ');
        if (s.action4b === true && s.action4 === false) {
          text(' ');
          s.pic = 8;
          text(' ');
          if (s.action5 === true) {
            show(s.crewword, '$crewword');
            text(
              " head down the wooden stairs to search through the rest of the building, after failing to find anything else that's interesting on the upper floor. ",
            );
          } else {
            text(' ');
            show(s.crewword, '$crewword');
            text(
              " decide to search through the ground floor first, hoping that the client is somewhere close by, so you can get rid of the heavy bag that's burying its strap deeper and deeper into your shoulder.  ",
            );
          }
          html('<br><br> You rummage through an almost-empty library, dominated by a pair of whiskey-soaked ');
          linkReplace(
            'armchairs',
            () => {
              html(
                ' armchairs <b>' +
                  "(Made from leather. Expensive furniture that tell of the owner's excessive wealth.)</b>",
              );
            },
            true,
          );
          text(', and peek into three ');
          linkReplace(
            'bedrooms',
            () => {
              html(' bedrooms <b>(Still fully furnished, contrary to the rest of the building.)</b>');
            },
            true,
          );
          html(
            ' that are devoid of life other than some bugs crawling lazily over the floor. <br><br>' +
              " There's also a locked cellar door leading down to the basement. <br><br>",
          );
          if (t.genmerc !== undefined) {
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(" <em>Completely empty. Strange. Didn't Mr. Kiduro know they'd moved?</em>");
          }
          text(' ');
          s.cellardoor = 0;
          text(' ');
          s.action4 = true;
          text(' ');
        }
        text(' ');
        if (s.action5b === true && s.action5 === false) {
          text(' ');
          s.softstair = true;
          text(' ');
          s.pic = 9;
          text(' ');
          if (s.action4 === true) {
            show(s.crewword, '$crewword');
            text(
              ' head upstairs after searching through the bottom floor and get a rather good view of the second story right away, as the southern half is just a balustrade-enclosed open space down to the foyer below.',
            );
          } else {
            show(s.crewword, '$crewword');
            text(
              " start with the second floor right away and head up through one of the wide stairways from the foyer. Half of the upper floor is just an enclosed balustrade, from where you're able to see the entrance hallway, so you get a rather good understanding of the second story's layout right away. ",
            );
          }
          html('<br><br> This level consists of an impressive corridor with five adjacent rooms - three empty ');
          linkReplace(
            'chambers',
            () => {
              html(
                ' chambers <b>' +
                  '(Except a couple of drawings nailed to the wall in the larger chamber. Made by a child.)</b>',
              );
            },
            true,
          );
          text(
            " and two smaller boudoirs with a view down to the house's back alley. Inside one of these rooms, a wooden desk, furnished with intricate ",
          );
          linkReplace(
            'tribal patterns',
            () => {
              html(' tribal patterns <b>(Obviously made by a first-wave carpenter.)</b>');
            },
            true,
          );
          html(
            ', holds several pieces of <b>Merchandise</b>' +
              ' - circuit boards, gold-plated electrical gear and other interesting items. They must be worth a small fortune! <br>' +
              '<br>',
          );
          s.action5 = true;
        }
        text(' ');
        if (s.action7b === false && s.action5b === true && s.action8b === true) {
          text(' ');
          if (t.genmerc !== undefined) {
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(" <em>Hey, if you're not taking this, I could make some use of it, boss.</em>");
          }
          text(' ');
        }
        text(' ');
        if (s.action7b === true && s.action8b === false && s.action10b === false) {
          text(' ');
          if (s.action7 === false) {
            text(
              " You decide to take the stuff lying on the wood desk. There's always a peddler at Redhaven market willing to buy dubiously acquired goods. ",
            );
            s.take = 1;
            html(
              '<br><br><strong> 6 units of Merchandise added to Inventory.<br> 5 C-boards added to Inventory.<br>' +
                ' 1 Gold added to Inventory. </strong> ',
            );
            s.swag += 6;
            text(' ');
            s.cboards += 5;
            text(' ');
            s.gold += 1;
            text(' ');
            if (s.merc1state >= 1) {
              html('<br><br>');
              el('b', {}, () => {
                show(s.merc1, '$merc1');
                text(':');
              });
              html(" <em>Ah, well, I hope you'll buy me a beer after we're done with this.</em>");
            }
            text(' ');
          } else {
            text(" You decide to leave the stuff – it'll probably be too heavy to carry anyway. ");
            if (s.merc1state >= 1) {
              html("<br><br><b>You:</b> <em>It's all yours!</em><br><br>");
              el('b', {}, () => {
                show(s.merc1, '$merc1');
                text(':');
              });
              html(' <em>Generous of you, boss! Thanks!</em><br><br>');
              el('b', {}, () => {
                el('em', {}, () => {
                  show(s.merc1s, '$merc1s');
                  text(
                    ' morale is temporarily raised! Your mercenary will perform better during his next combat (+3%).',
                  );
                });
              });
              text(' ');
            }
            text(' ');
          }
          text(' ');
          s.action10b = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.picking === true) {
        text(' ');
        s.skillroll = random(8, 125);
        text(' ');
        s.chance = s.masterstealth;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        if (s.masterdex >= 70) {
          s.chance += 10;
        }
        text(' ');
        if (s.cellardoor === 1) {
          html(
            " You're standing in front of a cellar door. <br><br>" +
              " There's a small squelch or coughing sound coming from below. It's impossible to know if it's a human or an animal. You should probably take a closer look on what's causing that strange noise. <br>" +
              '<br> The lock is relatively easy to pick <strong>(level 1)</strong>. ',
          );
          t.door = true;
          text(' ');
        }
        text(' ');
        if (s.cellardoor >= 2 && s.cellardoor <= 4) {
          html(' You try to pick the lock! <br><br>');
          t.door = true;
          if (s.chance >= 1) {
            text(' ');
            t.stealth = true;
            text(' ');
            include('Success');
            html('<br><br>');
            s.lock = true;
            text(' The door swings open and you observe an old staircase leading down toward the cellar. ');
            t.open = true;
            s.masterstealth += 1;
            html('<br><br> Your <strong>Stealth</strong> skill has increased by one point! ');
            if (t.gengirl !== undefined) {
              html('<br><br>');
              el('strong', {}, () => {
                show(t.gengirl, '_gengirl');
                text(':');
              });
              html(" <em>Nice! Good job. (Whisper) Do you think someone's down there?</em> ");
            }
            text(' ');
            s.cellardoor = 10;
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            t.stealth = true;
            text(' ');
            include('Fail');
            text('  ');
          }
          text(' ');
        }
        text(' ');
        if (s.cellardoor >= 5 && s.cellardoor !== 10) {
          t.soldiers = true;
          t.door = true;
          s.crash = true;
          html(
            '<div class="red">' +
              'Suddenly, the cellar door bursts open with a violent crash as a group of men storms through, nearly knocking you off your feet.</div>' +
              '<br><br>' +
              ' A surge of adrenaline shoots through your body as one of the intruders aims a 9mm pistol directly at you. His companions spread out behind him, their expressions leaving little doubt about their intentions. <br>' +
              '<br><strong>Armed man:</strong> ',
          );
          el('em', {}, () => {
            text('Drop your weapons! NOW! And hand over that fucking bag! ');
            if (t.gengirl !== undefined) {
              text("You too, sweetheart! Don't even think about trying anything!");
            }
          });
          text(' ');
          if (t.anselhere === true) {
            html(
              '<br><br>' +
                ' Ansel freezes for a second, his eyes darting between the pistol and the other men. He slowly raises his hands, forcing a crooked grin. <br>' +
                '<br><strong>Ansel:</strong> <em>' +
                "Whoa, easy there, brother. No need to get all worked up! We're just making a delivery, for fuck's sake. You want the bag? Fine! Just keep that fucking thing pointed somewhere else, yeah?</em>" +
                '<br><br> He glances at you, his grin slowly fading away. <br><br><strong>Ansel:</strong> <em>' +
                'Shit, brother. I knew this job sounded too fucking easy.</em> ',
            );
          }
          text(' ');
          s.action1 = false;
          text(' ');
          s.action1b = false;
          text(' ');
          s.action2 = false;
          text(' ');
          s.action2b = false;
          text(' ');
          s.action3 = false;
          text(' ');
          s.action3b = false;
          text(' ');
          s.action4 = false;
          text(' ');
          s.action4b = false;
          text(' ');
          s.action5 = false;
          text(' ');
          s.action5b = false;
          text(' ');
          s.action6 = false;
          text(' ');
          s.action6b = false;
          text(' ');
          s.action7 = false;
          text(' ');
          s.action7b = false;
          text(' ');
          s.action7c = false;
          text(' ');
          s.action7d = false;
          text(' ');
          s.action8 = false;
          text(' ');
          s.action8b = false;
          text(' ');
          s.action9 = false;
          text(' ');
          s.action9b = false;
          text(' ');
          s.action10 = false;
          text(' ');
          s.action10b = false;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 2) {
        text(' ');
        if (s.adpos2 === 0) {
          text(' ');
          s.softstair = true;
          html(
            ' You walk down the dwindling stone stairway and enter an old corridor that circles around a group of rooms. <br>' +
              '<br> You see a metal door right in front of you, leading in to some form of cell. <br><br>' +
              " There's a larger door up ahead. <br><br>",
          );
          if (s.action15 !== true) {
            html(
              ' You spot an old shotgun standing in a corner to your right. <br><br><em>' +
                'The coughing noise has grown silent.</em> ',
            );
          } else {
            text(' ');
            s.take = 1;
            html(' <strong>Shotgun (+4 Shells) added to Inventory!</strong> ');
            s.ownshotgun += 1;
            text(' ');
            s.a12g += 4;
            text(' ');
          }
          text('    ');
        }
        text(' ');
        if (s.adpos2 === 2) {
          html(
            " You're standing inside an empty cell.  <br><br>" +
              " There's only a wooden bucket and some old loincloth in here. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 3) {
        html(
          " You're not able to take more than twelve steps further into the corridor before a gang of armed hoodlums storm out from the door you were about to investigate!   <br>" +
            '<br>' +
            'You feel the rush of adrenaline seeing one of them pointing a 9mm pistol at you. The guardsman shouts out: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text('Throw down your weapons, and hand over that bag! ');
          if (t.gengirl !== undefined) {
            html(
              'You too, little lady! Get down on your knees.  <br><br>' +
                ' I think the boss will appreciate what we found, hey, boys? <em> <br><br> <strong>Punk:</strong>' +
                ' </em>Please, let me take her first!<em> <br><br> <strong>Guardsman:</strong> </em>' +
                'Shut up, Johnny. <br><br> Now, what did I say? Throw your weapons! <em> </em>',
            );
          }
        });
        text(' ');
        s.action1 = false;
        text(' ');
        s.action1b = false;
        text(' ');
        s.action2 = false;
        text(' ');
        s.action2b = false;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action3b = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action4b = false;
        text(' ');
        s.action5 = false;
        text(' ');
        s.action5b = false;
        text(' ');
        s.action6 = false;
        text(' ');
        s.action6b = false;
        text(' ');
        s.action7 = false;
        text(' ');
        s.action7b = false;
        text(' ');
        s.action7c = false;
        text(' ');
        s.action7d = false;
        text(' ');
        s.action8 = false;
        text(' ');
        s.action8b = false;
        text(' ');
        s.action9 = false;
        text(' ');
        s.action9b = false;
        text(' ');
        s.action10 = false;
        text(' ');
        s.action10b = false;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.disp_kym === 5) {
      text(' ');
      if (s.action1 === true && s.action1b === false) {
        html(
          " Certain that you have nothing to do with this – it's probably just the Skyguard militia looking for squatters - you head for the sound of running boots, eager to confront this unexpected turn of events. <br>" +
            '<br>',
        );
        if (s.merc1state >= 1) {
          el('b', {}, () => {
            show(s.merc1, '$merc1');
          });
          html(' <em>I don’t like this! Be careful!</em><br><br>');
        }
        html(
          " You catch them in the hallway; three heavily armed men, carrying a varying sortie of rifles and armor. It's not the Skyguard. These are mercenaries. <br>" +
            '<br> You try to sound as relaxed and casual as you possibly can: <br><br><em>' +
            "Hey, what's this all about? You're Mr. Grandwell's guys? I have a delivery, from Mr. Kiduro. I was about to leave. I was starting to think this was the wrong house.</em>" +
            "<br><br> One of the mercenaries looks at you, like he's just found a treasure: <br><br>",
        );
        el('em', {}, () => {
          text("Ah, Mr. Kidiro's envoy");
          if (s.crew >= 1) {
            text('s');
          }
          text('. Just the ');
          if (s.crew <= 0) {
            text('person');
          } else {
            text('little troop');
          }
          text(' I was expecting! Throw your fucking weapons and get down on the floor! Now! ');
          if (s.crew >= 2) {
            text('All of you!');
          }
        });
        text(' ');
        s.action1b = true;
        text(' ');
      }
      text(' ');
      if (s.action2 === true && s.action2b === false) {
        text(' ');
        s.action2b = true;
        text(' ');
      }
      text(' ');
      if (s.action3 === false && s.action4 === false) {
        text(' ');
        if (s.action1 === true || s.action2 === true) {
          text(' ');
          if (s.action1 === true) {
            text(' ');
          }
          text(' ');
          if (s.action2 === true) {
            text(' ');
            if (s.crew >= 1) {
              html('<b>You:</b> <em>Shit, hide. This is bad! Really, fucking bad!</em><br><br>');
            }
            text(" You throw yourself behind a large curtain and hope they'll think the building is empty. ");
            s.hide = true;
            text('  ');
            if (s.crew >= 1) {
              html("The fact that you're travelling with companions adds a penalty to your <b>Stealth</b> roll.");
            }
            html('<br><br>');
            t.stealth = true;
            s.chance = random(-2, -17);
            if (s.crew >= 1) {
              s.chance -= 10;
            }
            include('Fail');
            html(
              '<br><br>' +
                " Thirty seconds. That's all it takes for the crew to search through the entire house, and they do it meticulously enough not to miss anything, including you",
            );
            if (s.crew >= 1) {
              text(' and your companions');
            }
            html('! <br><br><b>Mercenary:</b> <em>Get out from there! Throw your weapons. Now!</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action3 === true && s.combat !== 9 && s.action5 === false && s.action7 === false && s.action6 === false) {
        text(' ');
        t.surr = true;
        html(
          ' <strong>You:</strong> <em>' +
            "Alright, I surrender! I don't want any trouble, okay? I'm just an envoy for Mr. Kiduro. I'm supposed to deliver this bag to Mr. Grandwell. That's all!</em>" +
            '<br><br><strong>Guardsman:</strong> <em>' +
            "(Laughs) Well, ain't that convenient! You're exactly the bastard we've been waiting for. And here I thought we'd have to beat a few answers out of you. Thanks for saving us the trouble!</em>" +
            '<br><br>' +
            ' The guardsman roughly snatches the leather satchel from your hands, giving it a quick inspection before turning toward his companions. <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text("Alright, we've got what we came for! Now let's throw ");
          if (s.crew >= 1) {
            text('these fools');
          } else {
            text('this fool');
          }
          text(' in the cell. Move it!');
        });
        html('<br><br>');
        if (s.crew <= 0) {
          text("You're");
        } else {
          show(s.crewword, '$crewword');
          text(' are');
        }
        text(
          ' swiftly disarmed, stripped of any chance to resist, and subjected to a humiliating search before being forced ',
        );
        if (s.adpos === 3) {
          html(
            'into an adjoining basement chamber. One of the guards gives you a final shove before slamming the heavy door shut. A metallic clank follows as the lock slides into place from the outside. <br>' +
              '<br>',
          );
        } else {
          text('toward the cellar entrance, with the cold barrel of a pistol pressed threateningly against your ');
          if (s.crew >= 1) {
            text('backs');
          } else {
            text('back');
          }
          html(
            '. Any hesitation earns a rough shove or an angry command to keep moving. <br><br>' +
              " You're marched down a narrow stairway, pushed through a reinforced metal door, and hurried along a dimly lit corridor. The ordeal finally ends when one of the guards throws you into a gloomy stone chamber, its heavy door slamming shut behind you.",
          );
        }
        text(' ');
        s.adpos = 0;
        text(' ');
      }
      text(' ');
      if (s.action4 === true) {
        text(' ');
        include('DiceRolls');
        text(' ');
        s.chance = s.masterstealth;
        text(' ');
        if (s.masterdex >= 40) {
          s.chance += 15;
        }
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance += 18;
        text(' ');
        if (s.hide === true) {
          text(
            " While trying to act normal and relaxed, you make a sudden grab at the curtain, pulling it down over, and temporarily blinding the mercenary who's shouting at you. After slipping away from the terrifying stand-off, you run out of the room and head for the closest exit! ",
          );
        } else {
          text(
            ' You try to act cool and relaxed, holding your hands where everyone can see them, while speaking calming, affirmative words. Suddenly, you bolt sideways and make a run for the closest exit! ',
          );
        }
        html('<br><br>');
        s.chance = random(15, 26);
        s.skillroll = random(12, 22);
        if (s.chance >= 1) {
          text(' ');
          t.dex = true;
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              " The heavily armed men are no match for your dexterous exhibition – you're out on the street before they even knew what happened. ",
          );
          if (s.crew >= 1) {
            text('Fortunately, the same goes for your companion');
            if (s.crew >= 2) {
              text('s');
            }
            text('!');
          }
          s.evaded = true;
          html('<br><br>');
        } else {
          text(' ');
          t.dex = true;
          text(' ');
          include('Fail');
          html('<br><br>');
          show(s.crewword, '$crewword');
          text(
            ' are too slow, and the bandits succeed in blocking your way out! They raise their weapons, and you have no other option than to fight your way free! ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.action3 === true && s.action5 === false) {
        html(
          " You find yourself in a rather fucked-up state – you're now a prisoner to a rag-tag gang of hoodlums, locked inside a small room sufficiently deep underneath the ground to squelch any cries for help. <br>" +
            '<br>',
        );
        if (t.gengirl !== undefined && t.surr !== true) {
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          html(
            ' <em>' +
              "Please, you gotta get us outta here. Think what they might do to me if we're stuck here for too long!</em>",
          );
        }
        text(' ');
        s.specom = 1;
        text(' ');
        s.activeweapon = 'fists';
        text(' ');
        delete s.kymsatchel;
        text(' ');
        addhours(2);
        text(' ');
        s.daycount += 20;
        text(' ');
      }
      text(' ');
      if (s.action3 === true && s.action5 === true && s.action5b === false) {
        text(
          " You're inside a room that's nothing more than a glorified closet, 15 by 15 feet big. The floor is just a poorly reinforced concrete slab, but the walls are of a different kind – perfectly squared granite blocks, ",
        );
        linkReplace(
          'placed by skilled masons',
          () => {
            text(' placed by skilled masons ');
            el('b', {}, () => {
              text('(This must be a pre-');
              action('severance', () => {
                s.history = 2;
                popup('History');
              });
              text(' house, over 250 years old.)');
            });
          },
          true,
        );
        html(
          ' several centuries ago.  <br><br>' +
            " You're able to perceive your surroundings as a couple of beams of light slip through two glass blocks that act as ",
        );
        linkReplace(
          'small windows',
          () => {
            html(' small windows <b>(Too tight to crawl through.)</b>');
          },
          true,
        );
        html(
          " just a foot underneath the ceiling. There's also a large window, barred with metal rods, leading out to a blocked service tunnel of some sort. <br>" +
            '<br>' +
            " You can hear a man snarling and coughing outside the door. They've obviously left a guard, making all attempts at breaking out unnoticed impossible.  ",
        );
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>Aww… Damn. We're gonna rot in here if we don't do anything.</em> ");
        }
        text(' ');
        s.action5b = true;
        text(' ');
      }
      text(' ');
      if (s.action3 === true && s.action5 === true && s.action === 1) {
        text(' ');
        if (s.action11b === false) {
          html(
            " You decide to get the guard's attention, hoping to coax some useful information out of him about your predicament and why you're being held prisoner. <br>" +
              '<br><strong>You:</strong> ',
          );
          el('em', {}, () => {
            text("Hey! You out there! Listen, I'm innocent! I haven't done anything wrong. Why don't you just let ");
            if (s.crew >= 1) {
              text('us');
            } else {
              text('me');
            }
            text(" go? What's the point of keeping ");
            if (s.crew >= 1) {
              text('us');
            } else {
              text('me');
            }
            text(' locked up in here?');
          });
          html(
            '<br><br>' +
              ' A dry, scornful chuckle echoes from the other side of the door. Judging by his raspy voice, the guard sounds like an older man, probably someone assigned to the relatively undemanding task of watching over prisoners rather than getting his hands dirty elsewhere. <br>' +
              '<br><strong>Guard:</strong> <em>' +
              "(Chuckles) Innocent, eh? That's what they all say, son. Hate to break it to you, but I reckon you're in for a mighty long stay. Can't say I envy your situation, either. Now, if you behave yourself and keep that mouth shut, I might even see about getting you fed more than once a day. How's that sound? So do us both a favor and quit your yapping, alright?</em>" +
              ' ',
          );
          if (t.lovhere === true || t.rebhere === true || t.amelhere === true || t.junohere === true) {
            html(
              '<br><br>' +
                " (Points toward one of your Followers) By the way, that girl of yours? Boss's coming to fetch her soon. It'll be in a couple of days, but we've searched long and hard for some real entertainment, and that's a fine price. Yes indeed!<em>" +
                '</em>',
            );
          }
          text(' ');
        } else {
          html(
            ' You tap on the door again, attempting to get attention from the guard outside. <br><br><b>' +
              'Guard:</b> <em>What is it? Didn’t I tell you to shut up?</em> ',
          );
        }
        text(' ');
        s.action11b = true;
        text(' ');
      }
      text(' ');
      if (s.action3 === true && s.action5 === true && s.action === 2) {
        html(
          ' Making noise and causing a disturbance might be a good way to either get yourself free, or killed. In either way, both alternatives are better than rotting down here. <br>' +
            '<div class="tex10px"><br></div>' +
            " You begin to hammer the metal door, yelling, screaming, and taunting the guard outside. At first, the old bandit doesn’t respond. But after a couple of minutes of continued insults directed at the man's impotence and ugliness, he starts to lose his patience. <br>" +
            '<div class="tex10px"><br></div>' +
            ' A comment about his body odor is all it takes to make the guard snap - he unlocks the metal door with a jerk and rushes into the room, armed with a 9mm pistol. <br>' +
            '<div class="tex10px"><br></div><b>Guard: </b>',
        );
        el('em', {}, () => {
          text(' ');
          if (s.crew >= 1 && t.gengirl !== undefined) {
            text(
              "I'm gonna teach you a fucking lesson. You're going to lie in a pool of yer' own blood while I rape the girl right in front of you, asshole!",
            );
          } else {
            text(
              "It's time for a first fucking lesson in humility! You'll have a really rough time down here with me, asshole! You don't know who yer' messing with! ",
            );
          }
        });
        html(
          '<br><div class="tex10px"><br></div>' +
            ' You have one chance to grab his pistol and gain the upper advantage. Failure will likely lead to an inevitable and painful death. ',
        );
      }
      text(' ');
      if (s.action === 4) {
        text(' ');
        s.chance = 34;
        text(' ');
        t.strength = true;
        text(' ');
        include('Success');
        html(
          '<br><div class="tex10px"><br></div>' +
            " You manage to launch forward and snatch the guard's pistol right out of his hand.  ",
        );
        s.take = 1;
        html(
          '<br><div class="tex10px"><br></div>' +
            ' The old coot looks surprised but quickly regains his ability to act as he pulls a combat knife out of his boot, ready to defend the last years of his life with all means possible. ',
        );
        t.showpist = true;
        text(' ');
        s.ownpistol += 1;
        s.a9mm += 8;
        text(' ');
      }
      text(' ');
      if (s.action3 === true && s.action5 === true && s.action === 3) {
        html(' <b>You:</b> ');
        el('em', {}, () => {
          text(
            "Hey, be reasonable, do you really wanna sit here all day? Week after week? Let's make a deal. I'll give you enough cash to live out the rest of your life with booze and young girls down on all fours in front of you. What do you say? Just let ",
          );
          if (s.crew >= 1) {
            text('us');
          } else {
            text('me');
          }
          text(' go! ');
        });
        html('<br><br>');
        if (t.gengirl !== undefined) {
          el('b', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('(Whisper) Please, ');
            show(s.callname, '$callname');
            text(', you gotta save me from this!');
          });
        }
        text(' ');
        s.chance -= 16;
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html(
          '<br><br><b>Guard:</b> <em>' +
            "I bet you've got nothing else on you than what we've taken already. Don’t sweat it! You're in here for a very, very long time. (Laughs) Your disobedience just cost you your meal for today!</em>" +
            '   ',
        );
      }
      text('  ');
    }
    text(' ');
    if (s.disp_kym === 6) {
      text(' ');
      if (s.evaded === true) {
        text(' ');
        show(s.crewword, '$crewword');
        html(
          " reach Academy Square after another minute of hurried walking. You've either lost your followers, or they're wise enough not to rush out into a public square, risking a confrontation with Skyguard police forces. There's nothing more you can do now, other than head back to <em>" +
            'Kymanto Hall</em> and report the incident.  ',
        );
      } else {
        html(
          " You've managed to fight yourself free from the clutches of an unknown enemy and can leave the house without confronting any further threats. <br>" +
            '<br>',
        );
        show(s.crewword, '$crewword');
        html(
          " spend a couple of minutes searching through the building, but can't find any valuable clues that might point to the whereabouts of Mr. Grandwell. Everything is just eerily silent and empty. <br>" +
            '<br>' +
            ' But this ordeal has gotten way out of hand and exploded into something far more serious than just a delivery mission. <br>' +
            '<br>You must head back to <em>Kymanto Hall</em> and report the incident to Mr. Derwin right away! ',
        );
      }
      text(' ');
      delete s.specom;
      text(' ');
    }
    text(' ');
    if (s.disp_kym === 7) {
      html(
        ' You ask the receptionist for Mr. Derwin, who arrives just a minute later, carrying the same overly confident smile as before. <br>' +
          '<div class="smalltex"><br></div><b>Derwin:</b> <em>' +
          'My friend! You’re back. Was Mr. Grandwell pleased with the content?</em><br><div class="smalltex">' +
          '<br></div><b>You:</b> <em>Things took… an unexpected turn.</em><br><div class="smalltex"><br></div>' +
          ' You recount to Mr. Derwin about the horrifying events that took place at Grandwell house, ',
      );
      if (s.kymsatchel === true) {
        text('but that you managed to get away with your life and honor intact');
      } else {
        text(
          'and that your assailants defeated you and took the satchel you were supposed to deliver to Mr. Grandwell',
        );
      }
      html(
        '. Your employer looks more and more troubled as your story unfolds, and he speaks in a completely different tone once your briefing is over: <br>' +
          '<div class="smalltex"><br></div><em>' +
          'Fuck. This is not good. They’ve fooled us. Alright. Here’s your pay. If you need any more work, check back with me in a couple of days, okay?</em>' +
          '<br><br>',
      );
      t.reward = 400;
      t.credgain = 65;
      include('MissionComp');
      text(' ');
      s.disp_kym = 8;
      text(' ');
      s.power_kym -= 1;
      text(' ');
      s.action2 = false;
      text(' ');
      s.action10 = false;
      text(' ');
      delete s.hide;
      text(' ');
      delete s.evaded;
      text(' ');
      delete s.kymsatchel;
      text(' ');
      s.wait_kym = true;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 2) {
    text(' ');
    if (s.quest1 >= 8) {
      html(" You enter the warehouse currently occupied by The Headkiller's Crew. <br><br>");
      t.ran = random(1, 4);
      html('<strong>Freebooter:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Yeah? What do you want?');
        }
        text(' ');
        if (t.ran === 2) {
          text('Did you forget something?');
        }
        text(' ');
        if (t.ran === 3) {
          text("What is it? We said we wouldn't touch that fat pig anymore.");
        }
        text(' ');
        if (t.ran === 4) {
          text('What the hell do you want? ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.quest1 === 3) {
      text(' ');
      if (s.action2b === false) {
        text(
          " You're looking at an old brick warehouse. It seems abandoned but stands on a relatively busy street - a group of children are playing in the alley beside the house, and a small crowd of workers gather around a noodle stand 50 yards away.  ",
        );
        if (t.gengirl !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(': ');
          });
          text('  ');
          if (t.gengirlid === 2) {
            html(" <em>We better watch out. There's something wrong about this place.</em> ");
          } else {
            html(
              ' <em>' +
                "Mmm… That smells so delicious. We should catch something to eat once we've conversed with the freebooters.</em>" +
                ' ',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action2b === true) {
        html(
          ' You decide to survey the building before entering it.<br><br>' +
            " The children are playing with marbles right next to a reddish brick wall, built in the pre-severance style common during Ikaanos' first century.  ",
        );
        linkReplace(
          "One of the older boys looks up at you like a wolf-pack leader, ready to defend his younger kin if you'd try anything unpleasant.",
          () => {
            html(
              ' <b>' +
                '(The twelve-year-old kid tells you that a "Jacko" and his friends call the warehouse their home.)</b>',
            );
          },
          true,
        );
        html(
          '<br><br>' +
            ' The backyard connects to a cluster of similar crumbling brick houses that no longer serve as housing units; instead, local companies and syndicates use them for storage and slave quarters.  <br>' +
            '<br> The warehouse has a ',
        );
        linkReplace(
          'backdoor',
          () => {
            html(
              ' backdoor <b>' +
                "(Booby-trapped! If I open this door, an alarm or detonator might go off. It's probably best to enter through the main door.)</b>",
            );
          },
          true,
        );
        text(' leading out on a parapet that probably acted as a loading dock when this building was in use. ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest1 === 4) {
      text(' ');
      show(s.crewword, '$crewword');
      text(
        " turn left under a staircase leading up to the second story and enter the building through a rusty sliding door that's surprisingly silent when ",
      );
      if (s.crew <= 0) {
        text('you push it open');
      } else {
        if (s.crew <= 1) {
          text('your soldier pushes it open for you');
        } else {
          text('one of your soldiers pushes it open');
        }
      }
      html(
        '. <br><br>' +
          " One large room dominates the entire ground floor. The building must have been an old garage of some sort, and not initially used as a warehouse. In one corner, occupying a group of worn sofas, you spot three men involved in a relaxed camaraderie, playing cards, drinking beer and laughing at each other's jokes.<br>" +
          '<br>' +
          ' However, your unexpected entry transforms the cheerfulness into outright hostility – one of the men jumps up, pulls a pistol from underneath a table and yells out: <br>' +
          '<br><b>Freebooter:</b> ',
      );
      el('em', {}, () => {
        if (s.crew <= 1) {
          text('And who the fuck are you, asshole?');
        } else {
          text('Hey guys, who the fuck are you? This place is our turf.');
        }
      });
      text(' ');
    }
    text(' ');
    if (s.quest1 === 5) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.masterwill >= 50) {
        s.chance += 5;
      }
      text(' ');
      if (s.credit >= 500) {
        s.chance += 15;
      }
      text(' ');
      if (s.credit >= 1500) {
        s.chance += 25;
      }
      text(' ');
      if (s.mcpower >= 5) {
        s.chance += 25;
      }
      text(' ');
      if (s.crew >= 1) {
        s.chance += 10;
      }
      text(' ');
      if (s.crew >= 2) {
        s.chance += 10;
      }
      text(' ');
      if (s.crew >= 4) {
        s.chance += 40;
      }
      text(' ');
      if (s.days <= 3 || s.diff <= 1) {
        s.chance += 20;
      }
      text(' ');
      if (s.action3b === false) {
        html(' You look straight at the gunman and speak out in a confident tone: <br><br>');
        el('em', {}, () => {
          text('Take it easy! ');
          if (s.crew <= 0) {
            text('I');
          } else {
            text('We');
          }
          text(' just happen to live close by. Nice little place you got here.');
        });
        html(
          '<br><br> The freebooter gives you a wry smile and responds: <br><br><em>' +
            "Yeah, it's our place alright. So, what's your business here?</em> ",
        );
      }
      text(' ');
      if (s.action3 === true) {
        html(
          ' You ask the freebooter, sounding both relaxed and casual: <br><br><em>' +
            'Who are you? Who do you work for?</em><br><br>',
        );
        t.mani = true;
        include('Success');
        html('<br><br> The man lowers his gun and gestures toward his comrades: <br><br>');
        el('em', {}, () => {
          text("Ehh… We're on our own. I'm Jackson, and these are my boys. We give ");
          linkReplace(
            "freebooter's holding",
            () => {
              html(" freebooter's holding <b>(A bribe, paid by squatters to be left alone by local police.)</b>");
            },
            true,
          );
          text(' to the Skyguard so no one bothers us here. Why the fucking questions?');
        });
        text(' ');
        if (t.anselhere === true) {
          html(
            '<br><br> Suddenly, the man looks up at Ansel. <br><br><em>' +
              "Oww… And I see you've teamed up with Mr. Motte here. A nice guy. As long as you don’t show him your gold (laughter).</em>" +
              '<br><br><strong>Ansel:</strong> ',
          );
          el('em', {}, () => {
            text('Shut up, Jacko! (Long Pause) Hey, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(', I have nothing to do with these guys, okay?');
          });
          text(' ');
        }
        text(' ');
        s.action3 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest1 === 6 && s.chance >= 1) {
      html(
        ' <b>You:</b> <em>' +
          "There's something we have to discuss. You're not gonna bother Abbot Roo anymore. Is that understood? He's under our protection and we'll liquidate your sorry bunch of goons if you so much as enter Redhaven again.</em>" +
          '<br><br>',
      );
      if (t.genmerc !== undefined) {
        text(' ');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(': ');
        });
        text('  ');
        if (t.gengirlid === 2) {
          text(' ');
          el('em', {}, () => {
            text('Yeah. Guys, ');
            show(s.pcFirstName, '$pcFirstName');
            text(' is really, fucking serious. Don’t make him angry.');
          });
          text(' ');
        } else {
          html(" <em>Yeah, don't force us to smoke you out from this place, okay?</em> ");
        }
        html('<br><br>');
      }
      text(' ');
      t.mani = true;
      text(' ');
      include('Success');
      html(
        '<br><br><b>Freebooter:</b> <em>' +
          "Eh. Okay, I didn’t know the old fox was so fucking popular. You can have him. We're done with that dude.</em>" +
          '<br><br>' +
          ' Another freebooter, a man in his 30s casually holding a sledgehammer in his hands, raises from the couch and says: <br>' +
          '<br><em>' +
          "But you better watch it if you intend in makin' business with that old fucker. Do you know what he did to us?</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.quest1 === 7) {
      text(' ');
      if (s.action4 === true) {
        html(' <b>You:</b> <em>Haha, no. Please, enlighten me.</em>');
        t.piccy = true;
        html(
          '<br><br><b>Sledger:</b> <em>' +
            "That asshole fooled us on a delivery mission to Celior and left us for dead. And if that wasn't enough, he also took my sister and had his fun with her before sellin' her off to a slave agent. We don’t know where she is now. We've looked everywhere but I suspect she's left the city.<br>" +
            '<br>' +
            " He just laughed at me when I asked him. That's why we've been dealin' with that sorry ass – we wanted to get my sister back. </em>" +
            '<br><br><strong>You:</strong> <em>(Thoughtful voice) Ah. I see…</em><br><br>' +
            ' The sledger turns toward his friends and says: <br><br><em>' +
            "Alright guys, let's get outta here. The fun's over. And yeah, we'll leave your little pet alone. For now.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.action5 === true) {
        html(
          ' <b>You:</b> <em>I don’t fucking care! Now, are we clear about what I just said?</em><br><br><b>' +
            'Sledger:</b> <em>Alright, never mind, asshole! You go and have your fun with him!</em> ',
        );
      }
      html(
        '<br><br><strong><em>' +
          " You have successfully induced Headkiller's Crew with fear. They will stay away from Abbot Roo from now on but remain a faction in Westside until you or someone else wipes them out.</em>" +
          '</strong><br><br>',
      );
      t.questname = 'The Indentured Sister';
      include('QuestStart');
      text(' ');
      s.quest_head = 1;
      text(' ');
      s.disp_hk = 1;
      text(' ');
    }
    text(' ');
    if (s.quest1 === 6 && s.chance <= 0) {
      html(
        ' <b>You:</b> <em>' +
          "I've heard you've been messing with Abbot Roo. He's my neighbor, and you will leave him alone from now on, is that understood?</em>" +
          '<br><br>',
      );
      t.mani = true;
      include('Fail');
      html(
        '<br><br> You sound too uncertain and fail to induce the bandits with fear! <br><br><b>' +
          'Freebooter:</b> <em>' +
          '(Laughter) Looks like we need to send that old coot a message, written in your blood!</em><br><br>' +
          ' The bandits, overconfident about fighting in their home turf, pulls out a variety of melee weapons and charge toward you! ',
      );
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 3) {
    text(' ');
    if (s.disp_kym >= 8 && s.disp_kym <= 10) {
      text(' ');
      if (s.action === 0) {
        text(
          ' You walk up to the two guards next to the entrance counter. One of them is the same woman from last time you were here but a skinny civilian-looking guy has replaced her previous partner. ',
        );
      }
      text(' ');
      if (s.action === 1) {
        text(' ');
        s.woman = true;
        html(
          ' You walk up toward the counter and smile at the woman standing beside it: <br><br><em>' +
            "Hello. So, we're in the same team now I reckon? I hope guard duty can be more enthralling than standing behind a counter all day. </em>" +
            '<br><br>' +
            " The woman looks at you with a certainty that tells she's not a mattress for Kymanto's male guards. Unless she chooses to. <br>" +
            '<br><em>' +
            "(Laughter) Yeah. We get our share of action. There's never a boring day. Dealin' with lots of bandits and stupid guys who think they're something.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.action === 3) {
        html(
          ' <strong>You: </strong><em>' +
            "But they must have put you here for a reason. I mean, come on, you're the most beautiful woman I've seen in ages. No wonder they want you on their front page.</em>" +
            '<br><br> The woman snarls and looks at you with distaste.  <br><br><em>' +
            "Haha, you know how often I hear guys sayin' that? You tryin' to get inside my pants? Admit it.</em> ",
        );
      }
      text(' ');
      if (s.action === 4) {
        text(' ');
        if (s.action3b === true) {
          html(
            ' <strong>You: </strong><em>' +
              " Well, you can't blame a guy for tryin'. We're only animals, aren’t we? Let me show you where I live, when you're done here. I'll make it a really special experience for you. </em>" +
              ' ',
          );
        } else {
          html(
            ' <strong>You: </strong><em>' +
              " After I'm done here… done talkin' to the big guys… you wanna come home with me? I promise I'll offer you a really… refreshing experience.</em>" +
              ' ',
          );
        }
        html('<br><br><strong>Tribal woman: </strong> ');
        el('em', {}, () => {
          text("Nah. Don’t think so. I have enough hilts walkin' around here to satisfy me whenever I feel the need.");
          if (s.masterage >= 40) {
            text(" Besides, you're too old. I prefer guys without gray hair.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.action === 2 && s.action5b === false) {
        text(' ');
        if (s.action4b === true) {
          html(' <strong>You: </strong>');
          el('em', {}, () => {
            text("It's your loss. ");
            if (s.masterage >= 40) {
              text("My gray hair is just a sign I've fucked many girls.");
            }
            text(" Anyway, I wanna speak to Mr. Derwin. Immediately. It's important.");
          });
          text(' ');
        } else {
          text(' ');
          if (s.action3b === true) {
            html(
              ' <strong>You: </strong><em>' +
                'No, that was not my intention. I wanna speak to Mr. Derwin. Is he here?</em> ',
            );
          } else {
            html(" <strong>You: </strong><em>I want a word with Mr. Derwin. Is he here? It's important.</em> ");
          }
          text(' ');
        }
        html(
          '<br><br><strong>Tribal woman: </strong><em>' +
            "Yeah, he's here. And he wants a word with you too from last I heard. Wait a sec, I'll fetch him.</em>" +
            '<br><br>' +
            ' The female guard returns after less than two minutes, accompanied by Mr. Derwin. They walk out from behind the same mysterious curtain as last time. Mr. Derwin greets you with his usual, broad smile: ',
        );
        delete s.woman;
        s.derwin = true;
        html('<br><br><em>Welcome back my friend! How can I help you?  </em>');
      }
      text(' ');
      if (s.action === 2 && s.action5b === true) {
        html(
          ' <strong>You: </strong><em>Got any updates on that mess I barely escaped with my life?</em><br><br>' +
            ' Mr. Derwin looks at you apologetically: <br><br><em>Yeah… Sorry about that. Again. Ehm… <br>' +
            '<div class="tex8px"><br></div>' +
            "We've made some discoveries… A body. Mauled beyond recognition. And Mr. Grandwell's little league of followers have mysteriously vanished. </em>" +
            ' ',
        );
      }
      text(' ');
      if (s.action === 6) {
        text(' ');
        if (s.action5b !== true) {
          html(' <strong>You: </strong><em>I have some time to spare. You got any more work for me?</em> ');
        } else {
          html(
            ' <strong>You: </strong><em>' +
              "Sounds really fuckin' bad. Well, I'm here to help. Got any more work for me?</em> ",
          );
        }
        html(
          '<br><br><strong>Derwin: </strong><em>' +
            "Yeah, things are heating up. We have no evidence, but everyone understands that it's Cyker who hit Grandwell House just because they were about to join up with us. Cyker wants the only thing they don’t control – the slave market. We're still kings there. But they're trying to starve us. Make Kymanto House crumble into dust. That's not gonna happen. <br>" +
            '<br>' +
            " I just have a question before we continue… Do you share your brother's… appreciation of training and molding slaves into obedient servants? I might have some interesting information to share. </em>" +
            ' ',
        );
      }
      text(' ');
      if (s.action === 7) {
        text(' ');
        if (s.action6b === true) {
          html(
            ' <strong>You: </strong><em>' +
              'Yeah, I love forming fiery girls into submissive, cock-worshipping sluts…</em> ',
          );
        } else {
          html(" <strong>You: </strong><em>Nah, that's not really my profession…</em> ");
        }
        html('<br><br>');
        if (s.action6b === true) {
          html(
            ' <strong>Derwin: </strong><em>' +
              "That's the spirit. You're not only a look-alike. You got the same spark as old Joe had. Now hear me out.</em>" +
              ' ',
          );
        } else {
          html(
            ' <strong>Derwin: </strong><em>' +
              'I knew Joseph well. He was a close friend of mine and he supplied us with pristine… specimens… who brought us great wealth and a good reputation. I believe that it runs in his blood, and I hope this might interest you.</em>' +
              ' ',
          );
        }
        html(
          '<br><br><em>' +
            " Crystal Heights' slave market will soon have a very special girl up for sale. In about three weeks, to be precise. Remember that attempted coup up at the Mastersphere about a year ago? Well, it failed miserably, and everyone involved was either killed or thrown into prison. <br>" +
            '<br>' +
            " The young woman behind the whole uprising was Aria Bianchi. She survived, but the Adler judges sentenced her to a lifetime of slavery for her crimes. You can probably guess where this is going, right? (Wicked smile) A rather interesting... opportunity, wouldn't you say? <br>" +
            '<br>' +
            " But there's a catch. Not just any slave master will be allowed to buy her. the noble houses aren't about to let some bleeding-heart philanthropist, or one of her old friends, stroll in and buy the girl's freedom. No, you'll need a proper license and membership in a pro-nobility Great House just to get within thirty yards of her.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.action === 8) {
        html(
          ' <strong>You:</strong> <em>Interesting story... Go on.</em><br><br><strong>Derwin:</strong> <em>' +
            "Isn't it? Just imagine getting your hands on this... rather unique girl. Breaking her rebellious spirit, turning her into a perfectly obedient slave and then presenting her to Chancellor Adler. It would cement Kymanto's reputation as the greatest Slavemasters on Raana. And you know what? I believe you have what it takes to pull it off. <br>" +
            '<br>' +
            " Of course, there are risks! Her old friends might come looking for her. She might try to escape, or even put a knife between your ribs while you're sleeping! (Laughs) Who knows? <br>" +
            '<br>' +
            " But listen carefully now. If you manage to acquire Aria Bianchi, turn that rebellious little troublemaker into a submissive, cock-worshipping servant, and deliver her to our leader once she's ready... You'll be rewarded beyond your wildest dreams. Enough dollars and prestige to live like a king for the rest of your days. You have my word on that.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.action === 9) {
        text(' ');
        if (s.action8b === true) {
          html(" <strong>You: </strong><em>I'm on it. I won't let you down.</em> ");
        } else {
          html(" <strong>You: </strong><em>Thank you for the information. I'll give it some thought.</em> ");
        }
        html('<br><br>');
        if (s.action8b === true) {
          html(' <strong>Derwin: </strong><em>Just the answer I wanted!</em> ');
        } else {
          html(
            ' <strong>Derwin: </strong><em>' +
              "This would make you a true member of the inner circles. I can't stress enough how important this feat would for the future of our house.</em>" +
              ' ',
          );
        }
        html(
          '<br><br><em>' +
            "Here, let me give you all the information you'll need. This bitch's gonna cost at least 35,000, according to my intel. But consider it an investment, my friend!</em>" +
            '<br><br><br>',
        );
        t.questname = 'Slavemasters of Raana';
        include('QuestStart');
        text(' ');
        s.quest_aria = 1;
        text(' ');
        s.ariadays = 23;
        text(' ');
      }
      text(' ');
      if (s.action === 10) {
        html(
          " <strong>You: </strong><em>Let's talk about some more pressing issues. Did you need my help?</em>" +
            '<br><div class="tex10px"><br></div><strong>Derwin: </strong><em>' +
            "Yes of course. We've had to strengthen our transports with extra guards and need to run double patrol shifts around Kymanto Hall after what happened at Grandwell House. That means we're running low on able-bodied men, and I need to know more about those mercs you confronted.  <br>" +
            '<div class="tex10px"><br></div>' +
            " I'm forced to use you for more advanced assignments, even if you're new to this game. Your next task is to head deep into Westside and visit that slum town. Watery Eyes. Ask for <strong>" +
            'Hope Laurel</strong> at <strong>Divine Juices</strong>' +
            ". It's a tavern, and Hope's a prostitute that gives us important intel about the criminal underbelly of Ikaanos. Question her about recent activities in Whitehaven. But be discrete. And treat her with respect. </em>" +
            '<br><div class="tex10px"><br></div>',
        );
        t.questname = 'Price of Power';
        include('QuestStart');
        text(' ');
        s.disp_kym = 10;
        text(' ');
      }
      text(' ');
      if (s.action === 11) {
        html(
          " <strong>You: </strong><em>I'll visit this place and do some discrete prowling…</em><br><br><strong>" +
            'Derwin: </strong><em>' +
            "Excellent. Return here when you have some interesting information to report. I'll give you the usual salary after you're finished.</em>" +
            ' ',
        );
        delete s.derwin;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.questgo === 4) {
    text(' ');
    if (s.disp_walton === 26) {
      text(' ');
      s.skillroll = random(1, 100);
      text(' ');
      if (s.action === 3) {
        s.chance = s.mastercharm;
      }
      text(' ');
      if (s.action === 4) {
        s.chance = s.manipulate;
      }
      text(' ');
      if (s.action === 5) {
        s.chance = 1000;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.chance >= 1 && s.action >= 3 && s.tempfem !== true) {
        s.disp_walton = 27;
      }
      text(' ');
      if (s.action === 1) {
        html(
          "It's past closing hours and Amber Mall looks like a deserted industrial complex. After searching around for a couple of minutes, you spot a hunchbacked man in a common cleaner's outfit, walking around inside a large hallway on the side of the building.<br>" +
            '<br>' +
            " He's humming on a teenage pop song, probably overheard while elbowing through rich youngsters inside the mall during daytime. ",
        );
        if (t.gengirl !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(': ');
          });
          text('  ');
          if (t.gengirlid === 3) {
            html(" <em>Oh, I love this place. Could you take me here someday, when it's open?</em> ");
          } else {
            html(' <em>(Whisper) Haha, I know that song. The original is a bit more… tuned, however.</em> ');
          }
          html('<br><br>');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        text(' ');
        s.descroll = random(1, 5);
        html(
          ' <strong>You: </strong> <em>Hey! I wanna talk to you.</em><br><br>' +
            ' The man snaps out from his meditative song and looks up with squinting eyes. <br><br><strong>' +
            'Jack:</strong>  ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text('Me? What… Wh… What do you want?');
          }
          text(' ');
          if (s.descroll === 2) {
            text('Eh… Ah… Ah… I… You… You wanna talk to me?');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Wh… Wh… What do you want with… with… wh… with me?');
          }
          text(' ');
          if (s.descroll === 4) {
            text("I… I… I… I've done nothin' wrong.");
          }
          text(' ');
          if (s.descroll === 5) {
            text('Me…? Wh… Wh… Wh… What is it?');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.action === 3) {
        text(' ');
        if (s.action7b === false) {
          html(' <strong>You: </strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text('Nothing special really, I just wanted to talk.');
            }
            text(' ');
            if (s.descroll === 2) {
              text("Yes, I do. I'm not here to hurt you. I just need some information.");
            }
            text(' ');
            if (s.descroll === 3) {
              text('Well nothing special really, just some information.');
            }
            text(' ');
            if (s.descroll === 4) {
              text(
                "No… No, take it easy. I know you're a good guy. I've seen you around, and you make a really good job. Everything inside Amber mall is spotless!",
              );
            }
            text(' ');
            if (s.descroll === 5) {
              text('Nothing really. I just need some basic information.');
            }
            text(' ');
          });
          html(
            '<br><br>' +
              " You ask Jack carefully about that day when the gunstocks went missing, hoping that he'll remember something he might have missed when interrogated by Walton's guards. ",
          );
          if (t.gengirl !== undefined) {
            html('<br><br>');
            s.tempfem = true;
            s.disp_walton = 26;
            s.chance += 300;
            show(t.gengirl, '_gengirl');
            html(' helps with a feminine touch to your interrogation:<br><br>');
            if (t.gengirlid === 4) {
              html(" <em>We really need your help. I know you're a nice guy.</em> ");
            } else {
              html(
                ' <em>' +
                  "I really hope you can help us. There are people looking for the shipment and they'll turn every stone to find it.</em>" +
                  ' ',
              );
            }
            html('<br><br>');
          }
          text(' ');
          s.action6b = true;
          text(' ');
        } else {
          html(
            ' You decide to ease your temperament and take a step back, hoping that your show of leniency might make him drop some information instead. <br>' +
              '<br><strong>You: </strong> ',
          );
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text(
                "Alright, we got off wrong. Let me ask you again. I'm gonna be friendly this time. Hey, you want us to be friends?",
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                "I'm sorry if I scared you. I'm really a nice guy and I think the two of us could be friends. Really good friends. Come on, give me something.",
              );
            }
            text(' ');
            if (s.descroll >= 3) {
              text("I didn’t mean to startle you. But I've had a rough day, okay? Let's start from the beginning.");
            }
            text(' ');
          });
          text(' ');
        }
        text('  ');
        if (s.chance <= 0) {
          html('<br><br>');
          t.charm = true;
          include('Fail');
          html(
            '<br><br>' +
              " However, Jack insists that he's oblivious to what happened. He was the designated cart driver, and thus responsible for the shipment to reach its destination. But four armed men attacked and overpowered him after he took a detour through Westside slums. He managed to run away and report the incident to Timothy Walton. <br>" +
              '<br><strong>Jack: </strong> ',
          );
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text('Bu… But Timmy was not happy, no sir. Not at all.');
            }
            text(' ');
            if (s.descroll === 2) {
              text('But he shou… shout… shouted at me. He was terribly mad.');
            }
            text(' ');
            if (s.descroll === 3) {
              text('But T… Timmy got as mad as those baddies. He shou… shouted at me and he slapped me.');
            }
            text(' ');
            if (s.descroll === 4) {
              text('Bu.. But he called me bad things and kicked me…');
            }
            text(' ');
            if (s.descroll === 5) {
              text('A… An… And it got even worse when I got b… back. Timmy was mad. Very mad.');
            }
            text(
              "  And he kicked me out. F… Fired me… And now I… I must clean this place all day. It's not fair. It's not funny work. ",
            );
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 4) {
        text(' ');
        if (s.action6b === false) {
          html(' <strong>You: </strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text(
                "You fucking know what I want! Walton's sent me, and it's time for you to put all the cards on the table.",
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                "Yeah I wanna talk to you, and you're gonna stutter a lot worse when I'm done unless you give me what I want!",
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "Well there are a lotta' things I want from you. And that stutter's gonna turn into a song before we're done here!",
              );
            }
            text(' ');
            if (s.descroll === 4) {
              text(
                "Oh I bet you have. Lookin' dreamily at all those teenage butts wigglin' around inside Amber mall when it's open? Stealing gunstocks from decent storeowners? Yeah, you and I are gonna have a little talk!",
              );
            }
            text(' ');
            if (s.descroll === 5) {
              text(
                "Well, you better start talkin' right away unless you want that broomstick stuck down your stuttering throat!",
              );
            }
            text(' ');
          });
          html(
            '<br><br>' +
              ' You snap out at him, trying to scare the guy into spilling some useful information. The ordeal continues as you push him up against the wall and ask about what happened to the gunstocks that he was supposed to be watching while driving them from Westside assembly plant.  ',
          );
          s.action7b = true;
          text(' ');
        } else {
          html(
            ' You decide to take a more imperious attitude and pull yourself closer toward the half-wit. The ordeal continues as you push him up against the wall and ask about what happened to the gunstocks that he was supposed to be watching while driving them from Westside assembly plant.  <br>' +
              '<br><strong>You: </strong> <em>' +
              "Listen, fuck-face, I know you know something. And you're gonna talk unless you want me to shove that broomstick down your stuttering throat!</em>" +
              ' ',
          );
        }
        text(' ');
        if (s.chance <= 0) {
          html('<br><br>');
          t.mani = true;
          include('Fail');
          html(
            '<br><br>' +
              " Despite your brute manners, Jack insists that he's innocent and has nothing to do with the missing shipment. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.action === 5) {
        text(' ');
        if (s.action7b === true || s.action6b === true) {
          html(
            ' <strong>You: </strong><em>' +
              "Alright, if you're having trouble remembering, maybe these golden dollar coins might steer that head of yours in the right direction.</em>" +
              ' ',
          );
        } else {
          html(
            ' <strong>You: </strong><em>' +
              "Timothy Walton sent me. Don’t be alarmed. I'm a friendly guy. This time. He's hoping you remember something you might've forgotten about those gunstocks you lost a while back. He's willing to give you a whole golden dollar coin. You know how much xanor you could buy with that?</em>" +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 27 && s.tempfem !== true) {
      text(' ');
      if (s.action === 3) {
        html('<br><br>');
        t.charm = true;
        include('Success');
        html(
          '<br><div class="smalltex"><br></div><strong>Jack: </strong><em>' +
            "Well actually, yeah... There's… Th… There's something I didn’t tell Timmy. I… I didn’t wanna upset him, but not tellin' probably made him even more upset. I'm really sorry!</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.action === 4) {
        html('<br><br>');
        t.mani = true;
        include('Success');
        html(
          '<br><div class="smalltex"><br></div><strong>Jack: </strong><em>' +
            "Please! No, okay, I'll t… tell you all I know!</em> ",
        );
      }
      text(' ');
      if (s.action === 5) {
        html(
          '<br><br>' +
            " The man lightens up, looking at the dollar coin like it's a young maiden lying naked in his own bed. <br>" +
            "<br><strong>Jack: </strong><em>Well actually, there's somethin' th… th… that's been bugging me.</em>" +
            ' ',
        );
      }
      html(
        '<br><div class="smalltex"><br></div>' +
          ' Jack mentions that he recognized one of the assailants. It was a knife-wielding mercenary working for "Old Cooney", who lives in southern Westside district. The mercenary threatened Jack before he managed to run away, and the half-wit\'s been afraid for his life if he\'d tell anyone who he saw that night. <div class="tex8px">' +
          '<br></div><strong><em>Journal updated!</em></strong> ',
      );
      s.disp_walton = 29;
      text(' ');
      s.action = 6;
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 30) {
      text(' ');
      if (s.action === 0) {
        html(
          " You're standing outside Old Cooney's apartment house. He lives in one of those concrete slabs built for the upper middle-class, over 150 years ago. You have to walk up a massive staircase from where you're able to enter the apartments through the upper floor. <br>" +
            '<br>' +
            " Hamilton Square's high rising buildings cast their shadow over this area, making it look even more derelict and shabby. ",
        );
      }
      text(' ');
      if (s.action === 1) {
        html(
          ' You decide to check the building and get your bearings in the neighborhood before presenting yourself.  <br>' +
            "<br> There's light coming from the upper floor. Someone's obviously home.  <br><br>" +
            '  After sneaking down a narrow stairway right next to the entrance, you overhear some ',
        );
        linkReplace(
          'muffled cries coming from the bottom floor',
          () => {
            html(
              ' muffled cries coming from the bottom floor <b>' +
                '(It sounds like a female getting whipped by a belt or a cane)</b>',
            );
          },
          true,
        );
        text(
          ". The floor's not reachable from here so there's no way you're able to investigate this further without entering the building first. ",
        );
        s.action1 = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 31) {
      text(' ');
      s.skillroll = random(1, 100);
      text(' ');
      if (s.action === 4) {
        s.chance = s.mastercharm;
      }
      text(' ');
      if (s.action === 5) {
        s.chance = s.manipulate;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.chance >= 1 && s.action >= 4) {
        s.disp_walton = 32;
      }
      text(' ');
      if (s.action === 1 && s.action1 === true && s.action <= 1) {
        html(
          ' <strong>You: </strong> <em>' +
            "I heard someone crying from downstairs. A young woman… Or a girl? What's going on?</em><br><br>" +
            " Cooney's irritation grows even more when you disturb him with such an invasive question. He responds with a spitting fury: <br>" +
            '<br><em>' +
            "Mind your own fucking business, okay? It's one of my housemaids, the only one I still have a leash on. She's not behaved properly. Now, get the fuck out of my face.</em>" +
            '<br><br>' +
            " You're able to hear continued lashes and cries from inside the house. The girl's obviously getting her punishment from someone other than the old man in front of you. ",
        );
        s.action1b = true;
      }
      text(' ');
      if (s.action === 2 && s.action2 !== true) {
        html(
          " You approach the main entrance and knock on the reinforced steel door. However, you're not sure anyone's able to hear the thick thudding noise from your fist. The door is truly massive, probably doing a good job keeping vermin and bandits outside.  <br>" +
            '<br>' +
            ' But it takes less than half a minute before someone slides two bolts aside and opens the door. <br>' +
            '<br> A well-dressed elderly man steps out and gives you',
        );
        if (s.crew >= 2) {
          text(' and your crew');
        }
        html(
          ' a piercing look. Sweat covers his face and he seems stressed and irritated. <br><br><strong>' +
            'Old Cooney: </strong> ',
        );
        el('em', {}, () => {
          text('Fuck. Not the one I expected. What the hell do you want');
          if (s.masterage <= 30) {
            text(', young man');
          }
          text('?');
        });
        text(' ');
      }
      text(' ');
      if (s.action === 3) {
        text(' ');
        if (s.action1b === true) {
          html(
            ' <strong>You: </strong><em>' +
              "Ah, I see. Well, there's something else too. I'm… investigating a missing shipment from Westside assembly plant. A witness has observed a guy who supposedly lives at your house when this shipment disappeared. I just a have few questions really.</em>" +
              ' ',
          );
        } else {
          html(
            ' <strong>You: </strong><em>' +
              "Hello, sir. Well, I'm investigating a missing shipment from Westside assembly plant. When this shipment disappeared, a witness observed a guy who's associated with your household. I just a have few questions really.</em>" +
              ' ',
          );
        }
        html(
          '<br><br>' +
            ' Old Cooney has now lost all of the little patience he had left. His response is almost hostile: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text("Ow, fuck you, I don’t have anything to do with that. I know nothing, okay? Get lost! I'm busy. ");
          if (s.action1b === true) {
            text("My maid's waiting for her anal punishment downstairs!");
          }
        });
        text(' ');
        s.action3 = true;
        text(' ');
      }
      text(' ');
      if (s.action === 4) {
        html(
          ' <strong>You: </strong> <em>' +
            "Hey, buddy, I have no interest regarding whoever took em' but some rather influential powers are lookin' into this matter and they're gonna turn every stone to find the ones involved. House Cyker, you know, the owners of Westside AP? They've had enough. This has ruined their reputation.</em>" +
            ' ',
        );
        if (s.chance <= 0) {
          html('<br><br>');
          t.mani = true;
          include('Fail');
          html(
            "<br><br> Unfortunately, old Cooney's not persuaded that easily. <br><br><strong>Cooney: </strong>" +
              " <em>That angle's not gonna work with me. You've run into a dead-end. Get the fuck out!</em> ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.action === 5) {
        html(
          '<strong>You: </strong> <em>' +
            "Don’t think I'm stupid! I fucking know that you're involved somehow. Everything points at it. If you don’t want guards turnin' this house upside down tomorrow you better start spilling some information!</em>" +
            ' ',
        );
        if (s.chance <= 0) {
          html('<br><br>');
          t.mani = true;
          include('Fail');
          html(
            '<br><br>' +
              " Old Cooney laughs at your attitude. It's obviously not the first time a punk or mischievous bandit has harassed him. <br>" +
              '<br><strong>Cooney: </strong> <em>' +
              "Well, I could call the guards. You want that? You're fuckin' harassing <strong>me</strong>" +
              ", and that means you'll be spending the week inside a crammed Skyguard cell! Get lost or I'll have you thrown behind bars myself!</em>" +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 32) {
      text(' ');
      if (s.action6 !== true) {
        text(' ');
        if (s.action === 4) {
          html('<br><br>');
          t.mani = true;
          include('Success');
          html(
            '<br><div class="tex8px"><br></div>' +
              " You've thrown the old guy off guard with your words and he looks at you with panicked eyes. It's obvious that Cooney values his life more than whatever he got out of that incident a few weeks ago. <br>" +
              '<div class="tex8px"><br></div><strong>Cooney: </strong> <em>' +
              "Alright. But… Ehm, you didn’t hear this from me, okay? Yeah, actually, an old associate of mine stepped over to another branch recently and I heard he got ‘imself involved with the Pantoons in Whitehaven. You know, the ones doin' that laundry business close to the Academy? You'll find not only gunstocks but a hell of a lotta other stuff as well if you do some sniffin' over there. Like one of my precious slaves!</em>" +
              '<div class="tex8px"><br></div><strong><em>Journal updated!</em></strong> ',
          );
          s.disp_walton = 35;
          text(' ');
        }
        text(' ');
        if (s.action === 5) {
          html('<br><br>');
          t.mani = true;
          include('Success');
          html(
            '<br><br>' +
              ' You completely startle the old guy, who didn’t think anyone would be able to break through his tough attitude.  <br>' +
              '<br><strong>Cooney: </strong> <em>' +
              "Jeez, okay, okay, relax will you! I might have heard somethin', but you, you didn't hear this from me, okay? An old associate of mine told me yesterday that he thinks the Asians at Whitehaven did it. Yeah, you know, the ones doin' the laundry business close to the Academy? Look behind their counter, in the basement, and you'll find half of all the stolen goods in Ikaanos. I promise! Including one of my precious slaves!</em>" +
              '<div class="tex8px"><br></div><strong><em>Journal updated!</em></strong> ',
          );
          s.disp_walton = 35;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action6 === true) {
        html(' <strong>You: </strong>');
        el('em', {}, () => {
          text('Thanks for your cooperation. That wasn’t too hard, was it? Have a nice ');
          if (s.daycount >= 30 && s.daycount <= 190) {
            text('day');
          } else {
            text('evening');
          }
          text('!');
        });
        html('<br><br><strong>Cooney: </strong>');
        el('em', {}, () => {
          text(
            "Yeah, yeah, whatever. You know, I hate em' anyway. They managed to steal my brand-new slave just a few days ago. She was a little runaway that I picked up from the street. If you'd take the snatch back to me, I'll pay you 8,000 dollars for her. No questions asked. That's a hell of a fortune! ",
          );
          s.michelle_coon = true;
        });
        html('<br><br><strong><em>Journal updated!</em></strong> ');
        t.nopic = true;
        text(' ');
        t.tempjournal = true;
        text(' ');
        s.disp_walton = 35;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 33) {
      html(
        ' <strong>Cooney: </strong><em>' +
          'Please… Don’t, don’t kill me, okay? It was him! It was he who did it…</em><br><br>' +
          " Old Cooney points at the heap of what was once his associate. The mercenary you've managed to maul down into a pulp. <br>" +
          '<br><strong>Cooney: </strong> ',
      );
      el('em', {}, () => {
        text(
          "I swear I had nothin' to (cough) to do about it. He's been workin' for the Asians in Whitehaven. They've got the stuff you're lookin' for. The Pantoons. The laundry business. It's just a front… (cough) They fence stuff. Stuff they've acquired in dodgy ways. They even took my brand-new slave a week ago. Don’t ask me why. By the way, if you'd ever find her there… I could give you eight thousand bucks if you brought her back to me. That's an offer of a life-time. ",
        );
        s.michelle_coon = true;
      });
      html('<br><br>');
      include('Journal');
      text(' ');
      s.disp_walton = 35;
      text(' ');
      t.nopic = true;
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 34) {
      text(' ');
      s.descroll = random(1, 5);
      text(' ');
      s.descroll2 = random(1, 5);
      text(' ');
      if (s.descroll === 1) {
        text(
          "After waiting outside for a couple of minutes, you're able to catch the old guy and his mercenary friend as they walk out from the door.",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "You stumble upon Old Cooney and his mercenary friend as they're unloading a cart full of supplies, right outside his house.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "You try once again to give the old man hand his friends a beating, and you're in luck this time. The two men come walking out from the door after just a minute's wait.",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          "It's impossible to just knock on the door again. You wait outside for over half an hour, saddened by your earlier defeat, before you're able to catch the old guy and his friend as they come out from the main entrance.",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          "You know you can't just walk into that fortress again and beat some information out from the guy. But you're in luck. You catch Cooney talking to a delivery man just outside his house! Unfortunately, his mercenary friend is just a few yards away, ready to defend his master's life.",
        );
      }
      html('<br><br><strong>Cooney: </strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          text('Fuck! Not you again!');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('What the hell, didn’t the guards catch you? Fuck!');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('No, fuck! Not you again! Leave me alone!');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('Ah, come on, not you again!');
        }
        text(' ');
        if (s.descroll2 === 5) {
          text('I told you to fuck off! Guard! Help me!');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 36) {
      text(' ');
      if (s.action === 1) {
        text(
          " The Pantoon Laundry is a sizable whiteish house, standing proud and richly decorated in Whitehaven's finer parts. ",
        );
      }
      text(' ');
      if (s.action === 2) {
        html(
          ' You take a walk around the buildings belonging to Pantoon Laundry and make a few interesting observations.  <br>' +
            '<br> There are at least three ',
        );
        linkReplace(
          'armed guards',
          () => {
            html(
              ' armed guards <b>' +
                '(Heavily armed with a professional air around them. Engaging in threats and/or violence without a sizable force or good enough armor is strongly discouraged.)</b>',
            );
          },
          true,
        );
        html(
          ' standing or walking about. <br><br>' +
            " All workers, at least the ones you observe darting in and out between the houses, are younger females. A couple of them wear slave collars and it's obvious that they're not enjoying it here, judging from the general air of despondency surrounding their faces. ",
        );
      }
      text(' ');
      if (s.action === 3) {
        html(
          ' You enter through an impressive wooden door and step right into a large industrial hall. It looks like an old storage facility or pre-severance garage. You observe two men standing in the middle of the room, talking in a foreign language. <br>' +
            '<br>' +
            " A pair of young females are busy hanging clothes on some old trollies behind the two men, who's keeping their watchful eyes on the girl's work. One of them, a way-too-lightly dressed teenager, looks at you with curious, yet empty eyes. There's something special about her. ",
        );
      }
      text(' ');
      if (s.action === 4) {
        text(' ');
        if (s.action11 === true) {
          html(
            " You approach the two men. One of them, a short fellow in his 30s, vanishes into an adjacent room, while the other, who's a couple of years older but seems to hold an extra lifetime of accumulated scruffiness and attitude, looks up at you with a tired face: <br>" +
              '<br><em>Welcome! How can I service you?</em><br><br>' +
              " He has a broad East-Asian accent, telling of his people's will to maintain their earthly traditions despite having lived on an abandoned planet for almost 300 years. <br>" +
              '<br>',
          );
        }
        text(' ');
        if (s.action12 === true) {
          html(' <strong>You: </strong> ');
          el('em', {}, () => {
            text("Hello, my name's ");
            show(s.pcFirstName, '$pcFirstName');
            text(
              ", and I'm looking for some gunstocks. I've heard you're well-supplied regarding weapon merchandise? I run a start-up smithery in Westside slums and I need some cheap materials.",
            );
          });
          html(
            '<br><br> The man gestures toward the teenage girl behind him: <br><br><em>' +
              'Sooorry, we only do laundry here. Who told you this? About gunstocks?</em> ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.action3b === true && s.action === 6) {
        html(
          ' <strong>You: </strong><em>' +
            "I've… heard it from a trustworthy contact. Mr. Cooney. He said you could hook me up with some decent hardware.</em>" +
            '<br><br>' +
            " Your attempt at hauling in confirming evidence fails. But you suspect the guy's hiding something. His eyes dance between the large entrance door, the girl, and the curtain on the opposite wall before he answers: <br>" +
            '<br><em>' +
            'Look mister, I know nothing of this. We are a family business. We wash clothes. Nothing else. I know not this… Mr. Cooney.</em>' +
            ' ',
        );
      }
      text(' ');
      if (s.action === 5 && s.action10b !== true) {
        text(' ');
        s.skillroll = random(1, 100);
        text(' ');
        s.chance = s.manipulate;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        if (s.crew <= 0) {
          s.chance -= 15;
        }
        text(' ');
        if (s.crew >= 2) {
          s.chance += 5;
        }
        text(' ');
        if (s.crew >= 3) {
          s.chance += 5;
        }
        text(' ');
        if (s.crew >= 4) {
          s.chance += 15;
        }
        text(' ');
        if (s.crew >= 3) {
          s.bigcrew = true;
        }
        text(' ');
        if (s.merc1ranged >= 50 && s.merc1state >= 1) {
          s.chance += 8;
        }
        text(' ');
        if (s.merc2ranged >= 50 && s.merc2state >= 1) {
          s.chance += 8;
        }
        text(' ');
        if (s.credit >= 300) {
          s.chance += 10;
        }
        text(' ');
        if (s.credit >= 1500) {
          s.chance += 30;
          s.goodcred = true;
        }
        text(' ');
        s.chance -= 50;
        text('  ');
        if (s.action3b === true) {
          text(' ');
          if (s.action6 === true) {
            html(
              '  <strong>You: </strong><em>' +
                "Alright. Enough of this bullshit. Let me rephrase myself. Mr. Cooney did tell me about your supplies, but he did so in a prison cell. They were stolen. From the wrong kinda' crowd. And I know you've got them. Hand them over or face the fucking consequences!</em>" +
                ' ',
            );
          } else {
            html(
              '  <strong>You: </strong><em>' +
                "Well, a Mr. Cooney did, while I tortured him in a prison cell! You'll have guards running all over this whore house in a matter of hours. Since you're keeping stolen merchandise that used to belong to some very influential people. I'm here to offer you a deal. Give me the gunstocks right now and I'll forget all about how it ended up here. If not, I'll make sure you'll be shut down permanently.</em>" +
                ' ',
            );
          }
          text(' ');
        } else {
          text('  ');
          if (s.action11 === true) {
            html(
              " You approach the two men. One of them, a short fellow in his 30s, vanishes behind a curtain, while the other, who's younger but with way more scruffiness and attitude, looks up at you: <br>" +
                '<br><em>And who are you?</em><br><br>' +
                " He has a broad East-Asian accent, telling of his people's will to maintain their earthly traditions. <br>" +
                '<br>',
            );
          }
          text(' ');
          if (s.action12 === true) {
            html(
              ' <strong>You: </strong> <em>' +
                "Who I am? Well, I'm the fucking reaper. I'm here to collect the gunstocks you stole from Westside assembly plant. Hand them over, or you'll have to face a war that'll leave this house in ruins. I'm not kidding!</em>" +
                ' ',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.chance >= 1) {
          html('<br><br>');
          t.mani = true;
          include('Success');
          html('<br><br>');
          if (s.goodcred === true && s.bigcrew !== true) {
            text(
              "You don’t know if it's your perfectly placed words or your influence in Ikaanos, but the guy seems genuinely frightened. ",
            );
          }
          text(' ');
          if (s.goodcred !== true && s.bigcrew === true) {
            text(
              "You don’t know if it's your perfectly placed words or the presence of your companions, but the guy seems genuinely frightened as his eyes wander over the force that stands before him.",
            );
          }
          text(' ');
          if (s.goodcred === true && s.bigcrew === true) {
            text(
              "You don’t know if it's your perfectly placed words, your influence in Ikaanos, or the size of your mercenary army, but the guy seems genuinely frightened. ",
            );
          }
          text(' ');
          if (s.goodcred !== true && s.bigcrew !== true) {
            text(
              'The guy seems genuinely frightened by your thunderous words, which strike him like lightning. He responds with much less confidence than before:',
            );
          }
          html(
            '<br><br><em>' +
              "I… I'm sure we could make out a deal. It is correct, we have bought some trash that we thought were leftovers from assembly plant. Made from wooden gunstocks. You can buy them from us for 300 dollars. Sounds fair, okay?</em>" +
              ' ',
          );
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          html('<br><br>');
          t.mani = true;
          include('Fail');
          html(
            '<br><br>' +
              ' The man just smiles at you. His face is eerily confident, and your words did nothing to overpower him mentally. He responds, eerily calm: <br>' +
              "<br><em>You've made very big mistake. Now you have to pay for that.</em><br><br>" +
              ' Suddenly, three other men storm into the great hall with drawn weapons, ready to deal with whatever it is that threatens their master. The two girls in the adjacent room scream out in terror and try to hide behind a large trash bin. ',
          );
          s.disp_walton = 37;
          text(' ');
          s.combat = 56;
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.action === 5 && s.action10b === true) {
        text(' ');
        if (s.action7 === true) {
          html(
            ' You hand over thirty golden dollar coins and say confidently: <br><br><em>' +
              "You're lucky. You've caught me on a good day. Here's the cash. Bring me the items immediately, or I might reconsider my kindness.</em>" +
              '<br><br>' +
              " The coins quickly disappear into the man's pockets. He responds with a service minded voice that's hard to tell if it's ironic or not: <br>" +
              "<br><em>Thank you, mister. I'll have someone fetch them now, okay.</em> ",
          );
        } else {
          html(
            ' You stare angrily at the man while shouting out: <br><br><em>' +
              "You're in no position to bargain. Hand them over! I can call on the guards by just snapping my fingers. Is that what you want?</em>" +
              '<br><br> Your words hit him like a whip over ',
          );
          if (s.avatars >= 1) {
            text('one of your slaves');
          } else {
            text("a slave's naked ass");
          }
          html(
            '. He responds with a frightened service mindedness: <br><br><em>' +
              "No, no, sorry, it's okay. Let me have someone fetch them.</em> ",
          );
        }
        html(
          '<br><br>' +
            " It takes one long, agonizing minute before two men enter the room from behind the curtain, pulling a large hand-drawn wooden cart. It's stuffed with hundreds of rifle gunstocks. The man looks at you apologetically and says: <br>" +
            '<br><em>' +
            'Here it is. Nice doing business with you. Tell Mr. Cyker we are VERY sorry this was mistakenly taken by someone. </em>' +
            '<br><br><strong><em>GUNSTOCKS added to inventory!</em></strong> ',
        );
        s.disp_walton = 38;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.disp_walton === 37 && s.combat !== 56) {
      text('   ');
      if (s.action <= 0) {
        text(' ');
        show(s.crewword, '$crewword');
        html(
          ' have acquired the gunstocks from a chamber behind the entrance hall and are ready to leave. <br>' +
            '<br> The only one still alive except you',
        );
        if (s.crew === 1) {
          text(' and your follower');
        }
        if (s.crew >= 2) {
          text(' and your followers');
        }
        text(
          " is the brown-haired slave you noticed when first stepping inside the building. She's lying on the floor in the adjacent room, shivering and moaning.  ",
        );
      }
      text(' ');
      if (s.action === 1) {
        html(
          ' You walk into the adjacent room and stare down at the almost-naked girl. She looks like a fairy treasure while lying there, crawled up on the cold stone floor, exceptionally beautiful. <br>' +
            '<br><strong>You: </strong><em>Hello. Who are you?</em><br><br>' +
            ' The girl looks up at you with watery eyes: <br><br><em>' +
            "My… My name's Michelle. Please, save me from this awful place! I… I wasn’t meant to end up here.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.action === 2) {
        html(' <strong>You: </strong>');
        el('em', {}, () => {
          text("Nah, sorry, girl, I'm too busy looking after ");
          if (s.avatars >= 1) {
            text('yet another female');
          } else {
            text('anyone else but myself right now');
          }
          text(
            ". But I'll let you run away from here. Good luck on the streets! A girl like you probably needs all the luck she can get.",
          );
        });
        html(
          '<br><br><strong>Michelle: </strong><em>' +
            "Oh… Okay, well, thanks anyway. Thanks for not killing me. I don’t know where to go. I'll just hope I'll find someone who can help me.</em>" +
            '<br><br> The girl wraps herself with a blanket and scurries out from one of the exits in the back. ',
        );
      }
      text(' ');
      if (s.action === 4) {
        html(
          ' <strong>You: </strong><em>' +
            "I guess I could care for you. But we have to leave immediately. Come with me! I'll bring you to my home.</em>" +
            '<br><div class="tex10px"><br></div>' +
            ' The teenager breaks out in a genuine smile and responds with a flurry of words: <br>' +
            '<div class="tex10px"><br></div>' +
            " Thank you, thank you so much. I'm willing to do anything. Cook food, make your bed… Even clean your house. I used to go to the academy and then I ended up here after I lost my patron. I… I know a lot of stuff and I can be of use. Whatever you want. I can teach you. ",
        );
        if (s.masterage <= 23) {
          text("You're almost my age. We'll get along nicely.");
        }
        el('em', {}, () => {
          html(
            '<br><div class="tex10px"><br></div>' +
              " The young girl jumps up from the dirty floor, moving with the gracefulness of an alley cat. She tries to brush some grime away from her well-trimmed legs while walking up toward you. She's smiling and places herself very close to her savior, making you catch the flowery scent from her body. For a moment, you feel like the luckiest guy in the world. <br>" +
              '<div class="tex10px"><br></div><strong>MICHELLE ADDED TO HOUSEHOLD.</strong>  ',
          );
          if (s.avatars === 1 && s.action15 === false) {
            text(' ');
            include('TempLoadActive');
            text(' ');
            s.avatars += 1;
            text(' ');
            include('Michelle');
            text(' ');
            include('LoadToIn');
            text(' ');
            include('TempLoadActive');
            text(' ');
            include('ActivateAvIn');
            text(' ');
            include('LoadToIn');
            text(' ');
            include('UnsetLoad');
            text(' ');
          }
          text(' ');
        });
      }
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 38) {
      text(' ');
      delete s.bigcrew;
      text(' ');
      delete s.goodcred;
      text(' ');
      if (s.action === 1) {
        html(
          ' <strong>You: </strong><em>' +
            "Another thing. That girl over there, the lightly dressed one with brown hair? I think you've stolen her too. Who is she?</em>" +
            '<br><br><strong>Unknown guy: </strong><em>' +
            "She's worthless. Won't listen. You can have her too if you'd like? A gift for Mr. Cyker!</em><br>" +
            '<br> The girl looks at you with a glimmer of hope and whispers: <br><br><em>' +
            "My… My name's Michelle. Please, save me from this awful place! I wasn’t meant to end up here.</em> ",
        );
      }
      text(' ');
      if (s.action === 4) {
        html(
          ' <strong>You: </strong><em>Alright, I could make some use of her.</em><br><br>' +
            " You motion for the girl to come. She begins walking toward you immediately, shivering from having to work barely dressed in a damp stone building like this. She's almost pressing her body against yours, like you're ",
        );
        if (s.masterage >= 45) {
          text('her father');
        } else {
          text('older brother');
        }
        html(
          " who's come to rescue her from bandits. <br><br><strong>Michelle: </strong><em>" +
            "Thank you. My name's Michelle. Thank you for saving me from this awful place. Please, they're doing bad things to me. I have to get outta here.</em>" +
            '<br><br><strong>MICHELLE ADDED TO HOUSEHOLD!</strong> ',
        );
        if (s.avatars === 1 && t.gengirl !== undefined && s.gagocha === true) {
          html('<br><br> Your other slave, ');
          show(t.gengirl, '_gengirl');
          html(', beckons Michelle to follow her out from the building together with you. <br><br>');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(': ');
          });
          el('em', {}, () => {
            text(' ');
            if (s.scarefactor <= 3 && s.masterlove >= 15) {
              text(" You'll be much better off in our household. We'll become good friends. ");
            } else {
              text(' ');
              if (s.willpower >= 3) {
                text(
                  ' (Whisper) I must warn you. Things are not as good as they seem. He… My owner… Can be really strict… ',
                );
              } else {
                text(
                  " I… I hope you'll enjoy your stay with us… Out master demands a lot. But… Just do as he says, and you'll be fine. ",
                );
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.avatars === 0) {
          text(' ');
          include('Michelle');
          text(' ');
          s.action15 = true;
          text(' ');
          s.avatars += 1;
          text(' ');
          include('UnsetLoad');
          text(' ');
        }
        text(' ');
        if (s.avatars === 1 && s.action15 === false) {
          text(' ');
          include('TempLoadActive');
          text(' ');
          s.avatars += 1;
          text(' ');
          include('Michelle');
          text(' ');
          include('LoadToIn');
          text(' ');
          include('TempLoadActive');
          text(' ');
          include('ActivateAvIn');
          text(' ');
          include('LoadToIn');
          text(' ');
          include('UnsetLoad');
          text(' ');
          s.slave2state = 2;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.disp_walton === 37 || s.disp_walton === 38) {
      text(' ');
      if (s.action === 10) {
        html(
          ' <strong>You: </strong><em>' +
            "I have some things to take care of first, but I'll check in on you later. I promise. Got a place to stay?</em>" +
            "<br><br> Michelle looks at you and says after a moment's silence: <br><br><em>" +
            "Oh. Yeah, I have a friend that I can stay with, in one of her small apartments. No worries about that. Thank you, Sir. I owe you so much. The place I will be staying is in Westside. Here's the address. It's at an old lady's place so she won't mind as long as I help her with chores. … Okay. I should stop talking now. Thanks again!  </em>" +
            '<br><br>' +
            " Michelle pulls a brown men's garment over her shoulders and walks out from the laundry. She looks back at you one more time before disappearing down a narrow alley. <br>" +
            '<br><strong>' +
            'You can interact with Michelle at any time by travelling to the Westside Heights district and clicking on her NPC icon.</strong>' +
            ' ',
        );
        s.michlive = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 101) {
      text(' ');
      s.descroll = random(1, 6);
      html(
        ' You decide to enter the laundry again after your last showdown with the custodians of the building. <br>' +
          '<br>' +
          " There's a group of very familiar men guarding the entrance hallway, and you notice the same brown-haired girl working with drying and tending to large sheets of clothes.  <br>" +
          '<br><strong>Guardian: </strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll === 1) {
          text("It's you again! Time to be thrown into the meat grinder!");
        }
        text(' ');
        if (s.descroll === 2) {
          text("Look who is here! You're good target practice! Now you face your creator!");
        }
        text(' ');
        if (s.descroll === 3) {
          text('Oh it is you! My favorite pet! Men, take him!');
        }
        text(' ');
        if (s.descroll === 4) {
          text('Anatadesu! Kare o tsureteitte!');
        }
        text(' ');
        if (s.descroll === 5) {
          html('Mite. Sore ga watashitachi no mokuhyōdesu! (Laughter) <br><br>You are such a fool!');
        }
        text(' ');
        if (s.descroll === 6) {
          text("Hey, you, it's over this time! You are dead!");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.questgo === 5) {
    text(' ');
    if (s.action === 1) {
      html(
        " You're back at Old Cooney's house with Michelle at your side. <br><br>" +
          " It takes less than ten seconds for Cooney to open the reinforced door after you've given it a good knock. <br>" +
          '<br><strong>Cooney: </strong><em>' +
          "Sweet Moons. You have her! You actually got her back! My luck's finally turning. <br><br>" +
          " I'll write you a bill for $8,000 when she's inside. Just as I promised. Go buy yourself a new stable down at The Heights, my friend. And no worries about repercussions. I know this is a freeborn girl but I have contacts down at Hamilton PD that can forge a slave document.  </em>" +
          '<br><br> Cooney moves his eyes toward the girl and looks at her with a sadistic eagerness:  <br><br>' +
          '<em>' +
          " Now… I have a whole week planned for this young lady. One lash for every fucking dollar you've cost me. <br>" +
          '<br> Frank! Take her inside. </em><br><br>' +
          ' A brute in his early 50s appears from the door and starts walking toward Michelle. The girl gasps in horror – obviously recognizing "Frank" as something unpleasant.  <br>' +
          '<br><strong>Michelle:</strong> <em>' +
          "Please, Sir, I beg you. I'll do anything. Don’t leave me with these demons!</em> ",
      );
      t.michpic = 2;
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      text(' ');
      t.michpic = 3;
      html(
        " You place yourself between the startled girl and Cooney's goon as he tries to grab her. <br><br>" +
          '<strong>You: </strong><em>' +
          "Wait a sec! I've not promised anything. I'm here to collect what's rightfully mine. I'm gonna keep this girl. And take your money. Hand them over!</em>" +
          '<br><br>' +
          ' Old Cooney laughs at you. He sounds like a wounded old bear while screaming out his response: <br>' +
          '<br><em>' +
          "Haha! I knew it. No, it goes like this. I'm gonna keep the money, and the girl, and everything you've got in that purse of yours! Boys! Get them! </em>" +
          '<br><br>' +
          ' Another man suddenly bolts out from the steel door behind Old Cooney, carrying a large combat knife. The other man, Frank, pulls out an impressive knife from behind his shirt. ',
      );
      delete s.michelle_coon;
      html(
        "<br><br> Michelle's <strong>Respect (+2)</strong> and <strong>Affection (+8)</strong>" +
          ' toward you have increased! ',
      );
      if (s.ver >= 10830) {
        text(' ');
        if (s.cs1_girlid === 6) {
          s.cs1_respect += 2;
          s.cs1_aff += 8;
        }
        text(' ');
        if (s.cs2_girlid === 6) {
          s.cs2_respect += 2;
          s.cs2_aff += 8;
        }
        text(' ');
        if (s.cs3_girlid === 6) {
          s.cs3_respect += 2;
          s.cs3_aff += 8;
        }
        text(' ');
        if (s.cs4_girlid === 6) {
          s.cs4_respect += 2;
          s.cs4_aff += 8;
        }
        text(' ');
        include('InjectFollow');
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 3) {
      html(
        ' You shove the startled girl toward the brute, who grabs her and starts pulling her toward the door. <br>' +
          '<br><strong>Old Cooney: </strong><em>' +
          "Frank here's gonna warm you up girl. Yeah. You'll be on your knees for a couple of days before the whipping begins. If you do good with your mouth, I might let you have your panties on when it's time for the cane!</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      html('<em>Oh, God! Please! No!</em><br><br><br>');
      el('center', {}, () => {
        html(
          '<div class="tex16px blink_me"> <strong>Michelle has been removed from your household!</strong></div>' +
            '<br><br><strong>$8,000 added to inventory!</strong>',
        );
        s.take = 1;
      });
      t.michpic = 1;
      delete s.michelle_coon;
      s.cash += 8000;
      t.npc = s.npc.av6;
      t.selling = true;
      t.clearslot = s.npc.av6.actnpc;
      t.clearslot += 1;
      include('ClearSlot');
      text(' ');
      include('InjectFollow');
      text(' ');
      s.action2 = false;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 6) {
    text(' ');
    if (s.action1 === true) {
      text(' ');
      if (s.action === 1) {
        html(
          " You're standing inside Westside Fusion's worker barracks. Here, twenty men and women share three rundown brick cottages, connected through crumbling passageways. <br>" +
            '<br>' +
            " There are laughs and friendly shouts coming from several directions. It's almost like you're inside a tavern. The building's austere condition doesn’t seem to affect the workers at all. <br>" +
            '<br>' +
            " You're able to spot several overalls hanging from stairway poles and makeshift clothes lines. But taking one unnoticed will not be an easy task in a crowded place like this. ",
        );
        if (s.crew >= 1) {
          html('<br><br> You have told your follower');
          if (s.crew >= 2) {
            text('s');
          }
          html(' to wait outside. Too many people might draw attention. <br><br>');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        text(' ');
        s.skillroll = random(1, 90);
        text(' ');
        s.chance = s.masterstealth;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        if (s.goodstart === true) {
          s.chance += 2;
        }
        text(' ');
        if (s.age <= 25) {
          s.chance += 2;
        }
        text(' ');
        if (s.credit >= 500) {
          s.chance += 10;
        }
        text(' ');
        if (s.charming === 1) {
          s.chance += 25;
        }
        text(' ');
        if (s.charming === 1) {
          text(
            ' While laughing and talking to the duo of friends, you make a move and try to hide away one of the overalls underneath your jacket during an unguarded moment. ',
          );
        } else {
          text(
            ' You try to hide away one of the overalls underneath your jacket while walking causally past a line with half-dry clothes.  ',
          );
        }
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          t.stealth = true;
          text(' ');
          include('Success');
          html(
            "<br><br> You're not noticed and can leave the barracks without raising any suspicion. <br><br>" +
              '<strong>Overall added to inventory!</strong> ',
          );
          s.ownoverall = 1;
          text(' ');
          s.action = 3;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          t.stealth = true;
          text(' ');
          include('Fail');
          html('<br><br>');
          if (s.charming === 1) {
            html(
              " You're not careful enough. The bulge from your jacket looks way too unrealistic, causing Jamaal shout out: <br>" +
                "<br> '<em>What'cha got underneath your jacket? I saw that.</em><br><br>" +
                " The jovial comradery suddenly ends. A third worker stops by the room you're currently in and looks at you with another set of gleamy eyes. Jamaal takes a step toward you and says: <br>" +
                '<br><em>Give that back. Now!</em> ',
            );
          } else {
            html(
              " You're almost at the door, with the stolen gear neatly hidden away inside your clothes. But it's not concealed enough to convince a muscular worker who's standing between you and the exit. He stops you with a strong hand and says: <br>" +
                "<br><em>What's that you got stuff'd under there? Come on. Show it.</em> ",
            );
          }
          text(' ');
          s.action = 4;
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.action === 5) {
        html(
          ' You look at the man and say with an honest, ingratiating smile: <br><br><em>' +
            "Oh… This is so embarrassing. I… I'm doing this stunt at the Academy and I need one of these overalls to make it look realistic. I'm so sorry. I can pay for them. How about 50 dollars?</em>" +
            '<br><br>',
        );
        if (s.charming === 1) {
          text('Jamaal');
        } else {
          text('The worker');
        }
        html(
          " looks considerably less irritated. What you're holding is far from new, and probably worth only a fraction of what you offer. <br>" +
            '<br>',
        );
        if (s.charming !== 1) {
          html(
            ' <strong>Worker: </strong><em>' +
              "I guess we could come to an arrangement. Sure. It's yours. Good luck with this stunt you're gonna perform. Haha…</em>" +
              ' ',
          );
        } else {
          html(
            ' <strong>Jamaal: </strong><em>' +
              "Aww… Sure… Why not. Considerin' I took yo cards last time we played. I owe you one. Hmm, didn’t know ya work'd for da academy, tho. Well, is' not my problem…</em>" +
              ' ',
          );
        }
        html(
          '<br><br><strong>Overall added to inventory.</strong><br><br><strong>' +
            '50 dollars removed from inventory.</strong> ',
        );
        s.cash -= 50;
        text(' ');
        s.ownoverall = 1;
        text(' ');
        s.action = 3;
        text(' ');
      }
      text(' ');
      if (s.action === 6) {
        text(' ');
        s.skillroll = random(1, 90);
        text(' ');
        s.chance = s.mastercharm;
        text(' ');
        if (s.goodstart === true) {
          s.chance += 2;
        }
        text(' ');
        if (s.age <= 25) {
          s.chance += 2;
        }
        text(' ');
        if (s.credit >= 500) {
          s.chance += 10;
        }
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              " You recognize some of the workers. You've run into them at Furry's tavern. It was not long ago you shared a game of cards with a fellow called Jamaal, who just happen to be employed by the fusion plant. <br>" +
              '<br>' +
              ' You, Jamaal, and one of his co-workers talk casually for almost 30 minutes, laughing and blathering about unimportant matters. <br>' +
              '<br>' +
              ' Your successful skill roll will now give you a large bonus when trying to steal an overall from the workers. ',
          );
          addmins(30);
          text(' ');
          s.daycount += 5;
          text(' ');
          s.charming = 1;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " You find yourself a bit misplaced and cannot properly explain why you're here. You'll not get any positive effects when attempting to steal a worker's overall. ",
          );
          s.charming = 0;
          text(' ');
        }
        text(' ');
        s.action = 1;
        text('  ');
      }
      text('  ');
    }
    text(' ');
    if (s.action2 === true) {
      text(' ');
      if (s.action === 1) {
        html(
          " You're standing outside a steel gate guarded by four veteran riflemen. <br><br>" +
            "There's a large descending entrance tunnel just behind the gate. <br><br>",
        );
        if (s.crew >= 1) {
          text(" You've told your follower");
          if (s.crew >= 2) {
            text('s');
          }
          html(' to back away and await your return. This is a one-man mission. <br><br>');
        }
        text(' ');
        if (s.ownoverall >= 1) {
          text(" You're dressed in a worker's overall, looking just like any normal employee at the power plant. ");
        } else {
          text(" You're not dressed like an employee and will have a hard time trying to get past the guards. ");
        }
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        text(' ');
        s.descroll = random(1, 6);
        text(' ');
        s.skillroll = random(1, 110);
        text(' ');
        s.chance = s.manipulate;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        if (s.ownoverall >= 1) {
          s.chance += 50;
        } else {
          s.chance -= 50;
        }
        html(' You walk up toward one of the riflemen and say: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text('Hey. I need to look at that… Shimbori… an, ehm, power surge again. May I pass? ');
            if (s.daycount >= 190) {
              text("I know it's late.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 2) {
            text('Ehm, hello guys. The foreman asked me to fetch some papers… May I pass?');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Hello guys. Let me through? I forgot some tools at the yard.');
            if (s.daycount >= 190) {
              text(" I know it's late and all, but I need them tomorrow for another assignment.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 4) {
            text('Hello fellas! Long day? Ehm, could you let me pass? The foreman asked for me.');
          }
          text(' ');
          if (s.descroll === 5) {
            text("Hello guys. I'm here for the second shift. Running a bit late. Sorry. ");
          }
          text(' ');
          if (s.descroll === 6) {
            if (s.daycount >= 190) {
              text("I forgot my… tools down below. I know it's late but could you… let me pass anyway?");
            } else {
              text("Hello fellas. What's happenin? I need to fetch some materials. May I pass?");
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Success');
          html(
            '<br><br> One of the riflemen, looking overly weary, says: <br><br><em>' +
              'Yeah, yeah, sure. But hurry, okay?</em><br><br>' +
              ' Two other guards open the metal gate and let you inside. The tunnel entrance looms just twenty yards away. <br>' +
              '<br> Your <strong>Manipulate skill</strong> has increased! ',
          );
          s.manipulate += 1;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Fail');
          html("<br><br> The guard you're talking to responds with obvious irritation: <br><br>");
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text('What the fuck are you talking about? Get lost. I don’t even recognize you. ');
            }
            text(' ');
            if (s.descroll === 2) {
              text("He's not here. Go look for him in the barracks.");
            }
            text(' ');
            if (s.descroll === 3) {
              text('No. Fetch them tomorrow, idiot.');
            }
            text(' ');
            if (s.descroll === 4) {
              text("The foreman? He's out on another errand. You can catch him at the barracks when he returns.");
            }
            text(' ');
            if (s.descroll === 5) {
              text(
                "Second shift? Yeah, you're really fucking late. The second shift left two hours ago. Get lost, asshole.",
              );
            }
            text(' ');
            if (s.descroll === 6) {
              text("No. You're not allowed in by yourself. Get lost.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 3) {
        html(
          ' You start walking down a wide tunnel that descends into the underworld of Whitehaven.  <br>' +
            '<div class="tex10px"><br></div>' +
            " Large passageways reach out in every direction, and there's a perceivable humming noise coming from above, caused by the massive magnets inside the 300-year-old fusion reactor that still supplies north Ikaanos City with electricity.  <br>" +
            '<div class="tex10px"><br></div>' +
            " There's a total of four reachable chambers down here. They are surprisingly empty and uncrowded.  <br>" +
            '<div class="tex10px"><br></div>' +
            " You spot several glowing mushroom beds inside at least two of the derelict chambers. It's not difficult to recognize the typical bluish denral tint that characterizes these psychedelic plants. ",
        );
      }
      text(' ');
      if (s.action === 4) {
        html(
          " You're standing in front of a large metal door.  <br><br>" +
            " There's a green-glowing pad right next to the entrance. It's one of those high-tech locks that'll only open if you have the correct hand signature. <br>" +
            '<br><div class="red">Science skill too low. Hacking options disabled. (WIP!)</div>',
        );
        t.showdoor = true;
        addmins(6);
        text(' ');
        s.daycount += 1;
        text(' ');
      }
      text(' ');
      if (s.action === 5) {
        text(' You spend an hour carefully collecting as many specimens as you can. ');
        s.stampoints -= 2;
        text(' ');
        if (s.stampoints <= 1) {
          s.stampoints = 2;
        }
        text(' ');
        s.take = 1;
        text(' ');
        addhours(1);
        s.daycount += 10;
        s.shrooms = 0;
        s.shrooms += s.survival;
        s.shrooms += s.survival;
        html("<br><br> You're able to find a total of ");
        show(s.shrooms, '$shrooms');
        html(
          " mushrooms that you'll be able to sell back to the professor.  <br><br> Your <strong>" +
            'Survival skill (+1)</strong> has increased! ',
        );
        s.survival += 1;
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 7) {
    text(' ');
    if (s.quest_oldone === 5) {
      text(' ');
      if (s.action === 1) {
        text(' ');
        if (s.event3 !== true) {
          text(' ');
          s.crows = true;
          html(
            " You're standing outside an old and seemingly abandoned house on Doubloon Street. It looks like it hasn’t been occupied for decades, at least judging from the sagging roof and swaths of dungah moss covering the crumbling walls. Maybe it was just left like this after Atticus Leclerc perished in that fire? <br>" +
              '<br>' +
              ' The garden is a wild tangle of undergrowth, providing excellent cover for any stealthy investigations you want to execute on this property. <br>' +
              "<br> There's a massive ",
          );
          if (s.event2 !== true) {
            link('front door', 'QuestRoom', () => {
              s.event2 = true;
            });
          } else {
            text('front door ');
            el('strong', {}, () => {
              text('(Bolted shut. ');
              if (s.ownkey !== true) {
                text('Forcing myself in would cause too much noise. I need a key.');
              } else {
                text("But I've found a key!");
              }
              text(').');
            });
          }
          html(' leading into the building.<br><br>');
          if (s.event1 !== true) {
            text(" There's a ");
            link('backside', 'QuestRoom', () => {
              s.event1 = true;
            });
            text(" you're not able to investigate from your current position.  ");
          } else {
            html(
              " After passing a thicket of overgrown rose bushes, you're able to search the further end of the garden. <br>" +
                '<br>' +
                " You see an earth cellar, looking almost like a small burial mound. It's possible to enter the cellar through a moss-covered wooden door. ",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.event3 === true) {
          html(
            " You're standing inside a small earth cellar, stuffed with garden equipment, an old bicycle, glass jars with pickled food, and three empty barrels. <br>" +
              '<br>' +
              " There's a strange hole in one of the walls. It's about 15 inches in diameter, and leads further into the ground, like a tunnel of some sort. The opening looks like it's been dug by a large animal. ",
          );
          if (s.weatherroll <= 3) {
            html('<br><br> Heavy rain seeps into the cellar from several half-open windows. ');
          }
          html('<br><br>');
          if (s.ownkey !== true) {
            text(' ');
            if (t.gengirl !== undefined) {
              el('strong', {}, () => {
                show(t.gengirl, '_gengirl');
                text(':');
              });
              html(" <em>Oh, look. I used to ride a bicycle like that. They're really expensive.</em>");
            }
            text(' ');
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.action === 2) {
        text(' ');
        if (s.action11 !== true) {
          html(
            " You're hit by a strange, earthy smell as you enter the building. It feels like you've stepped into a moist autumn forest instead of a house. <br>" +
              '<br>' +
              ' Everything in here is beyond rescue – the walls are laden with mildew, the roof is sagging from decades of rain, and the floor shrieks painfully as you walk over it. <br>' +
              '<br>' +
              " There's also a strange thumping sound coming from below. Like a large bird trying to get out from a trapped cage. <br>" +
              '<br>' +
              ' The house itself is pretty big. A library, an office and a large main hall dominate the bottom floors. ',
          );
          s.action11 = true;
          text(' ');
        }
        text(' ');
        if (s.action1 === true && s.action1b !== true) {
          html(
            " You head south, into the house's more illuminated areas, and enter a library. <br><br>" +
              " But the room offers only a sad and deplorable sight. You see hundreds of books, covered with mold and drenched in rainwater. There's nothing here you'll be able to salvage. <br>" +
              '<br>',
          );
          if (t.gengirl !== undefined) {
            el('strong', {}, () => {
              show(t.gengirl, '_gengirl');
              text(':');
            });
            html(' <em>Eew, this place… Mmh… I feel so… strange. In my head.</em>');
          }
          text(' ');
          s.action1b = true;
          text(' ');
        }
        text(' ');
        if (s.action2 === true && s.action2b !== true) {
          text(' You decide to head upstairs and search the top floor for clues or possible valuables. ');
          if (t.genmerc !== undefined) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(" <em>I'll cover the ground floor, boss. You'll hear me holler if there's somethin'. </em> ");
          }
          html(
            '<br><br>' +
              ' There are very few remaining items up here, however. You observe some smashed closets and chairs but the floor is almost entirely clean from decorations, curtains and clothing.  <br>' +
              '<br> It looks like a professional scavenger has been here. ',
          );
          s.action2b = true;
          text(' ');
        }
        text(' ');
        if (s.action3 === true && s.action3b !== true) {
          html(
            " You enter the building's most ravaged place. Thousands of documents lie scattered on the floor and most furniture is either smashed or rusty.  <br>" +
              '<br>' +
              ' The documents seem to be mostly scientific essays and administration notes. Nothing interesting in other words. <br>' +
              '<br>' +
              " There's a trap door in the corner of the room, leading down to some form of basement. The latch is free from debris, however, meaning someone must've used it recently. <br>" +
              '<br>',
          );
          if (t.genmerc !== undefined) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(' <em>Smells like a toilet in here. Disgusting.</em>');
          }
          text(' ');
          s.action3b = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 3) {
        text(' ');
        show(s.crewword, '$crewword');
        html(
          ' enter the trapdoor and climb down a small ladder.  <br><br>' +
            " There's a rather large tunnel down here, leading away into the ground below. You're able to stand up right, just barely, and see how the passageway disappears toward the west.  <br>" +
            "<br> It's eerily silent. ",
        );
      }
      text(' ');
      if (s.action === 4) {
        html(' Suddenly, something charred and terrifying launches out from the darkness and attacks you! <br><br>');
        t.say = 1;
        include('CrewSay');
        text(' ');
        if (t.ok === 1) {
          html('<em>By the Moons! Heeelp!</em>');
        }
        text(' ');
        s.monster = true;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.quest_oldone === 6) {
      text(' ');
      if (s.action === 5) {
        html(
          ' You take a quick look around with your nanite lamp and discover a primitive network of tunnels, stuffed with old pieces of wood, cloth, and decomposed debris.  <br>' +
            "<br> Other than the impressive, hand dug labyrinth, there's nothing else of interest. <br><br>" +
            ' The air down here doesn’t feel healthy. You should return to the surface as quickly as possible. <br>' +
            '<br><strong>Journal updated!</strong> ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_oldone === 90) {
      text(' ');
      if (s.action === 6) {
        text(' ');
        show(s.crewword, '$crewword');
        html(
          " decide to enter the tunnels underneath Atticus' old house and attack the abomination again. <br>" +
            '<br> The prowling creature is over you in a matter of seconds! ',
        );
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 8) {
    text(' ');
    if (s.quest_nic === 1) {
      text(' ');
      t.pica = 1;
      html(
        " You're standing inside one of the Donwac apartments. This was once a cherished uptown block for wealthy academy students. Now, it's just a crumbling heap of concrete and mold-infested beams that begs for a wrecking crew to put it out of its misery. <br>" +
          '<br> Nicole Boulay is a resident here, and you spot her name on one of the doors. ',
      );
    }
    text(' ');
    if (s.quest_nic === 2) {
      text(' ');
      if (s.action2 !== true) {
        text(' ');
        t.pica = 2;
        html(
          " You enter the dilapidated apartment after a brief knock on the door and catch Nicole standing at a window, observing the streets outside. The young woman continues looking out the windows, not caring that you've caught her wearing just her undies. She says calmly: <br>" +
            '<br>',
        );
        el('em', {}, () => {
          text("I saw you, Sir. Down on the street. You're ");
          if (s.masterage >= 40) {
            text('one of the older guys');
          } else {
            text('a guy');
          }
          text(' in my class. Mr… ');
          show(s.pcLastName, '$pcLastName');
          text(', right? What are you doing here?');
        });
        html(
          '<br><br><strong>You: </strong><em>' +
            "Well, I just happened to be in the neighborhood. Thought I'd check up on you.</em><br><br><strong>" +
            "Nicole: </strong><em>Haha. Did you now. That's very kind. (Smile)</em> ",
        );
      } else {
        text(' ');
        t.pica = 3;
        html(
          ' <strong>You: </strong><em>' +
            "Now I can't imagine what a girl like you are doing in a place like this. You like sharing house with denaar addicts? There must be a 50-50 chance someone rapes you the moment you walk through that hallway downstairs.</em>" +
            '<br><br> Nicole looks at you with tired eyes and responds: <br><br><em>' +
            "You don’t know my life's story. Okay. Don’t make any judgements.</em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_nic === 3) {
      text(' ');
      t.pica = 3;
      html(' <strong>You: </strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.action2 === true) {
          text(
            " Yeah, about that. How are you? I can sense the smell of trouble within a mile's radius from you. What's going on? ",
          );
        } else {
          text(" How are you doing? I sense something's not alright. Looks like you're in some kind of trouble. ");
        }
        text(' ');
      });
      html(
        '<br><br> Nicole sighs and says wearily: <br><br><em>' +
          "Well. I guess it's pretty obvious. I have… a burden hanging over me after some bad choices I made a couple of years ago. You reap what you sow, right?</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.quest_nic === 4) {
      text(' ');
      t.pica = 4;
      text(' ');
      if (s.action2 !== true) {
        html(' <strong>You: </strong>');
        el('em', {}, () => {
          text("Maybe I can help? I'm a ");
          if (s.credit >= 10000) {
            text('powerful');
          } else {
            text('resourceful');
          }
          text(' man with a wide variety of… connections.');
        });
        text(' ');
      } else {
        html(
          ' <strong>You: </strong><em>' +
            'I could help. And I could pull you out from this shithole. This is no place for a beautiful woman like you.</em>' +
            ' ',
        );
      }
      html('<br><div class="tex10px"><br></div>');
      if (s.action2 !== true) {
        text(" You spot a glimmer of hope igniting in Nicole's eyes. ");
      } else {
        text(' Nicole blushes and looks at you with a strain of relief: ');
      }
      html(
        '<br><div class="tex10px"><br></div><em>' +
          "I… I don’t know what to say. I'm standing at the edge here. I have nothing to offer. Other than my servitude and gratitude. <br>" +
          '<div class="tex10px"><br></div>' +
          ' The thing is, I owe some really powerful people a lot of money. The interest has spiraled this completely out of control and I… I see no option other than signing a service document to solve my debt with them. But I don’t wanna be a slave to those brutes. They are… terrible people. <br>' +
          '<div class="tex10px"><br></div>' +
          " If you… If you would pay my debt, or solve this in other ways, I'll come live with you as a slave. You seem to be a much better alternative. All I have left to bargain with is my body. Ehm, put to work, as a maid. I owe them an incredible 3,200 raanic dollars. It's a lot, I know, and that's why I'm willing to take this step. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.quest_nic === 5) {
      text(' ');
      t.pica = 4;
      html(
        ' <strong>You: </strong><em>' +
          "I'll see what I can do. You'll love my place in central Redhaven. It's large, almost like a castle. It has an enclosed yard and huge walls that'll keep us safe.</em>" +
          '<br><br> Nicole smiles and says: <br><br><em>' +
          "Sounds a lot better than this. Again, understand that I'll not be a toy that you can play with and then discard when you grow bored. I'm not that kind of girl. I'm not saying we won't have fun one day. You're a handsome guy and... Well. Just don’t expect anything. Okay? <br>" +
          '<br>' +
          "Anyway. I'll mark the place for you, where they're holding out. It's a gang of freebooters. They run a shop in The Docks.<br>" +
          "<br> Return and fetch me when you've paid them.</em> ",
      );
      if (s.aca_hem <= 8) {
        html(
          '<br><br><em>' +
            'Oh, and if it’s possible... If you’d let me complete the academy course with you... I would appreciate it. I spent a lot of money on it before they said anything about the extra "interest".</em>' +
            ' ',
        );
      }
      html('<br><br><strong>Journal updated!</strong> ');
    }
    text(' ');
    if (s.quest_nic === 6) {
      text(' ');
      t.pica = 4;
      html(
        ' <strong>You: </strong><em>' +
          "You'll fit right into my household. I'm gonna be a kind employer. If you do as I say. There is no lenience given to girls who are sloppy or lacking in devotion. I cannot afford to have dead meat running around in my household.</em>" +
          '<br><br> Nicole responds submissively, obviously stricken by desperation: <br><br>',
      );
      el('em', {}, () => {
        html(
          "Of course. I'll be a good maid. As long as you don’t hurt me. Like how the… the other assholes did. I'll mark the place for you, where… Where they're holding out. It's a gang of freebooters. They run a shop in The Docks.<br>" +
            "<br> Return and fetch me when you've paid them. ",
        );
        if (s.aca_hem <= 8) {
          html(
            '<br><br>' +
              ' Sir... If it wouldn’t be too much trouble... I could be of more use to you if you let me complete the Academy course before I become your servant. If you’d allow it. ',
          );
        }
        text(' ');
      });
      html('<br><br><strong>Journal updated!</strong> ');
    }
    text(' ');
    if (s.quest_nic === 10) {
      text(' ');
      t.pica = 4;
      html(
        ' <strong>You: </strong><em>' +
          "On second thought, this sounds a bit too much for me. I don’t wanna get involved. You're on your own. It's not my fault you'll end up as a fuck-toy, okay. Good luck!</em>" +
          '<br><br> Nicole looks at you angrily: <br><br><em>' +
          "Thanks for nothing. I'll be fine. I don’t need you.</em><br><br><strong>" +
          'Task "Acquisition of Nicole Boulay" CANCELLED.</strong> ',
      );
      t.goout = true;
      text(' ');
      delete s.quest_nic;
      text(' ');
    }
    text(' ');
    if (s.quest_nic === 9) {
      text(' ');
      t.pica = 4;
      text(' ');
      if (t.okadd !== true) {
        html(
          " Nicole expresses deep gratitude and says she's willing to sign the document binding her obligations to you. <br>" +
            '<br>' +
            " Unfortunately, you've already reached the maximum number of active NPCs. Return and fetch Nicole when there's a vacant slot for her. ",
        );
      } else {
        text(' ');
        if (s.action === 1) {
          html(
            ' Nicole expresses deep gratitude and has the documents ready to bind her obligations to her new employer. <br>' +
              '<br>',
          );
          s.write = true;
          if (s.aca_hem >= 9) {
            html(
              ' <strong>Nicole:</strong> <em>' +
                'I appreciate you allowed me to complete the course Sir, I’m certain I made the right decision after all. Thank you.</em>' +
                ' ',
            );
          } else {
            html(
              ' <strong>Nicole:</strong> <em>' +
                "It would be really kind if you'd allow me to complete the Academy course, Sir. I mean I could do it while staying at your place, but it's so close from here. Just a short walk through the woods.</em>" +
                '<br><br><center> <strong>NOTE!</strong><br> </center><strong>' +
                " If you wait until you and Nicole finish the course with Professor Hemme before adding her to your household, she'll enter your service with the following bonuses: <br>" +
                '<br> <div class="padd40left"> <li>+3 Academics.</li> <li>+2 Intelligence.</li> <li>' +
                '+10 Happiness.</li> <li>+12 Affection.</li> </div> </strong> ',
            );
          }
          text(' ');
        } else {
          html(
            " <strong>You: </strong><em>It's time to start your new life, Nicole. Follow me.</em><br><br>" +
              " Nicole smiles and says: <br><br><em>I know I won't regret this. Alright, after you, Sir.</em><br>" +
              '<br>',
          );
          t.pica = 4;
          t.call = 7;
          include('IncludeSlave');
          text(' ');
          delete s.quest_nic;
          text(' ');
          t.leave = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_nic === 7) {
      text(' ');
      if (s.action === 0) {
        html(
          " You enter a shabby, run-down house that's currently occupied by a gang of merchant-adventurers. <br>" +
            '<br>' +
            ' Foodstuffs, beer kegs, fishing equipment, and bottles of drinking water are haphazardly placed on five large shelves in the middle of the store. <br>' +
            '<br>  It looks more like a warehouse than a vendor. <br><br>' +
            " You spot two brawny guys standing behind a counter, and at least two additional men who're busy unpacking newly arrived goods in an adjacent room.   ",
        );
      }
      text(' ');
      if (s.action === 1) {
        html(' You walk up to the guys behind the counter and say: <br><br>');
        el('em', {}, () => {
          text("Hey. My name's ");
          show(s.pcFirstName, '$pcFirstName');
          text(", I'm here to talk about Nicole Boulay.");
        });
        html('<br><br> One of them, an older, skinny guy, responds wearily: <br><br>');
        el('em', {}, () => {
          text("(Laughs) Yeah. Okay. What about the little vixen? You're her boyfriend? ");
          if (s.masterage >= 40) {
            text("I've heard she's into older guys!");
          }
        });
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        html(
          ' <strong>You: </strong><em>' +
            "I'm here to pay her debt. She's mine now, and you're gonna leave her alone.</em><br><br>" +
            ' The old man looks at you, almost surprised, and says: <br><br><em>' +
            "Are you for real? Sure. If you can pay, she's all yours. We don’t want nothin' to with her anyway. <br>" +
            '<br>' +
            " You know she's completely crazy, right? She'll probably kill you. Don’t come back here and say I didn’t warn ya. </em>" +
            '<br><br><strong>$3,200 has been removed from your Inventory!</strong> ',
        );
        s.cash -= 3200;
        text(' ');
        s.removebutt = true;
        text(' ');
      }
      text(' ');
      if (s.action === 3) {
        html(
          ' <strong>You: </strong><em>' +
            "You're gonna leave her alone from now on. She's under my protection. Consider her debt annulled.</em>" +
            '<br><br>' +
            ' The man laughs out loud in response to your words. His friends stop with their doings and observe the scene, ready to jump in if any trouble would arise. <br>' +
            '<br>' +
            " He pulls out a ledger from underneath the counter, trying to demote your words to nothing that'd require him to stop doing his daily work, before responding calmly: <br>" +
            '<br>',
        );
        el('em', {}, () => {
          text("You're funny. And what would you");
          if (s.crew >= 1) {
            text(' and your little crew here');
          }
          text(' do if I refuse?');
        });
        text(' ');
      }
      text(' ');
      if (s.action === 4) {
        html(
          ' <strong>You: </strong><em>' +
            'Who wouldn’t be, considering her background. But please, enlighten me.</em><br><br>' +
            " The old guy stuffs your golden dollars in a jar behind the counter and speak out, almost happily, like he's just won the lottery: <br>" +
            '<br><em>' +
            'You know she used to work as a tell writer… Or what do you call it in that fancy place of yours… Ah, right, a reporter.  <br>' +
            '<br>' +
            " She worked for this boss, Mr. Ablon. His goons told us about her and what she did. She lured him with sweet words and her young body, but once she got a hold on the guy, she put 'er fangs in him and began to squeeze out every penny from the poor fella. They said she tried to take his company, his cash, and even kill his wife.  <br>" +
            "<br> So you better watch out if she tries it on you! Just me sayin', is all. </em> ",
        );
      }
      text(' ');
      if (s.action === 5) {
        html(
          ' <strong>You: </strong><em>' +
            "I don’t care. I make the rules in my household, so she'll fit right in, no matter what she's done.</em>" +
            "<br><br><strong>Freebooter: </strong><em>Alright. It's your life. Good luck!</em> ",
        );
      }
      text(' ');
      if (s.action === 6) {
        html(
          ' <strong>You: </strong> <em>' +
            "I'll wipe that smile of your face with my bare hands. Don’t push it. You don’t know what I'm capable of.</em>" +
            '<br><br>',
        );
        s.skillroll = random(1, 100);
        s.chance = s.manipulate;
        s.chance -= s.skillroll;
        if (s.credit >= 300) {
          s.chance += 10;
        }
        if (s.credit >= 600) {
          s.chance += 10;
        }
        if (s.crew <= 0) {
          s.chance -= 15;
        }
        if (s.crew >= 3) {
          s.chance += 15;
        }
        t.mani = true;
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html('<br><div class="tex10px"><br></div> Your threat strikes the men like a hot iron brand. ');
          if (s.crew >= 1) {
            text("It's further enhanced by your ");
            if (s.crew === 1) {
              text('follower, who stands cockily at your side.');
            } else {
              text('followers, who are flanking your sides.');
            }
          } else {
            text(
              "This is impressive, considering you're here all alone without any followers or soldiers at your side.",
            );
          }
          html(
            '<br><div class="tex10px"><br></div>' +
              " Your foe almost drops the ledger he's holding. His response is completely different in tone: <br>" +
              '<div class="tex10px"><br></div><em>' +
              "Hey, hey, take it easy, okay. She's nothing to us. Just a crazy bitch that's more trouble than she's worth. You can have her. Take her off our backs. It's no money to speak of anyway.</em>" +
              '<br><div class="tex10px"><br></div>',
          );
          s.nokym = true;
          html(
            '<center> <strong>Task successful!</strong> <br>' +
              " You've freed Nicole Boulay from her creditors! </center>",
          );
          audio('complete', 'volume', 0.8, 'play');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html('<br><br> The group of men, who have now surrounded you');
          if (s.crew >= 1) {
            text(' and your follower');
            if (s.crew >= 2) {
              text('s');
            }
          }
          html(
            ', break out in laughter at your powerless words. The older guy speaks out first: <br><br><em>' +
              "We're so scared. I think I've just shit my pants! (Laughter) <br><br>" +
              'Brothers, lets teach this guy a lesson.</em> ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.action === 7) {
        html(
          ' <strong>You: </strong><em>' +
            "I don’t think you know who I am. Do you really wanna mess with me? Let the girl go, or I'll burn this shithole-of-a-shop to the ground.</em>" +
            '<br><br>',
        );
        s.skillroll = random(1, 100);
        s.chance = s.manipulate;
        s.chance -= s.skillroll;
        if (s.crew <= 2) {
          s.chance -= 20;
        }
        if (s.credit >= 300) {
          s.chance += 10;
        }
        if (s.credit >= 600) {
          s.chance += 10;
        }
        if (s.credit >= 1000) {
          s.chance += 10;
        }
        if (s.crew >= 3) {
          s.chance += 15;
        }
        t.mani = true;
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><div class="tex10px"><br></div>' +
              ' It might as well have been the mayor of Ikaanos who just spoke out to the freebooters. Your words strike them like a branding iron, and you see how their confidence melts away completely. ',
          );
          if (s.crew <= 0) {
            text("It's especially impressive considering you're speaking to them without any backup.");
          }
          html(
            ' The old guy responds nervously:  <br><div class="tex10px"><br></div><em>' +
              "Eh… Wait a second. I think I know you. You're Joseph's brother, right? The slave trader? That's why you're interested in that girl. Okay, you can have her. We don’t wanna mess with Kymanto or their members. By the way, send our regards to Mr. Kiduro.</em>" +
              '<br><div class="tex10px"><br></div><center> <strong>Task successful!</strong> <br>' +
              " You've freed Nicole Boulay from her creditors! </center>",
          );
          audio('complete', 'volume', 0.8, 'play');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html('<br><br>');
          if (s.crew >= 1) {
            html(
              'Despite being backed by at least one follower, your words are not enough to scare the freebooters. They look at you with contempt and the old guy speaks out with a thunderous voice: <br>' +
                "<br><em>Enough! Boys, let's teach them a lesson! </em>",
            );
          } else {
            html(
              " You're brave speaking with such stark confidence despite being all alone against the freebooters. Bravery doesn’t always win the day, however. <br>" +
                '<br> The old guy laughs out loud and responds: <br><br><em>' +
                "You're funny. Now that's gonna cost you your fucking teeth. Boys, give him a beating he'll remember!</em>" +
                '  ',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 10) {
        html(' <strong>You: </strong>');
        el('em', {}, () => {
          text(' ');
          if (s.nokym !== true) {
            text(
              " Remember what I've said. If you mess with me, House Kymanto will bring down its wrath on this deplorable little place you call a store. ",
            );
          } else {
            text(
              ' And remember what I said. You don’t wanna mess with me again. Too many have made that mistake in the past. ',
            );
            delete s.nokym;
            text(' ');
          }
          html('<br><br>  Alright fellas, have a nice ');
          if (s.daycount >= 180) {
            text('evening');
          } else {
            text('day');
          }
          text('!');
        });
        html(
          '<br><br>' +
            " The man does his best to wave in a respectful manner, but you understand that you've damaged his reputation in front of the other guys. ",
        );
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 9) {
    text(' ');
    if (s.insideware !== true) {
      text(' ');
      if (s.action === 0) {
        text(' ');
        if (s.action3b === false) {
          text(' ');
          show(s.crewword, '$crewword');
          text(
            " are standing outside a smaller warehouse that's close to Dolorous Market. The soaring cacophony can easily be heard from here",
          );
          if (s.daycount >= 190 || s.daycount <= 40) {
            text(', despite the late hour');
          }
          text(
            '; barking dogs, salesmen shouting out their wares, laughing children, and the hissing from large frying pans.  ',
          );
        }
        text(' ');
        if (s.action3b === true && s.cykerguard !== 0) {
          html(
            ' You decide to survey the building more closely and observe a couple of things of interest. <br><br>' +
              " There's an ",
          );
          if (s.govent !== true) {
            link('air vent', 'QuestRoom', () => {
              s.govent = true;
            });
          } else {
            text('air vent');
          }
          html(
            ' on the backside, a <strong>large metal door</strong>' +
              ' with a keypad on the front street, and a <strong>guard</strong>' +
              ' casually strolling around the building. <br><br>',
          );
          if (s.govent === true) {
            text(
              " The air vent is big enough for an adult man to climb into, although with some difficulty that might result in injuries. It would also require the unhooking of a grate before you're able to enter. It'll be sweaty synchronizing this with the guard's patrol route. ",
            );
            if (s.build === 3) {
              text('Your stocky figure also adds a negative modification to this attempt.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.cykerguard === 0) {
          html(
            " You've killed the guard, making it considerably easier to break into the warehouse. <br><br>" +
              " But despite Watery Eyes' sprawling criminal activities, there's a small chance a law-abiding group will notice your act and call on reinforcements, especially if you linger too long inside the warehouse. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.action === 1) {
        text(' ');
        if (s.cykerguard >= 1) {
          html(
            " You run toward the entrance a couple of seconds after the guard has passed. You have about half a minute before he'll reappear from the other side. <br>" +
              '<br>',
          );
        }
        text(
          " You're now standing in front of a military class III reinforced steel door. It carries the USCD tag, meaning it was crafted on Earth and shipped to Raana several centuries ago. There are no weapons in Ikaanos than can open this baby. ",
        );
      }
      text(' ');
      if (s.action === 11) {
        el('div', { class: 'future' }, () => {
          include('Terminal');
          text(' ');
          if (s.execute === false) {
            html(' <b><center>PLEASE ENTER ACCESS CODE.<br> PRESS ENTER TO EXECUTE.</center></b> ');
          }
          text(' ');
          if (s.execute === true) {
            text(' ');
            if (s.string1 !== -1 && s.string2 !== -1 && s.string3 !== -1 && s.string4 !== -1) {
              text('  ');
              if (s.string1 === 1 && s.string2 === 0 && s.string3 === 6 && s.string4 === 6) {
                html(' <b><center>CODE ACCEPTED!<br> ACCESS GRANTED.</center></b> ');
                s.open = true;
                text(' ');
                s.gateopen = true;
                text(' ');
              } else {
                html(' <b><center> ACCESS DENIED - RESETTING CODE. <br>PLEASE TRY AGAIN. </center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
                audio('denied', 'play');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.execute === true) {
              text(' ');
              if (s.string1 === -1 || s.string2 === -1 || s.string3 === -1 || s.string4 === -1) {
                html(' <b><center>ACCESS CODE TOO SHORT.<br> RESETTING.<br>PLEASE TRY AGAIN.</center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<br><br><br><br>');
          el('center', {}, () => {
            el('h3', {}, () => {
              el('b', {}, () => {
                text(' ');
                if (s.string1 >= 0) {
                  show(s.string1, '$string1');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string2 >= 0) {
                  show(s.string2, '$string2');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string3 >= 0) {
                  show(s.string3, '$string3');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string4 >= 0) {
                  show(s.string4, '$string4');
                } else {
                  text('_');
                }
                text('  ');
              });
            });
          });
        });
      }
      text(' ');
      if (s.action === 10) {
        text(' ');
        if (s.state === 0) {
          html('<img src="Pics/qpics/guardpaper.png">');
        }
        text(' ');
        if (s.state === 1) {
          html('<img src="Pics/qpics/guardpaper.png">');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        text(' ');
        show(s.crewword, '$crewword');
        text(' place ');
        if (s.crew >= 1) {
          text('yourselves');
        } else {
          text('yourself');
        }
        html(
          ' behind an old carriage and observe the guard as he walks by.  <br><br>' +
            ' The man looks like a seasoned soldier, equipped with a shotgun, leather armor and a well-worn combat dagger. Judging by his appearance, he knows how to handle himself in a fight. ',
        );
        if (s.cykerguard === 2) {
          html(
            '<br><br>' +
              " And that's something you're well aware of after your last encounter with the fellow. He doesn’t even look bruised, having recovered surprisingly quickly from his wounds.  ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.action === 3) {
        text(' ');
        t.stealth = true;
        text(' ');
        s.skillroll = random(1, 100);
        text(' ');
        s.chance = s.masterstealth;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        if (s.mctraitmountain >= 100) {
          s.chance -= 10;
        }
        text(' ');
        if (s.crew >= 1) {
          text('You tell your follower');
          if (s.crew >= 2) {
            text('s');
          }
          text(' to wait in an adjacent alley before moving toward the grate with a small knife.');
        }
        html(
          " It's a dexterous task trying to peel it away from the ventilation hole without making any sound. <br>" +
            '<br>',
        );
        if (s.cykerguard >= 1) {
          text(' ');
          if (s.chance >= 1) {
            text(' ');
            include('Success');
            html(
              '<br><br>' +
                " It's done in a matter of seconds. You remove the obstacle, climb into the vent and pull back the grate into position before moving deeper into the shadowy hole. <br>" +
                '<br>',
            );
            t.notyet = true;
            html(' Your <strong>Stealth skill</strong> has increased by one! ');
            s.masterstealth += 1;
            text(' ');
            s.insideware = true;
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            include('Fail');
            html(
              '<br><br>' +
                " You're too slow. The grate has just begun to slide off when the guard shows up around the corner. <br>" +
                '<br><strong>Guard: </strong><em>' +
                'Hey! What the fuck are you doing? Get away from that grate before I put a second hole in your stupid ass!</em>' +
                '<br><br>',
            );
            if (s.crew === 1) {
              text(' Your follower startles the old man by suddenly appearing behind him, rushing to your rescue.');
            }
            text(' ');
            if (s.crew >= 2) {
              text('Your followers startle the old man when they appear behind him, coming to your rescue.');
            }
            text(' ');
            if (t.anselhere === true) {
              html(
                '<br><br><strong>Ansel:</strong> <em>' +
                  "Hey, fuckface! That's no way to speak to my brother. I'm gonna make you pay for it.</em> ",
              );
            }
            html(
              '<br><br>' +
                ' You must neutralize the guard while hoping that nobody notices the commotion caused by the fight. ',
            );
            t.fighttime = true;
            text(' ');
          }
          text('  ');
        }
        text(' ');
        if (s.cykerguard <= 0) {
          text(
            " With the guard dead, there's nothing stopping you from using the vent this time. However, crawling through that dark, debris-filled passage will likely leave you with a few injuries. ",
          );
          t.notyet = true;
          text(' ');
          s.insideware = true;
          text(' ');
          s.action = 1;
          text(' ');
        }
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        text('  ');
      }
      text('  ');
    }
    text(' ');
    if (s.insideware === true) {
      text(' ');
      if (s.action === 2) {
        text(' ');
        s.wentair = true;
        text(' ');
        s.tried = 0;
        text(' ');
        s.event = 0;
        html(
          " You begin crawling through a narrow steel ventilation shaft that hasn't been cleaned in at least a century. The cramped passage is littered with animal skeletons and decades of accumulated debris, coating your arms and legs in thick dust as you struggle to move forward as quietly as possible. <br>" +
            '<br> Unfortunately, a sharp iron rod slashes a nasty wound across your knee. <br><br> Your <strong>' +
            'DEXTERITY (-1)</strong> has decreased! ',
        );
        if (s.masterhealth >= 10) {
          html('<br>Your <strong>HEALTH (-5)</strong> has also decreased! ');
          s.masterhealth -= 5;
          text(' ');
        }
        s.masterdex -= 1;
        html(
          '<br><br>' +
            " After crawling for almost 20 yards, you find a hole that leads out to small bathroom. It's in a deplorable state and you avoid stepping on piles of brownish goo that looks nauseatingly familiar. <br>" +
            '<div class="tex10px"><br></div>',
        );
        s.action = 4;
      }
      text(' ');
      if (s.action === 3) {
        text(' ');
        s.tried = 0;
        text(' ');
        s.event = 0;
        html(
          " You step through the large gate and enter Cyker's warehouse, acting as discretely as you possibly can despite greeting all possible inhabitants with an echoing sound from the not-so-well lubricated door that closes behind you. <br>" +
            '<div class="tex10px"><br></div>',
        );
        s.action = 4;
      }
      text(' ');
      if (s.action === 4) {
        text(
          " There's a broad corridor in here that leads to three different rooms. A large storage area dominates the farthest end of the warehouse, which you're able to reach after passing two other rooms. One of these rooms looks like an office, with a desk, a burning lamp, and heaps of papers. ",
        );
      }
      text(' ');
      if (s.action === 6) {
        text(
          " You're inside a large storage room that's surprisingly empty, except a sledgehammer and some leftover goods lying spread out on the floor. ",
        );
        if (s.wentair === true) {
          text(
            "The air vent you crawled through to get in here sags dangerously from the ceiling. You're glad it didn't crumble into a thousand sharp metal pieces with you stuck inside.",
          );
        } else {
          text(
            'A large air drum runs along the ceiling above you, but it doesn’t seem to provide any ventilation except a quiet draft.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.action === 7) {
        text(' ');
        t.door = 0;
        text(' ');
        if (s.event === 0 && s.tried <= 2) {
          html(
            " You grab the door leading into the smaller chamber.  <br><br> Unfortunately, it's locked. <br><br>" +
              ' The door is too sturdy to remove by force, but you have <strong>three attempts</strong>' +
              ' to pick the lock before you deem it impossible to open. ',
          );
          s.tried = 0;
          text(' ');
        }
        text(' ');
        if (s.event === 1 && s.tried <= 2) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.masterint;
          text(' ');
          s.chance -= s.skillroll;
          text(' ');
          t.stealth = true;
          text(' ');
        }
        text(' ');
        if (s.event === 1 && s.tried === 0 && s.action10b !== true) {
          text(' You pull out a couple of steel needles and try to pick the lock. ');
          s.tried += 1;
          text(' ');
          s.action10b = true;
          text(' ');
          addmins(6);
          text(' ');
          s.daycount += 1;
          text(' ');
        }
        text(' ');
        if (s.event === 1 && s.tried === 1 && s.action10b !== true) {
          text(' You make another attempt at picking the lock. ');
          s.tried += 1;
          text(' ');
          s.action10b = true;
          text(' ');
          addmins(6);
          text(' ');
          s.daycount += 1;
          text(' ');
        }
        text(' ');
        if (s.event === 1 && s.tried === 2 && s.action10b !== true) {
          text(' ');
          s.tried += 1;
          text(' ');
          s.action10b = true;
          text(' You make one last attempt at picking the lock! ');
          addmins(6);
          text(' ');
          s.daycount += 1;
          text(' ');
        }
        text(' ');
        if (s.event === 1) {
          text(' ');
          if (s.chance >= 1) {
            html('<br><br>');
            include('Success');
            html('<br><br><strong>CLICK!</strong>');
            t.door = 1;
            s.lock = true;
            html("<br><br> The lock springs open and you're able to enter the room. ");
            s.event = 99;
            text(' ');
            s.tried = 99;
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            html('<br><br>');
            include('Fail');
            html('<br><br>');
            if (s.tried <= 2) {
              html(
                "It's a very complicated mechanical cylinder that makes your rattling painstakingly difficult. <br>" +
                  '<br> Try again?',
              );
            } else {
              html(
                'By now, you deem the door impossible to open. This lock is way too complicated for you.  <br><br>' +
                  " The room's contents will remain a mystery.",
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.event === 100) {
          text(' ');
          t.door = 1;
          html(
            " You're standing inside a small chamber that's illuminated by three nanite lamps. It smells strange in here. Acrid. But acrid in a way that you've never felt before. <br>" +
              '<br>' +
              " You see over ten large steel crates stacked against the wall. They carry House Cyker's insignia and look like high-tech weapon containers. Each crate has a digital lock that requires a tag of some sort, and they're too heavy to lift",
          );
          if (s.crew >= 1) {
            text(', even for a party of adventurers');
          } else {
            text(' singlehandedly');
          }
          html('.  <br><br>');
          if (s.lootedsmall !== true) {
            text("There's also a table on the opposite side, stacked with ammunition and some other goods.");
          }
          text('  ');
          if (s.showloot === true) {
            text(' ');
            s.take = 1;
            html(
              ' <strong>25 units of 7.62 ammunition added to inventory!</strong><br><strong>' +
                '40 units of 30.06 ammunition added to inventory!</strong><br><strong>' +
                '40 units of 9mm ammunition added to inventory!</strong><br>',
            );
            delete s.showloot;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 8) {
        html(
          " You're inside a makeshift office with two nanite lamps glowing eternally on the walls. <br><br>" +
            ' This is likely an old control room from when someone used the building as a factory. Thieves have long ago removed all copper pipes, making the intricate system of remaining tubes practically worthless. <br>' +
            '<br>',
        );
        if (s.ownledger !== 1) {
          text(
            " There are thousands of loose papers lying around, and a worn ledger. The ledger carries House Cyker's insignia.  ",
          );
        } else {
          text(' ');
          if (s.tookledger !== true) {
            html(
              " The ledger is indeed interesting. It's a diary for a man calling himself Frederik Amber, but also a book detailing exports and imports, business strategies, and other interesting stuff. Mr. Derwin would love taking a look at this. <br>" +
                '<br>',
            );
            include('Journal');
            text(' ');
            s.tookledger = true;
            text(' ');
            s.disp_kym = 13;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 10) {
    text(' ');
    if (s.disp_kym === 13) {
      text(' ');
      if (s.action === 0) {
        text(' ');
        s.derwin = true;
        text(' ');
        t.isinbig = true;
        html(
          ' You don’t even have time to ask the receptionist before Mr. Derwin storms out from an adjacent room. He walks up toward you with a nervous smile: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          show(s.pcFirstName, '$pcFirstName');
          text('! Welcome. Please. Follow me.');
        });
        html(
          '<br><br>' +
            ' Mr. Derwin takes you past an obscure-looking curtain into a shockingly different room, compared to the minuscule entrance hall you just left. The room looks like an east-European medieval hall, with a burning fireplace and full plate armors standing in alcoves overlooking the spacious area. <br>' +
            '<br><strong>Derwin: </strong><em>' +
            'Thing are really heating up. One of our ranches has been attacked and burned to the ground. Please, tell me you got good news.</em>' +
            ' ',
        );
      }
      text(' ');
      if (s.action === 1) {
        text(' ');
        t.isinbig = true;
        html(
          ' <strong>You:</strong> <em>' +
            "I don’t know, but I've made some interesting observations. And I found this. Let me start from the beginning.</em>" +
            '<br><br>' +
            " You tell Mr. Derwin about everything you saw and heard down in Watery Eyes, including the warehouse and its contents. He also eyes through the ledger after you've handed it over to him. <br>" +
            '<br><strong>Derwin:</strong> <em>' +
            'This is really interesting. Could you wait here for a couple of hours? Help yourself with some refreshing drinks in the meantime. I need to show this to Mr. Kiduro right away.</em>' +
            ' ',
        );
        delete s.ownledger;
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        text(' ');
        t.isinbig = true;
        html(
          " You settle into one of the comfortable chairs in the corner of the room and wait for Mr. Derwin to return. Kymanto's liquor cabinet is generously stocked with everything from tonic water to Prometheus Whiskey, allowing you to enjoy a few well-deserved drinks while you wait. <br>" +
            '<br>' +
            ' Almost three hours pass before your contact finally returns. He walks straight toward you, looking noticeably troubled. <br>' +
            '<br><strong>Mr. Derwin:</strong> <em>' +
            "We've finished going through the ledger you brought us, and... Well, it doesn't look good. It's much worse than we initially thought. Every soldier we have left is either guarding Kymanto Hall or patrolling our farmlands. We simply don't have enough men to deal with this ourselves. <br>" +
            '<br>' +
            " That's why I need you to take on a rather dangerous mission. I won't pretend it's going to be easy, but we're running out of options. <br>" +
            '<br>' +
            " This could mark a turning point in your relationship with House Kymanto. You've already proven yourself useful to us, but what I'm about to ask will take things to an entirely different level. <br>" +
            '<br> Can we count on you?</em> ',
        );
        addhours(3);
        text(' ');
        s.daycount += 30;
        text(' ');
      }
      text(' ');
      if ((s.action === 3) === true && s.event7b !== true) {
        text(' ');
        t.isinbig = true;
        html(
          ' <strong>You:</strong> <em>' +
            "Mr. Derwin, you had my brother's loyalty. And you have mine as well. Of course you can count on me. I'm in.</em>" +
            '<br><br> Mr. Derwin smiles, clearly relieved by your response. <br><br><strong>Mr. Derwin:</strong>' +
            ' <em>Excellent. I knew we could count on you. Now, let me explain the situation. <br><br>' +
            ' House Cyker has set a plan in motion to destroy us. They already control nearly every major trade in Ikaanos, with one notable exception: the slave market. And they want that too. Desperately. <br>' +
            '<br>' +
            " According to the information you've brought us, they're preparing a coordinated attack against our holdings. Within a few days, perhaps a week at most, half a dozen groups of soldiers stationed throughout Ikaanos will strike our buildings, outposts and warehouses simultaneously. <br>" +
            '<br>' +
            " If they succeed, the damage will be devastating. We'll lose much of our infrastructure in a single night, and House Kymanto may never recover from such a blow. <br>" +
            '<br>' +
            " That's why we need to act now. We have to stop them before they get the chance to launch their attack.</em>",
        );
      }
      text(' ');
      if (s.action === 3 && s.event7b === true) {
        text(' ');
        t.isinbig = true;
        html(
          ' <em>' +
            " Mr. Kiduro has ordered our remaining captains to launch coordinated attacks against these outposts, but we need you to lead one of the assaults. We're already stretched thin, and we simply don't have enough men to spare. <br>" +
            '<br>' +
            " You should expect heavy resistance. Cyker's soldiers are likely to be well-armed and equipped with heavy armor. This won't be an easy fight, but defeating them is essential if we're going to have any chance of winning this war. <br>" +
            '<br>' +
            " I suggest you hire a few mercenaries and make sure you're properly equipped with good armor and a reliable rifle, assuming you don't already have those. I'll provide you with 3,500 silver dollars to cover the expenses. That should be enough to get you started. Whatever you don't spend is yours to keep as an additional reward. <br>" +
            '<br>' +
            " Launch the assault whenever you're ready. I've marked the location on your map. It's down in the Docks. <br>" +
            '<br>' +
            " And remember, failure won't necessarily mean the end of House Kymanto, but it'll certainly put us in a much worse position. We can't afford too many setbacks at this stage. <br>" +
            "<br> Good luck out there. We're counting on you.</em><br><br><strong>" +
            '$3,500 added to Inventory!</strong>',
        );
        s.cash += 3500;
        html('<br><br> Your <strong>Influence (+250)</strong> has increased! ');
        s.credit += 250;
        html('<br><br>');
        include('Journal');
        text(' ');
        t.soldiers = true;
        text(' ');
        delete s.derwin;
        text(' ');
      }
      text(' ');
      if (s.action === 4) {
        text(' ');
        t.isinbig = true;
        html(
          ' <strong><em>' +
            "Are you sure? This will end all your associations with Kymanto Hall. You'll never be able to enter their premises again!</em>" +
            '</strong> ',
        );
      }
      text(' ');
      if (s.action === 6) {
        text(' ');
        t.isinbig = true;
        html(
          ' <strong>You: </strong><em>' +
            "Hey, Mr. Derwin. I'm just a regular guy. I like drinking beer and fucking girls. I'm not up for this shit, okay? Sorry. Count me out.</em>" +
            '<br><br> Mr. Derwin responds with frustration: <br><br><em>' +
            "Coward. If it wasn’t for your brother, I'd put a bullet through your head right away. I let you get involved, and now this? Get out of my sight!</em>" +
            '<br><br><strong>Kymanto quest line (Chapter 3) cancelled!</strong><br><strong>' +
            'Kymanto quest line (Chapter 4) cancelled!</strong><br><strong>' +
            'Kymanto quest line (Chapter 5) cancelled!</strong><br>',
        );
        delete s.derwin;
      }
      text('  ');
    }
    text(' ');
    if (s.disp_kym === 15) {
      text(' ');
      t.isinbig = true;
      text(' ');
      s.derwin = true;
      text(' ');
      if (s.action === 0) {
        html(
          " After passing a group of heavily armed security guards, you're directed by a receptionist into the grand hall, where the large fireplace casts a warm glow across the room. Two soldiers are sitting near the crackling fire. One of them has a bullet wound through his biceps, while the other is struggling to wrap a bandage around his injured arm. <br>" +
            '<br><strong>Soldier:</strong> <em>' +
            "Damn it, Frankie. Of all the professions you could've chosen, you had to become a soldier. With your tendstim allergy, no less.</em>" +
            '<br><br><strong>Frankie:</strong> <em>' +
            "Shut up, Jerry. I've... I've always managed to get by on luck.</em><br><br>" +
            ' About a minute later, Mr. Derwin emerges from a nearby passageway, walking briskly toward the two soldiers. <br>' +
            '<br><strong>Mr. Derwin:</strong> <em>' +
            "Jerry! I've arranged a place for Franklin downstairs. Get him there.</em><br><br><strong>" +
            "Jerry:</strong> <em>Thank you, sir. Come on, Frankie. Let's get you patched up properly.</em><br>" +
            '<br>' +
            ' As the two soldiers leave, Mr. Derwin turns his attention to you. His face looks tired, with dark circles beneath his eyes. He studies you for a moment before speaking. <br>' +
            '<br><strong>Mr. Derwin:</strong> <em>' +
            'I can practically smell the gunpowder on you. Tell me, did you succeed?</em> ',
        );
      }
      text(' ');
      if (s.action === 1) {
        html(
          ' <strong>You: </strong><em>' +
            'I did not. They drove us back, but disappeared from the small warehouse they were holding out in. I think they ran north.</em>' +
            '<br><br> Mr. Derwin shakes his head and sighs. <br><br><em>' +
            "We've lost many men. I'm sad to say. We're now at war. Times'll get a lot worse before they get better. You're the last one in. <br>" +
            '<br> The situation is as follows: </em> ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.disp_kym === 16) {
      text(' ');
      t.isinbig = true;
      text(' ');
      s.derwin = true;
      text(' ');
      if (s.action === 0) {
        html(
          " After passing a group of heavily armed security guards, you're directed by a receptionist into the grand hall, where the large fireplace casts a warm glow across the room. Two soldiers are sitting near the crackling fire. One of them has a bullet wound through his biceps, while the other is struggling to wrap a bandage around his injured arm. <br>" +
            '<br><strong>Soldier:</strong> <em>' +
            "Damn it, Frankie. Of all the professions you could've chosen, you had to become a soldier. With your tendstim allergy, no less.</em>" +
            '<br><br><strong>Frankie:</strong> <em>' +
            "Shut up, Jerry. I've... I've always managed to get by on luck.</em><br><br>" +
            ' About a minute later, Mr. Derwin emerges from a nearby passageway, walking briskly toward the two soldiers. <br>' +
            '<br><strong>Mr. Derwin:</strong> <em>' +
            "Jerry! I've arranged a place for Franklin downstairs. Get him there.</em><br><br><strong>" +
            "Jerry:</strong> <em>Thank you, sir. Come on, Frankie. Let's get you patched up properly.</em><br>" +
            '<br>' +
            ' As the two soldiers leave, Mr. Derwin turns his attention to you. His face looks tired, with dark circles beneath his eyes. He studies you for a moment before speaking: <br>' +
            "<br><em>You're the last one in. Report.</em> ",
        );
      }
      text(' ');
      if (s.action === 1) {
        html(
          " <strong>You: </strong><em>We've cleared the building. The Docks are free from Cyker's goons.</em>" +
            '<br><br> Derwin smiles and lets out a sigh of relief. <br><br><em>' +
            'Well done. I knew I could count on you. Now consider yourself a part of our family. <br><br>' +
            " But let's hug, drink, and lay with girls when all this is over, okay. The situation is as follows: </em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.debref === true && s.disp_kym >= 15 && s.disp_kym <= 16) {
      html(
        ' <strong>Captain Linda Holm:</strong><div class="green">Victorious!</div><br><br><strong>' +
          'Captain Franklin Boore:</strong><div class="red">Defeated</div><br><br><strong>' +
          'Guardsman Marius Esterhazy:</strong><div class="green">Victorious!</div><br><br><strong>' +
          'Soldier Trembal Ooder:</strong><div class="green">Victorious!</div><br><br>',
      );
      el('strong', {}, () => {
        text('Soldier ');
        show(s.pcFirstName, '$pcFirstName');
        text(' ');
        show(s.pcLastName, '$pcLastName');
        text(':');
      });
      text('  ');
      if (s.disp_kym === 16) {
        html('<div class="green">Victorious!</div>');
      } else {
        html('<div class="red">Defeated</div>');
        s.power_kym -= 2;
      }
      html("<br><br><strong>Kymanto's losses:</strong> 12.<br><strong>Cyker's losses:</strong> ");
      if (s.disp_kym === 15) {
        text('17');
      } else {
        text('21');
      }
      html('.<br>');
      s.power_kym -= 1;
      s.troop_cyk -= 19;
      s.troop_kym -= 12;
      delete s.debref;
    }
    text(' ');
    if (s.action === 3 && s.disp_kym >= 15 && s.disp_kym <= 16) {
      html(' <strong>Mr. Derwin:</strong> ');
      el('em', {}, () => {
        text(
          "The outcome could've been worse. Especially if you hadn’t found that ledger. Now we have to reorganize our troops and call-in reinforcements before planning our next step. ",
        );
        if (s.disp_kym === 15) {
          text('By the way, don’t be ashamed for your defeat. You survived, ready to fight another day. ');
        } else {
          text("And we're gonna need guys like you at our side. I'm happy you're with us. The ");
          show(s.pcLastName, '$pcLastName');
          text(' family name proves itself once again!');
        }
        html('<br><br> Now go. You need to rest and recover yourself. Check back in a couple of days. ');
      });
      html('<br><br><br>');
      if (s.disp_kym === 15) {
        t.reward = 200;
        t.credgain = 5;
      }
      if (s.disp_kym === 16) {
        t.reward = 1000;
        t.credgain = 150;
      }
      include('MissionComp');
      html('<br><br><center><strong>NEW SLAVE TIER UNLOCKED!</strong></center>');
      delete s.noslaves;
      s.disp_kym = 17;
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 11) {
    text(' ');
    if (s.disp_nika === 7) {
      text(' ');
      if (s.action === 0) {
        html(
          ' You enter the old wooden barracks behind Stapleton Manor. <br><br>' +
            'These crumbling, century-old buildings house at least twenty families mostly belonging to the working lower-class of the Docks district.  <br>' +
            '<br> You spot the name Belov on a worn door at the ground floor. ',
        );
      }
      text(' ');
      if (s.action === 1) {
        html(
          " You knock repeatedly for over a minute without getting any response. Then suddenly, like a snake attacking its prey, the door swings open, revealing an old man staring at you. His appearance startles you and you're unable to speak for a couple of seconds.  <br>" +
            '<br><strong>Belov: </strong><em>Yes, who are you? What do you want?</em> ',
        );
      }
      text(' ');
      if (s.action === 2) {
        html(
          ' <strong>You:</strong> <em>Nika sent me. He said you could help me with some questions.</em><br><br>' +
            ' Mr. Below breaks out in a genuine smile and invites you to his humble apartment - a one room abode with a small kitchen and a simple bathroom. <br>' +
            '<br>' +
            "The squalor inside is unbelievable; sagging ceilings, water damaged floorboards, and a smell of mildew that'll probably leave a week-long rash after you've left this place. Mr. Belov's home makes your brother's old rooms look like a Spheremaster’s mansion in comparison. <br>" +
            '<br><strong>Mr. Belov: </strong><em>' +
            'A friend of Nikolai is a friend of mine. Please, how may I help?</em> ',
        );
      }
      text(' ');
      if (s.action === 3) {
        html(
          ' <strong>You: </strong><em>' +
            "I'm gonna be frank with you, Belov. You probably know that Cyker's about to run Nikolai out of business. He's one of our most cherished shopkeepers in Western Ikaanos and I'm going to do everything in my power to help him. <br>" +
            '<br>' +
            " He said you knew where they keep goods on hold. Merch that they steal from vendors who haven’t joined their conglomerate. He's looking for a shipment that'll make or break his business. </em>" +
            '<br><br> Belov looks at you with weary eyes: <br><br><em>' +
            "Yeah. I know they took a very important delivery from him. I heard it was worth over ten thousand. A hard blow for a man who's just lost his parents. And with no wife. Anyway, Cyker keeps all that stuff in those white stone towers you see all over the Docks. They call it the long hold. But it's impossible to get in, if you're not very… inventive.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.action === 4) {
        html(
          ' <strong>You: </strong><em>' +
            "Nah, I just have a few questions really. I wanna know about the Cyker Shipping complex. And its layout. I have… A friend who've asked me about it and he needs some additional information. I need to know where they keep their long-term storage. My friend has a few missing boxes he wants to track down.</em>" +
            '<br><br><strong>Belov:</strong> <em>' +
            "I see. And just because I work with loading and transporting. Nika thought I'd know. Well, Nika's right. I've worked at that place for a long time. Anyway, yes, they keep all that in the white towers. The long hold. But tell your friend it's not easy to get in without a pass. Unless one's very inventive.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.action === 5) {
        html(
          ' <strong>Belov:</strong> <em>' +
            "This is outta my league, but I guess an ingenious daredevil could succeed somehow. The way I see it, and this comes from a man who's worked there for twenty years, you have two options: <br>" +
            '<br>' +
            ' The most obvious would be to attack the two guards watching the back entrance. Stupid, but not impossible if you do it quickly. Force your way through with a gang of mercs. </em>' +
            '<br><br> Mr. Belov lights up a cigarette before continuing: <br><br><em>' +
            " But the best option is to enter through the pond tunnel. A large pipe goin' under the white towers. It's an old irrigation thing that exits in Stapleton Pond. They built it over 300 years ago so it's not part of the towers. But it connects through a manhole leading up in the loading bay. </em>" +
            ' ',
        );
      }
      text(' ');
      if (s.action === 6) {
        html(
          " <strong>You: </strong><em>Okay. Great. Thanks. I'll give it some thought. </em><br><br>" +
            " Mr. Belov smiles and walks over to his kitchen where he pours himself a generous glass of vodka from a dirty glass bottle. Like he's rewarding himself after accomplishing a great feat. <br>" +
            '<br><strong>Belov: </strong><em>' +
            "In either way, I wish you good luck. I'll check the results in the White herald tomorrow. This will be so exciting. And tell Nika I said hi, okay?</em>" +
            '<br><br>',
        );
        el('em', {}, () => {
          text(' ');
          s.tunnelhealth = 100;
          text(' ');
        });
      }
      text('  ');
    }
    text(' ');
    if (s.disp_nika === 8) {
      text(' ');
      if (s.action1 === true) {
        html(
          ' The fight seems to have gone unnoticed for now, protected by bangs from nearby vent outlets and screams from a loading crew a couple of hundred yards away. <br>' +
            '<br>' +
            " There's an unlocked metal door in front of you, leading into the large stone tower that supposedly keeps confiscated and long-term storage goods away from potential customers. ",
        );
        delete s.tunnelhealth;
        text(' ');
        t.ent = true;
        text(' ');
        s.comesfromout = true;
        text(' ');
      }
      text(' ');
      if (s.action2 === true) {
        text(' ');
        if (s.action === 0) {
          text(' ');
          if (s.event1 === true) {
            text(' ');
            s.skillroll = random(1, 100);
            text(' ');
            s.descroll = random(5, 25);
            text(' ');
            s.chance = s.masterstrength;
            text(' ');
            s.chance -= s.skillroll;
            text(' ');
            if (s.build === 3) {
              s.chance += 10;
            }
            text(' ');
            if (s.melee >= 60) {
              s.chance += 15;
            }
            text(' ');
            if (t.ownsledge >= 1) {
              s.chance += 30;
            }
            text(' ');
            t.str = true;
            text(' ');
            t.hit = random(1, 2);
            text(' ');
            if (s.chance >= 1) {
              text(' ');
              include('Success');
              text(' ');
              s.tunnelhealth -= s.descroll;
              text(' ');
            } else {
              text(' ');
              include('Fail');
              text(' ');
            }
            html('<br><br><strong>You strike the door with a massive blow!</strong>');
            if (s.skillroll >= 50) {
              s.stampoints -= 1;
            }
            html('<br><br>');
            if (s.skillroll <= 3 && s.masterstrength <= 59) {
              text(' ');
              el('strong', {}, () => {
                el('em', {}, () => {
                  text('Your STRENGTH has increased by one!');
                  s.masterstrength += 1;
                });
              });
              html('<br><br>');
            }
            el('center', {}, () => {
              html('<strong>CONDITION (tunnel grate):</strong> ');
              if (s.tunnelhealth >= 50) {
                el('div', { class: 'green' }, () => {
                  show(s.tunnelhealth, '$tunnelhealth');
                  text('/100');
                });
              } else {
                el('div', { class: 'red' }, () => {
                  show(s.tunnelhealth, '$tunnelhealth');
                  text('/100');
                });
              }
            });
            if (s.tunnelhealth <= 0) {
              html(
                '<br><br><center><strong>The grate finally comes loose! You may now enter the tunnel.</strong>' +
                  '</center>',
              );
            }
            text('  ');
          }
          text(' ');
          if (s.tunnelhealth >= 1 && s.event1 !== true) {
            text(
              " You're standing in front of a massive concrete pipe outlet, protected by a rusty grating meant for keeping squatters away. ",
            );
            if (s.tunnelhealth === 100) {
              html(
                '<br><br>' +
                  " You have to force your way through in order to proceed. The constant stream of noise from the loading and unloading of goods, together with shouts and sharp sounds from the Cyker Shipping Hold create a cacophony of loudness that'll aid in covering any sounds you might produce during your break-in attempt.<br>" +
                  '<br> There are some sizable stones nearby but equipping a <strong>sledgehammer</strong>' +
                  ' would make this a lot easier. ',
              );
            }
            html('<br><br>');
            el('center', {}, () => {
              html('<strong>CONDITION (tunnel grate):</strong> ');
              if (s.tunnelhealth >= 50) {
                el('div', { class: 'green' }, () => {
                  show(s.tunnelhealth, '$tunnelhealth');
                  text('/100');
                });
              } else {
                el('div', { class: 'red' }, () => {
                  show(s.tunnelhealth, '$tunnelhealth');
                  text('/100');
                });
              }
            });
          }
          text('   ');
          if (s.tunnelhealth <= 0 && s.event1 !== true) {
            html(" You've forced your way through the metal grate and may enter the tunnel. <br><br><br>");
            el('center', {}, () => {
              html('<strong>CONDITION (tunnel grate):</strong> ');
              if (s.tunnelhealth >= 50) {
                el('div', { class: 'green' }, () => {
                  show(s.tunnelhealth, '$tunnelhealth');
                  text('/100');
                });
              } else {
                el('div', { class: 'red' }, () => {
                  show(s.tunnelhealth, '$tunnelhealth');
                  text('/100');
                });
              }
            });
          }
          text('   ');
        }
        text(' ');
        if (s.action === 1 && s.event2 !== true) {
          text(' ');
          show(s.crewword, '$crewword');
          text(" pass the destroyed grating and continue through the old concrete pipe. It's wide enough for ");
          if (s.crew >= 1) {
            text('you and a follower to walk side by side');
          } else {
            text('two people to walk side by side');
          }
          html(
            ', even if it means getting your feet wet. <br><br>' +
              " Your nanite lamp illuminates an entrance to another room after you've trudged half-way through the tunnel. You can either check this out or continue forward. ",
          );
          delete s.tunnelhealth;
          text(' ');
        }
        text(' ');
        if (s.event2 === true && s.event2b !== true && s.action === 1) {
          text(
            " You're standing inside a strange room with some type of panel. This must be one of those pre-severance flooding control chambers that made it possible to tame the once very unpredictable Red River back in the golden days. ",
          );
          if (s.aca >= 65) {
            text('You find this particularly interesting since you consider yourself a devoted scholar in academics.');
          }
          t.tunnelroom = true;
          html('<br><br>');
          if (s.action10 !== true) {
            text(
              ' The control panel is rusty beyond repair, but you spot a set of shiny copper pipes you know you could sell at Redhaven market once you leave this place.  ',
            );
            addmins(12);
            text(' ');
            s.daycount += 2;
            text(' ');
          } else {
            text(' ');
            if (s.action10b !== true) {
              html(' <strong><em>13 units of Merchandise added to inventory!</em></strong> ');
              s.take = 1;
              text(' ');
              s.action10b = true;
              text(' ');
              s.swag += 13;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.action === 2 && s.event3 !== true) {
          text(' ');
          addmins(6);
          text(' ');
          s.daycount += 1;
          text(' ');
          show(s.crewword, '$crewword');
          text(
            ' continue through the old pipe for another hundred yards before reaching another grate that leads out to the sea. The daylight from this opening illuminates a manhole above your ',
          );
          if (s.crew >= 1) {
            text('heads');
          } else {
            text('head');
          }
          text('. That old Russian was obviously right! This must be the way up to the holding area. ');
          if (t.genmerc !== undefined) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(" <em>That's a steep climb. Watch the ladder. It looks really old.</em> ");
          }
          text(' ');
        }
        text(' ');
        if (s.action === 2 && s.event3 === true) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.masterint;
          text(' ');
          s.chance -= s.skillroll;
          text(' ');
          t.int = true;
          html(
            " You climb up the rusty ladder and place your ear against the manhole cover, carefully listening if anyone's up there patrolling the grounds. <br>" +
              '<br>',
          );
          if (s.chance >= 1) {
            text(' ');
            include('Success');
            html("<br><br> It's completely silent. Like a coffin. You're almost certain that the building is empty. ");
            if (t.genmerc !== undefined) {
              html('<br><br>');
              el('strong', {}, () => {
                show(t.genmerc, '_genmerc');
                text(':');
              });
              html(
                ' <em>Hear anything?</em><br><br><strong>You:</strong> <em>' +
                  'No. Nothing. But we better be careful.</em> ',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            include('Fail');
            html(
              '<br><br>' +
                " The cover is too thick and you're unable to filter out the sound of dripping water from the tunnel below.  ",
            );
            if (t.genmerc !== undefined) {
              html('<br><br>');
              el('strong', {}, () => {
                show(t.genmerc, '_genmerc');
                text(':');
              });
              html(
                ' <em>Can you hear anything?</em><br><br><strong>You:</strong> <em>' +
                  'No. Nothing. But we better be careful.</em> ',
              );
            }
            text(' ');
          }
          text(' ');
          s.event3b = true;
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.action3 === true) {
        text(' ');
        if (s.action === 0) {
          text(' ');
          addmins(12);
          text(' ');
          s.daycount += 2;
          text(' ');
          if (s.comesfromout !== true) {
            text(' ');
            show(s.crewword, '$crewword');
            text(
              ' push the manhole cover aside and ascend into a large rectangular room, measuring well over 200 feet in diameter. The ceiling raises high above your head',
            );
            if (s.crew >= 1) {
              text('s');
            }
            html(
              ' and there are at least 50 different crates on the bottom floor. <br><br>' +
                ' You spot a steel stairway 20 yards to your left, obviously leading up to some form of second story. <br>' +
                '<br>',
            );
            t.say = 1;
            include('CrewSay');
            text(' ');
            if (t.ok === 1) {
              html("<em>Wow, what a place… We got some work to do if we're gonna find that shipment in here.</em>");
            }
            html('<br><br>');
          } else {
            text(' ');
            show(s.crewword, '$crewword');
            html(
              " step right through the sliding door and enter a large room that covers the entire ground floor. There's also a stairway to your left leading up to a second story. <br>" +
                '<br> You spot at least fifty wooden boxes down here on the first level alone.  <br><br>',
            );
            t.say = 2;
            include('CrewSay');
            text(' ');
            if (t.ok === 2) {
              html("<em>Boss… Man… We got some work to do... I'll start over here.</em>");
            }
            text(' ');
            delete s.comesfromout;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.action === 1) {
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          html(
            " You've searched through the first floor and found at least some valuables. <br><br>" +
              'It might be a good idea to steal more goods than just the holiday dresses Nika sent you here to fetch. Might look suspicious otherwise. ',
          );
        }
        text(' ');
        if (s.action === 2) {
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          html(
            " After climbing to the second story and rummaging through another twenty crates, you've finally found what you were looking for! <br>" +
              '<br>' +
              " There are a total of thirty holiday dresses that you tuck neatly into a large duffle bag - which also happen to find it's way into your ownership from another big crate. <br>" +
              '<br><strong>Journal updated!</strong> ',
          );
          s.disp_nika = 9;
          text(' ');
        }
        text('  ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 12) {
    text(' ');
    if (s.action === 0 && s.knowmurder !== 3) {
      text(' ');
      s.knock = true;
      html(
        " After knocking on a large, wooded door, you're told by an elderly servant to wait for Mr. Geller in the hallway.  <br>" +
          '<br>' +
          ' The professor receives you just a couple of minutes later and invites you into a large room adorned with antique furnishings. You look around curiously as the man places himself next to a fireplace and looks up at you. <br>' +
          '<br>' +
          " He's an old man, older than you'd expect, probably in his late 60s. He's dressed in a tuxedo, looking almost like he's going to wedding. His face is pale, however, and there are dark circles under his eyes, making him more fitting for a coffin than for a day of celebration. <br>" +
          '<br><strong>Professor Geller: </strong><em>"How can I help you?"</em> ',
      );
    }
    text(' ');
    if (s.action === 1) {
      html(
        ' <strong>You: </strong><em>' +
          '"I\'ve got your book. Here it is. And the thieves have been dealt with."</em><br><br>' +
          " Prof. Geller's face breaks out in a thousand wrinkles on the sight of the diary you're holding in your hands. He responds eagerly:  <br>" +
          '<br><em>' +
          '"Fantastic! I… I don\'t know what to say. I… Let me fetch you your pay. Was it 1500 dollars? I never thought I\'d see it again."</em>' +
          '<br><br>' +
          ' Professor Geller returns a couple of minutes later and hands over a pouch containing 1500 silver dollar coins. <br>' +
          '<br><em>"There, and I wish you the best of luck. Thank you so much."</em><br><br>',
      );
      t.reward = 1500;
      include('MissionComp');
      text(' ');
      s.nogeller = true;
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          '"Hey, hold your horses. I know that you\'re a murderer. I know what happened to Professor Wright."</em>' +
          '<br><br>' +
          " Your words add another ten years to Professor Geller's face. He sighs and responds after a long moment of silence: <br>" +
          "<br><em>\"I understand. You've read it. And you know who I am. You're smart.<br><br>" +
          " It was that awful monster's own fault. He corrupted my dear Joanna. She was his student. A teacher shouldn't… put their claws into his pupils like he did. And now she's gone… Living by her own corrupted choice with a cult that does… things like that to their members. Oh, by the moons it's awful just thinking about it. \"</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.action === 3) {
      html(
        ' <strong>You: </strong> <em>' +
          '"I guess I\'d do the same if that was my daughter. Your secret is safe with me Professor Geller."</em>' +
          '<br><br><strong>Professor Geller:</strong> ',
      );
      el('em', {}, () => {
        text('"Thank you');
        if (s.masterage <= 36) {
          text(', young man');
        } else {
          text(', friend');
        }
        text(
          ', I… I guess I still owe you one for not telling anyone. Come and claim that favor anytime you want. You can find me at the Historical Society during opening hours."',
        );
      });
      text(' ');
      s.disp_geller = 1;
      text(' ');
    }
    text(' ');
    if (s.knowmurder === 3 && s.wateryspec4 !== 99) {
      text(" You're at Professor Geller's house, who you are currently extorting. ");
    }
    text(' ');
    if (s.wateryspec4 === 99) {
      html(
        ' <strong>You:</strong> <em>"I will not demand any more money from you. You\'re off the hook."</em>' +
          '<br><br><strong>Prof. Geller: </strong><em>' +
          '"Thank you… Now I can live out my last remaining years in peace."</em> ',
      );
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 13) {
    text(' ');
    if (s.action === 0) {
      html(" You're standing inside Michelle's basement room. <br><br>");
      if (s.michlive === 1) {
        text(
          "The chamber is unfortunately a deplorable sight. It's not just the cockroaches and mold-infested ceiling that makes her abode so nauseating – the girl is forced to sleep on a mattress on the floor, eat from broken kitchen wares, and wash herself in a horse trench outside on the street.",
        );
      }
      text(' ');
      if (s.michlive === 2) {
        text(
          "It's a rather basic chamber with a single bed, a newly purchased carpet, and a small closet for hanging clothes and stow away personal belongings.",
        );
      }
      text(' ');
      if (s.michlive === 3) {
        text(
          "It's a nicely decorated chamber with modern paintings, a warm carpet, a large bed for two, and a double closet with more room than the girl will ever need for her meager belongings.",
        );
      }
      text(' ');
      if (s.michlive === 4) {
        text(
          "It's a luxurious chamber with a delver pelted sofa, a large bed with satin sheets, and a hand-woven tribal carpet that adds a sophistication that outmatches every other room in the neighborhood. Michelle is indeed a lucky girl living like this.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.action === 1) {
      el('div', { class: 'tex18px center bold' }, () => {
        text('APARTMENT LEVEL: ');
        if (s.michlive === 1) {
          html('<div class="red">Deplorable</div>');
        } else {
          el('div', { class: 'green' }, () => {
            if (s.michlive === 2) {
              text('Basic');
            }
            if (s.michlive === 3) {
              text('Affluent');
            }
            if (s.michlive === 4) {
              text('Sumptuous');
            }
          });
        }
      });
      html('<br><br><br>');
      el('center', {}, () => {
        html(
          '<em><strong>' +
            "Upgrading Michelle's basement room will raise her Affection toward you and unlock new interaction possibilities.</strong>" +
            '</em><br><br><br><br><br><br><br>',
        );
        if (s.michlive <= 3 && s.cash >= 300) {
          el('div', { class: 'ulvendor' }, () => {
            link('Upgrade (300$)', 'QuestRoom', () => {
              s.michlive += 1;
              s.removebutt = true;
              s.upmich = true;
              s.cash -= 300;
            });
          });
        } else {
          text(' ');
          if (s.cash <= 299) {
            html('<p class="ulvendorown">Upgrade (300$)</p>');
          } else {
            html('<p class="ulvendoriown">Max level</p>');
          }
          text(' ');
        }
      });
      if (s.upmich === true) {
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        text(' ');
        delete s.upmich;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 2) {
      text(' ');
      s.descroll = random(1, 4);
      html(' <strong>You:</strong> <em>How are you holding up?</em><br><br><strong>Michelle:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.michlive === 1) {
          text(' ');
          if (s.descroll === 1) {
            text("It's not easy. Did you just see that insect over there? It must've been over five inches long!");
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "I… I guess I'm getting by. The dormitory at The Academy was much better than this though. And that was a very simple room. ",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "It's tough. No running water. The food's bad. But at least I don’t have to walk around half-naked among a dozen guys 14 hours a day.",
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text('It could be worse. I could be living in a tar pit in the jungles somewhere. So…');
          }
          text(' ');
        }
        text(' ');
        if (s.michlive === 2) {
          text(' ');
          if (s.descroll === 1) {
            text("This is so much better. Thank you. You're a nice guy.");
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "I like it here. It's simple but clean. I got a couple of books to read. Life's much better now than a few weeks ago.",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "I'm getting by. My bed's clean, I don’t have to freeze at night. Things could be much worse. And I got you to thank for that. ",
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text("I got everything I need right here. Except company. But that'll probably improve later on.");
          }
          text(' ');
        }
        text(' ');
        if (s.michlive >= 3) {
          text(' ');
          s.action = 3;
          text(' ');
          if (s.descroll === 1) {
            text(
              "I… I don’t know what to say. I'm living like a princess here. It's fantastic. And I got you to thank for that.",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "I'm so grateful for all you've done. I feel like… I've gone from being the unluckiest to the luckiest girl in Ikaanos. Wow. I could never imagine this a month ago. Thanks!",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text('I feel like the queen of the Mastersphere. This is… fantastic. Thanks!');
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              "You're such a nice person. This place… it's fantastic. I guess Mrs. Oakton upstairs is a bit jealous, but she'll not do anything knowing that I got one of Redhaven's mightiest as my patron.",
            );
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.action === 4) {
      text(' ');
      if (s.event === 1) {
        text(' ');
        s.descroll = random(1, 5);
        text(' ');
        s.descroll2 = random(1, 5);
        text(' ');
        t.showbed = true;
        html(' <strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text('Maybe you could do something for me? Like… sharing that imperial bed together?');
          }
          text(' ');
          if (s.descroll === 2) {
            text("Now isn't there a little favor that you wanna do for me? After all I've given you?");
          }
          text(' ');
          if (s.descroll === 3) {
            text('Now how does a good girl show a man her appreciation?');
          }
          text(' ');
          if (s.descroll === 4) {
            text("So, Michelle. Isn't it time to show me what a good girl does when a master... a man is kind to her?");
          }
          text(' ');
          if (s.descroll === 5) {
            text(
              'I would like to call in this favor that you owe me. You and I, naked. In my newly purchased bed over there.',
            );
          }
          text(' ');
        });
        html('<br><br><strong>Michelle:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              'Ehm… I guess… I guess I could offer myself. You seem like a really nice guy anyway so… Alright. Sure. Now?',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'Well… If that is what it takes. I guess I could… spend some time with you on a… more personal level. I really like you so… ',
            );
            if (s.masterage >= 35) {
              text("Even if you're a lot older than I.");
            }
          }
          text(' ');
          if (s.descroll2 === 3) {
            if (s.masterage >= 46) {
              text(
                "That feels… a bit… wrong. I mean, I could be your daughter. You're an old guy and all… But… Sure, if that is what it takes. I understand that I have something a guy like you wants and after all you've done, I'll gladly make you satisfied too. But do it quick. Don’t think about me. And no anal. Okay?",
              );
            } else {
              text('Ehm… Sure, why not. I guess I owe you that much. Let me make myself ready.');
            }
          }
          text(' ');
          if (s.descroll2 >= 4) {
            text(
              "Oh… Ehm, I guess… that would be okay. I believe I owe you that. Let's make it quick, though. I have some stuff I need to do today.",
            );
          }
          text(' ');
        });
        html(
          '<br><br>' +
            " Michelle remains silent and stiff for a couple of seconds, like there's something she wants to say. Then, while looking at you with a growing blush across her face, the girl reveals what it is: <br>" +
            '<br><em>' +
            "Oh, ehm. This is really awkward but I know some guys are obsessed with… anal sex. That doesn't cut it for me, okay? I haven’t had anyone screwing my asshole. I will never let anyone in there. Just so you know.</em>" +
            '  ',
        );
      }
      text(' ');
      if (s.event === 2) {
        text(' ');
        t.charm = true;
        text(' ');
        s.skillroll = random(1, 100);
        text(' ');
        s.chance = s.mastercharm;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        if (s.masterage >= 40) {
          s.chance -= 15;
        }
        text(' ');
        if (s.manipulate >= 60) {
          s.chance += 15;
        }
        text(' ');
        s.descroll = random(1, 5);
        html(' <strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text('I... I really like you. As a person. How about... I show it to you. In that bed over there. ');
          }
          text(' ');
          if (s.descroll === 2) {
            text("Michelle. I think I'm in love with you. I'm serious. ");
            if (s.masterage >= 40) {
              text("I know I could be your uncle. Or father. But age doesn't matter. I'm still feeling the same way.");
            }
            text(
              " Let me take you. With a storm of passion. I promise you'll feel exceptionally happy after we're done.",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "Michelle. You've earned a very special place in my heart. Let me show it to you. In that bed over there. Come on.",
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text("Alright. Enough of this. I love you. And I guess you love me too. Let's try this bed out, shall we?");
          }
          text(' ');
          if (s.descroll === 5) {
            text(
              "I can't stand just looking at you. You're too sweet. Too deliciously young. I want to have sex with you. Right now!",
            );
          }
          text(' ');
        });
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          t.showbed = true;
          text(' ');
          include('Success');
          html('<br><br><strong>Michelle: </strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text("Alright. Show me. I... I've waited for company long enough. (Smile)");
            }
            text(' ');
            if (s.descroll === 2) {
              text('Well, that sounds. Very... pleasant. Okay. Follow me.');
            }
            text(' ');
            if (s.descroll === 3) {
              text("I'm all yours. I've waited for this too. And I really like you. You've been so kind to me.");
            }
            text(' ');
            if (s.descroll === 4) {
              text("Oh. Speaking frankly. I like that. Okay. I... I'm yearning for intimacy too.");
            }
            text(' ');
            if (s.descroll === 5) {
              text("Oh... You're speaking very frankly. I like that. Alright. Follow me, good Sir.");
            }
            text(' ');
          });
          html(
            '<br><br>' +
              " Michelle remains silent and stiff for a couple of seconds, like there's something she wants to say. Then, while looking at you with a growing blush across her face, the girl reveals what it is: <br>" +
              '<br><em>' +
              "Oh, ehm. This is really awkward but I know some guys are obsessed with… anal sex. That doesn't cut it for me, okay? I haven’t had anyone screwing my asshole. I will never let anyone in there. Just so you know.</em>" +
              ' ',
          );
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html('<br><br><strong>Michelle: </strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text("I... I don't feel very well right now. Maybe some other day. ");
              if (s.masterage >= 40) {
                text("Besides… It… It feels a bit weird as you're… old enough to be my dad. Okay?");
              }
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                "That sound very good and all but... I'm a bit tired. The landlady had me washing dirty clothes all day. And I fucking hate doing laundry after all that happened.",
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text("No. I'm fine where I am. I... I'm growing tired anyway. Was it something else you wanted?");
            }
            text(' ');
            if (s.descroll === 4) {
              text(
                "I'm sorry. I don't wanna do that right now, okay? You've helped me a lot but as long as I live here, I'm… free to do what I want. Right? Yes.",
              );
            }
            text(' ');
            if (s.descroll === 5) {
              text("That just sounds weird, saying it like that. No. I'm not in the mood right now, okay.");
            }
            text(' ');
          });
          text(' ');
          s.nomichsex = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 5) {
      text(' ');
      s.descroll = random(1, 3);
      html(
        "   Michelle crawls down beside you and snuggles up to your side, pulling you into a tight embrace that silently expresses her gratitude for all you've done for her so far. You can feel her breasts pressing against your chest through the thin fabric of her t-shirt.  <br>" +
          '<br>' +
          " Your cock is already hardening under the pressure of her warm body, but it isn't long before she reaches down and takes hold of it, guiding it toward her waiting mouth. <br>" +
          '<br> "Oh, yes," you moan as her lips glide over your shaft. "That\'s... ohhhh..." <br><br>' +
          ' She sucks at your manhood eagerly, bobbing her head slowly and taking you deeper and deeper into her throat. But the oral act is just a warmup for what comes next. Michelle slides the cock out from her mouth and starts jerking her panties down around her knees. She tosses them aside and climbs onto the bed between your legs. Her fingers find your stiff erection and guide it to her dripping cunt before she sinks down onto your hardness, urging you to take control. ',
      );
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      text(' ');
    }
    text(' ');
    if (s.action === 6) {
      text(' ');
      s.descroll = random(1, 5);
      html(
        ' After pounding her tight pussy for over thirty minutes, you finally explode deep within her hot depths, pumping your cum into her fertile womb in five surprisingly large squirts. The pleasure is intense, but even better is watching her face contort with a mix of submissiveness and arousal. You collapse beside her, spent, and she rolls off you, crawling back onto her own side of the bed. <br>' +
          '<br><strong>Michelle: </strong>',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll === 1) {
          text("Oh… I'm wasted. That was intense. ");
          if (s.cock >= 3) {
            text("And you're so fucking big. It felt as if you'd tear me apart.");
          }
        }
        text(' ');
        if (s.descroll === 2) {
          text('Okay… Shit. I… I have other stuff to do. See you later? ');
          if (s.cum >= 3) {
            text('I… I need to clean these bed sheets first. Your semen is all over the place. How much can you hold?');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 3) {
          text("Okay. I have some friends coming over. Maybe I'll catch you later? ");
          if (s.cum >= 3) {
            text(
              "And I really need to clean this mess up. Your spunk is all over the bed. And it's even dripping onto the floor. Yikes.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 4) {
          if (s.cock >= 2) {
            text(
              "You're so big. If feels as if you've drilled me with one of those old jackhammers people used in the old days.",
            );
          } else {
            text("That was intense. You're good (fake smile).");
          }
        }
        text(' ');
        if (s.descroll === 5) {
          text('That was really… Special…');
        }
        text(' ');
      });
      text(' ');
      if (s.npc.av6.pussyxp <= 89) {
        html("<br><br>Michelle's <strong>Vaginal skill (+1)</strong> has increased!");
        s.npc.av6.pussyxp += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.action === 9) {
      html(
        " <strong>You:</strong> <em>It's time. Come with me. I'll bring you to your new home.</em><br><br>" +
          ' The girl gets a shimmer of hope in her eyes and responds eagerly: <br><br>',
      );
      el('em', {}, () => {
        text(
          'Wow. Are you for real? This is so exciting. A new chapter in the life of Michelle Wolfe is about to begin. After you! ',
        );
        if (s.michlive >= 3) {
          text("I was actually beginning to enjoy my place here. But it's too empty for me. ");
        }
        text(' ');
        if (s.avatars >= 1) {
          text("And I'm so looking forward gettin' to know that other girl you have staying at your place.");
        }
      });
      html('<br><br>');
      t.call = 6;
      include('IncludeSlave');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 14) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' The four of you head down to <strong>The Raanic Bean</strong>' +
          ", Whitehaven Academy's official café, and place yourselves in a comfortable sofa group before being served by a familiar-looking ",
      );
      linkReplace(
        'waitress',
        () => {
          html(
            ' waitress <b>' +
              "(You're almost certain you've seen her working at Furry's Tavern a couple of years ago. As a Floor Crawler. Odd finding her here.)</b>",
          );
        },
        true,
      );
      html(
        '. <br><br><strong>Bryant:</strong> <em>I absolutely love this place. We come here all the time.</em>' +
          '<br><br> The youngest man, Harald, answers back in a cocky way: <br><br><strong>Harald:</strong>' +
          " <em>You're here because of that waitress. Just admit it, Bry! (Laughter)</em><br><br><strong>" +
          "Bryant:</strong> <em>Hey, guys. Can't blame a guy for following his natural urges!</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 === 1) {
        text(' ');
        t.showwait = 1;
        html(
          ' <strong>You:</strong> <em>That waitress? What\'s so special about her?</em><br><div class="tex10px">' +
            '<br></div>' +
            " Harald suddenly launches out like a wrool cat against Bryant, who manages to place his cup of latte calmly on the table and parry Harald's assault in one move. The speed is nothing you've ever seen before. For half a second, it looks like two young panthers fighting over a female. <br>" +
            '<div class="tex10px"><br></div><strong>Harald: </strong>',
        );
        el('em', {}, () => {
          text('Haha, ');
          show(s.pcFirstName, '$pcFirstName');
          text(
            ", this guy here, you can't believe how soft he is. He wants to save every homeless little kitten he sees.",
          );
        });
        html(
          '<br><div class="tex10px"><br></div><strong>Bryant: </strong><em>' +
            "Now, what's wrong with that, Harry? I fucking saved you didn't I? (Laughter)</em><br>" +
            '<div class="tex10px"><br></div> The two men get back in their seats and Bryant continues: <br>' +
            '<div class="tex10px"><br></div><em>' +
            "That's Bella. 20 years old. She's had a tough life. Works as a foodgiver. An Academy thrall. Legally, you could call her a slave. I've tried to get close to her but she won't answer to my respectful approaches. Which is very odd. I never usually have trouble getting a girl naked.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.adpos2 === 2) {
        text(' ');
        t.showwait = 2;
        html(
          ' <strong>You:</strong> <em>' +
            "I've seen her at Furry's. Years ago. And not in a good way. I remember her serving an entire squad of Skyguard officers with her mouth at one time. We're talking at least 30 guys. She was at the bottom of the pleasure pool, if you understand what I mean.</em>" +
            '<br><br><strong>Bryant: </strong>',
        );
        el('em', {}, () => {
          text(
            "I kinda have a kink for damaged goods. Although, I doubt she's mentally damaged by her former life. Something tells me she enjoyed her position. Or that she thinks she deserved it. Anyway. I'll send you a message ",
          );
          show(s.pcFirstName, '$pcFirstName');
          text(" when I've gotten inside her panties.");
        });
        html(
          '<br><br><strong>Harald:</strong> <em>' +
            "You're already banging four other women Bry. No time goin' to Wolf's classes if you expand your harem.</em>" +
            '<br><br><strong>Bryant: </strong><em>' +
            'I don’t sleep, remember? Not for a month. I still have many hours to kill!</em> ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " You continue your jovial conversation and decide what subject you'll present on in front of the class, when you return from the library. <br>" +
          '<br>' +
          " Watching, talking, and laughing together with the three men is like a dream. They're humble, funny, good-looking and intelligent. It's like speaking to a table of angelic creatures whose radiance is as strong as opium. <br>" +
          '<br>' +
          " But there's something that's not normal. You can feel it. Your human instincts tell you that these men are just… too good. But you can't put your finger on what it is. ",
      );
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.adpos3 === 1) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text('Hey, ');
          if (s.masterage >= 46) {
            text('kids');
          } else {
            text('guys');
          }
          text(
            ". I'm enjoying this. You're the funniest bunch I've ever come across. Trust me, I've met a lot of people",
          );
          if (s.masterage >= 46) {
            text(", considering I'm fairly old compared to you guys");
          }
          html(
            '.  And those muscles. Wow. You could wrestle space marines. And win!  <br><div class="tex10px"><br>' +
              "</div> Please, enlighten me. What's the secret?",
          );
        });
        html(
          '<br><div class="tex10px"><br></div>' +
            " The men turn silent. It's the first moment of awkwardness since you first placed yourself next to them in Professor Wolf's lecture hall. Then suddenly, Donovan, the third guy, dressed in a fish-scaled suit that blends perfectly with his dark, long hair, speaks out: <br>" +
            '<div class="tex10px"><br></div><em>' +
            "You wanna become like us? It's easy. Let me speak to one of my contacts. He can set you up. </em>" +
            '<br><div class="tex10px"><br></div><strong>Bryant: </strong><em>Hey, Don. For fuck\'s sake…</em><br>' +
            '<div class="tex10px"><br></div><strong>Donovan: </strong>',
        );
        el('em', {}, () => {
          text("It's okay Bry, I trust this guy. ");
          show(s.pcFirstName, '$pcFirstName');
          text(
            " is our buddy, right? (Laughter) I can't give you any details, just tell me if you're interested or not. No strings attached!",
          );
        });
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 2) {
        html(
          ' <strong>You: </strong><em>' +
            "Hey, Bry. It's okay. I wanna hear this. Yes, I'm interested. Tell me more.</em><br><br>" +
            ' Donovan smiles and lights up a cigarette. <br><br><strong>Donovan:</strong> ',
        );
        el('em', {}, () => {
          text(
            "Okay, I'll send some messages. Go speak to William Hanbard down in Marston Avenue tomorrow. He lives on Brooke Street. Not far from that karate school ",
          );
          if (s.karate === undefined) {
            text('someone burned down recently');
          } else {
            text('responsible for saving those slave kids not long ago');
          }
          html(". <br><br>Old Willy's gonna change your life. I hope you're ready for a fucking awesome ride!");
        });
        html('<br><br><strong>New POI added (Marston Avenue)!</strong> ');
        s.ownbooster = 0;
        text(' ');
        s.boosters = 9;
        text(' ');
        s.booster = 1;
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 3) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text("Nah. I'm happy with how things are right now. Okay ");
          if (s.masterage <= 40) {
            text('guys');
          } else {
            text('kids');
          }
          text(', what do you say? Shall we head for the library?');
        });
        html('<br><br><strong>Bryant:</strong> ');
        el('em', {}, () => {
          text('Damn right ');
          show(s.pcFirstName, '$pcFirstName');
          text("! We have some work to do. Can't sit here all day. Even if the view is pleasant.");
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 15) {
    text(' ');
    if (s.oldone2 <= 3) {
      text(' ');
      if (s.oldone2 <= 2) {
        text(' ');
        if (s.adpos === 0) {
          html(
            " You knock on the door to the Winton household, a small but fashionable stone townhouse in the better parts of Crow's End.  <br>" +
              '<div class="tex7px"><br></div>' +
              " A distant-looking woman in her 20s opens the door after a couple of seconds, like she's been waiting for someone to call on her. She's obviously alone; there are no other servants of occupants inside from what you can tell.  <br>" +
              '<div class="tex7px"><br></div><strong>You:</strong> ',
          );
          el('em', {}, () => {
            text("Hello, Miss Winton? I'm Mr. ");
            show(s.pcLastName, '$pcLastName');
            text('. I received your letter.');
          });
          html(
            '<br><div class="tex7px"><br></div>' +
              " The woman snaps out, almost like she's standing in front of an old friend that she didn’t recognize. <br>" +
              '<div class="tex7px"><br></div><strong>Miss Winton:</strong> ',
          );
          el('em', {}, () => {
            text('Oh, dear God. Please, step inside. Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. Thank you for coming.');
          });
          html(
            '<br><div class="tex7px"><br></div>' +
              ' She almost forcibly pulls you into the hallway and takes one last glance over the streets outside before closing the door. ',
          );
          if (t.genmerc !== undefined) {
            html('<br><div class="tex7px"><br></div>');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text("Boss, I'll remain here. You go and talk to the lady. ");
              if (t.genmerc === 'Bud') {
                text('(Whisper) But call on the Budman if this thing turns hot, okay? Yeah.');
              }
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.adpos === 1) {
          html(
            ' You step into a rather odd place. Large furniture, that should belong in a 100-room mansion, cover the walls in the hallway and the dining room which she leads you through, until you enter a combined office and library with a burning fireplace. You observe a bottle of chocolate liquor standing next to a chess board in here.  <br>' +
              '<div class="tex7px"><br></div><strong>Miss Winton:</strong> ',
          );
          el('em', {}, () => {
            text('Tea? Water? I can fetch that later. Please, sit down, Mr. ');
            show(s.pcLastName, '$pcLastName');
            html(
              ". I'm so glad that you could take your time. I'm really sorry for the discretion and the way I received you. Know that my mother taught me to be a proper host, so I really am sorry if you feel like I'm rushing into things. <br>" +
                '<div class="tex7px"><br></div>' +
                " But I don’t know who else I could turn to. You know… Okay, I should get to the point. This matter is about my brother. Joseph Winton. I don’t know if you've heard about him. Or about our family. And what… happened. Anyway. We inherited everything from our parents, me and my older brother, and… things went downhill after they died. Especially for my brother.  <br>" +
                '<div class="tex7px"><br></div>' +
                ' He got involved with certain shady individuals that affected him. In a bad way, and it has come to my attention that you\'ve investigated these very individuals and witnessed their doings. They call themselves "The Void Seekers". My dear Joseph completely lost himself after attending one of their so called "initiation rites". He was thrilled but spoke about things that were so… alien and so… strange. Far away from the sane, soon-to-be scholar I know him as.  <br>' +
                '<div class="tex7px"><br></div>' +
                " My brother has been missing for (faint sobbing) two months now. I've not heard a word. I… I need help finding him, I need to bring him back here. Could you look into the matter for me? Or maybe at least keep your eyes out for him?  ",
            );
          });
          text(' ');
          s.oldone2 = 3;
          text(' ');
          s.adpos = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 3) {
        html(
          ' <strong>You:</strong> <em>' +
            "Miss Winton, you can count on me. I'll do what I can to find your brother. But you gotta give me some more details. There's not much to go on, unfortunately.</em>" +
            '<br><div class="tex7px"><br></div>' +
            ' Miss Winton sighs from relief and responds with a shivering smile on her lips: <br>' +
            '<div class="tex7px"><br></div>',
        );
        el('em', {}, () => {
          text(
            "Oh. Thank you. Thank you, thank you. I have no energy left. I really need help. This is a picture of Joseph. A handsome man. Doing his morning ritual. You should be able to recognize my brother from this if you'd come across him.  ",
          );
          t.bropic = true;
          html(
            '<br><div class="tex7px"><br></div>' +
              " Anyway, I think it'll be easier than that. He's been occupying the old Winton estate out on Avonmore Island. It's in the Darkmere marches a couple of hours outside the city. It's reachable from the ferry at Darkmere, up north from Preacher's Pond. My family lived on that island when we were wealthy – but that was during my great grandfather's days. A long time ago. <br>" +
              '<div class="tex7px"><br></div>' +
              " Oh. And regarding wealth. I… I don’t know if I have enough money to pay you. I mean, I could maybe scrape up a couple of hundred dollars if I sell something in here. But… But I hope, you're okay with that. Please. I'm destitute and I'm almost going out of my mind. ",
          );
        });
        html('<br><br>');
        el('center', {}, () => {
          t.questname = 'The Prowler in the Depths (Chapter 2)';
          include('QuestStart');
        });
        s.adpos2 = 1;
        s.oldone2 = 4;
      }
      text(' ');
      if (s.adpos === 99) {
        html(
          ' <strong>You:</strong> <em>' +
            "I'm sorry to disappoint you, Miss Winton, but I've had enough of that lurking evil surrounding your brother's friends. It touched me in ways I cannot describe with words. And you better stay away from everything that has to do with the powers your brother has come in contact with.</em>" +
            '<br><div class="tex7px"><br></div> Miss Winton looks at you with sad eyes: <br><div class="tex7px">' +
            '<br></div>',
        );
        el('em', {}, () => {
          text('(Faint sobbing) I am still certain that my brother can be saved. Please, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. Think this over and return here if you change your mind. I beg you! By all the saints.');
        });
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.oldone2 <= 8) {
      text('  ');
      if (s.adpos2 === 1) {
        text(' ');
        if (s.adpos === 5) {
          html(
            ' <strong>You:</strong> <em>' +
              "Miss Winton, you don’t have to bother with that. I'll do this for your sake. For your brother's sake.</em>" +
              '<br><div class="tex7px"><br></div><strong>Miss Winton:</strong> ',
          );
          el('em', {}, () => {
            text('Oh, thank you so much, Mr. ');
            show(s.pcLastName, '$pcLastName');
            html(
              ". I will owe you a big favor. House Winton will owe you a favor. Even if it's only me and my brother left.  <br>" +
                '<div class="tex7px"><br></div>' +
                " Please return after you've found his whereabouts, and if it's possible, convince him to return to Ikaanos. I don’t think he's happy right now. We… We used to get along so nicely me and my brother. ",
            );
          });
          text(' ');
        }
        text(' ');
        if (s.adpos === 6) {
          html(
            ' <strong>You:</strong> <em>' +
              'Hmm… Miss Winton… Or may I call you Leia? Cute name. As a young female, you possess an almost endless wealth. A wealth of the flesh. How about you pay me with that instead?</em>' +
              '<br><div class="tex7px"><br></div>' +
              " Something strange ignites in Miss Winton's eyes as you give your proposal. She draws a deep breath and shivers as her lungs fill up with air. <br>" +
              '<div class="tex7px"><br></div><strong>Miss Winton:</strong> ',
          );
          el('em', {}, () => {
            text('Oh... You really are a frank man, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(
              ". (Long pause) I… I guess we could come to some form of arrangement on that point. After you've found my brother. I do have some requests, but we can talk about that later. ",
            );
          });
          html(
            '<br><div class="tex7px"><br></div> Miss Winton takes a long pause before saying: <br>' +
              '<div class="tex7px"><br></div><em>' +
              "Alright. Then it's settled. Please return here after you've found out his whereabouts. And if you could try to convince him to return to Ikaanos, I'd be eternally grateful for that too. </em>" +
              ' ',
          );
          s.wintonsex = 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.oldone2 === 3 && s.adpos === 0) {
      html(
        " You return to Miss Winton's household in Crow's End. The woman receives you inside her crammed hallway, where she asks: <br>" +
          '<div class="tex7px"><br></div><strong>You:</strong> <em>Have you given it a second thought?</em> ',
      );
      t.helpy = true;
      text(' ');
    }
    text(' ');
    if (s.oldone2 >= 4 && s.oldone2 <= 8 && s.adpos === 0 && t.helpy !== true) {
      html(
        " You knock on Miss Winton's door again. She opens after less than 30 seconds. <br>" +
          '<div class="tex7px"><br></div><strong>Miss Winton:</strong> <em>Any news on my brother yet?</em><br>' +
          '<div class="tex7px"><br></div><strong>You:</strong> <em>No, I\'m still working on the case.</em><br>' +
          '<div class="tex7px"><br></div><strong>Miss Winton:</strong> ',
      );
      el('em', {}, () => {
        text('Alright, return when you have any more information.  ');
        if (s.wintonsex >= 1) {
          text('You know your price. My… My body is ready for you.');
        }
        text(' ');
      });
      text(' ');
      t.nohelp = true;
      text(' ');
      t.helpy = true;
      text(' ');
    }
    text('  ');
    if (s.oldone2 === 9) {
      text(' ');
      if (s.adpos === 0) {
        html(
          " You knock on the door to Miss Winton's town house. It takes the usual few seconds before the young Miss Winton opens the door and lets you in. <br>" +
            '<br> She smells from roses, incense and expensive liquor. <br><br><strong>Miss Winton:</strong> <em>' +
            'Any news on my brother? You look troubled?</em> ',
        );
      }
      text(' ');
      if (s.adpos === 1) {
        html(
          ' <strong>You:</strong> <em>' +
            "I'm sorry. I bring bad news. Your brother is no longer with us. I found his body on Avonmore. Inside the house.</em>" +
            '<br><br>' +
            ' Miss Winton almost swoons as she drops down into one of the many armchairs in the hallway. <br><br>' +
            '<strong>Miss Winton:</strong> <em>' +
            "I knew it. I felt it. His presence was gone. I couldn’t reach out to him anymore. Oh… Joseph… Now… I'm all alone. The only Winton left in this despicable hellhole… (faint sobbing). I'm thankful for all your help. I think I need some time alone right now.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.adpos === 2) {
        html(
          ' <strong>You:</strong> <em>' +
            'I am truly sorry, Miss Winton. Is it okay to call you Leia? … Anyway… Is there anything I can do for you?</em>' +
            '<br><br><strong>Miss Winton:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.wintonsex === 1) {
            text(
              " No. As I said. I need some time for myself. But I will stand true to my words. Come back, tomorrow, and I'll pay you. With my body. Just as I promised. ",
            );
            t.stoppy = true;
            html(
              '<br><br>' +
                " And… Regarding my special request… Oh, sorry, Sir but this is so embarrassing. … Okay. Here it goes. (Whisper) I… There's only one thing that still makes me feel alive in this wretched world. That is… When I let a group of men… ravage my body like it's a steaming, delicious meal. Having two gentlemen use me simultaneously and ejaculate their loads inside me... Ow… It feels so wrong talking about this. You… You get my point. Okay? Return tomorrow, with a fellow male mercenary, and I'll offer myself. There's also no end to my willingness in this matter, Mr. ",
            );
            show(s.pcLastName, '$pcLastName');
            html(
              ', so please return again, how many times you want. <br><br>' +
                ' Now, I need some time to think. If you excuse me. ',
            );
          } else {
            html(
              " No, it's okay. As I said, I need some time alone now. Thank you again for helping me, even if it didn’t end like one of those nice stories I usually read about in my books.  <br>" +
                '<br> Miss Winton smiles and nods politely at you. <br><br>',
            );
            el('em', {}, () => {
              text('Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('.');
            });
            text(' ');
          }
          text(' ');
        });
        text(' ');
        s.adpos = 3;
        text(' ');
        s.oldone2 = 10;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.oldone2 === 10 && s.adpos === 0 && s.adpos2 === 0) {
      html(' You have returned to the Winton Town house. Your knocks are answered within a minute. <br><br>');
      t.ran = random(1, 5);
      html('<strong>Miss Winton:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Ah, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. How… How can I help you?');
        }
        text(' ');
        if (t.ran === 2) {
          text('Oh, hello, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. How can I be of service?');
        }
        text(' ');
        if (t.ran === 3) {
          text('Welcome back, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. ');
        }
        text(' ');
        if (t.ran === 4) {
          if (s.merce1state >= 1) {
            text('Oh, welcome back, my friends.  ');
            t.mercanswer = 2;
          } else {
            text("Oh, it's Mr. ");
            show(s.pcLastName, '$pcLastName');
            text('. I was expecting the food delivery girl. How can I help you?');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 5) {
          text(' ');
          if (s.merce1state >= 1) {
            text('Oh, hello. Please. Come in.');
            t.mercanswer = 3;
          } else {
            text('Greetings, Sir. How can I help you?');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.oldone2 === 10) {
      text(' ');
      t.fem = true;
      text(' ');
      for (t.mercs of values(s.npc)) {
        text(' ');
        if (t.mercs.sex === 1 && t.mercs.dayblock === 999 && t.mercs.age >= 18) {
          t.fem = false;
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          " You're standing in front of Miss Leia Winton, who looks at you submissively while you put your gear down in her hallway. Her frail body shivers from nervousness as she tries to act casually like the noblewoman her mother taught her to be. <br>" +
            '<br>',
        );
        if (t.fem === true) {
          html(
            '<strong>Miss Winton:</strong> <em>' +
              "I'm sorry, but… I'll only agree to this if at least one male mercenary accompanies you. Come back later. I'll be waiting.</em>",
          );
          t.nomerc = true;
          text(' ');
        }
        text(' ');
        if (t.fem !== true) {
          text(' ');
          t.mercready = true;
          text(' ');
        }
        text(' ');
        t.ran = random(1, 5);
        text(' ');
        if (t.mercready === true && s.wintonsex === 1) {
          html(
            ' <strong>Miss Winton:</strong><em>' +
              " Oh… Ehm, it was… Almost a year ago I had sex with a man. But please, don’t let that stop you from… Taking my body with all your force. Alright, I've set up a… special chair in my bedroom. Please, follow me, gentlemen.  </em>" +
              ' ',
          );
        }
        text(' ');
        if (t.mercready === true && s.wintonsex >= 2) {
          html(' <strong>Miss Winton:</strong>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("Welcome back. The chair's ready and I'm lubricated.");
            }
            text(' ');
            if (t.ran === 2) {
              text("Oh, you came back. Thanks. Ehm, I mean… I'm ready, if you're here for… that.");
            }
            text(' ');
            if (t.ran === 3) {
              text('Welcome back, gentlemen. Shall we… Head for the chair?');
            }
            text(' ');
            if (t.ran === 4) {
              text("Welcome back. I'm ready whenever you are.");
            }
            text(' ');
            if (t.ran === 5) {
              text("Are you here for… the chair? I'm ready. If you are.");
            }
            text(' ');
          });
          text(' ');
        }
        el('div', { class: 'storybottom' }, () => {
          el('center', {}, () => {
            html('<strong>Affection (Miss Winton):</strong>');
            el('div', { class: 'green' }, () => {
              show(s.wintonsex, '$wintonsex');
            });
          });
        });
      }
      text(' ');
      if (s.adpos2 === 2) {
        text(' ');
        t.wintsex = true;
        text(' ');
        if (s.wintonsex === 1) {
          html(
            ' After she has undressed, your willing but still very nervous victim places herself on something she calls "the fuck chair" – a device built especially for indulging in degrading threesomes. <br>' +
              '<br>' +
              ' The pale girl remains silent as she climbs up and places herself on the haalwood construction, while eying you submissively: <br>' +
              "<br><em>Alright. I'm yours. Now promise me, don’t hold back anything!</em><br><br>" +
              " What follows is a one-hour tour of lustful savagery and screams of arousal that echo through the entire Winton household. Leia beckons you to ravage her, pushing both you and your fellow mercenary to the edge of what the male body can endure. And there's something special that ignites inside her while you use the woman like a toy – her eyes light up with a primal energy that looks almost dangerous, like she could jump up and tear the entire building down. <br>" +
              '<br>' +
              " Her orgasms ride like waves on a stormy ocean, and the ripples running through her mouth and pussy are like an angel's mouth tugging at your shafts. The inevitable end comes, as you feel the first shoots of precum squirting out from your cockhead. <br>" +
              '<br><strong>You need to cum!</strong> ',
          );
        }
        text(' ');
        if (s.wintonsex >= 2) {
          text(' ');
          t.ran = random(1, 2);
          text(' ');
          if (t.ran === 1) {
            text(
              "Once again, you and your mercenary find yourselves hovering over Miss Winton's glistening openings, and there's no holding back as she offers her hungry holes for your entertainment. ",
            );
          }
          text(' ');
          if (t.ran === 2) {
            html(
              'Miss Winton has placed herself in her odd construction, the so called "fuck chair", and offers her holes to you by opening her mouth and spreading her legs wide apart.  <br>' +
                '<br>' +
                " It feels like you're sheathing knives as the manhoods slip into her warm body and start thrusting it like two industrial jackhammers.",
            );
          }
          html(
            '<br><br>' +
              ' Another hour passes, filled with savage sex and a sexual relief that is both exhausting and unbelievably pleasant. You become almost sad as you finally feel the first squirts of cum tunneling its way up your shaft! <br>' +
              '<br><strong>You need to cum!</strong> ',
          );
        }
        text(' ');
        s.stampoints -= 4;
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 3) {
        text(' ');
        t.wintsex = true;
        text(' ');
        t.ran = random(1, 4);
        text(' ');
        t.ran2 = random(1, 15);
        text(' ');
        t.ran3 = random(1, 4);
        text(' ');
        if (t.ran === 1) {
          html(
            "You're standing in the front lines when it happens – you drop five large squirts straight down Miss Winton's gullet while holding her head firmly in place so that no drops of your precious manjuice slips out.  <br>" +
              '<br>' +
              " But there's no risk that'll happen, as she eagerly gulps everything down and sighs from arousal as you pull out from her mouth.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "You have Miss Winton's shivering lips around your shaft when it happens and drop five large loads straight over her tongue. She swallows everything right away, like she's a desert traveler that hasn’t had water for days.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "You park your cock deep into Miss Winton's womb and place your load over her pointy cervix, which must be sore by now from all that rawness you've unleashed on the girl for the past hour.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "You slam your cock deep into Miss Winton's womb and drop six surprisingly large squirts inside her. It doesn’t take long until you feel trails of semen streaming out along the sides of your slackening shaft – and you leave a complete mess as you pull out; the chair, the floor and Miss Winton's thighs are all smeared in your white manjuice.",
          );
        }
        text(' ');
        if (s.wintonsex === 1) {
          html(
            '<br><br> Your <strong>WILLPOWER (+1)</strong> has increased!<br> Your <strong>' +
              'Copulation skill (+2)</strong> has increased! ',
          );
          s.masterwill += 1;
          text(' ');
          s.fuckskill += 2;
          text(' ');
        }
        text(' ');
        if (s.wintonsex >= 2 && t.ran2 === 1 && s.fuckskill <= 89) {
          html('<br><br> Your <strong>Copulation skill (+1)</strong> has increased! ');
          s.fuckskill += 1;
          text(' ');
        }
        html('<br><br><strong>Miss Winton:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text('Ooh… Thank you… I feel soo… strong… Thank you, thank you…');
          }
          text(' ');
          if (t.ran3 === 2) {
            text('Please… Come back soon… I love being your little sex slave. I love it… ');
          }
          text(' ');
          if (t.ran3 === 3) {
            text(
              "Oww… I can barely walk. You've fucked me raw… And… It was fantastic… Please, come back again soon. I need this.",
            );
          }
          text(' ');
          if (t.ran3 === 4) {
            text('Wow… This was… Fantastic. Thank you so much… My body feels so alive… (Cough) I can barely talk… ');
            if (t.ran <= 2) {
              text('You fucked my throat really good, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('.');
            } else {
              text(
                "Oh, MERCENARY, you ravaged my throat really… deep... So deep... I'll not be able to go to the market today. People will (cough) think I'm sick. Haha…",
              );
            }
          }
          text(' ');
        });
        text(' ');
        s.hascummed = true;
        text(' ');
        s.wintonsex += 1;
        text(' ');
        s.adpos2 = 0;
        text(' ');
        s.cumbuild = 0;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 16) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing in front of an old mansion. Its size is impressive but the building looks to be in a state of complete disrepair with broken windows, a partially collapsed roof and cracks running through the old bricks. <br>" +
          '<br>',
      );
      if (s.oldone2 <= 4) {
        html('The front door lies open, inviting anyone who wishes to step inside. <br><br>');
        if (t.gengirl !== undefined) {
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          html(' <em>This place looks… Wow… I don’t know how to describe it.</em>');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " You're standing inside the great Winton estate manor. There's a faint draft coming from all the cracked windows and open parts of the roof. <br>" +
          '<br>' +
          ' There are several corridors and hallways leading away and throughout the building. You suspect there must be at least 25 rooms here. ',
      );
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2 && s.oldone2 <= 4) {
      text(
        ' You spend some time getting your bearings and discover a couple of interesting rooms while walking through the dilapidated corridors. And it feels like a history tour as you discover a few remaining artifacts from the once prosperous Ikaanian civilization that ruled when this building was erected. ',
      );
      el('strong', {}, () => {
        if (s.merc1state >= 1) {
          html('<br><br>');
          show(s.merc1, '$merc1');
          text(': ');
          t.top = true;
        } else {
          if (s.merc2state >= 1) {
            html('<br><br>');
            show(s.merc2, '$merc2');
            text(':');
            t.top = true;
            text(' ');
          }
        }
      });
      text(' ');
      if (t.top === true) {
        html("<em>I'll cover the hallway exit while you scavenge the ground floor. Okay, boss?</em>");
      }
      html('<br><br>');
      if (t.gengirl !== undefined) {
        text(' ');
        t.wintonsay = true;
        text(' ');
        include('SlaveSay');
        text(' ');
      }
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      s.oldone2 = 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2 && s.action9 === true) {
      text(" You're standing in the hallway again after walking down a dwindling stairway. ");
      if (s.merc1state >= 1 && s.action6 !== true) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.merc1, '$merc1');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text("Fuck. It's quiet here. Almost too quiet. ");
          if (s.merce6 === 2) {
            text('Hey I found this! Great decoration for the Bud Cave back home.');
          }
        });
        text(' ');
        s.action6 = true;
        text(' ');
      }
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      s.action9 = false;
      text(' ');
    }
    text(' ');
    if (s.action10 === true) {
      html(
        " You walk up to the second level by the way of a creaking stairway that should've been renovated a century ago. <br>" +
          '<br>' +
          " The top floor is considerably less spacious than the ground floor – there's a large room filled with vials, equipment and old books – looking almost like a laboratory. There are also three empty bedchambers to the west that don't seem to contain anything of value. ",
      );
      s.action10 = false;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " You're standing inside an old library.  <br><br>" +
          ' There must be at least a thousand books in here, most of which are spoiled beyond repair by decades of rain streaming in from two broken windows. ',
      );
      if (s.action3 !== true && t.lovhere === true) {
        html(
          '<br><br><strong>Lovisa:</strong> <em>' +
            'Oh, this sight saddens my history heart. Again. This place is not healthy for me.</em> ',
        );
        s.action3 = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " You're standing inside the great hall of House Winton. Its sagging roof, spoiled floorboards and a prominent smell of mildew create a very sad sight – you conclude again that this house is way beyond repair. <br>" +
          '<br>',
      );
      if (s.action2 !== true) {
        text(' ');
        if (s.merc1state >= 1) {
          el('strong', {}, () => {
            show(s.merc1, '$merc1');
            text(':');
          });
          html(' <em>What was that? I thought I heard something.</em><br><br>');
          if (t.gengirl !== undefined) {
            el('strong', {}, () => {
              show(t.gengirl, '_gengirl');
              text(':');
            });
            html(" <em>Just rats. I hear them too. I'm more than familiar with them, trust me.</em><br><br>");
          }
          text(' ');
        }
        text(' ');
        s.action2 = true;
        text('  ');
      }
      text(' ');
      if (s.isloot2 === 1) {
        html(
          ' <strong> 15 units of Merchandise added to Inventory!<br> 6 units of Cloth added to Inventory!<br>' +
            ' 5 units of Scrap metal added to Inventory!<br> </strong> ',
        );
        s.take = 1;
        text(' ');
        s.swag += 15;
        text(' ');
        s.cloth += 6;
        text(' ');
        s.scrap += 5;
        text(' ');
        s.isloot2 = 2;
        text(' ');
      }
      text(' ');
      if (s.isloot2 !== 1 && s.isloot2 !== 2) {
        text(
          ' There are however several things in here and in a couple of the adjacent rooms that you could scavenge and sell for a profit on the markets in Ikaanos.  ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      if (s.action8 === true) {
        html(' You walk away from the metal gate. <br><br>');
        s.action15 = true;
        s.action8 = false;
      }
      html(
        " You're inside a dilapidated workroom lit by a single nanite lamp standing on an old wooden desk. This place hasn’t been used in years, at least not as an office, and it bears obvious signs of being looted a long time ago.  <br>" +
          '<br>' +
          " There's also a heavy durasteel gate visible behind two curtains, and you notice a newly installed keypad next to the doorframe.  ",
      );
      if (s.action4 !== true && s.merc1state >= 1) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.merc1, '$merc1');
          text(':');
        });
        html(' <em>So this place did hold some secrets after all. Haha!</em> ');
        s.action4 = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " You're standing inside a workroom of some sort.  <br><br>" +
          " It's in a complete mess – charts, books, cloth and other debris lie strewn across the floor in heaps that make any attempts at walking through extremely difficult. <br>" +
          "<br> There's an impressive fireplace built into the wall opposite the entrance. ",
      );
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(
        " You take a closer look at the fireplace and notice right away that something's not right. There are… claw marks on the sides, forming white streaks in the soot. There's also a bag of some sort stuck up the chimney shaft. ",
      );
    }
    text(' ');
    if (s.adpos === 9 && s.adpos3 <= 1) {
      text(' ');
      s.crash = true;
      text(
        ' The stuck bag, looking like a bundle of cloth, is actually a charred and disfigured body that falls down with a crack as its bones pulverize against the hard surface! ',
      );
      if (t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          if (t.gengirlid === 9 || t.gengirlid === 11) {
            text('Oh Moonshit! Fuuck!');
          } else {
            text('HELP! What the hell?!');
          }
          text(' Who the fuck is that?');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos3 === 2) {
      html(
        ' You decide to inspect the decaying body. It looks like the man crawled up there by himself for some reason.  <br>' +
          '<br>' +
          " It's not charred at all, as you originally thought, and the fireplace seems to have lay unused for ages. The body doesn’t emit any foul smell either. It looks almost … dried up. <br>" +
          '<br>' +
          ' The resemblance to Joseph Winton is striking and you conclude with sadness that this could be the man you were looking for. ',
      );
      if (t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        html(' <em>Are you actually touching that thing? Gross…</em> ');
      }
      html('<br><br><div class="blink_me"><strong>Journal updated!</strong></div>');
    }
    text(' ');
    if (s.adpos2 === 1) {
      text(
        " You're looking at a high-tech durasteel gate. It bears signs of someone trying to break it open, but it also seems to have been recently renovated with a new keypad and additional steel plates. ",
      );
      if (s.open === true) {
        html('<br><br> The door is open and leads into a small storage chamber. ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 2) {
      t.keying = true;
      el('div', { class: 'future' }, () => {
        include('Terminal');
        text(' ');
        if (s.execute === false) {
          html(' <b><center>PLEASE ENTER ACCESS CODE.<br> PRESS ENTER TO EXECUTE.</center></b> ');
        }
        text(' ');
        if (s.execute === true) {
          text(' ');
          if (s.string1 !== -1 && s.string2 !== -1 && s.string3 !== -1 && s.string4 !== -1) {
            text('  ');
            if (s.string1 === 2 && s.string2 === 3 && s.string3 === 0 && s.string4 === 6) {
              html(' <b><center>CODE ACCEPTED!<br> ACCESS GRANTED.</center></b> ');
              s.open = true;
              text(' ');
              s.gateopen = true;
              text(' ');
            } else {
              html(' <b><center> ACCESS DENIED - RESETTING CODE. <br>PLEASE TRY AGAIN. </center></b> ');
              s.string1 = -1;
              text(' ');
              s.string2 = -1;
              text(' ');
              s.string3 = -1;
              text(' ');
              s.string4 = -1;
              text(' ');
              s.execute = false;
              text(' ');
              audio('denied', 'play');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.execute === true) {
            text(' ');
            if (s.string1 === -1 || s.string2 === -1 || s.string3 === -1 || s.string4 === -1) {
              html(' <b><center>ACCESS CODE TOO SHORT.<br> RESETTING.<br>PLEASE TRY AGAIN.</center></b> ');
              s.string1 = -1;
              text(' ');
              s.string2 = -1;
              text(' ');
              s.string3 = -1;
              text(' ');
              s.string4 = -1;
              text(' ');
              s.execute = false;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        html('<br><br><br><br>');
        el('center', {}, () => {
          el('h3', {}, () => {
            el('b', {}, () => {
              text(' ');
              if (s.string1 >= 0) {
                show(s.string1, '$string1');
              } else {
                text('_');
              }
              text(' - ');
              if (s.string2 >= 0) {
                show(s.string2, '$string2');
              } else {
                text('_');
              }
              text(' - ');
              if (s.string3 >= 0) {
                show(s.string3, '$string3');
              } else {
                text('_');
              }
              text(' - ');
              if (s.string4 >= 0) {
                show(s.string4, '$string4');
              } else {
                text('_');
              }
              text('  ');
            });
          });
        });
      });
    }
    text(' ');
    if (s.adpos2 === 3) {
      html(
        " You're inside a small storage chamber. An adjacent, even smaller room, reveals a bedchamber with nothing of interest. <br>" +
          '<br>',
      );
      if (s.oldone3 === undefined) {
        html(
          ' There are some interesting items in the larger room, however; a pouch of golden dollars, some valuable merchandise and a couple of papers. <br>' +
            '<br>',
        );
        if (t.gengirl !== undefined) {
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          html(" <em>It's almost cozy in here. Especially compared to how it looks upstairs. </em>");
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 17) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing outside an old gazebo. The sound of croaking frogs is intense around this part of the island, like it's their mating season or something.  <br>" +
          '<br> You spot an old plaque inside with some pictures and an old text. ',
      );
      if (s.isloot !== true) {
        html(
          '<br><br>' +
            " There's also a shotgun standing against the wall, and some other interesting stuff spread across the floor. <br>" +
            '<br>',
        );
        if (t.gengirl !== undefined) {
          text(' ');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('This looks well-built. ');
            if (t.gengirlid === 1) {
              text('I know that the Wintons were wealthy and powerful back in the days. A long time ago.');
            }
          });
          html('<br><br>');
        }
        text('  ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(" Fastened to the wall inside the gazebo is a bronze plaque that tells of House Winton's glorious years. ");
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 18) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.adpos2 === 0) {
        html(
          " You're standing outside Jotter's Lane 55. It's in an unusually quiet part of Hamilton Square, far away from the busy office districts further up north. <br>" +
            '<br> This particular address is a small town house with adjacent neighbors on either side. ',
        );
      }
      text(' ');
      if (s.adpos2 === 1) {
        text(' ');
        s.knock = true;
        html(
          ' You give the door a hard knock.  <br><br> 30 second passes. One minute passes. <br><br>' +
            "  There's probably no one home. <br><br>" +
            ' You also notice that the door is locked. You need to pick the lock if you want to enter. ',
        );
      }
      text(' ');
      if (s.adpos2 === 2) {
        html(
          " There's not much to investigate here other than the front door and the small backyard that you can only access from an outside wooden gate. <br>" +
            '<br>' +
            ' You know that this neighborhood is one of the oldest parts of Ikaanos, built around 2240, in the very popular neo-medieval style that was common on Earth back then. ',
        );
      }
      text(' ');
      if (s.adpos2 === 3) {
        text(' ');
        t.stealth = true;
        text(' ');
        s.skillroll = random(1, 90);
        text(' ');
        s.chance = s.masterstealth;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        if (s.masterdex >= 50) {
          s.chance += 10;
        }
        text(' ');
        if (s.girlid === 2 || s.avIn_girlid === 2) {
          s.chance += 10;
          t.reb = true;
        }
        text(' You try to lockpick the door. ');
        if (t.reb === true) {
          html("<br><br><strong>Rebecca's presence provides a +10 bonus to all lockpick attempts!</strong> ");
        }
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html('<br><br> The door springs open! ');
          s.lock = true;
          text(' ');
          s.open = true;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html("<br><br> Damn, it's a tough lock! ");
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " You've inside the house at Jotter's Lane and look over the living room and kitchen on the ground floor. Both rooms are in a deplorable state with peeled-off paint, mildew-infested walls and a once-proud oven that is now rusty beyond repair. <br>" +
          '<br>' +
          ' There seems to be a working area on the top floor, and a stairway leading down to a basement. <br>' +
          "<br> It's eerily quiet. ",
      );
      if (s.action7 !== true && t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        html(' <em>Wow, this is almost in an even worse state than that mansion.</em> ');
        s.action7 = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.action1 !== true) {
        html(
          ' You climb up to the top floor, which is more a glorified attic than a real floor, completely dominated by a small work space area, with four mattresses along the sides. <br>' +
            '<br>' +
            ' You see some interesting notes lying on a workbench next to a cracked window on the opposite side of the staircase.',
        );
      }
      text(' ');
      if (s.action1 === true && s.oldone3 !== 5) {
        s.openbook = true;
        html(
          '<div class="written 17px padd40left padd40right"> <strong> Dear Mr. Thorndike, <br><br>' +
            " Here are the correct values for what you've requested. <br><br>" +
            ' 8876ggkjhA46Q790Kkh6gfoKbNINJ44321jj8f6Affro9W<br>' +
            ' 8876ggkjhiAggQ187LkohhvdKbNINJ4432jjiAq2uy5Wf5<br> <br><br>' +
            " And I'm warning you again, do not delve too deep into waters you know very little about. They might not be as shallow as you think. <br>" +
            '<br> Prof. Wolf </strong> </div><center> <br><br> <div class="blink_me"><em><strong>' +
            'Journal updated!</strong></em></div> </center>',
        );
        s.oldone3 = 5;
      }
      text(' ');
      if (s.action8 !== true && t.gengirl !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.gengirl, '_gengirl');
          text(':');
        });
        html(' <em>Oh, look. Cozy. Smells like piss in here.</em> ');
        s.action8 = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.prowkill !== true) {
        html(
          " You descend into a small cellar that's mainly just a narrow hallway with a reinforced door at the opposite side of the stone stairway. <br>" +
            "<br> There's a strange sound coming from the door. Like… Someone breathing. ",
        );
      } else {
        text(' The decaying abominations now lie dead in their prison. ');
      }
      text(' ');
      s.action2 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(
        ' You sweep with your nanite lamp through the bars and witness a terrifying sight. Behind the door, a fleshy lump of decaying bodies, swirling, slithering and jumping around, break out in a cacophony of cries and gnarling shouts that are as inhuman as the roar from a jungle lizard. ',
      );
      s.monsters = true;
      text(' ');
      if (s.action11 !== true) {
        text(' ');
        if (t.gengirl !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.gengirl, '_gengirl');
            text(':');
          });
          html(" <em>AIIE! By all that's sacred!</em> ");
        }
        text(' ');
        if (s.merc1state >= 1) {
          html('<br><br>');
          el('strong', {}, () => {
            show(s.merc1, '$merc1');
            text(':');
          });
          html(" <em>What the fuck's that!? Do not open that fucking door!</em> ");
        }
        text(' ');
        if (s.merc1state <= 0 && s.merc2state >= 1) {
          html('<br><br>');
          el('strong', {}, () => {
            show(s.merc2, '$merc2');
            text(':');
          });
          html(' <em>Oh shit! What the hell... Keep that fucking door closed!</em> ');
        }
        text(' ');
        s.action11 = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 19 && setup.raanaLaraPendingV1699(s.npc[s.c_npc])) {
    text('Lara refuses to marry before settling her own affairs.');
  }
  text(' ');
  if (s.questgo === 19 && !setup.raanaLaraPendingV1699(s.npc[s.c_npc])) {
    text(' ');
    t.ran = random(1, 4);
    text(' ');
    s.skillroll = random(5, 100);
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (t.sex === 1) {
        text(" You're about to propose to ");
        show(s.girlname, '$girlname');
        text('! ');
      } else {
        text(' ');
        s.chance = 0;
        text(' ');
        if (s.masterlove <= 25) {
          s.chance -= 20;
        }
        text(' ');
        if (s.masterlove <= 45) {
          s.chance -= 20;
        }
        text(' ');
        if (s.masterlove >= 60) {
          s.chance += 10;
        }
        text(' ');
        if (s.masterlove >= 75) {
          s.chance += 80;
        }
        text(' ');
        if (s.masterbeauty <= 10) {
          s.chance -= 15;
        }
        text(' ');
        if (s.masterbeauty <= 20) {
          s.chance -= 10;
        }
        text(' ');
        if (s.masterbeauty <= 40) {
          s.chance -= 10;
        }
        text(' ');
        if (s.masterbeauty >= 70) {
          s.chance += 5;
        }
        text(' ');
        if (s.masterbeauty >= 90) {
          s.chance += 15;
        }
        text(' ');
        if (s.masterbeauty >= 100) {
          s.chance += 15;
        }
        text(' ');
        if (t.npc.traitsu >= 75) {
          text(' ');
          if (s.masterbeauty <= 30) {
            s.chance -= 10;
          }
          text(' ');
          if (s.masterbeauty <= 50) {
            s.chance -= 10;
          }
          text(' ');
          if (s.masterbeauty >= 80) {
            s.chance += 15;
          }
          text(' ');
          if (s.masterbeauty >= 100) {
            s.chance += 15;
          }
          text(' ');
        }
        text(' ');
        if (s.kind >= 55) {
          s.chance += 20;
        }
        text(' ');
        if (s.masterage >= 45 && s.traitdaddy >= 60) {
          s.chance += 15;
        }
        text(' ');
        if (s.masterage >= 40 && s.traitdaddy <= 20 && s.age <= 19) {
          s.chance -= 18;
        }
        text(' ');
        if (s.masterfilth <= 19) {
          s.chance -= 5;
        }
        text(' ');
        if (s.masterfilth <= 1) {
          s.chance -= 5;
        }
        text(' ');
        if (s.scarefactor >= 3) {
          s.chance -= 20;
        }
        text(' ');
        if (s.scarefactor >= 5) {
          s.chance -= 20;
        }
        text(' ');
        if (s.willpower <= 4) {
          s.chance += 100;
        }
        text(' ');
        if (s.willpower <= 0) {
          s.chance += 100;
        }
        text(' ');
        if (s.willpower >= 30 && s.masterlove <= 59) {
          s.chance -= 15;
        }
        text(' ');
        if (s.willpower >= 20 && s.masterlove <= 39) {
          s.chance -= 15;
        }
        text(' ');
        if (s.wives >= 1) {
          s.chance -= 15;
          t.wc = 15;
          text(' ');
        }
        text(' ');
        if (s.wives >= 2) {
          s.chance -= 15;
          t.wc += 15;
          text(' ');
        }
        text(' ');
        if (s.wives >= 3) {
          s.chance -= 15;
          t.wc += 15;
          text(' ');
        }
        text(' ');
        if (s.wives >= 5) {
          s.chance -= 25;
          t.wc += 25;
          text(' ');
        }
        text(' ');
        if (s.wives >= 8) {
          s.chance -= 25;
          t.wc += 25;
          text(' ');
        }
        text(' ');
        if (s.respect >= 10) {
          text(' ');
          s.chance += 25;
          text(' ');
        }
        text(' ');
        if (t.npc.status === 5) {
          s.chance -= 100;
          text(' ');
        } else {
          if (t.npc.ostatus === 5) {
            s.chance -= 20;
          }
        }
        text(' ');
        if (t.npc.traitrela >= 1) {
          s.chance -= 150;
          text(' ');
        }
        text(' ');
        if (t.libdis === true) {
          text(' ');
          s.chance -= 100;
          text(' ');
        }
        text(' ');
        if (t.npc.traitdead >= 1) {
          s.chance -= 80;
        }
        text(' ');
        if (t.npc.traitrela >= 1) {
          s.chance -= 250;
        }
        text(' ');
        if (s.soldfam >= 1) {
          s.chance -= s.soldfam;
          t.fampen = true;
        }
        text(' ');
        if (s.daysa <= 3 && s.willpower >= 25) {
          s.chance -= 100;
        }
        text(' ');
        if (s.girlid === 13 && s.quest_cat <= 22) {
          s.chance -= 250;
          t.quest = true;
        }
        text(' ');
        if (s.girlid === 2) {
          if (s.quest_reb <= 4 || s.quest_reb === undefined) {
            s.chance -= 250;
            t.quest = true;
          }
        }
        text(' ');
        if (t.npc.lesbian >= 30 && t.npc.willpower >= 5) {
          s.chance -= t.npc.lesbian;
        }
        text(' ');
        if (s.mcrel.faith === 2 || s.mcrel.faith === 3) {
          text(' ');
          if (s.traitrel >= 4 && s.willpower >= 5 && t.npc.devotion >= 60) {
            s.chance -= 200;
            s.otherel = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.mcrel.faith >= 4) {
          text(' ');
          if (s.traitrel !== s.mcrel.faith && s.traitrel !== 0 && s.willpower >= 5 && t.npc.devotion >= 60) {
            s.chance -= 200;
            s.otherel = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        show(s.girlname, '$girlname');
        html(
          " needs to have an Affection that's <strong>Loving+</strong> or a <strong>Willpower below 5</strong>" +
            ' to have a 100% chance of accepting marriage. ',
        );
        if (s.scarefactor >= 3) {
          el('strong', {}, () => {
            show(s.girlnames, '$girlnames');
            text(' ANGER (');
            show(s.scarefactor, '$scarefactor');
            text(') is currently affecting ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' chances of accepting, however!');
          });
        }
        text(' ');
        if (t.npc.lesbian >= 30 && t.npc.willpower >= 5) {
          html('<br><br><strong>Note!</strong> ');
          show(s.girlnames, '$girlnames');
          text(' Lesbian Devotion adds an additional penalty (-');
          show(t.npc.lesbian, '_npc.lesbian');
          text(') to your chance roll!  ');
        }
        text(' ');
        if (s.otherel === true) {
          html('<br><br>');
          el('strong', {}, () => {
            text('You have an active religious conflict (chance: -200) with ');
            show(s.girlname, '$girlname');
            text('!');
          });
          text(' ');
        }
        text(' ');
        if (s.wives >= 1) {
          html('<br><br> Your current number of wives negatively affects ');
          show(s.girlnames, '$girlnames');
          text(' willingness to accept ');
          el('strong', {}, () => {
            text('(-');
            show(t.wc, '_wc');
            text(')');
          });
          text('! ');
        }
        text(' ');
      }
      html('<br><br>');
      el('strong', {}, () => {
        text('Predicted chance of ');
        show(s.girlname, '$girlname');
        text(' accepting:');
      });
      text('  ');
      if (s.chance <= -11) {
        html('<div class="red">Impossible</div>');
      }
      text(' ');
      if (s.chance <= 5 && s.chance >= -10) {
        html('<div class="red">Very Poor</div>');
      }
      text(' ');
      if (s.chance >= 6 && s.chance <= 20) {
        html('<div class="red">Poor</div>');
      }
      text(' ');
      if (s.chance >= 21 && s.chance <= 40) {
        text('Medium');
      }
      text(' ');
      if (s.chance >= 41 && s.chance <= 80) {
        html('<div class="green">High!</div>');
      }
      text(' ');
      if (s.chance >= 81) {
        html('<div class="green">100% Yes!</div>');
      }
      html('<br><br>');
      if (t.quest === true) {
        html(' <strong>Note!</strong> You must finish ');
        show(s.girlnames, '$girlnames');
        text(' character quest before proposing marriage! ');
        t.nopros = true;
        text(' ');
      } else {
        text(' In what manner do you propose?   ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text('  ');
      t.charm = true;
      text(' ');
      if (s.mastercharm >= 50) {
        s.chance += 20;
      }
      text(' ');
      if (s.mastercharm >= 70) {
        s.chance += 20;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (t.sex === 1) {
        html(' <strong>You:</strong> <em>Bro me.</em> ');
      } else {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.girlid === 1) {
            text(' ');
            if (t.ran === 1) {
              text(
                "Hey, it's no secret Mr. Robert gave you everything. But you're a grown woman now, not a child. I know how to treat you properly. Let me prove it. Will you… become my wife, ",
              );
              show(s.girlname, '$girlname');
              text('?');
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'Oh, sweet, sweet Lovisa. Your hair is golden as the sun. Will… Will you do me the honor and become my wife?',
              );
            }
            text(' ');
            if (t.ran === 3) {
              text('Lovisa. I have something to ask you. Okay, here it goes. Will you become my wife?');
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "I want you to become my wife, Lovisa. There's no one I love more dearly than you. So innocent. So young… Wow. You score ten points in all categories. ",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 11) {
            text(' ');
            if (t.ran === 1) {
              text(
                "Aria. The scourge of Ikaanos. The rebel of Celior. You are something special. And I love you. More than I've ever loved anyone before. Will you do me the honor and become my wife?",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Hey, Aria. I have something to ask you. You've lived a hard life. Lost a great deal. But I am here to lift you up. To support you, in all possible ways. And… That's because I love you. Aria… You want to marry me?",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "Aria. Come. I've been meaning to ask you something … Would you like to become my wife? Two is better than one.",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "A troop is better than a single warrior. Isn't that the rebel way of saying it? Haha, anyway. What I want to say is… Would you, Aria, like to become my wife?",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlid >= 2 && s.girlid !== 11) {
            text(' ');
            if (t.sex === 0) {
              text(' ');
              if (t.ran === 1) {
                text('Hey… Miss ');
                show(s.last, '$last');
                text('. (Affectionate smile) Would you, oh woman of my dreams, do me the honors of becoming my wife? ');
              }
              text(' ');
              if (t.ran === 2) {
                text("Hello. Ehm… I've been meaning to say this a long time. I love you, Miss ");
                show(s.last, '$last');
                text(' and… And I want to become your husband. What do you say? You want to marry me?');
              }
              text(' ');
              if (t.ran === 3) {
                text('(Long smile) Would you do me the honors of becoming my wife, ');
                show(s.girlname, '$girlname');
                text('?');
              }
              text(' ');
              if (t.ran === 4) {
                text('Hey. The moment I saw you, I know you were the ');
                if (s.age >= 20) {
                  text('woman');
                } else {
                  text('girl');
                }
                text(' of my dreams. I want to marry you. What do you say? We could conquer the world together.');
              }
              text(' ');
            } else {
              text(
                ' Hey, brother. This is a bit awkward perhaps but… How about… What if the two of us should get married? ',
              );
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Success');
          html('<br><br>');
          if (s.willpower <= 4 && s.masterlove <= 74) {
            text(' ');
            show(s.girlname, '$girlname');
            text(' is a broken sex slave and have no real say in the matter. ');
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(' responds with a fake smile on ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' face: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (s.girlid === 1) {
                text(' ');
                if (t.ran === 1) {
                  text('Of… Of course, ');
                  show(s.callname, '$callname');
                  text('. I… I would love to become your slave-wife. That means we can be together even more.');
                }
                text(' ');
                if (t.ran === 2) {
                  text('Oh. You spoil me, ');
                  show(s.callname, '$callname');
                  text('. I would… Be most honored to… Become your… To become Mrs. ');
                  show(s.pcLastName, '$pcLastName');
                  text('. ');
                  if (s.masterlove <= 60) {
                    text('(shivering voice)');
                  }
                }
                text(' ');
                if (t.ran === 3) {
                  text('Oh. Sir. You do not have to… Of course. I would be… honored.');
                }
                text(' ');
                if (t.ran === 4) {
                  text('Oh. Thank you, ');
                  show(s.callname, '$callname');
                  text(
                    ". For your kind words. Well, of course I… I'd love to… become your slave-wife. I… I feel honored (shivering voice).",
                  );
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran === 1) {
                  text('Ehm… Yes. Of course. I… I accept (fake smile).');
                }
                text(' ');
                if (t.ran === 2) {
                  text('Oh. You honor me, ');
                  show(s.callname, '$callname');
                  text('. I am of course flattered. The answer is… is… yes (fake smile).');
                }
                text(' ');
                if (t.ran === 3) {
                  text('I… I am very honored, Sir. I… Of course, I accept (shivering voice).');
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    'Do not ask me, Sir, I am whomever you want me to be. That includes Wife. Of course, I accept. Thank you.',
                  );
                }
                text(' ');
              }
              text(' ');
            });
            text('  ');
          }
          text(' ');
          if (s.willpower >= 5 && s.masterlove <= 74) {
            text(' ');
            show(s.girlname, '$girlname');
            html(
              " thinks about your proposal for what feels like an eternity, obviously heart-stricken by your perfectly placed words. It's clear that her feelings for you are still not completely genuine, however. <br>" +
                '<br>',
            );
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.girlid === 1) {
                text(' ');
                if (t.ran === 1) {
                  text(
                    "Ehm... Yikes… Yeah. I'm kinda used to getting looked after. I… I guess a marriage would benefit both of us, right? Okay. Why not. Let's do it.",
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    "Heh… Ehm… You're really cute. But… Hmm… Well, okay. I'll do it. I guess we could do something about the love part but I guess we'd both benefit from it. And I need someone to take care of me.",
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    "Oh. Straight to the point… Ehm… I… I don’t… Well… I guess it would probably make both of us happier. Okay. Let's do it!",
                  );
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    "Oh, you're so kind, Master …. But… Do you think it's… good for your reputation? Marrying a slave? … Well, okay, why not. It will definitely benefit me! I say yes!",
                  );
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran === 1) {
                  text(
                    "Your proposal is… Well… Interesting. I… I guess we could come to terms on everything. Yes. I'll do it!",
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    "Wow… I don’t know what to say. Well… It can't hurt. We can always divorce if it doesn’t work (nervous laughter). Anyway, I accept. I am in no position to refuse such a generous offer.",
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text("Haha… So straightforward. Well… Why not. It's better than living as a slave.");
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    "Wow… I don’t know what to say. Hmm… Well, I'm grateful. Beats living as a slave at least. I say yes!",
                  );
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 75) {
            html(" The girl's face lights up when she fully understands your words. <br><br>");
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.girlid === 1) {
                text(' ');
                if (t.ran === 1) {
                  text("Ooh…I thought you'd never ask, ");
                  show(s.callname, '$callname');
                  text('. Thank you! I accept! I love you.');
                }
                text(' ');
                if (t.ran === 2) {
                  text("Oh, you're so kind to me… I love you. Yes! I'll do it!");
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    "Haha… Wow. You finally did it. I've been waiting for that question. I say yes! Marriage is so romantic.",
                  );
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    "(blush) Haha… Wow. I'm the luckiest slave-girl in Ikaanos. I accept. Yes! Yes, honey! Let's do it!",
                  );
                }
                text(' ');
              } else {
                text(' ');
                t.ran = random(1, 8);
                text(' ');
                if (t.ran === 1) {
                  text("I thought you'd never ask, honey! Yes. I'll do it. ");
                  if (s.girlid === 11) {
                    text("We can't hold the marriage in Celior, but that's okay (laughter).");
                  }
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    "Oh! Wow… Yes, honey! I accept. I'd love you as my husband. Let's start the arrangements right away.",
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text("Oh you're so sweet, honey. Yes, I accept! Let's begin the preparations right away.");
                }
                text(' ');
                if (t.ran === 4) {
                  text("Wow… I… I've actually thought about this. (Long pause) Yes! Let's do it (smile).");
                }
                text(' ');
                if (t.ran === 5) {
                  text("(Long pause) Are you serious? (shriek) Yes! I'd love to. Oh Gods, I'm so happy right now. ");
                }
                text(' ');
                if (t.ran === 6) {
                  text("(Long pause) Are you for real? (broad smile) of course, I'd love to become your wife. ");
                  if (t.npc.status <= 2) {
                    text("I'm honored you decided to pick a simple girl like me.");
                  }
                }
                text(' ');
                if (t.ran === 7) {
                  text(
                    "OOH! Yes, I'd love to become your wife. I can't believe this (broad smile). Let's start the preparations right away.",
                  );
                }
                text(' ');
                if (t.ran === 8) {
                  text(
                    "(Sobbing) Are you for real? You want me as your wife? I hope you're not joking now! You better not (smile) Alright. I accept. Let's start the marriage preparations right away. Oh, honey. Wow!",
                  );
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          html('<br><br><br>');
          s.missiontake = true;
          el('center', {}, () => {
            el('div', { class: 'green' }, () => {
              html('<strong>CONGRATULATIONS!</strong><br>');
              show(s.girlname, '$girlname');
              text(' has accepted your proposal! ');
            });
          });
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html('<br><br> Unfortunately, your ');
          show(t.callit, '_callit');
          html(' doesn’t share your dreams about joining in holy wedlock. At least not right now. <br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text('  ');
          if (s.willpower <= 19) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text("Thank you, but… No… I don’t think I'm ready.");
              }
              text(' ');
              if (t.ran === 2) {
                text("I don’t want to disappoint you but I got my personal integrity to think about. No… I'm sorry.");
              }
              text(' ');
              if (t.ran === 3) {
                text("No… I… I don’t think we're ready. I'm just a simple slave.");
              }
              text(' ');
              if (t.ran === 4) {
                text("I… I don’t think we're there yet, okay? Sorry to disappoint you.");
              }
              text(' ');
              if (s.otherel === true) {
                text(
                  'Besides, we\'re not of the same faith. I think we should just continue… our "friendship" instead.',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.willpower >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.masterlove <= 19 || s.scarefactor >= 3) {
                text(' ');
                if (t.ran === 1) {
                  text("Are you for real? After all you've done? No thanks.");
                }
                text(' ');
                if (t.ran === 2) {
                  text('Haha. You must be joking. No fucking way. Are we done?');
                }
                text(' ');
                if (t.ran === 3) {
                  text('Haha… Certainly not. Are you done?');
                }
                text(' ');
                if (t.ran === 4) {
                  text("That's not gonna happen. I still feel what you've done to me…");
                }
                text(' ');
              } else {
                text(' ');
                if (t.sex === 0) {
                  text(' ');
                  if (t.ran === 1) {
                    text(
                      "(Long pause) Ehm… No. Sorry. I'm far from ready for such a deep… Engagement. I hope you understand. ",
                    );
                    if (s.girlid === 11) {
                      text("I know we made a deal about helping each other, but you're crossing a line here.");
                    }
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('Sorry to disappoint you, Sir. But my answer is no.');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text("I… I don’t know what to say. I'm not ready, however. So the answer is no.");
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text("Well. I should be flattered. But I'm not ready for that. So the answer is no. Sorry.");
                  }
                  text(' ');
                } else {
                  text(' Hey, shit! No fucking way. Okay? ');
                }
                text(' ');
              }
              text(' ');
              if (s.otherel === true) {
                text(
                  "Besides, we're from different religions. Imagine the scandal if we should join in a sanctified temple somewhere.",
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (t.sex === 0) {
            html(
              '<br><br> The heated (and failed) moment has decreased her <strong>Affection (-1)</strong>' +
                ' toward you! ',
            );
            s.masterlove -= 1;
            text(' ');
          } else {
            text(' You can almost touch the awkwardness created by your proposal. ');
            show(s.girlnames, '$girlnames');
            html(' <strong>Affection (-10)</strong> toward you has decreased!');
            s.masterlove -= 10;
            text(' ');
          }
          html("<br><br> You're able to propose again in three days! ");
          s.marno = 3;
          text(' ');
          t.nomar = true;
          text(' ');
        }
        text('  ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 2) {
      text('  ');
      t.mani = true;
      text(' ');
      if (s.manipulate >= 50) {
        s.chance += 20;
      }
      text(' ');
      if (s.manipulate >= 70) {
        s.chance += 20;
      }
      text(' ');
      s.chance -= s.skillroll;
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.girlid === 1) {
          text(' ');
          if (t.ran === 1) {
            show(s.girlname, '$girlname');
            text(
              ". Listen to me. You're a tiny girl in a big, dangerous world. There are powers out there that are ready to snatch you and grind you senseless. Believe me, you've been fortunate so far. So. It's better we get married. I promise I'll protect you, in exchange for your wife duties. What do you say?",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Alright. I've come to a decision. I want us to marry. That means you'll be free, but still under my control. Failure to agree might lead to your termination. I'll sell you to a much worse place than this. So, what do you say?",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "I've decided that we should get married. That doesn’t sound so bad, right? Raising cute little Skandi kids, and you; walking around here like Mrs. ",
            );
            show(s.pcLastName, '$pcLastName');
            text('. So. No objections I presume?');
          }
          text(' ');
          if (t.ran === 4) {
            text(
              'Lovisa? Come here. Need to talk to you. (Long pause). I think we should marry. It would be better for both of us. So, how about heading to the temple right away? Yeah, baby. This is really your lucky day.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.girlid === 2) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Alright, Rebecca. My little raider girl. It's your lucky day. We're getting married. No objections, I hope. We've left all that nay-sayin' nonsense in the jungles, right?",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text("Hey! I've decided. I want you as my wife. Raider Rebecca will become Mrs. ");
            show(s.pcLastName, '$pcLastName');
            text('. Today! So… This was good news I hope?');
          }
          text(' ');
          if (t.ran >= 3) {
            text(
              "I have some good news, Rebecca. You're gonna become my wife. Congratulations! I'll make the necessary arrangements and tell you when it's due. ",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.girlid === 11) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Alright, I'm gonna save you from a shit-load of trouble, Aria. Screw all this Mastersphere and training you to become a fuck toy for 20 years. You're gonna become my wife. Kymanto can argue however they want.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Dear Aria. I have good news. I want you, the scourge of Ikaanos, to become my wife. It'll benefit both of us. Especially you. So… Congratulations! ",
            );
          }
          text(' ');
          if (t.ran >= 3) {
            text(
              "So. Aria. I need to discuss something. I want us to marry. That'll save you from becoming a Mastersphere fuck toy for 20 years. … And… I kinda like the girl I've come to know. And if I do this favor, I hope I'll get something in return! That's one of my demands for going through with this.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.girlid >= 3 && s.girlid !== 11) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Hey, sweetheart. I've decided. We should marry. If you don’t want to, there's this old gentleman I know that collects girls in his dungeon. So, the choice is really simple. Becoming a whip slave for ten years, or turning into the lovely Mrs. ",
            );
            show(s.pcLastName, '$pcLastName');
            text(
              ' – adorned with fine clothes and enough gold to live a comfortable life? I have other girls in line, so… I need an answer now.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('Hey, ');
            show(s.girlname, '$girlname');
            text(
              ". There are dark times ahead of us. I've just gone through the ledger and I cannot support enough slaves in my household. Therefore, I've made the decision to sell you to my friend Adamant Furry. He needs Floor Crawlers for his establishment. … The only option would be… That you would agree to become my wife. A wife is something I'm in need of. So. What do you say?",
            );
          }
          text(' ');
          if (t.ran >= 3) {
            text('Hey, ');
            show(s.girlname, '$girlname');
            text(
              ". This is your lucky day. I've decided we should marry. There are several girls in line so I need an answer right away. If you don’t want to, it's perfectly okay. Unfortunately, that means I might have to disperse you at the slave market. So, what do you say, future Mrs. ",
            );
            show(s.pcLastName, '$pcLastName');
            text('?');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your words strike at ');
        show(s.girlnames, '$girlnames');
        html(' soul, turning her stiff and shaking in fear.  <br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.girlid === 1) {
            text(' ');
            if (t.ran === 1) {
              text(
                'Oh… You don’t have to… Put it that way. Okay. You make a valid point. I… I guess it would be the best for both of us. (careful smile).',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "(Shivering voice) No… Please… Okay. If it… If I only have that to choose from I… I (sobbing) I'll agree to become your wife.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text('I… I don’t know about the kids part but… I guess… That… I have no choice, do I? Alright. I agree.');
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "(Gasp) Wh… What? I… I don't. Well. Okay. When you put it that way, I don’t have much choice, do I?",
              );
            }
            text(' ');
            if (s.masterlove >= 75) {
              text(
                'But I do actually love you, you know that, right? You could have just asked in a more romantic way.',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 2) {
            text(' ');
            if (t.ran === 1) {
              text(
                '(Gasp) WHAT? Ehm… Well… Sorry, Sir. I… I guess that would be the best option. Turning it into a business agreement. (Long pause) I accept.',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text("What? I… I don’t know, man. So soon? Well… Okay… I guess I don't have much choice, do I?");
            }
            text(' ');
            if (t.ran >= 3) {
              text(
                'Ehm… What? Just like that? (Long pause) Well… Okay. I agree. I guess I don’t have much choice, right?',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 11) {
            text(' ');
            if (t.ran === 1) {
              text(
                "Oh, shit… Man… I don’t know. When you say it like that… Well… Okay. I guess it would be to the benefit of the cause. I agree. For now. Let's do this charade.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'Ehm… You think it will? Well… Maybe. It would be smart. Really fucking smart. Okay, I agree. Lead the way (smile).',
              );
            }
            text(' ');
            if (t.ran >= 3) {
              text(
                'Haha… You really know how to place your words… Well… I did mention all this before. I can become your "praised possession". It\'s okay. Even if that includes marriage. So… Yes. I accept. Happy?',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlid >= 3 && s.girlid !== 11) {
            text(' ');
            if (t.ran === 1) {
              text(
                "(Sobbing) Noo.. Please… Alright. Alright. I'll roleplay as your wife, if that is what you want. Please, just don’t sell me!",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "(Gasp) No! Please. Not that horrible place. I kinda… Like it here. Okay… (panting) I… I'll play the role as your wife. Just don’t sell me. Please.",
              );
            }
            text(' ');
            if (t.ran >= 3) {
              text(
                'No… Please. I kinda like it here… (Long pause) Okay. I… I can go through with that. Play the role as your wife. I… Accept.',
              );
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        s.missiontake = true;
        el('center', {}, () => {
          el('div', { class: 'green' }, () => {
            html('<strong>CONGRATULATIONS!</strong><br>');
            show(s.girlname, '$girlname');
            text(' has accepted your proposal! ');
          });
        });
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.girlid === 1) {
            text(' ');
            if (t.ran === 1) {
              text(
                "I… I don’t know. I think I prefer staying a maid for now. I hope… I hope that you can accept that and… And that you're not mad at me?",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "I… Wh… What? No, please… Don’t sell me. I promise I'll do better.  As a maid. I… I don’t think I'm ready to get married yet. Please. Let me prove myself!",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "I… I don’t think I'm ready for all that. Kids? At my age? Okay, not unheard of but I… I just don’t feel like it right now, okay? I have to… Decline. Sir.",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text("Are you for real? No… That's not gonna happen. Not today at least. I'm far from ready.");
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 2) {
            text(' ');
            if (t.ran === 1) {
              text("Haha… You're funny. Alright. I have stuff to do. No time joking around here.");
            }
            text(' ');
            if (t.ran === 2) {
              text("(Laughter) … Are you for real? I'm not getting married. No way! That goes against my principles.");
            }
            text(' ');
            if (t.ran >= 3) {
              text("Ehm. No, we're not. Okay? Marriage is not my thing. Sorry, dude.");
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 11) {
            text(' ');
            if (t.ran === 1) {
              text("HA! I'm not becoming your wife, okay? No way. I agreed to a lot, but not that.");
            }
            text(' ');
            if (t.ran === 2) {
              text("Nah, I think I'll pass. We're not taking this that far, okay?");
            }
            text(' ');
            if (t.ran >= 3) {
              text(
                'Haha. No worries. I would never ALLOW them to turn me into a "Mastersphere fuck toy". I\'d bite their dicks off. So, sorry. But no.',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlid >= 3 && s.girlid !== 11) {
            text(' ');
            if (t.ran === 1) {
              text(
                "You can't threaten me. This is what we'll do, Sir. I'll continue being your servant, and we'll see what the future brings, okay?",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "No… I… Don’t force me into something like this. I believe we're actually pretty well off. I'm sure you can support me. Lower my food rationing if that's really true. But I won't become your wife. Please respect that.",
              );
            }
            text(' ');
            if (t.ran >= 3) {
              text("Ehm… Wow… Well, not right now, I'm afraid. I need to think.");
            }
            text(' ');
          }
          text(' ');
          if (s.otherel === true) {
            text('Besides, we\'re not of the same faith. I think we should just continue… our "friendship" instead.');
          }
          text(' ');
        });
        html('<br><br> The forced moment has decreased her <strong>Affection (-2)</strong> toward you! ');
        s.masterlove -= 2;
        html("<br><br> You're able to propose again in three days! ");
        s.marno = 3;
        text(' ');
        t.nomar = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.adpos2 <= 0) {
        text(' ');
        if (s.credit >= 1500) {
          text(' ');
          if (s.mcrel.faith <= 3) {
            text(
              " As you're a respected member of the community, with access to Emerald Island, your marriage will be sanctioned in the great Crystal Cathedral. ",
            );
          }
          text(' ');
          if (s.mcrel.faith === 4) {
            text(
              "  As you're a landowning person in Ikaanos, the Gode of Watery Eyes, Jarl Hjalmarsson, welcomes you to marry in Odensborg, the great temple of Odin. ",
            );
          }
          text(' ');
          if (s.mcrel.faith === 5) {
            text(
              "  As you're a prominent Christian in Ikaanos, the priest of The Virgin Church of Whitehaven welcomes you to unite underneath the cross inside his magnificent building.  ",
            );
          }
          text(' ');
          if (s.mcrel.faith === 6) {
            text(
              "  As you're one of the more prominent members of \"The Eye's\" congregation, you're welcomed to unite with ",
            );
            show(s.girlname, '$girlname');
            text(' underneath the sacred symbols in the Razim Temple at The Docks. ');
          }
          text(' ');
          if (s.mcrel.faith === 8) {
            text(
              "  As a respected member of the Muslim community, you're welcomed to unite inside the mosque at Procoms, with a gold-crested carriage fetching you down in Redhaven. ",
            );
          }
          text(' ');
        } else {
          text(
            " As you're still a nobody, with no formal access to the grand halls of your faith, the marriage will take place in a local temple.  ",
          );
        }
        html('<br><br> What kind of food, celebrations and festivities should surround you and ');
        show(s.girlnames, '$girlnames');
        text(' big day? ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        text(
          " You holler a pair of local delivery boys and order them to fetch a batch of good ale, a bottle of local wine and a large trunk of fresh beats, potatoes and lentils for tonight's big feast. ",
        );
        addhours(2);
        text(' ');
        s.daycount += 20;
        text(' ');
        s.marfeast = 1;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 2) {
        text(
          ' This is going to be a great night – you order your household to fetch the finest ale, several bottles of expensive wine and a big file of pork that any potential guests will share. ',
        );
        addhours(2);
        text(' ');
        s.daycount += 20;
        text(' ');
        s.marfeast = 2;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 3) {
        html(
          ' All your associates will remember this night for weeks.  <br><br>' +
            " You hire a couple of extra servants in addition to what your household already can muster and order them to buy the finest Smithcole's Ale, New Eden pre-war wine, lizard tail meat and enough sweets and champagne to invite half of Redhaven for the festivities. ",
        );
        addhours(2);
        text(' ');
        s.daycount += 20;
        text(' ');
        s.marfeast = 3;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 4) {
        html(
          "You'd be disappointed if The White Herald wouldn't mention tonight's festivities. <br><br>" +
            ' You hire an entire crew of extra servants and tell them to fetch a unique brew of Sundsvallic Ale, New Tokyo champagne, pre-republic wine and enough food to feed the entire population of south Redhaven.  ',
        );
        addhours(3);
        text(' ');
        s.daycount += 30;
        text(' ');
        s.marfeast = 4;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' After proclaiming your intention to get married in front of a priest, the arrangements are quickly made ');
      if (s.credit >= 1500) {
        text('at the grand hall');
      } else {
        text('at the local Redhaven Temple');
      }
      text(', where ');
      if (s.marfeast === 1) {
        text('just a couple of guests have gathered for this humble occasion.');
      }
      text(' ');
      if (s.marfeast === 2) {
        text('over a dozen guests and acquaintances have gathered for this sacred occasion.');
      }
      text(' ');
      if (s.marfeast === 3) {
        text('over three dozen guests and acquaintances have gathered for this sacred and lavish occasion.');
      }
      text(' ');
      if (s.marfeast === 4) {
        text(
          'almost a hundred guests and acquaintances have seated themselves, ready to celebrate this lavish and most sacred occasion.',
        );
      }
      html('<br><br>');
      t.name = either(
        'Luke',
        'Daniel',
        'Dave',
        'Hemgaster',
        'Johan',
        'Novak',
        'Marius',
        'Rosetto',
        'Paknip',
        'Lorent',
        'Femgast',
        'Telsior',
        'Marduk',
        'Shinkel',
        'Boromar',
        'Helmgast',
        'Ormen',
        'Barfota-Gunnar',
        'Lastian',
        'Feremor',
        'Tolme',
        'David',
        'Frederik',
        'Molint',
        'Talmior',
        'Herregard',
        'Lordshir',
        'Rishi',
        'Palm',
        'Hemtmar',
        'Kalmar',
        'Tavasol',
      );
      t.lasty = either(
        'Garasone',
        'Hemmel',
        'Bianchi',
        'Helm',
        'Tarnasok',
        'Govinda',
        'Das',
        'Dazman',
        'Lindbom',
        'Meinheiser',
        'Tolle',
        'Scotia',
        'Patrim',
        'Durfhendel',
        'Kalamiti',
        'Rosegarden',
        'Jonson',
      );
      if (s.credit >= 1500) {
        text(' ');
        if (s.mcrel.faith <= 3) {
          text(
            ' The ceremony is, in accordance with the traditions of The Two Moons, relatively simple, focusing on the spiritual aspect rather than extravagance – an inheritance from The Dark Age when the church was formed. After moving through the post-Christian halls of the grand cathedral, you enter the modest Moon Chapel, where the clergy performs all sacraments under the direct influence of a red crystal once mined on the moons of Raana. Here, after a brief ceremony and the traditional exchange of vows, your priest, ',
          );
          el('strong', {}, () => {
            show(t.name, '_name');
            text(' ');
            show(t.lasty, '_lasty');
          });
          text(' proclaims:  ');
        }
        text(' ');
        if (s.mcrel.faith === 4) {
          text(
            '  After holding hands and exchanging gifts next to the great statues of Odin, Frey and Thor of Odensborg, Gode Jarl draws blood from one of your fingers and smears it over the feet of Odin while proclaiming: ',
          );
        }
        text(' ');
        if (s.mcrel.faith === 5) {
          text(
            '  After exchanging vows and rings underneath the large 15th century crucifix that dominates the altar, your priest proclaims: ',
          );
        }
        text(' ');
        if (s.mcrel.faith === 6) {
          text(
            '  After exchanging vows and answering questions asked by the priest, that stands in a pool of water that reaches up to his knees, the holy man proclaims: ',
          );
        }
        text(' ');
        if (s.mcrel.faith === 8) {
          text('  Islam marriage explained here. ');
        }
        text(' ');
      } else {
        text(' After a brief ceremony at the main altar, and the traditional exchange of vows, your ');
        if (s.traitrel.faith !== 8) {
          text('priest');
        } else {
          text('imam ');
          t.name = 'Amir';
          t.lasty = 'al-Balawi';
        }
        text(' ');
        el('strong', {}, () => {
          show(t.name, '_name');
          text(' ');
          show(t.lasty, '_lasty');
        });
        text(' proclaims:   ');
      }
      html('<br><br>');
      if (s.mcrel.faith <= 3) {
        text(' ');
        el('em', {}, () => {
          html(
            ' Thou art now joined under the holy duality – as the Moons are two, so are you.  <br><br>' +
              ' May your bond be forever and unbreakable. <br><br>' +
              ' May you live in accordance to the holy duality and nurture your other, so thou are also nurtured.  <br>' +
              '<br>' +
              " May you live in eternal balance. As the Two Moons' gravity holds them in equilibrium, may also your undying souls hold each other in equipoise. <br>" +
              '<br>' +
              ' I now pronounce you as joined – as a sacred two! May The Holy State and The Holy Church proclaim that the family of ',
          );
          show(s.pcLastName, '$pcLastName');
          html(
            ' from now and here on lives in the divine light of The Moons! <br><br>' +
              ' Rejoice, oh gathered men and women! ',
          );
        });
        text(' ');
      }
      text(' ');
      if (s.mcrel.faith === 4) {
        text('  ');
        el('em', {}, () => {
          text(' ');
          if (s.credit >= 1500) {
            text(
              ' I Tors, Frejas och Odins åsyn förklarar jag er förenade! Tillsammans kan ni nu möta livets svårigheter med ny styrka och gå mot gudarnas portar i upphöjd ära! ',
            );
          } else {
            html(
              " (Drunken voice) Okay, let's get this over with so we can star… Start the festivities. What do they say? The Gode and the Man share the wife on the holy night of unification? Haha. Just kidding. Unless you really want to, of course, Sir. Haha. <br>" +
                "<br> Okay, here it goes. My dad taught the ceremony long ago. It's really powerful!<br><br>" +
                ' Odin, stor All-father, forena dessa tvo so att de blir ett. (Incoherent mumblings). I now proclaim you man and wife! ',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.mcrel.faith === 5) {
        text('  ');
        el('em', {}, () => {
          text(' ');
          if (s.credit >= 1500) {
            text(
              ' By virtue of the authority vested in me under the eyes of the Lord, I now pronounce you husband and wife. What God joins together, let no one put asunder. ',
            );
          } else {
            text(
              ' (Yawn) B… By virtue of the authority vested in me under the eyes of the Lord, I now pronounce you husband and wife. What I… I mean, God joins together, let no one put asunder. ',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.mcrel.faith === 6) {
        html(
          '  <em>' +
            'The Eye sees everything. Go now, man and wife, as one; work together, respect each other. Know that your main purpose hereby is to nourish your other half. Know that a flower will only grow into greatness if you give it water.  <br>' +
            '<br>' +
            'Now, spiral into greatness! In the holy name of The Eye, who nourishes you with his eternal powers, I declare you man and wife!  </em>' +
            ' ',
        );
      }
      text(' ');
      if (s.mcrel.faith === 8) {
        text('  IMAM WORDS HERE. ');
      }
      text(' ');
      s.applaud = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      if (s.marfeast === 1) {
        html(
          ' You conclude your marriage with a quaint little get-together in your living room, where your fortunate wife has arranged a table for six. <br>' +
            '<br>' +
            " There's a hearty stew in the kitchen and a bottle of red wine for the couple to enjoy. Invited are a few acquaintances that congratulate you on this very special day. They've also brought some gifts – a candle, a new bedsheet and a rebound ledger that you'll be able to use for future accounting. <br>" +
            '<br>' +
            ' A couple of hours pass before you break up the party - and your guests wish you good luck with friendly handshakes, leaving you and your wife alone to spend your first night together as a couple. ',
        );
        s.cash -= 500;
        text(' ');
      }
      text(' ');
      if (s.marfeast === 2) {
        html(
          ' You move your guests over to your living room, where your servants have prepared a large table that will be able to seat everyone invited. <br>' +
            '<br>' +
            ' The kitchen is stuffed with different kinds of food and there are enough wine bottles and ale to make everyone feel satisfied and relaxed. <br>' +
            "<br> You're given many household gifts – scented candles, new chinaware, a silver bracelet for ",
        );
        show(s.girlname, '$girlname');
        html(
          " and a painting that'll look good in your bedroom. <br><br>" +
            ' Several hours pass and your friends sing songs, hold speeches and congratulate you and your new wife for joining together in holy wedlock. Before leaving you and ',
        );
        show(s.girlname, '$girlname');
        html(
          ' alone to spend your first night together as formally married, they wish you good luck with a series of hugs, handshakes and dirty jokes. <br>' +
            '<br> Your <strong>Influence (+200)</strong> has increased!<br>',
        );
        show(s.girlnames, '$girlnames');
        html(' <strong>Happiness (+5)</strong> and <strong>Affection (+5)</strong> toward you have increased! ');
        s.cash -= 2500;
        text(' ');
        s.credit += 200;
        text(' ');
        s.happiness += 5;
        text(' ');
        s.masterlove += 5;
        text(' ');
      }
      text(' ');
      if (s.marfeast === 3) {
        html(
          " What follows is nothing but a splendid party in a Redhaven hall that you've rented for this occasion. It's filled with luxurious food, decorations and other paraphernalia that'll leave a lasting mark on everyone invited.  <br>" +
            '<br> You receive many gifts, to ',
        );
        show(s.girlnames, '$girlnames');
        html(
          ' delight; golden bracelets, earrings, paintings, chinaware and garden decorations. <br><br>' +
            " There's also one special pre-severance gift that's really unique:<br><br>",
        );
        t.ran = random(1, 4);
        if (t.ran === 1) {
          html(
            'A signed <em>Michale Graves</em>' +
              " poster from 2026 that'll be the awe of everyone invited to your parties. <strong>" +
              '+150 extra Influence gained!</strong>',
          );
          s.credit += 150;
        }
        text('  ');
        if (t.ran === 2) {
          html(
            "A priceless Russian WW3 artillery shell casing (ca 2030) that'll excite anyone invited to your household – as well as inspire you to read up on academical subjects. <strong>" +
              '+50 extra Influence gained!</strong> ',
          );
          if (s.aca <= 129) {
            html('Your <strong>Academic skill (+1)</strong> has increased! ');
            s.aca += 1;
            text(' ');
          }
          s.credit += 50;
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'A signed, 1st edition "SkyWrite 1.0" book – written by Daniel Esterhazy back in the late 21nd century. You\'ll not be able to stop yourself from reading this priceless artifact, and it\'s sure to inspire your technological understanding. ',
          );
          if (s.tech <= 128) {
            html('Your <strong>Science skill (+2)</strong> has increased! ');
            s.tech += 2;
          }
        }
        text(' ');
        if (t.ran === 4) {
          html(
            'A 19th century kitchen pot, made from copper. These priceless artifacts are in high demand and a sign that your household is both wealthy and influential. <strong>' +
              '+100 extra Influence gained!</strong>',
          );
          s.credit += 100;
        }
        html('<br><br> Your <strong>Influence (+600)</strong> has increased!<br>');
        show(s.girlnames, '$girlnames');
        html(
          ' <strong>Happiness (+15)</strong>, <strong>Respect (+1)</strong> and <strong>' +
            'Affection (+15)</strong> toward you have increased!<br>',
        );
        if (s.masterwill <= 89) {
          html('Your <strong>WILLPOWER (+1)</strong> has increased!');
          s.masterwill += 1;
        }
        text(' ');
        s.cash -= 7000;
        text(' ');
        s.credit += 600;
        text(' ');
        s.respect += 1;
        text(' ');
        s.happiness += 15;
        text(' ');
        s.masterlove += 15;
        text(' ');
      }
      text(' ');
      if (s.marfeast === 4) {
        html(
          " You take your large group of guests over to the old Hamilton Opera building, which you've rented for this special occasion.  <br>" +
            '<br>' +
            " The following festivities is one of Ikaanos' absolute party magnets that night, pulling in prostitutes, troubadours, freebooters and other dignified, but uninvited, guests. It makes you an even more renowned member of the Ikaanian society than before, and you're able to bask in all the attention for the entire night, feeling like a king that's just been crowned. <br>" +
            "<br> Among the large amounts of gifts you receive, there's one thing that sticks out: ",
        );
        t.ran = random(1, 5);
        html('<br><br>');
        if (t.ran === 1) {
          text(
            'An incredible hand-painted psychedelic piece of art from the Esterhazy institution (ca 2090). Your mind goes into second gear by just watching the impossible geometric design, which immediately spurs both your intellect and imagination. ',
          );
          if (s.masterint <= 119) {
            html('Your <strong>Intelligence (+1)</strong> has increased! ');
            s.masterint += 1;
          }
        }
        text(' ');
        if (t.ran === 2) {
          html(
            'A jewel-crested late-21st century <em>cook &amp; household book</em>' +
              ' printed in the fabled gawar offset. Going through its pages will feel like a dream for ',
          );
          show(s.girlname, '$girlname');
          html(
            ', whose <strong>Domestic (+1)</strong> and <strong>INTELLIGENCE (+1)</strong>' +
              ' will benefit as a result (cap: 120). ',
          );
          if (s.av_domestic <= 119) {
            s.av_domestic += 1;
          }
          if (s.av_int <= 119) {
            s.av_int += 1;
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          html(
            'A priceless and genuine mid-20th century Scandinavian painting, called "hötorgskonst", whose alien nature motives will rouse awe and appreciation in your guests. <strong>' +
              '+250 additional Influence added!</strong>',
          );
          s.credit += 250;
          text(' ');
        }
        text(' ');
        if (t.ran === 4) {
          html(
            'A still working EVZ-locked fusion-powered computer tablet. The 8" monochrome machine, with 32 GB internal memory, holds countless exciting pages of information from the pre-severance world and was originally intended as a cheap <em>' +
              'eternal educational device (EDD)</em>' +
              ' for space-travelling children. Its small fusion core still produces energy, even after 290 years.  <br>' +
              "<br> Owning an EDD will certainly inspire you to learn some exciting anecdotes about Earth's past. ",
          );
          if (s.aca <= 118) {
            html('Your <strong>Science (+1)</strong> and <strong>Academics (+2)</strong> skills have increased! ');
            s.aca += 2;
            s.tech += 1;
          }
        }
        text(' ');
        if (t.ran === 5) {
          html(
            "A set of handcrafted oriental blades dating from the 19th century. While they are lethal and most likely usable in combat, their age makes them more suitable as decoration inside a training room or dojo. Their mere presence will however inspire you and your wife's martial prowess.  <br>" +
              '<br> Your <strong>Melee combat (+1)</strong> and ',
          );
          show(s.girlnames, '$girlnames');
          html(' <strong>Melee combat (+1)</strong> skills have increased (cap: 130)!  ');
          if (s.melee <= 129) {
            s.melee += 1;
          }
          text(' ');
          if (s.av_melee <= 129) {
            s.av_melee += 1;
          }
          text('   ');
        }
        html('<br><br> Your <strong>Influence (+1500)</strong> has increased!<br>');
        show(s.girlnames, '$girlnames');
        html(
          ' <strong>Happiness (+25)</strong>, <strong>Respect (+5)</strong> and <strong>' +
            'Affection (+25)</strong> toward you have increased!<br>',
        );
        if (s.masterwill <= 89) {
          html('Your <strong>WILLPOWER (+2)</strong> has increased!');
          s.masterwill += 2;
        }
        text(' ');
        s.cash -= 25000;
        text(' ');
        s.credit += 1500;
        text(' ');
        s.respect += 5;
        text(' ');
        s.happiness += 25;
        text(' ');
        s.masterlove += 25;
        text(' ');
      }
      text(' ');
      s.addwife = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      el('center', {}, () => {
        el('strong', {}, () => {
          el('div', { class: 'tex18px' }, () => {
            if (s.ver >= 10830) {
              text(' ');
              if (s.wives === undefined) {
                s.wives = 0;
              }
              text(' ');
              t.npc = s.npc[s.c_npc];
              text(' ');
              if (s.effect === true) {
                text(' ');
                audio('complete', 'volume', 0.8, 'play');
                text(' ');
              }
              text(' ');
              show(s.girlname, '$girlname');
              text(' ');
              show(s.last, '$last');
              text(' is now known as Mrs. ');
              show(s.girlname, '$girlname');
              text(' ');
              show(s.pcLastName, '$pcLastName');
              text('! ');
            } else {
              text(' ');
              show(s.girlname, '$girlname');
              text(' ');
              show(s.last, '$last');
              text(' is now known as Mrs. ');
              show(s.girlname, '$girlname');
              text(' ');
              show(s.pcLastName, '$pcLastName');
              html('!<br><br>');
              el('div', { class: 'tex16px' }, () => {
                show(s.girlname, '$girlname');
                html(' has been removed from your household!<br>');
                show(s.girlname, '$girlname');
                text(' ');
                show(s.pcLastName, '$pcLastName');
                text(' has been added to your household!');
              });
            }
          });
        });
      });
      if (s.addwife === 1) {
        text(' ');
        if (s.ver >= 10830) {
          text(' ');
          s.wives += 1;
          text(' ');
          t.npc.status = 10;
          text(' ');
          t.npc.callname = 'Husband';
          text(' ');
          t.npc.last = s.pcLastName;
          text(' ');
          t.npc.mardays = 0;
          text(' ');
        } else {
          text(' ');
          s.callname = 'husband';
          text(' ');
          include('WPlace');
          text(' ');
          t.replace = true;
          text(' ');
          include('SlaveDel');
          text(' ');
          delete s.addwife;
          text(' ');
          s.hwife = 1;
          text(' ');
          s.foodw = 2;
          text(' ');
          s.justmarried = true;
          text(' ');
          if (s.wcash === undefined) {
            s.wcash = 0;
          }
          text(' ');
        }
        text('  ');
        delete s.marfeast;
        text(' ');
        delete s.slavechange;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 20) {
    text(' ');
  }
  text(' ');
  if (s.questgo === 21) {
    text(' ');
    if (s.quest_lovi === 2) {
      text(' ');
      s.pic = 1;
      text(' ');
      if (s.adpos === 0) {
        html(
          " You're standing at the entrance to the Erenor Projects, an early post-severance building complex made to house Issids and other lower-class families that worked at the loading facilities a couple of blocks south from here. <br>" +
            '<br>' +
            ' It\'s still a working-class district today, even if the last years have seen an increase in "ravenous attacks" from feral denaar addicts, which have caused the more fortunate families to relocate to better areas like Redhaven or North Hamilton Square.  <br>' +
            '<br><strong>Lovisa:</strong> ',
        );
        el('em', {}, () => {
          text("We're here. ");
          if (t.torihere === true) {
            text('Our');
          } else {
            text('My');
          }
          text(' old apartment is down this alley and then left. This way, Sir.');
        });
        text(' ');
        if (t.torihere === true) {
          html(
            '<br><br><strong>Tori:</strong> <em>' +
              'Gosh. I really liked this place. Okay it was a bit run-down even back then but we were free.</em>' +
              '<br><br><strong>Lovisa:</strong> <em>' +
              "No Tori. We had it better at Mr. Robert's. Cleaner, more food, more… everything.</em><br><br>" +
              '<strong>Tori:</strong> <em>' +
              '(Laugher) Of course. Mr. Robert tried to turn you into a walrus, Lovi. We all know why.</em><br><br>' +
              '<strong>Lovisa:</strong> <em>Stop it.</em> ',
          );
        }
        text(' ');
        if (t.michhere === true) {
          html(
            '<br><br><strong>Michelle:</strong> <em>' +
              "This place is really dangerous. I knew a girl at the Academy who disappeared as she was walkin' home from her boyfriend who used lived here. A couple of years ago. Wonder what happened to her.</em>" +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        s.pic = 2;
        html(
          ' <strong>You:</strong> <em>' +
            'So Mr. Robert actually took you and your sister back here when you were children?</em><br><br>' +
            ' Lovisa suddenly becomes distant, obviously caught in a tangle of old memories brought forth by your question. She responds after a long moment of silence: <br>' +
            '<br><em>' +
            "Yeah. Well. Mostly me. Because I behaved. Tori was… The wild one. Haha. So, she was only here for like… Two or three times. I remember how my parents were so worried when Mr. Robert took me to Ikaanos. Probably because they knew we'd go here. It's not the best neighborhood you know.  <br>" +
            '<br>' +
            " But we had so much fun. We ate at fine restaurants, did the market… Visited general stores… and then returned here after nightfall. We slept in my parents' old bed. Almost until noon. I made him breakfast, we laughed, talked… Yeah. Special times. </em>" +
            ' ',
        );
        if (t.torihere === true) {
          html(
            '<br><br><strong>Tori:</strong> <em>' +
              'The wild one?! Yeah, because I was his failed project. You know why he took you back here. It was all part of his plans to gro…</em>' +
              '<br><br><strong>Lovisa:</strong> <em>' +
              'Can\'t you just shut up Tori? Alright, let\'s move. This rain is getting a bit too "wild" for me.</em>' +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 2) {
        text(' ');
        s.pic = 3;
        html(
          ' <strong>You:</strong> <em>' +
            "How did you feel when Robert's property was auctioned off? Including you and your family? Do you miss him? Your old Master?</em>" +
            '<br><br>' +
            ' Lovisa stops next to an old trash bin and turns around, facing you. The look in her eyes is genuinely sad, even if she tries to hide it from you by keeping her voice steady: <br>' +
            '<br><em>' +
            "I'm… fortunate to have a new home. But… Yes. It was really, really bad for a couple of months there. When Kymanto divided us. (long sigh) Tori ended up at this massage parlor and my parents were sent off to a farm up north. I was stuck at Kymanto, awaiting my destiny. They inspected me… Thoroughly, and talked about what would happen to me, so I could hear it. That I was really special. Innocent. Unique. </em>" +
            ' ',
        );
        if (t.torihere === true) {
          html(
            '<br><br><strong>Tori:</strong> <em>' +
              'At least you got to stay in a relatively safe limbo. I was forced to entertain filthy, middle-aged men right from the start, walking around in a bikini that barely covered my holes!</em>' +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 3) {
        text(' ');
        s.pic = 4;
        html(
          ' <strong>You:</strong> <em>' +
            "Well, I'm glad you're here with me. Everything ended up pretty well, didn’t it? Haha. Lovisa got lucky, again. The Moons smile upon you.</em>" +
            '<br><br> Lovisa tries discretely to wipe a tear away, while giving you a forced smile:  <br><br>',
        );
        el('em', {}, () => {
          text(' ');
          if (s.npc.av1.status !== 10) {
            text("Yes… Sorry for getting sentimental, Sir. I… I'm happy that I'm here. Where are my manners.");
          } else {
            text("Yes… I finally got my… Prince. Now that we're married and all. Haha…");
          }
          text('  Alright. Shall we carry on?');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.torihere === true && s.npc.av1.status === 10) {
            text(' ');
            if (s.npc.av42.willpower >= 15 && s.npc.av42.status !== 10) {
              html("<br><br><strong>Tori:</strong> <em>You're so sweet (fake smile). Both of you.</em> ");
            }
            text(' ');
          }
          text(' ');
        });
      }
      text('  ');
    }
    text(' ');
    if (s.quest_lovi === 3) {
      text(' ');
      s.pic = 5;
      text(' ');
      s.inside = true;
      html(
        ' You enter the lobby through two blown-out metal doors that act more like a permanent drawbridge protecting your boots from the rain than anything that would keep weather and vermin outside. <br>' +
          '<br>' +
          ' You pass a destitute man sleeping on the floor next to a garbage bin and walk down toward the staircase. <br>' +
          '<br><em>' +
          'Suddenly, your discrete entry is interrupted by loud shouts and cries further down the corridor!</em>' +
          '<br><br>' +
          " There, you witness a disturbing but probably not very uncommon scene; two heavily armed men are busy threatening a man and a small child. The child's sobbing while her protector tries to reason with their assailants. <br>" +
          '<br><strong>Old man:</strong> <em>' +
          'Now, give us what ye owe us, asshole. You saw what we did to your wife. We can do it again! And I feel I might have to teach you a lesson today, even if ye pay your debt! Come on!</em>' +
          '<br><br><strong>Unknown man:</strong> <em>' +
          "I owe you nothing. I cannot be responsible for my father's debts! How many times do I have to tell you… Go away. Please. We don’t want any trouble.</em>" +
          '<br><br><strong>Old man:</strong> <em>' +
          "Oh, I knew yer father very well. He would understand. In these parts, people stand up for their family. That means stayin' true to whatever deals been struck in the past.</em>" +
          '<br><br> The old knife-wielding man suddenly turns toward you and shouts out: <br><br><em>' +
          "What ye lookin' at? Get lost. We have some business discussions here.<br><br>" +
          " Hey! Shut that fucking kid up or I'll cut her throat! Okay!</em> ",
      );
    }
    text(' ');
    if (s.quest_lovi === 4) {
      text(' ');
      s.pic = 6;
      text('  ');
      if (s.lovfight === 0) {
        html(
          " Fortunately, something scares the crazed punks away and you're left alone in the alley, barely clinging to your lives. <br>" +
            '<br>' +
            ' The family managed to escape during your heroic effort to thwart their assailants, and are nowhere to be seen. ',
        );
        s.pic = 7;
        html(
          '<br><br><strong>Lovisa:</strong> <em>' +
            "(Cough) At… At least we saved the children. We… We're heroes. … Alright… Let's get inside. We're on a mission.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.lovfight === 1) {
        text(' ');
        if (s.adpos === 0) {
          html(
            " You've managed to thwart the punks who assailed the defenseless family. The man, probably the younger girl's father, expresses his fullest gratitude as the duo emerge behind a large trash bin. <br>" +
              '<br><strong>Father:</strong> <em>' +
              "Thank you… Thank you, Sir. They… They would've done horrible things to us if you guys didn’t show up. Fucking lunatics. This place. We can't live here…</em>" +
              ' ',
          );
        }
        text(' ');
        if (s.adpos === 1) {
          html(' <strong>You:</strong> ');
          el('em', {}, () => {
            text("It's over now. And you're safe. You and your child. My name's Mr. ");
            show(s.pcLastName, '$pcLastName');
            html(
              ". I live south from here, in Redhaven. If you ever need a place to stay, or a guide, please, come to me and we'll help you. <br>" +
                '<br> Here take this, and be on your way. ',
            );
          });
          html(
            '<br><br><strong>200 dollars removed from Inventory!</strong><br><br><strong>Father:</strong> <em>' +
              "Oh, by the Moons. Thank you, thank you, Sir. I'll remember that name. It's good Ikaanos still has some heroes around. In these troublesome times.</em>" +
              '<br><br> Your <strong>Influence (+100)</strong> has increased! ',
          );
          s.credit += 100;
          text(' ');
          s.cash -= 200;
          text(' ');
          delete s.lovfight;
          text(' ');
        }
        text(' ');
        if (s.adpos === 2) {
          html(' <strong>You:</strong> ');
          el('em', {}, () => {
            text("It's over now. You're safe. My name's Mr. ");
            show(s.pcLastName, '$pcLastName');
            text(
              ". I live south from here, in Redhaven. If you ever need a place to stay, or a guide; please, don’t hesitate to contact me. We'll help you out.",
            );
          });
          html(
            '<br><br><strong>Father:</strong> <em>' +
              'Thank you. I will remember that name. You saved us. We are eternally grateful.</em><br><br>' +
              ' Your <strong>Influence (+70)</strong> has increased! ',
          );
          s.credit += 70;
          text(' ');
          delete s.lovfight;
          text(' ');
        }
        text(' ');
        if (s.adpos === 3) {
          html(' <strong>You:</strong> ');
          el('em', {}, () => {
            text("Well. There's a new sheriff in town. The House of ");
            show(s.pcLastName, '$pcLastName');
            text(
              ". You better remember that name, cause we're here to stay. Be on your way. And let other people know who saved you, okay?",
            );
          });
          html(
            "<br><br><strong>Father:</strong> <em>Oh, most certainly, Sir. Thank you… You're a hero!</em><br><br>" +
              ' Your <strong>Influence (+60)</strong> has increased! ',
          );
          s.credit += 60;
          text(' ');
          delete s.lovfight;
          text(' ');
        }
        text(' ');
        if (s.adpos >= 1) {
          html(
            '<br><br>' +
              ' The family hurries away after gathering their meager belongings and disappear into a narrow alley further down the street. ',
          );
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.quest_lovi === 5) {
      html(
        ' You climb up a broad stairwell that acts as a combined toilet and meeting ground for people living in this sector. <br>' +
          '<br><strong>Lovisa:</strong> <em>' +
          'Our old place was always a bit rough but it sure has deteriorated quickly in only two years. Ikaanos is crumbling to pieces everywhere.</em>' +
          '<br><br>' +
          " After ascending two stories, you're standing in a moist hallway with ten small apartments. Some are still secured by old DuraSteel reinforced keypad doors, while others have been pillaged by raiders a long time ago. <br>" +
          '<br> Lovisa stops next to one of those locked doors. <br><br><strong>Lovisa:</strong> <em>' +
          "This is it. Oh. Look on the wall over here. That childish flower? It's my creation when I was six or seven. Haha. Alright. Ready when you are.</em>" +
          '  ',
      );
      if (t.torihere === true) {
        html(
          '<br><br><strong>Tori:</strong> <em>' +
            'Damn. My rock-poster is gone. I put it up over there in that alcove.</em> ',
        );
      }
      text(' ');
      s.pic = 7;
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 6) {
      text(' ');
      if (s.adpos === 0 && s.adpos2 === 0) {
        text(' ');
        s.pic = 71;
        text(' ');
        s.dooropen2 = true;
        html(
          " Lovisa enters the passage code like it's a natural thing, 2-0-9-0.  <br><br>" +
            ' The titanium bolts release with a loud snap and the girl pushes the metal door open with a nervous smile, allowing you to step right into a small living room compartment.  <br>' +
            '<br> The air is stale in here. Like an abandoned cellar. <br><br>' +
            ' Cobwebs, old toys, mold spots and a thick layer of dust add further to the dilapidated atmosphere around you. No one has been here for a very long time.   <br>' +
            '<br><strong>Lovisa:</strong> <em>' +
            '(Nervous) Welcome! Welcome to my humble abode. Welcome to my past. Okay. So, this is the living room. And over there is the bedroom. Me and my sister used to sleep in a smaller bunk next to the sofa in here. But Mr. Robert threw that out when he purchased this place.</em>' +
            ' ',
        );
        if (t.torihere === true) {
          html(
            '<br><br><strong>Tori:</strong> <em>' +
              "So you could sleep together in our parents' bed? That's a bit sick.</em><br><br><strong>" +
              'Lovisa:</strong> <em>He never touched me. Nothing happened, okay?</em><br><br><strong>Tori:</strong>' +
              ' <em>Sure! Whatever you say. Anyway. Here we are. HOME!</em><br><br>' +
              ' Tori raises her arms and tries to soak the atmosphere of her past. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        html(
          ' You spend half an hour going through the living room, where you find some torn clothes, over a dozen toys and a batch of old pictures. The pictures feature mostly Lovisa and her twin-sister Tori as young girls together with their parents, but there are a couple of newer additions displaying the girls as teenagers – standing together with Mr. Robert.  <br>' +
            '<br>' +
            ' It\'s like their Master has tried to "inject" himself into the twin\'s sacred family sphere.   <br>' +
            '<br><strong>Lovisa:</strong> <em>' +
            "Look. That's my old cola bottle. Robert bought me that like… Two years ago. Oh wow… Memories. You know, those cans cost 12 bucks at Amber mall. He was always so kind.</em>" +
            ' ',
        );
        s.pic = 74;
        text(' ');
        s.adpos = 2;
        text(' ');
      }
      text(' ');
      if (s.adpos === 3 && s.action12 !== true) {
        text(' ');
        s.pic = 75;
        text(' ');
        s.booktrain = true;
        html(' <strong>Lovisa:</strong> ');
        el('em', {}, () => {
          html(
            'Oh. Sweet memories. Again. (laughing) That was us after graduation. Well, we only went a year, when we were 16. Mr. Robert wanted to educate us so he got us into Westside Academy. But he said that he missed us so much so he called us back early. <br>' +
              '<br> I made some friends when we were there, though. It was… my first taste of the real world. ',
          );
          if (s.ownmich >= 1) {
            text(
              '(Whisper) Oh, and I also bumped into Michelle a couple of times. She was so invasive back then. Like, too nice. Speeded. Always hugging and… touching her girlfriends. And she was hanging with the wrong crowd. Probably didn’t get much studies done.',
            );
          }
          text(' ');
        });
        text(' ');
        if (t.torihere === true && s.ownmich !== 1) {
          html('<br><br><strong>Tori:</strong> ');
          el('em', {}, () => {
            text('Now those were happy times. The parties. The vibe. I do MISS that. ');
            if (s.npc.av42.program >= 1) {
              text('Even if I still take courses today, thanks to Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(" here, it's not the same if you're not living in the dorms.");
            }
          });
          text(' ');
        }
        text(' ');
        s.action12 = true;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          " You enter a small bedroom chamber after walking through the living room. The air in here holds a barely noticeable smell of rancidness that's even more nauseating than in the other rooms. <br>" +
            '<br>' +
            ' There are some old clothes strewn across the floor and an interesting-looking metal device sticking out from a basket in one of the corners. <br>' +
            '<br><strong>Lovisa:</strong> <em>' +
            "Oh, that's DuraSteel. I remember how Mr. Robert measured our heads with it. Putting it on like it was some kind of princess crown (laughter).</em>" +
            ' ',
        );
        if (t.torihere === true) {
          html(
            '<br><br><strong>Tori:</strong> <em>' +
              'Yeah, he was up to something. He measured us both. And not only our heads (long silence).</em> ',
          );
        }
        text(' ');
        s.pic = 72;
        text(' ');
        s.adpos2 = 2;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 3) {
        html(
          ' You rummage through the bedroom. <br><br><strong>15 units of Cloth added to Inventory.</strong><br>' +
            '<strong>1 unit of DuraSteel added to Inventory.</strong><br><strong>' +
            '5 units of Merchandise added to Inventory.</strong><br>',
        );
        s.take = 1;
        s.swag += 5;
        s.durasteel += 1;
        s.cloth += 15;
        html(
          '<br><strong>Lovisa:</strong> <em>' +
            "This room brings back so many memories. We used to… Well, mostly me, because I was the good girl… I used to sleep in here with Mr. Robert after our city nights together. We had so much fun. Talking, laughing. He told me all these fantastic stories about his past. And he always scratched my back so I'd fall asleep. Then, in the mornings, I'd make him scrambled eggs in the community kitchen downstairs. <br>" +
            '<br>' +
            ' And before that, of course, this was my parents\' bed. All four of us slept here when there were "nasty nights" outside. Shootings and screams. I mean, we were only like seven years old or something so we couldn\'t fall asleep by ourselves when there were noises. </em>' +
            ' ',
        );
        if (t.torihere === true) {
          html(
            '<br><br><strong>Tori:</strong> <em>(Shakes head) The king and his princess…</em><br><br><strong>' +
              'Lovisa:</strong> ',
          );
          el('em', {}, () => {
            text('Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(
              ", why did you bring Tori? She's trying to get into my head and spoil things, just as she always does.",
            );
          });
          html('<br><br><strong>Tori:</strong> <em>(Laughter) Sorry, princess.</em> ');
        }
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
        s.pic = 72;
        text(' ');
        s.adpos2 = 4;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 7) {
      text(' ');
      s.pic = 76;
      text(' ');
      if (s.adpos === 0) {
        html(
          ' <strong>You:</strong> <em>' +
            'So, Lovisa, this was… interesting, but you said something about a hidden chamber? A vault? Where is it?</em>' +
            '<br><br><strong>Lovisa:</strong> <em>' +
            'Oh, well, yeah. The entrance is behind this closet. It leads to a network of old apartments that were sealed off a century ago for some unknown reason. We used one of those smaller rooms. My dad was in there twelve hours a day, soldering, installing software… Tough work. <br>' +
            '<br>' +
            " But again. I don’t know the code. Mr. Robert changed it. And he has such a bad memory. From stress. Sometimes he didn't remember it and got so mad. </em>" +
            ' ',
        );
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        s.pic = 76;
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        text(' The closet reveals a sturdy metal door, protected by a classic, pre-severance keypad.  ');
      }
      text(' ');
      if (s.adpos >= 2) {
        s.pic = 99;
        if (s.open !== true) {
          t.leaveok;
        }
        t.keying = true;
        el('div', { class: 'future' }, () => {
          include('Terminal');
          text(' ');
          if (s.execute === false) {
            html(' <b><center>PLEASE ENTER ACCESS CODE.<br> PRESS ENTER TO EXECUTE.</center></b> ');
          }
          text(' ');
          if (s.execute === true) {
            text(' ');
            if (s.string1 !== -1 && s.string2 !== -1 && s.string3 !== -1 && s.string4 !== -1) {
              text('  ');
              if (s.string1 === 8 && s.string2 === 8 && s.string3 === 1 && s.string4 === 2) {
                html(' <b><center>CODE ACCEPTED!<br> ACCESS GRANTED.</center></b> ');
                s.open = true;
                text(' ');
                s.gateopen = true;
                text(' ');
              } else {
                html(' <b><center> ACCESS DENIED - RESETTING CODE. <br>PLEASE TRY AGAIN. </center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
                audio('denied', 'play');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.execute === true) {
              text(' ');
              if (s.string1 === -1 || s.string2 === -1 || s.string3 === -1 || s.string4 === -1) {
                html(' <b><center>ACCESS CODE TOO SHORT.<br> RESETTING.<br>PLEASE TRY AGAIN.</center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<br><br><br><br>');
          el('center', {}, () => {
            el('h3', {}, () => {
              el('b', {}, () => {
                text(' ');
                if (s.string1 >= 0) {
                  show(s.string1, '$string1');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string2 >= 0) {
                  show(s.string2, '$string2');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string3 >= 0) {
                  show(s.string3, '$string3');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string4 >= 0) {
                  show(s.string4, '$string4');
                } else {
                  text('_');
                }
                text('  ');
              });
            });
          });
        });
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 8) {
      html(
        ' You return to the living room and spend a few minutes with Lovisa, going through your current findings. <br>' +
          '<br><strong>Lovisa:</strong> <em>' +
          "If you're having trouble cracking the code, maybe there's a note somewhere around here. Mr. Robert used to type everything down. His memory was awful…</em>" +
          ' ',
      );
      if (t.torihere === true && s.action4b !== true) {
        html(
          '<br><br><strong>Tori:</strong> <em>' +
            'Yeah, thinking too much about what he wanted to do with his lovely princess.</em> ',
        );
        s.action4b = true;
        text(' ');
      }
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      s.pic = 74;
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 9) {
      text(' ');
      if (s.adpos === 0 && s.adpos2 === 0) {
        text(' ');
        s.pic = 8;
        text(' ');
        s.dooropen2 = true;
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        html(
          " You're standing inside a small chamber crammed with old circuit boards, computer repair-equipment, firewood, papers and old cloth. <br>" +
            '<br>' +
            " In the wall opposite to the entrance, there's a crude passageway, or tunnel, dug through the cement. The tunnel is 3 feet in diameter and perhaps only 2 feet long, with wooden planks obstructing the way forward on the other side. It looks like it's blocked by a furniture of some sort. <br>" +
            '<br><strong>Lovisa:</strong> <em>' +
            'What the hell? This… This opening wasn’t here before. It gotta be something Mr. Robert made. Or hostile intruders. … That passage must lead to the other rooms of those sealed-off apartments. Hmm… Why…</em>' +
            '  ',
        );
      }
      text(' ');
      if (s.adpos === 1 && s.event === 0 && s.adpos2 === 0) {
        text(' ');
        addmins(18);
        text(' ');
        s.daycount += 3;
        html(
          " You spend a couple of minutes going through Lovisa's father's old stuff – motherboards from the 22nd and 23rd centuries, deteriorated beyond repair, copper wires, radio transmitters, optic cables and a ton of other electronics-related equipment. Everything is brightly illuminated by a pair of pre-Severance EverLamps. <br>" +
            '<br>' +
            " You get the sense that the girls' father must've known what he was doing, but that he also was unable to finish a project properly. Maybe that's why the family were living here and not under the wings of House Teresto, who usually employs all technicians who can do a basic soldering job. <br>" +
            '<br><strong>Lovisa:</strong> <em>' +
            "Oh. They're still burning. My father was so amazed by these nanite lamps. Look. He told me they've been here for centuries. He could sit for hours just watching them. He used to say that they were gateways into the past.  <br>" +
            '<br>' +
            ' Sometimes me and Tori fell asleep in here as he was telling stories about Joan of Arc, Charlemagne, The Vikings and his favorite, the Magyars. Wow… This feels like walking in my own family museum.</em>' +
            ' ',
        );
        if (t.torihere === true) {
          html(
            '<br><br><strong>Tori:</strong> <em>' +
              "Look, here's my project! Moons, I thought he threw that away. I tried to build my own computer so we could play games on it.</em>" +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1 && s.event === 0) {
        html(
          " You're able to find some interesting stuff that could be valuable as crafting materials or sough-after at the market. <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          html(' 15 c-boards added to Inventory.<br> 2 units of Merchandise added to Inventory.<br>');
          s.cboards += 15;
          s.swag += 2;
          s.take = 1;
        });
        html(
          '<br>' +
            ' Lovisa removes a framed picture from the wall, showing her and Tori preparing food together with their mother down in the local community kitchen. <br>' +
            '<br>' +
            " She pulls out an alien-looking device that's taped behind the picture. It's small – like a man's thumb, stamped with an odd-looking logo. <br>" +
            '<br><strong>Lovisa:</strong> <em>' +
            "My father told me about this. I haven't shown it to Mr. Robert. Papa called it a Universal Serial Bus… or Hub… or something. It's actually from Earth. Centuries old. Anyway, connected to a powerful grid-enabled computer, it can decrypt lost data that could recover forgotten knowledge from the pre-severance days. I don’t know how and I don’t know if that data still exists. But my father said it was priceless.</em>" +
            '<br><br><strong>Grid key added to Household Inventory.</strong> ',
        );
        if (s.owngridkey === undefined) {
          s.owngridkey = 0;
        }
        text(' ');
        s.owngridkey += 1;
        text(' ');
        s.event = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 10) {
      text(' ');
      if (s.adpos === 0) {
        s.pic = 9;
        text(' ');
        s.crash = true;
        html(
          " You push through the wooden planks easily. It's obvious that someone has only tried to obscure and not permanently seal the passageway. <br>" +
            '<br>' +
            ' You now find yourselves standing inside a damp concrete corridor, going left and right. To your left, the passage is truly sealed, with a wall of thoroughly cemented Westside Assembly bricks. <br>' +
            '<br>' +
            " From the dim cone created by your nanite lamps, you're able to see a door 40-50 feet further down the corridor.    ",
        );
      }
      text(' ');
      if (s.adpos === 1) {
        s.pic = 10;
        html(
          " You walk through the corridor and stop at a green metal door, marked with a heraldic symbol, created with a strange plastic epoxy that you've never seen before.  <br>" +
            '<br><strong>Lovisa:</strong> <em>' +
            "That… That's the Robárt Family Crest. I recognize it. What the hell is this place?</em> ",
        );
        if (t.torihere === true) {
          html("<br><br><strong>Tori:</strong> <em>Mr. Robert must've annexed o… (Whispering) What's that?</em> ");
        }
        html(
          '<br><br>' +
            " You suddenly hear a group of muffled voices from behind the door! It's at least one female and one male voice debating something. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 11) {
      text(' ');
      if (s.adpos === 0) {
        s.pic = 11;
        text(' ');
        s.dooropen1 = true;
        html(
          " Lovisa, eager to see what's hidden inside the other room, opens it up carefully before you're able to do so. The opening is only 2 feet wide when she stops, goes down on all fours and crawls through the narrow passage, silently wiggling her petite body into the other chamber. <br>" +
            '<br>' +
            " There, with her guidance, you're able to see three scruffy-looking squatters involved in some form of loud conversation. <br>" +
            '<br><strong>Young squatter:</strong> <em>' +
            "Dad, I'm fucking ready, okay? Look at these cannon balls. They can rip a monkey in two if given the chance.</em>" +
            '<br><br><strong>Woman:</strong> <em>' +
            "Haha… Anton. You're so stupid. Gonna need to help mother preparing meat and skins for another year. Ain't time to follow your father out yet.</em>" +
            '<br><br><strong>Old squatter:</strong> <em>' +
            "That's right, lad. We can wrestle and practice, but I ain't takin' you down to Stokke yet. Alright? Besides, we got this here building to look after. Mother can't do that all alone when I'm away.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 12) {
      text(' ');
      if (s.adpos === 0 && s.adpos2 === 0) {
        text(' ');
        s.pic = 12;
        html(
          ' <strong>You:</strong> <em>' +
            'Hey! Sorry to disturb you. We mean no harm. I happen to have stumbled upon this corridor from the other apartment back over there.</em>' +
            '<br><br>' +
            " The woman and the old man respond with professional quickness. You immediately understand that they've seen combat before, or been forced to protect themselves from other threats. <br>" +
            '<br><strong>Old squatter:</strong> <em>' +
            "Hey! What the hell? I dun' recognize you. You're not dressed as Erenor folks. Leave! Now. This is no community place.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.adpos === 1 && s.action1b !== true) {
        html(
          ' <strong>You:</strong> <em>' +
            "Why have you occupied this room? It's not a standard apartment. What are you doing here?</em><br>" +
            '<br><strong>Old squatter:</strong> <em>' +
            "I should be askin' that exact same question. Fuck. You're no Docks' folk at all. Look, I got a hunting knife and a shotgun right here that I'm ready to use if you try anything, dick-fuck.</em>" +
            ' ',
        );
        s.action1b = true;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1 && s.action2b !== true) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          if (s.action1b === true) {
            text(
              "Hey, asshole. Don't try anything. I eat guys like you for breakfast. Now, who the hell are you? What are you doing here?",
            );
          } else {
            text("Who are you guys? What's your affiliation to Erenor?");
          }
        });
        html(
          '<br><br>' +
            "  The woman suddenly steps forward, hushing the old man with a stoutness that tells you she's the one calling the shots around here. <br>" +
            '<br><strong>Woman:</strong> <em>' +
            "Easy, everyone. Okay. We don't want to get the attention from a Skyguard patrol now, would we? Sorry, Sir. We live in an apartment below. We're just the caretakers of this facility. Paid by the rich man who… Wait… That girl you got here. That's one of his flowers. Right? God. Must've been two or more years since I last saw her. Lodisa? Lovisa?</em>" +
            '<br><br><strong>Lovisa:</strong> <em>' +
            "It's Lovisa. Ah… You… Yeah, I think I recognize you now. You and your… son over there. But he was just a kid last time I was here.</em>" +
            '<br><br><strong>Woman:</strong> <em>' +
            "We've not seen Mr. Robárt around for what feels like… years. Is he okay?</em> ",
        );
        s.action2b = true;
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 1 && s.action3b !== true) {
        html(
          '<br><br><strong>You:</strong> <em>WAIT! You know Mr. Robert? How?</em><br><br><strong>' +
            'Woman:</strong> <em>' +
            "As I said. He rents this place. It's sealed off. We can reach it from an old service elevator over there, in the corner. Mr. Robert used to come here doing his art. He does it with a resin of some sort. Hydroplastics shit from Westside. He molds them statues of his. <br>" +
            '<br>' +
            " Been payin' us for five years. Got two more years of service left before he's to pay us again.  </em>" +
            ' ',
        );
        s.action3b = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 13) {
      text(' ');
      s.pic = 13;
      text(' ');
      if (s.adpos === 0 && s.action4 === true && s.adpos2 !== 1) {
        html(
          " <strong>You:</strong> <em>Okay. You wouldn't mind if we look around?</em><br><br><strong>" +
            'Woman:</strong> <em>' +
            "Of course not. You're here with his daughter. Feel free. We've been replacin' the ceiling above. Kinda rains straight through during storms. Heading down now so take yer time. The statues are over there, covered by those boxes.</em>" +
            '<br><br>' +
            " The woman's right. There are a couple of odd-looking statues in the other side of the room, as well as large amounts of equipment that could be worth something at the market. ",
        );
      }
      text(' ');
      if (s.adpos === 0 && s.action4 !== true) {
        html(
          " The battle is over and you're looking out over a large room that's still partially obscured by gun smoke. <br>" +
            '<br><strong>Lovisa:</strong> <em>' +
            "(Panting voice) There's… There's probably no need to hurry. Firefights in these parts are seldom checked by Skyguard patrols. Even when we used to live here.</em>" +
            '<br><br>' +
            ' There are a couple of odd-looking statues in the other side of the room, as well as large amounts of equipment that could be worth something at the market. ',
        );
      }
      text(' ');
      if (s.adpos === 1 && s.action5b !== true) {
        text(' ');
        s.pic = 14;
        html(
          ' You remove the covers from two stone composite statues. Their obvious resemblance to certain individuals strikes your crew with a mix of laughs and embarrassment.  <br>' +
            '<br> Lovisa gives out a shriek of amazement and shock: <br><br><em>' +
            "What… What is this? That's me. And… Tori. Why? Did… Did he make these? I don’t know how I should...</em>" +
            ' ',
        );
        if (t.torihere === true) {
          html(
            '<br><br><strong>Tori:</strong> <em>' +
              'By the fucking Moons, Lovisa. What the hell! I knew he was up to no good but this is clearly crossing the line. </em>' +
              ' ',
          );
        }
        text(' ');
        s.action5b = true;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1 && s.action6b !== true) {
        html(
          ' You rummage through the room and find some interesting stuff that could bring in some cash or be useful in other ways. <br>' +
            "<br> There's also a golden necklace beside one of the statues. <br><br><strong>" +
            '15 units of Merchandise added to Inventory.<br> 1 Golden necklace added to Inventory. </strong> ',
        );
        addmins(18);
        text(' ');
        s.take = 1;
        text(' ');
        s.daycount += 3;
        text(' ');
        s.swag += 15;
        text(' ');
        s.ownnecklace3 += 1;
        text(' ');
        s.pic = 13;
        text(' ');
        t.nosho = true;
        text(' ');
        s.action6b = true;
        text(' ');
      }
      text(' ');
      if (s.adpos4 === 1) {
        html(
          ' You decide to haul the status away and take them back to your house in Redhaven. <br><br>' +
            " Fortunately, their plastic resin material is of a surprisingly light weight so it shouldn't leave you too exhausted.  <br>" +
            '<br><strong>Furniture (The Twins) added to Household!</strong>',
        );
        s.take = 1;
        s.owntwins = 1;
        t.nosho = true;
        s.adpos4 = 2;
        html('<br><br><strong>Lovisa:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.npc.av1.likesadist <= 49) {
            text(' ');
            if (s.npc.av1.willpower <= 4) {
              text(
                " I… I'm honored you want to bring these statues home with you (fake smile). I hope they'll… serve you well, ",
              );
              show(s.npc.av1.callname, '$npc.av1.callname');
              text('. ');
            } else {
              text(
                ' What are you gonna do with those? Please, don’t bring them home. I don’t want anyone else to see them. ',
              );
            }
            text(' ');
          } else {
            text(" Oh. You're bringing them home? That's a rather… enthralling idea (smile).  ");
            t.lovcor = true;
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (t.torihere === true) {
          html('<br><br><strong>Tori:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.npc.av42.likesadist <= 49) {
              text(' ');
              if (s.npc.av42.willpower <= 4) {
                text(' I… Am… honored, my Lord, that you want to bring them back home... ');
              } else {
                text(' Are you for real? Better keep them in the basement then. ');
              }
              text(' ');
            } else {
              text(' Oh. I like that idea ');
              if (t.lovcor === true) {
                text('too');
              }
              text(' (wink).  ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 2 && t.nosho !== true) {
        text(' You take a closer look at the statues. ');
        if (s.action14 !== true) {
          text(' ');
          if (t.torihere === true) {
            html(
              '<br><br><strong>Tori:</strong> <em>' +
                "It's all much clearer now. These statues. Those books Mr. Robert used to read. I showed them to you once, remember, Lovi? And that… that half-finished thing down in his basement. You remember?</em>" +
                '<br><br><strong>Lovisa:</strong> <em>' +
                "Y…  Yeah… But… Mr. Robert never dabbled in such things. He was a sound man, he IS a sound man! Those… rituals. No, that's just madness.</em>" +
                '<br><br><strong>Tori:</strong> <em>We have to discuss this later. I feel… so strange inside.</em>' +
                "<br><br> Tori's <strong>Corruption (+3)</strong> has increased! ",
            );
            s.npc.av42.likesadist += 3;
            text(' ');
          } else {
            html("<br><br><strong>Lovisa:</strong> <em>That's… Tori. Oh, Lord… What the hell…</em> ");
          }
          text(' ');
        }
        text(' ');
        s.action14 = true;
        text(' ');
        s.pic = 16;
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 1 && s.action7b !== true && t.nosho !== true) {
        html(
          ' <strong>You:</strong> <em>' +
            "Alright, I think we're done here, Lov. Let's head out. If you feel you're ready.</em><br><br>" +
            ' Lovisa lets out a sigh and responds: <br><br><em>' +
            "It's nothing in here but sad memories. Memories of lost opportunities and tragedy. My parents. I'm thinking about them all the time when I'm here… (faint sobbing). Oh, crap.<br>" +
            "<br> Okay, let's go.</em><br><br>",
        );
        el('em', {}, () => {
          text(' ');
          if (s.npc.av1.likesadist <= 49) {
            text(' ');
            if (s.npc.av1.willpower <= 4) {
              text(' Let me know if my frail arms can help you carry those back, my Lord. ');
            } else {
              text(' And you gotta promise me those abominations stay in the cellar, okay? ');
            }
            text(' ');
          } else {
            text(" I'm excited to see which room you plan to decorate with those statues! ");
          }
          text(' ');
        });
        text(' ');
        s.pic = 15;
        text(' ');
        s.action7b = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 14) {
      text(' ');
      s.pic = 17;
      text(' ');
      if (s.talk1 !== true && s.talk2 !== true) {
        text(' ');
        s.inside = false;
        html(
          ' You step out from Erenor projects and start walking back toward Redhaven on the rain-soaked streets through the Docks. <br>' +
            "<br> Lovisa remains quiet, like she's expecting you to comment on this remarkable story. ",
        );
      }
      text(' ');
      if (s.talk1 === true) {
        html(
          ' <strong>You:</strong> <em>' +
            "Lovisa. Seriously. This is so fucked-up. That dude, Mr. Robert... A basket case. I mean, you're a great-looking girl. Don’t know why he's more turned on by statues then by the flesh.</em>" +
            '<br><br>' +
            " Lovisa looks down on the glimmering cobblestones and wipes some rain away from her cheeks. Rain… Or tears. It's hard to tell. <br>" +
            '<br><strong>Lovisa:</strong> <em>' +
            'I know, I know… This all feels so strange. But still. I see it as an expression of love. Although a very odd way of showing it. … He sometimes referred to us as his goddesses. But I never knew he worshiped us so seriously. Didn’t you see it? It was like an altar up there by the statues. <br>' +
            '<br>' +
            ' He always said he wanted daughters of his own. He was… unable to procreate, so I guess he reached out to us. In many ways. But this… This changes so much. My entire childhood has another feeling to it.</em>' +
            "<br><br> Lovisa's <strong>WILLPOWER (-5)</strong>, <strong>Daddy Issues Trait (-15)</strong>" +
            ' and <strong>Happiness (-5)</strong> have decreased! ',
        );
        s.robert = 0;
        text(' ');
        s.npc.av1.willpower -= 5;
        text(' ');
        s.npc.av1.traitdaddy -= 15;
        text(' ');
        s.npc.av1.happiness -= 5;
        text(' ');
      }
      text(' ');
      if (s.talk2 === true) {
        html(
          ' <strong>You:</strong> <em>' +
            "Haha… Lovisa. This was an odd adventure. I guess you're able to charm anyone with that cute face of yours. … You sure have mesmerized me. Must be good knowing you got so many admirers, right? Even among the nobility.</em>" +
            '<br><br>' +
            ' Lovisa looks up at you. Her cheeks are soaking in a mixture or rain and tears, her eyes glowing reddishly as she responds with a misplaced smile: <br>' +
            '<br><em>' +
            "Yeah. I don’t know what to think, really. It's pure… love. But also… A very odd way of showing it. I guess I should be proud. Everything turned out well in the end for me, now that I'm here with you.</em>" +
            '<br><br>' +
            ' Lovisa smiles, in a genuine, warm way, and grabs your hand while the two of you walk past the Loading facilities and head back for Hamilton Square. <br>' +
            "<br> Lovisa's <strong>WILLPOWER (+5)</strong>, <strong>Happiness (+5)</strong> and <strong>" +
            'Affection (+10)</strong> toward you have increased! ',
        );
        s.npc.av1.willpower += 5;
        text(' ');
        s.npc.av1.masterlove += 10;
        text(' ');
        s.npc.av1.happiness += 5;
        text(' ');
      }
      text(' ');
      if (s.talk1 === true || s.talk2 === true) {
        text(' ');
        if (t.torihere === true) {
          html('<br><br><strong>Tori:</strong> <em>As I said, Lovi, we haven’t seen the end of this.</em> ');
        }
        html('<br><br><br>');
        include('MissionComp');
        html('<br><br><br>');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi === 16) {
      text(' ');
      s.pic = 17;
      text(' ');
      s.talk2 = true;
      text(' ');
      s.inside = false;
      html(
        " After being dumped in an alley outside Lovisa's old block, you're able to make your way out to the large street, where you stumble back toward Hamilton square, dazed and disoriented. <br>" +
          '<br><strong>Lovisa:</strong> <em>' +
          "Well, that got failure written all over it. Fuck… We're alive at least.</em><br><br><br>",
      );
      include('MissionComp');
      html('<br><br><br>');
    }
    text('  ');
  }
  text(' ');
  if (s.questgo === 22) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing in the old industrial district of Crow's End.  <br><br>" +
          " House Cyker's great keep towers like a gigantic lighthouse in the moist air a couple of hundred yards away, watching your every step. <br>" +
          '<br>' +
          " Underneath one of these half-abandoned concrete-steel buildings, there's a large network of storage facilities and workshops, called The Crow Catacombs. Your father kept one of these rooms as his mancave, or wine cellar, as he officially called it. Maybe it's still down there, untouched from raiding emkids and denaar addicts searching for sellable goods. ",
      );
    }
    text(' ');
    if (s.adpos === 1 && s.adpos2 === 0) {
      html(
        " You enter The Crow Catacombs and walk through a deplorable network of abandoned rooms and corridors. You're surprised that there's absolutely no activity down here. It was teeming with life when you visited this place last time, in your early childhood. <br>" +
          '<br>' +
          " Soon, you're standing in front of a familiar durasteel door, flanked by a blinking keypad protected by a SkyGlass visor. The visor holds your old family insignia. <br>" +
          '<br>' +
          ' If you give it a couple of hours, there might be something valuable lying around in all the other rooms as well. ',
      );
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 1 && s.action1 !== true) {
      html(
        ' You search through at least a dozen rooms and end up with a small bag of goodies you might be able to sell at Redhaven Market. <br>' +
          '<br><strong>12 units if Merchandise added to Inventory.</strong> ',
      );
      s.swag += 12;
      text(' ');
      if (s.stampoints >= 3) {
        s.stampoints -= 1;
      }
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' ');
      s.take = 1;
      text(' ');
      s.action1 = true;
      text(' ');
    }
    text('  ');
    if (s.adpos === 2) {
      s.pic = 99;
      if (s.open !== true) {
        t.leaveok;
      }
      t.keying = true;
      el('div', { class: 'future' }, () => {
        include('Terminal');
        text(' ');
        if (s.execute === false) {
          html(' <b><center>PLEASE ENTER ACCESS CODE.<br> PRESS ENTER TO EXECUTE.</center></b> ');
        }
        text(' ');
        if (s.execute === true) {
          text(' ');
          if (s.string1 !== -1 && s.string2 !== -1 && s.string3 !== -1 && s.string4 !== -1) {
            text('  ');
            if (s.string1 === 1 && s.string2 === 7 && s.string3 === 7 && s.string4 === 6) {
              html(' <b><center>CODE ACCEPTED!<br> ACCESS GRANTED.</center></b> ');
              s.open = true;
              text(' ');
              s.gateopen = true;
              text(' ');
            } else {
              html(' <b><center> ACCESS DENIED - RESETTING CODE. <br>PLEASE TRY AGAIN. </center></b> ');
              s.string1 = -1;
              text(' ');
              s.string2 = -1;
              text(' ');
              s.string3 = -1;
              text(' ');
              s.string4 = -1;
              text(' ');
              s.execute = false;
              text(' ');
              audio('denied', 'play');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.execute === true) {
            text(' ');
            if (s.string1 === -1 || s.string2 === -1 || s.string3 === -1 || s.string4 === -1) {
              html(' <b><center>ACCESS CODE TOO SHORT.<br> RESETTING.<br>PLEASE TRY AGAIN.</center></b> ');
              s.string1 = -1;
              text(' ');
              s.string2 = -1;
              text(' ');
              s.string3 = -1;
              text(' ');
              s.string4 = -1;
              text(' ');
              s.execute = false;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        html('<br><br><br><br>');
        el('center', {}, () => {
          el('h3', {}, () => {
            el('b', {}, () => {
              text(' ');
              if (s.string1 >= 0) {
                show(s.string1, '$string1');
              } else {
                text('_');
              }
              text(' - ');
              if (s.string2 >= 0) {
                show(s.string2, '$string2');
              } else {
                text('_');
              }
              text(' - ');
              if (s.string3 >= 0) {
                show(s.string3, '$string3');
              } else {
                text('_');
              }
              text(' - ');
              if (s.string4 >= 0) {
                show(s.string4, '$string4');
              } else {
                text('_');
              }
              text('  ');
            });
          });
        });
      });
    }
    text(' ');
    if (s.adpos === 3 && s.action2 !== true && s.action3 !== true) {
      html(
        ' It feels like stepping right into your own history book when the door swings open, revealing a storage room filled with family heirlooms. <br>' +
          '<br>' +
          " There are your mother's old durasteel butterflies, the great 20th century clockwork your brother ruined, the old family cupboard brought from Earth centuries ago and a ton of other stuff that bring back a stream of happy childhood memories. <br>" +
          '<br>' +
          ' It takes you over 30 minutes to walk from one end to the other, where a hidden compartment in the old cupboard reveals the treasure your uncle must\'ve referred to in his letter. You remember how your father stored his precious tobacco and "rainy day" gold in there.  <br>' +
          '<br>' +
          " However, the amount of gold you find in there now is hundreds of times greater than what you've ever imagined your old man would be worth, even during a good month. There's more than enough to get a really, really good start. <br>" +
          '<br>' +
          " There's also a lot of other valuable stuff in here that might be useful in crafting sessions or as sellable goods. ",
      );
    }
    text(' ');
    if (s.action2 === true && s.action2b !== true) {
      html(
        ' <strong> 5 units of DuraSteel added to Inventory.<br>' +
          ' 25 units of Merchandise added to Inventory.<br> 5 C-boards added to Inventory.<br>' +
          ' 5 units of Textile added to Inventory.<br> </strong> ',
      );
      s.durasteel += 5;
      text(' ');
      s.swag += 25;
      text(' ');
      s.cboards += 5;
      text(' ');
      s.textile += 5;
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      s.take = 1;
      text(' ');
      s.action2b = true;
      text(' ');
    }
    text(' ');
    if (s.action3 === true && s.action3b !== true) {
      html(' <strong>850 units of Gold added to Inventory.</strong> ');
      s.gold += 850;
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
      s.take = 1;
      text(' ');
      s.action3b = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3 && s.action2 === true && s.action3 === true) {
      html(
        '<br><br>' + " The room has been cleared. There's not much left of interest other than personal memorabilia. ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 23) {
    text(' ');
    if (s.adpos === 0 && s.action === 0) {
      html(
        ' You decide to bring Miss Dunham into your office and question her about your brother. There are still too many unanswered questions surrounding his disappearance. <br>' +
          '<br><strong>You:</strong> <em>Give us some privacy.</em><br><br>' +
          ' Miss Dunham nods and quietly shuts the door behind her. <br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text("Good. Alright. I want to discuss a rather important matter. It's about my brother, Joseph ");
        show(s.pcLastName, '$pcLastName');
        html(
          '. Your former employer. <br><br>' +
            ' We both know that something happened to him, and I need to know everything you can tell me. Especially about what he was doing in the days leading up to his disappearance. <br>' +
            '<br>' +
            ' Any detail, no matter how insignificant it may seem, could prove important. Is there anything you know that might help shed some light on this mystery?',
        );
      });
      html('<br><br><strong>Miss Dunham:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.broway <= 19) {
          text(
            'I… I don’t know if I can be of any help. It was such a long time ago and… the time I spent in the swamps seems to have affected my memory.',
          );
        }
        text(' ');
        if (s.broway >= 20 && s.broway <= 26) {
          text(
            'I hope I can be of assistance but… I don’t know much about his projects or anything. He did do a lot of strange things before... leaving everything. ',
          );
        }
        text(' ');
        if (s.broway >= 30) {
          text(
            'My Mast… Your brother was a great mystery himself. I don’t believe I perceived anything useful during the hours I spent in here while he read his strange books. I was too focused on catching my breath between all the… deepthroat sessions he performed on me. He was as occupied with his hieroglyphs as he was extending the record I could be without air.',
          );
        }
        text(' ');
      });
      text(' ');
      s.action = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1 && s.action1 !== true) {
      html(
        ' <strong>You:</strong> <em>' +
          "Do you have any idea where he might be right now? Let's, ehm, assume he's alive.</em>",
      );
      s.action1 = true;
      html('<br><br><strong>Miss Dunham:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.broway <= 19) {
          text('I wish I could say something. I miss him too, really. ');
        }
        text(' ');
        if (s.broway >= 20 && s.broway <= 26) {
          text('I wish I had something that could be of help.');
        }
        text(' ');
        if (s.broway >= 30) {
          text(
            "Oh, well, yeah. When I think about it, I very much believe he's alive. Your brother was… is a tough man. Resilient. But I don’t know if I have anything that could be of use to solve the actual mystery.",
          );
        }
        html(
          '<br><br> Miss Dunham suddenly turns silent, as if she remembers something. <br><br><strong>' +
            'Miss Dunham:</strong> ',
        );
      });
      html(
        'Now that you mention it... there was something unusual. <br><br>' +
          " The week before he disappeared, Master Joseph kept asking questions about the orphanage. A lot of questions. More than I'd ever heard him ask before. <br>" +
          '<br>' +
          " At the time, I didn't think much of it. Your brother was always involved in one project or another, and I assumed he was looking for a promising servant to sponsor or recruit. And I know a lot about that place considering I've lived most of my life there. <br>" +
          '<br>' +
          ' But looking back... he seemed unusually interested. Almost obsessed. He kept requesting records and names of girls he could really trust. ',
      );
    }
    text(' ');
    if (s.adpos2 === 1 && s.action2 !== true) {
      html(
        ' <strong>You:</strong> <em>' +
          "Okay, let's move on. Did my brother have any strange visitors – especially during the months before his disappearance?</em>" +
          '<br><br><strong>Miss Dunham:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.broway <= 19) {
          text(
            "Yeah. Yes. He did. Haven't I mentioned that already? It was one odd-looking fellow. Mr. Henry Atlow. They were discussing something about hieroglyphs. I dunno exactly what it was. Mr. Atlow was here two days before my… before your brother decided to leave. I don’t know much about him, though. Or any details about what they said. He had servants with him so probably an up-towner. ",
          );
          s.atlow = 1;
          text(' ');
        }
        text(' ');
        if (s.broway >= 20 && s.broway <= 26) {
          text(
            "I was never allowed to participate in Master's doings. He had a few visits here, especially a sandy-haired gentleman in his 50s. In fact, he was here just a couple of days before he decided to leave. The visitor had servants, and his own carriage, so we're talking about someone from Crow's End or even Emerald Island. I believe his name was Mr. Hen… Henry Atlow. ",
          );
          s.atlow = 1;
          text(' ');
        }
        text(' ');
        if (s.broway >= 30) {
          html(
            'Ehm. Oh, well, there were all sorts of… other men passing through here. Some of them I had serve with my body, others were here for his "meetings". I don’t recall… Hmm, Wait. There was this very odd fellow visiting just a couple of weeks before he disappeared. <br>' +
              '<br>' +
              "I did as I was instructed. After they'd placed themselves here in the office, I fell to my knees and begun tugging at the strange man's pants; but he shoved me away, said that he didn’t want to get distracted. That he had something of great importance to discuss. <br>" +
              '<br>' +
              'I crawled away after your brother commanded me to serve his soldiers out in the shed and I… didn’t hear anything else that I think could reveal what happened. Sorry, Master. I do remember his name though. Alt… No, Mr. H. Atlow. ',
          );
          s.atlow = 1;
        }
        text(' ');
      });
      text(' ');
      s.action2 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos3 === 1 && s.action3 !== true) {
      html(
        ' <strong>You:</strong> <em>' +
          'Regarding the orphanage. Could you be more precise? What questions did he ask?</em><br><br><strong>' +
          'Miss Dunham:</strong> <em>' +
          ' Ehm. Well. It was mostly about the older girls and boys. Whom he could trust. The best "runners" and the ones that knew the surrounding Marston Swamps. Maybe he was planning something, I don’t know. I directed him to Lydia Swanson and her gang of scavvies. She\'s one of the few teenage girls still residing there.</em>' +
          ' ',
      );
      if (s.broway >= 30) {
        html(
          ' <em>Him disappearing was probably the best outcome for those kids, anyway.</em><br><br>' +
            " A jolt of fear suddenly runs through Miss Dunham's face. She bends her head downwards before saying: <br>" +
            '<br><em>' +
            "Oh, sorry. Where are my manners. I… I didn’t mean to offend your brother, Sir. It's just the way of things.</em>" +
            '  ',
        );
      }
      html('<br><br>');
      s.action3 = true;
      s.quest_bro = 7;
      include('Journal');
      text(' ');
    }
    text(' ');
    if (s.action8 === true) {
      text(' ');
      if (s.event === 1) {
        html(
          '<strong>You:</strong> <em>' +
            "Thank you for the information. Much appreciated. You've been very helpful (smile).</em><br><br>",
        );
        el('strong', {}, () => {
          if (s.wasinw === true) {
            show(s.w_girlname, '$w_girlname');
          } else {
            show(s.girlname, '$girlname');
          }
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (s.broway <= 19) {
            text(
              "I hope… Joseph returns soon. I'm so worried about him. It makes me happy to know you're actively searching for him though!",
            );
          } else {
            text("I'm always happy to serve the great household of ");
            show(s.pcLastName, '$pcLastName');
            text('. Thank you.');
          }
        });
        html("<br><br> The girl's <strong>Happiness (+4)</strong> has increased! ");
        if (s.ver >= 10830) {
          text(' ');
          s.npc.av14.happiness += 4;
          text(' ');
        } else {
          text(' ');
          s.happiness += 4;
          text('  ');
        }
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        html(
          ' <strong>You:</strong> <em>' +
            "That's all for now. I'll call on you if I need any more information. Go! Back to your duties!</em>" +
            '<br><br>',
        );
        el('strong', {}, () => {
          if (s.wasinw === true) {
            show(s.w_girlname, '$w_girlname');
          } else {
            show(s.girlname, '$girlname');
          }
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (s.broway <= 19) {
            text('Ehm. Okay. Whatever (sad face).');
          } else {
            text('Of… Of course Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('.');
          }
          text(' ');
        });
        html(
          "<br><br> The girl's <strong>WILLPOWER (-1)</strong> and <strong>Affection (-2)</strong>" +
            ' toward you have decreased! ',
        );
        if (s.ver >= 10830) {
          text(' ');
          s.npc.av14.masterlove -= 2;
          text(' ');
          s.npc.av14.willpower -= 1;
          text(' ');
        } else {
          text(' ');
          s.willpower -= 1;
          s.masterlove -= 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 24) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You make your way through the swamp, doing your best to stay dry. The outpost you’re visiting has not seen any real traffic in quite some time, and any paths that once existed to it have long since become overgrown and vanished. The only thing you can do is struggle forward, following the directions from Major Valkess’s letter. <br>' +
          '<br>' +
          ' You breathe a sigh of relief as the drab, gray walls of the outpost come into sight. It’s not a very big compound, and it has definitely seen better days. The walls are covered in vines and plants, the metal gate is scarred with corrosion, one of the buildings inside the walls seems to have collapsed in on itself, and there’s nary a soul in sight.  <br>' +
          '<br>' +
          ' You continue walking closer, suddenly spotting a brief flash of movement in the watchtower above you! <br>' +
          '<br><strong>Unknown:</strong> <em>Halt and identify!</em><br><br>' +
          ' The words ring out and you awkwardly stumble to a stop, taken by surprise. You take a few seconds to compose yourself, then shout back your answer: ',
      );
    }
    text(' ');
    if (s.adpos === 1 && s.adpos2 !== 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        if (s.background === 21) {
          text('Sergeant ');
          show(s.pcFirstName, '$pcFirstName');
          text(' ');
          show(s.pcLastName, '$pcLastName');
          text(
            ', former independent contractor, last assigned to the Skyguard Seventh Regiment, Second Battalion, Third Company! I am here by request of Major Sera Valkess!',
          );
        } else {
          show(s.pcFirstName, '$pcFirstName');
          text(' ');
          show(s.pcLastName, '$pcLastName');
          text(', here to meet with a Major Sera Valkess!');
        }
      });
      html(
        '<br><br><strong>Unknown:</strong> <em>Approach and be recognized!</em><br><br>' +
          ' You advance toward the tower, moving slowly but confidently. A face appears above you once you get within a few yards, peering down from over the wall. He studies you intently, nods, and then disappears. The tower gate begins moving with a horrific screech of metal grinding against metal. It opens only part-way, then a man appears in the gap, waving you forward. You slip inside, cringing as he immediately closes the gate again, triggering another ear-piercing metallic scream.  <br>' +
          '<br><strong>Unknown:</strong> <em>Sorry about that, sir.</em><br><br>' +
          ' The man holds out his hand to shake, and you oblige. His grip is firm, and he studies you with a critical eye. After a moment, he lets out a quiet “hmm” and releases you. His armor looks similar to that of the Skyguard stormtroopers you’ve seen, though it looks like some markings have been removed or covered up. <br>' +
          '<br><strong>Williams:</strong> ',
      );
      el('em', {}, () => {
        if (s.background === 21) {
          text(
            'Sergeant Marcus Williams, retired. Any man who fought for Ikaanos is welcome here, invitation or not. Major Valkess is expecting you, I’ll take you to her. Please follow me.',
          );
        } else {
          text(
            'Sergeant Marcus Williams, retired. Major Valkess is expecting you, I’ll take you to her. Please follow me.',
          );
        }
      });
      html(
        '<br><br>' +
          ' He executes a perfect about-face, and marches off. You trail behind him, looking around at your surroundings. There’s a few buildings; you identify two that could be barracks, a single-floor administrative building in the direction you’re walking, and what was probably a small medical facility. You spot a few other people, two men and one woman wearing Skyguard gear, as well as two naked young women wearing collars, who shrink back in fear as you pass. ',
      );
    }
    text(' ');
    if (s.adpos2 === 1 && s.action1 !== true) {
      html(
        ' <strong>You:</strong> <em>Haha. You seem to be pretty well-supplied here, Sergeant Williams.</em>' +
          '<br><br><strong>Williams:</strong> <em>' +
          'Are you referring to those tribal girls over there? They’re slaves we picked up to keep the boys entertained. All entirely above board, we’re professionals, not bandits.</em>' +
          '<br><br>' +
          ' You nod, having heard that the Skyguard keeps a large number of barracks-slaves for the same purpose ',
      );
      s.action1 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.serafort = 'FORT SERA';
      text(' ');
      s.dooropen2 = true;
      html(
        ' You finally cross the yard and arrive at the administration building. Williams leads you inside and through a few hallways until he arrives outside a door. He raps twice on it. <br>' +
          '<br><strong>Williams:</strong> ',
      );
      el('em', {}, () => {
        text('One Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(' to see you, Ma’am.');
      });
      html(
        '<br><br><strong>Valkess:</strong> <em>Send him in.</em><br><br>' +
          ' You enter to find a small office, largely empty save for an old, rotting wooden desk and chairs. Behind the desk sits a woman, who stands as you enter. She’s younger than you expected, looking to be in her early thirties, and very tall. She wears an old Skyguard uniform, which clings quite attractively to her curves, accentuating her ample chest. Her skin is light, and she’s got just enough muscle tone to be considered fit without compromising what is an otherwise wonderfully feminine appearance. She notices your inspection, and fixes you with a smirk. <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          'Not what you expected? Don’t worry, I’m older than I look. For all its faults, the Skyguard still rewards competence. Senior officers get treatments to slow down aging. Not the fancy shit the Spheremasters use to live for centuries, but enough to keep us useful for an extra few decades.</em>' +
          '<br><br><strong>You</strong>: ',
      );
      el('em', {}, () => {
        if (s.background === 21) {
          text('Makes sense. I always thought a few of my old COs seemed more experienced than their ages suggested.');
        } else {
          text('That makes sense. It’s smart to keep the best and brightest officers around for as long as possible.');
        }
      });
      html(
        '<br><br><strong>Maj. Valkess:</strong> <em>' +
          'Yeah. But you didn’t come here to talk about that. Or to stare at me, as flattering as it is. Haha. <br>' +
          '<br>' +
          ' Anyway, here’s the deal: word on the street is you’re climbing the social ladder pretty quickly. You’re making a name for yourself, and that’s good, but you’re also making enemies. Whether you’ve pissed off someone specific or not, there’ll always be those who want what you have and they don’t.</em>' +
          '<br><br><strong>You:</strong> <em>' +
          'That’s true enough. Are you offering you and your men as guards, then?</em><br><br><strong>' +
          'Maj. Valkess:</strong> <em>' +
          'Not exactly. Any two-bit merc can guard a house for pay. What I’m offering is bigger than that. I’m offering you the chance to challenge your enemies as an equal. What you need is a proper fighting force that you can use to protect your investments, expand your power, and, should it ever be necessary, take the fight to your enemies directly.</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          'Let’s say I agree. You’ve explained how this benefits me, but what’s in it for you?</em><br><br>' +
          '<strong>Maj. Valkess:</strong> <em>' +
          'Me and the others occupying this fort all got out around the same time. We’ve been working as mercs, but we want something more… stable. We’re tired of scraping by, hoping that each job keeps us fed until the next one. Not to mention the risk that some of us won’t come back. We got out of the Skyguard, an honorable discharge, but fighting’s all we know. With your patronage, we could put that knowledge to use training up a true army, and my men and I wouldn’t have to put our lives on the line every day just to survive.</em>' +
          '<br><br><strong>You:</strong> <em>I see. What would you need to make this happen?</em><br><br>' +
          '<strong>Maj. Valkess:</strong> <em>' +
          "Well. I'd need three things from you. The first is manpower. We need bodies in uniform to make this work. They don’t have to be trained, Williams was a drill instructor, he’ll show our recruits which end the bullets come out of. I don’t care where the manpower comes from. Mercs, slaves, whatever, as long as they can take orders. Or learn to take orders. Trust me, you let a slave earn his freedom through service, chances are he’ll stick with you even without being forced.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          'Okay, so I bring you slaves or anyone else I can find. Got it. What else?</em><br><br><strong>' +
          'Maj. Valkess:</strong> <em>' +
          'Equipment and money. We need to be able to arm our men once they’re trained. You can either buy what we need, take it from others, or craft it. I’ll give you more details on that once you’ve gotten the manpower, if you agree. <br>' +
          '<br>' +
          'The last thing is money. If we’re gonna make this work, we need a lot of stuff you can’t just buy at a local store. Special orders for furniture, supplies, and especially uniforms. You need a unique uniform that everyone will wear, to foster a sense of belonging and brotherhood. That means custom ordering something, and that’s expensive.</em>' +
          '<br><br><strong>You:</strong> <em>That’s… you’re asking a lot.</em><br><br><strong>' +
          'Maj. Valkess:</strong> <em>' +
          'I know. Once we’re up and running, we could look into approaching some local dealers directly for bulk supplies, but first we have to prove we’re worth something. That means we need someone to sponsor us. I’d like that to be you. We could go to any Great House with this offer, but I came to you because I don’t want to work for some noble asshole who’s never worked a day in his life. I’m asking you to put a lot of trust in me, but if this works out, you’ll be the commander of a unit who is loyal to you. Not just loyal to the highest bidder, but to you. What do you say? Interested?</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 78) {
      html(
        ' You make your way back to the administration building, retreading the path you first took under the watchful eyes of Major Valkess scruffy-looking soldiers. You announce yourself, wait for the gate to be opened, and let yourself be escorted to Maj. Valkess’ office once again.  <br>' +
          '<br><strong>Maj. Valkess:</strong> ',
      );
      el('em', {}, () => {
        text('Ah, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('. Have you reconsidered my offer? ');
      });
      html('<br><br><strong>You:</strong> <em>I have, and I’m ready to take you up on it.</em> ');
      s.adpos = 4;
      text(' ');
      t.noe = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      if (t.noe !== true) {
        html(
          ' <strong>You:</strong> <em>' +
            "This sounds interesting indeed. I'll see what I can do. The answer's yes. But you'll have to give me some time, okay?</em>" +
            ' ',
        );
      }
      html(
        '<br><br><strong>Maj. Valkess:</strong> <em>' +
          'Wonderful! I promise, you won’t be disappointed. Okay, we’ll tackle this in order. The first thing I need from you is recruits. We’ll train ‘em, but you need to find them. We’ll start small. Bring me… let’s say, ten people. Raiders, punks, bandits and other street vermin would be the cheapest option, capture them and send them here. We’ll formally recruit them, and offer freedom in exchange for service. Sound good?</em>' +
          '<br><br><strong>You:</strong> <em>Yeah, I think I can manage that.</em><br><br><strong>' +
          'Major Valkess:</strong> <em>Excellent, we’ll start training them as soon as they arrive.</em><br>' +
          '<br>' +
          ' She leans toward you across the desk, a coquettish smile on her face, and a twinkle in her eye. Looking you directly in the eyes, she makes a show of licking her lips slowly. <br>' +
          "<br><strong>Maj. Valkess:</strong> <em>So… why don't we seal the deal with a blowjob?</em><br><br>" +
          ' You raise an eyebrow, hiding your surprise at the former officer’s forwardness. She laughs, though to your ears it feels slightly forced.  <br>' +
          '<br><br><center><strong>FACTION LOCATION UNLOCKED!</strong> <br><br> <center><div class="blink_me">' +
          '<strong>Journal updated!</strong></div></center> </center>',
      );
      s.missiontake = true;
      s.faction.warlord1.standing = 5;
      s.faction.warlord1.men = 15;
      s.faction.warlord1.money = 3260;
      s.faction.warlord1.power = 25;
      s.faction.warlord1.leader = 'Major Valkess';
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      s.quest_sera = 2;
      html(
        ' <strong>You:</strong> <em>' +
          "Nah, I think I'll pass. I wouldn’t trust the bandit thugs in Stokke Hills nor the raiders of Marston Avenue. And to be honest, I don't see any difference between them and you.</em>" +
          '<br><br>' +
          ' Major Valkess frowns, clearly disappointed. She sighs, closing her eyes for a brief moment before staring intensely into your eyes. <br>' +
          '<br><strong>Major Valkess:</strong> <em>' +
          'I see. I’m sorry to hear that. Please, take some time and think it over. I’ll give you as much time as I can, but if you don’t agree soon, I’ll have to start approaching others. Like I said, I’d really prefer to serve you, but I have to put the well-being of my men first. If you can’t help them, I’ll go to someone who can. So please, consider the option carefully. If you change your mind, I’ll be here.</em>' +
          '<br><br>' +
          ' She calls for Sergeant Williams, who escorts you out of the compound. The gate shuts behind you with a shriek, and you’re left to make your way back and ponder your decision. ',
      );
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' <strong>You:</strong> <em>' +
          'Well, sure, why the hell not? Those pretty lips of yours will most certainly make this a quick act. Haha. So we can both get back to our busy schedules.</em>' +
          '<br><br>' +
          ' Major Valkess stands up and moves over to the door, which she carefully opens while giving you a wry smile. <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          "(Laughter) You're funny. I'm not the one that's gonna take your spunk. Birgitte! Come here.</em><br>" +
          '<br>' +
          ' Just a couple of seconds after giving the command, one of the tribal slave girls crawls into Major Valkess office, with a forced but well-practiced smile across her face. <br>' +
          '<br><strong>Major Valkess:</strong> ',
      );
      el('em', {}, () => {
        text("I'll leave you two alone. One of my recruits will show you out once you're done (smile). Have fun, Mr. ");
        show(s.pcLastName, '$pcLastName');
        text('.');
      });
      html(
        '<br><br>' +
          " The tribalist girl gives you a submissive gaze as she slowly opens your pants, with her tongue suggestively stroking her lips. The entire act is very well-performed – she's probably served a thousand other men before you, knowing exactly what parts to focus on. <br>" +
          '<br>' +
          " And you're not disappointed. It takes less than five minutes before her gentle fingers and warm mouth cause a surge of semen to start tunneling up your shaft! ",
      );
      s.quest_sera = 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        ' <strong>You:</strong> <em>' +
          'Nah, not necessary. I believe in you. I don’t want to… demote you to a cum dumpster. I got other mouths that service me just fine.</em>' +
          '<br><br><strong>Maj. Valkess:</strong> <em>' +
          "(Laughter) My good Sir. Did you really think I was the one who'd go down on you? When we have almost a dozen gritter slaves around here? Haha. You're so funny. <br>" +
          '<br>' +
          " Anyway. You're free to use our slaves whenever you want to. … Anyway. The recruit outside will follow you back to the gates.  </em>" +
          ' ',
      );
      s.quest_sera = 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      html(
        " It feels like you're soiling the entire tribalist culture when you accidentally fill her little mouth with so much cum that it sprays across her face. <br>" +
          '<br>' +
          ' The girl utters a yelp of shock but quickly gathers herself and swallows whatever remains, before gently smearing the rest of your manjuice into her tanned skin.  <br>' +
          '<br><strong>Slave:</strong> <em>' +
          "(Tribalist accent) Oh, Master Tuwa. You're so big. Too big for me. Ehm, I hope you've enjoyed my body. Please, I'd be so happy if you could tell the Sergeant I've been a good Dawa.</em>" +
          '<br><br>' +
          " The tribal girl doesn’t wait for a confirmation – she crawls away like a vacuum machine, disappearing out in the hallway before you've even had time to put your pants on again. <br>" +
          '<br>',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 25) {
    text(' ');
    if (s.adpos === 0) {
      html(
        "You've finally fulfilled your end of the deal – and it’s clear that the extra manpower has helped considerably. Much of the foliage has been cut down from the walls, and the area leading up to the gate has been opened up slightly. The compound is still in a sorry state, but it’s a marked improvement. <br>" +
          '<br>',
      );
      s.complete = true;
      html(
        ' As you hand over the last of the recruits to one of the drill sergeants, he points you toward the admin building before rushing off. <br>' +
          '<br>' +
          ' You can hear someone bellowing at the top of his lungs and look across the yard to see the familiar Sergeant Willams aggressively invading an unfortunate recruit’s personal space. ',
      );
      if (s.background === 21 || s.cre === 4) {
        text(
          'You suppress a smile, recalling memories of your own experience in basic training. At the time, it was the most stressful period of your life, the outfit you signed onto had ex-Skyguard drillmasters who put you through hell. Still, you can’t fault your training, and you feel oddly nostalgic watching it from the outside now. ',
        );
      }
      html(
        '<br><br>' +
          ' Shaking your head, you head into the admin building. Another recruit announces you to the major, and you head into her office.  <br>' +
          '<br><strong>Maj. Valkess:</strong> ',
      );
      el('em', {}, () => {
        text('Ah, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          '. I’m happy to report that the new recruits you’ve provided us have been working out well! The extra manpower has made our position here a lot more secure.',
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>I’m glad to hear it. Any issues I should be aware of?</em><br><br>' +
          '<strong>Maj. Valkess:</strong> <em>' +
          'Nothing of note, thankfully. There are a few lingering issues with discipline, but we’ll soon get those ironed out. A six-hour session of cutting down vines and fighting back the plants from the walls and the gate area is usually enough to teach someone to keep their smartass comments to themself.</em>' +
          '<br><br><strong>You:</strong> <em>' +
          'Fair enough. Now that you have the manpower, the next step is equipment, right?</em><br><br><strong>' +
          'Maj. Valkess:</strong> <em>' +
          'Correct. We need weapons and armor for all the new troops. Say twenty five automatic rifles and 40 swords? For now, we want to keep everything standardized, so that everyone learns to use the same set of weapons. Further down the road we can look into getting some different equipment and training for specialized roles.</em>' +
          '<br><br><br><center><div class="blink_me"><strong>Journal updated!</strong></div></center>',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          'That makes sense. Keeps ammo costs down too since you only need one caliber. Alright, I think I can manage that.</em>' +
          '<br><br><strong>Maj. Valkess:</strong> <em>' +
          'Excellent! Thank you. Once you get those weapons, we’ll be able to forge these men and women into a force to be reckoned with. Now, I really do hate to cut this visit short, but I need to look over the plans for training the men. Once we’re better established, I’d be happy to sit down with you and talk some more. Okay?</em>' +
          '<br><br><strong>You:</strong> <em>Sounds good! I’ll bring you those weapons as soon as I can.</em>' +
          '<br><br>' +
          ' The two of you say your goodbyes, and you leave the room. Stepping back out into the courtyard, you’re met with the sight of ten men and women doing pushups on the muddy ground.  <br>' +
          '<br><strong>Sgt. Williams:</strong> <em>' +
          'THIRTY-THREE! THIRTY-FOUR! THIRTY-FOUR! THIRTY-FOUR! GO ALL THE WAY DOWN! BETTER! THIRTY-FIVE!</em>' +
          '<br><br>' +
          ' He notices you walking by and grins, giving you a wave. You wave back, and he nods, then returns to his task. You can hear his yelling slowly fade away as you head back through the gate and out into the swamp. ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 26) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.complete = true;
      html(
        " Now that you've delivered the military equipment you agreed upon, you begin to head over to the administration building. About halfway there, you’re surprised to find several of the new recruits out in the swamp, cutting through and clearing away the vegetation. Behind them, you can see that they’ve made a decent approximation of a path leading directly to the outpost. One of the Skyguard veterans that you haven’t spoken to is there, guarding the unarmed men and women as they work. She gives you a respectful nod as you pass by. <br>" +
          '<br>' +
          ' The compound has improved significantly since your last visit. The walls have been completely cleared of plant life, and the overgrown foliage has been pushed back several feet from the area around them. The soldier in you appreciates the progress towards clearing the sight-lines and making it harder for potential attackers to use the plants to approach the walls unseen. <br>' +
          '<br>' +
          ' You calmly go through the familiar process of identifying yourself and waiting for the command to approach, then enter the outpost. The interior has also been cleaned up. The yard is almost completely cleared of weeds, and what looks like a small sparring arena has been set up using poles and railings made of wood, no doubt harvested from the trees outside. <br>' +
          '<br>' +
          ' To your surprise, Major Valkess is not in her office, but rather standing by the sparring circle, doing some preparatory stretches. She catches sight of you and waves, beckoning you over with a friendly smile. She’s wearing exercise clothes, namely a tanktop which reveals a generous amount of cleavage and tight, form-fitting shorts that accentuate the curve of her ass. Five recruits are standing in a loose line facing her, doing their own warm-ups.  <br>' +
          '<br><strong>Maj. Valkess:</strong> ',
      );
      el('em', {}, () => {
        text('Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          '! You have excellent timing! We were just about to start some unarmed training. Ah, but first things first  — MacMillan! Andrews! Your future commander here has some equipment for us, make sure it gets to the armory, understood?',
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' Two of the five recruits stiffen up, before letting out a <em>“Yes, Ma’am!”</em>' +
          ' at the same time and rushing to collect the gear you’ve brought. They trundle off to the barracks, while Major Valkess returns her attention to you.  <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          'They’ll get everything squared away. Listen. I need to run these young fools through some unarmed combat drills. Feel free to just stick around and watch. We’ll talk after, okay?</em>' +
          '<br><br>' +
          ' You agree, and settle back to watch the attractive officer do some training. It doesn’t take long for her to impress you. The major clearly keeps herself in shape. She runs the recruits through a series of drills, mostly focused on basic hand-to-hand techniques. The novice soldiers quickly learn fear, as she shows a willingness to demonstrate the techniques on anyone failing to pick them up fast enough. By the end, the recruits have some new bruises and a newfound appreciation for the abilities of their superior officer. Major Valkess is untouched, though her skin is covered in a sheen of sweat. After dismissing the others, the major approaches you.  <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          'Heh, that went better than I expected. We should spar sometime, see if I can still hold my own against a fellow veteran. In any case, now that we have the weapons and armor, we can actually start teaching these guys how to stay alive and kill the enemy.</em>' +
          '<br><br><strong>You:</strong> <em>Good. If I recall correctly, the next step is money, right?</em>' +
          '<br><br><strong>Maj. Valkess:</strong> <em>' +
          'Yes. We need about 150,000 dollars to cover all the miscellaneous supplies. Things like food, uniforms, medical supplies, furnishings for the barracks, and anything else we require.</em>' +
          '<br><br><strong>You:</strong> <em>That’s… a pretty significant amount.</em><br><br><strong>' +
          'Maj. Valkess:</strong> <em>' +
          'I know. Believe me, I do. But once we have the cash, we’ll finally be able to operate properly. Then we should be able to start making money, not just taking it. I promise, this is the last step.</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>... I’ll see what I can do.</em><br><br>' +
          ' Suddenly, without even a hint of shame or awkwardness, Major Valkess begins to strip, standing naked in front of you in less than 30 seconds. She grabs a towel from a nearby locker and smile at you. <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          "Excellent! Let me know once you have the money. For now, though, I really need to take a shower. Don’t ask me how or why we have running water here, my best guess is there's still a working pre-Severance pump buried in the ground somewhere. Anyway, I’ll see you later!</em>" +
          '<br><br>' +
          ' You nod, sighing to yourself. She’s asked for a not insignificant amount of money, but building your own private army was never something you imagined would be cheap. <br>' +
          '<br><br><center><div class="blink_me"><strong>Journal updated!</strong></div></center>',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 27) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 1;
      text(' ');
      s.complete = true;
      html(
        " After dropping the last heavy bag of golden dollar coins into the secure coffers of Major Valkess' armory, you're escorted to an adjacent room where the Major greets you with a satisfied smile. <br>" +
          '<br><strong>Maj. Valkess:</strong> ',
      );
      el('em', {}, () => {
        text(
          'Excellent. This will be a good "foundation" to build upon. And you\'ve certainly held your end of the deal, Sir ',
        );
        show(s.pcLastName, '$pcLastName');
        text(', or Commander ');
        show(s.pcLastName, '$pcLastName');
        html(
          ' would probably be a better title (smile). <br><br>' +
            " Anyway. Let's make everything formal, shall we? Return here in seven days and I'll transfer command to you in front of all our men – including the new recruits. In the meantime, make sure to get some rest. You've earned it. <br>" +
            "<br> I'm gonna go and… ",
        );
      });
      html('<br><br><strong>Major Valkess is suddenly cut short by a banging sound on the door!</strong> ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.pic = 2;
      text(' ');
      s.dooropen1 = true;
      text(' ');
      s.break = true;
      text(' ');
      s.music = 17;
      html(
        ' <strong>Maj Valkess:</strong> <em>Ent..</em><br><br>' +
          " Major Valkess' command, and privacy, is again cut short as Sergeant Williams storms in: <br><br>" +
          "<em>Major! Bandits approaching! At least two dozen. They're about to storm our walls!</em><br><br>" +
          ' Major Valkess nods and shouts out her commands: <br><br><em>' +
          'Sergeant Williams, take the Echo company up north. Hold the watch tower at all costs. Go!</em><br>' +
          "<br> Williams confirms the Major's orders and runs out toward the yard again. <br><br>" +
          ' Major Valkess immediately turns to you and says: <br><br><strong>Maj. Valkess:</strong> <em>' +
          'Sir. We need your help too. Do you have any troops available? Mercenaries? Scoop up any enemies to the east and south while we concentrate on the forest clearing. I think we can hold them off for some time but we need you to make a counteroffensive move ASAP! Move!</em>' +
          '<br><br><br><center><div class="blink_me"><strong>Journal updated!</strong></div></center>',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.questgo === 28) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.pic = 3;
      text(' ');
      s.complete = true;
      html(
        ' You head to the outpost, ready to finally take command of your very own paramilitary organization. After such a significant investment of time and money, you’re eager to see the fruits of your labor. You aren’t disappointed. As the outpost comes into view, you’re stunned to discover the sheer amount of work that’s been done. The walls are clear of plants and have been repainted, spotlights now adorn the walls and watchtowers, and the gate has been replaced with a shiny new one. The one dilapidated watchtower has even been rebuilt. <br>' +
          '<br>' +
          ' Two men stand by the gate wearing combat armor. They salute you as you approach and one radios inside. The gate slides open in a smooth motion and you step inside to be met by Sergeant Williams. <br>' +
          '<br><strong>Sgt. Williams:</strong> <em>' +
          'Good to see you, sir. We’ve been expecting you. If you’d please wait here with me for a couple minutes, we’ll get everything ready.</em>' +
          '<br><br>',
      );
      if (s.background === 21 || s.cre === 4) {
        text(
          ' You agree, and the two of you spend a couple of minutes making small talk about units you’ve served with and shared experiences during the Border Wars. In the background, you can see men and women streaming from the barracks and forming up into ranks in the yard. A few more moments pass. ',
        );
      } else {
        text(
          ' You agree, and the two of you spend some time making small talk. Sergeant Williams tells you about some of his experiences in the Border Wars, and you talk about the slaving business a little with him. In the background, you can see men and women streaming from the barracks and forming up into ranks in the yard. A few more moments pass. ',
        );
      }
      html(
        '<br><br><strong>Sgt. Williams:</strong> <em>They’re ready for you, sir. Please, follow me.</em><br>' +
          '<br>' +
          ' Sergeant Williams leads you over to the formation, where the Major is waiting. He indicates you should stand at her side, facing the ordered ranks of recruits. Everyone present is wearing a stylish black-and-gold dress uniform, and Major Valkess takes two measured steps forward. ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.pic = 4;
      html(
        ' <strong>Maj. Valkess:</strong> <em>' +
          'When you came to us, you were all at rock bottom. You were criminals or slaves; you were desperate or starving. Regardless of how you ended up here, each of you sought something. Some wished for freedom, others for stability. Some of you simply wanted the money. Yet all of you have found something you never expected, something you may not have realized you were missing. A purpose. Camaraderie. Discipline. </em>' +
          '<br><br>',
      );
      el('em', {}, () => {
        text(
          'Before you stands the man who has provided these things for you, the man who has given you a chance when others would’ve turned away in disgust. Each of you owes him your freedom and indeed your very lives. Serve him well, and prove that you’re worthy of wearing his uniform! I give you your leader, Commander ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text(' ');
        show(s.pcLastName, '$pcLastName');
        text('!');
      });
      html(
        '<br><br><strong>Sgt. Williams:</strong> <em>COMPANY! PRESENT….ARMS!</em><br><br>' +
          ' Moving in almost perfect synch, the men and women before you raise their hands to their heads in a formal salute. You return the salute immediately, the reality of the situation sinking in. Not that long ago, you had little more than a run-down house and whatever money was in your pockets. Now, you’ve taken command of your very own private force. <br>' +
          '<br><strong>Sgt. Williams:</strong> <em>ORDER… ARMS!</em><br><br>' +
          ' The salute is ended and the twenty freshly-minted soldiers before you return to the position of attention. The Major turns to one of the other NCOs, who hands her an object. She moves up to you and kneels down, presenting you with an ornate steel baton, engraved and inlaid with gold. <br>' +
          '<br>',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.quest_sera = 7;
      text(' ');
      s.faction.warlord1.standing = 100;
      html(
        ' <strong>Maj. Valkess:</strong> <em>Your symbol of command, sir.</em><br><br>' +
          ' You carefully take the baton from her hands. It’s heavier than you expected.  <br><br><strong>' +
          'You:</strong> <em>Thank you, Major.</em><br><br><strong>Maj. Valkess:</strong> <em>' +
          'Is there anything you’d like to say to the men, sir?</em><br><br> You nod, taking a breath. <br><br>' +
          '<strong>You:</strong> <em>' +
          'I do not care where you came from, or why you are here. Serve me loyally and honestly, and I promise you, my success will be your success. Your failures will be my failures. Wherever this road leads us, we shall travel it together. That is all.</em>' +
          '<br><br>' +
          ' You note Sgt. Williams nod, just slightly, a half-smile crossing his features before they harden once again. <br>' +
          '<br><strong>Sgt. Williams:</strong> <em>Alright, that’s it! Ceremony over! COMPANY… DISMISSED!</em>' +
          '<br><br>' +
          ' The soldiers start to disperse, most heading back to the barracks. Major Valkess smiles at you, letting her officer persona drop a little and displaying genuine enthusiasm. <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          'Sir, I have a feeling that this is the start of something wonderful. Please, let’s talk in my office.</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      s.pic = 5;
      html(
        ' The Major’s office is in much nicer condition compared to the last time you were here. The decoration is still very much function-over-form, but the desk and chairs have been replaced with freshly made mahogany furniture. A ceremonial officer’s sword is mounted on the wall behind the desk. Major Sera Valkess stares into your eyes, a solemn expression on her face. <br>' +
          '<br><strong>Major Valkess:</strong> ',
      );
      el('em', {}, () => {
        text('Thank you, Commander ');
        show(s.pcLastName, '$pcLastName');
        text(
          '. I can’t tell you how much this means to me, to us all. My men and I… we were lost. Career soldiers without a purpose. You gave us that purpose. Thank you, sir.',
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>I know what it’s like. I was happy to help.</em><br><br><strong>' +
          'Maj. Valkess:</strong> <em>' +
          'I know. But enough of the sappy shit! We need to celebrate this momentous occasion! Do you drink?</em>' +
          '<br><br>' +
          ' You nod, and she pulls out a bottle of wine and two glasses from her desk, pops the cork, and pours you both a glass. <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          'I’m normally more of a beer girl, but one of my old COs gave me this bottle a while back and I’ve been saving it for a special occasion.</em>' +
          '<br><br><strong>You:</strong> <em>Oh yeah? Who was that?</em><br><br>' +
          ' She grins, taking a sip and savoring the taste for a moment. <br><br><strong>Maj. Valkess:</strong>' +
          ' <em>Major Mykel Dornham.</em><br><br><strong>You:</strong> <em>' +
          'No shit? You served with the Lord Commander of War?</em><br><br><strong>Maj. Valkess:</strong> <em>' +
          'Yep! Third Regiment, under Colonel Hardridge. I was a Captain under Major Dornham. After the Colonel pushed us too far into the jungle and the Davidians massacred two-thirds of us, Dornham rallied the rest together and broke through the encirclement. That made his career. I was one of the few officers to survive that whole debacle, so I got fast-tracked to Major.</em>' +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text('Fuck, that must’ve been horrible. ');
        if (s.background === 21 || s.cre === 4) {
          text(
            'I was attached to the Seventh Regiment, we went in during the second push, by that time Dornham was Lord Commander and in charge of the whole campaign.',
          );
        }
      });
      html(
        '<br><br><strong>Maj. Valkess:</strong> <em>' +
          'Yeah. I lost a lot of friends that day. At least the Colonel paid for his stupidity, a Davidian crossbow bolt took care of him. Hah, remind me to tell you more about Dornham sometime. Craziest officer I ever met. Built like a fuckin’ brick shithouse, and always carried around this massive greatsword. He loved to charge headlong into enemy lines to use it. Ah, those were the days.</em>' +
          '<br><br>' +
          ' She shakes her head, chuckling at memories long past. The two of you spend an hour chatting and drinking, swapping old war stories and comparing experiences. Soon enough, the wine runs dry and so does the conversation. Major Valkess suddenly looks at you, a faint blush coloring her cheeks.  <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          'That was good wine, I’m happy I got to share it with you, sir. But there is one more thing I wanted to give you…</em>' +
          '<br><br><strong>You:</strong> <em>Oh?</em><br><br>' +
          ' Major Valkess stands up and looks you straight in the eye, a confident smile on her face.  <br><br>' +
          '<strong>Maj. Valkess:</strong> <em>Wanna fuck?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      text('  ');
      s.pic = 6;
      html(
        ' You answer that yes, you very much do, and she laughs, already starting to remove her top. <br><br>' +
          '<strong>Maj. Valkess:</strong> <em>' +
          'Hah, of course you do. I would invite you to my bed, but why waste all that time walking when there’s a brand new desk right here for you to bend me over?</em>' +
          '<br><br>' +
          ' She strips down, giving you a nice show as each article of clothing peels away from her naked flesh. She moves around the desk, letting you see her body in all its glory. Her hair flows freely down just past her shoulders, framing her perfectly feminine features wonderfully. Her skin is smooth, but marked with patches of old scar tissue. <br>' +
          '<br>' +
          ' Her breasts are quite large, though not unnaturally so, and sit well on her lightly muscled frame. A few beads of moisture gleam in her pink, shaven slit. She notices you inspecting her and smiles. <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          'Like what you see? You should, I work hard to keep myself looking this good. You should join me for PT sometime! Of course, sex is a much more enjoyable way to work up a sweat, heh.</em>' +
          '<br><br>' +
          ' She steps up close to you, her hips swaying from side to side in a sensuous motion. The Major is nearly as tall as you are, her body pressing into yours, her lips brushing you ear. <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>By the way…you can call me Sera, when it’s just us…</em><br>' +
          '<br>' +
          ' You run your hands over her smooth skin, feeling a rough patch on her back. She flinches at your touch, from surprise rather than pain. She takes your wrist in her hand, pressing it against the scar. <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          'A bayonet, from back during the incidents with the Cult of the Elder.</em><br><br>' +
          ' She guides your hands to each of her scars, on her stomach, her side, her thigh.  <br><br><strong>' +
          'Maj. Valkess:</strong> <em>' +
          'This was a crossbow bolt, and here was a nick from a Davidian blade. This one was a piece of shrapnel from a frag grenade. Thank the Moons for modern medicine, right?</em>' +
          '<br><br>' +
          ' You slip your hand between her legs, brushing against Sera’s womanhood and being rewarded with a gasp of pleasure. You rub and press against her, causing her hips to tremble as you find her most sensitive spots. You feel her getting wetter, and slip a finger into her tight pussy. She moans, bucking her hips into you. She lets you tease her for a few more moments before pulling away, growling into your ear. <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          'You have about three seconds to bend me over my desk or I’ll push you down and ride you into the fuckin’ dirt, understand?!</em>' +
          '<br><br>' +
          ' You’re happy to comply, placing a hand on the small of her back and gently, but firmly, push her down. She resists just enough to make you work for it a little, then gives in, allowing you to bend her over and press her body against the desk.  <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>That’s it, now fuck me!</em><br><br>' +
          ' You oblige, pressing your shaft against her pussy and slowly pushing into her. You keep it slow and gentle until you’re sure she’s wet enough, then start moving. You’re willing to bet that she wants it rough, so you place a hand on the back of her neck and keep her pinned down as you start thrusting, hard. A moan of pleasure indicates you’re correct, so you up the pace even more, really railing her. She gasps and moans, trembling beneath you with blissful pleasure.  <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>Hah… Ah… Th… That all you got?! Come on! Harder!</em><br><br>' +
          ' You push yourself as hard as you can possibly manage, wet smacks filling the air as you absolutely brutalize the veteran major’s pussy. She howls with ecstasy and struggles against your weight, putting up just enough of a fight to keep things interesting as you fuck her. The pace is exhausting, but you keep it up, steadily approaching orgasm until you feel yourself moments away from the peak. ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      text('  ');
      s.pic = 7;
      text(' ');
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        ' <strong>Maj. Valkess:</strong> <em>' +
          'Hah… C-cum… inside! Drain those — Ah! — fuckin’ balls in — Ngh! — my womb!</em><br><br>' +
          ' You cum almost immediately upon hearing Sera’s words, bottoming out inside her and pumping a load of hot, slimy cum deep into her. You can feel her clamping down around your shaft as she climaxes in tandem, letting out a cry of ecstasy. You hold position for a good thirty seconds, both of you panting and trembling, cum starting to leak out of her around your member. Then you step back, slowly pulling out of her, letting your seed leak down her thighs. She shakily gets to her feet, her hair disheveled. <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          'Not… Not bad, sir. You’re a pretty nice lay, heh. I don’t… normally play the bottom quite like that, I prefer being on top. For my commander, though? I figured you’d earned being in control, at least this time. It was fun! Next time, though… well, we’ll see.</em>' +
          '<br><br>' +
          ' The two of you get cleaned up but remain standing. Sera walks over to the door, pausing before she opens it. <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          'Well, this has been a wonderful day, for you as well, I’m sure. I have a lot of work to get done, so don’t let me keep you. Before you go, I should let you know where we stand. We have enough people now to secure this fort and start stabilizing the region, but I’m not sure we can do much more than that. We’ll focus on spreading our reputation, to draw in more manpower. Pretty soon, we’ll have the manpower to start doing whatever you need from us: convoy security for trade investments, going head-to-head with raiders, and maybe even doing some raiding of our own. All for your benefit, of course.</em>' +
          '<br><br><strong>You:</strong> <em>So, world domination isn’t in the picture just yet?</em><br><br>' +
          '<strong>Maj. Valkess:</strong> <em>' +
          'Hah, not just yet, no. Feel free to drop by my office any time, whether you want to talk business… or pleasure.</em>' +
          '<br><br>' +
          ' You assure her that you will, and she opens the door for you. You depart with a smile, energized after spending a pleasurable time with a beautiful woman. ',
      );
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        '  You politely decline her offer, causing the Major to look surprised for a brief moment before covering it up with a wry chuckle. <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          'Your loss. The offer stands if you ever change your mind, Commander. By the way, when we’re alone like this, feel free to call me by my first name: Sera.</em>' +
          '<br><br>' +
          ' You nod. She pushes her chair back and stands, prompting you to do the same. She walks over to the door, then pauses. <br>' +
          '<br><strong>Maj. Valkess:</strong> <em>' +
          'I have a lot of work to get done, so don’t let me keep you. Before you go, I should let you know where we stand. We have enough people now to secure this fort and start stabilizing the region, but I’m not sure we can do much more than that. We’ll focus on spreading our reputation, to draw in more manpower. Pretty soon, we’ll have the manpower to start doing whatever you need from us: convoy security for trade investments, going head-to-head with raiders, and maybe even doing some raiding of our own. All for your benefit, of course.</em>' +
          '<br><br><strong>You:</strong> <em>So, world domination isn’t in the picture just yet?</em><br><br>' +
          '<strong>Maj. Valkess:</strong> <em>' +
          'Hah, not just yet, no. Thanks for chatting with me, sir. Feel free to drop by my office any time, whether you want to talk business… or pleasure.</em>' +
          '<br><br>' +
          ' You assure her that you will, and she opens the door for you. You depart with a smile, energized after spending a pleasurable time with a beautiful woman. ',
      );
    }
    text(' ');
  }
}
